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
        "p": "YipitData sells alternative data: sales and market share estimates built from panels of millions of US shoppers' card transactions and receipts, plus business software spend. Hedge funds and other investors use it to read a company's quarter before it reports; brands and retailers such as Ulta Beauty use it to track market share. More than 650 customers buy it as yearly subscriptions (as of 2026-12).",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Market size:** investment managers spent about $2.8 billion on alternative data in 2025, up 17% (analyst estimate: Neudata, 2026-02-23). Brands' spending comes on top.",
          "**Competitors:** for funds, Bloomberg Second Measure (owned by Bloomberg), Consumer Edge (which closed its purchase of Earnest Analytics on 2025-04-28) and M Science (owned by Jefferies); for brands, the store sales data of NIQ and Circana (analyst view).",
          "**What changed:** buyers now pull data into AI tools, and YipitData offers AI agents and MCP servers beside its reports and feeds (as of 2026-12). In August 2026 Reuters reported a possible sale at $2.5 billion to $3 billion (press report); no deal was found by 2026-12-23.",
          "**Its position:** it says it fully owns its consumer and business panels and adds licensed data such as card transactions; it covers 2,600+ public companies and sells one data set to funds and brands alike (company site, read 2026-12-23)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You run your own consumer panel and sell to funds and brands alike. This team makes prospects trust the numbers, and proving a number is the work I want.",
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
        "trap": "Comparing weeks across mismatched calendars. Many retailers use the 4-5-4 calendar, which adds a 53rd week every five or six years (fiscal 2023 was the latest), and Easter moves between March and April.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Vendors gather raw signals: card transactions, receipts that shoppers agree to share, business software spend, and web and app traffic. They match each messy merchant line to a company and brand, correct for panelists who join and leave, and publish growth, market share and customer counts. Buyers subscribe to reports, dashboards and feeds. YipitData's investor contract (June 2026) bills yearly in advance, keeps use inside the customer, and bars training AI models on the data.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Funds:** hedge funds want a company's numbers before earnings; quant funds want point-in-time history (the data as it stood on each past date) to test signals.",
          "**Corporations:** strategy, sales and category teams at brands and retailers; Ulta Beauty uses it for merchandising and assortment (2026-05-12).",
          "**How they buy:** usually a trial, then a yearly contract (YipitData does not publish its steps). A fund's compliance team clears the vendor first, often with a due diligence questionnaire. Renewal follows the track record."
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
        "p": "The job is on the GTM (go-to-market) Data Validation team in the Corporate practice, which wins new brand and retailer accounts. When a prospect's own sales disagree with the panel, you find out why (coverage, retailer mix, calendar), show backtests, and scope what the data can support. That turns a trial into a yearly subscription. The topics \"When two numbers disagree\" and \"Proof of concept, business case and questionnaires\" cover the method.",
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
        "a": "It is de-identified or aggregated, and the contract warrants it holds no MNPI. SEC staff say alternative data does not necessarily contain MNPI, but funds check how it was sourced."
      },
      {
        "q": "How does a panel number become a revenue estimate, and how do you check it?",
        "a": "Measure growth on steady panelists, line it up with the company's fiscal calendar, apply it to past reported revenue, then compare past estimates with what the company later reported."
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
        "url": "https://www.yipitdata.com/press-release",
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
          "**US build-out:** over $250 billion planned through 2035 (2026-07-09), plus $25 billion for HBM packaging in Marcy, New York, from about 2031 (2026-12-17). Up to $6.4 billion of CHIPS Act grants. Idaho wafers from mid-2027, New York from 2030."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Micron says demand exceeds supply through 2028. AI job: better planning sends scarce chips where they matter most. Fab job: better scheduling at Manassas gets more from the same tools.",
          "**Who are our competitors?** Samsung and SK hynix (with Solidigm) in DRAM, HBM and NAND; Kioxia and Sandisk in NAND; and China's CXMT and YMTC, growing with state support (Micron's 10-K).",
          "**What would you improve?** After learning the tools: link supply plans to customer agreements, so a fab slip shows at once which commitments are at risk.",
          "**How long will the shortage last?** Micron sees tight supply through 2028. TrendForce (November 2026) sees NAND contract prices falling from early 2027 and DRAM from early 2028. Plan for both."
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
              "$68 billion, plus or minus $1.5 billion, after a record $63.6 billion in fiscal Q1",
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
        "p": "The AI Product Engineer builds AI tools for finance, supply chain and sales in IT's Business Function team. With supply sold years ahead, better planning protects revenue, and Micron says its AI spending paid back over 10 times in fiscal 2026, mainly through better yield and output in its fabs. The industrial engineer works on scheduling at the Manassas fab, which began 1-alpha DDR4 production in 2026 and will make LPDDR5X for Apple's modems from 2028, backed by about $8.5 billion of commitments. Better scheduling there keeps the bottleneck tools busy (see Semiconductor fab basics), so the fab can ship more while prices are high.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Say in one sentence each what DRAM, NAND and HBM are, and where each goes.",
        "a": "DRAM is fast working memory that forgets without power (servers, phones). NAND flash keeps its data (SSDs, phones). HBM is DRAM stacked beside an AI chip."
      },
      {
        "q": "Who are Micron's rivals in DRAM and NAND, and about what share does Micron have?",
        "a": "DRAM: Samsung 38%, SK hynix 29%, Micron 21%. NAND: Samsung, SK hynix with Solidigm, Kioxia and Sandisk, with Micron at 14.5% (TrendForce, third quarter of 2026)."
      },
      {
        "q": "Why might memory prices turn down, and when?",
        "a": "High prices bring new fabs, so supply catches up. TrendForce (November 2026) sees NAND contract prices falling from early 2027 and DRAM from early 2028, sooner if server demand slows."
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
      },
      {
        "title": "TrendForce: NAND flash prices set to decline in 2027, November 19, 2026",
        "url": "https://www.trendforce.com/presscenter/news/20261119-13314.html",
        "why": "Analyst view: NAND contract prices fall from early 2027"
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
        "p": "Freestar sells ad space for over 1,000 websites and apps, such as Fortune and the Boston Globe. Its header bidding code asks Amazon and many ad exchanges for bids at once, and Google competes in the ad server. Freestar's yield team tunes the prices. Freestar keeps a share of the ad revenue and sends each publisher one payment for all of it. Stagwell, an agency holding company, bought it in October 2026.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market:** publishers without a large ad operations team hand their ad space to a monetization partner, which runs the auctions for a share of the revenue. No public count sizes this niche. Freestar usually wants 1,000,000 pageviews a month (read 2026-12-23).",
          "**Competitors (our reading; Freestar names none):** Raptive, Mediavine, Ezoic, Playwire, Publift and Venatus, plus publishers' own header bidding setups. Mediavine publishes its split: 75% to the publisher, rising to 90% for the largest sites (sites launched from 2026).",
          "**What changed:** AI answers in search send fewer visitors. Pew found clicks on a result in 8% of Google visits with an AI summary, against 15% without (March 2025 data). In July 2026 PubMatic dropped its header bidding code for websites and recommended Playwire to its roughly 250 users (press report).",
          "**Freestar's position:** over $1 billion of revenue driven for publishers in ten years (Stagwell, 2026-10-26). Stagwell paid $50.0 million, plus up to $60.0 million more on earnings targets and a share of earnings above them (its quarterly filing, October 2026). Freestar's own revenue and split are not public."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** This team supports month-end revenue share, payout and invoice reconciliation. One on-time payment works only if every partner's number is traced, and that is the work I want.",
          "**Who are our competitors?** Raptive, Mediavine, Ezoic, Playwire, Publift and Venatus, and big publishers' own header bidding setups.",
          "**What would you improve?** I would ask first. If publishers see only the daily estimate and the payment, a monthly bridge by partner, from estimate to payout, could cut payout tickets.",
          "**What does the Stagwell deal change?** Staff and leaders stayed (press report). Stagwell plans to run Freestar's inventory through its AI Media Machine, and buying Future B2B (closing early 2027) gives Freestar more properties to sell."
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
              "$50.0 million, plus up to $60.0 million on targets and a share of earnings above them",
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
        "a": "Buyers report daily estimates. At month end each removes invalid traffic, sets its final number and pays. Freestar checks each payment, keeps its share and sends the publisher one sum."
      },
      {
        "q": "Name four competitors and one change in the market in 2025 or 2026.",
        "a": "Raptive, Mediavine, Ezoic and Playwire. AI summaries cut clicks to publishers: Pew found clicks in 8% of visits with a summary, against 15% without (March 2025)."
      },
      {
        "q": "What did Stagwell pay for Freestar, and what does it plan?",
        "a": "$50.0 million, plus up to $60.0 million on earnings targets and a share of earnings above them. It plans to run Freestar's inventory through its AI Media Machine."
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
        "url": "https://www.webdisclosure.com/press-release/the-harris-poll-nasdaq-stagwell-stgw-to-acquire-future-b2b-the-business-to-business-media-and-marketing-division-of-future-plc-F2K7BHNY1aH",
        "why": "Freestar helps over 1,000 properties; the Future B2B deal lets Freestar market a larger portfolio."
      },
      {
        "title": "Freestar: Contact Us",
        "url": "https://freestar.com/contact-us/",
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
          "**The market.** Home insurance where disasters set the price; Kin's 14 states hold half of the US market by its own count (2026-11-10). Since Florida's 2022 legal reforms, Citizens, the state-backed insurer of last resort, fell from 1,036,913 policies (2024-10-31) to 196,179 (2026-11-30).",
          "**How Kin earns.** The exchanges collect the premium, pay claims and buy reinsurance (insurance for insurers). Kin manages them as attorney-in-fact: for its Arizona exchange the fee is capped at 17% of earned premium for sales and underwriting plus 5% for claims (June 2025 agreement).",
          "**The engine.** Kin sells direct, without independent agents. 91% of customers renew when offered, and renewals earned a 50% margin in Q3 2026. Kin spent that on record new sales, so it posted a $3.7 million adjusted EBITDA loss (profit before interest, tax and noncash costs). Cross-sell adds auto insurance and home equity lines.",
          "**What changed.** On June 1, 2026 Florida reinsurance prices fell 15% to 20%, risk-adjusted (Guy Carpenter, a broker); Kin says its exchanges paid 25% less per dollar of cover. Kin cut South Florida rates by over 20% (2026-09-14), citing legal reforms. It is private, with no public IPO filing (checked 2026-12-23)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You sell direct, so quote, policy and renewal data are yours, and AI agents now work in that path. Keeping them healthy and measurable is the work I want.",
          "**Who are our competitors?** Kin names none; I would say Florida insurers such as Universal, HCI, Heritage and Slide, Citizens as the last resort, national carriers, and insurtechs such as Hippo and Lemonade.",
          "**What would you improve?** I'd ask how you measure today, then build one funnel by channel, from quote to first renewal, with cost per policy, so prompt tests are judged by policies bound."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Don't quote a bind rate for Kin: it publishes growth rates, 91% renewal and a $2,303 average new home premium (Q3 2026). Its $63.7 million is revenue, not premium; the premium belongs to the exchanges.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Don't read a rising loss ratio (claims divided by premium) as failure: Kin's exchanges ran an adjusted 25.3%, after reinsurance recoveries, through September 30, 2026, partly because Kin grows where reinsurance costs less.",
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
              "Home customers who add auto or a home loan, divided by home customers (our definition; Kin gives none)",
              "About 10% a few months after launch (2026-02-23)"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The posting puts this seat in Revenue Operations, keeping the AI agents behind sales and cross-sell healthy: QA, agent health dashboards, and A/B tests of models, prompts or workflows with clean test and control environments. The agents work at quote and bind, where Growth Revenue (fees on first-term premium) starts, and at cross-sell to existing customers. For the methods, see \"Agents that act, and their limits\", \"Does the AI work? Test sets and graders\" and \"A/B tests: design, pitfalls and the readout\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does Kin earn money if the exchanges hold the premium?",
        "a": "Kin manages the exchanges for fees: in the Arizona one, up to 17% of earned premium for sales and underwriting plus 5% for claims. It adds loan income and commissions."
      },
      {
        "q": "What happened to reinsurance prices at June 1, 2026, and why does it matter to sales?",
        "a": "Guy Carpenter saw Florida prices fall 15% to 20%; Kin's exchanges paid 25% less per dollar of cover. Cheaper cover leaves room for lower rates, which helps quotes become policies."
      },
      {
        "q": "Define bind rate and renewal rate, and give Kin's public figure for one.",
        "a": "Bind rate: quotes that become policies in a set window, divided by quotes. Renewal rate: policies renewed divided by policies offered renewal; Kin's was 91% in Q3 2026."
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
        "why": "A competitor: $506.6 million of gross premiums written in Q3 2026, the Citizens takeout program,."
      },
      {
        "title": "SEC EDGAR, filing list for Kin Insurance, Inc. (CIK 0001708354), read December 23, 2026",
        "url": "https://data.sec.gov/submissions/CIK0001708354.json",
        "why": "Only private offering notices (Form D), the newest dated January 31, 2024; no IPO registration."
      },
      {
        "title": "Kin Insurance: Kin Lowers South Florida Home Insurance Rates by More Than 20%, September 14, 2026",
        "url": "https://www.kin.com/news/kin-lowers-south-florida-home-insurance-rates/",
        "why": "The cut of more than 20%, and its stated reason: legal reforms and fewer lawsuits"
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
        "p": "Torc, part of Daimler Truck, is building Level 4 software to drive a Freightliner truck on highways with no one in the cab. Carriers would use it hub to hub: people drive the first and last miles, and the truck drives the long middle. Its first hub is on Interstate 35 in Fort Worth, Texas. Tests still carry a safety driver, and paid freight is planned from 2027.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Why trucking wants it:** trucks carry 72.7% of US freight by weight (2024, ATA, industry body) and cost $2.336 a mile to run (2025, ATRI, industry body), but a person may drive only 11 hours in a 14-hour window (FMCSA rule).",
          "**Who runs driverless now:** Aurora, in Texas since May 2025, with an observer in the driver's seat until new trucks launched on 2026-07-22; Kodiak, in the Permian oil fields since December 2024 and from Dallas to Houston since 2026-12-05; and Gatik, with medium-duty trucks (press report, 2026-01-27).",
          "**Torc:** its first hub opened on 2025-05-13 in Fort Worth, on Interstate 35 toward Laredo. The plan: driver-out (no one aboard) on public roads before the end of 2026, then paid freight in 2027 (press report, 2026-09-30). No report that it happened was found by 2026-12-23.",
          "**Rules:** mostly state rules. Texas has required a state authorization and a first responder plan since 2026-05-28, and lists Torc with 32 vehicles (state report, 2026-12-14). California opened a permit path for heavy trucks in April 2026 (press report).",
          "**Money:** in driver as a service, the carrier owns the truck and pays for the driving software, often per mile. Kodiak sells it now; Aurora runs its own or leased trucks and plans the switch from 2027. Torc's CEO said that Torc and Daimler will not run the trucks (press report, 2025-05-20)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Torc belongs to a truck maker, so its software goes into a Cascadia built with backup steering and braking. I want to build the integrations behind its move to freight.",
          "**Who are our competitors?** Aurora, whose new trucks dropped the observer in July 2026; Kodiak; Plus, which supplies Traton, Iveco and Hyundai; Waabi with Volvo; Bot Auto; and Gatik on shorter middle-mile routes.",
          "**What would you improve?** I cannot judge the driving from outside. In my area: make access follow the HR system automatically into every tool, since each hire, vendor and partner adds accounts.",
          "**When will Torc go driverless?** The plan is public roads by the end of 2026, a few paid trucks in 2027 and scale from 2028, if the driver-out test works (press report, 2026-09-30)."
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
        "a": "The system does all the driving inside its operating area, with no person as backup. Interstates are simpler and more repeatable than city streets, so people drive only the ends."
      },
      {
        "q": "Where does Torc stand in December 2026 against Aurora and Kodiak?",
        "a": "Torc still tests with a safety driver and plans paid freight in 2027. Aurora launched trucks without an observer in July 2026. Kodiak went driverless on highways December 5, 2026."
      },
      {
        "q": "Why do carriers want driverless trucks?",
        "a": "Hours and cost. A person may drive 11 hours in a 14-hour window, and a truck cost about $2.34 a mile to run in 2025 (ATRI)."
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
        "why": "Over 500,000 driverless miles, an annual rate of over 225,000 miles for some customers' trucks, driver as a service from 2027"
      },
      {
        "title": "Aurora: third quarter 2026 results, October 28, 2026",
        "url": "https://ir.aurora.tech/news-events/press-releases/detail/155/aurora-announces-third-quarter-2026-results",
        "why": "Partners, fleet plans"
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
        "url": "https://truckingresearch.org/about-atri/atri-research/operational-costs-of-trucking/",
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
      },
      {
        "title": "Texas Department of Motor Vehicles: automated vehicle program report, December 14, 2026",
        "url": "https://www.txdmv.gov/sites/default/files/body-files/AV_Program_Report_12142026.pdf",
        "why": "Companies authorized to run without a driver, Torc with 32 vehicles"
      },
      {
        "title": "FreightWaves: Aurora races toward scale with new driverless hardware, July 23, 2026 (press report)",
        "url": "https://www.freightwaves.com/news/aurora-autonomous-truck-production",
        "why": "The observer's seat is empty from July 22, 2026"
      },
      {
        "title": "FreightWaves: Gatik launches fully driverless commercial trucking operations, January 27, 2026 (press report)",
        "url": "https://www.freightwaves.com/news/gatik-fully-driverless-trucks",
        "why": "Medium-duty trucks with no one in the driver's seat"
      },
      {
        "title": "FleetOwner: Torc Robotics, Daimler Trucks launch first autonomous trucking hub, May 20, 2025 (press report)",
        "url": "https://www.fleetowner.com/technology/article/55290644/torc-robotics-daimler-trucks-launch-first-autonomous-trucking-hub",
        "why": "Fleets will buy or lease the trucks; Torc and Daimler will not run them"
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
        "p": "Databento sells market data: the orders, quotes and trades of exchanges such as CME and Nasdaq, live and historical, through one API. Its customers are trading firms, funds, brokers, developers and, as of November 2026, five of the six largest frontier AI labs. It charges per gigabyte of history and by monthly plan for live data; the exchanges add their own license fees, which Databento passes on without markup, plus a 2.9% processing fee.",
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
        "p": "An exchange runs the matching engine, the computer that pairs buy and sell orders, and owns the messages it sends: each order, change, cancel and trade. It earns from them through vendor fees, monthly license fees from users by type of use, and sales of history. Databento records the feeds in data centers next to the exchanges, timestamps each packet, puts every venue into one format and sells access: history by the gigabyte after $125 of free credit, and plans from $199 to $4,500 a month (read 2026-12-23). Commercial users of live data also pay the exchange: CME data cost $973 a month per exchange in 2026, and CME Group runs four. For personal use, the Standard plan includes the CME fee. Funds test strategies on history and trade on live data; the AI labs' use is not public.",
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
          "**SIP:** the processors that join all US stock exchanges' quotes and trades into one feed. The SEC's 2020 market data infrastructure rule reaches it in parts: smaller round lots (standard order sizes) for stocks over $250 since 2025-11-03; some odd-lot quotes (smaller orders) delayed to May 2028 (order of 2026-01-15); competing consolidators, meant to rival the SIPs, still without a start date (newest found: SEC order of 2026-06-26)."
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
        "a": "Databento charges for the plan. CME charges a license fee by type of use: $973 a month per exchange for commercial use in 2026. Databento adds a 2.9% processing fee."
      },
      {
        "q": "What is the difference between ts_event and ts_recv?",
        "a": "ts_event is when the exchange's matching engine received the event; ts_recv is when Databento's capture server received the packet. Both count nanoseconds since 1970."
      }
    ],
    "sources": [
      {
        "title": "Databento: Pricing",
        "url": "https://databento.com/pricing",
        "why": "Usage pricing per gigabyte of uncompressed binary data, the plans and their prices, the $125 credit, license fees passed through without markup (read 2026-12-23)"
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
        "url": "https://databento.com/docs/schemas",
        "why": "What each schema holds, and its level from L0 to L3"
      },
      {
        "title": "Databento docs: Symbology",
        "url": "https://databento.com/docs/conventions/symbology",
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
        "why": "How live data is licensed, non-display use, and the 2026 license fee table (CME $973 a month per exchange for commercial use; a 2.9% processing fee is added)"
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
      },
      {
        "title": "Federal Register: SEC order 2026-13215, June 2026",
        "url": "https://public-inspection.federalregister.gov/2026-13215.pdf",
        "why": "Competing consolidators still have no start date"
      }
    ]
  },
  {
    "id": "mkt-meridianlink",
    "title": "MeridianLink: lending and account-opening software for banks and credit unions",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-meridianlink"
    ],
    "order": 60,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "meridianlink-implementation-analyst.md"
    ],
    "sub": "The software behind community lending: how MeridianLink earns, who competes, how an indirect auto loan moves from dealer to funding, and what changed after the 2025 take-private.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "MeridianLink sells cloud software that banks and credit unions use to open accounts and make loans: consumer, auto, mortgage and business. It serves more than 1,800 community financial institutions (company release, August 2026). It earns subscription fees with monthly minimums plus fees per application or funded loan, so revenue follows loan volume. Centerbridge Partners took it private for about $2.0 billion on October 24, 2025.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market.** Software for community lenders: 4,205 FDIC-insured banks reported for Q3 2026, and federally insured credit unions fell to 4,186 at 2026-09-30 from 4,331 a year earlier, which NCUA calls long-running consolidation. Mergers among customers are a standing risk in MeridianLink's filings.",
          "**How it earns.** 2024 revenue was $316.3 million, up 4%: $249.3 million from lending software and $67.0 million from data verification (credit, income and property checks). 84% was subscription fees, and $39.5 million was professional services, the implementation work this job does (10-K for 2024).",
          "**Indirect auto.** DecisionLender, the product in this posting, takes auto loan applications that dealers send through portals such as Dealertrack, RouteOne and CUDL, decides them by the lender's rules, and funds by e-contract and ACH. Credit unions alone held $495.4 billion of auto loans at 2026-09-30, up 2.7% in a year.",
          "**What changed.** Private since 2025-10-24 at $20.00 a share, so there are no quarterly reports after Q2 2025. In 2026 it announced AI agents called Millie (2026-05-12), the first due in late 2026, and bought Credit Mountain (closed 2026-07-31), whose Pathway gives declined borrowers a plan toward approval."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Dealers usually take the fastest answer or the best buy rate, so DecisionLender's rules help decide who gets the loan. I want to own that setup from kickoff to go-live.",
          "**Who are our competitors?** Consumer loans: core vendors Fiserv, FIS, Jack Henry and Temenos, some of them also partners, plus nCino, Q2, Origence and Sync1. Mortgages: ICE, Calyx and Mortgage Cadence (10-K for 2024).",
          "**What would you improve?** I would ask first. Then I would track days to go-live, failed integration tests and pull-through (approved loans that fund), so a slow core connection shows before the client escalates.",
          "**How do the lender and the dealer each earn?** The lender earns its buy rate. The dealer may write a higher rate, up to the lender's cap, and the gap builds the dealer reserve (OCC)."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Don't call MeridianLink a lender. It never holds the loans; it earns software and per-transaction fees, and the credit rules in it belong to the client.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Don't quote a share price or guidance: guidance was suspended in August 2025 and the stock was delisted at the deal. The last quarterly report covers Q2 2025: revenue $84.6 million, up 8%.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Don't treat a decline as the end of the flow. Decline reasons must meet the rules in \"Fintech rules: what each one changes in your work\", and Pathway now follows up with the borrower.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "tier": "less",
        "p": "A bank or credit union keeps its accounts on a core system and buys separate software to open accounts and originate loans: a loan origination system takes the application, pulls credit, decides, prices, prepares documents and hands the loan to the core. MeridianLink typically sells three-year contracts with a monthly minimum that covers a set number of applications; past that, consumer loans pay per application, approved or denied, and mortgages per funded loan. Its customers are mostly institutions with $100 million to $10 billion in assets, for which lending was about 70% of revenue in 2023 (FDIC data cited in the 10-K). How the lender itself earns is in \"Lending, identity and insurance: how they make money\"; delinquency and loss are in \"Credit and fraud risk\".",
        "part": "deep"
      },
      {
        "h": "Deep dive: an indirect auto loan, step by step",
        "tier": "less",
        "ol": [
          "The buyer applies at the dealer, and the dealer sends the application through a portal to several lenders at once.",
          "Each lender's software pulls credit, checks the car's value in a guide such as Kelley Blue Book, and approves, declines or counteroffers, often automatically. Dealers favor the fastest answer and the best buy rate.",
          "An approval carries stipulations, such as proof of income or residence, to be cleared before funding.",
          "The dealer picks a lender and writes the contract at a rate up to the lender's cap; any gap over the buy rate goes to the dealer reserve.",
          "The dealer sends the signed contract and documents, often as an e-contract; the lender checks them and pays the dealer. Pull-through is the share of approvals that reach this step."
        ],
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "tier": "less",
        "p": "The Implementation Analyst runs DecisionLender deployments: the project plan, configuration of decision rules and dealer settings, connections to the core and third-party services, training and go-live. That work is billed as professional services, and a clean go-live starts the subscription and volume fees. For the delivery method, see \"Implementation delivery: test, go live, hand over\"; utilization and billable hours are in \"Budget and earned value\".",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does MeridianLink earn money?",
        "a": "Multi-year subscriptions with a monthly minimum, then fees per consumer application or per funded mortgage, plus implementation services. In 2024 revenue was $316.3 million, 84% of it subscription fees."
      },
      {
        "q": "What is dealer reserve, and who holds it?",
        "a": "The gap between the dealer's contract rate and the lender's buy rate. The lender holds it in an account and pays the dealer, often less after early payoffs or defaults."
      },
      {
        "q": "Give two dated numbers on MeridianLink's customer base.",
        "a": "About 2,000 customers of all kinds at the end of 2024 (10-K), and more than 1,800 community financial institutions in its release of August 3, 2026."
      }
    ],
    "sources": [
      {
        "title": "MeridianLink, Inc., Form 10-K for 2024 (SEC), filed March 13, 2025",
        "url": "https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm",
        "why": "2024 revenue by segment and type, about 2,000 customers, pricing per application or funded loan, and the competitors it names."
      },
      {
        "title": "MeridianLink, Inc., Form 8-K, completion of the merger, October 24, 2025 (SEC)",
        "url": "https://www.sec.gov/Archives/edgar/data/1834494/000114036125039178/ef20057538_8k.htm",
        "why": "The take-private closed on October 24, 2025 at $20.00 a share in cash."
      },
      {
        "title": "MeridianLink to Be Acquired by Centerbridge Partners for $2.0 Billion, August 11, 2025 (exhibit 99.1, SEC)",
        "url": "https://www.sec.gov/Archives/edgar/data/1834494/000119312525177535/d949966dex991.htm",
        "why": "Buyer, an enterprise value of about $2.0 billion, and a 26% premium."
      },
      {
        "title": "MeridianLink second quarter 2025 results, August 11, 2025 (exhibit 99.1, SEC)",
        "url": "https://www.sec.gov/Archives/edgar/data/1834494/000119312525177557/d450945dex991.htm",
        "why": "The last quarterly report: revenue $84.6 million, up 8%; lending software up 12%; guidance suspended."
      },
      {
        "title": "MeridianLink, DecisionLender product page, read December 23, 2026",
        "url": "https://www.meridianlink.com/products/decisionlender/",
        "why": "Dealer portals (Dealertrack, RouteOne, CUDL), decision rules, stipulations, dealer reserve, e-contracts, ACH funding and pull-through reporting."
      },
      {
        "title": "OCC, Comptroller's Handbook, Installment Lending, version 1.3, May 23, 2018",
        "url": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/installment-lending/pub-ch-installment-lending.pdf",
        "why": "How indirect loans work: rate sheets with a buy rate and a maximum customer rate, dealer reserve accounts, and funding after document checks."
      },
      {
        "title": "FDIC, Quarterly Banking Profile for Q3 2026, press release, November 24, 2026",
        "url": "https://www.fdic.gov/news/press-releases/2026/fdic-insured-institutions-reported-return-assets-128-percent-and-net",
        "why": "4,205 insured commercial banks and savings institutions reporting."
      },
      {
        "title": "NCUA, Quarterly Credit Union Data Summary, 2026 Q3",
        "url": "https://ncua.gov/files/publications/analysis/quarterly-data-summary-2026-Q3.pdf",
        "why": "4,186 federally insured credit unions at September 30, 2026, down from 4,331; auto loans of $495.4 billion, up 2.7%."
      },
      {
        "title": "MeridianLink, Meet Millie: MeridianLink Intelligence Agents Embed AI Within MeridianLink One Platform, May 12, 2026",
        "url": "https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/",
        "why": "The AI agents: Doc Agent for mortgages planned for Q4 2026, for consumer loans in early 2027."
      },
      {
        "title": "MeridianLink Acquires Credit Mountain, August 3, 2026 (PDF)",
        "url": "https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf",
        "why": "The deal closed July 31, 2026; Pathway for declined borrowers; more than 1,800 community financial institutions served."
      }
    ]
  },
  {
    "id": "mkt-hologram",
    "title": "Hologram: cellular connectivity for IoT devices",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-hologram"
    ],
    "order": 70,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "hologram-solutions-engineer-i.md"
    ],
    "sub": "Who sells SIMs that work across carriers, how they earn, the 2G and 3G shutdowns, eSIM for IoT (SGP.32), and the words a customer uses on a call.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Hologram sells cellular connectivity for the internet of things (IoT): one SIM that reaches over 550 carrier networks in 190 countries, plus a dashboard and an API to run a fleet of devices. Its customers are companies that build connected devices, such as security cameras, trackers and smart fridges. It earns per SIM each month and per megabyte of data, so it grows when its customers' devices stay online and send data.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**A big, growing market:** cellular IoT connections are expected to pass 5 billion at the end of 2026 and reach 8.4 billion by 2032 (Ericsson Mobility Report, November 2026).",
          "**Old networks are closing:** by August 2026, 102 operators had finished shutting 3G and 56 had fully switched off 2G (Ericsson); US carriers finished closing 3G by January 2023. A 2G-only or 3G-only device then needs new hardware, which brings migrations and new SIM orders.",
          "**Competitors:** KORE, which bought Twilio's IoT business in 2023 and went private on 2026-07-21; 1NCE, which sells 10 years of connectivity for $14; emnify; Soracom; Onomondo, with data from 0.003 euros per MB; and Particle, bought by Digi International on 2026-01-27.",
          "**What changed in 2026: eSIM for IoT.** GSMA's SGP.32 standard reached version 1.3 on 2026-05-22, but device certification was not yet available in December 2026 (Hologram, citing GSMA, 2026-12-21). Rivals already list SGP.32 products; Hologram's Conductor, which switches profiles by rule, was open for early access on 2026-12-23.",
          "**Hologram's position:** over 8,000 customers and more than 3 TB of data a day (read 2026-12-23). Its 99.95% uptime guarantee comes with Outage Protection, for contracted accounts: two independent mobile cores on one SIM, with fallback to the second."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Hologram sells staying online, not just data: with Outage Protection, one SIM has two independent cores and an uptime guarantee. I want to get devices live and keep them there.",
          "**Who are our competitors?** KORE, now home of Twilio's former IoT SIMs; 1NCE; emnify; Soracom; Onomondo; Particle, now part of Digi; and the big carriers' own IoT plans.",
          "**What would you improve?** I would ask first, since I cannot see your data. One idea: a Help Center checklist for fleets leaving 2G and 3G, since every closure forces device swaps.",
          "**What does SGP.32 change for us?** Fleet owners can change carrier profiles over the air without the first SIM vendor. Lock-in falls, so providers compete on coverage, reliability and tools. Device certification is still pending."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling Hologram a carrier. It owns no towers: it calls itself an IoT-focused MVNO that combines over 550 carriers behind one SIM (2026-12-02).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying any fleet can switch carriers over the air today. That needs an eUICC and a tested device, and SGP.32 device certification was not yet available in December 2026.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating 2G and 3G as finished. US 3G closed by January 2023, but other countries are still shutting networks, and Ericsson expects 2G to last longer for legacy IoT, so a global fleet needs a plan per country.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Carriers, called MNOs (mobile network operators), own the towers and sell wholesale access. An IoT MVNO such as Hologram buys that access in many countries, often through roaming, and resells it on one SIM with one bill, a dashboard and an API. The device maker's engineers test a few SIMs on a self-service plan, then sign a custom plan with volume discounts and data pools as the fleet grows. Devices stay in the field for years, so a SIM choice sticks unless an eUICC can change profiles over the air.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**ICCID, IMSI, IMEI, EID:** the profile's serial number, the identity the network sees, the device's own number (its first digits tell the modem model), and the eUICC chip's number.",
          "**Registration and data session:** the device registers on a tower, then opens a data session through the APN, the name of the gateway to the internet (Hologram's is `hologram`).",
          "**Roaming and multi-carrier profiles:** Hologram reaches most networks by roaming. Where a country limits permanent roaming, a SIM needs a local profile.",
          "**Radio technologies:** 2G and 3G are closing; LTE Cat-1 is mid-speed; LTE-M is low power and moves between towers, for trackers; NB-IoT uses the least power, for devices that stay put.",
          "**eUICC and SGP.32:** a SIM that downloads carrier profiles over the air, and the GSMA standard for managing them across a fleet.",
          "**AT commands:** text commands to the modem, such as `AT+CSQ` (signal), `AT+CEREG?` (registration) and `AT+CGDCONT?` (the APN)."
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
              "Cellular IoT connections",
              "Over 5 billion at the end of 2026; 8.4 billion by 2032 (forecast)",
              "November 2026, Ericsson"
            ],
            [
              "Operators finished with old networks",
              "102 off 3G, 56 fully off 2G",
              "August 2026, Ericsson"
            ],
            [
              "Hologram self-service plan",
              "$0.03 per MB, $1 per SIM a month, $3 per SIM",
              "Read 2026-12-23, pricing page"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The Solutions Engineer I works after the sale, in Customer Solutions Engineering. The job takes new customers from first order to devices live, handles Level 2 escalations, and writes runbooks and Help Center articles. Hologram earns mostly when devices pass data, so a fleet that cannot connect earns little and may leave. For the protocols underneath, see TCP, UDP and ports, and Queues, events and workflows.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What does Hologram sell, and how does it earn?",
        "a": "Cellular connectivity for IoT devices: one SIM for over 550 networks, plus a dashboard and an API. It earns per SIM each month and per megabyte, or through custom plans."
      },
      {
        "q": "Why do 2G and 3G shutdowns matter to a connectivity provider?",
        "a": "Devices with 2G-only or 3G-only modems lose service and need new hardware, usually LTE-M, NB-IoT or Cat-1. By August 2026, 102 operators had finished shutting 3G."
      },
      {
        "q": "What does SGP.32 change, and is it ready?",
        "a": "The fleet owner manages carrier profiles over the air, without the first vendor. Version 1.3 came out on 2026-05-22, but device certification was not yet available in December 2026."
      }
    ],
    "sources": [
      {
        "title": "Hologram: Pricing (read December 23, 2026)",
        "url": "https://www.hologram.io/pricing/",
        "why": "Self-service prices, custom plans with data pools, 550+ networks in 190+ countries"
      },
      {
        "title": "Hologram: About (read December 23, 2026)",
        "url": "https://www.hologram.io/about/",
        "why": "Over 8,000 customers, more than 3 TB a day, and the 99.95% uptime guarantee that comes with Outage Protection"
      },
      {
        "title": "Hologram Docs: SIM connectivity overview (undated, read December 23, 2026)",
        "url": "https://docs.hologram.io/guides/get-started/sim-connectivity-overview",
        "why": "ICCID, IMSI, IMEI and EID, the APN, profiles and Outage Protection"
      },
      {
        "title": "Hologram: Conductor product page (undated, read December 23, 2026)",
        "url": "https://www.hologram.io/products/conductor/",
        "why": "Conductor with Hyper SIMs, early access, rule-based failover, SGP.02 and SGP.32 support"
      },
      {
        "title": "Hologram: MNO vs MVNO vs MVNA, December 2, 2026",
        "url": "https://www.hologram.io/blog/mobile-network-operator/",
        "why": "Hologram as an IoT-focused MVNO; carrier agreements and permanent roaming"
      },
      {
        "title": "Hologram: Why SGP.32 could become the new standard for IoT deployments in 2027, December 21, 2026",
        "url": "https://www.hologram.io/blog/sgp-32-new-standard-iot-deployments/",
        "why": "SGP.32 versions to v1.3 (May 22, 2026); device certification not yet available, citing GSMA"
      },
      {
        "title": "Hologram: 3G sunset planning guide, February 24, 2022",
        "url": "https://www.hologram.io/blog/3g-sunset-att-rogers-telstra-vodafone-orange-iot/",
        "why": "US 3G closures in 2022; LTE Cat-1, LTE-M and NB-IoT as replacements"
      },
      {
        "title": "Ericsson Mobility Report: IoT connections outlook, November 2026",
        "url": "https://www.ericsson.com/en/reports-and-papers/mobility-report/dataforecasts/iot-connections-outlook",
        "why": "5 billion cellular IoT connections in 2026, 8.4 billion by 2032; 2G and 3G shutdown counts"
      },
      {
        "title": "Digi International: press releases (Particle acquisition, January 27, 2026)",
        "url": "https://www.digi.com/company/press-releases",
        "why": "Digi bought Particle"
      },
      {
        "title": "Twilio: KORE to buy Twilio IoT, March 27, 2023, updated June 1, 2023 (closed)",
        "url": "https://www.twilio.com/en-us/blog/company/news/kore-twilio-iot",
        "why": "KORE bought Twilio's IoT business; the deal closed on June 1, 2023"
      },
      {
        "title": "Hologram: Outage Protection product page, read December 23, 2026",
        "url": "https://www.hologram.io/products/outage-protection/",
        "why": "The 99.95% uptime guarantee, two independent cores and automatic fallback"
      },
      {
        "title": "Verizon: 3G network shutdown, support page",
        "url": "https://www.verizon.com/business/support/services-and-apps/cdma-network-retire/",
        "why": "Verizon closed its 3G network in January 2023"
      },
      {
        "title": "Searchlight Capital: KORE Begins New Chapter as Private Company, July 2026",
        "url": "https://searchlightcap.com/news/kore-begins-new-chapter-as-private-company-backed-by-searchlight-capital-partners-and-abry-partners/",
        "why": "KORE went private on July 21, 2026"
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
        "p": "Onebrief sells software in which a military staff builds and updates its plans together, with AI help and wargaming built in. Its users are planners at US commands, from Air Combat Command to Army corps, on unclassified and classified networks. Commands buy yearly licenses through orders, and in October 2026 the Army picked it as one of nine app makers for its Next Generation Command and Control effort. Investors valued it at $2.15 billion (2026-01).",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**How the buyer changed:** a defense memo of 2025-03-06 made Commercial Solutions Openings and Other Transactions the default ways to buy under the Software Acquisition Pathway, which favors fast purchases of commercial products. The Army's first-year NGC2 app awards to nine companies came to about $93.6 million (2026-10-07).",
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
          "**Why us?** Your buyer now defaults to faster ways of buying software, and this job shows which commands use yours and renew. Proving that with clean numbers is the work I want.",
          "**Who are our competitors?** In NGC2, data layer firms such as Anduril and Palantir, plus eight other app makers; Scale AI's Thunderforge for AI planning; and planning by documents and slides.",
          "**What would you improve?** I'd first check that every license maps to a customer command, not a contract number, since renewals can arrive on a new contract. ARR and retention rest on that table.",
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
        "trap": "Counting a ceiling or an option year as revenue. Only funded orders for active terms count; the topic \"Pipeline and award numbers at a government contractor\" explains ceilings and orders.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying the Pentagon was renamed by law. Executive Order 14347 (2025-09-05) allows \"Department of War\" as a second title; statute still says Department of Defense. The December 2026 defense bill omitted the rename, then stalled (press). Use the customer's term.",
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
        "p": "A commander's staff writes the plans, a command or program office pays, and a contracting office signs. Startups often enter through research awards: Onebrief's first large Air Force vehicle, signed 2023-09-21, was an SBIR Phase III IDIQ, a follow-on to earlier research awards that needs no new competition. After that, orders buy a year of licenses at a time, often signed in September, before the fiscal year ends. Programs such as NGC2 then buy at scale through Commercial Solutions Openings, Other Transactions and enterprise contracts.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Users:** planners and staff officers in Air Force, Army and Navy commands and in joint commands. The company says it is part of three of the four largest operational plans in the world (read 2026-12-23).",
          "**Buyers in federal records (2023 to 2026):** Air Mobility Command and Air Combat Command, U.S. Central Command and U.S. Space Command through Air Force contracting, Army units and schools, the Defense Threat Reduction Agency and Washington Headquarters Services."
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
              "$2.15 billion; a $200 million round, part of it a sale of existing shares",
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
        "p": "The BI Analyst sits in Business Operations and works with Product, Engineering, Finance, Customer Relations and Sales (posting, 2026-12-17). The market makes its numbers hard: revenue arrives as yearly orders from many commands on many contracts, and deployments on classified networks raise the question of how usage is counted at all. A catalog that ties each license to a command, a network and its usage shows Finance what will renew and shows Sales where to expand. Fiscal years and continuing resolutions are in the topic \"Public sector: budgets, contracts and deadlines\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What are NIPR, SIPR and JWICS, and why do they matter to Onebrief's sales?",
        "a": "The defense networks for unclassified work, for Secret information and for Top Secret intelligence. Software needs approval on each, and Onebrief sells licenses for named networks."
      },
      {
        "q": "An order has $2.5 million obligated for one year and options up to $7.46 million. What is its ARR today?",
        "a": "About $2.5 million while that license year is active. The options count only once they are exercised and funded."
      },
      {
        "q": "What is NGC2, and where does Onebrief fit in it?",
        "a": "The Army's Next Generation Command and Control: a shared data layer plus apps from many vendors. Onebrief was one of nine app makers picked on 2026-10-07; I Corps is next."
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
      },
      {
        "title": "CNBC: the defense bill fails in the Senate, 2026-12-20",
        "url": "https://www.cnbc.com/2026/12/20/ndaa-failure-defense-bill-senate-congress.html",
        "why": "Press report: a 56 to 42 vote, short of the 60 needed"
      }
    ]
  },
  {
    "id": "mkt-recidiviz",
    "title": "Recidiviz: software and data for corrections agencies",
    "roles": [
      "analyst"
    ],
    "topics": [
      "mkt-recidiviz"
    ],
    "order": 90,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "recidiviz-impact-analytics-data-analyst.md"
    ],
    "sub": "What Recidiviz sells, how a nonprofit earns from agencies, how prison and supervision data are counted, and who else works in the space",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Recidiviz is a nonprofit that builds software for prison, parole and probation agencies. Its tools find people who are eligible for release, early discharge or lighter supervision, cut paperwork for staff, and show leaders how their system is doing. It works with about 20 state corrections departments, the Federal Bureau of Prisons and New York City's jails. Government revenue covered 44% of its costs in 2025, and gifts were 69% of its revenue in 2024.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Competitors:** the state IT teams and vendors behind each agency's offender management system (its main record system), case management vendors such as Equivant, and manual eligibility reviews. Recidiviz argues that 50 state systems with different laws make it hard for for-profit firms to pay for strong engineering (2026-07-09).",
          "**What changed in 2025 and 2026:** New York became a partner state (2025-04), and the tablet app for people in prison grew from two states to seven plus New York City (2026-12).",
          "**Its position:** 19 states covering 46% of people in US prisons and on supervision (2025 review), open-source code, and growing earned revenue: $5.3 million of program service revenue in 2024, up from $1.2 million in 2022 (Form 990)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** You measure impact in people home sooner, and this job builds that measure for product and funders. Getting release, discharge and return defined right is the work I want.",
          "**Who are our competitors?** Whoever runs the offender management system, state IT or a vendor, plus case management vendors such as Equivant and manual reviews that miss eligible people.",
          "**What would you improve?** Show each state's definitions next to every impact number, because states record them differently. Florida, for one, reports no technical violation admissions to the Bureau of Justice Statistics (BJS).",
          "**How does a nonprofit earn from agencies?** Through a contract with each agency, while unrestricted gifts pay to build a tool before any contract does (2026-07-09)."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Reading the violator count as all supervision failures. BJS counted 105,190 violation admissions to state prisons in 2023, but files ordinary probation revocations under new court commitments. The CSG Justice Center counts both: nearly 200,000.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Computing a revocation rate over all exits. BJS gives completion and incarceration shares only for exits of known type, and the type was unknown for 39% of probation exits and 25% of parole exits in 2024.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing jurisdiction and custody counts: a person under state jurisdiction may sit in a county jail or a private prison.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A corrections agency (a state department of corrections, the Bureau of Prisons or a city jail) keeps each person's sentence, moves and supervision in its offender management system. Recidiviz reads that data into one standard layer and builds tools on it, or replaces modules such as intake, classification and time computation. In its 2024 Form 990, gifts and grants were $16.6 million of $24.1 million in revenue, program services $5.3 million and investments $2.2 million; expenses were $15.0 million.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: admissions, releases and revocations",
        "table": {
          "head": [
            "Term",
            "What it means",
            "Watch for"
          ],
          "rows": [
            [
              "Admission",
              "Entry to prison: a new court commitment or a person returned from supervision",
              "74% of 2023 admissions were new court commitments"
            ],
            [
              "Release",
              "Conditional (to supervision) or unconditional (sentence served)",
              "About 70% of 2023 releases were conditional"
            ],
            [
              "Revocation",
              "Supervision ended for a violation: a technical one, such as a missed meeting, or a new crime",
              "Over 110,000 admissions in 2023 were for technical violations"
            ],
            [
              "Exit from supervision",
              "Completion, incarceration, absconding, death or other",
              "Use exits of known type and state the unknown share"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: eligibility and sentence dates",
        "ul": [
          "**Sentence dates:** the parole eligibility date (the earliest a parole board may release someone), the projected release date, and the full term date (when the maximum sentence ends). Earned time credits move dates earlier.",
          "**Early discharge:** ending probation or parole before the full term. Recidiviz's public code builds eligibility as spans of time for each person, from criteria such as enough time on supervision, no recent violation and fines and fees paid, so a new fee invoice can end eligibility for a while.",
          "**Policy moves the numbers:** after Iowa redesigned its early discharge policy in July 2025, more than 3,000 people were granted early discharge, 22% more than before, by Recidiviz's count."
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
              "People in state or federal prison",
              "1,254,200",
              "Yearend 2023 (newest found)"
            ],
            [
              "Prison admissions and releases",
              "472,300 in, 453,200 out",
              "2023"
            ],
            [
              "Adults on parole",
              "663,800; of known exits, 62% completed and 29% returned to incarceration",
              "2024"
            ],
            [
              "Recidiviz reach",
              "19 states, 46% of US prison and supervision populations",
              "2025 review"
            ],
            [
              "Recidiviz revenue",
              "About $41.5 million, split not yet public",
              "Tax year 2025 (IRS data)"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The analyst works with the research and impact tracking leads and the growth and fundraising team, and defines usage and impact measures in Recidiviz's aggregated metrics framework and Looker (posting, 2026-10-26). Each measure rests on how a state records admissions, releases and discharges. Impact methods are in the topic \"A/B tests: design, pitfalls and the readout\"; probation, parole and First Step Act credits are in the topic \"Public sector rules: checks, records, access and security\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "In BJS prison data, where does a person sent to prison from ordinary probation show up?",
        "a": "As a new court commitment. The violator count covers people returned from parole or other post-prison supervision, so it misses many probation revocations."
      },
      {
        "q": "Why should a parole completion rate from the 2024 BJS data be quoted with a second number?",
        "a": "The exit type was unknown for 25% of parole exits. BJS gives 62% completed and 29% returned to incarceration among exits of known type, so say how many were unknown."
      },
      {
        "q": "How did Recidiviz earn its 2024 revenue?",
        "a": "Mostly gifts and grants, $16.6 million of $24.1 million, plus $5.3 million of program service revenue (up from $1.2 million in 2022) and $2.2 million of investment income (Form 990)."
      }
    ],
    "sources": [
      {
        "title": "Recidiviz: Impact Analytics Data Analyst posting (Greenhouse), posted 2026-10-26, read 2026-12-23",
        "url": "https://job-boards.greenhouse.io/recidiviz/jobs/4713473006",
        "why": "The team and its partners, the aggregated metrics framework and Looker; over 20 state partners that pay Recidiviz"
      },
      {
        "title": "Recidiviz: 2025 Year in Review (PDF), 2026-02",
        "url": "https://files.recidiviz.org/recidiviz25.pdf",
        "why": "19 states, 46% coverage, 44% of costs covered by government revenue; New York, Texas and Iowa in 2025"
      },
      {
        "title": "Recidiviz: The Same Side of the Table, Why Recidiviz is a Nonprofit, 2026-07-09",
        "url": "https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit",
        "why": "Earned revenue from agencies plus philanthropy; the case that 50 state systems fragment the market"
      },
      {
        "title": "Recidiviz: llms.txt (products and modules), read 2026-12-23",
        "url": "https://www.recidiviz.org/llms.txt",
        "why": "Corrections Platform modules that replace or supplement a legacy offender management system"
      },
      {
        "title": "Recidiviz: task eligibility criteria in the pulse-data repository (GitHub), read 2026-12-23",
        "url": "https://github.com/Recidiviz/pulse-data/tree/main/recidiviz/task_eligibility/criteria/general",
        "why": "Eligibility built as spans of time from criteria such as an early discharge date and a fines and fees balance"
      },
      {
        "title": "ProPublica Nonprofit Explorer: Recidiviz Inc (EIN 85-2039256), Form 990 data through the API, read 2026-12-23",
        "url": "https://projects.propublica.org/nonprofits/api/v2/organizations/852039256.json",
        "why": "Revenue, gifts, program service revenue and expenses for tax years 2021 to 2024; the 2025 total from the IRS master file"
      },
      {
        "title": "Bureau of Justice Statistics: Prisoners in 2023, Statistical Tables (PDF), 2025-09",
        "url": "https://bjs.ojp.gov/document/p23st.pdf",
        "why": "Prison population, admissions and releases by type, and the definition of each type"
      },
      {
        "title": "Bureau of Justice Statistics: Probation and Parole in the United States, 2024 (PDF), 2026-04-29",
        "url": "https://bjs.ojp.gov/document/ppus24.pdf",
        "why": "Parole population, entries and exits, and exit types with the unknown share"
      },
      {
        "title": "CSG Justice Center: Supervision Violations and Their Impact on Incarceration, 2023 data, read 2026-12-23",
        "url": "https://projects.csgjusticecenter.org/supervision-violations-impact-on-incarceration/",
        "why": "Nearly 200,000 violation admissions, over 110,000 of them technical, about $10 billion a year"
      },
      {
        "title": "Equivant: home page, read 2026-12-23",
        "url": "https://www.equivant.com/",
        "why": "A vendor of corrections and supervision software for classification and case plans"
      },
      {
        "title": "Recidiviz: 2026, A Year of Milestones, 2026-12-17",
        "url": "https://www.recidiviz.org/updates/2026-a-year-of-milestones",
        "why": "New York City's jails and the Federal Bureau of Prisons as new partners in 2026"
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
          "**What changed:** USGS reported its first national baseline of high-resolution elevation data as of 2026-09-30. Woolpert bought Bluesky, the UK's largest aerial survey firm (2025-05-13); Dawood, an engineering and geospatial firm (2025-07-22); UMC Architects in the UK (2026-04-21); and B-Global Tech, a data center designer (2026-11-17)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** A firm that keeps buying other firms needs one trusted set of numbers. I want to build the models that show which projects and service lines earn their keep.",
          "**Who are our competitors?** NV5, Dewberry and Merrick in mapping and engineering, large design firms in engineering, and the other holders of the same federal contracts.",
          "**What would you improve?** I would first ask whether utilization, net multiplier and project margin mean the same thing in each acquired firm's data, since each may count hours its own way.",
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
        "p": "Clients hire a design or mapping firm for one project or a multi-year contract. Federal agencies buy design, surveying and the mapping tied to real property work under the Brooks Act: firms file a qualifications form (the SF 330), a board ranks at least three, the agency negotiates a fair fee with the top one, and work comes as task orders under an IDIQ contract, which has a ceiling but no set amount of work. USGS's 3D Elevation Program also takes cost-sharing partners each year. States, cities, utilities and companies buy by their own rules. Fees come as hours at agreed rates, a fixed fee or costs plus a fee, and the aircraft, sensors and vessels a mapping firm owns must stay busy to pay for themselves (inferred).",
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
          "**Coordinate system and datum:** the frame that turns a place into numbers, such as latitude and longitude on NAD 83, with heights on NAVD 88. NOAA's National Geodetic Survey is replacing both with new frames such as NATRF2022, and takes no new survey submissions to the current system after 2027-01-13.",
          "**Hydrographic survey:** mapping water depth and the seafloor, mostly with sonar from vessels, for nautical charts."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The BI developer sits in Data Analytics and owns the Power BI models and reports on Snowflake. Finance and operations use them for the general ledger, budgets, forecasts and project profitability, so the job turns hours, rates and costs into the utilization, net multiplier and margin numbers that show which projects, offices and service lines make money. With at least four acquisitions since May 2025, making those numbers mean the same thing everywhere is much of the value.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "How does a federal agency hire a mapping or design firm under the Brooks Act?",
        "a": "It ranks at least three firms on qualifications, then negotiates a fair fee with the top one. If talks fail, it tries the next. Task orders follow under an IDIQ."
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
        "title": "FAR Part 36, overhauled text (in defense use since 2026-02-01; page updated 2026-07-28)",
        "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36",
        "why": "SF 330, evaluation boards, negotiation in order, and surveying as an architect-engineer service"
      },
      {
        "title": "USGS: 3D Elevation Program",
        "url": "https://www.usgs.gov/3d-elevation-program",
        "why": "First national baseline of high-resolution elevation data as of 2026-09-30; NV5 as a prime contractor; the Data Collaboration Announcement"
      },
      {
        "title": "USGS: Topographic data quality levels",
        "url": "https://www.usgs.gov/3d-elevation-program/topographic-data-quality-levels-qls",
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
        "why": "Industry survey: median operating profit of 16.7% of net revenue at A&E firms, and a median net multiplier of 3.11"
      },
      {
        "title": "Woolpert: expands U.K. architecture capabilities with acquisition of UMC Architects, 2026-04-21",
        "url": "https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/",
        "why": "The UK architecture firm that joined in 2026"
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
          "**The customers:** the Federal Transit Administration (FTA) estimates that 2,914 agencies and other public bodies report to the National Transit Database (2026-03-26). Trackit serves over 100 transit locations in the US and Canada (Solen, read 2026-12-23). US ridership grew 6.0% in 2025 but is still short of 2019 (APTA, the industry body).",
          "**The rules:** agencies with FTA urban money keep a **PTASP** (Public Transportation Agency Safety Plan), run it as a Safety Management System and review it every year. Drug and alcohol testing covers rural agencies too, and random drug tests stay at 50% of safety-sensitive staff for 2026 and 2027 (FTA, 2026-12-21).",
          "**What changed:** the PTASP rule in force since 2024-05-13 put into FTA's regulation two duties of large agencies from a 2021 law: safety committees and a program against assaults on transit workers. That law's transit funding expired on 2026-09-30 and now runs on short extensions, to 2027-03-19 (press report, 2026-12-14).",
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
          "**What would you improve?** The license covers every module, so I would find the modules each agency leaves unused and offer a short guide or video for each. I cannot see usage from outside.",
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
        "p": "Agencies are public bodies paid by fares, local and state taxes and federal grants. Grants bring conditions: each year the agency certifies that it follows FTA's rules, and FTA reviews agencies with urban money every three years. Trackit sets one price per agency with every module, user and location included, so it grows by winning and keeping agencies (inference). The records run on clocks: larger agencies report a major safety event to the National Transit Database within 30 days and other events monthly, smaller agencies generally file one yearly summary, and positive drug test records stay on file 5 years.",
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
              "2026-04-08, APTA, read in a search result"
            ],
            [
              "Random drug testing rate",
              "50% of safety-sensitive staff",
              "2026 and 2027, FTA notices"
            ],
            [
              "Major safety event report due",
              "Within 30 days (full reporters, mostly larger agencies)",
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
        "a": "PTASP (49 CFR Part 673): documents kept 3 years. Drug and alcohol testing (Part 655): random drug tests for at least 50% of safety-sensitive staff in 2026 and 2027."
      },
      {
        "q": "What changed for Trackit and its customers in 2026?",
        "a": "Trackit joined Solen in February. The 2021 law's transit programs expired on September 30 and run on extensions to March 19, 2027. The safety and testing rules stayed."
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
        "why": "For full reporters, mostly larger agencies: major event report within 30 days; non-major monthly summary by month end"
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
          "**What changed:** a CEO change and the FTC order in late 2024; in 2026, final approval of a $15.0 million investor settlement (after a hearing on 2026-09-24) and a $3.5 million SEC penalty agreed in principle, pending SEC approval (2026-11-10).",
          "**Sports:** 100+ sports and entertainment venues (2026-11-24); 2026 renewals often added Gen2 (second-generation) hardware or eXpedite, as at SoFi Stadium."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** On the Q3 2026 call, the CEO said about 60% of business came from existing customers, and I can turn a venue's own data into an honest value story.",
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
        "p": "A venue either leases the hardware in a pure subscription, or buys it plus a multi-year subscription for software, updates and support. Most contracts can't be canceled and run about four years, so subscription revenue is earned evenly over the term; sold hardware counts up front. Evolv sells directly and through dozens of resellers. On an alert, a tablet shows a **Red Box** where the object is, and a screener checks only there. Each alert costs staff time, so the venue picks a sensitivity setting that trades risk against lines.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the gate, the setting and the staff",
        "ul": [
          "**Roles at a lane** (NCS4, a US center for sports venue security, 2022): a pacer, a tablet operator, secondary screeners, a supervisor, and police nearby.",
          "**Setting against alerts:** for one school, Express Gen1 alone alerted on about 5% of people at level D of A to G (Express 11.0 adds a 1 to 100 slider) and an estimated 27% to 60% at E to G; Gen2 with bags sent to eXpedite ran 2% to 6% at E and F (Evolv brief, data through 2025).",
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
          "**Who it binds:** staff and agents who know of the order, for stated or implied claims. For 10 years Evolv must record each unique ad and each related complaint, and keep each record 5 years.",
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
        "p": "The customer success manager (CSM) sits on the Customer Experience team in the Revenue Organization. After Sales signs a venue, the CSM runs go-live with Program Management, Technical Sales and Solutions and Support, trains staff on site and through Evolv Academy courses, and holds QBRs from dashboards of scans, alerts and detections. At-risk venues go to the Red Accounts team. The goal is a clean renewal, often with Gen2 or eXpedite added: upgrades add to ARR, as new customers do.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What must be true before anyone at Evolv claims something about detection, false alarms, speed or labor cost?",
        "a": "It must not mislead, and competent and reliable evidence must back it when it is made. The FTC order covers implied claims and binds employees who know of it."
      },
      {
        "q": "A venue raises its sensitivity setting. What happens at the gate, and what can help?",
        "a": "More people alert, so the venue needs more screeners or gets longer lines. Sending bags through eXpedite cuts alerts on Express; a clear bag rule can help too."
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
        "title": "Evolv: Unified Screening with Evolv Express and Evolv eXpedite, solution brief, copyright 2026 (data through 2025)",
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
      },
      {
        "title": "Motley Fool: Evolv Q3 2026 earnings call transcript, November 10, 2026 (publisher's copy)",
        "url": "https://www.webull.com/news/15902971444708352",
        "why": "60% of the quarter's business came from existing customers; what drove ARR growth"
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
          "**Size:** over 30,000 professionals, over 10,000 hospitals and more than 5 million hours covered (Roo posting, 2026-12-22). Private, no revenue published; its last known round is an $11 million Series A (announced 2023-01-18), and SEC records show no newer offering (checked 2026-12-23).",
          "**Who works in a clinic:** 91,100 vets, 131,400 technicians and 132,100 assistants (2025), each up about 9% by 2035. Most openings replace leavers: about 13,400 technician openings a year, but only 12,300 new technician jobs in ten years (BLS).",
          "**Shortage, but local:** an AVMA-commissioned forecast says US vet schools should meet national demand through 2035 (press report, 2024-11-25), but USDA still lists local shortage areas, mostly for beef cattle care (2026-09). Canada projects a strong risk of vet shortage through 2035 (2026-10).",
          "**Competitors:** salaried relief firms such as IndeVets (250+ vets in 36 states, 2026-12), relief platforms such as Serenity Vet (it added a subscription for a clinic's own relief vets on 2025-12-01, press report), recruiters and job boards.",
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
          "**What would you improve?** I would first learn how placement credit is split between relief and Relief-to-Hire, and how long a mutual match takes to become a hire in each city.",
          "**How does Roo make money?** A service fee inside each shift price, and a one-time placement fee: 20% of first-year base up to $40,000 for a vet, $1,000 to $4,000 for a technician."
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
        "a": "A service fee inside the shift price. For a hire, a one-time fee: 20% of first-year base up to $40,000 for a vet, $1,000 to $4,000 for a technician."
      },
      {
        "q": "Is there one national vet shortage? Answer for the US and for Canada.",
        "a": "US: a 2024 forecast sees vet schools meeting national demand through 2035, but USDA lists local shortage areas. Canada: federal projections see a strong shortage risk through 2035."
      },
      {
        "q": "Name three kinds of competitor.",
        "a": "Salaried relief firms such as IndeVets; relief platforms such as Serenity Vet; recruiters and job boards for permanent hires, plus the relief vets a clinic already knows."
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
        "p": "RainFocus sells a cloud platform that large companies use to run their own conferences: registration and payments, session catalogs, speaker and exhibitor portals, meetings, badges and check-in, a mobile app, and virtual or hybrid sessions. Event and marketing teams at companies such as Adobe, Cisco and Oracle buy it; prices are not public. Its pitch is data: attendee and lead data flow into the client's sales and marketing systems, making the event a sales channel.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market:** business events drew $1.3 trillion of direct spending worldwide in 2025, 12.2% more than in 2019 (Events Industry Council study). US trade shows recover more slowly: 6.4% under 2019 in 2025 (CEIR index, an industry measure). Neither number measures event software.",
          "**Competitors:** Cvent, owned by Blackstone since 2023, says 34,000+ organizations use it, and it bought the webinar company ON24 for about $400 million (closed 2026-04-01). By the vendors' own releases, Gartner's 2026 report named RainFocus, Cvent and vFairs Leaders, its top group, and Bizzabo a Visionary.",
          "**What changed:** AI agents reached event tools. RainFocus launched Nexus agents (2026-01-20), MCP connections, a standard way for AI agents to reach event data (2026-07-08), and an Anthropic Connector for running events from Claude (2026-11-10), plus a Base module for small events (2025-12-17).",
          "**RainFocus's position:** founded in 2013 in Utah, backed by JMI Equity and a KKR-led round (2021), with no newer round found. It says its revenue grew 151% from 2022 to 2025 (Deloitte Fast 500, 2026-11-19); revenue itself is not public."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Your clients run their biggest events on RainFocus. A fast, calm fix on show day protects their sales pipeline and your renewal, and I want to own that moment.",
          "**Who are our competitors?** Cvent first, now with ON24's webinars; then vFairs (also a 2026 Gartner Leader), Bizzabo, Swoogo and Stova.",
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
              "151% from 2022 to 2025, Deloitte Fast 500",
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
        "q": "Name RainFocus's main rival. What did it do in 2026?",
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
    "id": "mkt-rfa",
    "title": "RFA: managed IT and security for investment firms",
    "roles": [
      "devops",
      "data-ai"
    ],
    "topics": [
      "mkt-rfa"
    ],
    "order": 140,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "rfa-automation-engineer.md"
    ],
    "sub": "How an MSP for hedge funds and private equity earns its fee, why automation pays under a flat fee, the SEC rules behind demand, the rivals, and the tools of the trade: RMM, PSA and IT Glue.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "RFA is a managed service provider (MSP) for investment firms such as hedge funds, private equity firms, family offices and fund administrators. For a monthly fee it runs their help desk, networks, cloud and 24/7 security, and keeps them ready for exams by the SEC, the US markets regulator, and for investors' security questionnaires. Titan, an AI company backed by General Catalyst, bought RFA in 2025. RFA relaunched in August 2026 as an \"AI-native MSP\".",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**How an MSP earns:** a monthly fee per user or per device, plus paid projects such as office moves (NinjaOne pricing guide, 2026-10-01). RFA describes a per-user monthly fee (2026-01-21) and publishes no prices. Labor is the largest cost (General Catalyst, 2025-08-12), so each ticket a script prevents adds margin.",
          "**The market:** the analyst firm Grand View Research put global managed services at $401.2 billion in 2025, a broad count that includes outsourced back-office work (analyst estimate, 2026-06). Finance is a niche with specialist MSPs.",
          "**Competitors:** ECI (Eze Castle Integration, bought by private equity firm Wind Point in August 2026), Options Technology, and Abacus, formed when Abacus Group merged with Medicus IT in 2025. Netrio, another MSP, bought Agio (announced 2025-05-21). All now sell AI services.",
          "**Rules:** the SEC's 2024 amendments to Regulation S-P make registered advisers, broker-dealers and funds keep an incident response program, notify affected customers within 30 days, and get vendors such as their MSP to report breaches within 72 hours. Larger firms had to comply by 2025-12-03, the rest by 2026-06-03."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** RFA is rebuilding an MSP around AI agents whose actions engineers approve. I want to build that kind of automation, for clients where a mistake can reach a regulator.",
          "**Who are our competitors?** Specialist MSPs for finance such as ECI, Abacus, Options Technology and Netrio, general MSPs, and the in-house IT teams of larger funds.",
          "**What would you improve?** I would rank the tickets that repeat across clients, such as password resets and failed patches, automate the safest first, and report tickets per user before and after.",
          "**What does Regulation S-P change for us?** Clients must make vendors like RFA report a breach of customer information within 72 hours, so every automated action needs a log a client can show an examiner."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling RFA a software company. It sells a service run by engineers; Titan's platform is how RFA delivers it, not what clients buy.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying the SEC adopted a cyber rule for advisers. It withdrew that 2022 proposal in June 2025; the rule in force is the amended Regulation S-P.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Assuming automation cuts the client's bill. Under a flat fee the bill holds until the contract is renegotiated; the client gains speed, and RFA gains margin.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Forgetting that clients are separate. One change can reach every client tenant at once, so a mistake spreads across hundreds of firms.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A small investment firm rarely employs a full IT and security team. It signs a service agreement with an MSP: a monthly fee per user or per device for the help desk, monitoring, patching, security and backups, with response targets (SLAs). Projects such as moves or cloud migrations cost extra. In co-managed deals the MSP shares the work with the client's own IT staff (general practice). The MSP runs every client from shared tools, so its margin depends on tickets per user and minutes per ticket.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**RMM** (remote monitoring and management), such as NinjaOne or ConnectWise Automate: watches client machines through a small installed program, raises alerts, and runs patches and scripts.",
          "**PSA** (professional services automation), such as ConnectWise PSA: tickets, service agreements, time, SLA clocks and billing in one system.",
          "**IT Glue**, owned by Kaseya: each client's documentation, such as settings, passwords and procedures.",
          "**Tenant:** each client's own Microsoft 365 space. An MSP works in hundreds of them, so access rights and logs matter.",
          "**vCISO:** a part-time security chief rented from the MSP.",
          "Also in the posting, not market terms: Intune, PowerShell, SOAR, Rewst, Azure Logic Apps and Microsoft Graph."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the rules behind demand",
        "table": {
          "head": [
            "Rule",
            "What it asks",
            "Dates"
          ],
          "rows": [
            [
              "Regulation S-P, as amended (SEC)",
              "Incident response program; customer notice within 30 days; vendors report breaches within 72 hours",
              "Published 2024-06-03; larger firms (advisers with $1.5 billion or more under management) by 2025-12-03, the rest by 2026-06-03"
            ],
            [
              "SEC cyber proposal for advisers and funds",
              "Written cyber policies and incident reports to the SEC",
              "Proposed 2022; withdrawn 2025-06-17"
            ],
            [
              "Investor due diligence questionnaires",
              "Investors ask how the fund protects data and oversees vendors",
              "Ongoing; RFA's compliance service includes ten hours of help (2026-12)"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The Automation team builds scripts, monitors and self-healing fixes in RFA's RMM tools, AI workflows for ticket triage, and links between the PSA, RMM and IT Glue through APIs, with human review, testing and logs as guardrails. It works with the service desk, security and project teams. Titan's rule fits the job: \"Agents draft; RFA engineers approve and escalate.\" The topic Security and identity covers which flaws to fix first.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Why does automation pay for an MSP under a flat per-user fee?",
        "a": "The fee stays the same while labor is the largest cost, so each ticket a script prevents or closes adds margin."
      },
      {
        "q": "What did the 2024 Regulation S-P amendments add, and when did every covered firm have to comply?",
        "a": "An incident response program, customer notice within 30 days and vendor breach reports within 72 hours; larger firms by December 3, 2025, all others by June 3, 2026."
      },
      {
        "q": "What do RMM, PSA and IT Glue each do?",
        "a": "RMM watches and acts on client machines; PSA holds tickets, agreements, time and billing; IT Glue stores each client's documentation."
      }
    ],
    "sources": [
      {
        "title": "RFA: Automation Engineer posting on Lever, open December 23, 2026",
        "url": "https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498",
        "why": "The team, the RMM and PSA tools, the AI guardrails and the goal to reduce ticket volume"
      },
      {
        "title": "RFA: home page, read December 23, 2026",
        "url": "https://www.rfa.com/",
        "why": "Services, client types, offices, and its claims of 700+ firms and 40% fewer tickets"
      },
      {
        "title": "RFA: About, read December 23, 2026",
        "url": "https://www.rfa.com/about",
        "why": "Founded 1989; bought by Titan in 2025 after a $74 million round led by General Catalyst; 2026 relaunch"
      },
      {
        "title": "RFA: Titan platform, read December 23, 2026",
        "url": "https://www.rfa.com/titan",
        "why": "Agents draft, engineers approve, and every action is logged"
      },
      {
        "title": "RFA: Build vs. Buy vs. Outsource, January 21, 2026",
        "url": "https://www.rfa.com/post/build-vs-buy-vs-outsource-an-it-decision-framework-for-investment-managers",
        "why": "RFA describes outsourced IT as a per-user monthly fee"
      },
      {
        "title": "Federal Register: Regulation S-P amendments, June 3, 2024",
        "url": "https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm",
        "why": "30-day customer notice, 72-hour vendor reports, compliance periods and the larger-firm test"
      },
      {
        "title": "Federal Register: SEC Withdrawal of Proposed Regulatory Actions, June 17, 2025",
        "url": "https://www.govinfo.gov/content/pkg/FR-2025-06-17/html/2025-11110.htm",
        "why": "The 2022 cyber proposal for advisers and funds was withdrawn"
      },
      {
        "title": "General Catalyst: Our investment in Titan, August 12, 2025",
        "url": "https://www.generalcatalyst.com/stories/our-investment-in-titan",
        "why": "The investor's case: labor is an MSP's largest cost"
      },
      {
        "title": "Grand View Research: Managed Services Market Size and Share Report, 2026-2033, June 2026",
        "url": "https://www.grandviewresearch.com/industry-analysis/managed-services-market",
        "why": "Analyst estimate: $401.2 billion of global managed services in 2025"
      },
      {
        "title": "Abacus: About (abacustechnology.com), read December 23, 2026",
        "url": "https://abacustechnology.com/about/",
        "why": "Abacus Group and Medicus IT merged in 2025"
      },
      {
        "title": "Wind Point Partners: Wind Point Partners to acquire ECI, August 4, 2026",
        "url": "https://www.wppartners.com/wind-point-partners-to-acquire-eci/",
        "why": "A rival MSP's sale to private equity"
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
        "p": "Sereact, from Stuttgart, sells robot stations run by Cortex, its AI model, which pick and sort single items without training on each one. They work at AutoStore ports, where a storage grid brings bins to the picker, at put walls and on returns lines, for retailers, grocers and 3PLs (third-party logistics firms). Many customers buy them as a service, paying for robots that perform. This job owns North American customers after signature: go-live, renewal, expansion.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Market:** transport and logistics robots led professional service robot sales in 2025: 117,500 sold, up 21% (IFR, 2026-09-30). AutoStore, the storage grid many robot pickers work at, grew revenue 38% to USD 192 million in Q3 2026.",
          "**Competitors:** RightHand Robotics, Nomagic and OSARO in piece picking; Berkshire Grey in picking and sorting; robot AI labs such as Physical Intelligence and Skild AI (press report, 2026-04-27). Three Covariant founders and about a quarter of its staff went to Amazon (announced 2024-08-30).",
          "**What changed:** a $110 million Series B (2026-04-27) that grew to $116 million when Zalando joined (2026-07-20), a Boston office (June 2026), a Teradyne Robotics partnership for Universal Robots arms (2026-10-21), and returns programs with Zalando and CEVA, Otto Group, and BESTSECRET (25 stations planned).",
          "**Its position:** 300+ live systems in Europe and the US and over 2 billion production picks (company site, read 2026-12-23), up from 200+ and 1 billion in April 2026. Revenue is not public; it has raised over $145 million (posting, 2026-12-04)."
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
        "a": "Units per hour, first-grasp success, mispicks, remote help per pick, uptime and mean time to repair. Vendors count them differently, so agree definitions, items and period before go-live."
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
        "why": "Three Covariant founders and about a quarter of its staff join Amazon; non-exclusive license"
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
    "id": "mkt-appfire",
    "title": "Appfire: apps for Jira and Confluence as Atlassian moves to Cloud",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-appfire"
    ],
    "order": 155,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "appfire-customer-success-manager.md"
    ],
    "sub": "How the Atlassian Marketplace works and pays, the dates up to Data Center end of life, how app makers move customers to Cloud, and where a customer success manager fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Appfire makes apps that add features to Atlassian's Jira and Confluence, such as workflow rules, document approvals, time tracking and portfolio planning, and sells them mostly through the Atlassian Marketplace to more than 25,000 companies (2026-11-18). Its market is being reshaped by the end of Data Center, the self-managed version: closed to new customers since March 2026 and read-only from 2029-03-28, so those customers must move to Cloud, apps included, or leave.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The market:** more than 6,000 apps and integrations from over 2,000 vendors, with more than $6 billion in lifetime sales (Atlassian, read 2026-12-23). Atlassian's Marketplace and other revenue, mainly its cut of app sales plus support and training services, was $331 million in the year to June 2026, up 10%.",
          "**Competitors:** other app makers, app by app: Tempo (time tracking and planning, 30,000+ companies), the Adaptavist Group and Elevatic, maker of the Elements apps; and Atlassian when it builds a feature into Jira (inferred).",
          "**Its place:** on the Marketplace since 2012 and owned by private equity (TA Associates, since 2021); 700+ staff in 28 countries; over $200 million of annual recurring revenue in January 2024, the newest figure found. Best-known apps: JXL, Comala Document Management, 7pace Timetracker, Jira Misc Workflow Extensions and BigPicture.",
          "**What changed:** new cloud apps must be Forge apps since 2025-09-17; Data Center closed to new customers on 2026-03-30; and on 2026-10-01 Atlassian's cut rose to 17% on Forge apps and 25% on older Connect apps."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** More than 25,000 companies use Appfire, and those on Data Center must move to Cloud by 2029. I want to help mid-market customers make that move.",
          "**Who are our competitors?** Other Marketplace vendors app by app, such as Tempo, the Adaptavist Group and Elevatic; Atlassian's own features; and customers who drop an app when they move to Cloud.",
          "**What would you improve?** After asking how the team tracks this now, I would list which apps in each Data Center account have a cloud version and a migration path.",
          "**How does Appfire get paid?** Atlassian bills the customer and pays Appfire a share of gross revenue: since 2026-10-01, 83% for Forge apps and 75% for Connect and Data Center apps."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating 2029-03-28 as the only date. New customers could not buy Data Center from 2026-03-30, and existing ones cannot buy new licenses, apps or expansions after 2028-03-30.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Assuming a move to Cloud carries every app. The Jira Cloud Migration Assistant moves an app's data only if its vendor built a migration path.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing up the two kinds of partner. Marketplace partners such as Appfire make apps; solution partners are consultants who resell, set up and migrate Atlassian tools.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Atlassian sells Jira, Confluence and its other tools; outside vendors sell apps for them on the Atlassian Marketplace. Atlassian bills the customer, keeps its share and pays the vendor the rest, except on a vendor's first $1 million of lifetime Forge revenue, which it passes on in full (since 2026-01-01). Customers run the tools in Cloud, hosted by Atlassian, or on Data Center, on their own servers. In the year to June 2026, Atlassian's Cloud revenue grew 28% to $4.41 billion and Data Center still grew 25% to $1.83 billion. Renewals, churn and NRR work as in B2B SaaS: seats, usage and outcome prices.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the road to Data Center end of life",
        "table": {
          "head": [
            "Date",
            "What happens"
          ],
          "rows": [
            [
              "2025-09-17",
              "Only Forge apps can be submitted as new cloud apps"
            ],
            [
              "2025-12-16",
              "No new Data Center apps can be submitted"
            ],
            [
              "2026-03-30",
              "No Data Center subscriptions or apps for new customers"
            ],
            [
              "2027-01-31",
              "Connect apps lose support: only critical security patches (moved from December 2026)"
            ],
            [
              "2028-03-30",
              "Last day for existing customers to buy Data Center licenses, apps and expansions"
            ],
            [
              "2029-03-28",
              "End of life: Data Center and app licenses become read-only; some customers with unique needs get about three years of extended maintenance"
            ],
            [
              "Exception",
              "Bitbucket and Bamboo Data Center have no end of life; from 2029-03-28 they are sold only under the Bitbucket Hybrid License"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how app makers move customers to Cloud",
        "ul": [
          "**The tool:** Atlassian's Jira Cloud Migration Assistant copies users, groups, projects, dashboards, filters, webhooks, and issues with comments, attachments and history; global permissions, passwords and system dashboards stay behind.",
          "**App data:** moves only if the vendor built an automated migration path. Vendors also publish a cloud version, list what differs from Data Center and write a migration FAQ.",
          "**Appfire's offer:** it retires its Configuration Manager Cloud Migration Tool on 2027-01-27 and points customers to Atlassian's assistant; its Cloud Advantage Alliance (2025-04-07) is an invitation-only group of solution partners for big migrations.",
          "**A second move:** vendors also rebuild Connect apps on Forge, where all new app features now arrive."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The customer success manager owns a mid-market portfolio: renewals, adoption and growth, tracked as GRR, NRR and ARR in Salesforce and Sigma, with Sales, Support and partners. Through 2029 much of that work is Data Center to Cloud. Each customer that moves decides again which apps it needs, so a move is both a renewal risk and a chance to sell more (inferred). Knowing the dates, what the migration assistant carries and which apps have a cloud version lets the manager plan each renewal around the move.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What are the three Data Center dates for customers?",
        "a": "2026-03-30: no sales to new customers. 2028-03-30: last day for existing customers to buy licenses, apps and expansions. 2029-03-28: end of life; licenses become read-only."
      },
      {
        "q": "How does an app vendor such as Appfire get paid on the Atlassian Marketplace?",
        "a": "Atlassian bills the customer and pays the vendor 83% on Forge apps and 75% on Connect and Data Center apps. The first $1 million of lifetime Forge revenue pays 100%."
      },
      {
        "q": "What does the Jira Cloud Migration Assistant leave behind?",
        "a": "Global permissions, passwords, system dashboards, and the data of any Marketplace app whose vendor built no migration path."
      }
    ],
    "sources": [
      {
        "title": "Atlassian developer blog: From Data Center to Cloud, the next chapter for Marketplace apps (2025-09-08)",
        "url": "https://www.atlassian.com/blog/developers/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps",
        "why": "Data Center dates for apps and customers, the Bitbucket exception, and 100% of the first $1 million of Forge revenue from 2026-01-01"
      },
      {
        "title": "Atlassian developer docs: Pricing, payment and billing",
        "url": "https://developer.atlassian.com/platform/marketplace/pricing-payment-and-billing/",
        "why": "Revenue share by hosting type, effective 2026-04-01 and changed on 2026-10-01, and payment models (read 2026-12-23)"
      },
      {
        "title": "Atlassian Corp: annual report on Form 10-K for the year ended 2026-06-30 (filed 2026-08-14)",
        "url": "https://www.sec.gov/Archives/edgar/data/1650372/000165037226000036/team-20260630.htm",
        "why": "Revenue by deployment, Marketplace fees booked net, 6,000+ apps, the Data Center end-of-life plan and extended maintenance"
      },
      {
        "title": "Atlassian developer blog: Getting ready for Connect end of support (2026-08-03)",
        "url": "https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support",
        "why": "No new Connect apps since September 2025; Connect end of support moved to 2027-01-31; links to the 2025 timeline"
      },
      {
        "title": "Atlassian Support: What gets migrated with the Jira Cloud Migration Assistant",
        "url": "https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/",
        "why": "What the assistant moves and leaves behind; app data needs the vendor's migration path"
      },
      {
        "title": "Atlassian developer docs: Marketplace",
        "url": "https://developer.atlassian.com/platform/marketplace/",
        "why": "More than $6 billion in lifetime sales and more than 2,000 vendors (read 2026-12-23)"
      },
      {
        "title": "Appfire release: fifth Deloitte Technology Fast 500 listing (2026-11-18)",
        "url": "https://www.prnewswire.com/news-releases/appfires-continued-growth-earns-fifth-consecutive-deloitte-technology-fast-500-recognition-302943094.html",
        "why": "More than 25,000 customers; 2026 products; Atlassian, Salesforce and Microsoft as platforms"
      },
      {
        "title": "Appfire release: Cloud Advantage Alliance (2025-04-07)",
        "url": "https://www.prnewswire.com/news-releases/appfire-launches-cloud-advantage-alliance-to-optimize-atlassian-ecosystem-transitions-and-drive-customers-sustained-success-in-the-cloud-302421328.html",
        "why": "Invitation-only solution partner group for moves to Cloud, its two migration tools, and Appfire on the Marketplace since 2012"
      },
      {
        "title": "TA Associates: Appfire portfolio page",
        "url": "https://www.ta.com/portfolio/investments/appfire/",
        "why": "A current investment since 2021, with more than 200,000 active installations (read 2026-12-23)"
      },
      {
        "title": "Appfire: Customer Success Manager posting",
        "url": "https://job-boards.greenhouse.io/appfire/jobs/4766281005",
        "why": "The job: a mid-market portfolio, renewals, GRR, NRR and ARR in Salesforce and Sigma; 700+ staff in 28 countries"
      },
      {
        "title": "Atlassian: Data Center end of life, read 2026-12-23",
        "url": "https://www.atlassian.com/licensing/data-center-end-of-life",
        "why": "The end date, and the exceptions for Bitbucket and Bamboo Data Center"
      },
      {
        "title": "Atlassian Marketplace: Configuration Manager Cloud Migration Tool, read 2026-12-23",
        "url": "https://marketplace.atlassian.com/apps/1224900/configuration-manager-cloud-migration-tool?tab=overview",
        "why": "Appfire retires this tool on 2027-01-27 and recommends Atlassian's assistant"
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
        "p": "iManage sells software, mostly as a cloud subscription, that stores, secures and finds the documents and emails of law firms and corporate legal teams. In 2026 more than 4,000 customers use it, including 79 of the 100 largest US law firms. Closing Folders, bought in 2020, runs the end of a corporate deal: the closing checklist, the signature pages and the closing book. This job keeps deal teams using it, so firms renew.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**iManage in 2026:** more than 4,000 customers and one million users (2026-12-22); 79% of the Am Law 100, the 100 largest US firms, and 78% of customers on its cloud (2026-05-20). Private, so revenue is not public; Bain Capital has held a minority stake since 2023-04-11.",
          "**Law firms are spending:** in 2025 demand (hours billed) had its third best growth year since the 2008 crisis, rates rose 7.3% and technology spending 9.7% (Thomson Reuters Institute, 2026-01-07).",
          "**Competitors:** NetDocuments for documents, Intapp for ethical walls, Litera Transact and Thomson Reuters HighQ with DealCloser for closings, and plain email with a spreadsheet.",
          "**What changed, AI:** on 2026-08-24 iManage set October 2026 for the general release of its AI platform. Its MCP server (a standard link) lets tools such as Claude use iManage content within each user's rights. Closing Folders added AI checklist import and signature detection."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Closings are risky and still largely manual. Closing Folders now uses AI for checklists and signature pages, and I want to make that a habit for deal teams.",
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
          "**Buyers (typical; iManage names none):** IT checks security; knowledge management and innovation teams choose tools and train; practice group leaders decide whether their lawyers must use it.",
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
              "3.2%; direct expenses 8.9%",
              "Q3 2026, Thomson Reuters Institute"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The job is on the Closing Folders customer success team: remote in the US, Pacific hours, 4 to 5 trips a year. You map each firm's path to daily use, train users from the C suite to IT administrators through webinars and demos, and write account plans that raise use and find new practice groups for Sales. Renewals and growth depend on that use.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Walk through how a corporate deal closes in five steps, and say what Closing Folders does in each.",
        "a": "Checklist (AI importer builds it); signatures (pages found, sent to DocuSign or OneSpan); conditions met or waived; closing, when held pages are released; closing book (the product builds it)."
      },
      {
        "q": "At a law firm, who uses Closing Folders, who decides to buy it, and what makes the firm renew?",
        "a": "Associates and paralegals use it. IT, knowledge management or innovation teams and practice group leaders decide. The firm renews when its deal teams run their deals in it."
      },
      {
        "q": "Give three numbers with dates about iManage and its market.",
        "a": "More than 4,000 customers (2026-12-22); 79% of the Am Law 100 (2026-05-20); law firm technology spending up 9.7% in 2025 (2026-01-07)."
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
        "url": "https://imanage.com/imanage-products/legal-transaction-management/closing-folders/",
        "why": "Checklists, signature page recognition, DocuSign, OneSpan and wet ink, closing books, versions synced with iManage Work, deal types"
      },
      {
        "title": "iManage: Closing Folders AI solutions brief (PDF), 2026",
        "url": "https://imanage.com/media/nbvhjunz/26_cf_solutionsbrief_ai.pdf",
        "why": "The AI checklist importer and signature detection; 16,000 transactions a month (vendor claim)"
      },
      {
        "title": "iManage: iManage acquires Closing Folders, leader in legal transaction management, 2020-08-24",
        "url": "https://imanage.com/resources/resource-center/news/closing-folders-legal-transaction-management/",
        "why": "When iManage bought Closing Folders, and its 4,000 transactions a month then"
      },
      {
        "title": "Bain Capital: iManage announces strategic growth investment from Bain Capital Tech Opportunities, 2023-04-11",
        "url": "https://www.baincapital.com/news/imanage-announces-strategic-growth-investment-bain-capital-tech-opportunities",
        "why": "Ownership: a minority stake, with iManage still led by its management team"
      },
      {
        "title": "iManage: Security Policy Manager product page, 2026",
        "url": "https://imanage.com/imanage-products/security-governance/security-policy-manager/",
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
      },
      {
        "title": "iManage: general availability of the next generation platform, 2026-08-24",
        "url": "https://imanage.com/resources/resource-center/news/imanage-announces-general-availability-next-generation-platform/",
        "why": "General release planned for October 2026; about 4,000 customer organizations"
      }
    ]
  },
  {
    "id": "mkt-lone-wolf",
    "title": "Lone Wolf: home sale software bought by REALTOR associations and MLSs",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-lone-wolf"
    ],
    "order": 170,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "lone-wolf-customer-success-manager-mls-associations.md"
    ],
    "sub": "What Lone Wolf sells, how MLSs and REALTOR associations work, pay and renew, the rule changes of 2024 to 2026, and where the MLS and Associations customer success job fits.",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Lone Wolf sells home sale software: state contract forms, e-signature, an online file for each deal, and reports agents use to price a home. It says over 1.5 million agents use it. Brokerages and agents subscribe, and many REALTOR associations (agents' trade groups) and MLSs (their shared listing databases) pay so every member gets the tools at no extra cost. This job keeps those customers seeing member value, so their boards renew.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Lone Wolf in 2026:** private, based in Dallas, with Stone Point Capital as lead investor since 2020-10-23, so revenue is not public; CEO Matt Fischer since 2026-02-17.",
          "**Member benefits at scale:** 76 associations gave its forms product to 665,000+ agents (2022-05-02), and the California Association of REALTORS (C.A.R.) signed a five-year deal for 190,000+ members (2025-10-01).",
          "**A shrinking, merging base:** NAR, the national REALTOR association, had 1,438,569 members (2026-06-25); 484 MLSs and 991 local associations were left at the end of 2025 (press report, 2026-03-04); November 2026 home sales ran at a 3.49 million yearly pace, down 14.7% (NAR).",
          "**What changed:** MLSs stopped showing offers of pay to buyers' agents (2024-08-17), sellers may delay online display (2025-03-25), and portals and big brokerages now fight over private listings.",
          "**Competitors:** SkySlope, dotloop (Zillow), BoldTrail BackOffice (formerly Brokermint), DocuSign, and RPR, NAR's data and report tool, included with membership. MLS system makers are partners: Lone Wolf's Boost ad tool runs inside ICE's Paragon Connect (2026-03-30)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** One association contract reaches thousands of agents, and Lone Wolf is rebuilding in 2026 (new CEO, Foundation platform, AI tools); showing boards what members gain is work I want.",
          "**Who are our competitors?** SkySlope and dotloop for brokers; NAR's RPR for association members; and a board's choice to drop the benefit.",
          "**What would you improve?** Once I know the data, I would send each association a short member value report (active users, forms and signatures per member) timed to its board calendar.",
          "**How do these customers renew?** Staff recommend and a committee or the board approves within the yearly budget, sometimes after a formal review or a request for proposals (RFP); raise risk with Sales months ahead."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating agents as the customer: the association or MLS signs and renews, and judges you by what its members get.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying NAR's 2024 settlement set commissions: it took pay offers off the MLS and required written buyer agreements; pay stays negotiable (NAR).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying NAR dropped the Clear Cooperation Policy (a listing must reach the MLS within one business day of public marketing): it still stands; 2025 added a delayed marketing option.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "A REALTOR association is a membership-governed trade group. Agents pay yearly dues to local, state and national levels; NAR's 2027 share ($156 plus a $45 assessment) is billed through the local association, due January 1. Many associations own an MLS, alone or jointly, and charge MLS fees for access. Associations and MLSs buy tools for all members as a member benefit; brokerages and agents also buy directly. Seats and renewals work as in \"B2B SaaS: seats, usage and outcome prices\".",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Users:** agents and brokers; association or MLS staff train and support members.",
          "**Deciders:** the chief executive and staff choose, committees review, and a board of members approves budgets and contracts.",
          "**Buying:** multi-year deals (C.A.R.'s runs five years), then a formal review or an RFP; answering one is in \"Proof of concept, business case and questionnaires\".",
          "**Judging:** members pay dues and elect the board, so it asks what members got; the general method is in \"Onboarding and customer success\"."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: home sale software in plain words",
        "ol": [
          "**Pricing:** a comparative market analysis (CMA) uses recent nearby sales from the MLS to suggest a price (Cloud CMA).",
          "**Contracts:** listing agreements and offers are the state association's standard forms, filled in online (Transactions, zipForm Edition), with MLS-Connect pulling in listing details.",
          "**Signatures:** e-signature for sellers and buyers (Authentisign, Inkless).",
          "**Transaction management:** one online file per sale with documents, tasks and deadlines that the broker checks (Transact).",
          "**Closing:** a title or escrow company closes and moves the money; unlike a corporate closing, the papers are standard forms."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: what changed in 2024 to 2026",
        "ul": [
          "**2024-08-17:** MLSs stopped showing offers of pay to buyers' agents, and agents need a written agreement with a buyer before touring (NAR's settlement, approved November 2024).",
          "**2025-03-25:** sellers may file in the MLS but delay display on IDX (MLS listing feeds to brokers' websites) for a period the MLS sets.",
          "**November 2025:** NAR repealed or amended rules linking association membership and MLS access; press reports say more MLSs may serve non-members.",
          "**2026:** Zillow dropped its ban on listings first marketed on Compass or Redfin sites (2026-03-17); Washington's MLS settled with Compass over phased marketing (2026-08-31).",
          "**Mergers and data:** Rocket, the mortgage lender, bought Redfin (2025-07-01), Compass combined with Anywhere Real Estate (2026-01-09), and NAR's MLS data rules change in 2027."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The job is on the Success team in Operations, remote in the US with up to 20% travel. You own a portfolio of MLS and association customers: success plans from their goals and governance, usage and health tracking, recovery plans, renewal readiness with executives and boards, and an honest health view for Sales. Boards renew on member use.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What does an MLS do, who often owns it, and why does an association buy software as a member benefit?",
        "a": "An MLS is a region's shared listing database, often owned by REALTOR associations. An association buys tools for every member, out of dues, so members see value and stay."
      },
      {
        "q": "Name three rule changes since 2024 that affect MLS customers, with dates.",
        "a": "No pay offers on the MLS, and written buyer agreements (2024-08-17); delayed marketing (2025-03-25); new MLS data feed, data use and copyright rules for 2027 (approved November 2026)."
      },
      {
        "q": "A statewide association renews in six months. Who decides, what do you bring, and when?",
        "a": "Staff recommend, a committee reviews and the board approves. Months ahead, bring member use against its goals, risks and a recovery plan, and give Sales an honest health view."
      }
    ],
    "sources": [
      {
        "title": "Lone Wolf Technologies: Customer Success Manager, MLS and Associations, posting on Lever, created 2026-11-11, read 2026-12-23",
        "url": "https://jobs.lever.co/lwolf/fea7dc03-ad94-4b84-91f7-8e2f93b50ace",
        "why": "The duties, the Success team in Operations, remote US, travel up to 20%; boards, committees, budget cycles and formal review timelines; value delivered to members"
      },
      {
        "title": "Lone Wolf Technologies: home page, read 2026-12-23",
        "url": "https://www.lwolf.com/",
        "why": "Products, and the claims of over 1.5 million agents and 11 million transactions a year"
      },
      {
        "title": "Lone Wolf Technologies: Lone Wolf Technologies and California Association of REALTORS expand partnership, 2025-10-01",
        "url": "https://lwolf.com/press-releases/lone-wolf-technologies-and-california-association-of-realtors-r-expand-partnership-to-equip-over-190-000-california-realtors-r-with-a-simplified-tech-stack",
        "why": "A five-year association deal for more than 190,000 members, with the Foundation tools"
      },
      {
        "title": "Lone Wolf Technologies: Over 665,000 real estate agents in the US get Lone Wolf Transactions as a member benefit, 2022-05-02",
        "url": "https://lwolf.com/press-releases/over-665000-real-estate-agents-in-the-us-get-lone-wolf-transactions-as-a-member-benefit",
        "why": "76 associations giving the forms product to their members, and what the benefit includes"
      },
      {
        "title": "Stone Point Capital: Lone Wolf announces strategic investment from Stone Point Capital to accelerate growth, 2020-10-23",
        "url": "https://www.stonepoint.com/news/lone-wolf-announces-strategic-investment-from-stone-point-capital-to-accelerate-growth/",
        "why": "Ownership: Stone Point funds became lead institutional investor, buying out Vista Equity Partners"
      },
      {
        "title": "National Association of REALTORS: What the NAR settlement means for home buyers and sellers, updated 2024-05-24",
        "url": "https://www.nar.realtor/the-facts/what-the-nar-settlement-means-for-home-buyers-and-sellers",
        "why": "The practice changes of 2024-08-17: no offers of pay on the MLS, written buyer agreements, pay not set by law"
      },
      {
        "title": "National Association of REALTORS: NAR introduces new MLS policy to expand choice for consumers, 2025-03-25",
        "url": "https://www.nar.realtor/press-releases/nar-introduces-new-mls-policy-to-expand-choice-for-consumers",
        "why": "Clear Cooperation kept; delayed marketing exempt listings, in place at MLSs by 2025-09-30"
      },
      {
        "title": "National Association of REALTORS: Dues information, read 2026-12-23",
        "url": "https://www.nar.realtor/membership/dues-information",
        "why": "2027 national dues of $156 and a $45 assessment, billed through the local association and due by January 1"
      },
      {
        "title": "National Association of REALTORS: Experienced REALTORS anchor the industry as housing affordability remains top hurdle, 2026-06-25",
        "url": "https://www.nar.realtor/newsroom/experienced-realtors-anchor-the-industry-as-housing-affordability-remains-top-hurdle-new-nar-report",
        "why": "NAR membership of 1,438,569"
      },
      {
        "title": "Compass: Compass to dismiss lawsuit following Zillow ban reversal, 2026-03-18",
        "url": "https://investors.compass.com/news-events/press-releases/detail/87/compass-to-dismiss-lawsuit-following-zillow-ban-reversal",
        "why": "Zillow's 2026-03-17 reversal of its ban on listings first marketed on Compass or Redfin sites, as Compass tells it"
      }
    ]
  },
  {
    "id": "mkt-penn-foster",
    "title": "Penn Foster Group: online career training paid by employers",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-penn-foster"
    ],
    "order": 180,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "penn-foster-group-client-success-manager-veterinary.md"
    ],
    "sub": "How employers pay for staff training, how a vet tech gets credentialed, the tax rule behind tuition benefits, and who competes",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Penn Foster Group runs online career schools such as Penn Foster, CareerStep and Ashworth College. The Penn Foster site claims over 133,000 active students and 1,000 partner organizations. In the veterinary vertical, hospital groups such as Banfield, VCA and Petco pay for staff to earn an accredited vet tech degree online while they keep working. Employers fund the training, so renewals depend on how many staff enroll, finish and pass the national credential exam.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**The credential path:** in most states, a vet tech finishes a program accredited by CVTEA (the AVMA committee that approves technician schools), passes the VTNE (the national exam, run by the AAVSB) and applies to the state, which grants the title: RVT, LVT or CVT.",
          "**Penn Foster's position:** about 78,000 learners finished its programs in 2025, up 23%; the CEO's goal is 150,000 a year by 2029 (2025-08-12). Its 1,400 first-time VTNE takers in 2023 to 2025 were roughly a tenth of the national count (worked out from AAVSB figures).",
          "**Who pays and why:** hospital groups fund training to attract and keep staff, the case Penn Foster makes to employers. Under section 127 of the tax code, up to $5,250 a year of it is tax-free to the employee.",
          "**Competitors:** for employer budgets, education benefit firms. Bright Horizons, which runs EdAssist, names EdCor, Guild, InStride and Tuition.io as rivals; its education advisory segment grew 9% in 2025, then held flat through September 2026 (SEC filings). For vet techs, the other accredited programs.",
          "**What changed:** the 2025 tax law (P.L. 119-21, 2025-07-04) made student loan payments a permanent part of section 127 and tied the cap to inflation: $5,400 for 2027. Illinois reserved technician titles for state-certified people from 2026-01-01."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Penn Foster lets clinic staff move up without quitting work, and this job turns that into results a hospital group renews for.",
          "**Who are our competitors?** Benefit firms such as Guild, InStride and EdAssist, and other accredited vet tech programs. Penn Foster's case: self-paced, accredited, and a pass rate higher than the national rate.",
          "**What would you improve?** I would first learn where each client's learners stall, for example between semesters or at the externship, and then build business reviews around that stage.",
          "**How does a client know it works?** Progress data by learner or cohort, completions, VTNE results and the staff who stay; pay-raise figures are self-reported."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling the VTNE a national license. The AAVSB runs the exam but does not license; each state grants the credential.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying techs are now \"veterinary nurses\" by law. NAVTA, the technicians' association, promotes that title, but no state law adopting it was found (as of 2026-12).",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating $5,250 as fixed. The cap now rises with inflation: $5,400 for 2027.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Leading a business review with enrollments. Clients judge completions, VTNE passes and the staff they keep.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Penn Foster does not publish its contract terms. In general, employers pay the school each term (sponsorship or direct billing), pay staff back after a passed course (tuition reimbursement), or give scholarships, tax-free up to the yearly cap under a written section 127 plan. Schools sell to employers directly or through benefit platforms with a catalog of schools; Penn Foster does both, and joined SkillsWave's network on 2026-01-19. Vet tech learners also need two supervised externships at an approved clinic, which they find themselves. Laws protect the title more than the work: in 31 of 53 jurisdictions NAVTA reviewed in 2024, no task is reserved for credentialed technicians.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: customers and buyers",
        "ul": [
          "**Hospital groups:** companies that own many clinics. Banfield, BluePearl, NVA, Petco, Thrive and VCA are among Penn Foster's listed partners (read 2026-12-23); Banfield has worked with it since 2013, and Petco enrolled 671 students in 2021 to 2025.",
          "**Who signs and renews:** not public; likely HR or learning leaders, backed by medical and operations leaders.",
          "**Learners:** vet assistants and other clinic staff who study while working. The degree has 4 semesters of 13 months each on average, so over 4 years. The fast track is 9 months each, or 3 years, though the same page also says 2 years is possible (read 2026-12-23). Their labor market is in Roo: a marketplace for veterinary shifts and hires."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: words to know",
        "ul": [
          "**Active learner:** enrolled and still making progress, the number to watch between start and finish.",
          "**Completion rate:** the share of one starting group that finishes within a set time, not this year's completions over this year's starts."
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
              "Completions, all programs",
              "about 78,000, up 23%",
              "2025, Penn Foster report"
            ],
            [
              "VTNE pass rate: Penn Foster; national",
              "69.81%; 67.83%",
              "2025, AAVSB data via Penn Foster"
            ],
            [
              "CVTEA programs; by distance",
              "217; 11",
              "2025-12, press report"
            ],
            [
              "Tax-free cap per employee",
              "$5,250; $5,400",
              "2026; 2027, IRS"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The Client Success Manager owns a book of strategic veterinary accounts with the Director of Strategic Accounts, measured on net revenue retention and renewals, churn risk, client outcomes and adoption, account plans, and forecast and CRM accuracy. A degree takes years, so business reviews must show progress in between: enrollments, active learners, externships done, completions and VTNE results. The review skills are in \"Keeping a customer: account interviews\".",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "What three steps make a vet tech credentialed, and who runs each?",
        "a": "A program accredited by CVTEA (the AVMA committee); the VTNE, owned and run by the AAVSB; then the state credential and title (RVT, LVT or CVT), granted by the state."
      },
      {
        "q": "What is the section 127 limit, and what did the 2025 tax law change?",
        "a": "Up to $5,250 a year per employee, tax-free. P.L. 119-21 (2025-07-04) made student loan payments a permanent part and tied the cap to inflation: $5,400 for 2027."
      },
      {
        "q": "Which numbers would a veterinary client judge in a business review?",
        "a": "Enrollments, active learners and their progress, externships done, completions, VTNE passes, and how many sponsored staff stay."
      }
    ],
    "sources": [
      {
        "title": "Penn Foster Group: Client Success Manager, Veterinary Vertical, Dayforce job 4688, posted 2026-11-12",
        "url": "https://jobs.dayforcehcm.com/en-US/pennfostercarrus/PENNFOSTERGROUPCAREERSITE/jobs/4688",
        "why": "The job: a book of strategic veterinary accounts, measured on NRR, renewals, churn risk, adoption, account plans and forecasts; the group's brands (read 2026-12-23, open)"
      },
      {
        "title": "Penn Foster: Veterinary Technician Associate Degree",
        "url": "https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree",
        "why": "CVTEA and DEAC accreditation; 2025 VTNE pass rate against the national rate; 1,400 first-time takers 2023 to 2025; semesters, pace and externships (read 2026-12-23)"
      },
      {
        "title": "Penn Foster: Veterinary Technician Associate Degree for organizations",
        "url": "https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree/for-organizations",
        "why": "133,000+ active students, 1,000+ partners, progress data by learner or cohort, and the veterinary partner logos (read 2026-12-23)"
      },
      {
        "title": "Penn Foster blog: 78K learners completed Penn Foster programs in 2025, 2026-11-02",
        "url": "https://www.pennfoster.edu/blog/78k-learners-completed-penn-foster-programs-in-2025",
        "why": "About 78,000 completions in 2025, up 23%; Petco enrolled 671 students 2021 to 2025; pay gains are self-reported survey results"
      },
      {
        "title": "IRS: FS-2026-10, frequently asked questions about educational assistance programs, April 2026",
        "url": "https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs",
        "why": "Section 127: up to $5,250 a year, what it covers, loan payments, the written plan, no carry forward, inflation indexing after 2026"
      },
      {
        "title": "IRS: Rev. Proc. 2026-35, inflation adjustments for 2027 (released 2026-11-05)",
        "url": "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf",
        "why": "The section 127 limit is $5,400 for 2027; cites P.L. 119-21 of July 4, 2025"
      },
      {
        "title": "AAVSB: VTNE overview",
        "url": "https://www.aavsb.org/students-exams/veterinary-technician-national-exam/",
        "why": "The AAVSB owns and runs the VTNE but does not license; most states and provinces require a passing score (read 2026-12-23)"
      },
      {
        "title": "NAVTA Corner, Today's Veterinary Nurse, Spring 2026",
        "url": "https://todaysveterinarynurse.com/wp-content/uploads/sites/3/2026/03/TVN-2026-02_NAVTA-Corner.pdf",
        "why": "NAVTA's 2024 review of 53 jurisdictions: 31 reserve no task for credentialed technicians"
      },
      {
        "title": "Bright Horizons Family Solutions: Form 10-K for 2025, filed 2026-02-26",
        "url": "https://www.sec.gov/Archives/edgar/data/1437578/000143757826000006/bfam-20251231.htm",
        "why": "EdAssist and College Coach are paid by employer clients on contracts that typically run three years; rivals named: EdCor, Guild, InStride, Tuition.io; segment revenue up 9% in 2025 (its Q3 2026 10-Q shows it flat)"
      },
      {
        "title": "Illinois General Assembly: HB 3360, Public Act 104-0299",
        "url": "https://www.ilga.gov/legislation/BillStatus.asp?DocNum=3360&GAID=18&DocTypeID=HB&SessionID=114",
        "why": "Technician titles reserved for people certified by the state from 2026-01-01; approved 2025-08-15"
      }
    ]
  },
  {
    "id": "mkt-launchmetrics",
    "title": "Launchmetrics: brand performance data for fashion, luxury and beauty",
    "roles": [
      "solutions"
    ],
    "topics": [
      "mkt-launchmetrics"
    ],
    "order": 190,
    "from": "research/53-gaps-markets-2026-12-23.md",
    "cards": [
      "launchmetrics-customer-success-manager.md"
    ],
    "sub": "What Launchmetrics sells, how MIV and other media values are built and why vendors' numbers differ, the fashion week calendar, and where a customer success manager fits",
    "when": "About 5 minutes",
    "blocks": [
      {
        "h": "Short answer",
        "p": "Launchmetrics, 76% owned by the French group Lectra, sells software and data to more than 1,700 fashion, lifestyle and beauty brands and agencies. Its tools run samples, shows and digital showrooms, then value the coverage in MIV (Media Impact Value), a money value per post or article that brands use to compare launches and rivals. This job helps clients use that data, renew and buy more.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "**Size:** more than 1,700 clients, 450+ staff, 8,000 brands monitored daily, and tools behind 85% of the world's fashion shows, it says (2026-06-03). Its ARR (annual recurring revenue) was EUR 45 million at the end of 2025, up 8.7% (Lectra annual report).",
          "**Competitors:** Lefty, CreatorIQ and Traackr in influencer measurement; Meltwater and Cision, which owns Brandwatch, in media monitoring. Lefty publishes its own EMV (earned media value) for fashion weeks.",
          "**What changed:** Lectra raised its stake from 63.2% (June 2025) to 76.0% (June 2026), with the rest due in later stages. AI Visibility, a 0 to 100 score of how brands appear in AI assistants' answers, launched 2026-09-09; Meltwater also sells AI visibility tracking.",
          "**Its edge:** one platform from samples and shows to measurement, with CFDA (Council of Fashion Designers of America), CNMI (Camera Nazionale della Moda Italiana) and FHCM (Fédération de la Haute Couture et de la Mode) as partners (2026-06-03)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why us?** Launchmetrics holds data built for fashion, from samples and shows to MIV; this job turns it into decisions a PR team can defend.",
          "**Who are our competitors?** Lefty, CreatorIQ, Traackr, Meltwater, and Cision with Brandwatch; the pitch is one platform from pre-launch to measurement.",
          "**What would you improve?** From the outside: a one-line note on each report saying what MIV counts, so clients stop comparing it with EMV.",
          "**MIV fell 30% after Paris. Why?** Split it by voice, market and channel, check the tracked dates, then compare rivals in the same week, as in Business cases: why did this number move?"
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Calling MIV revenue or ROI. AMEC's Barcelona Principles 4.0 (2025) say AVEs (advertising value equivalents) should not be used, and MIV's online base is rooted in AVE.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Comparing numbers across vendors, brands or windows. The 2026 US Open earned $960.5 million of MIV in all; its top fashion brand earned $5.3 million.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing up seasons. Fall/Winter ready-to-wear is shown in January (men) and February to March (women); haute couture runs the other way, Spring/Summer in January.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Deep dive: how the market works",
        "p": "Fashion, luxury and beauty brands spend on shows, samples, celebrities and creators to win coverage, and want proof it worked; coverage a brand did not pay for is called earned media. Their PR and marketing teams, and their agencies, buy modules as SaaS subscriptions: tools for before and during a launch (samples, events, showrooms, contacts) and for after it (monitoring, MIV benchmarks, AI visibility), with services such as Brand Insights reports on top. Prices are not published.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: how MIV is built, and why vendors differ",
        "ul": [
          "**Base value:** print from publications' rate cards; online rooted in advertising value equivalents; social from account influence such as followers, likes and shares (MIV guide, 2026-06-09).",
          "**Weights:** source factors (media type, relevance, a quality score across 4,000+ sources, in effect media tiers) and content factors (engagement, placement, size, images or video). Since October 2026, MIV splits by product, region, campaign and media tier (press report).",
          "**Voices:** celebrities, media, influencers, partners and owned media; at the 2026 US Open, traditional media made up 74.6% of MIV and influencers 5.5%. Engagement rate: interactions divided by the people who may have seen a post.",
          "**Why two vendors differ:** EMV tools mostly price social engagement, and each counts different accounts, sites, markets and dates. When two numbers disagree has the general check."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: the fashion calendar",
        "table": {
          "head": [
            "Week",
            "Collections shown",
            "Dates",
            "Set by"
          ],
          "rows": [
            [
              "London Fashion Week",
              "Spring/Summer 2027",
              "Sep 17 to 21, 2026",
              "British Fashion Council"
            ],
            [
              "Milan, then Paris men's",
              "Fall/Winter 2027",
              "Jan 15 to 19; Jan 19 to 24, 2027",
              "CNMI; FHCM"
            ],
            [
              "Paris haute couture",
              "Spring/Summer 2027",
              "Jan 25 to 28, 2027",
              "FHCM"
            ],
            [
              "New York Fashion Week",
              "Fall-Winter 2027",
              "Feb 9 to 16, 2027",
              "CFDA"
            ],
            [
              "Milan, then Paris women's",
              "Fall/Winter 2027",
              "Feb 23 to Mar 1; Mar 1 to 9, 2027",
              "CNMI; FHCM"
            ]
          ]
        },
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: samples, showrooms and agencies",
        "ul": [
          "**Samples:** brands lend pieces to editors, stylists and celebrities and track each one out and back; Launchmetrics says it tracks over $5 billion of samples a season (2026-06-03). Its Sample Performance Ratio is the share of send-outs that produce a mention.",
          "**Showrooms:** a digital showroom is an online lookbook where editors and other contacts download images and request samples.",
          "**Agencies:** a fashion PR agency, such as KCD, runs samples, shows and press for several brands at once."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: where this job sits",
        "p": "The CSM sits in Post-Sales and looks after the Metrics products for a set of brands: account reviews of adoption and value, training, early risks, product feedback, and upsell to Insights & Advisory services, all logged in Gainsight. The hiring steps include a skills assessment; an account review built from MIV data is a likely exercise. Onboarding and customer success and \"Keeping a customer: account interviews\" cover the general method.",
        "tier": "less",
        "part": "deep"
      }
    ],
    "check": [
      {
        "q": "Name MIV's five voices, and say why the split matters in an account review.",
        "a": "Celebrities, media, influencers, partners and owned media. The split shows where a result came from, so a drop can be traced and next season's effort moved."
      },
      {
        "q": "Why can two vendors' media values for the same fashion week differ?",
        "a": "They use different base values, weights, voices, sources, markets and dates. Compare a brand with its rivals inside one method."
      },
      {
        "q": "When are Fall/Winter collections shown, and what is the exception?",
        "a": "Men's in January, women's from New York in February to Paris in early March. Haute couture runs the other way: Spring/Summer in January, Fall/Winter in July."
      }
    ],
    "sources": [
      {
        "title": "Launchmetrics (Teamtailor): Customer Success Manager, talent pool, posted December 22, 2026",
        "url": "https://careers.launchmetrics.com/jobs/8937514-customer-success-manager",
        "why": "The job's duties, team, hiring steps and locations"
      },
      {
        "title": "Launchmetrics: Launchmetrics marks 10 years, June 3, 2026",
        "url": "https://www.launchmetrics.com/newsroom/launchmetrics-10-years",
        "why": "Size, voices, shows and samples tracked, MIV's five voices, history, partners"
      },
      {
        "title": "Launchmetrics: What is MIV or Media Impact Value? A Complete Guide, edited June 9, 2026",
        "url": "https://www.launchmetrics.com/resources/blog/what-is-miv",
        "why": "How MIV is built, and how it differs from AVE and EMV"
      },
      {
        "title": "Launchmetrics: Launchmetrics introduces AI Visibility (AIV), September 9, 2026",
        "url": "https://www.launchmetrics.com/newsroom/launchmetrics-ai-visibility",
        "why": "The 0 to 100 AI visibility score and the engines it tracks"
      },
      {
        "title": "Launchmetrics: US Open 2026, the brands that won $960.5M in Media Impact Value, edited November 30, 2026",
        "url": "https://www.launchmetrics.com/resources/blog/us-open-2026",
        "why": "Event total, top brand and the split by voice"
      },
      {
        "title": "Lectra: Quarterly financial report as of September 30, 2026, published October 28, 2026",
        "url": "https://www.lectra.com/sites/default/files/investors_files/Lectra_Q39M2026_Financial%20Report_EN.pdf",
        "why": "Lectra's stake in Launchmetrics (63.2% in June 2025, 76.0% in June 2026) and its SaaS ARR"
      },
      {
        "title": "AMEC: Barcelona Principles 4.0, 2025",
        "url": "https://amecorg.com/amec-resources-centre-communication-measurement-evaluation-tools/barcelona-principles-4-0/",
        "why": "Principle 5: AVEs are invalid measures and should not be used"
      },
      {
        "title": "FHCM: Paris Fashion Week next dates, read December 23, 2026",
        "url": "https://www.fhcm.paris/en/upcoming-seasons-and-previous-editions",
        "why": "Paris men's, women's and haute couture dates and seasons"
      },
      {
        "title": "Camera Nazionale della Moda Italiana: Milano Fashion Week calendar, read December 23, 2026",
        "url": "https://www.cameramoda.it/en/",
        "why": "Milan men's and women's dates and seasons"
      },
      {
        "title": "CFDA: Fashion Calendar, read December 23, 2026",
        "url": "https://fashioncalendar.com/",
        "why": "New York Fashion Week dates; CFDA runs the official schedule"
      },
      {
        "title": "Lectra: annual financial report 2025 (PDF)",
        "url": "https://www.lectra.com/sites/default/files/investors_files/LECTRA_Rapport-financier-annuel_2025_EN.pdf",
        "why": "Launchmetrics' ARR of EUR 45 million at the end of 2025, up 8.7%"
      }
    ]
  }
]);
