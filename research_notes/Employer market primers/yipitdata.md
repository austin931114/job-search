# Market primer notes: YipitData (alternative data)

Slug `yipitdata`, section `mkt-yipitdata`, order 10, roles solutions and analyst. Draft: `scratchpad/primers/yipitdata.json` (validator: no problems, no warnings; blocks about 885 words by the validator's count, which includes headings and table headers).

Job: Solutions Engineering Analyst (Data Validation Analyst, Junior Sales Engineer), tracker #60, Applied 2026-12-22, remote US, $125K base. Card: `career-data/interview-prep/yipitdata-solutions-engineering-analyst.md`.

## Posting check

- Opened https://job-boards.greenhouse.io/yipitdata/jobs/8164264 on 2026-12-23: the page shows an Apply button and the application form, with no closed notice. Title, team (GTM Data Validation team in the Corporate practice, new-logo sales), pay ("anticipated to be $125K") and the client examples (Traeger, FanDuel, Uber, Harbor Freight) match the card. Looks open.

## What I read (all on 2026-12-23)

Primary, the company:
1. YipitData home page, https://www.yipitdata.com/ : products (Corporations, Public Investors, Private Investors, Insight Agent), "40+ always-on sources, including B2B spend, cloud spend, consumer receipts, card transactions", "14M+ consumer panel", "$1.8T+ annual B2B software and AI spend tracked", "500,000+ companies covered across nine sectors", "650+" customers, "not a registered investment adviser, and we do not sell any securities".
2. YipitData data sources, https://ask.yipitdata.com/data-sources : Physical Receipt Panel 8M+ MAU and 200+ retailers; Email Receipt Panel 3M+ MAU and 3K+ merchants; Credit and Debit Panel 10M+ MAU and 8K+ merchants; demographics with 17 attributes; "Full US coverage" for each. No collection method, history length or date shown. MAU is not defined on the page; I read it as monthly active users.
3. YipitData Public Investors, https://www.yipitdata.com/public-investors : 2,600+ public companies in 11 sectors; "Analyst-built estimates are calibrated against reported results and published with full methodology"; "If we miss, we flag the variance and explain why"; sources listed as eReceipt, in-store receipt, card transaction, web-scraped product data, cloud spend, B2B spend, app download, web traffic and ad spend; delivery as research, dashboards, datafiles, programmatic feeds, AI agents, MCPs and a Research API; 650+ customers across corporations and investors; buyer types (fundamental long/short, quant and systematic with point-in-time data, long-only).
4. YipitData About, https://www.yipitdata.com/about : founded 2013 in New York City; Vinicius Vacanti, co-founder and CEO; 750+ team members; 650+ customers.
5. YipitData Investor MSA, version V062026 ("Updated June 2026"), https://www.yipitdata.com/agreements/investor-msa-v062026 : fees "due in advance on a yearly basis", non-cancelable and non-refundable; Pricing Schedule per Authorized Product Term; warranty in 12(c)(iv) that "the Products do not contain material non-public information as defined under the United States securities laws"; internal use only; no sharing with a sell-side research division; no use to train any model; an AI Addendum; a clause on 28 CFR part 202.
6. YipitData Package Definitions ("as of January 2025"), https://www.yipitdata.com/package-definitions : sector packages for investors; Core Metrics and the US E-receipt Aggregated Daily Feed "available via Snowflake or S3". No prices.
7. YipitData press page, https://www.yipitdata.com/press : Anthropic pre-IPO analysis (2026-10-27), Ulta Beauty partnership (2026-05-12), ZoomInfo's founder and CEO joins the board (2026-04-13), ONE/SIZE ranking (2025-08-25), coverage expanded to Europe and China (2024-11-04). No funding, acquisitions or layoffs listed.
8. YipitData press release, Ulta Beauty partnership, 2026-05-12, https://www.yipitdata.com/press/yipitdata-and-ulta-beauty-partner-to-redefine-data-driven-merchandising : merchandising and assortment decisions, loyalty, shopper behavior beyond Ulta's own channels; "trusted by over 650 customers".
9. YipitData methodology piece, "Beyond Headcount Data: A Better Way to Spot AI and Software Breakouts", 2026-06-10, updated 2026-08-24, https://www.yipitdata.com/resources/ai-software-breakout-companies-methodology : B2B spend panel of "more than 1,300 mid-market and enterprise companies", about 250,000 vendors, "anonymized ERP transaction data". No scaling or validation method described.
10. YipitData Research and Metrics MCP portal, https://mcp.portal.yipitdata.com/ : v1.0 on 2026-06-22, v1.1 on 2026-06-26, v1.2 on 2026-07-10 (adds ChatGPT Enterprise).
11. YipitData llms.txt, https://yipitdata.com/llms.txt : navigation only; confirms the four buyer groups and the Insight Agent.
12. Edison blog, "Edison Acquired by Yipit to Accelerate Mission of Offering Independent and Privacy-Focused Email Products", dated "Sep 22" (2021 from Neudata's dating), https://www.edisonmail.com/blog/edison-acquired-by-yipit-to-accelerate-mission-of-offering-independent-privacy-focused-email-products : Edison Mail and OnMail; "Yipit generates research reports based upon de-identified and aggregated data, with a focus on public companies."

Primary, regulators and industry bodies:
13. SEC press release 2021-176, 2021-09-14, https://www.sec.gov/newsroom/press-releases/2021-176 : App Annie and its co-founder settled fraud charges; "the SEC's first enforcement action charging an alternative data provider with securities fraud"; $10 million penalty for the company, $300,000 and a three-year officer and director bar for the co-founder; late 2014 to mid-2018 it used non-aggregated, non-anonymized data to alter estimates sold to trading firms.
14. SEC Division of Examinations risk alert, "Investment Adviser MNPI Compliance Issues", 2022-04-26, https://www.sec.gov/files/code-ethics-risk-alert.pdf (read as page images) : Section 204A requires written policies to prevent misuse of MNPI; staff saw advisers using alternative data without such policies, ad hoc diligence, and no trigger to redo diligence when time passed or collection practices changed; footnote 9 says alternative data "does not necessarily contain MNPI" and lists aggregate card transactions and email data from consumer apps as examples.
15. National Retail Federation, 4-5-4 Calendar, https://nrf.com/resources/4-5-4-calendar : the 4-5-4 layout lines up holidays and weekends; a week is added "every five to six years"; 53-week years named: 2006, 2012, 2017 and 2023 (FY23).
16. Federal Reserve FEDS paper 2026-071, "Measuring Consumption with Credit Card Data: Benchmarking and Beyond", September 2026, https://www.federalreserve.gov/econres/feds/files/2026071pap.pdf (read pages 1 to 3) : card data explains 92 percent of the variation in monthly adjusted PCE growth; card users may not be representative, and only some purchases are made by card. Used as background for the coverage point; not cited in the JSON.
17. FISD Alternative Data Council page and its Data Provider Due Diligence Questionnaire with GenAI questions (2024-02-28), seen in search results: https://fisd.net/alternative-data-council/ and https://fisd.net/wp-content/uploads/2024/02/FISD-Alternative-Data-Council-Due-Diligence-Questionnaire-with-GenAI-Questions-022824.docx . Supports "often with a due diligence questionnaire". Not opened.

Competitors (primary where I could open it):
18. Consumer Edge, "Consumer Edge Completes Acquisition of Earnest Analytics", PR Newswire, 2025-04-28, https://www.prnewswire.com/news-releases/consumer-edge-completes-acquisition-of-earnest-analytics-302439201.html : terms not disclosed; Consumer Edge founded 2009; Earnest founded 2012, transaction and healthcare data. Announced 2025-04-14 (seen in search results).
19. M Science, About, https://mscience.com/about/ : "a subsidiary of Jefferies Financial Group Inc. (NYSE: JEF)"; an MCP server and a Unified Data Model (a 2026 release, per search results; the Business Wire copy returned 403).
20. Bloomberg acquired Second Measure, announced 2020-12-24 (Bloomberg press page https://www.bloomberg.com/company/press/second-measure and VentureBeat, seen in search results; Bloomberg's pages returned 403). Search results also show a panel of 20M+ (2024) and 23M+ consumers in later Bloomberg material. Not opened.
21. Sensor Tower bought data.ai, formerly App Annie, announced 2024-03-18 (TechCrunch and the AAP copy of the release, seen in search results). Not opened.
22. Similarweb (NYSE: SMWB) reported Q3 2026 on 2026-11-17 (search results). Placer.ai: private; a $75 million raise at about $1.5 billion in 2024 (TechCrunch, search results). Neither is in the JSON beyond the competitor list, and Similarweb and Placer.ai were cut from the final text for length.
23. NIQ priced its NYSE IPO on 2025-07-22 at $21 a share (Renaissance Capital and Business Wire listing, search results). Circana: not checked. NIQ and Circana are named as brand-side competitors on the strength of Sacra's competitor list (analyst view), labeled so in the text.

Press and analysts (labeled in the text):
24. Private Equity Wire, "Carlyle-backed YipitData weighs sale at valuation of up to $3bn", 2026-08-21, reporting Reuters, https://privateequitywire.com/news/carlyle-backed-yipitdata-weighs-sale-at-valuation-of-up-to-3bn : Goldman Sachs hired; $2.5 billion to $3 billion; private equity and strategic buyers; expected ARR about $280 million this year; growth above 30%; Carlyle led a $475 million investment in December 2021 at a valuation of more than $1 billion; no deal agreed.
25. Neudata press release, "AI adoption is rising, but alt-data vendor spend hasn't", page dated 2026-02-25, dateline 2026-02-23, https://www.neudata.co/press-release/ai-adoption-is-rising-but-alt-data-vendor-spend-hasn-t-neudata-report-finds : investment managers spent about $2.8 billion on alternative data in 2025, up 17%; the average dataset has about 20 investment clients, down from 25 in 2024; 66% use AI mainly for internal productivity. Scope: investment managers only.
26. Sacra company page, https://sacra.com/c/yipitdata/ : Sacra's own estimate of about $260 million ARR in August 2026 and $215 million at the end of 2025; competitor list including NIQ and Circana; the sale process "exploratory" as of 2026-09-04.
27. Neudata news item, 2021-09-30, https://www.neudata.co/news/data-providers-make-e-receipt-vendor-acquisitions : YipitData's purchase of Edison Software announced "last week".

## Facts used, with dates

- Panels (read 2026-12-23): card 10M+, in-store receipt 8M+, email receipt 3M+ monthly active users.
- 650+ customers; 2,600+ public companies in 11 sectors; estimates calibrated against reported results (read 2026-12-23).
- Delivery includes AI agents and MCP servers (read 2026-12-23).
- Contract: yearly fees in advance, internal use, no AI training, no-MNPI warranty (version of June 2026).
- Ulta Beauty partnership, 2026-05-12.
- Market size: about $2.8 billion in 2025, up 17% (Neudata, 2026-02-23), labeled analyst estimate.
- Consumer Edge closed its purchase of Earnest Analytics on 2025-04-28.
- Sale exploration, $2.5 billion to $3 billion, about $280 million expected recurring revenue growing more than 30% (Reuters via Private Equity Wire, 2026-08-21), labeled press report; no deal found as of 2026-12-23.
- Carlyle-led round of up to $475 million, 2021-12; no newer round found.
- App Annie: 2021-09-14, $10 million penalty.
- SEC risk alert: 2022-04-26.
- NRF: 53rd week every five to six years; FY2023 the latest named.

## Could not confirm

- How each YipitData panel is collected. Only the email receipt panel's opt-in is stated, in search summaries of YipitData pages, and Edison's post. The source of the in-store receipt panel is not public. The text therefore never says every panel is opt-in.
- How the 14M+ "consumer panel" on the home page relates to the three panel sizes on the data sources page (10M+, 8M+ and 3M+). They may overlap or count different things.
- YipitData's revenue. It is private; the only public figures are Reuters' sources (about $280 million expected ARR) and Sacra's estimate (about $260 million in August 2026). The two differ; the text uses the Reuters figure, labeled.
- Any outcome of the sale process after early September 2026. No announcement found on 2026-12-23.
- The revenue split between investors and corporations, prices, and contract sizes. Not public.
- A dated launch of the Insight Agent. Only the MCP portal has dates (v1.0 on 2026-06-22).
- YipitData's own methodology for scaling panel spend to revenue. Its pages describe calibration against reported results only at a high level. The scaling description in the primer is a generic one and is not attributed to YipitData.

## Left out, and why

- The math of scaling and backtesting (regression, error measures, seasonal adjustment): a methods item. Listed in covers.not_covered.
- The DOJ bulk sensitive data rule (28 CFR part 202), named in YipitData's contract: real, but marginal for this job; its effective date and thresholds were not confirmed in pages I opened.
- Similarweb, Placer.ai and Sensor Tower details: cut for length; kept here.
- The Anthropic spend analysis and the board appointment: interesting, but not needed in five minutes; they remain in the card.
- Staff below the CEO: none named (the Ulta release quotes executives on both sides; left out).

## Differences from the card

- The card says report 060 has "email receipts" while YipitData's pages say "consumer receipts". Both are partly right: the data sources page lists an Email Receipt Panel (3M+) and a separate Physical Receipt Panel (8M+), and the Public Investors page lists "eReceipt" and "in-store receipt". YipitData bought Edison (Edison Mail) in September 2021, which is the likely origin of its email receipt panel (not stated on the pages I opened). So "consumer receipts" covers both email and in-store receipts.
- The card gives "40+ always-on sources" and "14M+ consumer panel" (home page). Those are still on the home page; the primer uses the per-panel sizes instead.
- No other conflicts found. The card's funding, sale-process and board facts match the sources I read.
