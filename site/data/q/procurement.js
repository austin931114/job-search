// Quiz questions, primary topic Procurement and sourcing. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Which statement about an RFP is correct?",
    "o": [
      "It becomes a binding order as soon as a supplier sends its reply",
      "It sends the requirements to suppliers and asks for their proposals",
      "It is used only when a single supplier can do the work at all",
      "It is sent after the contract is signed, to confirm the final scope"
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
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A supplier sends a quotation in answer to your RFQ. Under the FAR, what is the quotation?",
    "o": [
      "A binding offer that you can accept to form a contract at once",
      "Not an offer: it cannot be accepted to form a contract",
      "A purchase order sent by the supplier to the buyer",
      "A guarantee of the price and the lead time it states"
    ],
    "a": [
      1
    ],
    "e": "FAR 13.004 says a quotation is not an offer and cannot be accepted to form a binding contract. The buyer's order is the offer, and a contract forms when the supplier accepts it. In practice this is why a buyer confirms price and lead time on the PO and gets an acknowledgment back.",
    "w": [
      "Under the FAR the quotation is information; the order is the offer.",
      "",
      "The buyer issues the purchase order, not the supplier.",
      "A quotation is information, not an offer, so its price and lead time bind no one until they are written into an accepted order."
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Three bids for chillers arrive: one includes freight and startup, one excludes freight, and one quotes a different compressor. What is the first step before ranking them on price?",
    "o": [
      "Pick the lowest total, since every bid answers the same request",
      "Ask each supplier for its best and final offer before comparing",
      "Level the bids to the same scope and specification",
      "Disqualify the two bids that do not match the request exactly"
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Under the FAR, when is a liquidated damages clause appropriate?",
    "o": [
      "Whenever the buyer wants a penalty that will push the supplier to deliver on time",
      "When late delivery would cause damage that is hard to estimate or prove",
      "Only for service contracts, never for equipment or construction",
      "When the supplier offers a discount in return for a later delivery date"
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "e": "A change order is a written order that changes the work under an existing contract, usually with its effect on price and schedule. The FAR defines it as a written order signed by the contracting officer alone. The price agreed for the change is then recorded in a bilateral modification that both sides sign. The Microsoft Site Procurement Manager and Vantage postings both name change orders as part of the job.",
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Why do data center owners often buy switchgear, generators, and transformers themselves (OFCI) instead of through the general contractor?",
    "o": [
      "Because the law requires owners to buy the main electrical gear",
      "To order long-lead gear early, standardize it and buy in volume",
      "Because general contractors are not allowed to buy electrical equipment",
      "Because buying it directly removes all delivery risk from the owner"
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
      "A contract awarded to the lowest-priced bidder after open competition",
      "A contract made after soliciting and negotiating with only one source",
      "A framework agreement that names three approved suppliers for one part",
      "A contract given to a supplier located in the same state as the site"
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A goods contract says \"FOB shipping point\" under the US Uniform Commercial Code. Who bears the risk while the goods are in the carrier's truck?",
    "o": [
      "The seller, until the goods arrive at the buyer's receiving dock",
      "The buyer, once the goods are in the carrier's possession",
      "The carrier, always, because it has the goods in its possession",
      "Neither party alone: the risk is split 50/50 between buyer and seller"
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A supplier scorecard is being designed for electrical equipment vendors. Which set of measures is most useful?",
    "o": [
      "Logo quality, website design, office location and the size of the sales team",
      "On-time delivery to the confirmed date, defects, price, service and safety",
      "The number of sales calls, product demos and site visits the vendor makes",
      "Unit price only, compared with the average of the other bids received"
    ],
    "a": [
      1
    ],
    "e": "A scorecard should measure what the buyer needs from the supplier: delivery, quality, cost, service and safety, each against an agreed definition. The FAR's past performance rules list similar factors: conforming to requirements and good workmanship, forecasting and controlling costs, adherence to schedules, and cooperative behavior. Measure delivery against the date the supplier confirmed, or the score reflects your own late orders.",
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You compare two UPS systems over 10 years. A costs $400,000 and is 97% efficient; B costs $360,000 and is 95% efficient. Both carry 1,000 kW of IT load all year, and power costs $0.08 per kWh. Which statement is correct about the total cost of ownership?",
    "o": [
      "B, because its purchase price is $40,000 lower than A's",
      "A, because its lower losses save more than $40,000 over 10 years",
      "Neither, because efficiency does not change the cost of running a UPS",
      "They cost about the same, because the price gap offsets the energy gap"
    ],
    "a": [
      1
    ],
    "e": "Input power is load ÷ efficiency: 1,031 kW for A and 1,053 kW for B, a difference of about 21.7 kW. 21.7 kW × 8,760 hours × $0.08 = about $15,200 a year, or about $152,000 over 10 years, which outweighs the $40,000 price gap. The lost power also becomes heat the cooling must remove. Compare efficiency at the load you expect, because UPS efficiency falls at light load.",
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
  },
  {
    "id": "pr-14",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You need 500 cable tray brackets. Your usual supplier asks $55 each. A second qualified supplier has quoted $52 each, with the same lead time and terms. In the talk with your usual supplier, what should set your walk-away point?",
    "o": [
      "The $55 asking price, since it is the opening number",
      "The $52 quote from the second source, your BATNA",
      "The price you paid last year, adjusted for inflation",
      "Halfway between the two, at $53.50, to split the difference"
    ],
    "a": [
      1
    ],
    "e": "Your BATNA, your best alternative to a negotiated agreement, is the measure for judging any offer. Here it is the second source at $52 with the same lead time and terms, so you should not pay more than that, apart from any cost of switching. Harvard's Program on Negotiation calls the walk-away point that follows from it the reservation price.",
    "w": [
      "An opening ask is the other side's anchor. It tells you nothing about the deal you could get elsewhere.",
      "",
      "Past prices are useful facts, but the walk-away point comes from the best real alternative you have now.",
      "Splitting the difference is a tactic, not a limit. You would pay more than an offer you already hold."
    ],
    "s": "https://www.pon.harvard.edu/tag/batna",
    "from": [
      "supply-2026-12-23:pr-14"
    ]
  },
  {
    "id": "pr-15",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A supplier will not lower its price for transformers, and your project needs a shorter lead time. Which move trades instead of conceding?",
    "o": [
      "Accept the price now, then ask for a faster lead time in a later call",
      "Offer a two-year volume commitment for a fixed, shorter lead time",
      "Tell the supplier you will drop it unless it lowers the price today",
      "Split the difference on price and leave the lead time as it stands"
    ],
    "a": [
      1
    ],
    "e": "Trading means giving something only when you get something back. A longer commitment has value to the supplier, so ask for what the project needs in return, a shorter lead time, and fix it in writing. Terms other than price, such as lead time and the length of the agreement, can be part of the zone of possible agreement.",
    "w": [
      "Giving in first leaves you nothing to trade when you ask for the lead time.",
      "",
      "A threat with no real alternative behind it can end the talk, and it does not get you the lead time.",
      "Splitting the difference concedes on price and still does not fix the lead time the project needs."
    ],
    "s": "https://www.pon.harvard.edu/tag/batna",
    "from": [
      "supply-2026-12-23:pr-15"
    ]
  },
  {
    "id": "pr-16",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "During bidding for a switchgear package, one bidder asks whether the scope includes startup and testing. What should the buyer do with the answer?",
    "o": [
      "Answer that bidder by phone, since only it asked",
      "Send it to every bidder as a written addendum",
      "Wait until award and settle it with the winning bidder",
      "Ask the bidder to state its own view in its bid"
    ],
    "a": [
      1
    ],
    "e": "Every bidder must price the same scope. An addendum is a written change or answer sent to all bidders before bids are due, so the answer to one bidder's question goes to everyone. An engineering and construction firm's supply chain posting names bid packages with questions and addenda as a duty.",
    "w": [
      "The other bidders would price a different scope, and the bids could no longer be compared fairly.",
      "",
      "Leaving the scope open until award invites a change order and makes the bids hard to compare.",
      "Each bidder would then assume a different scope, so the bids would not be level."
    ],
    "s": "https://www.acquisition.gov/far/52.214-6",
    "from": [
      "supply-2026-12-23:pr-16"
    ]
  },
  {
    "id": "pr-17",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Bid A is $1,200,000 and excludes the crane and the permits. Bid B is $1,320,000 and includes both. The crane will cost $60,000 and the permits $25,000. After leveling, which bid is lower, and by how much?",
    "o": [
      "A, by $120,000, the gap between the quoted prices",
      "A, by $35,000, after adding the crane and permits",
      "B, by $35,000, once A's missing items are added",
      "Neither: they are equal once both bids are leveled"
    ],
    "a": [
      1
    ],
    "e": "Level the bids to the same scope before comparing them. A: $1,200,000 + $60,000 + $25,000 = $1,285,000. B: $1,320,000. A is lower by $35,000, not by the $120,000 the quoted prices suggest. A commercial bid tabulation shows this side by side.",
    "w": [
      "That compares bids with different scopes. Add the excluded crane and permits to A first.",
      "",
      "Leveled, A is $1,285,000 and B is $1,320,000, so A is still lower.",
      "Leveled, they differ by $35,000."
    ],
    "s": "https://www.adb.org/sites/default/files/bid-evaluation-procurement-guidance-note.pdf",
    "from": [
      "supply-2026-12-23:pr-17"
    ]
  },
  {
    "id": "pr-18",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Which statement about FDA's Quality Management System Regulation (QMSR) for medical devices is correct?",
    "o": [
      "It has applied since February 2, 2026, and builds in ISO 13485:2016",
      "It requires every device maker to hold an ISO 13485 certificate",
      "It replaces purchasing controls with a certificate from each supplier",
      "It takes effect in 2030, together with the next ISO 13485 edition"
    ],
    "a": [
      0
    ],
    "e": "FDA's QMSR has applied since February 2, 2026, and it incorporates the international standard ISO 13485:2016 by reference. FDA neither requires nor issues ISO 13485 certificates, and a certificate does not exempt a maker from FDA inspection. Outsourcing and Purchasing is one of the six areas FDA uses to group its requirements.",
    "w": [
      "",
      "FDA neither requires nor issues ISO 13485 certificates.",
      "Purchasing controls remain: Outsourcing and Purchasing is one of the six areas FDA uses to group the QMSR's requirements.",
      "It has applied since February 2, 2026, and it incorporates the 2016 edition by reference."
    ],
    "s": "https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions",
    "from": [
      "supply-2026-12-23:pr-18"
    ]
  },
  {
    "id": "pr-19",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A medical device maker audits its key suppliers every year. What changed for those audit records when the QMSR took effect?",
    "o": [
      "They must now be sent to FDA after each audit",
      "FDA inspectors may now review them during an inspection",
      "They no longer need to be kept once a supplier is certified",
      "Nothing changed, since FDA still skips supplier audit records"
    ],
    "a": [
      1
    ],
    "e": "Under the old Quality System Regulation, FDA did not review a maker's supplier audit records during inspections. Under the QMSR, it intends to review them. Keep supplier audit records complete and ready to show.",
    "w": [
      "Nothing requires sending them to FDA after each audit. The change is that inspectors may now review them.",
      "",
      "A certificate exempts no one, and the records are now open to FDA review.",
      "Before the QMSR, FDA did not review these records at inspection. Under the QMSR it intends to."
    ],
    "s": "https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions",
    "from": [
      "supply-2026-12-23:pr-19"
    ]
  },
  {
    "id": "pr-20",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A quote prices cable at $12.40 per box of 10. The draft PO orders 500 cables at $12.40 each. What is wrong?",
    "o": [
      "The unit of measure: it prices each cable at the box price",
      "The quantity is too large to place on a single purchase order line",
      "The price has to be rounded to whole dollars on a PO",
      "Nothing, because the PO price matches the quoted price"
    ],
    "a": [
      0
    ],
    "e": "The quote is per box of 10, so 500 cables are 50 boxes at $12.40, or $620. The PO as drafted commits $6,200. Before release, check quantity, unit of measure and price against the quote or contract.",
    "w": [
      "",
      "Nothing limits a PO to fewer units. The error is the unit of measure.",
      "Prices are entered as quoted, with cents. Rounding is not the issue.",
      "The number matches, but per box against per cable, so the total is ten times too high."
    ],
    "s": "https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process",
    "from": [
      "supply-gaps-2026-12-23:pr-20"
    ]
  },
  {
    "id": "pr-21",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You have about 300 open PO lines with many suppliers. Which way of following them up works best?",
    "o": [
      "Call every supplier every day about every open line",
      "Sort by confirmed vs need date and chase unconfirmed POs",
      "Wait for each supplier to tell you when an order is going to be late",
      "Follow up only on the lines with the highest dollar value"
    ],
    "a": [
      1
    ],
    "e": "One open-order report sorted by confirmed date beside the need date shows which lines will arrive too late. Chase every unacknowledged PO, check the lines due soon each week, and escalate by the impact on a line or a site.",
    "w": [
      "Daily calls on every line waste the time you need for the few that matter, and suppliers stop answering.",
      "",
      "Suppliers often report a slip late or not at all, so the shortage shows up when it is too late to act.",
      "A cheap part can stop a line. Impact, not dollar value, sets the order."
    ],
    "s": "https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process",
    "from": [
      "supply-gaps-2026-12-23:pr-21"
    ]
  },
  {
    "id": "pr-22",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "An interviewer asks which vendors you bought from, but your last employer treats its supplier list as confidential. What is the best answer?",
    "o": [
      "Name them anyway, since the interviewer asked directly",
      "Refuse to say anything at all about the suppliers you worked with before",
      "Describe them by type and size, and say names are confidential",
      "Say you cannot remember any of the suppliers you used"
    ],
    "a": [
      2
    ],
    "e": "Describing a vendor as, for example, a top-three switchgear maker answers the question without breaking confidentiality. Then talk about what you did with them, such as a scorecard or a renegotiated term.",
    "w": [
      "Breaking a confidentiality rule in an interview tells the panel you might break theirs.",
      "A flat refusal gives no evidence of your experience. You can describe vendors without naming them.",
      "",
      "Not remembering suppliers you managed sounds like you did not manage them."
    ],
    "s": "https://www.ismworld.org/globalassets/pub/docs/210-ethics-book.pdf",
    "from": [
      "supply-gaps-2026-12-23:pr-22"
    ]
  },
  {
    "id": "pr-23",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "In a negotiation role play, the supplier says the price is final. What is the best next move?",
    "o": [
      "Accept the price, since the supplier said it was final",
      "Ask what drives the price, then trade on another term",
      "Threaten to move all your business to a competitor today",
      "Repeat your price target until the supplier gives way"
    ],
    "a": [
      1
    ],
    "e": "A fixed price still leaves room on lead time, payment terms, a partial shipment, a late-delivery credit or a price hold. Ask questions first, then trade: give something only when you get something back.",
    "w": [
      "Accepting at once leaves the other terms on the table and shows you had no plan.",
      "",
      "A threat you may not carry out weakens your position and the relationship. Use your alternative as a fact, not a threat.",
      "Repeating a number is not a trade. It stalls the talk without giving the supplier a reason to move."
    ],
    "s": "https://www.pon.harvard.edu/tag/batna",
    "from": [
      "supply-gaps-2026-12-23:pr-23"
    ]
  },
  {
    "id": "pr-24",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Talks with a supplier have stalled on price for an hour. What is most likely to move them?",
    "o": [
      "End the call and send the business to another supplier",
      "Go back to what each side needs and add other terms",
      "Split the difference between the two prices right away",
      "Keep going on price until one side runs out of time"
    ],
    "a": [
      1
    ],
    "e": "A stall usually means both sides are arguing positions. Ask why each side wants its number, then widen the package with lead time, volume, payment or contract length. A short break or a date to decide can help too.",
    "w": [
      "Walking away is right only when the offer is worse than your alternative, not because the talk is slow.",
      "",
      "Splitting the difference gives away value before you know what else the supplier could offer.",
      "Pushing on the same point is what caused the stall."
    ],
    "s": "https://www.pon.harvard.edu/tag/batna",
    "from": [
      "supply-gaps-2026-12-23:pr-24"
    ]
  },
  {
    "id": "pr-25",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Only a few makers can build the transformers that your sites need, and delivery takes long. Which way to buy fits?",
    "o": [
      "Ask for new bids for every order, and take the lowest price",
      "Long agreements with two or three makers, and capacity reserved early",
      "Order one from a catalog each time a site asks for it",
      "Order when the site is nearly ready, so that no money is tied up early"
    ],
    "a": [
      1
    ],
    "e": "Much money and hard to get: this is a strategic purchase. A safe supply comes first, so you work closely with a few makers and reserve capacity before others do. The price still counts, but a cheap transformer that comes too late keeps a site closed.",
    "w": [
      "That works where many can deliver. Where only a few can, each new order starts at the end of their queue.",
      "",
      "A catalog fits what is cheap and easy to get. A transformer is neither.",
      "Delivery takes long, so the finished site would wait for its transformer."
    ],
    "s": "https://business.amazon.com/en/blog/category-strategy",
    "from": [
      "research/66-check-datacenter-supply.md#G8"
    ]
  },
  {
    "id": "pr-26",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A control board for an old UPS costs $300, and only one maker still has it. Without the board, the UPS can't be repaired. What do you do?",
    "o": [
      "Nothing special, because $300 is too little to plan for",
      "Ask five suppliers for bids, and take the lowest price",
      "Keep some in stock, and look for a second source",
      "Press this maker for a lower price before the next order"
    ],
    "a": [
      2
    ],
    "e": "Little money, but hard to get: this is a bottleneck. The risk is the waiting time and not the price. A few boards on the shelf cost little, and a second source ends the dependence on one maker.",
    "w": [
      "The part is cheap, but the UPS stays broken until the board arrives.",
      "There is only one maker, so nobody competes.",
      "",
      "A few dollars less don't help. The danger is that the board is not there when you need it."
    ],
    "s": "https://business.amazon.com/en/blog/category-strategy",
    "from": [
      "research/66-check-datacenter-supply.md#G8"
    ]
  },
  {
    "id": "pr-27",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A part costs $100. The supplier writes that it will cost $108. You agree on $103. How do you report this?",
    "o": [
      "As a saving of $5 for each part, added to the other savings",
      "As cost avoidance of $5 for each part, apart from the savings",
      "As a saving of $3 for each part, because that is what changed",
      "Not at all, because the price still went up"
    ],
    "a": [
      1
    ],
    "e": "You pay more than before, so the accounts show no saving. But each part costs $5 less than the supplier wanted, and its letter proves that. This is cost avoidance. It stands beside the savings, and not in the same total.",
    "w": [
      "Finance will look for a lower bill and find a higher one. Mixed into one total, it makes the real savings look doubtful too.",
      "",
      "$3 is the increase that you accepted. It is a cost and not a saving.",
      "It is worth reporting. Without your work, the price would be $108."
    ],
    "s": "https://www.gep.com/blog/strategy/procurement-cost-savings-vs-cost-avoidance",
    "from": [
      "research/66-check-datacenter-supply.md#G9"
    ]
  },
  {
    "id": "pr-28",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Last year you bought 1,000 units at $100. This year you buy 1,200 of the same units at $92. How much did the lower price save?",
    "o": [
      "$8,000",
      "$9,600",
      "$10,400",
      "Nothing, because you spent more"
    ],
    "a": [
      1
    ],
    "e": "The price fell by $8, and you bought 1,200 units: 1,200 × $8 = $9,600. You still spend $110,400 instead of $100,000, because you bought more. Show price and quantity apart, so that finance can follow it.",
    "w": [
      "That is $8 times last year's 1,000 units. The saving counts for the units that you really bought.",
      "",
      "That is how much more you spend: $110,400 less $100,000.",
      "The spending rose because you bought more. At the old price, these units would have cost $120,000."
    ],
    "s": "https://www.certitrek.com/nlpa/?p=10711",
    "from": [
      "research/66-check-datacenter-supply.md#G9"
    ]
  },
  {
    "id": "pr-29",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A new agreement saves $120,000 a year. It starts on July 1, and you buy about the same amount every month. Finance counts a saving when the new price is paid. How much do you report for this calendar year?",
    "o": [
      "$120,000",
      "About $60,000",
      "About $10,000",
      "Nothing before the year is over"
    ],
    "a": [
      1
    ],
    "e": "You pay the new price in six of the twelve months, so about half of the yearly amount belongs to this year. The other half shows next year.",
    "w": [
      "That is the amount for twelve months. This year has only six of them at the new price.",
      "",
      "That is one month.",
      "You can report each month as soon as its invoices are paid."
    ],
    "s": "https://www.asu.edu/purchasing/forms/Cost-Savings-Cost-Avoidance.pdf",
    "from": [
      "research/66-check-datacenter-supply.md#G9"
    ]
  },
  {
    "id": "pr-30",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You get a year of purchase data from five systems, and it is full of mistakes. What do you clean first?",
    "o": [
      "Every line, from the first one to the last one",
      "The product descriptions, because they have the most mistakes",
      "The names of the suppliers with the most money",
      "Nothing, because the total stays the same anyway"
    ],
    "a": [
      2
    ],
    "e": "A few suppliers usually make up most of the spend. When each of them has one name, the picture is nearly right, and you can already see where the money goes.",
    "w": [
      "That takes weeks, and most lines are small. Start where the money is.",
      "They matter later, for sorting. A supplier under three names already hides the largest amounts.",
      "",
      "The total stays the same, but one supplier under three names looks like three small ones."
    ],
    "s": "https://suplari.com/spend-analysis-explained/",
    "from": [
      "plan-review-2026-12-24:pr-30"
    ]
  },
  {
    "id": "pr-31",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "One site buys 10,000 cables a year at $12. Another site buys 5,000 of the same cable at $9. From now on both pay $9. What does the company save in a year?",
    "o": [
      "$15,000",
      "$30,000",
      "$45,000",
      "$90,000"
    ],
    "a": [
      1
    ],
    "e": "Only the first site pays less than before: $3 less for each of 10,000 cables, so $30,000.",
    "w": [
      "That is $3 times the 5,000 cables of the second site. This site paid $9 before, so nothing changes there.",
      "",
      "That is $3 times all 15,000 cables. The second site already paid $9.",
      "That is what the first site will pay in total. The saving is the difference to the old price."
    ],
    "s": "https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true",
    "from": [
      "plan-review-2026-12-24:pr-31"
    ]
  },
  {
    "id": "pr-32",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Your spend analysis is ready. What do you compare its total with before you show it to the head of finance?",
    "o": [
      "The payments in the books for the same time",
      "The budget for next year",
      "The sum of all orders, paid or not",
      "The total of the largest ten suppliers"
    ],
    "a": [
      0
    ],
    "e": "If your total and the books differ, something is missing or counted twice. Finance will look for exactly this, so find it first.",
    "w": [
      "",
      "A budget is a plan. It doesn't say what was paid.",
      "Some orders are canceled, changed or paid later, so this sum is another number.",
      "That is only a part of your own list, so it can't show what is missing."
    ],
    "s": "https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true",
    "from": [
      "plan-review-2026-12-24:pr-32"
    ]
  },
  {
    "id": "pr-33",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Steel is 20% of the cost of a part, and steel gets 10% more expensive. The supplier wants 10% more for the part. What do you answer?",
    "o": [
      "\"All right, steel did go up by 10%.\"",
      "\"No, a price can't change in the middle of a contract.\"",
      "\"We can pay 5% more, so we meet in the middle.\"",
      "\"Steel explains about 2%. What explains the rest?\""
    ],
    "a": [
      3
    ],
    "e": "10% of 20% is 2%. The question about the rest is fair: other costs may have gone up too, and the supplier can show them.",
    "w": [
      "Only a fifth of the cost is steel, so the part gets about 2% more expensive, and not 10%.",
      "It can, if the contract says so. Read it first.",
      "The middle between two numbers says nothing about the cost. Ask for the reason.",
      ""
    ],
    "s": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:pr-33"
    ]
  },
  {
    "id": "pr-34",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A mold costs $60,000. You order 200,000 pieces, and the mold is used for nothing else. What does it add to each piece?",
    "o": [
      "$0.03",
      "$3.00",
      "$0.30",
      "Nothing, because it is paid for only once"
    ],
    "a": [
      2
    ],
    "e": "$60,000 ÷ 200,000 = $0.30. With 2 million pieces it would be 3 cents. That is why the quantity changes the cost of each piece.",
    "w": [
      "That would be right for 2 million pieces.",
      "That would be right for 20,000 pieces.",
      "",
      "It is paid for once, but somebody has to earn it back, so it is shared out over the pieces."
    ],
    "s": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:pr-34"
    ]
  },
  {
    "id": "pr-35",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A finished steel part weighs 3 kg. It is cut out of a plate of 4 kg, and steel costs $1.50 a kilogram. What does the steel for one part cost?",
    "o": [
      "$6.00",
      "$4.50",
      "$1.50",
      "$7.50"
    ],
    "a": [
      0
    ],
    "e": "The supplier pays for the whole plate: 4 × $1.50 = $6.00. What is cut away brings back only a little, when it is sold as scrap.",
    "w": [
      "",
      "That is the steel in the finished part. The supplier also buys the kilogram that is cut away.",
      "That is only the kilogram that is cut away.",
      "That is the price of 5 kg. The plate has only 4 kg."
    ],
    "s": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:pr-35"
    ]
  },
  {
    "id": "pr-36",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Only one supplier can make a part. How does a should-cost help you?",
    "o": [
      "It doesn't help, because it needs several bids",
      "You can ask which part of the cost explains the price",
      "The supplier has to show you its books",
      "You can order at the price that you worked out"
    ],
    "a": [
      1
    ],
    "e": "There is no other bid to compare with. Your own number still gives you a question about facts: is it the material, the time or the overhead?",
    "w": [
      "Comparing bids needs several bids. A should-cost needs only the cost of making the part.",
      "",
      "You can ask for it, but the supplier may say no.",
      "It is your estimate. The supplier decides on its price."
    ],
    "s": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:pr-36"
    ]
  },
  {
    "id": "pr-37",
    "t": "procurement",
    "topics": [
      "procurement"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Which cost is not part of a should-cost, but part of the total cost of ownership?",
    "o": [
      "The waste of material when the machine is made",
      "The profit of the supplier",
      "The overhead of the factory",
      "The energy that the machine needs after you bought it"
    ],
    "a": [
      3
    ],
    "e": "A should-cost asks what it costs to make a product. The total cost of ownership also counts what you pay later: energy, repairs, and getting rid of it.",
    "w": [
      "That belongs to the material, and so to the should-cost.",
      "A fair profit is one of the parts of a should-cost.",
      "A share of the overhead is one of the parts of a should-cost.",
      ""
    ],
    "s": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:pr-37"
    ]
  }
]);
