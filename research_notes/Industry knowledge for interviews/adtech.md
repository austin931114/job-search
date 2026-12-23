# Adtech and marketing technology: what interviewers expect a newcomer to know (December 2026)

Checked on 2026-12-23 for support engineer, data support, data engineer, delivery consultant and analytics roles at OpenX, Freestar, Confiant, FreeWheel, Productsup, Bold Orange and BaubleBar.

How to read these notes:

- Every item has a tag: **More important**, **Less important** or **Can skip**, with a one-line reason. The reason counts how many of the 7 employers the item touches and how many of their 7 saved postings name it. I found no first-hand interview reports for these employers in this pass, so the tags rest on the postings and on how central the item is to each employer's business.
- "[opened]" after a source means I read the page itself on 2026-12-23. "[search result]" means I saw it only as a search-result summary that day, because the page was rate-limited, blocked, or not fetched. Treat "[search result]" facts as less certain.
- "Inference" marks my own reasoning, not a sourced fact.
- Limits of this pass: the shared web-search budget for this session ran out partway through, and several sites refused or rate-limited page fetches. Everything I could not confirm is listed under "Gaps" at the end of sections 1 to 4. A follow-up session can close those gaps. Before finishing, I re-checked every link against the pages and search results I actually saw, and every quoted phrase from a job posting against the saved posting.

What is new compared with the practice site: a search of `site/data` for OpenRTB, ads.txt, CPM, programmatic, header bidding, Prebid, sellers.json, eCPM and malvertising found no adtech material at all. The only hits were false matches ("lead technical" in `site/data/guide/support-deploy.js`, and "programmatic checks" in `research/06-repo-overview.md`). Everything below is new to the repository.

---

## 1. Employers in this group

