# Market primer notes: Databento

Slug `databento`, section `mkt-databento`, order 55, roles `support`. Job: Technical Support Engineer (L1/Frontline Support), tracker #161 (Applied 2026-12-23, batch 5; Remote US; base $65,000 to $150,000). Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/databento.json` (validator: no problems, no warnings; about 949 words by its count). Researched 2026-12-23.

## What I read

Repository (read only):
- Interview card `career-data/interview-prep/databento-technical-support-engineer-l1.md` (header, 15-minute version, company facts, "Missing from the site").
- Tracker row #161 in `career-data/data/applications.md`.
- Site texts: `site/data/interview/industry-saas.js` (the row "Data for investors and traders: YipitData, Databento" and the money model of SaaS; usage-based pricing already has a term card, `usage-pricing`), `subjects.txt`, `existing-terms.txt` (no card for order book, MBO, BBO, OHLCV, symbology, non-display, SIP, venue or publisher; "colocation" is an alias of the data center card `colo-pricing`).

Web (opened in full unless marked, all on 2026-12-23):
1. Posting, Databento on Greenhouse, https://job-boards.greenhouse.io/databento/jobs/7676362. Open: Apply button, no closed notice; Remote US; $65,000 to $150,000 base.
2. Databento, Pricing, https://databento.com/pricing (plans, per-gigabyte pricing, $125 credit, pass-through license fees).
3. Databento, Series C announcement, https://databento.com/blog/series-c, 2026-11-12.
4. Databento, About, https://databento.com/about.
5. Databento, Careers, https://databento.com/careers.
6. Databento docs, Schemas and data formats, https://databento.com/docs/schemas-and-data-formats.
7. Databento docs, Symbology, https://databento.com/docs/standards-and-conventions/symbology.
8. Databento docs, FAQs index, https://databento.com/docs/faqs (titles only; the article bodies were not on that page).
9. Databento docs, Common fields, enums and types, https://databento.com/docs/conventions/common-fields-enums-types.
10. Databento blog, What are venues and publishers?, https://databento.com/blog/venues-and-publishers, 2023-07-20.
11. Databento blog, Part 1: Introduction to market data licensing, https://databento.com/blog/introduction-market-data-licensing, 2023-10-02.
12. Databento blog, Part 2: Understanding exchange license fees, https://databento.com/blog/understanding-exchange-fees, 2023-10-03 (background; its fee numbers are from 2023 and were not used).
13. Databento docs, Live data guide, https://databento.com/docs/portal/live-data (the table says it summarizes 2026 license fees).
14. Databento blog, 23/5 trading in US equities: What you need to know, https://databento.com/blog/us-equities-overnight-trading, 2026-11-16.
15. Databento blog, Upcoming changes to support 23/5 US equities trading, https://databento.com/blog/23-5-trading-changes-2026-11, 2026-11-23.
16. SEC, Release 34-104612, order of 2026-01-15 on odd-lot information, https://sec.gov/files/rules/exorders/2026/34-104612.pdf (pages 1 to 3 read).
17. SEC, Release 34-105656, order of 2026-06-11 on tick sizes and access fee caps, https://www.sec.gov/files/rules/exorders/2026/34-105656.pdf (read in full; not used in the primer, see "Left out").
18. CTA (Consolidated Tape Association), Reg NMS Round Lots Enhancements FAQ, version 2.4, 2025-10-28, https://www.ctaplan.com/publicdocs/ctaplan/CTA_Round_Lot_Changes_FAQ.pdf (activation Monday 2025-11-03; tiers 100, 40, 10 and 1 share).
19. SIFMA comment letter on the CT Plan fee filing, 2026-02-20, https://www.sifma.org/wp-content/uploads/2026/02/SIFMA-Comment-Letter-to-SEC-CT-Plan-Fee-Filing.pdf ("Currently there is no timeline for the CT Plan to propose fees for the data that Competing Consolidators would purchase").
20. CFTC, Futures Market Basics, https://www.cftc.gov/LearnandProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm (plain definitions of a futures contract and an option on futures; not listed in the primer's sources).
21. Mondo Visione, republication of Burton-Taylor (TP ICAP) release, 2026-03-26, https://mondovisione.com/media-and-resources/news/realtime-analytics-drive-record-growth-across-the-financial-market-data-landsca-2026326 (analyst estimate).
22. TP ICAP, Burton-Taylor report page, https://tpicap.com/burtontaylor/reports/03/2026/financial-market-dataanalysis-global-share-segment-sizing-2026 (no figures on the page; placeholder text).
23. Massive, Polygon.io is now Massive, https://massive.com/blog/polygon-is-now-massive, 2025-10-30.

