# Industry knowledge for interviews: payments, cards, BNPL and crypto (as of 2026-12-23)

Scope: what interviewers at Affirm, Capital One, Coinbase, Spreedly, Dune and BJAK expect a support, solutions, data, AI or analyst candidate to know about the industry. It is not legal advice.

How these notes were made:
- Read first: the site's payments material (`site/data/q/payments.js`, `site/data/t/payments.js`, the `ana-pay` section of `site/data/guide/analyst.js`) and the 9 saved job postings for these employers in `career-data/jds/`.
- Web: searches until the shared web search budget for this session ran out, then only pages opened directly: regulators, the law text, SEC filings (10-K, 10-Q, 8-K) and company pages. Every source below was opened on 2026-12-23 unless a line says otherwise. Claims I saw only in search summaries are in the Gaps lists, not in the findings.
- Tags: More important, Less important, Can skip. Each tag has a one-line reason based on how many of the six employers the item touches and how often the 9 postings name it.

Evidence from the 9 job postings (what the employers themselves name). Files: 042 Capital One Associate Data Scientist, 051 Coinbase Data Analytics Engineer, 056 Spreedly Support Engineer, 059 Dune Solutions Engineer, 062 and 076 BJAK Applied AI Engineer (general, and AI Finance Agent), 087 Affirm Analyst (Risk and Analytics), 138 Coinbase Specialist Custody Product Operations, 147 Affirm Client Success Support Specialist II. Counted in the posting text only, legal boilerplate removed.

