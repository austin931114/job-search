// Term cards, primary topic Vendors, contracts and procurement. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "statement-of-work",
    "term": "Statement of work",
    "full": "SOW",
    "topic": "vendors",
    "match": [
      "statement of work",
      "statements of work",
      "SOW",
      "SOWs"
    ],
    "short": "The contract document that says what work the vendor will do, what it will deliver, by when, where, and how you will accept it.",
    "more": "A good SOW states required results in measurable terms. A performance work statement (PWS) goes further and describes outcomes rather than methods or hours.",
    "ex": "A fit-out SOW lists 20 cabinets, 40 power whips, labeling per drawing E-101, a 6-week period of performance, and acceptance by test records for every circuit.",
    "vs": "A request for proposal asks vendors to bid on the work. The SOW is the part of the package, and later the contract, that defines the work itself.",
    "test": "Asked how you prevent scope disputes, point to measurable deliverables and acceptance criteria written into the SOW before award.",
    "see": [
      "acceptance-criteria",
      "change-order",
      "request-for-proposal"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:statement-of-work"
    ]
  },
  {
    "id": "firm-fixed-price",
    "term": "Firm fixed price contract",
    "full": "FFP",
    "topic": "vendors",
    "match": [
      "firm fixed price",
      "firm-fixed-price",
      "fixed price contract",
      "fixed-price contract",
      "FFP"
    ],
    "short": "A contract where the vendor is paid one agreed price and carries the risk of its own cost overruns.",
    "more": "It places maximum risk and full responsibility for costs, and the resulting profit or loss, on the contractor. It fits work whose risk is small or can be predicted. In the FAR overhaul text that federal agencies have been adopting in 2026, fixed price is the default and preferred contract type, and since a 2026 executive order the agency head must approve a written justification for other types above set dollar limits.",
    "ex": "Install 40 cabinets per issued drawings for $180,000. If labor runs over, the vendor absorbs it.",
    "vs": "Cost reimbursable and time and materials contracts leave cost risk with the buyer.",
    "test": "Asked which contract type to use, link it to how well the scope is defined: stable scope favors fixed price.",
    "see": [
      "cost-reimbursable",
      "time-and-materials"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:firm-fixed-price"
    ]
  },
  {
    "id": "cost-reimbursable",
    "term": "Cost reimbursable contract",
    "topic": "vendors",
    "match": [
      "cost reimbursable",
      "cost-reimbursable",
      "cost reimbursement",
      "cost-reimbursement",
      "cost-plus"
    ],
    "short": "A contract that pays the vendor its allowable incurred costs, usually plus a fee, so the buyer carries most cost risk.",
    "more": "Used when requirements cannot be defined well enough for a fixed price, or costs cannot be estimated with enough accuracy. It needs buyer oversight of costs.",
    "ex": "A first-of-a-kind liquid cooling pilot is let as cost plus fixed fee because nobody can price the design work yet.",
    "vs": "Firm fixed price puts cost risk on the vendor. Time and materials pays fixed hourly rates plus materials.",
    "test": "Explain who carries the risk and why you would accept that: an uncertain scope where a fixed price would carry a large risk premium.",
    "see": [
      "firm-fixed-price",
      "time-and-materials"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cost-reimbursable"
    ]
  },
  {
    "id": "time-and-materials",
    "term": "Time and materials contract",
    "full": "T&M",
    "topic": "vendors",
    "match": [
      "time and materials",
      "time-and-materials",
      "T&M"
    ],
    "short": "A contract that pays labor hours at fixed hourly rates, which include overhead and profit, plus materials at cost.",
    "more": "It gives the vendor no profit incentive to control cost or work efficiently, so it needs a ceiling price and active surveillance. Use it only when the extent or duration of work cannot be estimated.",
    "ex": "Troubleshooting intermittent cooling alarms at $165 per hour plus parts, with a $25,000 ceiling.",
    "vs": "A fixed price contract fixes the total. T&M fixes the rates, not the total.",
    "test": "Name the controls: a ceiling price, hours reporting, and a plan to move to a firmer price once the work is understood.",
    "see": [
      "firm-fixed-price",
      "cost-reimbursable"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:time-and-materials"
    ]
  },
  {
    "id": "request-for-information",
    "term": "Request for information",
    "full": "RFI",
    "topic": "vendors",
    "match": [
      "request for information",
      "requests for information",
      "RFI",
      "RFIs"
    ],
    "short": "A request to vendors for market, price, delivery or capability information when you do not yet intend to award a contract.",
    "more": "Responses are not offers and cannot be accepted to form a contract. RFIs feed planning and help write a better RFP later.",
    "ex": "Ask five vendors for rear-door heat exchanger options, typical lead times and rough price ranges before budgeting.",
    "vs": "An RFP asks for offers on defined requirements. An RFQ asks for a price on a defined item and quantity.",
    "test": "Put the three in order of maturity: RFI to learn, RFP to compare full solutions, RFQ to price a defined buy.",
    "see": [
      "request-for-proposal",
      "request-for-quotation"
    ],
    "topics": [
      "vendors",
      "procurement"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:request-for-information",
      "datacenter-ops-prep:rfi"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:rfi",
        "term": "RFI",
        "short": "A request to suppliers for information on capability, price ranges, and delivery, for planning, with no intent to award yet.",
        "more": "The FAR says responses to an RFI are not offers and cannot be accepted to form a contract.",
        "ex": "An RFI to eight transformer makers asks for factory slots and indicative lead times for 2028.",
        "vs": "An RFP or RFQ asks for a bid you may accept.",
        "test": "Use it to build the shortlist before the formal request."
      }
    ]
  },
  {
    "id": "request-for-proposal",
    "term": "Request for proposal",
    "full": "RFP",
    "topic": "vendors",
    "match": [
      "request for proposal",
      "requests for proposal",
      "RFP",
      "RFPs",
      "RFI",
      "RFIs",
      "RFx"
    ],
    "short": "A solicitation that states your requirements and evaluation factors and asks vendors for full proposals.",
    "more": "In a negotiated buy the RFP communicates requirements and how proposals will be judged. Evaluate only on the factors it states.",
    "ex": "An RFP for generator maintenance states that technical approach and past performance together outweigh price.",
    "vs": "An RFI gathers information without intent to award. An RFQ asks for a price, and a quotation is not an offer.",
    "test": "Explain that the evaluation factors and their weights must be set in the RFP before bids arrive.",
    "see": [
      "request-for-information",
      "request-for-quotation",
      "best-value-tradeoff",
      "security-questionnaire",
      "objection-handling",
      "bid-leveling",
      "weighted-scorecard"
    ],
    "topics": [
      "vendors",
      "demo",
      "procurement"
    ],
    "roles": [
      "pm",
      "solutions",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:request-for-proposal",
      "solutions-prep:rfp",
      "datacenter-ops-prep:rfp"
    ],
    "also": [
      {
        "from": "solutions-prep:rfp",
        "term": "RFP",
        "short": "A formal document a buyer sends to vendors asking for written answers to requirements and a proposal, usually with a fixed deadline.",
        "more": "An RFI (request for information) is earlier and less structured and helps shape what will be bought. At GitLab the account executive owns the response, the SA writes the technical answers, and the internal due date is at least 24 to 36 hours before the customer's deadline. First check there is a product fit at all.",
        "ex": "Requirement 4.2: \"Describe how the solution enforces approval rules.\" Answer inline, with a screenshot and a link for detail.",
        "test": "Say you answer each question directly and truthfully, and raise a poor fit with the AE before writing."
      },
      {
        "from": "datacenter-ops-prep:rfp",
        "term": "RFP",
        "short": "A formal request that sets out requirements and asks suppliers to submit proposals, usually judged on price and other factors.",
        "more": "Used when the solution, terms, or service matter as well as price.",
        "ex": "An RFP for 40 CRAH units asks for price, lead time, efficiency data, warranty, and service coverage.",
        "vs": "An RFQ asks mainly for price on a fully specified item.",
        "test": "State the evaluation criteria and weights in the RFP, before bids arrive."
      }
    ]
  },
  {
    "id": "request-for-quotation",
    "term": "Request for quotation",
    "full": "RFQ",
    "topic": "vendors",
    "match": [
      "request for quotation",
      "requests for quotation",
      "RFQ",
      "RFQs",
      "request for quote"
    ],
    "short": "A request for a price on a clearly defined item, quantity and delivery.",
    "more": "In US federal buying, a quotation is not an offer. An order placed in response is the buyer's offer, and the contract forms when the supplier accepts.",
    "ex": "RFQ to three distributors for 120 rack PDUs, model specified, delivered to the site in 4 weeks.",
    "vs": "An RFP asks for a full solution and approach. An RFQ assumes the solution is already decided.",
    "test": "Use RFQ when the spec is fixed and price and delivery are the main differences.",
    "see": [
      "request-for-proposal",
      "request-for-information",
      "purchase-order"
    ],
    "topics": [
      "vendors",
      "procurement"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:request-for-quotation",
      "datacenter-ops-prep:rfq"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:rfq",
        "term": "RFQ",
        "short": "A request for prices on a clearly specified item or service.",
        "more": "Under the FAR a quotation is not an offer; the buyer's order is the offer.",
        "ex": "An RFQ for 200 rack PDUs of one model number, delivered to Ashburn.",
        "vs": "An RFP invites proposals on a requirement with room for different solutions.",
        "test": "Confirm the quoted price and lead time on the PO."
      }
    ]
  },
  {
    "id": "best-value-tradeoff",
    "term": "Best value tradeoff",
    "topic": "vendors",
    "match": [
      "best value",
      "tradeoff process",
      "best-value tradeoff",
      "best value tradeoff"
    ],
    "short": "An evaluation method that lets you choose a higher priced bid when its non-price benefits are worth the extra cost.",
    "more": "The factors and their relative importance must be stated in the solicitation, and the rationale for paying more must be documented.",
    "ex": "Pay $40,000 more for a maintenance vendor rated Very good on past performance over one rated Marginal, and write down why.",
    "vs": "Lowest price technically acceptable awards to the cheapest bid that passes, with no tradeoffs.",
    "test": "Show you compare bids on more than price, and that you document the decision.",
    "see": [
      "request-for-proposal",
      "supplier-scorecard"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:best-value-tradeoff"
    ]
  },
  {
    "id": "service-level-agreement",
    "term": "Service level agreement",
    "full": "SLA",
    "topic": "vendors",
    "match": [
      "service level agreement",
      "service level agreements",
      "SLA",
      "SLAs",
      "service credit",
      "service credits",
      "first response time"
    ],
    "short": "The part of a contract that sets measurable service targets, such as monthly uptime, and the remedy when they are missed.",
    "more": "The usual remedy is a service credit, a percentage of the monthly fee set by bands of measured performance. Credits often must be claimed within a window and may be the sole remedy.",
    "ex": "Uptime 98.7% falls in a 30% credit band, so a $20,000 monthly bill earns a $6,000 credit if claimed in time.",
    "vs": "A service level objective is an internal target. An SLA is a contractual commitment with a remedy.",
    "test": "Explain that a credit rarely covers the business cost of an outage, so design for resilience rather than relying on credits.",
    "see": [
      "supplier-scorecard",
      "star",
      "account-escalation",
      "tier",
      "colo-pricing"
    ],
    "topics": [
      "vendors",
      "cs",
      "capacity",
      "sre"
    ],
    "roles": [
      "pm",
      "solutions",
      "dc-capacity",
      "devops"
    ],
    "imp": {
      "devops": "more"
    },
    "from": [
      "pm-prep:service-level-agreement",
      "solutions-prep:sla",
      "datacenter-ops-prep:sla"
    ],
    "also": [
      {
        "from": "solutions-prep:sla",
        "term": "SLA",
        "short": "A promised target for service, which in GitLab Support is the time to the first response on a ticket.",
        "more": "For Priority Support (Premium and Ultimate): Severity 1, emergency, 30 minutes, 24x7. Severity 2, highly degraded, 4 hours. Severity 3, 8 hours. Severity 4, 24 hours. Severities 2 to 4 are covered 24x5.",
        "ex": "A production instance shows HTTP 502 for every user at 2 a.m. Saturday. That is Severity 1, so the customer engages emergency support.",
        "vs": "An SLA on first response is not a promise of time to resolution.",
        "test": "Set expectations clearly: the SLA covers how fast Support replies, not how fast the fix lands."
      },
      {
        "from": "datacenter-ops-prep:sla",
        "term": "SLA",
        "short": "The commitment in a contract on availability, response, or environmental conditions, and the credits owed if it is missed.",
        "more": "A colocation SLA may cover power availability, temperature and humidity ranges, and response times.",
        "ex": "A 100% power availability SLA on A+B circuits, with credits per outage.",
        "vs": "An Uptime tier describes the design; the SLA is the commercial promise.",
        "test": "Never infer an SLA from a tier."
      }
    ]
  },
  {
    "id": "submittal",
    "term": "Submittal",
    "topic": "vendors",
    "match": [
      "submittal",
      "submittals",
      "shop drawing",
      "shop drawings"
    ],
    "short": "Documents a contractor sends for review before building or installing, such as shop drawings, product data and samples.",
    "more": "The contractor must check them first and describe any deviation from the contract in writing. Approval does not relieve it of errors it did not call out.",
    "ex": "Shop drawings for overhead busway showing ratings, hanger spacing and tap-off box locations for each row.",
    "vs": "A change order changes the contract. A submittal shows how the contractor plans to meet the existing contract.",
    "test": "Asked about a submittal log, describe tracking each item, reviewer, due date and status, because late approvals delay procurement of long lead items.",
    "see": [
      "change-order",
      "acceptance-criteria"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:submittal"
    ]
  },
  {
    "id": "change-order",
    "term": "Change order",
    "topic": "vendors",
    "match": [
      "change order",
      "change orders"
    ],
    "short": "A written order that changes the scope, method, schedule or price of a contract after award.",
    "more": "Under the federal construction changes clause, an informal order from the contracting officer counts as a change only if the contractor gives written notice, and costs incurred more than 20 days before that notice are not covered, except where the government's own specifications were defective.",
    "ex": "Change order 7 adds 12 cabinets to the cage layout, plus $38,000 and 5 working days.",
    "vs": "A submittal does not change the contract. A change order does.",
    "test": "Show discipline: every scope change goes through a written change order with cost and schedule impact before work starts.",
    "see": [
      "statement-of-work",
      "submittal",
      "purchase-order",
      "back-charge"
    ],
    "topics": [
      "vendors",
      "procurement"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "pm-prep:change-order",
      "datacenter-ops-prep:change-order"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:change-order",
        "term": "Change order",
        "short": "A written change to an existing contract or PO, usually with its effect on price and schedule.",
        "more": "The FAR defines it as a written order signed by the contracting officer under the Changes clause.",
        "ex": "Moving a switchboard after award adds $35,000 and 2 weeks by change order.",
        "vs": "A new PO buys new scope; a change order modifies scope already bought.",
        "test": "Microsoft and Vantage both name change orders in their procurement postings."
      }
    ]
  },
  {
    "id": "acceptance-criteria",
    "term": "Acceptance criteria",
    "topic": "vendors",
    "match": [
      "acceptance criteria",
      "acceptance test",
      "acceptance testing"
    ],
    "short": "The measurable conditions a deliverable must meet before you accept it and pay for it.",
    "more": "In federal contracts, acceptance acknowledges that supplies or services conform to the contract's quality and quantity requirements, so it is a formal step, not a courtesy.",
    "ex": "Each circuit passes a load bank test, labels match drawing E-101, and test records are uploaded before sign-off.",
    "test": "Explain that you define acceptance criteria in the SOW before award, not at the end of the job.",
    "see": [
      "statement-of-work",
      "submittal",
      "user-story",
      "definition-of-done"
    ],
    "topics": [
      "vendors",
      "ba"
    ],
    "roles": [
      "pm",
      "analyst"
    ],
    "from": [
      "pm-prep:acceptance-criteria",
      "analyst-prep:acceptance-criteria"
    ],
    "also": [
      {
        "from": "analyst-prep:acceptance-criteria",
        "term": "acceptance criteria",
        "short": "Conditions a story must meet to be accepted.",
        "ex": "Given a transfer over $10,000, when the member confirms, then a hold notice appears.",
        "vs": "The Definition of Done applies to all work; acceptance criteria apply to one story.",
        "test": "Write them so a tester can say pass or fail."
      }
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "single-source",
    "term": "Single source of supply",
    "topic": "vendors",
    "match": [
      "single source",
      "single-source"
    ],
    "short": "A part or service that comes from only one supplier or one facility.",
    "more": "If that source cannot deliver, for example after a fire or closure, there is no quick alternative. Mitigations include qualifying a second source, holding buffer stock, and tracking mitigation actions with owners and dates.",
    "ex": "Custom switchgear from one factory with a 30-week lead time, on the critical path to energizing a hall.",
    "vs": "CIPS uses single sourcing for choosing one supplier when others exist, and sole sourcing for when only one supplier exists. GAO's supply chain reports use single source of supply for any part that comes from one supplier or facility.",
    "test": "Show that you treat single-source items as schedule risks early, before a slip, and report a possible delay in writing with a recommendation.",
    "see": [
      "supplier-scorecard"
    ],
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:single-source"
    ]
  }
]);
