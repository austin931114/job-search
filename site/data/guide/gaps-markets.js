// Market primers: one per employer the owner applied to whose market the site did not explain yet, ordered by tracker score,
// highest first. Each holds, in this order: the short answer (what the company sells, to whom, and how it makes money), key
// points, follow-up questions with one-line answers and traps, all More important; then a deep dive, tagged Less important, so
// that "Only More important" leaves the quick review. Every block names its part, as in data/guide/gaps-industries.js: short,
// points, followups, trap (one callout per trap) and deep. Each primer has its own quiz topic (its id), so "Quiz me on this"
// asks only about that employer. cards names the employer card files (career-data/interview-prep/<file>, the ids of
// data/cards.js plus .md) a primer is for, so that a plan for one job can add only that employer's primer. Each primer is the
// only text of its own subject, market-<employer>, in the group "The employer's market" of data/subjects.js.
// Written 2026-12-23. The evidence is research/53-gaps-markets-2026-12-23.md, with notes in research_notes/Employer market primers/.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "mkt-yipitdata",
    "title": "YipitData: alternative data for investors and brands",
    "roles": [
      "solutions",
      "analyst"
    ],
    "topics": [
      "mkt-yipitdata"
    ],
    "order": 10,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "yipitdata-solutions-engineering-analyst.md"
    ],
    "sub": "What YipitData sells, how card and receipt panels become sales estimates, who competes, and the MNPI check that funds run",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "YipitData sells alternative data: sales and market share estimates built from its own panels of millions of US shoppers' card transactions and receipts, plus business software spend. Hedge funds and other investors use it to read a company's quarter before it reports; brands and retailers such as Ulta Beauty use it to track market share. More than 650 customers buy it as yearly subscriptions (as of 2026-12).",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Market size:** investment managers spent about $2.8 billion on alternative data in 2025, up 17% (analyst estimate: Neudata, 2026-02-23). Brands' spending comes on top.",
          "**Competitors:** for funds, Bloomberg Second Measure (owned by Bloomberg), Consumer Edge (which closed its purchase of Earnest Analytics on 2025-04-28) and M Science (owned by Jefferies); for brands, the store sales data of NIQ and Circana (analyst view).",
          "**What changed:** buyers now pull data into AI tools, and YipitData offers AI agents and MCP servers beside its reports and feeds (as of 2026-12). In August 2026 Reuters reported a possible sale at $2.5 billion to $3 billion (press report); no deal was announced by 2026-12-23.",
          "**Its position:** it owns its card and receipt panels, covers 2,600+ public companies, and sells one data set to funds and brands alike (company site, read 2026-12-23)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You own your panels, sell to funds and brands alike, and this team's job is to make a prospect trust the numbers. I want work where proving a number is the product.",
          "**Who are our competitors?** Bloomberg Second Measure, Consumer Edge and M Science for funds; NIQ and Circana for brands. Your edge is owned receipt panels at item level across many retailers.",
          "**What would you improve?** From outside I can't judge much; I'd ask whether each corporate category has a ready coverage and backtest sheet, so a prospect's first doubt already has an answer.",
          "**How do you know a panel estimate is right?** Backtest it: line up past estimates with reported results on the company's own fiscal calendar, then study each miss."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying YipitData uses only email receipts. Its pages list card, email receipt and in-store receipt panels (read 2026-12-23).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating panel dollars as company sales. A panel sees a slice: measure growth on steady panelists, then scale it with past reported revenue.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Calling alternative data insider trading. SEC staff wrote that it does not necessarily contain MNPI (2022-04-26); the risk is data taken against a promise, which cost App Annie a $10 million SEC penalty (2021-09-14).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Comparing weeks across mismatched calendars. Many retailers use the 4-5-4 calendar, which adds a 53rd week every five or six years (fiscal 2023 was the latest), and Easter moves between quarters.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Vendors gather raw signals: card transactions, receipts that shoppers share through an app, business software spend, and web and app traffic. They match each messy merchant line to a company and brand, correct for panelists who join and leave, and publish growth, market share and customer counts. Buyers subscribe to reports, dashboards and feeds. YipitData's investor contract (June 2026) bills yearly in advance, keeps use inside the customer, and bars training AI models on the data.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Funds:** hedge funds want a company's numbers before earnings; quant funds want point-in-time history (the data as it stood on each past date) to test signals.",
          "**Corporations:** strategy, sales and category teams at brands and retailers; Ulta Beauty uses it for merchandising and assortment (2026-05-12).",
          "**How they buy:** a trial, then a yearly contract. A fund's compliance team clears the vendor first, often with a due diligence questionnaire. Renewal follows the track record."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Consumer panel:** the steady group of shoppers whose purchases a vendor can see, counted in monthly active users.",
          "**Coverage:** the share of a company's sales that the panel sees. Cash, channels the panel misses and panelists unlike typical shoppers all weaken it.",
          "**Scaling:** applying panel growth to the company's last reported results, then checking the fit over past quarters.",
          "**MNPI:** material non-public information, a fact a reasonable investor would care about that is not public. Trading on it in breach of a duty is insider trading."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Investment managers' alternative data spend",
              "About $2.8 billion, up 17%",
              "2025; analyst estimate (Neudata)"
            ],
            [
              "YipitData customers",
              "650+",
              "Company site, read 2026-12-23"
            ],
            [
              "Panels, monthly active users",
              "Card 10M+, in-store receipt 8M+, email receipt 3M+",
              "Company site, read 2026-12-23"
            ],
            [
              "Expected recurring revenue",
              "About $280 million, growing more than 30%",
              "2026; press report (Reuters, 2026-08-21)"
            ],
            [
              "Last named funding",
              "Up to $475 million, led by Carlyle",
              "2021-12; no newer round found"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The job is on the GTM (go-to-market) Data Validation team in the Corporate practice, which wins new brand and retailer accounts. When a prospect's own sales disagree with the panel, you find out why (coverage, retailer mix, calendar), show backtests, and scope what the data can support. That turns a trial into a yearly subscription. The subjects \"When two numbers disagree\" and \"Proof of concept, business case and questionnaires\" cover the method.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Name YipitData's three consumer panels and roughly how big each is.",
        "a": "Card transactions (10M+ monthly active users), in-store receipts (8M+) and email receipts (3M+), as its site showed on 2026-12-23."
      },
      {
        "q": "A prospect asks whether your data could be inside information. What do you say?",
        "a": "It is aggregated, de-identified data, and the contract says it holds no MNPI. SEC staff wrote in 2022 that alternative data does not necessarily contain MNPI, but funds must have policies for it, so their compliance teams check how it was sourced. App Annie (2021) shows what happens when a vendor breaks its promises."
      },
      {
        "q": "How does a panel number become a revenue estimate, and how do you check it?",
        "a": "Measure growth on a steady group of panelists, line it up with the company's fiscal calendar, apply it to past reported revenue, then backtest: compare past estimates with what the company later reported."
      }
    ],
    "sources": [
      {
        "title": "YipitData: Data sources (panel sizes), read 2026-12-23",
        "url": "https://ask.yipitdata.com/data-sources",
        "why": "Card, in-store receipt and email receipt panels, with monthly active users and merchants"
      },
      {
        "title": "YipitData: Public Investors, read 2026-12-23",
        "url": "https://www.yipitdata.com/public-investors",
        "why": "2,600+ public companies, 650+ customers, estimates calibrated against reported results, buyer types and delivery (AI agents, MCPs, feeds)"
      },
      {
        "title": "YipitData: Investor MSA, version V062026, updated June 2026",
        "url": "https://www.yipitdata.com/agreements/investor-msa-v062026",
        "why": "Fees due yearly in advance and non-refundable; warranty that products contain no MNPI; internal use only; no AI model training"
      },
      {
        "title": "YipitData: Company News (press page), read 2026-12-23",
        "url": "https://www.yipitdata.com/press",
        "why": "Ulta Beauty partnership (2026-05-12), board appointment (2026-04-13), Anthropic spend analysis (2026-10-27)"
      },
      {
        "title": "SEC: press release 2021-176, App Annie and its co-founder charged with securities fraud, 2021-09-14",
        "url": "https://www.sec.gov/newsroom/press-releases/2021-176",
        "why": "First SEC case against an alternative data provider; $10 million penalty"
      },
      {
        "title": "SEC Division of Examinations: Risk Alert, Investment Adviser MNPI Compliance Issues, 2022-04-26",
        "url": "https://www.sec.gov/files/code-ethics-risk-alert.pdf",
        "why": "The Section 204A duty; gaps in advisers' alternative data diligence; alternative data does not necessarily contain MNPI"
      },
      {
        "title": "National Retail Federation: 4-5-4 Calendar, read 2026-12-23",
        "url": "https://nrf.com/resources/4-5-4-calendar",
        "why": "The retail calendar; a 53rd week every five to six years, fiscal 2023 the latest named"
      },
      {
        "title": "Consumer Edge Completes Acquisition of Earnest Analytics (PR Newswire), 2025-04-28",
        "url": "https://www.prnewswire.com/news-releases/consumer-edge-completes-acquisition-of-earnest-analytics-302439201.html",
        "why": "Competitor consolidation in 2025"
      },
      {
        "title": "Neudata: AI adoption is rising, but alt-data vendor spend hasn't, 2026-02-23",
        "url": "https://www.neudata.co/press-release/ai-adoption-is-rising-but-alt-data-vendor-spend-hasn-t-neudata-report-finds",
        "why": "Analyst estimate: investment managers spent about $2.8 billion on alternative data in 2025, up 17%"
      },
      {
        "title": "Private Equity Wire: Carlyle-backed YipitData weighs sale at valuation of up to $3bn, 2026-08-21 (reporting Reuters)",
        "url": "https://privateequitywire.com/news/carlyle-backed-yipitdata-weighs-sale-at-valuation-of-up-to-3bn",
        "why": "Press report: sale explored with Goldman Sachs; about $280 million of expected recurring revenue; Carlyle's December 2021 investment"
      }
    ]
  },
  {
    "id": "mkt-micron",
    "title": "Micron: the memory chip market (DRAM, NAND and HBM)",
    "roles": [
      "data-ai",
      "dc-capacity"
    ],
    "topics": [
      "mkt-micron"
    ],
    "order": 20,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "micron-ai-product-engineer.md",
      "micron-industrial-engineer-new-college-grad.md"
    ],
    "sub": "What DRAM, NAND and HBM are, who makes them, why memory prices swing, and where Micron stands in December 2026.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Micron makes memory chips. DRAM is the fast working memory in servers, phones and cars, NAND flash stores data, and HBM is stacked DRAM that sits beside AI chips. It sells to cloud companies, device makers and carmakers, mostly on negotiated contracts, so revenue is bits sold times price per bit. AI demand pushed prices so high that revenue in fiscal 2026, to September 3, 2026, was $133 billion, over three times the year before.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Size:** DRAM and NAND are about a $1 trillion industry in calendar 2026, over half of all chip sales (Micron estimate, 2026-12-17). Micron's fiscal 2026 revenue was about 76% DRAM and 24% NAND.",
          "**Makers:** DRAM: Samsung 37.8%, SK hynix 28.7%, Micron 20.6%. NAND: Samsung 27.9%, SK hynix with Solidigm, Kioxia 15%, Micron 14.5%, Sandisk 11.0% (third quarter of 2026, analyst estimate, TrendForce). HBM: SK hynix 46%, Samsung 31%, Micron 22% of 2026 shipments (analyst estimate, Counterpoint).",
          "**The swing:** in the fiscal 2023 glut, Micron's revenue halved to $15.5 billion, with a $5.8 billion loss. In fiscal 2026, prices rose about 180% for DRAM and 200% for NAND, while bit shipments grew only in the mid-20s percent (10-K).",
          "**Changes:** business units by customer since 2025; Crucial consumer products ended in February 2026; multi-year take-or-pay agreements with big customers; HBM4 bit shipments set to pass HBM3E in early 2027.",
          "**US build-out:** over $250 billion planned through 2035 (2026-07-09), with up to $6.4 billion of CHIPS Act grants: Idaho wafers from mid-2027, New York from 2030, HBM packaging in Marcy, New York from about 2031."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Demand exceeds supply through 2028, Micron says. For the AI job, AI tools that help finance, supply chain and sales plan faster pay back fast; for the fab job, every hour cut from cycle time at Manassas is more memory sold.",
          "**Who are our competitors?** Samsung and SK hynix in DRAM and HBM; Kioxia, Sandisk and Solidigm in NAND; and China's CXMT and YMTC, growing with state support (Micron's 10-K).",
          "**What would you improve?** After learning the tools: link supply plans to customer agreements, so a fab slip shows at once which commitments are at risk.",
          "**How long will the shortage last?** Micron sees tight supply through 2028; TrendForce (analyst estimate, 2026-11-27) sees DRAM contract price rises narrowing in 2027 and a risk of declines from 2028. Plan for both."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling Micron a chip designer or a foundry like Nvidia or TSMC. It makes its own memory and storage, and GPU makers buy its HBM.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating today's prices as permanent. High prices bring new fabs, whose supply lands as demand cools; yearly price changes ranged from about +200% to about -50% over five fiscal years (10-K).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Reading a fall in spot prices as a fall in Micron's prices. Big buyers pay contract prices, often under multi-year agreements with price floors and ceilings.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: DRAM, NAND and HBM in plain words",
        "table": {
          "head": [
            "Chip",
            "What it does",
            "Where it goes"
          ],
          "rows": [
            [
              "DRAM",
              "Fast working memory; it forgets when the power goes off",
              "Servers, PCs, phones (low-power LPDDR), cars"
            ],
            [
              "NAND flash",
              "Slower, cheaper storage that keeps data; cells stacked in layers (276 in Micron's G9)",
              "SSDs, phones, memory cards"
            ],
            [
              "HBM",
              "DRAM dies stacked beside the processor, with a very wide connection",
              "AI accelerators such as Nvidia's GPUs"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Memory makers sell bits, so revenue is **bit shipments** times price per bit. Big buyers agree a **contract price** with each maker for a month or a quarter, or lock volumes for years under take-or-pay agreements with price floors and ceilings. Brokers trade small lots daily at the **spot price**, which usually moves first. About half of Micron's revenue comes from its ten largest customers (10-K). Fabs take years, so supply reacts late: high prices make every maker build, and the output lands as demand cools. For why memory is scarce in 2026, see Cloud, data centers and chips.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "table": {
          "head": [
            "Business unit",
            "Who buys",
            "Fiscal 2026 revenue"
          ],
          "rows": [
            [
              "Cloud Memory",
              "The largest clouds; HBM for all data centers",
              "$43.1 billion"
            ],
            [
              "Core Data Center",
              "Server makers, enterprises, smaller clouds; data center SSDs",
              "$37.6 billion"
            ],
            [
              "Mobile and Client",
              "Phone and PC makers",
              "$36.6 billion"
            ],
            [
              "Automotive and Embedded",
              "Carmakers, industrial and consumer device makers",
              "$15.9 billion"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Revenue, fiscal 2026",
              "$133.2 billion (fiscal 2025: $37.4 billion)",
              "Year to 2026-09-03, 10-K"
            ],
            [
              "Revenue, fiscal 2023 (the glut)",
              "$15.5 billion, with a $5.8 billion loss",
              "Year to 2023-08-31, Micron"
            ],
            [
              "Revenue guidance, fiscal Q2 2027 (to early March)",
              "$68 billion, plus or minus $1.5 billion",
              "2026-12-17, Micron"
            ],
            [
              "HBM market, calendar 2027",
              "Near $200 billion, about 3 times 2026",
              "2026-12-17, Micron estimate"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The AI Product Engineer builds AI tools for finance, supply chain and sales in IT's Business Function team. With supply sold years ahead, better planning protects revenue, and Micron says its AI spending paid back over 10 times in fiscal 2026. The industrial engineer works on scheduling at the Manassas fab, which began 1-alpha DDR4 production in 2026 and adds Apple's LPDDR5X in 2028. Shorter cycle time there (see Semiconductor fab basics) means more wafers sold while prices are high.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Say in one sentence each what DRAM, NAND and HBM are, and where each goes.",
        "a": "DRAM is fast working memory that forgets without power (servers, PCs, phones, cars). NAND flash keeps data without power (SSDs, phones). HBM is DRAM stacked beside an AI chip for speed (AI accelerators)."
      },
      {
        "q": "Who are Micron's rivals in DRAM and NAND, and about what share does Micron have?",
        "a": "DRAM: Samsung about 38% and SK hynix about 29%, Micron about 21% (TrendForce, third quarter of 2026). NAND: Samsung, SK hynix with Solidigm, Kioxia and Sandisk; Micron about 14.5%. China's CXMT and YMTC are growing."
      },
      {
        "q": "Why might memory prices turn down, and when?",
        "a": "High prices bring new fabs: Micron's first Idaho wafers come in mid-2027, and other makers add capacity too. TrendForce (2026-11-27) expects DRAM contract price rises to narrow through 2027 and risk falling from 2028, sooner if server demand slows."
      }
    ],
    "sources": [
      {
        "title": "Micron: fiscal Q1 2027 earnings call prepared remarks, December 17, 2026",
        "url": "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf",
        "why": "Industry size, outlook to 2028, HBM and HBM4 status, customer agreements, US fab timing, business unit results, AI payback"
      },
      {
        "title": "Micron: Form 10-K for fiscal 2026 (year to September 3, 2026), filed October 9, 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
        "why": "Business units and their fiscal 2026 revenue, DRAM and NAND revenue and price changes, competitors, price swings, top ten customers, CHIPS grants and tax credit"
      },
      {
        "title": "Micron: results for the fourth quarter and full year of fiscal 2023, September 27, 2023 (Form 8-K, Exhibit 99.1)",
        "url": "https://www.sec.gov/Archives/edgar/data/723125/000072312523000051/a2023q4ex991-pressrelease.htm",
        "why": "Revenue fell to $15.54 billion with a $5.83 billion loss in the last glut"
      },
      {
        "title": "Micron: business unit reorganization, April 17, 2025",
        "url": "https://investors.micron.com/news/press-release/2025/Micron-Announces-Business-Unit-Reorganization-to-Capitalize-on-AI-Growth-Across-All-Market-Segments-04-17-2025/default.aspx",
        "why": "The four business units by customer, reported from fiscal Q4 2025"
      },
      {
        "title": "Micron: exit from the Crucial consumer business, December 3, 2025",
        "url": "https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx",
        "why": "The reason, and shipments until the end of February 2026"
      },
      {
        "title": "Micron: accelerates U.S. investments and pours first concrete at its New York fab, July 9, 2026",
        "url": "https://investors.micron.com/news/press-release/2026/Micron-Accelerates-U-S--Investments-Pours-First-Concrete-at-New-York-Fab/default.aspx",
        "why": "More than $250 billion in the US through 2035, 1-alpha DDR4 in Virginia, Idaho and New York plans"
      },
      {
        "title": "TrendForce: global DRAM industry revenue rises 24.5% in 3Q26, December 1, 2026",
        "url": "https://www.trendforce.com/presscenter/news/20261201-13333.html",
        "why": "DRAM revenue shares by maker (analyst estimate)"
      },
      {
        "title": "TrendForce: top five NAND flash suppliers' revenue rose 25.2% in 3Q26, December 2, 2026",
        "url": "https://www.trendforce.com/presscenter/news/20261202-13336.html",
        "why": "NAND revenue shares by maker (analyst estimate)"
      },
      {
        "title": "TrendForce: risk of DRAM contract price declines in 2028, November 27, 2026",
        "url": "https://trendforce.com/presscenter/news/20261127-13327.html",
        "why": "Contract price outlook for 2027 and 2028 (analyst estimate)"
      },
      {
        "title": "Counterpoint Research: HBM shipment shares for 2026 and 2027, December 21, 2026",
        "url": "https://counterpointresearch.com/en/insights/hbm-2027-samsung-shipment-share-lead",
        "why": "HBM shipment shares by maker (analyst estimate)"
      }
    ]
  },
  {
    "id": "mkt-freestar",
    "title": "Freestar: managed ad revenue for publishers",
    "roles": [
      "support",
      "analyst"
    ],
    "topics": [
      "mkt-freestar"
    ],
    "order": 30,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "freestar-data-support-engineer.md"
    ],
    "sub": "The publisher monetization market: who competes, how the revenue share works, how the money moves at month end, and what changed in 2025 and 2026.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Freestar sells ad space for over 1,000 websites and apps, such as Fortune and the Boston Globe. Its header bidding code asks Google, Amazon and other buyers to bid on each ad slot at once, and its yield team tunes the prices. Freestar keeps a share of the ad revenue and sends each publisher one payment for all of it. Stagwell, an agency holding company, bought it in October 2026.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market:** publishers without a large ad operations team hand their ad space to a monetization partner, which runs the auctions for a share of the revenue. No public count sizes this niche. Freestar usually wants 1,000,000 pageviews a month (read 2026-12-23).",
          "**Competitors:** Raptive, Mediavine, Ezoic, Playwire, Publift and Venatus, plus publishers' own header bidding setups. Mediavine publishes its split: 75% to the publisher, rising to 90% for the largest sites (sites launched from 2026).",
          "**What changed:** AI answers in search send fewer visitors. Pew found clicks on a result in 8% of Google visits with an AI summary, against 15% without (March 2025 data). In July 2026 PubMatic dropped its header bidding code for websites and recommended Playwire to its roughly 250 users (press report).",
          "**Freestar's position:** over $1 billion of revenue driven for publishers in ten years (Stagwell, 2026-10-26). Stagwell paid $50.0 million, plus up to $60.0 million more on earnings targets (its quarterly filing, October 2026). Freestar's own revenue and split are not public."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Your posting has this team support month-end revenue share, payout and invoice reconciliation with Finance. One on-time payment from all buyers works only if every partner's number is traced, and that is the work I want.",
          "**Who are our competitors?** Raptive, Mediavine, Ezoic, Playwire, Publift and Venatus, and big publishers' own header bidding setups.",
          "**What would you improve?** I would ask first. If publishers see only the daily estimate and the payment, a monthly bridge by partner, from estimate to payout, could cut payout tickets.",
          "**What does the Stagwell deal change?** All staff and leaders stayed (press report). Stagwell plans to route Freestar's inventory through its AI Media Machine, its AI media buying system, and Future B2B (closing in early 2027) adds properties."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating the daily dashboard as the payout. Google's daily figures are estimates until month end, when it takes out invalid traffic (bot clicks and impressions).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting Freestar's split. It is not public, so speak of a share of the revenue.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Judging a partner by its share alone. A higher share of a lower page RPM (revenue per 1,000 pageviews) can pay less.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying AI search killed ad revenue. Clicks fell, but revenue also depends on price and direct visitors.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Each day, the buyers that won impressions (Google, Amazon and SSPs, the sell-side exchanges) report estimated revenue after their own fees. At month end each fixes its final number: invalid traffic comes out, currency is converted at its own rates, and the amount is invoiced and paid on its own terms, often weeks later. Freestar checks each payment against its logs and the partner's report, keeps its share, and pays the publisher one sum on fixed terms, such as Mediavine's Net 65 (65 days after the month ends). It pays publishers on time even when a partner is late, and a partner's report during the month is not always what arrives (Freestar, 2026-07-23). Numbers break on time zones, date ranges, currency, unmapped sites and late deductions. How one ad is sold is in \"Ad tech: the auction, the impression and two counts that disagree\", the fees in \"Ad tech: fees, privacy signals and the Google case\", and the method for a gap in \"When two numbers disagree\".",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Who uses it:** news, gaming and utility sites, such as Boston Globe Media, Fortune Media, Legacy and Enthusiast Gaming.",
          "**Who signs:** the publisher's revenue or ad operations lead, or the site owner.",
          "**How they buy:** Fully Managed, or Flex, where the publisher's own team plugs its demand partners into Freestar's code.",
          "**Why they stay:** a good page RPM, and payments that arrive on time and match the reports."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Stagwell's price",
              "$50.0 million, plus up to $60.0 million on targets",
              "2026-10-23; Stagwell 10-Q"
            ],
            [
              "Revenue Freestar drove for publishers",
              "Over $1 billion in ten years",
              "2026-10-26; Stagwell release"
            ],
            [
              "Mediavine's share to the publisher",
              "75% to 90%; paid Net 65",
              "Read 2026-12-23; Mediavine help center"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "Data Support Engineering explains how revenue numbers are produced, reported and reconciled, for Finance, Yield, Demand, Customer Success and Engineering. At month end it supports revenue share, payout and invoice reconciliation, tracing a partner's figure through Airflow and BigQuery to the payout. Payouts that match the reports keep publishers, and each dollar explained protects Freestar's share too.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Walk through one month of money for a Freestar publisher.",
        "a": "Buyers report daily estimates after their fees. At month end each finalizes its number, takes out invalid traffic, converts currency and pays on its own terms. Freestar checks each payment against its data and the partner's report, keeps its share and sends the publisher one payment."
      },
      {
        "q": "Name four competitors and one change in the market in 2025 or 2026.",
        "a": "Raptive, Mediavine, Ezoic and Playwire (also Publift and Venatus). AI summaries cut clicks to publishers (Pew: 8% against 15% of visits), and PubMatic sent its wrapper publishers to Playwire in July 2026."
      },
      {
        "q": "What did Stagwell pay for Freestar, and what does it plan?",
        "a": "$50.0 million, plus up to $60.0 million if earnings targets are met. It plans to route Freestar's inventory through its AI Media Machine, and its Future B2B deal, expected to close in early 2027, adds properties for Freestar to sell."
      }
    ],
    "sources": [
      {
        "title": "Stagwell Inc., Form 10-Q for the quarter ended September 30, 2026 (SEC), note 1, Recent Development",
        "url": "https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm",
        "why": "The Freestar purchase on October 23, 2026: $50.0 million in shares and cash, plus up to $60.0 million in contingent payments."
      },
      {
        "title": "Stagwell (STGW) Acquires Freestar, Leading Publisher Advertising Services Company (ACCESSWIRE release, October 26, 2026, Finviz copy)",
        "url": "https://finviz.com/news/407854/stagwell-stgw-acquires-freestar-leading-publisher-advertising-services-company",
        "why": "Over $1 billion of revenue driven for publishers in ten years, named clients, pubOS, and the AI Media Machine plan."
      },
      {
        "title": "Stagwell (STGW) to Acquire Future B2B, the Business-to-Business Media and Marketing Division of Future PLC (release, December 3, 2026)",
        "url": "https://www.webdisclosure.com/press-release/stagwell-stgw-to-acquire-future-b2b-the-business-to-business-media-and-marketing-division-of-future-plc-F2K7BHNY1aH",
        "why": "Freestar helps over 1,000 properties; the Future B2B deal lets Freestar market a larger portfolio."
      },
      {
        "title": "Freestar: Contact Us",
        "url": "https://freestar.com/contact/",
        "why": "One payment to the publisher from all demand sources, the usual minimum of 1,000,000 pageviews a month, Fully Managed and Flex."
      },
      {
        "title": "Freestar: Beyond the Auction, How Freestar Protects Your Revenue So You Can Focus on Content (July 23, 2026)",
        "url": "https://freestar.com/beyond-the-auction-how-freestar-protects-your-revenue-so-you-can-focus-on-content/",
        "why": "Freestar chases late partner payments, pays publishers on time, and compares partner reports with what is actually paid."
      },
      {
        "title": "Google Ad Manager Help: Estimated vs finalized earnings",
        "url": "https://support.google.com/admanager/answer/12958957?hl=en",
        "why": "Estimated earnings are finalized at month end, after adjustment for invalid clicks or impressions, which are refunded to advertisers."
      },
      {
        "title": "Mediavine Help: Revenue share",
        "url": "https://help.mediavine.com/revenue-share",
        "why": "Flat shares by program for sites launched after January 1, 2026: 75% under $100,000 a year up to 90% at $500,000 or more."
      },
      {
        "title": "Mediavine Help: When am I getting paid?",
        "url": "https://help.mediavine.com/when-am-i-getting-paid-0",
        "why": "Net 65: payment 65 days after the end of the month the money was earned."
      },
      {
        "title": "Pew Research Center: Google users are less likely to click on links when an AI summary appears in the results (July 22, 2025)",
        "url": "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
        "why": "Clicks on a result in 8% of visits with an AI summary against 15% without, from March 2025 browsing data of 900 US adults."
      },
      {
        "title": "AdExchanger: Why PubMatic Ditched Its Prebid Web Wrapper, But Never Its SDK (July 27, 2026)",
        "url": "https://adexchanger.com/mobile/why-pubmatic-ditched-its-prebid-web-wrapper-but-never-its-sdk",
        "why": "Press report: PubMatic shelved OpenWrap Web in July 2026, used by about 250 publishers, and recommended Playwire."
      }
    ]
  },
  {
    "id": "mkt-kin",
    "title": "Kin Insurance: home insurance sold direct in disaster-prone states",
    "roles": [
      "analyst"
    ],
    "topics": [
      "mkt-kin"
    ],
    "order": 40,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "kin-insurance-revenue-operations-analyst-ai-agents.md"
    ],
    "sub": "The home insurance market where hurricanes and wildfires set the price: how Kin's exchanges and fees work, who competes, what reinsurance did in 2025 and 2026, and the funnel from quote to renewal.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Kin sells home insurance online and by phone, straight to homeowners, in 14 states where hurricanes, wildfires and storms make cover hard to find. The policies sit in reciprocal exchanges, insurers owned by their policyholders, and Kin runs them for fees on the premium. In Q3 2026 Kin's revenue was $63.7 million, the yearly premium of its exchanges' active policies was $740.5 million, and new policy sales rose 53%.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market.** Home insurance where disasters set the price. Kin's 14 states hold half of the US market by its own count (2026-11-10). Florida has recovered since its 2022 legal reforms: Citizens, the state-backed insurer of last resort, fell from 1,036,913 policies (2024-10-31) to 196,179 (2026-11-30) as private insurers took them over.",
          "**How Kin earns.** The exchanges collect the premium, pay claims and buy reinsurance (insurance for insurers). Kin manages them as attorney-in-fact: for its Arizona exchange the fee is capped at 17% of earned premium for sales and underwriting plus 5% for claims (June 2025 agreement).",
          "**The engine.** Kin sells direct, with no independent agents or commissions. 91% of customers renew when offered, and renewals earned a 50% margin in Q3 2026, which Kin spent on record new sales, leaving a $3.7 million adjusted EBITDA loss (profit before interest, tax and noncash costs). Cross-sell adds auto insurance (Florida and Texas from January 2026, Colorado from November) and home equity lines.",
          "**What changed.** At June 1, 2026 the broker Guy Carpenter saw Florida reinsurance prices fall 15% to 20%, risk-adjusted, and Kin says its exchanges paid 25% less per dollar of cover. Kin cut South Florida rates by over 20% (2026-09-14) and opened its quotes to AI shopping agents in late 2026. It is private, with no public IPO filing at the SEC (checked 2026-12-23)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You sell direct, so the path from quote to policy to renewal is your own data, and AI agents now sit in it. The posting asks me to keep those agents healthy and measurable, which is the funnel work I want.",
          "**Who are our competitors?** Florida insurers such as Universal, HCI, Heritage, American Integrity and Slide, Citizens as the last resort, national carriers, and insurtechs such as Hippo and Lemonade. Slide wrote $506.6 million of premium in Q3 2026, helped by 47,718 policies taken from Citizens in 2026 with no upfront sales cost (its quarterly filing).",
          "**What would you improve?** After asking how the team measures today, I would build one funnel by channel (web, phone, AI agent, cross-sell) from quote to bound policy to first renewal, with cost per policy beside it, so a prompt test is judged by policies bound, not only by call scores."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Don't quote a bind rate for Kin. It publishes growth rates, the 91% renewal rate and a $2,303 average premium on new home policies (Q3 2026), not funnel rates. And don't call its $63.7 million of revenue premium: the premium belongs to the exchanges.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Don't read a rising loss ratio (claims divided by premium) as failure: Kin's exchanges ran 25.3% through September 30, 2026, partly because Kin grows where reinsurance costs less.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A home insurer files its rates with each state and buys reinsurance so one hurricane cannot sink it. Its price is often quoted as rate on line, the premium divided by the cover bought: Citizens paid 11.95% in 2025 and 8.46% in 2026 (press report). In a reciprocal exchange the policyholders, called subscribers, insure one another, and the attorney-in-fact runs sales, underwriting, claims and reinsurance for a fee. Profit or loss stays in the exchange as surplus owned by the policyholders, who may also pay a surplus contribution (up to 10% of premium at the Arizona exchange) that Kin does not earn. Kin's revenue is the fees, home loan income and commissions on policies placed with other insurers. The exchanges' result is judged by the combined ratio, explained in \"Fintech: payments, lending, identity and insurance\".",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the funnel from quote to renewal",
        "table": {
          "head": [
            "Metric",
            "How to count it",
            "Kin's public figure"
          ],
          "rows": [
            [
              "Quote rate",
              "Shoppers who get a price, divided by those who start, per channel",
              "Not public"
            ],
            [
              "Bind rate",
              "Quotes that become bound policies (cover confirmed) in a set window, divided by quotes",
              "Not public"
            ],
            [
              "Cost per policy",
              "Spend to win new policies (Kin's Growth Expense), divided by new policies",
              "Growth Expense $44.1 million, Q3 2026"
            ],
            [
              "Premium per policy",
              "New written premium divided by new policies",
              "$2,303 on new home policies, Q3 2026"
            ],
            [
              "Renewal rate",
              "Policies renewed divided by policies offered renewal",
              "91%, Q3 2026"
            ],
            [
              "Attachment rate",
              "Home customers who add auto or a home loan, divided by home customers",
              "About 10% a few months after launch (2026-02-23)"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The posting puts this seat in Revenue Operations, keeping the AI agents behind sales and cross-sell healthy: QA, agent health dashboards, and A/B tests of models, prompts or workflows with clean test and control environments. The agents work at quote and bind, where Growth Revenue (fees on first-term premium) starts, and at cross-sell to existing customers. For the methods, see \"Agents that act, and their limits\", \"Does the AI work? Test sets and graders\" and \"Statistics and experiments\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does Kin earn money if the exchanges hold the premium?",
        "a": "It manages the exchanges as attorney-in-fact for fees, capped at 17% of earned premium for sales and underwriting plus 5% for claims in the Arizona exchange's June 2025 agreement. It also earns home loan income and commissions. The exchanges pay claims and buy reinsurance, and their profit belongs to the policyholders."
      },
      {
        "q": "What happened to reinsurance prices at June 1, 2026, and why does it matter to sales?",
        "a": "Guy Carpenter saw Florida prices fall 15% to 20%, risk-adjusted, and Kin says its exchanges paid 25% less per dollar of cover. Cheaper cover lets the exchanges file lower rates, such as Kin's South Florida cut of more than 20%, which helps quotes turn into policies."
      },
      {
        "q": "Define bind rate and renewal rate, and give Kin's public figure for one.",
        "a": "Bind rate: quotes that become policies within a set window, divided by quotes. Renewal rate: policies renewed divided by policies offered renewal; Kin's was 91% in Q3 2026. Kin does not publish its bind rate."
      }
    ],
    "sources": [
      {
        "title": "Kin Insurance, Kin Sells More Policies Than in Any Quarter in Its History as Renewal Business Delivers 50% Margin (Q3 2026 results), November 10, 2026",
        "url": "https://www.kin.com/news/kin-q3-2026-record-policy-sales/",
        "why": "Revenue $63.7 million, premium in force $740.5 million, new policy sales up 53%, 91% renewal, the 50% renewal margin, Growth Expense, the $2,303 average premium, the 25.3% loss ratio, 14 states, and how Kin earns fees without holding the risk."
      },
      {
        "title": "Kin Interinsurance Nexus Exchange, Summary of Subscriber's Agreement and Power of Attorney (KIN NEX SUB 06 25)",
        "url": "https://6rvxtlhl.media.zestyio.com/Nexus-Subscribers-Agreement-6.25.pdf",
        "why": "The Arizona exchange, its attorney-in-fact (a Kin subsidiary), the fee caps of 17% and 5% of gross earned premium, and surplus contributions of up to 10%."
      },
      {
        "title": "Kin Insurance, FY 2025 revenue climbs 29% to $201.6 million, February 23, 2026",
        "url": "https://www.kin.com/news/kin-fy-2025-revenue-climbs/",
        "why": "About 10% attachment for auto and home financing a few months after launch, by the CEO's account."
      },
      {
        "title": "Kin Insurance, newsroom list of releases, read December 23, 2026",
        "url": "https://www.kin.com/news/",
        "why": "Dated launches: auto insurance in Florida and Texas (January 26, 2026) and Colorado (November 12, 2026), home equity lending, the South Florida rate cut (September 14, 2026), and AI shopping agents (September to November 2026)."
      },
      {
        "title": "Kin Insurance, Kin reciprocals cut reinsurance cost by 25%, June 30, 2026",
        "url": "https://www.kin.com/news/kin-cuts-reinsurance-costs-25-percent/",
        "why": "The June 1, 2026 to May 31, 2027 program: more than $1.9 billion of catastrophe cover at 25% less per dollar of protection."
      },
      {
        "title": "Guy Carpenter, Legal reforms, improved loss performance, and disciplined underwriting drive better June 1 reinsurance renewal outcomes for cedents, May 28, 2026",
        "url": "https://www.guycarp.com/company/news-and-events/news/press-releases/June-1-reinsurance-renewal-outcomes-for-cedents.html",
        "why": "Broker report: Florida risk-adjusted catastrophe reinsurance pricing down 15% to 20% at June 1, 2026."
      },
      {
        "title": "Insurance Business, Property-cat rates fall up to 25% as reinsurance capital hits record high, June 26, 2026 (press report)",
        "url": "https://www.insurancebusinessmag.com/reinsurance/news/breaking-news/propertycat-rates-fall-up-to-25-as-reinsurance-capital-hits-record-high-580411.aspx",
        "why": "Citizens Property Insurance's net rate on line: 11.95% in 2025 and 8.46% in 2026."
      },
      {
        "title": "Citizens Property Insurance Corporation, Policies in Force, read December 23, 2026",
        "url": "https://www.citizensfla.com/policies-in-force",
        "why": "Monthly policy counts: 1,036,913 at October 31, 2024 and 196,179 at November 30, 2026."
      },
      {
        "title": "Slide Insurance Holdings, Form 10-Q for the quarter ended September 30, 2026 (SEC)",
        "url": "https://www.sec.gov/Archives/edgar/data/1886428/000119312526437802/slde-20260930.htm",
        "why": "A competitor: $506.6 million of gross premiums written in Q3 2026, the Citizens takeout program, and 47,718 policies assumed in 2026."
      },
      {
        "title": "SEC EDGAR, filing list for Kin Insurance, Inc. (CIK 0001708354), read December 23, 2026",
        "url": "https://data.sec.gov/submissions/CIK0001708354.json",
        "why": "Only private offering notices (Form D), the newest dated January 31, 2024; no IPO registration."
      }
    ]
  },
  {
    "id": "mkt-torc",
    "title": "Torc Robotics: self-driving trucks for long-haul freight",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-torc"
    ],
    "order": 50,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "torc-robotics-application-integration-engineer-1.md"
    ],
    "sub": "Level 4 trucks, hub-to-hub lanes, who already runs empty cabs in December 2026, the rules, and why carriers want it.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Torc, part of Daimler Truck, builds Level 4 software that drives a Freightliner truck on set highways with no one in the cab. Freight carriers would use it hub to hub: people drive the first and last miles, and the self-driving truck runs the long middle, from Torc's first hub on Interstate 35 in Fort Worth, Texas. Paid freight is planned from 2027, and in 2023 Daimler set a goal of over 3 billion euros of revenue from it in 2030.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Why trucking wants it:** trucks carry 72.7% of US freight by weight (2024, ATA, industry body) and cost $2.336 a mile to run (2025, ATRI, industry body), but a person may drive only 11 hours in a 14-hour window (FMCSA rule). Aurora says its driverless trucks run over 225,000 miles a year, more than double a normal truck (company claim, 2026-09-23).",
          "**Who runs driverless now:** Aurora, in Texas since May 2025, after closing its safety case (the evidence-backed argument that a truck is safe without a driver); it counts over 500,000 driverless miles (2026-09-23). Kodiak, in the Permian oil fields since December 2024 and from Dallas to Houston since 2026-12-05. Plus, Waabi and Volvo still carry a person aboard (press report, 2026-12-14).",
          "**Torc:** its first hub opened on 2025-05-13 in Fort Worth, on Interstate 35 toward Laredo. The plan: driver-out, with no one aboard, on public roads before the end of 2026, then paid freight in 2027 (press report, 2026-09-30). No report that it happened was found by 2026-12-23.",
          "**Rules:** mostly state rules. Texas requires a state authorization and a first responder plan (law in effect 2025-09-01); California opened a permit path for heavy trucks in April 2026 (press report). FMCSA allows cab-mounted warning beacons in place of hand-placed triangles under a five-year exemption (reported 2026-10-28).",
          "**Money:** Aurora and Kodiak sell driver as a service: the carrier owns the truck and pays for the driving software, for example per mile. Daimler has not said publicly how it will charge; in 2023 Torc planned to own the first lane's trucks and hubs, with customers owning trucks later (press report, 2023-11-16)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Torc belongs to a truck maker, so its software goes into a Freightliner Cascadia built for driverless use, with backup steering and braking. I want to build the integrations that keep people, access and money in step as it nears paid freight.",
          "**Who are our competitors?** Aurora, driverless since May 2025; Kodiak; Plus, which supplies Traton, Iveco and Hyundai; Waabi with Volvo; Bot Auto; and Gatik on shorter middle-mile routes.",
          "**What would you improve?** I cannot judge the driving from outside. In my area: make access follow the HR system automatically into every tool, since each hire, vendor and partner adds accounts.",
          "**When will Torc go driverless?** Planned: public roads before the end of 2026, a few trucks with paid freight in 2027 and scale from 2028, all tied by Daimler's CEO to the driver-out test working (press report, 2026-09-30)."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying Torc already hauls driverless freight. In mid-December 2026 its trucks on public roads still carried a safety driver (press report).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying self-driving trucks replace all drivers. In the hub model, people still drive the first and last miles.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing up Level 3 and Level 4. Level 3 needs a person ready to take over; Level 4 handles everything inside its operating area, so the cab can be empty.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A shipper pays a carrier to move a trailer, and the carrier pays the driver, fuel and truck. With Level 4, the carrier runs a self-driving truck between hubs beside the interstate and pays the developer for the driving, often per mile; some developers run the trucks themselves at first. The gain is hours: a person must rest 10 hours after at most 11 of driving, while Aurora runs a 1,000-mile Fort Worth to Phoenix lane, which it says exceeds one driver's legal hours (2026-02-11).",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Carriers** own or lease trucks and weigh cost per mile against safety; Aurora's partners include Hirschbach, Werner, Schneider and FedEx (2026-10-28).",
          "**Shippers** pick the carriers; IKEA was Kodiak's first driverless highway customer (2026-12-05).",
          "**Truck makers** pick a partner: PACCAR and Volvo work with Aurora; Traton, Iveco and Hyundai with Plus; Daimler owns Torc."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Share of US freight moved by truck",
              "72.7% by weight",
              "2024, ATA (industry body)"
            ],
            [
              "Average cost to run a truck",
              "$2.336 a mile ($1.854 without fuel)",
              "2025, ATRI (industry body)"
            ],
            [
              "Daimler's 2030 goal for self-driving trucks",
              "Over 3 billion euros revenue, over 1 billion euros operating profit",
              "2023-07-11, Daimler Truck (newest found)"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The Application Integration Engineer works in Enterprise IT, not on the driving software. The job keeps the HR, finance, CRM and identity systems in step, so people get the right access on day one and lose it when they leave. That matters more as Torc nears paid freight, and for a vehicle company that joined Auto-ISAC, an industry group that shares vehicle cybersecurity threats, in August 2026.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What is Level 4, and why does hub to hub suit it?",
        "a": "The system does all the driving inside its operating area, with no person as backup. The interstate between two hubs is a simpler, repeatable area than city streets, so the truck drives the middle and people drive the ends."
      },
      {
        "q": "Where does Torc stand in December 2026 against Aurora and Kodiak?",
        "a": "Torc: hub on Interstate 35 in Fort Worth since May 2025, safety driver still aboard, paid freight planned for 2027. Aurora: driverless since May 2025, over 500,000 driverless miles by its count. Kodiak: driverless in the Permian since December 2024 and from Dallas to Houston since December 5, 2026."
      },
      {
        "q": "Why do carriers want driverless trucks?",
        "a": "Hours and cost. A person may drive 11 hours in a 14-hour window; Aurora says its driverless trucks run over 225,000 miles a year, double a normal truck. Running a truck cost about $2.34 a mile in 2025 (ATRI)."
      }
    ],
    "sources": [
      {
        "title": "Torc Robotics: Torc opens its first autonomous hub in Fort Worth, May 15, 2025 (ribbon cutting May 13, 2025)",
        "url": "https://torc.ai/torc-opens-first-autonomous-hub-fort-worth-celebrates-commercialization-era/",
        "why": "The hub on Interstate 35, the Dallas to Laredo freight route, control centers"
      },
      {
        "title": "Daimler Truck: Capital Market Day 2023 press release, July 11, 2023",
        "url": "https://www.daimlertruck.com/en/newsroom/pressrelease/capital-market-day-2023-transforming-for-sustainable-growth-increased-guidance-2023-share-buyback-program-and-updated-dividend-payout-ratio-of-40-60-technology-outlook-and-ambition-of-over-12-return-on-sales-by-2030-52295383",
        "why": "Over 3 billion euros of revenue and over 1 billion euros of EBIT from autonomous driving in 2030"
      },
      {
        "title": "Aurora: 2030 vision at Analyst and Investor Day, September 23, 2026",
        "url": "https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day",
        "why": "Over 500,000 driverless miles, over 225,000 miles a year per truck, driver as a service"
      },
      {
        "title": "Aurora: third quarter 2026 results, October 28, 2026",
        "url": "https://ir.aurora.tech/news-events/press-releases/detail/155/aurora-announces-third-quarter-2026-results",
        "why": "FMCSA's five-year exemption for cab-mounted warning beacons, partners, fleet plans"
      },
      {
        "title": "Texas Legislature: SB 2807, enrolled text (automated motor vehicles), signed June 20, 2025",
        "url": "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02807F.htm",
        "why": "State authorization and a first responder plan for driverless commercial vehicles"
      },
      {
        "title": "49 CFR 395.3, maximum driving time for property-carrying vehicles (Cornell Legal Information Institute copy)",
        "url": "https://www.law.cornell.edu/cfr/text/49/395.3",
        "why": "The 11-hour and 14-hour limits for human drivers"
      },
      {
        "title": "American Trucking Associations: economics and industry data (read December 23, 2026)",
        "url": "https://www.trucking.org/economics-and-industry-data",
        "why": "Trucks moved 72.7% of freight by weight in 2024, 3.58 million drivers (industry body)"
      },
      {
        "title": "ATRI: operational costs of trucking, 2026 update (release of July 15, 2026)",
        "url": "https://truckingresearch.org/atri-research/operational-costs-of-trucking/",
        "why": "Average cost of $2.336 a mile in 2025 (industry body)"
      },
      {
        "title": "FreightWaves: Daimler Truck's bet on owning the entire autonomous truck system, September 30, 2026",
        "url": "https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system",
        "why": "Driver-out before the end of 2026, first freight in 2027, scale from 2028 (press report)"
      },
      {
        "title": "Heavy Duty Trucking: how autonomous trucking advanced in 2026, December 14, 2026",
        "url": "https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026",
        "why": "Status of each developer, California's rules, Torc still testing with a safety driver (press report)"
      }
    ]
  },
  {
    "id": "mkt-databento",
    "title": "Databento: exchange market data sold through an API",
    "roles": [
      "support"
    ],
    "topics": [
      "mkt-databento"
    ],
    "order": 55,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "databento-technical-support-engineer-l1.md"
    ],
    "sub": "What Databento sells and to whom, how exchange data is priced and licensed, the order book words behind its schemas, and where frontline support fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Databento sells market data: the orders, quotes and trades of exchanges such as CME and Nasdaq, live and historical, through one API. Its customers are trading firms, funds, brokers, developers and, as of November 2026, five of the six largest frontier AI labs. It charges per gigabyte of history and by monthly plan for live data; the exchanges add their own license fees, which Databento passes through without markup.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Market size:** a record $49.2 billion was spent on financial market data and analysis in 2025, up 6.5% (Burton-Taylor, analyst estimate, 2026-03-26).",
          "**Competitors:** Bloomberg, LSEG and ICE; the exchanges selling their own data; and developer APIs such as Massive (Polygon.io until 2025-10-30), dxFeed and Exegy.",
          "**Its position:** a $100 million Series C at a $1.1 billion valuation on 2026-11-12, just under 40 employees; 140,000+ users, 70+ venues and revenue up 6.65 times in a year (as of 2026-12-23).",
          "**What changed:** five US stock exchanges moved to 23/5 trading (23 hours a day, 5 days a week) on 2026-12-06, so a trading day now starts at 9 PM ET the evening before."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** One API and one format for 70+ venues, priced by use, opens professional data to small teams, and frontline support decides whether a customer's first request works.",
          "**Who are our competitors?** Bloomberg, LSEG and ICE for large firms, the exchanges themselves, and APIs such as Massive, dxFeed and Exegy. Databento competes on raw detail, one format and pay-per-use prices.",
          "**What would you improve?** I would find the questions that keep coming back, such as the new 23/5 session boundaries, and turn each into a short docs answer with a working example.",
          "**What is the difference between MBO and MBP-1?** MBO is every order event (L3). MBP-1 is each change at the best bid and offer, with sizes added up by price (L1), so it is far smaller.",
          "**Why does a customer pay the exchange too?** The exchange owns the data and licenses live use by type: display, non-display and redistribution. History older than 24 hours usually needs no license unless it is redistributed."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling Databento a broker. It sells data only; its customers trade elsewhere.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Thinking the bill counts API calls. History is priced per gigabyte, so a year of MBO costs far more than a year of daily bars.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating a symbol or an instrument ID as permanent. Futures expire and roll, and an ID is unique only within a day.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing up `ts_event`, the matching engine's time, with `ts_recv`, Databento's capture time.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "An exchange runs the matching engine, the computer that pairs buy and sell orders, and owns the messages it sends: each order, change, cancel and trade. It earns from them through vendor fees, monthly license fees from users by type of use, and sales of history. Databento records the feeds in data centers next to the exchanges, timestamps each packet, puts every venue into one format and sells access: history by the gigabyte after $125 of free credit, and plans from $199 to $4,500 a month (read 2026-12-23). Live users also pay the exchange: commercial use of CME data cost $973 a month per exchange in 2026, and CME Group runs four. Funds test strategies on history and trade on live data; the AI labs' use is not public.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the order book and the schemas built from it",
        "ul": [
          "**Order book:** one instrument's resting buy orders (bids) and sell orders (asks), sorted by price. The best bid and offer are the BBO, the gap between them the spread, each price a level, and the size waiting the depth.",
          "**MBO (L3)** has every order event, so the whole book can be rebuilt. **MBP-10 (L2)** and **MBP-1 (L1)** add orders up by price for the top ten levels or the top one.",
          "**TBBO, BBO and trades (L1):** each trade with the BBO just before it; the BBO each second or minute; every trade. **OHLCV (L0):** open, high, low, close and volume bars.",
          "**Futures, options, equities:** a contract to buy or sell at a set later date; the right, not the duty, to buy or sell at a set price; company shares."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Venue, dataset, publisher:** an exchange or other trading system; one source of data, such as one feed; one venue within one dataset.",
          "**Live and historical:** streamed as it happens, under the exchange's license; or stored and fetched later.",
          "**Symbology:** maps names such as `ESH7` (E-mini S&P 500, March 2027) to numeric instrument IDs; `ES.c.0` follows the front contract across rolls.",
          "**Timestamps:** nanoseconds since 1970. `ts_event` is the matching engine's time, `ts_recv` Databento's capture time, synced to UTC within a microsecond.",
          "**SIP:** the processors that join all US stock exchanges' quotes and trades into one feed. The SEC's 2020 market data infrastructure rule reaches it in parts: smaller round lots (standard order sizes) for stocks over $250 since 2025-11-03; some odd-lot quotes (smaller orders) delayed to May 2028 (order of 2026-01-15); competing consolidators, meant to rival the SIPs, still without a start date (newest found: 2026-02-20)."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "L1 is the first contact for every customer, from a student on free credits to a trading firm on a yearly plan, on API use, onboarding, API keys, integration and billing. It fixes common cases, escalates the rest with steps to reproduce and logs, and improves the docs. Because Databento earns by use, a first request that works turns into more data pulled.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Name Databento's schemas from the most detail to the least, with their levels.",
        "a": "MBO (every order, L3); MBP-10 (top ten price levels, L2); MBP-1, TBBO, BBO and trades (top of book and trades, L1); OHLCV bars (L0)."
      },
      {
        "q": "Who charges a customer for live CME data, and on what basis?",
        "a": "Databento charges for the plan. CME, which owns the data, charges a monthly license fee by type of use: $973 a month per exchange for commercial use in 2026, passed through by Databento without markup."
      },
      {
        "q": "What is the difference between ts_event and ts_recv?",
        "a": "ts_event is the time the exchange's matching engine received the event; ts_recv is when Databento's capture server received the packet, synced to UTC within a microsecond. Both count nanoseconds since 1970."
      }
    ],
    "sources": [
      {
        "title": "Databento: Pricing",
        "url": "https://databento.com/pricing",
        "why": "Usage pricing per gigabyte of uncompressed binary data, the plans and their prices, the $125 credit, license fees passed through with no upcharge (read 2026-12-23)"
      },
      {
        "title": "Databento: Series C announcement, 2026-11-12",
        "url": "https://databento.com/blog/series-c",
        "why": "$100 million at a $1.1 billion valuation, just under 40 employees, five of the six largest frontier AI labs, nine data center buildouts"
      },
      {
        "title": "Databento: Careers",
        "url": "https://databento.com/careers",
        "why": "$235 million raised, revenue up 6.65 times in a year, 140,000+ users, 70+ venues (read 2026-12-23)"
      },
      {
        "title": "Databento docs: Schemas and data formats",
        "url": "https://databento.com/docs/schemas-and-data-formats",
        "why": "What each schema holds, and its level from L0 to L3"
      },
      {
        "title": "Databento docs: Symbology",
        "url": "https://databento.com/docs/standards-and-conventions/symbology",
        "why": "Raw symbols, instrument IDs, parent and continuous symbols, and the ES.c.0 roll example"
      },
      {
        "title": "Databento docs: Common fields, enums and types",
        "url": "https://databento.com/docs/conventions/common-fields-enums-types",
        "why": "ts_event and ts_recv, nanosecond Unix time, and what a dataset, a venue and a publisher are"
      },
      {
        "title": "Databento docs: Live data guide",
        "url": "https://databento.com/docs/portal/live-data",
        "why": "How live data is licensed, non-display use, and the 2026 license fee table (CME $973 a month per exchange)"
      },
      {
        "title": "Databento blog: 23/5 trading in US equities, 2026-11-16",
        "url": "https://databento.com/blog/us-equities-overnight-trading",
        "why": "Five exchanges on 23/5 trading from 2026-12-06, the session hours and the 9 PM ET trade date rollover"
      },
      {
        "title": "SEC: Order granting temporary exemptive relief from Rule 600(b)(69)(ii), Release 34-104612, 2026-01-15",
        "url": "https://sec.gov/files/rules/exorders/2026/34-104612.pdf",
        "why": "Odd-lot information from the 2024 amendments to the market data infrastructure rule: the best odd-lot order from May 2026, the rest delayed to May 2028"
      },
      {
        "title": "Burton-Taylor (TP ICAP), republished by Mondo Visione, 2026-03-26",
        "url": "https://mondovisione.com/media-and-resources/news/realtime-analytics-drive-record-growth-across-the-financial-market-data-landsca-2026326",
        "why": "Analyst estimate: $49.2 billion spent on financial market data and analysis in 2025, up 6.5%"
      }
    ]
  },
  {
    "id": "mkt-onebrief",
    "title": "Onebrief: planning software for military staffs",
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "topics": [
      "mkt-onebrief"
    ],
    "order": 80,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "onebrief-business-intelligence-analyst.md"
    ],
    "sub": "What Onebrief sells, how the military buys software now, how yearly license orders become recurring revenue, and who else competes",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Onebrief sells software in which a military staff builds and updates its plans together, with AI help and wargaming built in. Its users are planners at US commands, from Air Combat Command to Army corps, on unclassified and classified networks. Commands buy yearly licenses through orders, and in October 2026 the Army picked it as one of nine apps for its Next Generation Command and Control effort. Investors valued it at $2.15 billion (2026-01).",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**How the buyer changed:** a defense memo of 2025-03-06 made Commercial Solutions Openings and Other Transactions the default ways to buy software, which favors fast purchases of commercial products. The Army's first-year NGC2 app awards to nine companies came to about $93.6 million (2026-10-07).",
          "**Competitors:** in NGC2, Anduril, Palantir, Raft and Striveworks run the data layer and core AI while eight other app makers compete for staff work; Scale AI leads Thunderforge, an AI planning prototype for Indo-Pacific and European Commands (2025-03-05); and staffs can always stay with documents, slides and email.",
          "**What changed in 2025 and 2026:** the $200 million Series D and the purchase of Battle Road Digital's wargaming software (2026-01), a single-award Army IDIQ with a $20 million ceiling (2026-09-11), the NGC2 award, and new buyers such as the Defense Threat Reduction Agency (2026-09).",
          "**Its position:** revenue is private. The best public signal is about $39.8 million of prime contract obligations in federal records from 2020 to 2026, mostly yearly licenses (USAspending, pulled 2026-12-23). It says it runs on all networks, including SIPR and JWICS."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You sell a product to a buyer that has just made commercial software its default, and this job shows which commands use it and renew. Proving that with clean numbers is the work I want.",
          "**Who are our competitors?** In NGC2, the data layer firms such as Anduril and Palantir and eight other app makers; Scale AI's Thunderforge for AI planning; and the habit of planning in documents and slides.",
          "**What would you improve?** From outside, I'd first check that every license maps to a customer command, not a contract number, since renewals can arrive on a new contract; ARR, retention and usage all rest on that table.",
          "**How does an order become ARR?** Count the yearly value of the license terms active today. Ceilings and unexercised option years stay out until they are funded.",
          "**What is NGC2?** The Army's effort to give commanders one data layer plus apps bought commercially, tested with the 4th and 25th Infantry Divisions and going next to I Corps."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating a new contract number as a new customer. Air Combat Command's $3.0 million license order ended 2025-12-15, and a $3.0 million purchase order for its licenses began 2025-12-23: one renewal, on a different contract.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Counting a ceiling or an option year as revenue. Only funded orders for active terms count; the subject \"Growth operations at a government contractor\" explains ceilings and orders.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying the Pentagon was renamed by law. Executive Order 14347 (2025-09-05) allows \"Department of War\" as a second title, and statute still says Department of Defense; the defense bill drafts of 2026-12-08 left the rename out (press report). Use the customer's term.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Calling NGC2 one program that one company won. The Army calls it an ecosystem of a data layer and apps from many vendors, bought through a Commercial Solutions Opening that stays open.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A commander's staff writes the plans, a command or program office pays, and a contracting office signs. Startups often enter through research awards: Onebrief's first large Air Force vehicle, signed 2023-09-21, was an SBIR Phase III IDIQ, a follow-on to earlier research awards that needs no new competition. After that, each order buys a year of licenses for named networks, often signed in September, before the fiscal year ends. Programs such as NGC2 then buy at scale through Commercial Solutions Openings, Other Transactions and enterprise contracts.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Users:** planners and staff officers in Air Force, Army, Navy, Marine Corps, Space Force and joint commands. The company says it is part of three of the four largest operational plans in the world (read 2026-12-23).",
          "**Buyers in federal records (2023 to 2026):** Air Mobility Command and Air Combat Command, U.S. Central Command and U.S. Space Command through Air Force contracting, Army units and schools, the Defense Threat Reduction Agency and Washington Headquarters Services.",
          "**Who keeps them:** Onebrief posts Partner Engagement Managers with commands such as U.S. Army Europe and Africa and the U.S. 7th Fleet (job board, 2026-12-23). Allies: it was picked for NATO's Decision Superiority Challenge (2026-07-17)."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Staff planning:** the work of a commander's staff (J5 for plans, J3 for operations at a joint command) to turn intent into an operation plan and keep it current.",
          "**NIPR, SIPR and JWICS:** the defense networks for unclassified work, for Secret information and for Top Secret intelligence. Software needs its own approval on each.",
          "**SBIR Phase III:** work that grows out of earlier Small Business Innovation Research awards, which an agency may buy without a new competition.",
          "**Option year:** a priced extra year the government may buy later. It is not money until exercised and funded."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Valuation after the Series D",
              "$2.15 billion; about $200 million raised, partly from existing holders",
              "Announced 2026-01-13"
            ],
            [
              "Prime contract obligations in federal records",
              "About $39.8 million across 24 awards",
              "2020 to 2026; pulled 2026-12-23"
            ],
            [
              "Air Force SBIR Phase III IDIQ",
              "$16.5 million ceiling, about $12.5 million ordered",
              "Signed 2023-09-21; ordering to 2028-09-20"
            ],
            [
              "Army single-award IDIQ",
              "$20 million ceiling",
              "Signed 2026-09-11"
            ],
            [
              "NGC2 app awards, nine vendors",
              "About $93.6 million, first year",
              "Army, 2026-10-07"
            ],
            [
              "NGC2 prototype for Anduril's team",
              "$99.6 million over 11 months, an Other Transaction",
              "Army, 2025-07-18"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The BI Analyst sits in Business Operations and works with Product, Engineering, Finance, Customer Relations and Sales (posting, 2026-12-17). The market makes its numbers hard: revenue arrives as yearly orders from many commands on many contracts, and deployments on classified networks raise the question of how usage is counted at all. A catalog that ties each license to a command, a network and its usage shows Finance what will renew and shows Sales where to expand. Fiscal years and continuing resolutions are in the subject \"Public sector: budgets, contracts and deadlines\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What are NIPR, SIPR and JWICS, and why do they matter to Onebrief's sales?",
        "a": "The defense networks for unclassified work, for Secret information and for Top Secret intelligence. Each needs its own approval, and Onebrief sells licenses for named networks, such as Air Combat Command's licenses on NIPR, CUI, SIPR and JWICS."
      },
      {
        "q": "An order has $2.5 million obligated for one year and options up to $7.46 million. What is its ARR today?",
        "a": "About $2.5 million while that license year is active. The options count only once they are exercised and funded."
      },
      {
        "q": "What is NGC2, and where does Onebrief fit in it?",
        "a": "The Army's Next Generation Command and Control: a data layer from Anduril, Palantir, Raft and Striveworks, plus apps from many vendors. Onebrief was one of nine app awards on 2026-10-07, and I Corps gets the software next."
      }
    ],
    "sources": [
      {
        "title": "Onebrief: Business Intelligence Analyst posting (Ashby), published 2026-12-17, read 2026-12-23",
        "url": "https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f",
        "why": "The team (Business Operations), the duties, the investors and the valuation of more than $2 billion"
      },
      {
        "title": "Onebrief: home page, read 2026-12-23",
        "url": "https://www.onebrief.com/",
        "why": "The command decision platform; live on all networks, including SIPR and JWICS; the claim on operational plans"
      },
      {
        "title": "Onebrief: Media Center, items to 2026-11-24",
        "url": "https://www.onebrief.com/media-center",
        "why": "Dated funding, acquisition, NGC2, authorization and NATO items for 2025 and 2026"
      },
      {
        "title": "U.S. Army: New contract awards support Army Next Generation Command and Control software delivery to I Corps, 2026-10-07",
        "url": "https://www.army.mil/article/295991/new_contract_awards_support_army_next_generation_command_and_control_software_delivery_to_i_corps",
        "why": "Nine app awards, about $93.6 million in the first year; the data layer vendors; the NGC2 Commercial Solutions Opening"
      },
      {
        "title": "U.S. Army: Army announces Next Generation Command and Control (NGC2) prototype award, 2025-07-18",
        "url": "https://www.army.mil/article/287180/army_announces_next_generation_command_and_control_ngc2_prototype_award",
        "why": "Anduril's team, $99.6 million over 11 months under an Other Transaction; NGC2 as an ecosystem"
      },
      {
        "title": "Secretary of Defense: memo, Directing Modern Software Acquisition to Maximize Lethality, 2025-03-06 (copy hosted by ARPA-H)",
        "url": "https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf",
        "why": "Commercial Solutions Openings and Other Transactions as the default for software"
      },
      {
        "title": "USAspending: award record FA440723D0003 (Onebrief SBIR III), read through the public API 2026-12-23",
        "url": "https://api.usaspending.gov/api/v2/awards/CONT_IDV_FA440723D0003_9700/",
        "why": "Air Force SBIR Phase III IDIQ, $16.5 million ceiling, 2023-09-21 to 2028-09-20; other Onebrief awards are in the notes"
      },
      {
        "title": "Defense Innovation Unit: DIU's Thunderforge project to integrate commercial AI-powered decision-making, 2025-03-05",
        "url": "https://www.diu.mil/latest/dius-thunderforge-project-to-integrate-commercial-ai-powered-decision-making",
        "why": "Scale AI's AI planning prototype for Indo-Pacific and European Commands"
      },
      {
        "title": "Federal Register: Executive Order 14347, Restoring the United States Department of War, 2025-09-10 (signed 2025-09-05)",
        "url": "https://www.govinfo.gov/content/pkg/FR-2025-09-10/pdf/2025-17508.pdf",
        "why": "Department of War as a secondary title; statutory references stay controlling until the law changes"
      },
      {
        "title": "ABC News: Congress rejects Trump's Department of War name change, 2026-12-09",
        "url": "https://abcnews.com/Politics/congress-rejects-trumps-department-war-change/story?id=138799969",
        "why": "Press report: neither chamber's defense bill draft includes the rename"
      }
    ]
  },
  {
    "id": "mkt-woolpert",
    "title": "Woolpert: design and mapping services sold by contract",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "mkt-woolpert"
    ],
    "order": 95,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "woolpert-business-intelligence-developer.md"
    ],
    "sub": "How an architecture, engineering and geospatial firm wins and bills its work, the mapping words a BI developer meets (lidar, map layers, coordinate systems, Esri), and where the BI job fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Woolpert is an architecture, engineering and geospatial firm founded in 1911 in Dayton, Ohio. It designs airports, roads, water systems and data centers, and maps land and seafloor with lidar, aerial photos and sonar, for federal agencies such as NOAA and the Army Corps of Engineers, for states and cities, and for companies. It earns fees under contracts, often multi-year federal ones paid task by task; its revenue passed $750 million in 2025.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Its place:** No. 36 on ENR's 2026 Top 500 Design Firms; 2025 revenue over $750 million, up from about $650 million (Woolpert, 2026-04-24). No primary source sizes the geospatial services market; contract ceilings are the best public signal.",
          "**Federal wins:** NOAA shoreline mapping, a $250 million ceiling shared by several firms (2025-06-19); Army Corps airborne lidar support, $49.9 million over two years (2026-03-26).",
          "**Competitors:** NV5 (with Acuren, under the parent TiC Solutions), Dewberry, Merrick and large design firms. Esri, maker of the ArcGIS mapping software, is a partner more than a rival.",
          "**What changed:** USGS reported its first national baseline of high-resolution elevation data as of 2026-09-30. Woolpert bought Bluesky, the UK's largest aerial survey firm (2025-05-13), Dawood, a survey firm (2025-07-22), and B-Global Tech, a data center designer (2026-11-17)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** A firm that collects data from aircraft, ships and scanners and keeps buying firms needs one trusted set of numbers; as BI developer I would build the models that show which projects and service lines earn their keep.",
          "**Who are our competitors?** NV5, Dewberry and Merrick in mapping and engineering, large design firms in engineering, and the other holders of the same federal contracts.",
          "**What would you improve?** I would first check that utilization, net multiplier and project margin mean the same thing in each acquired firm's data, since each brings its own way to count hours. I would ask before assuming.",
          "**How does Woolpert win federal work?** Under the Brooks Act: agencies rank firms on qualifications, negotiate a fair fee with the top firm, then order work task by task under multi-year IDIQ contracts."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling Woolpert a builder. It sells design, survey and data work for professional fees; the margins and backlog in Construction and engineering describe builders.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Thinking the lowest price wins federal design and mapping work. Under the Brooks Act, qualifications come first and the fee is negotiated after.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating busy staff as profit. Utilization counts billable hours; profit also needs the fee per labor dollar, the net multiplier, to hold after overhead.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Joining map data without checking the coordinate system. Layers on different datums do not line up, and a join by location quietly fails.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Clients hire a design or mapping firm for one project or a multi-year contract. Federal agencies buy surveying, mapping and design under the Brooks Act: firms file a qualifications form (the SF 330), a board ranks at least three, the agency negotiates a fair fee with the top one, and work comes as task orders under an IDIQ contract, which has a ceiling but no set amount of work. USGS's 3D Elevation Program also takes cost-sharing partners each year. States, cities, utilities and companies buy by their own rules. Fees come as hours at agreed rates, a fixed fee or costs plus a fee, and the aircraft, sensors and vessels a mapping firm owns must stay busy to pay for themselves (inferred).",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how a design firm earns",
        "ul": [
          "**Billable hours:** time charged to a client project; proposals, training and admin are overhead.",
          "**Utilization:** billable hours over hours worked. Billing 30 of 40 hours is 75% (made-up numbers).",
          "**Net multiplier:** net revenue (fees minus pass-through costs such as subconsultants) over the direct labor cost of project staff; $300,000 on $100,000 of salaries is 3.0 (made-up numbers).",
          "**Profit:** what is left after labor, overhead and expenses; Deltek's 47th annual study puts the median at 16.7% of net revenue for US and Canadian design firms (industry survey, 2026).",
          "The work-in-progress schedule and margin fade are in Cost forecasting, billing and month-end."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**GIS:** software that ties data to places on a map. Esri makes the ArcGIS software; Woolpert names Esri, Google and Trimble as technology partners.",
          "**Map layer:** one dataset of one kind of feature, such as parcels, roads, flood zones or aerial photos, stacked with others on one map.",
          "**Lidar:** laser pulses from an aircraft, placed with GPS and an inertial unit, build a point cloud with a position and height for each point; green-light bathymetric lidar also sees through shallow water. USGS grades it by quality level, such as QL2.",
          "**Coordinate system and datum:** the frame that turns a place into numbers, such as latitude and longitude on NAD 83, with heights on NAVD 88. NOAA's National Geodetic Survey is replacing both with new frames such as NATRF2022 (release date not found).",
          "**Hydrographic survey:** mapping water depth and the seafloor, mostly with sonar from vessels, for nautical charts."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The BI developer sits in Data Analytics and owns the Power BI models and reports on Snowflake. Finance and operations use them for the general ledger, budgets, forecasts and project profitability, so the job turns hours, rates and costs into the utilization, net multiplier and margin numbers that show which projects, offices and service lines make money. With at least three acquisitions since May 2025, making those numbers mean the same thing everywhere is much of the value.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does a federal agency hire a mapping or design firm under the Brooks Act?",
        "a": "It ranks at least three firms on qualifications, then negotiates a fair and reasonable fee with the top firm; if talks fail, it moves to the next firm. Work then comes as task orders under an IDIQ contract."
      },
      {
        "q": "What do utilization and net multiplier measure?",
        "a": "Utilization: billable hours over hours worked. Net multiplier: net revenue over the direct labor cost of project staff. Profit needs both to hold after overhead."
      },
      {
        "q": "What does lidar produce, and how?",
        "a": "A 3D point cloud of the ground and everything on it, from laser pulses fired from an aircraft and placed with GPS and an inertial unit."
      }
    ],
    "sources": [
      {
        "title": "Woolpert: About",
        "url": "https://woolpert.com/about/",
        "why": "Services, markets, 3,500+ staff in 75+ locations, founded 1911 in Dayton, Esri, Google and Trimble as partners, acquired mapping firms (read 2026-12-23)"
      },
      {
        "title": "Woolpert: ranked No. 36 on ENR Top 500 Design Firms, 2026-04-24",
        "url": "https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/",
        "why": "2025 revenue over $750 million, about $650 million in 2024, staff from about 2,700 to over 3,200"
      },
      {
        "title": "Woolpert: News, page 2",
        "url": "https://woolpert.com/news/page/2/",
        "why": "Army Corps I-ATLAS contract, $49.9 million (2026-03-26); NOAA shoreline mapping IDIQ, $250 million ceiling (2025-06-19); Bluesky and Dawood acquisitions (2025)"
      },
      {
        "title": "40 U.S.C. 1103, selection of architects and engineers (Brooks Act)",
        "url": "https://www.law.cornell.edu/uscode/text/40/1103",
        "why": "Ranking at least three most highly qualified firms; with 1102 (surveying and mapping are covered) and 1104 (negotiate a fair fee with the top firm first)"
      },
      {
        "title": "FAR subpart 36.6, Architect-Engineer Services (FAC 2026-01, effective 2026-03-13)",
        "url": "https://www.acquisition.gov/far/subpart-36.6",
        "why": "SF 330, evaluation boards, negotiation in order, and surveying as an architect-engineer service"
      },
      {
        "title": "USGS: 3D Elevation Program",
        "url": "https://www.usgs.gov/3d-elevation-program",
        "why": "First national baseline of high-resolution elevation data as of 2026-09-30; NV5 as a prime contractor; the Data Collaboration Announcement"
      },
      {
        "title": "USGS: Topographic data quality levels",
        "url": "https://www.usgs.gov/core-science-systems/ngp/3dep/topographic-data-quality-levels-qls",
        "why": "Lidar quality levels QL0 to QL3, with point density and vertical accuracy"
      },
      {
        "title": "NOAA: What is lidar?",
        "url": "https://oceanservice.noaa.gov/facts/lidar.html",
        "why": "How lidar works, point clouds, topographic and bathymetric lidar (updated 2026-09-23)"
      },
      {
        "title": "TiC Solutions: home page",
        "url": "https://ticsolutions.com/",
        "why": "Parent company of Acuren and NV5, with geospatial among its services (read 2026-12-23)"
      },
      {
        "title": "Deltek: 47th Annual Clarity Architecture and Engineering Industry Study",
        "url": "https://info.deltek.com/Clarity-AE",
        "why": "Industry survey: median operating profit of 16.7% of net revenue at A&E firms"
      }
    ]
  },
  {
    "id": "mkt-solen",
    "title": "Solen (Trackit): safety and records software for transit agencies",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-solen"
    ],
    "order": 100,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "solen-trackit-customer-success-representative.md"
    ],
    "sub": "What Trackit sells to public transit agencies, the federal safety, drug testing and reporting rules behind those records, its rivals, the 2026 funding squeeze, and where customer success fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Trackit sells cloud software that replaces paper records at public transit agencies: safety reports, drug and alcohol testing records, attendance and discipline, training, claims and vehicle inspections. Each agency gets its own price, and the license includes every module, unlimited users, training and support. Agencies need these records because federal transit money comes with safety and testing rules. Since February 2026 Trackit belongs to Solen Software Group, which buys niche software companies to keep.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The customers:** the Federal Transit Administration (FTA) estimates that 2,914 agencies and other public bodies report to the National Transit Database (2026-03-26). Ridership grew 6.0% in 2025 to 8.1 billion trips, still short of 2019 (American Public Transportation Association, or APTA, 2026-04-08). Trackit serves over 100 transit locations in the US and Canada (Solen, read 2026-12-23).",
          "**The rules:** agencies with FTA urban money keep a **PTASP** (Public Transportation Agency Safety Plan), run it as a Safety Management System, review it every year and keep its documents 3 years. Drug and alcohol testing covers rural agencies too, and random drug tests stay at 50% of safety-sensitive staff for 2026 and 2027 (FTA, 2026-12-21).",
          "**What changed:** the 2024 PTASP rule, in force since 2024-05-13, gave large agencies safety committees and a program against assaults on transit workers. The 2021 infrastructure law's transit programs expired on 2026-09-30 and now run on short extensions to 2027-03-19, without advance funding (press report, 2026-12-14).",
          "**Competitors:** Trapeze Group, part of Modaxo (Constellation Software's transportation group), sells safety and workforce software. Agencies also use general safety, HR and inspection tools, and paper. No market shares are public."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Agencies rely on Trackit's records when FTA reviews them, so support protects their compliance, and I want to own each problem from the first call to the fix.",
          "**Who are our competitors?** Trapeze's safety and workforce software, general safety and HR tools, and most of all paper and spreadsheets.",
          "**What would you improve?** I cannot see usage data from outside, but since the license covers every module, I would find the modules each agency leaves unused and offer a short guide or video for each.",
          "**How does an agency buy software like ours?** Through public procurement, a quote or a request for proposal, paid from fares, local and state money and federal grants. Public sector: budgets, contracts and deadlines explains the budget calendar."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying every agency needs a PTASP. Agencies with only rural or seniors and disability grants are exempt from it unless they run rail, but drug and alcohol testing still covers rural agencies.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Giving the 2024 rule one deadline. FTA set none: each agency adopts it in its next yearly plan update.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Applying FTA rules to Canadian customers. They follow their own rules, which this primer does not cover.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating Trackit as up for sale. Solen calls itself a permanent home and kept the team.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Agencies are public bodies paid by fares, local and state taxes and federal grants. Grants bring conditions: each year the agency certifies that it follows FTA's rules, and FTA reviews it every three years. Trackit sets one price per agency with every module, user and location included, so it grows by winning and keeping agencies (inference). The records run on clocks: a major safety event reaches the National Transit Database within 30 days, smaller ones go in a monthly summary, and positive drug test records stay on file 5 years.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Users:** safety officers, dispatchers and supervisors (attendance), HR (write-ups and discipline), trainers, claims staff, mechanics (inspections) and the drug and alcohol program manager.",
          "**Signers:** the general manager, who as Accountable Executive also signs the safety plan, with procurement; boards approve big contracts.",
          "**Renewal:** the department heads who use it every day, so adoption across departments matters (inference).",
          "**Frontline workers:** sit on large agencies' safety committees, which approve the plan."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Accountable Executive:** the person, usually the general manager, who signs the safety plan and answers for it.",
          "**Large urbanized area provider:** an agency with Section 5307 money in an urban area of 200,000 people or more; it needs a safety committee.",
          "**Section 5307 and 5311:** FTA's formula grants for urban and for rural transit."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Bodies reporting to the National Transit Database",
              "2,914 (FTA estimate)",
              "2026-03-26, FTA notice"
            ],
            [
              "Trips on US public transit",
              "8.1 billion in 2025, up 6.0%",
              "2026-04-08, APTA"
            ],
            [
              "Random drug testing rate",
              "50% of safety-sensitive staff",
              "2026 and 2027, FTA notices"
            ],
            [
              "Major safety event report due",
              "Within 30 days",
              "2025-09-25, FTA bulletin"
            ],
            [
              "Trackit customers",
              "Over 100 transit locations",
              "Read 2026-12-23, Solen site"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The Customer Success Representative is the agency's first contact by phone, email and ticket: fix the problem or escalate it with a clear ticket, then follow it to the fix. The job also runs module rollouts by video, trains staff, tests releases and writes guides. One license covers every module, so adoption is the value an agency sees for its price, and good support keeps the renewal.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Which two federal rules make a US transit agency keep Trackit's kind of records? Give one number from each.",
        "a": "PTASP (49 CFR Part 673): a Safety Management System, a yearly plan review and documents kept 3 years. Drug and alcohol testing (49 CFR Part 655): random drug tests for at least 50% of safety-sensitive staff in 2026 and 2027."
      },
      {
        "q": "What changed for Trackit and its customers in 2026?",
        "a": "Trackit joined Solen in February. The 2021 infrastructure law's transit programs expired on September 30 and run on short extensions to March 19, 2027, without advance funding; the safety and testing rules did not pause."
      },
      {
        "q": "How does Trackit charge, and why does that matter for customer success?",
        "a": "A price set for each agency, with every module, unlimited users and extra locations, training and support included. There is nothing extra to sell, so adoption protects the renewal."
      }
    ],
    "sources": [
      {
        "title": "Federal Register: Public Transportation Agency Safety Plans, final rule, April 11, 2024",
        "url": "https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm",
        "why": "Effective date May 13, 2024, no fixed new deadline, safety committees and risk reduction programs for large agencies, triennial reviews"
      },
      {
        "title": "eCFR: 49 CFR Part 655, Prevention of Alcohol Misuse and Prohibited Drug Use in Transit Operations, current text",
        "url": "https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655",
        "why": "Who is covered (Sections 5307, 5309, 5311), safety-sensitive functions, test types, record retention"
      },
      {
        "title": "FTA: Notice of calendar year 2027 random drug and alcohol testing rates, scheduled for December 21, 2026",
        "url": "https://public-inspection.federalregister.gov/2026-25886.pdf",
        "why": "Random drug rate stays 50% and alcohol 10%; positive rates 1.25% for 2025 and 1.24% for 2024"
      },
      {
        "title": "FTA: Safety Bulletin 25-01 on NTD reporting deadlines, September 25, 2025",
        "url": "https://content.govdelivery.com/accounts/USDOTFTA/bulletins/3f402b1",
        "why": "Major event report within 30 days; non-major monthly summary by month end"
      },
      {
        "title": "Federal Register: National Transit Database information collection, March 26, 2026",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-03-26/pdf/2026-05922.pdf",
        "why": "FTA estimates 2,914 respondents a year"
      },
      {
        "title": "APTA: Policy brief on transit ridership, April 8, 2026 (seen in search results)",
        "url": "https://www.apta.com/wp-content/uploads/2026/04/APTA-POLICY-BRIEF-Transit-Ridership-04-08-2026.pdf",
        "why": "8.1 billion trips in 2025, up 6.0%; December 2025 at 83% of 2019"
      },
      {
        "title": "Solen Software Group: Trackit profile, read December 23, 2026",
        "url": "https://www.solensoftwaregroup.com/companies/trackit",
        "why": "What Trackit does, over 100 transit locations, joined Solen in February 2026, a permanent home"
      },
      {
        "title": "Trackit Transit: home page, read December 23, 2026",
        "url": "https://trackittransit.com/",
        "why": "The 22 modules; all modules, training and support in one license"
      },
      {
        "title": "Trapeze Group: home page, read December 23, 2026",
        "url": "https://www.trapezegroup.com/",
        "why": "Risk, Incident and Safety Compliance (RISC) and Workforce Management product lines; part of Modaxo"
      },
      {
        "title": "Mass Transit: Surface transportation funding extended to March 2027, December 14, 2026",
        "url": "https://www.masstransitmag.com/management/article/55424849/surface-transportation-funding-extended-to-march-2027",
        "why": "Press report: transit programs funded to March 19, 2027, without advance appropriations"
      }
    ]
  },
  {
    "id": "mkt-evolv",
    "title": "Evolv: AI weapons screening for venues, sold as subscriptions",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-evolv"
    ],
    "order": 110,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "evolv-customer-success-manager.md"
    ],
    "sub": "What Evolv sells, how screening at a venue gate works, what a vendor may claim about detection, and where a sports customer success manager fits",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Evolv sells AI weapons screening: Evolv Express, open pillars that people walk through at a normal pace, and eXpedite, an X-ray that checks bags on its own. Schools, hospitals, stadiums and arenas mostly pay for multi-year subscriptions, typically four years. Its annual recurring revenue (ARR) was $140.5 million on September 30, 2026, up 20%. This job keeps sports venues using the systems well and ready to renew.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Size:** revenue was $145.9 million in 2025, with guidance of $182 to $185 million for 2026 (2026-11-10). Evolv counts about 700,000 entrances it could serve (10-K for 2025); no primary source sizes the market in dollars.",
          "**Competitors:** metal detectors and wands (CEIA, Garrett), and open-pillar rivals: CEIA's OPENGATE, chosen by the Cleveland Browns on 2026-06-30, and the smaller Xtract One.",
          "**What changed:** a CEO change and the FTC order in late 2024; in 2026, final approval of a $15.0 million investor settlement (2026-09-24) and a $3.5 million SEC penalty agreed in principle, pending SEC approval (2026-11-10).",
          "**Sports:** 100+ sports and entertainment venues (2026-11-24); 2026 renewals often added Gen2 (second-generation) hardware or eXpedite, as at SoFi Stadium."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Renewals and upgrades at venues Evolv already serves drive its growth, and I can turn a venue's own data into an honest value story.",
          "**Who are our competitors?** CEIA's OPENGATE and Xtract One at the gate, and old metal detectors plus more staff as the cheap default.",
          "**What would you improve?** I'd ask whether each QBR (quarterly business review) shows the alert rate by gate and setting, so a venue sees what a bag rule or eXpedite would change.",
          "**Alerts doubled at one gate. What do you do?** Check the setting, the event and what fans carried, then tune it with Technical Sales and Solutions; never promise a detection rate."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying Express \"detects all weapons\" or is \"DHS certified\". Unsupported detection claims are barred, and its SAFETY Act **Designation** only limits liability after a terrorist act.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Reading a low alert rate as good news. A lower setting cuts alerts but can miss smaller weapons.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Thinking the FTC order is only about schools. The right to cancel covered some school contracts; the ban on unsupported claims covers any product and any buyer.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A venue either leases the hardware in a pure subscription, or buys it plus a multi-year subscription for software, updates and support. Most contracts can't be canceled and run about four years, so revenue is earned evenly over the term. Evolv sells directly and through dozens of resellers. On an alert, a tablet shows a **Red Box** where the object is, and a screener checks only there. Each alert costs staff time, so the venue picks a sensitivity setting that trades risk against lines.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the gate, the setting and the staff",
        "ul": [
          "**Roles at a lane** (NCS4, a US center for sports venue security, 2022): a pacer, a tablet operator, secondary screeners, a supervisor, and police nearby.",
          "**Setting against alerts:** for one school, Express Gen1 alone alerted on about 5% of people at level D (of A to G) and an estimated 27% to 60% at E to G; Gen2 with bags sent to eXpedite ran 2% to 6% at E and F (Evolv brief, data through 2025).",
          "**Lane math:** searches per hour = people per hour × alert rate. At an assumed 1,000 people an hour and a 60-second search, 5% needs about one screener; 27% needs five.",
          "**Bags:** the NFL allows clear bags up to 12 by 6 by 12 inches plus a small clutch (as of 2026-12); NCS4 warns that skipping X-ray for bags lets more prohibited items in."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: what a vendor may and may not claim",
        "ul": [
          "**Barred unless proven** (FTC order of 2024-12-05; the short version is in Security and identity): claims on detecting weapons, ignoring harmless items, accuracy, false alarms, speed and labor cost (also against metal detectors), testing, and any material part of performance, AI included.",
          "**The proof:** **competent and reliable evidence**, held when the claim is made: objective tests by qualified people, using methods the field accepts.",
          "**Who it binds:** staff and agents who know of the order, for stated or implied claims. Evolv must record each unique ad and each related complaint for 10 years.",
          "**How Evolv words it now:** Express 11.0 (2026-12-17) names its baseline, calls its tests internal, reports median alert cuts at early-release sites (23% at schools, 28% at hospitals) and says detection at low settings is not guaranteed."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "ARR",
              "$140.5 million, up 20%",
              "2026-09-30, Q3 release"
            ],
            [
              "Customers; systems deployed",
              "1,350+; 10,000+",
              "2026-09-30; 2026-12-10, Evolv release"
            ],
            [
              "Signed contract value not yet earned",
              "$325.8 million",
              "2026-09-30, 10-Q"
            ],
            [
              "Typical first contract term",
              "About 4 years",
              "10-K for 2025"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The customer success manager (CSM) sits on the Customer Experience team in the Revenue Organization. After Sales signs a venue, the CSM runs go-live with Program Management, Technical Sales and Solutions and Support, trains staff on site and through Evolv Academy courses, and holds QBRs from dashboards of scans, alerts and detections. At-risk venues go to the Red Accounts team. The goal is a clean renewal, often with Gen2 or eXpedite added: that is where ARR grows.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What must be true before anyone at Evolv claims something about detection, false alarms, speed or labor cost?",
        "a": "The claim must not mislead, and when it is made it must be backed by competent and reliable evidence: objective tests by qualified people with accepted methods. The 2024 FTC order binds employees who know of it and covers implied claims too."
      },
      {
        "q": "A venue raises its sensitivity setting. What happens at the gate, and what can help?",
        "a": "More people alert, so more secondary searches: more screeners or longer lines. Bags cause many alerts, so a clear bag rule or sending bags through eXpedite lets Express run at a higher setting with fewer alerts."
      },
      {
        "q": "How does Evolv make money, and which number shows it?",
        "a": "Mostly multi-year subscriptions, either leased hardware or purchased hardware plus a subscription, typically four years. ARR was $140.5 million on 2026-09-30, up 20%."
      }
    ],
    "sources": [
      {
        "title": "Evolv Technology Reports Third Quarter Financial Results (Business Wire), November 10, 2026",
        "url": "https://www.financialcontent.com/article/bizwire-2026-11-10-evolv-technology-reports-third-quarter-financial-results",
        "why": "ARR, its definition, new customers, 2026 guidance"
      },
      {
        "title": "Evolv Technologies: Form 10-Q for the third quarter of 2026, commitments and contingencies note, filed November 10, 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/R19.htm",
        "why": "SEC settlement in principle, investor and derivative settlements"
      },
      {
        "title": "Evolv Technologies: Form 10-K for 2025, filed in 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/1805385/000180538526000012/evlv-20251231.htm",
        "why": "Sales models, four-year terms, resellers, Red Box, sites and entrances, SAFETY Act, competing technologies, 2025 revenue"
      },
      {
        "title": "FTC v. Evolv Technologies Holdings: Stipulated Order for Permanent Injunction and Other Relief, entered December 5, 2024",
        "url": "https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf",
        "why": "The ten claim topics, the evidence standard, who it binds, record keeping"
      },
      {
        "title": "Evolv Announces Express 11.0, Advancing Firearm Detection While Reducing Alerts, December 17, 2026",
        "url": "https://ir.evolvtechnology.com/news/press-releases/detail/302/evolv-announces-express-11-0-advancing-firearm-detection-while-reducing-alerts",
        "why": "Alert reductions at beta sites, the 1 to 100 slider, how claims are worded"
      },
      {
        "title": "Evolv Surpasses 10,000 Systems Deployed Globally, December 10, 2026",
        "url": "https://ir.evolvtechnology.com/news/press-releases/detail/301/evolv-surpasses-10000-systems-deployed-globally-demonstrating-scale-of-ai-powered-weapons-detection",
        "why": "Systems, customers, SAFETY Act Designation for Express and eXpedite"
      },
      {
        "title": "Hollywood Park Renews Partnership with Gen2 Upgrade, November 24, 2026",
        "url": "https://ir.evolvtechnology.com/news/press-releases/detail/300/hollywood-park-renews-partnership-with-gen2-upgrade",
        "why": "A sports renewal with Gen2 and eXpedite; 100+ sports and entertainment venues"
      },
      {
        "title": "Evolv: Unified Screening with Evolv Express and Evolv eXpedite, solution brief, no date shown (data through 2025)",
        "url": "https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf",
        "why": "One school's alert rates by sensitivity level, with and without eXpedite"
      },
      {
        "title": "NCS4, University of Southern Mississippi: Venue Managers Guide for Evaluating Patron Screening (Metal Detectors) Solutions, 2022",
        "url": "https://Ncs4.Usm.edu/wp-content/uploads/2022/05/Venue-Manager-Guide-for-Evaluating-Patron-Screening-Solutions.pdf",
        "why": "Lane roles, what high-throughput systems detect, bags and X-ray, how to test claims"
      },
      {
        "title": "CEIA USA: news, including the Cleveland Browns partnership, June 30, 2026",
        "url": "https://ceia.net/news.aspx?sede=usa",
        "why": "A competitor's 2026 stadium win and its OPENGATE 2.0 launch"
      }
    ]
  },
  {
    "id": "mkt-roo",
    "title": "Roo: a marketplace for veterinary shifts and hires",
    "roles": [
      "analyst"
    ],
    "topics": [
      "mkt-roo"
    ],
    "order": 120,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "roo-revenue-operations-analyst.md"
    ],
    "sub": "How Roo earns from relief shifts and hires, who works in an animal hospital, where the shortages are, and who competes",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Roo runs an online marketplace for veterinary staffing. Animal hospitals post relief shifts, meaning short-term cover, and vets and technicians pick them up as independent contractors; the hospital pays a shift price that includes Roo's service fee. When a hospital hires someone it met on those shifts, Roo charges a one-time placement fee. That business, Relief-to-Hire, is what this job builds and measures.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Size:** over 30,000 professionals, over 10,000 hospitals and more than 5 million hours covered (Roo posting, 2026-12-22). Private, no revenue published; its last round was an $11 million Series A (2023-01-18), and SEC records show no newer offering (checked 2026-12-23).",
          "**Who works in a clinic:** 91,100 vets, 131,400 technicians and 132,100 assistants (2025), each up about 9% by 2035. Most openings replace leavers: about 13,400 technician openings a year, but only 12,300 new technician jobs in ten years (BLS).",
          "**Shortage, but local:** an AVMA-commissioned forecast says US vet schools should meet national demand through 2035 (press report, 2024-11-25), so gaps are by town, day and type of shift. Canada projects a strong risk of vet shortage through 2035 (2026-10).",
          "**Competitors:** salaried relief firms such as IndeVets (250+ vets in 36 states, 2026-12), relief scheduling software such as Serenity Vet (launched 2025-12-03, press report), recruiters and job boards.",
          "**What changed:** Roo Uni for vet student externships (2025-08-19, press report), an Analytics Center with fill rate and cancellations by location (2026-07-22), and locum shifts around Toronto (2026-09-10)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Relief-to-Hire turns trial shifts into hires, and this job makes that revenue visible: clean stages, a weekly scorecard and invoices that match.",
          "**Who are our competitors?** IndeVets, Serenity Vet, recruiters and job boards. Roo's edge is that both sides try the fit on real shifts first.",
          "**What would you improve?** I cannot see the data yet, so I would first learn how placement credit is split between relief and Relief-to-Hire, and how long a mutual match takes to become a hire in each city.",
          "**How does Roo make money?** A service fee inside each shift price, charged 72 hours before the shift, and a one-time placement fee: 20% of first-year base up to $40,000 for a vet, $1,000 to $4,000 for a technician."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling Roo an agency that employs vets. Its relief professionals are independent contractors; IndeVets is the salaried model.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating fill rate as the whole story. Booked shifts get cancelled, and hospitals raise prices to fill hard ones, so ask whether filled means booked or worked.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Counting one placement twice. A hire can follow relief shifts and outreach by two teams; the fee is earned once, so the credit is split.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Hospitals post shifts free; Roo suggests a price from location, day, type of work and length, and the hospital may change it. The hospital picks a professional, is charged 72 hours before the shift, and Roo pays the professional within a few business days. For a hire, the hospital flags interest after a shift, Roo confirms the professional's interest, the two negotiate, and Roo invoices the fee once an offer is accepted.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Independent clinics:** the owner or practice manager (who runs staff, schedules and budget) books shift by shift.",
          "**Hospital groups:** companies that own many clinics and buy centrally. Mars Veterinary Health (Banfield, VCA, BluePearl) runs 3,000 clinics worldwide (2026-12); some of Roo's largest accounts book well over 100 shifts a year (2026-07).",
          "**Supply side:** vets, and technicians in Roo tiers from vet assistant to specialty or emergency. Credentials are covered in Penn Foster Group: online career training paid by employers."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Relief and locum:** short-term cover by someone not on staff; Canada says locum.",
          "**Fill rate:** shifts filled divided by shifts posted.",
          "**Liquidity:** how fast each side finds a match in one city; it differs city by city.",
          "**Take rate:** the share of the hospital's payment that Roo keeps (not published).",
          "**Repeat use:** the share of hospitals and professionals who come back."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Network",
              "30,000+ professionals; 10,000+ hospitals",
              "2026-12-22, Roo posting"
            ],
            [
              "Placement fee: vet; technician",
              "20% of first-year base up to $40,000; $1,000 to $4,000",
              "read 2026-12-23, Roo policy"
            ],
            [
              "US technicians; openings a year",
              "131,400; about 13,400",
              "2025; 2025 to 2035, BLS"
            ],
            [
              "Veterinarians in Canada",
              "12,600; strong risk of shortage",
              "2025; projections from 2026-10-30"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The analyst serves Relief-to-Hire, which runs on messages and spreadsheets today. The job builds its CRM pipeline (relief match, interest from one side, interest from both sides, closed placement), the weekly scorecard and forecast, fair credit across business units, and automated invoicing with Platform and Finance, then takes it to Canada. A vet placement can bring up to $40,000, so clean stages shape how leaders read growth.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does Roo earn money on a shift, and on a hire?",
        "a": "A service fee inside the shift price the hospital pays, charged 72 hours before the shift. For a hire, a one-time placement fee: 20% of first-year base salary up to $40,000 for a vet, and $1,000 to $4,000 for a technician by tier."
      },
      {
        "q": "Is there one national vet shortage? Answer for the US and for Canada.",
        "a": "US: an AVMA-commissioned forecast (2024) says vet schools should meet national demand through 2035, so gaps are local and by shift. Canada: federal projections (2026) see a strong risk of veterinarian shortage through 2035."
      },
      {
        "q": "Name three kinds of competitor.",
        "a": "Salaried relief firms such as IndeVets; relief scheduling software such as Serenity Vet; recruiters and job boards for permanent hires, plus the relief vets a clinic already knows."
      }
    ],
    "sources": [
      {
        "title": "Roo: Revenue Operations Analyst, Greenhouse job 5519107008, posted 2026-12-22",
        "url": "https://job-boards.greenhouse.io/roo/jobs/5519107008",
        "why": "Network size, Relief-to-Hire, the four stages, attribution, invoicing and the Canada plan (read 2026-12-23)"
      },
      {
        "title": "Roo: Veterinary hospital FAQs",
        "url": "https://www.roo.vet/veterinary-hospitals/faqs",
        "why": "Prices include Roo's service fee and depend on location, day, type of work and length; charged 72 hours before; independent contractors; no membership fees (read 2026-12-23)"
      },
      {
        "title": "Roo: Hospital conduct guidelines, Career Placement policy",
        "url": "https://www.roo.vet/conduct-guidelines/hospitals",
        "why": "Placement fees for vets and technician tiers; refunds when a hospital cancels (read 2026-12-23)"
      },
      {
        "title": "Roo launches in the Greater Toronto Area (Roo release on Business Wire, BNN Bloomberg copy), 2026-09-10",
        "url": "https://www.bnnbloomberg.ca/press-releases/2026/09/10/roo-launches-in-the-greater-toronto-area-bringing-flexible-locum-staffing-support-to-canadian-veterinary-professionals-and-clinics/",
        "why": "Canada launch with locum shifts; professionals paid within a few business days"
      },
      {
        "title": "BLS: Occupational projections and worker characteristics, 2025 to 35",
        "url": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
        "why": "Jobs in 2025, growth, openings and pay for veterinarians, technicians and assistants"
      },
      {
        "title": "Employment and Social Development Canada, COPS: Veterinarians (NOC 31103), 2026 to 2035",
        "url": "https://occupations.esdc.gc.ca/sppc-cops/occupationsummarydetail.jsp?tid=137",
        "why": "Strong risk of shortage through 2035; 12,600 employed in 2025"
      },
      {
        "title": "Mars Veterinary Health: home page",
        "url": "https://www.marsveterinary.com/",
        "why": "3,000 clinics worldwide and over 12,000 veterinarians (read 2026-12-23, no date shown)"
      },
      {
        "title": "IndeVets: home page",
        "url": "https://indevets.com/",
        "why": "The salaried relief model: 250+ veterinarians in 36 states (read 2026-12-23)"
      },
      {
        "title": "Veterinary Practice News: New analytics platform bolsters veterinary workforce management, 2026-07-22",
        "url": "https://www.veterinarypracticenews.com/new-analytics-platform-bolsters-veterinary-workforce-management/",
        "why": "Roo's Analytics Center; enterprise accounts book over 100 relief shifts a year (press report)"
      },
      {
        "title": "Veterinary Practice News: Vet colleges set to meet pet care demand through 2035, study finds, 2024-11-25",
        "url": "https://www.veterinarypracticenews.com/veterinary-colleges-meet-demand-2035/",
        "why": "The AVMA-commissioned forecast of vet supply and demand (press report)"
      }
    ]
  },
  {
    "id": "mkt-rainfocus",
    "title": "RainFocus: software for big company-run events",
    "roles": [
      "support"
    ],
    "topics": [
      "mkt-rainfocus"
    ],
    "order": 130,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "rainfocus-client-care-analyst.md"
    ],
    "sub": "What RainFocus sells to enterprises that run large conferences, who pays whom around an event, the rivals after Cvent bought ON24, and why Client Care tickets spike before and during a show.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "RainFocus sells a cloud platform that large companies use to run their own conferences: registration and payments, session catalogs, speaker and exhibitor portals, meetings, badges and check-in, a mobile app, and virtual or hybrid sessions. Event and marketing teams at companies such as Adobe, Cisco and Oracle buy it; prices are not public. Its pitch is data: attendee and lead data flow into the client's sales and marketing systems, so the event works as a sales channel.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market:** business events drew $1.3 trillion of direct spending worldwide in 2025, 12.2% more than in 2019 (Events Industry Council study, summary of 2026-05-15). US trade shows recover more slowly: the CEIR index (Center for Exhibition Industry Research) was 6.4% under 2019 in 2025, with 2.1% growth forecast for 2026 (IAEE, the exhibitions association, 2026-05). Neither number measures event software.",
          "**Competitors:** Cvent, owned by Blackstone since 2023, is the biggest: 34,000+ organizations use it, it says, and it bought the webinar company ON24 for about $400 million (closed 2026-04-01). Gartner's 2026 report named RainFocus and Cvent Leaders, its top group, and Bizzabo a Visionary.",
          "**What changed:** AI agents reached event tools. RainFocus launched Nexus agents (2026-01-20), MCP connections, a standard way for AI agents to reach event data (2026-07-08), and an Anthropic Connector for running events from Claude (2026-11-10), plus a Base module for small events (2025-12-17).",
          "**RainFocus's position:** founded in 2013 in Utah, backed by JMI Equity and a KKR-led round (2021), with no newer round found. It reported 151% revenue growth for Deloitte's 2026 Fast 500 (2026-11-19); revenue itself is not public."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Your clients run their biggest events on RainFocus, so a fast, calm fix at registration or on show day protects their sales pipeline and your renewal, and that is the moment I want to own.",
          "**Who are our competitors?** Cvent first, now with ON24's webinars; then Bizzabo and smaller platforms such as Swoogo, Stova and vFairs.",
          "**What would you improve?** I would find the tickets that repeat before every show, such as payment or badge questions, and turn the top ones into Help Center articles before the next registration launch.",
          "**When is the desk busiest?** Around each client's own dates: registration launch, deadlines, the final two weeks and the show days. With many clients the peaks overlap, so the desk runs 24/7."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating RainFocus like a consumer ticketing site. It runs companies' own large conferences, for enterprise event and marketing teams.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting $1.3 trillion as the software market. It is all direct spending on business events.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating a show-day ticket like any other. A check-in or badge fault during a live event is urgent at any hour.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Judging events on attendance alone. Clients judge them on the sales pipeline, so a lead or data sync fault hurts as much as a broken page.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Three groups pay around a first-party event, one a company hosts itself. Attendees pay the host registration fees, priced by package and attendee type. Exhibitors and sponsors pay the host for booths and sponsorships, and buy lead scanners in RainFocus's exhibitor portal. The host pays RainFocus under a contract whose terms are not public, and judges it by data: leads and attendee activity sent on to its marketing and sales systems. Payments also bring refunds and card security rules (RainFocus shows PCI DSS, the card industry's security standard).",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the event lifecycle, seen from Client Care",
        "ul": [
          "**Build, months before:** registration paths, packages, emails and integrations get set up: configuration questions.",
          "**Registration opens:** traffic spikes, with payment failures, discount codes, sign-in and confirmation emails.",
          "**Weeks before:** the session catalog goes live and speaker and exhibitor portal deadlines hit: capacity, waitlists, lead scanner orders.",
          "**Show days:** check-in kiosks, badge printing, session scanning, lead retrieval, the app and hybrid streams. Minutes matter, at any hour.",
          "**After:** lead exports, reports, surveys and the last refunds. (This order is inferred from the product pages and the posting.)"
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Buyers:** enterprise event and marketing teams, such as Adobe, Cisco, IBM, Oracle and VMware (posting) and Red Hat, Broadcom and NetApp (site).",
          "**Users:** the client's event managers and admins. The posting says Client Care assists customers' own technical support, so attendees usually reach the client first.",
          "**Also served:** speakers, exhibitors and sponsors, through their portals.",
          "**Renewal:** judged on the season's events: uptime, clean data and the sales pipeline credited to events (inference)."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "Direct spending on business events, world",
              "$1.3 trillion in 2025, 12.2% over 2019",
              "2026 study, Events Industry Council"
            ],
            [
              "US exhibitions against 2019",
              "6.4% under (index 93.6)",
              "2026-05-08, CEIR via IAEE"
            ],
            [
              "Cvent's customers",
              "34,000+ organizations",
              "2026-04-01, Cvent"
            ],
            [
              "ON24 price paid by Cvent",
              "About $400 million, $8.10 a share",
              "2025-12-30, SEC filing"
            ],
            [
              "RainFocus revenue growth",
              "151%, Deloitte Fast 500",
              "2026-11-19, RainFocus"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "Client Care sits in the Client Success department's Shared Services team, open 24/7, with a twin posting in Manila. Analysts own cases by ticket and chat, judge risk and severity, write case notes and Help Center articles, and keep each case inside its SLA (the agreed response and resolution times). A fast, calm fix during a live event is what keeps the client for its next season of events.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Name the three groups that pay around a RainFocus event, and what each pays for.",
        "a": "Attendees pay the host registration fees; exhibitors and sponsors pay the host for booths, sponsorships and lead scanners; the host company pays RainFocus for the platform."
      },
      {
        "q": "Why do Client Care tickets spike before and during a show?",
        "a": "Registration launch, deadlines and the show days push many people through payment, sign-in, badges, scanning and the app at once, during the client's biggest marketing moment."
      },
      {
        "q": "Who is RainFocus's biggest rival, and what did it do in 2026?",
        "a": "Cvent, owned by Blackstone. It closed its purchase of ON24 on April 1, 2026, and was named a Leader with RainFocus in Gartner's 2026 report."
      }
    ],
    "sources": [
      {
        "title": "RainFocus: Client Care Analyst (Remote) posting on Lever, open December 23, 2026",
        "url": "https://jobs.lever.co/rainfocus/18d7cb7c-61de-4e0d-abc6-03a744006a92",
        "why": "The team, 24/7 hours, SLA targets, success measures and named Fortune 500 clients"
      },
      {
        "title": "RainFocus: home page, read December 23, 2026",
        "url": "https://rainfocus.com/",
        "why": "Product areas, named customers, Deloitte Fast 500 rank and 151% revenue growth"
      },
      {
        "title": "RainFocus: About us, read December 23, 2026",
        "url": "https://rainfocus.com/company/about-us",
        "why": "Founded 2013, founder and CEO, the KKR-led Series C of 2021 with JMI Equity"
      },
      {
        "title": "PR Newswire: RainFocus news releases, read December 23, 2026",
        "url": "https://www.prnewswire.com/news/rainfocus/",
        "why": "2025 and 2026 launches: Base, Nexus, MCP profiles, Sales Module, Anthropic Connector"
      },
      {
        "title": "RainFocus: Named a Leader in the 2026 Gartner Magic Quadrant for the third year, March 30, 2026",
        "url": "https://www.rainfocus.com/company/news-press/rainfocus-named-a-leader-in-the-2026-gartner-magic-quadrant-for-event-marketing-and-management-platforms-for-third-consecutive-year/",
        "why": "Leader for the third year; nine vendors evaluated"
      },
      {
        "title": "Bizzabo: Named a Visionary in the 2026 Gartner Magic Quadrant, March 26, 2026",
        "url": "https://www.bizzabo.com/blog/2026-gartner-magic-quadrant-visionary",
        "why": "Bizzabo's placement in the same report"
      },
      {
        "title": "Cvent: Cvent Closes Acquisition of ON24, April 1, 2026",
        "url": "https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24",
        "why": "The ON24 deal closed; 34,000+ organizations use Cvent"
      },
      {
        "title": "BizBash: Blackstone to Acquire Cvent for $4.6 Billion, March 14, 2023",
        "url": "https://www.bizbash.com/corporate-events/blackstone-to-acquire-cvent-for-4-6-billion",
        "why": "Press report: Cvent's owner and the price"
      },
      {
        "title": "IAEE: The numbers are in on what's next for B2B exhibitions, May 8, 2026",
        "url": "https://www.iaee.com/2026/05/08/the-numbers-are-in-on-whats-next-for-b2b-exhibitions/",
        "why": "CEIR index 93.6 in 2025, 6.4% under 2019; attendance up 4.7%"
      },
      {
        "title": "IAVM: EIC releases 2026 Global Economic Significance of Business Events executive summary, May 15, 2026",
        "url": "https://blog.iavm.org/eic-releases-2026-global-economic-significance-of-business-events-executive-summary/",
        "why": "Industry body study: $1.3 trillion direct spending and 1.65 billion participants in 2025"
      }
    ]
  },
  {
    "id": "mkt-sereact",
    "title": "Sereact: AI robots that pick single items in warehouses",
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "topics": [
      "mkt-sereact"
    ],
    "order": 150,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "sereact-customer-success-manager-north-america.md"
    ],
    "sub": "How robot piece picking works in a warehouse, the station numbers a customer watches, how robots are paid for, and where a North American customer success manager fits",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Sereact, from Stuttgart, sells robot stations run by Cortex, its AI model, which pick and sort single items without training on each one. They work at AutoStore ports, where a storage grid brings bins to the picker, at put walls and on returns lines, for retailers, grocers and 3PLs (third-party logistics firms). Many customers buy them as a service, paying for robots that perform. This job owns North American customers after signature, through go-live, renewal and expansion.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Market:** transport and logistics robots led professional service robot sales in 2025: 117,500 sold, up 21% (IFR, 2026-09-30). AutoStore, the storage grid many robot pickers work at, grew revenue 38% to USD 192 million in Q3 2026.",
          "**Competitors:** RightHand Robotics, Nomagic and OSARO in piece picking; Berkshire Grey in picking and sorting; robot AI labs such as Physical Intelligence and Skild AI (press report, 2026-04-27). Covariant's founders and about a quarter of its staff joined Amazon on 2024-08-30.",
          "**What changed:** a $110 million Series B (2026-04-27), a Boston office (June 2026), a Teradyne Robotics partnership for Universal Robots arms (2026-10-21), and returns programs with Zalando and CEVA, Otto Group, and BESTSECRET (25 stations planned).",
          "**Its position:** 300+ live systems in Europe and the US and over 2 billion production picks (company site, read 2026-12-23), up from 200+ and 1 billion in April 2026. Revenue is not public; it had raised over $140 million by April 2026 (press report)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Sereact is moving from single stations to fleets and building North America now; the first sites' results decide the next orders.",
          "**Who are our competitors?** RightHand, Nomagic and OSARO in piece picking, the robot AI labs, and, at many sites, people at the port.",
          "**What would you improve?** From the outside: site reports that split lost picks between the robot and the flow around it, so customers see their part.",
          "**Picks per hour are 20% under target after go-live. What do you do?** Split the loss: the robot (grasp success, interventions, uptime) or the flow (slow ports, item data, order release). Then agree a dated recovery plan with Deployment and Support.",
          "**How is a second site sold?** With proof from the first: its numbers against the contract and a reference visit. Paxon, a 3PL, went from 2 robots in 2025 to 10 ordered by 2026-12-15."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Quoting a success rate without its definition. Sereact's site shows over 99% pick success and 98% first-attempt success; say which, on which items, over what period.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Blaming the robot for every miss. A station picks only what reaches it, so a slow port, missing totes or bad item data cut picks per hour too.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Thinking a service contract removes renewal risk. Customers pay for robots that work, so missed numbers show up at renewal and in the next order.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Retailers, grocers and 3PLs buy robot picking to fill orders and handle returns with fewer people per shift; Sereact claims one robot does the work of 3 to 4.5 full-time staff, depending on shifts. The robot works at a goods-to-person port, where a grid such as AutoStore brings bins to it; at a put wall, a rack of slots, one per order; at induction, placing items one at a time onto a sorter that routes each one; or on a returns line. The customer's WMS (warehouse management system) holds orders and stock, and its WCS (warehouse control system) runs ports, conveyors and sorters in real time. Supply chain cases out loud walks through the warehouse flow and WMS sizing; Freight cost analysis covers choosing a 3PL.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how robots are paid for",
        "ul": [
          "**Robotics-as-a-Service (RaaS):** a recurring fee for working robots, with software, updates and support. IFR says sales are still the main channel for logistics robots, but RaaS is growing and already dominant in the US (2026-09-30).",
          "**Purchase or lease:** the customer owns or finances the hardware. A Sereact finance posting names RaaS, equipment leasing and customer financing (2026-05-05).",
          "**What renews:** under RaaS, the whole fee; after a purchase, usually the software and service contract (general practice; Sereact does not publish its terms)."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: station numbers",
        "table": {
          "head": [
            "Metric",
            "What it counts",
            "Sereact's public figure",
            "As of"
          ],
          "rows": [
            [
              "Units per hour (UPH)",
              "Items picked per hour",
              "300 to 450+ typical; peaks of 600 to 650+",
              "Site, read 2026-12-23"
            ],
            [
              "First-grasp success",
              "Picks that work on the first try",
              "Over 99%; the site now also shows 98% first attempt",
              "2026-06-12; 2026-12-23"
            ],
            [
              "Mispicks",
              "Wrong item, two items, or damage",
              "99.99% accuracy at Paxon",
              "2026-12-15"
            ],
            [
              "Remote help rate",
              "Picks a remote person must help",
              "About 1 in 53,000",
              "2026-04-27"
            ],
            [
              "Uptime, mean time to repair",
              "Share of planned time the cell can run; average time to fix a fault",
              "99.9% uptime claimed; repair time not published",
              "Site, read 2026-12-23"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The CSM takes each North American account from Sales at handover. Deployment builds the station up to the Site Acceptance Test, which checks it against the contract's acceptance criteria. The CSM then tracks station KPIs against service levels with Deployment and Support, shows value in quarterly and executive business reviews, owns renewals, and finds expansion with Sales. Two customers on a June 2026 panel took about six months from pilot to production, then about two weeks to expand. The bonus is tied to retention, expansion and customer outcomes.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Which numbers show whether a robot picking station is healthy, and why agree their definitions first?",
        "a": "Units per hour, first-grasp success, mispicks, remote help per pick, uptime and mean time to repair. Vendors count them differently, for example first attempt against eventual success, so agree the definition, items and period before go-live."
      },
      {
        "q": "Picks per hour fall at one station while grasp success and uptime hold. Where do you look?",
        "a": "At the flow around the robot: how fast the port presents bins, missing totes, item data and order release. The robot can only pick what reaches it."
      },
      {
        "q": "What renews under Robotics-as-a-Service, and what after a purchase?",
        "a": "Under RaaS the whole fee for working robots, so site results drive it. After a purchase, usually the software and service contract; growth comes from more stations, sites and uses."
      }
    ],
    "sources": [
      {
        "title": "Sereact job board on Ashby (public posting API): Customer Success Manager, North America, published December 22, 2026, and other postings",
        "url": "https://api.ashbyhq.com/posting-api/job-board/sereact?includeCompensation=true",
        "why": "The job's duties and team; as-a-service buying, KPIs and the Site Acceptance Test in other postings"
      },
      {
        "title": "Sereact: home page, read December 23, 2026",
        "url": "https://sereact.ai/",
        "why": "Live systems, production picks, pick rates, success and uptime claims, use cases, AutoStore integration"
      },
      {
        "title": "Sereact: Paxon expands its fleet to 10 AI-powered robots from Sereact, December 15, 2026",
        "url": "https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact",
        "why": "Expansion from 2 to 10 robots; 99.99% accuracy"
      },
      {
        "title": "Sereact: MS Direct and BESTSECRET start live operations of a dual-arm returns program, November 30, 2026",
        "url": "https://sereact.ai/posts/ms-direct-and-bestsecret-start-live-operations",
        "why": "Returns handling for fashion; 25 stations planned"
      },
      {
        "title": "Universal Robots: Teradyne Robotics and Sereact partner to scale physical AI for retail and logistics, October 21, 2026",
        "url": "https://universal-robots.com/news-and-media/news-center/teradyne-robotics-and-sereact-partner-to-scale-physical-ai-solutions-for-retail-and-logistics/",
        "why": "Partnership, use cases, Zalando and CEVA returns, Boston office"
      },
      {
        "title": "International Federation of Robotics: Global Sales of Professional Service Robots Surge 24%, September 30, 2026",
        "url": "https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent",
        "why": "Transport and logistics robot sales in 2025; RaaS growth and US dominance"
      },
      {
        "title": "AutoStore: Q3 2026 financial results, November 5, 2026",
        "url": "https://www.autostoresystem.com/hubfs/02%20Website/Investor%20relations/2026%20Documents/Q3%202026/Q3%202026%20Quarterly%20Press%20Release.pdf?hsLang=en",
        "why": "Revenue, order intake and installed systems of the main goods-to-person grid"
      },
      {
        "title": "Amazon: An update on how we're accelerating the use of AI in robotics at scale, August 30, 2024",
        "url": "https://www.aboutamazon.com/news/company-news/amazon-covariant-ai-robots",
        "why": "Covariant's founders and about a quarter of its staff join Amazon; non-exclusive license"
      },
      {
        "title": "SiliconANGLE: Sereact raises $110M to scale its AI robotic brain and expand into the US, April 27, 2026 (press report)",
        "url": "https://siliconangle.com/2026/04/27/sereact-raises-110m-scale-ai-robotic-brain-expand-us/",
        "why": "Series B, total raised, Cortex 2.0, systems and picks in April 2026, rivals named"
      },
      {
        "title": "MassRobotics: Sereact opens Massachusetts headquarters in US expansion, June 12, 2026",
        "url": "https://www.massrobotics.org/sereact-opens-massachusetts-headquarters-in-u-s-expansion/",
        "why": "Boston office, first-grasp claim, remote help rate, customers' pilot to production time"
      }
    ]
  },
  {
    "id": "mkt-imanage",
    "title": "iManage: document and deal closing software for law firms",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-imanage"
    ],
    "order": 160,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "imanage-customer-success-manager-closing-folders.md"
    ],
    "sub": "What iManage sells and to whom, how law firms buy and use it, how a corporate deal closes, and where the Closing Folders customer success job fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "iManage sells software, mostly as a cloud subscription, that stores, secures and finds the documents and emails of law firms and corporate legal teams. In 2026 more than 4,000 customers use it, including 79 of the 100 largest US law firms. Closing Folders, bought in 2020, runs the end of a corporate deal: the closing checklist, the signature pages and the closing book. This job keeps deal teams using it, so firms renew and buy more.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**iManage in 2026:** more than 4,000 customers and one million users (2026-12-22); 79% of the Am Law 100, the 100 largest US firms, and 78% of customers on its cloud (2026-05-20). Private, so revenue is not public; Bain Capital has held a minority stake since 2023-04-11.",
          "**Law firms are spending:** in 2025 demand (hours billed) grew the most since the 2008 crisis, rates rose 7.3% and technology spending 9.7% (Thomson Reuters Institute, 2026-01-07).",
          "**Competitors:** NetDocuments for documents, Intapp for ethical walls, Litera Transact and Thomson Reuters HighQ with DealCloser for closings, and plain email with a spreadsheet.",
          "**What changed, AI:** in May 2026 iManage previewed a platform for AI agents; its MCP server (a standard link) lets tools such as Claude use iManage content within each user's rights. Closing Folders added AI checklist import and signature detection, and claims 16,000 transactions a month, against 4,000 in 2020 (vendor claims)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Closings are still largely manual at a deal's riskiest moment, and Closing Folders now uses AI for the checklist and signature pages; turning that into a habit for deal teams is work I want.",
          "**Who are our competitors?** NetDocuments, Litera Transact, HighQ with DealCloser, Intapp for walls, and email with a spreadsheet.",
          "**What would you improve?** After learning the data, I would track each firm's share of deals run in Closing Folders and make a new associate's first closing easy.",
          "**Why is adoption hard at a law firm?** Learning time is not billed, partners decide how teams work, and 90% of legal dollars are billed hourly (2026-01-07); so sell fewer errors and calmer closings."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating the IT contract as adoption: a firm has adopted the tool when associates and paralegals run their next deal in it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying firms avoid AI because it cuts billable hours: they raised technology spending 9.7% in 2025; talk about risk, speed and client service.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing up signing and closing: many deals sign first and close later, once the conditions precedent are met or waived.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Firms earn mostly by billing hours, and pay iManage for the document system plus add-ons such as security, AI and Closing Folders; prices are not published. The document system is the firm's filing cabinet: each matter (one job for one client) has a workspace, each document keeps numbered versions and a profile naming client and matter, and ethical walls keep conflicted lawyers out. Seats and renewals work as in \"B2B SaaS: seats, usage and outcome prices\".",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how a corporate deal closes",
        "ol": [
          "**Checklist:** every document, who drafts and signs it, and each condition precedent, such as a board approval or a regulator's clearance.",
          "**Signatures:** each signer gets a signature packet (their pages from every document) and signs in wet ink or by e-signature; a counterparts clause lets each party sign its own copy.",
          "**Closing:** once the conditions are met or waived, the held signature pages are released and money moves.",
          "**Closing book:** all final signed documents, indexed, for the client.",
          "**Closing Folders:** AI builds the checklist and finds signature pages; it works with DocuSign, OneSpan and wet ink, syncs versions with iManage Work and builds the book."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Users:** associates (salaried lawyers) and paralegals (trained staff who are not lawyers) run checklists and signatures; partners, the owners, lead the deal.",
          "**Buyers:** IT checks security; knowledge management and innovation teams choose tools and train; practice group leaders decide whether their lawyers must use it.",
          "**Renewal and growth:** firms renew when deal teams use it; growth is more practice groups, and iManage Work firms without Closing Folders."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: numbers to know",
        "table": {
          "head": [
            "Number",
            "Value",
            "As of"
          ],
          "rows": [
            [
              "iManage customers and users",
              "4,000+ and one million+",
              "2026-12-22, iManage posting"
            ],
            [
              "Am Law 100 firms using iManage",
              "79%",
              "2026-05-20, iManage release"
            ],
            [
              "Closing Folders transactions a month",
              "16,000 (4,000 in 2020)",
              "2026 brief, vendor claim"
            ],
            [
              "Law firm technology spending growth",
              "9.7% in 2025",
              "2026-01-07, Thomson Reuters Institute"
            ],
            [
              "Legal dollars billed by the hour",
              "90%",
              "2026-01-07, same report"
            ],
            [
              "Law firm demand growth",
              "3.2%, expenses 8.9%",
              "Q3 2026, Thomson Reuters Institute"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The job is on the Closing Folders customer success team: remote in the US, Pacific hours, 4 to 5 trips a year. You map each firm's path to daily use, train everyone from partners to IT administrators through webinars and demos, and write account plans that raise use and find new practice groups for Sales. Renewals and growth depend on that use.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Walk through how a corporate deal closes in five steps, and say what Closing Folders does in each.",
        "a": "Checklist of documents, signers and conditions precedent (the AI importer builds it); conditions met or waived; signature packets signed in wet ink or by e-signature (signature pages found and assigned, DocuSign or OneSpan); held pages released at closing; closing book for the client (built by the product)."
      },
      {
        "q": "At a law firm, who uses Closing Folders, who decides to buy it, and what makes the firm renew?",
        "a": "Associates and paralegals use it while partners lead the deal; IT, knowledge management or innovation teams and practice group leaders decide; the firm renews when its deal teams run their deals in it."
      },
      {
        "q": "Give three numbers with dates about iManage and its market.",
        "a": "More than 4,000 customers and one million users (2026-12-22); 79% of the Am Law 100 (2026-05-20); law firm technology spending up 9.7% in 2025 while 90% of legal dollars are still billed by the hour (2026-01-07)."
      }
    ],
    "sources": [
      {
        "title": "iManage: Customer Success Manager, Closing Folders (West Coast), posting on Greenhouse, posted 2026-12-22, read 2026-12-23",
        "url": "https://job-boards.greenhouse.io/imanage/jobs/4563437009",
        "why": "The duties, the team, Pacific hours and travel; more than 4,000 customers and one million users in 70+ countries"
      },
      {
        "title": "iManage: iManage unveils next evolution of platform at ConnectLive 2026, 2026-05-20",
        "url": "https://imanage.com/resources/resource-center/news/next-evolution-platform-connectlive-2026/",
        "why": "79% of the Am Law 100, 78% of customers on the cloud, the AI platform preview, Ask iManage and the MCP server"
      },
      {
        "title": "iManage: Closing Folders product page, 2026",
        "url": "https://imanage.com/products/closing-folders/",
        "why": "Checklists, signature page recognition, DocuSign, OneSpan and wet ink, closing books, versions synced with iManage Work, deal types"
      },
      {
        "title": "iManage: Closing Folders AI solutions brief (PDF), 2026",
        "url": "https://imanage.com/media/nbvhjunz/26_cf_solutionsbrief_ai.pdf",
        "why": "The AI checklist importer and signature detection; 16,000 transactions a month (vendor claim)"
      },
      {
        "title": "iManage: iManage acquires Closing Folders, leader in legal transaction management, 2020-08-24",
        "url": "https://imanage.com/news-pr/imanage-acquires-closing-folders-leader-in-legal-transaction-management/",
        "why": "When iManage bought Closing Folders, and its 4,000 transactions a month then"
      },
      {
        "title": "Bain Capital: iManage announces strategic growth investment from Bain Capital Tech Opportunities, 2023-04-11",
        "url": "https://www.baincapital.com/news/imanage-announces-strategic-growth-investment-bain-capital-tech-opportunities",
        "why": "Ownership: a minority stake, with iManage still led by its management team"
      },
      {
        "title": "iManage: Security Policy Manager product page, 2026",
        "url": "https://imanage.com/products/security-policy-manager/",
        "why": "Ethical walls at client and matter level that update as lateral hires arrive; AI tools see only what a user may see"
      },
      {
        "title": "iManage Work help: Containers and Documents, read 2026-12-23",
        "url": "https://docs.imanage.com/cloud/cc-help/en-US/Containers_and_Documents.html",
        "why": "Workspaces, folders, numbered versions and profiles with client and matter"
      },
      {
        "title": "Thomson Reuters Institute: 2026 Report on the State of the US Legal Market (PDF), 2026-01-07",
        "url": "https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2026/01/2026-State-of-the-US-Legal-Market.pdf",
        "why": "2025 demand, rates up 7.3%, technology spending up 9.7%, M&A demand up 3.3%, 90% of legal dollars billed hourly"
      },
      {
        "title": "Thomson Reuters Institute: Law Firm Financial Index Q3 2026, 2026-11-03",
        "url": "https://www.thomsonreuters.com/en/institute/reports/lffi-q3-2026-expense-pressure",
        "why": "Q3 2026 demand up 3.2% and direct expenses up 8.9%"
      }
    ]
  }
]);
