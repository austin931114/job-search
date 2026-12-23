# 53. Market primers for the employers (2026-12-23)

The employer cards in `career-data/interview-prep/` list what each applied job needs that the study site does not explain yet. For 19 employers, and for 3 more whose cards say the same, one missing item was the employer's own market: what the company sells, to whom, how it makes money, who it competes with and what changed in 2025 and 2026. The industry guide (`site/interview.html?guide=industry`, research note 41) explains eight industries, but not these markets, such as memory chips, alternative data for funds, transit safety records or veterinary shift work. This note is the evidence behind one short primer per employer, written on 2026-12-23 by the session "gaps-markets". 14 primers were written; 8 employers are still without one (section 4).

Where the material is:

- **The primers:** `site/data/guide/gaps-markets.js`, one study guide section per employer, ids `mkt-<employer>`, ordered by tracker score, highest first.
- **The quiz questions:** `site/data/q/gaps-markets.js`, 2 to 4 per primer, ids `mkt-<employer>-<n>`. Each primer has its own quiz topic (its section id, listed in `site/data/topics.js` as "Employer market: <employer>"), so the button "Quiz me on this" under a primer asks only about that employer. They are original practice questions written from the source named in each, not an employer's questions.
- **The term cards:** `site/data/t/gaps-markets.js`, topic of the primer, only for words that had no card on 2026-12-23 (checked against every term card on the site on that day).
- **The working notes:** `research_notes/Employer market primers/`, one file per employer: every source with the date it was read, the facts used with their dates, what could not be confirmed, what was left out, and anything that differs from the card.

- **The subjects:** the group "The employer's market" at the end of `site/data/subjects.js`, one subject per employer, ids `market-<employer>` (section 3).
- **This note:** what was added and how it was checked (sections 1 to 3), the employers left without a primer (section 4), each card with its primer (section 5), and the sources of each primer (section 7).

## 1. What a primer holds

Every primer has the same parts in the same order, so that a quick review mode and a deep dive mode can show part of it:

1. **Short answer** (part `short`, More important): 2 to 4 sentences to say in 30 seconds: what it sells, to whom, and how it makes money.
2. **Key points** (part `points`, More important): 3 to 5 points: the size of the market and its growth, the competitors, and the changes of 2025 and 2026.
3. **Follow-up questions** (part `followups`, More important): the questions an interviewer asks next, each with a one-line answer, always "Why us?", "Who are our competitors?" and "What would you improve?".
4. **Traps** (part `trap`, More important): one callout per trap, the mistakes that make an answer sound unprepared.
5. **Deep dive** (part `deep`, Less important): how the market works, the customers and buyers, the words to know, the numbers to know with their dates, and where the job sits.

Then "Check yourself" (2 or 3 questions to answer out loud), the quiz button and the sources. The parts are marked the same way as the sections of `site/data/guide/gaps-industries.js` (a `part` field on each block), so one quick review mode can read both. "Only More important" hides every deep dive and keeps the first four parts. Each section also names the employer cards it is for (`cards`, ids from `site/data/cards.js`), so a short plan for one card can show only its own primer.

## 2. How the facts were checked

- Primary sources first: the company's own pages, filings with the SEC (10-K, 10-Q, 8-K, S-1), government rules and data (FTA, FDA, SEC, FTC, state agencies), and the documents of industry bodies. Each number carries its date, and the text says "as of December 2026" where it describes the present.
- Analyst estimates (market sizes and shares from firms such as TrendForce, Neudata or Burton-Taylor) are labeled "analyst estimate", and news reports "press report", in the text and in the questions.
- Staff below the CEO and the founders are not named, and nor are recruiters. No candidate reports, take-home links or interview questions were used: the questions are written from public facts.
- Eight facts were checked again by a separate reader against their sources on 2026-12-23 (Micron's fiscal 2026 revenue and price rises, Stagwell's purchase of Freestar, YipitData's coverage and customers, Mediavine's revenue share, Pew's click rates, TrendForce's DRAM shares, the NRF 4-5-4 calendar and the SEC's App Annie order). All eight matched.
- Each draft was checked by a script for the site's rules (no em or en dashes, no emoji, no HTML or links in the text, plain English, the parts in order, the tags, the question and term fields) and read again for names and for words that name a place by position.

## 3. How it sits on the site

- **One subject per employer.** The group "The employer's market" (id `market`) is the last group of `site/data/subjects.js`. Each employer has one subject, `market-<employer>`, named "Employer market: <employer>", in tracker score order. Its `read` and `all` hold only its own primer, so the subject page shows that primer, a quiz button with only that employer's questions, and its terms. The subject page counts 5 to 6 minutes for each.
- **Not on the family study sheets.** A family sheet serves every employer in its family, so Torc's primer would show while the owner prepares for another employer (the starting session's decision, 2026-12-23). `check-data.js` lists the 14 subjects under "On no sheet", as expected. They are reachable from the subjects page and from a plan for one job.
- **Which card a primer is for.** Each primer section has a field `cards` with its card file names in `career-data/interview-prep/` (the ids of `site/data/cards.js` plus `.md`). It is on the section and not on the subject because `check-data.js` allows only a fixed list of subject fields. The session that builds the short plans ("fast-prep") was sent the field name and the list, so a plan for one job can add only that employer's primer.
- **Tags.** Each primer carries the roles of its employer's job (YipitData `solutions` and `analyst`; Micron `data-ai` and `dc-capacity`; Freestar `support` and `analyst`; Kin and Roo `analyst`; Databento and RainFocus `support`; Onebrief `bi-ae` and `analyst`; Woolpert `bi-ae`; Sereact `solutions` and `dc-capacity`; Torc, Solen, Evolv and iManage `solutions`). For those roles the quick parts, the questions and the terms are More important; the deep dive is Less important.
- **No copying.** Where the site already explains something, a primer names that subject or topic by its title (for example "Ad tech: fees, privacy signals and the Google case", "When two numbers disagree", "Cloud, data centers and chips", "Semiconductor fab basics", "Public sector: budgets, contracts and deadlines", "Growth operations at a government contractor", "Construction and engineering"). The cards and the industry guides were not changed.

## 4. Employers on the list without a primer

No employer on the list was skipped for its posting: on 2026-12-23 every one of their tracker rows in `career-data/data/applications.md` had status Applied, none was SKIP, and no card said the posting had closed. Eight have no primer yet, because the account reached its weekly usage limit at about 17:55 ET on 2026-12-23 and every research agent stopped before reaching them. The limit resets on 2026-12-30 at 1 PM ET. A later session can write them in the same format; sections 1 and 2 give the rules.

| Employer | Tracker row | Score | Card item |
| --- | --- | --- | --- |
| MeridianLink | 71 | 3.8 | Lending workflow |
| Hologram | 163 | 3.8 | Cellular IoT |
| Recidiviz | 35 | 3.6 | A primer on the employer's own market |
| RFA | 149 | 3.4 | A primer on the employer's own market |
| Appfire | 202 | 3.3 | Its market (an extra: its card says the market is missing) |
| Lone Wolf Technologies | 176 | 3.2 | MLS and REALTOR associations |
| Penn Foster Group | 179 | 3.1 | A primer on the employer's own market |
| Launchmetrics | 187 | 3.0 | Brand and media measurement |

Also left out: Coinbase, whose card names its market among the missing items. Payments and crypto exchanges are partly in "Fintech", and what remains are crypto basics rather than a market primer.

## 5. Each card and its primer

