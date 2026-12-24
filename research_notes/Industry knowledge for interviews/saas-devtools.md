# Industry knowledge for interviews: B2B SaaS, AI software and developer tools (December 2026)

Researched on 2026-12-23 for an AI and data engineer (about 4 years of Python, SQL, data pipelines, ML and LLM apps) who is applying for support engineer, solutions and sales engineer, forward deployed engineer, customer success, implementation, GTM engineer, sales operations, FinOps analyst and software engineer roles at the 26 employers in section 1. The aim: material to answer "What do you know about our industry?"

## How to read these notes

- **Tags.** Every item in sections 2, 3 and 4 carries a tag: **More important**, **Less important** or **Can skip**. Each tag has a one-line reason. The reason counts how many of the 26 employers the item touches and how often the saved postings name it.
- **How a fact was seen.**
  - **Opened** means the page itself was read on 2026-12-23.
  - **Search summary** means only a search engine's summary of the page was seen. The page was not opened, so treat those facts as less certain.
  - **Posting** means the employer's saved job posting in `career-data/jds/`.
  - **Repo note** means an earlier verified note in this repository.
- **Limits of this pass.**
  - The shared web search allowance (200 searches per turn, shared by every researcher in the task) ran out partway through. After that, only pages with a known address could be opened.
  - Several benchmark surveys could not be found: KeyBanc and Sapphire Ventures, ICONIQ's growth and efficiency reports, and High Alpha 2025. They are listed in section 11.
  - Some pages refused automated reading (403 errors): Gartner, Axios, Twilio investor relations, Cuatrecasas and the Council of the EU.

## Evidence from the saved job postings

**Method.**
- I ran case-insensitive pattern searches over the saved postings of 26 employers: 28 postings in all, because NICE and Evio have two each. I converted the Yugabyte PDF to text first.
- Each employer counts once.
- Honeycomb, SingleStore and Salesforce have no saved posting, so they are not counted.
- "AI agents" uses a strict pattern (AI agent, agentic, voice agent, support agents, Agentforce), so that contact center "agents" (the people) are not counted.

