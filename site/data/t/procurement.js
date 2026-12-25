// Term cards, primary topic Procurement and sourcing. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "bid-leveling",
    "term": "Bid leveling",
    "full": "bid tabulation",
    "topic": "procurement",
    "match": [
      "bid leveling",
      "bid levelling",
      "leveled bids",
      "bid tab",
      "bid tabulation"
    ],
    "short": "Adjusting bids to the same scope so their prices can be compared fairly.",
    "more": "Missing items are priced or clarified, exceptions to the specification are listed, and freight, startup, and warranty are put on the same basis.",
    "ex": "One chiller bid excludes freight; you add the freight estimate before comparing.",
    "vs": "Not negotiation. Leveling comes first, then negotiation.",
    "test": "Aligned names bid evaluation and leveling as a duty.",
    "see": [
      "request-for-proposal",
      "tco",
      "weighted-scorecard"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:bid-leveling"
    ]
  },
  {
    "id": "tco",
    "term": "TCO",
    "full": "total cost of ownership",
    "topic": "procurement",
    "match": [
      "TCO",
      "total cost of ownership",
      "life cycle cost",
      "life-cycle cost"
    ],
    "short": "All costs over the life of an asset: purchase, freight, installation, energy, maintenance, downtime, and disposal.",
    "more": "For equipment that runs all year, energy often outweighs the price difference between bids.",
    "ex": "A UPS at 97% efficiency instead of 95% saves about $15,000 a year on a 1,000 kW load at $0.08 per kWh.",
    "vs": "Price is one input to TCO, not the same thing.",
    "test": "Show the TCO period, the energy price, and the discount rate if you use one.",
    "see": [
      "bid-leveling",
      "weighted-scorecard"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:tco"
    ]
  },
  {
    "id": "weighted-scorecard",
    "term": "Weighted scorecard",
    "full": "weighted evaluation matrix",
    "topic": "procurement",
    "match": [
      "weighted scorecard",
      "weighted score",
      "evaluation matrix",
      "weighted criteria"
    ],
    "short": "A table that scores each supplier on agreed criteria, multiplies each score by the criterion's weight, and sums.",
    "more": "Weights must add to 100% and be set before bids arrive.",
    "ex": "Price 40%, lead time 30%, quality 20%, service 10%; supplier Y scores 4.1 of 5.",
    "vs": "A supplier scorecard measures performance after award; a weighted evaluation compares bids before award.",
    "test": "Always recompute a scorecard you are handed.",
    "see": [
      "supplier-scorecard",
      "tco",
      "request-for-proposal"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:weighted-scorecard"
    ]
  },
  {
    "id": "purchase-order",
    "term": "Purchase order",
    "full": "PO",
    "topic": "procurement",
    "match": [
      "purchase order",
      "PO"
    ],
    "short": "The buyer's document that commits to buy stated goods at a stated price, quantity, and delivery date.",
    "more": "The supplier's acknowledgment confirms the order and often the delivery date.",
    "ex": "PO 7730 for six generators, delivery week 40, at $1.1 million each.",
    "vs": "A quotation is the supplier's price; the PO is the buyer's commitment.",
    "test": "Track the acknowledged date, not only the requested one.",
    "see": [
      "request-for-quotation",
      "three-way-match",
      "change-order"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:purchase-order"
    ]
  },
  {
    "id": "back-charge",
    "term": "Back charge",
    "full": "",
    "topic": "procurement",
    "match": [
      "back charge",
      "back charges",
      "backcharge"
    ],
    "short": "A cost the buyer charges back to a supplier or contractor for work the buyer had to do or fix because of them.",
    "more": "Usually deducted from a payment after notice and evidence.",
    "ex": "Equipment arrives damaged; the owner pays a crew to repair it and back charges the supplier $12,000.",
    "vs": "Not a penalty for being late; that is liquidated damages.",
    "test": "Vantage names back charges in its Senior Procurement Analyst posting.",
    "see": [
      "change-order",
      "liquidated-damages"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:back-charge"
    ]
  },
  {
    "id": "liquidated-damages",
    "term": "Liquidated damages",
    "full": "LDs",
    "topic": "procurement",
    "match": [
      "liquidated damages",
      "LDs"
    ],
    "short": "A sum agreed in the contract that the supplier pays per day or week of late delivery.",
    "more": "The FAR allows them when timely delivery is so important that delay causes damage that is hard to estimate, and says they are not punitive.",
    "ex": "$5,000 per day of late delivery, capped at 10% of the contract value.",
    "vs": "A penalty meant to punish is not enforceable in many places; LDs estimate the damage in advance.",
    "test": "Ask about the cap and whether LDs are the sole remedy.",
    "see": [
      "purchase-order",
      "back-charge"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:liquidated-damages"
    ]
  },
  {
    "id": "three-way-match",
    "term": "Three-way match",
    "full": "",
    "topic": "procurement",
    "match": [
      "three-way match",
      "three way match",
      "3-way match",
      "two-way match"
    ],
    "short": "A control that pays an invoice only when the PO, the receipt record, and the invoice agree on quantity and price.",
    "more": "It catches billing for goods not received and prices above the order.",
    "ex": "Invoice for 10 units at $500; PO says $480; receipt shows 8. The invoice is held.",
    "vs": "A two-way match checks only PO against invoice.",
    "test": "Know what to do with a mismatch: hold, ask, and correct the record that is wrong.",
    "see": [
      "purchase-order",
      "procure-to-pay"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:three-way-match"
    ]
  },
  {
    "id": "procure-to-pay",
    "term": "Procure to pay",
    "full": "P2P",
    "topic": "procurement",
    "match": [
      "procure to pay",
      "procure-to-pay",
      "purchase to pay",
      "P2P"
    ],
    "short": "The whole process from a need to the supplier being paid: requisition, approval, PO, receipt, invoice, match, payment.",
    "more": "ERP systems such as NetSuite or Oracle run it; Nebius names PO to receipt work in its logistics posting.",
    "ex": "A site requests spares; purchasing issues a PO; the dock receives; AP matches and pays.",
    "vs": "Source to pay adds the sourcing and contract steps at the front. A purchase requisition is an internal request to buy; the purchase order is the commitment sent to the supplier.",
    "test": "Expect questions on where errors happen in this chain.",
    "see": [
      "purchase-order",
      "three-way-match"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:procure-to-pay"
    ]
  },
  {
    "id": "ofci",
    "term": "OFCI",
    "full": "owner-furnished, contractor-installed",
    "topic": "procurement",
    "match": [
      "OFCI",
      "owner-furnished",
      "owner furnished",
      "CFCI",
      "contractor-furnished"
    ],
    "short": "The owner buys the equipment and the contractor installs it.",
    "more": "Used for long-lead items to order early, standardize across sites, and buy in volume. The owner carries the delivery risk.",
    "ex": "The owner orders generators 18 months ahead; the contractor sets and connects them.",
    "vs": "CFCI: the contractor buys and installs.",
    "test": "Vantage's procurement analyst posting centers on the OFCI package.",
    "see": [
      "long-lead",
      "purchase-order"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:ofci"
    ]
  },
  {
    "id": "sole-source",
    "term": "Sole source",
    "full": "",
    "topic": "procurement",
    "match": [
      "sole source",
      "sole-source",
      "single source",
      "single-source"
    ],
    "short": "Buying from one supplier without competition. Single sourcing means choosing one supplier when others exist.",
    "more": "The FAR defines a sole source acquisition as one made after soliciting and negotiating with only one source.",
    "ex": "Replacement modules must come from the UPS maker because others do not fit.",
    "vs": "Single source is a choice; sole source is the only option.",
    "test": "Justify it in writing and manage the risk of dependence.",
    "see": [
      "request-for-proposal",
      "supplier-scorecard"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:sole-source"
    ]
  },
  {
    "id": "supplier-scorecard",
    "term": "Supplier scorecard",
    "full": "",
    "topic": "procurement",
    "match": [
      "supplier scorecard",
      "vendor scorecard",
      "scorecard",
      "OTIF",
      "on-time in-full",
      "vendor scorecards"
    ],
    "short": "A regular measure of a supplier's performance on agreed measures, such as on-time in-full delivery, quality, cost, responsiveness, and safety.",
    "more": "Reviewed in business reviews with the supplier. CIPS defines OTIF as delivery of the whole order on the promised date and time.",
    "ex": "Supplier X: 88% OTIF, 1.5% defect rate, 2 safety incidents this quarter.",
    "vs": "A weighted evaluation compares bids before award.",
    "test": "Measure against the date the supplier confirmed.",
    "see": [
      "weighted-scorecard",
      "sole-source",
      "service-level-agreement",
      "best-value-tradeoff"
    ],
    "topics": [
      "procurement",
      "vendors"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:supplier-scorecard",
      "pm-prep:vendor-scorecard"
    ],
    "also": [
      {
        "from": "pm-prep:vendor-scorecard",
        "term": "Vendor scorecard",
        "short": "A periodic rating of a vendor on fixed factors, such as quality, schedule, cost control and management.",
        "more": "Federal past performance evaluations use a five-level scale from exceptional to unsatisfactory and give the contractor up to 14 calendar days to comment.",
        "ex": "Quarterly scorecard: quality Satisfactory, schedule Marginal because 3 of 8 milestones slipped, cost control Very good.",
        "test": "Mention that you share the scorecard with the vendor and let it respond before it drives a renewal decision."
      }
    ]
  },
  {
    "id": "batna",
    "term": "BATNA",
    "full": "best alternative to a negotiated agreement",
    "topic": "procurement",
    "match": [
      "BATNA",
      "BATNAs",
      "best alternative to a negotiated agreement"
    ],
    "short": "Your best option if this negotiation ends with no deal, such as a second qualified supplier.",
    "more": "It is the measure for judging any offer: do not accept a deal worse than your BATNA. Your walk-away point follows from it.",
    "ex": "Your usual supplier asks $55 a bracket, and a qualified second source quotes $52 with the same terms. Your BATNA is the $52 quote.",
    "test": "Name your BATNA before you name a target price.",
    "see": [
      "reservation-price",
      "zopa",
      "sole-source"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:batna"
    ]
  },
  {
    "id": "reservation-price",
    "term": "Walk-away point",
    "full": "reservation price",
    "topic": "procurement",
    "match": [
      "walk-away point",
      "walk-away price",
      "reservation price"
    ],
    "short": "The worst deal you will still accept. For a buyer, the highest price you would pay.",
    "more": "It comes from your BATNA. Set it before the talk, so that pressure in the room does not move it.",
    "ex": "With a $52 second source, your walk-away point with the usual supplier is about $52, plus any cost of switching.",
    "test": "Say where your walk-away point comes from.",
    "see": [
      "batna",
      "zopa"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:reservation-price"
    ]
  },
  {
    "id": "zopa",
    "term": "ZOPA",
    "full": "zone of possible agreement",
    "topic": "procurement",
    "match": [
      "ZOPA",
      "zone of possible agreement"
    ],
    "short": "The range of deals that both sides prefer to having no deal.",
    "more": "It can include terms other than price, such as lead time, payment terms or the length of the agreement.",
    "ex": "You will pay up to $52 and the supplier will go down to $50, so the zone on price runs from $50 to $52.",
    "test": "Look for terms other than price that widen the zone.",
    "see": [
      "batna",
      "reservation-price"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:zopa"
    ]
  },
  {
    "id": "addendum",
    "term": "Addendum",
    "full": "",
    "topic": "procurement",
    "match": [
      "addendum",
      "addenda"
    ],
    "short": "A written change or answer sent to every bidder before bids are due.",
    "more": "It keeps all bidders pricing the same scope. Answering one bidder alone makes the bids hard to compare and the process unfair.",
    "ex": "A bidder asks whether startup and testing are in scope; the answer goes to all bidders as an addendum.",
    "test": "Say that every answer goes to all bidders in writing.",
    "see": [
      "bid-leveling",
      "request-for-proposal"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:addendum"
    ]
  },
  {
    "id": "retainage",
    "term": "Retainage",
    "full": "",
    "topic": "procurement",
    "match": [
      "retainage"
    ],
    "short": "Part of a progress payment that the buyer holds back to protect itself until the work is right.",
    "more": "Under the federal fixed-price construction clause, payment is made in full while progress is satisfactory, and up to 10% may be held while it is not (FAR 52.232-5). Private contracts set their own terms.",
    "ex": "A $200,000 progress payment with 5% retainage pays $190,000 now and holds $10,000.",
    "test": "Say why the buyer holds it: leverage to get the work finished and corrected.",
    "see": [
      "performance-bond",
      "change-order"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:retainage"
    ]
  },
  {
    "id": "performance-bond",
    "term": "Performance and payment bonds",
    "full": "",
    "topic": "procurement",
    "match": [
      "performance bond",
      "performance bonds",
      "payment bond",
      "payment bonds",
      "performance and payment bonds"
    ],
    "short": "Surety bonds: one guarantees that the work will be done, the other that subcontractors and suppliers get paid.",
    "more": "On federal construction contracts above $150,000, the contractor must furnish both before work starts (FAR 28.102-1). Thresholds change, so check the current FAR text.",
    "ex": "A $2 million federal fit-out contract needs both bonds before work starts.",
    "test": "Tell a performance bond from a payment bond.",
    "see": [
      "retainage"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:performance-bond"
    ]
  },
  {
    "id": "qmsr",
    "term": "QMSR",
    "full": "Quality Management System Regulation",
    "topic": "procurement",
    "match": [
      "QMSR",
      "Quality Management System Regulation"
    ],
    "short": "FDA's quality rule for medical device makers, in effect since February 2, 2026.",
    "more": "It incorporates ISO 13485:2016 by reference. Outsourcing and Purchasing is one of the six areas FDA uses to group it, and FDA now intends to review supplier audit records at inspections. FDA neither requires nor issues ISO 13485 certificates.",
    "ex": "A buyer for a diagnostic kit maker works only with approved suppliers and keeps supplier audit records ready for an inspection.",
    "test": "Say that a change of supplier or material is a quality decision, not only a price decision.",
    "see": [
      "dual-sourcing",
      "sole-source"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:qmsr"
    ]
  },
  {
    "id": "dual-sourcing",
    "term": "Dual sourcing",
    "full": "",
    "topic": "procurement",
    "match": [
      "dual sourcing",
      "dual-sourcing",
      "dual source"
    ],
    "short": "Keeping two qualified suppliers for one material or part.",
    "more": "It costs qualification work and some volume leverage, but it gives a quick alternative when one supplier fails. In regulated manufacturing, a new source must pass the same evaluation before it can be used.",
    "ex": "A buyer qualifies a second supplier for a critical reagent before the first supplier's planned plant shutdown.",
    "test": "Weigh the cost of qualifying a second source against the risk of having one.",
    "see": [
      "sole-source",
      "batna",
      "qmsr"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:dual-sourcing"
    ]
  },
  {
    "id": "itar",
    "term": "ITAR",
    "full": "International Traffic in Arms Regulations",
    "topic": "procurement",
    "match": [
      "ITAR",
      "International Traffic in Arms Regulations"
    ],
    "short": "The US rules on defense articles and their technical data.",
    "more": "Releasing ITAR technical data to a foreign person counts as an export, even inside the US, so a company controls who may see it. The definitions are in 22 CFR part 120, subpart C; a reorganization changed the section numbers, so cite the current text.",
    "ex": "An electronics buyer posting lists ITAR, EAR and OFAC compliance among the duties.",
    "test": "Say that you follow the export control rules on who may see drawings and data.",
    "see": [
      "procure-to-pay"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:itar"
    ]
  },
  {
    "id": "category-strategy",
    "term": "Category strategy",
    "topic": "procurement",
    "match": [
      "category strategy",
      "category strategies",
      "category management",
      "Kraljic matrix"
    ],
    "short": "One plan for everything that a company buys from the same market, such as switchgear.",
    "more": "Two questions decide it: how much money is in the category (financial impact), and how hard it is to get (supply risk). The table with these two questions is called the Kraljic matrix. The strategy starts with the needs of the business, today's spend and the supply market, before it names any supplier. It sets the goals, the way to buy, the risks and the steps, and the team should review it at least once a year.",
    "ex": "Transformers are expensive and hard to get, so the plan is two or three makers, long agreements and capacity reserved early.",
    "vs": "Sourcing one item ends with a contract. A category strategy says for a few years how all such items are bought. In retail, category management means something else: choosing which products to stock, and how to place them on the shelves.",
    "test": "The strategy comes first, and choosing the suppliers is a later step.",
    "see": [
      "spend-analysis",
      "should-cost",
      "tco",
      "dual-sourcing",
      "request-for-proposal"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "research/66-check-datacenter-supply.md#G8",
      "missing-concepts-2026-12-24:category-strategy"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "cost-avoidance",
    "term": "Cost avoidance",
    "full": "",
    "topic": "procurement",
    "match": [
      "cost avoidance"
    ],
    "short": "A cost that did not happen because of what the buyer did, such as the part of a price increase that was talked down.",
    "more": "It protects the budget, but no account shows it. So it stands beside the savings in a report, and never in the same total.",
    "ex": "The supplier asks for $108 instead of $100, and you agree on $103. The $5 in between is the cost that you avoided.",
    "vs": "A saving means that the same thing costs less than before, and the accounts show it.",
    "test": "Say what you compare with: a written price increase, the average of the other bids, or an old price plus inflation.",
    "see": [
      "category-strategy",
      "tco"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "research/66-check-datacenter-supply.md#G9"
    ]
  },
  {
    "id": "should-cost",
    "term": "Should-cost",
    "topic": "procurement",
    "match": [
      "should-cost",
      "should-cost analysis",
      "should-cost model",
      "should-cost estimate"
    ],
    "short": "A buyer's own calculation of what a product or service should cost, built up from its cost elements and a fair profit.",
    "more": "The buyer adds up the material, the labor and a share of overhead, then a reasonable profit. Overhead means indirect costs, such as buildings and utilities, that the supplier spreads over its products. In the negotiation, the buyer compares the result with the quote, and asks the supplier to explain the gap. The estimate is an argument and not a guarantee: the supplier may still keep its price.",
    "ex": "A part needs $40 of material, $15 of labor and $20 of overhead, together $75. With a profit of 10% on this cost ($7.50), the should-cost is $82.50. The quote is $95, so the buyer asks which cost explains the gap of $12.50.",
    "vs": "Price analysis judges the whole price, for example against other bids, and should-cost looks at the cost elements behind the price. Total cost of ownership (TCO) is different again: it also counts what the buyer pays later, such as using and disposing of the item. In US federal buying, a should-cost review is a government team's check of how efficiently a contractor works.",
    "test": "With only one supplier there is no other bid to compare, and a should-cost still gives the buyer a number to argue with.",
    "see": [
      "tco",
      "bid-leveling",
      "batna",
      "sole-source"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "missing-concepts-2026-12-24:should-cost"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "spend-analysis",
    "term": "Spend analysis",
    "topic": "procurement",
    "match": [
      "spend analysis",
      "spend analytics",
      "spending analysis"
    ],
    "short": "A study of purchase data that shows what a company buys, who buys it, from which suppliers and for how much.",
    "more": "The steps are: collect the purchase data, clean it, sort each purchase into a category, and analyze the result. The data mostly come from accounts payable (the money that the company owes its suppliers), and also from sources such as purchase cards. Cleaning removes duplicates and errors, and puts different spellings of one supplier under one name. The result shows where many suppliers sell the same thing at different prices, so the company can buy more from fewer suppliers. Maverick spend is unauthorized spend, often with suppliers that aren't approved.",
    "ex": "One supplier appears as Acme Corp ($40,000), Acme Corporation ($35,000) and Acme Co. ($25,000). Before cleaning, Best Tools with $60,000 looks like the largest supplier, and after cleaning Acme is first with $100,000.",
    "vs": "Procure to pay is the process that buys and pays, and spend analysis studies the data that this process leaves behind. A category strategy comes next: the plan for one group of similar goods or services.",
    "test": "Clean the supplier names first: one supplier under three names looks smaller than it is.",
    "see": [
      "procure-to-pay",
      "category-strategy",
      "supplier-scorecard"
    ],
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "missing-concepts-2026-12-24:spend-analysis"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "eight-disciplines",
    "term": "8D",
    "full": "eight disciplines",
    "topic": "procurement",
    "match": [
      "8D",
      "8D method",
      "8D report",
      "eight disciplines"
    ],
    "short": "A team method with eight steps, common in car manufacturing, for solving a problem or a customer complaint so that it doesn't come back.",
    "more": "8D protects the customer with a temporary containment, finds the root cause, and then puts a permanent fix in its place. The steps are: D1 build the team, D2 describe the problem, D3 contain it, D4 find the causes, D5 choose and test the permanent fix, D6 put it in place, D7 prevent a repeat, D8 recognize the team. The names of the steps differ between companies, and some versions, such as Ford's, start with D0: prepare, with an emergency response if needed.",
    "ex": "A customer finds 12 cracked brackets in a delivery of 500. The supplier sorts its stock and the brackets on the way and at the customer (D3), and finds a worn tool and a test that misses small cracks (D4). It sets a wear limit for the tool, improves the test, proves that both work, and stops the sorting (D5 and D6). The same limit then goes to all machines that use this tool (D7).",
    "vs": "5 Whys is one technique for finding a root cause, and a team can use it inside step D4. DMAIC (define, measure, analyze, improve, control) improves an existing process; 8D starts from one problem, and protects the customer before the cause is known.",
    "test": "The containment in D3 isn't the solution. It ends when the permanent fix is in place and proved: from then on it only adds cost.",
    "see": [
      "five-whys",
      "root-cause",
      "dmaic",
      "supplier-scorecard"
    ],
    "topics": [
      "procurement",
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "missing-concepts-2026-12-24:eight-disciplines"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  }
]);
