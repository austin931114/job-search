# 52. Industry topics the employer cards found missing (2026-12-23)

The employer interview cards of 2026-12-23 (`career-data/interview-prep/`, one per application, with three indexes) each end with a list "Missing from the site". This note records the industry topics from those lists that were added to the practice site: 36 study sections, 82 quiz questions and 211 term cards. It says where they went, which card items they cover, what was left out, and what other texts should change.

## Files

- `site/data/guide/gaps-industries.js`: study guide sections, ids `gi-*`.
- `site/data/q/gaps-industries.js`: quiz questions, ids `gi-<code>-NN`.
- `site/data/t/gaps-industries.js`: term cards.
- Working notes, one file per writer: [`research_notes/Missing industry topics/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20industry%20topics).
- Shared files changed with small edits: `site/data/files.js`, `site/data/topics.js`, `site/data/subjects.js`, `site/data/paths.js`, and `site/data/picks.js` (rebuilt by `tools/subject-picks.js`).

## How the topics were ranked

By the number of open applications in `career-data/data/applications.md` whose card names the topic. A closed posting does not count. Postings were checked on 2026-12-23 through the job boards' public APIs (Greenhouse, Lever, Ashby) or the index's own note.

| Topic | Open applications (tracker rows) | Not counted |
|---|---|---|
| Voice agents and contact centers | 6: ElevenLabs (79), NICE AI Interactions (65), NICE Product Solution Consultant (184), Kin Insurance (70), Telnyx (156), Talkdesk (23) | |
| Public sector work | 5: Beam (139), Loudoun County (41), American Forests (88), Onebrief (78), Shift5 (175) | Fairfax County (20), closed 2026-12-18 |
| Shipment tracking and delivery data | 3: Legrand (12), Nebius (97), Nash (85) | |
| Crypto, order books and market data | 3: Coinbase Custody Product Operations (138), Dune (59), Databento (161) | Coinbase Data Analytics Engineer (51), posting gone |
| Supplier risk and export controls | 2: Exiger (80), Nebius (97) | |
| Indirect tax, VAT and e-invoicing | 2: Sovos (82), Shopify (24) | |
| Retail item and sales data | 2: BaubleBar (61), ECRS (89) | |
| Ecommerce platforms, feeds and agentic commerce | 2: Productsup (81), Shopify (24) | |
| Connected TV and video ads | 2: OpenX (48), Testlio (166) | |
| Capital and construction project paperwork | 2: Hilton (92), Holder Construction (16) | |

## How each section is built

The sections follow the study modes format of 2026-12-23 (`study-modes-format-2026-12-23.md` in the shared notes folder). Each one opens with a quick review: a Short answer to a real interview question (about 30 seconds aloud), 5 Key points, 4 or 5 Follow-up questions with short answers, and 2 to 4 Traps. Then comes the deep dive: what it is, why the job needs it, how it works step by step, a worked example, common mistakes and more follow-up questions. A three-question self-test ends each section, and Sources close it.

Tags, set per role:

- More important: a round of an open application tests the topic, or, where no round is reported, the posting names it.
- Less important: neither, but the topic still helps in the work or in an answer.
- Can skip: only with evidence that no job needs it.

The brief for this work defined More important as what the rounds of open applications test, according to the cards. Many cards have no report of the rounds, so there the owner's rule applies: tag by the posting (More important if it names the topic), with no limit on the number of More important items. On the site, "Only More important" shows the quick review of the More important sections and hides the deep dives.

## Quiz topics

Seven quiz topics were added at the end of `site/data/topics.js`, one per group of subjects, so that each section's "Quiz me on this" button quizzes only its own industry: voice, public-sector, shipping, commerce, crypto, ctv and capital. The new items also list the topic `industry`, so "Industry knowledge" in the quiz gathers them. The capital project items use only `capital`.

## Study sheets

On the shared study sheets the new subjects are Less important, each with a note naming the employer that needs it. A sheet serves every job of its family, and only one or two open applications there name the topic. The exception is shipment data on the logistics sheet, where two open applications name it.

## What was added, per topic

### Voice agents and contact centers

- **Subject `ind-voice`, "Voice agents and contact centers"**: 3 sections, 6 quiz questions, 28 new term cards.
  - `gi-vo-loop` Voice agents: listen, think, speak, hand over (solutions More important, data-ai More important, analyst More important)
  - `gi-vo-center` Contact centers: routing, queues and the numbers (solutions More important, data-ai More important, analyst More important, support Less important, pm Less important)
  - `gi-vo-phone` Phone lines for software: SIP, recording, caller ID and texts (solutions More important, analyst More important, data-ai Less important)
  - Study sheets: Solutions engineer, round `demo` (Less important); Solutions engineer, round `tech` (Less important); Forward deployed engineer, round `case` (Less important); Forward deployed engineer, round `design` (Less important); Implementation and customer success, round `tech` (Less important); Implementation and customer success, round `customer` (Less important); GTM engineer, round `live` (Less important); AI engineer, round `tech` (Less important); BizOps and revenue operations, round `manager` (Less important).

### Public sector work: county human services, grant reports and evaluation, federal contracting

- **Subject `ind-human`, "County human services: casework, records and sign-off"**: 1 section, 4 quiz questions, 6 new term cards.
  - `gi-hs-county` County human services: casework, records and sign-off (solutions More important, analyst Less important)
  - Study sheets: Implementation and customer success, round `customer` (Less important); Data analyst, round `panel` (Less important).
- **Subject `ind-grants`, "Grants and program evaluation: reports, allocations and outcomes"**: 2 sections, 6 quiz questions, 6 new term cards.
  - `gi-gr-reports` Grant reporting: agreements, deliverables and funder numbers (data-ai More important, analyst Less important)
  - `gi-gr-eval` Program evaluation: logic models, outcomes and PDSA cycles (analyst More important, solutions More important)
  - Study sheets: Data analyst, round `panel` (Less important); Data engineer, round `design` (Less important); Implementation and customer success, round `takehome` (Less important).
- **Subject `ind-fedbuy`, "Federal buying: contract vehicles, options and ARR"**: 2 sections, 6 quiz questions, 11 new term cards.
  - `gi-fed-vehicles` Federal contract vehicles and the September rush (analyst More important, bi-ae Less important)
  - `gi-fed-revenue` Government orders as revenue: options, funding, ARR and renewals (analyst More important, bi-ae More important)
  - Study sheets: BizOps and revenue operations, round `case` (Less important); BizOps and revenue operations, round `panel` (Less important); Analytics engineer, round `case` (Less important); Data analyst, round `case` (Less important).

### Shipment tracking and delivery data

- **Subject `ship-data`, "Shipment data: TMS records, tracking and returns"**: 2 sections, 4 quiz questions, 10 new term cards and 5 from before.
  - `gi-sh-tms` Freight records: tender, rating, invoice and audit exceptions (dc-capacity More important)
  - `gi-sh-track` Shipment tracking: events, ETAs, dock slots and RMA returns (dc-capacity More important)
  - Study sheets: Logistics, round `tech` (More important).
- **Subject `last-mile`, "Last-mile delivery platforms"**: 1 section, 2 quiz questions, 2 new term cards and 2 from before.
  - `gi-sh-lastmile` Last-mile delivery platforms: quotes, dispatch, courier events and proof of delivery (support More important)
  - Study sheets: Support engineer, round `tech` (Less important); Support engineer, round `customer` (Less important).

### Supplier risk and export controls

- **Subject `trade-risk`, "Supplier risk, sanctions and export controls"**: 2 sections, 6 quiz questions, 14 new term cards and 3 from before.
  - `gi-tr-suppliers` Supplier risk: sub-tier suppliers, forced labor, sanctions and screening (solutions More important, dc-capacity More important)
  - `gi-tr-export` Export controls and customs for GPU servers (dc-capacity More important, solutions Less important)
  - Study sheets: Logistics, round `tech` (Less important); Implementation and customer success, round `recruiter` (Less important); Procurement, round `tech` (Less important).

### Retail item and sales data

- **Subject `ind-retail`, "Retail item data, EDI and sell-through"**: 2 sections, 6 quiz questions, 13 new term cards.
  - `gi-rt-items` Store item data: barcodes, packs, prices and supplier EDI (solutions More important, bi-ae Less important)
  - `gi-rt-sales` Brand sales data: Shopify orders, sell-through, NetSuite and Klaviyo (bi-ae More important)
  - Study sheets: Implementation and customer success, round `tech` (Less important); Implementation and customer success, round `test` (Less important); Analytics engineer, round `sql` (Less important); Analytics engineer, round `final` (Less important).

### Ecommerce platforms, product feeds and agentic commerce

- **Subject `ind-commerce`, "Ecommerce: Shopify, product feeds and agentic commerce"**: 3 sections, 6 quiz questions, 17 new term cards.
  - `gi-ec-shopify` Shopify for partners: Admin API, apps, checkout, Functions, webhooks and Markets (solutions More important)
  - `gi-ec-feeds` Product feeds: Merchant Center rules, marketplace listings and PIM (solutions More important)
  - `gi-ec-agentic` Agentic commerce: UCP, ACP, AP2 and Shopify's agent tools (solutions Less important)
  - Study sheets: Implementation and customer success, round `tech` (Less important); Implementation and customer success, round `takehome` (Less important); Solutions engineer, round `tech` (Less important); Solutions engineer, round `design` (Less important); Solutions engineer, round `manager` (Less important).

### XSLT and XPath for product feeds

Added in the evening of 2026-12-23. Posting 081 (Productsup, Delivery Consultant) is the only saved posting that names XSLT. It asks for familiarity with it, or for the aptitude to learn it quickly, so the section `gi-ec-xslt` is tagged More important for the solutions role. It has 6 quiz questions and 8 term cards.

Checked by a second reader on 2026-12-23:

- The facts were read again in their sources: W3C, Saxon 13, libxslt's files on GitHub, lxml, PHP, Microsoft, MDN, Chrome, Google and Productsup.
- Every 1.0 stylesheet, path and command was run with `xsltproc` and `xmllint` on macOS 27.2 and compared with the text. The quiz options were run or worked out.
- Chrome's plan named version 158, on 2026-11-17, for the end of XSLT. In a test on 2026-12-23, Chrome 159 had no `XSLTProcessor` and ignored a linked stylesheet.
- A stylesheet marked 1.0 keeps the 1.0 rules on a 3.0 engine, so `value-of` still writes only the first node. Saxon's help says the result is the same in most cases, but not all.
- For clothing, Google also requires size, gender and age group in the US. The worked feed leaves them out, and the text now says so.

Not confirmed:

- The 2.0 and 3.0 code was not run, because no such engine was installed. The text says so.
- Productsup's help does not say which engine it runs. Its settings were read there and not tried.
- No report of an interview for this job was found, so what the interview asks is a guess.

### Indirect tax, VAT and e-invoicing

- **Subject `ind-tax`, "Indirect tax, VAT and e-invoicing"**: 3 sections, 6 quiz questions, 23 new term cards.
  - `gi-tx-sales` US sales tax: nexus, rates and who files (solutions More important, data-ai Less important)
  - `gi-tx-vat` VAT, duties and the merchant of record in cross-border selling (solutions More important, data-ai Less important)
  - `gi-tx-einvoice` E-invoicing: formats, networks, clearance and the 2026 deadlines (data-ai More important, solutions Less important)
  - Study sheets: AI engineer, round `design` (Less important); Solutions engineer, round `design` (Less important); Implementation and customer success, round `tech` (Less important).

### Crypto basics, order books and market data

- **Subject `ind-crypto`, "Crypto: keys, custody and onchain data"**: 5 sections, 6 quiz questions, 31 new term cards and 1 from before.
  - `gi-cr-basics` Crypto basics: keys, transfers, fees and finality (pm More important, solutions More important)
  - `gi-cr-onchain` Onchain data as rows: transactions, logs, transfers and DuneSQL (solutions More important)
  - `gi-cr-custody` Crypto custody for institutions: custodians, cold storage and approvals (pm More important)
  - `gi-cr-assets` Asset changes at a custodian: migrations, disablements and delistings (pm More important)
  - `gi-cr-staking` Staking: validators, rewards, unbonding and slashing (pm Less important)
  - Study sheets: Project and program manager, round `write` (Less important); Project and program manager, round `skills` (Less important); Solutions engineer, round `code` (Less important); Solutions engineer, round `tech` (Less important).
- **Subject `ind-market`, "Order books and market data"**: 3 sections, 6 quiz questions, 15 new term cards.
  - `gi-mk-book` How an order book changes: orders, matches and MBO events (support More important)
  - `gi-mk-data` Market data in practice: schemas, live and historical access, timestamps and prices (support More important)
  - `gi-mk-symbols` Symbols in practice: raw symbols, parents, continuous contracts and instrument IDs (support More important)
  - Study sheets: Support engineer, round `tech` (Less important); Support engineer, round `customer` (Less important).

### Connected TV and video ads

- **Subject `ind-ctv`, "Connected TV and video ads"**: 3 sections, 6 quiz questions, 13 new term cards.
  - `gi-ctv-vast` VAST video ads: the response, the events, and what replaced VPAID (analyst More important, support More important, data-ai Less important)
  - `gi-ctv-pods` TV ad breaks: pods in OpenRTB 2.6, server-side insertion and device signals (support More important, analyst Less important, data-ai Less important)
  - `gi-ctv-test` Testing ads on Roku, Fire TV, Apple TV and Chromecast (analyst More important, support More important)
  - Study sheets: Support engineer, round `tech` (Less important); Data analyst, round `tech` (Less important); Data engineer, round `final` (Less important).

### Capital and construction project paperwork

- **Added to the existing subject `changes`**: 2 sections, 4 quiz questions, 9 new term cards.
  - `gi-cap-changes` Change documents at Holder: SCO, PCCO and Procore's tiers (pm More important)
  - `gi-cap-mep` Billing MEP equipment before it is installed: stored materials, G702 and G703 (pm More important)
- **Added to the existing subject `pm-capital`**: 1 section, 2 quiz questions, 5 new term cards.
  - `gi-cap-workplace` Office occupancy, desk ratios and move readiness (pm More important)

## Card items covered

"Now on the site under" names a section by another session of the same day.

| Topic | Card | Covered | Partly covered, or not |
|---|---|---|---|
| Voice | ElevenLabs FDE | Voice agents: speech to text, text to speech, turn-taking, interruptions, the time budget | |
| Voice | NICE AI Interactions Engineer | Conversation design; contact center basics (CCaaS, ACD, IVR, routing, containment) | Cognigy's own builder is not covered |
| Voice | NICE Product Solution Consultant | Voice and Teams capture: SIPREC, session border controllers, trader turrets, Teams recording | Turret vendors are not compared. SEC 17a-4 and FINRA rules are now on the site under `ghr-comms-records` |
| Voice | Kin Insurance | QA of voice AI agents: scoring, transfer and handle-time numbers | The home insurance sales funnel is not a voice topic; `mkt-kin` covers Kin's market |
| Voice | Telnyx FDE | Telecom basics (SIP, 10DLC, caller ID attestation); the voice AI loop and warm transfer | Toll-free numbers and short codes are only named. Developer buying signals are now on the site under `gdb-signals-dev` |
| Voice | Talkdesk | Contact center basics; how Genesys, NICE, Five9 and Amazon Connect compete | No click path inside a Talkdesk demo. Pay on target (OTE) is in the sales and revenue operations interview guide |
| Voice | RainFocus, Alarm.com | | Handle time and first contact resolution have term cards, and severity is in the incident guide. SLA clocks and ticket backlog age are not taught anywhere |
| Public sector | Beam | How county human services work, what caseworkers record, who approves a tool | |
| Public sector | American Forests | Funding agreements, deliverables, allocations across funders, public impact numbers | Raiser's Edge and Unanet: one line each, no how-to |
| Public sector | Loudoun County | Logic models, PDSA cycles, kinds of evaluation | Health record exports: only the checks on definitions and duplicates |
| Public sector | Onebrief BI Analyst | Government orders as revenue: options, ARR, renewals | |
| Public sector | Shift5 | Contract vehicles, federal year-end buying | TechnoMile and Usul get one line each; no vendor page for Belisar was found |
| Shipments | Legrand | How a TMS and a freight audit provider structure the data; accruing unbilled freight | |
| Shipments | Nebius | Project44 and TMS tracking; the RMA flow | Slot booking and pre-arrival data use Equinix's public rules, because Nebius's are not public |
| Shipments | Nash | Last-mile basics: quotes, dispatch, courier events, proof of delivery | Datadog searches are not covered here |
| Supplier risk | Exiger | Sub-tier suppliers, forced labor and sanctions screening | Exiger's own screens are not public. FedRAMP is now on the site under `ghr-fedramp` |
| Export controls | Nebius | Export licenses and customs for GPU servers | |
| Retail | ECRS | Supplier EDI for item data; UPC, PLU, packs, units and price batches | CATAPULT's own price batch screens are not public; the steps follow Oracle's documented states |
| Retail | BaubleBar | Sell-through, NetSuite and Klaviyo next to Shopify orders | Fivetran is now on the site under `gdb-ipaas` |
| Ecommerce | Shopify | Admin API, apps, checkout, Functions, webhooks, Markets; agentic commerce | How partners are paid is covered; how partners and apps get listed is not |
| Ecommerce | Productsup | Merchant Center rules, marketplace listings; PIM, ERP and EDI; AI channels | XSLT and XPath, the core task in the posting, were added on 2026-12-23: see the part "XSLT and XPath for product feeds" in this note |
| Tax | Sovos | UBL, CII, Factur-X, Peppol, clearance, e-reporting, France 2026, ViDA | Building an MCP server is now on the site under `ginf-mcp` |
| Tax | Shopify | Merchant of record, duties, DDP and DAP, Managed Markets; nexus, filing, fiscalization | |
| Crypto | Coinbase Custody | Qualified custodians, hot and cold wallets, approvals, staking; Vault and Prime Custody; migrations, disablements, delistings | SOC 1 has two short parts and the site's own card `soc-1-report` |
| Crypto | Dune | Transactions, logs, traces, transfers and DEX trades as rows; DuneSQL | Data delivery by warehouse share is now on the site under `gdb-snowflake` |
| Market data | Databento | The order book and its schemas; live and historical data, timestamps; symbols and instrument IDs | DBN, gdb and perf are not covered. Sentry is now on the site under `ginf-otel` and Loki under `chg-monitoring` |
| CTV | OpenX | VAST, SIMID, ad pods, server-side insertion | `schain` and sellers.json have only a short text, in `psk-adtech` |
| CTV | Testlio | Testing ads on Roku, Fire TV, Apple TV and Chromecast; the order of video ad events | Charles is now on the site under `ginf-proxy`, and tracking plans and analytics tools under `gdb-events` |
| Capital | Hilton | Occupancy, peak and average use, desk ratios; move readiness | Hilton's own split of teams is not public, so it is a question to ask |
| Capital | Holder | SCO and PCCO next to Procore's names; how stored equipment is billed | No public source says what Holder's MEP manifest lists, so the section gives questions to ask |

Two closed postings also had items here: Fairfax County (grant reports for victim services: one follow-up) and Coinbase Data Analytics Engineer (crypto basics: covered). They were not counted in the ranking.

## Not confirmed on a primary source

- Germany's FAQ on e-invoices could not be opened by our tools. The dates were checked in the VAT act itself (section 27(38)), and the profile rule on the page of the format's publisher.
- Whether the July 2026 Section 301 tariffs were still in force on 2026-12-23. Servers and chips are exempt from them, per CBP's list.
- Whether the FCC adopted its May and July 2026 proposals on robocalls. The text calls them proposals.
- Interview rounds at ElevenLabs, Talkdesk, Telnyx, Exiger and NICE. The text calls them candidate reports or a guess from the posting.
- Details read once in Coinbase's Help Center, such as batches of two to three hours. The pages refuse our tools.
- The state of ChatGPT's Instant Checkout in December 2026. OpenAI's commerce pages no longer mention it, so the text says only that.
- A definition of "MEP manifest billing", and Holder's own HELIX features.
- The text of the SEC's custody proposal of 2026-10-01. Only its summary pages were read, so the sections say it is a proposal and no more.
- Fire TV proxy settings, and whether a Roku can be pointed at a proxy. The text follows Roku's own capture guide.

The full lists, with every source read, are in the seven working notes and in the review's findings.

## Changes that existing texts need

These files belong to other sessions, so nothing in them was changed.

**Wrong or out of date**

- The Shopify card (`career-data/interview-prep/shopify-partner-solutions-architect.md` and `site/data/card/`) says Shopify Tax collects and remits US sales tax for new merchants. Shopify's help page "Sales tax managed by Shopify" says this is early access for certain stores opened after 2026-10-27, for eligible online US sales. It also says DDU where Shopify now says DAP.
- The ECRS card, question 1, assumes that POS Data Bridge moves the item file. ECRS's release of 2025-11-04 says that it moves sales history into its analytics product.
- `index-elevenlabs-to-oddball.md`, item 11, says no page mentions VAWA. "Public sector rules" (`industry#gov-rules`) has a row on it.
- `guide/dc-capacity.js`, `dcc-freight`: still right. It could add that a CBP rule made the end of the $800 exemption indefinite from 2026-06-24.

**Term cards that open on the wrong words.** Each case was seen in a browser on 2026-12-23, with every role in scope. The fix is `local: true` or a longer spelling. For `x12-transactions` it is a new wording that starts with X12 in general; it was tested on a copy of the site, against x12.org's list of sets and 45 CFR part 162. The new texts avoid these words or carry their own card.

| Term card | Opens on | Example of a wrong place |
|---|---|---|
| `at-least-once` (message delivery) | "at least once" | "at least once a year" in `onboarding`, "at least once a week" in the support guide |
| `interrupt` (processor signal) | "interrupt" | "interrupt production" in `dc-build`, "interrupt you" in the support guide |
| `checkpoint-restart` (simulations) | "checkpoints" | long AI jobs, in the applied AI guide |
| `sel` (a server's hardware log) | "event logs" | Windows event logs, in the devops guide |
| `ssh-key` | "private key" | the key that signs a token, in the web guide |
| `health-check-grace-period` | "grace period" | the wait after SIGTERM, in the devops guide |
| `tenant` (shared software) | "tenants" | data center tenants, in `dc-basics` |
| `pipe-cdc` (change data capture) | "CDC" | the health agency, in `gov` |
| `du` (Linux command) | "dues" | yearly dues, in `market-lone-wolf` |
| `x12-transactions` (health care) | "X12" | freight messages, in `freight` |
| `wholesale-retail` (colocation) | "wholesale" | the fee for a domain name, in `ind-sec` |
| `lead-time` (task board) | "lead times" | supplier lead times, in `dc-build` |

**Links worth adding**

- From `ind-gov` and `gov` to `ind-human`, `ind-grants` and `ind-fedbuy`; from `growth-ops` to `ind-fedbuy`.
- From `ind-ad` and `adtech` to `ind-ctv`; from `ind-fin` to `ind-crypto` and `ind-market`; from `payments` to `ind-tax` and `ind-commerce`.
- From `ind-dc` to `ship-data` and `trade-risk`.
- Employer plans show a new subject only when the card lists it. The study lists of the cards in the table above should name the new subjects, and their "Missing from the site" lists are out of date.

**In the page code** (`site/sections.js`): in Deep dive with "Only More important" on, the "In 30 seconds" answer is hidden. It follows the last Less important heading, so `finish()` tags it Less. Giving that box its own `data-imp` from the short block's tier fixed it in a test.

## Checks, 2026-12-23

The page tests ran in a headless Chromium browser with a scratch answer log.

- `node check-data.js`: no problems. `node tests/serve-test.js`: 58 passed. `node tests/plan-test.js`: 46 passed. `node tests/learn-test.js`: 14 passed.
- The 13 new subject pages and the 2 changed ones, on the real site: no console errors, and all 186 links on them open. "Only More important" hides the rest on every page.
- The same 15 pages at both iPad sizes, in Quick review and in Deep dive (60 views): no errors, no sideways scrolling, and every section follows the chosen mode. This ran on a copy with the same content.
- The 33 changed study sheets, on the real site: no console errors, and all 91 links that name a new subject open. On the copy, all 1,646 links of those sheets were opened. Two timed out while the computer was busy, and both opened at once on the real site.
- The 367 outside links: none was a 404. 325 answered a plain request, and 9 are example addresses inside sample code. Of the 33 that refused scripts, 8 opened in an automated browser. The other 25 show a bot check to automated tools: help.shopify.com (12), help.coinbase.com (7), dfs.ny.gov (2), coinbase.com, tax.utah.gov, economie.gouv.fr and bundesfinanzministerium.de (1 each). Open those by hand if a fact matters.
- Quiz options: the right option was the longest in 17 of 76 questions, which is about chance. After the review it is the longest in none.
- Every quick review was read in full, and its sums and dates were worked through again.

Some web pages read for this work carried text addressed to AI tools. ElevenLabs pages asked them to run a feedback command, and Nash's documentation gave them directions. It was ignored.

## Review

Reviewed on 2026-12-23. Eight checkers opened the source behind each claim, and someone other than the finder confirmed each correction. The full list is in `research_notes/Missing industry topics review/findings.md`.

- **Counts.** About 1,827 claims checked. 201 places were marked: 75 wrong, 46 outdated, 56 unsupported and 24 for wording. 196 were fixed and 5 kept. The last pass made 39 more small edits and added 10 sources.
- **Still unconfirmed.** 12 points, listed in the findings. The text says so where it matters.

The facts that changed most:

- **GPU servers and tariffs.** Servers (HTS 8471.50) and their parts are exempt from the July 2026 Section 301 forced labor tariff. That tariff brings a lower duty up to 10 percent.
- **UFLPA.** An applicability review shows that the law does not cover the goods. An exception is for goods it does cover, and needs clear and convincing evidence.
- **E-invoicing.** Belgium's e-reporting is law and starts on 2028-01-01. Poland's penalties start on 2028-01-01, not in 2027.
- **EU parcels.** Since 2026-11-01 a €2 handling fee per item applies, so the €100 example costs €126.
- **Market data.** Databento's ts_recv never goes backwards for a symbol, but records can share one. Continuous contracts rank by the previous day's open interest or volume.
- **Staking.** ETH can keep earning in the exit queue. Ethereum's first slashing penalty is 1/4096 of the balance.
- **Agentic commerce.** ACP now covers carts, product feeds and orders too, not only checkout.
- **Voice.** ElevenLabs' warm transfer works on Twilio and Exotel, not on SIP trunks. Teams call queues are recorded through a separate template.
- **Caller ID rules.** The first yearly recertification in the FCC's robocall database was due on 2026-03-01.