| Term named | Postings (of 9) | Which |
|---|---|---|
| Python | 6 | Capital One, Coinbase DAE, Dune, BJAK x2, Affirm Analyst |
| SQL | 4 | Capital One, Coinbase DAE, Dune, Affirm Analyst |
| LLMs, RAG or AI agents | 4 | BJAK x2, Coinbase x2 (in Coinbase's standard company intro) |
| Fraud | 3 | Capital One, BJAK, Affirm Analyst |
| Risk | 3 | BJAK, Affirm Analyst, Coinbase Custody |
| Compliance | 3 | Dune, BJAK, Coinbase Custody |
| Stablecoins | 3 | Coinbase x2 (company intro), Dune |
| Payments or payment processing | 3 | Dune, BJAK Finance Agent, Affirm Analyst |
| Evaluation or guardrails (for models and AI) | 3 | Capital One, BJAK x2 |
| Dashboards | 3 | Coinbase DAE, Dune, Affirm Analyst |
| dbt, Airflow, Snowflake, Databricks or BigQuery | 3 | Capital One, Coinbase DAE, Dune |
| APIs | 3 | Spreedly, Dune, BJAK Finance Agent |
| Machine learning | 2 | Capital One, Affirm Analyst |
| Controls; escalation; experiments | 2 each | Coinbase DAE and Custody; Spreedly and Coinbase Custody; BJAK and Affirm Analyst |
| Insurance or claims | 2 | BJAK x2 |
| Salesforce, Zendesk or Jira | 2 | Spreedly, Affirm CS |
| KYC; identity; custody; underwriting; tokenized assets; DEXs; merchants; conversion rate; SDKs; incidents | 1 each | BJAK; Affirm Analyst; Coinbase Custody; Capital One; Dune; Dune; Affirm CS; Affirm Analyst; Spreedly; Spreedly |
| PCI DSS, 3-D Secure, chargeback, interchange, AML, OFAC, Travel Rule, CFPB, any named regulation, GENIUS Act, CLARITY Act, SOC 2, GDPR | 0 | none |

What the postings ask for in plain words: the Affirm Analyst posting wants the basics of payment processing and current industry risk trends, plus fraud and identity conversion work and cutoffs for fraud models. The Spreedly posting says payments experience is strongly preferred and centers on API and SDK troubleshooting. The Dune posting wants working knowledge of blockchain data (transactions, logs, tokens, DEXs, stablecoins) and names stablecoin payments, tokenized assets, trading and compliance as customer use cases. The Coinbase custody posting wants knowledge of institutional digital asset custody and when to apply controls or escalate. Both BJAK postings stress KYC, fraud, claims and payments workflows, and judgment about where AI should not decide alone. Both Coinbase postings ask for responsible use of generative AI with human oversight. Sources: the posting files listed in section 9.

What this means: no posting names a specific rule. Interviewers here are likely to test whether you understand how the business makes money, the fraud and approval funnel, stablecoins, and careful AI use. Rules matter as one-line awareness, except where a rule is the product (PCI scope and tokens at Spreedly, stablecoin rules at Coinbase and Dune).

---

## 1. Employers in this group

### Takeaway
Six different business models: a BNPL lender becoming a bank (Affirm), a card bank that now owns a card network (Capital One), a crypto exchange whose revenue is now half non-trading (Coinbase), a payments software layer (Spreedly), an onchain data vendor (Dune), and a Southeast Asian insurance platform building an AI neobank (BJAK).

### Cited findings (one verified line each)
- **Affirm** (Analyst, Risk and Analytics; Client Success Support Specialist II): a pay-over-time lender that earns merchant fees, interest on simple-interest installment loans, gains on selling loans, servicing income and card network fees from the Affirm Card; substantially all of its US loans are originated through partner banks Celtic Bank and Lead Bank. In fiscal 2026 (year to June 30, 2026) revenue was $4.26 billion and GMV $50.2 billion. [Affirm 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm). On December 10, 2026 the FDIC approved deposit insurance for Affirm Bank, a Nevada thrift company (the state's version of an industrial loan company). [FDIC](https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada)
- **Capital One** (Associate Data Scientist, US Card): a bank whose biggest business is credit cards; it earns mainly net interest income from loans, plus discount and interchange fees net of rewards, and, since buying Discover, revenue from processing on its Global Payment Network (Discover Network, PULSE, Diners Club). It bought Brex, a corporate card and expense software company, on April 7, 2026. [Capital One 10-Q Q3 2026](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm)
- **Coinbase** (Data Analytics Engineer; Specialist, Custody Product Operations): a crypto exchange, custodian and wallet company that now also offers stocks, prediction markets and derivatives; in Q3 2026 net revenue was $1.16 billion, 51% from transactions and 49% from subscription and services (stablecoin revenue, staking rewards, interest and other). [Coinbase 10-Q Q3 2026](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf)
- **Spreedly** (Support Engineer): a payments orchestration platform from Durham, North Carolina; it sells a card vault and tokens, routing across 150-plus gateways, fraud and 3-D Secure tools, with modular pricing (its Vault starts at $750 a month). It is software between the merchant and many payment processors, not a processor itself. [Spreedly pricing](https://www.spreedly.com/pricing); [Spreedly Composer post, Oct 21, 2026](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration); location from the saved posting (file 056).
  (Review 2026-12-23: Spreedly's About and Connect pages say 140-plus gateway integrations; only the pricing page and the Oct 21, 2026 post say 150-plus, so the guide now says 140-plus and names both; https://www.spreedly.com/about-us.)
- **Dune** (Solutions Engineer): a blockchain data company; it turns raw data from 130-plus chains into SQL-queryable tables and sells access by subscription and credits, API, datashares into customers' warehouses and data feeds, to about 1,000 customers including Visa, FINRA and the IMF. [Dune pricing](https://dune.com/pricing); company facts from the saved posting (file 059, Dec 21, 2026); [The Block, Oct 22, 2026](https://www.theblock.co/news/business/2026-10-22-dune-onchain-trading-data-feeds-421889)
- **BJAK** (Applied AI Engineer; Applied AI Engineer, AI Finance Agent): verified as described. Its Malaysian site calls it Southeast Asia's leading insurance platform with more than 9 million users, comparing car and motorcycle insurance from 16 insurers and takaful (Islamic insurance) operators, licensed as a financial adviser by Bank Negara Malaysia, with no extra service fee to users. [BJAK site](https://www.bjak.my/en). Its US postings hire AI engineers for an AI neobank app and an AI finance agent. Saved postings 062 and 076.
  (Review 2026-12-23: the home page's "9M+ Trusted Users" has no date; the founder told Bloomberg on Dec 16, 2025 that BJAK has 7 million users, so the guide gives both; https://www.insurancejournal.com/news/international/2025/12/16/851238.htm.)

### Inferences
- BJAK's revenue model is not stated on its site; because users pay no extra fee, it most likely earns commissions from insurers. Treat this as a guess and ask in the interview.
- I found no announcement that BJAK's US neobank has launched; the postings suggest it is still being built.

### Gaps
- Spreedly's and Dune's revenue figures are not public.

---

## 2. How the business makes money, its main metrics, and how data, AI and support work there

### Takeaway
Every model here earns either a small slice of a very large flow (interchange, merchant fees, trading fees, routing software) or the spread on money held or lent (interest margin, stablecoin reserve income). So the numbers interviewers care about are volume, the slice kept, losses (credit and fraud), and approval rates. AI and data work sits on exactly those numbers: underwriting, fraud cutoffs, routing, support automation.

### 2.1 Money engines in plain words
- **Card issuer (Capital One).** Earns interest on card balances, interchange on purchases, and fees. Net interest income is the difference between interest earned on loans and interest paid on deposits and debt. Capital One's Q3 2026 net interest margin was 8.41%. [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm)
- **Card network (Visa; also Capital One's Global Payment Network).** Earns service fees on payment volume, data processing fees per transaction and cross-border fees, minus incentives paid to banks. Visa's fiscal 2026 net revenue was $45.9 billion, and it processed 281.3 billion transactions. [Visa Q4 FY2026 release](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000126/q42026earningsrelease.htm)
- **BNPL lender (Affirm).** Merchants pay a fee when Affirm helps them make a sale, and Affirm generally earns larger merchant fees on 0% APR products; consumers pay simple interest on interest-bearing loans (70% of fiscal 2026 GMV; Pay in X was 16% and 0% APR monthly loans 14%), with no late fees or compounding. Affirm also sells loans to investors and earns servicing fees. Fiscal 2026 revenue lines: merchant network revenue $1.15 billion, card network revenue $294 million, interest income $2.05 billion, gain on sales of loans $597 million, servicing income $173 million. [Affirm 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm)
- **Payments orchestrator (Spreedly).** Sells software that stores card credentials once (a vault), then routes each payment to one of many gateways, adds fraud checks and 3-D Secure, and retries failed payments, so the merchant gets higher approval rates and is not locked to one processor. [Spreedly pricing](https://www.spreedly.com/pricing); [Spreedly tokenization explainer](https://www.spreedly.com/blog/how-does-payment-tokenization-work)
- **Crypto exchange and custodian (Coinbase).** Transaction revenue (trading fees from consumers and institutions, now including prediction markets and derivatives) plus subscription and services: stablecoin revenue (its share of interest earned on USDC reserves), blockchain rewards (a cut of staking rewards it earns for customers), interest and finance fees (lending), and other items such as the Coinbase One subscription. Q3 2026: transaction revenue $590.2 million, stablecoin revenue $306.9 million, blockchain rewards $85.7 million, interest and finance fee income $68.6 million, other subscription and services $109.0 million. [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf)
- **Stablecoin issuer (Circle, which runs USDC with Coinbase).** Holds dollar reserves in cash and short Treasuries and earns interest on them; in Q3 2026 Circle earned $657.6 million of reserve income at a 3.5% reserve return rate, and recorded $409.2 million of distribution and transaction costs. Coinbase says it captures about 50% of USDC economics. [Circle 10-Q Q3 2026](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm); [Coinbase Q3 2026 call](https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf)
- **Blockchain data provider (Dune).** A Free plan and paid plans (Analyst, Team, Business, Enterprise) whose monthly credits are spent on queries, exports, uploads and AI actions; enterprise delivery by API, datashare and feeds. [Dune pricing](https://dune.com/pricing); posting 059.
- **Insurance platform and planned neobank (BJAK).** See section 1. A neobank is an app-first bank or bank-like account, usually built on a licensed partner bank.

### 2.2 Main metrics: formula, typical number, source

| Metric (plain meaning) | Formula | Typical number, with source | Who watches it | Tag |
|---|---|---|---|---|
| GMV, gross merchandise volume (value of purchases paid for with the product) | Sum of purchase amounts | Affirm FQ1 2027 (quarter to Sept 30, 2026): $14.4 billion, up 34%; fiscal 2026: $50.2 billion. [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm), [10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) | Affirm | More important: both Affirm roles; base of every Affirm ratio |
| Take rate (share of volume kept as revenue) | Revenue / GMV | Affirm 8.79% in FQ1 2027, above its 7.5% to 8.5% medium-term range. [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm) | Affirm, payments generally | More important: Affirm x2, and the idea applies to Coinbase and networks |
| RLTC, revenue less transaction costs (Affirm's profit before operating costs) | Revenue minus (loss on loan purchase commitment + provision for credit losses + funding costs + processing and servicing) | FQ1 2027: $617.1 million = 4.30% of GMV, above the 3.75% to 4.0% target. [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm) | Affirm | More important: Affirm's headline metric; likely asked of the Analyst |
| 30+ day delinquency (share of balances at least 30 days late) | Balances 30+ days past due / total balances | Affirm 2.9% for monthly installment loans excluding Peloton and Pay in X (Sept 30, 2026); Capital One credit card 3.72% (Sept 30, 2026). [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm); [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) | Affirm, Capital One | More important: credit quality is the core risk for 2 employers |
| Net charge-off rate (loans written off, net of recoveries) | Annualized net charge-offs / average loans held for investment | Capital One credit card 4.01% in Q3 2026, down 60 basis points from a year before. [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) | Capital One | Less important: Capital One only, but the US Card data science team models it |
| Net interest margin, NIM (spread a lender earns on its assets) | Annualized net interest income / average interest-earning assets | Capital One 8.41% in Q3 2026. [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) | Capital One | Less important: one employer; one number to remember |
| Purchase volume | Card purchases net of returns, excluding cash advances and balance transfers | Capital One credit card $254.7 billion in Q3 2026; Global Payment Network volume $190.9 billion, up 25%. [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) | Capital One | Can skip: one employer, rarely asked |
| Interchange (fee the merchant's bank pays the card issuer per purchase) | Set by the network: fixed cents plus a percent of the sale | US debit in 2025: big-bank (regulated) transactions on signature networks averaged 23 cents, 0.44% of the sale; small-bank (exempt) transactions 60 cents, 1.39%. [Federal Reserve](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm) | Capital One, Affirm Card, Spreedly merchants | Less important: 0 postings name it; the site already covers it |
| Authorization (approval) rate | Approved authorizations / authorization attempts | No source I opened gives an industry typical number; do not quote one. Spreedly sells routing to raise it. [Spreedly pricing](https://www.spreedly.com/pricing) | Spreedly, Affirm, Capital One | More important: the first metric in any checkout or decline question at Spreedly and Affirm |
| Decline reasons (why a payment failed) | Declines grouped by response code: soft (may pass on retry, such as issuer unavailable or insufficient funds) versus hard (do not retry, such as closed or stolen card) | No typical mix found. Spreedly's Composer handles responses by decline code and runs smart retries. [Spreedly Composer post](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration) | Spreedly support, Affirm Analyst | More important: daily support work at Spreedly |
| Chargeback or dispute ratio (Visa VAMP ratio) | Count of fraud reports (TC40) + disputes (TC15) / count of settled card-not-present transactions (TC05) | Visa flags a merchant at 1.5% or more with at least 1,500 counts a month (US, Canada, EU, Asia Pacific since April 1, 2026; was 2.2%); acquirers at 0.5% (Above Standard) and 0.7% (Excessive). [Visa VAMP fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) | Spreedly, Affirm Analyst | Less important: 0 postings name it, but it is the fraud line merchants live by |
| Enumeration (card testing) ratio | Enumerated authorizations / all authorizations | Visa threshold 20% and at least 300,000 enumerated transactions. [Visa VAMP fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) | Spreedly | Can skip: niche |
| Fraud rate | By count: fraud reports / transactions; by value: fraud losses / sales, often in basis points (hundredths of a percent) | No current figure extracted (gap). | Affirm Analyst, Capital One, BJAK | More important: 3 postings name fraud |
| Tokenized share | Tokenized transactions / all ecommerce transactions | Visa: over 60% of its ecommerce transactions were tokenized at Sept 30, 2026. [Visa 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm) | Spreedly, card issuers | Less important: one strong number to quote |
| Trading volume | Dollar value of matched trades | Coinbase Q3 2026: crypto spot $134.5 billion (consumer $23.4 billion, institutional $111.1 billion), derivatives $985.9 billion, stablecoin volume $93.5 billion, total $1,213.8 billion (Q3 2025 total: $1,249.1 billion). [Coinbase Q3 2026 deck](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000121/q326earningsdeck_vsec.htm) | Coinbase, Dune | Less important: know the direction (spot fell about 54% year over year) |
| Consumer take rate (rough) | Consumer transaction revenue / consumer spot volume | Q3 2025: $844 million / $57.4 billion, about 1.5% (my arithmetic from the [deck](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000121/q326earningsdeck_vsec.htm)) | Coinbase | Can skip: distorted in 2026 because consumer revenue now includes prediction markets and derivatives |
| Assets on platform, AOP (customer crypto and stablecoins Coinbase holds or manages) | Dollar value at market price, excluding self-custody wallets | $376.6 billion at Sept 30, 2026, down from $515.9 billion, mainly lower prices. [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | Coinbase, especially custody | Less important: Coinbase only, but central to the custody role |
| Staking revenue (blockchain rewards) | Coinbase's share of rewards earned by staking customers' assets | $85.7 million in Q3 2026, down 54% on lower Solana and Ether prices and reward rates. [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | Coinbase | Can skip: one line item |
| Custody fees | Fees on assets held for institutions | Not a separate line in the Q3 2026 10-Q; most likely inside other subscription and services revenue ($109.0 million), my inference. [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | Coinbase custody | Can skip: not broken out |
| Stablecoin reserve income | Average reserves x reserve return rate | Circle Q3 2026: $657.6 million, 3.5% rate; USDC in circulation $73.9 billion at Sept 30, 2026 (flat year over year), 27% of US dollar stablecoins by Circle's measure. Coinbase stablecoin revenue $306.9 million; average USDC held in Coinbase products $22 billion. [Circle 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm); [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | Coinbase, Dune | More important: 3 postings name stablecoins; this is how stablecoins make money |
| Users | Affirm active consumers (one or more transactions in 12 months); Coinbase monthly transacting users (one or more transactions in a rolling 28 days) | Affirm 28.7 million (up 19%); Coinbase 7.4 million in Q3 2026 (9.3 million a year earlier). [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm); [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | Affirm, Coinbase | Less important |

### 2.3 How data, AI and support work at these firms
- **Affirm.** Its risk model approves and prices each loan in real time and is designed for lower fraud and higher approval rates than traditional credit models. [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm). In FQ1 2027 it introduced a transformer-based underwriting model (the same family of model as large language models) that added 3.4% end-to-end conversion with credit losses flat, while keeping decisions deterministic and explainable to consumers; it also rolled out a risk model just for the Affirm Card. [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm). The Analyst posting covers online experiments on fraud and identity strategies, tiered cutoffs for fraud models, and funnel dashboards; the Client Success posting covers merchant business reviews with data and Salesforce work (postings 087, 147).
- **Capital One.** Tracks credit quality by refreshed FICO score (73% of domestic card loans were above 660 at Sept 30, 2026) and lists the use, reliability and accuracy of its models, AI and data as a business risk. [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm). The US Card data science team builds models across the card lifecycle (marketing, acquisitions, underwriting, fraud) in Python, SQL or Databricks and PySpark, on AWS (posting 042). Capital One describes Brex, now reported in its Domestic Card segment, as an AI-native finance software platform that uses AI agents to automate workflows. [Capital One newsroom](https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/)
- **Coinbase.** Support was the attack surface in the 2025 data theft: an attacker paid contractors or employees in support roles outside the US to collect customer data (names, addresses, masked bank and Social Security numbers, ID images, balances) from internal systems they could reach for their jobs. Coinbase warned the data could be used to trick customers and offered to repay retail customers who had sent funds to the attacker because of it. [8-K, May 15, 2025](https://www.sec.gov/Archives/edgar/data/1679788/000167978825000094/coin-20250514.htm). Customer support expense rose 79% in 2025 to $224.2 million. [Coinbase 10-K FY2025](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm). The May 2026 restructuring (about 700 jobs) was to manage expenses in current market conditions and optimize operations. [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf). The CEO frames the next opportunity as agentic finance: AI agents that trade, pay for goods and services, and raise money. [Q3 2026 call](https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf). Data work: the Data Analytics Engineer sits in IT's Governance and Analytics team and builds tested dbt and Airflow pipelines into Snowflake for internal leadership dashboards in Hex, Looker or Tableau (posting 051), so expect questions on data modeling and trust more than on crypto markets. Custody operations: launch readiness for Vault, asset migrations and delistings with Legal and Compliance checkpoints (posting 138).
- **Spreedly.** Support engineers reproduce customer issues from logs, source code and API and SDK behavior, own the Checkout SDK, help run incidents, and write engineering escalations; about 60% of time on complex tickets (posting 056). It began processing agentic commerce transactions (payments started by AI agents) in Q4 2025. [Spreedly, Jan 27, 2026](https://www.spreedly.com/blog/spreedly-announces-record-growth). Composer (Oct 21, 2026) is a visual workflow builder that puts fraud checks, 3-D Secure, routing, retries and decline-code handling on one canvas, with A/B tests; Spreedly's product menu also lists Agentic, one integration for selling inside ChatGPT, Gemini and other AI agent platforms. [Spreedly Composer post](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration)
  (Review 2026-12-23: Composer is older than the Oct 21, 2026 post. Spreedly introduced it in its Winter Release of Mar 7, 2025, bought Dodgeball on Sep 15, 2025, and shipped Composer 2.0 with Dodgeball's logic engine on Apr 1, 2026; https://www.spreedly.com/blog/spreedly-winter-release, https://www.spreedly.com/blog/spreedly-acquires-dodgeball, https://www.spreedly.com/blog/spreedly-spring-release-2026.)
- **Dune.** Solutions engineers get customers live on API, datashares (Snowflake, BigQuery, Databricks, S3) and feeds, debug data and delivery issues with engineering, and build demos and coverage statements; the go-to-market team is AI-first (posting 059). In May 2026 Dune cut about 25% of staff, citing AI efficiencies and Dune MCP, which lets teams and agents build dashboards without SQL. [The Block, May 14, 2026](https://www.theblock.co/post/401322/crypto-data-firm-dune-cuts-25-of-staff-citing-ai-efficiencies). On Oct 22, 2026 it launched real-time onchain trading data feeds covering more than 200 venues on 12 networks. [The Block](https://www.theblock.co/news/business/2026-10-22-dune-onchain-trading-data-feeds-421889)
- **BJAK.** AI agents and automations for onboarding, support, KYC (know your customer identity checks), risk review, CRM, document handling, claims, renewals and payments, designed around accuracy, hallucination risk, latency, cost, security, compliance and user trust, with evaluation, monitoring and fallback to rules or human review (postings 062, 076).

### Inferences
- A common thread: approval rate up, fraud and credit losses flat. Affirm's transformer result (more conversion, same losses) is the cleanest example to cite in any of these interviews.
- Coinbase's revenue is now half interest-like (stablecoin and staking) and half trading, so falling interest rates hurt it even when trading is strong.
- Circle paid out about 62% of its reserve income as distribution and transaction costs in Q3 2026 ($409.2 million / $657.6 million, my arithmetic), which is why distribution partners like Coinbase matter so much in stablecoins.
- Two market sizes disagree because they measure different things: Coinbase put the whole stablecoin market at $304 billion at the end of Q3 2026 [Coinbase deck](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000121/q326earningsdeck_vsec.htm), while Circle's 27% share counts only US dollar, fiat-backed coins above $100 million with regular public attestations [Circle 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm). In an interview, name the source when you quote a share.

### Gaps
- A typical card authorization rate, a typical credit card interchange rate and a current card fraud rate: no primary source opened in this pass.
- Interview reports for these six employers were not searched in this pass, so "what interviewers expect" rests on the postings and the employers' own filings.
- Circle's transparency page (data as of Dec 21, 2026) did not load its reserve figures for me, so current USDC circulation after Sept 30, 2026 is not in these notes. [Circle](https://www.circle.com/transparency)

---

## 3. Rules and standards (each tagged), status in December 2026

### Takeaway
Two big shifts: stablecoins now have a federal law with rules taking effect on January 18, 2027, while the broader crypto market structure bill failed in the Senate; and US consumer finance regulation pulled back federally (the CFPB withdrew its BNPL rule in 2025) while states such as New York moved in. Card security rules (PCI DSS v4.0.1, Visa VAMP) tightened on fixed dates in 2025 and 2026.

### Cited findings

**3.1 PCI DSS v4.0 and v4.0.1, with the requirements that took effect March 31, 2025**
- What it is: the card industry's security standard for anyone who stores, processes or transmits card data; v4.0.1 is the current version, a corrective update of v4.0. The PCI Security Standards Council's December 2026 posts still refer to v4.0.1 (for example, a mapping to the EU's DORA law on Dec 14, 2026). [PCI SSC blog](https://blog.pcisecuritystandards.org)
- March 31, 2025: requirements 6.4.3 (keep an inventory of payment page scripts and authorize each one) and 11.6.1 (detect changes or tampering on payment pages), plus 12.3.1 (targeted risk analysis), took effect. The SAQ A self-assessment for merchants who fully outsource payment pages dropped those requirements but added a check that the merchant's site is not open to script attacks, effective the same day. [PCI SSC, Jan 30, 2025](https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a)
- Who it applies to: merchants, processors and vendors such as Spreedly that hold card numbers; Capital One, Affirm (Affirm Card) and Coinbase (cards) as card programs.
- What it means for you: at Spreedly, tokenization exists largely to shrink a merchant's PCI scope (fewer systems ever see a card number). [Spreedly explainer](https://www.spreedly.com/blog/how-does-payment-tokenization-work). In support, a script or iframe change on a checkout page is now a compliance event, not just a bug.
- Status Dec 2026: v4.0.1 in force; all future-dated requirements active since March 31, 2025.
- Tag: **Less important.** Named in 0 of 9 postings; core only at Spreedly (treat it as More important for the Spreedly interview).

**3.2 Tokenization and network tokens**
- What it is: tokenization swaps the card number for a stand-in value. A vault token works only inside the system that issued it; a network token is issued by the card network (for example, Visa Token Service), is tied to a merchant or device, and is updated automatically when the card is reissued. [Spreedly explainer](https://www.spreedly.com/blog/how-does-payment-tokenization-work); [Visa 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm)
- Who: networks, issuers, gateways, orchestrators, merchants.
- What it means for you: network tokens keep subscriptions billing after a card is replaced and help approvals; a gateway's own tokens lock a merchant to that gateway, which is Spreedly's pitch for a neutral vault. Visa Payment Passkey links tokens to the shopper's device passkey (fingerprint or face unlock), and Visa Intelligent Commerce is Visa's platform for payments that AI agents start. [Visa 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm)
- Status Dec 2026: over 60% of Visa ecommerce transactions were tokenized at Sept 30, 2026 [Visa 10-K](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm); Spreedly, citing Visa, says more than 17.5 billion Visa tokens are in circulation [Spreedly explainer](https://www.spreedly.com/blog/how-does-payment-tokenization-work). Careful: Dune's "tokenized assets" means something else (stocks or funds issued as blockchain tokens).
- Tag: **More important.** Touches Spreedly (its product), Capital One, Affirm and Coinbase card programs; a likely Spreedly support question.

**3.3 3-D Secure (EMV 3DS)**
- What it is: a protocol that lets the merchant and the card issuer share transaction, payment and device data to authenticate an online buyer; most purchases pass without friction, and riskier ones get a challenge such as a one-time code or biometric. EMVCo recommends version 2.2 or higher; its latest specification bulletin is dated Dec 18, 2026, and a FIDO (passkey) data white paper explains using passkey data inside 3DS. [EMVCo](https://www.emvco.com/emv-technologies/3-d-secure/)
- Who: online merchants, issuers, gateways; required in Europe for strong customer authentication, optional in the US.
- What it means for you: a sudden rise in declines or drop-off can come from a 3DS rule change; Spreedly's Composer places the 3DS step between the fraud check and the authorization. [Spreedly Composer post](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration)
- Status Dec 2026: EMV 3DS 2.x current; no US mandate found.
- Tag: **Less important.** 0 postings; matters for Spreedly support only.

**3.4 Card network rules: Visa VAMP (2025 and 2026 changes) and Mastercard**
- What it is: the Visa Acquirer Monitoring Program merged Visa's older fraud (VFMP) and dispute (VDMP) programs into one count-based ratio: fraud reports plus disputes, divided by settled card-not-present transactions; disputes resolved through pre-dispute tools and fraud that qualifies for Compelling Evidence 3.0 are left out. It also tracks enumeration (card testing). [Visa VAMP fact sheet, May 2025](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf)
- Dates: threshold updates effective June 1, 2025; advisory period ended Sept 30, 2025; the merchant Excessive threshold fell from 2.2% to 1.5% on April 1, 2026 in the US, Canada, EU and Asia Pacific. Acquirer thresholds: 0.5% Above Standard, 0.7% Excessive. [Visa VAMP fact sheet](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf). A chargeback vendor adds fees of $4 to $8 per fraud report or dispute and says fines can reach any merchant above 0.3%; Visa's own sheet states neither, so treat both as unconfirmed. [Chargebacks911, updated Sept 22, 2026](https://chargebacks911.com/chargeback-monitoring-program/)
- Who: acquirers (merchants' banks) and, through them, merchants.
- What it means for you: Spreedly's fraud tools and Affirm's fraud strategies are judged against these lines; prevention tools that resolve a dispute before it becomes a chargeback lower the ratio.
- Mastercard: runs its own excessive chargeback and fraud programs; thresholds not verified in this pass (gap).
- Status Dec 2026: 1.5% merchant line in force since April 1, 2026.
- Tag: **Less important.** 0 postings name it, but it touches Spreedly and the Affirm Analyst's fraud work; know the formula and the 1.5% line.

**3.5 Regulation E (electronic fund transfers)**
- What it is: the CFPB rule for consumer electronic transfers (debit cards, prepaid, transfers from bank accounts). If a consumer reports a lost or stolen card within two business days, liability is at most $50; later, up to $500; unauthorized transfers on a statement must be reported within 60 days. The bank must investigate within 10 business days, or take up to 45 days if it provisionally credits the account within 10 business days. [12 CFR 1005.6](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1005&section=1005.6); [12 CFR 1005.11](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1005&section=1005.11)
- Who: Capital One (debit), Affirm (the Affirm Card is a debit card), any neobank BJAK builds in the US.
- What it means for you: support and dispute data have legal clocks; an analyst measuring dispute handling should track the 10-day and 45-day deadlines.
- Status Dec 2026: rule text unchanged (eCFR current).
- Tag: **Less important.** 0 postings; touches 3 employers at awareness level.

**3.6 Regulation Z and BNPL (the CFPB 2024 interpretive rule and its withdrawal)**
- What it is: Regulation Z implements the Truth in Lending Act: credit disclosures, and for credit cards a $50 cap on liability for unauthorized use and billing-error rules (consumer has 60 days to dispute; the card issuer must resolve within two billing cycles and no more than 90 days). [12 CFR 1026.12](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1026&section=1026.12); [12 CFR 1026.13](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1026&section=1026.13)
- BNPL: the CFPB's 2024 interpretive rule treated BNPL lenders like credit card issuers for dispute and refund rights. The CFPB withdrew it on May 12, 2025, with other guidance documents. [CFPB BNPL page, modified July 1, 2025](https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/)
- Who: Capital One (cards), Affirm (Truth in Lending disclosures apply to its loans [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm)).
- What it means for you: no federal BNPL-specific dispute rule now; states fill the gap. Affirm already lists government actions to cap interest rates among its risks. [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm)
- Status Dec 2026: Regulation Z in force; the 2024 BNPL rule withdrawn.
- Tag: **More important.** Touches Affirm (2 postings) and Capital One; a likely "what changed" question at Affirm, answered in one sentence.

**3.7 State BNPL laws (New York and others)**
- New York's Buy-Now-Pay-Later Act (Banking Law Article 14-B, sections 735 to 749) was signed on May 9, 2025. [McDermott, Mar 18, 2026](https://www.mcdermottlaw.com/insights/new-york-proceeds-with-expansive-regulation-of-buy-now-pay-later-products/); [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm)
- On Feb 23, 2026 the Department of Financial Services (DFS) released draft rules for a short pre-proposal comment period; the law and rules take effect 180 days after the final rule is adopted, with a transition for lenders already operating. [DFS press release](https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260223); Holland and Knight confirms the comments were due March 5, 2026 [HK, Mar 10, 2026](https://www.hklaw.com/en/insights/publications/2026/03/from-statute-to-supervision-preparing-for-new-yorks-new-bnpl). Conflict: McDermott calls the February text a proposed regulation in a 60-day comment period; the DFS release, the primary source, calls it a pre-proposal.
- The draft covers: a license from DFS (or authorization for banks), limits on fees and a ban on convenience fees, Truth in Lending style disclosures, refund timing, a 60-day billing error window and a $50 cap on unauthorized use, consent for each use of consumer data, and written underwriting that looks at income and debts. [McDermott](https://www.mcdermottlaw.com/insights/new-york-proceeds-with-expansive-regulation-of-buy-now-pay-later-products/). Interest may not exceed New York's general usury limit. [HK](https://www.hklaw.com/en/insights/publications/2026/03/from-statute-to-supervision-preparing-for-new-yorks-new-bnpl)
- Illinois also enacted a BNPL Loan Consumer Protection Act (SB 3561). [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm)
- What it means for you: data on fees, disputes and refunds will need state-level reporting; consent rules limit using loan data for marketing models.
- Status Dec 2026: New York's final rule not confirmed adopted (gap), so not yet in effect.
- Tag: **Less important.** Affirm only; still pending.

**3.8 GENIUS Act (stablecoins), its rules and effective dates**
- What it is: Public Law 119-27, approved July 18, 2025. It lets only permitted issuers offer payment stablecoins in the US; requires reserves of at least 1 to 1 in safe assets, a published monthly reserve report examined by a registered accounting firm and certified by the CEO and CFO, and an anti-money-laundering program that includes the technical ability to block, freeze and reject illegal transactions; and bans issuers from paying holders interest or yield just for holding the coin. [GENIUS Act text](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm). Votes: Senate 68 to 30 on June 17, 2025; House 308 to 122 on July 17, 2025. [Latham tracker](https://www.lw.com/en/us-crypto-policy-tracker/legislative-developments)
- Dates in the law: takes effect on the earlier of 18 months after enactment (January 18, 2027) or 120 days after the regulators' final rules; regulators were to issue rules within 1 year (by July 18, 2026); from 3 years after enactment (July 18, 2028), exchanges and other digital asset service providers may not offer a non-permitted stablecoin to people in the US. [GENIUS Act text](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm); [Gibson Dunn](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/)
- Implementing rules: OCC final rule issued Oct 21, 2026 (Federal Register Oct 23, 2026), effective Jan 18, 2027; anti-money-laundering and sanctions rules are left to a separate rulemaking with Treasury. [OCC Bulletin 2026-50](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html); [Gibson Dunn, Nov 9, 2026](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/). Per Gibson Dunn, the OCC rule requires redemption within two business days, at least $5 million of capital, weekly confidential and monthly public reserve reports, and it judges reward arrangements case by case. FDIC final rule approved Dec 10, 2026, effective Jan 18, 2027; it also says reserve deposits do not give stablecoin holders pass-through deposit insurance, and it treats tokenized deposits as deposits. [FDIC](https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act). As of Nov 9, 2026: Treasury had proposals (April and August 2026) and an interim final rule on state certification (Sept 30, 2026); the Federal Reserve proposed its rules Sept 29, 2026; NCUA proposals Feb 12 and May 18, 2026; none final. [Gibson Dunn](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/)
- Who: stablecoin issuers (Circle; banks issuing through subsidiaries), and exchanges and wallets that offer stablecoins (Coinbase).
- What it means for you: at Coinbase, the yield ban explains why USDC rewards are structured as Coinbase rewards and why the reward question fought over in the Senate matters; at Dune, stablecoin payments and reserve data are a product line for banks and regulators.
- Status Dec 2026: law enacted; OCC and FDIC rules final; takes effect Jan 18, 2027.
- Tag: **More important.** Touches Coinbase (2 postings) and Dune; stablecoins are named in 3 of 9 postings.

**3.9 CLARITY Act (crypto market structure)**
- What it is: H.R. 3633, a bill to split oversight of crypto markets between the SEC and CFTC. House passed it July 17, 2025, 294 to 134. Senate Agriculture advanced its version Jan 29, 2026 (12 to 11); Senate Banking advanced its version May 14, 2026 (15 to 9). The cloture vote on the motion to proceed failed 49 to 50 on Sept 15, 2026; no later action reported. [Latham tracker](https://www.lw.com/en/us-crypto-policy-tracker/legislative-developments); [American Banker, Sept 15, 2026](https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50). American Banker notes banks still want limits on stablecoin yield in a future bill.
- Who: exchanges, brokers, DeFi, token issuers.
- What it means for you: no federal market structure law; SEC guidance and rule proposals (3.10) fill the gap.
- Status Dec 2026: stalled on the Senate calendar. Bills that have not passed both chambers expire when a Congress ends, and the 119th Congress ends January 3, 2027 (general rule; my inference that it dies then).
- Tag: **Less important.** Coinbase and Dune only; it failed, so one sentence is enough.

**3.10 SEC crypto policy, 2025 and 2026**
- January 23, 2025: Staff Accounting Bulletin 122 rescinded SAB 121, which had pushed custodians of crypto toward booking customer crypto on their balance sheets; effective Jan 30, 2025. [SEC SAB 122](https://www.sec.gov/rules-regulations/staff-guidance/staff-accounting-bulletins/staff-accounting-bulletin-122)
- February 27, 2025: SEC dismissed its civil enforcement case against Coinbase, citing the work of its Crypto Task Force. [SEC release 2025-47](https://www.sec.gov/newsroom/press-releases/2025-47). Coinbase had announced the agreement in principle on Feb 21, 2025. [Coinbase 8-K](https://www.sec.gov/Archives/edgar/data/1679788/000119312525031346/d857645d8k.htm). Coinbase's 10-K says the SEC dismissed many crypto cases in 2025. [Coinbase 10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm)
- May 29, 2025: staff statement on certain protocol staking activities (staking tied to running a proof-of-stake network). [SEC](https://www.sec.gov/newsroom/speeches-statements/statement-certain-protocol-staking-activities-052925)
- March 17, 2026: Commission interpretation (Release 33-11412) on how securities laws apply to crypto; per the Chairman, digital commodities, digital collectibles, digital tools and GENIUS Act payment stablecoins are not securities, while tokenized traditional securities still are. [SEC, Mar 17, 2026](https://www.sec.gov/newsroom/speeches-statements/atkins-remarks-regulation-crypto-assets-031726); [SEC, Aug 18, 2026](https://www.sec.gov/newsroom/speeches-statements/atkins-statement-regulation-crypto-assets-081826)
- August 18, 2026: proposed Regulation Crypto Assets: one exemption for offerings up to $5 million over four years, one for up to $75 million per 12 months, and a conditional safe harbor under which a crypto asset that meets the conditions is not treated as subject to an investment contract (so not a security on that ground); published in the Federal Register Aug 21, 2026; comments were due Oct 20, 2026. [SEC proposal](https://www.sec.gov/files/rules/proposed/2026/33-11434.pdf)
- September 17, 2026: temporary, conditional Innovation Exemption for permissioned trading of tokenized NMS stocks (listed US stocks issued as tokens) through automated market makers and liquidity pools. [SEC order 34-106402](https://www.sec.gov/files/rules/exorders/2026/34-106402.pdf). The three 2026 actions above are also listed by [Cornerstone Research, Oct 19, 2026](https://www.cornerstone.com/insights/articles/the-sec-on-crypto-assets-2026-developments/).
- December 8, 2026: proposed changes to broker-dealer rules (Rule 15c3-3 and a new Rule 15c3-6) so one registered broker-dealer can carry traditional securities, tokenized securities and non-security crypto; qualifying non-security crypto would take the existing 20% capital haircut for spot commodities and GENIUS-compliant payment stablecoins 2%. Non-security crypto is not covered by SIPA (the investor protection fund for broker failures), so Rule 15c3-6 sets possession and control rules for it. [SEC, Dec 8, 2026](https://www.sec.gov/newsroom/speeches-statements/atkins-120826-statement-proposed-amendments-broker-dealer-financial-responsibility-rules-applied-crypto-assets)
- Commissioner Hester Peirce, who led crypto work, resigned effective Oct 2, 2026. [SEC Crypto Task Force page](https://www.sec.gov/about/crypto-task-force)
- What it means for you: Coinbase listings, staking and tokenized stocks depend on this guidance; Dune's tokenized asset data serves the same trend.
- Status Dec 2026: interpretation in force; Regulation Crypto Assets and the broker-dealer custody rule are proposals only.
- Tag: **Less important.** Coinbase and Dune only; 0 postings name the SEC.

**3.11 Crypto custody rules**
- Coinbase Custody Trust Company is a New York limited purpose trust company supervised by NYDFS and a qualified custodian under the Investment Advisers Act; Coinbase keeps customer and corporate crypto in separate accounts and treats custodied assets under UCC Article 8 so they stay outside Coinbase's estate in a bankruptcy. [Coinbase 10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm)
- NYDFS updated its custody guidance on Sept 30, 2025. California's Digital Financial Assets Law licensing took effect July 1, 2026. [Latham tracker](https://www.lw.com/en/us-crypto-policy-tracker/legislative-developments)
- OCC national trust banks: Circle received final OCC approval for First National Digital Currency Bank (Circle National Trust) on July 9, 2026; it opened July 24, 2026. [Circle 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm)
- The SEC's Dec 8, 2026 proposal (3.10) would add federal rules for crypto held by broker-dealers.
- What it means for you: the Coinbase custody role writes procedures, client notices and decision records for launches, migrations and delistings; this is where controls and escalation matter.
- Status Dec 2026: state trust charters plus new federal trust banks; SEC broker-dealer custody rule proposed only.
- Tag: **Less important.** Coinbase only, but **More important** for the Custody Product Operations interview.

**3.12 Travel Rule**
- What it is: a Bank Secrecy Act rule (31 CFR 1010.410(f)) that makes a money transmitter pass sender and recipient information to the next financial institution for transfers of $3,000 or more; FinCEN's 2019 guidance says it applies to crypto transfers, whether the required information travels inside the transfer or has to be sent separately. [FinCEN FIN-2019-G001, May 9, 2019](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf) (older source; rule unchanged as far as I found). Coinbase names the Travel Rule as a compliance cost. [Coinbase 10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm)
- Who: exchanges and custodians (Coinbase); Dune sells compliance data use cases.
- What it means for you: withdrawals to other platforms need counterpart data; support sees delayed withdrawals when that data is missing.
- Status Dec 2026: $3,000 US threshold unchanged (no newer US rule found).
- Tag: **Less important.** Coinbase and Dune; 0 postings.

**3.13 OFAC (sanctions) for crypto**
- Coinbase's compliance program bars sanctioned people, entities and countries as defined by OFAC, Treasury's sanctions office. [Coinbase 10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm)
- March 21, 2025: Treasury removed sanctions on Tornado Cash (a crypto mixing tool) after reviewing the new legal and policy questions of sanctioning activity in new technology; the removal was filed in the Van Loon court case. Treasury said it will keep using sanctions against North Korean hacking and laundering. [Treasury](https://home.treasury.gov/news/press-releases/sb0057)
- GENIUS issuers must be able to block, freeze and reject illegal transactions. [GENIUS Act text](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm)
- What it means for you: wallet screening and blocked-address data are daily inputs for exchange compliance and for Dune's compliance customers.
- Status Dec 2026: in force; GENIUS sanctions rules still pending with Treasury. [OCC Bulletin 2026-50](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html)
- Tag: **Less important.** Coinbase and Dune; 0 postings.

**3.14 Form 1099-DA (crypto broker tax reporting)**
- What it is: the IRS form brokers use to report digital asset sale proceeds; tax year 2025 forms exist (the first year). Cost basis is reported for assets acquired after 2025 in custodial accounts. Under an optional method, brokers need not report qualifying stablecoin sales if a customer's yearly proceeds are $10,000 or less, or specified NFT sales at $600 or less. Staking rewards are not reported on this form, and wallet software where users hold their own keys is not a broker. [IRS About Form 1099-DA, reviewed Nov 12, 2026](https://www.irs.gov/forms-pubs/about-form-1099-da); [IRS instructions, updated Dec 15, 2026](https://www.irs.gov/instructions/i1099da)
- Who: Coinbase and other custodial brokers.
- What it means for you: data pipelines must keep acquisition dates and cost basis per lot from 2026 on.
- Status Dec 2026: first forms for 2025 sales went out in early 2026; basis reporting starts with 2026 acquisitions.
- Tag: **Can skip.** Coinbase only, and neither Coinbase role is in tax.

**3.15 Regulation II (debit interchange): newer change check only**
- No change found after the Eighth Circuit decision of Oct 26, 2026: the Fed's Regulation II page was last updated May 17, 2024 [Federal Reserve](https://www.federalreserve.gov/paymentsystems/regii-about.htm), and Visa's Nov 5, 2026 10-K says only that conflicting federal court decisions on Regulation II have created uncertainty and could lead to a much lower debit cap [Visa 10-K](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm). New: the Fed's average-fee page, updated Dec 23, 2026, gives 2025 averages (23 cents regulated, 60 cents exempt). [Federal Reserve](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm)
- Tag: **Can skip.** The site covers it.

### Inferences
- The "rule" questions most likely at these employers are framed as business questions: "How would the GENIUS Act change Coinbase's USDC revenue?" or "What happens to Affirm if states cap BNPL interest?" Prepare one-sentence answers, not legal detail.
- For Spreedly, PCI scope, network tokens, 3DS and the VAMP line together explain why merchants buy orchestration.

### Gaps
- Mastercard's excessive chargeback and fraud thresholds (not verified).
- New York DFS: a formal proposal dated July 15, 2026 with comments to Sept 14, 2026 appeared only in a search summary; adoption status not found.
  (Review 2026-12-23: DFS's own text of the proposed 3 NYCRR Part 423, posted July 2026, confirms the formal proposal; it takes effect 180 days after the Notice of Adoption, and its dispute clock is 60 days for the customer to report, acknowledgment within 30 days, and resolution within two statement cycles, at most 90 days. No adoption found; https://www.dfs.ny.gov/system/files/documents/2026/07/rp-bank-3nycrr-423-text.pdf.)
- Treasury's state-regime rule: a search summary said it was under White House review from Dec 7, 2026; not opened.
- The CFPB's own institutional status in late 2026 and any 2026 federal credit card rate cap: not researched.
- The congressional repeals of the IRS DeFi broker rule and of the CFPB's payment app supervision rule in 2025, and FATF's 2025 update to its Recommendation 16: not verified.
- PCI DSS next version (a search summary said 2028) and a 2026 request for comments: not verified on the Council's site.
- Date of the CFPB BNPL withdrawal: the CFPB's page says May 12, 2025, which these notes use; a consumer advocacy brief seen only in a search summary dates it to April 2025.

---

## 4. What changed in 2025 and 2026, with exact dates (each tagged)

### Takeaway
2025 was consolidation and deregulation (Capital One and Discover, Coinbase and Deribit, SEC cases dropped, GENIUS Act signed). 2026 brought integration and rules: Capital One bought Brex, the OCC and FDIC finalized stablecoin rules, the CLARITY Act failed, Affirm won approval for its own bank, and crypto revenue fell with prices while prediction markets and stablecoins grew.

### Cited findings (chronological)

| Date | What happened | Tag and reason | Source |
|---|---|---|---|
| 2025-01-23 | SAB 122 rescinds SAB 121 (custody accounting), effective Jan 30 | Can skip: accounting detail, Coinbase only | [SEC](https://www.sec.gov/rules-regulations/staff-guidance/staff-accounting-bulletins/staff-accounting-bulletin-122) |
| 2025-02-14 | Affirm and Shopify sign a global installment program agreement | Less important: Affirm; Shopify is a top partner | [Affirm 10-K exhibit list](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) |
| 2025-02-27 | SEC dismisses its case against Coinbase (agreement announced Feb 21) | More important: Coinbase x2; the turn in US crypto policy | [SEC 2025-47](https://www.sec.gov/newsroom/press-releases/2025-47) |
| 2025-03-17 | Walmart's OnePay picks Klarna for installment loans; Walmart was about 5% of Affirm GMV in the half year to Dec 31, 2024 | Less important: Affirm; shows partner concentration risk | [Affirm 8-K](https://www.sec.gov/Archives/edgar/data/1820953/000182095325000036/afrm-20250317.htm) |
| 2025-03-21 | Treasury delists Tornado Cash | Can skip: niche | [Treasury](https://home.treasury.gov/news/press-releases/sb0057) |
| 2025-03-31 | PCI DSS v4.0.1 future-dated requirements (6.4.3, 11.6.1, 12.3.1) and new SAQ A take effect | Less important: Spreedly | [PCI SSC](https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a) |
| 2025-04-18 | Fed consent order with Discover over card misclassification (Discover is now part of Capital One) | Can skip: legacy issue | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2025-05-08 | Coinbase agrees to buy Deribit (options exchange) for $700 million cash plus 10,997,881 shares | Less important: Coinbase; derivatives growth story | [Coinbase 8-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978825000086/coin-20250508.htm) |
| 2025-05-12 | CFPB withdraws the 2024 BNPL interpretive rule | More important: Affirm x2 | [CFPB](https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/) |
| 2025-05-14 | New York Attorney General sues Capital One over 360 Savings rates | Less important: Capital One reputation | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2025-05-15 | Coinbase 8-K on the data theft (extortion email May 11): bribed overseas support staff or contractors; cost estimate $180 million to $400 million; $311.2 million paid in 2025; no passwords or private keys taken | More important: Coinbase x2, and a support lesson for every employer here | [8-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978825000094/coin-20250514.htm); [10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm) |
| 2025-05-18 | Capital One completes its Discover acquisition (already on the site) | More important: Capital One; context for the network | site question pay-07 |
| 2025-05-19 | Coinbase added to the S&P 500 | Less important: Coinbase; a mark of acceptance | [Wikipedia S&P 500 list](https://en.wikipedia.org/wiki/List_of_S%26P_500_companies) |
| 2025-05-29 | SEC staff statement on protocol staking | Can skip | [SEC](https://www.sec.gov/newsroom/speeches-statements/statement-certain-protocol-staking-activities-052925) |
| 2025-06-01 | Visa VAMP thresholds take effect (advisory period to Sept 30, 2025) | Less important: Spreedly, Affirm Analyst | [Visa](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) |
| 2025-06-23 | Court denies Visa's motion to dismiss the DOJ debit monopoly suit (filed Sept 24, 2024) | Can skip: one employer, indirect | [Visa 10-K](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm) |
| 2025-07-01 | Affirm reincorporates in Nevada | Can skip | [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) |
| 2025-07-17 | House passes the CLARITY Act (294 to 134) and the GENIUS Act (308 to 122) | Less important: context | [Latham](https://www.lw.com/en/us-crypto-policy-tracker/legislative-developments) |
| 2025-07-18 | GENIUS Act signed (Public Law 119-27) | More important: Coinbase, Dune | [Law text](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) |
| 2025-08-14 | Coinbase closes Deribit (fair value of consideration $4.3 billion) | Less important: Coinbase | [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) |
| 2025-10-08 | Coinbase buys Echo, an onchain fundraising platform, for $176.0 million | Can skip | [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) |
| 2025-11-06 | Affirm and Amazon sign a new installment financing agreement (Amazon was 22% of Affirm's fiscal 2026 GMV) | More important: Affirm's largest partner | [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) |
| 2025-11-10 | Visa and Mastercard sign a new settlement with the merchant injunctive relief class (preliminary approval June 9, 2026; final approval motion July 15, 2026; hearing set for Nov 16, 2026, outcome not found) | Less important: Capital One, card economics | [Visa 10-K](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm); [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2025-12 | Coinbase starts its Everything Exchange push: US stock trading (as an introducing broker), futures, perpetual futures and prediction markets | More important: Coinbase x2; its postings now describe this | [Coinbase 10-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm) |
| 2025-12-15 | Coinbase reincorporates in Texas | Can skip | [Coinbase 8-K](https://www.sec.gov/Archives/edgar/data/1679788/000167978825000247/coin-20251215.htm) |
| 2026-01-09 | Global Payments completes its Worldpay purchase and sells its Issuer Solutions business to FIS | Less important: the biggest payments deal of the period; it reshapes the processor market that merchants route across | [Global Payments 8-K](https://www.sec.gov/Archives/edgar/data/1123360/000110465926002705/tm262856d1_8k.htm) |
| 2026-01-22 | Capital One signs to buy Brex | More important: Capital One card strategy | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2026-01-23 | Affirm applies for Affirm Bank, a Nevada industrial loan company | More important: Affirm x2 | [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) |
| 2026-01-27 | Spreedly reports record growth; agentic commerce transactions since Q4 2025 | Less important: Spreedly | [Spreedly](https://www.spreedly.com/blog/spreedly-announces-record-growth) |
| 2026-02-23 | New York DFS releases draft BNPL rules | Less important: Affirm; pending | [DFS](https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260223) |
| 2026-03-17 | SEC interpretation on crypto assets (Release 33-11412) | Less important: Coinbase, Dune | [SEC](https://www.sec.gov/newsroom/speeches-statements/atkins-remarks-regulation-crypto-assets-031726) |
| 2026-04-01 | Visa VAMP merchant threshold drops to 1.5% (US, Canada, EU, Asia Pacific) | Less important: Spreedly, Affirm Analyst | [Visa](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) |
| 2026-04-07 | Capital One completes Brex: about $4.5 billion ($2.6 billion cash and 10.6 million shares), plus $1.1 billion of Brex debt repaid | More important: Capital One | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2026-04-20 | Court gives final approval to Capital One's 360 Savings settlement ($425 million fund and a rate increase); appealed June 17, 2026 | Less important: Capital One | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2026-05-05 | Coinbase restructuring, about 700 jobs cut | Less important: Coinbase; context for hiring | [Coinbase 10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) |
| 2026-05-14 | Dune cuts about 25% of staff, citing AI efficiencies | Less important: Dune | [The Block](https://www.theblock.co/post/401322/crypto-data-firm-dune-cuts-25-of-staff-citing-ai-efficiencies) |
| 2026-05-20 | Final approval of the Discover card misclassification merchant settlement (Discover had reserved $1.2 billion) | Can skip | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2026-07-09 | OCC gives final approval to Circle's national trust bank (opened July 24) | Less important: stablecoin context | [Circle 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm) |
| 2026-08-18 | SEC proposes Regulation Crypto Assets | Less important: Coinbase, Dune | [SEC](https://www.sec.gov/files/rules/proposed/2026/33-11434.pdf) |
| 2026-08-27 | Affirm fiscal 2026 results: GMV $50.2 billion (up 37%), revenue $4.26 billion (up 32%) | More important: Affirm x2 | [Affirm 10-K](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) |
| 2026-09-15 | CLARITY Act cloture vote fails 49 to 50 | Less important: one sentence | [American Banker](https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50) |
| 2026-09-17 | SEC Innovation Exemption for tokenized stock trading | Can skip | [SEC](https://www.sec.gov/files/rules/exorders/2026/34-106402.pdf) |
| 2026-10-21 | OCC final GENIUS Act rule; same day Spreedly launches Composer (built with Dodgeball, which it calls newly acquired) (Review 2026-12-23: not a launch; Composer dates from Mar 7, 2025, Composer 2.0 from Apr 1, 2026, and Dodgeball was bought Sep 15, 2025, per Spreedly's own posts; see the correction in section 2) | More important (OCC rule): Coinbase, Dune. Less important (Composer): Spreedly | [OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html); [Spreedly](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration) |
| 2026-10-22 | Dune launches real-time onchain trading data feeds | Less important: Dune | [The Block](https://www.theblock.co/news/business/2026-10-22-dune-onchain-trading-data-feeds-421889) |
| 2026-10-29 | Coinbase Q3 2026: revenue $1.216 billion (down 35% year over year); prediction markets over $200 million annualized revenue; CFTC approval to list its own prediction contracts; record $22 billion average USDC in products; Circle deal renewed on the same terms; New Jersey to rescind its staking order | More important: Coinbase x2 | [10-Q](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf); [call](https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf) |
| 2026-11-03 | Capital One files its Q3 2026 10-Q: net interest margin 8.41%, credit card net charge-offs 4.01% (down 0.60 points), card fee growth partly from reissuing legacy debit cards onto its own network | More important: Capital One | [Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) |
| 2026-11-05 | Affirm FQ1 2027: GMV $14.4 billion, RLTC 4.3% of GMV, Affirm Card GMV $3.3 billion (up 117%), 6.0 million cardholders, transformer underwriting model | More important: Affirm x2 | [Affirm letter](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm) |
| 2026-11-05 | Visa 10-K: over 60% of ecommerce tokenized; Visa Stablecoin Platform launched in fiscal 2026; stablecoin-linked cards in over 225 programs in 50-plus countries | Less important: context for Spreedly and Coinbase | [Visa 10-K](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm) |
| 2026-12-08 | SEC proposes broker-dealer custody rules for crypto | Less important: Coinbase custody | [SEC](https://www.sec.gov/newsroom/speeches-statements/atkins-120826-statement-proposed-amendments-broker-dealer-financial-responsibility-rules-applied-crypto-assets) |
| 2026-12-10 | FDIC approves deposit insurance for Affirm Bank (15% minimum leverage ratio; approval lapses in 12 months if the bank is not opened) and finalizes its GENIUS Act rule | More important: Affirm x2; stablecoins | [FDIC Affirm](https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada); [FDIC GENIUS](https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act) |
| 2026-12-21 | Circle forms a joint venture (Vela) with Variational for an institutional trading platform, agrees to invest $100 million in Variational, and agrees to deploy the Omni derivatives trading platform on its Arc network (8-K filed Dec 22) | Can skip: too new to matter | [Circle 8-K](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000331/crcl-20261222.htm) |
| 2027-01-18 | GENIUS Act and the OCC and FDIC rules take effect | More important: the date to say out loud | [OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html) |

### Stablecoin growth in one paragraph
USDC averaged $73.3 billion in Q3 2026 (up 8% year over year) but ended the quarter flat at $73.9 billion; its onchain transaction volume rose 49% to $13.9 trillion; its share of dollar stablecoins fell to 27% from 29%. [Circle 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm). Coinbase's average USDC held in its products rose from $15 billion (Q3 2025) to $22 billion (Q3 2026), about 30% of all USDC, and Coinbase put the total stablecoin market at $304 billion at the end of Q3 2026. [Coinbase deck](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000121/q326earningsdeck_vsec.htm). Tag: **More important**, because 3 postings name stablecoins.

### Inferences
- Lower crypto prices hit Coinbase in 2026 (assets on platform down 27%, consumer spot volume down 59%), so Coinbase interviews may ask how you would help a business that must grow in a down market: diversification (prediction markets, derivatives, stablecoins) is its own answer.
- Affirm becoming a bank is the biggest Affirm change for a risk or client role: deposits as funding, and bank-style supervision of data and controls.

### Gaps
- Outcome of the Nov 16, 2026 final approval hearing on the Visa and Mastercard merchant settlement.
- Whether Capital One is moving credit cards (not only debit) to its own network.
  (Review 2026-12-23: partly, reported by trade press only. U.S. News, via WTOP on Mar 17, 2026, reported six Capital One credit cards as the first issued on Discover; Banking Dive reported on Dec 7, 2026 that much of the credit book still runs on Mastercard and the move is gradual; https://wtop.com/news/2026/03/capital-one-is-now-issuing-credit-cards-on-the-discover-network, https://www.bankingdive.com/news/mastercard-capital-one-credit-cards-discover/876643/.)
- Coinbase's own OCC trust charter application status.
  (Review 2026-12-23: the OCC gave Coinbase National Trust Company preliminary conditional approval on Apr 2, 2026, and the custody business moves there from Coinbase Custody Trust Company over three years; Banking Dive reported final approval on Nov 9, 2026; https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1370.pdf, https://www.bankingdive.com/news/coinbase-secures-unconditional-trust-charter/874135/.)
- Spreedly's Dodgeball acquisition date (a search summary said September 2025; Spreedly called it newly acquired in October 2026) and its Paysafe partnership date (a post exists in its blog index; date not checked).
  (Review 2026-12-23: Spreedly's post "Spreedly Acquires Dodgeball" is dated Sep 15, 2025; https://www.spreedly.com/blog/spreedly-acquires-dodgeball. The Paysafe date is still not checked.)
- Which company Coinbase replaced in the S&P 500.

---

## 5. A 60-second spoken answer: "What do you know about our industry?"

Here is how I see the industry. Payments companies earn small fees on huge volume, and lenders earn on credit, so everything depends on approving good customers and stopping fraud. A card issuer like Capital One earns interest and interchange; its net interest margin was 8.41 percent last quarter. A BNPL lender like Affirm earns merchant fees and interest, and tracks revenue less transaction costs, about 4.3 percent of volume. Orchestrators like Spreedly route each payment to the best gateway to lift approval rates. Crypto firms earn trading fees, but now about half of Coinbase's net revenue comes from stablecoins, staking and other services. Two shifts matter most. First, rules got clearer: the GENIUS Act's stablecoin rules take effect on January 18, 2027. Second, AI moved into core work, from Affirm's transformer underwriting model to AI agents in support and payments. My background in Python, SQL, data pipelines and LLM apps with careful evaluation fits right there.

(157 words. Swap the sentence about one company for the line below that matches the employer.)

Swap-in sentence per employer:
- **Affirm:** At Affirm, the numbers I would care about are the approval, fraud and conversion rates in the funnel, with 30-day delinquency at 2.9 percent and RLTC at 4.3 percent of GMV last quarter, and Affirm Bank just approved by the FDIC.
- **Capital One:** At Capital One, the card business now also runs its own network, moving debit cards onto Discover's rails, and it added Brex in April, so card data science spans lending risk, network economics and business payments.
- **Coinbase:** At Coinbase, almost half of net revenue now comes from subscriptions and services like USDC, staking and lending, so trustworthy data on balances matters as much as data on trades.
- **Spreedly:** At Spreedly, the job is keeping payments flowing across 150-plus gateways, which means debugging tokens, 3-D Secure and decline codes, and keeping merchants under Visa's new 1.5 percent fraud and dispute line.
  (Review 2026-12-23: say "more than 140 gateways"; see the correction after the Spreedly entry in section 1.)
- **Dune:** At Dune, banks, asset managers and regulators need trusted onchain data on stablecoins and tokenized assets from 130-plus chains, delivered by API or straight into Snowflake or BigQuery.
- **BJAK:** At BJAK, which already serves more than 9 million insurance users, AI agents for KYC, claims and payments need evaluation, guardrails and a human review step wherever a wrong answer costs money.
  (Review 2026-12-23: say "millions of insurance users"; the 9 million figure has no date, and Bloomberg had 7 million in December 2025.)

---

## 6. Five terms to define without notes

1. **Authorization (approval) rate.** Definition: the share of payment attempts that the card issuer approves, approved attempts divided by all attempts. Example: if 9,600 of 10,000 checkout attempts are approved, the rate is 96%, and a sudden drop after a routing change points to the gateway or 3-D Secure setup before fraud.
2. **Chargeback (and the VAMP ratio).** Definition: a reversal in which the cardholder's bank takes a disputed card payment back from the merchant's bank; Visa adds fraud reports and disputes and divides by settled card-not-present transactions. Example: 900 fraud reports plus 700 disputes on 100,000 settled online transactions is 1.6%, above Visa's 1.5% merchant line and its 1,500-count minimum, so the merchant would be flagged. ([Visa](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf))
3. **Network token.** Definition: a stand-in card number issued by the card network, tied to one merchant or device, that the network updates when the real card is reissued. Example: a streaming service that bills a network token keeps charging after the customer's card is replaced, where a stored old card number would decline as expired. ([Spreedly](https://www.spreedly.com/blog/how-does-payment-tokenization-work))
4. **RLTC (revenue less transaction costs).** Definition: Affirm's revenue minus the costs that come with each loan: credit loss provisions, funding costs, losses on loan purchase commitments, and processing and servicing. Example: in the quarter to Sept 30, 2026, $1,262.2 million of revenue minus $645.1 million of transaction costs left $617.1 million, 4.3% of $14.4 billion GMV. ([Affirm](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm))
5. **Payment stablecoin and reserve income.** Definition: a token redeemable 1 for 1 in dollars and backed by cash and short Treasuries; the issuer earns interest on the reserves, but under the GENIUS Act it may not pay holders interest just for holding. Example: Circle earned $657.6 million of reserve income in Q3 2026 at a 3.5% rate on about $73 billion of USDC, and shares it with distributors like Coinbase. ([Circle](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm))

---

## 7. The 3 facts to know first

1. **Stablecoin rules take effect January 18, 2027.** The GENIUS Act (signed July 18, 2025) requires 1 to 1 reserves, monthly reserve reports and no interest paid by issuers; the OCC (Oct 21, 2026) and FDIC (Dec 10, 2026) rules are final; the broader CLARITY Act failed a Senate vote 49 to 50 on Sept 15, 2026. ([Law](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm); [OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html); [FDIC](https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act); [American Banker](https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50))
2. **One number per money engine.** Affirm RLTC 4.3% of GMV (FQ1 2027); Capital One net interest margin 8.41% (Q3 2026); Coinbase subscription and services 49% of net revenue (Q3 2026); USDC reserves earned 3.5% (Q3 2026). (Sources in section 2.)
3. **Fraud and approval lines moved in 2025 and 2026.** PCI DSS payment page script rules since March 31, 2025; Visa's merchant fraud-and-dispute line down to 1.5% since April 1, 2026; over 60% of Visa ecommerce now tokenized; the CFPB's BNPL rule withdrawn May 12, 2025. (Sources in section 3.)

---

## 8. Twelve practice questions with short answers

1. **How does Affirm make money?** Merchant fees (higher for 0% APR offers), simple interest on loans, gains when it sells loans, servicing fees, and card network fees from the Affirm Card. Fiscal 2026 revenue was $4.26 billion.
2. **What is RLTC and why does Affirm report it?** Revenue minus credit, funding and processing costs tied to loans; it shows unit profit before overhead. It was 4.3% of GMV in FQ1 2027, above the 3.75% to 4.0% target.
3. **What changed at Capital One in 2025 and 2026?** It closed Discover (May 18, 2025), is moving its debit cards onto its own network, and bought Brex (April 7, 2026). Q3 2026 net interest margin 8.41%, credit card net charge-offs 4.01%.
4. **How much of Coinbase's revenue is not trading, and what is it?** About 49% of Q3 2026 net revenue: stablecoin revenue $306.9 million, staking rewards $85.7 million, interest and finance fees $68.6 million, and other services $109.0 million.
5. **What happened in Coinbase's May 2025 breach, and what is the lesson for support teams?** An attacker paid support contractors or employees outside the US to copy customer data from internal tools, then demanded money; the data could be used to trick customers, and Coinbase offered to repay those who were tricked. It paid $311.2 million in 2025. Lesson: give support staff only the data a ticket needs, monitor lookups without a business need, and warn customers about impostors.
6. **What does the GENIUS Act require, and when?** Only permitted issuers, 1 to 1 reserves, monthly reserve reports, freeze and block ability, no interest to holders; effective January 18, 2027; non-permitted coins barred from US platforms from July 18, 2028.
7. **Where does the CLARITY Act stand?** Passed the House July 17, 2025; failed a Senate cloture vote 49 to 50 on Sept 15, 2026; stalled, so SEC guidance fills the gap.
8. **How does Visa's VAMP ratio work, and what is the US line now?** Fraud reports plus disputes divided by settled card-not-present transactions, counted monthly; a merchant is Excessive at 1.5% and 1,500 counts since April 1, 2026 (was 2.2%).
9. **A merchant's approval rate fell from 95% to 90% overnight. What do you check first?** Split declines by response code, issuer, card type and gateway; look for a change made that day (deploy, routing rule, 3DS rule, fraud tool threshold, token setup); separate soft declines (retry may work) from hard declines; then check whether one issuer or region accounts for the drop.
10. **Network token versus gateway token: why does it matter to a merchant?** A network token is issued by the card network, updates itself when cards are reissued and can be used anywhere; a gateway token works only in that gateway, which locks the merchant in. Both reduce PCI scope because the merchant never stores the card number.
11. **What does Dune sell, and to whom?** Structured onchain data from 130-plus chains (stablecoins, tokens, lending, trading) through dashboards, API, datashares into Snowflake, BigQuery, Databricks or S3, and real-time trading feeds, to about 1,000 customers such as banks, asset managers, exchanges and regulators.
12. **In BJAK's AI finance agent, where should AI not decide alone?** Where errors cost money or break rules: KYC rejections, claim denials, payments above a limit, and anything the model is unsure about. Use rules or human review there, and measure accuracy, latency and cost with evaluations before and after launch.

---

## 9. Sources

All opened on 2026-12-23. "Filed" is the SEC filing date.

**Employer filings and pages**
| Title | URL | Published | Opened |
|---|---|---|---|
| Affirm FQ1 2027 shareholder letter (8-K exhibit) | https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm | 2026-11-05 | 2026-12-23 |
| Affirm 10-K, fiscal year ended June 30, 2026 | https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm | filed 2026-08-27 | 2026-12-23 |
| Affirm 8-K (Walmart OnePay and Klarna) | https://www.sec.gov/Archives/edgar/data/1820953/000182095325000036/afrm-20250317.htm | filed 2025-03-17 | 2026-12-23 |
| FDIC: Approves deposit insurance application for Affirm Bank | https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada | 2026-12-10 | 2026-12-23 |
| Capital One 10-Q, quarter ended Sept 30, 2026 | https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm | filed 2026-11-03 | 2026-12-23 |
| Capital One newsroom: Completes acquisition of Brex | https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/ | 2026-04-07 | 2026-12-23 |
| Coinbase 10-Q, quarter ended Sept 30, 2026 | https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf | filed 2026-10-29 | 2026-12-23 |
| Coinbase Q3 2026 earnings presentation transcript | https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf | 2026-10-29 | 2026-12-23 |
| Coinbase Q3 2026 earnings deck (8-K exhibit) | https://www.sec.gov/Archives/edgar/data/1679788/000167978826000121/q326earningsdeck_vsec.htm | 2026-10-29 | 2026-12-23 |
| Coinbase 10-K, fiscal year 2025 | https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm | filed 2026-02-12 | 2026-12-23 |
| Coinbase 8-K, Item 1.05 cybersecurity incident | https://www.sec.gov/Archives/edgar/data/1679788/000167978825000094/coin-20250514.htm | filed 2025-05-15 | 2026-12-23 |
| Coinbase 8-K, Deribit share purchase agreement | https://www.sec.gov/Archives/edgar/data/1679788/000167978825000086/coin-20250508.htm | filed 2025-05-08 | 2026-12-23 |
| Coinbase 8-K, SEC agreement in principle | https://www.sec.gov/Archives/edgar/data/1679788/000119312525031346/d857645d8k.htm | filed 2025-02-21 | 2026-12-23 |
| Coinbase 8-K, Texas reincorporation | https://www.sec.gov/Archives/edgar/data/1679788/000167978825000247/coin-20251215.htm | filed 2025-12-16 | 2026-12-23 |
| Circle 10-Q, quarter ended Sept 30, 2026 | https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm | filed 2026-11-04 | 2026-12-23 |
| Circle 8-K (Variational investment) | https://www.sec.gov/Archives/edgar/data/1876042/000187604226000331/crcl-20261222.htm | filed 2026-12-22 | 2026-12-23 |
| Circle transparency page | https://www.circle.com/transparency | as of 2026-12-21 (figures did not load) | 2026-12-23 |
| Global Payments 8-K (Worldpay completion) | https://www.sec.gov/Archives/edgar/data/1123360/000110465926002705/tm262856d1_8k.htm | filed 2026-01-12 | 2026-12-23 |
| Visa 10-K, fiscal year ended Sept 30, 2026 | https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm | filed 2026-11-05 | 2026-12-23 |
| Visa fiscal Q4 2026 earnings release | https://www.sec.gov/Archives/edgar/data/1403161/000140316126000126/q42026earningsrelease.htm | 2026-10-27 | 2026-12-23 |
| Spreedly: record growth | https://www.spreedly.com/blog/spreedly-announces-record-growth | 2026-01-27 | 2026-12-23 |
| Spreedly: Introducing Composer | https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration | 2026-10-21 | 2026-12-23 |
| Spreedly: How does payment tokenization work | https://www.spreedly.com/blog/how-does-payment-tokenization-work | undated (page shows dates up to 2026-12-03) | 2026-12-23 |
| Spreedly pricing | https://www.spreedly.com/pricing | undated | 2026-12-23 |
| Spreedly blog index | https://www.spreedly.com/blog | undated | 2026-12-23 |
| Dune pricing | https://dune.com/pricing | undated | 2026-12-23 |
| The Block: Dune cuts 25% of staff citing AI efficiencies | https://www.theblock.co/post/401322/crypto-data-firm-dune-cuts-25-of-staff-citing-ai-efficiencies | 2026-05-14 | 2026-12-23 |
| The Block: Dune launches onchain trading data feeds | https://www.theblock.co/news/business/2026-10-22-dune-onchain-trading-data-feeds-421889 | 2026-10-22 | 2026-12-23 |
| BJAK Malaysia home page | https://www.bjak.my/en | undated | 2026-12-23 |
| Wikipedia: List of S&P 500 companies | https://en.wikipedia.org/wiki/List_of_S%26P_500_companies | continuously edited | 2026-12-23 |

**Regulators, law and standards**
| Title | URL | Published | Opened |
|---|---|---|---|
| GENIUS Act, Public Law 119-27 (govinfo) | https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm | approved 2025-07-18 | 2026-12-23 |
| OCC Bulletin 2026-50, GENIUS Act final rule | https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html | 2026-10-21 | 2026-12-23 |
| FDIC: Board approves final rule implementing the GENIUS Act | https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act | 2026-12-10 | 2026-12-23 |
| FDIC press release list | https://www.fdic.gov/news/press-releases | list to 2026-12-10 | 2026-12-23 |
| SEC release 2025-47: dismissal of Coinbase action | https://www.sec.gov/newsroom/press-releases/2025-47 | 2025-02-27 | 2026-12-23 |
| SEC Staff Accounting Bulletin 122 | https://www.sec.gov/rules-regulations/staff-guidance/staff-accounting-bulletins/staff-accounting-bulletin-122 | 2025-01-23 | 2026-12-23 |
| SEC: Statement on certain protocol staking activities | https://www.sec.gov/newsroom/speeches-statements/statement-certain-protocol-staking-activities-052925 | 2025-05-29 | 2026-12-23 |
| SEC Chairman remarks on crypto assets (DC Blockchain Summit) | https://www.sec.gov/newsroom/speeches-statements/atkins-remarks-regulation-crypto-assets-031726 | 2026-03-17 | 2026-12-23 |
| SEC Chairman statement on Regulation Crypto Assets | https://www.sec.gov/newsroom/speeches-statements/atkins-statement-regulation-crypto-assets-081826 | 2026-08-18 | 2026-12-23 |
| SEC proposed rule: Regulation Crypto Assets (Release 33-11434) | https://www.sec.gov/files/rules/proposed/2026/33-11434.pdf | Federal Register 2026-08-21 | 2026-12-23 |
| SEC order: Innovation Exemption for tokenized NMS stock (34-106402) | https://www.sec.gov/files/rules/exorders/2026/34-106402.pdf | 2026-09-17 | 2026-12-23 |
| SEC Chairman statement on broker-dealer rules for crypto | https://www.sec.gov/newsroom/speeches-statements/atkins-120826-statement-proposed-amendments-broker-dealer-financial-responsibility-rules-applied-crypto-assets | 2026-12-08 | 2026-12-23 |
| SEC Crypto Task Force page | https://www.sec.gov/about/crypto-task-force | items to 2026-12-08 | 2026-12-23 |
| CFPB: Buy Now, Pay Later products | https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/ | modified 2025-07-01 | 2026-12-23 |
| eCFR 12 CFR 1005.6 (Reg E liability) | https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1005&section=1005.6 | current text | 2026-12-23 |
| eCFR 12 CFR 1005.11 (Reg E error resolution) | https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1005&section=1005.11 | current text | 2026-12-23 |
| eCFR 12 CFR 1026.12 (Reg Z card liability) | https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1026&section=1026.12 | current text | 2026-12-23 |
| eCFR 12 CFR 1026.13 (Reg Z billing errors) | https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-12?part=1026&section=1026.13 | current text | 2026-12-23 |
| NY DFS press release on BNPL rules | https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260223 | 2026-02-23 | 2026-12-23 |
| FinCEN guidance FIN-2019-G001 (page) | https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models | 2019-05-09 (older; rule unchanged) | 2026-12-23 |
| FinCEN guidance FIN-2019-G001 (PDF) | https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf | 2019-05-09 (older; rule unchanged) | 2026-12-23 |
| Treasury: Tornado Cash delisting | https://home.treasury.gov/news/press-releases/sb0057 | 2025-03-21 | 2026-12-23 |
| IRS: About Form 1099-DA | https://www.irs.gov/forms-pubs/about-form-1099-da | reviewed 2026-11-12 | 2026-12-23 |
| IRS: Instructions for Form 1099-DA (2027) | https://www.irs.gov/instructions/i1099da | updated 2026-12-15 | 2026-12-23 |
| Federal Reserve: Regulation II | https://www.federalreserve.gov/paymentsystems/regii-about.htm | updated 2024-05-17 | 2026-12-23 |
| Federal Reserve: Average debit card interchange fee by network | https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm | updated 2026-12-23 | 2026-12-23 |
| PCI SSC: Important updates for merchants validating to SAQ A | https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a | 2025-01-30 | 2026-12-23 |
| PCI SSC blog (recent posts) | https://blog.pcisecuritystandards.org | posts to 2026-12-14 | 2026-12-23 |
| EMVCo: EMV 3-D Secure | https://www.emvco.com/emv-technologies/3-d-secure/ | items to 2026-12-18 | 2026-12-23 |
| Visa Acquirer Monitoring Program fact sheet (v2) | https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf | file dated 2025-05-14 | 2026-12-23 |

**Law firm, press and vendor analysis**
| Title | URL | Published | Opened |
|---|---|---|---|
| Gibson Dunn: The GENIUS Act, OCC finalizes its payment stablecoin framework | https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/ | 2026-11-09 | 2026-12-23 |
| Latham and Watkins: US Crypto Policy Tracker, legislative developments | https://www.lw.com/en/us-crypto-policy-tracker/legislative-developments | updated December 2026 | 2026-12-23 |
| American Banker: Crypto market structure bill fails in Senate vote, 49-50 | https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50 | 2026-09-15 | 2026-12-23 |
| Cornerstone Research: The SEC on Crypto Assets, 2026 Developments | https://www.cornerstone.com/insights/articles/the-sec-on-crypto-assets-2026-developments/ | 2026-10-19 | 2026-12-23 |
| McDermott Will and Schulte: New York proceeds with expansive regulation of BNPL | https://www.mcdermottlaw.com/insights/new-york-proceeds-with-expansive-regulation-of-buy-now-pay-later-products/ | 2026-03-18 | 2026-12-23 |
| Holland and Knight: From statute to supervision, New York's BNPL regime | https://www.hklaw.com/en/insights/publications/2026/03/from-statute-to-supervision-preparing-for-new-yorks-new-bnpl | 2026-03-10 | 2026-12-23 |
| Chargebacks911: Chargeback monitoring programs | https://chargebacks911.com/chargeback-monitoring-program/ | 2026-05-01, updated 2026-09-22 | 2026-12-23 |

**Local evidence (saved job postings, in `career-data/jds/`)**
| File | Fetched by the tracker |
|---|---|
| `042-2026-12-18_capital-one_associate-data-scientist-us-card.md` | 2026-12-18 |
| `051-2026-12-18_coinbase_data-analytics-engineer.md` | 2026-12-18 |
| `056-2026-12-21_spreedly_support-engineer.md` (summary of a job board copy; employer page not confirmed) | 2026-12-21 |
| `059-2026-12-21_dune_solutions-engineer.md` | 2026-12-21 |
| `062-2026-12-21_bjak_applied-ai-engineer.md` | 2026-12-21 |
| `076-2026-12-22_bjak_applied-ai-engineer-ai-finance-agent.md` | 2026-12-22 |
| `087-2026-12-22_affirm_analyst.md` | 2026-12-22 |
| `138-2026-12-22_coinbase_specialist-custody-product-operations.md` | 2026-12-22 |
| `147-2026-12-22_affirm_client-success-support-specialist-ii.md` | 2026-12-22 |

---

## 10. What the existing site material gets wrong or leaves out

### Out of date or misleading
- **Importance tags are too low for this group.** Every payments item in `site/data/q/payments.js` and `site/data/t/payments.js` is tagged `skip` for the analyst role, and the `ana-pay` guide section says to skip payments unless the job is at a card network, because no target job asked about it and the Capital One payments job was skipped. That evidence is now stale: the tracker includes Capital One's US Card data science role, the Affirm Analyst posting asks for payment processing fundamentals and risk trends, and the Spreedly posting strongly prefers payments experience. Authorization, declines, fraud rate and chargebacks should be More important for the Affirm Analyst and Spreedly roles; interchange and network economics can stay Less important.
- **Role coverage is analyst only.** The payments items list only `analyst` in `roles`, but this employer group also hires support (Spreedly, Affirm), solutions (Dune), data (Coinbase, Capital One) and AI (BJAK) roles.
- **Small definition drift.** `pay-01` uses the 2025 10-K's list (Discover Network, PULSE, Diners Club International and Network Partners). The Q3 2026 10-Q glossary lists only the Discover Network, PULSE Network and Diners Club. Not wrong, but cite the date of the definition. ([Capital One 10-Q](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm))
- **Illustrative numbers could be real ones.** The interchange card's 2% example and `pay-06`'s 1.80% are made-up examples. The Fed now publishes 2025 debit averages (23 cents, 0.44% for regulated transactions; 60 cents, 1.39% exempt), which would be better facts to use. ([Federal Reserve](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm))
- **Regulation II status is still right.** No newer change found after Oct 26, 2026 (section 3.15).

### Missing (all new in these notes)
- BNPL: how Affirm makes money, RLTC and take rate, Affirm Card, the CFPB rule withdrawal (May 12, 2025), New York's pending BNPL rules, Affirm Bank (FDIC approval Dec 10, 2026).
- Capital One after Discover: Brex (April 7, 2026), Q3 2026 net interest margin and charge-offs, debit cards moving onto its own network, the merchant settlement still waiting for final approval.
- Orchestration and card security: vaults and network tokens, 3-D Secure, PCI DSS v4.0.1 and its March 31, 2025 requirements, Visa VAMP and the 1.5% line, decline handling.
- Crypto: Coinbase's revenue lines and 2025 to 2026 events, stablecoin economics (reserve income, distribution), GENIUS Act and its rules, CLARITY's failure, SEC 2025 to 2026 actions, custody, Travel Rule, OFAC, Form 1099-DA.
- Blockchain data: Dune's products and buyers.
- Consumer dispute clocks: Regulation E and Regulation Z timelines that support and dispute analysts work against.
