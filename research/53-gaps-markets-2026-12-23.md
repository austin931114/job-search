# 53. Market primers for the employers (2026-12-23)

The employer cards in `career-data/interview-prep/` list what each applied job needs that the study site does not explain yet. For 19 employers, and for 3 more whose cards say the same, one missing item was the employer's own market: what the company sells, to whom, how it makes money, who it competes with and what changed in 2025 and 2026. The industry guide (`site/interview.html?guide=industry`, research note 41) explains eight industries, but not these markets, such as memory chips, alternative data for funds, transit safety records or veterinary shift work. This note is the evidence behind one short primer per employer, written on 2026-12-23 by the session "gaps-markets". 22 primers were written, one for every employer on the list (section 4).

Where the material is:

- **The primers:** `site/data/guide/gaps-markets.js`, one study guide section per employer, ids `mkt-<employer>`, ordered by tracker score, highest first.
- **The quiz questions:** `site/data/q/gaps-markets.js`, 2 to 4 per primer, ids `mkt-<employer>-<n>`. Each primer has its own quiz topic (its section id, listed in `site/data/topics.js` as "Employer market: <employer>"), so the quiz button of its subject, and "Quiz me on this" where a page shows it, asks only about that employer. They are original practice questions written from the source named in each, not an employer's questions.
- **The term cards:** `site/data/t/gaps-markets.js`, topic of the primer, only for words that had no card on 2026-12-23 (checked against every term card on the site on that day).
- **The working notes:** [`research_notes/Employer market primers/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers), one file per employer: every source with the date it was read, the facts used with their dates, what could not be confirmed, what was left out, and anything that differs from the card.

- **The subjects:** the group "The employer's market" at the end of `site/data/subjects.js`, one subject per employer, ids `market-<employer>` (section 3).
- **This note:** what was added and how it was checked (sections 1 to 3), the employers on the list (section 4), each card with its primer (section 5), the differences from the cards (section 6) and the sources of each primer (section 7).

## 1. What a primer holds

Every primer has the same parts in the same order, so that a quick review mode and a deep dive mode can show part of it:

1. **Short answer** (part `short`, More important): 2 to 4 sentences to say in 30 seconds: what it sells, to whom, and how it makes money.
2. **Key points** (part `points`, More important): 3 to 5 points: the size of the market and its growth, the competitors, and the changes of 2025 and 2026.
3. **Follow-up questions** (part `followups`, More important): the questions an interviewer asks next, each with a one-line answer, always "Why us?", "Who are our competitors?" and "What would you improve?".
4. **Traps** (part `trap`, More important): one callout per trap, the mistakes that make an answer sound unprepared.
5. **Deep dive** (part `deep`, Less important): how the market works, the customers and buyers, the words to know, the numbers to know with their dates, and where the job sits.

Then "Check yourself" (3 questions to answer out loud), the quiz button and the sources. The parts are marked the same way as the sections of `site/data/guide/gaps-industries.js` (a `part` field on each block), so one quick review mode can read both. "Only More important" hides every deep dive and keeps the first four parts. Each section also names the employer cards it is for (`cards`, ids from `site/data/cards.js`), so a short plan for one card can show only its own primer.

## 2. How the facts were checked

- Primary sources first: the company's own pages, filings with the SEC (10-K, 10-Q, 8-K, S-1), government rules and data (FTA, FDA, SEC, FTC, state agencies), and the documents of industry bodies. Each number carries its date, and the text says "as of December 2026" where it describes the present.
- Analyst estimates (market sizes and shares from firms such as TrendForce, Neudata or Burton-Taylor) are labeled "analyst estimate", and news reports "press report", in the text and in the questions.
- Staff below the CEO and the founders are not named, and nor are recruiters. No candidate reports, take-home links or interview questions were used: the questions are written from public facts.
- Eight facts were checked again by a separate reader against their sources on 2026-12-23 (Micron's fiscal 2026 revenue and price rises, Stagwell's purchase of Freestar, YipitData's coverage and customers, Mediavine's revenue share, Pew's click rates, TrendForce's DRAM shares, the NRF 4-5-4 calendar and the SEC's App Annie order). All eight matched.
- Eight facts of the second round were checked the same way: NAR's November 2026 home sales, Lectra's 76.0% of Launchmetrics, Atlassian's revenue share from 2026-10-01, the IRS limit of $5,400 for 2027 under section 127, Penn Foster's 78,000 completions in 2025, the merger of Abacus Group and Medicus IT, the five-year partnership of the California Association of REALTORS with Lone Wolf, and the closing of MeridianLink's sale on 2025-10-24 at $20.00 a share. All eight matched; the two PDFs were read from the copies the reader saved. Two wordings changed as a result: RFA's rival is now called Abacus, the name it uses, and Atlassian's rule that vendors keep their first $1 million of Forge revenue is dated 2026-01-01.
- Corrections after a second reading of Onebrief: it no longer lists the Marine Corps and the Space Force among its users (federal records show no orders from them; U.S. Space Command bought through Air Force contracting), it dates the defense bill drafts by the press report of 2026-12-09, and it no longer says that every order names its networks.
- Each draft was checked by a script for the site's rules (no em or en dashes, no emoji, no HTML or links in the text, plain English, the parts in order, the tags, the question and term fields) and read again for names and for words that name a place by position.

## 3. How it sits on the site

- **One subject per employer.** The group "The employer's market" (id `market`) is the last group of `site/data/subjects.js`. Each employer has one subject, `market-<employer>`, named "Employer market: <employer>", in tracker score order. Its `read` and `all` hold only its own primer, so the subject page shows that primer, a quiz button with only that employer's questions, and its terms. The subject page counts about 3 minutes for the important parts and 4 to 6 minutes in all.
- **Not on the family study sheets.** A family sheet serves every employer in its family, so Torc's primer would show while the owner prepares for another employer (the starting session's decision, 2026-12-23). `check-data.js` lists the 22 subjects under "On no sheet", as expected. They are reachable from the subjects page and from a plan for one job.
- **Which card a primer is for.** Each primer section has a field `cards` with its card file names in `career-data/interview-prep/` (the ids of `site/data/cards.js` plus `.md`). It is on the section and not on the subject because `check-data.js` allows only a fixed list of subject fields. The session that builds the short plans ("fast-prep") was sent the field name and the list, so a plan for one job can add only that employer's primer.
- **Tags.** Each primer carries the roles of its employer's job: YipitData `solutions` and `analyst`; Micron `data-ai` and `dc-capacity`; Freestar `support` and `analyst`; Kin, Roo and Recidiviz `analyst`; Databento and RainFocus `support`; Onebrief `bi-ae` and `analyst`; Woolpert `bi-ae`; Sereact `solutions` and `dc-capacity`; RFA `devops` and `data-ai`; Torc, MeridianLink, Hologram, Solen, Evolv, Appfire, iManage, Lone Wolf, Penn Foster and Launchmetrics `solutions`. For those roles the quick parts, the questions and the terms are More important; the deep dive is Less important.
- **Term cards kept to their own primer.** Every term's spellings were searched for in every site data file, interview guides included. Eight cards are marked `local: true`, which keeps them plain outside their own primer, because the same words mean something else elsewhere: `contract-price` (construction and SAP contract prices), `sae-level-4` ("Level 4" commissioning tests), `safety-case` (a support scenario), `other-transaction` ("OTA" can mean over the air), `commercial-solutions-opening` ("CSO Online" in the industry guide), `marketplace-liquidity` (bank liquidity risk), `forge-platform` ("forge" as a verb in the API questions) and `earned-media-value` ("EMV", expected monetary value, in the risk questions). The other cards link wherever their words mean the same thing, such as "DRAM" in the data center terms.
- **No copying.** Where the site already explains something, a primer names that subject or topic by its title (for example "Ad tech: fees, privacy signals and the Google case", "When two numbers disagree", "Cloud, data centers and chips", "Semiconductor fab basics", "Public sector: budgets, contracts and deadlines", "Fintech rules: what each one changes in your work", "Onboarding and customer success", "Statistics and experiments"). The cards and the industry guides were not changed.

## 4. Employers on the list

Every employer on the list has a primer: the 11 of the card index from Onebrief to vCluster, the 8 market items of the index from ElevenLabs to Oddball, and 3 more whose cards name their market among the missing items (Databento, Woolpert and Appfire). No employer was skipped for its posting: on 2026-12-23 every one of their tracker rows in `career-data/data/applications.md` had status Applied, none was SKIP, and no card or agent found the posting closed.

The first 14 primers were written by about 17:55 ET. The account then reached its weekly usage limit and the research stopped. It was resumed at about 18:20 ET the same day, and the other 8 (MeridianLink, Hologram, Recidiviz, RFA, Appfire, Lone Wolf, Penn Foster and Launchmetrics) were written by 18:35 ET. Web search ran out during that second round, so their facts come from pages opened directly from known addresses: company pages, filings and government records.

Left out on purpose: Coinbase, whose card names its market among the missing items. Payments and crypto exchanges are partly in "Fintech", and what remains are crypto basics rather than a market primer.

## 5. Each card and its primer

| Card file in `career-data/interview-prep/` | Primer (subject, then section) | Card job family | Card item covered |
| --- | --- | --- | --- |
| `yipitdata-solutions-engineering-analyst.md` | `market-yipitdata`, `mkt-yipitdata` | solutions | Alternative data basics (partly: the math of scaling and backtesting is only outlined) |
| `micron-ai-product-engineer.md` | `market-micron`, `mkt-micron` | ai-eng | DRAM, NAND and HBM (fully) |
| `micron-industrial-engineer-new-college-grad.md` | `market-micron`, `mkt-micron` | ie | DRAM, NAND and HBM (fully) |
| `freestar-data-support-engineer.md` | `market-freestar`, `mkt-freestar` | support | Revenue share with partners (partly: the method for a gap stays in "When two numbers disagree") |
| `kin-insurance-revenue-operations-analyst-ai-agents.md` | `market-kin`, `mkt-kin` | bizops | Home insurance sales funnel (fully) |
| `torc-robotics-application-integration-engineer-1.md` | `market-torc`, `mkt-torc` | implementation | The employer's own market: self-driving trucks (fully) |
| `databento-technical-support-engineer-l1.md` | `market-databento`, `mkt-databento` | support | Market data basics (fully, as vocabulary, not API documentation) |
| `meridianlink-implementation-analyst.md` | `market-meridianlink`, `mkt-meridianlink` | implementation | Lending workflow basics: loan origination, indirect auto loans through dealer portals, stipulations, dealer reserve and funding (fully) |
| `hologram-solutions-engineer-i.md` | `market-hologram`, `mkt-hologram` | solutions | Cellular IoT basics (fully, as a short word list) |
| `onebrief-business-intelligence-analyst.md` | `market-onebrief`, `mkt-onebrief` | analytics-eng | The employer's own market: defense planning and government contracts as revenue (fully) |
| `recidiviz-impact-analytics-data-analyst.md` | `market-recidiviz`, `mkt-recidiviz` | data-analyst | Criminal justice data basics: admissions and releases, revocations, early discharge, sentence dates (fully; the definitions of probation and parole stay in the topic that has them) |
| `woolpert-business-intelligence-developer.md` | `market-woolpert`, `mkt-woolpert` | analytics-eng | Geospatial basics (fully); project financial reporting (partly) |
| `solen-trackit-customer-success-representative.md` | `market-solen`, `mkt-solen` | implementation | The employer's own market: transit agencies, PTASP and drug and alcohol testing records (fully; other record types partly) |
| `evolv-customer-success-manager.md` | `market-evolv`, `mkt-evolv` | implementation | Venue security screening (fully) |
| `roo-revenue-operations-analyst.md` | `market-roo`, `mkt-roo` | bizops | Two-sided marketplaces and placement funnels (fully); veterinary industry basics (partly) |
| `rainfocus-client-care-analyst.md` | `market-rainfocus`, `mkt-rainfocus` | support | Event technology basics (fully; meetings and hybrid streaming named only) |
| `rfa-automation-engineer.md` | `market-rfa`, `mkt-rfa` | devops | MSP basics: RMM and PSA tools, documentation tools and many client tenants (fully; running many tenants partly, as a market fact) |
| `sereact-customer-success-manager-north-america.md` | `market-sereact`, `mkt-sereact` | implementation | Warehouse fulfillment basics (mostly), robot picking station metrics and robotics business models (fully) |
| `appfire-customer-success-manager.md` | `market-appfire`, `mkt-appfire` | implementation | The Atlassian ecosystem as a market: Marketplace apps, Data Center against Cloud, the dates to 2029-03-28 and the Jira Cloud Migration Assistant (fully) |
| `imanage-customer-success-manager-closing-folders.md` | `market-imanage`, `mkt-imanage` | implementation | How a deal closes and how a law firm buys (fully); document management basics (partly) |
| `lone-wolf-customer-success-manager-mls-associations.md` | `market-lone-wolf`, `mkt-lone-wolf` | implementation | MLS and REALTOR association basics (fully; governance partly), renewals at governance-driven customers (partly), home sale software (fully) |
| `penn-foster-group-client-success-manager-veterinary.md` | `market-penn-foster`, `mkt-penn-foster` | implementation | Employer-paid education (fully); veterinary workforce basics (fully for the credential path; labor numbers are in the Roo primer) |
| `launchmetrics-customer-success-manager.md` | `market-launchmetrics`, `mkt-launchmetrics` | implementation | Brand and media measurement, and fashion industry basics (both fully) |

The card items each primer leaves out (they are skills or tools, not market items) are listed under each employer in section 7.

## 6. Differences from the cards, decided on 2026-12-23

Each difference was settled from a primary source. The cards were read again on 2026-12-23, after their own review. This session did not edit them. "Card to change" means that the card's owner has been given the change.

- **Launchmetrics:** the primer is right, and the card now agrees: Lectra held 76.0% after June 2026, and AI Visibility launched on 2026-09-09. New for the card: its yearly recurring revenue was EUR 45 million at the end of 2025 (Lectra's 2025 annual report).
- **Appfire:** 25,000+ companies and the revenue share from 2026-10-01 are now on the card. Card to change: Bamboo Data Center is exempt from the end of life too, not only Bitbucket.
- **MeridianLink:** both counts are right. The 10-K's "about 2,000" (end of 2024) counts all customers, and "more than 1,800" (August 2026) counts community financial institutions. The primer and the card use the newer one.
- **Hologram:** the card now gives 8,000 customers. Card to change: the 99.95% uptime guarantee comes with Outage Protection, and the product page offers Conductor for early access, while the older guide page still says alpha.
- **Lone Wolf:** both agent counts are its own claims (1 million by the CEO, 1.5 million on the home page). The Foundation page no longer names Relationships or Deal Tracker, so the card's list is right only for the California deal of October 2025.
- **Penn Foster:** the 78,000 completions are its 2025 figure, and only the pay gains are self-reported. Illinois approved its technician title law on 2025-08-15 (state site). The card gives no date, so nothing changes there.
- **RFA:** the rival's name is Abacus. General Catalyst writes that Titan's model has the potential to triple net margins, so the primer leaves the figure out and the card's "could" holds.
- **Recidiviz:** 19 states (its 2025 review) and "over 20" (posting) count different things. "About 20" holds in both places.
- **Roo:** 5 million hours (posting, 2026-12-22) is the newest figure, and the card has it. Its FAQ calls relief workers independent contractors, so the primer uses that.
- **Evolv, card to change:** 1,350+ customers (2026-09-30) and 10,000+ systems (2026-12-10) replace 1,200 and 8,000.
- **Sereact, card to change:** 300+ live systems and 2 billion picks replace the April figures, and the Series B is $116 million with Zalando.
- **iManage, card to change:** about 4,000 customer organizations (its release of 2026-08-24), not 4,500.
- **Micron, card to change:** the payback of more than 10 times on AI came mainly from manufacturing yield and output.
- **Torc, card to change:** Texas has required an authorization since 2026-05-28, and lists Torc with 32 vehicles (state report, 2026-12-14).
- **Trackit and Databento:** the primers use the newest facts (22 modules, and 23/5 trading from 2026-12-06). Their cards state nothing that conflicts.

In a file of another session: `site/data/interview/industry-fin.js` calls MeridianLink's software "for about 2,000 lenders". "More than 1,800 community financial institutions (August 2026)" is right.

The notes for Onebrief, Roo and Torc are short, because their agent stopped before writing them.

## 7. Per employer: card items and sources

### YipitData: alternative data for investors and brands

- Subject `market-yipitdata`, section and quiz topic `mkt-yipitdata`; roles `solutions`, `analyst`.
- Cards: `yipitdata-solutions-engineering-analyst` (tracker 60, score 4.4, job family `solutions`).
- Covers: Alternative data basics: what a card or receipt panel is; panel size, coverage and who is missing; how a panel estimate is scaled to a company's revenue; backtesting an estimate against reported results; seasonality and calendar shifts in weekly data; and MNPI (material non-public information) as a term investors use. Covered partly: each idea is defined in plain words and tied to YipitData's own panels, buyers and contract, with a practice question on a 53-week year; the math of scaling and backtesting is only outlined.
- Leaves out: The math behind scaling and backtesting (regression on past quarters, error measures such as mean absolute percentage error, seasonal adjustment): a methods item, not a market item. The subject "Statistics and experiments" is the nearest home for it.
- Questions: `mkt-yipitdata-1`, `mkt-yipitdata-2`, `mkt-yipitdata-3`. Terms: `alternative-data`, `consumer-panel`, `backtest`, `mnpi`.
- Working notes: [`research_notes/Employer market primers/yipitdata.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/yipitdata.md).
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
- Working notes: [`research_notes/Employer market primers/micron.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/micron.md).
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
  - [TrendForce: NAND flash prices set to decline in 2027, November 19, 2026](https://www.trendforce.com/presscenter/news/20261119-13314.html): Analyst view: NAND contract prices fall from early 2027

### Freestar: managed ad revenue for publishers

- Subject `market-freestar`, section and quiz topic `mkt-freestar`; roles `support`, `analyst`.
- Cards: `freestar-data-support-engineer` (tracker 45, score 4.2, job family `support`).
- Covers: Revenue share, payout and invoice reconciliation at month end with partners (`reconcile` is general): partly. The primer explains the revenue share, the month-end money flow from buyers to Freestar to the publisher, net terms, finalized revenue, invalid traffic and where the numbers break; the step-by-step method for a gap stays in When two numbers disagree.
- Leaves out: Now on the site: the ad revenue chain (header bidding, Prebid, Google Ad Manager and AdX, SSPs and DSPs, key-values and line items): already covered by Ad tech: the auction, the impression and two counts that disagree, and Ad tech: fees, privacy signals and the Google case, so it is named, not repeated. Now on the site: Google Dataflow in Google Cloud for an AWS person: a tool item, not a market item.
- Questions: `mkt-freestar-1`, `mkt-freestar-2`, `mkt-freestar-3`, `mkt-freestar-4`. Terms: `revenue-share`, `net-payment-terms`, `finalized-revenue`, `invalid-traffic`.
- Working notes: [`research_notes/Employer market primers/freestar.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/freestar.md).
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
- Working notes: [`research_notes/Employer market primers/kin.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/kin.md).
- Sources:
  - [Kin Insurance, Kin Sells More Policies Than in Any Quarter in Its History as Renewal Business Delivers 50% Margin (Q3 2026 results), November 10, 2026](https://www.kin.com/news/kin-q3-2026-record-policy-sales/): Revenue $63.7 million, premium in force $740.5 million, new policy sales up 53%, 91% renewal, the 50% renewal margin, Growth Expense, the $2,303 average premium, the 25.3% loss ratio, 14 states, and how Kin earns fees without holding the risk.
  - [Kin Interinsurance Nexus Exchange, Summary of Subscriber's Agreement and Power of Attorney (KIN NEX SUB 06 25)](https://6rvxtlhl.media.zestyio.com/Nexus-Subscribers-Agreement-6.25.pdf): The Arizona exchange, its attorney-in-fact (a Kin subsidiary), the fee caps of 17% and 5% of gross earned premium, and surplus contributions of up to 10%.
  - [Kin Insurance, FY 2025 revenue climbs 29% to $201.6 million, February 23, 2026](https://www.kin.com/news/kin-fy-2025-revenue-climbs/): About 10% attachment for auto and home financing a few months after launch, by the CEO's account.
  - [Kin Insurance, newsroom list of releases, read December 23, 2026](https://www.kin.com/news/): Dated launches: auto insurance in Florida and Texas (January 26, 2026) and Colorado (November 12, 2026), home equity lending, the South Florida rate cut (September 14, 2026), and AI shopping agents (September to November 2026).
  - [Kin Insurance, Kin reciprocals cut reinsurance cost by 25%, June 30, 2026](https://www.kin.com/news/kin-cuts-reinsurance-costs-25-percent/): The June 1, 2026 to May 31, 2027 program: more than $1.9 billion of catastrophe cover at 25% less per dollar of protection.
  - [Guy Carpenter, Legal reforms, improved loss performance, and disciplined underwriting drive better June 1 reinsurance renewal outcomes for cedents, May 28, 2026](https://www.guycarp.com/company/news-and-events/news/press-releases/June-1-reinsurance-renewal-outcomes-for-cedents.html): Broker report: Florida risk-adjusted catastrophe reinsurance pricing down 15% to 20% at June 1, 2026.
  - [Insurance Business, Property-cat rates fall up to 25% as reinsurance capital hits record high, June 26, 2026 (press report)](https://www.insurancebusinessmag.com/reinsurance/news/breaking-news/propertycat-rates-fall-up-to-25-as-reinsurance-capital-hits-record-high-580411.aspx): Citizens Property Insurance's net rate on line: 11.95% in 2025 and 8.46% in 2026.
  - [Citizens Property Insurance Corporation, Policies in Force, read December 23, 2026](https://www.citizensfla.com/policies-in-force): Monthly policy counts: 1,036,913 at October 31, 2024 and 196,179 at November 30, 2026.
  - [Slide Insurance Holdings, Form 10-Q for the quarter ended September 30, 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1886428/000119312526437802/slde-20260930.htm): A competitor: $506.6 million of gross premiums written in Q3 2026, the Citizens takeout program,.
  - [SEC EDGAR, filing list for Kin Insurance, Inc. (CIK 0001708354), read December 23, 2026](https://data.sec.gov/submissions/CIK0001708354.json): Only private offering notices (Form D), the newest dated January 31, 2024; no IPO registration.
  - [Kin Insurance: Kin Lowers South Florida Home Insurance Rates by More Than 20%, September 14, 2026](https://www.kin.com/news/kin-lowers-south-florida-home-insurance-rates/): The cut of more than 20%, and its stated reason: legal reforms and fewer lawsuits

### Torc Robotics: self-driving trucks for long-haul freight

- Subject `market-torc`, section and quiz topic `mkt-torc`; roles `solutions`.
- Cards: `torc-robotics-application-integration-engineer-1` (tracker 83, score 4.0, job family `implementation`).
- Covers: Self-driving truck basics for "why Torc": Level 4, hub-to-hub lanes, driver-out, the safety case: covered fully, with the competitors, the rules and the economics.
- Leaves out: Integration platforms (Workato, MuleSoft, Boomi) and patterns: not a market item. HR to identity to finance flows (joiner, mover and leaver; Workday feeding an identity platform through SCIM): not a market item. GitHub organization administration: not a market item.
- Questions: `mkt-torc-1`, `mkt-torc-2`, `mkt-torc-3`, `mkt-torc-4`. Terms: `sae-level-4`, `operational-design-domain`, `safety-case`, `driver-as-a-service`.
- Working notes: [`research_notes/Employer market primers/torc.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/torc.md).
- Sources:
  - [Torc Robotics: Torc opens its first autonomous hub in Fort Worth, May 15, 2025 (ribbon cutting May 13, 2025)](https://torc.ai/torc-opens-first-autonomous-hub-fort-worth-celebrates-commercialization-era/): The hub on Interstate 35, the Dallas to Laredo freight route, control centers
  - [Daimler Truck: Capital Market Day 2023 press release, July 11, 2023](https://www.daimlertruck.com/en/newsroom/pressrelease/capital-market-day-2023-transforming-for-sustainable-growth-increased-guidance-2023-share-buyback-program-and-updated-dividend-payout-ratio-of-40-60-technology-outlook-and-ambition-of-over-12-return-on-sales-by-2030-52295383): Over 3 billion euros of revenue and over 1 billion euros of EBIT from autonomous driving in 2030
  - [Aurora: 2030 vision at Analyst and Investor Day, September 23, 2026](https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day): Over 500,000 driverless miles, an annual rate of over 225,000 miles for some customers' trucks, driver as a service from 2027
  - [Aurora: third quarter 2026 results, October 28, 2026](https://ir.aurora.tech/news-events/press-releases/detail/155/aurora-announces-third-quarter-2026-results): Partners, fleet plans
  - [Texas Legislature: SB 2807, enrolled text (automated motor vehicles), signed June 20, 2025](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02807F.htm): State authorization and a first responder plan for driverless commercial vehicles
  - [49 CFR 395.3, maximum driving time for property-carrying vehicles (Cornell Legal Information Institute copy)](https://www.law.cornell.edu/cfr/text/49/395.3): The 11-hour and 14-hour limits for human drivers
  - [American Trucking Associations: economics and industry data (read December 23, 2026)](https://www.trucking.org/economics-and-industry-data): Trucks moved 72.7% of freight by weight in 2024, 3.58 million drivers (industry body)
  - [ATRI: operational costs of trucking, 2026 update (release of July 15, 2026)](https://truckingresearch.org/atri-research/operational-costs-of-trucking/): Average cost of $2.336 a mile in 2025 (industry body)
  - [FreightWaves: Daimler Truck's bet on owning the entire autonomous truck system, September 30, 2026](https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system): Driver-out before the end of 2026, first freight in 2027, scale from 2028 (press report)
  - [Heavy Duty Trucking: how autonomous trucking advanced in 2026, December 14, 2026](https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026): Status of each developer, California's rules, Torc still testing with a safety driver (press report)
  - [Texas Department of Motor Vehicles: automated vehicle program report, December 14, 2026](https://www.txdmv.gov/sites/default/files/body-files/AV_Program_Report_12142026.pdf): Companies authorized to run without a driver, Torc with 32 vehicles
  - [FreightWaves: Aurora races toward scale with new driverless hardware, July 23, 2026 (press report)](https://www.freightwaves.com/news/aurora-autonomous-truck-production): The observer's seat is empty from July 22, 2026
  - [FreightWaves: Gatik launches fully driverless commercial trucking operations, January 27, 2026 (press report)](https://www.freightwaves.com/news/gatik-fully-driverless-trucks): Medium-duty trucks with no one in the driver's seat
  - [FleetOwner: Torc Robotics, Daimler Trucks launch first autonomous trucking hub, May 20, 2025 (press report)](https://www.fleetowner.com/technology/article/55290644/torc-robotics-daimler-trucks-launch-first-autonomous-trucking-hub): Fleets will buy or lease the trucks; Torc and Daimler will not run them

### Databento: exchange market data sold through an API

- Subject `market-databento`, section and quiz topic `mkt-databento`; roles `support`.
- Cards: `databento-technical-support-engineer-l1` (tracker 161, score 4.0, job family `support`).
- Covers: Market data basics: the order book and the schemas built from it (MBO, MBP-1, MBP-10, TBBO, BBO, trades, OHLCV bars); futures, options and equities; venues and publishers; live versus historical data; symbology and instrument IDs; exchange timestamps. Covered fully, as the market's vocabulary, not as API documentation.
- Leaves out: Reading binary data: Databento's DBN format, hex dumps with xxd, and byte order. Not a market item. gdb, perf and eBPF, named in the tools list. Not a market item. Developer community and DevRel work: answering in Slack and Reddit communities, and writing tutorials and blog posts for developers. Not a market item. Sentry and Loki, named as a plus. Not a market item.
- Questions: `mkt-databento-1`, `mkt-databento-2`, `mkt-databento-3`, `mkt-databento-4`. Terms: `order-book`, `market-by-order`, `non-display-use`, `symbology`.
- Working notes: [`research_notes/Employer market primers/databento.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/databento.md).
- Sources:
  - [Databento: Pricing](https://databento.com/pricing): Usage pricing per gigabyte of uncompressed binary data, the plans and their prices, the $125 credit, license fees passed through without markup (read 2026-12-23)
  - [Databento: Series C announcement, 2026-11-12](https://databento.com/blog/series-c): $100 million at a $1.1 billion valuation, just under 40 employees, five of the six largest frontier AI labs, nine data center buildouts
  - [Databento: Careers](https://databento.com/careers): $235 million raised, revenue up 6.65 times in a year, 140,000+ users, 70+ venues (read 2026-12-23)
  - [Databento docs: Schemas and data formats](https://databento.com/docs/schemas-and-data-formats): What each schema holds, and its level from L0 to L3
  - [Databento docs: Symbology](https://databento.com/docs/standards-and-conventions/symbology): Raw symbols, instrument IDs, parent and continuous symbols, and the ES.c.0 roll example
  - [Databento docs: Common fields, enums and types](https://databento.com/docs/conventions/common-fields-enums-types): ts_event and ts_recv, nanosecond Unix time, and what a dataset, a venue and a publisher are
  - [Databento docs: Live data guide](https://databento.com/docs/portal/live-data): How live data is licensed, non-display use, and the 2026 license fee table (CME $973 a month per exchange for commercial use; a 2.9% processing fee is added)
  - [Databento blog: 23/5 trading in US equities, 2026-11-16](https://databento.com/blog/us-equities-overnight-trading): Five exchanges on 23/5 trading from 2026-12-06, the session hours and the 9 PM ET trade date rollover
  - [SEC: Order granting temporary exemptive relief from Rule 600(b)(69)(ii), Release 34-104612, 2026-01-15](https://sec.gov/files/rules/exorders/2026/34-104612.pdf): Odd-lot information from the 2024 amendments to the market data infrastructure rule: the best odd-lot order from May 2026, the rest delayed to May 2028
  - [Burton-Taylor (TP ICAP), republished by Mondo Visione, 2026-03-26](https://mondovisione.com/media-and-resources/news/realtime-analytics-drive-record-growth-across-the-financial-market-data-landsca-2026326): Analyst estimate: $49.2 billion spent on financial market data and analysis in 2025, up 6.5%
  - [Federal Register: SEC order 2026-13215, June 2026](https://public-inspection.federalregister.gov/2026-13215.pdf): Competing consolidators still have no start date

### MeridianLink: lending and account-opening software for banks and credit unions

- Subject `market-meridianlink`, section and quiz topic `mkt-meridianlink`; roles `solutions`.
- Cards: `meridianlink-implementation-analyst` (tracker 71, score 3.8, job family `implementation`).
- Covers: Lending workflow basics: loan origination, indirect auto lending through dealer portals, stipulations, dealer reserve and funding: covered. The primer explains the loan origination system and the core, walks an indirect auto loan from dealer portal to funding, and defines stipulations, buy rate, dealer reserve and pull-through.
- Leaves out: Now on the site: adverse action rules for lenders (Regulation B and FCRA), in "Fintech rules: what each one changes in your work"; named, not repeated. Billable professional services, utilization and time tracking: not a market item, left out as asked; partly in "Budget and earned value".
- Questions: `mkt-meridianlink-1`, `mkt-meridianlink-2`, `mkt-meridianlink-3`, `mkt-meridianlink-4`. Terms: `indirect-lending`, `dealer-reserve`, `stipulation`, `loan-origination-system`.
- Working notes: [`research_notes/Employer market primers/meridianlink.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/meridianlink.md).
- Sources:
  - [MeridianLink, Inc., Form 10-K for 2024 (SEC), filed March 13, 2025](https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm): 2024 revenue by segment and type, about 2,000 customers, pricing per application or funded loan, and the competitors it names.
  - [MeridianLink, Inc., Form 8-K, completion of the merger, October 24, 2025 (SEC)](https://www.sec.gov/Archives/edgar/data/1834494/000114036125039178/ef20057538_8k.htm): The take-private closed on October 24, 2025 at $20.00 a share in cash.
  - [MeridianLink to Be Acquired by Centerbridge Partners for $2.0 Billion, August 11, 2025 (exhibit 99.1, SEC)](https://www.sec.gov/Archives/edgar/data/1834494/000119312525177535/d949966dex991.htm): Buyer, an enterprise value of about $2.0 billion, and a 26% premium.
  - [MeridianLink second quarter 2025 results, August 11, 2025 (exhibit 99.1, SEC)](https://www.sec.gov/Archives/edgar/data/1834494/000119312525177557/d450945dex991.htm): The last quarterly report: revenue $84.6 million, up 8%; lending software up 12%; guidance suspended.
  - [MeridianLink, DecisionLender product page, read December 23, 2026](https://www.meridianlink.com/products/decisionlender/): Dealer portals (Dealertrack, RouteOne, CUDL), decision rules, stipulations, dealer reserve, e-contracts, ACH funding and pull-through reporting.
  - [OCC, Comptroller's Handbook, Installment Lending, version 1.3, May 23, 2018](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/installment-lending/pub-ch-installment-lending.pdf): How indirect loans work: rate sheets with a buy rate and a maximum customer rate, dealer reserve accounts, and funding after document checks.
  - [FDIC, Quarterly Banking Profile for Q3 2026, press release, November 24, 2026](https://www.fdic.gov/news/press-releases/2026/fdic-insured-institutions-reported-return-assets-128-percent-and-net): 4,205 insured commercial banks and savings institutions reporting.
  - [NCUA, Quarterly Credit Union Data Summary, 2026 Q3](https://ncua.gov/files/publications/analysis/quarterly-data-summary-2026-Q3.pdf): 4,186 federally insured credit unions at September 30, 2026, down from 4,331; auto loans of $495.4 billion, up 2.7%.
  - [MeridianLink, Meet Millie: MeridianLink Intelligence Agents Embed AI Within MeridianLink One Platform, May 12, 2026](https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/): The AI agents: Doc Agent for mortgages planned for Q4 2026, for consumer loans in early 2027.
  - [MeridianLink Acquires Credit Mountain, August 3, 2026 (PDF)](https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf): The deal closed July 31, 2026; Pathway for declined borrowers; more than 1,800 community financial institutions served.

### Hologram: cellular connectivity for IoT devices

- Subject `market-hologram`, section and quiz topic `mkt-hologram`; roles `solutions`.
- Cards: `hologram-solutions-engineer-i` (tracker 163, score 3.8, job family `solutions`).
- Covers: Cellular IoT basics: SIM identifiers (ICCID, IMSI, IMEI), network registration and the data session, the APN, roaming and multi-carrier profiles, radio technologies (2G, 3G, LTE Cat-1, LTE-M, NB-IoT) and the network shutdowns, eUICC and SGP.32, and AT commands to query a modem: covered fully, short and plain, with the market around them.
- Leaves out: MQTT on unreliable links: brokers, topics, QoS levels, keep-alive and reconnects: not a market item.
- Questions: `mkt-hologram-1`, `mkt-hologram-2`, `mkt-hologram-3`, `mkt-hologram-4`. Terms: `mvno`, `euicc`, `sgp-32`, `lte-m-nb-iot`.
- Working notes: [`research_notes/Employer market primers/hologram.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/hologram.md).
- Sources:
  - [Hologram: Pricing (read December 23, 2026)](https://www.hologram.io/pricing/): Self-service prices, custom plans with data pools, 550+ networks in 190+ countries
  - [Hologram: About (read December 23, 2026)](https://www.hologram.io/about/): Over 8,000 customers, more than 3 TB a day, and the 99.95% uptime guarantee that comes with Outage Protection
  - [Hologram Docs: SIM connectivity overview (undated, read December 23, 2026)](https://docs.hologram.io/guides/get-started/sim-connectivity-overview): ICCID, IMSI, IMEI and EID, the APN, profiles and Outage Protection
  - [Hologram: Conductor product page (undated, read December 23, 2026)](https://www.hologram.io/products/conductor/): Conductor with Hyper SIMs, early access, rule-based failover, SGP.02 and SGP.32 support
  - [Hologram: MNO vs MVNO vs MVNA, December 2, 2026](https://www.hologram.io/blog/mobile-network-operator/): Hologram as an IoT-focused MVNO; carrier agreements and permanent roaming
  - [Hologram: Why SGP.32 could become the new standard for IoT deployments in 2027, December 21, 2026](https://www.hologram.io/blog/sgp-32-new-standard-iot-deployments/): SGP.32 versions to v1.3 (May 22, 2026); device certification not yet available, citing GSMA
  - [Hologram: 3G sunset planning guide, February 24, 2022](https://www.hologram.io/blog/3g-sunset-att-rogers-telstra-vodafone-orange-iot/): US 3G closures in 2022; LTE Cat-1, LTE-M and NB-IoT as replacements
  - [Ericsson Mobility Report: IoT connections outlook, November 2026](https://www.ericsson.com/en/reports-and-papers/mobility-report/dataforecasts/iot-connections-outlook): 5 billion cellular IoT connections in 2026, 8.4 billion by 2032; 2G and 3G shutdown counts
  - [Digi International: press releases (Particle acquisition, January 27, 2026)](https://www.digi.com/company/press-releases): Digi bought Particle
  - [Twilio: KORE to buy Twilio IoT, March 27, 2023, updated June 1, 2023 (closed)](https://www.twilio.com/en-us/blog/company/news/kore-twilio-iot): KORE bought Twilio's IoT business; the deal closed on June 1, 2023
  - [Hologram: Outage Protection product page, read December 23, 2026](https://www.hologram.io/products/outage-protection/): The 99.95% uptime guarantee, two independent cores and automatic fallback
  - [Verizon: 3G network shutdown, support page](https://www.verizon.com/support/knowledge-base-218813/): Verizon closed its 3G network in January 2023
  - [Searchlight Capital: KORE Begins New Chapter as Private Company, July 2026](https://searchlightcap.com/news/kore-begins-new-chapter-as-private-company-backed-by-searchlight-capital-partners-and-abry-partners/): KORE went private on July 21, 2026

### Onebrief: planning software for military staffs

- Subject `market-onebrief`, section and quiz topic `mkt-onebrief`; roles `bi-ae`, `analyst`.
- Cards: `onebrief-business-intelligence-analyst` (tracker 78, score 3.7, job family `analytics-eng`).
- Covers: Defense planning basics (staff planning, NGC2, the NIPR, SIPR and JWICS networks): the product and its users. Covered fully at the market level: who plans, who pays and signs, what NGC2 is and how it is bought, and what each network is. Government contracts as revenue: how orders and licenses become ARR and renewals. Covered: yearly license orders, option years, renewals on a new contract, September signing, and the SBIR Phase III, Commercial Solutions Opening and Other Transaction paths, with Onebrief's own federal records; IDIQs, task orders, backlog and the fiscal year are left to the subjects that already explain them.
- Leaves out: Metrics catalog and lineage design (versioned definitions, owners, source-to-report maps): not a market item. Pricing and packaging analytics (feature adoption, depth of use, cohort profit): not a market item. Product event tracking (what to log, who owns the spec, how events are tested): not a market item.
- Questions: `mkt-onebrief-1`, `mkt-onebrief-2`, `mkt-onebrief-3`. Terms: `ngc2`, `other-transaction`, `commercial-solutions-opening`, `siprnet`.
- Working notes: [`research_notes/Employer market primers/onebrief.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/onebrief.md).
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
  - [CNBC: the defense bill fails in the Senate, 2026-12-20](https://www.cnbc.com/2026/12/20/ndaa-failure-defense-bill-senate-congress.html): Press report: a 56 to 42 vote, short of the 60 needed

### Recidiviz: software and data for corrections agencies

- Subject `market-recidiviz`, section and quiz topic `mkt-recidiviz`; roles `analyst`.
- Cards: `recidiviz-impact-analytics-data-analyst` (tracker 35, score 3.6, job family `data-analyst`).
- Covers: Criminal justice data basics (admissions and releases, parole and probation, revocations, early discharge eligibility, sentence time computation). Covered: admission and release types and how BJS counts them, revocations and technical violations, exits from supervision and the unknown share, early discharge eligibility as spans of time, and the main sentence dates and credits, with BJS and CSG Justice Center counts. The definitions of probation and parole and First Step Act time credits are left to the topic that already explains them.
- Leaves out: Causal inference for staggered rollouts, counterfactual impact estimates with ranges, time-to-event analysis and bias in risk tools: methods items that another session covers. The nearest subject is "Statistics and experiments".
- Questions: `mkt-recidiviz-1`, `mkt-recidiviz-2`, `mkt-recidiviz-3`. Terms: `technical-violation`, `early-discharge`, `new-court-commitment`, `offender-management-system`.
- Working notes: [`research_notes/Employer market primers/recidiviz.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/recidiviz.md).
- Sources:
  - [Recidiviz: Impact Analytics Data Analyst posting (Greenhouse), posted 2026-10-26, read 2026-12-23](https://job-boards.greenhouse.io/recidiviz/jobs/4713473006): The team and its partners, the aggregated metrics framework and Looker; over 20 state partners that pay Recidiviz
  - [Recidiviz: 2025 Year in Review (PDF), 2026-02](https://files.recidiviz.org/recidiviz25.pdf): 19 states, 46% coverage, 44% of costs covered by government revenue; New York, Texas and Iowa in 2025
  - [Recidiviz: The Same Side of the Table, Why Recidiviz is a Nonprofit, 2026-07-09](https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit): Earned revenue from agencies plus philanthropy; the case that 50 state systems fragment the market
  - [Recidiviz: llms.txt (products and modules), read 2026-12-23](https://www.recidiviz.org/llms.txt): Corrections Platform modules that replace or supplement a legacy offender management system
  - [Recidiviz: task eligibility criteria in the pulse-data repository (GitHub), read 2026-12-23](https://github.com/Recidiviz/pulse-data/tree/main/recidiviz/task_eligibility/criteria/general): Eligibility built as spans of time from criteria such as an early discharge date and a fines and fees balance
  - [ProPublica Nonprofit Explorer: Recidiviz Inc (EIN 85-2039256), Form 990 data through the API, read 2026-12-23](https://projects.propublica.org/nonprofits/api/v2/organizations/852039256.json): Revenue, gifts, program service revenue and expenses for tax years 2021 to 2024; the 2025 total from the IRS master file
  - [Bureau of Justice Statistics: Prisoners in 2023, Statistical Tables (PDF), 2025-09](https://bjs.ojp.gov/document/p23st.pdf): Prison population, admissions and releases by type, and the definition of each type
  - [Bureau of Justice Statistics: Probation and Parole in the United States, 2024 (PDF), 2026-04-29](https://bjs.ojp.gov/document/ppus24.pdf): Parole population, entries and exits, and exit types with the unknown share
  - [CSG Justice Center: Supervision Violations and Their Impact on Incarceration, 2023 data, read 2026-12-23](https://projects.csgjusticecenter.org/supervision-violations-impact-on-incarceration/): Nearly 200,000 violation admissions, over 110,000 of them technical, about $10 billion a year
  - [Equivant: home page, read 2026-12-23](https://www.equivant.com/): A vendor of corrections and supervision software for classification and case plans
  - [Recidiviz: 2026, A Year of Milestones, 2026-12-17](https://www.recidiviz.org/updates/2026-a-year-of-milestones): New York City's jails and the Federal Bureau of Prisons as new partners in 2026

### Woolpert: design and mapping services sold by contract

- Subject `market-woolpert`, section and quiz topic `mkt-woolpert`; roles `bi-ae`.
- Cards: `woolpert-business-intelligence-developer` (tracker 66, score 3.6, job family `analytics-eng`).
- Covers: Geospatial basics for a BI developer (lidar, map layers, coordinate systems, Esri tools). Covered fully as the market's vocabulary: lidar and its quality levels, map layers and GIS, coordinate systems and datums, Esri and ArcGIS by name only. Project financial reporting for engineering firms: staff utilization and project profitability at a design firm. Covered partly: the market side only (billable hours, utilization, the net multiplier, a median profit figure); the work-in-progress schedule is left to Cost forecasting, billing and month-end, and builders' backlog and margins to Construction and engineering.
- Leaves out: CI/CD for Power BI with Azure DevOps: not a market item. Microsoft Fabric parts named in the posting beyond OneLake, lakehouses and Direct Lake (Data Warehouse, Dataflows Gen2, Notebooks): not a market item. Esri tools in depth (ArcGIS products and how they connect to Power BI): product detail, not a market item; named only.
- Questions: `mkt-woolpert-1`, `mkt-woolpert-2`, `mkt-woolpert-3`. Terms: `lidar`, `map-layer`, `qualifications-based-selection`, `net-multiplier`.
- Working notes: [`research_notes/Employer market primers/woolpert.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/woolpert.md).
- Sources:
  - [Woolpert: About](https://woolpert.com/about/): Services, markets, 3,500+ staff in 75+ locations, founded 1911 in Dayton, Esri, Google and Trimble as partners, acquired mapping firms (read 2026-12-23)
  - [Woolpert: ranked No. 36 on ENR Top 500 Design Firms, 2026-04-24](https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/): 2025 revenue over $750 million, about $650 million in 2024, staff from about 2,700 to over 3,200
  - [Woolpert: News, page 2](https://woolpert.com/news/page/2/): Army Corps I-ATLAS contract, $49.9 million (2026-03-26); NOAA shoreline mapping IDIQ, $250 million ceiling (2025-06-19); Bluesky and Dawood acquisitions (2025)
  - [40 U.S.C. 1103, selection of architects and engineers (Brooks Act)](https://www.law.cornell.edu/uscode/text/40/1103): Ranking at least three most highly qualified firms; with 1102 (surveying and mapping are covered) and 1104 (negotiate a fair fee with the top firm first)
  - [FAR Part 36, overhauled text (in defense use since 2026-02-01; page updated 2026-07-28)](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36): SF 330, evaluation boards, negotiation in order, and surveying as an architect-engineer service
  - [USGS: 3D Elevation Program](https://www.usgs.gov/3d-elevation-program): First national baseline of high-resolution elevation data as of 2026-09-30; NV5 as a prime contractor; the Data Collaboration Announcement
  - [USGS: Topographic data quality levels](https://www.usgs.gov/core-science-systems/ngp/3dep/topographic-data-quality-levels-qls): Lidar quality levels QL0 to QL3, with point density and vertical accuracy
  - [NOAA: What is lidar?](https://oceanservice.noaa.gov/facts/lidar.html): How lidar works, point clouds, topographic and bathymetric lidar (updated 2026-09-23)
  - [TiC Solutions: home page](https://ticsolutions.com/): Parent company of Acuren and NV5, with geospatial among its services (read 2026-12-23)
  - [Deltek: 47th Annual Clarity Architecture and Engineering Industry Study](https://info.deltek.com/Clarity-AE): Industry survey: median operating profit of 16.7% of net revenue at A&E firms, and a median net multiplier of 3.11
  - [Woolpert: expands U.K. architecture capabilities with acquisition of UMC Architects, 2026-04-21](https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/): The UK architecture firm that joined in 2026

### Solen (Trackit): safety and records software for transit agencies

- Subject `market-solen`, section and quiz topic `mkt-solen`; roles `solutions`.
- Cards: `solen-trackit-customer-success-representative` (tracker 134, score 3.5, job family `implementation`).
- Covers: Transit agency and PTASP basics: Safety Management Systems, safety reporting, FTA drug and alcohol testing records, attendance and discipline, accidents and claims, vehicle inspections. The customers live by these records. (Fully for PTASP, Safety Management Systems, safety reporting to the National Transit Database and drug and alcohol testing records; partly for attendance and discipline, accidents and claims, and vehicle inspections, which the primer names as Trackit modules and record types but does not tie to a rule, because no federal rule was checked for them.)
- Leaves out: Training non-technical staff, a named duty: planning a session and recording a short how-to video. Not a market item. A career-history deep dive: going job by job through goal, result, low point and reason for leaving. Not a market item.
- Questions: `mkt-solen-1`, `mkt-solen-2`, `mkt-solen-3`, `mkt-solen-4`. Terms: `ptasp`, `safety-management-system`, `ntd`, `safety-sensitive-function`.
- Working notes: [`research_notes/Employer market primers/solen.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/solen.md).
- Sources:
  - [Federal Register: Public Transportation Agency Safety Plans, final rule, April 11, 2024](https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm): Effective date May 13, 2024, no fixed new deadline, safety committees and risk reduction programs for large agencies, triennial reviews
  - [eCFR: 49 CFR Part 655, Prevention of Alcohol Misuse and Prohibited Drug Use in Transit Operations, current text](https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655): Who is covered (Sections 5307, 5309, 5311), safety-sensitive functions, test types, record retention
  - [FTA: Notice of calendar year 2027 random drug and alcohol testing rates, scheduled for December 21, 2026](https://public-inspection.federalregister.gov/2026-25886.pdf): Random drug rate stays 50% and alcohol 10%; positive rates 1.25% for 2025 and 1.24% for 2024
  - [FTA: Safety Bulletin 25-01 on NTD reporting deadlines, September 25, 2025](https://content.govdelivery.com/accounts/USDOTFTA/bulletins/3f402b1): For full reporters, mostly larger agencies: major event report within 30 days; non-major monthly summary by month end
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
- Working notes: [`research_notes/Employer market primers/evolv.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/evolv.md).
- Sources:
  - [Evolv Technology Reports Third Quarter Financial Results (Business Wire), November 10, 2026](https://www.financialcontent.com/article/bizwire-2026-11-10-evolv-technology-reports-third-quarter-financial-results): ARR, its definition, new customers, 2026 guidance
  - [Evolv Technologies: Form 10-Q for the third quarter of 2026, commitments and contingencies note, filed November 10, 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/R19.htm): SEC settlement in principle, investor and derivative settlements
  - [Evolv Technologies: Form 10-K for 2025, filed in 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000012/evlv-20251231.htm): Sales models, four-year terms, resellers, Red Box, sites and entrances, SAFETY Act, competing technologies, 2025 revenue
  - [FTC v. Evolv Technologies Holdings: Stipulated Order for Permanent Injunction and Other Relief, entered December 5, 2024](https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf): The ten claim topics, the evidence standard, who it binds, record keeping
  - [Evolv Announces Express 11.0, Advancing Firearm Detection While Reducing Alerts, December 17, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/302/evolv-announces-express-11-0-advancing-firearm-detection-while-reducing-alerts): Alert reductions at beta sites, the 1 to 100 slider, how claims are worded
  - [Evolv Surpasses 10,000 Systems Deployed Globally, December 10, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/301/evolv-surpasses-10000-systems-deployed-globally-demonstrating-scale-of-ai-powered-weapons-detection): Systems, customers, SAFETY Act Designation for Express and eXpedite
  - [Hollywood Park Renews Partnership with Gen2 Upgrade, November 24, 2026](https://ir.evolvtechnology.com/news/press-releases/detail/300/hollywood-park-renews-partnership-with-gen2-upgrade): A sports renewal with Gen2 and eXpedite; 100+ sports and entertainment venues
  - [Evolv: Unified Screening with Evolv Express and Evolv eXpedite, solution brief, copyright 2026 (data through 2025)](https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf): One school's alert rates by sensitivity level, with and without eXpedite
  - [NCS4, University of Southern Mississippi: Venue Managers Guide for Evaluating Patron Screening (Metal Detectors) Solutions, 2022](https://Ncs4.Usm.edu/wp-content/uploads/2022/05/Venue-Manager-Guide-for-Evaluating-Patron-Screening-Solutions.pdf): Lane roles, what high-throughput systems detect, bags and X-ray, how to test claims
  - [CEIA USA: news, including the Cleveland Browns partnership, June 30, 2026](https://ceia.net/news.aspx?sede=usa): A competitor's 2026 stadium win and its OPENGATE 2.0 launch
  - [Motley Fool: Evolv Q3 2026 earnings call transcript, November 10, 2026 (publisher's copy)](https://www.webull.com/news/15902971444708352): 60% of the quarter's business came from existing customers; what drove ARR growth

### Roo: a marketplace for veterinary shifts and hires

- Subject `market-roo`, section and quiz topic `mkt-roo`; roles `analyst`.
- Cards: `roo-revenue-operations-analyst` (tracker 201, score 3.5, job family `bizops`).
- Covers: Two-sided marketplaces and placement funnels: matching, mutual interest, placement fees, attribution across business units (fully: how the two sides meet, both fees, mutual interest in Relief-to-Hire, and why credit must be split once across business units) Veterinary industry basics: relief and locum work, technicians, practice managers, and supply and demand of technicians by city (partly: relief and locum work, who works in a clinic, practice managers as buyers, technician openings and local pricing; no city-by-city technician figures were found)
- Leaves out: Cohorts too young to read: not a market item; it belongs with the cohort and experiment texts HubSpot deal pipeline setup: not a market item; it is a CRM setup topic
- Questions: `mkt-roo-1`, `mkt-roo-2`, `mkt-roo-3`. Terms: `relief-work`, `placement-fee`, `take-rate`, `marketplace-liquidity`.
- Working notes: [`research_notes/Employer market primers/roo.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/roo.md).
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
- Working notes: [`research_notes/Employer market primers/rainfocus.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/rainfocus.md).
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

### RFA: managed IT and security for investment firms

- Subject `market-rfa`, section and quiz topic `mkt-rfa`; roles `devops`, `data-ai`.
- Cards: `rfa-automation-engineer` (tracker 149, score 3.4, job family `devops`).
- Covers: MSP basics: RMM and PSA tools (NinjaOne, ConnectWise Automate and PSA), documentation tools such as IT Glue, and running many client tenants. (Fully for what each tool does and how an MSP earns from them; partly for running many client tenants, explained as a market fact, not as a how-to.)
- Leaves out: Patch management and vulnerability remediation at scale: rings, pilot groups, compliance reports and rollback on Windows fleets. A technical item, not a market item. PowerShell for Windows administration: remoting, error handling, safe reruns and logging. Technical; named once in the vocabulary only. Intune scripts and app deployment. Technical; named once in the vocabulary only. SOAR playbook design: Microsoft Sentinel playbooks, Tines and Cortex XSOAR; enrich, triage, contain, open a ticket. Technical; named once in the vocabulary only. Rewst, Azure Logic Apps and the Microsoft Graph API. Technical; named once in the vocabulary only.
- Questions: `mkt-rfa-1`, `mkt-rfa-2`, `mkt-rfa-3`, `mkt-rfa-4`. Terms: `managed-service-provider`, `rmm`, `psa`, `regulation-s-p`.
- Working notes: [`research_notes/Employer market primers/rfa.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/rfa.md).
- Sources:
  - [RFA: Automation Engineer posting on Lever, open December 23, 2026](https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498): The team, the RMM and PSA tools, the AI guardrails and the goal to reduce ticket volume
  - [RFA: home page, read December 23, 2026](https://www.rfa.com/): Services, client types, offices, and its claims of 700+ firms and 40% fewer tickets
  - [RFA: About, read December 23, 2026](https://www.rfa.com/about): Founded 1989; bought by Titan in 2025 after a $74 million round led by General Catalyst; 2026 relaunch
  - [RFA: Titan platform, read December 23, 2026](https://www.rfa.com/titan): Agents draft, engineers approve, and every action is logged
  - [RFA: Build vs. Buy vs. Outsource, January 21, 2026](https://www.rfa.com/post/build-vs-buy-vs-outsource-an-it-decision-framework-for-investment-managers): RFA describes outsourced IT as a per-user monthly fee
  - [Federal Register: Regulation S-P amendments, June 3, 2024](https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm): 30-day customer notice, 72-hour vendor reports, compliance periods and the larger-firm test
  - [Federal Register: SEC Withdrawal of Proposed Regulatory Actions, June 17, 2025](https://www.govinfo.gov/content/pkg/FR-2025-06-17/html/2025-11110.htm): The 2022 cyber proposal for advisers and funds was withdrawn
  - [General Catalyst: Our investment in Titan, August 12, 2025](https://www.generalcatalyst.com/stories/our-investment-in-titan): The investor's case: labor is an MSP's largest cost
  - [Grand View Research: Managed Services Market Size and Share Report, 2026-2033, June 2026](https://www.grandviewresearch.com/industry-analysis/managed-services-market): Analyst estimate: $401.2 billion of global managed services in 2025
  - [Abacus: About (abacustechnology.com), read December 23, 2026](https://abacustechnology.com/about/): Abacus Group and Medicus IT merged in 2025
  - [Wind Point Partners: Wind Point Partners to acquire ECI, August 4, 2026](https://www.wppartners.com/wind-point-partners-to-acquire-eci/): A rival MSP's sale to private equity

### Sereact: AI robots that pick single items in warehouses

- Subject `market-sereact`, section and quiz topic `mkt-sereact`; roles `solutions`, `dc-capacity`.
- Cards: `sereact-customer-success-manager-north-america` (tracker 169, score 3.3, job family `implementation`).
- Covers: Warehouse fulfillment basics: piece picking, goods-to-person systems such as AutoStore, WCS, induction, sortation, returns (fully, briefly; the warehouse flow and WMS are left to Supply chain cases out loud) Robot picking station metrics: picks per hour, first-grasp success, mispicks, interventions and remote help rate, uptime, mean time to repair (fully) Robotics business models: Robotics-as-a-Service versus purchase or lease, what renews, how a second site is sold (fully)
- Leaves out: Change management on a warehouse floor: shift leads, operators, training, safety: a skill of the job, not a market item
- Questions: `mkt-sereact-1`, `mkt-sereact-2`, `mkt-sereact-3`. Terms: `goods-to-person`, `robotics-as-a-service`, `first-grasp-success`, `intervention-rate`.
- Working notes: [`research_notes/Employer market primers/sereact.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/sereact.md).
- Sources:
  - [Sereact job board on Ashby (public posting API): Customer Success Manager, North America, published December 22, 2026, and other postings](https://api.ashbyhq.com/posting-api/job-board/sereact?includeCompensation=true): The job's duties and team; as-a-service buying, KPIs and the Site Acceptance Test in other postings
  - [Sereact: home page, read December 23, 2026](https://sereact.ai/): Live systems, production picks, pick rates, success and uptime claims, use cases, AutoStore integration
  - [Sereact: Paxon expands its fleet to 10 AI-powered robots from Sereact, December 15, 2026](https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact): Expansion from 2 to 10 robots; 99.99% accuracy
  - [Sereact: MS Direct and BESTSECRET start live operations of a dual-arm returns program, November 30, 2026](https://sereact.ai/posts/ms-direct-and-bestsecret-start-live-operations): Returns handling for fashion; 25 stations planned
  - [Universal Robots: Teradyne Robotics and Sereact partner to scale physical AI for retail and logistics, October 21, 2026](https://universal-robots.com/news-and-media/news-center/teradyne-robotics-and-sereact-partner-to-scale-physical-ai-solutions-for-retail-and-logistics/): Partnership, use cases, Zalando and CEVA returns, Boston office
  - [International Federation of Robotics: Global Sales of Professional Service Robots Surge 24%, September 30, 2026](https://ifr.org/ifr-press-releases/news/global-sales-of-professional-service-robots-surge-24-percent): Transport and logistics robot sales in 2025; RaaS growth and US dominance
  - [AutoStore: Q3 2026 financial results, November 5, 2026](https://www.autostoresystem.com/hubfs/02%20Website/Investor%20relations/2026%20Documents/Q3%202026/Q3%202026%20Quarterly%20Press%20Release.pdf?hsLang=en): Revenue, order intake and installed systems of the main goods-to-person grid
  - [Amazon: An update on how we're accelerating the use of AI in robotics at scale, August 30, 2024](https://www.aboutamazon.com/news/company-news/amazon-covariant-ai-robots): Three Covariant founders and about a quarter of its staff join Amazon; non-exclusive license
  - [SiliconANGLE: Sereact raises $110M to scale its AI robotic brain and expand into the US, April 27, 2026 (press report)](https://siliconangle.com/2026/04/27/sereact-raises-110m-scale-ai-robotic-brain-expand-us/): Series B, total raised, Cortex 2.0, systems and picks in April 2026, rivals named
  - [MassRobotics: Sereact opens Massachusetts headquarters in US expansion, June 12, 2026](https://www.massrobotics.org/sereact-opens-massachusetts-headquarters-in-u-s-expansion/): Boston office, first-grasp claim, remote help rate, customers' pilot to production time

### Appfire: apps for Jira and Confluence as Atlassian moves to Cloud

- Subject `market-appfire`, section and quiz topic `mkt-appfire`; roles `solutions`.
- Cards: `appfire-customer-success-manager` (tracker 202, score 3.3, job family `implementation`).
- Covers: The Atlassian ecosystem as a market: Marketplace apps, Data Center against Cloud, the dates up to end of life on 2029-03-28, and how app vendors move customers to Cloud (Jira Cloud Migration Assistant). Covered fully, with the revenue share, the Forge and Connect dates and the Marketplace's size.
- Leaves out: Forecasting renewals each week: a sales method, not a market item; left out as the brief says. Customer success through channel and solution partners: a working method, not a market item; left out as the brief says, except a trap that tells the two kinds of partner apart. Appfire's flagship apps: named in one line only, as the brief allows; what each app does is product detail.
- Questions: `mkt-appfire-1`, `mkt-appfire-2`, `mkt-appfire-3`. Terms: `atlassian-marketplace`, `forge-platform`, `jcma`, `data-center-eol`.
- Working notes: [`research_notes/Employer market primers/appfire.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/appfire.md).
- Sources:
  - [Atlassian developer blog: From Data Center to Cloud, the next chapter for Marketplace apps (2025-09-08)](https://www.atlassian.com/blog/developer/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps): Data Center dates for apps and customers, the Bitbucket exception, and 100% of the first $1 million of Forge revenue from 2026-01-01
  - [Atlassian developer docs: Pricing, payment and billing](https://developer.atlassian.com/platform/marketplace/pricing-payment-and-billing/): Revenue share by hosting type, effective 2026-04-01 and changed on 2026-10-01, and payment models (read 2026-12-23)
  - [Atlassian Corp: annual report on Form 10-K for the year ended 2026-06-30 (filed 2026-08-14)](https://www.sec.gov/Archives/edgar/data/1650372/000165037226000036/team-20260630.htm): Revenue by deployment, Marketplace fees booked net, 6,000+ apps, the Data Center end-of-life plan and extended maintenance
  - [Atlassian developer blog: Getting ready for Connect end of support (2026-08-03)](https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support): No new Connect apps since September 2025; Connect end of support moved to 2027-01-31; links to the 2025 timeline
  - [Atlassian Support: What gets migrated with the Jira Cloud Migration Assistant](https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/): What the assistant moves and leaves behind; app data needs the vendor's migration path
  - [Atlassian developer docs: Marketplace](https://developer.atlassian.com/platform/marketplace/): More than $6 billion in lifetime sales and more than 2,000 vendors (read 2026-12-23)
  - [Appfire release: fifth Deloitte Technology Fast 500 listing (2026-11-18)](https://www.prnewswire.com/news-releases/appfires-continued-growth-earns-fifth-consecutive-deloitte-technology-fast-500-recognition-302943094.html): More than 25,000 customers; 2026 products; Atlassian, Salesforce and Microsoft as platforms
  - [Appfire release: Cloud Advantage Alliance (2025-04-07)](https://www.prnewswire.com/news-releases/appfire-launches-cloud-advantage-alliance-to-optimize-atlassian-ecosystem-transitions-and-drive-customers-sustained-success-in-the-cloud-302421328.html): Invitation-only solution partner group for moves to Cloud, its two migration tools, and Appfire on the Marketplace since 2012
  - [TA Associates: Appfire portfolio page](https://www.ta.com/portfolio/investments/appfire/): A current investment since 2021, with more than 200,000 active installations (read 2026-12-23)
  - [Appfire: Customer Success Manager posting](https://job-boards.greenhouse.io/appfire/jobs/4766281005): The job: a mid-market portfolio, renewals, GRR, NRR and ARR in Salesforce and Sigma; 700+ staff in 28 countries
  - [Atlassian: Data Center end of life, read 2026-12-23](https://www.atlassian.com/licensing/data-center-end-of-life): The end date, and the exceptions for Bitbucket and Bamboo Data Center
  - [Atlassian Marketplace: Configuration Manager Cloud Migration Tool, read 2026-12-23](https://marketplace.atlassian.com/apps/1224900/configuration-manager-cloud-migration-tool?tab=overview): Appfire retires this tool on 2027-01-27 and recommends Atlassian's assistant

### iManage: document and deal closing software for law firms

- Subject `market-imanage`, section and quiz topic `mkt-imanage`; roles `solutions`.
- Cards: `imanage-customer-success-manager-closing-folders` (tracker 167, score 3.2, job family `implementation`).
- Covers: How a deal closes: closing checklist, conditions precedent, signature pages and packets, wet ink and e-signature, counterparts, closing books (fully) How a law firm works and buys: partners, associates, paralegals, knowledge management and innovation teams, IT; billable hours and why adoption is hard (fully) Document management basics: workspaces and matters, versions, ethical walls (partly: what each is and why it matters, not how to set them up)
- Leaves out: Running a training or webinar: train-the-trainer and the webinar itself (not a market item; another session covers customer training)
- Questions: `mkt-imanage-1`, `mkt-imanage-2`, `mkt-imanage-3`. Terms: `closing-checklist`, `conditions-precedent`, `ethical-wall`, `am-law-100`.
- Working notes: [`research_notes/Employer market primers/imanage.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/imanage.md).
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
  - [iManage: general availability of the next generation platform, 2026-08-24](https://imanage.com/resources/resource-center/news/imanage-announces-general-availability-next-generation-platform/): General release planned for October 2026; about 4,000 customer organizations

### Lone Wolf: home sale software bought by REALTOR associations and MLSs

- Subject `market-lone-wolf`, section and quiz topic `mkt-lone-wolf`; roles `solutions`.
- Cards: `lone-wolf-customer-success-manager-mls-associations` (tracker 176, score 3.2, job family `implementation`).
- Covers: MLS and REALTOR association basics: what an MLS does, how associations govern it (boards, committees, member dues), and why products are bought as member benefits (fully for what each is and how the money flows; partly for governance, since bylaws differ by association) Renewals in governance-driven customers: board approval, budget cycles, formal reviews and requests for proposals (partly: who decides, when, and where an RFP fits; the general renewal method is in "Onboarding and customer success" and answering an RFP in "Proof of concept, business case and questionnaires") Residential real estate transaction software: forms, eSignature, transaction management and comparative market analyses, in plain words (fully)
- Questions: `mkt-lone-wolf-1`, `mkt-lone-wolf-2`, `mkt-lone-wolf-3`, `mkt-lone-wolf-4`. Terms: `member-benefit`, `clear-cooperation-policy`, `comparative-market-analysis`.
- Working notes: [`research_notes/Employer market primers/lone-wolf.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/lone-wolf.md).
- Sources:
  - [Lone Wolf Technologies: Customer Success Manager, MLS and Associations, posting on Lever, created 2026-11-11, read 2026-12-23](https://jobs.lever.co/lwolf/fea7dc03-ad94-4b84-91f7-8e2f93b50ace): The duties, the Success team in Operations, remote US, travel up to 20%; boards, committees, budget cycles and formal review timelines; value delivered to members
  - [Lone Wolf Technologies: home page, read 2026-12-23](https://www.lwolf.com/): Products, and the claims of over 1.5 million agents and 11 million transactions a year
  - [Lone Wolf Technologies: Lone Wolf Technologies and California Association of REALTORS expand partnership, 2025-10-01](https://lwolf.com/press-releases/lone-wolf-technologies-and-california-association-of-realtors-r-expand-partnership-to-equip-over-190-000-california-realtors-r-with-a-simplified-tech-stack): A five-year association deal for more than 190,000 members, with the Foundation tools
  - [Lone Wolf Technologies: Over 665,000 real estate agents in the US get Lone Wolf Transactions as a member benefit, 2022-05-02](https://lwolf.com/press-releases/over-665000-real-estate-agents-in-the-us-get-lone-wolf-transactions-as-a-member-benefit): 76 associations giving the forms product to their members, and what the benefit includes
  - [Stone Point Capital: Lone Wolf announces strategic investment from Stone Point Capital to accelerate growth, 2020-10-23](https://www.stonepoint.com/news/lone-wolf-announces-strategic-investment-from-stone-point-capital-to-accelerate-growth/): Ownership: Stone Point funds became lead institutional investor, buying out Vista Equity Partners
  - [National Association of REALTORS: What the NAR settlement means for home buyers and sellers, updated 2024-05-24](https://www.nar.realtor/the-facts/what-the-nar-settlement-means-for-home-buyers-and-sellers): The practice changes of 2024-08-17: no offers of pay on the MLS, written buyer agreements, pay not set by law
  - [National Association of REALTORS: NAR introduces new MLS policy to expand choice for consumers, 2025-03-25](https://www.nar.realtor/press-releases/nar-introduces-new-mls-policy-to-expand-choice-for-consumers): Clear Cooperation kept; delayed marketing exempt listings, in place at MLSs by 2025-09-30
  - [National Association of REALTORS: Dues information, read 2026-12-23](https://www.nar.realtor/dues-information): 2027 national dues of $156 and a $45 assessment, billed through the local association and due by January 1
  - [National Association of REALTORS: Experienced REALTORS anchor the industry as housing affordability remains top hurdle, 2026-06-25](https://www.nar.realtor/newsroom/experienced-realtors-anchor-the-industry-as-housing-affordability-remains-top-hurdle-new-nar-report): NAR membership of 1,438,569
  - [Compass: Compass to dismiss lawsuit following Zillow ban reversal, 2026-03-18](https://investors.compass.com/news-events/press-releases/detail/87/compass-to-dismiss-lawsuit-following-zillow-ban-reversal): Zillow's 2026-03-17 reversal of its ban on listings first marketed on Compass or Redfin sites, as Compass tells it

### Penn Foster Group: online career training paid by employers

- Subject `market-penn-foster`, section and quiz topic `mkt-penn-foster`; roles `solutions`.
- Cards: `penn-foster-group-client-success-manager-veterinary` (tracker 179, score 3.1, job family `implementation`).
- Covers: Any industry text on education or veterinary work (partly: the employer-paid career education market and the veterinary credential path; the veterinary labor market is in Roo: a marketplace for veterinary shifts and hires) Veterinary workforce basics: credentialed technicians, the VTNE, AVMA CVTEA accreditation, externships, hospital groups (fully for the credential side and hospital groups as buyers; labor numbers are in the Roo primer) Employer-paid education: tuition assistance, sponsorships, scholarships, and the learner numbers clients judge (enrollments, active learners, completions) (fully)
- Leaves out: A 30-60-90 day plan for a book of accounts: not a market item Multi-threading (several contacts per account across business, operations, procurement and executives): not a market item; the primer names who likely signs and uses, but not how to work several contacts
- Questions: `mkt-penn-foster-1`, `mkt-penn-foster-2`, `mkt-penn-foster-3`. Terms: `vtne`, `cvtea-accreditation`, `credentialed-vet-tech`, `section-127-plan`.
- Working notes: [`research_notes/Employer market primers/penn-foster.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/penn-foster.md).
- Sources:
  - [Penn Foster Group: Client Success Manager, Veterinary Vertical, Dayforce job 4688, posted 2026-11-12](https://jobs.dayforcehcm.com/en-US/pennfostercarrus/PENNFOSTERGROUPCAREERSITE/jobs/4688): The job: a book of strategic veterinary accounts, measured on NRR, renewals, churn risk, adoption, account plans and forecasts; the group's brands (read 2026-12-23, open)
  - [Penn Foster: Veterinary Technician Associate Degree](https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree): CVTEA and DEAC accreditation; 2025 VTNE pass rate against the national rate; 1,400 first-time takers 2023 to 2025; semesters, pace and externships (read 2026-12-23)
  - [Penn Foster: Veterinary Technician Associate Degree for organizations](https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree/for-organizations): 133,000+ active students, 1,000+ partners, progress data by learner or cohort, and the veterinary partner logos (read 2026-12-23)
  - [Penn Foster blog: 78K learners completed Penn Foster programs in 2025, 2026-11-02](https://www.pennfoster.edu/blog/78000-learners-completed-penn-foster-programs-in-2025): About 78,000 completions in 2025, up 23%; Petco enrolled 671 students 2021 to 2025; pay gains are self-reported survey results
  - [IRS: FS-2026-10, frequently asked questions about educational assistance programs, April 2026](https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs): Section 127: up to $5,250 a year, what it covers, loan payments, the written plan, no carry forward, inflation indexing after 2026
  - [IRS: Rev. Proc. 2026-35, inflation adjustments for 2027 (released 2026-11-05)](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf): The section 127 limit is $5,400 for 2027; cites P.L. 119-21 of July 4, 2025
  - [AAVSB: VTNE overview](https://www.aavsb.org/vtne-overview/): The AAVSB owns and runs the VTNE but does not license; most states and provinces require a passing score (read 2026-12-23)
  - [NAVTA Corner, Today's Veterinary Nurse, Spring 2026](https://todaysveterinarynurse.com/wp-content/uploads/sites/3/2026/03/TVN-2026-02_NAVTA-Corner.pdf): NAVTA's 2024 review of 53 jurisdictions: 31 reserve no task for credentialed technicians
  - [Bright Horizons Family Solutions: Form 10-K for 2025, filed 2026-02-26](https://www.sec.gov/Archives/edgar/data/1437578/000143757826000006/bfam-20251231.htm): EdAssist and College Coach are paid by employer clients on contracts that typically run three years; rivals named: EdCor, Guild, InStride, Tuition.io; segment revenue up 9% in 2025 (its Q3 2026 10-Q shows it flat)
  - [Illinois General Assembly: HB 3360, Public Act 104-0299](https://www.ilga.gov/legislation/BillStatus.asp?DocNum=3360&GAID=18&DocTypeID=HB&SessionID=114): Technician titles reserved for people certified by the state from 2026-01-01; approved 2025-08-15

### Launchmetrics: brand performance data for fashion, luxury and beauty

- Subject `market-launchmetrics`, section and quiz topic `mkt-launchmetrics`; roles `solutions`.
- Cards: `launchmetrics-customer-success-manager` (tracker 187, score 3.0, job family `implementation`).
- Covers: Brand and media measurement: MIV, earned media value, share of voice, media tiers and influencer measurement, and why two vendors' numbers differ (fully) Fashion industry basics: the fashion week calendar and seasons, samples and showrooms, PR agencies, and how brands buy measurement tools (fully; London's February 2027 dates were not yet posted, and buying is described without prices, which are not public)
- Questions: `mkt-launchmetrics-1`, `mkt-launchmetrics-2`, `mkt-launchmetrics-3`. Terms: `media-impact-value`, `earned-media-value`, `share-of-voice`, `advertising-value-equivalent`.
- Working notes: [`research_notes/Employer market primers/launchmetrics.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20market%20primers/launchmetrics.md).
- Sources:
  - [Launchmetrics (Teamtailor): Customer Success Manager, talent pool, posted December 22, 2026](https://careers.launchmetrics.com/jobs/8937514-customer-success-manager): The job's duties, team, hiring steps and locations
  - [Launchmetrics: Launchmetrics marks 10 years, June 3, 2026](https://www.launchmetrics.com/newsroom/launchmetrics-10-years): Size, voices, shows and samples tracked, MIV's five voices, history, partners
  - [Launchmetrics: What is MIV or Media Impact Value? A Complete Guide, edited June 9, 2026](https://www.launchmetrics.com/resources/blog/what-is-miv): How MIV is built, and how it differs from AVE and EMV
  - [Launchmetrics: Launchmetrics introduces AI Visibility (AIV), September 9, 2026](https://www.launchmetrics.com/newsroom/launchmetrics-ai-visibility): The 0 to 100 AI visibility score and the engines it tracks
  - [Launchmetrics: US Open 2026, the brands that won $960.5M in Media Impact Value, edited November 30, 2026](https://www.launchmetrics.com/resources/blog/us-open-2026): Event total, top brand and the split by voice
  - [Lectra: Quarterly financial report as of September 30, 2026, published October 28, 2026](https://www.lectra.com/sites/default/files/investors_files/Lectra_Q39M2026_Financial%20Report_EN.pdf): Lectra's stake in Launchmetrics (63.2% in June 2025, 76.0% in June 2026) and its SaaS ARR
  - [AMEC: Barcelona Principles 4.0, 2025](https://amecorg.com/amec-resources-centre-communication-measurement-evaluation-tools/barcelona-principles-4-0/): Principle 5: AVEs are invalid measures and should not be used
  - [FHCM: Paris Fashion Week next dates, read December 23, 2026](https://fhcm.paris/en/next-dates): Paris men's, women's and haute couture dates and seasons
  - [Camera Nazionale della Moda Italiana: Milano Fashion Week calendar, read December 23, 2026](https://www.cameramoda.it/en/): Milan men's and women's dates and seasons
  - [CFDA: Fashion Calendar, read December 23, 2026](https://fashioncalendar.com/fashion-calendar): New York Fashion Week dates; CFDA runs the official schedule
  - [Lectra: annual financial report 2025 (PDF)](https://www.lectra.com/sites/default/files/investors_files/LECTRA_Rapport-financier-annuel_2025_EN.pdf): Launchmetrics' ARR of EUR 45 million at the end of 2025, up 8.7%

## 8. Review (2026-12-23)

Every claim in the 22 primers, their questions and their term cards was checked again on 2026-12-23. Six checkers each read a part against the sources. A second reader confirmed each fix before it was applied, and 32 more fixes came from that second reading.

| Count | Number |
| --- | --- |
| Claims checked | 932 |
| Fixes for a wrong fact | 48 |
| Fixes for an outdated fact | 39 |
| Fixes for a claim that its source did not support | 53 |
| Arithmetic or unclear wording | 5 |
| Answers shortened to the format's limits | 71 |
| Quiz options rewritten because the right one stood out | 75 |
| All fixes from the checkers | 291 |
| Further edits (the same fact in other words, labels, shorter points, sources) | 60 |
| Claims still unconfirmed, and marked or cut | 31 |

The fixes count places in the files, so a fact in a primer, a question and a term card counts three times.

What changed most:

- YipitData says that it owns its panels, but it licenses data such as card transactions.
- Kin gave legal reforms and fewer lawsuits as the reason for its South Florida rate cut, not cheaper reinsurance.
- Aurora ran with an observer in the driver's seat until July 2026. It runs its own trucks today, and plans driver as a service from 2027.
- Atlassian's migration assistant does move dashboards, filters and webhooks. Support for Connect apps ends on 2027-01-31.
- Micron's payback on AI came mainly from manufacturing, and TrendForce expects NAND contract prices to fall from early 2027.
- The safety committees at transit agencies come from the 2021 infrastructure law. The 2024 rule put them into the regulation.

What stays unconfirmed is marked in the text: competitors that the employer does not name (Freestar, Kin), buying steps that are not published (YipitData, iManage, Penn Foster), and the transit ridership figure, which was read in a search result and not on the page. The full list of fixes with their sources is in `research_notes/Employer market primers review/findings.md`.