| Card file in `career-data/interview-prep/` | Primer (subject, then section) | Card item covered |
| --- | --- | --- |
| `yipitdata-solutions-engineering-analyst.md` | `market-yipitdata`, `mkt-yipitdata` | Alternative data basics (partly: the math of scaling and backtesting is only outlined) |
| `micron-ai-product-engineer.md` | `market-micron`, `mkt-micron` | DRAM, NAND and HBM (fully) |
| `micron-industrial-engineer-new-college-grad.md` | `market-micron`, `mkt-micron` | DRAM, NAND and HBM (fully) |
| `freestar-data-support-engineer.md` | `market-freestar`, `mkt-freestar` | Revenue share with partners (partly: the method for a gap stays in "When two numbers disagree") |
| `kin-insurance-revenue-operations-analyst-ai-agents.md` | `market-kin`, `mkt-kin` | Home insurance sales funnel (fully) |
| `torc-robotics-application-integration-engineer-1.md` | `market-torc`, `mkt-torc` | The employer's own market: self-driving trucks (fully) |
| `databento-technical-support-engineer-l1.md` | `market-databento`, `mkt-databento` | Market data basics (fully, as vocabulary, not API documentation) |
| `onebrief-business-intelligence-analyst.md` | `market-onebrief`, `mkt-onebrief` | The employer's own market: defense planning and government contracts as revenue (fully) |
| `woolpert-business-intelligence-developer.md` | `market-woolpert`, `mkt-woolpert` | Geospatial basics (fully); project financial reporting (partly) |
| `solen-trackit-customer-success-representative.md` | `market-solen`, `mkt-solen` | The employer's own market: transit agencies, PTASP and drug and alcohol testing records (fully; other record types partly) |
| `evolv-customer-success-manager.md` | `market-evolv`, `mkt-evolv` | Venue security screening (fully) |
| `roo-revenue-operations-analyst.md` | `market-roo`, `mkt-roo` | Two-sided marketplaces and placement funnels (fully); veterinary industry basics (partly) |
| `rainfocus-client-care-analyst.md` | `market-rainfocus`, `mkt-rainfocus` | Event technology basics (fully; meetings and hybrid streaming named only) |
| `sereact-customer-success-manager-north-america.md` | `market-sereact`, `mkt-sereact` | Warehouse fulfillment basics (mostly), robot picking station metrics and robotics business models (fully) |
| `imanage-customer-success-manager-closing-folders.md` | `market-imanage`, `mkt-imanage` | How a deal closes and how a law firm buys (fully); document management basics (partly) |

The card items each primer leaves out (they are skills or tools, not market items) are listed under each employer in section 7.

## 6. Differences from the cards, for the card reviews

The working notes list, for each employer, what the research found that differs from or is newer than the card (section "Differences from the card" in each file). None found a wrong fact that changes an answer. Newer figures worth copying to the cards: Evolv's 1,350+ customers and 10,000+ systems (2026-09-30 and 2026-12-10); Sereact's 300+ live systems and 2 billion picks (read 2026-12-23); Trackit's 22 modules, not 14; iManage's own "more than 4,000 customers" (the 4,500 figure appears only in a LawSites copy); Databento's 23/5 trading start on 2026-12-06; Kin's more than 250,000 home policies in force (2026-06-03). The notes for Onebrief, Roo and Torc are short, because their agent stopped before writing them.

## 7. Per employer: card items and sources

### YipitData: alternative data for investors and brands

