// Term cards, primary topic Budget, earned value and KPIs. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "planned-value",
    "term": "Planned value",
    "full": "Planned value (PV), also budgeted cost of work scheduled (BCWS)",
    "topic": "cost",
    "match": [
      "planned value",
      "PV",
      "BCWS"
    ],
    "short": "The budget for the work scheduled to be done by the status date.",
    "more": "Summed over time it forms the S-curve of the performance measurement baseline.",
    "ex": "By week 10 the plan says $250,000 of work should be done, so PV = $250,000.",
    "vs": "Earned value is the budget for the work actually done, not the work planned.",
    "test": "Be ready to say which of PV, EV and AC goes into SV, CV, SPI and CPI.",
    "see": [
      "earned-value",
      "actual-cost"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:planned-value"
    ]
  },
  {
    "id": "earned-value",
    "term": "Earned value",
    "full": "Earned value (EV), also budgeted cost of work performed (BCWP)",
    "topic": "cost",
    "match": [
      "earned value",
      "EV",
      "EVM",
      "BCWP"
    ],
    "short": "The budget for the work actually completed by the status date.",
    "more": "It should be measured objectively, for example by milestones met or units installed. A task earns its full budget when it is complete, whatever it cost.",
    "ex": "A $40,000 task that is half done by physical count has earned $20,000.",
    "vs": "Actual cost is what was spent. EV is what the completed work was budgeted to cost.",
    "test": "Why not just compare spend with plan? Because spend says nothing about how much work was done.",
    "see": [
      "planned-value",
      "actual-cost",
      "cost-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:earned-value"
    ]
  },
  {
    "id": "actual-cost",
    "term": "Actual cost",
    "full": "Actual cost (AC), also actual cost of work performed (ACWP)",
    "topic": "cost",
    "match": [
      "actual cost",
      "actual costs",
      "ACWP"
    ],
    "short": "The cost actually incurred and recorded for the work performed.",
    "more": "It must cover the same work and the same period as EV, or the comparison is meaningless.",
    "ex": "The team spent $180,000 to complete work budgeted at $200,000.",
    "vs": "Funding and invoices paid can differ from AC because of timing; EVM compares recorded cost with earned value.",
    "test": "Accrual lag can make CV look good. Ask whether all costs for the work are recorded.",
    "see": [
      "earned-value",
      "cost-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:actual-cost"
    ]
  },
  {
    "id": "schedule-variance",
    "term": "Schedule variance",
    "full": "Schedule variance (SV)",
    "topic": "cost",
    "match": [
      "schedule variance",
      "SV"
    ],
    "short": "SV = EV - PV: how much more or less work was done than planned, in budget dollars.",
    "more": "Negative means behind plan. It is in dollars, not days, and it returns to zero at completion even if the project was late.",
    "ex": "EV $200,000 - PV $250,000 = SV -$50,000.",
    "vs": "Schedule slip in days comes from the schedule and the critical path, not from SV.",
    "test": "A late project ends with SV = 0. Explain why and say you check the dates in the schedule.",
    "see": [
      "spi",
      "cost-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:schedule-variance"
    ]
  },
  {
    "id": "cost-variance",
    "term": "Cost variance",
    "topic": "cost",
    "match": [
      "cost variance",
      "cost variances"
    ],
    "short": "CV = EV - AC: whether the work done cost more or less than its budget.",
    "more": "Negative means over budget for the work done. It is the basis for CPI and for estimates at completion.",
    "ex": "EV $200,000 - AC $180,000 = CV +$20,000, under budget.",
    "vs": "Spend against plan (AC - PV) is not a cost variance, because it ignores how much work was done.",
    "test": "Both variances start from EV. Get the order right and say what the sign means.",
    "see": [
      "cpi",
      "schedule-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cost-variance"
    ]
  },
  {
    "id": "spi",
    "term": "SPI",
    "full": "Schedule performance index",
    "topic": "cost",
    "match": [
      "SPI",
      "schedule performance index"
    ],
    "short": "SPI = EV / PV: work done per dollar of work planned.",
    "more": "Below 1.0 means behind plan. It loses meaning late in a project and returns to 1.0 at completion.",
    "ex": "EV $480,000 / PV $640,000 = 0.75.",
    "vs": "CPI uses AC in the denominator and measures cost efficiency.",
    "test": "Do not use SPI alone to judge a late finish. Check the critical path.",
    "see": [
      "schedule-variance",
      "cpi"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:spi"
    ]
  },
  {
    "id": "cpi",
    "term": "CPI",
    "full": "Cost performance index",
    "topic": "cost",
    "match": [
      "CPI",
      "cost performance index"
    ],
    "short": "CPI = EV / AC: budgeted value earned per dollar spent.",
    "more": "Below 1.0 means the work cost more than planned. GAO notes cumulative CPI tends to stay stable once a program is about 20% complete.",
    "ex": "EV $320,000 / AC $400,000 = 0.8: each dollar spent earned 80 cents of planned work.",
    "vs": "SPI measures progress against plan. CPI measures cost efficiency.",
    "test": "Use it to forecast: EAC = BAC / CPI if the current efficiency is expected to continue.",
    "see": [
      "eac",
      "cost-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cpi"
    ]
  },
  {
    "id": "eac",
    "term": "Estimate at completion",
    "full": "Estimate at completion (EAC)",
    "topic": "cost",
    "match": [
      "EAC",
      "estimate at completion",
      "estimate to complete",
      "variance at completion"
    ],
    "short": "The forecast total cost of the project: actual cost so far plus the forecast cost of the remaining work.",
    "more": "General form: `EAC = AC + (BAC - EV) / index`. With CPI as the index this equals `BAC / CPI`. ETC = EAC - AC and VAC = BAC - EAC.",
    "ex": "BAC $800,000, CPI 0.8: EAC $1,000,000, ETC $600,000, VAC -$200,000.",
    "vs": "BAC is the original budget. EAC is the current forecast.",
    "test": "Give a range, not one number: cumulative CPI tends to be a best case, and CPI x SPI gives a higher EAC when the project is behind schedule.",
    "see": [
      "cpi",
      "spi"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:eac"
    ]
  },
  {
    "id": "management-reserve",
    "term": "Management reserve",
    "topic": "cost",
    "match": [
      "management reserve",
      "contingency reserve"
    ],
    "short": "Budget held back for unplanned in-scope work, outside the performance measurement baseline.",
    "more": "When allocated it becomes part of the baseline for that work. It cannot be used to offset existing cost variances. Organizations define contingency and management reserve differently, so ask which definitions apply.",
    "ex": "A $600,000 reserve funds an unexpected extra test campaign that is within scope.",
    "vs": "In PMI usage, a contingency reserve sits inside the cost or schedule baseline for identified risks, and management reserve sits outside it for unforeseen work within scope. GAO uses the labels the other way: management reserve for known unknowns, and contingency for unknown unknowns, held at or above the government program office. In the DOJ guide, contingency reserve is the department-held reserve.",
    "test": "Can you use reserve to clear an overrun before a review? No, that hides real performance.",
    "see": [
      "pmb",
      "cost-variance"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:management-reserve"
    ]
  },
  {
    "id": "pmb",
    "term": "Performance measurement baseline",
    "full": "Performance measurement baseline (PMB)",
    "topic": "cost",
    "match": [
      "performance measurement baseline",
      "PMB",
      "cost baseline"
    ],
    "short": "The time-phased budget plan against which cost and schedule performance are measured.",
    "more": "It is built from the budgets of control accounts plus undistributed budget. Management reserve sits outside it; PMB plus reserve gives the total allocated budget.",
    "ex": "Control accounts $9.0M + undistributed $0.4M = PMB $9.4M; with $0.6M reserve, total $10.0M.",
    "vs": "Funding is when money is available. The PMB is when the work is planned to be done.",
    "test": "Where does management reserve sit? Outside the PMB, until it is allocated to specific work.",
    "see": [
      "management-reserve",
      "planned-value"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:pmb"
    ]
  },
  {
    "id": "kpi",
    "term": "KPI",
    "full": "Key performance indicator",
    "topic": "cost",
    "match": [
      "KPI",
      "KPIs",
      "key performance indicator"
    ],
    "short": "A small set of measures that show whether a program is meeting its goals.",
    "more": "A good KPI has a clear definition, inputs the measured team cannot easily shift, and a target linked to an action.",
    "ex": "Install cycle time measured from order receipt in the ordering system, not from a date a scheduler types in.",
    "vs": "A metric is any measurement. A KPI is one of the few chosen to steer decisions. An OKR is a goal: the objective says where you want to go, and the key results show in numbers how close you are.",
    "test": "Be ready to name a KPI that can be gamed and how you would harden it.",
    "see": [
      "leading-indicator",
      "utilization",
      "mape"
    ],
    "topics": [
      "cost",
      "metrics",
      "dashboards"
    ],
    "roles": [
      "pm",
      "bi-ae"
    ],
    "from": [
      "pm-prep:kpi"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "leading-indicator",
    "term": "Leading and lagging indicators",
    "topic": "cost",
    "match": [
      "leading indicator",
      "leading indicators",
      "lagging indicator",
      "lagging indicators"
    ],
    "short": "Leading indicators are early measures that move before the result, such as preventive work done on time or accounts already 30 days late; lagging indicators count results that already happened.",
    "more": "Lagging indicators confirm outcomes. Leading indicators give time to act before the outcome is set.",
    "ex": "Program: share of sites with readiness checks done 2 weeks ahead (leading); cutovers missed last month (lagging). Lending: share of accounts 30 or more days late at month 3 (leading); the loss at month 12 (lagging).",
    "vs": "A progress count (sites done so far) is lagging, even though it looks like progress.",
    "test": "Pair each lagging KPI with a leading one that the team can influence this week.",
    "see": [
      "kpi"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:leading-indicator"
    ]
  },
  {
    "id": "utilization",
    "term": "Utilization",
    "topic": "cost",
    "match": [
      "utilization",
      "utilisation"
    ],
    "short": "The share of available capacity in use; for a queue, arrival rate divided by service rate.",
    "more": "In a simple M/M/1 queue, average time in system is 1 / (mu - lambda), which grows fast as utilization nears 100%.",
    "ex": "Service rate 10 per day: 9 arrivals give 1 day in system; 9.5 arrivals give 2 days.",
    "vs": "High utilization looks efficient but makes customers wait. Throughput and turnaround are the outcomes to watch.",
    "test": "Why not target 100% utilization? Queues and wait times grow without bound.",
    "see": [
      "kpi",
      "contracted-capacity",
      "drawn-power"
    ],
    "topics": [
      "cost",
      "capacity"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:utilization",
      "datacenter-ops-prep:utilization"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:utilization",
        "term": "Utilization",
        "short": "Used or committed capacity as a share of usable capacity.",
        "more": "State the basis: contracted ÷ usable or drawn ÷ usable give different numbers.",
        "ex": "Contracted 850 of 1,000 kW usable: 85% utilization.",
        "vs": "Not the same as server CPU utilization.",
        "test": "Always name the numerator and the denominator."
      }
    ]
  },
  {
    "id": "mape",
    "term": "MAPE",
    "full": "Mean absolute percentage error",
    "topic": "cost",
    "match": [
      "MAPE",
      "mean absolute percentage error",
      "MASE"
    ],
    "short": "The average of the absolute forecast errors expressed as a percentage of actuals.",
    "more": "It is undefined when an actual is zero and extreme when actuals are small. Scaled errors such as MASE compare accuracy across series of different sizes.",
    "ex": "A 2-unit part forecast at 6 has a 200% error and can dominate a program-wide average.",
    "vs": "MAE is in units, so it cannot compare parts with very different volumes.",
    "test": "Pick a forecast accuracy measure that suits low-volume and zero-demand items.",
    "see": [
      "kpi",
      "safety-stock"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:mape"
    ]
  },
  {
    "id": "safety-stock",
    "term": "Safety stock and reorder point",
    "topic": "cost",
    "match": [
      "safety stock",
      "reorder points",
      "buffer stock"
    ],
    "short": "The reorder point is expected demand during the lead time plus safety stock; safety stock covers the variation.",
    "more": "Safety stock = z x standard deviation of lead-time demand. A 95% cycle service level uses z = 1.65. Variable lead times need more safety stock.",
    "ex": "25 units per day x 8 days = 200, plus 1.65 x 40 = 66, gives a reorder point of 266 units.",
    "vs": "Cycle service level is the chance of no stockout per cycle; fill rate is the share of demand met from stock.",
    "test": "Show the math, and say that cutting lead-time variability can lower safety stock.",
    "see": [
      "mape",
      "reorder-point",
      "eoq"
    ],
    "topics": [
      "cost",
      "supply"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:safety-stock",
      "datacenter-ops-prep:safety-stock"
    ],
    "full": "buffer stock",
    "also": [
      {
        "from": "datacenter-ops-prep:safety-stock",
        "term": "Safety stock",
        "short": "Extra stock held against variation in demand or lead time.",
        "more": "A common formula is Z × standard deviation of demand during lead time, with Z set by the service level.",
        "ex": "20 spare PDUs held above expected use during the lead time.",
        "vs": "Cycle stock is the stock used between orders.",
        "test": "More safety stock costs money to hold; less raises stockout risk."
      }
    ]
  },
  {
    "id": "capex",
    "term": "Capex and opex",
    "full": "Capital expenditure (capex) and operating expense (opex)",
    "topic": "cost",
    "match": [
      "capex",
      "opex",
      "capital expenditure",
      "operating expense"
    ],
    "short": "Capex buys or builds an asset that lasts more than a year; opex is the cost of running the business in the current period.",
    "more": "Capex is recorded as an asset and depreciated over its useful life; opex is an expense when it is incurred. Edge cases, such as software and cloud costs, follow company policy, which the accounting team sets.",
    "ex": "Servers for a new hall are capex. Their yearly support contract and the hall's power bill are opex.",
    "vs": "A repair that only keeps an asset working is generally an expense, not capex, under IRS Publication 946.",
    "test": "Expect to tag budget lines as capital or operating, and to say who decides an edge case: the accounting team.",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-controls-2026-12-23:capex"
    ]
  },
  {
    "id": "change-event",
    "term": "Change event",
    "topic": "cost",
    "match": [
      "change event",
      "potential change order",
      "PCO"
    ],
    "short": "A record of something that may change the cost or time of a construction job, logged before it is priced.",
    "more": "In Procore a change event can be created from an RFI. Once priced, a change that is not approved yet is a potential change order (PCO). Only a signed change order amends the contract and lets you bill the work.",
    "ex": "The owner asks for 40 more outlets: log a change event today, add the subcontractor's price next week, and bill after the change order is signed.",
    "vs": "A change order is the signed, approved change. A change event is only the first record that a change may come.",
    "test": "Say that you log the event at once, so the exposure shows in the forecast before the price is known.",
    "see": [
      "change-order",
      "eac"
    ],
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-controls-2026-12-23:change-event"
    ]
  }
]);