**Takeaway:** four of the seven sell or protect ad space on the "supply side" (OpenX, Freestar, Confiant, FreeWheel's ad server), FreeWheel also runs a buying platform, one moves product data into shopping, ad and AI channels (Productsup), one is an agency that builds client data stacks (Bold Orange), and one is an advertiser (BaubleBar).

Plain words first:
- A **publisher** owns the place where an ad appears: a website, an app, or a TV or streaming channel.
- An **advertiser** pays to show ads. An **agency** plans and buys ads for advertisers.
- A **supply-side platform (SSP)** is software that sells a publisher's ad space to many buyers through fast auctions. An **ad exchange** is the marketplace where those auctions happen; the SSP and the exchange are often one company, as with the OpenX Exchange (OpenX posting).
- A **demand-side platform (DSP)** is software that bids on ad space for advertisers.
- An **ad server** is the publisher's system that decides which ad fills each slot and counts what was shown.

### OpenX (Support Engineer II)
- **What it does and how it makes money:** an independent SSP and ad exchange that sells publishers' ad space across web, mobile, video and connected TV (CTV) to DSPs and buyers. The posting names its products as the OpenX Exchange, DSP Connection and OpenAudience (OpenX posting, `career-data/jds/048-2026-12-18_openx_support-engineer-ii.md`). In April 2026 (reported April 15) it rebranded as "The Intelligent SSP", with four products: OpenXSelect, OpenXBuild, OpenXControl and OpenXExchange ([IT Brief, 2026-04-15](https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity) [opened]). Inference: like other SSPs it earns a fee on each ad sale that clears on its exchange; SSP fees show up as a line in industry fee studies ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]). OpenX does not publish revenue or its fee rate ([PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]).
- **Tag: More important** (only for the OpenX interview). Reason: it is the employer's own story.

### Freestar (Data Support Engineer)
- **What it does and how it makes money:** a publisher monetization company. It calls itself "the premium monetization partner for digital publishers", with a fully managed service and a "Flex" header bidding product, run on a platform it calls pubOS ([Freestar home page](https://freestar.com/) [opened]). The posting names Prebid.js, Google Ad Manager and AdX, Amazon TAM and A9, and SSP and DSP data flows, and says the team supports "revenue share, payout and invoice reconciliation" with Finance (Freestar posting, `career-data/jds/045-2026-12-18_freestar_data-support-engineer.md`). Inference: it keeps a share of the ad revenue it earns for publishers and pays out the rest; the split is not public.
- **Owner:** Stagwell, an agency holding company ([AdExchanger](https://www.adexchanger.com/agencies/stagwell-acquires-publisher-monetization-network-freestar/) [search result]), bought Freestar (legal name Publisher First, Inc.) on October 23, 2026 for $50.0 million ($30.0 million in Stagwell stock and $20.0 million in cash), plus up to $60.0 million more if earnings targets are met ([Stagwell Form 10-Q for the quarter ended 2026-09-30](https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm) [opened]). The deal was announced on October 26, 2026 ([Axios, 2026-10-26](https://www.axios.com/2026/10/26/stagwell-publisher-ad-tech-freestar) [search result]). Adweek reported that Freestar works with more than 1,000 publishers and will feed Stagwell's "AI Media Machine" ([Adweek](https://www.adweek.com/media/stagwell-snaps-up-freestar-to-bolster-owned-media-ambitions/) [search result]).
- **Tag: More important** (Freestar interview). Reason: a new owner changes priorities, and the posting's reconciliation work sits right on the money flow.

### Confiant (Support Engineer)
- **What it does and how it makes money:** "cybersecurity built for advertising": real-time detection and blocking of malvertising (malicious ads), scams, disruptive creatives and compliance risks for publishers and ad platforms (Confiant posting, `career-data/jds/073-2026-12-22_confiant_support-engineer.md`). Inference from the posting ("our publishers or platform partners", "enable coverage on new properties"): it sells this protection to publishers and platforms as a service; prices are not public. A business database lists it as founded in 2013 in New York ([CB Insights](https://www.cbinsights.com/company/clarityad-inc) [search result]); its CEO is Louis-David Mangin, as quoted on a partner's page ([Ogury](https://ogury.com/?p=6636) [search result]).
- **Acquisition check:** three differently worded searches found no acquisition of Confiant in 2025 or 2026. Most results were Confiant's own pages, so this is "none found", not proof of none.
- **Tag: More important** (Confiant interview). Reason: it is the employer's own story.

### FreeWheel, a Comcast company (Data Engineer 2, Buyer Cloud data platform, Reston)
- **What it does and how it makes money:** "comprehensive ad platforms for publishers, advertisers, and media buyers", built on premium video. Buyer Cloud is its DSP; its data platform "processes billions of ad events daily, delivers real-time and batch logs to the customers, and provides various reporting and troubleshooting products" (FreeWheel posting, `career-data/jds/005-2026-12-15_comcast_data-engineer-2-reston-va-freewheel_180741dd3bcc388d.md`). FreeWheel is also the ad server that NBCUniversal's rivals use ([PPC Land](https://ppc.land/nbcuniversal-to-take-freewheel-the-ad-server-rivals-use-report-says/) [search result]), and it bought the DSP Beeswax from its founder Ari Paparo ([AdExchanger, 2026-10-27](https://adexchanger.com/daily-news-roundup/tuesday-27102026) [opened]); inference: Beeswax is the root of Buyer Cloud. Inference: it earns platform fees from sellers who use its ad server and buyers who use Buyer Cloud; the fee terms are not public.
- **Owner change ahead:** on June 29, 2026 Comcast announced a tax-free spin-off of NBCUniversal (which will absorb Sky) into a separate public company, expected to take about 12 months; Comcast may keep up to 19.9% for up to a year after closing ([PPC Land](https://ppc.land/comcast-exits-nbcuniversal-and-sky-in-12-month-tax-free-spin/) [opened]). AdExchanger reported on October 27, 2026, citing tipsheet.ai and a FreeWheel blog post, that FreeWheel will go with NBCUniversal when the new company lists in 2027 ([AdExchanger, 2026-10-27](https://adexchanger.com/daily-news-roundup/tuesday-27102026) [opened]).
- **Tag: More important** (FreeWheel interview). Reason: the posting's employer of record is Comcast, but the business is moving to NBCUniversal.

### Productsup (Delivery Consultant)
- **What it does and how it makes money:** a product data platform: it takes a brand's or retailer's product data (XML, CSV, JSON, APIs, feeds), transforms it with mappings and XSLT, and sends it to "channels" such as marketplaces and shopping ads. The posting describes managed-service and channel tickets, channel setups and XSLT work, and calls the company profitable with an international customer base (Productsup posting, `career-data/jds/081-2026-12-22_productsup_delivery-consultant.md`). Productsup calls itself "the leading enterprise feed management and syndication platform" ([Productsup, 2026-05-21](https://www.productsup.com/media/productsup-ai-enrich-news-page/) [opened]). Inference: software subscriptions plus professional and managed services; prices are not public. The saved posting's header says Berlin; I did not re-check the headquarters.
- **2026 direction:** "AI channels" (March 22, 2026) publish product data straight to AI platforms such as OpenAI and Perplexity ([Productsup, 2026-03-22](https://www.productsup.com/media/productsup-launches-AI-channels-to-power-product-discovery-in-AI/) [opened]); "AI Enrich" (May 21, 2026) adds product highlights, buyer questions and answers, and use-case tags so AI assistants can recommend products ([Productsup, 2026-05-21](https://www.productsup.com/media/productsup-ai-enrich-news-page/) [opened]).
- **Tag: More important** (Productsup interview). Reason: the employer's own story; product feeds now feed AI shopping too.

### Bold Orange (Snowflake Data Engineer)
- **What it does and how it makes money:** a Minneapolis "Customer Experience Agency" with three practices: strategy, activation and analytics; creative and experience design; and data, technology and AI enablement. Named clients include Intuit TurboTax, Boston Scientific and Great Clips; listed technology partners include Snowflake, Salesforce and Braze ([Bold Orange home page](https://boldorange.com/) [opened]). The role builds Snowflake pipelines, RAG and GenAI apps for clients and connects Snowflake to martech (marketing software) such as Salesforce, Adobe, HubSpot and Braze (Bold Orange posting, `career-data/jds/084-2026-12-22_bold-orange_snowflake-data-engineer.md`). Inference: it earns client project and retainer fees (the posting mentions effort estimates, pre-sales and proof-of-concept builds).
- **Tag: More important** (Bold Orange interview). Reason: employer's own story. Note the posting's warning: "AI is not invited to Bold Orange interviews."

### BaubleBar (Analytics Engineer)
- **What it does and how it makes money:** an accessories brand founded in 2010 that sells direct to consumers and through 8,500+ retail stores; its stack is Fivetran, dbt, GitHub, Snowflake and Power BI, and it names Shopify, Amazon, Klaviyo and NetSuite as business platforms (BaubleBar posting, `career-data/jds/061-2026-12-21_baublebar_analytics-engineer.md`). It is privately held and does not disclose revenue; its collegiate line launched in February 2025 with 12 schools, works with 25 now, and its revenue was up more than 50% year to date; direct sales and wholesale are each about half of collegiate sales; it markets through social media and an affiliate network of about 5,000 people ([Glossy, 2026-08-20](https://www.glossy.co/fashion/fashion-brands-college-fandom-baublebar-collegiate/) [opened]).
- **Adtech angle:** BaubleBar is the advertiser in the chain: it pays for ads and must prove they brought profitable orders (inference).
- **Tag: More important** (BaubleBar interview). Reason: employer's own story.

### Gaps for section 1
- No source opened for Confiant's or FreeWheel's pricing model, or for OpenX's fee rate.
- I could not open FreeWheel's April 2026 press releases (Business Wire returned "forbidden"); their dates come from search results only.
- Productsup's founding year and headquarters were not confirmed from a primary page in this pass.

---

## 2. How the business makes money, its main metrics, and how data, AI and support work there

**Takeaway:** an ad slot is sold in an auction that takes a fraction of a second, every company in the chain keeps a fee, and most support and data work is about proving where an impression or a dollar went when two systems disagree.

### 2.1 The programmatic chain, step by step
**Tag: More important.** Reason: touches all 7 employers; the postings at OpenX, Freestar, Confiant and FreeWheel describe parts of it.

1. A person opens a web page, an app or a streaming show that has an ad slot.
2. **Header bidding** code on the page, usually the open-source library **Prebid.js**, asks several SSPs for bids at the same time before the ad server decides. The publisher sets how long to wait, the **timeout**; Prebid's documentation uses `bidderTimeout: 3000` (3,000 milliseconds) as its example, and says bids can sometimes still count even after the timeout ([Prebid.org, setConfig reference](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html) [opened]). Freestar sells a header bidding "wrapper" (a packaged setup of header bidding code and bidders) that publishers can plug their own partners into ([Freestar home page](https://freestar.com/) [opened]); its posting lists Prebid.js among the skills to learn.
3. Each SSP sends an **OpenRTB bid request** (a JSON message describing the slot, the site or app, the device and the privacy signals) to many DSPs. OpenX's CTO claimed in September 2026 that OpenX supports 3 million queries per second; no third party has verified it ([PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]).
4. DSPs bid for their advertisers. In a **first-price auction**, the winner pays its own bid. In a second-price auction, the winner pays just above the second-highest bid. The FTC's 2026 case against Amazon shows why the difference matters: it alleges Amazon said its Sponsored Products auctions were second-price while a hidden surcharge made advertisers pay their own bid about 80% of the time by 2024 ([FTC, 2026-08-31](https://ftc.gov/news-events/news/press-releases/2026/08/ftc-states-sue-amazon-over-secret-ad-surcharge-scheme) [opened]).
5. The publisher's **ad server** compares the bids with direct deals and picks the winner. On websites this is usually Google Ad Manager (its ad server part is called DFP), whose dominance the court ruled illegal in 2025 (section 4.1); in TV and premium video it is often FreeWheel.
6. The ad loads. For video, the response is **VAST** XML that tells the player which file to play and which tracking links to call. Measurement code checks whether it was viewable and whether the traffic looks real.
7. Money flows back: advertiser to agency to DSP to SSP to publisher, each keeping a fee, with monthly reconciliation and invoices. Freestar's data support team exists to explain "why a number is wrong, late, or disputed" along this path (Freestar posting).

### 2.2 Who earns what
**Tag: More important.** Reason: touches all 7; "take rate" and fees come up whenever money is discussed.

- **Take rate** (plain words: the share of the money a middleman keeps) = the platform's fee revenue / the ad spend that passed through it.
- ANA's programmatic benchmark for Q3 2026: transaction costs took **28.5%** of ad spend, up from 23.7% at the end of 2025, the third quarterly rise in a row; DSP "other" costs rose 1 point and SSP fees fell 0.3 points; the figure leaves out agency, ad-serving and managed-service fees, so total middleman costs are higher ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]).
- Only **43.1%** of programmatic spend reached impressions that were measurable, viewable, free of detected fraud and outside made-for-advertising sites in Q3 2026, down from 45.1% in Q2 ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]). The ANA's 2024 study put the share at 43.9% of every dollar entering a DSP ([ANA, 2024-12](https://ana.net/content/show/id/pr-2024-12-programmatic) [search result]).
- DSP fees differ widely: PPC Land reported that Amazon DSP charges roughly 1 to 2% of media spend versus the 12 to 15% typically associated with The Trade Desk ([PPC Land, 2026-05-10](https://ppc.land/trade-desk-beat-q1-estimates-wall-street-downgraded-it-anyway/) [opened]). Treat both numbers as reported, not company-confirmed.
- Illustrative arithmetic (my example, not industry data): an advertiser spends $10.00 per thousand impressions; a DSP keeps 15%, leaving $8.50; an SSP keeps 15% of that, leaving about $7.23 for the publisher.

### 2.3 Where the money is (United States)
**Tag: More important.** Reason: one or two numbers make an answer sound informed at all 7 employers.

From the IAB and PwC report on 2025, released April 16, 2026 ([IAB, 2026-04-16](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/) [opened]; the IAB page does not say "US", but coverage calls it US revenue: [PPC Land](https://ppc.land/us-digital-ad-revenue-hits-294-6b-in-2025-social-and-video-lead-the-surge/) [search result]):
- Total digital ad revenue: **$294.6 billion**, up 13.9%.
- **Programmatic: $162.4 billion**, up 20.5% (a gain of $27.6 billion).
- Social $117.7 billion (up 32.6%); search $114.2 billion (up 11%); display $81.6 billion (up 9.8%); digital video, which includes CTV, $78 billion (up 25.4%); **commerce media** (retail media plus similar networks) $63.4 billion (up 18%); creator advertising $37 billion.

### 2.4 Key ideas in plain words
- **Header bidding and Prebid.** Tag: **More important.** Reason: named in 3 of 7 postings (Freestar, OpenX, Confiant). Header bidding lets many SSPs bid at once before the ad server decides, instead of one after another; Prebid.js is an open-source library for it ([Prebid.org](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html) [opened]). Google Ad Manager and AdX, and Amazon's header bidding service (the postings call it TAM, A9 or APS, for Amazon Publisher Services) are the other big demand sources the Freestar and Confiant postings name.
- **First-price auctions.** Tag: **Less important.** Reason: background for any pricing question; no posting names it. See step 4 above.
- **Deal IDs and curation.** Tag: **Less important.** Reason: OpenX names deal IDs; curation is OpenX's newest product line. A deal ID is a code in the bid request for a pre-agreed package of inventory, often at a set floor price. **Curation** means a company (an SSP, a data firm or an agency) bundles chosen inventory and data into such a deal. OpenX made OpenXSelect, "a curation and supply-side targeting platform", generally available on July 16, 2025, and its own data showed supply-side targeting at 37% of spend in Q4 2025, up from 11% two years earlier ([PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]).
- **Retail media (commerce media).** Tag: **Less important.** Reason: touches BaubleBar (as an advertiser on Amazon) and Productsup (product data). Retailers sell ads on their own sites and apps using their shopper data. US commerce media was $63.4 billion in 2025 ([IAB, 2026-04-16](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/) [opened]); Amazon's ad revenue alone was $19.64 billion in Q3 2026 ([Digiday, 2026-10-30](https://digiday.com/media/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/) [opened]).
- **Connected TV (CTV).** Tag: **More important.** Reason: touches OpenX, FreeWheel and Confiant; OpenX's posting names CTV three times. CTV means streaming video watched on a TV through a smart TV, a streaming stick or a console. In Q3 2026 the average raw CTV CPM in the ANA benchmark was **$20.37**; adjusted for quality (cost per measurable, viewable, valid impression) it was **$32.26**; 24% of CTV spend was not measurable, up from 16.9% ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]).

### 2.5 Main metrics: formula, typical number, source
Each metric carries its own tag in the first column. Where no 2025 or 2026 source gave a typical number, the line says so.

| Metric (plain words) | Formula | Typical number found | Source |
|---|---|---|---|
| Impression: one ad shown once. **More important**: every ad employer counts these | counted by the ad server | not applicable | not applicable |
| CPM: cost per thousand impressions. **More important**: the price unit at all 4 ad-side employers | cost / impressions x 1,000 | CTV raw $20.37, quality-adjusted $32.26 (Q3 2026); ANA's better-performing advertisers averaged $9.12 and weaker ones $6.75 (channel mix not stated in what I read) | [Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened] |
| eCPM: effective CPM, what the seller earned per thousand. **More important**: the revenue measure at Freestar and OpenX | revenue / impressions x 1,000 | none found | gap |
| RPM: revenue per thousand pageviews (page RPM) or sessions (session RPM). **More important**: Freestar's publishers are paid and judged on it | revenue / pageviews (or sessions) x 1,000 | none found; Freestar case studies report RPM changes (for example a 123% session RPM rise) rather than levels | [Freestar home page](https://freestar.com/) [opened] |
| Fill rate: share of ad requests that got an ad. **More important**: a common sell-side ticket | filled impressions / ad requests | none found | gap |
| Bid rate: share of bid requests that got a bid. **Less important**: mostly exchange work at OpenX | bids / bid requests | none found | gap |
| Win rate: share of bids that won. **Less important**: OpenX and FreeWheel's Buyer Cloud | wins / bids | none found | gap |
| Bid request volume. **Less important**: scale talk at OpenX and FreeWheel | requests per second (QPS) | OpenX claims 3 million QPS (unverified); FreeWheel's buying data platform handles "billions of ad events daily" | [PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]; FreeWheel posting |
| Timeout rate and latency. **More important**: header bidding at Freestar, OpenX and Confiant | late bids / bids requested; milliseconds | Prebid's example timeout is 3,000 ms; IAB Tech Lab claims its agentic framework cuts bid round-trip latency by up to 80% | [Prebid.org](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html) [opened]; [MediaPost, 2025-11](https://www.mediapost.com/publications/article/410696/iab-tech-lab-releases-first-framework-for-agentic.html) [search result] |
| Viewability: share of measured ads that could be seen. **Less important**: no posting names it | viewable / measurable impressions | standard: 50% of pixels for 1 second (display), 30% for ads over 242,000 pixels, 50% for 2 seconds (video); 2025 global rates: display 67.9%, video 79.7% | [Google Ad Manager Help](https://support.google.com/admanager/answer/4524488) [opened]; [IAS, 2026-07-09](https://integralads.com/news/ias-21st-media-quality-report/) [opened] |
| Invalid traffic (IVT): impressions not from a real, interested person, such as bots. **Less important**: no posting names it; matters at Confiant and OpenX | invalid / total impressions | 10.9% for campaigns with no fraud protection (2024 data); under 1% in TAG-certified channels (2024 studies) | [IAS 20th report](https://integralads.com/news/media-quality-report-20th-edition/) [search result]; [TAG US study](https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html) [search result] |
| Made-for-advertising (MFA) rate: low-quality sites built to farm ad money. **Can skip**: no posting names it | MFA / total impressions | mobile web display MFA rate is 4 times desktop (about 2.0% versus 0.5%) | [IAS, 2026-07-09](https://integralads.com/news/ias-21st-media-quality-report/) [opened]; [Digital Applied, 2026-07-10](https://www.digitalapplied.com/blog/ias-media-quality-report-2026-mfa-viewability-benchmarks) [search result] |
| Malvertising rate. **More important** for Confiant, **Can skip** elsewhere | bad / total impressions | 1 in 133 premium impressions was dangerous or highly disruptive in 2025 (about 0.75%) | [Confiant MAQ Index 2026](https://confiant.com/maqindex) [opened] |
| Click-through rate (CTR). **Less important**: advertiser side only (BaubleBar, Bold Orange) | clicks / impressions | none found | gap |
| ROAS: return on ad spend. **More important** for BaubleBar and Bold Orange, **Can skip** elsewhere | revenue credited to ads / ad spend | none found; Amazon claims up to 67% higher long-term ROAS for its AI "Full-Funnel Campaigns" in beta (vendor claim) | [Digiday, 2026-10-30](https://digiday.com/media/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/) [opened] |
| Take rate. **Less important**: business-model talk; no posting names it | platform fees / spend through it | total transaction costs 28.5% of programmatic spend (Q3 2026) | [Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened] |
| Discrepancy. **More important**: named in 4 of 7 postings | (count A minus count B) / count A | none found for an accepted threshold | gap |

### 2.6 How data, AI and support work there

- **Log-level data.** Tag: **More important.** Reason: FreeWheel and OpenX name logs; Freestar traces "raw feeds" through pipelines. Log-level data means one row per event (bid request, bid, win, impression, click) instead of daily totals. FreeWheel's buying data platform delivers "real-time and batch logs" to customers using Kafka or Kinesis and Spark or Flink (FreeWheel posting); OpenX wants log analysis and Google Cloud's BigQuery and Logs Explorer (OpenX posting); Freestar traces revenue through Airflow and Dataflow into BigQuery, with "join grain and fan-out" named as SQL skills (Freestar posting).
- **Reporting discrepancies and how support finds the cause.** Tag: **More important.** Reason: named in 4 of 7 postings (Freestar, OpenX, Confiant, BaubleBar). The checklist below is inference from how these systems count, not a single source; work through it in order:
  1. Same time zone and date range on both sides (one system may cut the day at UTC midnight, the other at Eastern time).
  2. Same grain and filters: the same ad unit, deal ID, creative, country and device, at hourly level.
  3. Same counting point: an ad server may count when the ad is served or starts to render, while a buyer may count only after the creative loads, only viewable impressions, or only after removing invalid traffic.
  4. Losses in between: timeouts, slow pages, ad blockers, video player errors and creatives that never load.
  5. Data pipeline problems: late or missing log files, failed jobs, duplicate loads, joins that multiply rows ("fan-out").
  6. Money problems: currency conversion, gross versus net of fees, and month-end adjustments.
  7. Then pull the log rows for one hour, match them on a shared ID, and report what is confirmed and what is not. Freestar's posting asks for exactly that: "say what is confirmed and what is not."
- **Ad ops tickets.** Tag: **More important.** Reason: 3 postings name ticket queues (Freestar: Zendesk and Jira; OpenX: Salesforce, Jira, Confluence; Productsup: Jira or Zendesk). Typical tickets (inference): fill rate or revenue dropped, one bidder is timing out, a deal ID is not delivering, a bad ad redirects users, a partner's report does not match ours.
- **Creative blocking and ad quality.** Tag: **More important** for Confiant and OpenX; **Can skip** elsewhere. Reason: 2 postings. Confiant's support engineers "review reported creatives and make blocking decisions" and resolve "false-positive, and false-negative disputes"; OpenX lists "ad quality" as required knowledge (Confiant and OpenX postings).
- **Fraud and malvertising detection.** Tag: **More important** for Confiant; **Less important** elsewhere. Reason: Confiant's posting is built on it. The threats it names: forced redirects (an ad sends the user to another page without a click), scareware (fake virus warnings), malware, scams, and cloaking (an ad that shows a clean version to scanners and a bad one to real users); the work uses ad traces, DevTools and HAR network captures, and regular expressions for blocklists (Confiant posting). In 2025 Confiant saw forced redirects using stolen Adobe and Google creatives hijack 59 million sessions, and the highest platform "security rate" was 300 times the lowest, so platforms differ hugely ([Confiant MAQ Index 2026](https://confiant.com/maqindex) [opened]). Google says Gemini-based review stopped over 99% of policy-violating ads before they ran in 2025 ([Google, 2026-04-16](https://blog.google/products/ads-commerce/2025-ads-safety-report/) [opened]).
- **Feed errors (Productsup).** Tag: **More important** for Productsup; **Can skip** elsewhere. Reason: 1 posting, but it is that job. A product feed is a file or API stream with one row per product. Google Merchant Center requires `id`, `title`, `description`, `link`, `image_link`, `availability` and `price`, plus `brand`, `gtin` (the barcode number) or `mpn` (the maker's part number) depending on the product; price and availability must match the landing page, checkout and structured data; US and Canadian prices exclude tax; GTINs must be valid under GS1 rules with no dashes or spaces; placeholder brands like "N/A" are not allowed; a 500 by 500 pixel minimum image size is enforced from January 31, 2027; AI-generated images must keep their AI metadata ([Google Merchant Center Help, product data specification](https://support.google.com/merchants/answer/7052112) [opened]). Common causes (inference): wrong field mapping, an XSLT rule that drops a field, prices updated on the site faster than the feed, bad characters or encoding, and channel-specific category lists. Productsup's 2026 release notes mention a new OpenAI product feed export sent over SFTP (January), Shopify sync with webhooks (June), and Amazon offer management for resellers (August) ([Productsup Help Center, January 2026 release notes](https://help.productsup.com/docs/help-center/release-notes/january-2026-release-notes) [search result]).
- **Advertiser-side analytics (BaubleBar, Bold Orange).** Tag: **More important** for those two. Reason: 2 postings. Ad platforms each credit themselves with sales, so the analytics engineer ties ad spend to orders in the warehouse (Shopify, NetSuite) and keeps one definition of ROAS (inference). BaubleBar's posting asks for "consistent definitions and calculations for key business metrics"; Bold Orange's asks for Snowflake integrations with Salesforce, Adobe, HubSpot and Braze.
- **AI in the daily work.** Tag: **More important.** Reason: 5 of 7 postings ask for AI skills in the job itself. Freestar requires "working fluently with Claude Code or a similar AI coding tool" and "the habit of checking its output before sharing any number"; OpenX wants prompting skill that will "never deliver AI slop" to code or customers; Confiant lists "Experience debugging with Claude"; BaubleBar wants models described well enough for Snowflake Cortex AI; Bold Orange builds RAG apps on Snowflake Cortex but bans AI help during its interviews (those postings).

### 2.7 What the seven postings name (evidence for the tags)
Count = how many of the 7 saved postings name the term (word-boundary search of `career-data/jds/`, 2026-12-23).

- SQL: 6 (all but Productsup)
- AI tools in the job: 5 (Freestar, OpenX, Confiant, BaubleBar, Bold Orange)
- Reporting discrepancies or reconciliation: 4 (Freestar, OpenX, Confiant, BaubleBar)
- DSP or demand-side platform: 4 (FreeWheel, Freestar, OpenX, Confiant)
- BigQuery: 4 (Freestar, OpenX, BaubleBar, Bold Orange)
- SSP: 3; header bidding or Prebid: 3; programmatic: 3 (OpenX, Confiant and Freestar or FreeWheel)
- Ticket tools (Zendesk, Jira, Salesforce, Confluence): 3; dbt: 3
- Google Ad Manager or AdX: 2; Amazon TAM, A9 or APS: 2; VAST: 2; browser DevTools or HAR or Charles proxy: 2; JavaScript debugging: 2; logs: 2; Airflow: 2; Snowflake and Cortex: 2; streaming (Kafka, Kinesis, Spark, Flink): 2
- Named once: OpenRTB and RTB basics, deal IDs, CTV, ad quality (OpenX); malvertising, redirects, wrappers, in-app SDKs (Confiant); revenue share and payouts (Freestar); XSLT, mappings, channel setups (Productsup); Salesforce, Adobe, HubSpot, Braze (Bold Orange); Shopify, Klaviyo, NetSuite (BaubleBar)
- **Named by none of the 7:** ads.txt, sellers.json, CPM, eCPM, RPM, viewability, invalid traffic, fraud, OM SDK, MRC, TAG, TCF, GPP, GPC, GDPR, CCPA, COPPA, cookies, Privacy Sandbox.

Inference: the postings test the workflow (SQL, tracing numbers, debugging, tickets). The standards and laws are what makes an answer to "What do you know about our industry?" sound informed, so learn them at the level of one or two sentences each.

### Gaps for section 2
- No 2025 or 2026 source opened for typical eCPM, RPM, fill rate, bid rate, win rate or CTR levels, or for an accepted discrepancy threshold (the "under 10%" figure people quote was not verified).
  (Review 2026-12-23: no industry-wide threshold, but Google Ad Manager Help expects under 20% for third-party creatives and under 2% for Campaign Manager 360 tags; https://support.google.com/admanager/answer/6160380.)
- The IVT and TAG figures are from 2024 studies; no 2026 TAG benchmark was found.

---

## 3. Rules and standards, with status in December 2026

Each item: what it is, who it applies to, what it means for a support or data person, status, tag.

### 3.1 IAB Tech Lab OpenRTB 2.6 (and 3.0)
- **What:** the shared format for the bid request an SSP sends and the bid response a DSP returns, written in JSON.
- **Who:** SSPs, exchanges, DSPs, and server-side header bidding.
- **For you:** you read bid requests and responses in logs to answer "why did this DSP not bid?" (a missing field, a wrong privacy signal, a bad supply chain object, a timeout).
- **Status:** 2.6 is current. IAB Tech Lab now raises the version number only for breaking changes and ships other changes as dated releases named 2.6-YYYYMM ([IAB Tech Lab GitHub, OpenRTB 2.x](https://github.com/InteractiveAdvertisingBureau/openrtb2.x) [opened]). The latest is 2.6-202611, published November 18, 2026, the first to carry SupplyChain 1.1 ([PPC Land, 2026-11-19](https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/) [opened]). OpenRTB 3.0, a rebuild that was not backward compatible, was not widely adopted; an April 2026 IAB Spain guide said most platforms still run 2.5 or 2.6, and IAB Tech Lab's January 2026 agentic roadmap promised mappings of OpenRTB to Protocol Buffers and gRPC rather than a replacement ([PPC Land, OpenRTB explainer](https://ppc.land/openrtb/) [search result]).
- **Tag: More important.** Reason: touches OpenX, Freestar, Confiant and FreeWheel; OpenX's posting names RTB and OpenRTB.

### 3.2 ads.txt and app-ads.txt
- **What:** a public text file a publisher posts on its website (ads.txt), or an app or CTV developer posts on its developer site (app-ads.txt), listing which ad systems and account IDs are allowed to sell its ad space. Version 1.1 added OWNERDOMAIN and MANAGERDOMAIN values so buyers can see who owns and who manages the inventory ([PR Newswire, IAB Tech Lab](https://prnewswire.com/news-releases/iab-tech-lab-adstxt-values-to-help-buyers-determine-the-owner-and-manager-of-inventory-301524355.html) [search result]).
- **Who:** publishers, app and CTV developers, SSPs, resellers, DSPs.
- **For you (inference):** when one buyer stops bidding on one site, a missing or wrong ads.txt line (wrong seller ID, or DIRECT versus RESELLER) is an early thing to check.
- **Status:** no change to the file format found for 2025 or 2026. IAB Tech Lab plans ads.txt, app-ads.txt and sellers.json updates for SupplyChain 1.1, with public comment "early next year", meaning 2027 ([PPC Land, 2026-11-19](https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/) [opened]).
- **Tag: More important.** Reason: named by none of the 7 postings, but it touches the daily work of the 3 sell-side employers (OpenX, Freestar, FreeWheel) and Confiant's supply-chain tracing.

### 3.3 sellers.json and the SupplyChain object
- **What:** sellers.json is a file each SSP or exchange posts listing the sellers it pays, with their seller IDs; the SupplyChain object (schain) inside the bid request lists each company the request passed through. IAB Tech Lab released the two together ([MarTech](https://martech.org/iab-tech-lab-releases-new-specs-for-ad-seller-transparency-sellers-json-and-supplychain-object) [search result]); Google Ad Manager passes the object in its bid requests ([Google Ad Manager Help, bid transparency with the SupplyChain object](https://support.google.com/admanager/answer/10368261) [search result]).
- **Who:** SSPs, exchanges, resellers, DSPs.
- **For you:** buyers check each schain node against sellers.json and ads.txt; a support ticket may be a missing node or a seller ID that does not match.
- **Status:** SupplyChain 1.1 was proposed on June 23, 2026 (comments to August 21, 2026) and released in OpenRTB 2.6-202611 on November 18, 2026. Version 1.0 listed only companies in the payment flow; 1.1 lists every company that "took custody of a bid request", marks non-payment companies with hp=0, and gives the `complete` flag three values. Rules for checking hp=0 nodes against sellers.json and ads.txt are not written yet ([PPC Land, 2026-11-19](https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/) [opened]). Conflict: a search summary of other coverage said ads.txt entries are not required and sellers.json entries only recommended for those nodes; the article I opened says the rules are still to come.
- **Tag: Less important.** Reason: touches OpenX, Freestar and FreeWheel; no posting names it; the November 2026 change is a good talking point at OpenX.

### 3.4 VAST 4.x and VMAP
- **What:** VAST (Video Ad Serving Template) is the XML response that tells a video player which ad file to play and which tracking links to call at start, quartiles and completion. VMAP (Video Multiple Ad Playlist) is a companion XML file that tells the player where ad breaks go (before, during or after the show).
- **Who:** video publishers, CTV apps, video ad servers (FreeWheel), SSPs (OpenX), DSPs, and security and verification vendors (Confiant).
- **For you (inference):** video tickets mean reading VAST: wrapper chains that point to other VAST files, media files the device cannot play, missing tracking events, and timeouts. These often explain why the ad server and the buyer count different impressions.
- **Status:** VAST 4.3 dates from the end of 2022 ([Digital TV News, 2022](https://www.digitaltvnews.net/?p=38761) [search result]). PPC Land reports a VAST 4.4 dated July 17, 2026 and a schema-only 4.4.1 on December 17, 2026 that lets interactive (SIMID) creative code sit inside the VAST response; a May 2026 guide said 4.4 was not yet published, and I could not confirm 4.4 on IAB Tech Lab's own pages ([PPC Land](https://ppc.land/iab-tech-labs-vast-4-4-1-puts-interactive-ad-code-inside-the-video-tag/) [search result]). IAB Tech Lab released standards for six CTV ad formats on December 11, 2025 (same source). Amazon DSP added VAST 4.0 to 4.3 support on third-party publisher inventory on September 2, 2026 ([Amazon Ads](https://advertising.amazon.com/resources/whats-new/serve-video-ads-with-vast-4-on-third-party-supply) [search result]). VMAP: no 2025 or 2026 change found.
- **Tag: More important.** Reason: touches OpenX, Confiant and FreeWheel; named in 2 postings (OpenX, Confiant).

### 3.5 Open Measurement SDK (OM SDK)
- **What:** an IAB Tech Lab software kit that apps and video players build in once so that many verification vendors can measure viewability and fraud through it, instead of each vendor needing its own code.
- **Who:** app and CTV developers, ad SDKs, measurement vendors.
- **For you (inference):** "not measurable" impressions in apps or CTV often trace to a missing or old OM SDK. In Q3 2026, 24% of CTV spend in the ANA benchmark was unmeasurable ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]).
- **Status:** no 2025 or 2026 change confirmed; one possible June 2025 change is listed under Gaps for section 3.
- **Tag: Less important.** Reason: touches OpenX, Confiant and FreeWheel; no posting names it.

### 3.6 MRC accreditation
- **What:** the Media Rating Council is a non-profit industry self-regulatory body, set up in 1963 at the request of the US Congress, that audits and accredits media measurement products and data sources ([MRC home page](https://mediaratingcouncil.org/) [opened]).
- **Who:** measurement and verification vendors, ad servers' counting, TV and CTV measurement.
- **For you (inference):** "MRC-accredited" means an auditor checked how a number is counted; in a dispute between two counts, the accredited one usually carries more weight. The viewability rules in the metrics table are the industry standard Google cites ([Google Ad Manager Help](https://support.google.com/admanager/answer/4524488) [opened]).
- **Status:** active; on July 8, 2026 MRC published guidance on applying existing standards to AI use in media measurement, and it posts quarterly accreditation updates (latest October 16, 2026) ([MRC home page](https://mediaratingcouncil.org/) [opened]).
- **Tag: Less important.** Reason: background for viewability and fraud numbers at all ad employers; no posting names it.

### 3.7 TAG certification
- **What:** the Trustworthy Accountability Group runs industry certification programs; certified companies follow its anti-fraud rules, and TAG studies compare fraud in "TAG Certified Channels" with the rest of the market.
- **Who:** SSPs, DSPs, publishers, agencies, intermediaries.
- **For you:** buyers may require certified partners; the studies give a benchmark: IVT stayed under 1% in TAG-certified channels for a fourth straight year in the US and a sixth in Europe (2024 studies) ([TAG US study](https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html) [search result]; [TAG European study](https://prnewswire.com/news-releases/european-ad-fraud-study-shows-62-ivt-reduction-in-channels-with-tough-anti-fraud-standards-302176235.html) [search result]).
- **Status:** no 2025 or 2026 TAG benchmark found; other TAG programs not re-checked.
- **Tag: Less important.** Reason: touches Confiant and OpenX most; no posting names it.

### 3.8 IAB Europe Transparency and Consent Framework (TCF) v2.2, v2.3 and v2.4
- **What:** Europe's industry system for consent under GDPR: the consent pop-up (a consent management platform, or CMP) stores the user's choices in a coded "TC string" that travels with each ad request, so vendors know what they may do with the data.
- **Who:** publishers, CMPs and ad tech vendors serving users in the EU and EEA.
- **For you (inference):** an invalid or missing TC string can make vendors skip a European request, which shows up as lower bid rates or revenue for EU traffic.
- **Status:** v2.3 was released on June 19, 2025, made the "disclosedVendors" segment mandatory, and its transition ended on February 28, 2026; strings created after that without the segment are invalid, while strings created before that date without it stay valid ([IAB Europe, 2025-12-15](https://iabeurope.eu/all-you-need-to-know-about-the-transition-to-tcf-v2-3/) [opened]). Google Ad Manager applied the same February 28, 2026 deadline ([Google Ad Manager Help](https://support.google.com/admanager/answer/9805023) [search result]). Next, IAB Europe published TCF Specifications v2.4 (with Policies v5.0.b) on July 23, 2026; CMPs had to implement the new disclosures by October 23, 2026 on the web and must do so by February 23, 2027 in apps and CTV; changes include a standard explanation text for "Features", illustrations, and a new name for Special Feature 2 ([IAB Europe letter, 2026-07-16](https://iabeurope.eu/wp-content/uploads/TCF_V-CMP_comms_TCFpoliciesV5.0.bAndSpecificationsV2.4ConfirmationOf-theTimeline_160726_IABEurope.pdf) [opened]).
- **Tag: Less important.** Reason: European traffic at OpenX, Freestar and Confiant; no posting names it; these are US roles.

### 3.9 IAB Global Privacy Platform (GPP) and US state privacy strings
- **What:** one IAB Tech Lab string format that carries a user's privacy choices for many places at once (a US National section, state sections, and others) through the ad chain. IAB Tech Lab's late-2025 materials call it the "Global Privacy Protocol" ([TV Technology, 2025-10-23](https://www.tvtechnology.com/news/iab-tech-lab-expands-global-privacy-frameworks-with-gpp-updates-and-ddrf-v2-release) [opened]).
- **Who:** US publishers, CMPs, SSPs and DSPs.
- **For you (inference):** check that the GPP string and its section IDs are present and right for the user's state; parse it in logs to explain revenue changes after opt-outs.
- **Status:** the H2 2025 update added sections for Maryland (law effective October 1, 2025), Indiana, Kentucky and Rhode Island (effective January 1, 2026), and moved GPP to two updates a year from 2026 ([TV Technology, 2025-10-23](https://www.tvtechnology.com/news/iab-tech-lab-expands-global-privacy-frameworks-with-gpp-updates-and-ddrf-v2-release) [opened]). A vendor reports sections for 20 state laws plus US National, an August 2026 proposal to simplify the US National section, and that Google Ad Manager reads only some sections ([Usercentrics](https://usercentrics.com/us/knowledge-hub/iab-gpp-global-privacy-protocol/) [search result]; not confirmed with IAB Tech Lab).
- **Tag: Less important.** Reason: every US ad employer passes it; no posting names it.

### 3.10 Global Privacy Control (GPC)
- **What:** a browser or extension setting that tells every website "do not sell or share my data" ([GPC](https://globalprivacycontrol.org/) [opened]).
- **Who:** websites and ad tech serving people in states that must honor such signals; the GPC site names the CCPA as requiring it ([GPC](https://globalprivacycontrol.org/) [opened]).
- **For you (inference):** a request with GPC on should be treated as an opt-out, usually by setting it in the GPP string.
- **Status:** an official W3C Privacy Working Group work item since November 2024; on by default in Brave and DuckDuckGo, a setting in Firefox ([GPC](https://globalprivacycontrol.org/) [opened]). Oklahoma's 2026 law does not require honoring opt-out signals ([Benesch](https://www.beneschlaw.com/insight/the-privacy-patchwork-grows-alabama-louisiana-oklahoma-and-vermont-join-the-compliance-landscape/) [search result]).
- **Tag: Less important.** Reason: all ad employers; no posting names it.

### 3.11 US state privacy laws
- **What:** state laws that let people see, delete and opt out of the sale of their data and of targeted ads.
- **Who:** businesses above each state's size thresholds, including ad tech that receives personal data.
- **For you (inference):** opt-outs must flow through GPP and GPC handling; reports by state may move when a law starts.
- **Status:** Indiana, Kentucky and Rhode Island took effect on January 1, 2026; at the start of 2026, 20 states had comprehensive laws counting Florida's narrow one ([MultiState, 2026-02-04](https://multistate.us/insider/2026/2/4/all-of-the-comprehensive-privacy-laws-that-take-effect-in-2026) [opened]), or 19 without it ([Bloomberg Government](https://news.bgov.com/us-law-week/indiana-kentucky-and-rhode-island-enforce-new-privacy-laws) [search result]). Four more states enacted laws in 2026: Oklahoma (signed March 20, 2026, effective January 1, 2027), Alabama (signed in mid-April 2026, effective May 1, 2027), Louisiana (signed May 29, 2026, effective January 1, 2027) and Vermont (effective January 1, 2028 in most sources) ([Benesch](https://www.beneschlaw.com/insight/the-privacy-patchwork-grows-alabama-louisiana-oklahoma-and-vermont-join-the-compliance-landscape/) [search result]; [Concord, 2026-06-30](https://www.concord.tech/blog/concord-privacy-news-6-30-26) [search result]). MultiState counted 24 in October 2026, "depending on whether Florida's law, which applies to a narrow set of businesses, is included" ([MultiState, 2026-10-28](https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws) [opened]); inference: the February count of 20 with Florida plus the four 2026 laws gives 24 with Florida, 23 without. **In force at the end of 2026: 19, or 20 with Florida** (inference: none of the 2026 laws starts before 2027). Several older laws were amended in 2026, for example Oregon's ban on selling personal data of consumers known to be under 16 (January 1, 2026) ([MultiState, 2026-02-04](https://multistate.us/insider/2026/2/4/all-of-the-comprehensive-privacy-laws-that-take-effect-in-2026) [opened]).
- **Tag: Less important.** Reason: all ad employers; no posting names it; know the count and the January 1, 2026 trio.

### 3.12 California CCPA regulations on automated decision-making, risk assessments and cybersecurity audits
- **What:** California Privacy Protection Agency (CPPA) rules adding duties for automated decision-making technology (ADMT, software that makes significant decisions about people), privacy risk assessments, and yearly cybersecurity audits.
- **Who:** businesses covered by the CCPA.
- **For you (inference):** mostly legal and security work; data teams may be asked to document data flows for risk assessments.
- **Status:** the CPPA announced the approval by California's Office of Administrative Law on September 23, 2025; the rules took effect January 1, 2026; ADMT duties apply from January 1, 2027 ([Foley, 2025-09-23](https://www.foley.com/insights/publications/2025/09/updated-ccpa-regulations-approved-by-california-office-of-administrative-law/) [opened]). Risk assessments: needed before any new covered processing from 2026, by December 31, 2027 for existing processing, with first summaries due April 1, 2028; cybersecurity audits due April 1, 2028 (revenue over $100 million), April 1, 2029 ($50 million to $100 million) and April 1, 2030 (under $50 million) ([Loeb & Loeb, 2025-12](https://www.loeb.com/en/insights/publications/2025/12/california-privacy-regulations-requiring-cybersecurity-audits-and-risk-assessments-what-to-know) [opened]). Conflict: Foley's summary gives April 1, 2027 for the middle tier; check the CPPA text if it matters.
- **Tag: Can skip.** Reason: no posting names it, and the first deadlines fall in 2027 and 2028.

### 3.13 COPPA Rule amendments
- **What:** the FTC's rule for websites and apps aimed at children under 13: they need verifiable parental consent before collecting a child's personal data.
- **Who:** child-directed publishers and apps, and ad tech that receives their data.
- **For you (inference):** child-directed traffic must not get personalized ads without consent, so it has to be flagged correctly in requests.
- **Status:** amendments published April 22, 2025, effective June 23, 2025, compliance required by April 22, 2026 ([Federal Register, 2025-04-22](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) [search result]; [Toy Association, 2026](https://www.toyassociation.org/PressRoom2/News/2026-News/updated-coppa-rule-requirements-take-effect-april-22.aspx) [search result]). A key change is separate parental consent before sharing children's data with third parties for targeted advertising; on February 25, 2026 the FTC issued a policy statement easing enforcement when general-audience services collect data only to verify age (search results, including [Davis Polk](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect); the summary did not say which page each point came from).
- **Tag: Less important.** Reason: touches OpenX, Confiant and FreeWheel; no posting names it.

### 3.14 GDPR and the EU Digital Services Act (DSA) rules on ads
- **What:** GDPR requires a legal basis, often consent, to use personal data for ad targeting. The DSA adds platform duties: label ads and show who placed them and why; no targeted ads to children; no ads based on sensitive data such as religion or sexual orientation; very large platforms must keep a public ad repository ([European Commission, DSA package](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package) [opened]).
- **Who:** GDPR: anyone using EU residents' data. DSA: online platforms, with extra duties for very large ones.
- **For you (inference):** at an exchange, GDPR shows up as TCF strings in your logs; DSA duties fall mostly on big platforms.
- **Status:** the first DSA fine: the Commission fined X 120 million euros on December 5, 2025, partly because its ad repository lacked ad content, topics and payer details ([European Commission, 2025-12-05](https://digital-strategy.ec.europa.eu/en/news/commission-fines-x-eu120-million-under-digital-services-act) [search result]).
- **Tag: Less important.** Reason: European traffic only; no posting names it.

### 3.15 Google's Privacy Sandbox (retired) and Chrome's third-party cookies (kept)
- **What:** Privacy Sandbox was Google's set of Chrome and Android tools (Topics, Protected Audience, Attribution Reporting and others) meant to replace third-party cookies, the small files that let ad tech recognize a browser across sites.
- **Who:** all web ad tech.
- **For you:** cookie-based identity and cookie syncing still work in Chrome; do not describe a coming "cookieless Chrome" in an interview.
- **Status:** on October 17, 2025 Google said it would retire the Attribution Reporting API, IP Protection, On-Device Personalization, Private Aggregation (with Shared Storage), Protected Audience, Protected App Signals, Related Website Sets, SelectURL, SDK Runtime and Topics, keep CHIPS, FedCM and Private State Tokens, and "maintain our current approach to offering users third-party cookie choice in Chrome" ([Google Privacy Sandbox blog, 2025-10-17](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) [opened]). In April 2025 Google had dropped its plan for a new standalone cookie prompt ([The Register, 2025-04-22](https://www.theregister.com/2025/04/22/google_privacy_sandbox/) [search result]).
- **Tag: More important.** Reason: touches every ad employer here; it is the most common "what changed" talking point.

### 3.16 Apple App Tracking Transparency (ATT)
- **What:** Apple's iPhone and iPad prompt that asks whether an app may track the user across other companies' apps and websites.
- **Who:** iOS app developers, in-app ad SDKs, mobile measurement firms, advertisers.
- **For you (inference):** fewer trackable iOS users means weaker targeting and attribution, which shows up in in-app prices and in ROAS reports.
- **Status:** France's competition authority fined Apple 150 million euros over ATT on March 31, 2025 ([Fortune, 2025-03-31](https://fortune.com/europe/2025/03/31/france-fines-apple-162-million-over-privacy-tool-att-software/) [search result]); Italy's AGCM fined Apple 98.6 million euros on December 22, 2025, and Apple said it would appeal ([MacRumors, 2025-12-22](https://www.macrumors.com/2025/12/22/italy-fines-apple-over-app-tracking-transparency/) [search result]); Germany's competition authority was testing Apple's proposed prompt changes in December 2025, and Apple has warned it may stop offering ATT in the EU (same search results). No 2026 decision found.
- **Tag: Less important.** Reason: in-app work at OpenX and Confiant and measurement at BaubleBar; no posting names it.

### 3.17 Extra for Productsup: Google Merchant Center product data specification
- See the feed errors item in section 2.6 for the rules ([Google Merchant Center Help](https://support.google.com/merchants/answer/7052112) [opened]).
- **Tag: More important** for Productsup only. Reason: the Delivery Consultant's tickets are channel rules like these.

### Gaps for section 3
- OM SDK: one search summary said IAB Tech Lab added UniversalAdId (a code that identifies one creative across systems) to the OM SDK in June 2025, so impressions can be matched to creatives. I could not tie that to a specific page, so treat it as unconfirmed.
- The plain-word definitions of VMAP, OM SDK and TAG certification are from general knowledge of these long-standing standards, not from a page opened in this pass.
- Not re-verified in this pass: TCF v2.2's release date; the exact ads.txt line fields; OpenRTB field names beyond `source.schain`; the COPPA flag in OpenRTB; VMAP's current version; the DSA's application dates; California's "Opt Me Out Act" for browser opt-out signals and which other states require honoring GPC; TAG's other seals.
- VAST 4.4 and 4.4.1 rest on one trade publication.
  (Review 2026-12-23: IAB Tech Lab's own release notes confirm VAST 4.4 published July 17, 2026 and the 4.4.1 schema on December 17, 2026, with responses still declaring 4.4; https://github.com/InteractiveAdvertisingBureau/VAST/blob/v4.4.1/VAST_4.x_release_notes.md.)

---

## 4. What changed in 2025 and 2026, with exact dates

**Takeaway:** Google lost the US ad tech case on liability but kept AdX; the EU fined it; Chrome kept cookies; privacy moved to state laws and consent strings; Amazon gained on The Trade Desk; and AI started to change buying, safety review and how much traffic publishers get.

### 4.1 Google ad tech antitrust
- **April 17, 2025: US liability ruling.** Judge Leonie Brinkema (Eastern District of Virginia) found Google liable for "willfully acquiring and maintaining monopoly power" in publisher ad servers and ad exchanges; the government "failed to show" that Google's advertiser tools or its DoubleClick and AdMeld purchases were anticompetitive ([The Star (Reuters), 2025-04-18](https://www.thestar.com.my/tech/tech-news/2025/04/18/google-to-appeal-against-part-of-us-court039s-decision-in-monopoly-case) [opened]; it dates the ruling to "Thursday", April 17). Conflict: the summary of AdExchanger's timeline that I read put the liability ruling in 2024; Reuters and TechCrunch put it in April 2025, which these notes use. The court had found Google illegally tied DFP (its publisher ad server) to AdX and used "first look", "last look" and unified pricing rules ([AdExchanger, 2026-09-16](https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/) [opened]). **Tag: More important.** Reason: touches OpenX, Freestar, FreeWheel and Confiant; the biggest structural event in the industry.
- **September 2, 2026: remedies decision.** No breakup: Google keeps AdX ([TechCrunch, 2026-09-02](https://techcrunch.com/2026/09/02/google-spared-from-ad-business-breakup-but-judge-orders-changes-to-how-it-operates/) [opened]). The full opinion was unsealed in mid-September (the DOJ's release is dated September 16; outlets give September 15 to 17). Google must build integrations between AdX and Prebid and between DFP and Prebid; AdX must send real-time bids to rival publisher ad servers on terms "functionally equivalent" to DFP; Google must publish how DFP picks a winner and share real-time bid data, including wins and losses, with publishers; Google's advertiser tool (AdWords, now Google Ads) may not bid preferentially into AdX or directly into DFP; the rules apply worldwide; a court-appointed monitor and technical committee oversee Google for six years. Rejected: selling AdX, open-sourcing DFP's auction logic, a 15-year term, and limits on DV360 (Google's DSP). Proposed final judgments were due October 2, 2026, and the order takes effect 60 days after the judge signs it; Google is expected to appeal ([AdExchanger, 2026-09-16](https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/) [opened]; [US Department of Justice, 2026-09-16](https://www.justice.gov/opa/pr/department-justice-again-wins-substantial-relief-against-google) [opened]). **Tag: More important.** Reason: Prebid interoperability directly helps header bidding companies such as Freestar and SSPs such as OpenX.
- **August 4, 2025: OpenX sued Google** in the same court as a follow-on to the government case, seeking treble damages; it alleges, among other things, that a Google program cut DV360 spending on the OpenX exchange, and says Google's conduct forced it to close its own ad server in 2019 ([PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]; [Adweek, 2025-08](https://www.adweek.com/media/adtech-firm-openx-google-lawsuit-rigging-ad-auctions/) [search result]). No later ruling was reported. **Tag: More important** for OpenX. Reason: the employer's own lawsuit; be neutral about it in an interview.
- **September 5, 2025: EU fine.** The European Commission fined Google 2.95 billion euros (about $3.5 billion) for favoring AdX in its publisher ad server and its buying tools, gave it 60 days to propose fixes, and said a sale of part of the business may be needed; Google said it would appeal ([Axios, 2025-09-05](https://www.axios.com/2025/09/05/google-eu-fine-ad-tech-antitrust) [search result]; [Law Society Gazette Ireland, 2025-09](https://www.lawsociety.ie/gazette/top-stories/2025/september/eu-fines-google-2.95-billion-for-ad-breaches) [search result]). **Tag: Less important.** Reason: same story as the US case, EU side.
  (Review 2026-12-23: confirmed by Euronews, 2025-09-05, https://www.euronews.com/2025/09/05/eu-commission-hits-google-with-hefty-295-billion-fine; Alphabet's 10-Q for Q3 2026 rounds the fine to 3.0 billion euros and says Google appealed in November 2025, still pending; https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm.)

### 4.2 Cookies, privacy and children
- **April 2025 and October 17, 2025: Chrome keeps third-party cookies; Privacy Sandbox retired.** See 3.15. **Tag: More important.**
  (Review 2026-12-23: on October 17, 2025 Google said it would retire the tools and phase them out through Chrome's process, so "announced the retirement" is the accurate wording; the cookie decision was posted April 22, 2025, https://privacysandbox.google.com/blog/privacy-sandbox-next-steps.)
- **June 19, 2025, February 28, 2026, July 23, 2026 and October 23, 2026: TCF v2.3 release, v2.3 deadline, v2.4 publication, v2.4 web deadline.** See 3.8. **Tag: Can skip.** Reason: EU detail; no posting names it.
- **January 1, 2026: Indiana, Kentucky and Rhode Island privacy laws and California's new CCPA rules took effect; 2026 brought four new state laws that start in 2027 and 2028.** See 3.11 and 3.12. **Tag: Less important.**
- **April 22, 2026: COPPA compliance date.** See 3.13. **Tag: Less important.**
- **December 5, 2025: first DSA fine (X).** See 3.14. **Tag: Can skip.**
- **March 31, 2025 and December 22, 2025: ATT fines in France and Italy.** See 3.16. **Tag: Can skip.**

### 4.3 Big buyers: The Trade Desk, Amazon, Microsoft
- **The Trade Desk** (a DSP that does not belong to Google or Amazon). February 12, 2025: Q4 2024 revenue of $741 million missed guidance and shares fell 27%; July 18, 2025: it joined the S&P 500; August 2025: a new CFO joined and left in January 2026; mid-2025: it made its AI buying platform Kokai mandatory for new campaigns and partly rolled back the interface in September 2025 after complaints ([PPC Land, 2026-05-10](https://ppc.land/trade-desk-beat-q1-estimates-wall-street-downgraded-it-anyway/) [opened]). February 2026: WPP and Dentsu reportedly left OpenPath (its direct path to publishers); March 2026: Publicis reportedly told clients to stop transacting "on the platform" after a FirmDecisions audit, which The Trade Desk disputed (same source; I did not find a second source). Q1 2026 revenue $689 million, up 12%; on May 8, 2026 William Blair downgraded the stock, citing competitive pressure and slowing growth, after a fall of about 61% over twelve months (same source); other coverage seen in search results also cited share loss and hard customer negotiations over Kokai pricing. Q3 2026 (released November 9, 2026): revenue **$736 million, down 0.5%** from $739 million a year earlier; Q4 guidance at least $755 million; Jeff Green said the company is "still operating below the level of growth we expect from ourselves" ([The Trade Desk, Q3 2026 results](https://www.thetradedesk.com/press-room/the-trade-desk-reports-third-quarter-2026-financial-results) [opened]). **Tag: Less important.** Reason: not an employer, but the main buyer at OpenX and a FreeWheel Buyer Cloud rival.
- **Amazon.** Ad revenue was $19.81 billion in Q2 2026 and $19.64 billion in Q3 2026 (up 12%), with Q4 guidance of "high teens" growth; at its unBoxed conference Amazon showed "Amazon Ads Agent", which plans campaigns, generates creative and adjusts budgets from plain-language instructions, and "DVA+", which merges sponsored display, sponsored TV and programmatic buying ([Digiday, 2026-10-30](https://digiday.com/media/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/) [opened]). Conflict: PPC Land put Q3 growth at 11% and its headline ties the slowdown to Prime Day moving to June, into Q2 ([PPC Land](https://ppc.land/amazon-ad-revenue-growth-drops-to-11-after-prime-day-moves-to-june/) [search result]). On August 31, 2026 the FTC and 22 states sued Amazon in the Western District of Washington, alleging a hidden "soft reserve price" since 2019 that turned its "second price" Sponsored Products auctions into first-price ones and cost more than one million brands and sellers tens of billions of dollars ([FTC, 2026-08-31](https://ftc.gov/news-events/news/press-releases/2026/08/ftc-states-sue-amazon-over-secret-ad-surcharge-scheme) [opened]). **Tag: Less important.** Reason: touches BaubleBar (Amazon seller) and the buy side at OpenX and FreeWheel.
  (Review 2026-12-23: Amazon's release gives $19,637 million, up 11% from $17,703 million, and 12% excluding currency changes; https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx.)
- **Microsoft.** In May 2025 Microsoft said it would stop buying media through its own DSP, Invest; on October 7, 2025 it named Amazon DSP the preferred transition partner, and Microsoft Monetize (its SSP) joined Amazon's Certified Supply Exchange program ([Amazon Ads, 2025-10-07](https://advertising.amazon.com/library/news/microsoft-amazon-dsp-partnership) [opened]). Invest support ended February 28, 2026 ([Windows Report](https://windowsreport.com/microsoft-picks-amazon-dsp-as-preferred-partner-invest-sunsets-feb-2026/) [search result]). **Tag: Can skip.** Reason: no employer link beyond market share.

### 4.4 CTV and video growth
- US digital video including CTV grew 25.4% to $78 billion in 2025 ([IAB, 2026-04-16](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/) [opened]). CTV prices rose after adjusting for quality: quality-adjusted CPM went from $26.97 to $32.26 in Q3 2026, and only 53.6% of CTV spend met ANA's quality bar after fees, down from 60.5% ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]). New standards: six CTV ad formats (December 11, 2025) and VAST 4.4 and 4.4.1 (see 3.4). **Tag: More important.** Reason: OpenX, FreeWheel and Confiant all sell or protect CTV.

### 4.5 AI in buying, selling, creatives and safety
- **Agent standards.** The Ad Context Protocol (AdCP), from a supply-side group called the Agentic Advertising Standard & Community, appeared about a month before IAB Tech Lab's Agentic RTB Framework (ARTF) v1.0, which opened for comment in November 2025 (comments to January 15, 2026) and runs bidding services side by side in shared data centers to cut latency; IAB Tech Lab's January 2026 roadmap adds open-source buyer and seller agents, a Model Context Protocol reference server and agent profiles ([MediaPost, 2025-11](https://www.mediapost.com/publications/article/410696/iab-tech-lab-releases-first-framework-for-agentic.html) [search result]; [The Current](https://www.thecurrent.com/data-privacy-iab-tech-lab-ai-agentic-roadmap-adcp) [search result]; [IAB Tech Lab GitHub, ARTF](https://github.com/IABTechLab/agentic-rtb-framework) [search result]). Sources disagree on whether the two standards compete or fit together: PubMatic and Digiday describe ARTF as working alongside existing protocols, while The Current notes that the January 2026 roadmap left AdCP out ([PubMatic](https://pubmatic.com/blog/moving-beyond-adcp-vs-artf-understanding-their-roles-in-agentic-advertising/) [search result]). **Tag: Less important.** Reason: no posting names them, but "agentic" is the 2026 buzzword at OpenX and FreeWheel.
- **AI in products.** OpenX's April 2026 rebrand describes its infrastructure as fully cloud-based and built to support AI-driven and agent-based buying ([IT Brief, 2026-04-15](https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity) [opened]); The Trade Desk's Kokai Zuma adds "agentic AI" features ([The Trade Desk, Q3 2026 results](https://www.thetradedesk.com/press-room/the-trade-desk-reports-third-quarter-2026-financial-results) [opened]); Amazon Ads Agent generates creative and runs campaigns (4.3); FreeWheel launched an AI-driven contextual engine on April 14, 2026 ([Business Wire, 2026-04-14](https://www.businesswire.com/news/home/20260414782359/en/) [search result]); Stagwell will feed Freestar's data into its "AI Media Machine" (section 1). **Tag: More important.** Reason: touches 5 of 7 employers.
- **AI in creatives and product content.** Google Merchant Center requires AI-generated product images to keep their AI metadata ([Google Merchant Center Help](https://support.google.com/merchants/answer/7052112) [opened]); Productsup's AI Enrich writes product highlights and buyer questions for AI assistants ([Productsup, 2026-05-21](https://www.productsup.com/media/productsup-ai-enrich-news-page/) [opened]). **Tag: Less important.** Reason: Productsup and the advertiser side.
- **AI shopping channels.** Productsup's tracker lists OpenAI adding product-feed-based ads in ChatGPT on May 11, 2026 and business agents with product feed management on November 10, 2026 ([Productsup, agentic commerce tracker](https://www.productsup.com/agentic-commerce-tracker/) [search result]; not confirmed with OpenAI). **Tag: More important** for Productsup. Reason: new channels mean new feed specs to support.

### 4.6 AI search and publisher traffic
- Chartbeat's 2026 Publisher Playbook: Google Search referrals to publishers fell 40.2% between July 2025 and July 2026 (after a 21.9% fall the year before); Google Search's share of pageviews fell from 9% in July 2024 to 5% in July 2026; Google Discover referrals fell 34.3%; AI chatbots send 0.01% of publisher traffic ([Android Headlines, 2026-10-01](https://androidheadlines.com/2026/10/google-search-publisher-traffic-declines-40-percent.html) [opened]).
- Pew Research (2025): people clicked a result 8% of the time when an AI summary appeared, versus 15% without one; Google disputed the method ([NPR, 2025-07-31](https://www.npr.org/2025/07/31/nx-s1-5484118/google-aioverview-online-publishers) [search result]).
- A UK study of eight publishing groups (July 2026) found sites funded mostly by high-volume programmatic ads are the most exposed to lost search traffic ([Press Gazette, 2026-07](https://pressgazette.co.uk/comment-analysis/google-search-traffic-to-leading-uk-publishers-set-to-halve-by-q3-2027/) [search result]).
- Effect on ad revenue (inference): fewer pageviews means fewer impressions to sell, so publishers push for higher RPM per visit, more direct traffic and new formats; that is exactly the pitch of a monetization partner like Freestar. No source in this pass measured the revenue loss directly.
- **Tag: More important.** Reason: touches Freestar, OpenX and Confiant's publisher clients; a natural "what keeps publishers up at night" answer.

### 4.7 Scams and malvertising
- Google's 2025 Ads Safety Report (April 16, 2026): 8.3 billion ads blocked or removed (5.1 billion in 2024), 24.9 million advertiser accounts suspended (39.2 million in 2024), 602 million scam ads removed and 4 million scam accounts suspended; Gemini helped act on over four times as many user reports as in 2024 and cut wrongful suspensions by 80% ([Google, 2026-04-16](https://blog.google/products/ads-commerce/2025-ads-safety-report/) [opened]; [TechCrunch, 2026-04-16](https://www.techcrunch.com/2026/04/16/google-blocked-more-ads-but-banned-fewer-advertisers-as-ai-reshapes-enforcement/) [search result]).
- Confiant's MAQ Index 2026, covering January to December 2025: 1 in 133 impressions across premium inventory was dangerous or highly disruptive, from more than 1 trillion impressions on 13 platforms across 6 threat types; Japan, France, Spain and Great Britain were named high-risk markets ([Confiant MAQ Index 2026](https://confiant.com/maqindex) [opened]). Its mid-2025 report put the ratio at 1 in 78 ([Confiant, mid-year 2025](https://www.confiant.com/hubfs/maq-mY-2025.pdf) [search result]); the two reports may measure different periods or samples, so do not call it a trend without checking. Confiant's 2026 posts covered a malware campaign called SourTrade (July 2026) and the UK regulator Ofcom's proposed scam advertising rules (June 2026) ([Confiant news](https://www.confiant.com/news) [search result]).
- **Tag: More important** for Confiant; **Less important** elsewhere. Reason: Confiant's whole business; OpenX's "ad quality".

### 4.8 Standards updates
- November 18, 2026: OpenRTB 2.6-202611 with SupplyChain 1.1 (see 3.1 and 3.3). **Tag: Less important.**
- December 17, 2026: VAST 4.4.1, per one trade source (see 3.4). **Tag: Can skip.**
  (Review 2026-12-23: now two sources, IAB Tech Lab's GitHub release of December 17, 2026 and PPC Land of December 20, 2026; https://github.com/InteractiveAdvertisingBureau/VAST/releases/tag/v4.4.1.)
- October 23, 2025: GPP update with four new state sections (see 3.9). **Tag: Can skip.**
- July 8, 2026: MRC guidance on AI in media measurement (see 3.6). **Tag: Can skip.**

### 4.9 Events at the seven employers (timeline)
**Tag: More important** for the matching interview only. Reason: interviewers expect you to know their own news.

- **OpenX:** July 16, 2025 OpenXSelect generally available; August 4, 2025 lawsuit against Google; January 6, 2026 OpenXBuild launched (its headline 70% cost-per-conversion cut came from one early user); January 2026 CEO John Gentry died at 58; February 5, 2026 Matt Sattel named CEO; June 30, 2026 Digiday reported Sattel had left and Joshua Metzger became interim CEO; November 2, 2026 Robert Horler named CEO, with Metzger back as chief legal officer; OpenX claims 15 straight quarters of year-over-year revenue growth but publishes no revenue ([PPC Land, 2026-11-02](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) [opened]; [ExchangeWire, 2026-11-03](https://www.exchangewire.com/blog/2026/11/03/openx-appoints-robert-horler-as-chief-executive-officer/) [search result]). April 15, 2026 rebrand as The Intelligent SSP ([IT Brief](https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity) [opened]). Be tactful about the leadership changes.
- **Freestar:** October 23, 2026 acquired by Stagwell; announced October 26 (section 1).
- **Confiant:** October 1, 2025 AdPushup partnership; MAQ Index 2026; May 12, 2026 post on work with Ogury (search results); no acquisition found.
- **FreeWheel:** April 14, 2026 AI contextual engine; April 22, 2026 new partner portal ([Business Wire, 2026-04-22](https://www.businesswire.com/news/home/20260422922019/en/) [search result]); June 29, 2026 Comcast announced the NBCUniversal spin-off; October 27, 2026 report that FreeWheel goes with NBCUniversal in 2027 (section 1).
- **Productsup:** January 2026 OpenAI feed export change; March 22, 2026 AI channels; May 21, 2026 AI Enrich (section 1).
- **Bold Orange:** no dated 2025 or 2026 event found; its home page mentions an investment in its Snowflake practice ([Bold Orange home page](https://boldorange.com/) [opened]).
- **BaubleBar:** February 2025 collegiate launch and 50%+ growth in 2026 (section 1).

### Gaps for section 4
- The dates of the US remedies trial and closing arguments in late 2025 were not found in the pages I opened.
- I found no report of the date the final judgment was entered in the US ad tech case, or of a notice of appeal, as of December 23, 2026. One search result claimed "the FTC" had filed an appeal; that looks wrong, since this is a Justice Department case, and no other source said so. Check the court docket before stating any status.
  (Review 2026-12-23: the parties filed proposed final judgments on October 2, 2026 that still differed on deadlines, https://www.adexchanger.com/publishers/google-and-the-doj-filed-their-proposed-final-judgments-in-the-ad-tech-case-heres-what-theyre-still-arguing-about/; Alphabet's 10-Q of October 29, 2026 says Google will appeal after the final judgment is entered; still no report of entry or appeal found on December 23, 2026; CourtListener refused automated reading.)
- I did not find the EU's 2026 follow-up on Google's proposed fixes, the status of the Texas-led state ad tech case, or other publisher lawsuits besides OpenX's.
- No FBI or FTC scam-loss figures for 2025 were checked.

---

## 5. A 60-second spoken answer to "What do you know about our industry?"

(167 words; say it slowly.) **Tag: More important.** Reason: it is the question these notes prepare for, at all 7 employers.

> Digital advertising is a marketplace that runs in a fraction of a second. When a web page, an app or a streaming show has an ad slot, the publisher's ad server and header bidding code such as Prebid offer it through supply-side platforms like OpenX. Demand-side platforms like The Trade Desk or Amazon bid for advertisers, and each company in the chain keeps a fee. In the US, programmatic buying reached about 162 billion dollars in 2025, and video, including connected TV, grew about 25 percent. Three changes matter now. In September 2026 a federal judge told Google to open its ad tools to Prebid and rival ad servers instead of selling AdX. Chrome kept third-party cookies, so privacy now runs through state laws and consent signals. And AI is changing how ads are bought, checked and found, while AI search sends publishers less traffic. For someone in data or support, that means tracing each number from the logs to the invoice and explaining any gap clearly.

One sentence to swap in at the end for each employer:

- **OpenX:** "At OpenX, I want to be the person who can show a publisher or a DSP, from the exchange logs and SQL, why a deal did not deliver or a bid lost."
- **Freestar:** "At Freestar, that means tracing a publisher's revenue from partner feeds through Airflow and BigQuery to the payout, which matters even more now that Stagwell owns the company."
- **Confiant:** "At Confiant, the same chain is where attackers hide: in 2025 about one in 133 premium impressions was dangerous or highly disruptive, and support has to decide fast what to block."
- **FreeWheel:** "At FreeWheel, Buyer Cloud turns billions of ad events a day into logs and reports that buyers have to trust, and that work continues as FreeWheel moves with NBCUniversal."
- **Productsup:** "At Productsup, the product feed is the ad: if a price does not match the landing page or a GTIN is invalid, the product breaks the channel's rules, and in 2026 the same data also feeds AI channels."
- **Bold Orange:** "At Bold Orange, a client's data from Salesforce, HubSpot or Braze lands in Snowflake, where it has to be clean enough for campaign reporting and for the AI tools built on it."
- **BaubleBar:** "At BaubleBar I would sit on the advertiser side, where the question is which spend brought in profitable orders, so ROAS has to tie back to Shopify, wholesale and finance numbers."

---

## 6. Five terms to define without notes

1. **Supply-side platform (SSP).** Tag: **More important**. Reason: named in 3 of 7 postings; it is what OpenX is.
   - Definition: software that sells a publisher's ad space to many buyers at once by running an auction for each impression.
   - Example: when a news site's page loads, OpenX receives the ad request and sends bid requests to dozens of DSPs within milliseconds.
2. **Demand-side platform (DSP).** Tag: **More important**. Reason: named in 4 of 7 postings; FreeWheel's Buyer Cloud is one.
   - Definition: software that buys ad space for advertisers by bidding on the impressions that match their targeting and budget.
   - Example: FreeWheel's Buyer Cloud bids for a car brand on a CTV ad slot during a sports stream.
3. **Header bidding (with Prebid).** Tag: **More important**. Reason: named in 3 of 7 postings (Freestar, OpenX, Confiant).
   - Definition: code on the publisher's page or server that asks several SSPs for bids at the same time, before the ad server makes its final choice.
   - Example: a publisher's header bidding wrapper built on Prebid.js collects bids from several SSPs within the timeout and passes the best one to Google Ad Manager.
4. **eCPM.** Tag: **More important**. Reason: no posting names it, but it is how Freestar and OpenX measure publisher revenue.
   - Definition: what the seller earned per thousand impressions, calculated as revenue divided by impressions, times 1,000.
   - Example: $45 earned from 18,000 impressions is an eCPM of $2.50.
5. **Reporting discrepancy.** Tag: **More important**. Reason: named in 4 of 7 postings.
   - Definition: a difference between two systems' counts or revenue for the same ads over the same period.
   - Example: the publisher's ad server counts 1,000,000 impressions for a deal and the DSP counts 880,000, a 12% gap that support has to explain.

Next five, if there is time: ads.txt, VAST, invalid traffic, take rate, product feed.

---

## 7. The 3 facts to know first

**Tag: More important.** Reason: each fact touches at least 4 of the 7 employers.

1. **The money path has a big fee stack.** In Q3 2026 only 43.1% of programmatic ad spend reached a quality impression, and transaction costs took 28.5% even before agency fees ([Digiday, 2026-12-01](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) [opened]); US programmatic was $162.4 billion in 2025 ([IAB, 2026-04-16](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/) [opened]).
2. **Google keeps AdX but must open up.** On September 2, 2026 the court rejected a sale of AdX and instead ordered Prebid integrations, AdX bids into rival ad servers, published auction rules, bid data for publishers and a six-year monitor; Google is expected to appeal ([AdExchanger, 2026-09-16](https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/) [opened]).
3. **Cookies stayed, so privacy is now laws plus signals.** Google retired Privacy Sandbox on October 17, 2025 and kept third-party cookies in Chrome ([Google, 2025-10-17](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) [opened]); by my count from the effective dates, 19 state privacy laws (20 with Florida) were in force at the end of 2026, with four more starting in 2027 and 2028, and consent travels as GPP and TCF strings (section 3).
   (Review 2026-12-23: Google announced the retirement on October 17, 2025 and is phasing the tools out; it did not retire them that day. https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies.)

---

## 8. Twelve practice questions with short answers

1. **Walk me through what happens when a page loads an ad.** (More important: all 4 ad-side employers.)
   The page's header bidding code (Prebid) asks several SSPs for bids; each SSP sends an OpenRTB bid request to DSPs; DSPs bid; the ad server compares the best bid with direct deals and picks a winner; the creative loads (VAST for video); the impression is counted and checked for viewability and fraud; money is reconciled at month end.
2. **Advertiser case (BaubleBar, Bold Orange).** Last month Meta reported $50,000 in sales from $10,000 of ad spend, Google reported $40,000 from $8,000, and Shopify shows $70,000 in total online sales. How do you report ROAS? (More important for BaubleBar and Bold Orange; Can skip elsewhere.)
   Each platform's ROAS as it reports it is 5.0 (50,000 / 10,000 and 40,000 / 8,000), but together they claim $90,000 of a $70,000 total, so they count some of the same orders twice. Show those numbers labeled "platform-reported"; add a blended figure from the warehouse (all online sales / all ad spend = 70,000 / 18,000 = about 3.9, which still includes sales that would have happened without ads); choose one attribution rule for the warehouse view, such as last click on UTM-tagged Shopify orders (UTM tags are labels added to ad links), write it down, and keep it the same every month. (Worked example; the method is my inference, not a sourced benchmark.)
3. **eCPM, fill rate and RPM calculation.** (More important: Freestar and OpenX.) A site earned $1,260 yesterday from 840,000 impressions; it sent 1,050,000 ad requests and had 300,000 pageviews. What are eCPM, fill rate and page RPM?
   eCPM = 1,260 / 840,000 x 1,000 = **$1.50**. Fill rate = 840,000 / 1,050,000 = **80%**. Page RPM = 1,260 / 300,000 x 1,000 = **$4.20** (the site showed 2.8 ads per pageview, so page RPM is higher than eCPM).
4. **Reporting discrepancy case.** (More important: 4 of 7 postings.) Google Ad Manager shows 1,000,000 impressions for a deal last week; the DSP's report shows 880,000 and the buyer wants a credit. What do you do?
   The gap is 12%. Line up time zones and dates first; compare at hourly level by deal ID and creative; check where each side counts (served or rendered, viewable only, after invalid traffic is removed); look for timeouts, creative load errors or VAST errors; check our pipeline for late or duplicate files; then match log rows on a shared ID for one hour. Write up what is confirmed and what is not, and ask what threshold the contract sets before agreeing to a credit.
5. **What is header bidding, and why do timeouts matter?** (More important: Freestar, OpenX, Confiant.)
   It lets several SSPs bid at once. A longer timeout collects more bids but slows the page; bids that arrive late usually lose, so a bidder with many timeouts shows a low bid rate and less revenue.
6. **What is ads.txt, and what happens if a line is missing?** (More important: OpenX, Freestar, FreeWheel.)
   A public file listing who may sell the publisher's inventory. If an SSP's line is missing or wrong, buyers may treat that supply as unauthorized and stop bidding, so revenue from that SSP drops; the fix is the correct line with the right seller ID.
7. **What did the court order Google to do in September 2026, and why does an SSP or a monetization company care?** (More important: OpenX and Freestar.)
   No AdX sale, but Prebid integrations for AdX and DFP, AdX bids into rival ad servers, published auction rules, bid data for publishers, and a six-year monitor. It could let Prebid-based setups and rival exchanges compete with Google's demand on more equal terms, though an appeal may delay it.
8. **A publisher reports an ad that redirects users to a fake virus warning. What do you do?** (More important for Confiant; Less important at OpenX and Freestar.)
   Get the page URL, device, location, time and a screenshot or HAR capture; reproduce it with DevTools or a proxy; trace the redirect chain through the ad markup to the creative and the buyer; block the creative or domain; tell the SSP or DSP that served it; record the case and check for false positives.
9. **What is VAST, and what is a common CTV ad problem?** (More important: OpenX, FreeWheel, Confiant.)
   VAST is the XML that tells the video player which ad to play and which tracking links to call. Common problems: long wrapper chains that time out, media files the device cannot play, and missing tracking events, which cause count differences between the ad server and the buyer.
10. **Did Google get rid of third-party cookies?** (More important: all 4 ad-side employers.)
    No. In 2025 Google decided to keep third-party cookies in Chrome and on October 17, 2025 retired most Privacy Sandbox tools such as Topics and Protected Audience. Privacy now depends on state laws, consent strings (GPP, TCF) and signals like GPC.
    (Review 2026-12-23: "said it would retire", not "retired", on October 17, 2025; the cookie decision was April 22, 2025, https://privacysandbox.google.com/blog/privacy-sandbox-next-steps.)
11. **Productsup case: 2,000 products in a retailer's Google feed are flagged for price mismatch. How do you investigate?** (More important for Productsup; Can skip elsewhere.)
    Compare the feed price with the landing page and the page's structured data for a sample; check currency and tax (US prices exclude tax); check whether the site changes prices more often than the feed updates; check that the mapping or XSLT rule reads the right price or sale price field; then fix the rule or schedule more frequent updates.
12. **How do you use an AI coding tool on revenue data without sharing a wrong number?** (More important: 5 of 7 postings.)
    Use it to draft SQL or scripts, then check the result against a known total, check row counts and the grain of each join, test on a small date range, keep customer data out of unapproved tools, and say what you confirmed. Freestar's posting asks for exactly this habit. Do not use AI during a Bold Orange interview: its posting forbids it.

---

## 9. Sources

All web pages below were opened or seen on 2026-12-23. "Opened" means I read the page; "search result" means I saw only a search-result summary; "fetch blocked" means a fetch was refused or rate-limited and I relied on the search result.

### Local files (opened 2026-12-23)
1. OpenX, Support Engineer II posting. `career-data/jds/048-2026-12-18_openx_support-engineer-ii.md`. Saved 2026-12-18.
2. Freestar, Data Support Engineer posting. `career-data/jds/045-2026-12-18_freestar_data-support-engineer.md`. Saved 2026-12-18.
3. Confiant, Support Engineer posting. `career-data/jds/073-2026-12-22_confiant_support-engineer.md`. Posted 2026-12-21.
4. Comcast, Data Engineer 2, Reston, FreeWheel posting. `career-data/jds/005-2026-12-15_comcast_data-engineer-2-reston-va-freewheel_180741dd3bcc388d.md`. Job record start 2026-12-14.
5. Productsup, Delivery Consultant posting. `career-data/jds/081-2026-12-22_productsup_delivery-consultant.md`. Posted 2026-12-22.
6. Bold Orange, Snowflake Data Engineer posting. `career-data/jds/084-2026-12-22_bold-orange_snowflake-data-engineer.md`. Fetched 2026-12-22.
7. BaubleBar, Analytics Engineer posting. `career-data/jds/061-2026-12-21_baublebar_analytics-engineer.md`. Posted 2026-10-20.
8. Practice site data, searched for adtech terms: `site/data/` (no adtech material found).

### Web pages opened on 2026-12-23
| Title | URL | Published |
|---|---|---|
| The Court Just Unsealed Judge Brinkema's Remedies Decision In The Google Ad Tech Antitrust Case (AdExchanger) | https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/ | 2026-09-16 |
| Department of Justice Again Wins Substantial Relief Against Google (DOJ) | https://www.justice.gov/opa/pr/department-justice-again-wins-substantial-relief-against-google | 2026-09-16 |
| Google spared from ad business breakup, but judge orders changes to how it operates (TechCrunch) | https://techcrunch.com/2026/09/02/google-spared-from-ad-business-breakup-but-judge-orders-changes-to-how-it-operates/ | 2026-09-02 |
| Google Keeps AdX as Court Orders Behavioral Remedies in Ad-Tech Antitrust Case (National Law Review) | https://natlawreview.com/article/google-keeps-adx-court-orders-behavioral-remedies-ad-tech-antitrust-case | 2026-09-17 |
| Google to appeal against part of US court's decision in monopoly case (The Star, Reuters) | https://www.thestar.com.my/tech/tech-news/2025/04/18/google-to-appeal-against-part-of-us-court039s-decision-in-monopoly-case | 2025-04-18 |
| AdExchanger Daily News Roundup, Tuesday | https://adexchanger.com/daily-news-roundup/tuesday-27102026 | 2026-10-27 |
| Comcast exits NBCUniversal and Sky in 12-month tax-free spin (PPC Land) | https://ppc.land/comcast-exits-nbcuniversal-and-sky-in-12-month-tax-free-spin/ | 2026 (announcement 2026-06-29) |
| Robert Horler becomes OpenX's third CEO since January (PPC Land) | https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/ | 2026-11-02 |
| OpenX rebrands as the Intelligent SSP to cut ad complexity (IT Brief Australia) | https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity | 2026-04-15 |
| Stagwell Inc. Form 10-Q, quarter ended 2026-09-30 (SEC) | https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm | 2026-10-29 (filing date on the EDGAR index) |
| Freestar home page | https://freestar.com/ | not dated |
| Confiant MAQ Index 2026 | https://confiant.com/maqindex | 2026 (covers 2025) |
| Bold Orange home page | https://boldorange.com/ | not dated |
| Productsup launches AI channels (Productsup) | https://www.productsup.com/media/productsup-launches-AI-channels-to-power-product-discovery-in-AI/ | 2026-03-22 |
| Productsup AI Enrich (Productsup) | https://www.productsup.com/media/productsup-ai-enrich-news-page/ | 2026-05-21 |
| BaubleBar collegiate article (Glossy) | https://www.glossy.co/fashion/fashion-brands-college-fandom-baublebar-collegiate/ | 2026-08-20 |
| Digital Ad Revenue Climbs to Nearly $300B as IAB Celebrates 30 Year Anniversary (IAB) | https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/ | 2026-04-16 |
| Ad tech briefing: CTV ad costs rose nearly 20% in Q3 after adjusting for quality (Digiday) | https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/ | 2026-12-01 |
| Amazon's ads near $20 billion in Q3 as it bets on agentic AI (Digiday) | https://digiday.com/media/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/ | 2026-10-30 |
| The Trade Desk Reports Third Quarter 2026 Financial Results | https://www.thetradedesk.com/press-room/the-trade-desk-reports-third-quarter-2026-financial-results | 2026-11-09 |
| Trade Desk beat Q1 estimates, Wall Street downgraded it anyway (PPC Land) | https://ppc.land/trade-desk-beat-q1-estimates-wall-street-downgraded-it-anyway/ | 2026-05-10 |
| FTC, States Sue Amazon Over Secret Ad Surcharge Scheme (FTC) | https://ftc.gov/news-events/news/press-releases/2026/08/ftc-states-sue-amazon-over-secret-ad-surcharge-scheme | 2026-08-31 |
| Microsoft and Amazon DSP partnership (Amazon Ads) | https://advertising.amazon.com/library/news/microsoft-amazon-dsp-partnership | 2025-10-07 |
| pbjs.setConfig reference (Prebid.org) | https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html | living document |
| Overview of Viewability and Active View (Google Ad Manager Help) | https://support.google.com/admanager/answer/4524488 | living document |
| Product data specification (Google Merchant Center Help) | https://support.google.com/merchants/answer/7052112 | living document |
| IAS's 21st Media Quality Report (IAS) | https://integralads.com/news/ias-21st-media-quality-report/ | 2026-07-09 |
| Media Rating Council home page | https://mediaratingcouncil.org/ | news items to 2026-10-16 |
| Global Privacy Control home page | https://globalprivacycontrol.org/ | not dated |
| OpenRTB 2.x specification repository (IAB Tech Lab GitHub) | https://github.com/InteractiveAdvertisingBureau/openrtb2.x | living document |
| Ad buyers face longer supply chains under IAB Tech Lab's schain 1.1 (PPC Land) | https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/ | 2026-11-19 |
| All you need to know about the transition to TCF v2.3 (IAB Europe) | https://iabeurope.eu/all-you-need-to-know-about-the-transition-to-tcf-v2-3/ | 2025-12-15 |
| TCF Policies v5.0.b and Specifications v2.4: confirmation of the timeline (IAB Europe letter, PDF) | https://iabeurope.eu/wp-content/uploads/TCF_V-CMP_comms_TCFpoliciesV5.0.bAndSpecificationsV2.4ConfirmationOf-theTimeline_160726_IABEurope.pdf | 2026-07-16 |
| IAB Tech Lab Expands Global Privacy Frameworks With GPP Updates and DDRF V2 Release (TV Technology) | https://www.tvtechnology.com/news/iab-tech-lab-expands-global-privacy-frameworks-with-gpp-updates-and-ddrf-v2-release | 2025-10-23 |
| Update on Plans for Privacy Sandbox Technologies (Google) | https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies | 2025-10-17 |
| Twenty-four states now have comprehensive consumer privacy laws (MultiState) | https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws | 2026-10-28 |
| All of the comprehensive privacy laws that take effect in 2026 (MultiState) | https://multistate.us/insider/2026/2/4/all-of-the-comprehensive-privacy-laws-that-take-effect-in-2026 | 2026-02-04 |
| Updated CCPA Regulations Approved by California Office of Administrative Law (Foley) | https://www.foley.com/insights/publications/2025/09/updated-ccpa-regulations-approved-by-california-office-of-administrative-law/ | 2025-09-23 |
| California privacy regulations requiring cybersecurity audits and risk assessments: what to know (Loeb & Loeb) | https://www.loeb.com/en/insights/publications/2025/12/california-privacy-regulations-requiring-cybersecurity-audits-and-risk-assessments-what-to-know | 2025-12 |
| Digital Services Act package (European Commission) | https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package | not dated |
| Gemini is stopping harmful ads before people ever see them, 2025 Ads Safety Report (Google) | https://blog.google/products/ads-commerce/2025-ads-safety-report/ | 2026-04-16 |
| Google search publisher traffic declines 40 percent (Android Headlines, on Chartbeat data) | https://androidheadlines.com/2026/10/google-search-publisher-traffic-declines-40-percent.html | 2026-10-01 |

### Seen only as search results on 2026-12-23
| Title | URL | Published |
|---|---|---|
| Stagwell, publisher ad tech, Freestar (Axios; fetch blocked) | https://www.axios.com/2026/10/26/stagwell-publisher-ad-tech-freestar | 2026-10-26 |
| Stagwell Snaps Up Freestar to Bolster Owned Media Ambitions (Adweek) | https://www.adweek.com/media/stagwell-snaps-up-freestar-to-bolster-owned-media-ambitions/ | 2026-10 |
| Stagwell acquires publisher monetization network Freestar (AdExchanger) | https://www.adexchanger.com/agencies/stagwell-acquires-publisher-monetization-network-freestar/ | 2026-10 |
| OpenX appoints Robert Horler as Chief Executive Officer (ExchangeWire) | https://www.exchangewire.com/blog/2026/11/03/openx-appoints-robert-horler-as-chief-executive-officer/ | 2026-11-03 |
| OpenX hunts new CEO after parting ways with Matt Sattel (Digiday) | https://digiday.com/media/openx-hunts-new-ceo-after-parting-ways-with-matt-sattel-as-chief-executive/ | 2026-06-30 |
| OpenX unveils OpenXBuild (ExchangeWire) | https://www.exchangewire.com/blog/2026/01/06/openx-unveils-openxbuild-a-new-software-suite-for-building-better-advertising-solutions/ | 2026-01-06 |
| Adtech Firm OpenX Accuses Google of 'Rigging' Ad Auctions (Adweek) | https://www.adweek.com/media/adtech-firm-openx-google-lawsuit-rigging-ad-auctions/ | 2025-08 |
| Confiant company profile (CB Insights) | https://www.cbinsights.com/company/clarityad-inc | not dated |
| Ogury page quoting Confiant's CEO (Ogury) | https://ogury.com/?p=6636 | not shown |
| US digital ad revenue hits $294.6B in 2025 (PPC Land) | https://ppc.land/us-digital-ad-revenue-hits-294-6b-in-2025-social-and-video-lead-the-surge/ | not shown (covers the April 2026 report) |
| AdPushup and Confiant strengthen the open web (Confiant) | https://www.confiant.com/news/adpushup-confiant-strengthen-the-open-web-with-secure-trustworthy-ad-experiences | 2025-10-01 |
| Confiant news pages | https://www.confiant.com/news | 2026 posts |
| Confiant mid-year 2025 MAQ report (PDF) | https://www.confiant.com/hubfs/maq-mY-2025.pdf | 2025 |
| FreeWheel AI contextual engine (Business Wire; fetch blocked) | https://www.businesswire.com/news/home/20260414782359/en/ | 2026-04-14 |
| FreeWheel launches new partner portal (Business Wire) | https://www.businesswire.com/news/home/20260422922019/en/ | 2026-04-22 |
| Productsup Help Center, January 2026 release notes | https://help.productsup.com/docs/help-center/release-notes/january-2026-release-notes | 2026-01 |
| Inside the agentic commerce shift (Productsup tracker) | https://www.productsup.com/agentic-commerce-tracker/ | 2026 |
| PPC Land OpenRTB explainer | https://ppc.land/openrtb/ | not shown |
| IAB Tech Lab ads.txt values to help buyers determine the owner and manager of inventory (PR Newswire) | https://prnewswire.com/news-releases/iab-tech-lab-adstxt-values-to-help-buyers-determine-the-owner-and-manager-of-inventory-301524355.html | not shown |
| IAB Tech Lab releases new specs for ad seller transparency: sellers.json and SupplyChain object (MarTech) | https://martech.org/iab-tech-lab-releases-new-specs-for-ad-seller-transparency-sellers-json-and-supplychain-object | not shown |
| Bid transparency with the SupplyChain object (Google Ad Manager Help) | https://support.google.com/admanager/answer/10368261 | living document |
| IAB Tech Lab's VAST 4.4.1 puts interactive ad code inside the video tag (PPC Land) | https://ppc.land/iab-tech-labs-vast-4-4-1-puts-interactive-ad-code-inside-the-video-tag/ | 2026-12 |
| IAB Tech Lab releases updates to SIMID 1.2 and VAST 4.3 for comment (Digital TV News) | https://www.digitaltvnews.net/?p=38761 | not shown |
| Serve video ads with VAST 4 on third-party supply (Amazon Ads) | https://advertising.amazon.com/resources/whats-new/serve-video-ads-with-vast-4-on-third-party-supply | 2026-09-02 |
| US ad industry: fourth straight year of sub-1% IVT in TAG Certified Channels (PR Newswire) | https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html | 2024 |
| TAG European Fraud Benchmark (PR Newswire) | https://prnewswire.com/news-releases/european-ad-fraud-study-shows-62-ivt-reduction-in-channels-with-tough-anti-fraud-standards-302176235.html | 2024 |
| IAS Media Quality Report, 20th edition | https://integralads.com/news/media-quality-report-20th-edition/ | 2025 |
| IAS Media Quality Report 2026 benchmarks (Digital Applied) | https://www.digitalapplied.com/blog/ias-media-quality-report-2026-mfa-viewability-benchmarks | 2026-07-10 |
| ANA Releases 2024 Programmatic Benchmark Study (ANA) | https://ana.net/content/show/id/pr-2024-12-programmatic | 2024-12 |
| Publisher integration with the IAB Europe TCF (Google Ad Manager Help) | https://support.google.com/admanager/answer/9805023 | living document |
| IAB GPP (Usercentrics) | https://usercentrics.com/us/knowledge-hub/iab-gpp-global-privacy-protocol/ | 2026 |
| Indiana, Kentucky, and Rhode Island Enforce New Privacy Laws (Bloomberg Government) | https://news.bgov.com/us-law-week/indiana-kentucky-and-rhode-island-enforce-new-privacy-laws | 2026-01 |
| The privacy patchwork grows: Alabama, Louisiana, Oklahoma and Vermont (Benesch) | https://www.beneschlaw.com/insight/the-privacy-patchwork-grows-alabama-louisiana-oklahoma-and-vermont-join-the-compliance-landscape/ | 2026 |
| Concord Privacy News | https://www.concord.tech/blog/concord-privacy-news-6-30-26 | 2026-06-30 |
| Children's Online Privacy Protection Rule (Federal Register) | https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule | 2025-04-22 |
| Updated COPPA Rule requirements take effect April 22 (Toy Association) | https://www.toyassociation.org/PressRoom2/News/2026-News/updated-coppa-rule-requirements-take-effect-april-22.aspx | 2026 |
| FTC prioritizes COPPA enforcement as new compliance obligations take effect (Davis Polk) | https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect | not shown |
| Commission fines X 120 million euros under the Digital Services Act (European Commission) | https://digital-strategy.ec.europa.eu/en/news/commission-fines-x-eu120-million-under-digital-services-act | 2025-12-05 |
| RIP, Google Privacy Sandbox (The Register) | https://www.theregister.com/2025/04/22/google_privacy_sandbox/ | 2025-04-22 |
| France fines Apple $162 million over privacy tool ATT (Fortune) | https://fortune.com/europe/2025/03/31/france-fines-apple-162-million-over-privacy-tool-att-software/ | 2025-03-31 |
| Apple hit with supersized fine in Italy over an iPhone privacy feature (MacRumors) | https://www.macrumors.com/2025/12/22/italy-fines-apple-over-app-tracking-transparency/ | 2025-12-22 |
| Google hit with $3.5B fine in EU over ad tech antitrust (Axios) | https://www.axios.com/2025/09/05/google-eu-fine-ad-tech-antitrust | 2025-09-05 |
| EU fines Google 2.95 billion euros for ad breaches (Law Society Gazette Ireland) | https://www.lawsociety.ie/gazette/top-stories/2025/september/eu-fines-google-2.95-billion-for-ad-breaches | 2025-09 |
| Tech Lab unveils framework for agentic media buying (MediaPost) | https://www.mediapost.com/publications/article/410696/iab-tech-lab-releases-first-framework-for-agentic.html | 2025-11 |
| IAB Tech Lab agentic roadmap and AdCP (The Current) | https://www.thecurrent.com/data-privacy-iab-tech-lab-ai-agentic-roadmap-adcp | 2026-01 |
| Agentic RTB Framework repository (IAB Tech Lab GitHub) | https://github.com/IABTechLab/agentic-rtb-framework | living document |
| Amazon ad revenue growth drops to 11% after Prime Day moves to June (PPC Land) | https://ppc.land/amazon-ad-revenue-growth-drops-to-11-after-prime-day-moves-to-june/ | not shown (covers Q3 2026) |
| Microsoft picks Amazon DSP as preferred partner; Invest sunsets Feb 2026 (Windows Report) | https://windowsreport.com/microsoft-picks-amazon-dsp-as-preferred-partner-invest-sunsets-feb-2026/ | not shown |
| Google AI Overviews and online publishers (NPR, on Pew data; fetch timed out) | https://www.npr.org/2025/07/31/nx-s1-5484118/google-aioverview-online-publishers | 2025-07-31 |
| Google search traffic to leading UK publishers set to halve by Q3 2027 (Press Gazette) | https://pressgazette.co.uk/comment-analysis/google-search-traffic-to-leading-uk-publishers-set-to-halve-by-q3-2027/ | 2026-07 |
| Google blocked more ads but banned fewer advertisers as AI reshapes enforcement (TechCrunch) | https://www.techcrunch.com/2026/04/16/google-blocked-more-ads-but-banned-fewer-advertisers-as-ai-reshapes-enforcement/ | 2026-04-16 |
| IAB/MediaPost agentic roadmap (MediaPost) | https://www.mediapost.com/publications/article/411794/iab-tech-lab-unveils-roadmap-for-agentic-to-scale.html | 2026-01 |
| Moving beyond AdCP vs ARTF: understanding their roles in agentic advertising (PubMatic) | https://pubmatic.com/blog/moving-beyond-adcp-vs-artf-understanding-their-roles-in-agentic-advertising/ | not shown |
| NBCUniversal to take FreeWheel, the ad server rivals use, report says (PPC Land) | https://ppc.land/nbcuniversal-to-take-freewheel-the-ad-server-rivals-use-report-says/ | not shown |