- Subject `market-yipitdata`, section and quiz topic `mkt-yipitdata`; roles `solutions`, `analyst`.
- Cards: `yipitdata-solutions-engineering-analyst` (tracker 60, score 4.4, job family `solutions`).
- Covers: Alternative data basics: what a card or receipt panel is; panel size, coverage and who is missing; how a panel estimate is scaled to a company's revenue; backtesting an estimate against reported results; seasonality and calendar shifts in weekly data; and MNPI (material non-public information) as a term investors use. Covered partly: each idea is defined in plain words and tied to YipitData's own panels, buyers and contract, with a practice question on a 53-week year; the math of scaling and backtesting is only outlined.
- Leaves out: The math behind scaling and backtesting (regression on past quarters, error measures such as mean absolute percentage error, seasonal adjustment): a methods item, not a market item. The subject "Statistics and experiments" is the nearest home for it.
- Questions: `mkt-yipitdata-1`, `mkt-yipitdata-2`, `mkt-yipitdata-3`. Terms: `alternative-data`, `consumer-panel`, `backtest`, `mnpi`.
- Working notes: `research_notes/Employer market primers/yipitdata.md`.
- Sources:
  - [YipitData: Data sources (panel sizes), read 2026-12-23](https://ask.yipitdata.com/data-sources): Card, in-store receipt and email receipt panels, with monthly active users and merchants
  - [YipitData: Public Investors, read 2026-12-23](https://www.yipitdata.com/public-investors): 2,600+ public companies, 650+ customers, estimates calibrated against reported results, buyer types and delivery (AI agents, MCPs, feeds)
  - [YipitData: Investor MSA, version V062026, updated June 2026](https://www.yipitdata.com/agreements/investor-msa-v062026): Fees due yearly in advance and non-refundable; warranty that products contain no MNPI; internal use only; no AI model training
  - [YipitData: Company News (press page), read 2026-12-23](https://www.yipitdata.com/press): Ulta Beauty partnership (2026-05-12), board appointment (2026-04-13), Anthropic spend analysis (2026-10-27)
  - [SEC: press release 2021-176, App Annie and its co-founder charged with securities fraud, 2021-09-14](https://www.sec.gov/newsroom/press-releases/2021-176): First SEC case against an alternative data provider; $10 million penalty
  - [SEC Division of Examinations: Risk Alert, Investment Adviser MNPI Compliance Issues, 2022-04-26](https://www.sec.gov/files/code-ethics-risk-alert.pdf): The Section 204A duty; gaps in advisers' alternative data diligence; alternative data does not necessarily contain MNPI
  - [National Retail Federation: 4-5-4 Calendar, read 2026-12-23](https://nrf.com/resources/4-5-4-calendar): The retail calendar; a 53rd week every five to six years, fiscal 2023 the latest named
  - [Consumer Edge Completes Acquisition of Earnest Analytics (PR Newswire), 2025-04-28](https://www.prnewswire.com/news-releases/consumer-edge-completes-acquisition-of-earnest-analytics-302439201.html): Competitor consolidation in 2025
  - [Neudata: AI adoption is rising, but alt-data vendor spend hasn't, 2026-02-23](https://www.neudata.co/press-release/ai-adoption-is-rising-but-alt-data-vendor-spend-hasn-t-neudata-report-finds): Analyst estimate: investment managers spent about $2.8 billion on alternative data in 2025, up 17%
  - [Private Equity Wire: Carlyle-backed YipitData weighs sale at valuation of up to $3bn, 2026-08-21 (reporting Reuters)](https://privateequitywire.com/news/carlyle-backed-yipitdata-weighs-sale-at-valuation-of-up-to-3bn): Press report: sale explored with Goldman Sachs; about $280 million of expected recurring revenue; Carlyle's December 2021 investment

### Micron: the memory chip market (DRAM, NAND and HBM)

- Subject `market-micron`, section and quiz topic `mkt-micron`; roles `data-ai`, `dc-capacity`.
- Cards: `micron-ai-product-engineer` (tracker 2, score 4.2, job family `ai-eng`); `micron-industrial-engineer-new-college-grad` (tracker 46, score 3.6, job family `ie`).
- Covers: Semiconductor memory basics: what DRAM, NAND and HBM are and how they differ (both Micron cards): covered fully, plus who makes each, why prices swing, contract and spot prices, Micron's business units and results, the Crucial exit, CHIPS grants, US fabs and HBM4.
- Leaves out: Discrete-event simulation of a tool group (industrial engineer card): not a market item.
- Questions: `mkt-micron-1`, `mkt-micron-2`, `mkt-micron-3`, `mkt-micron-4`. Terms: `dram`, `nand-flash`, `contract-price`, `bit-shipments`.
- Working notes: `research_notes/Employer market primers/micron.md`.
- Sources:
  - [Micron: fiscal Q1 2027 earnings call prepared remarks, December 17, 2026](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf): Industry size, outlook to 2028, HBM and HBM4 status, customer agreements, US fab timing, business unit results, AI payback
  - [Micron: Form 10-K for fiscal 2026 (year to September 3, 2026), filed October 9, 2026](https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm): Business units and their fiscal 2026 revenue, DRAM and NAND revenue and price changes, competitors, price swings, top ten customers, CHIPS grants and tax credit
  - [Micron: results for the fourth quarter and full year of fiscal 2023, September 27, 2023 (Form 8-K, Exhibit 99.1)](https://www.sec.gov/Archives/edgar/data/723125/000072312523000051/a2023q4ex991-pressrelease.htm): Revenue fell to $15.54 billion with a $5.83 billion loss in the last glut
  - [Micron: business unit reorganization, April 17, 2025](https://investors.micron.com/news/press-release/2025/Micron-Announces-Business-Unit-Reorganization-to-Capitalize-on-AI-Growth-Across-All-Market-Segments-04-17-2025/default.aspx): The four business units by customer, reported from fiscal Q4 2025
  - [Micron: exit from the Crucial consumer business, December 3, 2025](https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx): The reason, and shipments until the end of February 2026
  - [Micron: accelerates U.S. investments and pours first concrete at its New York fab, July 9, 2026](https://investors.micron.com/news/press-release/2026/Micron-Accelerates-U-S--Investments-Pours-First-Concrete-at-New-York-Fab/default.aspx): More than $250 billion in the US through 2035, 1-alpha DDR4 in Virginia, Idaho and New York plans
  - [TrendForce: global DRAM industry revenue rises 24.5% in 3Q26, December 1, 2026](https://www.trendforce.com/presscenter/news/20261201-13333.html): DRAM revenue shares by maker (analyst estimate)
  - [TrendForce: top five NAND flash suppliers' revenue rose 25.2% in 3Q26, December 2, 2026](https://www.trendforce.com/presscenter/news/20261202-13336.html): NAND revenue shares by maker (analyst estimate)
  - [TrendForce: risk of DRAM contract price declines in 2028, November 27, 2026](https://trendforce.com/presscenter/news/20261127-13327.html): Contract price outlook for 2027 and 2028 (analyst estimate)
  - [Counterpoint Research: HBM shipment shares for 2026 and 2027, December 21, 2026](https://counterpointresearch.com/en/insights/hbm-2027-samsung-shipment-share-lead): HBM shipment shares by maker (analyst estimate)

### Freestar: managed ad revenue for publishers

- Subject `market-freestar`, section and quiz topic `mkt-freestar`; roles `support`, `analyst`.
- Cards: `freestar-data-support-engineer` (tracker 45, score 4.2, job family `support`).
- Covers: Revenue share, payout and invoice reconciliation at month end with partners (`reconcile` is general): partly. The primer explains the revenue share, the month-end money flow from buyers to Freestar to the publisher, net terms, finalized revenue, invalid traffic and where the numbers break; the step-by-step method for a gap stays in When two numbers disagree.
- Leaves out: Now on the site: the ad revenue chain (header bidding, Prebid, Google Ad Manager and AdX, SSPs and DSPs, key-values and line items): already covered by Ad tech: the auction, the impression and two counts that disagree, and Ad tech: fees, privacy signals and the Google case, so it is named, not repeated. Now on the site: Google Dataflow in Google Cloud for an AWS person: a tool item, not a market item.
- Questions: `mkt-freestar-1`, `mkt-freestar-2`, `mkt-freestar-3`, `mkt-freestar-4`. Terms: `revenue-share`, `net-payment-terms`, `finalized-revenue`, `invalid-traffic`.
- Working notes: `research_notes/Employer market primers/freestar.md`.
- Sources:
  - [Stagwell Inc., Form 10-Q for the quarter ended September 30, 2026 (SEC), note 1, Recent Development](https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm): The Freestar purchase on October 23, 2026: $50.0 million in shares and cash, plus up to $60.0 million in contingent payments.
  - [Stagwell (STGW) Acquires Freestar, Leading Publisher Advertising Services Company (ACCESSWIRE release, October 26, 2026, Finviz copy)](https://finviz.com/news/407854/stagwell-stgw-acquires-freestar-leading-publisher-advertising-services-company): Over $1 billion of revenue driven for publishers in ten years, named clients, pubOS, and the AI Media Machine plan.
  - [Stagwell (STGW) to Acquire Future B2B, the Business-to-Business Media and Marketing Division of Future PLC (release, December 3, 2026)](https://www.webdisclosure.com/press-release/stagwell-stgw-to-acquire-future-b2b-the-business-to-business-media-and-marketing-division-of-future-plc-F2K7BHNY1aH): Freestar helps over 1,000 properties; the Future B2B deal lets Freestar market a larger portfolio.
  - [Freestar: Contact Us](https://freestar.com/contact/): One payment to the publisher from all demand sources, the usual minimum of 1,000,000 pageviews a month, Fully Managed and Flex.
  - [Freestar: Beyond the Auction, How Freestar Protects Your Revenue So You Can Focus on Content (July 23, 2026)](https://freestar.com/beyond-the-auction-how-freestar-protects-your-revenue-so-you-can-focus-on-content/): Freestar chases late partner payments, pays publishers on time, and compares partner reports with what is actually paid.
  - [Google Ad Manager Help: Estimated vs finalized earnings](https://support.google.com/admanager/answer/12958957?hl=en): Estimated earnings are finalized at month end, after adjustment for invalid clicks or impressions, which are refunded to advertisers.
  - [Mediavine Help: Revenue share](https://help.mediavine.com/revenue-share): Flat shares by program for sites launched after January 1, 2026: 75% under $100,000 a year up to 90% at $500,000 or more.
  - [Mediavine Help: When am I getting paid?](https://help.mediavine.com/when-am-i-getting-paid-0): Net 65: payment 65 days after the end of the month the money was earned.
  - [Pew Research Center: Google users are less likely to click on links when an AI summary appears in the results (July 22, 2025)](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/): Clicks on a result in 8% of visits with an AI summary against 15% without, from March 2025 browsing data of 900 US adults.
  - [AdExchanger: Why PubMatic Ditched Its Prebid Web Wrapper, But Never Its SDK (July 27, 2026)](https://adexchanger.com/mobile/why-pubmatic-ditched-its-prebid-web-wrapper-but-never-its-sdk): Press report: PubMatic shelved OpenWrap Web in July 2026, used by about 250 publishers, and recommended Playwire.

### Kin Insurance: home insurance sold direct in disaster-prone states

- Subject `market-kin`, section and quiz topic `mkt-kin`; roles `analyst`.
- Cards: `kin-insurance-revenue-operations-analyst-ai-agents` (tracker 70, score 4.1, job family `bizops`).
- Covers: The home insurance sales funnel: quote, bind, renewal and cross-sell to auto and home financing: covered. The primer defines quote rate, bind rate, cost per policy, premium per policy, renewal rate and attachment rate with Kin's public figures, ties the funnel to Kin's fees and Growth Revenue, and dates the auto and home financing launches.
- Leaves out: QA of voice AI agents in a contact center (call scoring, transfer and handle-time metrics, listening to recordings at scale): not a market item, left out as asked. The nearest subjects are "Agents that act, and their limits" and "Does the AI work? Test sets and graders".
- Questions: `mkt-kin-1`, `mkt-kin-2`, `mkt-kin-3`, `mkt-kin-4`. Terms: `reciprocal-exchange`, `attorney-in-fact`, `premium-in-force`, `bind-rate`.
- Working notes: `research_notes/Employer market primers/kin.md`.
- Sources:
  - [Kin Insurance, Kin Sells More Policies Than in Any Quarter in Its History as Renewal Business Delivers 50% Margin (Q3 2026 results), November 10, 2026](https://www.kin.com/news/kin-q3-2026-record-policy-sales/): Revenue $63.7 million, premium in force $740.5 million, new policy sales up 53%, 91% renewal, the 50% renewal margin, Growth Expense, the $2,303 average premium, the 25.3% loss ratio, 14 states, and how Kin earns fees without holding the risk.
  - [Kin Interinsurance Nexus Exchange, Summary of Subscriber's Agreement and Power of Attorney (KIN NEX SUB 06 25)](https://6rvxtlhl.media.zestyio.com/Nexus-Subscribers-Agreement-6.25.pdf): The Arizona exchange, its attorney-in-fact (a Kin subsidiary), the fee caps of 17% and 5% of gross earned premium, and surplus contributions of up to 10%.
  - [Kin Insurance, FY 2025 revenue climbs 29% to $201.6 million, February 23, 2026](https://www.kin.com/news/kin-fy-2025-revenue-climbs/): About 10% attachment for auto and home financing a few months after launch, by the CEO's account.
  - [Kin Insurance, newsroom list of releases, read December 23, 2026](https://www.kin.com/news/): Dated launches: auto insurance in Florida and Texas (January 26, 2026) and Colorado (November 12, 2026), home equity lending, the South Florida rate cut (September 14, 2026), and AI shopping agents (September to November 2026).
  - [Kin Insurance, Kin reciprocals cut reinsurance cost by 25%, June 30, 2026](https://www.kin.com/news/kin-cuts-reinsurance-costs-25-percent/): The June 1, 2026 to May 31, 2027 program: more than $1.9 billion of catastrophe cover at 25% less per dollar of protection.
  - [Guy Carpenter, Legal reforms, improved loss performance, and disciplined underwriting drive better June 1 reinsurance renewal outcomes for cedents, May 28, 2026](https://www.guycarp.com/company/news-and-events/news/press-releases/June-1-reinsurance-renewal-outcomes-for-cedents.html): Broker report: Florida risk-adjusted catastrophe reinsurance pricing down 15% to 20% at June 1, 2026.
  - [Insurance Business, Property-cat rates fall up to 25% as reinsurance capital hits record high, June 26, 2026 (press report)](https://www.insurancebusinessmag.com/reinsurance/news/breaking-news/propertycat-rates-fall-up-to-25-as-reinsurance-capital-hits-record-high-580411.aspx): Citizens Property Insurance's net rate on line: 11.95% in 2025 and 8.46% in 2026.
  - [Citizens Property Insurance Corporation, Policies in Force, read December 23, 2026](https://www.citizensfla.com/policies-in-force): Monthly policy counts: 1,036,913 at October 31, 2024 and 196,179 at November 30, 2026.
  - [Slide Insurance Holdings, Form 10-Q for the quarter ended September 30, 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1886428/000119312526437802/slde-20260930.htm): A competitor: $506.6 million of gross premiums written in Q3 2026, the Citizens takeout program, and 47,718 policies assumed in 2026.
  - [SEC EDGAR, filing list for Kin Insurance, Inc. (CIK 0001708354), read December 23, 2026](https://data.sec.gov/submissions/CIK0001708354.json): Only private offering notices (Form D), the newest dated January 31, 2024; no IPO registration.

### Torc Robotics: self-driving trucks for long-haul freight

- Subject `market-torc`, section and quiz topic `mkt-torc`; roles `solutions`.
- Cards: `torc-robotics-application-integration-engineer-1` (tracker 83, score 4.0, job family `implementation`).
- Covers: Self-driving truck basics for "why Torc": Level 4, hub-to-hub lanes, driver-out, the safety case: covered fully, with the competitors, the rules and the economics.
- Leaves out: Integration platforms (Workato, MuleSoft, Boomi) and patterns: not a market item. HR to identity to finance flows (joiner, mover and leaver; Workday feeding an identity platform through SCIM): not a market item. GitHub organization administration: not a market item.
- Questions: `mkt-torc-1`, `mkt-torc-2`, `mkt-torc-3`, `mkt-torc-4`. Terms: `sae-level-4`, `operational-design-domain`, `safety-case`, `driver-as-a-service`.
- Working notes: `research_notes/Employer market primers/torc.md`.
- Sources:
  - [Torc Robotics: Torc opens its first autonomous hub in Fort Worth, May 15, 2025 (ribbon cutting May 13, 2025)](https://torc.ai/torc-opens-first-autonomous-hub-fort-worth-celebrates-commercialization-era/): The hub on Interstate 35, the Dallas to Laredo freight route, control centers
  - [Daimler Truck: Capital Market Day 2023 press release, July 11, 2023](https://www.daimlertruck.com/en/newsroom/pressrelease/capital-market-day-2023-transforming-for-sustainable-growth-increased-guidance-2023-share-buyback-program-and-updated-dividend-payout-ratio-of-40-60-technology-outlook-and-ambition-of-over-12-return-on-sales-by-2030-52295383): Over 3 billion euros of revenue and over 1 billion euros of EBIT from autonomous driving in 2030
  - [Aurora: 2030 vision at Analyst and Investor Day, September 23, 2026](https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day): Over 500,000 driverless miles, over 225,000 miles a year per truck, driver as a service
  - [Aurora: third quarter 2026 results, October 28, 2026](https://ir.aurora.tech/news-events/press-releases/detail/155/aurora-announces-third-quarter-2026-results): FMCSA's five-year exemption for cab-mounted warning beacons, partners, fleet plans
  - [Texas Legislature: SB 2807, enrolled text (automated motor vehicles), signed June 20, 2025](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02807F.htm): State authorization and a first responder plan for driverless commercial vehicles
  - [49 CFR 395.3, maximum driving time for property-carrying vehicles (Cornell Legal Information Institute copy)](https://www.law.cornell.edu/cfr/text/49/395.3): The 11-hour and 14-hour limits for human drivers
  - [American Trucking Associations: economics and industry data (read December 23, 2026)](https://www.trucking.org/economics-and-industry-data): Trucks moved 72.7% of freight by weight in 2024, 3.58 million drivers (industry body)
  - [ATRI: operational costs of trucking, 2026 update (release of July 15, 2026)](https://truckingresearch.org/atri-research/operational-costs-of-trucking/): Average cost of $2.336 a mile in 2025 (industry body)
  - [FreightWaves: Daimler Truck's bet on owning the entire autonomous truck system, September 30, 2026](https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system): Driver-out before the end of 2026, first freight in 2027, scale from 2028 (press report)
  - [Heavy Duty Trucking: how autonomous trucking advanced in 2026, December 14, 2026](https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026): Status of each developer, California's rules, Torc still testing with a safety driver (press report)

### Databento: exchange market data sold through an API

- Subject `market-databento`, section and quiz topic `mkt-databento`; roles `support`.
- Cards: `databento-technical-support-engineer-l1` (tracker 161, score 4.0, job family `support`).
- Covers: Market data basics: the order book and the schemas built from it (MBO, MBP-1, MBP-10, TBBO, BBO, trades, OHLCV bars); futures, options and equities; venues and publishers; live versus historical data; symbology and instrument IDs; exchange timestamps. Covered fully, as the market's vocabulary, not as API documentation.
- Leaves out: Reading binary data: Databento's DBN format, hex dumps with xxd, and byte order. Not a market item. gdb, perf and eBPF, named in the tools list. Not a market item. Developer community and DevRel work: answering in Slack and Reddit communities, and writing tutorials and blog posts for developers. Not a market item. Sentry and Loki, named as a plus. Not a market item.
- Questions: `mkt-databento-1`, `mkt-databento-2`, `mkt-databento-3`, `mkt-databento-4`. Terms: `order-book`, `market-by-order`, `non-display-use`, `symbology`.
- Working notes: `research_notes/Employer market primers/databento.md`.
- Sources:
  - [Databento: Pricing](https://databento.com/pricing): Usage pricing per gigabyte of uncompressed binary data, the plans and their prices, the $125 credit, license fees passed through with no upcharge (read 2026-12-23)
  - [Databento: Series C announcement, 2026-11-12](https://databento.com/blog/series-c): $100 million at a $1.1 billion valuation, just under 40 employees, five of the six largest frontier AI labs, nine data center buildouts
  - [Databento: Careers](https://databento.com/careers): $235 million raised, revenue up 6.65 times in a year, 140,000+ users, 70+ venues (read 2026-12-23)
  - [Databento docs: Schemas and data formats](https://databento.com/docs/schemas-and-data-formats): What each schema holds, and its level from L0 to L3
  - [Databento docs: Symbology](https://databento.com/docs/standards-and-conventions/symbology): Raw symbols, instrument IDs, parent and continuous symbols, and the ES.c.0 roll example
  - [Databento docs: Common fields, enums and types](https://databento.com/docs/conventions/common-fields-enums-types): ts_event and ts_recv, nanosecond Unix time, and what a dataset, a venue and a publisher are
  - [Databento docs: Live data guide](https://databento.com/docs/portal/live-data): How live data is licensed, non-display use, and the 2026 license fee table (CME $973 a month per exchange)
  - [Databento blog: 23/5 trading in US equities, 2026-11-16](https://databento.com/blog/us-equities-overnight-trading): Five exchanges on 23/5 trading from 2026-12-06, the session hours and the 9 PM ET trade date rollover
  - [SEC: Order granting temporary exemptive relief from Rule 600(b)(69)(ii), Release 34-104612, 2026-01-15](https://sec.gov/files/rules/exorders/2026/34-104612.pdf): Odd-lot information from the 2024 amendments to the market data infrastructure rule: the best odd-lot order from May 2026, the rest delayed to May 2028
  - [Burton-Taylor (TP ICAP), republished by Mondo Visione, 2026-03-26](https://mondovisione.com/media-and-resources/news/realtime-analytics-drive-record-growth-across-the-financial-market-data-landsca-2026326): Analyst estimate: $49.2 billion spent on financial market data and analysis in 2025, up 6.5%

### Onebrief: planning software for military staffs

- Subject `market-onebrief`, section and quiz topic `mkt-onebrief`; roles `bi-ae`, `analyst`.
- Cards: `onebrief-business-intelligence-analyst` (tracker 78, score 3.7, job family `analytics-eng`).
- Covers: Defense planning basics (staff planning, NGC2, the NIPR, SIPR and JWICS networks): the product and its users. Covered fully at the market level: who plans, who pays and signs, what NGC2 is and how it is bought, and what each network is. Government contracts as revenue: how orders and licenses become ARR and renewals. Covered: yearly license orders, option years, renewals on a new contract, September signing, and the SBIR Phase III, Commercial Solutions Opening and Other Transaction paths, with Onebrief's own federal records; IDIQs, task orders, backlog and the fiscal year are left to the subjects that already explain them.
- Leaves out: Metrics catalog and lineage design (versioned definitions, owners, source-to-report maps): not a market item. Pricing and packaging analytics (feature adoption, depth of use, cohort profit): not a market item. Product event tracking (what to log, who owns the spec, how events are tested): not a market item.
- Questions: `mkt-onebrief-1`, `mkt-onebrief-2`, `mkt-onebrief-3`. Terms: `ngc2`, `other-transaction`, `commercial-solutions-opening`, `siprnet`.
- Working notes: `research_notes/Employer market primers/onebrief.md`.
- Sources:
  - [Onebrief: Business Intelligence Analyst posting (Ashby), published 2026-12-17, read 2026-12-23](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f): The team (Business Operations), the duties, the investors and the valuation of more than $2 billion
  - [Onebrief: home page, read 2026-12-23](https://www.onebrief.com/): The command decision platform; live on all networks, including SIPR and JWICS; the claim on operational plans
  - [Onebrief: Media Center, items to 2026-11-24](https://www.onebrief.com/media-center): Dated funding, acquisition, NGC2, authorization and NATO items for 2025 and 2026
  - [U.S. Army: New contract awards support Army Next Generation Command and Control software delivery to I Corps, 2026-10-07](https://www.army.mil/article/295991/new_contract_awards_support_army_next_generation_command_and_control_software_delivery_to_i_corps): Nine app awards, about $93.6 million in the first year; the data layer vendors; the NGC2 Commercial Solutions Opening
  - [U.S. Army: Army announces Next Generation Command and Control (NGC2) prototype award, 2025-07-18](https://www.army.mil/article/287180/army_announces_next_generation_command_and_control_ngc2_prototype_award): Anduril's team, $99.6 million over 11 months under an Other Transaction; NGC2 as an ecosystem
  - [Secretary of Defense: memo, Directing Modern Software Acquisition to Maximize Lethality, 2025-03-06 (copy hosted by ARPA-H)](https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf): Commercial Solutions Openings and Other Transactions as the default for software
  - [USAspending: award record FA440723D0003 (Onebrief SBIR III), read through the public API 2026-12-23](https://api.usaspending.gov/api/v2/awards/CONT_IDV_FA440723D0003_9700/): Air Force SBIR Phase III IDIQ, $16.5 million ceiling, 2023-09-21 to 2028-09-20; other Onebrief awards are in the notes
  - [Defense Innovation Unit: DIU's Thunderforge project to integrate commercial AI-powered decision-making, 2025-03-05](https://www.diu.mil/latest/dius-thunderforge-project-to-integrate-commercial-ai-powered-decision-making): Scale AI's AI planning prototype for Indo-Pacific and European Commands
  - [Federal Register: Executive Order 14347, Restoring the United States Department of War, 2025-09-10 (signed 2025-09-05)](https://www.govinfo.gov/content/pkg/FR-2025-09-10/pdf/2025-17508.pdf): Department of War as a secondary title; statutory references stay controlling until the law changes
  - [ABC News: Congress rejects Trump's Department of War name change, 2026-12-09](https://abcnews.com/Politics/congress-rejects-trumps-department-war-change/story?id=138799969): Press report: neither chamber's defense bill draft includes the rename

### Woolpert: design and mapping services sold by contract

- Subject `market-woolpert`, section and quiz topic `mkt-woolpert`; roles `bi-ae`.
- Cards: `woolpert-business-intelligence-developer` (tracker 66, score 3.6, job family `analytics-eng`).
- Covers: Geospatial basics for a BI developer (lidar, map layers, coordinate systems, Esri tools). Covered fully as the market's vocabulary: lidar and its quality levels, map layers and GIS, coordinate systems and datums, Esri and ArcGIS by name only. Project financial reporting for engineering firms: staff utilization and project profitability at a design firm. Covered partly: the market side only (billable hours, utilization, the net multiplier, a median profit figure); the work-in-progress schedule is left to Cost forecasting, billing and month-end, and builders' backlog and margins to Construction and engineering.
- Leaves out: CI/CD for Power BI with Azure DevOps: not a market item. Microsoft Fabric parts named in the posting beyond OneLake, lakehouses and Direct Lake (Data Warehouse, Dataflows Gen2, Notebooks): not a market item. Esri tools in depth (ArcGIS products and how they connect to Power BI): product detail, not a market item; named only.
- Questions: `mkt-woolpert-1`, `mkt-woolpert-2`, `mkt-woolpert-3`. Terms: `lidar`, `map-layer`, `qualifications-based-selection`, `net-multiplier`.
- Working notes: `research_notes/Employer market primers/woolpert.md`.
- Sources:
  - [Woolpert: About](https://woolpert.com/about/): Services, markets, 3,500+ staff in 75+ locations, founded 1911 in Dayton, Esri, Google and Trimble as partners, acquired mapping firms (read 2026-12-23)
  - [Woolpert: ranked No. 36 on ENR Top 500 Design Firms, 2026-04-24](https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/): 2025 revenue over $750 million, about $650 million in 2024, staff from about 2,700 to over 3,200
  - [Woolpert: News, page 2](https://woolpert.com/news/page/2/): Army Corps I-ATLAS contract, $49.9 million (2026-03-26); NOAA shoreline mapping IDIQ, $250 million ceiling (2025-06-19); Bluesky and Dawood acquisitions (2025)
  - [40 U.S.C. 1103, selection of architects and engineers (Brooks Act)](https://www.law.cornell.edu/uscode/text/40/1103): Ranking at least three most highly qualified firms; with 1102 (surveying and mapping are covered) and 1104 (negotiate a fair fee with the top firm first)
  - [FAR subpart 36.6, Architect-Engineer Services (FAC 2026-01, effective 2026-03-13)](https://www.acquisition.gov/far/subpart-36.6): SF 330, evaluation boards, negotiation in order, and surveying as an architect-engineer service
  - [USGS: 3D Elevation Program](https://www.usgs.gov/3d-elevation-program): First national baseline of high-resolution elevation data as of 2026-09-30; NV5 as a prime contractor; the Data Collaboration Announcement
  - [USGS: Topographic data quality levels](https://www.usgs.gov/core-science-systems/ngp/3dep/topographic-data-quality-levels-qls): Lidar quality levels QL0 to QL3, with point density and vertical accuracy
  - [NOAA: What is lidar?](https://oceanservice.noaa.gov/facts/lidar.html): How lidar works, point clouds, topographic and bathymetric lidar (updated 2026-09-23)
  - [TiC Solutions: home page](https://ticsolutions.com/): Parent company of Acuren and NV5, with geospatial among its services (read 2026-12-23)
  - [Deltek: 47th Annual Clarity Architecture and Engineering Industry Study](https://info.deltek.com/Clarity-AE): Industry survey: median operating profit of 16.7% of net revenue at A&E firms

### Solen (Trackit): safety and records software for transit agencies

- Subject `market-solen`, section and quiz topic `mkt-solen`; roles `solutions`.
- Cards: `solen-trackit-customer-success-representative` (tracker 134, score 3.5, job family `implementation`).
- Covers: Transit agency and PTASP basics: Safety Management Systems, safety reporting, FTA drug and alcohol testing records, attendance and discipline, accidents and claims, vehicle inspections. The customers live by these records. (Fully for PTASP, Safety Management Systems, safety reporting to the National Transit Database and drug and alcohol testing records; partly for attendance and discipline, accidents and claims, and vehicle inspections, which the primer names as Trackit modules and record types but does not tie to a rule, because no federal rule was checked for them.)
- Leaves out: Training non-technical staff, a named duty: planning a session and recording a short how-to video. Not a market item. A career-history deep dive: going job by job through goal, result, low point and reason for leaving. Not a market item.
- Questions: `mkt-solen-1`, `mkt-solen-2`, `mkt-solen-3`, `mkt-solen-4`. Terms: `ptasp`, `safety-management-system`, `ntd`, `safety-sensitive-function`.
- Working notes: `research_notes/Employer market primers/solen.md`.
- Sources:
  - [Federal Register: Public Transportation Agency Safety Plans, final rule, April 11, 2024](https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm): Effective date May 13, 2024, no fixed new deadline, safety committees and risk reduction programs for large agencies, triennial reviews
  - [eCFR: 49 CFR Part 655, Prevention of Alcohol Misuse and Prohibited Drug Use in Transit Operations, current text](https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655): Who is covered (Sections 5307, 5309, 5311), safety-sensitive functions, test types, record retention
  - [FTA: Notice of calendar year 2027 random drug and alcohol testing rates, scheduled for December 21, 2026](https://public-inspection.federalregister.gov/2026-25886.pdf): Random drug rate stays 50% and alcohol 10%; positive rates 1.25% for 2025 and 1.24% for 2024
  - [FTA: Safety Bulletin 25-01 on NTD reporting deadlines, September 25, 2025](https://content.govdelivery.com/accounts/USDOTFTA/bulletins/3f402b1): Major event report within 30 days; non-major monthly summary by month end
  - [Federal Register: National Transit Database information collection, March 26, 2026](https://www.govinfo.gov/content/pkg/FR-2026-03-26/pdf/2026-05922.pdf): FTA estimates 2,914 respondents a year
  - [APTA: Policy brief on transit ridership, April 8, 2026 (seen in search results)](https://www.apta.com/wp-content/uploads/2026/04/APTA-POLICY-BRIEF-Transit-Ridership-04-08-2026.pdf): 8.1 billion trips in 2025, up 6.0%; December 2025 at 83% of 2019
  - [Solen Software Group: Trackit profile, read December 23, 2026](https://www.solensoftwaregroup.com/companies/trackit): What Trackit does, over 100 transit locations, joined Solen in February 2026, a permanent home
  - [Trackit Transit: home page, read December 23, 2026](https://trackittransit.com/): The 22 modules; all modules, training and support in one license
  - [Trapeze Group: home page, read December 23, 2026](https://www.trapezegroup.com/): Risk, Incident and Safety Compliance (RISC) and Workforce Management product lines; part of Modaxo
  - [Mass Transit: Surface transportation funding extended to March 2027, December 14, 2026](https://www.masstransitmag.com/management/article/55424849/surface-transportation-funding-extended-to-march-2027): Press report: transit programs funded to March 19, 2027, without advance appropriations

### Evolv: AI weapons screening for venues, sold as subscriptions

- Subject `market-evolv`, section and quiz topic `mkt-evolv`; roles `solutions`.
- Cards: `evolv-customer-success-manager` (tracker 137, score 3.5, job family `implementation`).
- Covers: Venue security screening: walk-through screening, secondary bag checks, alert rate against sensitivity setting, lane staffing (fully) What a vendor may and may not claim about detection performance, in detail (fully; it names Security and identity for the short version)
- Leaves out: Training delivery for frontline staff who change often: a skill of the job, not a market item
- Questions: `mkt-evolv-1`, `mkt-evolv-2`, `mkt-evolv-3`. Terms: `secondary-screening`, `alert-rate`, `safety-act-designation`, `competent-reliable-evidence`.
- Working notes: `research_notes/Employer market primers/evolv.md`.
- Sources:
  - [Evolv Technology Reports Third Quarter Financial Results (Business Wire), November 10, 2026](https://www.financialcontent.com/article/bizwire-2026-11-10-evolv-technology-reports-third-quarter-financial-results): ARR, its definition, new customers, 2026 guidance
  - [Evolv Technologies: Form 10-Q for the third quarter of 2026, commitments and contingencies note, filed November 10, 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/R19.htm): SEC settlement in principle, investor and derivative settlements
  - [Evolv Technologies: Form 10-K for 2025, filed in 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000012/evlv-20251231.htm): Sales models, four-year terms, resellers, Red Box, sites and entrances, SAFETY Act, competing technologies, 2025 revenue
  - [FTC v. Evolv Technologies Holdings: Stipulated Order for Permanent Injunction and Other Relief, entered December 5, 2024](https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf): The ten claim topics, the evidence standard, who it binds, record keeping
  - [Evolv Announces Express 11.0, Advancing Firearm Detection While Reducing Alerts, December 17, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/302/evolv-announces-express-11-0-advancing-firearm-detection-while-reducing-alerts): Alert reductions at beta sites, the 1 to 100 slider, how claims are worded
  - [Evolv Surpasses 10,000 Systems Deployed Globally, December 10, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/301/evolv-surpasses-10000-systems-deployed-globally-demonstrating-scale-of-ai-powered-weapons-detection): Systems, customers, SAFETY Act Designation for Express and eXpedite
  - [Hollywood Park Renews Partnership with Gen2 Upgrade, November 24, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/300/hollywood-park-renews-partnership-with-gen2-upgrade): A sports renewal with Gen2 and eXpedite; 100+ sports and entertainment venues
  - [Evolv: Unified Screening with Evolv Express and Evolv eXpedite, solution brief, no date shown (data through 2025)](https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf): One school's alert rates by sensitivity level, with and without eXpedite
  - [NCS4, University of Southern Mississippi: Venue Managers Guide for Evaluating Patron Screening (Metal Detectors) Solutions, 2022](https://Ncs4.Usm.edu/wp-content/uploads/2022/05/Venue-Manager-Guide-for-Evaluating-Patron-Screening-Solutions.pdf): Lane roles, what high-throughput systems detect, bags and X-ray, how to test claims
  - [CEIA USA: news, including the Cleveland Browns partnership, June 30, 2026](https://ceia.net/news.aspx?sede=usa): A competitor's 2026 stadium win and its OPENGATE 2.0 launch

### Roo: a marketplace for veterinary shifts and hires

- Subject `market-roo`, section and quiz topic `mkt-roo`; roles `analyst`.
- Cards: `roo-revenue-operations-analyst` (tracker 201, score 3.5, job family `bizops`).
- Covers: Two-sided marketplaces and placement funnels: matching, mutual interest, placement fees, attribution across business units (fully: how the two sides meet, both fees, mutual interest in Relief-to-Hire, and why credit must be split once across business units) Veterinary industry basics: relief and locum work, technicians, practice managers, and supply and demand of technicians by city (partly: relief and locum work, who works in a clinic, practice managers as buyers, technician openings and local pricing; no city-by-city technician figures were found)
- Leaves out: Cohorts too young to read: not a market item; it belongs with the cohort and experiment texts HubSpot deal pipeline setup: not a market item; it is a CRM setup topic
- Questions: `mkt-roo-1`, `mkt-roo-2`, `mkt-roo-3`. Terms: `relief-work`, `placement-fee`, `take-rate`, `marketplace-liquidity`.
- Working notes: `research_notes/Employer market primers/roo.md`.
- Sources:
  - [Roo: Revenue Operations Analyst, Greenhouse job 5519107008, posted 2026-12-22](https://job-boards.greenhouse.io/roo/jobs/5519107008): Network size, Relief-to-Hire, the four stages, attribution, invoicing and the Canada plan (read 2026-12-23)
  - [Roo: Veterinary hospital FAQs](https://www.roo.vet/veterinary-hospitals/faqs): Prices include Roo's service fee and depend on location, day, type of work and length; charged 72 hours before; independent contractors; no membership fees (read 2026-12-23)
  - [Roo: Hospital conduct guidelines, Career Placement policy](https://www.roo.vet/conduct-guidelines/hospitals): Placement fees for vets and technician tiers; refunds when a hospital cancels (read 2026-12-23)
  - [Roo launches in the Greater Toronto Area (Roo release on Business Wire, BNN Bloomberg copy), 2026-09-10](https://www.bnnbloomberg.ca/press-releases/2026/09/10/roo-launches-in-the-greater-toronto-area-bringing-flexible-locum-staffing-support-to-canadian-veterinary-professionals-and-clinics/): Canada launch with locum shifts; professionals paid within a few business days
  - [BLS: Occupational projections and worker characteristics, 2025 to 35](https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm): Jobs in 2025, growth, openings and pay for veterinarians, technicians and assistants
  - [Employment and Social Development Canada, COPS: Veterinarians (NOC 31103), 2026 to 2035](https://occupations.esdc.gc.ca/sppc-cops/occupationsummarydetail.jsp?tid=137): Strong risk of shortage through 2035; 12,600 employed in 2025
  - [Mars Veterinary Health: home page](https://www.marsveterinary.com/): 3,000 clinics worldwide and over 12,000 veterinarians (read 2026-12-23, no date shown)
  - [IndeVets: home page](https://indevets.com/): The salaried relief model: 250+ veterinarians in 36 states (read 2026-12-23)
  - [Veterinary Practice News: New analytics platform bolsters veterinary workforce management, 2026-07-22](https://www.veterinarypracticenews.com/new-analytics-platform-bolsters-veterinary-workforce-management/): Roo's Analytics Center; enterprise accounts book over 100 relief shifts a year (press report)
  - [Veterinary Practice News: Vet colleges set to meet pet care demand through 2035, study finds, 2024-11-25](https://www.veterinarypracticenews.com/veterinary-colleges-meet-demand-2035/): The AVMA-commissioned forecast of vet supply and demand (press report)

### RainFocus: software for big company-run events

- Subject `market-rainfocus`, section and quiz topic `mkt-rainfocus`; roles `support`.
- Cards: `rainfocus-client-care-analyst` (tracker 203, score 3.5, job family `support`).
- Covers: Event technology basics: registration paths and attendee types, payments and refunds, session catalogs, speaker and exhibitor portals, meetings, lead retrieval, badges and check-in, the mobile app, hybrid streaming, post-event reports. (Fully for what each part is, who pays for it and when it raises tickets; partly for meetings and hybrid streaming, which are named but not explained.)
- Leaves out: Running a 24/7 support desk: a severity matrix, SLA clocks, Salesforce Service Cloud cases, knowledge-centered service, average handle time, shift handover. Not a market item. Marketing automation and CRM integrations: Marketo, Eloqua, Salesforce campaigns and leads, Adobe; how registrations sync, and why a sync silently stops. Not a market item.
- Questions: `mkt-rainfocus-1`, `mkt-rainfocus-2`, `mkt-rainfocus-3`, `mkt-rainfocus-4`. Terms: `lead-retrieval`, `attendee-type`, `session-catalog`, `first-party-event`.
- Working notes: `research_notes/Employer market primers/rainfocus.md`.
- Sources:
  - [RainFocus: Client Care Analyst (Remote) posting on Lever, open December 23, 2026](https://jobs.lever.co/rainfocus/18d7cb7c-61de-4e0d-abc6-03a744006a92): The team, 24/7 hours, SLA targets, success measures and named Fortune 500 clients
  - [RainFocus: home page, read December 23, 2026](https://rainfocus.com/): Product areas, named customers, Deloitte Fast 500 rank and 151% revenue growth
  - [RainFocus: About us, read December 23, 2026](https://rainfocus.com/company/about-us): Founded 2013, founder and CEO, the KKR-led Series C of 2021 with JMI Equity
  - [PR Newswire: RainFocus news releases, read December 23, 2026](https://www.prnewswire.com/news/rainfocus/): 2025 and 2026 launches: Base, Nexus, MCP profiles, Sales Module, Anthropic Connector
  - [RainFocus: Named a Leader in the 2026 Gartner Magic Quadrant for the third year, March 30, 2026](https://www.rainfocus.com/company/news-press/rainfocus-named-a-leader-in-the-2026-gartner-magic-quadrant-for-event-marketing-and-management-platforms-for-third-consecutive-year/): Leader for the third year; nine vendors evaluated
  - [Bizzabo: Named a Visionary in the 2026 Gartner Magic Quadrant, March 26, 2026](https://www.bizzabo.com/blog/2026-gartner-magic-quadrant-visionary): Bizzabo's placement in the same report
  - [Cvent: Cvent Closes Acquisition of ON24, April 1, 2026](https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24): The ON24 deal closed; 34,000+ organizations use Cvent
  - [BizBash: Blackstone to Acquire Cvent for $4.6 Billion, March 14, 2023](https://www.bizbash.com/corporate-events/blackstone-to-acquire-cvent-for-4-6-billion): Press report: Cvent's owner and the price
  - [IAEE: The numbers are in on what's next for B2B exhibitions, May 8, 2026](https://www.iaee.com/2026/05/08/the-numbers-are-in-on-whats-next-for-b2b-exhibitions/): CEIR index 93.6 in 2025, 6.4% under 2019; attendance up 4.7%
  - [IAVM: EIC releases 2026 Global Economic Significance of Business Events executive summary, May 15, 2026](https://blog.iavm.org/eic-releases-2026-global-economic-significance-of-business-events-executive-summary/): Industry body study: $1.3 trillion direct spending and 1.65 billion participants in 2025

### Sereact: AI robots that pick single items in warehouses

- Subject `market-sereact`, section and quiz topic `mkt-sereact`; roles `solutions`, `dc-capacity`.
- Cards: `sereact-customer-success-manager-north-america` (tracker 169, score 3.3, job family `implementation`).
- Covers: Warehouse fulfillment basics: piece picking, goods-to-person systems such as AutoStore, WCS, induction, sortation, returns (fully, briefly; the warehouse flow and WMS are left to Supply chain cases out loud) Robot picking station metrics: picks per hour, first-grasp success, mispicks, interventions and remote help rate, uptime, mean time to repair (fully) Robotics business models: Robotics-as-a-Service versus purchase or lease, what renews, how a second site is sold (fully)
- Leaves out: Change management on a warehouse floor: shift leads, operators, training, safety: a skill of the job, not a market item
- Questions: `mkt-sereact-1`, `mkt-sereact-2`, `mkt-sereact-3`. Terms: `goods-to-person`, `robotics-as-a-service`, `first-grasp-success`, `intervention-rate`.
- Working notes: `research_notes/Employer market primers/sereact.md`.
- Sources:
  - [Sereact job board on Ashby (public posting API): Customer Success Manager, North America, published December 22, 2026, and other postings](https://api.ashbyhq.com/posting-api/job-board/sereact?includeCompensation=true): The job's duties and team; as-a-service buying, KPIs and the Site Acceptance Test in other postings
  - [Sereact: home page, read December 23, 2026](https://sereact.ai/): Live systems, production picks, pick rates, success and uptime claims, use cases, AutoStore integration
  - [Sereact: Paxon expands its fleet to 10 AI-powered robots from Sereact, December 15, 2026](https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact): Expansion from 2 to 10 robots; 99.99% accuracy
  - [Sereact: MS Direct and BESTSECRET start live operations of a dual-arm returns program, November 30, 2026](https://sereact.ai/posts/ms-direct-and-bestsecret-start-live-operations): Returns handling for fashion; 25 stations planned
  - [Universal Robots: Teradyne Robotics and Sereact partner to scale physical AI for retail and logistics, October 21, 2026](https://universal-robots.com/news-and-media/news-center/teradyne-robotics-and-sereact-partner-to-scale-physical-ai-solutions-for-retail-and-logistics/): Partnership, use cases, Zalando and CEVA returns, Boston office
  - [International Federation of Robotics: Global Sales of Professional Service Robots Surge 24%, September 30, 2026](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent): Transport and logistics robot sales in 2025; RaaS growth and US dominance
  - [AutoStore: Q3 2026 financial results, November 5, 2026](https://www.autostoresystem.com/hubfs/02%20Website/Investor%20relations/2026%20Documents/Q3%202026/Q3%202026%20Quarterly%20Press%20Release.pdf?hsLang=en): Revenue, order intake and installed systems of the main goods-to-person grid
  - [Amazon: An update on how we're accelerating the use of AI in robotics at scale, August 30, 2024](https://www.aboutamazon.com/news/company-news/amazon-covariant-ai-robots): Covariant's founders and about a quarter of its staff join Amazon; non-exclusive license
  - [SiliconANGLE: Sereact raises $110M to scale its AI robotic brain and expand into the US, April 27, 2026 (press report)](https://siliconangle.com/2026/04/27/sereact-raises-110m-scale-ai-robotic-brain-expand-us/): Series B, total raised, Cortex 2.0, systems and picks in April 2026, rivals named
  - [MassRobotics: Sereact opens Massachusetts headquarters in US expansion, June 12, 2026](https://www.massrobotics.org/sereact-opens-massachusetts-headquarters-in-u-s-expansion/): Boston office, first-grasp claim, remote help rate, customers' pilot to production time

### iManage: document and deal closing software for law firms

- Subject `market-imanage`, section and quiz topic `mkt-imanage`; roles `solutions`.
- Cards: `imanage-customer-success-manager-closing-folders` (tracker 167, score 3.2, job family `implementation`).
- Covers: How a deal closes: closing checklist, conditions precedent, signature pages and packets, wet ink and e-signature, counterparts, closing books (fully) How a law firm works and buys: partners, associates, paralegals, knowledge management and innovation teams, IT; billable hours and why adoption is hard (fully) Document management basics: workspaces and matters, versions, ethical walls (partly: what each is and why it matters, not how to set them up)
- Leaves out: Running a training or webinar: train-the-trainer and the webinar itself (not a market item; another session covers customer training)
- Questions: `mkt-imanage-1`, `mkt-imanage-2`, `mkt-imanage-3`. Terms: `closing-checklist`, `conditions-precedent`, `ethical-wall`, `am-law-100`.
- Working notes: `research_notes/Employer market primers/imanage.md`.
- Sources:
  - [iManage: Customer Success Manager, Closing Folders (West Coast), posting on Greenhouse, posted 2026-12-22, read 2026-12-23](https://job-boards.greenhouse.io/imanage/jobs/4563437009): The duties, the team, Pacific hours and travel; more than 4,000 customers and one million users in 70+ countries
  - [iManage: iManage unveils next evolution of platform at ConnectLive 2026, 2026-05-20](https://imanage.com/resources/resource-center/news/next-evolution-platform-connectlive-2026/): 79% of the Am Law 100, 78% of customers on the cloud, the AI platform preview, Ask iManage and the MCP server
  - [iManage: Closing Folders product page, 2026](https://imanage.com/products/closing-folders/): Checklists, signature page recognition, DocuSign, OneSpan and wet ink, closing books, versions synced with iManage Work, deal types
  - [iManage: Closing Folders AI solutions brief (PDF), 2026](https://imanage.com/media/nbvhjunz/26_cf_solutionsbrief_ai.pdf): The AI checklist importer and signature detection; 16,000 transactions a month (vendor claim)
  - [iManage: iManage acquires Closing Folders, leader in legal transaction management, 2020-08-24](https://imanage.com/news-pr/imanage-acquires-closing-folders-leader-in-legal-transaction-management/): When iManage bought Closing Folders, and its 4,000 transactions a month then
  - [Bain Capital: iManage announces strategic growth investment from Bain Capital Tech Opportunities, 2023-04-11](https://www.baincapital.com/news/imanage-announces-strategic-growth-investment-bain-capital-tech-opportunities): Ownership: a minority stake, with iManage still led by its management team
  - [iManage: Security Policy Manager product page, 2026](https://imanage.com/products/security-policy-manager/): Ethical walls at client and matter level that update as lateral hires arrive; AI tools see only what a user may see
  - [iManage Work help: Containers and Documents, read 2026-12-23](https://docs.imanage.com/cloud/cc-help/en-US/Containers_and_Documents.html): Workspaces, folders, numbered versions and profiles with client and matter
  - [Thomson Reuters Institute: 2026 Report on the State of the US Legal Market (PDF), 2026-01-07](https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2026/01/2026-State-of-the-US-Legal-Market.pdf): 2025 demand, rates up 7.3%, technology spending up 9.7%, M&A demand up 3.3%, 90% of legal dollars billed hourly
  - [Thomson Reuters Institute: Law Firm Financial Index Q3 2026, 2026-11-03](https://www.thomsonreuters.com/en/institute/reports/lffi-q3-2026-expense-pressure): Q3 2026 demand up 3.2% and direct expenses up 8.9%

