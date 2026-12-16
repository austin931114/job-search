// Quiz questions, primary topic Procurement and sourcing. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pr-01",
    "t": "procurement",
    "topics": [
      "procurement",
      "vendors"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "q": "You want to learn which suppliers can deliver 2.5 MVA transformers in the next 12 months and at roughly what price, but you are not ready to buy. What do you send?",
    "o": [
      "A purchase order",
      "A request for proposal (RFP)",
      "A request for information (RFI)",
      "A change order"
    ],
    "a": [
      2
    ],
    "e": "An RFI gathers price, delivery, market, or capability information for planning when there is no present intent to award. The FAR says responses to an RFI are not offers and cannot be accepted to form a binding contract. Private buyers use the term the same way.",
    "w": [
      "A purchase order commits you to buy. You are not ready to.",
      "An RFP solicits proposals for an award you intend to make. It sets requirements and evaluation terms suppliers spend real effort on.",
      "",
      "A change order modifies an existing contract."
    ],
    "s": "https://www.acquisition.gov/far/15.201",
    "from": [
      "datacenter-ops-prep:pr-01",
      "pm-prep:vend-04"
    ]
  },
  {
    "id": "pr-02",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Which statement about an RFP is correct?",
    "o": [
      "It is a binding order once the supplier replies",
      "It communicates requirements to prospective suppliers and asks them to submit proposals",
      "It is used only when there is a single possible supplier",
      "It is sent after the contract is signed"
    ],
    "a": [
      1
    ],
    "e": "The FAR describes RFPs as the way to communicate requirements to prospective contractors and solicit proposals in a negotiated acquisition. A typical private RFP for switchgear sets the specification, the delivery date, commercial terms, and how bids will be evaluated.",
    "w": [
      "A reply to an RFP is a proposal. A contract exists only after award and acceptance.",
      "",
      "RFPs usually go to several suppliers to create competition. A single-supplier case is sole source.",
      "The RFP comes before award, not after."
    ],
    "s": "https://www.acquisition.gov/far/15.203",
    "from": [
      "datacenter-ops-prep:pr-02"
    ]
  },
  {
    "id": "pr-03",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A supplier sends a quotation in answer to your RFQ. Under the FAR, what is the quotation?",
    "o": [
      "A binding offer you can accept to form a contract",
      "Not an offer: it cannot be accepted to form a binding contract",
      "A purchase order",
      "A guarantee of the lead time"
    ],
    "a": [
      1
    ],
    "e": "FAR 13.004 says a quotation is not an offer and cannot be accepted to form a binding contract. The buyer's order is the offer, and a contract forms when the supplier accepts it. In practice this is why a buyer confirms price and lead time on the PO and gets an acknowledgment back.",
    "w": [
      "Under the FAR the quotation is information; the order is the offer.",
      "",
      "The buyer issues the purchase order, not the supplier.",
      "A quoted lead time is an estimate until it is written into an accepted order."
    ],
    "s": "https://www.acquisition.gov/far/13.004",
    "from": [
      "datacenter-ops-prep:pr-03"
    ]
  },
  {
    "id": "pr-04",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Three bids for chillers arrive: one includes freight and startup, one excludes freight, and one quotes a different compressor. What is the first step before ranking them on price?",
    "o": [
      "Pick the lowest number",
      "Ask each supplier for its best and final offer",
      "Level the bids: adjust each to the same scope, so freight, startup, and the equipment specification are counted the same way",
      "Disqualify the two that differ"
    ],
    "a": [
      2
    ],
    "e": "Bid leveling puts bids on the same scope so that the prices can be compared. Missing items are added at an estimate or clarified with the supplier, and exceptions to the specification are listed. Aligned's Associate Procurement Manager posting names bid evaluation and leveling as a duty.",
    "w": [
      "The lowest raw number may be low only because it leaves something out.",
      "A best and final offer comes after leveling, once you know what each supplier is pricing.",
      "",
      "Differences can usually be clarified. Disqualifying them reduces competition with no need."
    ],
    "s": "https://aligneddc.wd12.myworkdayjobs.com/aligneddc",
    "from": [
      "datacenter-ops-prep:pr-04"
    ]
  },
  {
    "id": "pr-05",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Under the FAR, when is a liquidated damages clause appropriate?",
    "o": [
      "Whenever the buyer wants to punish late delivery",
      "When on-time delivery is so important that late delivery will cause damage, and the amount is hard to estimate or prove",
      "Only for services, never for equipment",
      "When the supplier offers a discount"
    ],
    "a": [
      1
    ],
    "e": "FAR 11.501 allows liquidated damages only when timely performance is so important that the buyer can expect to suffer damage if it is late, and the damage would be difficult or impossible to estimate accurately or prove. It also says liquidated damages are not punitive. Data center contracts use them for the same reason: a late generator delays a hall worth millions in rent.",
    "w": [
      "The FAR says liquidated damages are not punitive and not negative incentives.",
      "",
      "The clause is used for supplies, services, and construction.",
      "A discount is unrelated to delay damages."
    ],
    "s": "https://www.acquisition.gov/far/11.501",
    "from": [
      "datacenter-ops-prep:pr-05"
    ]
  },
  {
    "id": "pr-06",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A contractor asks to move a switchboard to the other side of a room after the contract is signed, at extra cost. What document formally approves the change in scope and price?",
    "o": [
      "A new RFI",
      "A change order",
      "An invoice",
      "A bill of lading"
    ],
    "a": [
      1
    ],
    "e": "A change order is a written order that changes the work under an existing contract, usually with its effect on price and schedule. The FAR defines it as a written order signed by the contracting officer. The Microsoft Site Procurement Manager and Vantage postings both name change orders as part of the job.",
    "w": [
      "An RFI asks for information; it does not change a contract.",
      "",
      "An invoice bills for work; it does not authorize new scope.",
      "A bill of lading is a shipping document."
    ],
    "s": "https://www.acquisition.gov/far/2.101",
    "from": [
      "datacenter-ops-prep:pr-06"
    ]
  },
  {
    "id": "pr-07",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Before paying a supplier invoice, accounts payable compares the purchase order, the receiving record, and the invoice. What is this control called?",
    "o": [
      "Bid leveling",
      "Three-way match",
      "Back charge",
      "Sole sourcing"
    ],
    "a": [
      1
    ],
    "e": "A three-way match pays an invoice only when the quantity and price agree across the PO, the receipt, and the invoice. It catches billing for goods not received and prices above the order. A two-way match compares only the PO and the invoice. The FAR's payment rules similarly require a proper invoice and a receiving report or other acceptance document before payment.",
    "w": [
      "Bid leveling compares bids before award.",
      "",
      "A back charge is a cost the buyer charges back to a supplier or contractor.",
      "Sole sourcing is buying from one supplier without competition."
    ],
    "s": "https://www.acquisition.gov/far/32.905",
    "from": [
      "datacenter-ops-prep:pr-07"
    ]
  },
  {
    "id": "pr-08",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "In the owner-furnished, contractor-installed (OFCI) model, who buys the generators and who installs them?",
    "o": [
      "The contractor buys and installs",
      "The owner buys; the contractor installs",
      "The owner buys and installs",
      "The supplier installs and the owner rents"
    ],
    "a": [
      1
    ],
    "e": "In OFCI the owner procures the equipment directly and the contractor installs it. Owners use it for long-lead items so they can order early, standardize across sites, and buy in volume. The owner then carries the risk that equipment arrives on time and to specification. Vantage's Senior Procurement Analyst posting centers on the OFCI package.",
    "w": [
      "That is contractor-furnished, contractor-installed (CFCI).",
      "",
      "That is owner-furnished, owner-installed (OFOI).",
      "That describes a lease, not a procurement model."
    ],
    "s": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
    "from": [
      "datacenter-ops-prep:pr-08"
    ]
  },
  {
    "id": "pr-09",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Why do data center owners often buy switchgear, generators, and transformers themselves (OFCI) instead of through the general contractor?",
    "o": [
      "It is required by law",
      "To order long-lead equipment early, standardize it across sites, and gain volume leverage",
      "Contractors are not allowed to buy electrical equipment",
      "It removes all delivery risk from the owner"
    ],
    "a": [
      1
    ],
    "e": "Long-lead equipment must be ordered before a contractor is even selected on some projects. Buying directly lets the owner reserve factory slots, standardize designs, and negotiate across many sites. The trade-off is that the owner now carries the delivery and coordination risk.",
    "w": [
      "No law requires it. It is a commercial choice.",
      "",
      "Contractors routinely buy equipment under CFCI.",
      "OFCI moves delivery risk to the owner; it does not remove it."
    ],
    "s": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
    "from": [
      "datacenter-ops-prep:pr-09"
    ]
  },
  {
    "id": "pr-10",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Under the FAR, what is a sole source acquisition?",
    "o": [
      "Buying from the lowest-priced bidder",
      "A contract entered into after soliciting and negotiating with only one source",
      "A framework agreement with three suppliers",
      "Buying from a supplier in the same state"
    ],
    "a": [
      1
    ],
    "e": "FAR 2.101 defines a sole source acquisition as a contract entered into after soliciting and negotiating with only one source. Buyers document why only one source can meet the need, for example a proprietary part that must match installed equipment. Private companies usually require a written justification too.",
    "w": [
      "Lowest price after competition is the opposite of sole source.",
      "",
      "An agreement with several suppliers is a multiple award or framework.",
      "Location has nothing to do with it."
    ],
    "s": "https://www.acquisition.gov/far/2.101",
    "from": [
      "datacenter-ops-prep:pr-10"
    ]
  },
  {
    "id": "pr-11",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A goods contract says \"FOB shipping point\" under the US Uniform Commercial Code. Who bears the risk while the goods are in the carrier's truck?",
    "o": [
      "The seller, until the goods arrive",
      "The buyer: the seller's risk and expense end when the goods are put into the carrier's possession",
      "The carrier, always",
      "Neither; risk is split 50/50"
    ],
    "a": [
      1
    ],
    "e": "UCC 2-319 says that with FOB the place of shipment, the seller bears the expense and risk of putting the goods into the carrier's possession. After that, risk is the buyer's. With FOB destination, the seller bears the expense and risk of transporting the goods to that place. FOB is a UCC term for domestic sales; Incoterms 2020 is the international set.",
    "w": [
      "That is FOB destination.",
      "",
      "The carrier may be liable for damage it causes, but that does not decide which party bears risk of loss between buyer and seller.",
      "The UCC assigns the risk to one party."
    ],
    "s": "https://www.law.cornell.edu/ucc/2/2-319",
    "from": [
      "datacenter-ops-prep:pr-11"
    ]
  },
  {
    "id": "pr-12",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A supplier scorecard is being designed for electrical equipment vendors. Which set of measures is most useful?",
    "o": [
      "Logo quality, website design, and office location",
      "On-time delivery against the acknowledged date, quality defects at receipt and commissioning, price versus market, responsiveness, and safety record",
      "Number of sales calls made to you",
      "Price only"
    ],
    "a": [
      1
    ],
    "e": "A scorecard should measure what the buyer needs from the supplier: delivery, quality, cost, service, and safety, each against an agreed definition. The FAR's past performance rules list similar factors: conforming to requirements and good workmanship, forecasting and controlling costs, adherence to schedules, and cooperative behavior. The Microsoft Site Procurement Manager posting names a supplier scorecard and strategic business review process. Measure delivery against the date the supplier confirmed, or the score reflects your own late orders.",
    "w": [
      "None of these affect delivered equipment.",
      "",
      "Sales activity measures effort, not performance.",
      "Price alone ignores late and defective deliveries, which cost more than small price differences."
    ],
    "s": "https://www.acquisition.gov/far/42.1501",
    "from": [
      "datacenter-ops-prep:pr-12"
    ]
  },
  {
    "id": "pr-13",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "You compare two UPS systems over 10 years. A costs $400,000 and is 97% efficient; B costs $360,000 and is 95% efficient. Both carry 1,000 kW of IT load. Which statement is correct about the total cost of ownership?",
    "o": [
      "B is cheaper because its price is $40,000 lower",
      "Losses differ by about 22 kW (1,000 ÷ 0.95 minus 1,000 ÷ 0.97). At $0.08 per kWh that is about $15,000 a year, so A costs less over 10 years even before cooling the extra heat",
      "Efficiency does not affect cost",
      "They cost the same"
    ],
    "a": [
      1
    ],
    "e": "Input power is load ÷ efficiency: 1,031 kW for A and 1,053 kW for B, a difference of about 22 kW. 22 kW × 8,760 hours × $0.08 = about $15,400 a year, or about $154,000 over 10 years, which outweighs the $40,000 price gap. The lost power also becomes heat the cooling must remove. TCO adds purchase, installation, energy, maintenance, and end of life.",
    "w": [
      "Purchase price is only one part of TCO.",
      "",
      "Every percentage point of efficiency changes the energy bill on a load that runs all year.",
      "They differ by more than $100,000 over 10 years."
    ],
    "s": "https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies",
    "from": [
      "datacenter-ops-prep:pr-13"
    ]
  }
]);