Seen only in search results:
- CME Group fee lists for 2026 on cmegroup.com and CME's data licensing policy PDF: cmegroup.com blocked my automated download with a message that names scraping; I did not try to get around it. The CME fee used in the primer ($973 a month per exchange, commercial use, 2026) comes from Databento's live data guide, not from CME.
- CME Group release of 2026-02-04 (record 2025 market data revenue of $803 million, up 13%), https://www.cmegroup.com/media-room/press-releases/2026/2/04/cme_group_inc_reportsfourthconsecutiveyearofrecordannualrevenuea.html, and investor.cmegroup.com (403). Not used in the primer.
- Press reports of the first 23/5 night (AP copies on local station sites, 2026-12-06; BNN Bloomberg, 2026-12-07, "Wall Street was up all night as 1st day of 23-hour trading kicks off"). They say the session opened on Sunday 2026-12-06 at 9 PM ET. The primer cites Databento's pre-launch posts and says "press reports".
- dxFeed news (27% revenue growth in 2025, an overnight US equities feed in April 2026) and Exegy news (bought NovaSparks on 2026-01-14; partnerships in 2026). Used only to confirm both are active in 2026.
- Nasdaq rulebook, Equity 7, definition of non-display usage (use by a machine without a display viewed by a person). Matches Databento's definition; not cited.

## Facts used, with dates

