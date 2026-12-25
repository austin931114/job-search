// Scenario items of type calc. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "dcc-c01",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-power",
    "title": "How many servers fit on one rack circuit",
    "scenario": "A customer wants to fill a cabinet with servers that each draw 0.75 kW at peak. The cabinet has one 208 V three-phase circuit on a 30 A breaker, and the servers run at a power factor of 0.95. The load is continuous. Use the 80% rule.",
    "parts": [
      {
        "label": "Usable apparent power of the circuit",
        "unit": "kVA",
        "answer": 8.646,
        "show": "8.6",
        "tol": 0.1
      },
      {
        "label": "Usable real power at power factor 0.95",
        "unit": "kW",
        "answer": 8.214,
        "show": "8.2",
        "tol": 0.1
      },
      {
        "label": "Most whole servers the circuit can carry",
        "unit": "servers",
        "answer": 10,
        "show": "10",
        "tol": 0,
        "why": "8.21 ÷ 0.75 = 10.95, and you cannot install 0.95 of a server, so round down."
      }
    ],
    "work": "Step 1. Continuous limit: 30 A × 0.8 = 24 A.\nStep 2. Three-phase kVA = V × A × 1.732 ÷ 1,000 = 208 × 24 × 1.732 ÷ 1,000 = 8.65 kVA.\nStep 3. kW = kVA × power factor = 8.65 × 0.95 = 8.21 kW.\nStep 4. Servers = 8.21 ÷ 0.75 = 10.9, so 10 servers.\n\nSay it in one line: \"One 30 A, 208 V three-phase circuit gives about 8.2 kW of continuous load, so 10 of these servers per circuit. For 12 servers, the cabinet needs a second circuit, which also gives the A and B feeds a 2N customer would want.\"",
    "src": "https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/",
    "from": [
      "datacenter-ops-prep:c01"
    ]
  },
  {
    "id": "dcc-c02",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity dcc-power",
    "title": "Sellable power in a 2N hall",
    "scenario": "A hall has two UPS systems of 1,200 kW each in a 2N design. Customers have contracted 950 kW. Your company keeps a safety margin of 10% of usable capacity. How much power can sales still offer?",
    "parts": [
      {
        "label": "Usable capacity, with redundancy kept whole",
        "unit": "kW",
        "answer": 1200,
        "show": "1,200",
        "tol": 0
      },
      {
        "label": "Safety margin",
        "unit": "kW",
        "answer": 120,
        "show": "120",
        "tol": 0
      },
      {
        "label": "Power still available to sell",
        "unit": "kW",
        "answer": 130,
        "show": "130",
        "tol": 0
      }
    ],
    "work": "Step 1. In 2N, one side must carry the whole load, so usable capacity is one side: 1,200 kW (not 2,400 kW installed).\nStep 2. Margin = 10% × 1,200 = 120 kW.\nStep 3. Sellable = 1,200 − 120 − 950 contracted = 130 kW.\n\nSell against contracts, not against metered draw: customers can ramp up to what they reserved at any time.",
    "src": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:c02"
    ]
  },
  {
    "id": "dcc-c03",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "When does the hall run out, and when must you act",
    "scenario": "A hall has 1,000 kW of usable power. Contracts total 760 kW today. Over the last 12 months, net new contracts averaged 30 kW per month, and sales expects the same pace. Adding the next block of capacity takes 6 months from approval to ready for customers.",
    "parts": [
      {
        "label": "Months until contracts reach usable capacity",
        "unit": "months",
        "answer": 8,
        "show": "8",
        "tol": 0.1
      },
      {
        "label": "Latest month to approve the next block, counting from today",
        "unit": "month",
        "answer": 2,
        "show": "2",
        "tol": 0,
        "why": "8 months to run out minus 6 months to build = approve by month 2."
      }
    ],
    "work": "Step 1. Remaining = 1,000 − 760 = 240 kW.\nStep 2. Months = 240 ÷ 30 = 8.\nStep 3. Latest approval = 8 − 6 = month 2.\n\nWhat to add when you present it: the forecast is only as good as the 30 kW per month assumption, so show a range (for example 20 and 40 kW per month gives 12 and 6 months). Also check that cooling and space do not run out first; the limit that binds first sets the date.",
    "src": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:c03"
    ]
  },
  {
    "id": "dcc-c04",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-cooling",
    "title": "What PUE costs in dollars",
    "scenario": "A site runs an average IT load of 1,000 kW all year (8,760 hours) at a PUE of 1.4. Power costs $0.08 per kWh.",
    "parts": [
      {
        "label": "Average total facility power",
        "unit": "kW",
        "answer": 1400,
        "show": "1,400",
        "tol": 0
      },
      {
        "label": "Annual facility energy",
        "unit": "kWh",
        "answer": 12264000,
        "show": "12,264,000",
        "tol": 1000
      },
      {
        "label": "Annual energy cost",
        "unit": "$",
        "answer": 981120,
        "show": "$981,120",
        "tol": 100
      },
      {
        "label": "Part of that cost that is overhead, not IT",
        "unit": "$",
        "answer": 280320,
        "show": "$280,320",
        "tol": 100
      }
    ],
    "work": "Step 1. Total power = IT × PUE = 1,000 × 1.4 = 1,400 kW.\nStep 2. Energy = 1,400 × 8,760 = 12,264,000 kWh.\nStep 3. Cost = 12,264,000 × $0.08 = $981,120.\nStep 4. Overhead power = 1,400 − 1,000 = 400 kW. 400 × 8,760 × $0.08 = $280,320.\n\nSo each 0.1 of PUE on this site is worth about $70,080 a year (100 kW × 8,760 × $0.08).",
    "src": "https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
    "from": [
      "datacenter-ops-prep:c04"
    ]
  },
  {
    "id": "dcc-c05",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-supply",
    "title": "Reorder point and order size for rack PDUs",
    "scenario": "Your team installs about 20 rack PDUs a week, 1,040 a year. The supplier's lead time is 6 weeks. You hold 30 units of safety stock. Placing an order costs $200 in admin and freight setup, and holding one PDU in stock for a year costs $25.",
    "parts": [
      {
        "label": "Reorder point",
        "unit": "units",
        "answer": 150,
        "show": "150",
        "tol": 0
      },
      {
        "label": "Economic order quantity, √(2DS ÷ H)",
        "unit": "units",
        "answer": 129,
        "show": "129",
        "tol": 1.5
      }
    ],
    "work": "Reorder point = demand per week × lead time in weeks + safety stock = 20 × 6 + 30 = 150. When stock on hand falls to 150, order.\n\nEOQ = √(2 × annual demand × order cost ÷ annual holding cost per unit) = √(2 × 1,040 × 200 ÷ 25) = √16,640 = 129.\n\nIn practice you would round to the supplier's pack or pallet size, and the EOQ assumes steady demand and a fixed lead time. If the lead time grows to 10 weeks, the reorder point grows to 230.",
    "src": "https://biz.libretexts.org/Courses/Lumen_Learning/Book:_Saylor_BUS300:_Operations_Management_(Lumen)/09:_Inventory/9.04:_Inventory_Control",
    "from": [
      "datacenter-ops-prep:c05"
    ]
  },
  {
    "id": "dcc-c06",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "Ten-year cost of two UPS bids",
    "scenario": "Two bids for a UPS that will carry an 800 kW IT load around the clock for 10 years. Power costs $0.08 per kWh. Ignore the cost of cooling the losses and ignore discounting.\n\nBid A: price $400,000, efficiency 94.0%, maintenance $18,000 a year.\nBid B: price $460,000, efficiency 96.5%, maintenance $12,000 a year.\n\nLoss = input − output = 800 ÷ efficiency − 800.",
    "parts": [
      {
        "label": "Bid A losses",
        "unit": "kW",
        "answer": 51.06,
        "show": "51.06",
        "tol": 0.2
      },
      {
        "label": "Bid A annual cost of losses",
        "unit": "$",
        "answer": 35786,
        "show": "$35,786",
        "tol": 150
      },
      {
        "label": "Bid A ten-year total cost",
        "unit": "$",
        "answer": 937855,
        "show": "$937,855",
        "tol": 1500
      },
      {
        "label": "Bid B ten-year total cost",
        "unit": "$",
        "answer": 783341,
        "show": "$783,341",
        "tol": 1500
      }
    ],
    "work": "Bid A. Input = 800 ÷ 0.94 = 851.06 kW, so losses = 51.06 kW. 51.06 × 8,760 × $0.08 = $35,786 a year. Ten years: $400,000 + $357,855 + $180,000 = $937,855.\nBid B. Input = 800 ÷ 0.965 = 829.02 kW, so losses = 29.02 kW. 29.02 × 8,760 × $0.08 = $20,334 a year. Ten years: $460,000 + $203,341 + $120,000 = $783,341.\n\nBid B costs $60,000 more to buy and $154,514 less over ten years. Its extra price pays back in about 2.8 years ($60,000 ÷ ($15,452 energy + $6,000 maintenance) a year).\n\nA fuller comparison would add the cooling energy for the losses, a discount rate, lead time, warranty, and service coverage near the site.",
    "src": "https://se.com/uk/en/faqs/FAQ000244215",
    "from": [
      "datacenter-ops-prep:c06"
    ]
  },
  {
    "id": "dcc-c07",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-freight",
    "title": "Density of an LTL shipment",
    "scenario": "You ship one pallet of spare parts by LTL. The pallet is 48 × 40 × 60 inches and weighs 450 lb. The carrier quoted $640. Freight class in the NMFC depends partly on density, in pounds per cubic foot.",
    "parts": [
      {
        "label": "Volume",
        "unit": "cubic feet",
        "answer": 66.67,
        "show": "66.67",
        "tol": 0.2
      },
      {
        "label": "Density",
        "unit": "lb per cubic foot",
        "answer": 6.75,
        "show": "6.75",
        "tol": 0.05
      },
      {
        "label": "Cost per pound",
        "unit": "$",
        "answer": 1.42,
        "show": "$1.42",
        "tol": 0.01
      }
    ],
    "work": "Volume = 48 × 40 × 60 = 115,200 cubic inches ÷ 1,728 = 66.67 cubic feet.\nDensity = 450 ÷ 66.67 = 6.75 lb per cubic foot.\nCost per pound = $640 ÷ 450 = $1.42.\n\nNMFC class rises as density falls: lighter, bulkier freight costs more per pound to move. Classes run from 50 to 500, and the exact class comes from the NMFC item for the commodity. Measure the real pallet: a wrong class leads to a reclassification charge.",
    "src": "https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class",
    "from": [
      "datacenter-ops-prep:c07"
    ]
  },
  {
    "id": "dcc-c08",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-supply",
    "title": "Back-schedule a switchgear order",
    "scenario": "A new hall needs its main switchgear on site in week 52 of the project. The supplier quotes: 6 weeks for submittal drawings and your approval, 40 weeks of manufacturing, 2 weeks of factory witness testing, and 3 weeks of freight.",
    "parts": [
      {
        "label": "Latest week to place the order",
        "unit": "week",
        "answer": 1,
        "show": "1",
        "tol": 0
      },
      {
        "label": "If drawing approval slips 4 weeks and nothing else changes, the arrival week",
        "unit": "week",
        "answer": 56,
        "show": "56",
        "tol": 0
      }
    ],
    "work": "Total lead time = 6 + 40 + 2 + 3 = 51 weeks. Latest order = 52 − 51 = week 1.\nA 4 week slip in approval pushes every later step: arrival = 52 + 4 = week 56, unless the supplier can shorten manufacturing or you pay to expedite freight.\n\nThis is why owners buy long-lead electrical gear themselves (owner-furnished, contractor-installed) and track suppliers by milestone, not only by ship date.",
    "src": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
    "from": [
      "datacenter-ops-prep:c08"
    ]
  },
  {
    "id": "ana-k01",
    "type": "calc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "stats"
    ],
    "asks": "analytics#ab-design",
    "title": "How many customers and days an A/B test needs",
    "scenario": "You plan an A/B test of a new checkout page. Spend per customer has a standard deviation of $30. The team wants to detect a change of $1 in average spend, at 95% confidence and 80% power (an 80% chance of detecting a change that is really there).\n\nUse the rule of thumb from Kohavi and coauthors: n = 16 x (standard deviation squared) / (change squared) customers in each group. For 90% power, use 21 in place of 16.\n\nAbout 3,600 customers reach checkout each day, split evenly between the two groups.",
    "parts": [
      {
        "label": "Customers needed in each group to detect $1",
        "unit": "customers",
        "answer": 14400,
        "show": "14,400",
        "tol": 1,
        "why": "16 x 30 x 30 / (1 x 1) = 16 x 900 = 14,400."
      },
      {
        "label": "Customers needed in each group to detect $0.50",
        "unit": "customers",
        "answer": 57600,
        "show": "57,600",
        "tol": 1,
        "why": "16 x 900 / (0.5 x 0.5) = 57,600. Half the change needs 4 times the customers."
      },
      {
        "label": "Customers needed in each group to detect $1 at 90% power",
        "unit": "customers",
        "answer": 18900,
        "show": "18,900",
        "tol": 1,
        "why": "21 x 900 / 1 = 18,900."
      },
      {
        "label": "Days the $1 test at 80% power needs",
        "unit": "days",
        "answer": 8,
        "show": "8",
        "tol": 0,
        "why": "Two groups x 14,400 = 28,800 customers. 28,800 / 3,600 a day = 8 days."
      },
      {
        "label": "Days to run it, rounded up to whole weeks",
        "unit": "days",
        "answer": 14,
        "show": "14",
        "tol": 0,
        "why": "8 days is more than one week, so run two full weeks."
      }
    ],
    "work": "Per group for $1: 16 x 30 x 30 / (1 x 1) = 14,400.\nPer group for $0.50: 16 x 900 / (0.5 x 0.5) = 57,600. The change is squared, so half the change needs 4 times the customers.\nPer group at 90% power: 21 x 900 / 1 = 18,900.\nDays: 2 x 14,400 = 28,800 customers, and 28,800 / 3,600 a day = 8 days.\nWhole weeks: 14 days. Kohavi and coauthors strongly recommend running a test for at least a week or two, in whole weeks, so that weekday and weekend customers are both in it.\n\nSay it like this: \"To detect a $1 change in spend at 80% power, we need about 14,400 customers in each group, which takes 8 days at our traffic. I would run it for two full weeks so that every day of the week is covered. To detect $0.50, the test needs four times as many customers: 32 days, so five full weeks.\"",
    "src": "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf",
    "from": [
      "analyst-interview:ana-k01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-k02",
    "type": "calc",
    "roles": [
      "analyst"
    ],
    "topics": [
      "case",
      "metrics"
    ],
    "title": "Find the weak step in a loan application funnel",
    "scenario": "A lender's online loan funnel had these counts last month:\n\n- 50,000 visits to the loan page\n- 8,000 started applications\n- 3,200 submitted applications\n- 1,600 approved\n- 1,200 funded (the money was paid out)\n\nA step rate is the count at a step divided by the count at the step before it. Give each answer as a percent unless the label says otherwise.",
    "parts": [
      {
        "label": "Start rate (started / visits)",
        "unit": "%",
        "answer": 16,
        "show": "16",
        "tol": 0.1
      },
      {
        "label": "Submit rate (submitted / started)",
        "unit": "%",
        "answer": 40,
        "show": "40",
        "tol": 0.1
      },
      {
        "label": "Approval rate (approved / submitted)",
        "unit": "%",
        "answer": 50,
        "show": "50",
        "tol": 0.1
      },
      {
        "label": "Funding rate (funded / approved)",
        "unit": "%",
        "answer": 75,
        "show": "75",
        "tol": 0.1
      },
      {
        "label": "Overall conversion (funded / visits)",
        "unit": "%",
        "answer": 2.4,
        "show": "2.4",
        "tol": 0.05,
        "why": "1,200 / 50,000 = 2.4%, the same as 16% x 40% x 50% x 75%."
      },
      {
        "label": "Funded loans if the submit rate rose to 45% and the other rates held",
        "unit": "loans",
        "answer": 1350,
        "show": "1,350",
        "tol": 1,
        "why": "8,000 x 45% = 3,600 submitted. 3,600 x 50% = 1,800 approved. 1,800 x 75% = 1,350 funded."
      }
    ],
    "work": "Start: 8,000 / 50,000 = 16%.\nSubmit: 3,200 / 8,000 = 40%.\nApprove: 1,600 / 3,200 = 50%.\nFund: 1,200 / 1,600 = 75%.\nOverall: 1,200 / 50,000 = 2.4%, which is also 16% x 40% x 50% x 75%.\nAt a 45% submit rate: 8,000 x 45% = 3,600 submitted, then 1,800 approved, then 1,350 funded. That is 150 more funded loans a month.\n\nSay it like this: \"Six in ten people who start the form never submit it, so that is where I would look first: at which field they stop, and on which device. Raising the submit rate from 40% to 45% would add about 150 funded loans a month if the later steps hold. Before counting on that, I would check that the extra applicants are approved at the same rate.\"",
    "src": "https://support.google.com/analytics/answer/9327974",
    "from": [
      "analyst-interview:ana-k02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "pm-c01",
    "type": "calc",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost"
    ],
    "asks": "pm-cost pm-forecast",
    "title": "Build a three-line cost sheet",
    "scenario": "Build the monthly cost sheet for three cost codes. Concrete: revised budget $800,000, actual cost to date $520,000, open commitments $200,000, uncommitted work left $60,000. Electrical: revised budget $1,500,000, actual $900,000, open commitments $450,000, uncommitted work left $250,000. General conditions: revised budget $600,000, actual $420,000, and 5 months left at $40,000 a month. The project also holds $150,000 of contingency outside these codes. Cost to complete is open commitments plus uncommitted work, and EAC is actual cost plus cost to complete.",
    "parts": [
      {
        "label": "EAC for electrical",
        "unit": "$",
        "answer": 1600000,
        "show": "1,600,000",
        "tol": 0
      },
      {
        "label": "Total EAC for the three codes",
        "unit": "$",
        "answer": 3000000,
        "show": "3,000,000",
        "tol": 0
      },
      {
        "label": "Total variance, revised budget minus EAC",
        "unit": "$",
        "answer": -100000,
        "show": "-100,000",
        "tol": 0,
        "why": "A negative variance is an overrun."
      },
      {
        "label": "Percent complete, cost to cost (actual over EAC)",
        "unit": "%",
        "answer": 61.33,
        "show": "61.3",
        "tol": 0.1
      },
      {
        "label": "Contingency left after covering the overrun",
        "unit": "$",
        "answer": 50000,
        "show": "50,000",
        "tol": 0
      }
    ],
    "work": "Step 1. Cost to complete: concrete 200,000 + 60,000 = 260,000; electrical 450,000 + 250,000 = 700,000; general conditions 5 x 40,000 = 200,000.\nStep 2. EAC: concrete 520,000 + 260,000 = 780,000; electrical 900,000 + 700,000 = 1,600,000; general conditions 420,000 + 200,000 = 620,000.\nStep 3. Total EAC = 780,000 + 1,600,000 + 620,000 = 3,000,000. Total revised budget = 800,000 + 1,500,000 + 600,000 = 2,900,000.\nStep 4. Variance = 2,900,000 - 3,000,000 = -100,000: concrete +20,000, electrical -100,000, general conditions -20,000.\nStep 5. Percent complete = (520,000 + 900,000 + 420,000) / 3,000,000 = 1,840,000 / 3,000,000 = 61.3%.\nStep 6. Contingency left = 150,000 - 100,000 = 50,000.\n\nSay it in one line: \"We forecast $3.0 million against a $2.9 million budget. Electrical drives the $100,000 overrun, and contingency covers it with $50,000 left, so I'd look hard at the $250,000 of electrical work not yet bought.\"",
    "src": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-rounds-2026-12-23:pm-c01"
    ]
  },
  {
    "id": "dcc-c09",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-supply",
    "title": "Safety stock when the lead time varies too",
    "scenario": "A distribution center uses an average of 50 units a day of one part, with a standard deviation of 10 units a day. The supplier's lead time averages 16 days, with a standard deviation of 3 days. You want a 95% cycle service level, so z = 1.65.",
    "parts": [
      {
        "label": "Safety stock if only demand varied (lead time fixed at 16 days)",
        "unit": "units",
        "answer": 66,
        "show": "66",
        "tol": 1
      },
      {
        "label": "Safety stock with both demand and lead time varying",
        "unit": "units",
        "answer": 256,
        "show": "256",
        "tol": 2
      },
      {
        "label": "Reorder point with both varying",
        "unit": "units",
        "answer": 1056,
        "show": "1,056",
        "tol": 2
      }
    ],
    "work": "Demand only: safety stock = z × σd × √L = 1.65 × 10 × √16 = 1.65 × 10 × 4 = 66.\n\nBoth vary: σ over the lead time = √(L × σd² + d² × σL²) = √(16 × 100 + 2,500 × 9) = √(1,600 + 22,500) = √24,100 = 155.2. Safety stock = 1.65 × 155.2 = 256.\n\nReorder point = average demand over the lead time + safety stock = 50 × 16 + 256 = 1,056.\n\nThe lead time term (22,500) is about 14 times the demand term (1,600), so the supplier's reliability drives this safety stock. If the supplier held its lead time to within 1 day (σL = 1), σ would be √(1,600 + 2,500) = 64.0 and safety stock about 106.",
    "src": "https://web.stanford.edu/class/msande262/coursework/LectureNotes_14April2004.pdf",
    "from": [
      "supply-gaps-2026-12-23:dcc-c09"
    ]
  },
  {
    "id": "dcc-c10",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-ie",
    "title": "Balance a line to takt",
    "scenario": "An assembly line has 420 minutes of working time a day and must make 280 units a day. The tasks for one unit add up to 330 seconds of work. After balancing, the line has the minimum number of stations and its slowest station takes exactly the takt time.",
    "parts": [
      {
        "label": "Takt time",
        "unit": "seconds",
        "answer": 90,
        "show": "90",
        "tol": 0
      },
      {
        "label": "Minimum number of stations",
        "unit": "stations",
        "answer": 4,
        "show": "4",
        "tol": 0
      },
      {
        "label": "Balance efficiency",
        "unit": "%",
        "answer": 91.7,
        "show": "91.7",
        "tol": 0.1
      }
    ],
    "work": "Takt = available time ÷ demand = 420 × 60 ÷ 280 = 25,200 ÷ 280 = 90 seconds.\n\nMinimum stations = work content ÷ takt, rounded up = 330 ÷ 90 = 3.67, so 4.\n\nBalance efficiency = work content ÷ (stations × cycle time) = 330 ÷ (4 × 90) = 330 ÷ 360 = 91.7%. The other 30 seconds of each cycle are idle, spread over the stations.\n\nIf demand rose to 336 a day, takt would fall to 75 seconds, the minimum would become 330 ÷ 75 = 4.4, so 5 stations, and every station above 75 seconds would have to be rebalanced.",
    "src": "https://faculty.ksu.edu.sa/sites/default/files/line_balancing.pdf",
    "from": [
      "supply-gaps-2026-12-23:dcc-c10"
    ]
  },
  {
    "id": "dcc-c11",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-demand",
    "title": "Score a demand forecast",
    "scenario": "Four weeks of actual demand were 100, 120, 90 and 130. The forecasts for those weeks were 110, 105, 95 and 115. Take the error as actual minus forecast.",
    "parts": [
      {
        "label": "Bias (mean error)",
        "unit": "units",
        "answer": 3.75,
        "show": "3.75",
        "tol": 0.01
      },
      {
        "label": "MAD",
        "unit": "units",
        "answer": 11.25,
        "show": "11.25",
        "tol": 0.01
      },
      {
        "label": "Tracking signal",
        "unit": "",
        "answer": 1.33,
        "show": "1.33",
        "tol": 0.01
      },
      {
        "label": "Weighted MAPE",
        "unit": "%",
        "answer": 10.2,
        "show": "10.2",
        "tol": 0.1
      }
    ],
    "work": "Errors: 100 − 110 = −10, 120 − 105 = 15, 90 − 95 = −5, 130 − 115 = 15.\n\nBias = (−10 + 15 − 5 + 15) ÷ 4 = 15 ÷ 4 = 3.75 units: slightly low on average.\n\nMAD = (10 + 15 + 5 + 15) ÷ 4 = 45 ÷ 4 = 11.25 units.\n\nTracking signal = sum of errors ÷ MAD = 15 ÷ 11.25 = 1.33, well inside −4 to 4, so no sign of lasting bias yet.\n\nWeighted MAPE = sum of absolute errors ÷ sum of actuals = 45 ÷ 440 = 10.2%.",
    "src": "https://scm.ncsu.edu/scm-articles/article/measuring-forecast-accuracy-approaches-to-forecasting-a-tutorial",
    "from": [
      "supply-gaps-2026-12-23:dcc-c11"
    ]
  },
  {
    "id": "dcc-c12",
    "type": "calc",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "level": "Easy",
    "title": "Percentages out loud",
    "scenario": "A buyer had to solve a small puzzle with percentages out loud, and was then asked: \"Are you sure?\" Do these without a calculator. Say how you get there, and how you check it.\n\n**A.** A price of $200 goes up by 10%, and then down by 10%.\n**B.** A supplier takes 5% off, and then another 5% off the new price.\n**C.** $540 is the price with a fee of 8% on top.\n**D.** A part cost $80 last year, and costs $92 now.\n**E.** A price falls by 20%, and later goes back to where it was.",
    "parts": [
      {
        "label": "A. The price at the end",
        "unit": "$",
        "answer": 198,
        "show": "$198",
        "tol": 0
      },
      {
        "label": "B. Both discounts together",
        "unit": "%",
        "answer": 9.75,
        "show": "9.75",
        "tol": 0.01
      },
      {
        "label": "C. The price without the fee",
        "unit": "$",
        "answer": 500,
        "show": "$500",
        "tol": 0
      },
      {
        "label": "D. The increase",
        "unit": "%",
        "answer": 15,
        "show": "15",
        "tol": 0
      },
      {
        "label": "E. The increase that brings it back",
        "unit": "%",
        "answer": 25,
        "show": "25",
        "tol": 0
      }
    ],
    "work": "**A.** 10% of $200 is $20, so $220. Then 10% of $220 is $22, so $198. The second 10% is taken from a larger price.\n\n**B.** Start with $100: $95.00, then 5% of $95 is $4.75, so $90.25. Together that is 9.75%, and not 10%.\n\n**C.** $540 is 108% of the price. $540 ÷ 1.08 = $500. The check: 8% of $500 is $40. If you take 8% off $540, you get $496.80, which is wrong.\n\n**D.** The difference is $12. $12 ÷ $80 = 15%. Always divide by the old price.\n\n**E.** Start with $100: it falls to $80. To get back it needs $20, and $20 is 25% of $80.\n\n**\"Are you sure?\"** Say yes, and show the check: go backwards, or try it with $100.",
    "basis": "original",
    "from": [
      "plan-review-2026-12-24:dcc-c12"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  }
]);
