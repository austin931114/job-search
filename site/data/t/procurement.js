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
    "ex": "A UPS 2 points more efficient saves about $15,000 a year on a 1,000 kW load at $0.08 per kWh.",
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
    "short": "The whole process from a need to the supplier being paid: requisition, sourcing, PO, receipt, invoice, match, payment.",
    "more": "ERP systems such as NetSuite or Oracle run it; Nebius names PO to receipt work in its logistics posting.",
    "ex": "A site requests spares; purchasing issues a PO; the dock receives; AP matches and pays.",
    "vs": "Source to pay adds the sourcing and contract steps at the front.",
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
    "more": "Reviewed in business reviews with the supplier. CIPS defines OTIF as deliveries on the agreed date with no short shipments or defects.",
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
        "more": "Federal past performance evaluations use a five-level scale from exceptional to unsatisfactory and give the contractor 14 calendar days to comment.",
        "ex": "Quarterly scorecard: quality Satisfactory, schedule Marginal because 3 of 8 milestones slipped, cost control Very good.",
        "test": "Mention that you share the scorecard with the vendor and let it respond before it drives a renewal decision."
      }
    ]
  }
]);