| What the posting names | Employers (of 26) | Which ones (when few) |
|---|---|---|
| APIs | 19 | |
| Demos | 15 | |
| AI agents or agentic work | 11 (plus Sovos, which asks for "internal agents") | Adaption, CircleCI, Clipboard, Dataiku, ElevenLabs, Fieldguide, NICE, RFA, Talkdesk, UserGems, vCluster Labs |
| Implementation | 11 | |
| Security | 11 | |
| Python | 10 | |
| Privacy | 10 | |
| Onboarding | 8 | |
| SQL | 8 | |
| The word "SaaS" | 8 | |
| Compliance | 7 | |
| Proof of concept or pilot | 7 | |
| Customer-facing or client-facing | 7 | |
| Adoption | 6 | |
| AI coding tools (Claude, Copilot, Codex, Cursor, "AI-assisted") | 6 | Adaption, Chooch, Evio, RFA, Sovos, Twilio |
| CI/CD (automated build, test and release) | 6 | |
| LLM or generative AI | 6 | |
| Salesforce as a tool | 5 | Acquia, Clipboard, Talkdesk, UserGems, vCluster Labs |
| MCP (Model Context Protocol) | 4 | Adaption, RFA, Sovos, vCluster Labs |
| RAG (retrieval-augmented generation) | 4 | Dataiku, RFA, Sovos, Twilio |
| Discovery (finding the customer's needs) | 4 | |
| Renewals | 3 | Acquia (renewing cloud commitments), Beam, UserGems |
| AI governance or responsible AI | 3 | Evio, RFA, Sovos |
| HIPAA | 2 | Chooch, Evio |
| Net retention target | 1 | UserGems |
| SOC 2 | 1 | Chooch |
| FinOps, unit economics, gross margin | 1 | Acquia |
| CSAT | 1 | NICE |
| None of the 26 | 0 | ARR, MRR, churn, GRR, CAC, LTV, payback, quota, NPS, Rule of 40, ASC 606, GDPR, ISO 27001, FedRAMP, data residency, FOCUS, DORA |

**Takeaway.**
- The postings name the work: APIs, demos, implementation, AI agents, SQL and Python. Finance metrics are almost absent.
- Revenue metrics appear only in success roles. UserGems sets a net retention target; Beam mentions conversions, expansions and renewals.

**Inference.** Revenue metrics are "do you understand our business" material for the interview, not posting keywords. They matter most for customer success, sales operations, GTM engineering and FinOps, and least for support and software engineering.

---

## 1. Employers in this group, by kind

Each line says what the company sells. Where checked, it also gives how the company charges and one event from 2025 or 2026, followed by how it was verified.

### Developer tools and data infrastructure

- **CircleCI (Support Engineer)**
  - Sells CI/CD: a service that builds and tests code automatically.
  - Charges in credits:
    - The free plan gives 30,000 credits and 5 active users a month.
    - The Performance plan starts at $15 a month, and 25,000 more credits cost $15.
    - A Linux Medium machine uses 10 credits a minute.
  - Its support engineers build, test and fix the AI agents that answer customers first.
  - Verified: pricing page, opened; posting.
- **Honeycomb (Forward Deployed Engineer)**
  - Sells observability: tools that show what software does in production, built from traces, metrics and logs.
  - Charges by events, with unlimited seats. Free up to 20 million events a month; Pro from $150 a month.
  - Bought Grit, a small company with an AI code-change tool, on April 10, 2025, to make adding instrumentation easier. CEO: Christine Yen.
  - Verified: pricing page, opened; blog, search summary.
- **Twilio (Software Engineer L2)**
  - Sells APIs for text messages, voice, email and identity checks.
  - Charges by usage: $0.0083 per US text segment plus carrier fees (pricing "current as of November 2026").
  - FY2025 revenue was $5.07B, up 14% (13% without acquisitions).
  - Bought Stytch (login and identity for apps and AI agents) on November 14, 2025, for $104.1M in cash.
  - Verified: pricing page, opened; results and 10-K, search summary.
- **Yugabyte (Technical Support Engineer)**
  - Sells YugabyteDB, a distributed database that works like PostgreSQL.
  - Verified: posting.
- **SingleStore (Support Engineer)**
  - Sells a real-time SQL database.
  - Vector Capital took a majority stake in a deal announced September 10, 2025, which closed in 2025.
  - Verified: Bloomberg and company blog, search summary.
- **vCluster Labs (People Engineer, AI for HR)**
  - Sells virtual Kubernetes clusters.
  - Renamed from Loft Labs on August 15, 2025.
  - The job builds AI tools for the company's own HR team.
  - Verified: company blog, search summary; posting.
- **Dataiku (Sales Engineer)**
  - Sells one platform for analytics, machine learning and AI agents to large companies.
  - Said it passed $350M ARR on October 17, 2025 (company-stated).
  - Verified: press release, search summary.
- **Appian (Software Engineer II)**
  - Sells low-code software for automating business processes.
  - FY2025 revenue: $726.9M, up 18%. Cloud subscriptions: $437.4M, up 19%. Professional services: $150.5M.
  - It now reports "cloud net ARR expansion" instead of net revenue retention: 114% at December 31, 2025.
  - Verified: results of February 19, 2026, search summary.

### Customer experience and communications

- **Talkdesk (Associate Solutions Engineer)**
  - Sells cloud contact center software with AI agents.
  - Launched AI agents that call customers first (outbound), for retail and financial services, on October 22, 2025.
  - Verified: TheNextWeb, search summary.
- **NICE, written NiCE (AI Interactions Engineer; also a Product Solution Consultant posting)**
  - Sells CXone Mpower, a cloud contact center, and Actimize, financial crime software.
  - FY2025 revenue: $2,945.4M, up 8%. Cloud revenue: $2,238.4M, up 13%. ARR from AI and self-service: $328M, up 66%.
  - Closed its purchase of Cognigy (conversational AI) on September 8, 2025. CEO: Scott Russell.
  - Verified: results of February 19, 2026, search summary.
- **ElevenLabs (Forward Deployed Engineer)**
  - Sells AI voice: text to speech and voice agents.
  - Charges in credits: 1 credit per character of speech. Plans run from $6 to $990 a month; enterprise prices are custom.
  - Raised $500M at an $11B valuation in February 2026. It says it ended 2025 at $350M ARR and passed $500M ARR in early 2026 (company-stated).
  - Verified: pricing page, opened; funding and ARR, search summary.

### Go-to-market and revenue software

- **Clipboard (Sales Operations Analyst)**
  - This is Clipboard Health, an app marketplace that matches healthcare workers with facilities that need shifts filled.
  - It is a marketplace, not a subscription software company.
  - Verified: posting; 2022 funding article, search summary.
- **Adaption (GTM Engineer)**
  - An early-stage AI startup in San Francisco, hiring a founding GTM engineer.
  - Which company this is was not confirmed, so do not guess in the interview.
  - Verified: posting.
- **UserGems (Customer Success Manager)**
  - Sells software that finds buying signals, such as a past customer starting a new job, and turns them into sales pipeline for B2B teams.
  - The CSM owns a net retention target.
  - Verified: posting.
- **Beam (Customer Success Manager)**
  - Sells AI tools for frontline public sector workers.
  - Its CSMs bring in forward deployed engineers and work toward adoption, impact and renewals.
  - Verified: posting.
- **Salesforce (Forward Deployed Engineer)**
  - Sells CRM, Data 360, MuleSoft, Tableau, Slack and Agentforce.
  - Quarter ended October 31, 2026: revenue $11.6B, up 13%, including $470M from Informatica.
  - Agreed on October 20, 2026 to buy Braze for about $5.66B.
  - Verified: Salesforce releases, opened.
- **Shopify (Partner Solutions Architect)**
  - Sells a commerce platform for merchants.
  - FY2025 revenue: about $11.56B, up 30%. GMV (the value of goods sold through Shopify): $378.44B.
  - The job brings in partners such as cross-border and tax partners.
  - Verified: results of February 11, 2026, search summary; posting.
- **Appspace (Junior Sales Engineer)**
  - Sells workplace software for intranets and employee communication.
  - The job builds demos and answers RFPs (requests for proposal).
  - Verified: posting.

### Vertical and finance software

(Review 2026-12-23: not all of these are software for one industry. On their own sites, Acquia sells a content platform to marketing and IT teams and Nash a logistics platform for many industries; RFA is an IT managed services firm for financial firms, YipitData an alternative data provider for investors, brands and retailers, Evio a company that works to lower high-cost drug spending for the six health plans that own it, and Torc a developer of self-driving trucks owned by Daimler Truck. Sources: https://www.acquia.com/, https://www.nash.ai/, https://www.rfa.com/, https://www.yipitdata.com/, https://www.evio.com/, https://torc.ai/. The guide now files them by kind.)

- **Sovos (AI Growth Engineer)**
  - Sells tax compliance and e-invoicing software.
  - Launched its Compliance Network on June 2, 2026, bought Blue dot on September 15, 2026, and named a Chief AI Officer on November 11, 2026.
  - The posting asks for MCP servers built on Sovos APIs, and for AI governance.
  - Verified: press, search summary; posting.
- **Fieldguide (Implementation Analyst)**
  - Sells AI audit and advisory software for accounting firms.
  - Raised a $75M Series C at a $700M valuation on February 2, 2026.
  - Verified: SiliconANGLE, search summary.
- **Acquia (Cloud Financial Analyst, FinOps)**
  - Sells a digital experience platform built on Drupal. Owned by Vista Equity since 2019.
  - Chris Tranquill became CEO on August 19, 2025.
  - The posting names CloudZero, Domo, AWS Reserved Instances and Savings Plans, cost allocation, anomaly detection and unit economics.
  - Verified: press release, search summary; posting.
- **ECRS (Implementation Database Specialist)**
  - Sells Catapult, retail point-of-sale software.
  - Verified: posting.
- **Solen Software Group, Trackit (Customer Success Representative)**
  - Sells workforce and compliance software for public transit agencies.
  - Verified: posting.
- **Nash (Technical Support Specialist)**
  - Sells delivery orchestration software for merchants.
  - Verified: posting.
- **YipitData (Solutions Engineering Analyst)**
  - Sells alternative data and research to investment funds and large companies.
  - Verified: posting.
- **RFA (Automation Engineer)**
  - The posting calls RFA a managed IT and security services provider.
  - A focus on financial firms was not verified in this pass.
  - (Review 2026-12-23: verified now. rfa.com lists clients such as private equity, hedge funds and asset managers, and services such as managed IT, cybersecurity and cloud; https://www.rfa.com/.)
  - Verified: posting.
- **Evio (Associate AI Software Engineer; Software Engineer, AWS and Python)**
  - A pharmacy solutions company owned by Blue Cross Blue Shield plans. The postings name HIPAA.
  - (Review 2026-12-23: evio.com says it is wholly owned by six independent health plans, several of them Blue Cross Blue Shield companies; https://www.evio.com/.)
  - Verified: posting.
- **Chooch (Forward Deployed Engineer)**
  - Sells computer vision AI, including inventory tracking for hospital supply rooms. The posting names HIPAA and SOC 2.
  - Verified: posting.
- **Torc Robotics (Application Integration Engineer)**
  - Builds self-driving software for heavy trucks. An independent subsidiary of Daimler Truck.
  - Aims at driverless commercial freight from 2027.
  - Verified: FreightWaves and TT News, search summary.
  - (Review 2026-12-23: torc.ai, opened today, says Torc is commercializing self-driving trucks for long-haul freight as a separate company owned by Daimler Truck, and gives no launch year, so the 2027 date is still unchecked; https://torc.ai/.)

---

## 2. How the business makes money, its main metrics, and how data, AI and support work there

### Takeaway

B2B software still earns most of its money from recurring subscriptions. In 2025 and 2026, though, pricing moved fast toward usage, credits and outcomes, because AI agents now do work that used to need a paid user seat.

Growth slowed:
- The median public software company expects 13% growth over the next 12 months.
- The median private company grew 22% in 2025.

So retention, efficiency and gross margin are what interviewers expect a candidate to understand. AI lowers gross margin, because every answer costs computing power.

### 2.1 Pricing models, with examples from these employers

**a) Per-seat subscription.** Tag: More important.
Why: most employers in the group still sell seats (Salesforce, NICE, Talkdesk, Appian, Appspace, UserGems), and renewals and expansion come up in every success, sales ops and solutions interview.
- **What it is:** a fixed price per user per month, usually billed a year in advance.
- **Examples** (opened 2026-12-23):
  - Zendesk: $19, $55 and $115 per agent a month on yearly billing ([Zendesk pricing](https://www.zendesk.com/pricing/)).
  - Intercom: $19, $85 and $132 per seat a month on yearly billing ([Intercom pricing](https://www.intercom.com/pricing)).
  - Salesforce: Agentforce add-ons at $150 per user a month, and Max Edition from $550 per user a month ([Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
- **Why seats are under pressure:** when one AI agent does work that several people did, the customer needs fewer seats. This is called "seat compression" (see 4.1).

**b) Usage-based (metered) pricing.** Tag: More important.
Why: this is how the developer tools and communications employers charge (Twilio, Honeycomb, CircleCI, ElevenLabs), and support staff explain these bills every day.
- **What it is:** the bill follows measured use.
- **Examples:**
  - Twilio charges $0.0083 per US text segment, plus a carrier fee of about $0.0035 to $0.005 per message, depending on the carrier ([Twilio SMS pricing](https://www.twilio.com/en-us/sms/pricing/us), "current as of November 2026").
  - Honeycomb charges by events: free up to 20 million a month, and Pro from $150 a month for 50 million, with unlimited seats ([Honeycomb pricing](https://www.honeycomb.io/pricing)).
- **For you:** you explain bills, set usage alerts and prevent surprise overages. Usage is also how an account grows.

**c) Credits (prepaid units).** Tag: More important.
Why: three employers in the group (CircleCI, ElevenLabs, Salesforce) and the big AI coding tools now use credits.
- **What it is:** the customer buys a pool of credits, and each action uses some.
- **Examples:**
  - **CircleCI:**
    - The free plan gives 30,000 credits a month.
    - A Linux Medium machine uses 10 credits a minute.
    - 25,000 extra credits cost $15.
    - Paid credits roll over and expire after 12 months ([CircleCI pricing](https://circleci.com/pricing/)).
  - **ElevenLabs:**
    - Text to speech costs 1 credit per character, and speech to text 330 credits a minute.
    - Unused credits on paid plans roll over for up to two months ([ElevenLabs pricing](https://elevenlabs.io/pricing)).
  - **Salesforce Flex Credits:**
    - $500 buys 100,000 credits.
    - An Agentforce action uses 20 credits, so $0.10, and a voice action uses 30, so $0.15 ([Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)).
  - **GitHub Copilot:**
    - Billed "premium requests" above a monthly allowance at $0.04 each from June 18, 2025.
    - By June 2026 it moved to token-based "GitHub AI Credits" ([GitHub changelog, June 18, 2025](https://github.blog/changelog/2025-06-18-update-to-github-copilot-consumptive-billing-experience/); [The New Stack](https://thenewstack.io/github-copilot-token-billing/); search summary).
- **Why vendors like credits (inference):** one currency covers many products, the customer pays up front, and the vendor can set a different credit cost for each product.

**d) Hybrid: a base subscription plus usage.** Tag: More important.
Why: it is the most common answer to the AI pricing question, and Salesforce, the largest employer here, uses it.
- **ICONIQ:** its April 2025 survey of 300 software executives found that many AI products combine a base fee with usage charges, and that 37% planned to change their pricing within a year ([ICONIQ, 2025 State of AI](https://www.iconiq.com/growth/reports/2025-state-of-ai), opened).
- **Salesforce now stacks five charges:**
  - seats;
  - Flex Credits;
  - $2 per conversation;
  - a $5 per user per month Agentforce license that draws on Flex Credits;
  - "headless platform access" pricing, published on December 2, 2026, for outside AI agents such as Claude, Copilot and ChatGPT that use Salesforce without a person on screen (Review 2026-12-23: Salesforce's own pricing story says these agents reach it through MCP servers or APIs instead of its screens; an agent acting for one user comes with that user's seat up to a pooled monthly number of actions, a company-wide agent will pay $0.01 or $0.10 per action, and nothing is charged before 30 days' written notice; https://www.salesforce.com/news/stories/agents-pricing-packaging-update/, confirmed by Futurum on December 4, 2026, https://futurumgroup.com/insights/salesforce-agent-pricing-meters-outside-ai/) ([Salesforce Q3 FY2027 results](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/), opened).

**e) Outcome-based pricing.** Tag: More important for the customer experience employers (NICE, Talkdesk, ElevenLabs, Salesforce) and for support roles; Less important elsewhere.
Why: it ties the vendor's revenue directly to support quality.
- **What it is:** the customer pays only when the product delivers a defined result.
- **Intercom Fin: $0.99 per outcome.**
  - What counts as an outcome:
    - the customer confirms the answer solved the problem;
    - the customer stops asking for help after Fin answers;
    - Fin completes a workflow, handoffs included.
  - Each conversation is charged at most once.
  - Nothing is charged if Fin cannot answer or the customer asks for a person, and an outcome is refunded if the conversation is reopened ([Intercom pricing](https://www.intercom.com/pricing), opened).
  - Intercom says Fin averages a 76% resolution rate across more than 12,000 customers. This is a company claim from mid-2026, and the method is not stated ([fin.ai](https://fin.ai/), opened).
- **Zendesk:**
  - AI agents are billed per "automated resolution", meaning a request solved without being passed to a person.
  - Each one costs $1.50 on a commitment or $2.00 pay as you go, and 5 or 10 are included per agent per month, depending on the plan ([Zendesk pricing](https://www.zendesk.com/pricing/), page modified December 14, 2026).
- **Risks:**
  - The two sides must agree on what counts as an outcome.
  - Bills are harder to forecast.
  - The vendor loses money on hard cases. (Inference.)

**f) Professional services.** Tag: More important for implementation, forward deployed and NICE roles (Fieldguide, ECRS, NICE, Chooch, Torc); Less important for the rest.
Why: these jobs either are services or work next to them.
- **What it is:** paid project work, such as setup, data migration and training. It usually earns a lower margin and is kept out of ARR (annual recurring revenue).
- **Examples:**
  - Appian earned $150.5M from professional services in FY2025, beside $437.4M from cloud subscriptions (results, search summary).
  - NICE's AI Interactions Engineer sits in Professional Services and builds AI agents for customers (posting).

**g) Marketplaces and partner channels.** Tag: Less important; More important for Shopify and Clipboard.
Why: partners are named in 12 of the 26 postings, but only two employers are marketplaces.
- **What it is:**
  - A marketplace takes a share of transactions between two other groups.
  - A partner channel sells through resellers, system integrators, app stores or cloud marketplaces.
- **Examples:**
  - Shopify reports GMV, the value of goods merchants sell through it: $378.44B in 2025 (search summary). Its Partner Solutions Architect onboards tax and cross-border partners (posting).
  - Clipboard Health is a staffing marketplace (posting).
- **Inference:** for Clipboard, expect marketplace numbers, not ARR:
  - fill rate: the share of posted shifts that get filled;
  - take rate: the share of each transaction the platform keeps.

### 2.2 Revenue and efficiency metrics: formula, 2025 or 2026 benchmark, source

| Metric | Formula in plain words | Typical 2025 or 2026 figure | Tag and reason |
|---|---|---|---|
| **ARR and MRR** (annual and monthly recurring revenue) | Yearly value of active recurring contracts at one moment, usually MRR x 12. Leave out one-time and services fees ([repo note citing a16z](https://a16z.com/16-startup-metrics/)). | A size, not a benchmark. ARR per employee: $200K at $50M to $100M ARR, $300K above $100M ([Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks)). Bessemer's fastest AI startups: $1.13M per employee in year one ([Bessemer, August 13, 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)). | **More important.** Every role uses the word, and the site already teaches the formula. |
| **Net revenue retention (NRR)**, also NDR or net dollar retention | Revenue now from the customers you had 12 months ago, divided by their revenue then. Counts upgrades, downgrades and churn. Never counts new customers. | Public software median **109%** ([Clouded Judgement, December 18, 2026](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per)). Private B2B median **101%** (2024 data: [SaaS Capital PDF](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf), via repo note; and [Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks)). Rises with contract size: 102% median at $25K to $50K contracts ([SaaS Capital, September 18, 2025](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). | **More important.** UserGems sets a net retention target, and it is the core number in every success and sales ops interview. |
| **Gross revenue retention (GRR)** | (Starting revenue minus downgrades minus churn) divided by starting revenue. No upgrades, so it can never pass 100%. | Private median **91%** (SaaS Capital, 2024 data) or **88%** (Benchmarkit, 2024, down from 90% three years earlier). SaaS Capital calls 90% the minimum to compete (repo note). | **More important.** It shows whether high NRR is hiding losses. |
| **Logo churn** (customer churn) | Customers lost in a period, divided by customers at the start. Example: 200 of 2,000 is 10% ([Stripe, updated April 13, 2026](https://stripe.com/resources/more/essential-saas-metrics)). | No reputable 2025 or 2026 survey figure found. | **Less important.** The site already covers the customer versus revenue difference. |
| **Expansion** | Extra revenue from existing customers: upgrades, more seats, more usage, other products. | No separate benchmark. It is the part of NRR above GRR. | **Less important.** The site already covers it. |
| **CAC** (customer acquisition cost) | Sales and marketing cost in a period, divided by new customers won in that period ([Stripe](https://stripe.com/resources/more/essential-saas-metrics)). | "New CAC ratio": the median company spent **$2.00** of sales and marketing to add $1.00 of new-customer ARR in 2024, up 14% ([Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks)). | **Less important.** More important for sales ops (Clipboard) and GTM (Adaption). |
| **CAC payback** | Months to earn back CAC. Simple: CAC divided by monthly revenue per new customer ([Stripe](https://stripe.com/resources/more/essential-saas-metrics)). On gross profit: CAC divided by (MRR x gross margin), which is longer (repo note). | Public software median **41 months** ([Clouded Judgement, December 18, 2026](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per); method not stated; Review 2026-12-23: the method is stated there, previous quarter's sales and marketing / (net new ARR in the quarter x gross margin) x 12, so it is on gross profit, for a whole company). Rule of thumb about 12 months, with the median up 12.5% since 2022 ([Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks)). Older rules: best 5 to 7 months, weak beyond 12 ([Skok](https://www.forentrepreneurs.com/saas-metrics-2/)); targets under 12 months for small business, 18 for mid-market, 24 for enterprise ([Bessemer, 2021](https://www.bvp.com/atlas/scaling-to-100-million)). | **More important for sales ops, GTM and FinOps; Less for support.** It is the usual calculation question in those rounds. Always ask how it was computed. |
| **LTV to CAC** | Lifetime value (a rough estimate of what a customer brings over its life) divided by CAC. | Old rule: above 3 ([Skok](https://www.forentrepreneurs.com/saas-metrics-2/), older source). Stripe's page writes the ratio the other way round (CAC to LTV), so say which way you mean. | **Less important.** |
| **Rule of 40** | Revenue growth % plus profit margin % should be at least 40 ([Feld, February 3, 2015](https://feld.com/archives/2015/02/rule-40-healthy-saas-company/), older; he used EBITDA, and investors now often use free cash flow margin). Bessemer calls growth plus FCF margin the "efficiency score" ([2021](https://www.bvp.com/atlas/scaling-to-100-million)). | Public software medians on December 18, 2026: 13% expected growth and 22% FCF margin ([Clouded Judgement](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per)). Added, about 35, under 40. That is my arithmetic: medians of the parts do not add up exactly to the median of the sums. | **Less important.** More important for FinOps (Acquia) and sales ops. |
| **Gross margin** | (Revenue minus cost of revenue) divided by revenue. Cost of revenue covers hosting, AI model calls, bought data, and the support and services staff who deliver the product ([Stripe](https://stripe.com/resources/more/essential-saas-metrics) for the formula). | Public software median **76%** ([Clouded Judgement, December 18, 2026](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per)). Fast-growing efficient AI startups ("Shooting Stars") about **60%**; the fastest ("Supernovas") about **25%**, sometimes below zero (Review 2026-12-23: Bessemer's words are "often negative") ([Bessemer, August 13, 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)). | **More important.** Every AI employer in the group (ElevenLabs, NICE, Talkdesk, Salesforce, Dataiku, Chooch) faces it. |
| **Burn multiple** | Net burn (cash spent beyond cash received) divided by net new ARR in the same period ([Sacks, April 23, 2020](https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200), older; formula unchanged). | Sacks: 2x is reasonable early, 3x or more raises product-market fit questions, 5x is terrible. Benchmarkit: below 1.0 by $25M to $50M ARR. | **Can skip.** Less important at startups such as Adaption, Fieldguide and Beam. |
| **ACV** (annual contract value) | Total yearly contract value divided by number of customers ([Stripe](https://stripe.com/resources/more/essential-saas-metrics)). | Higher ACV goes with higher NRR and GRR ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). | **Less important.** ACV decides whether a product sells itself online or through a sales team (inference). |
| **RPO and current RPO** (remaining performance obligation) | Revenue under signed contracts not yet recognized. Current RPO is the part expected within 12 months (repo note). | Salesforce at October 31, 2026: RPO $65.3B, up 10%; current RPO $33.6B, up 14% ([Salesforce, December 2, 2026](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/)). | **Less important.** More important for the Salesforce interview. |
| **Pipeline coverage** | Open pipeline divided by the quota still to win. The coverage needed is about 1 divided by the win rate. | No new benchmark found. | **Less important.** The site already covers it in `revops-topics-2.js`. |

**Why AI lowers gross margin.**
- Every AI answer runs a model, paid per token or per hour of GPU time, so cost grows with use. In classic software, the cost of one more user is close to zero.
- ICONIQ says that as AI products mature, cloud, inference and governance costs overtake talent as the largest expense ([ICONIQ 2025](https://www.iconiq.com/growth/reports/2025-state-of-ai)).
- On December 18, 2026, Clouded Judgement argued that buyers should compare AI models by cost per completed task, not by price per million tokens. Its reason: models with the same token price can use very different numbers of tokens for the same task ([Clouded Judgement](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per)).
- Inference: this is a main reason vendors move to usage and outcome pricing, so that price rises with cost.

**Growth and valuation context.** Tag: More important. Why: it explains why every company is under pressure to show growth and efficiency.
- **Private B2B SaaS:**
  - SaaS Capital's 15th survey: median growth 22% in 2025, down from 25% in 2024 ([SaaS Capital growth benchmarks](https://www.saas-capital.com/research/private-saas-company-growth-rate-benchmarks/)).
  - Benchmarkit: 26% for 2024.
- **Public software on December 18, 2026** ([Clouded Judgement](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per)):
  - The median company was valued at 4.2 times its expected next-12-month revenue. This is EV/NTM revenue: company value, debt included, divided by the revenue expected over the next 12 months.
  - The top 5 were at 34.1 times.
  - Companies growing over 22% were at 13.2 times; companies under 15% at 2.8 times.
  - Median operating margin was 5%.
- **Retention fell since 2021:** Bessemer's median NRR by size band was 115% to 125% in 2021 ([Bessemer, September 21, 2021](https://www.bvp.com/atlas/scaling-to-100-million)), against 101% for private companies on 2024 data.

### 2.3 Support and customer success metrics

The site already covers CSAT, NPS, first response time, time to resolution, time to first value, health score, license utilization, use case adoption, churn and contraction (`site/data/t/cs.js`, `site/data/t/support-rounds.js`). This section adds only what changed with AI.

- **Automated resolution rate** (also AI resolution rate). Tag: More important.
  Why: it is how AI support is judged at CircleCI, NICE, Talkdesk, Nash, Yugabyte and SingleStore.
  - What it is: the share of conversations the AI agent resolves without a person.
  - Intercom claims a 76% average across more than 12,000 customers ([fin.ai](https://fin.ai/), company claim).
  - Zendesk bills each automated resolution, meaning a request resolved without being passed to a person ([Zendesk pricing](https://www.zendesk.com/pricing/)).
- **Deflection versus resolution.** Tag: More important.
  Why: under outcome pricing the definition decides the bill.
  - Deflection counts contacts that never reached a person, for example someone who read a help article or got a chatbot answer.
  - Resolution requires that the problem was actually solved.
  - Intercom's outcome definition counts a confirmed fix, a customer who stops asking, or a completed workflow (inference built on the [Intercom](https://www.intercom.com/pricing) and [Zendesk](https://www.zendesk.com/pricing/) definitions).
- **Cost per resolution.** Tag: Less important.
  - AI resolutions cost $0.99 at Intercom and $1.50 to $2.00 at Zendesk.
  - No reputable 2025 or 2026 figure was found for the cost of a human-handled ticket (gap).
- **Escalation (handoff) rate and reopen rate.** Tag: Less important.
  - What they are: the share of AI conversations passed to a person, and the share reopened.
  - Intercom refunds an outcome when a conversation is reopened ([Intercom pricing](https://www.intercom.com/pricing)).
- **AI answer accuracy.** Tag: More important for CircleCI.
  - CircleCI's support engineers test agent answers for accuracy and clarity, fix errors and keep the agent's knowledge current (posting).
  - That is quality assurance work that support did not do before.
- **Outside numbers:**
  - Gartner predicted on March 5, 2025 that by 2029 agentic AI will resolve 80% of common customer service issues without a person. Only the headline in the page address was seen; the page refused access: [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290).
  - Zendesk's CX Trends 2027 report surveyed 7,560 people ([Zendesk](https://www.zendesk.com/cx-trends-report/), opened; publication date not shown; Review 2026-12-23: the page's own metadata gives a publication date of November 17, 2026, changed December 7, 2026, and the 85% figure is of "business leaders"):
    - 85% of leaders say vendors that cannot show return on investment per interaction will lose contracts.
    - 90% say coordinating AI agents, data and systems is essential.
    - 58% of consumers want a company's service to work with the AI assistant they already use.

### 2.4 FinOps metrics and the FinOps Foundation

Tag: More important for Acquia; Less important for the rest.
Why: only the Acquia posting names FinOps, but cloud and AI cost shapes gross margin everywhere.

- **The framework** ([FinOps Foundation, Framework](https://www.finops.org/framework/), opened; undated, with posters dated March 2026):
  - FinOps is a way of working that gets the most business value from technology spending.
  - It has three phases:
    - Inform: see and allocate costs.
    - Optimize: cut waste and buy discounts.
    - Operate: make it routine, with owners and targets.
  - It has 4 domains and 22 capabilities.
  - "Scopes" let a team apply FinOps to one slice of spending, such as public cloud, SaaS, AI, data centers or licenses.
- **State of FinOps 2026** (February 19, 2026; 1,192 respondents responsible for over $83B of cloud spend) ([Linux Foundation](https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1), opened):
  - FinOps for AI is the top priority for the coming year.
  - 98% now manage AI spending, against 31% two years earlier.
  - Other spending teams also manage: SaaS 90%, licenses 64%, private cloud 57%, data centers 48%.
  - 78% of FinOps teams report to the CTO or CIO.
- **FOCUS** (FinOps Open Cost and Usage Specification): one common set of columns for cloud and SaaS bills, so a single report works across AWS, Azure, Google Cloud, Oracle and SaaS vendors. Versions:
  - 1.0: November 2023.
  - 1.1: November 2024.
  - 1.2: May 2025.
  - 1.3: ratified December 5, 2025. Contract commitments and split costs.
  - 1.4: ratified June 4, 2026. Data for checking invoices.
  - **1.5, current: ratified December 3, 2026.** Adds billing for AI models, with token metering and request attribution, plus a preview dataset of prices ([FinOps Foundation, "Introducing FOCUS 1.5", December 10, 2026](https://www.finops.org/insights/introducing-focus-1-5/), opened).
  - Each provider adopts versions on its own schedule. Which version each provider supports was not checked.
- **KPIs.** No reputable 2025 or 2026 benchmark was found for any of these:
  - Unit cost: cloud cost divided by a business unit, such as cost per customer, per tenant (one customer's isolated space), per site or per transaction.
  - Cloud cost as a share of revenue: it moves gross margin directly.
  - Commitment coverage: the share of eligible usage covered by Reserved Instances or Savings Plans (discounts bought in return for committing to a level of use).
  - Commitment utilization: the share of those commitments actually used.
  - Effective savings rate: savings divided by what the same usage would cost at list price.
  - Forecast accuracy: actual cost compared with forecast.
- **What Acquia asks for** (posting):
  - a monthly cloud cost forecast built from usage, customer growth and roadmap drivers;
  - a monthly review against plan;
  - allocation and tagging;
  - Reserved Instance and Savings Plan recommendations;
  - anomaly detection;
  - unit economics;
  - dashboards in CloudZero and Domo.

### 2.5 Developer tools metrics

- **DORA's five software delivery metrics** ([DORA, updated January 5, 2026](https://dora.dev/guides/dora-metrics/), opened). Tag: Less important; More important for CircleCI and Honeycomb.
  Why: the site already covers them in `t/devsecops.js`.
  - Throughput:
    - change lead time: from commit to running in production;
    - deployment frequency;
    - failed deployment recovery time.
  - Instability:
    - change fail rate: the share of deployments that need a rollback or hotfix;
    - deployment rework rate: the share of deployments that are unplanned fixes for production incidents.
- **2025 DORA report**, "State of AI-assisted Software Development" (announced September 23, 2025; nearly 5,000 respondents) ([Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report); [dora.dev](https://dora.dev/research/2025/dora-report/), both opened). Tag: More important for software engineer and developer tools roles (Twilio, Appian, Evio, CircleCI).
  - 90% use AI at work.
  - More than 80% say it raised their productivity.
  - 30% have little or no trust in AI-generated code.
  - AI use now goes with higher delivery throughput, but still with lower delivery stability.
  - DORA's summary: AI amplifies an organization's existing strengths and weaknesses.
- **Stack Overflow 2025 Developer Survey, AI section** (33,662 answers to the AI-use question) ([Stack Overflow](https://survey.stackoverflow.co/2025/ai), opened). Tag: More important.
  Why: AI coding tools are named in 6 postings.
  - 84% use or plan to use AI tools, up from 76% in 2024.
  - 51% of professional developers use them daily.
  - 46% distrust the accuracy of AI output; 33% trust it.
  - The top frustration, named by 66%: answers that are almost right, but not quite.
  - About 31% use AI agents at least sometimes. That is my sum of daily (14.1%), weekly (9%) and monthly or less (7.8%).
- **Seats and usage in developer tools.** Tag: More important for CircleCI, Honeycomb and Twilio.
  - CircleCI counts "active users", meaning anyone who commits code to a project that builds on CircleCI, plus compute credits.
  - Honeycomb has unlimited seats and charges for data volume.
  - GitHub Copilot moved from flat seats to metered requests and then to credits (2.1).
  - Inference: developer tools charge for the activity that grows with the customer's engineering work.

### 2.6 How data, AI and support work at these companies in 2025 and 2026

- **AI agents answer first; people take the hard cases.** Tag: More important.
  Why: AI agents appear in 11 postings, and support and success interviews ask about this.
  - CircleCI support engineers write agent instructions and sources, test the agents' answers, fix errors and take what the agents cannot solve (posting).
  - Salesforce says support staff fell from about 9,000 to about 5,000 as AI agents took about half of conversations. Marc Benioff said this on a podcast, reported September 1 to 2, 2025 ([The Register](https://www.theregister.com/2025/09/02/salesforce_4000_jobs_ai), search summary).
- **Forward deployed engineers (FDEs).** Tag: More important.
  Why: Honeycomb, ElevenLabs, Salesforce and Chooch hire them, and Beam's success managers work with them.
  - What they are: software engineers who work inside a customer's team to build what that customer needs, then feed reusable parts back into the product.
  - Palantir created the role in the early 2010s. OpenAI formed an FDE team in 2025. A 2026 update to the article reports job listings up about 4 times in 12 months, citing Lenny's Newsletter ([The Pragmatic Engineer, August 12, 2025](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), opened).
  - Why AI companies need them: an AI product only works with the customer's own data, workflows and tests, which a demo cannot show (same source).
- **Solutions engineers now run AI workshops and proofs of concept.** Tag: More important.
  Why: demos appear in 15 postings, and proofs of concept or pilots in 7.
  - Talkdesk lists discovery sessions, demos and AI workshops.
  - Dataiku lists proofs of concept, RAG pipelines and agent orchestration.
  - NICE's role designs, builds and tests AI agents and writes their prompts (postings).
- **Clean, connected data is the bottleneck for agents.** Tag: More important for data-heavy roles (Dataiku, SingleStore, Yugabyte, Salesforce, YipitData).
  - Salesforce completed its purchase of Informatica (data integration) on November 18, 2025 (search summary). Informatica brought in $470M of revenue in the quarter ended October 31, 2026.
  - In that quarter Data 360 took in 177 trillion records, up 461% ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/), opened).
  - IBM completed its purchase of Confluent (data streaming) on March 17, 2026 (search summary).
- **Agents reach products through MCP and "headless" access.** Tag: More important.
  Why: MCP is named in 4 postings.
  - On December 2, 2026 Salesforce published "headless platform access" pricing for outside AI agents.
  - The same day, Salesforce shipped a MuleSoft MCP Bridge for ChatGPT ([Salesforce Q3 FY2027](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/); [ChatGPTforce release](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/), both opened).
- **AI coding tools are expected and checked.** Tag: More important for software engineer roles.
  - Twilio names Claude, GitHub Copilot or Codex, and Cursor.
  - Evio says to use approved AI coding tools such as Codex and to verify generated code before review.
  - RFA asks for critical review of AI-generated code (postings).
- **AI governance at work.** Tag: Less important; More important for Sovos, Evio and RFA.
  - Sovos: approved models and providers, data classification, least privilege (each tool gets only the access it needs).
  - Evio: healthcare privacy, and synthetic or approved data instead of patient data.
  - RFA: data privacy and access controls (postings).

### Inferences

- Under outcome pricing, support and success teams own revenue directly. A wrong or unresolved AI answer is lost revenue, and a disputed "outcome" becomes a billing ticket.
- Usage and credit pricing make forecasting harder:
  - The FinOps analyst forecasts cloud cost from usage drivers.
  - Sales ops must forecast revenue from usage instead of signed seats.
- The strongest story for this job seeker sits where three things meet: data pipelines, LLM apps, and measurement (resolution rate, cost per task, NRR).

---

## 3. Rules and standards, with status in December 2026

### 3.1 SOC 2. Tag: More important
Why: only 1 of the 26 postings names it (Chooch), but solutions, support and success staff handle it in nearly every enterprise deal, and the new AI criteria are a fresh talking point.
- **What it is:**
  - A report by an independent CPA firm (licensed accountants) on how a vendor protects customer data.
  - It is measured against the AICPA Trust Services Criteria: security, availability, processing integrity, confidentiality and privacy.
  - Type 1 checks how the controls are designed, on one date. Type 2 checks that they worked over several months.
- **For you:**
  - Send the latest SOC 2 Type 2, often from a trust center page after the customer accepts an NDA.
  - Explain that it covers the vendor's controls, not the customer's own settings.
  - Route questions about the AI model provider, which is a subprocessor.
- **Status:**
  - The 2017 criteria, with points of focus revised in 2022, still apply (search summary).
  - On October 28, 2026 the AICPA released a draft of the 2027 Trust Services Criteria for comment. Comments are due January 15, 2027.
  - If approved, it applies to engagements starting on or after December 31, 2027. Early adoption is allowed.
  - It merges duplicate criteria and adds AI points of focus: AI governance, model monitoring, prompt manipulation, data poisoning, transparency of AI output, training data and automated decisions ([AICPA, October 28, 2026](https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports), opened).

### 3.2 ISO/IEC 27001:2022 (Tag: Less important) and ISO/IEC 42001 (Tag: Can skip)
Why: 0 postings name either.
- **What they are:**
  - 27001 is an international certificate for an information security management system: a managed program of policies, risk assessment and controls.
  - 42001 is the matching standard for managing AI.
- **For you:** "Are you ISO 27001 certified?" is a yes or no question answered with a certificate. SOC 2 is a report that someone reads.
- **Status:**
  - Companies had to move from the 2013 version to the 2022 version by October 31, 2025. Certificates against the 2013 version expired that day.
  - A company that missed the date needs a full new audit ([SGS, September 2025](https://www.sgs.com/en-us/news/2025/09/last-chance-to-transition-to-iso-iec-27001-2022-and-next-steps-if-you-miss-the-deadline), search summary).
  - 42001 was not checked.

### 3.3 GDPR, data processing agreements and the EU-US Data Privacy Framework. Tag: More important for the basics; Less important for the court case
Why: GDPR itself is named in 0 postings, but privacy is named in 10 and security in 11, and ElevenLabs, Talkdesk, NICE, Dataiku, Sovos and Beam sell in Europe.
- **What it is:**
  - GDPR is the EU privacy law.
  - The customer is usually the "controller", which decides why personal data is used. The SaaS vendor is the "processor", which handles the data for it.
  - A data processing agreement (DPA) is the contract between them. It lists subprocessors: the vendor's own vendors, such as its cloud or AI model provider.
  - Standard Contractual Clauses (SCCs) are EU-approved contract terms for sending personal data outside the EU.
  - The Data Privacy Framework (DPF, 2023) lets certified US companies receive EU personal data.
- **For you:** typical requests are:
  - sign the DPA;
  - see the subprocessor list;
  - confirm the hosting region;
  - delete or export one person's data;
  - add an AI provider as a subprocessor.
- **Status:**
  - On September 3, 2025 the EU General Court rejected the Latombe challenge (Case T-553/23) and upheld the DPF.
  - An appeal was lodged on October 31, 2025 (Case C-703/25 P). No ruling was found as of December 2026, so the DPF stands ([IAPP](https://iapp.org/news/a/european-general-court-dismisses-latombe-challenge-upholds-eu-us-data-privacy-framework); [EUR-Lex notice of appeal](https://eur-lex.europa.eu/eli/C/2025/6610/oj/eng); search summary).
  - The Digital Omnibus, a Commission proposal of November 2025 to simplify EU digital rules, would change parts of GDPR. As of November 2026 that part had not been adopted ([Lewis Silkin, November 9, 2026](https://www.lewissilkin.com/insights/2026/11/09/digital-rulebook-simplification-of-eu-data-protection-and-cyber-rules-102o7e4), search summary).

### 3.4 Data residency, data sovereignty and the EU Data Act. Tag: Less important
Why: 0 postings name it, but European enterprise and AI deals often turn on it, and the site already has a card for it.
- **What it is:**
  - Data residency is a rule, from a law, a contract or a policy, about which country or region data must stay in.
  - Sovereignty adds that the operators and the legal control also stay in that jurisdiction.
  - The EU Data Act sets rules for data from connected products and for switching cloud providers.
- **For you:** ask whether a residency rule also covers backups, logs, support staff working from other countries, and the AI model provider.
- **Status:**
  - The Data Act has applied since September 12, 2025 ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/data-act), opened).
  - The AWS European Sovereign Cloud became generally available on January 15, 2026, in Brandenburg, Germany ([AWS News Blog](https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud), search summary).
  - On December 1, 2026 Salesforce launched Missionforce Foundry, for government and regulated industries to build and control their own models ([Salesforce press releases](https://www.salesforce.com/news/press-releases/), headline only).

### 3.5 EU AI Act. Tag: Less important overall; More important at ElevenLabs, NICE, Talkdesk, Dataiku, Sovos and vCluster Labs (AI for HR)
Why: AI governance is named in 3 postings and AI agents in 11, and European customers ask about it.
- **What it is:**
  - The EU's risk-based AI law. Some uses are banned.
  - "High-risk" uses, such as hiring, credit scoring and education, carry heavy duties: risk management, data quality, logging and human oversight.
  - General-purpose AI (GPAI) model makers have their own duties.
  - Article 50 requires telling people when they deal with an AI, and marking AI-generated content.
- **For you:**
  - A SaaS company that calls another company's model is usually not a GPAI provider.
  - Voice and chat agents must say they are AI.
  - AI used in hiring is high-risk.
- **Dates before the 2026 changes:**
  - In force August 1, 2024.
  - Bans and the AI literacy duty from February 2, 2025.
  - GPAI duties from August 2, 2025.
  - The GPAI Code of Practice was published July 10, 2025 ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai), opened).
- **The Digital Omnibus on AI was adopted:**
  - Council position: March 13, 2026.
  - Provisional agreement: May 6 or 7, 2026 (sources differ).
  - Council final adoption: June 29, 2026.
  - Official Journal: July 24, 2026, as Regulation (EU) 2026/1744. In force July 27, 2026.
  - Sources: Council press releases and EUR-Lex, search summary; the EUR-Lex page returned no readable text when opened. The agreed content is from [Gibson Dunn, May 27, 2026](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/), opened.
  - (Review 2026-12-23: EUR-Lex opened today confirms Regulation (EU) 2026/1744 of 8 July 2026, published July 24 and in force July 27, with Annex III high-risk duties from December 2, 2027, Annex I from August 2, 2028, and a four-month marking transition to December 2, 2026; https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml. The Council page refused access, so June 29 is still unchecked.)
- **New dates:**
  - Stand-alone high-risk systems (Annex III, such as hiring and credit): **December 2, 2027**, instead of August 2, 2026.
  - High-risk AI built into regulated products (Annex I): **August 2, 2028**, instead of August 2, 2027.
  - Article 50 transparency: still **August 2, 2026**. Systems already on the market had until December 2, 2026 to mark AI-generated content.
  - A new ban on AI that creates non-consensual intimate images or child sexual abuse material.
  - GPAI dates are unchanged.

### 3.6 Colorado AI Act. Tag: Less important
Why: 0 postings name it, but it is the clearest example of fast-changing US AI rules, and it touches HR AI (vCluster Labs).
- **What it was:**
  - SB 24-205 required makers and users of high-risk AI to take reasonable care against algorithmic discrimination (unfair outcomes for protected groups).
  - A special session bill, SB 25B-004 (August 2025), moved its start to June 30, 2026.
- **What happened in 2026:**
  - xAI sued on April 9, 2026. The US Justice Department joined on April 24. A court order on April 27 stopped enforcement.
  - Governor Polis signed **SB 26-189** on **May 14, 2026**. It replaces the old law with a narrower one on automated decision-making technology (ADMT) used for important decisions in 7 areas: education, employment, housing, lending, insurance, health care and government services.
  - Users of ADMT must give notice before using it. After a bad outcome, they must explain the person's rights to see and correct their data and to ask for human review.
  - There are no impact assessments and no discrimination duty.
  - Only the Attorney General enforces it, with a 60-day cure period and up to $20,000 per violation. **Duties start January 1, 2027.**
  - On July 1, 2026 the FTC proposed a statement that federal law may override it ([Arnold & Porter, July 23, 2026](https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough), opened; [Colorado General Assembly, SB26-189](https://leg.colorado.gov/bills/SB26-189), search summary).
- **For you:** customers in Colorado that use a product to score people (hiring, lending, insurance) will ask about notices and human review from 2027.

### 3.7 California SB 53. Tag: Can skip
Why: it covers only frontier model makers, and none of the 26 employers is one.
- **What it is:** the Transparency in Frontier Artificial Intelligence Act. Developers of very large models (trained with more than 10^26 computing operations; heavier duties above $500 million in revenue) must publish safety frameworks, report critical safety incidents and protect whistleblowers.
- **Status:** signed September 29, 2025; in effect January 1, 2026 ([Office of the Governor of California](https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/), search summary).
- **For you:** almost nothing directly. It binds the makers of the models these employers use, such as Anthropic and OpenAI.

### 3.8 Other US AI rules. Tag: Can skip, except Illinois and Colorado for HR AI
Why: 0 postings name them.
- **Texas TRAIGA (HB 149):**
  - Signed June 22, 2025; in effect January 1, 2026. Narrow, and only the Attorney General enforces it.
  - Sources: [K&L Gates](https://www.klgates.com/Pared-Back-Version-of-the-Texas-Responsible-Artificial-Intelligence-Governance-Act-Signed-Into-Law-6-24-2025), search summary.
- **Illinois HB 3773:**
  - From January 1, 2026, employers must tell workers when AI is used in job decisions, and may not use ZIP codes as a stand-in for protected traits.
  - Sources: [SHRM](https://shrm.org/advocacy/new-year-brings-new-ai-regulations-for-hr), search summary.
- **California CCPA rules on automated decisions:**
  - Finalized September 23, 2025; in effect January 1, 2026.
  - Compliance for "significant decisions" from January 1, 2027. First risk assessments due April 1, 2028. One law firm gives a different date.
  - Sources: [California Privacy Protection Agency](https://www.cppa.ca.gov/announcements/2025/20250923.html), search summary.
- **New York RAISE Act:**
  - Signed December 19, 2025; amendments signed March 27, 2026.
  - In effect January 1, 2027, for frontier developers with over $500 million in revenue.
  - Sources: [Governor of New York](https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models); [Cooley](https://www.cooley.com/news/insight/2026/2026-03-31-new-yorks-frontier-ai-law-gets-a-california-makeover-with-some-key-differences); search summary.
- **Federal:**
  - Executive Order 14365, "Ensuring a National Policy Framework for Artificial Intelligence", signed December 11, 2025.
  - The Justice Department's AI Litigation Task Force was set up January 9, 2026.
  - A National Policy Framework of March 20, 2026 urged Congress to override burdensome state laws.
  - Nothing after mid-2026 was verified.
  - Sources: [Federal Register, December 16, 2025](https://www.govinfo.gov/content/pkg/FR-2025-12-16/html/2025-23092.htm); [EDUCAUSE Review](https://er.educause.edu/articles/2026/3/trump-signs-ai-executive-order-as-states-implement-ai-laws); search summary.

### 3.9 ASC 606 revenue recognition. Tag: Can skip; Less important for Acquia (FinOps) and Clipboard (sales ops)
Why: 0 postings name it, and the site already teaches the difference between bookings, billings and revenue.
- **What it is:** the US accounting rule for when revenue counts, in five steps:
  1. Identify the contract.
  2. Identify each promise to deliver something.
  3. Set the price.
  4. Split the price across the promises.
  5. Record revenue as each promise is delivered.
- **For SaaS:** subscription revenue is spread over the contract term. The basics have not changed, so older guidance is fine.
- **2025 change:** FASB's ASU 2025-06 (September 18, 2025) changes when companies record internal software development costs as an asset instead of an expense. It is about costs, not revenue, and applies to years beginning after December 15, 2027 ([Deloitte DART](https://dart.deloitte.com/USDART/home/publications/deloitte/heads-up/2025/fasb-asu-amends-software-costs-guidance), search summary).

### 3.10 Sales tax on SaaS and e-invoicing. Tag: More important for Sovos; Can skip elsewhere
Why: tax compliance is Sovos's whole business, and only 3 other postings mention tax at all.
- **What it is:**
  - Each US state decides whether SaaS is taxable. A seller owes tax in a state once its sales there pass that state's threshold, called economic nexus.
  - E-invoicing means governments require invoices in a structured electronic format, often sent through a government platform.
- **Status:**
  - **How many states tax SaaS:** 24 states plus DC ([TaxCloud, updated October 2026](https://taxcloud.com/blog/saas-sales-tax-by-state/)) or 22 plus DC ([Kintsugi](https://trykintsugi.com/blog/sales-tax-on-saas)). The sources disagree; search summary.
  - **Washington (ESSB 5814):** taxes IT services, custom website development, digital advertising, security services and temporary staffing from October 1, 2025. Parts are challenged in court ([Washington Department of Revenue](https://dor.wa.gov/taxes-rates/retail-sales-tax/services-newly-subject-retail-sales-tax), search summary).
  - **E-invoicing deadlines** ([Vertex, September 2026](https://www.vertexinc.com/resources/blog/global-e-invoicing-compliance-update-september-2026), search summary):
    - Belgium: business-to-business e-invoicing from January 1, 2026, with no penalties until the end of March 2026.
    - Poland: KSeF for large firms from February 2026, others later.
    - France: from September 1, 2026. Large and mid-size firms must send e-invoices, and all firms must be able to receive them.
  - **Not verified:** Maryland's 3% tax on IT and data services; the EU ViDA adoption date; a claim that California and Colorado start taxing SaaS on January 1, 2027.
- **For you at Sovos:**
  - Each new country deadline creates demand, so the mandate calendar is the sales calendar (inference).
  - The posting asks for internal agents and MCP servers on Sovos APIs, for the teams that sell and support this.

### 3.11 FedRAMP 20x. Tag: Less important
Why: 0 postings name it, but it matters in Northern Virginia and for employers that sell to federal agencies (Appian, Salesforce, NICE).
- **What it is:** the US government's security approval for cloud services used by federal agencies, now called "Certification", with four classes:
  - **Class A** replaces "FedRAMP Ready". It accepts a recent SOC 2 Type II, a FedRAMP readiness assessment or a GovRAMP certification, without a new independent audit. Once an agency uses the service, the provider must start moving to Class B or higher within 12 months.
  - **Class B** is the old Low level.
  - **Class C** replaces the old Moderate level.
  - **Class D** is for the largest cloud platforms.
- **Status:**
  - The Class A pipeline opened August 3, 2026; Classes B and C opened August 31, 2026 ([FedRAMP, "Choosing a Certification Path"](https://fedramp.gov/2026/providers/start/path/); [FedRAMP, July 30, 2026](https://www.fedramp.gov/2026-07-30-fedramp-certification-paths-are-heating-up/), opened).
  - (Review 2026-12-23: the "Choosing a Certification Path" page shows the classes, not these dates or the Class A evidence. The dates and the 12-month move to Class B are in the July 30 post; the Class A evidence rule, a SOC 2 Type II, FedRAMP Rev5 (including Ready) or GovRAMP completed in the past 12 months, is in https://www.fedramp.gov/2026/reference/fedramp-certification/.)
  - The first Class A certification came on August 25, 2026, and the first full Class C on October 29, 2026 (search summary).

### 3.12 HIPAA. Tag: Less important; More important for Evio and Chooch
Why: 2 postings name it.
- The site already covers business associate agreements (`t/design.js`).
- No status change was researched in this pass.

---

## 4. What changed in 2025 and 2026, with exact dates

### 4.1 Seat compression and the 2026 software selloff. Tag: More important
Why: it touches every seat-priced employer in the group (Salesforce, NICE, Talkdesk, Appian, Appspace, UserGems, Acquia) and every renewal conversation.

**What it means:** "seat compression" is the fear that customers will need fewer paid user licenses because AI agents do the work.

**Timeline**
- **January 12, 2026:** Anthropic introduced Claude Cowork, an agent for professional office work ([The Batch](https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound), opened).
- **January 30, 2026:** Anthropic released 11 open-source Cowork plugins, each aimed at one white-collar job.
  - Within four days the S&P Software & Services Index fell 4%, more than $285 billion of market value.
  - (Review 2026-12-23: The Batch says "Four days later" the index dropped 4 percent, so it was a one-day fall; Reuters puts it on February 3, when the S&P 500 software and services index fell nearly 4%; https://www.thestar.com.my/tech/tech-news/2026/02/04/us-software-stocks-hit-by-anthropic-wake-up-call-on-ai-disruption.)
  - LegalZoom fell nearly 20% and Thomson Reuters 16% (The Batch, opened).
- **January 12 to February 23, 2026:** the S&P Software & Services Index lost 25% (The Batch, opened).
  - Axios reported IGV (the iShares Expanded Tech-Software fund) down more than 14% over six trading days by February 3, after a 15% fall in January, its worst month since 2008 ([Axios, February 3, 2026](https://www.axios.com/2026/02/03/ai-software-anthropic-stock-market), search summary; the page refused access).
- **February 20, 2026:** Anthropic's Claude Code Security announcement was followed by a selloff in security software (The Batch, opened).
- **February 24, 2026:** Anthropic announced integrations with Docusign, FactSet, Gmail, Intuit and Salesforce. Software stocks rose but did not win back their losses (The Batch, opened).
- **April 9, 2026:** IGV fell 3.9% to its lowest close since November 2023, down more than 27% for the year ([Bloomberg](https://www.bloomberg.com/news/articles/2026-04-09/software-slumps-again-with-growth-hopes-dashed-on-the-rocks), search summary).
- **December 18, 2026:** the median public software company was valued at 4.2 times expected next-year revenue, with 13% expected growth ([Clouded Judgement](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per), opened). No December index level was found.

**Interview use:** have an answer to "How does AI change our business?" Name the risk (fewer seats) and the response (pricing on usage and results, and selling agents).

### 4.2 Pricing moves toward usage, credits and outcomes. Tag: More important
Why: pricing is the most likely "industry" question at Salesforce, NICE, Talkdesk, ElevenLabs, CircleCI and Twilio.
- **June 16, 2025, Cursor:**
  - The $20 Pro plan moved from a request limit to a compute limit, worth about $20 of frontier-model use, and a $200 Ultra plan was added.
  - Cursor apologized on July 4 and refunded surprise charges ([TechCrunch, July 7, 2025](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/), search summary).
- **June 18, 2025, GitHub:**
  - GitHub began billing Copilot premium requests above the allowance at $0.04 each.
  - By June 2026 it had moved to token-based GitHub AI Credits (search summary).
- **Salesforce, as listed on December 23, 2026:**
  - Flex Credits at $0.10 per action and $2 per conversation.
  - A $5 Agentforce user license that draws on credits, and a $50 "Coworker" license.
  - Add-ons at $150 per user, and Max Edition from $550 per user ([Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), opened).
- **December 2, 2026, Salesforce:**
  - Published "headless platform access" pricing for outside AI agents.
  - Reported that premium licenses, led by Max Edition, grew nearly 30% in the quarter to about 6% of Sales and Service Cloud licenses ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/), opened).
  - (Review 2026-12-23: the release says the premium license mix grew nearly 30% "Q/Q", from the previous quarter.)
- **Intercom Fin and Zendesk:**
  - Intercom: $0.99 per outcome (opened). Earlier marketing said "per resolution"; when the wording changed was not verified.
  - Zendesk: $1.50 or $2.00 per automated resolution (opened).
- **Sierra** (AI customer service agents, priced by outcome) reportedly passed $400M ARR in October 2026 (Futurum and Sacra, search summary; unverified).

### 4.3 Big software deals. Tag: More important for Salesforce, NICE, Twilio, Honeycomb and SingleStore; Less important for the rest
Why: those five employers are buyers or targets, or work in the markets the deals reshaped.

**Deals in date order**
- **September 8, 2025:** NICE closed Cognigy, conversational AI (NICE, search summary).
- **September 10, 2025:** Vector Capital announced a majority growth buyout of SingleStore, closed in 2025 ([Bloomberg](https://www.bloomberg.com/news/articles/2025-09-10/google-and-dell-backed-singlestore-nears-sale-to-vector-capital), search summary).
- **November 14, 2025:** Twilio bought Stytch, identity for apps and AI agents, for $104.1M in cash (Twilio 10-K, search summary).
- **November 18, 2025:** Salesforce completed Informatica, data integration ([Salesforce](https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/), search summary). The price was not re-checked in this pass.
- **December 15, 2025:** ServiceNow completed Moveworks, an AI assistant for employees. **April 20, 2026:** ServiceNow completed Armis, asset and cyber exposure security, for about $7.75B (ServiceNow, search summary).
- **January 29, 2026:** Palo Alto Networks completed Chronosphere, observability. The price is $3.0B in its 10-Q but $3.35B in the press; this conflict is unresolved.
- **February 11, 2026:** Palo Alto Networks completed CyberArk, identity security, for about $25B (Palo Alto Networks, search summary).
- **January 2026:** a group led by Hg took OneStream private for about $6.4B ([S&P Global](https://spglobal.com/market-intelligence/en/news-insights/articles/2026/2/deal-tracker-onestream-s-6-4b-go-private-deal-leads-it-m-a-in-january-97972688), search summary). A take-private means a buyer, usually a private equity firm, buys all public shares.
- **About February 4, 2026:** Thoma Bravo completed Dayforce, HR and payroll, for $12.3B (aggregator, search summary; check before using).
- **March 11, 2026:** Google completed Wiz, cloud security, for $32B, its largest purchase ([TechCrunch](https://techcrunch.com/2026/03/11/google-completes-32b-acquisition-of-wiz), search summary).
- **March 17, 2026:** IBM completed Confluent, Kafka data streaming, for about $11B, or $31 a share ([IBM](https://newsroom.ibm.com/2026-03-17-ibm-completes-acquisition-of-confluent,-making-real-time-data-the-engine-of-enterprise-ai-and-agents), search summary).
- **October 20, 2026:** Salesforce agreed to buy Braze, customer engagement messaging, for $47.50 a share in cash, about $5.66B in enterprise value. It expects to close in its fiscal year 2028, subject to approvals ([Salesforce](https://www.salesforce.com/news/press-releases/2026/10/20/salesforce-signs-definitive-agreement-to-acquire-braze/), opened).

**Pattern (inference).** Buyers paid for three things:
- data plumbing: Informatica, Confluent;
- security: Wiz, CyberArk, Armis;
- AI front doors: Moveworks, Cognigy, Stytch.

For a Honeycomb interview, note that a security company now owns a major observability platform.

### 4.4 Stock market listings (IPOs). Tag: Less important
Why: none of the 26 employers listed; this is background only.
- **Figma:**
  - Priced on July 30, 2025 at $33, above both of its earlier ranges.
  - Began trading on the NYSE as FIG on July 31, 2025. It opened at $85 and closed at $115.50, up 250%, and raised about $1.2B ([Figma](https://www.figma.com/blog/ipo-pricing/); [Bloomberg](https://www.bloomberg.com/news/articles/2025-07-31/figma-ipo-brings-value-near-20-billion-from-failed-adobe-deal); search summary).
- **Netskope** (security): listed September 18, 2025, priced at $19, raising $908.2M (search summary).
- **Navan** (travel and expense software): listed October 30, 2025, priced at $25, and closed at $20, down 20% ([TechCrunch](https://techcrunch.com/2025/10/30/navan-ipo-tumbles-20-after-historic-debut-under-sec-shutdown-workaround), search summary).
- **2026:** no software IPO was verified. Reports of an OpenAI confidential filing and of Anthropic or SpaceX listings were not verified.

### 4.5 Layoffs and the support job. Tag: More important for support and success roles; Less important otherwise
Why: support interviewers ask what a person does once AI takes the simple tickets.
- **Early September 2025, Salesforce:**
  - Marc Benioff said support went from about 9,000 to about 5,000 people, with AI agents handling about half of customer conversations.
  - Salesforce said it no longer refills many support engineer roles, and moved people into sales ([Fortune, September 2, 2025](https://fortune.com/2025/09/02/salesforce-ceo-billionaire-marc-benioff-ai-agents-jobs-layoffs-customer-service-sales/); [The Register](https://www.theregister.com/2025/09/02/salesforce_4000_jobs_ai); search summary).
- **Totals for 2025** (the two trackers count differently):
  - layoffs.fyi: 122,549 tech employees at 257 companies, against 152,922 at 551 in 2024 ([NerdWallet](https://www.nerdwallet.com/article/finance/tech-layoffs), search summary).
  - RationalFX: 244,851 tech job cuts worldwide (via Network World, January 13, 2026; search summary).

### 4.6 AI-native companies growing fast. Tag: Less important overall; More important for ElevenLabs
Why: ElevenLabs is the only one in the group, and the others set the scale people compare against.

**A term first.** "Run rate" is the latest month (or week) of revenue multiplied up to a full year. It is not audited, and usage revenue can swing.
- **Anthropic** (run rate; all search summaries):
  - over $9B at the end of 2025 ([Bloomberg, January 21, 2026](https://www.bloomberg.com/news/articles/2026-01-21/anthropic-s-revenue-run-rate-tops-9-billion-as-vcs-pile-in));
  - near $20B ([Bloomberg, March 3, 2026](https://www.bloomberg.com/news/articles/2026-03-03/anthropic-nears-20-billion-revenue-run-rate-amid-pentagon-feud));
  - over $30B (company-stated, April 2026);
  - over $65B by the end of July 2026 ([Reuters via The Star, August 18, 2026](https://www.thestar.com.my/tech/tech-news/2026/08/18/anthropic-revenue-run-rate-tops-65-billion-source-says), one unnamed source).
- **Cursor (Anysphere):** over $2B in annualized revenue ([TechCrunch, March 2, 2026](https://techcrunch.com/2026/03/02/cursor-has-reportedly-surpassed-2b-in-annualized-revenue), search summary).
- **ElevenLabs:**
  - $350M ARR at the end of 2025 and over $500M in early 2026 (company-stated).
  - Valued at $11B in February 2026 ([ElevenLabs blog](https://elevenlabs.io/blog/500m-arr-and-new-investors), search summary).
- **Glean:** $200M ARR, up from $100M nine months earlier, company-stated ([Fortune, December 8, 2025](https://fortune.com/2025/12/08/exclusive-glean-hits-200-million-arr-up-from-100-million-nine-months-back/), search summary).
- **Bessemer's yardstick:**
  - "Supernovas" reach about $40M ARR in their first year and $125M in their second.
  - "Shooting Stars" reach about $3M, $12M, $40M and $103M over four years ([Bessemer, August 13, 2025](https://www.bvp.com/atlas/the-state-of-ai-2025), opened).

### 4.7 Model Context Protocol (MCP). Tag: More important
Why: 4 of the 26 postings name it (Adaption, RFA, Sovos, vCluster Labs), and it is how AI agents reach a company's product.
- **December 9, 2025:** Anthropic donated MCP to the new Agentic AI Foundation under the Linux Foundation.
  - Co-founders: Anthropic, Block and OpenAI. Supporters: Google, Microsoft, AWS, Cloudflare and Bloomberg.
  - More than 10,000 MCP servers had been published ([Anthropic](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation); [Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation); search summary).
- **July 28, 2026:** specification version 2026-07-28 came out. The previous version was 2025-11-25.
  - Roots, Sampling and Logging are deprecated, with at least a 12-month window before removal.
  - Sources: [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/), checked in the repo note `research_notes/Dated facts recheck 2026 12/verifier-mcp-2026-07-28-release-voter2.md`. A helper's search summary adds that the core became stateless.
- **December 2, 2026:** Salesforce shipped a MuleSoft MCP Bridge for ChatGPT ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/), opened).

### 4.8 Observability market. Tag: More important for the Honeycomb FDE role; Can skip for the rest
Why: Honeycomb is the only observability vendor in the group.
- **April 10, 2025:** Honeycomb bought Grit, to make instrumenting code easier with AI ([Honeycomb blog](https://www.honeycomb.io/blog/honeycomb-acquires-grit-and-expands-leadership-team-to-accelerate-customer-value-and-enterprise), search summary).
- **January 29, 2026:** Palo Alto Networks completed Chronosphere (see 4.3).
- **March 18, 2026:** Grafana Labs' fourth Observability Survey named AI, cost, complexity and open source as the main themes ([Grafana](https://grafana.com/press/2026/03/18/grafana-labs-4th-annual-observability-survey-reveals-a-field-at-a-crossroads-ai-economics-complexity-and-the-enduring-power-of-open-source/), search summary).
- **2026:** Datadog says it is a Leader in Gartner's 2026 Magic Quadrant for Observability Platforms (vendor claim, search summary).
- **OpenTelemetry:** an open standard format for traces, metrics and logs. Datadog, Dynatrace, Elastic and Honeycomb accept it natively (secondary source, search summary).

### 4.9 AI coding tools. Tag: More important for software engineer roles (Twilio, Appian, Evio)
Why: 6 postings name AI coding tools.
- **2025 adoption:** Stack Overflow found 84% use or plan to use AI tools, and 51% of professional developers use them daily. DORA found 90% use AI at work (2.5).
- **Pricing:** Cursor and GitHub moved to usage limits and credits in 2025 and 2026 (4.2).

### 4.10 Salesforce in late 2026. Tag: More important for the Salesforce FDE role; Can skip otherwise
Why: these are the newest facts for one employer.
- **October 20, 2026:** agreed to buy Braze (4.3).
- **December 1, 2026:** launched Missionforce Foundry for government and regulated industries (headline only).
- **December 2, 2026, Q3 FY2027 results** ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/), opened):
  - Revenue $11.6B, up 13%. Subscription and support revenue $11.1B, up 14%.
  - Operating margin: 22.8% on the accounting standard (GAAP), 36.4% on Salesforce's adjusted measure (non-GAAP).
  - Full-year guidance raised to $46.25B to $46.40B, up 11% to 12%.
  - More than 220 customers each signed over $1M of new bookings in the quarter.
  - Slackbot passed 2 million monthly active users.
  - The release gives no Agentforce ARR figure. The last one found is about $800M, up 169%, in the results of February 25, 2026 (search summary).
- **December 2, 2026, ChatGPTforce with OpenAI** ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/), opened):
  - Salesforce CRM inside ChatGPT, which the release says more than 1.2 billion people use each week.
  - OpenAI's proactive "dots" agents keep working after a conversation ends and follow Salesforce permissions and approvals.
  - The Salesforce plugin, the Tableau plugin and the MuleSoft MCP Bridge are available now; voice in Slackbot comes in early 2027.

---

## 5. A 60-second answer to "What do you know about our industry?"

About 160 words, to say in about one minute:

> Here is how I see the industry. For years, business software was sold by the seat, a price per user per month. AI agents are changing that, because one agent can do work that used to need several users. Early this year that worry took about a quarter off software stock prices in six weeks. Companies are answering by charging for work done. Salesforce charges about ten cents per agent action, and Zendesk and Intercom charge for each conversation their AI resolves. So two numbers matter most. One is net revenue retention: what existing customers pay a year later. The median public software company is at about 109 percent. The other is gross margin, because every AI answer costs computing power. Fast-growing AI products keep about 60 percent of revenue, against about 76 for a typical software company. That is where my background helps: I build data pipelines and AI apps, and I measure whether they work.

**One sentence to swap in, by kind of employer:**
- **Developer tools and data infrastructure** (CircleCI, Honeycomb, Twilio, Yugabyte, SingleStore, Appian): "In developer tools, pricing already follows usage: CircleCI sells compute credits and Honeycomb charges by events with unlimited seats, and 84 percent of developers use or plan to use AI tools, so the job is helping teams get value without surprise bills."
- **Customer experience and communications** (Talkdesk, NICE, ElevenLabs): "In customer experience, AI agents now take the simple calls and chats and vendors charge per resolution, and since August 2, 2026 the EU AI Act requires telling people in Europe when they are talking to an AI, so a good deployment must be accurate and open about being a machine."
- **Go-to-market and revenue software** (UserGems, Adaption, Salesforce, Shopify, Appspace, Beam): "In go-to-market software, AI agents now do research and outreach that once needed more sales seats, so tools are judged by the pipeline and revenue they create, and clean CRM data is often what holds them back." (The second half is opinion, not a sourced fact.)
- **Vertical and finance software** (Sovos, Fieldguide, Acquia, ECRS, Nash, YipitData, Torc): "In vertical software, the advantage is deep knowledge of one industry's rules, such as the e-invoicing mandates that began in Belgium in January 2026 and France in September 2026, so AI features must be accurate and easy to audit."
  - (Review 2026-12-23: Acquia, Nash, YipitData and Torc are not software for one industry; see the correction under "Vertical and finance software" in section 1. The guide gives them their own sentences.)

---

## 6. Five terms to define without notes

All five tagged **More important**: each comes up across most of the 26 employers and in every kind of role.

1. **ARR (annual recurring revenue).**
   - Definition: the yearly value of all active recurring contracts at one moment, leaving out one-time and services fees.
   - Example: 40 customers each paying $15,000 a year is $600,000 of ARR, and a $20,000 setup fee adds nothing.
2. **Net revenue retention (NRR).**
   - Definition: what a fixed group of customers pays now, divided by what the same group paid a year ago, counting upgrades, downgrades and lost customers, but never new customers.
   - Example: a group that paid $1.0M grows to $1.08M after $150K of upgrades and $70K of losses, so NRR is 108%.
3. **Usage-based and outcome-based pricing.**
   - Definition: usage-based pricing charges for how much the customer uses, and outcome-based pricing charges only when the product delivers a defined result.
   - Example: Twilio charges $0.0083 per US text segment, while Zendesk charges $1.50 to $2.00 for each request its AI agent resolves without a person.
4. **Gross margin.**
   - Definition: the share of revenue left after the direct cost of delivering the product, such as hosting, AI model calls and support staff.
   - Example: a typical public software company keeps about 76 cents of each dollar, while fast-growing AI startups keep about 60 cents, because every AI answer costs compute.
5. **MCP (Model Context Protocol).**
   - Definition: an open standard that lets an AI application use outside tools and data through "MCP servers", run since December 2025 under the Linux Foundation's Agentic AI Foundation.
   - Example: Sovos wants its AI Growth Engineer to build MCP servers on Sovos APIs, so that colleagues' AI tools can query and act on the tax platform.

---

## 7. The 3 facts to know first

1. **Pricing is moving from seats to usage and outcomes, because AI agents do work that seats used to pay for.**
   - Salesforce charges $0.10 per agent action and $2 per conversation.
   - Zendesk charges $1.50 to $2.00 per automated resolution.
   - Intercom charges $0.99 per outcome.
   - The S&P Software & Services Index lost 25% between January 12 and February 23, 2026, on the fear of fewer seats.
2. **Retention is the number to know, and growth has slowed.**
   - Median NRR is 109% for public software (December 18, 2026) and 101% for private B2B SaaS (2024 data).
   - Private GRR is 88% to 91%.
   - Median expected growth is 13% for public companies; private companies grew 22% in 2025.
3. **AI changes the cost side and the rules.**
   - AI products have lower gross margins: about 60%, and about 25% for the fastest growers, against 76% for the public software median.
   - The EU AI Act's transparency rules apply from August 2, 2026, while the high-risk rules were moved to December 2, 2027.

---

## 8. Twelve practice questions with short answers

1. **What is the difference between ARR and revenue?**
   ARR is the yearly value of active recurring contracts at one moment. Revenue is what was earned in a period by delivering the service. A $120,000 yearly contract that starts on December 1 adds $120,000 of ARR that day, but only $10,000 of revenue in December.

2. **Calculate NRR and GRR.** A year ago a group of customers paid $2,000,000 a year. Since then they added $300,000 of upgrades, cut $100,000 in downgrades, and customers paying $150,000 left. New customers added $400,000.
   - NRR = (2,000,000 + 300,000 - 100,000 - 150,000) / 2,000,000 = 2,050,000 / 2,000,000 = **102.5%**.
   - GRR = (2,000,000 - 100,000 - 150,000) / 2,000,000 = **87.5%**.
   - The $400,000 from new customers is in neither.
   - The GRR is below the 2024 private medians of 88% to 91%, so losses need attention even though NRR is above 100%.

3. **Calculate CAC and CAC payback.** Last quarter, sales and marketing cost $900,000 and won 30 customers, each paying $2,500 a month. Gross margin is 80%.
   - CAC = 900,000 / 30 = **$30,000**.
   - Simple payback = 30,000 / 2,500 = **12 months**.
   - On gross profit: 30,000 / (2,500 x 0.80) = 30,000 / 2,000 = **15 months**.
   - Say which version you used.

4. **Why do AI products usually have lower gross margins than classic SaaS?**
   Each AI answer runs a model and costs tokens or GPU time, so cost grows with use. Bessemer found fast-growing AI startups at about 60% and the fastest at about 25%, against a 76% median for public software in December 2026.

5. **What is outcome-based pricing, and what can go wrong?**
   The customer pays only for a defined result: $0.99 per Fin outcome at Intercom, or $1.50 to $2.00 per automated resolution at Zendesk. What can go wrong:
   - disputes about what counted;
   - bills that are hard to forecast;
   - a vendor that loses money on hard cases.

6. **A customer will cut seats by 30% because AI agents now do part of the work. As their success manager, what do you do?**
   - Find out which work moved to agents and what result it produced.
   - Show value in results instead of seats.
   - Offer an agent or usage plan if the product has one.
   - Look for teams that could grow.
   - Bring numbers to the renewal: adoption, outcomes, cost per outcome.

7. **A company grows 18% a year with a 15% free cash flow margin. Does it pass the Rule of 40?**
   No: 18 + 15 = 33. It needs faster growth or better margins. For comparison, December 2026 public software medians were 13% expected growth and a 22% free cash flow margin.

8. **A prospect asks for your SOC 2 report and whether your AI provider sees their data. How do you answer?**
   - Share the latest SOC 2 Type 2 through the trust center, usually after an NDA.
   - Explain that it covers the vendor's controls, not the customer's settings.
   - Point to the DPA's subprocessor list for the AI provider, and give the facts on how long data is kept and whether it is used for training.
   - Bring in the security team for anything you cannot answer.

9. **An EU customer is putting your voice agent in front of its callers. What does the EU AI Act require now?**
   Since August 2, 2026, people must be told they are talking to an AI, and AI-generated content must be marked; systems already on the market had until December 2, 2026. Stand-alone high-risk rules, for example for hiring or credit decisions, start December 2, 2027, after the 2026 Digital Omnibus changes.

10. **What are DORA's five metrics?**
    - Throughput: change lead time, deployment frequency and failed deployment recovery time.
    - Instability: change fail rate and deployment rework rate.
    - The 2025 DORA report found that AI use goes with more throughput, but still with less stability.

11. **As a FinOps analyst, how would you report cloud cost so that product leaders act on it?**
    - Allocate cost to products and teams by tags.
    - Divide by a business unit, such as cost per customer or per transaction.
    - Compare with the forecast.
    - Track commitment coverage and use, and flag anomalies.
    - Build on FOCUS-format billing data (version 1.5 since December 3, 2026), so one report covers the cloud, SaaS bills and now AI token costs.

12. **What is MCP, and why does it matter to a SaaS company?**
    The Model Context Protocol is an open standard for connecting AI applications to tools and data through MCP servers. Since December 2025 it has been run by the Linux Foundation's Agentic AI Foundation. A SaaS company that offers an MCP server lets its customers' AI agents use the product; Salesforce, for example, ships a MuleSoft MCP Bridge for ChatGPT.

---

## 9. Sources

The page itself, title, URL and publication date are given for each source. Every source was seen on 2026-12-23.

### Opened on 2026-12-23

| Title | URL | Published |
|---|---|---|
| Salesforce, Agentforce Pricing | https://www.salesforce.com/agentforce/pricing/ | no date shown |
| Intercom, Pricing | https://www.intercom.com/pricing | no date shown |
| Fin by Intercom, home page | https://fin.ai/ | no date (content from about mid-2026) |
| Zendesk, Pricing | https://www.zendesk.com/pricing/ | page modified 2026-12-14 |
| Twilio, SMS Pricing in United States | https://www.twilio.com/en-us/sms/pricing/us | "current as of November 2026" |
| CircleCI, Pricing | https://circleci.com/pricing/ | no date shown |
| Honeycomb, Pricing | https://www.honeycomb.io/pricing | no date shown |
| ElevenLabs, Pricing | https://elevenlabs.io/pricing | no date shown |
| SaaS Capital, 2025 SaaS Retention Benchmarks for Private B2B Companies | https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/ | 2025-09-18 |
| SaaS Capital, Private SaaS Company Growth Rate Benchmarks (15th annual survey) | https://www.saas-capital.com/research/private-saas-company-growth-rate-benchmarks/ | not stated (page copyright 2026) |
| Benchmarkit, 2025 B2B SaaS Performance Metrics Benchmarks | https://www.benchmarkit.ai/2025benchmarks | not stated (2025 report; footer 2026) |
| Clouded Judgement (Jamin Ball), Clouded Judgement 12.18.26: Price Per Task | https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per | 2026-12-18 |
| Clouded Judgement, Archive | https://cloudedjudgement.substack.com/archive | list as of 2026-12-23 |
| Bessemer Venture Partners, The State of AI 2025 | https://www.bvp.com/atlas/the-state-of-ai-2025 | 2025-08-13 |
| Bessemer Venture Partners, Scaling to $100 Million | https://www.bvp.com/atlas/scaling-to-100-million | 2021-09-21 (older; used only for contrast and rules of thumb) |
| ICONIQ, The 2025 State of AI Report: The Builder's Playbook | https://www.iconiq.com/growth/reports/2025-state-of-ai | survey fielded April 2025; publication date not shown |
| Stack Overflow, 2025 Developer Survey: AI | https://survey.stackoverflow.co/2025/ai | 2025 |
| Google Cloud Blog, Announcing the 2025 DORA Report | https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report | 2025-09-23 |
| DORA, State of AI-assisted Software Development 2025 | https://dora.dev/research/2025/dora-report/ | 2025 |
| DORA, DORA's software delivery performance metrics | https://dora.dev/guides/dora-metrics/ | updated 2026-01-05 |
| The Pragmatic Engineer (Gergely Orosz), What are Forward Deployed Engineers, and why are they so in demand? | https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers | 2025-08-12 (with a 2026 update) |
| Salesforce, Salesforce Delivers Record Third Quarter Fiscal 2027 Results | https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/ | 2026-12-02 |
| Salesforce, Salesforce Signs Definitive Agreement to Acquire Braze | https://www.salesforce.com/news/press-releases/2026/10/20/salesforce-signs-definitive-agreement-to-acquire-braze/ | 2026-10-20 |
| Salesforce, Salesforce and OpenAI Introduce ChatGPTforce | https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/ | 2026-12-02 |
| Salesforce, Press releases (list) | https://www.salesforce.com/news/press-releases/ | list as of 2026-12-23 |
| The Batch (DeepLearning.AI), Claude Cowork plugins trigger a SaaS stock selloff, but partnerships lead to slight rebound | https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound | 2026, after February 24 (exact date not shown; Review 2026-12-23: the page says "Published Feb 27, 2026") |
| Zendesk, CX Trends Report 2027 | https://www.zendesk.com/cx-trends-report/ | not shown |
| Stripe, Essential SaaS metrics | https://stripe.com/resources/more/essential-saas-metrics | updated 2026-04-13 |
| Brad Feld, The Rule of 40% For a Healthy SaaS Company | https://feld.com/archives/2015/02/rule-40-healthy-saas-company/ | 2015-02-03 (older; formula unchanged) |
| David Skok, SaaS Metrics 2.0: A Guide to Measuring and Improving what Matters | https://www.forentrepreneurs.com/saas-metrics-2/ | undated (older; rules of thumb only) |
| David Sacks, The Burn Multiple | https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200 | 2020-04-23 (older; formula unchanged) |
| Gibson Dunn, EU AI Act Omnibus Agreement: Postponed High-Risk Deadlines and Other Key Changes | https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/ | 2026-05-27 |
| Arnold & Porter, Colorado Narrows Its AI Law, but the FTC Says That's Not Enough | https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough | 2026-07-23 |
| FedRAMP, Choosing a Certification Path | https://fedramp.gov/2026/providers/start/path/ | no date shown |
| FedRAMP, FedRAMP Certification (rules reference) | https://www.fedramp.gov/2026/reference/fedramp-certification/ | rules updated through 2026-12-01 |
| FedRAMP, FedRAMP certification paths are heating up | https://www.fedramp.gov/2026-07-30-fedramp-certification-paths-are-heating-up/ | 2026-07-30 |
| Linux Foundation, State of FinOps Survey: AI Value and Skills Top Priorities as FinOps Matures Across Technology Value | https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1 | 2026-02-19 |
| FinOps Foundation, Introducing FOCUS 1.5 | https://www.finops.org/insights/introducing-focus-1-5/ | 2026-12-10 |
| FinOps Foundation, FinOps Framework | https://www.finops.org/framework/ | no date shown (posters dated March 2026) |
| AICPA and CIMA, AICPA proposes update of SOC 2 Trust Services Criteria | https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports | 2026-10-28 |
| European Commission, Contents of the Code of Practice for General-Purpose AI | https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai | code published 2025-07-10 |
| European Commission, Data Act | https://digital-strategy.ec.europa.eu/en/policies/data-act | no date shown |

### Tried on 2026-12-23 but refused or empty (facts from them come from search summaries or the address)

| Title | URL | Published | What happened |
|---|---|---|---|
| Gartner, Gartner Predicts Agentic AI Will Autonomously Resolve 80% of Common Customer Service Issues Without Human Intervention by 2029 | https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290 | 2025-03-05 | 403; headline taken from the address |
| Axios, The AI disruption in software is here | https://www.axios.com/2026/02/03/ai-software-anthropic-stock-market | 2026-02-03 | 403; figures from a search summary |
| Twilio, Twilio Announces Fourth Quarter and Full Year 2025 Results | https://investors.twilio.com/news-releases/news-release-details/twilio-announces-fourth-quarter-and-full-year-2025-results | 2026-02-12 | 403; figures from a search summary |
| EUR-Lex, Regulation (EU) 2026/1744 | https://eur-lex.europa.eu/eli/reg/2026/1744/oj | Official Journal 2026-07-24 | page returned no text |
| Cuatrecasas, Digital Omnibus on AI has been published | https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published | July 2026 | 403 |
| High Alpha, SaaS Benchmarks | https://www.highalpha.com/saas-benchmarks | not known | now redirects to https://visible.vc/startup-benchmarks (not followed) |

### Seen only as search summaries on 2026-12-23 (page not opened)

**Rules and standards**
- Council of the EU, Artificial Intelligence: Council gives final green light to simplify and streamline rules, https://www.consilium.europa.eu/en/press/press-releases/2026/06/29/artificial-intelligence-council-gives-final-green-light-to-simplify-and-streamline-rules/ (2026-06-29)
- Council of the EU, Council and Parliament agree to simplify and streamline rules, https://www.consilium.europa.eu/en/press/press-releases/2026/05/07/artificial-intelligence-council-and-parliament-agree-to-simplify-and-streamline-rules/ (2026-05-07)
- Council of the EU, Council agrees position to streamline rules on Artificial Intelligence, https://www.consilium.europa.eu/en/press/press-releases/2026/03/13/council-agrees-position-to-streamline-rules-on-artificial-intelligence/ (2026-03-13)
- Sidley, EU Lawmakers Reach Provisional Agreement to Delay Key EU AI Act Obligations, https://datamatters.sidley.com/2026/06/22/eu-lawmakers-reach-provisional-agreement-to-delay-key-eu-ai-act-obligations/ (2026-06-22)
- Colorado General Assembly, SB26-189 Automated Decision-Making Technology, https://leg.colorado.gov/bills/SB26-189 (signed 2026-05-14)
- Holland & Knight, Colorado Governor Signs SB 189, https://hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189 (2026-05-18)
- Mayer Brown, Colorado Enacts New ADMT Law Replacing Colorado AI Act, https://www.mayerbrown.com/en/insights/publications/2026/05/colorado-enacts-new-admt-law-replacing-colorado-ai-act (2026-05-20)
- Office of the Governor of California, Governor Newsom signs SB 53, https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/ (2025-09-29)
- Office of the Governor of New York, Governor Hochul Signs Nation-Leading Legislation to Require AI Frameworks for AI Frontier Models, https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models (2025-12-19)
- Cooley, New York's Frontier AI Law Gets a California Makeover, https://www.cooley.com/news/insight/2026/2026-03-31-new-yorks-frontier-ai-law-gets-a-california-makeover-with-some-key-differences (2026-03-31)
- Wiley, New York Finalizes RAISE Act for Frontier AI Models; Law Takes Effect January 1, 2027, https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027 (2026)
- Federal Register, Executive Order 14365, https://www.govinfo.gov/content/pkg/FR-2025-12-16/html/2025-23092.htm (2025-12-16; signed 2025-12-11)
- EDUCAUSE Review, Trump Signs AI Executive Order as States Implement AI Laws, https://er.educause.edu/articles/2026/3/trump-signs-ai-executive-order-as-states-implement-ai-laws (2026-03)
- K&L Gates, Pared Back Version of the Texas Responsible Artificial Intelligence Governance Act Signed Into Law, https://www.klgates.com/Pared-Back-Version-of-the-Texas-Responsible-Artificial-Intelligence-Governance-Act-Signed-Into-Law-6-24-2025 (2025-06-24)
- SHRM, New Year Brings New AI Regulations for HR, https://shrm.org/advocacy/new-year-brings-new-ai-regulations-for-hr (no date shown)
- California Privacy Protection Agency, California Finalizes Regulations to Strengthen Consumers' Privacy, https://www.cppa.ca.gov/announcements/2025/20250923.html (2025-09-23)
- IAPP, European General Court dismisses Latombe challenge, upholds EU-US Data Privacy Framework, https://iapp.org/news/a/european-general-court-dismisses-latombe-challenge-upholds-eu-us-data-privacy-framework (2025-09)
- EUR-Lex, notice of appeal in Case C-703/25 P, https://eur-lex.europa.eu/eli/C/2025/6610/oj/eng (appeal lodged 2025-10-31)
- WilmerHale, European Court of Justice to Review Challenge to EU-U.S. Data Privacy Framework, https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework (2025-12-01)
- Lewis Silkin, Digital rulebook: simplification of EU data protection and cyber rules, https://www.lewissilkin.com/insights/2026/11/09/digital-rulebook-simplification-of-eu-data-protection-and-cyber-rules-102o7e4 (2026-11-09)
- SGS, Last chance to transition to ISO/IEC 27001:2022, https://www.sgs.com/en-us/news/2025/09/last-chance-to-transition-to-iso-iec-27001-2022-and-next-steps-if-you-miss-the-deadline (2025-09)
- AWS News Blog, Opening the AWS European Sovereign Cloud, https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud (2026-01-15)
- FinOps Foundation, Introducing FOCUS 1.3, https://finops.org/insights/introducing-focus-1-3/ (2025-12-11)
- FinOps Foundation, Introducing FOCUS 1.4, https://www.finops.org/insights/introducing-focus-1-4/ (2026-06)
- Deloitte DART, FASB Amends Guidance on the Accounting for and Disclosure of Software Costs, https://dart.deloitte.com/USDART/home/publications/deloitte/heads-up/2025/fasb-asu-amends-software-costs-guidance (2025-09)
- TaxCloud, SaaS sales tax by state, https://taxcloud.com/blog/saas-sales-tax-by-state/ (updated 2026-10)
- Kintsugi, SaaS Sales Tax by State: 2026 Taxability Guide, https://trykintsugi.com/blog/sales-tax-on-saas (2026)
- Washington Department of Revenue, Services newly subject to retail sales tax, https://dor.wa.gov/taxes-rates/retail-sales-tax/services-newly-subject-retail-sales-tax (2025)
- Vertex, Global E-Invoicing Compliance Update: September 2026, https://www.vertexinc.com/resources/blog/global-e-invoicing-compliance-update-september-2026 (2026-09)
- Executive Gov, FedRAMP 20x Class C certification, https://www.executivegov.com/articles/fedramp-20x-class-c-certification (2026)

**Events, pricing and employers**
- GitHub changelog, Update to GitHub Copilot consumptive billing experience, https://github.blog/changelog/2025-06-18-update-to-github-copilot-consumptive-billing-experience/ (2025-06-18)
- The New Stack, GitHub Copilot token billing, https://thenewstack.io/github-copilot-token-billing/ (2026-06)
- TechCrunch, Cursor apologizes for unclear pricing changes that upset users, https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/ (2025-07-07)
- Bloomberg, Software Slumps Anew With Growth Hopes Dashed on the Rocks, https://www.bloomberg.com/news/articles/2026-04-09/software-slumps-again-with-growth-hopes-dashed-on-the-rocks (2026-04-09)
- Salesforce, Salesforce Completes Acquisition of Informatica, https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/ (2025-11-18)
- Salesforce, Q4 Fiscal 2026 results, https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Fourth-Quarter-Fiscal-2026-Results/default.aspx (2026-02-25)
- TechCrunch, Google completes $32B acquisition of Wiz, https://techcrunch.com/2026/03/11/google-completes-32b-acquisition-of-wiz (2026-03-11)
- Palo Alto Networks, Palo Alto Networks Completes Acquisition of CyberArk, https://investors.paloaltonetworks.com/news-releases/news-release-details/palo-alto-networks-completes-acquisition-cyberark-secure--ai-era (2026-02-11)
- Palo Alto Networks, Palo Alto Networks Completes Chronosphere Acquisition, https://investors.paloaltonetworks.com/news-releases/news-release-details/palo-alto-networks-completes-chronosphere-acquisition-unifying (2026-01-29)
- ServiceNow, ServiceNow completes acquisition of Moveworks, https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-completes-acquisition-of-Moveworks/default.aspx (2025-12-15)
- ServiceNow, ServiceNow completes Armis acquisition, https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-completes-Armis-acquisition-closing-the-gap-between-asset-visibility-and-cyber-risk/default.aspx (2026-04-20)
- IBM, IBM Completes Acquisition of Confluent, https://newsroom.ibm.com/2026-03-17-ibm-completes-acquisition-of-confluent,-making-real-time-data-the-engine-of-enterprise-ai-and-agents (2026-03-17)
- NICE, NiCE Closes Acquisition of Cognigy, https://www.nice.com/press-releases/press-releases-nice-closes-acquisition-of-cognigy-transforming-customer-experience-with-best-in-class-data-driven-cx-ai-platform (2025-09-08)
- NICE, full-year 2025 results (BusinessWire), https://www.businesswire.com/news/home/20260219874240/en (2026-02-19)
- Twilio, Form 10-K for FY2025, https://www.sec.gov/Archives/edgar/data/1447669/000144766926000021/twlo-20251231.htm (2026-02)
- Bloomberg, Google and Dell-backed SingleStore nears sale to Vector Capital, https://www.bloomberg.com/news/articles/2025-09-10/google-and-dell-backed-singlestore-nears-sale-to-vector-capital (2025-09-10)
- S&P Global, Deal tracker: OneStream's $6.4B go-private deal leads IT M&A in January, https://spglobal.com/market-intelligence/en/news-insights/articles/2026/2/deal-tracker-onestream-s-6-4b-go-private-deal-leads-it-m-a-in-january-97972688 (2026-02-11)
- Fortune, Death of SaaS M&A, https://fortune.com/2026/03/31/death-of-saas-ma/ (2026-03-31)
- Figma, Figma Announces Pricing of Initial Public Offering, https://www.figma.com/blog/ipo-pricing/ (2025-07-30)
- Bloomberg, Software Maker Figma Surges 250% in Debut, https://www.bloomberg.com/news/articles/2025-07-31/figma-ipo-brings-value-near-20-billion-from-failed-adobe-deal (2025-07-31)
- TechCrunch, Navan IPO tumbles 20% after historic debut under SEC shutdown workaround, https://techcrunch.com/2025/10/30/navan-ipo-tumbles-20-after-historic-debut-under-sec-shutdown-workaround (2025-10-30)
- Fortune, Salesforce CEO Marc Benioff on AI agents and customer service jobs, https://fortune.com/2025/09/02/salesforce-ceo-billionaire-marc-benioff-ai-agents-jobs-layoffs-customer-service-sales/ (2025-09-02)
- The Register, Salesforce sacrifices 4,000 support jobs on the altar of AI, https://www.theregister.com/2025/09/02/salesforce_4000_jobs_ai (2025-09-02)
- NerdWallet, Tech Layoffs, https://www.nerdwallet.com/article/finance/tech-layoffs (updated 2026-04)
- Bloomberg, Anthropic's revenue run rate tops $9 billion, https://www.bloomberg.com/news/articles/2026-01-21/anthropic-s-revenue-run-rate-tops-9-billion-as-vcs-pile-in (2026-01-21)
- Bloomberg, Anthropic nears $20 billion revenue run rate, https://www.bloomberg.com/news/articles/2026-03-03/anthropic-nears-20-billion-revenue-run-rate-amid-pentagon-feud (2026-03-03)
- Reuters via The Star, Anthropic revenue run rate tops $65 billion, https://www.thestar.com.my/tech/tech-news/2026/08/18/anthropic-revenue-run-rate-tops-65-billion-source-says (2026-08-18)
- TechCrunch, Cursor has reportedly surpassed $2B in annualized revenue, https://techcrunch.com/2026/03/02/cursor-has-reportedly-surpassed-2b-in-annualized-revenue (2026-03-02)
- ElevenLabs, $500M ARR and new investors, https://elevenlabs.io/blog/500m-arr-and-new-investors (2026)
- Fortune, Glean hits $200 million ARR, https://fortune.com/2025/12/08/exclusive-glean-hits-200-million-arr-up-from-100-million-nine-months-back/ (2025-12-08)
- Futurum, Sierra's $30B valuation: outcome-based AI agents go mainstream, https://futurumgroup.com/insights/sierras-30b-valuation-outcome-based-ai-agents-go-mainstream/ (2026)
- Anthropic, Donating the Model Context Protocol and establishing the Agentic AI Foundation, https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation (2025-12-09)
- Linux Foundation, Linux Foundation announces the formation of the Agentic AI Foundation, https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation (2025-12-09)
- MCP blog, The 2026-07-28 Specification, https://blog.modelcontextprotocol.io/posts/2026-07-28/ (2026-07-28; checked in the repo note below)
- Honeycomb, Honeycomb acquires Grit, https://www.honeycomb.io/blog/honeycomb-acquires-grit-and-expands-leadership-team-to-accelerate-customer-value-and-enterprise (2025-04-10)
- Grafana Labs, 4th annual Observability Survey, https://grafana.com/press/2026/03/18/grafana-labs-4th-annual-observability-survey-reveals-a-field-at-a-crossroads-ai-economics-complexity-and-the-enduring-power-of-open-source/ (2026-03-18)
- Datadog, Gartner observability research 2026, https://www.datadoghq.com/blog/datadog-observability-platforms-gartner-ai-vendor-race-2026/ (2026-08)
- Appian, fourth quarter and full year 2025 results (via Barchart), https://www.barchart.com/story/news/300945/appian-announces-fourth-quarter-and-full-year-2025-financial-results (2026-02-19)
- Shopify, Q4 2025 financial results, https://www.shopify.com/news/shopify-q4-2025-financial-results (2026-02-11)
- GlobeNewswire, Dataiku Breaks $350M ARR Barrier, https://www.globenewswire.com/news-release/2025/10/17/3168629/0/en/Dataiku-Breaks-350M-ARR-Barrier-as-Enterprises-Accelerate-the-Move-to-Trusted-AI-at-Scale.html (2025-10-17)
- vCluster, We're now vCluster Labs, https://www.vcluster.com/blog/loftlabs-is-now-vcluster-labs (2025-08-15)
- TheNextWeb, Talkdesk proactive AI agents, https://thenextweb.com/news/talkdesk-proactive-ai-agents-retail-financial-services (2025-10-22)
- SiliconANGLE, Fieldguide raises $75M at $700M valuation, https://siliconangle.com/2026/02/02/fieldguide-raises-75m-700m-valuation-scale-agentic-ai-audit-advisory-firms/ (2026-02-02)
- Acquia, Acquia welcomes Chris Tranquill as Chief Executive Officer, https://www.acquia.com/newsroom/press-releases/acquia-welcomes-chris-tranquill-chief-executive-officer (2025-08-19)
- Sovos, Sovos acquires Blue dot, https://sovos.com/press-releases/sovos-acquires-blue-dot-expanding-ai-native-diagnostics-workflow-and-intelligence-capabilities-widening-sovos-tax-compliance-platform-technology-lead/ (2026-09-15)
- Sovos, Sovos appoints Chief AI Officer and Chief Data Officer, https://sovos.com/press-releases/sovos-appoints-yann-ravel-sibillot-as-chief-ai-officer-and-yoni-lavi-as-chief-data-officer/ (2026-11-11)
- CPA Practice Advisor, Sovos unveils Compliance Network, https://www.cpapracticeadvisor.com/2026/06/02/sovos-unveils-compliance-network-to-tackle-wave-of-tax-mandates/184404/ (2026-06-02)
- FreightWaves, Daimler Truck's bet on owning the entire autonomous truck system, https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system (2026)

### Repository material used
- `research_notes/Solutions and GTM prep verification/revops_facts_and_salesops_check.md`. Source of: SaaS Capital 2025 PDF figures (median NRR 101%, GRR 91%; https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf); a16z on ARR (https://a16z.com/16-startup-metrics/, 2015); RPO definitions; the gross-margin version of CAC payback.
- `research_notes/Dated facts recheck 2026 12/verifier-mcp-2026-07-28-release-voter2.md`. Source of: the MCP 2026-07-28 release and its deprecations.
- `career-data/jds/`: the saved postings of the 26 employers, counted on 2026-12-23.

---

## 10. The site's existing SaaS and revenue material: what it covers, gets wrong, leaves out or has out of date

### What is already there (do not repeat)
- **`site/data/q/saas.js`** (8 questions) and **`site/data/t/saas.js`** (9 term cards), all tagged for the `bi-ae` role only:
  - MRR and ARR, NRR (a 97% worked example) and GRR;
  - bookings, billings and revenue; deferred revenue;
  - the two meanings of churn; reactivation; cohorts;
  - general ledger; period close.
- **`site/data/t/cs.js` and `q/cs.js`:**
  - roles: CSM, CSE;
  - health score, time to first value, license utilization, use case adoption;
  - NRR and GRR with a worked example (110% and 92%), NPS, churn, contraction.
- **`site/data/t/support-rounds.js`:** first response time, time to resolution, CSAT.
- **`revops-topics-1.js` and `revops-topics-2.js`:**
  - the rounds, take-homes and walkthroughs;
  - pipeline and forecast numbers, CRM data, territories and routing;
  - the analysis case;
  - GTM engineering: enrichment, signals, scoring, routing and email deliverability;
  - the funnel, win rate, pipeline coverage and velocity, forecast error;
  - quota and capacity, using the Bridge Group's 2026 survey.
- **`bi-topics-1.js`:** whether usage billing counts in MRR, and the SaaS Metrics Standards Board.
- **`t/design.js`:** data residency, BAA, SOC 2, FedRAMP.
- **`t/devsecops.js`:** DORA, which already says dora.dev lists five metrics.
- **`t/llm.js` and `guide/data-ai.js`:** MCP, the technical side.

### Correct as far as it goes
- The formulas and examples checked (NRR, GRR, ARR, bookings versus revenue) are right.
- `q/saas.js` and `t/saas.js` contain no dated benchmark, so no number in them is out of date. They contain no benchmarks at all.

### Wrong or unsourced
- **FedRAMP card (`t/design.js`).**
  - The times and costs it gives (under two months and under $10,000 for Class A; 3 to 12 months and $100,000 to $200,000 for Classes B and C) do not appear on fedramp.gov, and the card cites no source for them. (Corrected on 2026-12-24: they do appear, on https://www.fedramp.gov/20x/. The card now names that page and gives Class B and Class C their own numbers.)
  - It also leaves out:
    - that Class A also accepts a FedRAMP readiness assessment or a GovRAMP certification, not only SOC 2;
    - the 12-month limit for moving up from Class A;
    - that Class B is the old Low and Class C the old Moderate;
    - Class D;
    - the new name "Certification".
  - See 3.11.

### Out of date or incomplete
- **SOC 2 card (`t/design.js`):** add the AICPA's draft 2027 Trust Services Criteria (October 28, 2026) and its AI points of focus.
- **Data residency card:** could add the EU Data Act (applies since September 12, 2025) and sovereign clouds (AWS European Sovereign Cloud, January 15, 2026).
- **Any new card on the EU AI Act** must not say that the high-risk rules apply from August 2, 2026. The stand-alone high-risk date is now December 2, 2027.
- **Lifetime value card (`t/saas.js`)** cites Stripe for the formula "average revenue per customer divided by churn". Stripe's essential-metrics page (updated April 13, 2026) now gives other LTV formulas. The Stripe analytics document the card cites was not re-opened, so the card is not shown to be wrong.

### Left out
- Pricing models: seats, usage, credits, hybrid, outcomes.
- Seat compression and the 2026 software selloff.
- Gross margin and why AI lowers it.
- CAC payback (only in a research note, not on the site), the Rule of 40, burn multiple, ACV, RPO, and run rate versus ARR.
- Benchmarks for NRR and GRR.
- Support metrics of the AI era: automated resolution rate, deflection versus resolution, cost per resolution.
- The FinOps Framework, State of FinOps 2026 and FOCUS. FinOps appears only as a budget-alert example in `t/ops.js`.
- The EU AI Act, Colorado's SB 26-189, California's SB 53 and the other state AI laws.
- ASC 606, SaaS sales tax and e-invoicing.
- The 2025 and 2026 deals and listings.

### Role tags
The `saas` topic is tagged only for `bi-ae`. The support, solutions, customer success, GTM, sales ops and FinOps roles never see it.

### Caution for future cards
Stripe's essential-metrics page uses non-standard definitions:
- for the "magic number": lifetime value divided by CAC;
- for the "burn multiple": cash divided by burn rate;
- it also calls a CAC-to-LTV ratio below 1 ideal.

Do not cite that page for these metrics. Use Sacks (2020) for the burn multiple.

---

## 11. Gaps and conflicts

### Not found, because the search allowance ran out
- **KeyBanc Capital Markets and Sapphire Ventures 2025 private SaaS survey:** not found.
- **ICONIQ growth and efficiency benchmarks:** not found. ICONIQ's 2025 State of AI page gives no gross margin figures and no share for each pricing model.
- **High Alpha 2025 SaaS benchmarks:** its address now redirects to visible.vc, which was not followed.
- **Support benchmarks:** no reputable 2025 or 2026 survey figures for CSAT, first response time or the cost of a human-handled ticket.
- **FinOps KPIs:** no benchmarks for unit cost, cloud cost as a share of revenue, commitment coverage or effective savings rate.
- **Magic number:** no source with its formula was opened. Stripe's page uses a non-standard definition. The commonly used definition is given here from general knowledge, unverified; check it before use: (this quarter's revenue minus last quarter's revenue) x 4, divided by last quarter's sales and marketing spend, or the same with net new ARR.
- **Latest Salesforce Agentforce ARR:** the December 2, 2026 release gives no figure. The last figure found is about $800M, up 169%, from February 25, 2026 (search summary).
- **Unchecked facts:**
  - the Informatica, Moveworks and Cognigy deal prices;
  - IGV's level in December 2026;
  - Twilio's dollar-based net expansion rate;
  - OpenAI and Lovable revenue;
  - Copilot user counts;
  - whether Anthropic or OpenAI listed on a stock exchange in 2026;
  - whether Torc met its 2026 driverless goal;
  - RFA's focus on financial firms;
  - Maryland's 3% tax on IT services;
  - the EU ViDA adoption date;
  - ISO 42001;
  - which FOCUS version each cloud supports;
  - any 2026 step in the Latombe appeal;
  - federal AI preemption after mid-2026.
- **Employers checked only through their postings:** CircleCI, Yugabyte, Clipboard, Adaption, UserGems, Beam, Appspace, ECRS, Solen (Trackit), Nash, YipitData, RFA, Evio and Chooch, beyond the pricing pages that were opened.

### Conflicts between sources
- **Palo Alto Networks and Chronosphere:** $3.0B (10-Q) or $3.35B (press).
- **How many US states tax SaaS:** 24 plus DC (TaxCloud) or 22 plus DC (Kintsugi).
- **SaaS Capital's 2024 median growth:** 24% in the retention brief, 25% in the growth brief.
- **EU AI omnibus provisional agreement:** May 6 or May 7, 2026.
- **Colorado's "effective" date:** the legislature page shows May 14, 2026, which is the signing date. The duties start January 1, 2027.
- **CircleCI's price for an extra user:** the page gives two figures, 25,000 credits or $15 a month.
- **Netskope's first day:** a close up 18%, or a Bloomberg headline saying up 21%, probably an intraday figure.
- **Public CAC payback:** the median of 41 months (Clouded Judgement) uses a method that is not stated, so do not compare it directly with the 12-month rule of thumb.
  - (Review 2026-12-23: the method is stated in the same post: previous quarter's sales and marketing / (net new ARR in the quarter x gross margin) x 12. It is still a whole-company figure after losses, so compare with care.)
