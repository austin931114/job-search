// Quiz questions on the employers' markets: 2 to 4 per primer of data/guide/gaps-markets.js, each with the primer's own topic
// (mkt-<employer>). Original practice questions written from the source in s, not an employer's questions.
// Fields: id, t (primary topic), topics, roles, imp, q, o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from. Written 2026-12-23; research/53-gaps-markets-2026-12-23.md.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "mkt-yipitdata-1",
    "t": "mkt-yipitdata",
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
    "q": "How does YipitData mainly earn its revenue?",
    "o": [
      "A fee on each trade that customers place using its signals",
      "Selling individual consumers' purchase records to advertisers",
      "Yearly subscriptions, paid in advance, for research, dashboards and data feeds",
      "One-time fees for custom consulting projects"
    ],
    "a": [
      2
    ],
    "e": "YipitData's investor contract (updated June 2026) says fees are due in advance on a yearly basis and are non-refundable, and its products are research, dashboards, data files and feeds. Reuters reported about $280 million of expected recurring revenue for 2026 (press report, 2026-08-21).",
    "w": [
      "It takes no part in trades; its site says it is not a registered investment adviser and does not sell securities.",
      "It sells aggregated, de-identified data to investors and companies, and its contract bars customers from re-identifying people.",
      "",
      "Custom work may exist, but the products and contract terms point to recurring yearly subscriptions."
    ],
    "s": "https://www.yipitdata.com/agreements/investor-msa-v062026",
    "from": [
      "gaps-markets-2026-12-23:mkt-yipitdata-1"
    ]
  },
  {
    "id": "mkt-yipitdata-2",
    "t": "mkt-yipitdata",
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
    "q": "Why does a hedge fund's compliance team review an alternative data vendor before the fund buys?",
    "o": [
      "Every alternative data set counts as MNPI by law, so the fund needs an exemption",
      "Advisers must keep written policies to prevent misuse of MNPI, and in 2022 SEC staff found advisers using alternative data without them",
      "Data vendors must register with the SEC as investment advisers before they can sell",
      "Funds may buy data only from vendors whose shares trade on an exchange"
    ],
    "a": [
      1
    ],
    "e": "Section 204A of the Investment Advisers Act requires policies to prevent misuse of MNPI. The SEC's risk alert of 2022-04-26 found advisers that used alternative data without such policies, or that did not repeat due diligence when a vendor's collection practices changed.",
    "w": [
      "The same alert says alternative data does not necessarily contain MNPI; the risk depends on how it was sourced.",
      "",
      "The review is the fund's own duty under the Advisers Act; YipitData itself says it is not a registered investment adviser.",
      "No such rule exists; YipitData, for one, is a private company."
    ],
    "s": "https://www.sec.gov/files/code-ethics-risk-alert.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-yipitdata-2"
    ]
  },
  {
    "id": "mkt-yipitdata-3",
    "t": "mkt-yipitdata",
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
    "q": "A retailer's fiscal year had 53 weeks and its reported yearly sales rose 4%. Your weekly panel shows 2% growth over the same 52 weeks as last year. What explains most of the gap?",
    "o": [
      "The panel lost half its members during the year",
      "The extra week adds about one fifty-second of a year's sales, so compare 52 weeks with 52 weeks before blaming the panel",
      "Retailers report sales before returns, and panels after returns",
      "The 4-5-4 calendar makes every quarter exactly 13 weeks long, so the gap must be in the panel"
    ],
    "a": [
      1
    ],
    "e": "On the 4-5-4 calendar a 53rd week is added every five to six years (National Retail Federation; fiscal 2023 was one). One extra week is about 1.9% more sales (1 / 52), which explains most of a 4% versus 2% gap. Line up the same weeks first, then judge the panel.",
    "w": [
      "Panel churn is handled by measuring growth on steady panelists, and a gap the size of one week points to the calendar first.",
      "",
      "That is not a general rule, and it would not produce a gap that matches one extra week.",
      "In a 53-week year the extra week goes into the last quarter, so the year is longer and that quarter has 14 weeks."
    ],
    "s": "https://nrf.com/resources/4-5-4-calendar",
    "from": [
      "gaps-markets-2026-12-23:mkt-yipitdata-3"
    ]
  },
  {
    "id": "mkt-micron-1",
    "t": "mkt-micron",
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
    "q": "Micron's revenue was about 3.6 times higher in fiscal 2026 than in fiscal 2025. What explains most of the jump?",
    "o": [
      "Micron's DRAM market share roughly tripled",
      "Average selling prices: about +180% for DRAM and +200% for NAND, while bit shipments grew only in the mid-20s percent",
      "The Crucial consumer business grew fast after the 2025 reorganization",
      "Micron bought a large NAND competitor"
    ],
    "a": [
      1
    ],
    "e": "Memory revenue is bit shipments times price per bit. Micron's 10-K for fiscal 2026 (filed 2026-10-09) says DRAM sales rose 252%, mainly on an approximately 180% rise in average selling prices, and NAND sales rose 274%, mainly on an approximately 200% rise, with bit shipments up only in the mid-20s percent.",
    "w": [
      "Micron's DRAM share was 20.6% in the third quarter of 2026 (analyst estimate, TrendForce), third of the three big makers; it did not triple.",
      "",
      "Micron announced its exit from Crucial consumer products on 2025-12-03 and stopped shipping them in February 2026, so that business shrank to nothing.",
      "No such deal happened; the growth came from higher prices on Micron's own output."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-micron-1"
    ]
  },
  {
    "id": "mkt-micron-2",
    "t": "mkt-micron",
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
    "q": "A news story says memory spot prices fell last week. Why can Micron's own prices still be rising?",
    "o": [
      "Spot prices are set by governments and do not apply to Micron",
      "Big buyers pay contract prices agreed for a period, often under multi-year agreements, while spot prices are daily prices for small lots traded by distributors and brokers",
      "Micron sells only on the spot market, which lags contract prices by a year",
      "Spot prices cover only HBM"
    ],
    "a": [
      1
    ],
    "e": "Most memory moves on contracts between makers and big buyers; spot trading is a small, fast market. Micron's 10-K (filed 2026-10-09) says its contract pricing is fixed or periodically negotiated, and its take-or-pay agreements mostly have minimum and maximum price bands. Micron reported NAND prices up in the low-20s percent in the quarter to 2026-12-03.",
    "w": [
      "No government sets memory prices; spot prices come from trading among distributors, brokers and buyers.",
      "",
      "Micron sells mainly under contracts, including multi-year take-or-pay agreements (10-K, 2026-10-09).",
      "Spot trading covers ordinary DRAM chips and NAND; HBM is sold under contracts with AI chip makers."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-micron-2"
    ]
  },
  {
    "id": "mkt-micron-3",
    "t": "mkt-micron",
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
    "q": "Why does the memory market swing between shortage and glut?",
    "o": [
      "Memory chips wear out and must all be replaced every year",
      "New fabs cost billions and take years, so when prices are high every maker adds capacity, and the new supply arrives as demand cools",
      "The CHIPS Act sets yearly output quotas for each maker",
      "Only one company makes DRAM, so its choices move the whole market"
    ],
    "a": [
      1
    ],
    "e": "Micron's 10-K says its industry goes through cycles in which demand is not fully aligned with supply, and yearly DRAM and NAND price changes ranged from about +200% to about -50% over five fiscal years. In fiscal 2023 Micron's revenue halved to $15.54 billion and it lost $5.83 billion; in fiscal 2026 revenue reached $133.19 billion.",
    "w": [
      "Memory lasts for years in a device; demand comes from new servers, phones, PCs and cars, and from more memory in each one.",
      "",
      "The CHIPS Act pays grants and tax credits for building fabs in the US; it sets no output quotas.",
      "Three companies make almost all DRAM: Samsung, SK hynix and Micron (TrendForce, third quarter of 2026), and China's CXMT is growing."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-micron-3"
    ]
  },
  {
    "id": "mkt-micron-4",
    "t": "mkt-micron",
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
    "q": "Micron stopped selling Crucial memory and SSDs to consumers in early 2026. What is the business logic?",
    "o": [
      "US export rules banned consumer memory sales",
      "In a shortage, its output sells to larger, faster-growing customers such as data centers, so Micron moved supply to them",
      "Micron sold the Crucial brand to Samsung",
      "Consumer memory needs a separate factory, which Micron closed"
    ],
    "a": [
      1
    ],
    "e": "On 2025-12-03 Micron said it would exit the Crucial consumer business to improve supply and support for larger, strategic customers in faster-growing segments, as AI demand in data centers surged. Shipments ran until the end of fiscal Q2 2026 (February 2026), and warranty support continues.",
    "w": [
      "No export rule was involved; the stated reason was moving supply to larger customers.",
      "",
      "Micron exited the business; it did not sell the brand, and it still honors Crucial warranties.",
      "Crucial products were built from the same DRAM and NAND chips Micron sells to other customers; no factory closed."
    ],
    "s": "https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx",
    "from": [
      "gaps-markets-2026-12-23:mkt-micron-4"
    ]
  },
  {
    "id": "mkt-freestar-1",
    "t": "mkt-freestar",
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
    "q": "A publisher's daily dashboard showed $20,000 for March, but the payout statement is built on $19,200. Which explanation fits how the money flows?",
    "o": [
      "The dashboard counts clicks, while the payout counts impressions.",
      "The daily figures were estimates; at month end each buyer finalizes its number, taking out invalid traffic among other changes, and the payout is built on the final amounts.",
      "The revenue share is applied before partner fees, so the payout should be higher than the dashboard, never lower.",
      "Revenue earned in a foreign currency is dropped from the payout because it is never converted."
    ],
    "a": [
      1
    ],
    "e": "Google Ad Manager's help says estimated earnings are not finalized until the end of the month, when it adjusts for invalid clicks or impressions and refunds the advertisers (read 2026-12-23). Every buyer fixes its own final number, so the paid total can be lower than the daily estimate, and the payout follows the final amounts.",
    "w": [
      "Both are revenue figures for the same ads, not counts of clicks or impressions.",
      "",
      "Buyers report revenue after their own fees, and a share of revenue cannot turn into more than the revenue itself.",
      "Foreign currency is converted, at the partner's rates, so it can shift the total a little, but it is not dropped."
    ],
    "s": "https://support.google.com/admanager/answer/12958957?hl=en",
    "from": [
      "gaps-markets-2026-12-23:mkt-freestar-1"
    ]
  },
  {
    "id": "mkt-freestar-2",
    "t": "mkt-freestar",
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
    "q": "Mediavine pays publishers on Net 65. Why does a monetization partner pay weeks after the month ends instead of right away?",
    "o": [
      "Ad impressions are only counted 65 days after they are shown.",
      "Publishers ask to be paid late so the income falls in a later tax quarter.",
      "The buyers pay the monetization partner on their own terms after the month ends, and it must collect and check those payments before paying out one sum.",
      "A federal rule sets 65 days as the wait for all online advertising payments."
    ],
    "a": [
      2
    ],
    "e": "Mediavine pays 65 days after the end of the month in which the money was earned (help center, read 2026-12-23). The money comes from many buyers, each paying on its own terms, and Freestar wrote on 2026-07-23 that it chases late partners so that publishers are still paid on time. The partner's own payment terms cover that wait and the checking.",
    "w": [
      "Impressions are counted when the ad is shown; what waits is the money.",
      "The terms are set by the partner's agreement, not by publishers' tax plans.",
      "",
      "No such rule exists; each company sets its own terms."
    ],
    "s": "https://help.mediavine.com/when-am-i-getting-paid-0",
    "from": [
      "gaps-markets-2026-12-23:mkt-freestar-2"
    ]
  },
  {
    "id": "mkt-freestar-3",
    "t": "mkt-freestar",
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
    "q": "Partner X offers a publisher a 90% share and earns a page RPM of $10. Partner Y offers 75% and earns a page RPM of $14. Which pays the publisher more per 1,000 pageviews? (Illustrative numbers.)",
    "o": [
      "Partner X, because 90% is the higher share.",
      "They pay the same, because shares and page RPM cancel out.",
      "You cannot tell without the number of ad slots on each page.",
      "Partner Y: 75% of $14 is $10.50, against 90% of $10, which is $9.00."
    ],
    "a": [
      3
    ],
    "e": "What the publisher keeps is the share times the revenue earned: $14 x 0.75 = $10.50 against $10 x 0.90 = $9.00. Shares really do vary: Mediavine, for example, pays 75% to 90% by yearly earnings for sites launched after January 1, 2026. Compare partners on what the publisher takes home.",
    "w": [
      "A higher share of a lower page RPM can pay less, as here.",
      "They do not cancel out: $10.50 is more than $9.00.",
      "Page RPM already includes how many ads each page shows, since it is revenue per 1,000 pageviews.",
      ""
    ],
    "s": "https://help.mediavine.com/revenue-share",
    "from": [
      "gaps-markets-2026-12-23:mkt-freestar-3"
    ]
  },
  {
    "id": "mkt-freestar-4",
    "t": "mkt-freestar",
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
    "q": "Which change of 2025 and 2026 most directly cuts the number of ad impressions a publisher can sell?",
    "o": [
      "AI summaries in search results, which lead fewer people to click through to the publisher's pages.",
      "Stagwell buying Freestar in October 2026.",
      "Chrome removing third-party cookies in 2025.",
      "The court order that Google must work with Prebid."
    ],
    "a": [
      0
    ],
    "e": "Fewer visits mean fewer pageviews and so fewer ad slots to sell. Pew found that Google users clicked a result in 8% of visits when an AI summary appeared and in 15% when none did (March 2025 data, published 2025-07-22).",
    "w": [
      "",
      "A change of owner does not change how many people visit a publisher's site.",
      "Chrome kept third-party cookies: Google decided so on April 22, 2025.",
      "The order, once final, may let Prebid sellers compete with Google's demand more equally; it changes prices and competition, not the number of visitors."
    ],
    "s": "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
    "from": [
      "gaps-markets-2026-12-23:mkt-freestar-4"
    ]
  },
  {
    "id": "mkt-kin-1",
    "t": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Kin's exchanges had $740.5 million of premium in force at September 30, 2026, yet Kin's revenue for Q3 2026 was $63.7 million. Which explanation fits Kin's model?",
    "o": [
      "Kin books premium as revenue only when a policy renews, so most of it has not arrived yet.",
      "The premium belongs to the exchanges, which pay claims and buy reinsurance; Kin earns fees for managing them, plus home loan income and commissions.",
      "Premium in force counts only Florida policies, while Kin's revenue counts all 14 states.",
      "Kin passes most of the premium on to Citizens under the takeout program."
    ],
    "a": [
      1
    ],
    "e": "Kin's Q3 2026 release says Kin Insurance, Inc. earns management fees from the reciprocal exchanges it manages rather than holding their underwriting risk, and its revenue also includes home financing and commissions. Premium in force is the yearly premium of all active policies at the exchanges, so it is far larger than Kin's fees.",
    "w": [
      "Renewal timing does not change who owns the premium: new and renewal premium both belong to the exchanges, and Kin earns fees on both.",
      "",
      "Premium in force covers active policies in all of the exchanges' states, not only Florida.",
      "Takeouts move policies from Citizens to private insurers, not premium from Kin to Citizens."
    ],
    "s": "https://www.kin.com/news/kin-q3-2026-record-policy-sales/",
    "from": [
      "gaps-markets-2026-12-23:mkt-kin-1"
    ]
  },
  {
    "id": "mkt-kin-2",
    "t": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "In March an AI phone agent gave 4,000 home quotes, and 480 became policies by April 30, at a sales cost of $120,000. A human team gave 1,000 quotes, and 150 became policies, at $90,000. Which reading is right?",
    "o": [
      "The AI agent wins on both counts: a higher bind rate and a lower cost per policy.",
      "The human team has the higher bind rate (15% against 12%), but the AI agent costs less per policy ($250 against $600).",
      "Both have the same bind rate, so cost alone decides.",
      "The bind rate cannot be worked out without the renewal rate."
    ],
    "a": [
      1
    ],
    "e": "Bind rate is policies divided by quotes in the same window: 480 / 4,000 = 12% and 150 / 1,000 = 15%. Cost per policy is cost divided by policies: $120,000 / 480 = $250 and $90,000 / 150 = $600. Kin's Q3 2026 release counts sales, lead and data costs to quote and bind new policies as Growth Expense, so cost per policy is the figure that ties to it.",
    "w": [
      "480 of 4,000 is 12%, less than the human team's 15%, so the agent does not win on bind rate.",
      "",
      "12% and 15% are different rates.",
      "Renewal comes a year later; the bind rate needs only the quotes and policies in the window."
    ],
    "s": "https://www.kin.com/news/kin-q3-2026-record-policy-sales/",
    "from": [
      "gaps-markets-2026-12-23:mkt-kin-2"
    ]
  },
  {
    "id": "mkt-kin-3",
    "t": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Florida reinsurance prices fell 15% to 20% at June 1, 2026. Under Kin's model, where does the saving land first?",
    "o": [
      "In Kin's management fee, which rises by the amount saved.",
      "With the exchanges, which buy the reinsurance; lower costs leave room to file lower rates or build surplus.",
      "With Citizens, which buys reinsurance for every Florida insurer.",
      "Nowhere, because reinsurance prices do not affect home insurance rates."
    ],
    "a": [
      1
    ],
    "e": "Kin's June 30, 2026 release says the reciprocal exchanges it manages secured their reinsurance at 25% less per dollar of protection. The exchanges carry that cost, and Kin's Q3 2026 release says rates are set to cover expected claims and the cost of reinsurance. Kin then cut South Florida rates by more than 20% in September 2026.",
    "w": [
      "The fee is a share of premium set in the agreement; it does not grow when reinsurance gets cheaper.",
      "",
      "Citizens buys cover for its own policies; each private insurer or exchange buys its own.",
      "Rates are set to cover expected claims and the cost of reinsurance, so the price of reinsurance feeds into them."
    ],
    "s": "https://www.kin.com/news/kin-cuts-reinsurance-costs-25-percent/",
    "from": [
      "gaps-markets-2026-12-23:mkt-kin-3"
    ]
  },
  {
    "id": "mkt-kin-4",
    "t": "mkt-kin",
    "topics": [
      "mkt-kin"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Kin says customers renew at 91% when offered renewal (Q3 2026). Which policies does that rate leave out of its base?",
    "o": [
      "Policies that added auto insurance at renewal.",
      "Policies the exchange chose not to offer renewal.",
      "Policies sold through AI shopping agents.",
      "Florida policies, because Citizens sets their renewals."
    ],
    "a": [
      1
    ],
    "e": "The base is policies offered renewal. A policy the exchange does not offer to renew is not in the base, so a rate counted on offers can be higher than a rate counted on all expiring policies. Ask which base a dashboard uses before you compare it with another number.",
    "w": [
      "Adding a product does not remove a policy from the base; it is still a renewal.",
      "",
      "The channel that sold a policy does not change whether it was offered renewal.",
      "Citizens does not set renewals for policies at Kin's exchanges."
    ],
    "s": "https://www.kin.com/news/kin-q3-2026-record-policy-sales/",
    "from": [
      "gaps-markets-2026-12-23:mkt-kin-4"
    ]
  },
  {
    "id": "mkt-torc-1",
    "t": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Torc and Daimler Truck plan a hub-to-hub service. What does that mean?",
    "o": [
      "The truck drives itself door to door, city streets included",
      "The self-driving truck runs the long highway stretch between transfer hubs near the interstate, and people drive the first and last miles",
      "Drivers sitting in a hub steer the trucks by remote control",
      "The hubs are charging stations where trucks wait between loads"
    ],
    "a": [
      1
    ],
    "e": "Daimler Truck says it aims for market entry in the US in 2027 with SAE Level 4 trucks in a hub-to-hub case: drivers bring goods to transfer hubs, the Level 4 truck covers the highway, and manually driven trucks do the last mile (page read 2026-12-23). Torc opened its first hub, on Interstate 35 in Fort Worth, on 2025-05-13.",
    "w": [
      "Torc's first trucks run only on highways and interstates (Torc's FAQ, read 2026-12-23); city streets stay with human drivers.",
      "",
      "At Level 4 the system itself does the driving; the truck is not remote controlled.",
      "The hubs are transfer points for trailers, with offices and fleet control centers (Torc, 2025-05-15)."
    ],
    "s": "https://daimlertruck.com/en/innovation/autonomous-driving/why-autonomous-driving",
    "from": [
      "gaps-markets-2026-12-23:mkt-torc-1"
    ]
  },
  {
    "id": "mkt-torc-2",
    "t": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why can a driverless truck change the economics of a long-haul lane?",
    "o": [
      "Driverless trucks pay less for diesel",
      "It is not bound by the human hours-of-service limits, so it keeps moving and covers far more miles a year",
      "Driverless trucks need no inspections or maintenance",
      "Driverless trucks are exempt from all federal trucking rules"
    ],
    "a": [
      1
    ],
    "e": "Under FMCSA rules a person may drive at most 11 hours within a 14-hour window after 10 hours off (49 CFR 395.3). Aurora says its driverless trucks average over 225,000 miles a year, more than double a traditional truck (company claim, 2026-09-23).",
    "w": [
      "Fuel costs the same per gallon either way; fuel is part of ATRI's average cost of $2.336 a mile in 2025.",
      "",
      "They still need inspections and maintenance; developers are building ways to send inspection data to roadside enforcement (press report, 2026-12-14).",
      "They are not exempt: FMCSA had to grant a specific exemption just to let them use cab-mounted warning beacons instead of warning triangles (reported 2026-10-28)."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/49/395.3",
    "from": [
      "gaps-markets-2026-12-23:mkt-torc-2"
    ]
  },
  {
    "id": "mkt-torc-3",
    "t": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Which statement about Torc in December 2026 is accurate?",
    "o": [
      "Torc has hauled paid driverless freight on public roads since 2025",
      "Torc opened its first hub on Interstate 35 in 2025, tests on public roads with a safety driver, and plans its first paid freight in 2027",
      "Torc stopped work on trucks to build robotaxis",
      "Torc sells its software to every major truck maker"
    ],
    "a": [
      1
    ],
    "e": "Torc opened its Fort Worth hub on Interstate 35 on 2025-05-13. Daimler Truck said on 2026-09-30 that first commercial freight comes in 2027 with a small number of trucks, and in mid-December 2026 Torc's public-road testing still used a safety driver (press report, 2026-12-14).",
    "w": [
      "The developers running driverless freight are Aurora (since May 2025) and Kodiak (oil fields since December 2024, highway since 2026-12-05).",
      "",
      "Torc's own FAQ says its self-driving semi-trucks will be commercially available in 2027 (read 2026-12-23).",
      "Torc is a Daimler Truck subsidiary building for the Freightliner Cascadia; Plus is the developer that supplies several truck makers."
    ],
    "s": "https://torc.ai/torc-opens-first-autonomous-hub-fort-worth-celebrates-commercialization-era/",
    "from": [
      "gaps-markets-2026-12-23:mkt-torc-3"
    ]
  },
  {
    "id": "mkt-torc-4",
    "t": "mkt-torc",
    "topics": [
      "mkt-torc"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "What does driver as a service mean in self-driving trucking?",
    "o": [
      "A staffing agency that supplies human truck drivers",
      "The carrier owns or leases the truck and pays the developer for the driving software, for example a fee per mile",
      "The developer sells the truck once, software included, with no later fees",
      "The shipper pays each driver directly by the hour"
    ],
    "a": [
      1
    ],
    "e": "In Kodiak's binding deal of 2026-10-28, DTL Transport agreed to own and operate 75 trucks with the Kodiak Driver and pay Kodiak a per-mile fee, under a Driver-as-a-Service model. Aurora also sells driver as a service (2026-09-23).",
    "w": [
      "The point of the service is that no human drives the truck on the highway.",
      "",
      "That is a one-time sale; driver as a service brings the developer recurring fees as the truck runs.",
      "Shippers pay carriers, not drivers, and in this model the carrier pays the developer."
    ],
    "s": "https://kodiak.ai/news/deal-marks-first-ever-binding-commitment-by-a-long",
    "from": [
      "gaps-markets-2026-12-23:mkt-torc-4"
    ]
  },
  {
    "id": "mkt-databento-1",
    "t": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On the usage-based plan, a customer downloads a year of MBO data for a busy futures product and pays far more than for a year of daily OHLCV bars on the same product. What explains the difference?",
    "o": [
      "Databento charges per API call, and MBO needs more calls",
      "History is priced per gigabyte, and MBO records every order event, so it is far larger",
      "CME charges a license fee on every historical download",
      "Daily bars are free on the usage-based plan"
    ],
    "a": [
      1
    ],
    "e": "Databento prices history by the uncompressed size of the data in its binary format, in dollars per gigabyte (pricing page, read 2026-12-23). MBO holds every order event at every price level, while a daily bar is one record per day, so the same year differs hugely in size and in price.",
    "w": [
      "The price follows data size, not the number of calls; even CSV, JSON or compression do not change it.",
      "",
      "History older than 24 hours usually needs no exchange license unless it is redistributed; license fees are for live data.",
      "On the usage-based plan bars are billed by size like any schema; they cost little because they are small."
    ],
    "s": "https://databento.com/pricing",
    "from": [
      "gaps-markets-2026-12-23:mkt-databento-1"
    ]
  },
  {
    "id": "mkt-databento-2",
    "t": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A fund's trading program reads a live exchange feed and sends orders, with no person looking at the data. How do exchange license rules usually class that use?",
    "o": [
      "Display use",
      "Non-display use",
      "Redistribution",
      "Historical use, which needs no license"
    ],
    "a": [
      1
    ],
    "e": "Non-display use is market data used without a human-readable display, such as algorithmic trading or internal analytics, and exchanges license and charge it separately (Databento's live data guide, 2026 fees). Databento passes such fees through without an upcharge.",
    "w": [
      "Display use means a person sees the data on a screen; here no one does.",
      "",
      "Redistribution means passing the data on to people outside the firm; the fund keeps it in-house.",
      "The feed is live, and live use needs the exchange's license; only data older than 24 hours is usually license free."
    ],
    "s": "https://databento.com/docs/portal/live-data",
    "from": [
      "gaps-markets-2026-12-23:mkt-databento-2"
    ]
  },
  {
    "id": "mkt-databento-3",
    "t": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer saved instrument ID 206299 as the E-mini S&P 500 future and requested all of 2023 with it. The data stops in March 2023. What is the most likely reason?",
    "o": [
      "The exchange deleted the rest of the history",
      "The March contract expired and the front month rolled to June, a different contract with a different instrument ID",
      "The customer's API key expired in March",
      "Instrument IDs are reset every January"
    ],
    "a": [
      1
    ],
    "e": "Each futures contract has its own expiry and its own instrument ID, and IDs are unique only within a day. Databento's symbology docs show the continuous symbol ES.c.0 mapped to ID 206299 until 2023-03-19 and to 95414 after it. A continuous symbol, or the parent symbol ES.FUT for all contracts, is the fix.",
    "w": [
      "Databento does not remove or rewrite history; the data ends because that contract ended.",
      "",
      "An expired key would fail the whole request with an authentication error, not return data that stops on a date.",
      "There is no yearly reset; publishers assign the IDs, some remap them daily, and an ID is unique only within a day."
    ],
    "s": "https://databento.com/docs/standards-and-conventions/symbology",
    "from": [
      "gaps-markets-2026-12-23:mkt-databento-3"
    ]
  },
  {
    "id": "mkt-databento-4",
    "t": "mkt-databento",
    "topics": [
      "mkt-databento"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Since 2026-12-06, five US stock exchanges trade 23 hours a day, 5 days a week. Which customer problem is most likely to reach support because of it?",
    "o": [
      "Code that assumes a trading day starts at midnight or at 4 AM ET now splits sessions wrongly, because the day starts at 9 PM ET the evening before",
      "Every API key had to be issued again",
      "Futures data stopped, because futures cannot trade overnight",
      "Exchange license fees doubled for overnight data"
    ],
    "a": [
      0
    ],
    "e": "On the 23/5 venues the trading day for a date starts at 9 PM ET the evening before, so trades between 9 PM and midnight belong to the next trade date. Databento kept its UTC date conventions but warned on 2026-11-23 that the change may break integrations that depend on session boundaries.",
    "w": [
      "",
      "The change did not touch API keys.",
      "CME futures already traded nearly 23 hours a day; the change is about US stocks.",
      "Nasdaq said it planned no extra fees for extended-hours data, subject to SEC approval (Databento blog, 2026-11-23)."
    ],
    "s": "https://databento.com/blog/23-5-trading-changes-2026-11",
    "from": [
      "gaps-markets-2026-12-23:mkt-databento-4"
    ]
  },
  {
    "id": "mkt-meridianlink-1",
    "t": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A credit union's consumer loan applications rise 20% in a month, but approvals stay flat. Under MeridianLink's usual consumer pricing, what happens to its fees?",
    "o": [
      "They can rise once applications pass the monthly minimum, because consumer applications are charged whether approved or denied.",
      "They stay flat, because consumer fees are charged only on funded loans.",
      "They fall, because denied applications earn refunds.",
      "They do not change, because MeridianLink charges one flat yearly license."
    ],
    "a": [
      0
    ],
    "e": "The 10-K for 2024 says pricing usually sets a monthly minimum that covers an allowable number of applications, with per-transaction fees beyond it. For non-mortgage consumer loans, customers pay per application whether it is accepted or denied; mortgage is priced per funded loan.",
    "w": [
      "",
      "Per funded loan is the mortgage pricing; consumer loans are charged per application.",
      "A denied application is charged like an approved one; there is no refund for a decline.",
      "There are annual base fees, but volume past the minimum is charged per transaction."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-meridianlink-1"
    ]
  },
  {
    "id": "mkt-meridianlink-2",
    "t": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A credit union's buy rate on a used-car loan is 6.0%, and its rate sheet lets dealers charge up to 8.0%. The dealer writes the contract at 7.5%. What happens to the 1.5 points?",
    "o": [
      "The credit union keeps them as extra margin.",
      "They build the dealer reserve, which the credit union holds and pays to the dealer under the dealer agreement.",
      "They go to the portal, such as RouteOne, as its fee.",
      "They are set aside and returned to the borrower at payoff."
    ],
    "a": [
      1
    ],
    "e": "The OCC's Installment Lending booklet defines the buy rate as the rate the bank charges for loans bought through dealers, and dealer reserves as bank-controlled accounts funded by the difference between the customer's contract rate and the buy rate, paid out under the dealer agreement and often adjusted for early payoffs or defaults.",
    "w": [
      "The lender earns its buy rate; the spread over it is the dealer's pay.",
      "",
      "Portals charge their own fees; the rate spread is not theirs.",
      "The borrower pays the contract rate; an early payoff can cut the dealer's payout, but the spread is not saved for the borrower."
    ],
    "s": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/installment-lending/pub-ch-installment-lending.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-meridianlink-2"
    ]
  },
  {
    "id": "mkt-meridianlink-3",
    "t": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "An auto loan is approved at 10:05 with two stipulations: proof of income and proof of residence. The dealer delivers the car at 11:00 and sends the contract. When does the lender pay the dealer?",
    "o": [
      "At approval, because the decision is final.",
      "When the stipulations are cleared and the documents check out.",
      "When the borrower makes the first monthly payment.",
      "At month end, when the portal pays out all loans together."
    ],
    "a": [
      1
    ],
    "e": "Stipulations are conditions of the approval. The OCC booklet says the bank pays the loan proceeds to the dealer after it verifies the documents, and DecisionLender lets lenders set stipulation requirements and fund by e-contract and ACH.",
    "w": [
      "An approval with stipulations is conditional; funding waits for the conditions.",
      "",
      "The first payment comes weeks later; the dealer is paid when the contract is funded.",
      "Each contract is funded by the lender on its own, not in a month-end batch by the portal."
    ],
    "s": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/installment-lending/pub-ch-installment-lending.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-meridianlink-3"
    ]
  },
  {
    "id": "mkt-meridianlink-4",
    "t": "mkt-meridianlink",
    "topics": [
      "mkt-meridianlink"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why do core banking vendors such as Fiserv and Jack Henry count as both competitors and partners of MeridianLink?",
    "o": [
      "They sell their own loan origination tools to the same banks and credit unions, and some also resell or white label MeridianLink.",
      "They own MeridianLink since the 2025 deal.",
      "They run the dealer portals that send auto applications.",
      "They are the credit bureaus that MeridianLink buys reports from."
    ],
    "a": [
      0
    ],
    "e": "MeridianLink's 10-K for 2024 names the customer's core banking provider (Fiserv, FIS, Jack Henry, Temenos) as its main competition in non-mortgage consumer lending, and says some of them are also partners or white label its solutions.",
    "w": [
      "",
      "Funds advised by Centerbridge Partners bought MeridianLink in 2025; core vendors do not own it.",
      "Dealertrack, RouteOne and CUDL are the portals; core vendors run the institution's accounts and records.",
      "Core vendors are software companies; the credit data comes from bureaus such as Equifax, Experian and TransUnion."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-meridianlink-4"
    ]
  },
  {
    "id": "mkt-hologram-1",
    "t": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A customer's trackers will run for eight years across several countries. Why does an eUICC SIM matter to them?",
    "o": [
      "It makes cellular data free after the first year",
      "It can download a new carrier profile over the air, so the fleet can change carriers or add a local profile without touching the devices",
      "It removes the need to set an APN",
      "It keeps devices working on 3G after the network closes"
    ],
    "a": [
      1
    ],
    "e": "An eUICC stores several carrier profiles and can download, update or delete them over the air (Hologram, 2026-12-11). Hologram's Conductor, in alpha on 2026-12-23, switches those profiles by rule when one fails.",
    "w": [
      "The price comes from the data plan, not the type of SIM.",
      "",
      "The device still needs the right APN to open a data session; Hologram's default is hologram.",
      "No SIM can bring back a closed network; the modem must support a radio technology that is still running, such as LTE-M."
    ],
    "s": "https://www.hologram.io/blog/connectivity-face-off-multi-imsi-vs-multi-core-sims/",
    "from": [
      "gaps-markets-2026-12-23:mkt-hologram-1"
    ]
  },
  {
    "id": "mkt-hologram-2",
    "t": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why do 2G and 3G shutdowns create work for an IoT connectivity provider?",
    "o": [
      "They affect only phones, not IoT devices",
      "Devices with 2G-only or 3G-only modems lose service and must be replaced with hardware that uses LTE-M, NB-IoT or LTE Cat-1",
      "An update to the SIM moves each device to LTE",
      "Only US devices are affected"
    ],
    "a": [
      1
    ],
    "e": "When a network closes, a modem that speaks only that technology has nothing to connect to. By August 2026, 102 operators had finished 3G shutdowns and 56 had fully switched off 2G (Ericsson, November 2026).",
    "w": [
      "IoT modules on those networks lose service too, which is why IoT providers publish sunset guides.",
      "",
      "The radio technology lives in the modem hardware; a SIM update cannot add LTE to a 3G-only module.",
      "The shutdowns are worldwide: Ericsson counts 102 operators done with 3G, and US 3G closed back in 2022."
    ],
    "s": "https://www.ericsson.com/en/reports-and-papers/mobility-report/dataforecasts/iot-connections-outlook",
    "from": [
      "gaps-markets-2026-12-23:mkt-hologram-2"
    ]
  },
  {
    "id": "mkt-hologram-3",
    "t": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Hologram calls itself an IoT-focused MVNO. What does that mean?",
    "o": [
      "It owns cell towers and spectrum in 190 countries",
      "It buys access from network operators and resells it with its own platform, billing and support",
      "It sells software only, with no SIM cards",
      "It resells a single carrier's network"
    ],
    "a": [
      1
    ],
    "e": "A mobile virtual network operator owns no towers; it buys wholesale access from MNOs and adds its own platform, billing and customer experience. Hologram combines more than 550 carriers in 190+ countries behind one SIM (2026-12-02).",
    "w": [
      "That describes an MNO, which owns the towers, spectrum licenses and core network.",
      "",
      "Hologram sells SIM cards, $3 each on its self-service plan (read 2026-12-23).",
      "One Hologram SIM reaches more than 550 networks."
    ],
    "s": "https://www.hologram.io/blog/mobile-network-operator/",
    "from": [
      "gaps-markets-2026-12-23:mkt-hologram-3"
    ]
  },
  {
    "id": "mkt-hologram-4",
    "t": "mkt-hologram",
    "topics": [
      "mkt-hologram"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "What problem does the GSMA's SGP.32 standard solve?",
    "o": [
      "It speeds up LTE-M data",
      "It lets a fleet owner manage eSIM profiles on devices with no screen or user, choosing carriers without being tied to the first SIM vendor",
      "It replaces the APN",
      "It sets battery life rules for IoT devices"
    ],
    "a": [
      1
    ],
    "e": "SGP.32 adds an eSIM IoT remote manager (eIM) so the enterprise controls profiles remotely, in bulk, with carrier choice; the older SGP.02 ties profile management to the provider's own platform (Hologram, 2026-12-21).",
    "w": [
      "SGP.32 is about loading SIM profiles, not radio speed.",
      "",
      "The APN still sets the data gateway after a profile is loaded.",
      "Battery life depends on the device and the radio technology, not on SGP.32."
    ],
    "s": "https://www.hologram.io/blog/sgp-32-new-standard-iot-deployments/",
    "from": [
      "gaps-markets-2026-12-23:mkt-hologram-4"
    ]
  },
  {
    "id": "mkt-onebrief-1",
    "t": "mkt-onebrief",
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
    "q": "An Army purchase order for Onebrief licenses, signed 2026-03-13, has $2.5 million obligated for a year that runs to 2027-03-15, and is worth up to $7.46 million with options to 2028-03-15. What belongs in ARR today?",
    "o": [
      "$7.46 million, the full value with options",
      "About $2.5 million, the yearly value of the license year now active",
      "Nothing, because government money is not recurring",
      "About $3.73 million, the full value spread over two years"
    ],
    "a": [
      1
    ],
    "e": "In federal records the order shows $2,499,994 obligated for 2026-03-16 to 2027-03-15 and $7,462,493 with all options, to 2028-03-15. ARR counts the yearly value of terms that are active and funded; an option becomes ARR only when the Army exercises and funds it.",
    "w": [
      "Options are a price list for later years. Until they are exercised and funded they are not revenue or ARR.",
      "",
      "Licenses renew year after year, as Air Combat Command's did in December 2025, so they behave like any subscription; the risk is in the renewal, not the label.",
      "Spreading unexercised option value over the years counts money that has not been committed."
    ],
    "s": "https://api.usaspending.gov/api/v2/awards/CONT_AWD_W56ZLW26P0006_9700_-NONE-_-NONE-/",
    "from": [
      "gaps-markets-2026-12-23:mkt-onebrief-1"
    ]
  },
  {
    "id": "mkt-onebrief-2",
    "t": "mkt-onebrief",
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
    "q": "Air Combat Command's $3.0 million Onebrief license order ran to 2025-12-15 under an Air Force IDIQ. A new $3.0 million purchase order for its licenses began 2025-12-23. How should the metrics catalog record this?",
    "o": [
      "One customer lost and one customer won, since the contract numbers differ",
      "A renewal of the same customer at the same value, matched by customer and license rather than by contract",
      "A $3.0 million expansion",
      "Nothing until the IDIQ ceiling is used up"
    ],
    "a": [
      1
    ],
    "e": "Both records name licenses for Air Combat Command, at $3.0 million each, with an eight-day gap (federal records, pulled 2026-12-23). Military buyers can renew on a new contract, so retention and ARR must join on the customer and the license, not the contract number.",
    "w": [
      "That would show false churn and a false new logo, and it would make retention look worse and new sales look better.",
      "",
      "The value did not grow: $3.0 million both years.",
      "The ceiling is a limit on orders, not a renewal date, and this renewal did not even use the IDIQ."
    ],
    "s": "https://api.usaspending.gov/api/v2/awards/CONT_IDV_FA440723D0003_9700/",
    "from": [
      "gaps-markets-2026-12-23:mkt-onebrief-2"
    ]
  },
  {
    "id": "mkt-onebrief-3",
    "t": "mkt-onebrief",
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
    "q": "Why did the Secretary of Defense's software memo of 2025-03-06 matter to a startup like Onebrief?",
    "o": [
      "It barred commercial software from classified networks",
      "It made Commercial Solutions Openings and Other Transactions the default ways to buy software, which suits commercial products bought fast",
      "It required all planning software to come through one Microsoft agreement",
      "It renamed the department, so older contracts had to be signed again"
    ],
    "a": [
      1
    ],
    "e": "The memo directed the Software Acquisition Pathway for software and made Commercial Solutions Openings (10 U.S.C. 3458) and Other Transactions (10 U.S.C. 4022) the default. The Army later bought NGC2 apps from nine vendors through a Commercial Solutions Opening (2026-10-07).",
    "w": [
      "The memo says nothing of the kind; Onebrief itself sells licenses on SIPR and JWICS.",
      "",
      "No such requirement exists; the Army's NGC2 awards went to nine different app makers.",
      "The renaming came from a separate executive order (2025-09-05), which left statutory references to the Department of Defense in force."
    ],
    "s": "https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-onebrief-3"
    ]
  },
  {
    "id": "mkt-recidiviz-1",
    "t": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A state's prison data show 10,000 admissions: 7,000 new court commitments and 3,000 supervision violators. A colleague says only 30% of admissions come from probation or parole failures. What is the problem?",
    "o": [
      "None; the violators are exactly the 3,000",
      "People sent to prison from ordinary probation are usually counted as new court commitments, so 30% can understate supervision failures",
      "The 3,000 should be divided by releases, not admissions",
      "New court commitments always include parole violators"
    ],
    "a": [
      1
    ],
    "e": "In BJS prison statistics, new court commitments include probation violators, and the violator count covers people returned from parole and other post-prison supervision. That is one reason BJS counted 105,190 violation admissions to state prisons in 2023 while the CSG Justice Center, counting probation revocations too, found nearly 200,000.",
    "w": [
      "It misses the probation revocations that sit among the new court commitments.",
      "",
      "A share of admissions uses admissions as the denominator; releases answer a different question.",
      "It is the reverse: parole violators count as violators, and probation violators can count as new court commitments."
    ],
    "s": "https://bjs.ojp.gov/document/p23st.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-recidiviz-1"
    ]
  },
  {
    "id": "mkt-recidiviz-2",
    "t": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "In the 2024 BJS data, 46.2% of all parole exits were completions and 22.0% were returns to incarceration, and the type was unknown for 25.2%. Which completion rate should you quote?",
    "o": [
      "46.2%, because it uses every exit",
      "61.6%, the share among exits of known type, stated with the 25.2% that were unknown",
      "71.4%, counting the unknown exits as completions",
      "None, because parole data cannot be used"
    ],
    "a": [
      1
    ],
    "e": "BJS reports 61.6% completion and 29.4% return to incarceration among parole exits of known type in 2024. Quote the known-type rate with the unknown share, because the unknown exits could be either.",
    "w": [
      "It treats every unknown exit as a failure to complete, which pulls the rate down.",
      "",
      "It treats every unknown exit as a completion, which pushes the rate up.",
      "The data are usable once you state the unknown share."
    ],
    "s": "https://bjs.ojp.gov/document/ppus24.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-recidiviz-2"
    ]
  },
  {
    "id": "mkt-recidiviz-3",
    "t": "mkt-recidiviz",
    "topics": [
      "mkt-recidiviz"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Recidiviz's 2024 Form 990 shows $24.1 million of revenue: $16.6 million of gifts and grants, $5.3 million of program service revenue and $2.2 million of investment income, against $15.0 million of expenses. What does it tell you?",
    "o": [
      "It runs on agency contracts alone",
      "Gifts still fund most of it, but earned revenue is growing: program service revenue was $1.2 million in 2022",
      "It lost money in 2024",
      "Investment income is its main source of money"
    ],
    "a": [
      1
    ],
    "e": "Gifts and grants were 69% of 2024 revenue and program service revenue 22%, up from 4% in 2022. Its own 2025 review says government revenue covered 44% of its costs that year.",
    "w": [
      "Program service revenue, where agency payments show up, was $5.3 million of $24.1 million.",
      "",
      "Revenue of $24.1 million was well over expenses of $15.0 million.",
      "Investment income, $2.2 million, was the smallest of the three."
    ],
    "s": "https://projects.propublica.org/nonprofits/api/v2/organizations/852039256.json",
    "from": [
      "gaps-markets-2026-12-23:mkt-recidiviz-3"
    ]
  },
  {
    "id": "mkt-woolpert-1",
    "t": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "The Army Corps of Engineers needs surveying and mapping for a levee design. Under the Brooks Act, how does it choose the firm?",
    "o": [
      "It takes the lowest bid that meets the specification",
      "It ranks the most highly qualified firms, then negotiates a fair fee with the top firm, moving down the list only if talks fail",
      "It runs a reverse auction among firms on a price list",
      "It picks the firm with the most staff near the site"
    ],
    "a": [
      1
    ],
    "e": "The Brooks Act (40 U.S.C. 1103 and 1104) has agencies rank at least three of the most highly qualified firms, then negotiate compensation that is fair and reasonable with the top one first. 40 U.S.C. 1102 counts surveying and mapping among architect-engineer services, and FAR 36.601-4 (as of FAC 2026-01, 2026-03-13) treats surveying the same way.",
    "w": [
      "Price is not the basis of selection; it is negotiated only after the ranking.",
      "",
      "A reverse auction ranks on price, which the Brooks Act does not allow for these services.",
      "Size near the site can be one qualification among several, but the law ranks on published qualification criteria, not headcount."
    ],
    "s": "https://www.law.cornell.edu/uscode/text/40/1104",
    "from": [
      "gaps-markets-2026-12-23:mkt-woolpert-1"
    ]
  },
  {
    "id": "mkt-woolpert-2",
    "t": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "An office's staff billed 80% of their hours this quarter, yet its project margins fell. Which explanation fits best?",
    "o": [
      "Utilization over 75% always lowers margins",
      "The fees earned per dollar of project salary, the net multiplier, fell: for example fixed-fee projects ran over or hours were written off",
      "Billable hours do not count toward revenue",
      "Margins depend only on overhead, never on projects"
    ],
    "a": [
      1
    ],
    "e": "Utilization measures how much time is billable; the net multiplier measures how much fee each labor dollar brings in. High utilization with a falling multiplier, from overruns on fixed fees or write-offs, still cuts margins. Deltek's 2026 study gives a median operating profit of 16.7% of net revenue, so small slips matter.",
    "w": [
      "No such rule: high utilization usually helps margins if fees hold.",
      "",
      "Billable hours are what most fees are based on.",
      "Overhead matters, but project overruns and write-offs move margins too."
    ],
    "s": "https://info.deltek.com/Clarity-AE",
    "from": [
      "gaps-markets-2026-12-23:mkt-woolpert-2"
    ]
  },
  {
    "id": "mkt-woolpert-3",
    "t": "mkt-woolpert",
    "topics": [
      "mkt-woolpert"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "You join a parcel layer to a flood zone layer by location. Both cover the same county, yet almost nothing matches. What do you check first?",
    "o": [
      "That both layers use the same coordinate system and datum",
      "That every user has a Power BI license",
      "That both layers have the same number of rows",
      "That the flood zone data is less than a year old"
    ],
    "a": [
      0
    ],
    "e": "A place becomes numbers only within a coordinate system and datum, such as latitude and longitude on NAD 83 (NOAA's National Geodetic Survey). Layers in different systems sit in different places on the map, so a join by location fails until one is converted.",
    "w": [
      "",
      "Licenses decide who can see a report, not whether shapes overlap.",
      "Parcels and flood zones never have the same number of rows; a spatial join matches by location, not by row count.",
      "Old data can be wrong, but it would still overlap the same county."
    ],
    "s": "https://geodesy.noaa.gov/datums/newdatums/index.shtml",
    "from": [
      "gaps-markets-2026-12-23:mkt-woolpert-3"
    ]
  },
  {
    "id": "mkt-solen-1",
    "t": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A small transit agency gets only FTA rural money (Section 5311) and runs buses, no rail. Which FTA rule applies to it?",
    "o": [
      "The PTASP rule: it must keep an Agency Safety Plan with a safety committee",
      "None: rural agencies are outside FTA's safety and testing rules",
      "Drug and alcohol testing under 49 CFR Part 655 for its safety-sensitive staff",
      "Only the 2024 safety committee rule, because it covers every agency"
    ],
    "a": [
      2
    ],
    "e": "Part 655 applies to recipients of Section 5307, 5309 or 5311 money and their contractors, so a rural agency tests its drivers, dispatchers and mechanics. The PTASP rule (Part 673) leaves out agencies that get only Section 5310 or 5311 money unless they run rail (eCFR, current text in December 2026). So Trackit's drug and alcohol records matter to more agencies than its safety plan features do.",
    "w": [
      "PTASP leaves out agencies that get only Section 5310 or 5311 money unless they run rail, and safety committees are only for large urban agencies.",
      "Rural agencies are outside PTASP but not outside drug and alcohol testing.",
      "",
      "The 2024 safety committee rule covers only large urbanized area providers: Section 5307 money in an urban area of 200,000 people or more."
    ],
    "s": "https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655",
    "from": [
      "gaps-markets-2026-12-23:mkt-solen-1"
    ]
  },
  {
    "id": "mkt-solen-2",
    "t": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Trackit's license includes every module, unlimited users and extra locations at no added charge. What does that mean for its customer success team?",
    "o": [
      "Revenue grows with each user added, so the team should push agencies to add users",
      "Adoption across modules is the value an agency sees for its price, so adoption protects the renewal",
      "FTA pays the license, so the team reports usage to FTA",
      "Selling extra modules is the team's main goal"
    ],
    "a": [
      1
    ],
    "e": "Trackit's pricing page (read 2026-12-23) says prices are custom to each agency, with unlimited log-ins and employees and no charge for more users or locations, and its home page says all modules, training and support are in the license. With nothing extra to sell, the value an agency sees, and so its renewal, depends on how much of the product it uses.",
    "w": [
      "Users are unlimited and free, so adding users adds no revenue.",
      "",
      "The agency buys the software. FTA funds and reviews the agency, not the vendor.",
      "Every module is already in the license, so there is no module to upsell."
    ],
    "s": "https://trackittransit.com/pricing",
    "from": [
      "gaps-markets-2026-12-23:mkt-solen-2"
    ]
  },
  {
    "id": "mkt-solen-3",
    "t": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "FTA kept the random drug testing rate at 50% of safety-sensitive employees for 2026 and again for 2027. What sets that rate?",
    "o": [
      "Each agency's own positive rate from the year before",
      "The whole industry's verified positive drug rate, which stayed over 1.0%",
      "The number of major safety events reported to the National Transit Database",
      "A fixed rate written into the 2021 infrastructure law"
    ],
    "a": [
      1
    ],
    "e": "Under 49 CFR 655.45 the FTA Administrator sets the minimum rate each year from the industry's drug and alcohol reports. The notice scheduled for 2026-12-21 keeps 50% for 2027, citing positive rates of 1.25% for 2025 and 1.24% for 2024; the rate can fall to 25% only after two years under 1.0%. More tests mean more records for agencies to keep.",
    "w": [
      "The rate is set for the whole industry, not agency by agency.",
      "",
      "Safety event reports to the National Transit Database do not set the testing rate.",
      "FTA sets the rate each year by notice; that law does not fix it."
    ],
    "s": "https://public-inspection.federalregister.gov/2026-25886.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-solen-3"
    ]
  },
  {
    "id": "mkt-solen-4",
    "t": "mkt-solen",
    "topics": [
      "mkt-solen"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "What did the April 2024 PTASP rule add for large agencies (Section 5307 money in an urban area of 200,000 people or more)?",
    "o": [
      "A move of all safety records into federal software by the end of 2024",
      "A joint labor-management safety committee and a risk reduction program that covers assaults on transit workers",
      "Random alcohol tests for 50% of staff",
      "One fixed compliance date, December 31, 2024, for every agency"
    ],
    "a": [
      1
    ],
    "e": "The rule, in force since 2024-05-13, requires large urbanized area providers to set up a safety committee with equal frontline and management members, run a risk reduction program for accidents, injuries and assaults on transit workers, and put at least 0.75% of their Section 5307 money into safety projects. FTA set no fixed deadline and expects each agency to adopt the changes in its next plan update.",
    "w": [
      "The rule names no software; agencies choose how to keep their records.",
      "",
      "Random alcohol testing stays at 10%, under the separate drug and alcohol rule.",
      "FTA set no fixed deadline and expects the changes in each agency's next plan update."
    ],
    "s": "https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-solen-4"
    ]
  },
  {
    "id": "mkt-evolv-1",
    "t": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A stadium moves Evolv Express from a medium to a higher sensitivity level before a big game. What should its CSM expect and plan for?",
    "o": [
      "Fewer alerts, because the AI is more precise at higher settings",
      "More alerts, so more secondary screeners or slower lines, unless bags go through a separate X-ray",
      "No change in alerts; only the detection of large guns improves",
      "A lower subscription price, because higher settings use less of the system"
    ],
    "a": [
      1
    ],
    "e": "A higher setting flags more objects, harmless ones included. For one school in Evolv's brief, Express Gen1 alone alerted on about 5% of people at level D and on an estimated 27% to 60% at levels E to G; Gen2 with bags sent to eXpedite ran at 2% to 6% at E and F (data through 2025). Each alert needs a secondary search, so staffing or lines must absorb it.",
    "w": [
      "Higher sensitivity catches more objects, harmless ones too, so alerts rise; Evolv's own data shows them rising with each level.",
      "",
      "Alerts rise with the setting; that is the trade-off a venue makes for catching smaller objects.",
      "The price is set by the subscription contract, not by the sensitivity setting."
    ],
    "s": "https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-evolv-1"
    ]
  },
  {
    "id": "mkt-evolv-2",
    "t": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Which line could an Evolv CSM safely put in a stadium's quarterly business review?",
    "o": [
      "Express detects all weapons while ignoring phones and keys.",
      "Express cuts your screening labor cost by 70% compared with metal detectors.",
      "From August to October your gates screened 412,000 visitors at your chosen setting, with a 4% alert rate and 23 items tagged by your staff.",
      "Express is certified by DHS to stop terrorist attacks."
    ],
    "a": [
      2
    ],
    "e": "It reports the venue's own measured data with its period and setting. The FTC order entered on 2024-12-05 bars claims about detecting weapons, ignoring harmless items, labor cost and testing unless they are not misleading and backed by competent and reliable evidence when made.",
    "w": [
      "The FTC alleged this kind of claim was unsupported, and the order bars it without competent and reliable evidence.",
      "The FTC complaint named the 70% labor cost claim, and the order bars labor cost comparisons with metal detectors unless they are backed by evidence.",
      "",
      "Express holds SAFETY Act Designation, a liability protection for claims after an act of terrorism, not a DHS certification that it stops attacks."
    ],
    "s": "https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-evolv-2"
    ]
  },
  {
    "id": "mkt-evolv-3",
    "t": "mkt-evolv",
    "topics": [
      "mkt-evolv"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why does a venue renewal, such as SoFi Stadium's in November 2026, matter more to Evolv than a one-time hardware sale?",
    "o": [
      "Renewal revenue is all recognized on the day the contract is signed.",
      "Most revenue comes from multi-year subscriptions counted in ARR and earned over time, so a renewal with a Gen2 or eXpedite upgrade keeps and grows that ARR.",
      "Venues are not allowed to buy Evolv hardware outright.",
      "The FTC order stops Evolv from signing new customers."
    ],
    "a": [
      1
    ],
    "e": "Evolv's contracts typically run four years and most can't be canceled (10-K for 2025). ARR was $140.5 million on 2026-09-30, up 20%, and the CEO credits a renewal and expansion motion (Q3 release, 2026-11-10).",
    "w": [
      "Subscription revenue is earned over the contract term, not on the signing day.",
      "",
      "Evolv also offers a purchase subscription: hardware bought outright plus a multi-year subscription.",
      "The order bars misleading claims, not new sales; Evolv added 51 new customers in Q3 2026."
    ],
    "s": "https://www.financialcontent.com/article/bizwire-2026-11-10-evolv-technology-reports-third-quarter-financial-results",
    "from": [
      "gaps-markets-2026-12-23:mkt-evolv-3"
    ]
  },
  {
    "id": "mkt-roo-1",
    "t": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A hospital books Roo relief shifts with a vet, then hires that vet at a $150,000 base salary. What does Roo earn?",
    "o": [
      "Only the service fee inside each shift price, because the hospital and the vet negotiate the job directly",
      "The service fee inside each shift price, plus a one-time placement fee of $30,000",
      "A monthly subscription from the hospital, plus 10% of the vet's pay for a year",
      "Nothing from the hospital, because Roo charges only the vet"
    ],
    "a": [
      1
    ],
    "e": "Roo's shift prices include its service fee, and its hospital policy (read 2026-12-23) charges a one-time placement fee of 20% of first-year base salary, up to $40,000, for a vet hired through Relief-to-Hire. 20% of $150,000 is $30,000, under the cap.",
    "w": [
      "The two sides do negotiate the job, but Roo still invoices a placement fee once the offer is accepted.",
      "",
      "Roo has no membership or monthly fees, and the placement fee is paid once, not as a share of pay.",
      "Hospitals pay: the shift price includes Roo's service fee, and Roo pays the professional."
    ],
    "s": "https://www.roo.vet/conduct-guidelines/hospitals",
    "from": [
      "gaps-markets-2026-12-23:mkt-roo-1"
    ]
  },
  {
    "id": "mkt-roo-2",
    "t": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A city shows a 90% fill rate on Roo. Why might that still overstate how well the marketplace serves its hospitals?",
    "o": [
      "Fill rate always leaves out filled shifts, so it can only understate",
      "If filled means booked, shifts cancelled later still count, and shifts filled only after the hospital raised the price look the same as easy ones",
      "Fill rate can only be measured nationally, not by city",
      "Fill rate counts permanent placements, not shifts"
    ],
    "a": [
      1
    ],
    "e": "Fill rate is shifts filled divided by shifts posted, so the definition of filled matters. Roo's Analytics Center reports cancellations next to fill rates by location (2026-07-22), and Roo's FAQ says a hospital can raise a shift price to get urgent cover, so a high rate can hide cancellations and high cost.",
    "w": [
      "Filled shifts are the top of the ratio; the risk is counting too many as filled, not too few.",
      "",
      "Supply and demand are local; Roo's Analytics Center compares locations.",
      "Placements are hires in Relief-to-Hire, a different funnel from shifts."
    ],
    "s": "https://www.roo.vet/veterinary-hospitals/faqs",
    "from": [
      "gaps-markets-2026-12-23:mkt-roo-2"
    ]
  },
  {
    "id": "mkt-roo-3",
    "t": "mkt-roo",
    "topics": [
      "mkt-roo"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Which statement fits the evidence on the veterinary labor market from 2024 to 2026?",
    "o": [
      "Every US city lacks vets, because the national shortage is the same everywhere",
      "Technician jobs are shrinking, so demand for relief technicians will fade",
      "Nationally, US vet supply should keep up to 2035, but gaps are local, and most technician openings come from people leaving",
      "Canada expects more veterinarians than jobs through 2035"
    ],
    "a": [
      2
    ],
    "e": "An AVMA-commissioned forecast (2024-11) found that US vet schools should meet national demand through 2035. BLS projects about 13,400 technician openings a year but only 12,300 new technician jobs from 2025 to 2035, so most openings replace people who leave. That is why demand shows up shift by shift and town by town.",
    "w": [
      "The AVMA-commissioned forecast found no overall shortage; local gaps are not one national shortage.",
      "BLS projects technician jobs to grow about 9% from 2025 to 2035.",
      "",
      "Canada's federal projections (2026 to 2035) see a strong risk of veterinarian shortage."
    ],
    "s": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-roo-3"
    ]
  },
  {
    "id": "mkt-rainfocus-1",
    "t": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An exhibitor says the badge scans from day one of a client's conference are missing from its leads. Why does this matter to the client, not only to the exhibitor?",
    "o": [
      "It does not: exhibitors buy their own tools, so the host is not affected",
      "Leads are what exhibitors pay the host for, and they feed the host's sales pipeline, so missing scans hit the event's value",
      "It only affects the session catalog, which attendees use to book seats",
      "It is a refund question, because exhibitors pay RainFocus directly for booths"
    ],
    "a": [
      1
    ],
    "e": "Exhibitors pay the host for booths and sponsorships and buy lead scanners in RainFocus's exhibitor portal; the Leads Portal shows them their leads (RainFocus product pages, read 2026-12-23). Hosts sell events as a sales channel, so lost scans hurt the exhibitor's return and the host's case for its next event.",
    "w": [
      "The host sells the booths and the lead scanners through its event, so the exhibitor's value is the host's value.",
      "",
      "The session catalog lists sessions; lead scans belong to lead retrieval.",
      "Exhibitors pay the host, not RainFocus, and the problem is missing data, not a payment."
    ],
    "s": "https://www.rainfocus.com/platform/on-site-experience/",
    "from": [
      "gaps-markets-2026-12-23:mkt-rainfocus-1"
    ]
  },
  {
    "id": "mkt-rainfocus-2",
    "t": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Cvent closed its purchase of ON24 on April 1, 2026. What does the deal say about the market RainFocus competes in?",
    "o": [
      "Large rivals are adding webinars and digital events to in-person tools, so one platform can run every event format",
      "Cvent is leaving in-person events to focus on webinars",
      "ON24 was RainFocus's owner, so RainFocus now belongs to Cvent",
      "Webinar tools are being banned for business events"
    ],
    "a": [
      0
    ],
    "e": "Cvent agreed on 2025-12-30 to pay $8.10 a share, about $400 million, for ON24, a webinar and digital engagement platform (SEC filing), and said on closing that it wants one connected platform for every event format, its \"Total Event Program\". RainFocus answers with its own webinar and Base upgrades of 2026.",
    "w": [
      "",
      "Cvent added ON24 alongside its in-person tools; it did not leave in-person events.",
      "RainFocus's investors are JMI Equity and KKR; ON24 never owned it.",
      "Nothing bans webinars; the deal shows demand for them inside larger platforms."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/1110611/000119312525335946/d22803dex991.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-rainfocus-2"
    ]
  },
  {
    "id": "mkt-rainfocus-3",
    "t": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An hour after registration opens, a client's attendees cannot pay. Another client reports a typo in a confirmation email. Why does the payment case come first?",
    "o": [
      "RainFocus takes a fee on every ticket sold, so its own revenue stops",
      "It stops registrations and fees at the busiest moment of the event's life, and people who give up may not return",
      "Payment failures are always the attendee's bank, so the case closes fast",
      "Email content belongs only to the client's marketing team"
    ],
    "a": [
      1
    ],
    "e": "Registration launch is a peak in the event lifecycle, and the posting asks analysts to judge each ticket's risk, impact and severity (read 2026-12-23). A failed payment blocks fees and attendee data for the host at once; a typo annoys but stops no one.",
    "w": [
      "RainFocus publishes no prices, so a per-ticket fee is not known; the harm that is known falls on the client's registrations.",
      "",
      "A failure for many attendees at once points at the platform or its payment setup, not at each bank.",
      "Email templates run on the platform, so the typo is still RainFocus's to help fix, just at a lower severity."
    ],
    "s": "https://jobs.lever.co/rainfocus/18d7cb7c-61de-4e0d-abc6-03a744006a92",
    "from": [
      "gaps-markets-2026-12-23:mkt-rainfocus-3"
    ]
  },
  {
    "id": "mkt-rainfocus-4",
    "t": "mkt-rainfocus",
    "topics": [
      "mkt-rainfocus"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An interviewer asks how big your market is. What do the Events Industry Council's $1.3 trillion and the CEIR index of 93.6 measure?",
    "o": [
      "Event software revenue worldwide, and RainFocus's market share",
      "All direct spending on business events worldwide in 2025, and the size of US trade shows in 2025 against 2019",
      "Cvent's bookings, and ON24's revenue",
      "Consumer concert ticket sales, and stadium attendance"
    ],
    "a": [
      1
    ],
    "e": "The Events Industry Council's 2026 study (with Oxford Economics) puts 2025 direct spending on business events at $1.3 trillion, 12.2% over 2019. CEIR's index measures US business-to-business exhibitions; it was 93.6 in 2025, 6.4% under 2019 (IAEE, 2026-05-08). Neither sizes event software, so say that plainly.",
    "w": [
      "No public industry body figure sizes event software, and RainFocus's share is not published.",
      "",
      "Both are industry-wide measures, not one company's numbers.",
      "Both cover business events and exhibitions, not consumer entertainment."
    ],
    "s": "https://blog.iavm.org/eic-releases-2026-global-economic-significance-of-business-events-executive-summary/",
    "from": [
      "gaps-markets-2026-12-23:mkt-rainfocus-4"
    ]
  },
  {
    "id": "mkt-rfa-1",
    "t": "mkt-rfa",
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
    "q": "A client pays RFA a flat monthly fee per user. A new script stops 200 repeat disk-space tickets a month across clients. Who gains most directly?",
    "o": [
      "RFA, because revenue stays the same while engineer time falls",
      "The client, because its bill drops automatically each month",
      "The RMM vendor, which bills the MSP per ticket",
      "No one, because tickets cost nothing under a flat fee"
    ],
    "a": [
      0
    ],
    "e": "RFA describes outsourced IT as a per-user monthly fee (2026-01-21), and General Catalyst says labor is usually an MSP's largest cost (2025-08-12). Fewer tickets at the same fee raise RFA's margin; the client gains fewer interruptions.",
    "w": [
      "",
      "The fee is set in the service agreement and changes when the contract is renegotiated, not ticket by ticket.",
      "RMM tools are priced by device or user; NinjaOne, for one, says it bills per device.",
      "Each ticket costs engineer time, the largest cost an MSP has."
    ],
    "s": "https://www.rfa.com/post/build-vs-buy-vs-outsource-an-it-decision-framework-for-investment-managers",
    "from": [
      "gaps-markets-2026-12-23:mkt-rfa-1"
    ]
  },
  {
    "id": "mkt-rfa-2",
    "t": "mkt-rfa",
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
    "q": "Since June 3, 2026, even small SEC-registered advisers must comply with amended Regulation S-P. What does that mean for RFA as an adviser's IT provider?",
    "o": [
      "The adviser's policies must make RFA report a breach of customer information within 72 hours",
      "RFA must register with the SEC as an investment adviser",
      "RFA must notify each of the adviser's customers itself within 30 days",
      "Nothing, because Regulation S-P covers only banks"
    ],
    "a": [
      0
    ],
    "e": "The 2024 amendments require covered firms to ensure their vendors notify them as soon as possible and within 72 hours of a breach; the firm itself notifies affected customers within 30 days. Larger firms had 18 months from publication on 2024-06-03 and smaller firms 24 months.",
    "w": [
      "",
      "The rule binds the financial firm, which oversees its vendors through policies and contracts; vendors do not register.",
      "Customer notice is the covered firm's duty, though the vendor's quick report makes it possible.",
      "It covers broker-dealers, funds, registered advisers and transfer agents."
    ],
    "s": "https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-rfa-2"
    ]
  },
  {
    "id": "mkt-rfa-3",
    "t": "mkt-rfa",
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
    "q": "An interviewer says the SEC's cyber rule for advisers will soon drive security spending. What is the accurate reply?",
    "o": [
      "The SEC withdrew that 2022 proposal in June 2025; demand now comes from Regulation S-P, exams and investors",
      "The rule took effect in 2024 and requires a SOC 2 report from every MSP",
      "The rule was adopted in 2025 with a 2027 compliance date",
      "The rule applies only to public companies"
    ],
    "a": [
      0
    ],
    "e": "The SEC's notice effective 2025-06-17 withdrew 14 proposals, including the cyber risk rule for advisers and funds proposed in 2022, and said it does not intend to issue final rules on them. Any new attempt would need a new proposal.",
    "w": [
      "",
      "It was never adopted; a SOC 2 report is an audit a firm chooses to commission.",
      "It was withdrawn, not adopted.",
      "The proposal covered registered advisers and funds, not public companies."
    ],
    "s": "https://www.govinfo.gov/content/pkg/FR-2025-06-17/html/2025-11110.htm",
    "from": [
      "gaps-markets-2026-12-23:mkt-rfa-3"
    ]
  },
  {
    "id": "mkt-rfa-4",
    "t": "mkt-rfa",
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
    "q": "RFA runs hundreds of client firms, each with its own Microsoft 365 tenant, from shared RMM and PSA tools. Why does that shape how it automates?",
    "o": [
      "One change can reach every client at once, so automated actions need staging, approval and logs",
      "Each client needs its own RMM vendor, so scripts are never shared",
      "All clients share one tenant, so their data cannot be kept apart",
      "The PSA runs scripts on machines, so the RMM is not needed"
    ],
    "a": [
      0
    ],
    "e": "Shared tools make an MSP efficient, and they also let a bad change spread. RFA's Titan page says consequential actions wait for an engineer's approval and every action is logged (read 2026-12-23).",
    "w": [
      "",
      "The posting names a small set of RMM platforms, NinjaOne and ConnectWise Automate, used across clients.",
      "Each client has its own tenant; keeping them apart is the point.",
      "The PSA holds tickets, agreements and billing; the RMM runs scripts on machines."
    ],
    "s": "https://www.rfa.com/titan",
    "from": [
      "gaps-markets-2026-12-23:mkt-rfa-4"
    ]
  },
  {
    "id": "mkt-sereact-1",
    "t": "mkt-sereact",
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
    "q": "Three weeks after go-live, a robot station at an AutoStore port runs 20% under its picks-per-hour target, while first-grasp success and uptime are on target. Where should the CSM look first?",
    "o": [
      "Retrain the robot's grasping model",
      "The flow around the robot: bins presented too slowly, empty totes, item data or late order release",
      "Lower the contract target so the station meets it",
      "Replace the robot arm"
    ],
    "a": [
      1
    ],
    "e": "When grasp success and uptime hold, the robot picks well whenever it has work, so the lost picks come from waiting. Sereact's own postings say the WMS, conveyors, bins and item data belong to the customer or an integrator, and that site performance often depends on things Sereact does not control (2026-11-04 and 2026-12-04).",
    "w": [
      "Grasp success is on target, so the model is not the bottleneck.",
      "",
      "Changing the target hides the problem; find where the time is lost, then agree a recovery plan.",
      "Uptime is on target, so the hardware is not the cause."
    ],
    "s": "https://api.ashbyhq.com/posting-api/job-board/sereact?includeCompensation=true",
    "from": [
      "gaps-markets-2026-12-23:mkt-sereact-1"
    ]
  },
  {
    "id": "mkt-sereact-2",
    "t": "mkt-sereact",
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
    "q": "What did the International Federation of Robotics report in September 2026 about how logistics robots are paid for?",
    "o": [
      "Nearly all logistics robots are bought outright, in every market.",
      "Sales remain the main channel overall, but Robotics-as-a-Service keeps growing and is already the dominant model in the US.",
      "Robotics-as-a-Service is shrinking because customers prefer leases.",
      "Most logistics robots are now paid per pick through government programs."
    ],
    "a": [
      1
    ],
    "e": "IFR's World Robotics 2026 release (2026-09-30) says transport and logistics robots sold 117,500 units in 2025, that traditional sales remained the main channel, and that RaaS grew and is already dominant in the US. In the US, where this job is, the whole fee often renews on site results.",
    "w": [
      "IFR says RaaS keeps growing and already dominates in the US.",
      "",
      "IFR reports RaaS growing in popularity, not shrinking.",
      "IFR describes sales and RaaS; it says nothing about per-pick government programs."
    ],
    "s": "https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent",
    "from": [
      "gaps-markets-2026-12-23:mkt-sereact-2"
    ]
  },
  {
    "id": "mkt-sereact-3",
    "t": "mkt-sereact",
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
    "q": "Paxon ran 2 Sereact robots in 2025 and had 10 ordered by December 2026. What does this show about how robot picking accounts grow?",
    "o": [
      "Most of the money comes from the first pilot.",
      "Customers add stations and sites once the first robots prove their numbers, so performance after go-live drives growth.",
      "Robots are sold only in fleets of ten.",
      "Customers expand only when the vendor raises new funding."
    ],
    "a": [
      1
    ],
    "e": "Paxon, a 3PL, moved from 2 robots at two sites to 10 ordered, with 5 due in 2027 (Sereact, 2026-12-15). Sereact's CSM posting asks for expansion through new sites, more stations and new uses, together with Sales (2026-12-22).",
    "w": [
      "The pilot is small; most of the value comes later from added stations and sites.",
      "",
      "Paxon started with 2 robots.",
      "The vendor's funding pays for its own growth; the customer orders when its sites perform."
    ],
    "s": "https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact",
    "from": [
      "gaps-markets-2026-12-23:mkt-sereact-3"
    ]
  },
  {
    "id": "mkt-appfire-1",
    "t": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In December 2026 a customer pays $10,000 through the Atlassian Marketplace for a Forge cloud app. The vendor is already past its first $1 million of lifetime Forge revenue. How much does Atlassian pay the vendor?",
    "o": [
      "$8,300",
      "$7,500",
      "$10,000",
      "$8,400"
    ],
    "a": [
      0
    ],
    "e": "Atlassian's pricing page sets the vendor's share of gross revenue from 2026-10-01 at 83% for Forge apps and 75% for Connect and Data Center apps (84%, 80% and 75% from 2026-04-01). The 100% rate covers only a vendor's first $1 million of lifetime Forge revenue, from 2026-01-01.",
    "w": [
      "",
      "75% is the rate for Connect and Data Center apps, not Forge apps.",
      "100% applies only to a vendor's first $1 million of lifetime Forge revenue.",
      "84% was the Forge rate from 2026-04-01 to 2026-09-30."
    ],
    "s": "https://developer.atlassian.com/platform/marketplace/pricing-payment-and-billing/",
    "from": [
      "gaps-markets-2026-12-23:mkt-appfire-1"
    ]
  },
  {
    "id": "mkt-appfire-2",
    "t": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A customer has run Jira Data Center since 2023. In June 2028 it asks to add 500 users to its Data Center license. What can it do?",
    "o": [
      "Nothing on Data Center: the last day for existing customers to buy licenses, apps and expansions was 2028-03-30, so growth means Cloud",
      "Add the users, because Data Center sales go on until end of life on 2029-03-28",
      "Nothing since 2026-03-30, when every Data Center sale ended",
      "Open a second Data Center site as a new customer and buy there"
    ],
    "a": [
      0
    ],
    "e": "Atlassian's timeline (2025-09-08): new customers could not buy Data Center from 2026-03-30; existing customers could buy new licenses, Marketplace apps and expansions until 2028-03-30; on 2029-03-28 the licenses expire and become read-only. Bitbucket Data Center is the exception.",
    "w": [
      "",
      "Sales end a year before end of life; 2029-03-28 is when licenses become read-only.",
      "2026-03-30 ended sales to new customers only; existing ones could buy until 2028-03-30.",
      "A new customer could not buy Data Center at all after 2026-03-30."
    ],
    "s": "https://www.atlassian.com/blog/developer/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps",
    "from": [
      "gaps-markets-2026-12-23:mkt-appfire-2"
    ]
  },
  {
    "id": "mkt-appfire-3",
    "t": "mkt-appfire",
    "topics": [
      "mkt-appfire"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A customer moves Jira from Data Center to Cloud with the Jira Cloud Migration Assistant. Its projects and issues arrive, but one Marketplace app's data is missing. What is the most likely reason?",
    "o": [
      "The app's vendor has not built an automated migration path, so the assistant cannot carry that app's data",
      "The assistant moves only users, never projects or issues",
      "Marketplace apps cannot run in Cloud",
      "App data moves only after the Data Center license becomes read-only"
    ],
    "a": [
      0
    ],
    "e": "Atlassian's page on what the assistant moves lists users and groups, projects, and issues with comments, attachments and history. For Marketplace apps, the vendor must provide an automated migration path; without one, the app's data is not moved.",
    "w": [
      "",
      "It moves projects and issues too, with comments, attachments and history.",
      "Thousands of apps run in Cloud; since 2025-09-17 new ones must be built on Forge.",
      "Read-only licenses mark the end of life in 2029, not a migration step."
    ],
    "s": "https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/",
    "from": [
      "gaps-markets-2026-12-23:mkt-appfire-3"
    ]
  },
  {
    "id": "mkt-imanage-1",
    "t": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why is a time-saving tool often hard to roll out across a US law firm?",
    "o": [
      "Most US law firms may not keep client files in a cloud service",
      "About 90% of legal dollars are still billed by the hour, so learning time earns nothing and saved hours can shrink the bill",
      "Law firms have no IT or knowledge management staff to support new tools",
      "E-signatures have no legal effect in US corporate deals, so lawyers must meet in person"
    ],
    "a": [
      1
    ],
    "e": "The Thomson Reuters Institute found that 90% of legal dollars still flow through hourly billing (report of 2026-01-07). Time a lawyer spends learning a tool is not billed, and faster work can mean fewer billed hours, so the case for a tool rests on fewer errors, speed and client service.",
    "w": [
      "Cloud use is common: 78% of iManage's customers run on its cloud (2026-05-20).",
      "",
      "Firms do have such teams, and their spending on technology and knowledge management rose 9.7% and 10.5% in 2025.",
      "The federal ESIGN Act of 2000 gives electronic signatures legal effect, and Closing Folders works with DocuSign and OneSpan."
    ],
    "s": "https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2026/01/2026-State-of-the-US-Legal-Market.pdf",
    "from": [
      "gaps-markets-2026-12-23:mkt-imanage-1"
    ]
  },
  {
    "id": "mkt-imanage-2",
    "t": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "On a deal's closing checklist, what is a condition precedent?",
    "o": [
      "A clause that lets each party sign a separate copy of the agreement",
      "Something that must happen, or be waived, before the parties must close, such as a board approval or a regulator's clearance",
      "The indexed set of final signed documents that the client gets after closing",
      "The page at the end of a document where one party signs"
    ],
    "a": [
      1
    ],
    "e": "Conditions precedent are what must be met or waived before closing: board and shareholder approvals, consents from other parties, regulatory approvals and similar items (closing checklist guide, 2026-08-06). The checklist tracks each one beside the documents and signers.",
    "w": [
      "That is a counterparts clause.",
      "",
      "That is the closing book, also called a closing set.",
      "That is a signature page; a signature packet bundles one signer's pages from every document."
    ],
    "s": "https://www.cogencyglobal.com/blog/tips-for-a-smooth-ma-closing-part-1",
    "from": [
      "gaps-markets-2026-12-23:mkt-imanage-2"
    ]
  },
  {
    "id": "mkt-imanage-3",
    "t": "mkt-imanage",
    "topics": [
      "mkt-imanage"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A lawyer joins a firm from the firm on the other side of a live deal. What must the new firm's document system support?",
    "o": [
      "Deleting the lawyer's old emails from the new firm's servers",
      "An ethical wall that keeps the lawyer out of that matter's files, applied everywhere the files live",
      "Nothing, because conflict rules apply only to partners",
      "Moving the matter's files to the client's own system for the rest of the deal"
    ],
    "a": [
      1
    ],
    "e": "Conflict rules can spread one lawyer's conflict to the whole firm unless the newcomer is screened from the matter in time (Rule 1.10, as the North Carolina State Bar explains it, 2021). iManage Security Policy Manager applies such walls at client or matter level and updates them as lateral hires arrive (product page, 2026); Intapp Walls competes here.",
    "w": [
      "The risk is access to the matter's files at the new firm, not the lawyer's old emails.",
      "",
      "The rules cover every lawyer, and one lawyer's conflict can bar the whole firm.",
      "The firm keeps the work and walls off the lawyer instead."
    ],
    "s": "https://imanage.com/products/security-policy-manager/",
    "from": [
      "gaps-markets-2026-12-23:mkt-imanage-3"
    ]
  },
  {
    "id": "mkt-lone-wolf-1",
    "t": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "An association gives Lone Wolf's forms software to its members as a member benefit. Who pays, and who decides the renewal?",
    "o": [
      "Each agent pays a monthly fee and decides alone whether to renew",
      "The association pays from its budget, funded by dues and MLS fees, and its staff and board decide, weighing the value members got",
      "NAR buys it for every association in the country, so local boards have no say",
      "The MLS system vendor bundles it free, so no one has to renew it"
    ],
    "a": [
      1
    ],
    "e": "With a member benefit the association pays so members use the tool at no extra cost: C.A.R. keeps Lone Wolf Transactions (zipForm Edition) as a benefit for all its members, and non-members can buy access (C.A.R. page, read 2026-12-23). The posting says each customer is judged by its own health and by the value it gives its members, and that renewals follow governance, budget cycles and formal reviews.",
    "w": [
      "Agents can buy their own copy, but with a member benefit the association pays and renews (C.A.R. page, read 2026-12-23).",
      "",
      "NAR does not buy forms software for local associations; each one signs its own deal, such as C.A.R.'s five-year contract (2025-10-01).",
      "MLS system makers leave it to each MLS to vet, choose and contract with providers (ICE's statement in a Lone Wolf release, 2026-03-30)."
    ],
    "s": "https://car.org/transactions/zipform/zf",
    "from": [
      "gaps-markets-2026-12-23:mkt-lone-wolf-1"
    ]
  },
  {
    "id": "mkt-lone-wolf-2",
    "t": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Which change took effect on 2024-08-17 under the NAR settlement?",
    "o": [
      "Commissions are now set by federal law at a fixed percentage",
      "MLSs may no longer show offers of pay to buyers' agents, and agents need a written agreement with a buyer before touring a home",
      "MLSs were closed, and listings now go straight to public portals",
      "Sellers must pay the buyer's agent in every sale"
    ],
    "a": [
      1
    ],
    "e": "NAR says that from 2024-08-17 offers of compensation may not appear on the MLS (they may still be made off it), and agents working with buyers need a written agreement before touring, with pay that is negotiable and not set by law (NAR settlement page, updated 2024-05-24).",
    "w": [
      "NAR says pay stays fully negotiable and is not set by law.",
      "",
      "MLSs still run; only the pay offers left them.",
      "Sellers may still offer to pay off the MLS, or give buyers concessions; nothing requires it."
    ],
    "s": "https://www.nar.realtor/the-facts/what-the-nar-settlement-means-for-home-buyers-and-sellers",
    "from": [
      "gaps-markets-2026-12-23:mkt-lone-wolf-2"
    ]
  },
  {
    "id": "mkt-lone-wolf-3",
    "t": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A seller wants a new listing kept off public websites for two weeks. What does NAR's 2025 MLS policy allow?",
    "o": [
      "Market it publicly on the brokerage's own website but never file it with the MLS",
      "Nothing, because NAR repealed the Clear Cooperation Policy in 2025",
      "File it with the MLS so other MLS members see it, but delay display on IDX and other websites for a period the MLS sets, with the seller's signed consent",
      "Publish it on the MLS with an offer of pay to the buyer's agent"
    ],
    "a": [
      2
    ],
    "e": "NAR's Multiple Listing Options for Sellers (2025-03-25, in place at MLSs by 2025-09-30) added delayed marketing exempt listings: filed with the MLS and seen by its participants, but kept off IDX and syndication for a period the MLS sets, after the seller signs a disclosure. The Clear Cooperation Policy still requires filing within one business day of public marketing.",
    "w": [
      "Public marketing triggers the Clear Cooperation Policy: the listing must reach the MLS within one business day.",
      "NAR kept the policy and added options next to it.",
      "",
      "Offers of pay to buyers' agents have been barred from the MLS since 2024-08-17."
    ],
    "s": "https://www.nar.realtor/press-releases/nar-introduces-new-mls-policy-to-expand-choice-for-consumers",
    "from": [
      "gaps-markets-2026-12-23:mkt-lone-wolf-3"
    ]
  },
  {
    "id": "mkt-lone-wolf-4",
    "t": "mkt-lone-wolf",
    "topics": [
      "mkt-lone-wolf"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "What is a comparative market analysis (CMA) in a home sale?",
    "o": [
      "A licensed appraiser's valuation, ordered by the buyer's lender",
      "A portal's automatic price estimate, made by a model",
      "An agent's report comparing a home with recent nearby sales and listings from the MLS, used to suggest a price",
      "The broker's report of commissions paid on closed sales"
    ],
    "a": [
      2
    ],
    "e": "Cloud CMA, for example, turns MLS data and comparable sales into a branded report with days on market, price per square foot and a suggested list price; Lone Wolf says 650,000 agents made more than 5.4 million reports in a year (vendor claim, read 2026-12-23).",
    "w": [
      "That is an appraisal: a licensed appraiser's opinion of value, usually for a lender.",
      "That is an automated estimate, which comes from a model, not from comparable sales an agent picks.",
      "",
      "That is a commission or production report, not a pricing tool."
    ],
    "s": "https://www.lwolf.com/engage/cma",
    "from": [
      "gaps-markets-2026-12-23:mkt-lone-wolf-4"
    ]
  },
  {
    "id": "mkt-penn-foster-1",
    "t": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A vet assistant at a hospital group wants to become a credentialed technician. In most states, which path fits?",
    "o": [
      "Pass the VTNE, and the AAVSB issues a national license",
      "Finish a CVTEA accredited program, pass the VTNE, then meet the state's rules for the credential",
      "Work two years in a clinic, and the title follows automatically",
      "Finish any online course, then use the title veterinary nurse"
    ],
    "a": [
      1
    ],
    "e": "The AAVSB owns and runs the VTNE but says it does not license or credential; most states and provinces require a passing score, and NAVTA's 2024 review found most jurisdictions also require an accredited program. The state then grants the credential and title, such as RVT, LVT or CVT.",
    "w": [
      "The AAVSB says it does not license or credential technicians; the state or province does.",
      "",
      "Most jurisdictions require an accredited program and the VTNE; a credential comes from applying to the state, not from time served.",
      "The program must be CVTEA accredited, and no state law adopting the veterinary nurse title was found (as of 2026-12)."
    ],
    "s": "https://www.aavsb.org/vtne-overview/",
    "from": [
      "gaps-markets-2026-12-23:mkt-penn-foster-1"
    ]
  },
  {
    "id": "mkt-penn-foster-2",
    "t": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In 2026 a hospital group pays $6,000 toward one employee's vet tech tuition under a written section 127 plan. What does section 127 do?",
    "o": [
      "It makes all $6,000 tax-free, because education benefits have no cap",
      "It makes nothing tax-free, because it covers only four-year college degrees",
      "It keeps up to $5,250 tax-free for the employee; the other $750 falls outside it",
      "It allows $10,500 tax-free if the employee used none of the benefit in 2025"
    ],
    "a": [
      2
    ],
    "e": "Section 127 excludes up to $5,250 a year of employer-paid education from the employee's income: tuition, fees, books, supplies and equipment, and since 2020 student loan payments, all within the same cap. Unused amounts do not carry forward. The cap is indexed for years after 2026 and is $5,400 for 2027 (IRS, 2026).",
    "w": [
      "The exclusion has a yearly cap: $5,250 in 2026.",
      "Section 127 covers undergraduate and graduate courses, and they need not be work-related.",
      "",
      "The limit is per calendar year, and unused amounts do not carry forward."
    ],
    "s": "https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs",
    "from": [
      "gaps-markets-2026-12-23:mkt-penn-foster-2"
    ]
  },
  {
    "id": "mkt-penn-foster-3",
    "t": "mkt-penn-foster",
    "topics": [
      "mkt-penn-foster"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A hospital group renews in three months. Its staff enrolled steadily, but few have finished. What best supports the renewal?",
    "o": [
      "The count of new enrollments alone",
      "Progress for its own learners: active learners by semester, externships done, completions so far and VTNE results, against the goals set at the start",
      "Penn Foster's company-wide count of about 78,000 completions in 2025",
      "The self-reported pay gains of learners at other employers"
    ],
    "a": [
      1
    ],
    "e": "A vet tech degree takes years (Penn Foster lists an average of 13 months for each of 4 semesters, read 2026-12-23), so a client may renew before most learners finish. Penn Foster offers partners progress data by learner or cohort, which shows whether the client's own investment is on track.",
    "w": [
      "Enrollments show interest, not results; the client pays for staff who progress, finish and pass.",
      "",
      "A company-wide total says nothing about this client's own learners.",
      "Self-reported figures from other employers are weak evidence for this client."
    ],
    "s": "https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree/for-organizations",
    "from": [
      "gaps-markets-2026-12-23:mkt-penn-foster-3"
    ]
  },
  {
    "id": "mkt-launchmetrics-1",
    "t": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A beauty client says its influencer platform reports a higher EMV for its show than Launchmetrics' MIV. What is the best first answer?",
    "o": [
      "One of the two tools must have a bug",
      "The two use different methods, so compare the brand with its rivals inside one method",
      "MIV is always lower because it leaves out social media",
      "Add the two numbers to get the full value"
    ],
    "a": [
      1
    ],
    "e": "Launchmetrics builds MIV from rate cards, advertising equivalents and social influence, weighted by source and content quality, across five voices; its guide says EMV focuses mainly on social engagement and varies by platform (2026-06-09). Different base values, voices, sources and dates explain a gap without any error.",
    "w": [
      "A gap between two methods is expected; it is not evidence of a bug.",
      "",
      "MIV counts social posts too, valued by account influence.",
      "The two overlap, so adding them counts the same posts twice."
    ],
    "s": "https://www.launchmetrics.com/resources/blog/what-is-miv",
    "from": [
      "gaps-markets-2026-12-23:mkt-launchmetrics-1"
    ]
  },
  {
    "id": "mkt-launchmetrics-2",
    "t": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A client's marketing head wants to tell the board that a show earned $12 million of revenue, because its MIV was $12 million. What should the CSM say?",
    "o": [
      "Agree, because MIV is revenue",
      "MIV is a media value for comparing brands, voices and seasons, not revenue; pair it with the client's own sales or traffic data",
      "Keep MIV out of board reports",
      "Double it to add organic reach"
    ],
    "a": [
      1
    ],
    "e": "AMEC's Barcelona Principles 3.0 (July 2020) state that AVEs are not the value of communication, and Launchmetrics' own guide says MIV's online base is rooted in AVE (2026-06-09). MIV is strongest as a benchmark against rivals, so label it as a media value and add the client's own outcomes.",
    "w": [
      "MIV values coverage; it is not money the brand received.",
      "",
      "MIV belongs in a board pack when it is labelled as a media value.",
      "There is no basis for doubling; MIV already values the posts it counts."
    ],
    "s": "https://amecorg.com/barcelona-principles-3-0-translations/",
    "from": [
      "gaps-markets-2026-12-23:mkt-launchmetrics-2"
    ]
  },
  {
    "id": "mkt-launchmetrics-3",
    "t": "mkt-launchmetrics",
    "topics": [
      "mkt-launchmetrics"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In February and March 2027, which collections do the New York, Milan and Paris womenswear weeks show?",
    "o": [
      "Spring/Summer 2027",
      "Fall/Winter 2027 (autumn/winter 2027 to 2028)",
      "Haute couture only",
      "Resort 2028"
    ],
    "a": [
      1
    ],
    "e": "CFDA lists New York Fashion Week Fall-Winter 2027 for February 9 to 16, 2027; CNMI lists Milan's women's Autumn/Winter 2027/2028 for February 23 to March 1; FHCM lists Paris womenswear Fall/Winter 2027-2028 for March 1 to 9. Spring/Summer 2027 was shown in September and October 2026.",
    "w": [
      "Spring/Summer 2027 was shown in September and October 2026.",
      "",
      "Paris haute couture has its own week, in January and July.",
      "Resort is a pre-collection; these official weeks list Fall/Winter."
    ],
    "s": "https://fhcm.paris/en/next-dates",
    "from": [
      "gaps-markets-2026-12-23:mkt-launchmetrics-3"
    ]
  }
]);
