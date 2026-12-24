// Term cards for the employers' markets, one topic per primer of data/guide/gaps-markets.js (mkt-<employer>). Only terms that
// had no card on the site on 2026-12-23. Fields: id, term, full, topic, topics, roles, imp, match (aliases), short, ex, vs, test,
// see, from. Their source is the primer of their topic; research/53-gaps-markets-2026-12-23.md.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "alternative-data",
    "term": "Alternative data",
    "topic": "mkt-yipitdata",
    "topics": [
      "mkt-yipitdata"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "alternative data"
    ],
    "short": "Information from outside a company's own filings and press releases, such as card transactions, receipts, web traffic or app use, used to judge how its business is doing.",
    "ex": "Investment managers spent about $2.8 billion on alternative data in 2025, up 17% (Neudata estimate, 2026-02).",
    "vs": "Traditional data is what the company publishes, such as quarterly results; alternative data is gathered from outside and arrives sooner, but covers only part of the business.",
    "test": "Name the signal and the buyer in one line: receipt data that tells a fund how a retailer's quarter is going before it reports.",
    "see": [
      "consumer-panel",
      "mnpi"
    ],
    "from": [
      "gaps-markets-2026-12-23:alternative-data"
    ]
  },
  {
    "id": "consumer-panel",
    "term": "Consumer panel",
    "topic": "mkt-yipitdata",
    "topics": [
      "mkt-yipitdata"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "consumer panel",
      "receipt panels"
    ],
    "short": "A steady group of consumers whose purchases a data vendor can see, through card data or the receipts they share, used to estimate what everyone buys.",
    "ex": "YipitData listed a card panel of 10M+, an in-store receipt panel of 8M+ and an email receipt panel of 3M+ monthly active users (read 2026-12-23).",
    "vs": "A survey asks people what they bought; a panel records what they actually bought, but only for the people in it.",
    "test": "Ask three things of any panel: how many active members it has, what share of the company's sales it sees, and who is missing from it.",
    "see": [
      "backtest"
    ],
    "from": [
      "gaps-markets-2026-12-23:consumer-panel"
    ]
  },
  {
    "id": "backtest",
    "term": "Backtest",
    "topic": "mkt-yipitdata",
    "topics": [
      "mkt-yipitdata"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "backtest",
      "backtests"
    ],
    "short": "A check of how well past estimates matched what later happened, such as a panel's revenue estimates against each quarter's reported revenue.",
    "ex": "YipitData says its analyst-built estimates are calibrated against reported results and that it explains any miss (company site, read 2026-12-23).",
    "vs": "A forecast looks ahead; a backtest replays the past. Use only the data that existed on each past date (point-in-time data), or the backtest flatters the method.",
    "test": "Report the error for each quarter, its direction, and whether the estimate beat the average of analysts' published forecasts.",
    "see": [
      "consumer-panel"
    ],
    "from": [
      "gaps-markets-2026-12-23:backtest"
    ]
  },
  {
    "id": "mnpi",
    "term": "MNPI",
    "full": "Material non-public information",
    "topic": "mkt-yipitdata",
    "topics": [
      "mkt-yipitdata"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "MNPI",
      "material non-public information"
    ],
    "short": "A fact about a company that a reasonable investor would find important and that is not public. Trading on it in breach of a duty is insider trading.",
    "ex": "YipitData's investor contract (updated June 2026) warrants that its products do not contain MNPI as US securities laws define it.",
    "vs": "Alternative data is not MNPI by default: SEC staff wrote that it does not necessarily contain MNPI (2022-04-26). It becomes a risk when it was obtained by breaking a promise of confidence, as in the App Annie case (2021-09-14).",
    "test": "If asked, say how the data is sourced (consent, aggregation, de-identification) and that each fund's compliance team checks it.",
    "see": [
      "alternative-data"
    ],
    "from": [
      "gaps-markets-2026-12-23:mnpi"
    ]
  },
  {
    "id": "dram",
    "term": "DRAM",
    "full": "dynamic random-access memory",
    "topic": "mkt-micron",
    "topics": [
      "mkt-micron"
    ],
    "roles": [
      "data-ai",
      "dc-capacity"
    ],
    "imp": {
      "data-ai": "more",
      "dc-capacity": "more"
    },
    "match": [
      "DRAM"
    ],
    "short": "The main working memory of computers, phones and cars: fast, but it loses its data when the power goes off.",
    "ex": "DRAM was about 76% of Micron's revenue in fiscal 2026, to September 3, 2026: $100.7 billion of $133.2 billion.",
    "vs": "NAND flash keeps data without power and costs less per bit; HBM is DRAM stacked in a tower next to an AI chip.",
    "test": "Ask which memory holds a running program's data (DRAM, or HBM beside an AI chip) and which stores the files (NAND).",
    "see": [
      "hbm",
      "nand-flash",
      "dimm"
    ],
    "from": [
      "gaps-markets-2026-12-23:dram"
    ]
  },
  {
    "id": "nand-flash",
    "term": "NAND flash",
    "topic": "mkt-micron",
    "topics": [
      "mkt-micron"
    ],
    "roles": [
      "data-ai",
      "dc-capacity"
    ],
    "imp": {
      "data-ai": "more",
      "dc-capacity": "more"
    },
    "match": [
      "NAND flash",
      "NAND"
    ],
    "short": "Memory that keeps data without power; it fills SSDs, phones and memory cards.",
    "ex": "NAND was $31.8 billion, about 24% of Micron's revenue, in fiscal 2026; Micron's G9 NAND stacks 276 layers of cells (2026-12-17).",
    "vs": "DRAM is faster but forgets without power. An SSD is a product built from NAND plus a controller and firmware.",
    "test": "When someone says storage, check whether they mean NAND chips or the SSDs made from them.",
    "see": [
      "dram",
      "drive"
    ],
    "from": [
      "gaps-markets-2026-12-23:nand-flash"
    ]
  },
  {
    "id": "contract-price",
    "term": "contract price and spot price",
    "topic": "mkt-micron",
    "topics": [
      "mkt-micron"
    ],
    "local": true,
    "roles": [
      "data-ai",
      "dc-capacity"
    ],
    "imp": {
      "data-ai": "more",
      "dc-capacity": "more"
    },
    "match": [
      "contract price",
      "contract prices",
      "spot price",
      "spot prices"
    ],
    "short": "A contract price is agreed between a memory maker and a big buyer for a period; a spot price is the daily price for small lots traded by distributors and brokers.",
    "ex": "In November 2026, TrendForce said weak spot demand had opened a gap of more than 20% between NAND spot and contract prices (analyst report, 2026-11-18).",
    "vs": "A take-or-pay agreement fixes volumes for years, usually with a floor and a ceiling price; a contract price may be reset every month or quarter.",
    "test": "If spot prices fall, ask how much of the maker's volume is on contracts before you say its prices fell.",
    "see": [
      "take-or-pay"
    ],
    "from": [
      "gaps-markets-2026-12-23:contract-price"
    ]
  },
  {
    "id": "bit-shipments",
    "term": "bit shipments",
    "topic": "mkt-micron",
    "topics": [
      "mkt-micron"
    ],
    "roles": [
      "data-ai",
      "dc-capacity"
    ],
    "imp": {
      "data-ai": "more",
      "dc-capacity": "more"
    },
    "match": [
      "bit shipments",
      "bit growth"
    ],
    "short": "How much memory capacity a maker sold, counted in bits rather than chips; revenue is bit shipments times the average price per bit.",
    "ex": "In fiscal 2026, to September 3, 2026, Micron's DRAM and NAND bit shipments grew in the mid-20s percent, while DRAM prices rose about 180% and NAND about 200% (10-K).",
    "vs": "Unit shipments count devices such as phones or servers; bit shipments count the memory inside them, which grows as each device holds more.",
    "test": "Split any change in memory revenue into bits and price before you explain it.",
    "see": [
      "dram",
      "nand-flash"
    ],
    "from": [
      "gaps-markets-2026-12-23:bit-shipments"
    ]
  },
  {
    "id": "revenue-share",
    "term": "revenue share",
    "full": "revenue share (publisher split)",
    "topic": "mkt-freestar",
    "topics": [
      "mkt-freestar"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "more"
    },
    "match": [
      "revenue share"
    ],
    "short": "The split of ad revenue between a publisher and the partner that sells its ad space, usually quoted as the publisher's percentage.",
    "ex": "For sites launched after January 1, 2026, Mediavine pays 75% to the publisher under $100,000 of yearly earnings and up to 90% at $500,000 or more.",
    "vs": "A fee or take rate is what a middleman keeps; a revenue share is usually quoted as what the publisher keeps.",
    "test": "Compare two partners on take-home page RPM (the share times the page RPM each delivers), not on the share alone.",
    "see": [
      "ecpm"
    ],
    "from": [
      "gaps-markets-2026-12-23:revenue-share"
    ]
  },
  {
    "id": "net-payment-terms",
    "term": "Net 65",
    "full": "net payment terms (Net 30, Net 60, Net 65)",
    "topic": "mkt-freestar",
    "topics": [
      "mkt-freestar"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "more"
    },
    "match": [
      "Net 65"
    ],
    "short": "Payment a set number of days after the end of the month in which the money was earned.",
    "ex": "Mediavine pays on Net 65: January earnings are processed on the first business day of April (help center, read 2026-12-23).",
    "vs": "The publisher's terms with its monetization partner are separate from the buyers' terms with that partner, so money arrives and leaves on different dates.",
    "test": "When a publisher asks where a month's money is, check each buyer's terms and what has already been paid before you promise a date.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:net-payment-terms"
    ]
  },
  {
    "id": "finalized-revenue",
    "term": "finalized revenue",
    "full": "estimated and finalized revenue",
    "topic": "mkt-freestar",
    "topics": [
      "mkt-freestar"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "more"
    },
    "match": [
      "estimated revenue",
      "finalized revenue"
    ],
    "short": "Daily ad revenue figures are estimates; each buyer fixes the final number after the month ends, once invalid traffic and other changes are taken out.",
    "ex": "Google Ad Manager does not finalize estimated earnings until the end of the month, when it adjusts for invalid clicks or impressions and posts the final amount to the payments tab (read 2026-12-23).",
    "vs": "A reporting discrepancy is a gap between two systems' counts; the gap between estimated and finalized revenue is one buyer revising its own number.",
    "test": "Reconcile payouts against finalized amounts, and be ready to explain to a publisher why the dashboard total and the payment differ.",
    "see": [
      "reporting-discrepancy"
    ],
    "from": [
      "gaps-markets-2026-12-23:finalized-revenue"
    ]
  },
  {
    "id": "invalid-traffic",
    "term": "invalid traffic",
    "full": "invalid traffic (IVT)",
    "topic": "mkt-freestar",
    "topics": [
      "mkt-freestar"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "more"
    },
    "match": [
      "invalid traffic"
    ],
    "short": "Clicks and impressions from bots and other activity that no advertiser should pay for; ad platforms take it out and refund the advertiser.",
    "ex": "Google Ad Manager adjusts its estimated earnings for invalid clicks or impressions at month end and refunds the affected advertisers (read 2026-12-23).",
    "vs": "A reporting discrepancy is two systems counting differently; invalid traffic is activity a system may count but that no one should be paid for.",
    "test": "When a publisher's final revenue is lower than the daily figures, check the invalid traffic adjustment for that month before you look for a data error.",
    "see": [
      "reporting-discrepancy"
    ],
    "from": [
      "gaps-markets-2026-12-23:invalid-traffic"
    ]
  },
  {
    "id": "reciprocal-exchange",
    "term": "reciprocal exchange",
    "full": "reciprocal insurance exchange",
    "topic": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "reciprocal exchange"
    ],
    "short": "An insurer owned by its policyholders, who agree to insure one another; a separate company, the attorney-in-fact, runs it for a fee.",
    "ex": "Kin Interinsurance Nexus Exchange, an Arizona reciprocal, names a Kin subsidiary as its attorney-in-fact in its subscriber's agreement of June 2025.",
    "vs": "A stock insurer is owned by shareholders, who keep its profit; a mutual is owned by its policyholders but run by its own board and staff, not by a separate paid manager.",
    "test": "Ask whether a number belongs to the exchange (premium, claims, surplus) or to Kin (fees, sales costs) before you put them in one chart.",
    "see": [
      "combined-ratio"
    ],
    "from": [
      "gaps-markets-2026-12-23:reciprocal-exchange"
    ]
  },
  {
    "id": "attorney-in-fact",
    "term": "attorney-in-fact",
    "full": "attorney-in-fact (AIF) of a reciprocal exchange",
    "topic": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "attorney-in-fact"
    ],
    "short": "The company that runs a reciprocal exchange under a power of attorney from each policyholder: it sells, underwrites, pays claims and buys reinsurance, and is paid a fee.",
    "ex": "In the June 2025 agreement for Kin's Arizona exchange, the fee is capped at 17% of gross earned premium for sales and underwriting plus 5% for claims.",
    "vs": "An insurance broker sells policies for a commission; the attorney-in-fact also manages the insurer itself.",
    "test": "When premium grows, the fee grows with it; when a hurricane hits, the claims fall on the exchange, not on the attorney-in-fact.",
    "see": [
      "reciprocal-exchange"
    ],
    "from": [
      "gaps-markets-2026-12-23:attorney-in-fact"
    ]
  },
  {
    "id": "premium-in-force",
    "term": "premium in force",
    "full": "premium in force (in-force premium)",
    "topic": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "premium in force"
    ],
    "short": "The yearly premium of every active policy on a given day: a snapshot of the size of the book, not money received in a period.",
    "ex": "Kin's exchanges had $740.5 million of premium in force at September 30, 2026, up 22% in a year.",
    "vs": "Written premium counts policies sold or renewed during a period; premium in force counts everything active on one day, like ARR in software.",
    "test": "Premium in force rises with new sales and price increases and falls with cancellations and non-renewals, so split a change into those parts before you explain it.",
    "see": [
      "arr"
    ],
    "from": [
      "gaps-markets-2026-12-23:premium-in-force"
    ]
  },
  {
    "id": "bind-rate",
    "term": "bind rate",
    "full": "bind rate (quote-to-bind rate)",
    "topic": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "bind rate"
    ],
    "short": "The share of insurance quotes that become bound policies, meaning the insurer has confirmed cover, within a set window.",
    "ex": "Example: 4,000 quotes in March 2026 and 480 bound policies by April 30, 2026 give a 12% bind rate.",
    "vs": "Quote rate counts shoppers who get a price; bind rate counts quotes that turn into policies; renewal rate counts policies kept a year later.",
    "test": "Fix the window and the base (all quotes, or only finished ones) before you compare channels or read an A/B test.",
    "see": [
      "stage-conversion",
      "funnel-conversion"
    ],
    "from": [
      "gaps-markets-2026-12-23:bind-rate"
    ]
  },
  {
    "id": "sae-level-4",
    "term": "Level 4",
    "full": "SAE Level 4, high driving automation",
    "topic": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Level 4",
      "SAE Level 4"
    ],
    "short": "On the SAE J3016 scale, a vehicle that does all the driving inside a defined area and conditions, with no person needed as backup.",
    "ex": "Daimler Truck aims for market entry in the US in 2027 with SAE Level 4 trucks running hub to hub (page read 2026-12-23).",
    "vs": "Level 3 drives itself but needs a person ready to take over; Level 5 would drive anywhere, in any conditions, and none is sold today.",
    "test": "If the cab can be empty, it is Level 4. Ask what its operating area is: which roads, weather and hours.",
    "see": [
      "operational-design-domain",
      "safety-case"
    ],
    "from": [
      "gaps-markets-2026-12-23:sae-level-4"
    ]
  },
  {
    "id": "operational-design-domain",
    "term": "operational design domain",
    "topic": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "operational design domain",
      "operating area"
    ],
    "short": "The roads, weather, speeds and times of day a self-driving system is built and tested to handle.",
    "ex": "Torc's first trucks are meant only for highways and interstates on routes over 250 miles (Torc FAQ, read 2026-12-23).",
    "vs": "A lane is one route a carrier runs; the domain is every condition the system may drive in, and a new lane may fall outside it.",
    "test": "Before you promise a customer a lane, check that the whole route and its weather sit inside the domain.",
    "see": [
      "sae-level-4"
    ],
    "from": [
      "gaps-markets-2026-12-23:operational-design-domain"
    ]
  },
  {
    "id": "safety-case",
    "term": "safety case",
    "topic": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "safety case"
    ],
    "short": "A structured argument, backed by test evidence, that a self-driving system is safe enough to run without a driver in its operating area.",
    "ex": "Aurora began driverless deliveries between Dallas and Houston after closing its safety case (2025-05-01); Kodiak completed its highway safety case before its first driverless IKEA run on 2026-12-05.",
    "vs": "A safety report is what a company publishes for the public; the safety case is the full argument and evidence behind the decision to remove the driver.",
    "test": "Ask what evidence closed the case and who reviewed it, for example an independent assessor.",
    "see": [
      "sae-level-4"
    ],
    "from": [
      "gaps-markets-2026-12-23:safety-case"
    ]
  },
  {
    "id": "driver-as-a-service",
    "term": "driver as a service",
    "full": "DaaS",
    "topic": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "driver as a service",
      "Driver as a Service",
      "DaaS"
    ],
    "short": "A model where the carrier owns or leases the truck and pays the self-driving developer for the driving software, often per mile.",
    "ex": "DTL Transport agreed on 2026-10-28 to own and operate 75 trucks with the Kodiak Driver and pay Kodiak a per-mile fee.",
    "vs": "In transport as a service, the developer runs the trucks itself and sells the haul; Aurora does that today and plans driver as a service from 2027 (2026-09-23).",
    "test": "Ask who owns the truck, who holds the operating authority, and how the fee is counted: per mile, per truck or per load.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:driver-as-a-service"
    ]
  },
  {
    "id": "order-book",
    "term": "Order book",
    "topic": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "order book",
      "order books"
    ],
    "short": "The live list of one instrument's resting buy orders (bids) and sell orders (asks), sorted by price.",
    "ex": "Databento's MBO schema lets you rebuild the whole book, while MBP-10 shows only its top ten price levels (schemas page, read 2026-12-23).",
    "vs": "The book shows orders still waiting; trades are orders that matched. A trade does not rest in the book.",
    "test": "Say what the best bid, the best offer, the spread and the depth are for one product, then which schema shows each.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:order-book"
    ]
  },
  {
    "id": "market-by-order",
    "term": "MBO (market by order)",
    "full": "Market by order",
    "topic": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "MBO",
      "market by order"
    ],
    "short": "Order book data with every order event, order by order, at every price level (L3).",
    "ex": "Databento's MBO records carry actions such as add, cancel, modify, trade and fill, each tied to an order ID (docs, read 2026-12-23).",
    "vs": "Market by price (MBP) adds orders up by price: MBP-10 for the top ten levels (L2), MBP-1 for the best bid and offer (L1). MBO is the largest and most detailed.",
    "test": "Which schema suits a customer who needs only daily prices? OHLCV bars, not MBO.",
    "see": [
      "order-book"
    ],
    "from": [
      "gaps-markets-2026-12-23:market-by-order"
    ]
  },
  {
    "id": "non-display-use",
    "term": "Non-display use",
    "topic": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "non-display use",
      "non-display"
    ],
    "short": "Market data used by machines without a person viewing it, such as algorithmic trading or internal analytics; exchanges license and charge it separately.",
    "ex": "Databento's 2026 fee table lists NYSE Trades at $4,500 a month per firm for non-display use (live data guide, read 2026-12-23).",
    "vs": "Display use is data shown to a person on a screen; redistribution is passing data to people outside the firm. Each has its own fee.",
    "test": "Ask how the data will be used before saying which license a customer needs; some venues do not treat API use as non-display by default.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:non-display-use"
    ]
  },
  {
    "id": "symbology",
    "term": "Symbology",
    "topic": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "symbology",
      "instrument ID",
      "instrument IDs"
    ],
    "short": "How instruments are named, and the mapping between names such as ESH7 and numeric instrument IDs.",
    "ex": "Databento's continuous symbol ES.c.0 mapped to instrument ID 206299 until 2023-03-19, then to 95414 after the March contract rolled (symbology docs).",
    "vs": "A raw symbol is the exchange's own name; an instrument ID is a number unique only within a day; a continuous symbol follows a rule, such as the front month, across contracts.",
    "test": "When a symbol returns nothing, check the date: futures expire, and a symbol can name different instruments on different dates.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:symbology"
    ]
  },
  {
    "id": "indirect-lending",
    "term": "indirect lending",
    "full": "indirect lending (dealer-arranged loans)",
    "topic": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "indirect lending"
    ],
    "short": "Loans a bank or credit union makes through a dealer: the dealer takes the application, sends it to lenders and sells the signed contract to the one it picks.",
    "ex": "Credit unions held $495.4 billion of auto loans at September 30, 2026 (NCUA); indirect lending through dealers is one way they make them.",
    "vs": "In direct lending the borrower applies to the lender, in a branch or online, and the lender deals with the borrower from the start.",
    "test": "Ask how fast the lender answers dealers: dealers usually take the fastest good answer, so decision speed is market share.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:indirect-lending"
    ]
  },
  {
    "id": "dealer-reserve",
    "term": "dealer reserve",
    "full": "dealer reserve (dealer markup or participation)",
    "topic": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "dealer reserve"
    ],
    "short": "The gap between the contract rate the dealer writes and the lender's buy rate, collected by the lender and paid to the dealer under the dealer agreement.",
    "ex": "Buy rate 6.0%, contract rate 7.5%: the 1.5-point gap builds the dealer reserve (example; the OCC booklet of May 23, 2018 defines the term).",
    "vs": "The buy rate is what the lender earns; dealer reserve is the dealer's pay for arranging the loan, often cut back after early payoffs or defaults.",
    "test": "In a configuration, check the rate cap and how reserve is paid back when a loan pays off early, because both sit in the dealer agreement.",
    "see": [
      "indirect-lending"
    ],
    "from": [
      "gaps-markets-2026-12-23:dealer-reserve"
    ]
  },
  {
    "id": "stipulation",
    "term": "stipulation",
    "full": "stipulation (stip), a condition of a loan approval",
    "topic": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "stipulation"
    ],
    "short": "A condition attached to a loan approval, such as proof of income or residence, that must be cleared before the lender funds the loan.",
    "ex": "MeridianLink's Doc Agent for mortgages, announced May 12, 2026, is meant to turn underwriting conditions into clear requests to the borrower.",
    "vs": "A counteroffer changes the loan terms; a stipulation keeps the terms but adds proof the lender needs.",
    "test": "Count stipulations per approval and days to clear them by dealer: they explain much of the gap between approvals and funded loans.",
    "see": [
      "indirect-lending"
    ],
    "from": [
      "gaps-markets-2026-12-23:stipulation"
    ]
  },
  {
    "id": "loan-origination-system",
    "term": "loan origination system",
    "full": "loan origination system (LOS)",
    "topic": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "loan origination system"
    ],
    "short": "Software that takes a loan from application to closing: credit pull, decision, pricing, documents and hand-off to the core system.",
    "ex": "MeridianLink Consumer is the loan origination system MeridianLink sells to banks and credit unions for indirect auto, personal and home equity loans (10-K for 2024, filed March 13, 2025).",
    "vs": "The core system keeps the accounts and loans once they exist; the loan origination system creates them.",
    "test": "Map every field the loan origination system sends to the core before go-live, because a missing field shows up only when the first loan books.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:loan-origination-system"
    ]
  },
  {
    "id": "mvno",
    "term": "MVNO",
    "full": "mobile virtual network operator",
    "topic": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "MVNO"
    ],
    "short": "A company that sells mobile service without owning towers or spectrum: it buys access from network operators and adds its own platform, billing and support.",
    "ex": "Hologram calls itself an IoT-focused MVNO that combines more than 550 carriers in 190+ countries behind one SIM (2026-12-02).",
    "vs": "An MNO (mobile network operator) owns the towers, spectrum and core network; an MVNA buys airtime in bulk and resells it to MVNOs.",
    "test": "Ask how the provider covers a country, by a local carrier deal or by permanent roaming, and whether its uptime promise holds there.",
    "see": [
      "euicc"
    ],
    "from": [
      "gaps-markets-2026-12-23:mvno"
    ]
  },
  {
    "id": "euicc",
    "term": "eUICC",
    "full": "embedded universal integrated circuit card",
    "topic": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "eUICC",
      "eSIM"
    ],
    "short": "A SIM that can hold several carrier profiles and download new ones over the air, so a device can change networks without a SIM swap.",
    "ex": "Hologram's Hyper SIMs are eUICCs; its Conductor tool, open for early access on 2026-12-23, switches their profiles by rule when one fails.",
    "vs": "A multi-IMSI SIM carries several identities loaded at the factory; adding a carrier later needs the device in hand (Hologram, 2026-12-11).",
    "test": "Before you promise a carrier switch, check that the eUICC has room for the profile and that the device passed eUICC compatibility testing.",
    "see": [
      "sgp-32",
      "mvno"
    ],
    "from": [
      "gaps-markets-2026-12-23:euicc"
    ]
  },
  {
    "id": "sgp-32",
    "term": "SGP.32",
    "full": "GSMA eSIM IoT technical specification",
    "topic": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "SGP.32"
    ],
    "short": "The GSMA standard for managing eSIM profiles on IoT devices with no screen or user, run by the device owner through an eSIM IoT remote manager (eIM).",
    "ex": "Version 1.3 is dated 2026-05-22, and device certification was not yet available in December 2026 (Hologram, citing GSMA, 2026-12-21).",
    "vs": "SGP.02, the older machine-to-machine standard, ties profile management to the SIM provider's platform; SGP.22 is for phones, which assume a person and a screen.",
    "test": "Ask whether the modem supports SGP.32, which needs a small app called an IPA in the device or the SIM, and who runs the eIM.",
    "see": [
      "euicc"
    ],
    "from": [
      "gaps-markets-2026-12-23:sgp-32"
    ]
  },
  {
    "id": "lte-m-nb-iot",
    "term": "LTE-M and NB-IoT",
    "topic": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "LTE-M",
      "NB-IoT",
      "Cat-M1"
    ],
    "short": "Two low-power cellular technologies made for IoT: LTE-M moves between towers and carries more data; NB-IoT uses the least power, for devices that stay put.",
    "ex": "The GSMA counted 129 LTE-M and 140 NB-IoT commercial networks in November 2025, and the two reached 1 billion connections at the end of 2025 (cited by Hologram, December 2026).",
    "vs": "LTE Cat-1 is faster, up to 10 Mbps, and supports voice, but uses more power.",
    "test": "Match the radio to the device: a moving tracker suits LTE-M, a meter that stays put suits NB-IoT, and check that the country runs that network.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:lte-m-nb-iot"
    ]
  },
  {
    "id": "ngc2",
    "term": "NGC2",
    "full": "Next Generation Command and Control",
    "topic": "mkt-onebrief",
    "topics": [
      "mkt-onebrief"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    },
    "match": [
      "NGC2",
      "Next Generation Command and Control"
    ],
    "short": "The Army's effort to give commanders one shared data layer and a set of apps, bought commercially and added over time, in place of separate command post systems.",
    "ex": "On 2026-10-07 the Army made first-year app awards worth about $93.6 million to nine companies, Onebrief among them, for I Corps.",
    "vs": "Not one program of record won by one firm: Anduril, Palantir, Raft and Striveworks provide the data layer and core AI, and app makers compete on top.",
    "test": "Say which layer a company sits in (data, apps, transport) and which unit gets it next.",
    "see": [
      "other-transaction",
      "commercial-solutions-opening"
    ],
    "from": [
      "gaps-markets-2026-12-23:ngc2"
    ]
  },
  {
    "id": "other-transaction",
    "term": "Other Transaction",
    "full": "Other Transaction agreement (OTA)",
    "topic": "mkt-onebrief",
    "topics": [
      "mkt-onebrief"
    ],
    "local": true,
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    },
    "match": [
      "Other Transaction",
      "Other Transactions",
      "OTA"
    ],
    "short": "A defense agreement for prototypes that sits outside the normal federal buying rules, under 10 U.S.C. 4022; a successful prototype can lead to production without a new competition.",
    "ex": "The Army's NGC2 prototype for the 4th Infantry Division went to Anduril's team as a $99.6 million Other Transaction over 11 months (2025-07-18).",
    "vs": "A Commercial Solutions Opening is the open call that finds the product; an Other Transaction is one kind of agreement that can follow.",
    "test": "When a press release says OTA, ask whether it is a prototype or a production agreement, and how much is funded.",
    "see": [
      "commercial-solutions-opening"
    ],
    "from": [
      "gaps-markets-2026-12-23:other-transaction"
    ]
  },
  {
    "id": "commercial-solutions-opening",
    "term": "Commercial Solutions Opening",
    "full": "Commercial Solutions Opening (CSO)",
    "topic": "mkt-onebrief",
    "topics": [
      "mkt-onebrief"
    ],
    "local": true,
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    },
    "match": [
      "Commercial Solutions Opening",
      "Commercial Solutions Openings",
      "CSO"
    ],
    "short": "An open call, under 10 U.S.C. 3458, in which the defense department invites commercial products and judges proposals as they arrive.",
    "ex": "The Army keeps evaluating and awarding NGC2 apps through its NGC2 Commercial Solutions Opening (2026-10-07).",
    "vs": "A normal request for proposals fixes the requirement and one deadline; a Commercial Solutions Opening describes a problem and stays open.",
    "test": "Name it when asked how a startup wins defense work without a long competition, and cite the 2025-03-06 memo that made it a default for software.",
    "see": [
      "other-transaction",
      "ngc2"
    ],
    "from": [
      "gaps-markets-2026-12-23:commercial-solutions-opening"
    ]
  },
  {
    "id": "siprnet",
    "term": "SIPR",
    "full": "SIPRNet, the Secret Internet Protocol Router Network",
    "topic": "mkt-onebrief",
    "topics": [
      "mkt-onebrief"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    },
    "match": [
      "SIPR",
      "SIPRNet"
    ],
    "short": "The defense network for information classified up to Secret, kept apart from the internet.",
    "ex": "Air Combat Command's Onebrief license order of 2024-12-16 covered NIPR, CUI, SIPR and JWICS (federal records).",
    "vs": "NIPR carries unclassified defense work and JWICS carries Top Secret intelligence; software must be approved on each network separately.",
    "test": "When a contract names networks, ask which ones the license covers and how usage there is counted.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:siprnet"
    ]
  },
  {
    "id": "technical-violation",
    "term": "Technical violation",
    "topic": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "technical violation",
      "technical violations"
    ],
    "short": "Breaking a rule of probation or parole, such as missing a meeting or failing a drug test, without committing a new crime.",
    "ex": "Over 110,000 state prison admissions in 2023 were for technical violations (CSG Justice Center).",
    "vs": "A new-offense violation is a new crime committed while on supervision; either kind can lead to revocation, the end of supervision and a return to custody.",
    "test": "When someone quotes a revocation rate, ask whether it counts technical violations, new crimes or both.",
    "see": [
      "new-court-commitment"
    ],
    "from": [
      "gaps-markets-2026-12-23:technical-violation"
    ]
  },
  {
    "id": "early-discharge",
    "term": "Early discharge",
    "topic": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "early discharge"
    ],
    "short": "Ending a person's probation or parole before the full term, usually after a set time with no violations; the rules differ by state.",
    "ex": "After Iowa changed its early discharge policy in July 2025, more than 3,000 people were granted early discharge, 22% more than under the old policy (Recidiviz, 2025 review).",
    "vs": "Early release ends a prison stay sooner; early discharge ends supervision sooner.",
    "test": "Ask for the state's criteria and the date each person became eligible, then compare that date with the discharge date.",
    "see": [
      "technical-violation"
    ],
    "from": [
      "gaps-markets-2026-12-23:early-discharge"
    ]
  },
  {
    "id": "new-court-commitment",
    "term": "New court commitment",
    "topic": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "new court commitment",
      "new court commitments"
    ],
    "short": "In BJS prison data, an admission of a person newly sentenced by a court, including people sent to prison from probation.",
    "ex": "74% of state and federal prison admissions in 2023 were new court commitments (BJS, 2025-09).",
    "vs": "A conditional release violator is a person returned to prison from parole or other post-prison supervision.",
    "test": "Before calling admissions new crimes, ask where the state counts probation revocations.",
    "see": [
      "technical-violation"
    ],
    "from": [
      "gaps-markets-2026-12-23:new-court-commitment"
    ]
  },
  {
    "id": "offender-management-system",
    "term": "Offender management system",
    "topic": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "offender management system",
      "offender management systems"
    ],
    "short": "A corrections agency's main record system: each person's sentence, location, moves, programs and supervision.",
    "ex": "Recidiviz says its Corrections Platform can replace or supplement a legacy offender management system, module by module (read 2026-12-23).",
    "vs": "Analytics tools, such as most of Recidiviz's, read from the offender management system; the system itself is the record that staff update.",
    "test": "Ask which system holds the sentence dates, and how often its data reach the analytics copy.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:offender-management-system"
    ]
  },
  {
    "id": "lidar",
    "term": "Lidar",
    "full": "Light detection and ranging",
    "topic": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "lidar",
      "LiDAR"
    ],
    "short": "Laser pulses, usually fired from an aircraft, that measure the ground and everything on it as a 3D point cloud.",
    "ex": "USGS's 3D Elevation Program reported its first national baseline of high-resolution elevation data, built mostly from lidar, as of 2026-09-30.",
    "vs": "Photogrammetry measures from overlapping photos; lidar measures distance directly and can reach the ground under trees. Bathymetric lidar uses green light to map shallow seafloor; sonar maps deeper water from vessels.",
    "test": "Before comparing two lidar datasets, ask their quality level: USGS QL2 means at least 2 points per square meter and 10 cm vertical accuracy.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:lidar"
    ]
  },
  {
    "id": "map-layer",
    "term": "Map layer",
    "topic": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "map layer"
    ],
    "short": "One dataset of one kind of feature, such as parcels, roads, flood zones or aerial photos, stacked with others on a GIS map.",
    "ex": "Woolpert's NOAA shoreline work, under a contract awarded 2025-06-19, feeds a national digital shoreline covering about 95,000 miles of US coast: one layer that charts and boundaries build on.",
    "vs": "A layer is like a table with a shape or a picture in each row; a basemap is the background layer, such as streets or imagery, that the others sit on.",
    "test": "When two layers do not line up, check their coordinate systems before you doubt the data.",
    "see": [
      "lidar"
    ],
    "from": [
      "gaps-markets-2026-12-23:map-layer"
    ]
  },
  {
    "id": "qualifications-based-selection",
    "term": "Qualifications-based selection (QBS)",
    "full": "Qualifications-based selection under the Brooks Act",
    "topic": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "qualifications-based selection",
      "QBS",
      "Brooks Act"
    ],
    "short": "The federal way to hire architects, engineers, surveyors and mappers: rank firms on qualifications first, then negotiate a fair fee with the top firm.",
    "ex": "The overhauled FAR Part 36, used by defense buyers since 2026-02-01, has an evaluation board hold talks with at least three firms and recommend at least three in order.",
    "vs": "In a price competition the lowest acceptable offer can win; under QBS the fee is negotiated only after the ranking, with the top firm first.",
    "test": "Asked how Woolpert wins federal work, say: qualifications and past work on the SF 330 form, then a negotiated fee, then task orders under an IDIQ contract.",
    "see": [
      "idiq"
    ],
    "from": [
      "gaps-markets-2026-12-23:qualifications-based-selection"
    ]
  },
  {
    "id": "net-multiplier",
    "term": "Net multiplier",
    "topic": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "net multiplier"
    ],
    "short": "At a design firm, net revenue divided by the direct labor cost behind it: how many dollars of fees each dollar of project salary brings in.",
    "ex": "A project with $300,000 of net revenue and $100,000 of project salaries has a net multiplier of 3.0 (made-up numbers; Deltek's 2026 study puts the median at 3.11).",
    "vs": "Utilization measures time (billable hours over hours worked); the net multiplier measures price (fees over labor cost). Profit needs both after overhead.",
    "test": "When a project's margin drops, check both: were the hours billable, and did fees per labor dollar fall from overruns or write-offs?",
    "see": [
      "utilization"
    ],
    "from": [
      "gaps-markets-2026-12-23:net-multiplier"
    ]
  },
  {
    "id": "ptasp",
    "term": "PTASP",
    "full": "Public Transportation Agency Safety Plan",
    "topic": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "PTASP",
      "Public Transportation Agency Safety Plan",
      "Agency Safety Plan"
    ],
    "short": "The safety plan a US transit agency with FTA urban money must keep, run as a Safety Management System and review every year (49 CFR Part 673).",
    "ex": "FTA's April 2024 update, in force since May 13, 2024, put into the regulation the safety committees and risk reduction programs that a 2021 law requires of large agencies, with no fixed deadline.",
    "vs": "The National Transit Database is where an agency reports its safety events; the PTASP is its own plan for managing safety risk, and its targets use that data.",
    "test": "Ask whether a customer is a large urbanized area provider. If so, its safety committee approves the plan before the board does.",
    "see": [
      "safety-management-system",
      "ntd"
    ],
    "from": [
      "gaps-markets-2026-12-23:ptasp"
    ]
  },
  {
    "id": "safety-management-system",
    "term": "Safety Management System",
    "full": "Safety Management System (SMS)",
    "topic": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Safety Management System",
      "Safety Management Systems"
    ],
    "short": "An agency-wide way to manage safety risk, in four parts: safety policy, safety risk management, safety assurance and safety promotion.",
    "ex": "Under 49 CFR Part 673, as it stands in December 2026, an agency must keep the documents of its SMS and the results of its processes for at least 3 years.",
    "vs": "The PTASP is the document; the SMS is the way of working that the plan describes and the records prove.",
    "test": "Name the four parts and one record for each: a signed safety policy, a hazard log, an event investigation, a training record.",
    "see": [
      "ptasp"
    ],
    "from": [
      "gaps-markets-2026-12-23:safety-management-system"
    ]
  },
  {
    "id": "ntd",
    "term": "National Transit Database",
    "full": "National Transit Database (NTD)",
    "topic": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "National Transit Database",
      "NTD"
    ],
    "short": "FTA's national database of transit agencies' money, service, assets and safety events, reported by the agencies themselves.",
    "ex": "FTA estimated 2,914 respondents a year (notice of March 26, 2026); a full reporter files a major safety event within 30 days (bulletin of September 25, 2025).",
    "vs": "The NTD is where agencies report; the PTASP is each agency's own safety plan.",
    "test": "If an agency's monthly safety summary does not match its event log, reconcile them before the month-end due date.",
    "see": [
      "ptasp"
    ],
    "from": [
      "gaps-markets-2026-12-23:ntd"
    ]
  },
  {
    "id": "safety-sensitive-function",
    "term": "Safety-sensitive function",
    "topic": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "safety-sensitive"
    ],
    "short": "Under FTA's drug and alcohol rule: driving or dispatching a revenue vehicle, maintaining one, driving a nonrevenue vehicle that needs a commercial license, or carrying a firearm for security. These employees are in the testing pool.",
    "ex": "For 2027, FTA requires random drug tests for at least 50% of these employees (notice scheduled for December 21, 2026).",
    "vs": "A safety-sensitive employee is tested under federal rules (49 CFR Part 655); other staff fall only under the agency's own policy.",
    "test": "For any test record question, first ask: is this person in a safety-sensitive job, and which test was it (pre-employment, random, post-accident, reasonable suspicion, return to duty or follow-up)?",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:safety-sensitive-function"
    ]
  },
  {
    "id": "secondary-screening",
    "term": "Secondary screening",
    "topic": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "secondary screening",
      "secondary screeners",
      "secondary search",
      "secondary searches"
    ],
    "short": "The closer second check, by hand wand, pat-down or bag search, for a person or bag that set off an alert.",
    "ex": "On an Evolv alert, the tablet's Red Box shows where on the body to search, so the screener checks that spot (10-K for 2025).",
    "vs": "Primary screening is the walk-through every visitor gets; secondary screening happens only after an alert, so its staffing grows with the alert rate.",
    "test": "In a staffing answer: secondary searches per hour = people per hour x alert rate, then times the minutes per search.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:secondary-screening"
    ]
  },
  {
    "id": "alert-rate",
    "term": "Alert rate",
    "topic": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "alert rate",
      "alert rates"
    ],
    "short": "The share of people or bags that set off an alert, real threats and harmless items together.",
    "ex": "One Evolv school ran at about 5% at level D on Gen1 hardware in 2024 (Evolv brief).",
    "vs": "A false alarm rate counts only the alerts with no threat; the alert rate counts all alerts, so on its own it says nothing about detection.",
    "test": "Give every alert rate with its setting, period and gate, and compare like with like.",
    "see": [
      "confusion-matrix"
    ],
    "from": [
      "gaps-markets-2026-12-23:alert-rate"
    ]
  },
  {
    "id": "safety-act-designation",
    "term": "SAFETY Act Designation",
    "full": "Support Anti-terrorism by Fostering Effective Technologies Act Designation",
    "topic": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "SAFETY Act Designation",
      "SAFETY Act"
    ],
    "short": "A DHS status that limits a seller's liability for claims after an act of terrorism, up to insurance that DHS sets.",
    "ex": "Evolv says Express and eXpedite both hold it (release of 2026-12-10).",
    "vs": "Certification is the higher tier and adds the government contractor defense; neither tier promises that a product finds every threat.",
    "test": "Never call a designated product DHS certified or DHS approved.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:safety-act-designation"
    ]
  },
  {
    "id": "competent-reliable-evidence",
    "term": "Competent and reliable evidence",
    "topic": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "competent and reliable evidence"
    ],
    "short": "The FTC order's standard of proof: tests or studies by qualified people, run objectively, with methods the field accepts as accurate.",
    "ex": "Since 2024-12-05, Evolv may claim a false alarm rate or a speed only if it holds such evidence when it makes the claim.",
    "vs": "A customer quote or one venue's results show one experience; they do not prove a general claim.",
    "test": "Before repeating a performance number, ask: is it this venue's own measured data, or an approved claim with evidence behind it?",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:competent-reliable-evidence"
    ]
  },
  {
    "id": "relief-work",
    "term": "Relief work",
    "full": "relief and locum shifts",
    "topic": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "relief shifts",
      "relief shift",
      "relief work",
      "locum"
    ],
    "short": "Short-term cover at an animal hospital by a vet or technician who is not on its staff; Canada and the UK call it locum work.",
    "ex": "Roo began offering locum shifts around Toronto on 2026-09-10.",
    "vs": "A permanent hire joins the staff. Relief-to-Hire turns relief into a hire, and Roo then charges a placement fee.",
    "test": "Say who employs the person: on Roo, relief professionals work as independent contractors; at IndeVets, vets are salaried employees.",
    "see": [
      "placement-fee",
      "fill-rate"
    ],
    "from": [
      "gaps-markets-2026-12-23:relief-work"
    ]
  },
  {
    "id": "placement-fee",
    "term": "Placement fee",
    "topic": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "placement fee",
      "placement fees"
    ],
    "short": "A one-time fee that an employer pays the firm that found the person it hired.",
    "ex": "Roo charges hospitals 20% of a vet's first-year base salary, up to $40,000, and $1,000 to $4,000 for a technician by tier (policy read 2026-12-23).",
    "vs": "A retainer is paid up front whether or not anyone is hired; a placement fee is due only after a hire.",
    "test": "Ask when it is earned (offer accepted or first day) and which team gets the credit when relief shifts and outreach both led to the hire.",
    "see": [
      "relief-work",
      "bill-rate"
    ],
    "from": [
      "gaps-markets-2026-12-23:placement-fee"
    ]
  },
  {
    "id": "take-rate",
    "term": "Take rate",
    "topic": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "take rate",
      "take rates"
    ],
    "short": "The share of what the buyer pays that the marketplace keeps as its fee.",
    "ex": "An invented example: a hospital pays $1,000 for a shift and the vet receives $820, so the take rate is 18%. Roo shows hospitals a price that includes its service fee but does not publish the fee (read 2026-12-23).",
    "vs": "A staffing agency's markup is its margin over the worker's pay rate; take rate is the same gap measured as a share of what the buyer pays.",
    "test": "Ask which base it uses: the hospital's price or the professional's pay. The same fee gives two different percentages.",
    "see": [
      "bill-rate",
      "fill-rate"
    ],
    "from": [
      "gaps-markets-2026-12-23:take-rate"
    ]
  },
  {
    "id": "marketplace-liquidity",
    "term": "Marketplace liquidity",
    "topic": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "local": true,
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "liquidity",
      "marketplace liquidity"
    ],
    "short": "How fast each side of a marketplace finds a match in one place and time: a posted shift finds a taker, and a professional finds a shift.",
    "ex": "Roo's Analytics Center (2026-07-22) lets a hospital group compare fill rates and coverage gaps by location, a view of liquidity city by city.",
    "vs": "Fill rate is one measure on the hospital side; liquidity also covers how fast a match happens and the professional's side.",
    "test": "Ask for it by city and type of shift, never as one national number.",
    "see": [
      "fill-rate"
    ],
    "from": [
      "gaps-markets-2026-12-23:marketplace-liquidity"
    ]
  },
  {
    "id": "lead-retrieval",
    "term": "Lead retrieval",
    "topic": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "lead retrieval",
      "lead scanner",
      "lead scanners"
    ],
    "short": "Scanning attendees' badges at a booth or session to capture them as sales leads, often with notes, for the exhibitor's follow-up.",
    "ex": "RainFocus's exhibitor portal sells lead scanners, and its Leads Portal shows exhibitors their leads (product pages, read December 23, 2026).",
    "vs": "Lead retrieval captures the lead at the event; lead scoring ranks leads afterward in the sales and marketing systems.",
    "test": "When scans go missing, ask which device and app version, whether it worked offline, and when it last synced.",
    "see": [
      "lead-scoring"
    ],
    "from": [
      "gaps-markets-2026-12-23:lead-retrieval"
    ]
  },
  {
    "id": "attendee-type",
    "term": "Attendee type",
    "topic": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "attendee type",
      "attendee types",
      "registration path",
      "registration paths"
    ],
    "short": "A class of registrant, such as customer, partner, employee or press, with its own prices, questions and access. Its registration path is the steps that class sees.",
    "ex": "A client quoted on RainFocus's registration page (read December 23, 2026) runs one event with \"different packages, pricing, and attendee types\".",
    "vs": "A package is what someone buys, such as a full pass; the attendee type is who they are, which decides the packages they see.",
    "test": "If one group sees the wrong price, check its attendee type and the rules on its registration path before blaming payments.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:attendee-type"
    ]
  },
  {
    "id": "session-catalog",
    "term": "Session catalog",
    "topic": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "session catalog",
      "session catalogs"
    ],
    "short": "The searchable list of an event's sessions, where attendees browse, save and book seats, often with capacity limits and waitlists.",
    "ex": "RainFocus gave a first look at the session catalog for its own INSIGHT 2027 conference on November 18, 2026.",
    "vs": "The agenda is one attendee's own schedule; the catalog is the full list everyone books from.",
    "test": "When a session shows full but has seats, check its capacity rules, the waitlist setting and when the catalog was last published.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:session-catalog"
    ]
  },
  {
    "id": "first-party-event",
    "term": "First-party event",
    "topic": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "first-party event",
      "first-party events"
    ],
    "short": "An event a company hosts itself for its customers and prospects, such as a user conference, roadshow or field marketing event.",
    "ex": "Gartner's 2026 report on event platforms covers tools that B2B marketers use to run in-person events for external audiences (definition quoted by Bizzabo).",
    "vs": "At a trade show a show organizer sells booths to many exhibitors; at a first-party event the host owns the attendee data and the sales follow-up.",
    "test": "Ask whose event it is. If the client hosts it, its sales team expects every lead in its systems soon after the show.",
    "see": [
      "lead-retrieval"
    ],
    "from": [
      "gaps-markets-2026-12-23:first-party-event"
    ]
  },
  {
    "id": "managed-service-provider",
    "term": "MSP",
    "full": "Managed service provider",
    "topic": "mkt-rfa",
    "topics": [
      "mkt-rfa"
    ],
    "roles": [
      "devops",
      "data-ai"
    ],
    "imp": {
      "devops": "more",
      "data-ai": "more"
    },
    "match": [
      "managed service provider",
      "MSP"
    ],
    "short": "A company that runs other firms' IT for a recurring fee: help desk, monitoring, patching, security and cloud, under a service agreement.",
    "ex": "RFA says it serves 700+ financial firms as an MSP (home page, read December 23, 2026).",
    "vs": "An MSP runs IT day to day for a recurring fee; a consultant or project firm delivers one piece of work and leaves.",
    "test": "Ask what the fee covers: per user or per device, which services, and what counts as a separate project.",
    "see": [
      "tenant",
      "service-level-agreement"
    ],
    "from": [
      "gaps-markets-2026-12-23:managed-service-provider"
    ]
  },
  {
    "id": "rmm",
    "term": "RMM",
    "full": "Remote monitoring and management",
    "topic": "mkt-rfa",
    "topics": [
      "mkt-rfa"
    ],
    "roles": [
      "devops",
      "data-ai"
    ],
    "imp": {
      "devops": "more",
      "data-ai": "more"
    },
    "match": [
      "RMM",
      "remote monitoring and management"
    ],
    "short": "Software that watches and manages many client machines from one console: alerts, patches, scripts and remote access, through a small program installed on each machine.",
    "ex": "RFA's Automation Engineer posting names NinjaOne and ConnectWise Automate as its RMM platforms (open December 23, 2026).",
    "vs": "RMM acts on machines; PSA tracks the work itself: tickets, agreements, time and billing.",
    "test": "Ask how a script is tried on a few machines before it runs for every client, and who can stop it.",
    "see": [
      "intune"
    ],
    "from": [
      "gaps-markets-2026-12-23:rmm"
    ]
  },
  {
    "id": "psa",
    "term": "PSA",
    "full": "Professional services automation",
    "topic": "mkt-rfa",
    "topics": [
      "mkt-rfa"
    ],
    "roles": [
      "devops",
      "data-ai"
    ],
    "imp": {
      "devops": "more",
      "data-ai": "more"
    },
    "match": [
      "PSA",
      "professional services automation"
    ],
    "short": "The MSP's system for running its business: tickets, service agreements, time tracking, SLA clocks and billing for every client.",
    "ex": "ConnectWise PSA links tickets, projects, time, agreements and billing, and tracks SLA targets (product page, read December 23, 2026).",
    "vs": "PSA records the work and bills for it; RMM does work on the machines.",
    "test": "If a client disputes a bill, the PSA should show the agreement, the tickets and the time behind it.",
    "see": [
      "service-level-agreement"
    ],
    "from": [
      "gaps-markets-2026-12-23:psa"
    ]
  },
  {
    "id": "regulation-s-p",
    "term": "Regulation S-P",
    "topic": "mkt-rfa",
    "topics": [
      "mkt-rfa"
    ],
    "roles": [
      "devops",
      "data-ai"
    ],
    "imp": {
      "devops": "more",
      "data-ai": "more"
    },
    "match": [
      "Regulation S-P"
    ],
    "short": "The SEC's privacy rule for broker-dealers, funds, registered advisers and transfer agents. Since the 2024 amendments it requires an incident response program, customer notice within 30 days and vendor breach reports within 72 hours.",
    "ex": "Larger firms had to comply by December 3, 2025 and smaller ones by June 3, 2026 (rule published June 3, 2024).",
    "vs": "Regulation S-P binds the financial firm; its IT vendors are bound through the firm's contracts and oversight.",
    "test": "Ask a client which data counts as customer information and how fast its contract says you must report a breach.",
    "see": [
      "incident"
    ],
    "from": [
      "gaps-markets-2026-12-23:regulation-s-p"
    ]
  },
  {
    "id": "goods-to-person",
    "term": "Goods-to-person (GTP)",
    "topic": "mkt-sereact",
    "topics": [
      "mkt-sereact"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "goods-to-person",
      "goods-to-person port"
    ],
    "short": "A storage system that brings bins of items to a fixed workstation, a port, so the picker, a person or a robot, does not walk the aisles.",
    "ex": "AutoStore's robots dig bins out of a dense grid and deliver them to ports; AutoStore had about 2,050 systems in 68+ countries (2026-11-05).",
    "vs": "Person-to-goods picking sends people walking to shelves; goods-to-person moves the goods instead.",
    "test": "If a robot station at a port is slow, first ask how many bins per hour the port presents.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:goods-to-person"
    ]
  },
  {
    "id": "robotics-as-a-service",
    "term": "Robotics-as-a-Service (RaaS)",
    "topic": "mkt-sereact",
    "topics": [
      "mkt-sereact"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "Robotics-as-a-Service",
      "RaaS"
    ],
    "short": "Paying a recurring fee for working robots, with hardware, software, updates and support included, instead of buying them.",
    "ex": "IFR says RaaS is already the dominant model for logistics robots in the US (2026-09-30); Sereact says many of its customers buy it as a service.",
    "vs": "A lease only finances equipment that the customer runs; under RaaS the vendor stays responsible for performance and support.",
    "test": "Ask what renews: under RaaS the whole fee; after a purchase, only the software and service contract.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:robotics-as-a-service"
    ]
  },
  {
    "id": "first-grasp-success",
    "term": "First-grasp success",
    "topic": "mkt-sereact",
    "topics": [
      "mkt-sereact"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "first-grasp success",
      "first-attempt success"
    ],
    "short": "The share of picks where the robot lifts the right item on its first try.",
    "ex": "Sereact claimed over 99% first-grasp success in June 2026; its site also shows 98% first-attempt pick success (read 2026-12-23).",
    "vs": "Overall pick success also counts picks that work after a retry, so it is the higher number.",
    "test": "Agree which one the contract uses, on which items and over which period.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:first-grasp-success"
    ]
  },
  {
    "id": "intervention-rate",
    "term": "Intervention rate",
    "topic": "mkt-sereact",
    "topics": [
      "mkt-sereact"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "intervention rate",
      "remote help rate",
      "interventions"
    ],
    "short": "How often a person must help a robot cell, on site or remotely, counted per 1,000 picks or per hour.",
    "ex": "Sereact says about 1 pick in 53,000 needs remote human help (April and June 2026).",
    "vs": "An on-site intervention stops the cell until someone walks over; remote help by a teleoperator can clear a pick in seconds, so count them apart.",
    "test": "Always give the unit: per pick, per order or per hour.",
    "see": [
      "uptime"
    ],
    "from": [
      "gaps-markets-2026-12-23:intervention-rate"
    ]
  },
  {
    "id": "atlassian-marketplace",
    "term": "Atlassian Marketplace",
    "topic": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Atlassian Marketplace",
      "Marketplace partner",
      "Marketplace partners"
    ],
    "short": "Atlassian's app store, where outside vendors sell apps that add features to Jira, Confluence and its other tools. Atlassian bills the customer and pays the vendor a share.",
    "ex": "It lists more than 6,000 apps and integrations (Atlassian annual report, 2026-08-14). Since 2026-10-01 Atlassian pays vendors 83% of gross revenue on Forge apps and 75% on Connect and Data Center apps.",
    "vs": "A Marketplace partner makes apps; a solution partner is a consultant that resells, sets up and migrates Atlassian tools.",
    "test": "Asked how Appfire earns, say: app subscriptions sold and billed through the Marketplace, less Atlassian's share.",
    "see": [
      "forge-platform",
      "data-center-eol"
    ],
    "from": [
      "gaps-markets-2026-12-23:atlassian-marketplace"
    ]
  },
  {
    "id": "forge-platform",
    "term": "Forge",
    "full": "Atlassian Forge",
    "topic": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Forge",
      "Atlassian Forge",
      "Forge app",
      "Forge apps"
    ],
    "short": "Atlassian's platform for building cloud apps that run on Atlassian's own hosting, storage and functions.",
    "ex": "From 2025-09-17 only Forge apps can be submitted as new cloud apps, and from 2026-01-01 vendors keep 100% of their first $1 million of lifetime Forge revenue.",
    "vs": "Connect, the older cloud framework, runs the app on the vendor's own servers; its end of support starts on 2027-01-31, with only critical security patches after that.",
    "test": "If a customer's app is still a Connect app, ask the vendor when its Forge version ships.",
    "see": [
      "atlassian-marketplace"
    ],
    "from": [
      "gaps-markets-2026-12-23:forge-platform"
    ]
  },
  {
    "id": "jcma",
    "term": "Jira Cloud Migration Assistant",
    "full": "JCMA",
    "topic": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Jira Cloud Migration Assistant",
      "JCMA",
      "Cloud Migration Assistant"
    ],
    "short": "Atlassian's tool that copies Jira users, projects and issues from Server or Data Center into a Jira Cloud site.",
    "ex": "Appfire retires its own Configuration Manager Cloud Migration Tool on 2027-01-27 and recommends this assistant for moving projects to Cloud.",
    "vs": "It moves an app's data only when the app's vendor built an automated migration path; global permissions, passwords and system dashboards stay behind.",
    "test": "Before a move, list each app, whether it has a cloud version, and whether it has a migration path.",
    "see": [
      "data-center-eol"
    ],
    "from": [
      "gaps-markets-2026-12-23:jcma"
    ]
  },
  {
    "id": "data-center-eol",
    "term": "Data Center end of life",
    "topic": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Data Center end of life",
      "Data Center end-of-life"
    ],
    "short": "Atlassian's phased end of its self-managed Data Center products: no new customers from 2026-03-30, no new licenses or expansions after 2028-03-30, and read-only licenses from 2029-03-28.",
    "ex": "Atlassian announced it in September 2025; its annual report of 2026-08-14 adds about three years of extended maintenance for certain customers with unique needs.",
    "vs": "Cloud is hosted by Atlassian; Data Center runs on the customer's own servers. Bitbucket and Bamboo Data Center are exempt.",
    "test": "For each Data Center account, know its renewal date against 2028-03-30 and 2029-03-28.",
    "see": [
      "jcma",
      "atlassian-marketplace"
    ],
    "from": [
      "gaps-markets-2026-12-23:data-center-eol"
    ]
  },
  {
    "id": "closing-checklist",
    "term": "Closing checklist",
    "topic": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "closing checklist",
      "closing checklists"
    ],
    "short": "A deal team's master list: every document, who drafts and signs it, every condition precedent, and the status of each.",
    "ex": "Closing Folders' AI importer builds the checklist from the deal documents and fills in the responsible parties (iManage brief, 2026).",
    "vs": "The closing book is the end product, the final signed documents; the checklist is the live plan that gets the deal there.",
    "test": "Name the usual columns: item, responsible party, status, timing and comments.",
    "see": [
      "conditions-precedent"
    ],
    "from": [
      "gaps-markets-2026-12-23:closing-checklist"
    ]
  },
  {
    "id": "conditions-precedent",
    "term": "Conditions precedent",
    "topic": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "conditions precedent",
      "condition precedent"
    ],
    "short": "What must happen, or be waived, before the parties to a deal must close.",
    "ex": "Board and shareholder approvals, consents from other parties and regulatory approvals (closing checklist guide, 2026-08-06).",
    "vs": "Signing is when the parties sign the agreement; closing is when the deal takes effect, after the conditions precedent are met or waived.",
    "test": "Name two conditions precedent for an acquisition and who would clear each one.",
    "see": [
      "closing-checklist"
    ],
    "from": [
      "gaps-markets-2026-12-23:conditions-precedent"
    ]
  },
  {
    "id": "ethical-wall",
    "term": "Ethical wall",
    "full": "Ethical wall, also called an information barrier or a screen",
    "topic": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "ethical wall",
      "ethical walls",
      "information barrier",
      "information barriers"
    ],
    "short": "A block that keeps a lawyer or team out of a matter's files when a conflict of interest would otherwise bar the firm.",
    "ex": "A lawyer joins from the firm on the other side of a live deal, and the new firm screens the lawyer from that matter (Rule 1.10, North Carolina State Bar article, 2021).",
    "vs": "Need-to-know security limits a matter to its own team; an ethical wall shuts out named people who have a conflict.",
    "test": "Say which iManage product sets walls (Security Policy Manager) and which competitor sells them (Intapp Walls).",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:ethical-wall"
    ]
  },
  {
    "id": "am-law-100",
    "term": "Am Law 100",
    "topic": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Am Law 100"
    ],
    "short": "The 100 US law firms with the most revenue, ranked each year by The American Lawyer.",
    "ex": "iManage says 79% of the Am Law 100 use it (2026-05-20); 62 firms on the 2026 list had revenue of $1 billion or more in 2025 (press report, ABA Journal, 2026-04-15).",
    "vs": "The Global 100 ranks the world's largest firms; the Am Law 200 adds the next 100 US firms.",
    "test": "Use it to size a claim: \"79 of the 100 largest US law firms use iManage.\"",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:am-law-100"
    ]
  },
  {
    "id": "member-benefit",
    "term": "Member benefit",
    "topic": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "member benefit",
      "member benefits"
    ],
    "short": "A product an association pays for so every member can use it at no extra cost, as part of what dues buy.",
    "ex": "C.A.R. keeps Lone Wolf Transactions (zipForm Edition) as a member benefit for all its members, while non-members can buy access (C.A.R. page, read 2026-12-23).",
    "vs": "In a direct sale one agent or brokerage pays its own subscription; with a member benefit the association pays and its board decides on renewal.",
    "test": "In a renewal answer, show member use and value, because the board weighs the benefit against the dues members pay.",
    "see": [
      "mls"
    ],
    "from": [
      "gaps-markets-2026-12-23:member-benefit"
    ]
  },
  {
    "id": "clear-cooperation-policy",
    "term": "Clear Cooperation Policy",
    "topic": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Clear Cooperation Policy",
      "Clear Cooperation"
    ],
    "short": "NAR's MLS rule that a listing must be filed with the MLS within one business day of being marketed to the public.",
    "ex": "Adopted in November 2019 and kept in 2025; since 2025-03-25 sellers may also choose a delayed marketing listing, filed in the MLS but kept off websites for a period the MLS sets (NAR).",
    "vs": "A delayed marketing listing is still filed with the MLS and only waits before it appears on websites; the Clear Cooperation Policy decides when a listing must reach the MLS at all.",
    "test": "State the rule in one line, then say what 2025 added (delayed marketing) and who sets how long the delay lasts (each MLS).",
    "see": [
      "mls"
    ],
    "from": [
      "gaps-markets-2026-12-23:clear-cooperation-policy"
    ]
  },
  {
    "id": "comparative-market-analysis",
    "term": "Comparative market analysis",
    "full": "Comparative market analysis (CMA)",
    "topic": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "comparative market analysis",
      "comparative market analyses",
      "CMA"
    ],
    "short": "An agent's report comparing a home with recent nearby sales and listings from the MLS, used to suggest a list or offer price.",
    "ex": "Lone Wolf says 650,000 agents made more than 5.4 million Cloud CMA reports in a year (vendor claim, read 2026-12-23).",
    "vs": "An appraisal is a licensed appraiser's opinion of value, usually ordered for a lender; a portal's estimate comes from a model, not from sales an agent picks.",
    "test": "Name what a CMA shows (comparable sales, days on market, price per square foot) and where its data comes from (the MLS).",
    "see": [
      "mls"
    ],
    "from": [
      "gaps-markets-2026-12-23:comparative-market-analysis"
    ]
  },
  {
    "id": "vtne",
    "term": "VTNE",
    "full": "Veterinary Technician National Examination",
    "topic": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "VTNE"
    ],
    "short": "The national exam that most US states and Canadian provinces require before a veterinary technician can be credentialed; the AAVSB owns and runs it.",
    "ex": "Penn Foster reports a 69.81% pass rate for its learners in 2025, against 67.83% nationally (citing AAVSB data, read 2026-12-23).",
    "vs": "The VTNE is an exam, not a license: the credential and its title, such as RVT, LVT or CVT, come from the state.",
    "test": "Give a program's first-time pass rate with its period, next to the national rate for the same period.",
    "see": [
      "cvtea-accreditation",
      "credentialed-vet-tech"
    ],
    "from": [
      "gaps-markets-2026-12-23:vtne"
    ]
  },
  {
    "id": "cvtea-accreditation",
    "term": "CVTEA accreditation",
    "full": "accreditation by the AVMA Committee on Veterinary Technician Education and Activities",
    "topic": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "CVTEA"
    ],
    "short": "Approval of a veterinary technician program by the AVMA's committee for technician education; most states require a degree from such a program before the credential.",
    "ex": "About 217 programs were accredited in December 2025, 11 of them by distance learning (press report, 2025-12-09); Penn Foster's associate degree is one.",
    "vs": "DEAC accreditation covers Penn Foster College as a school; CVTEA accreditation covers the vet tech program itself.",
    "test": "Before counting a program's graduates as ready for the credential, check that the program is CVTEA accredited.",
    "see": [
      "vtne",
      "credentialed-vet-tech"
    ],
    "from": [
      "gaps-markets-2026-12-23:cvtea-accreditation"
    ]
  },
  {
    "id": "credentialed-vet-tech",
    "term": "Credentialed veterinary technician",
    "full": "RVT, LVT or CVT, depending on the state",
    "topic": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "credentialed technicians",
      "credentialed technician",
      "RVT",
      "LVT",
      "CVT"
    ],
    "short": "A technician who meets the state's rules, usually an accredited degree plus the VTNE, and may use the state's title: RVT, LVT or CVT.",
    "ex": "From 2026-01-01, Illinois lets only people certified by its regulator use titles such as veterinary technician, vet tech or CVT (Public Act 104-0299).",
    "vs": "A veterinary assistant needs no credential. In 31 of 53 jurisdictions NAVTA reviewed in 2024, no task is reserved for credentialed technicians, so the difference is often training and title more than tasks.",
    "test": "Name the state and its title when you talk about credentials; the words differ by state.",
    "see": [
      "vtne",
      "cvtea-accreditation"
    ],
    "from": [
      "gaps-markets-2026-12-23:credentialed-vet-tech"
    ]
  },
  {
    "id": "section-127-plan",
    "term": "Section 127 plan",
    "full": "educational assistance program under section 127 of the US tax code",
    "topic": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "section 127"
    ],
    "short": "A written employer plan that lets an employer pay up to $5,250 a year of an employee's education tax-free.",
    "ex": "The 2025 tax law (P.L. 119-21, 2025-07-04) made student loan payments a permanent part of it and indexed the cap; it is $5,400 for 2027 (Rev. Proc. 2026-35).",
    "vs": "Tuition reimbursement and direct billing are ways to pay; a section 127 plan is the tax rule either can run under.",
    "test": "Check the calendar year: the cap is per year, and unused amounts do not carry forward.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:section-127-plan"
    ]
  },
  {
    "id": "media-impact-value",
    "term": "MIV",
    "full": "Media Impact Value",
    "topic": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "MIV",
      "Media Impact Value"
    ],
    "short": "Launchmetrics' trademarked money value for a post, article or interaction, used to compare brands, voices and events.",
    "ex": "Polo Ralph Lauren led the fashion, lifestyle and beauty brands at the 2026 US Open with $5.3 million of MIV (Launchmetrics, edited 2026-11-30).",
    "vs": "EMV tools mostly price social engagement; MIV also covers print, online media, partners and owned media, weighted by source and content quality.",
    "test": "Use it to compare a brand with its rivals in one method, not as revenue.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:media-impact-value"
    ]
  },
  {
    "id": "earned-media-value",
    "term": "EMV",
    "full": "Earned media value",
    "topic": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "EMV",
      "earned media value"
    ],
    "short": "A money value a vendor puts on coverage a brand did not pay for, mostly social posts by creators.",
    "ex": "Lefty's Beauty Intelligence Report counted $33.4 billion of EMV across 500 beauty brands (2026-07-20).",
    "vs": "Earned media is the coverage itself; EMV is one vendor's price for it; MIV is Launchmetrics' version across five voices.",
    "test": "Ask which posts, platforms, dates and prices the number uses before you compare it.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:earned-media-value"
    ]
  },
  {
    "id": "share-of-voice",
    "term": "Share of voice",
    "topic": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "share of voice"
    ],
    "short": "One brand's share of all the coverage, or all the media value, that a set of rival brands earned in the same period.",
    "ex": "Against Nike alone, Polo Ralph Lauren's share of voice at the 2026 US Open was 53%: $5.3 million of $10.0 million MIV (worked out from Launchmetrics' figures, edited 2026-11-30).",
    "vs": "Share by voice splits one brand's value into celebrities, media, influencers, partners and owned media; share of voice compares brands.",
    "test": "Name the rival set and the dates first; a different set gives a different share.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:share-of-voice"
    ]
  },
  {
    "id": "advertising-value-equivalent",
    "term": "AVE",
    "full": "Advertising value equivalent",
    "topic": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "AVE",
      "AVEs",
      "advertising value equivalent",
      "advertising value equivalents"
    ],
    "short": "What the space a piece of coverage fills would have cost as an advertisement.",
    "ex": "AMEC's Barcelona Principles 4.0 (2025) call AVEs invalid and say they should not be used.",
    "vs": "MIV starts from advertising rates for print and an AVE-based value online, then adds source and content weights.",
    "test": "If a number is called the value of PR, ask whether it is an advertising equivalent.",
    "see": [],
    "from": [
      "gaps-markets-2026-12-23:advertising-value-equivalent"
    ]
  }
]);