- What Databento sells: normalized live and historical market data for futures, options, equities and indices, plus PCAPs, corporate actions and a security master (About, read 2026-12-23). "One API" (posting, 2026-12-23).
- Customers: top quantitative trading firms, brokerages, asset managers, commodities firms, digital asset companies, and enterprise contracts with five of the six largest frontier AI labs (Series C post, 2026-11-12). Why the labs buy is not stated anywhere I found.
- Funding: $97 million Series B, July 2026 (About); $100 million Series C at $1.1 billion, led by Fifth Down Capital, with Fitch Ventures strategic (2026-11-12); $235 million raised in all (Careers, read 2026-12-23).
- Size: just under 40 employees (2026-11-12); 140,000+ users, 70+ venues, revenue up 6.65 times year over year (Careers, read 2026-12-23). Revenue itself is not public.
- Buildouts nearly complete at nine data center sites: ASX ALC, HKEX, JPX, Aruba IT3, Equinix LD4, Equinix NY3, Equinix ZH4, LSE and Nasdaq Vasby (2026-11-12).
- Pricing (read 2026-12-23): history priced per gigabyte of uncompressed binary data; CSV, JSON and compression do not change the price; $125 credit for new users (expires after 6 months); Standard $199 a month (no license fees); Plus $1,750 and Unlimited $4,500 a month, annual contract.
- License fees: venues charge per user or device per month, passed through without an upcharge, plus a 2.9% card processing fee; commercial CME $973 a month per exchange; Nasdaq TotalView-ITCH $1,690 per firm plus $84 per user; NYSE Trades $4,500 per firm (non-display); OPRA $2,000 per firm; ICE Futures US $795 per location plus $132 per terminal; Databento US Equities Mini no license fees (live data guide, 2026 table). History older than 24 hours generally needs no license except for redistribution and a few cases such as some OTC data and ICE raw PCAPs (blog part 1, 2023-10-02).
- Schemas and levels: MBO and imbalance L3; MBP-10 L2; MBP-1, TBBO, BBO (1 second or 1 minute) and trades L1; OHLCV, definition, statistics and status L0 (schemas page).
- Symbology: raw symbols, instrument IDs (unique only within a day; some publishers remap daily), parent symbols such as `ES.FUT`, continuous symbols `[ROOT].[ROLL_RULE].[RANK]` such as `ES.c.0`, which mapped to ID 206299 until 2023-03-19 and to 95414 after (symbology page).
- Timestamps: nanoseconds since the Unix epoch; `ts_event` is when the matching engine received the event (FIX tag 60); `ts_recv` is Databento's receive time, synced to UTC with sub-microsecond accuracy (common fields page).
- Dataset, venue, publisher: a dataset is a source of data; a venue is an exchange, OTC market or reporting entity; a publisher is a specific venue from a specific dataset (common fields page).
- 23/5: Nasdaq, NYSE Arca, Cboe EDGX, MEMX and 24X from 2026-12-06; trading week from 9 PM ET Sunday to 8 PM ET Friday with a pause from 8 to 9 PM; the SIP trade date starts at 9 PM ET (blog, 2026-11-16). Databento kept its UTC date conventions and warned that session boundary changes may break integrations; Nasdaq said it plans no extra fees for extended-hours data, subject to SEC approval (blog, 2026-11-23).
- Rules: round lots by price (100 shares up to $250, 40 to $1,000, 10 to $10,000, 1 above) from 2025-11-03 (CTA FAQ, 2025-10-28); best odd-lot order from the SIPs in May 2026, other odd-lot quotes within the NBBO delayed to the first business day of May 2028 (SEC order, 2026-01-15); competing consolidators under the 2020 rule still without a timeline (SIFMA, 2026-02-20).
- Market size: $49.2 billion spent on financial market data and analysis in 2025, up 6.5%; Bloomberg, LSEG and S&P Global Market Intelligence the most prominent (Burton-Taylor, 2026-03-26, analyst estimate).
- Competitor status: Polygon.io renamed Massive on 2025-10-30 (Massive's post). Bloomberg, LSEG and ICE named as big vendors; the Fortune headline of 2026-07-09 also framed Databento as a rival to Bloomberg and LSEG (card source).

## Could not confirm

- Whether the Plus and Unlimited prices ($1,750 and $4,500) include exchange license fees. The page shows the words "license fees" under both prices but the text extraction lost the sign or wording between them; the primer gives them as monthly plan prices only.
- The About page says "thousands of users" while the Careers page says 140,000+. The primer uses the Careers number; the About text may be older.
- The pricing page still says usage-based live data "will be deprecated for other datasets by March 31, 2025": old text on a current page.
- CME's own fee list (blocked), so the $973 figure rests on Databento's guide.
- How the first 23/5 nights went beyond the press summaries (Cboe reported about 33.1 million shares on EDGX the first night, per one summary).

## Left out, and why

- The card's DBN and hex dump item, gdb, perf and eBPF, DevRel work, and Sentry and Loki: not market items.
- SEC order 34-105656 (2026-06-11): the half-penny tick and lower access fee caps from the 2024 amendments are delayed to the first business day of November 2027. True and dated, but about trading costs, not market data, and the word budget was tight.
- CME's 2025 market data revenue (seen only in a search result), dxFeed and Exegy news, PCAPs and dedicated connectivity, and the EU consolidated tape: word budget.
- The numbers table: dropped to fit the word budget; its numbers sit in the key points and in "how the market works".

## Differences from the card

- None of the card's facts that I checked were wrong. The card's schema glosses match the docs.
- The card lists 23/5 only as a Databento post of 2026-11-23; trading actually started on 2026-12-06 (Databento's 2026-11-16 post and press reports).
- The card calls BBO "the best bid and ask sampled at fixed intervals"; the docs add the last sale and give the two intervals, 1 second and 1 minute.
