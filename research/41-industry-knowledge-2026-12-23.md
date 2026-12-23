# 41. Industry knowledge for interviews (2026-12-23)

Interviewers often ask "What do you know about our industry?". This note is the evidence behind the site's answer for the eight industries of the employers in the tracker, `career-data/data/applications.md`, counted on 2026-12-23 over the rows with status Applied, Assessment or Interview.

Where the material is:

- **The guide:** `site/interview.html?guide=industry`, "Industry knowledge". One topic on the question itself, then three or four topics per industry: how the money flows, the rules, and what changed in 2025 and 2026. Files: `site/data/interview/industry-sources.js` (the frame and the shared topic) and `industry-fin.js`, `-dc.js`, `-health.js`, `-saas.js`, `-gov.js`, `-sec.js`, `-ad.js` and `-build.js`.
- **The subjects:** the group "Industry knowledge" in `site/data/subjects.js`, ids `ind-how`, `ind-fin`, `ind-dc`, `ind-health`, `ind-saas`, `ind-gov`, `ind-sec`, `ind-ad` and `ind-build`. Each industry file cites only its own sources and this note, so a subject page is complete with its own files.
- **The term cards:** `site/data/t/industry-*.js`, topic `industry`: the five terms of each industry, plus small cards that make a word on the industry pages open the right card (section 4).
- **The quiz questions:** `pay-09` to `pay-13` in `site/data/q/payments.js` and `cr-16` to `cr-20` in `site/data/q/credit.js`.
- **The long version:** `reports/Industry knowledge for interviews.md`, with a 60-second answer, five terms and the three facts for each industry.
- **The research notes:** `research_notes/Industry knowledge for interviews/`, one file per industry (two for fintech). Each lists every source, how it was seen (opened, posting, repository note or search summary) and the date it was opened.

How sure this is: the shared web search allowance (200 searches in one turn, for all researchers together) ran out during the research. After that, the researchers opened pages whose address they knew. A fact seen only in a search engine's summary stays on the site only if it matters, and then the text says "reported by ..., not checked". Some sites refused automated reading; the research notes name them.

## 1. The groups

The employers were sorted by what the employer sells, not by the job. A company in two industries sits where its money comes from.

| Industry | Employers (applications) | Tag on the site | Why |
|---|---|---|---|
| Fintech: payments, lending, identity and insurance | Affirm (2), Capital One, Coinbase (2), Spreedly, Dune, BJAK (2); Navy Federal (4), MeridianLink, SentiLink, Socure, Kin Insurance. Lendistry is approved but not yet sent. | More important, all four topics | 11 employers and 17 applications, the most applications of any group |
| Cloud, data centers and chips | CoreSite, Vantage, Vultr (2), Nebius, OVHcloud, Lumen, Backblaze, Micron (2), Legrand, Microsoft, AWS (2, including the Support Engineer II interview) | More important, all three topics | 11 employers and 14 applications, and the one interview in progress |
| Healthcare | Optum, Inovalon, ELLKAY, Canvas Medical, Carrot, RVO Health, TherapyNotes, EverHealth, Machinify, Clipboard | More important; the changes topic Less important | 10 employers and 10 applications |
| B2B SaaS | About 26 employers, such as CircleCI, Twilio, Talkdesk, NICE, Shopify, Dataiku, Appian, UserGems, ElevenLabs, Sovos, Acquia and vCluster Labs | More important for money and changes; the rules topic Less important | The largest group by employers; 28 saved postings |
| Public sector | Fairfax County, Loudoun County (2), Recidiviz, Oddball, Onebrief, Leidos, Ethicrithm, American Forests | Money More important; rules and changes Less important | 8 employers and 9 applications |
| Security and identity | Ping Identity, ArmorCode, Chainguard, Tevora, Verisign, Exiger, Alarm.com (2), Evolv | Money More important; rules and changes Less important | 8 employers and 9 applications |
| Ad tech | OpenX, Freestar, Confiant, FreeWheel (Comcast), Productsup, Bold Orange, BaubleBar | Less important; each employer's row More important for its own interview | 7 employers and 7 applications |
| Construction and engineering | Holder Construction, Woolpert, Hilton (its own capital projects). Five M.C. Dean jobs are approved but not yet sent, because its application site was down. | Less important; federal rules Can skip | 3 employers and 3 applications |

The tags follow the brief: employer count first, then how often interviews ask. A topic tagged Less important can still hold a row tagged More important for one employer.

## 2. What the saved postings name

Counted on 2026-12-23 over the saved postings in `career-data/jds/` for the employers of each group. The method of each count, and the table behind it, are in the research note of that industry. The site cites these counts as "Research note 41".

The main finding holds in every group: **the postings name customers, data, risk, outcomes and AI, and almost never a law or a standard.** So the industry question is a business question: how the employer earns its money, one number with its date, one change from 2025 or 2026, and one rule only where it changes the daily work.

| Group | Postings | What they name | What none of them names |
|---|---|---|---|
| Payments | 9 | Python 6, SQL 4, LLMs or AI agents 4; fraud, risk, compliance, stablecoins and payments 3 each | Any law or card network rule |
| Lending, identity and insurance | 11 (Capital One's and Lendistry's included) | Credit unions 4, AI agents 4, governance, fairness or explainability 4, fraud 3, personal data (PII) 3. The only law: the Bank Secrecy Act, in a standard line of three Navy Federal postings | PCI DSS, the GENIUS Act, Regulation B, adverse action, SR 11-7 |
| Cloud, data centers and chips | 15 (Backblaze and Legrand have no saved posting) | AI 10, data centers 10, Python 8, supply chain 6, SQL 5, capacity 5, GPUs 4, electrical power 4 | Any standard (Uptime tiers, TIA-942, ASHRAE, NFPA, NEC, SOC 2, ISO 27001, PUE). None asks for a clearance or US citizenship; Microsoft's asks for a background check on hire and every two years. Checked again for this note: the only hits for "clearance" or "citizenship" in the 15 files are equal opportunity lines and saved headers that say "Clearance: none". |
| Healthcare | 10 | Claims 3, billing or revenue cycle 3, health plans 3, an EHR 3, HIPAA 3 (Inovalon, TherapyNotes, EverHealth). Canvas Medical's also names insurance eligibility and C-CDA | The medical loss ratio, value-based care, risk adjustment, X12, ICD-10, SNOMED, LOINC, USCDI, TEFCA, CMS, ONC, Part 2, information blocking, any 2025 or 2026 event |
| B2B SaaS | 28, of 26 employers (Honeycomb, SingleStore and Salesforce have none saved) | APIs 19, demos 15, AI agents 11, implementation 11, security 11, Python 10, privacy 10, SQL 8, MCP 4. SOC 2 in 1 (Chooch), HIPAA in 2 (Chooch, Evio). Only UserGems sets a net retention target. Honeycomb, ElevenLabs, Salesforce and Chooch hire forward deployed engineers | ARR, churn, CAC, the Rule of 40, GDPR, ISO 27001, FedRAMP, data residency |
| Public sector | 9 | Outcomes 5, Power BI 4, grants 2 | FedRAMP, CMMC, CJIS, NIST, Section 508, WCAG, FOIA, HIPAA, the Privacy Act. Across all 170 saved postings, FedRAMP and FOIA appear once each |
| Security and identity | 9 | Incidents 7, identity, SSO or access control 5, compliance words 5, renewal 4, adoption 4, SLAs 3, customer health 3. SOC 2, ISO 27001 and SOX only in Alarm.com's program manager posting; FedRAMP and SAML only in Exiger's | CVE, KEV, SBOM, CMMC, PCI, OAuth, SCIM |
| Ad tech | 7 | SQL 6, AI tools 5, discrepancies or reconciliation 4, DSPs 4, BigQuery 4; SSPs, Prebid, programmatic, ticket tools and dbt 3 each | CPM, eCPM, page RPM, viewability, TCF, GPP, GPC, GDPR, CCPA, COPPA, the Media Rating Council, TAG |
| Construction and engineering | 9 (Holder, Woolpert, Hilton and the five M.C. Dean jobs) | Primavera P6 5; procurement or lead times, bids and cost loading 4 each; time impact analysis or schedule fragments 4; look-aheads 4; change orders 3; Critical Chain 1 | A guaranteed maximum price (GMP), OSHA, the FAR, Davis-Bacon, PMI, AACE, AI construction tools such as Procore's agents |

Two counts on the site are readings of the business, not word counts: 7 of the 8 security employers earn recurring revenue (all but Tevora, which sells projects), and at least 7 of the 10 healthcare employers handle protected health information for health plans or providers.

## 3. The three facts to know first, per industry

These are the Quick review ideas of each industry on the site, word for word without the source marks, with the tag each carries there. The sources are in the guide and in section 7.

**Fintech**

- **A small slice of huge volume, or a spread, minus losses** (More important). Payments firms keep a small share of a very large flow: Affirm kept 4.3% of its $14.4 billion of quarterly volume as revenue less transaction costs. Lenders earn a spread: Capital One's net interest margin was 8.41% in Q3 2026, against 3.39% for all US banks. The price is losses: card loans were charged off at 3.84% a year in the first nine months of 2026, against 0.57% for all bank loans over the same nine months.
- **Identity fraud leads, and it is moving to existing accounts** (More important). FinCEN reported on December 18, 2026 that about 46% of the roughly 5 million suspicious activity reports filed in 2025, worth about $319 billion, involved identity. Account takeover, a criminal getting into a real customer's account, grew fastest: up 425% in value since 2019, to $25.14 billion in 2025. Card fraud lines got tighter too: since April 1, 2026, Visa flags a merchant whose fraud reports and disputes reach 1.5% of the number of its settled online card sales (and at least 1,500 in a month), down from 2.2%.
- **The rules were rewritten in 2025 and 2026, not removed** (More important). On April 17, 2026 the bank regulators replaced their 2011 model risk guidance (SR 11-7) with SR 26-2, which keeps validation, generally before first use, but leaves generative and agentic AI to each bank's own governance. The 2026 Regulation B rule left adverse action notices, the letters that tell a declined applicant why, unchanged. The GENIUS Act's stablecoin rules, with 1 to 1 reserves and no interest paid to holders, take effect on January 18, 2027.

**Cloud, data centers and chips**

- **Power, not land, limits growth in Northern Virginia** (More important). Loudoun County's data centers draw at least 3 gigawatts (GW); since March 18, 2025 new ones need a vote of the county board, and on November 17, 2026 the board paused those votes for up to 12 months. PJM's capacity auctions cleared at the price cap four times in a row, and the latest, posted December 22, 2026, came up 16,313 megawatts (MW) short. From January 1, 2027, Dominion's GS-5 rate bills customers of 25 MW or more for at least 85% of the demand they contract for transmission and distribution and 60% for generation, even if they draw less (the SCC's order of November 25, 2025); the Supreme Court of Virginia upheld it in an opinion of December 23, 2026 (the court's own text; no news report found yet).
- **AI spending is enormous, and long contracts back it** (More important). For 2026, Amazon expects about $220 billion of cash capital spending and Microsoft about $170 billion. Much of the demand is under long contracts: Nebius has about $17.4 billion from Microsoft through 2031, and CoreWeave had about $132.5 billion of backlog on September 30, 2026. Microsoft said its estimate came in lower because capacity leased from others was delayed, so the risk now sits in delivery: power, equipment and memory.
- **Memory is the other bottleneck** (More important). Micron's revenue for the quarter that ended December 3, 2026 was $63.61 billion, up 366% from a year earlier, at an 87.0% gross margin on its adjusted (non-GAAP) basis, and its HBM is sold out for 2027. TrendForce forecast conventional DRAM contract prices up another 10% to 15% in the fourth quarter of 2026. Prices downstream rose too: OVHcloud adjusted its prices for rising memory and storage costs, and Backblaze raised its pay-as-you-go storage price from May 1, 2026.

**Healthcare**

- **Insurers must spend 80% to 85% of premiums on care** (More important). US health spending was $5.7 trillion in 2025, 18.5% of GDP, and most of it moves as claims: a provider bills, and a health plan or a government program pays. By law, insurers spend at least 80% to 85% of premiums on care, so a small rise in medical costs cuts their profit fast. Medicare Advantage, the private plans that replace traditional Medicare, covers 55% of eligible people in 2026, and its payments rose only 2.48% for 2027.
- **HIPAA basics first; the Security Rule overhaul is still proposed** (More important). At least 7 of the 10 employers handle PHI for health plans or providers, so know the basics in the subject Healthcare data and privacy rules first, such as the 60-day breach notice. The Security Rule overhaul proposed on January 6, 2025 is still not final, and the federal agenda targets July 2027. Privacy Rule changes published November 19, 2026 take effect January 19, 2027, with compliance due July 19, 2027.
- **January 1, 2027 brings FHIR APIs and Medicaid work rules** (More important). From January 1, 2027, Medicare Advantage, Medicaid and federal marketplace plans must run four FHIR APIs, including one for prior authorization, a plan's approval before care. Medicaid work requirements start no later than January 1, 2027, though 30 states and D.C. will not enforce them before June 30, 2027, and the extra ACA (Affordable Care Act) premium subsidies already ended with 2025. UnitedHealth Group enters 2027 restructured after its 2025 shock: on January 1, 2027 its home delivery, specialty and infusion pharmacies move from Optum Rx to Optum Health, leaving Optum Rx a pharmacy benefit manager (PBM), the company that runs health plans' drug benefits. (Review 2026-12-23: this said "31 states are delaying them" and "Optum Rx becoming a standalone division". KFF's 31 includes D.C., the delay covers enforcement only, and UnitedHealth's Enterprise Summit book of December 16, 2026 describes a move of its pharmacies, not a new division.)

**B2B SaaS**

- **Pricing is moving from seats to actions and outcomes** (More important). Salesforce charges 10 cents per agent action and $2 per conversation beside its seats, Zendesk $1.50 to $2.00 per automated resolution and Intercom 99 cents per outcome. On the fear of fewer seats, the S&P 500 Software & Services index lost 25% between January 12 and February 23, 2026.
- **Retention is the number to know, and growth slowed** (More important). Median net revenue retention was 109% for public software on December 18, 2026 and 101% for private B2B companies on 2024 data, with gross retention of 88% to 91%. Public companies expect 13% growth; private ones grew 22% in 2025.
- **AI lowers gross margins and brings new laws** (More important). Fast-growing AI products keep about 60% of revenue as gross margin, and the fastest about 25%, against a 76% median for public software. The EU AI Act's transparency duty applies from August 2, 2026, while its stand-alone high-risk rules were moved to December 2, 2027.

**Public sector**

- **Money follows two calendars, July 1 and October 1** (More important). Virginia counties budget from July 1, the federal government from October 1. After the record 43-day shutdown (October 1 to November 12, 2025) and a Homeland Security lapse (February 14 to April 30, 2026), most federal agencies now run on a continuing resolution through March 19, 2027. A continuing resolution keeps last year's level and usually blocks new programs, so new awards wait.
- **Northern Virginia's counties are under budget pressure** (More important). Northern Virginia lost 12,400 federal jobs from December 2024 to December 2025. Fairfax gets 64.6% of its General Fund revenue from real estate taxes and cut 105 positions in its FY2027 budget. Loudoun leans on data center taxes, $879.1 million of computer equipment tax alone in its FY2027 budget and about $1.3 billion with their real property tax, and paused votes on new data centers on November 17, 2026.
- **Rule deadlines that touch data work** (Less important). Fairfax and Loudoun must make web pages, dashboards and PDFs meet WCAG 2.1 AA by April 26, 2027. FedRAMP's consolidated rules become mandatory on January 1, 2027, the CMMC requirement for third-party assessments has been paused since July 13, 2026, and federal agencies must apply minimum safeguards to high-impact AI. No saved posting names any of these rules, so know each in one sentence.

**Security and identity**

- **Big platforms keep buying smaller security companies** (More important). Palo Alto Networks completed its purchase of CyberArk, an identity security company, on February 11, 2026; the deal was valued at about $25 billion when announced in July 2025. Google completed its $32 billion purchase of Wiz on March 11, 2026. ArmorCode sells the other way: it works "without replacing existing tools". (Checked in the review of 2026-12-23 on Palo Alto Networks' SEC filing and release, Google's blog and TechCrunch.)
- **Identities and tokens are the main way in** (More important). In August 2025, attackers used stolen OAuth tokens from the Salesloft Drift chat app to pull data from many companies' Salesforce instances, then searched it for AWS keys and passwords, Google Threat Intelligence found (opened in the review of 2026-12-23). Identity, SSO or access control appears in 5 of the 9 saved postings, and incidents in 7.
- **The public safety net got thinner, and rules moved** (Less important). CSO Online reported on March 9, 2026 that the contract behind the CVE list was renegotiated after a funding scare, and since April 15, 2026 NIST fully enriches mainly the CVEs in KEV, in federal software or in critical software. FedRAMP issued 26 of its 92 certifications in fiscal 2026 on its new 20x path, CMMC Phase 2 has been suspended since July 13, 2026, and the 2015 law that protects companies sharing threat data runs only to March 19, 2027 (two sources). Since June 10, 2026, CISA's BOD 26-04 sets KEV fix-by dates by risk, as short as 3 days; it replaced BOD 22-01.

**Ad tech**

- **The money path carries a big fee stack** (Less important). In the ANA benchmark for Q3 2026, transaction costs took 28.5% of programmatic spend before agency fees, and only 43.1% of spend reached a quality impression. Programmatic buying reached $162.4 billion in 2025 by the IAB and PwC count.
- **Google keeps AdX but must open up to Prebid** (Less important). On September 2, 2026 the court in the US ad tech case rejected a sale of AdX. It ordered Prebid integrations, AdX bids into rival ad servers, published auction rules and bid data for publishers, under a court-appointed monitor for six years. None of it applies until the judge signs a final judgment, and Google says it will appeal after that.
- **Cookies stayed, so privacy runs on laws and signals** (Less important). Google decided on April 22, 2025 to keep third-party cookies in Chrome, and on October 17, 2025 it said it would retire most of the tools it had built to replace them. MultiState counted 24 states with comprehensive privacy laws on October 28, 2026, counting Florida's narrow one, and ad requests carry each user's choices as GPP or TCF strings.

**Construction and engineering**

- **Data center building nearly doubled in a year** (Less important). The Census Bureau put US data center construction at a seasonally adjusted annual rate of $105.186 billion in October 2026, up 93.9% from October 2025. Northern Virginia had 2,420.2 MW (megawatts) under construction in the first half of 2026, up 16.5% in a year.
- **Electrical gear and electricians set the pace** (Less important). Deloitte, citing Reuters, says some critical equipment takes about 150 weeks to procure, and owners now buy the longest-lead items, such as transformers, themselves. In a 2026 survey by the Associated General Contractors of America (AGC), 81% of firms with electrician openings had trouble filling them, the most of any craft. Primavera P6, the program that holds the schedule together, is named in 5 of the 9 saved postings.
- **Costs are rising, and margins are thin** (Less important). From November 2025 to November 2026, AGC counted steel mill products up 38.9% and copper and brass mill shapes up 18.7%, figures that the Bureau of Labor Statistics' preliminary data match, and 40% of the firms in its outlook survey had raised bid prices because of tariffs. Listed US engineering and construction firms keep a net margin of about 6%.

## 4. How it sits on the site

- **One guide, eight industries.** The guide "industry" has 27 topics: the industry question itself, then four each for fintech and healthcare and three for each of the other six industries. It also has 25 Quick review ideas and 64 practice questions, 8 per industry. Every spoken answer is 75 to 225 words, and every number in it carries a source and a date.
- **The subject pages:** `ind-how` reads the topic on the industry question and links to the eight industry subjects; each industry subject reads its own topics and lists its term cards, and links to the subjects that already teach the mechanics: Payment networks, Credit and fraud risk, Healthcare data and privacy rules, Ad tech: the auction, the impression and two counts that disagree, Public sector data, Data center and colocation basics, and others. Nothing from those subjects is explained a second time; the healthcare and ad tech texts were written after reading `psk-health` and `psk-adtech`.
- **The study sheets** (`site/data/paths.js`): "What do you know about our industry?" is a Less important item on every hiring manager and final round sheet. Each industry is also a Less important item on the sheets of the job families where most of its applications are: data centers for the data center technician, capacity, procurement, logistics and industrial engineering sheets; the public sector for the county IT panel, the data analyst public sector panel and the government contractor panel; construction for the project controls manager round; SaaS for the support, solutions, forward deployed and implementation sheets; fintech for the data analyst and data scientist cases; healthcare for the business operations case; security for the implementation final round; ad tech for the data engineer final round. The other employers of an industry reach it from `ind-how`.
- **The term cards:** 48 new cards with topic `industry`: five terms per industry, plus `cpt-code` for healthcare. Nine of them are `local`, which means that they win only on industry pages, so that a word there opens the card for its meaning in the industry: `construction-backlog` (backlog and RPO, not the Linux listen backlog or the recovery point objective), `cpt-code` (not the Incoterm), `uptime-tier` (not the Linux uptime command), `ping-identity` and `alarm-com` (company names that opened the ping command and the monitoring alarm cards), `privacy-sandbox` (not the Salesforce sandbox), `ad-fill-rate` (ads and staffing, where the existing card covers only staffing), `recovery-schedule` (not a storage rebuild) and `construction-rfi` (a builder's question about the drawings, where the existing cards mean a request to vendors). On other pages they stay plain. The SaaS card is `saas-gross-margin`, because another session added a local `gross-margin` card (margin and markup) on 2026-12-23.
- **The quiz:** five questions each were added to Payment networks (`pay-09` to `pay-13`) and Credit and fraud risk (`cr-16` to `cr-20`). They are More important for the analyst and data and AI roles, except `pay-09` (PCI DSS payment page scripts), `pay-10` (Visa's VAMP), `cr-19` (Section 1071) and `cr-20` (credit scores for mortgages), which the research notes rate Less important; all are Less important for the other roles.

## 5. How weak facts were handled

- Facts seen only in a search summary stay only where they matter, worded "reported by ..., not checked": for example the CyberArk and Wiz closing dates, the Salesloft Drift details, the EU's 2.95 billion euro fine on Google and the COPPA compliance date.
- Where sources disagree, the site gives both or neither: UnitedHealth's Medicare Advantage members (KFF against the company), the date of the draft SOC 2 criteria ("late 2026; comments due January 15, 2027"), Amazon's ad growth, and the tier dates of the California cybersecurity audits. (Review 2026-12-23: the GS-5 minimum is no longer a range. The State Corporation Commission's final order of November 25, 2025 sets 85% of contracted demand for transmission and distribution and 60% for generation; the 80% in the court opinion is one Dominion witness's figure.)
- Left out because nothing opened confirmed them, among others: market ranges for colocation prices, Uptime's PUE averages, transformer and switchgear lead times by item, the 2026 NEC changes, typical eCPM and fill rate benchmarks, Salesforce's support headcount, several AI company revenue run rates, healthcare claim benchmarks (clean claim rate, days in accounts receivable), the state AI prior authorization laws, and Section 232 coverage of server racks, transformers and switchgear. For fintech: typical card authorization, interchange and fraud rates, Mastercard's thresholds, the final status of New York's BNPL rules, the final approval of the Visa and Mastercard merchant settlement, and whether Capital One moves its credit cards onto its own network. The research notes list every gap.
- Personal details stay out: the sample answers say "[your background]" where a fact about the owner would go.

## 6. Problems in other files, not changed here

These were found while checking facts or term links. They belong to files that other sessions own, so they are listed for those sessions instead of changed.

- **Data center capacity:** `site/data/t/capacity.js`, `site/data/q/capacity.js` and `site/data/guide/dc-capacity.js` give Northern Virginia vacancy as 0.24% and say all capacity delivering in 2026 is already committed. CBRE's first half 2026 report gives 0.2%, and says 80.4% of the capacity under construction is committed.
- **The `pue` card** gives a January 2026 second edition of ISO/IEC 30134-2 and Uptime averages of 1.52 and 1.54; neither could be confirmed (the Uptime reports are gated). **The `cross-connect` card** gives Equinix's 19% share from 2024, not checked again. The site's claim that the 2026 NEC dropped the 125% rule could not be confirmed, and Virginia enforces the 2020 NEC.
- **The FedRAMP card** in `site/data/t/design.js` gives costs and times that fedramp.gov does not show.
- **`site/data/guide/pm.js`** does not mention that the FAR overhaul moved to formal rulemaking (OMB, June 25, 2026).
- **`ana-pay` in `site/data/guide/analyst.js`** says no target job asks about payments; the tracker now has 9 applications to payments employers.
- **Model risk:** the `model-risk` card and questions `cr-10` and `cr-11` cite only FHFA Advisory Bulletin 2013-07. SR 26-2 replaced SR 11-7 on April 17, 2026, for banks. The fintech research proposes, with exact old and new words in the shared notes of this session: add SR 26-2 to the `model-risk` card (and the role data-ai, tag More important) and one sentence each to `cr-10` and `cr-11` (tag Less important); in `site/data/guide/analyst.js`, `ana-pay` should cite the Affirm, Spreedly and Capital One postings and tag "Who does what in a card purchase" Less important, and the quiz buttons should say 13 payments and 24 credit questions; the same "card network jobs only" claim appears twice in `site/roles/analyst.js`; the `authorization`, `interchange` (with the Federal Reserve's 2025 debit averages instead of a made-up 2%) and `four-party` cards and questions `pay-03` and `pay-06` should go from Can skip to Less important; and the `fico` card could add VantageScore and FHFA's choice of Classic FICO or VantageScore 4.0.
- **Term links** that open a card with another meaning. On the industry pages, local cards now cover the cases above, but the cause is in other files and shows elsewhere too: the storage `rebuild` card matches "recovery", so "disaster recovery" on a page without the disaster recovery card, and the subject title "Delays and recovery schedules" on other pages, open the drive rebuild card; the `packet` card matches "segment"; the `api-key` card matches "access token" ahead of the `access-token` card; "SOC 2" opens `security-questionnaire` before `soc-2-report`; and "RPO" opens the recovery point objective card on roles without the `ana-rpo` card. In `site/interview.js`, the "Key terms" table of a topic shows other cards' one-line meanings, and `site/gloss.js` links words inside them, even a row's own name: in the industry guide, the `hl7-v2` row links "segments" to the packet card and the `oauth-2` row links "access token" to the API key card. `site/gloss.js` also links "500" in "500,000" and "$500" to the HTTP 500 card, and "$0" in "$0.80" to the Linux `$0` card, because it skips only numbers after a digit and a comma, or after UDP, TCP or port; table head cells are linked too. The industry texts were reworded where a plain word would do. (Review 2026-12-23: fixed in the term data, see "Review 2026-12-23" below: the `rebuild` card now links only in storage text, the `packet` card matches "TCP segment" instead of "segment", the `api-key` card no longer matches "access token", "SOC 2" opens `soc-2-report`, and "500" opens HTTP 500 only in the HTTP topics. The `$0` card is a code card and links only inside code.)
- **For the job search session:** the Inovalon posting (`career-data/jds/075`, line 21) gives the title as "Senior Software Reliability Engineer", which the owner's no-Senior rule may care about. The Coinbase posting for the data analytics engineer returned 404. `career-data/interview-prep/coinbase-data-analytics-engineer.md` says the site has no crypto material; the fintech topics, the `payment-stablecoin` card and question `pay-12` now cover how Coinbase earns money, USDC and the GENIUS Act, while staking and onchain transfers still have no subject.

## 7. Sources, with dates

The guide's 419 sources by industry, as the site lists them. The date column is the date in each title: when the page was published, updated or last reviewed. Every page was opened on 2026-12-23.

Older sources: 21 are dated before 2025. Each backs a fact that has not changed, and the text gives its year: federal rules as printed in the 2024 Code of Federal Regulations, Virginia's records law (last amended 2023), the NAIC's 2023 model bulletin on AI at insurers, the CMS prior authorization rule of January 2024, the description of RxNorm, past events (Thoma Bravo's purchase of Ping Identity in 2022, Socure's purchase of Effectiv in 2024), the newest data of their kind (BLS injury rates for 2024, the 2021 federal study of recidivism, JLARC's 2024 study of Virginia data centers, Wood Mackenzie's 2024 transformer lead times, a 2024 TAG fraud study), and MeridianLink's last annual report before it went private in October 2025.

One more source, `count`, is this note: the site cites it for every count of employers, applications and posting words.

### Fintech: payments, lending, identity and insurance (89 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research notes `research_notes/Industry knowledge for interviews/fintech-payments.md` and `research_notes/Industry knowledge for interviews/fintech-lending-identity.md` give what each source supports.

| Key | Source | Date |
|---|---|---|
| `fin_genius` | [US Government Publishing Office: Public Law 119-27, the GENIUS Act, approved July 18, 2025](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) | July 18, 2025 |
| `fin_occ` | [OCC: Bulletin 2026-50, final rule implementing the GENIUS Act, October 21, 2026](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html) | October 21, 2026 |
| `fin_fdic_genius` | [FDIC: Board approves final rule implementing the GENIUS Act, December 10, 2026](https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act) | December 10, 2026 |
| `fin_fdic_affirm` | [FDIC: Approval of the deposit insurance application of Affirm Bank, Henderson, Nevada, December 10, 2026](https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada) | December 10, 2026 |
| `fin_cfpb_bnpl` | [CFPB: Buy Now, Pay Later products, compliance resources page, modified July 1, 2025](https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/) | July 1, 2025 |
| `fin_withdraw` | [Federal Register, 90 FR 20084: CFPB withdrawal of 67 guidance documents, May 12, 2025](https://www.govinfo.gov/content/pkg/FR-2025-05-12/pdf/2025-08286.pdf) | May 12, 2025 |
| `fin_nydfs` | [New York Department of Financial Services: draft Buy-Now-Pay-Later rules released, February 23, 2026](https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260223) | February 23, 2026 |
| `fin_nydfs_prop` | [New York Department of Financial Services: proposed 3 NYCRR Part 423, Buy-Now-Pay-Later Lenders, text posted July 2026](https://www.dfs.ny.gov/system/files/documents/2026/07/rp-bank-3nycrr-423-text.pdf) | July 2026 (file dated July 9, 2026) |
| `fin_pci` | [PCI Security Standards Council: Important updates for merchants validating to SAQ A, January 30, 2025](https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a) | January 30, 2025 |
| `fin_vamp` | [Visa: Visa Acquirer Monitoring Program (VAMP) fact sheet, May 2025](https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf) | May 2025 |
| `fin_sr262` | [Federal Reserve, OCC and FDIC: SR 26-2, Revised Guidance on Model Risk Management, April 17, 2026](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) | April 17, 2026 |
| `fin_sr262a` | [Federal Reserve: SR 26-2 attachment, the text of the guidance, April 17, 2026](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf) | April 17, 2026 |
| `fin_regb_text` | [Cornell Law School LII: 12 CFR 1002.9, notifications under Regulation B (adverse action notices)](https://www.law.cornell.edu/cfr/text/12/1002.9) | no date on the page |
| `fin_fcra` | [Cornell Law School LII: 15 U.S.C. 1681m, duties of users taking adverse actions on the basis of consumer reports](https://www.law.cornell.edu/uscode/text/15/1681m) | no date on the page |
| `fin_regb26` | [Federal Register, 91 FR 21620: CFPB final rule amending Regulation B, April 22, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-22/pdf/2026-07804.pdf) | April 22, 2026 |
| `fin_fincen_aml` | [FinCEN: Proposed rule to reform anti-money laundering programs, April 7, 2026](https://www.fincen.gov/news/news-releases/fincen-proposes-rule-fundamentally-reform-financial-institution-programs) | April 7, 2026 |
| `fin_boa` | [FinCEN: Consent order with Bank of America, October 13, 2026](https://www.fincen.gov/system/files/2026-10/BoA-Consent-Order-Execution-Final.pdf) | October 13, 2026 |
| `fin_sr265` | [Federal Reserve and other agencies: SR 26-5, talking with customers about suspicious activity, September 2, 2026](https://www.federalreserve.gov/supervisionreg/srletters/SR2605.htm) | September 2, 2026 |
| `fin_cip` | [Code of Federal Regulations: 31 CFR 1020.220, Customer Identification Program rules for banks, 2025 edition](https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf) | 2025 |
| `fin_tin` | [OCC, FDIC and NCUA, with FinCEN: order on taxpayer ID numbers from third-party sources, June 27, 2025](https://www.fincen.gov/system/files/2025-06/CIP-TIN-Exemption-Order-final508.pdf) | June 27, 2025 |
| `fin_colorado` | [Colorado General Assembly: SB26-189, which repeals and replaces the Colorado AI Act, signed May 14, 2026](https://leg.colorado.gov/bills/SB26-189) | May 14, 2026 |
| `fin_naic_text` | [NAIC: Model Bulletin on the Use of Artificial Intelligence Systems by Insurers, December 4, 2023](https://content.naic.org/sites/default/files/inline-files/2023-12-4%20Model%20Bulletin_Adopted_0.pdf) | December 4, 2023 |
| `fin_naic` | [NAIC: Adoption map of the AI model bulletin, December 3, 2026](https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf) | December 3, 2026 |
| `fin_1071` | [Federal Register, 91 FR 23530: Section 1071 small business lending final rule, May 1, 2026](https://www.govinfo.gov/content/pkg/FR-2026-05-01/pdf/2026-08494.pdf) | May 1, 2026 |
| `fin_sec_coin` | [SEC: Release 2025-47 on dismissing the civil case against Coinbase, February 27, 2025](https://www.sec.gov/newsroom/press-releases/2025-47) | February 27, 2025 |
| `fin_occ_coin` | [OCC: Corporate Decision #1370, preliminary conditional approval of Coinbase National Trust Company, April 2, 2026](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1370.pdf) | April 2, 2026 |
| `fin_fincen_cvc` | [FinCEN: FIN-2019-G001, its rules applied to business models with convertible virtual currencies, May 9, 2019](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf) | May 9, 2019 (older; the Travel Rule threshold is unchanged) |
| `fin_nfcu_order` | [CFPB: Order terminating the Navy Federal Credit Union consent order, filed July 1, 2025](https://files.consumerfinance.gov/f/documents/cfpb_navy-federal-credit-union_termination-of-consent-order_2025-07.pdf) | July 1, 2025 |
| `fin_nfha` | [US District Court for the District of Columbia: complaint in National Fair Housing Alliance v. CFPB, No. 1:26-cv-01820, filed May 27, 2026 (copy on NFHA's site)](https://nationalfairhousing.org/wp-content/uploads/2026/05/1-NFHA-et-al-v.-CFPB-et-al.pdf) | May 27, 2026 |
| `fin_oliver` | [US Court of Appeals for the Fourth Circuit: Oliver v. Navy Federal Credit Union, No. 24-1656, decided February 9, 2026](https://www.ca4.uscourts.gov/opinions/241656.P.pdf) | February 9, 2026 |
| `fin_affirm_q1` | [Affirm: Fiscal Q1 2027 shareholder letter (quarter to September 30, 2026), November 5, 2026](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm) | November 5, 2026 |
| `fin_affirm_10k` | [Affirm: Form 10-K for fiscal 2026 (year to June 30, 2026)](https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm) | June 30, 2026 |
| `fin_cof_q3` | [Capital One: Form 10-Q for the quarter to September 30, 2026](https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm) | September 30, 2026 |
| `fin_cof_nov` | [Capital One: Monthly credit metrics for November 2026, Form 8-K exhibit](https://www.sec.gov/Archives/edgar/data/927628/000092762826000166/ex991november2026creditmet.htm) | November 2026 |
| `fin_cof_disc` | [Capital One: Capital One completes acquisition of Discover, May 18, 2025](https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-discover/) | May 18, 2025 |
| `fin_cof_brex` | [Capital One: Capital One completes acquisition of Brex, April 7, 2026](https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/) | April 7, 2026 |
| `fin_coin_q3` | [Coinbase: Form 10-Q for the quarter to September 30, 2026](https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf) | September 30, 2026 |
| `fin_coin_call` | [Coinbase: Q3 2026 earnings call transcript, October 29, 2026](https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf) | October 29, 2026 |
| `fin_coin_8k` | [Coinbase: Form 8-K on the theft of customer data, May 15, 2025](https://www.sec.gov/Archives/edgar/data/1679788/000167978825000094/coin-20250514.htm) | May 15, 2025 |
| `fin_coin_10k` | [Coinbase: Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm) | 2025 |
| `fin_spreedly_price` | [Spreedly: Pricing page, no date on the page, read December 23, 2026](https://www.spreedly.com/pricing) | no date on the page |
| `fin_spreedly_about` | [Spreedly: About page, no date on the page, read December 23, 2026](https://www.spreedly.com/about-us) | no date on the page |
| `fin_spreedly_tok` | [Spreedly: How does payment tokenization work? (blog), December 3, 2026](https://www.spreedly.com/blog/how-does-payment-tokenization-work) | December 3, 2026 (from the page's data) |
| `fin_spreedly_winter` | [Spreedly: Winter Release, which introduced Composer, March 7, 2025](https://www.spreedly.com/blog/spreedly-winter-release) | March 7, 2025 |
| `fin_spreedly_dodge` | [Spreedly: Spreedly acquires Dodgeball, September 15, 2025](https://www.spreedly.com/blog/spreedly-acquires-dodgeball) | September 15, 2025 |
| `fin_spreedly_spring` | [Spreedly: Spring Release 2026, Composer 2.0, April 1, 2026](https://www.spreedly.com/blog/spreedly-spring-release-2026) | April 1, 2026 |
| `fin_spreedly_composer` | [Spreedly: Introducing Composer, fraud and payment orchestration, October 21, 2026](https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration) | October 21, 2026 |
| `fin_dune_price` | [Dune: Pricing page, no date on the page, read December 23, 2026](https://dune.com/pricing) | no date on the page |
| `fin_bjak` | [BJAK: Malaysian site, home page, no date on the page, read December 23, 2026](https://www.bjak.my/en) | no date on the page |
| `fin_nfcu` | [Navy Federal Credit Union: About Navy Federal](https://www.navyfederal.org/about/about.html) | no date on the page |
| `fin_mlnk_10k` | [MeridianLink: Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm) | 2024 |
| `fin_socure_prod` | [Socure: Products page](https://www.socure.com/products) | no date on the page |
| `fin_socure_price` | [Socure: Pricing page, updated December 12, 2026](https://www.socure.com/pricing) | December 12, 2026 |
| `fin_socure_q2` | [Socure: Q2 2026 results](https://www.socure.com/resources/news-and-press/q2-2026-results) | Q2 2026 |
| `fin_socure_qlarifi` | [Socure: Socure acquires Qlarifi, December 5, 2025](https://www.socure.com/news-and-press/socure-acquires-qlarifi) | December 5, 2025 |
| `fin_socure_effectiv` | [Socure on PR Newswire: Socure to acquire Effectiv for $136 million, October 24, 2024](https://www.prnewswire.com/news-releases/socure-to-acquire-effectiv-for-136m-302286089.html) | October 24, 2024 |
| `fin_sentilink` | [SentiLink: Synthetic Fraud Score product page](https://www.sentilink.com/product/synthetic) | no date on the page |
| `fin_lendistry` | [Lendistry: About Lendistry](https://lendistry.com/about/) | no date on the page |
| `fin_socure_q3` | [Socure: Q3 2026 results, October 15, 2026](https://www.socure.com/resources/news-and-press/q3-2026-results) | October 15, 2026 |
| `fin_socure_ins` | [Socure: Insurance identity verification, the carrier's defense against application fraud (blog), June 25, 2026](https://www.socure.com/blog/insurance-identity-verification-the-carriers-defense-against-application-fraud) | June 25, 2026 |
| `fin_sentilink_fpf` | [SentiLink: First-party fraud, what is it and how do you stop it? (blog), September 14, 2026](https://www.sentilink.com/resources/blog/first-party-fraud-what-is-it-and-how-do-you-stop-it) | September 14, 2026 |
| `fin_kin_q3` | [Kin Insurance: Q3 2026 results, record policy sales, November 10, 2026](https://www.kin.com/news/kin-q3-2026-record-policy-sales/) | November 10, 2026 |
| `fin_kin_webmcp` | [Kin Insurance: Kin becomes the first US home insurer to enable WebMCP for AI shopping, October 23, 2026](https://www.kin.com/news/kin-enables-webmcp-ai-shopping/) | October 23, 2026 |
| `fin_sardine` | [Sardine: Home page](https://www.sardine.ai/) | no date on the page |
| `fin_job_cof` | [Capital One: Associate Data Scientist, US Card posting (McLean, Virginia), saved December 18, 2026](https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112) | December 18, 2026 |
| `fin_job_coin_dae` | [Coinbase: Data Analytics Engineer posting (remote, US), saved December 18, 2026](https://www.coinbase.com/careers/positions/8447396?gh_jid=8447396) | December 18, 2026 |
| `fin_job_spreedly` | [Spreedly: Support Engineer posting, job board copy, saved December 21, 2026](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861) | December 21, 2026 |
| `fin_job_dune` | [Dune: Solutions Engineer posting, saved December 21, 2026](https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5) | December 21, 2026 |
| `fin_job_bjak` | [BJAK: Applied AI Engineer, AI Finance Agent posting (remote, US), saved December 22, 2026](https://jobs.ashbyhq.com/bjakcareer/b4b2a2a0-fe31-4ee8-9a41-dc4f87c62784) | December 22, 2026 |
| `fin_job_bjak_neo` | [BJAK: Applied AI Engineer posting for its AI neobank app (remote, US), saved December 21, 2026](https://jobs.ashbyhq.com/bjakcareer/a88550fb-d5ce-4ecf-ba8a-9583629a02d7) | December 21, 2026 |
| `fin_job_socure` | [Socure: Data Scientist II, Client Analysis posting, saved December 22, 2026](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576) | December 22, 2026 |
| `fin_job_lendistry` | [Lendistry: AI Agentic Engineer posting, saved December 22, 2026](https://lendistry.wd108.myworkdayjobs.com/en-US/Careers_Join_Us/job/Hybrid---Dallas-TX/AI-Agentic-Engineer_JR100208-1) | December 22, 2026 |
| `fin_job_kin` | [Kin Insurance: Revenue Operations Analyst, AI Agents posting, saved December 22, 2026](https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc) | December 22, 2026 |
| `fin_job_nfcu_ai` | [Navy Federal Credit Union: Associate AI Engineer posting, read December 16, 2026](https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/34618) | December 16, 2026 |
| `fin_fdic_qbp` | [FDIC: Quarterly Banking Profile, third quarter 2026](https://www.fdic.gov/quarterly-banking-profile/quarterly-banking-profile-third-quarter-2026.pdf) | 2026 |
| `fin_fed_del` | [Federal Reserve: Delinquency rates on loans at all commercial banks, seasonally adjusted](https://www.federalreserve.gov/releases/chargeoff/delallsa.htm) | no date on the page |
| `fin_ncua_q3` | [NCUA: Quarterly Credit Union Data Summary, 2026 Q3](https://ncua.gov/files/publications/analysis/quarterly-data-summary-2026-Q3.pdf) | 2026 |
| `fin_iii_home` | [Insurance Information Institute: Facts and statistics, homeowners and renters insurance](https://www.iii.org/fact-statistic/facts-statistics-homeowners-and-renters-insurance) | no date on the page |
| `fin_fincen_id` | [FinCEN: Identity-Related Suspicious Activity Trends in Bank Secrecy Act Data between 2019 and 2025, December 18, 2026](https://www.fincen.gov/sites/default/files/100/FTA-Fraud-Dominates-Threat-Landscape.pdf) | December 18, 2026 |
| `fin_ftc` | [FTC: FTC testifies to the Joint Economic Committee on its efforts to fight fraud, March 25, 2026](https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-testifies-joint-economic-committee-agencys-efforts-combat-fraud) | March 25, 2026 |
| `fin_circle` | [Circle: Form 10-Q for the quarter to September 30, 2026](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm) | September 30, 2026 |
| `fin_visa_10k` | [Visa: Form 10-K for fiscal 2026 (year to September 30, 2026), filed November 5, 2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm) | November 5, 2026 |
| `fin_stripe` | [Stripe: Stripe Identity pricing page](https://stripe.com/identity) | no date on the page |
| `fin_gd` | [Gibson Dunn: The GENIUS Act: OCC finalizes its payment stablecoin framework, November 9, 2026](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/) | November 9, 2026 |
| `fin_ab_clarity` | [American Banker: Crypto market structure bill fails in Senate vote, 49 to 50, September 15, 2026](https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50) | September 15, 2026 |
| `fin_bd_affirm` | [Banking Dive: Affirm's charter application gets FDIC approval, December 11, 2026](https://www.bankingdive.com/news/affirm-fdic-bank-charter-approval-nevada/877102/) | December 11, 2026 (second source for the FDIC approval of December 10) |
| `fin_block_fdic` | [The Block: FDIC board approves final rule implementing GENIUS Act for payment stablecoins, December 11, 2026](https://theblock.co/news/regulation/2026-12-11-fdic-board-approves-final-rule-genius-act-454693) | December 11, 2026 (second source for the FDIC rule of December 10) |
| `fin_bd_coin` | [Banking Dive: Coinbase secures unconditional trust charter, November 9, 2026](https://www.bankingdive.com/news/coinbase-secures-unconditional-trust-charter/874135/) | November 9, 2026 |
| `fin_bjak_bbg` | [Insurance Journal, from Bloomberg News: Bjak founder weighs IPO as Malaysia insurtech seeks expansion into Europe, December 16, 2025](https://www.insurancejournal.com/news/international/2025/12/16/851238.htm) | December 16, 2025 |
| `fin_mlnk_close` | [Thoma Bravo, the seller: Centerbridge Partners completes acquisition of MeridianLink, October 24, 2025](https://www.thomabravo.com/press-releases/centerbridge-partners-completes-acquisition-of-meridianlink) | October 24, 2025 |
| `fin_siliconangle` | [SiliconANGLE: Socure raises $156M at a $5.2B valuation and acquires AI startup Fravity, August 27, 2026](https://siliconangle.com/2026/08/27/socure-raises-156m-at-5-2b-valuation-and-acquires-ai-startup-fravity/) | August 27, 2026 |
| `fin_ib_kin` | [Insurance Business: Kin posts profitable Q2 growth, August 13, 2026](https://www.insurancebusinessmag.com/us/news/breaking-news/kin-posts-profitable-q2-growth-while-insurtech-peers-still-chase-breakeven-586122.aspx) | August 13, 2026 |
| `fin_ib_kinai` | [Insurance Business: Kin Insurance opens its quoting to ChatGPT agents, October 25, 2026](https://www.insurancebusinessmag.com/us/news/property/kin-insurance-opens-its-quoting-to-chatgpt-agents-594836.aspx) | October 25, 2026 |
| `fin_ib_reins` | [Insurance Business: Property catastrophe rates fall up to 25% as reinsurance capital hits a record high, June 26, 2026](https://www.insurancebusinessmag.com/reinsurance/news/breaking-news/propertycat-rates-fall-up-to-25-as-reinsurance-capital-hits-record-high-580411.aspx) | June 26, 2026 |
| `fin_goodwin` | [Goodwin: Colorado enacts a law that repeals and replaces its AI Act, June 2026](https://www.goodwinlaw.com/en/insights/publications/2026/06/alerts-technology-fs-colorado-enacts-law-repealing-replacing-landmark-ai-act) | June 2026 |
| `fin_bs_johnson` | [Ballard Spahr, Consumer Finance Monitor: Senate confirms Brian Johnson as CFPB Director, December 21, 2026](https://www.consumerfinancemonitor.com/2026/12/21/senate-confirms-brian-johnson-as-cfpb-director-in-en-bloc-vote-with-102-other-nominees-what-happens-next/) | December 21, 2026 |
| `fin_hns` | [Help Net Security: TransUnion report on synthetic identity fraud risks, October 26, 2026](https://www.helpnetsecurity.com/2026/10/26/transunion-synthetic-identity-fraud-risks-report/) | October 26, 2026 |
| `fin_ab_fincen` | [ABA Banking Journal: FinCEN identifies $319B in identity-related suspicious activity in 2025, December 18, 2026](https://bankingjournal.aba.com/2026/12/fincen-identifies-in-319b-identity-related-suspicious-activity-in-2025/) | December 18, 2026 |
| `fin_ab_johnson` | [ABA Banking Journal: Johnson confirmed as CFPB director, December 20, 2026](https://bankingjournal.aba.com/2026/12/johnson-confirmed-as-cfpb-director/) | December 20, 2026 |
| `fin_ab_regb` | [ABA Banking Journal: ABA files amicus brief supporting CFPB's ECOA final rule on disparate impact, December 1, 2026](https://bankingjournal.aba.com/2026/12/aba-files-amicus-brief-supporting-cfpbs-ecoa-final-rule-on-disparate-impact/) | December 1, 2026 |

### Cloud, data centers and chips (63 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/cloud-datacenter.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `dc_gs5` | [Supreme Court of Virginia: Retail Energy Advancement League v. State Corporation Commission, Record No. 260277, on Dominion's GS-5 rate class, December 23, 2026](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf) | December 23, 2026 |
| `dc_pjm2627` | [PJM Inside Lines: "PJM Auction Procures 134,311 MW of Generation Resources" (the 2026/2027 auction), July 22, 2025](https://insidelines.pjm.com/pjm-auction-procures-134311-mw-of-generation-resources/) | July 22, 2025 |
| `dc_pjm2728` | [PJM Inside Lines: "PJM Auction Procures 134,479 MW of Generation Resources" (the 2027/2028 auction), December 17, 2025](https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/) | December 17, 2025 |
| `dc_pjm2829` | [PJM Inside Lines: results of the 2028/2029 capacity auction, July 14, 2026](https://insidelines.pjm.com/pjm-capacity-auction-procures-138318-mw-of-generation-resources-as-work-continues-to-address-growing-electricity-demand/) | July 14, 2026 |
| `dc_pjm2930` | [PJM Inside Lines: "PJM Capacity Auction Underscores Urgent Need for New Electricity Supply" (the 2029/2030 auction), December 22, 2026](https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/) | December 22, 2026 |
| `dc_pjmplan` | [PJM Inside Lines: stakeholders begin work on the PJM Board's plan to integrate large loads, February 25, 2026](https://insidelines.pjm.com/pjm-stakeholders-begin-work-on-boards-plan-to-reliably-integrate-large-loads/) | February 25, 2026 |
| `dc_pjmamend` | [PJM Inside Lines: "PJM Files Amended Reliability Backstop Proposal", October 29, 2026](https://insidelines.pjm.com/pjm-files-amended-reliability-backstop-proposal/) | October 29, 2026 |
| `dc_pjmload` | [PJM Inside Lines: new rules proposed for large computational loads, November 16, 2026](https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/) | November 16, 2026 |
| `dc_lcstd` | [Loudoun County: Data Center Standards and Locations (undated page; Phase 2 materials of September 2026)](https://www.loudoun.gov/datacenterstandards) | September 2026 |
| `dc_lcland` | [Loudoun County: Data Centers: Land Use (undated page)](https://www.loudoun.gov/6410/Data-Centers-Land-Use) | undated |
| `dc_lcpause` | [Loudoun County News Flash: "Loudoun Board Pauses Legislative Data Center & Substation Applications", November 18, 2026](https://www.loudoun.gov/m/newsflash/Home/Detail/10993) | November 18, 2026 |
| `dc_lcenergy` | [Loudoun County: Data Centers: Energy Issues and Considerations (undated page, items to late July 2026)](https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera) | July 2026 |
| `dc_lcair` | [Loudoun County: Data Centers: Noise and Air Quality (undated page)](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality) | undated |
| `dc_lcdash` | [Loudoun County: Data Center Dashboard (undated page; its user guide is dated November 16, 2026)](https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard) | November 16, 2026 |
| `dc_eo22` | [Office of the Governor of Virginia: Executive Order 22, the Virginia Data Center Accountability Framework, September 18, 2026](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf) | September 18, 2026 |
| `dc_siting` | [Code of Virginia § 15.2-2209.5: siting of data centers and the site assessment (2026 Acts, chapters 567 and 568)](https://law.lis.virginia.gov/vacode/title15.2/chapter22/section15.2-2209.5/) | 2026 |
| `dc_flex` | [Code of Virginia § 56-596.7: demand flexibility programs for high energy demand customers (2026 Acts, chapters 377 and 378)](https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/) | 2026 |
| `dc_pwc` | [Court of Appeals of Virginia: Board of County Supervisors of Prince William County v. Oak Valley Homeowners Association (the Digital Gateway rezonings), March 31, 2026](https://www.vacourts.gov/opinions/opncavwp/1584254.pdf) | March 31, 2026 |
| `dc_sccmerger` | [Virginia State Corporation Commission: Dominion and NextEra merger updates, updated December 8, 2026](https://www.scc.virginia.gov/about-the-scc/dominion-nextera-merger-updates/) | December 8, 2026 |
| `dc_dhcd` | [Virginia Department of Housing and Community Development: Codes (undated page)](https://www.dhcd.virginia.gov/codes) | undated |
| `dc_uptier` | [Uptime Institute: Tier Certification (undated page)](https://uptimeinstitute.com/tier-certification) | undated |
| `dc_soc2` | [AICPA and CIMA: SOC 2 topic page, with items to December 7, 2026](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2) | December 7, 2026 |
| `dc_p11002` | [Federal Register: Proclamation 11002 on semiconductors, signed January 14, 2026, published January 20, 2026](https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm) | January 20, 2026 |
| `dc_p11021` | [Federal Register: Proclamation 11021 on aluminum, steel and copper, signed April 2, 2026, published April 9, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm) | April 9, 2026 |
| `dc_p11032` | [Federal Register: Proclamation 11032 on aluminum, steel and copper, signed June 1, 2026, published June 4, 2026](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm) | June 4, 2026 |
| `dc_ieepa` | [Supreme Court of the United States: Learning Resources, Inc. v. Trump, No. 24-1287, decided February 20, 2026 (list of the term's opinions)](https://www.supremecourt.gov/opinions/slipopinion/25) | February 20, 2026 |
| `dc_salestax` | [Code of Virginia § 58.1-609.3: sales and use tax exemptions, items (18) and (19) for data center equipment (current text)](https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/) | no date on the page |
| `dc_jlarc` | [JLARC (Joint Legislative Audit and Review Commission): Data Centers in Virginia, December 2024](https://jlarc.virginia.gov/landing-2024-data-centers-in-virginia.asp) | December 2024 |
| `dc_amzn` | [Amazon: Third Quarter 2026 Results, October 29, 2026](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx) | October 29, 2026 |
| `dc_msft` | [Microsoft Investor Relations: fiscal 2027 first quarter earnings call, October 28, 2026](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1) | October 28, 2026 |
| `dc_meta` | [Meta: Third Quarter 2026 Results, October 21, 2026](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx) | October 21, 2026 |
| `dc_amt` | [American Tower: third quarter 2026 earnings release (Form 8-K, Exhibit 99.1), October 27, 2026](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm) | October 27, 2026 |
| `dc_coresite` | [CoreSite: newsroom, with items from September 25, 2025 to September 1, 2026](https://www.coresite.com/news) | September 1, 2026 |
| `dc_vantage` | [Vantage Data Centers: home page (undated)](https://vantage-dc.com/) | undated |
| `dc_nbprice` | [Nebius: prices (undated page, read December 23, 2026)](https://nebius.com/prices) | December 23, 2026 |
| `dc_nbms` | [Nebius Group: Form 6-K on the Microsoft agreement, September 8, 2025](https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_6k.htm) | September 8, 2025 |
| `dc_nbq3` | [Nebius: third quarter 2026 financial results, November 12, 2026](https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results) | November 12, 2026 |
| `dc_crwv` | [CoreWeave: third quarter 2026 results, November 10, 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx) | November 10, 2026 |
| `dc_ovh` | [OVHcloud: fiscal 2026 annual results, October 20, 2026](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf) | October 20, 2026 |
| `dc_lumen` | [Lumen Technologies: third quarter 2026 results, November 4, 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx) | November 4, 2026 |
| `dc_lumensale` | [Lumen Technologies: sale of the consumer fiber business to AT&T completed, February 2, 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx) | February 2, 2026 |
| `dc_blze` | [Backblaze: third quarter 2026 financial results, November 2, 2026](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx) | November 2, 2026 |
| `dc_b2price` | [Backblaze: B2 Cloud Storage pricing (undated page, read December 23, 2026)](https://www.backblaze.com/cloud-storage/pricing) | December 23, 2026 |
| `dc_mu` | [Micron: record results for the first quarter of fiscal 2027, December 17, 2026](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx) | December 17, 2026 |
| `dc_murem` | [Micron: prepared remarks for the fiscal first quarter 2027 earnings call, December 17, 2026](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf) | December 17, 2026 |
| `dc_mumanassas` | [Micron: manufacturing expansion in Manassas, Virginia, May 22, 2026](https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx) | May 22, 2026 |
| `dc_crucial` | [Micron: exit from the Crucial consumer business, December 3, 2025](https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx) | December 3, 2025 |
| `dc_legrand9m` | [Legrand: results for the first nine months of 2026, November 5, 2026](https://www.legrand.com/en/news/release-first-nine-months-2026) | November 5, 2026 |
| `dc_girtz` | [Legrand: acquisition of Girtz Industries, June 10, 2026](https://www.legrand.com/en/news/legrand-announces-acquisition-girtz-industries-us) | June 10, 2026 |
| `dc_jobcoresite` | [CoreSite: Data Center Capacity Analyst posting, Reston, saved December 15, 2026](https://jobs.coresite.com/jobs/18297412-data-center-capacity-analyst) | December 15, 2026 |
| `dc_jobvantage` | [Vantage Data Centers: Data Infrastructure and Systems Specialist posting (saved copy of December 15, 2026)](https://github.com/austin931114/job-search/blob/main/career-data/jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md) | December 15, 2026 |
| `dc_jobvultr` | [Vultr: Forward Deployed Engineer posting, saved December 22, 2026](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180) | December 22, 2026 |
| `dc_jobnebius` | [Nebius: Logistics Planning Specialist posting, saved December 22, 2026](https://careers.nebius.com/?gh_jid=5032878101) | December 22, 2026 |
| `dc_jobmsft` | [Microsoft: Site Procurement Manager posting, saved December 22, 2026](https://apply.careers.microsoft.com/careers/job/1970393557070157) | December 22, 2026 |
| `dc_cbre` | [CBRE: North America Data Center Trends H1 2026, August 27, 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026) | August 27, 2026 |
| `dc_jll` | [JLL: North America data centers report, midyear 2026, August 11, 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers) | August 11, 2026 |
| `dc_tfdram` | [TrendForce: global DRAM revenue rises 24.5% in the third quarter of 2026, December 1, 2026](https://www.trendforce.com/presscenter/news/20261201-13333.html) | December 1, 2026 |
| `dc_sccgs5` | [Virginia State Corporation Commission: news release on its order in Dominion's 2025 biennial review (GS-5), November 25, 2025](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html) (added in review, 2026-12-23) | November 25, 2025 |
| `dc_sccfacts` | [Virginia State Corporation Commission: SCC Data Center Initiatives fact sheet, posted February 24, 2026](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/fact-sheets/scc-data-center-initiatives-02-2026.pdf) (added in review, 2026-12-23) | February 24, 2026 |
| `dc_pwcpage` | [Prince William County: PW Digital Gateway (county page, update of August 5, 2026)](https://www.pwcva.gov/department/planning-office/pw-digital-gateway) (added in review, 2026-12-23) | August 5, 2026 |
| `dc_amzn10q` | [Amazon: Form 10-Q for the quarter ended September 30, 2026 (performance obligations), filed October 30, 2026](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm) (added in review, 2026-12-23) | October 30, 2026 |
| `dc_awsprice` | [AWS: Pricing (undated page, read December 23, 2026)](https://aws.amazon.com/pricing/) (added in review, 2026-12-23) | December 23, 2026 |
| `dc_mu10q` | [Micron: Form 10-Q for the quarter ended December 3, 2026 (product descriptions), signed December 17, 2026](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf) (added in review, 2026-12-23) | December 17, 2026 |

### Healthcare (100 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/healthcare.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `hc_nhe` | [CMS: National health expenditure fact sheet, updated December 16, 2026](https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet) | December 16, 2026 |
| `hc_mlr` | [GovInfo: 45 CFR 158.210, the minimum medical loss ratio, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec158-210.xml) | 2024 |
| `hc_mamlr` | [GovInfo: 42 CFR 422.2410, the Medicare Advantage medical loss ratio, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-2410.xml) | 2024 |
| `hc_ma26` | [CMS: 2026 Medicare Advantage and Part D rate announcement fact sheet, April 7, 2025](https://www.cms.gov/newsroom/fact-sheets/2026-medicare-advantage-and-part-d-rate-announcement) | April 7, 2025 |
| `hc_ma27adv` | [CMS: 2027 Medicare Advantage and Part D advance notice fact sheet, January 26, 2026](https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-advance-notice) | January 26, 2026 |
| `hc_ma27` | [CMS: 2027 Medicare Advantage and Part D rate announcement fact sheet, April 6, 2026](https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-rate-announcement) | April 6, 2026 |
| `hc_improper` | [CMS: Fiscal year 2025 improper payments fact sheet, January 15, 2026](https://www.cms.gov/newsroom/fact-sheets/fiscal-year-2025-improper-payments-fact-sheet) | January 15, 2026 |
| `hc_def` | [GovInfo: 45 CFR 160.103, HIPAA definitions, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec160-103.xml) | 2024 |
| `hc_breach` | [GovInfo: 45 CFR 164.404, breach notice to individuals, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec164-404.xml) | 2024 |
| `hc_privacy26` | [Federal Register (GovInfo): HIPAA Privacy Rule changes to support coordinated care and individual engagement, 91 FR 74848, November 19, 2026](https://www.govinfo.gov/content/pkg/FR-2026-11-19/pdf/2026-23429.pdf) | November 19, 2026 |
| `hc_secprop` | [Federal Register (GovInfo): proposed HIPAA Security Rule to strengthen the cybersecurity of electronic PHI, 90 FR 898, January 6, 2025](https://www.govinfo.gov/content/pkg/FR-2025-01-06/pdf/2024-30983.pdf) | January 6, 2025 |
| `hc_agenda` | [Reginfo.gov: federal regulatory agenda entry for the HIPAA Security Rule, RIN 0945-AA22, current agenda](https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22) | no date on the page |
| `hc_270` | [GovInfo: 45 CFR 162.1202, the eligibility standard (X12 270 and 271), 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1202.xml) | 2024 |
| `hc_278` | [GovInfo: 45 CFR 162.1302, the referral and authorization standard (X12 278), 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1302.xml) | 2024 |
| `hc_837` | [GovInfo: 45 CFR 162.1102, the health care claims standard (X12 837), 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1102.xml) | 2024 |
| `hc_835` | [GovInfo: 45 CFR 162.1602, the payment and remittance advice standard (X12 835), 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1602.xml) | 2024 |
| `hc_npi` | [GovInfo: 45 CFR 162.406, the National Provider Identifier, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-406.xml) | 2024 |
| `hc_icd` | [CMS: ICD-10 codes page, updated December 4, 2026](https://www.cms.gov/medicare/coding-billing/icd-10-codes) | December 4, 2026 |
| `hc_cpt` | [AMA: CPT (Current Procedural Terminology) page, undated](https://www.ama-assn.org/practice-management/cpt) | undated |
| `hc_loinc` | [NLM: LOINC page, undated](https://www.nlm.nih.gov/research/umls/loinc_main.html) | undated |
| `hc_snomed` | [NLM: SNOMED CT page, undated](https://www.nlm.nih.gov/healthit/snomedct/index.html) | undated |
| `hc_rxnorm` | [NLM: RxNorm page, last reviewed March 28, 2024](https://www.nlm.nih.gov/research/umls/rxnorm/index.html) | March 28, 2024 |
| `hc_uscore` | [HL7: US Core implementation guide, US Core and USCDI mapping, undated (the 9.0.0 build)](https://hl7.org/fhir/us/core/uscdi.html) | undated |
| `hc_cms57` | [CMS: Interoperability and Prior Authorization Final Rule (CMS-0057-F) fact sheet, January 17, 2024](https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f) | January 17, 2024 |
| `hc_cms57page` | [CMS: CMS-0057-F rule page, updated October 8, 2026](https://www.cms.gov/priorities/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f) | October 8, 2026 |
| `hc_pasprint` | [ONC: ONC and CMS launch an industry electronic prior authorization testing initiative, November 12, 2026](https://healthit.gov/news/onc-and-cms-launch-industry-electronic-prior-authorization-testing-initiative/) | November 12, 2026 |
| `hc_infoblock` | [ONC: Information blocking page, updated December 8, 2026](https://www.healthit.gov/topic/information-blocking) | December 8, 2026 |
| `hc_ibalert` | [HHS OIG and ONC: Information blocking enforcement alert, September 4, 2025](https://healthit.gov/information-blocking/enforcement-alert/) | September 4, 2025 |
| `hc_htirules` | [ONC: HTI rules page, updated October 28, 2026](https://healthit.gov/regulations/hti-rules/) | October 28, 2026 |
| `hc_hti1` | [ONC: HTI-1 final rule page, undated](https://healthit.gov/regulations/hti-rules/hti-1-final-rule/) | undated |
| `hc_hti5fr` | [Federal Register: HTI-5 final rule, document 2026-21943, October 28, 2026](https://www.federalregister.gov/api/v1/documents/2026-21943.json) | October 28, 2026 |
| `hc_hti5` | [ONC: HTI-5 final rule information session slides, October 29, 2026](https://healthit.gov/wp-content/uploads/2026/10/HTI-5_Final_Rule_info-session_10_29-2026_508.pdf) | October 29, 2026 |
| `hc_qhin` | [The Sequoia Project (TEFCA coordinator): Designated QHINs, undated](https://rce.sequoiaproject.org/designated-qhins/) | undated |
| `hc_tefca` | [ONC: TEFCA by the numbers, data as of September 2026, updated November 17, 2026](https://healthit.gov/policy/tefca/tefca-by-the-numbers/) | November 17, 2026 |
| `hc_wiser` | [CMS: WISeR model page, updated December 14, 2026](https://www.cms.gov/priorities/innovation/innovation-models/wiser) | December 14, 2026 |
| `hc_medicaidifr` | [CMS: Medicaid community engagement requirement interim final rule (CMS-2454-IFC) fact sheet, June 1, 2026](https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms) | June 1, 2026 |
| `hc_txsb815` | [Texas Legislature Online: SB 815, 89th Legislature, bill history](https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB815) | no date on the page |
| `hc_mdhb820` | [Maryland General Assembly: HB 820, 2025 session](https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0820?ys=2025RS) | 2025 |
| `hc_ftc` | [FTC: Complying with the FTC's Health Breach Notification Rule, July 2024, edited January 2025](https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0) | January 2025 |
| `hc_mhmda` | [Washington Attorney General: Washington's My Health My Data Act, undated](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy) | undated |
| `hc_hitrust` | [HITRUST: Assessments and certifications, undated](https://hitrustalliance.net/assessments-and-certifications) | undated |
| `hc_dea` | [Federal Register: DEA special registrations for telemedicine, document 2026-24421, December 2, 2026](https://www.federalregister.gov/api/v1/documents/2026-24421.json) | December 2, 2026 |
| `hc_telehealth` | [CMS: Medicare telehealth FAQ, October 8, 2026](https://www.cms.gov/files/document/telehealth-faq-updated-10-09-2026.pdf) | October 8, 2026 |
| `hc_unh10k` | [UnitedHealth Group: 2025 Form 10-K, March 2, 2026](https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2025/UNH-Q4-2025-Form-10-K.pdf) | March 2, 2026 |
| `hc_unhq4` | [UnitedHealth Group: Fourth quarter and full year 2025 results, SEC exhibit 99.1, January 27, 2026](https://www.sec.gov/Archives/edgar/data/731766/000073176626000025/a991unherq42025.htm) | January 27, 2026 |
| `hc_unhq3` | [UnitedHealth Group: Third quarter 2026 results, SEC, October 13, 2026](https://www.sec.gov/Archives/edgar/data/731766/000073176626000255/earningsrelease3q26unh.htm) | October 13, 2026 |
| `hc_unhq1_25` | [UnitedHealth Group: Form 8-K with first quarter 2025 results, April 17, 2025](https://www.sec.gov/Archives/edgar/data/731766/000073176625000123/0000731766-25-000123.txt) | April 17, 2025 |
| `hc_unhceo` | [UnitedHealth Group: Form 8-K on the CEO change and the suspended outlook, May 14, 2025](https://www.sec.gov/Archives/edgar/data/731766/000073176625000134/0000731766-25-000134.txt) | May 14, 2025 |
| `hc_unhdoj` | [UnitedHealth Group: Form 8-K on Department of Justice requests, July 24, 2025](https://www.sec.gov/Archives/edgar/data/731766/000073176625000224/0000731766-25-000224.txt) | July 24, 2025 |
| `hc_inovalon` | [Inovalon: CEO transition release (Business Wire, on Yahoo Finance), January 28, 2025](https://finance.yahoo.com/news/inovalon-announces-ceo-transition-130000117.html) | January 28, 2025 |
| `hc_ellkay` | [ELLKAY: About page, undated](https://www.ellkay.com/about/) | undated |
| `hc_canvas` | [Canvas Medical: Pricing page, undated](https://www.canvasmedical.com/pricing) | undated |
| `hc_carrot` | [Carrot: Home page, undated](https://www.get-carrot.com/) | undated |
| `hc_rvo` | [RVO Health: Home page, undated, read December 23, 2026](https://rvohealth.com/) | undated |
| `hc_evcm` | [EverCommerce: Fourth quarter and full year 2025 results, SEC, March 12, 2026](https://www.sec.gov/Archives/edgar/data/1853145/000185314526000008/evcm4q25earningsrelease.htm) | March 12, 2026 |
| `hc_machinify` | [Machinify: Home page, undated](https://www.machinify.com/) | undated |
| `hc_performant` | [Machinify: Machinify completes acquisition of Performant Healthcare, October 21, 2025](https://www.machinify.com/resources/machinify-completes-acquisition-of-performant-healthcare/) | October 21, 2025 |
| `hc_clipboard` | [Clipboard: Home page (clipboardhealth.com redirects here), undated](https://www.clipboard.com/) | undated |
| `hc_canvas_job` | [Canvas Medical: Technical Support Specialist posting, December 22, 2026](https://jobs.ashbyhq.com/canvas-medical/4e43e06d-0c63-41da-8a17-9d4a14df78ce) | December 22, 2026 |
| `hc_everhealth_job` | [EverHealth (EverCommerce): Data Engineer posting, December 18, 2026](https://evercommerce.wd1.myworkdayjobs.com/EverCommerce_Careers/job/Remote--US/EverHealth---Data-Engineer--Remote--US-_R-106798) | December 18, 2026 |
| `hc_machinify_job` | [Machinify: Migration Discovery Analyst posting, updated December 18, 2026](https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009) | December 18, 2026 |
| `hc_inovalon_job` | [Inovalon: Cloud Operations Engineer posting, December 18, 2026](https://jobs.ashbyhq.com/Inovalon/8c54d596-17c6-4872-97bc-aab0340526bb) | December 18, 2026 |
| `hc_therapynotes_job` | [TherapyNotes: Cloud Systems Engineer, Infrastructure posting, December 21, 2026](https://apply.workable.com/j/E280D07E6D) | December 21, 2026 |
| `hc_kffma` | [KFF: Medicare Advantage in 2026, enrollment update and key trends, June 5, 2026](https://www.kff.org/medicare/medicare-advantage-in-2026-enrollment-update-and-key-trends/) | June 5, 2026 |
| `hc_kffdenials` | [KFF: Claims denials and appeals in ACA marketplace plans in 2024, March 24, 2026](https://www.kff.org/private-insurance/claims-denials-and-appeals-in-aca-marketplace-plans-in-2024/) | March 24, 2026 |
| `hc_kffpa` | [KFF: Medicare Advantage insurers made nearly 53 million prior authorization determinations in 2024, January 28, 2026](https://www.kff.org/medicare/nearly-50-million-prior-authorization-requests-were-sent-to-medicare-advantage-insurers-in-2023/) | January 28, 2026 |
| `hc_kffsubsidy` | [KFF: ACA marketplace premium payments would more than double if enhanced premium tax credits expire, September 30, 2025](https://www.kff.org/affordable-care-act/aca-marketplace-premium-payments-would-more-than-double-on-average-next-year-if-enhanced-premium-tax-credits-expire/) | September 30, 2025 |
| `hc_kffenroll` | [KFF State Health Facts: Marketplace enrollment, 2014 to 2026, undated](https://www.kff.org/affordable-care-act/state-indicator/marketplace-enrollment/) | 2026 |
| `hc_kffobbba` | [KFF: Health provisions in the 2025 federal budget reconciliation law, August 22, 2025](https://www.kff.org/medicaid/health-provisions-in-the-2025-federal-budget-reconciliation-law/) | August 22, 2025 |
| `hc_hipaaj` | [HIPAA Journal: HIPAA updates and HIPAA changes, November 17, 2026](https://www.hipaajournal.com/hipaa-updates-hipaa-changes/) | November 17, 2026 |
| `hc_fines` | [HIPAA Journal: HIPAA violation fines, undated, citing the January 28, 2026 adjustment](https://www.hipaajournal.com/hipaa-violation-fines/) | January 28, 2026 |
| `hc_change` | [HIPAA Journal: Change Healthcare responding to cyberattack, November 17, 2025](https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/) | November 17, 2025 |
| `hc_unhfine` | [Healthcare Dive: UnitedHealth hit with $2M fine for overcharging MA patients, December 21, 2026](https://www.healthcaredive.com/news/unitedhealth-hit-with-2m-fine-for-overcharging-ma-patients/886435/) | December 21, 2026 |
| `hc_dismiss` | [Healthcare Dive: UnitedHealth wins dismissal of DOJ Medicare fraud case, December 15, 2026](https://www.healthcaredive.com/news/unitedhealth-doj-medicare-fraud-case-dismissed-ma-overbilling/877337/) | December 15, 2026 |
| `hc_investor` | [Healthcare Dive: UnitedHealth restructures pharmacy division amid scrutiny, December 17, 2026](https://www.healthcaredive.com/news/unitedhealth-restructures-pharmacy-division-amid-scrutiny/886133/) | December 17, 2026 |
| `hc_workreq` | [Healthcare Dive: 31 states opt to push back Medicaid work requirements (KFF), December 15, 2026](https://www.healthcaredive.com/news/31-states-opt-to-push-back-medicaid-work-requirements-kff/877363/) | December 15, 2026 |
| `hc_aihosp` | [Healthcare Dive: Most hospitals use AI for billing, sparking questions about healthcare costs (KFF), December 15, 2026](https://www.healthcaredive.com/news/most-hospitals-use-ai-for-billing-sparking-questions-about-healthcare-cost/877371/) | December 15, 2026 |
| `hc_extenders` | [Healthcare Dive: Senate passes healthcare package in Congress' final hours, December 21, 2026](https://www.healthcaredive.com/news/senate-passes-healthcare-package-congress-final-hours/886393/) | December 21, 2026 |
| `hc_hti2` | [Federal Register (GovInfo): HTI-2 final rule, issued by ASTP/ONC, December 16, 2024](https://www.govinfo.gov/content/pkg/FR-2024-12-16/pdf/2024-29163.pdf) (added in review, 2026-12-23) | December 16, 2024 |
| `hc_part2` | [Federal Register (GovInfo): Part 2 final rule on substance use disorder records, 89 FR 12472, February 16, 2024](https://www.govinfo.gov/content/pkg/FR-2024-02-16/pdf/2024-02544.pdf) (added in review, 2026-12-23) | February 16, 2024 |
| `hc_834def` | [GovInfo: 45 CFR 162.1501, the enrollment and disenrollment transaction, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1501.xml) (added in review, 2026-12-23) | 2024 |
| `hc_834` | [GovInfo: 45 CFR 162.1502, the enrollment standard (X12 834), 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1502.xml) (added in review, 2026-12-23) | 2024 |
| `hc_netadq` | [GovInfo: 42 CFR 422.116, Medicare Advantage network adequacy, 2024 edition](https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-116.xml) (added in review, 2026-12-23) | 2024 |
| `hc_pdpm` | [CMS: Patient Driven Payment Model (PDPM) page, updated October 6, 2026](https://www.cms.gov/medicare/payment/prospective-payment-systems/skilled-nursing-facility-snf/patient-driven-model) (added in review, 2026-12-23) | October 6, 2026 |
| `hc_pdpmmds` | [CMS: SNF PPS Patient Driven Payment Model presentation, February 2019 (older source, linked from the PDPM page)](https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/mln_call_pdpm_presentation_508.pdf) (added in review, 2026-12-23) | February 2019 |
| `hc_cmp` | [CMS: Civil money penalty letter to UnitedHealthcare, December 17, 2026](https://www.cms.gov/files/document/unitedhealthcmp12172026.pdf) (added in review, 2026-12-23) | December 17, 2026 |
| `hc_rvo_job` | [RVO Health: Data Analyst posting (Greenhouse), read December 18, 2026](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005) (added in review, 2026-12-23) | December 18, 2026 |
| `hc_unhsummit` | [UnitedHealth Group: Enterprise Summit book, December 16, 2026](https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2026/unh-enterprise-summit-book-2026.pdf) (added in review, 2026-12-23) | December 16, 2026 |
| `hc_pcc` | [PointClickCare: About page, undated, read December 23, 2026](https://pointclickcare.com/about/) (added in review, 2026-12-23) | undated |
| `hc_solera` | [Solera Health: Home page, undated, read December 23, 2026](https://www.soleranetwork.com/) (added in review, 2026-12-23) | undated |
| `hc_maven` | [Maven Clinic: Home page, undated, read December 23, 2026](https://www.mavenclinic.com/) (added in review, 2026-12-23) | undated |
| `hc_quest` | [Quest Analytics: About us page, updated November 23, 2026](https://questanalytics.com/about-us/) (added in review, 2026-12-23) | November 23, 2026 |
| `hc_kffwork` | [KFF: 31 states have elected to delay enforcing Medicaid work requirements until June 30, 2027, December 11, 2026](https://www.kff.org/quick-insights/31-states-have-elected-to-delay-enforcing-medicaid-work-requirements-until-june-30-2027/) (added in review, 2026-12-23) | December 11, 2026 |
| `hc_kffai` | [KFF: About six in ten surveyed hospitals used AI for billing or claims purposes in 2025, December 11, 2026](https://www.kff.org/health-costs/about-six-in-ten-surveyed-hospitals-used-ai-for-billing-or-claims-purposes-in-2025/) (added in review, 2026-12-23) | December 11, 2026 |
| `hc_kffehbs` | [KFF: 2026 Employer Health Benefits Survey, October 22, 2026](https://www.kff.org/health-costs/2026-employer-health-benefits-survey/) (added in review, 2026-12-23) | October 22, 2026 |
| `hc_extenders2` | [AJMC: Year-end health care package clears Congress, awaits Trump signature, December 21, 2026](https://www.ajmc.com/view/year-end-health-care-package-clears-congress-awaits-trump-signature) (added in review, 2026-12-23) | December 21, 2026 |
| `hc_dismiss2` | [STAT: report on the dismissal of the Justice Department's Medicare Advantage case against UnitedHealth, December 15, 2026](https://www.statnews.com/2026/12/15/medicare-advantage-lawsuit-dismissal-unitedhealth-justice-department/) (added in review, 2026-12-23) | December 15, 2026 |
| `hc_hfmawork` | [HFMA: Medicaid work requirements, state decisions for 2027, December 15, 2026, updated December 22, 2026](https://www.hfma.org/payment-reimbursement-and-managed-care/medicaid-work-requirements-state-decisions-2027/) (added in review, 2026-12-23) | December 22, 2026 |
| `hc_dea2` | [HFMA: DEA telemedicine prescribing rule, December 2, 2026](https://www.hfma.org/legal-and-regulatory-compliance/dea-telemedicine-prescribing-rule/) (added in review, 2026-12-23) | December 2, 2026 |
| `hc_nhe2` | [Healthcare Dive: US spent $5.7 trillion on healthcare in 2025, CMS says, December 17, 2026](https://www.healthcaredive.com/news/us-spent-57-trillion-on-healthcare-in-2025-cms-says/886183/) (added in review, 2026-12-23) | December 17, 2026 |

### B2B SaaS (71 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/saas-devtools.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `saas_sfprice` | [Salesforce: Agentforce Pricing, no date shown, read December 23, 2026](https://www.salesforce.com/agentforce/pricing/) | December 23, 2026 |
| `saas_intercom` | [Intercom: Pricing, no date shown, read December 23, 2026](https://www.intercom.com/pricing) | December 23, 2026 |
| `saas_zendesk` | [Zendesk: Pricing, page modified December 14, 2026](https://www.zendesk.com/pricing/) | December 14, 2026 |
| `saas_twilio` | [Twilio: SMS Pricing in United States, current as of November 2026](https://www.twilio.com/en-us/sms/pricing/us) | November 2026 |
| `saas_circleci` | [CircleCI: Pricing, last updated December 22, 2026](https://circleci.com/pricing/) | December 22, 2026 |
| `saas_honeycomb` | [Honeycomb: Pricing, no date shown, read December 23, 2026](https://www.honeycomb.io/pricing) | December 23, 2026 |
| `saas_eleven` | [ElevenLabs: Pricing, no date shown, read December 23, 2026](https://elevenlabs.io/pricing) | December 23, 2026 |
| `saas_sfq3` | [Salesforce: Salesforce Delivers Record Third Quarter Fiscal 2027 Results, December 2, 2026](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/) | December 2, 2026 |
| `saas_braze` | [Salesforce: Salesforce Signs Definitive Agreement to Acquire Braze, October 20, 2026](https://www.salesforce.com/news/press-releases/2026/10/20/salesforce-signs-definitive-agreement-to-acquire-braze/) | October 20, 2026 |
| `saas_chatgptforce` | [Salesforce: Salesforce and OpenAI Introduce ChatGPTforce, December 2, 2026](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/) | December 2, 2026 |
| `saas_circleci_job` | [CircleCI: Support Engineer posting, saved December 17, 2026](https://job-boards.greenhouse.io/circleci/jobs/8950379002) | December 17, 2026 |
| `saas_usergems_job` | [UserGems: Customer Success Manager posting, last updated December 18, 2026](https://job-boards.greenhouse.io/usergems/jobs/5353624004) | December 18, 2026 |
| `saas_cj` | [Clouded Judgement (Jamin Ball): Clouded Judgement 12.18.26, Price Per Task, December 18, 2026](https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per) | December 18, 2026 |
| `saas_bvp` | [Bessemer Venture Partners: The State of AI 2025, August 13, 2025](https://www.bvp.com/atlas/the-state-of-ai-2025) | August 13, 2025 |
| `saas_scap` | [SaaS Capital: 2025 B2B SaaS Retention Benchmarks (PDF, 2024 data), September 2025](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf) | September 2025 |
| `saas_scapg` | [SaaS Capital: Private SaaS Company Growth Rate Benchmarks, 15th annual survey, no date shown (page copyright 2026)](https://www.saas-capital.com/research/private-saas-company-growth-rate-benchmarks/) | 2026 |
| `saas_bmk` | [Benchmarkit: 2025 B2B SaaS Performance Metrics Benchmarks, 2025, no exact date shown](https://www.benchmarkit.ai/2025benchmarks) | 2025 |
| `saas_iconiq` | [ICONIQ: The 2025 State of AI Report, survey fielded April 2025](https://www.iconiq.com/growth/reports/2025-state-of-ai) | April 2025 |
| `saas_finops` | [Linux Foundation: State of FinOps Survey, AI Value and Skills Top Priorities as FinOps Matures, February 19, 2026](https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1) | February 19, 2026 |
| `saas_dora` | [Google Cloud Blog: Announcing the 2025 DORA Report, September 23, 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) | September 23, 2025 |
| `saas_so` | [Stack Overflow: 2025 Developer Survey, AI section, 2025](https://survey.stackoverflow.co/2025/ai) | 2025 |
| `saas_batch` | [The Batch (DeepLearning.AI): Claude Cowork plugins trigger a SaaS stock selloff, but partnerships lead to slight rebound, February 27, 2026](https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound) | February 27, 2026 |
| `saas_gibson` | [Gibson Dunn: EU AI Act Omnibus Agreement, Postponed High-Risk Deadlines and Other Key Changes, May 27, 2026](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) | May 27, 2026 |
| `saas_ap` | [Arnold & Porter: Colorado Narrows Its AI Law, but the FTC Says That's Not Enough, July 23, 2026](https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough) | July 23, 2026 |
| `saas_pragmatic` | [The Pragmatic Engineer: What are Forward Deployed Engineers, and why are they so in demand?, August 12, 2025, with a 2026 update](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers) | 2026 |
| `saas_aicpa` | [AICPA and CIMA: AICPA proposes update of SOC 2 Trust Services Criteria, October 28, 2026](https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports) | October 28, 2026 |
| `saas_fedramp` | [FedRAMP: Choosing a Certification Path, no date shown, read December 23, 2026](https://fedramp.gov/2026/providers/start/path/) | December 23, 2026 |
| `saas_fedramp2` | [FedRAMP: FedRAMP certification paths are heating up, July 30, 2026](https://www.fedramp.gov/2026-07-30-fedramp-certification-paths-are-heating-up/) | July 30, 2026 |
| `saas_dataact` | [European Commission: Data Act, last updated November 27, 2026](https://digital-strategy.ec.europa.eu/en/policies/data-act) | November 27, 2026 |
| `saas_eurlex` | [EUR-Lex: Regulation (EU) 2026/1744 of 8 July 2026, the Digital Omnibus on AI, Official Journal of July 24, 2026](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml) | July 24, 2026 |
| `saas_gdpr` | [EUR-Lex: Regulation (EU) 2016/679, the GDPR, Article 28 (Processor)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) | April 27, 2016 |
| `saas_aicpasoc` | [AICPA and CIMA: Maintaining high standards for SOC engagements (video page), December 6, 2023](https://www.aicpa-cima.com/professional-insights/video/maintaining-high-standards-for-soc-engagements) | December 6, 2023 |
| `saas_cosb` | [Colorado General Assembly: SB26-189, Automated Decision-Making Technology, governor signed May 14, 2026](https://leg.colorado.gov/bills/SB26-189) | May 14, 2026 |
| `saas_fedramp3` | [FedRAMP: FedRAMP Certification, rules reference, changelog to December 3, 2026](https://www.fedramp.gov/2026/reference/fedramp-certification/) | December 3, 2026 |
| `saas_focus` | [FinOps Foundation: Introducing FOCUS 1.5, December 10, 2026](https://www.finops.org/insights/introducing-focus-1-5/) | December 10, 2026 |
| `saas_mcp` | [Model Context Protocol blog: The 2026-07-28 Specification, July 28, 2026](https://blog.modelcontextprotocol.io/posts/2026-07-28/) | July 28, 2026 |
| `saas_reuters` | [Reuters, via The Star: Selloff wipes out nearly $1 trillion from software and services stocks as investors debate AI's existential threat, February 4, 2026](https://www.thestar.com.my/tech/tech-news/2026/02/04/us-software-stocks-hit-by-anthropic-wake-up-call-on-ai-disruption) | February 4, 2026 |
| `saas_sfagents` | [Salesforce: How Agents Will Work with Salesforce, and What It Will Cost, December 2, 2026](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/) | December 2, 2026 |
| `saas_futurum` | [Futurum: Salesforce Agent Pricing Meters Outside AI, December 4, 2026](https://futurumgroup.com/insights/salesforce-agent-pricing-meters-outside-ai/) | December 4, 2026 |
| `saas_constellation` | [Constellation Research: news story on Salesforce's third quarter results, December 2, 2026](https://www.constellationr.com/insights/news/salesforce-delivers-strong-q3-q4-outlook-hit-strong-us-dollar) | December 2, 2026 |
| `saas_cmswire` | [CMSWire: Salesforce & OpenAI Launch ChatGPTforce Integration, December 3, 2026](https://www.cmswire.com/customer-experience/salesforce-openai-launch-chatgptforce-integration/) | December 3, 2026 |
| `saas_finout` | [Finout (a FinOps software vendor): FOCUS 1.5 for AI Costs, What Changes and How to Use It, December 17, 2026, updated December 22, 2026](https://www.finout.io/blog/focus-1-5-for-ai-costs-what-changes-and-how-to-use-it) | December 22, 2026 |
| `saas_stripe` | [Stripe: Essential SaaS metrics, What your business should be tracking to optimize growth, last updated April 13, 2026](https://stripe.com/resources/more/essential-saas-metrics) | April 13, 2026 |
| `saas_gitlab` | [GitLab Handbook: Customer Onboarding (customer success managers), no date shown, read December 23, 2026](https://handbook.gitlab.com/handbook/customer-experience/csm/onboarding/) | December 23, 2026 |
| `saas_telnyx` | [Telnyx: home page, read December 23, 2026](https://telnyx.com/) | December 23, 2026 |
| `saas_hologram` | [Hologram: home page, read December 23, 2026](https://www.hologram.io/) | December 23, 2026 |
| `saas_boomi` | [Boomi: home page, read December 23, 2026](https://boomi.com/) | December 23, 2026 |
| `saas_appfire` | [Appfire: Customer Success Manager posting, published December 23, 2026](https://job-boards.greenhouse.io/appfire/jobs/4766281005) | December 23, 2026 |
| `saas_deepgram` | [Deepgram: home page, read December 23, 2026](https://deepgram.com/) | December 23, 2026 |
| `saas_acquia` | [Acquia: home page, read December 23, 2026](https://www.acquia.com/) | December 23, 2026 |
| `saas_nash` | [Nash: home page, read December 23, 2026](https://www.nash.ai/) | December 23, 2026 |
| `saas_lattice` | [Lattice: home page, read December 23, 2026](https://lattice.com/) | December 23, 2026 |
| `saas_rainfocus` | [RainFocus: home page, read December 23, 2026](https://www.rainfocus.com/) | December 23, 2026 |
| `saas_roo` | [Roo: home page, read December 23, 2026](https://roo.vet/) | December 23, 2026 |
| `saas_sovos` | [Sovos: home page, read December 23, 2026](https://sovos.com/) | December 23, 2026 |
| `saas_fieldguide` | [Fieldguide: home page, read December 23, 2026](https://www.fieldguide.com/) | December 23, 2026 |
| `saas_imanage` | [iManage: home page, read December 23, 2026](https://imanage.com/) | December 23, 2026 |
| `saas_ecrs` | [ECRS: home page, read December 23, 2026](https://www.ecrs.com/) | December 23, 2026 |
| `saas_trackit` | [Trackit: home page, read December 23, 2026](https://www.trackittransit.com/) | December 23, 2026 |
| `saas_solen` | [Solen Software Group: home page, read December 23, 2026](https://www.solensoftwaregroup.com/) | December 23, 2026 |
| `saas_cordance` | [Cordance: About us, read December 23, 2026](https://cordance.co/about-us/) | December 23, 2026 |
| `saas_chooch` | [Chooch: home page, read December 23, 2026](https://www.chooch.com/) | December 23, 2026 |
| `saas_lonewolf` | [Lone Wolf Technologies: home page, read December 23, 2026](https://www.lwolf.com/) | December 23, 2026 |
| `saas_launchmetrics` | [Launchmetrics: home page, read December 23, 2026](https://www.launchmetrics.com/) | December 23, 2026 |
| `saas_rfa` | [RFA (Richard Fleischman & Associates): home page, read December 23, 2026](https://www.rfa.com/) | December 23, 2026 |
| `saas_testlio` | [Testlio: home page, read December 23, 2026](https://testlio.com/) | December 23, 2026 |
| `saas_evio` | [Evio Pharmacy Solutions: home page, read December 23, 2026](https://www.evio.com/) | December 23, 2026 |
| `saas_pennfoster` | [Penn Foster: home page, read December 23, 2026](https://www.pennfoster.edu/) | December 23, 2026 |
| `saas_yipit` | [YipitData: home page, read December 23, 2026](https://www.yipitdata.com/) | December 23, 2026 |
| `saas_databento` | [Databento: pricing page (usage-based or subscription plans), read December 23, 2026](https://databento.com/pricing) (added in review, 2026-12-23) | no date on the page |
| `saas_torc` | [Torc Robotics: home page, read December 23, 2026](https://torc.ai/) | December 23, 2026 |
| `saas_sereact` | [Sereact: home page, read December 23, 2026](https://sereact.ai/) | December 23, 2026 |

### Public sector (50 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/public-sector.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `gov_ffx` | [Fairfax County: FY 2027 Adopted Budget Plan, Overview (PDF), adopted May 5, 2026](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf) | May 5, 2026 |
| `gov_ffx_job` | [Fairfax County: Statistical and Data Specialist II posting (26-01265), saved December 17, 2026](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii) | December 17, 2026 |
| `gov_ldnrev` | [Loudoun County: FY 2026 Proposed Budget, General Fund Revenue and Trends (PDF), early 2025](https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF) | 2025 |
| `gov_ldn27` | [Loudoun County: FY 2027 Adopted Budget (PDF), adopted April 7, 2026](https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document) | April 7, 2026 |
| `gov_ldnstory` | [Loudoun County: Data Centers, The Loudoun Story, no date shown](https://www.loudoun.gov/6408/Data-Centers-The-Loudoun-Story) | no date on the page |
| `gov_ldnpause` | [Loudoun County: News Flash on the board's pause of data center and substation applications, November 18, 2026](https://www.loudoun.gov/m/newsflash/Home/Detail/10993) | November 18, 2026 |
| `gov_ldn_job` | [Loudoun County: Data Analyst posting (Mental Health, Substance Abuse and Developmental Services), opened October 5, 2026](https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst) | October 5, 2026 |
| `gov_ldnit_job` | [Loudoun County: IT Technician posting (Parks, Recreation and Community Services), opened December 16, 2026](https://www.governmentjobs.com/careers/loudoun/jobs/5583384/it-technician) | December 16, 2026 |
| `gov_leidos` | [Leidos: third quarter 2026 results release (Form 8-K, Exhibit 99.1, on SEC EDGAR), November 3, 2026](https://www.sec.gov/Archives/edgar/data/1336920/000133692026000290/ldos100226q3pressreleaseex.htm) | November 3, 2026 |
| `gov_leidos10q` | [Leidos: Form 10-Q for the quarter ended October 2, 2026, with revenues by contract type in Note 2 (SEC EDGAR), November 3, 2026](https://www.sec.gov/Archives/edgar/data/1336920/000133692026000293/ldos-20261002.htm) | November 3, 2026 |
| `gov_leidos_job` | [Leidos: Growth Operations Analyst posting, December 16, 2026](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | December 16, 2026 |
| `gov_oddball` | [Oddball: home page, opened December 23, 2026](https://oddball.io/) | December 23, 2026 |
| `gov_oddball_job` | [Oddball: Integration Engineer posting (CMS team), updated December 4, 2026](https://job-boards.greenhouse.io/oddball/jobs/8213812003) | December 4, 2026 |
| `gov_onebrief` | [Onebrief: Media Center, items to November 24, 2026](https://www.onebrief.com/media-center) | November 24, 2026 |
| `gov_onebrief_job` | [Onebrief: Business Intelligence Analyst posting, December 17, 2026](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f) | December 17, 2026 |
| `gov_rcdz_np` | [Recidiviz: The Same Side of the Table, Why Recidiviz is a Nonprofit, July 9, 2026](https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit) | July 9, 2026 |
| `gov_rcdz26` | [Recidiviz: 2026, A Year of Milestones, December 17, 2026](https://www.recidiviz.org/updates/2026-a-year-of-milestones) | December 17, 2026 |
| `gov_rcdz_ai` | [Recidiviz: Why We Don't Use AI to Classify People in Prisons, November 2, 2026](https://www.recidiviz.org/updates/why-we-dont-use-ai-to-classify-people-in-prisons) | November 2, 2026 |
| `gov_rcdz_job` | [Recidiviz: Impact Analytics Data Analyst posting, saved December 18, 2026](https://job-boards.greenhouse.io/recidiviz/jobs/4713473006) | December 18, 2026 |
| `gov_ethic` | [Ethicrithm: home page, opened December 23, 2026](https://www.ethicrithm.com/) | December 23, 2026 |
| `gov_ethic_job` | [Ethicrithm: Foundry Deployment Strategist posting, December 22, 2026](https://ethicrithm.bamboohr.com/careers/44) | December 22, 2026 |
| `gov_af` | [American Forests: About Us, opened December 23, 2026](https://www.americanforests.org/about-us/) | December 23, 2026 |
| `gov_af990` | [American Forests: Form 990 for the year October 1, 2023 to September 30, 2024 (PDF, copy on Candid)](https://docs.candid.org/990/530/530196544/530196544_2024_202531929349300508_990.pdf) | year to September 30, 2024 |
| `gov_af_job` | [American Forests: Data Systems Administrator posting, December 21, 2026](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45) | December 21, 2026 |
| `gov_crfb26` | [Committee for a Responsible Federal Budget: Appropriations Watch, FY 2026, updated June 11, 2026](https://crfb.org/blogs/appropriations-watch-fy-2026) | June 11, 2026 |
| `gov_crfb27` | [Committee for a Responsible Federal Budget: Appropriations Watch, FY 2027, updated December 14, 2026](https://www.crfb.org/blogs/appropriations-watch-fy-2027) | December 14, 2026 |
| `gov_bjs` | [Bureau of Justice Statistics: Recidivism of Prisoners Released in 34 States in 2012, a 5-Year Follow-Up, July 29, 2021](https://bjs.ojp.gov/library/publications/recidivism-prisoners-released-34-states-2012-5-year-follow-period-2012-2017) | July 29, 2021 |
| `gov_bjs_pp` | [Bureau of Justice Statistics: Probation and Parole in the United States, 2024, April 29, 2026](https://bjs.ojp.gov/library/publications/probation-and-parole-united-states-2024) | April 29, 2026 |
| `gov_bjs_cc` | [Bureau of Justice Statistics: Community corrections (probation and parole), topic page, no date shown](https://bjs.ojp.gov/topics/corrections/community-corrections) | no date on the page |
| `gov_va2503` | [Code of Virginia: section 15.2-2503, the deadline for a county budget](https://law.lis.virginia.gov/vacode/title15.2/chapter25/section15.2-2503/) | no date on the page |
| `gov_foia` | [Code of Virginia: section 2.2-3704, records requests and charges under the Virginia Freedom of Information Act, last amended 2023](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/) | 2023 |
| `gov_vcdpa` | [Code of Virginia: section 59.1-576, scope and exemptions of the Consumer Data Protection Act](https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/) | no date on the page |
| `gov_eo22` | [Governor of Virginia: Executive Order 22, data center accountability and AI initiatives (PDF), September 18, 2026](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf) | September 18, 2026 |
| `gov_ada` | [Federal Register (govinfo): extension of compliance dates for the ADA Title II web and mobile accessibility rule, April 20, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm) | April 20, 2026 |
| `gov_cr26` | [FedRAMP: Propelling Change, FedRAMP Launches Consolidated Rules for 2026, June 25, 2026](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/) | June 25, 2026 |
| `gov_phase4` | [FedRAMP: The latest on FedRAMP 20x Phase 4, no date shown](https://www.fedramp.gov/20x/phase4/) | no date on the page |
| `gov_cjis` | [California Department of Justice: Information Bulletin 2026-ISRS-001 on CJIS Security Policy 6.1 (PDF), July 24, 2026](https://oag.ca.gov/system/files/media/2026-isrs-001.pdf) | July 24, 2026 |
| `gov_m2521` | [OMB: Memorandum M-25-21, Accelerating Federal Use of AI through Innovation, Governance and Public Trust (PDF), April 3, 2025](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf) | April 3, 2025 |
| `gov_far16` | [Acquisition.gov: Revolutionary FAR Overhaul, Part 16, Types of Contracts, with Executive Order 14402 of April 30, 2026](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16) | April 30, 2026 |
| `gov_gsa` | [GSA: GSA Expands OneGov AI Offerings with Discounted, Consumption-Based Access to OpenAI's ChatGPT, September 10, 2026](https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026) | September 10, 2026 |
| `gov_bop` | [Federal Bureau of Prisons: First Step Act, no date shown](https://www.bop.gov/inmates/fsa/) | no date on the page |
| `gov_hr1520` | [Senate Appropriations Committee: section-by-section summary of the continuing resolution through March 19, 2027 (PDF), December 2026](https://www.appropriations.senate.gov/imo/media/doc/further_continuing_appropriations_act_2027_section_by_section.pdf) | December 2026 |
| `gov_crs_cr` | [Congressional Research Service: Continuing Resolutions, Overview of Components and Practices (R46595, copy on EveryCRSReport), March 27, 2025](https://www.everycrsreport.com/files/2025-03-27_R46595_a87c245d29ebbdcae251ab0d5a9708d2748f28fd.html) | March 27, 2025 |
| `gov_crs_shut` | [Congressional Research Service: Government Shutdowns and Executive Branch Operations, Frequently Asked Questions (R47693, PDF copy on EveryCRSReport), January 15, 2026](https://www.everycrsreport.com/files/2026-01-15_R47693_336145b4dd3f1f4523107f43c6c33c13aeaaa294.pdf) | January 15, 2026 |
| `gov_crs_cmmc` | [Congressional Research Service: CMMC Assessment Grants for Small Businesses, FY2027 NDAA Proposals (Insight IN12766, copy on EveryCRSReport), December 18, 2026](https://www.everycrsreport.com/reports/IN12766.html) | December 18, 2026 |
| `gov_fdrclass` | [FedRAMP: Marketplace designations, the certification classes A to D, no date shown](https://www.fedramp.gov/brand/fedramp-marketplace/marketplace-designations/) | no date on the page |
| `gov_vawa` | [34 U.S.C. 12291(b)(2): the confidentiality rule for Violence Against Women Act grantees (Cornell Legal Information Institute)](https://www.law.cornell.edu/uscode/text/34/12291) | no date on the page |
| `gov_hunton` | [Hunton Andrews Kurth: CMMC Phase 2 Remains Paused, What's Next, November 10, 2026](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next) | November 10, 2026 |
| `gov_fox5` | [FOX 5 DC: DOGE's official July 4 expiration date leaves a lasting legacy, July 5, 2026](https://www.fox5dc.com/news/doge-july-4-expiration) | July 5, 2026 |
| `gov_onebrief_d` | [SiliconANGLE: report on Onebrief's $200 million Series D and its purchase of Battle Road Digital, January 13, 2026](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital) | January 13, 2026 |

### Security and identity (48 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/security-identity.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `sec_hunton` | [Hunton Andrews Kurth: CMMC Phase 2 Remains Paused, What's Next, November 10, 2026](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next) | November 10, 2026 |
| `sec_ping_job` | [Ping Identity: Customer Success Manager posting, November 9, 2026](https://job-boards.greenhouse.io/pingidentity/jobs/8912619002) | November 9, 2026 |
| `sec_armor_job` | [ArmorCode: Forward Deployed Engineer (US) posting, November 30, 2026](https://job-boards.greenhouse.io/armorcode/jobs/5312352007) | November 30, 2026 |
| `sec_cg_job` | [Chainguard: Technical Support Engineer, AMER East posting, saved December 18, 2026](https://job-boards.greenhouse.io/chainguard/jobs/4728655006) | December 18, 2026 |
| `sec_tevora` | [Tevora: home page, opened December 23, 2026](https://www.tevora.com/) | December 23, 2026 |
| `sec_tevora_job` | [Tevora: Project Manager posting, open December 22, 2026](https://jobs.lever.co/tevora/da5652da-afe8-4e3e-8a96-690a31dfe134) | December 22, 2026 |
| `sec_vrsn` | [Verisign: third quarter 2026 results release, filed with the SEC on Form 8-K, October 22, 2026](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000038/q32026earningsrelease.htm) | October 22, 2026 |
| `sec_vrsn_q1` | [Verisign: first quarter 2026 results release, filed with the SEC on Form 8-K, April 23, 2026](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000019/q12026earningsrelease.htm) | April 23, 2026 |
| `sec_vrsn_net` | [Verisign: Form 8-K on the .net registry price, August 27, 2026](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000030/vrsn-20260827.htm) | August 27, 2026 |
| `sec_vrsn_job` | [Verisign: Site Reliability Engineer, AI Platform posting, saved December 18, 2026](https://job-boards.greenhouse.io/verisign/jobs/8010830003) | December 18, 2026 |
| `sec_exiger_job` | [Exiger: Technical Account Manager posting, December 21, 2026](https://www.exiger.com/careers/?gh_jid=6303893004) | December 21, 2026 |
| `sec_alarm` | [Alarm.com: Form 8-K Exhibit 99.1, Alarm.com Reports Third Quarter 2026 Results, November 5, 2026](https://www.sec.gov/Archives/edgar/data/0001459200/000145920026000018/ex991earningsreleaseseptem.htm) | November 5, 2026 |
| `sec_alarm_10k` | [Alarm.com: Form 10-K for 2025, filed February 19, 2026](https://www.sec.gov/Archives/edgar/data/1459200/000145920026000005/alrm-20251231.htm) | February 19, 2026 |
| `sec_alarm_pm_job` | [Alarm.com: Program Manager, Corporate IT posting, December 9, 2026](https://job-boards.greenhouse.io/alarmcom/jobs/8967031002) | December 9, 2026 |
| `sec_alarm_devops_job` | [Alarm.com: DevOps Engineer posting, December 2, 2026](https://job-boards.greenhouse.io/alarmcom/jobs/8936184002) | December 2, 2026 |
| `sec_evolv` | [Evolv Technologies: Form 10-K for fiscal 2025, filed in 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000012/evlv-20251231.htm) | 2026 |
| `sec_evolv_q3` | [Evolv Technologies: Form 10-Q for the third quarter of 2026, note on commitments and contingencies, filed November 10, 2026](https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/R19.htm) | November 10, 2026 |
| `sec_evolv_job` | [Evolv Technology: Customer Success Manager, Sports and Entertainment posting, December 18, 2026](https://apply.workable.com/evolv-technology/j/761ECA3985) | December 18, 2026 |
| `sec_fedramp15` | [FedRAMP: FedRAMP at 15, Same Mission, Brighter Path, December 9, 2026](https://www.fedramp.gov/2026-12-09-fedramp-at-15/) | December 9, 2026 |
| `sec_kev` | [CISA: Known Exploited Vulnerabilities Catalog, live page, 1,867 entries, newest added December 23, 2026](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | December 23, 2026 |
| `sec_bod` | [CISA: Binding Operational Directive 26-04, Prioritizing Security Updates Based on Risk, June 10, 2026](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) | June 10, 2026 |
| `sec_pledge` | [CISA: Secure by Design Pledge, no date shown](https://www.cisa.gov/securebydesign/pledge) | no date on the page |
| `sec_nvd` | [NIST: NIST updates NVD operations to address record CVE growth, April 15, 2026, updated April 17, 2026](https://www.nist.gov/news-events/news/2026/04/nist-updates-nvd-operations-address-record-cve-growth) | April 15, 2026 |
| `sec_drift` | [Google Threat Intelligence: Widespread Data Theft Targets Salesforce Instances via Salesloft Drift, August 26, 2025, updated August 28, 2025](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) | August 26, 2025 |
| `sec_rf` | [Recorded Future: AI Is Both Target and Tool for Threat Actors, no date shown, covering July 31, 2025 to July 31, 2026](https://www.recordedfuture.com/research/ai-cyber-threat-trends-2026) | no date on the page |
| `sec_dnw` | [Domain Name Wire: Verisign sets another registration record, .web sunrise in December, October 22, 2026](https://domainnamewire.com/2026/10/22/verisign-sets-another-registration-record-web-sunrise-in-december/) | October 22, 2026 |
| `sec_pymnts` | [PYMNTS: article on Thoma Bravo buying Ping Identity, August 4, 2022](https://www.pymnts.com/?p=1368726) | August 4, 2022 |
| `sec_forgerock` | [ForgeRock: Form 8-K Exhibit 99.1, Thoma Bravo completes its purchase of ForgeRock and combines it into Ping Identity, August 23, 2023](https://www.sec.gov/Archives/edgar/data/1543916/000114036123040969/brhc20057813_ex99-1.htm) | August 23, 2023 |
| `sec_cso` | [CSO Online: report on the renegotiated CVE contract, March 9, 2026](https://www.csoonline.com/article/4142600/) | March 9, 2026 |
| `sec_recap` | [ChannelInsider: 2026 cybersecurity M&A recap, November 24, 2026](https://www.channelinsider.com/channel-business/mergers-and-acquisitions/news-2026-cybersecurity-acquisitions-recap/) | November 24, 2026 |
| `sec_panw` | [Palo Alto Networks: release on completing its CyberArk purchase, filed with the SEC on Form 8-K, February 11, 2026](https://www.sec.gov/Archives/edgar/data/1327567/000119312526045600/d40626dex991.htm) | February 11, 2026 |
| `sec_panw_deal` | [Palo Alto Networks: Palo Alto Networks Announces Agreement to Acquire CyberArk, the Identity Security Leader, July 30, 2025](https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-announces-agreement-to-acquire-cyberark--the-identity-security-leader) | July 30, 2025 |
| `sec_wiz` | [Google Cloud: Welcoming Wiz to Google Cloud, Redefining security for the AI era, March 11, 2026](https://cloud.google.com/blog/products/identity-security/google-completes-acquisition-of-wiz) | March 11, 2026 |
| `sec_wiz_tc` | [TechCrunch: Google completes $32B acquisition of Wiz, March 11, 2026](https://techcrunch.com/2026/03/11/google-completes-32b-acquisition-of-wiz/) | March 11, 2026 |
| `sec_sbom` | [CISA: CISA, U.S. Government and International Partners Release Updated Minimum Elements for a Software Bill of Materials, July 29, 2026](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/422a7eb) | July 29, 2026 |
| `sec_iso` | [Irish National Accreditation Board: Transition Requirements for ISO/IEC 27001:2022 (NF38, PDF), March 2023](https://www.inab.ie/inab-documents/notifications/transition-requirements-for-iso-27001-2022.pdf) | March 2023 |
| `sec_fedramp_rules` | [FedRAMP: Propelling Change, FedRAMP Launches Consolidated Rules for 2026, June 25, 2026](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/) | June 25, 2026 |
| `sec_epss` | [FIRST: Exploit Prediction Scoring System (EPSS), no date shown](https://www.first.org/epss/) | no date on the page |
| `sec_vex` | [CISA: Minimum Requirements for Vulnerability Exploitability eXchange (VEX) (PDF), April 2023](https://cisa.gov/sites/default/files/2023-04/minimum-requirements-for-vex-508c.pdf) | April 2023 |
| `sec_redhat` | [Red Hat: A quickstart guide on vulnerability scanners, how they work and why they differ, September 18, 2023](https://www.redhat.com/en/blog/a-quickstart-guide-on-vulnerability-scanners-how-they-work-and-why-they-differ) | September 18, 2023 |
| `sec_crfb` | [Committee for a Responsible Federal Budget: Appropriations Watch, FY 2027, updated December 14, 2026](https://www.crfb.org/blogs/appropriations-watch-fy-2027) | December 14, 2026 |
| `sec_keeper` | [Keeper Security: About page, no date shown](https://keepersecurity.com/about) | no date on the page |
| `sec_zero` | [Zero Networks: Network segmentation page, no date shown](https://zeronetworks.com/platform/network-segmentation) | no date on the page |
| `sec_shift5` | [Shift5: Platform page, no date shown](https://shift5.io/platform) | no date on the page |
| `sec_wht` | [webhosting.today: Verisign record 13.1 million new .com and .net names as growth speeds up, October 23, 2026](https://webhosting.today/2026/10/23/verisign-record-13-1-million-new-com-and-net-names-as-growth-speeds-up/) | October 23, 2026 |
| `sec_cisa15_hunton` | [Hunton Andrews Kurth: House continuing resolution would extend CISA 2015 through March 2027 as NDAA proposes 10-year reauthorization, December 11, 2026](https://www.hunton.com/privacy-and-cybersecurity-law-blog/house-continuing-resolution-would-extend-cisa-2015-through-march-2027-as-ndaa-proposes-10-year-reauthorization) | December 11, 2026 |
| `sec_ermer` | [Ermer and Suter: Cybersecurity Saturday 288, December 19, 2026](https://www.ermersuter.com/2026/12/19/cybersecurity-saturday-288/) | December 19, 2026 |
| `sec_securecom` | [Secure.com: CISA KEV withdraws two PingIDM flaws after 13 days, keep the fix anyway, December 21, 2026](https://secure.com/news/cisa-kev-pingidm-cve-2026-80325-cve-2026-80326) | December 21, 2026 |

### Ad tech (58 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/adtech.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `ad_openx_job` | [OpenX: Support Engineer II posting, saved December 18, 2026](https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4) | December 18, 2026 |
| `ad_freestar_job` | [Freestar: Data Support Engineer posting, saved December 18, 2026](https://freestar.io/careers/?gh_jid=8989841002) | December 18, 2026 |
| `ad_confiant_job` | [Confiant: Support Engineer posting, posted December 21, 2026](https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b) | December 21, 2026 |
| `ad_freewheel_job` | [Comcast: Data Engineer 2, Reston, FreeWheel posting, job record start December 14, 2026](https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1) | December 14, 2026 |
| `ad_productsup_job` | [Productsup: Delivery Consultant posting, posted December 22, 2026](https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f) | December 22, 2026 |
| `ad_boldorange_job` | [Bold Orange: Snowflake Data Engineer posting, fetched December 22, 2026](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c) | December 22, 2026 |
| `ad_baublebar_job` | [BaubleBar: Analytics Engineer posting, posted October 20, 2026](https://boards.greenhouse.io/baublebar/jobs/8303479) | October 20, 2026 |
| `ad_freestar_home` | [Freestar: Home page, no date shown, read December 23, 2026](https://freestar.com/) | December 23, 2026 |
| `ad_maq` | [Confiant: MAQ Index 2026, covering 2025, read December 23, 2026](https://confiant.com/maqindex) | December 23, 2026 |
| `ad_stagwell` | [Stagwell: Form 10-Q for the quarter ended September 30, 2026 (SEC), filed October 29, 2026](https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm) | October 29, 2026 |
| `ad_productsup_ai` | [Productsup: Productsup launches AI channels, March 22, 2026](https://www.productsup.com/media/productsup-launches-AI-channels-to-power-product-discovery-in-AI/) | March 22, 2026 |
| `ad_productsup_enrich` | [Productsup: Productsup AI Enrich, May 21, 2026](https://www.productsup.com/media/productsup-ai-enrich-news-page/) | May 21, 2026 |
| `ad_iab` | [IAB: Digital Ad Revenue Climbs to Nearly $300B as IAB Celebrates 30 Year Anniversary, April 16, 2026](https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/) | April 16, 2026 |
| `ad_ias` | [IAS: IAS's 21st Media Quality Report, July 9, 2026](https://integralads.com/news/ias-21st-media-quality-report/) | July 9, 2026 |
| `ad_ttd` | [The Trade Desk: The Trade Desk Reports Third Quarter 2026 Financial Results, November 9, 2026](https://www.thetradedesk.com/press-room/the-trade-desk-reports-third-quarter-2026-financial-results) | November 9, 2026 |
| `ad_google_safety` | [Google: 2025 Ads Safety Report, April 16, 2026](https://blog.google/products/ads-commerce/2025-ads-safety-report/) | April 16, 2026 |
| `ad_mstate` | [MultiState: Twenty-four states now have comprehensive consumer privacy laws, October 28, 2026](https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws) | October 28, 2026 |
| `ad_mstate_feb` | [MultiState: All of the comprehensive privacy laws that take effect in 2026, February 4, 2026](https://multistate.us/insider/2026/2/4/all-of-the-comprehensive-privacy-laws-that-take-effect-in-2026) | February 4, 2026 |
| `ad_tag` | [TAG on PR Newswire: US ad industry extends success in fight against fraud with fourth straight year of sub-1% IVT in TAG Certified Channels, October 29, 2024](https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html) | October 29, 2024 |
| `ad_digiday` | [Digiday: Ad tech briefing, CTV ad costs rose nearly 20% in Q3 after adjusting for quality, December 1, 2026](https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/) | December 1, 2026 |
| `ad_digiday_amazon` | [Digiday: Amazon's ads near $20 billion in Q3 as it bets on agentic AI to fuel further growth, October 30, 2026](https://digiday.com/media/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/) | October 30, 2026 |
| `ad_ppc_ttd` | [PPC Land: Trade Desk beat Q1 estimates, Wall Street downgraded it anyway, May 10, 2026](https://ppc.land/trade-desk-beat-q1-estimates-wall-street-downgraded-it-anyway/) | May 10, 2026 |
| `ad_ppc_openx` | [PPC Land: Robert Horler becomes OpenX's third CEO since January, November 2, 2026](https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/) | November 2, 2026 |
| `ad_itbrief` | [IT Brief Australia: OpenX rebrands as the Intelligent SSP to cut ad complexity, April 15, 2026](https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity) | April 15, 2026 |
| `ad_ppc_comcast` | [PPC Land: Comcast exits NBCUniversal and Sky in 12-month tax-free spin, June 29, 2026](https://ppc.land/comcast-exits-nbcuniversal-and-sky-in-12-month-tax-free-spin/) | June 29, 2026 |
| `ad_adx_roundup` | [AdExchanger: Daily News Roundup, October 27, 2026](https://adexchanger.com/daily-news-roundup/tuesday-27102026) | October 27, 2026 |
| `ad_reuters` | [The Star (Reuters): Google to appeal against part of US court's decision in monopoly case, April 18, 2025](https://www.thestar.com.my/tech/tech-news/2025/04/18/google-to-appeal-against-part-of-us-court039s-decision-in-monopoly-case) | April 18, 2025 |
| `ad_techcrunch` | [TechCrunch: Google spared from ad business breakup, but judge orders changes to how it operates, September 2, 2026](https://techcrunch.com/2026/09/02/google-spared-from-ad-business-breakup-but-judge-orders-changes-to-how-it-operates/) | September 2, 2026 |
| `ad_adx_remedy` | [AdExchanger: The Court Just Unsealed Judge Brinkema's Remedies Decision In The Google Ad Tech Antitrust Case, September 16, 2026](https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/) | September 16, 2026 |
| `ad_eufine` | [Euronews: EU Commission hits Google with hefty €2.95 billion fine, September 5, 2025](https://www.euronews.com/2025/09/05/eu-commission-hits-google-with-hefty-295-billion-fine) | September 5, 2025 |
| `ad_chartbeat` | [Android Headlines: Google search publisher traffic declines 40 percent, on Chartbeat data, October 1, 2026](https://androidheadlines.com/2026/10/google-search-publisher-traffic-declines-40-percent.html) | October 1, 2026 |
| `ad_privsandbox` | [Google Privacy Sandbox blog: Update on Plans for Privacy Sandbox Technologies, October 17, 2025](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) | October 17, 2025 |
| `ad_ps_apr25` | [Google Privacy Sandbox blog: Next steps for Privacy Sandbox and tracking protections in Chrome, April 22, 2025](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) | April 22, 2025 |
| `ad_gpp` | [TV Technology: IAB Tech Lab Expands Global Privacy Frameworks With GPP Updates and DDRF V2 Release, October 23, 2025](https://www.tvtechnology.com/news/iab-tech-lab-expands-global-privacy-frameworks-with-gpp-updates-and-ddrf-v2-release) | October 23, 2025 |
| `ad_foley` | [Foley: Updated CCPA Regulations Approved by California Office of Administrative Law, September 23, 2025](https://www.foley.com/insights/publications/2025/09/updated-ccpa-regulations-approved-by-california-office-of-administrative-law/) | September 23, 2025 |
| `ad_benesch` | [Benesch: The privacy patchwork grows, Alabama, Louisiana, Oklahoma and Vermont join the compliance landscape, October 12, 2026](https://www.beneschlaw.com/insight/the-privacy-patchwork-grows-alabama-louisiana-oklahoma-and-vermont-join-the-compliance-landscape/) | October 12, 2026 |
| `ad_schain` | [PPC Land: Ad buyers face longer supply chains under IAB Tech Lab's schain 1.1, November 19, 2026](https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/) | November 19, 2026 |
| `ad_ftc` | [FTC: FTC, States Sue Amazon Over Secret Ad Surcharge Scheme, August 31, 2026](https://ftc.gov/news-events/news/press-releases/2026/08/ftc-states-sue-amazon-over-secret-ad-surcharge-scheme) | August 31, 2026 |
| `ad_doj` | [US Department of Justice: Department of Justice Again Wins Substantial Relief Against Google, September 16, 2026](https://www.justice.gov/opa/pr/department-justice-again-wins-substantial-relief-against-google) | September 16, 2026 |
| `ad_mrc` | [Media Rating Council: Home page, news items to October 16, 2026, read December 23, 2026](https://mediaratingcouncil.org/) | December 23, 2026 |
| `ad_gpc` | [Global Privacy Control: Home page, no date shown, read December 23, 2026](https://globalprivacycontrol.org/) | December 23, 2026 |
| `ad_tcf23` | [IAB Europe: All you need to know about the transition to TCF v2.3, December 15, 2025](https://iabeurope.eu/all-you-need-to-know-about-the-transition-to-tcf-v2-3/) | December 15, 2025 |
| `ad_tcf24` | [IAB Europe: TCF Policies v5.0.b and Specifications v2.4, confirmation of the timeline (letter), July 16, 2026](https://iabeurope.eu/wp-content/uploads/TCF_V-CMP_comms_TCFpoliciesV5.0.bAndSpecificationsV2.4ConfirmationOf-theTimeline_160726_IABEurope.pdf) | July 16, 2026 |
| `ad_coppa` | [Federal Register (govinfo.gov copy): Children's Online Privacy Protection Rule, final rule, April 22, 2025](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm) | April 22, 2025 |
| `ad_viewability` | [Google Ad Manager Help: Overview of Viewability and Active View, no date shown, read December 23, 2026](https://support.google.com/admanager/answer/4524488) | December 23, 2026 |
| `ad_gmc` | [Google Merchant Center Help: Product data specification, no date shown, read December 23, 2026](https://support.google.com/merchants/answer/7052112) | December 23, 2026 |
| `ad_doj_2025` | [US Department of Justice: Department of Justice Prevails in Landmark Antitrust Case Against Google, April 17, 2025](https://www.justice.gov/opa/pr/department-justice-prevails-landmark-antitrust-case-against-google) | April 17, 2025 |
| `ad_cppa_ab566` | [California Privacy Protection Agency: Governor Signs Groundbreaking Privacy Bill Making It Easier for Californians to Protect Their Personal Data, October 8, 2025](https://cppa.ca.gov/announcements/2025/20251008_2.html) | October 8, 2025 |
| `ad_ortb_release` | [IAB Tech Lab on GitHub: OpenRTB v2.6-202611 release notes, November 18, 2026](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/releases/tag/2.6-202611) | November 18, 2026 |
| `ad_goog10q` | [Alphabet: Form 10-Q for the quarter ended September 30, 2026 (SEC), filed October 29, 2026](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm) | October 29, 2026 |
| `ad_amzn_q3` | [Amazon: Amazon.com Announces Third Quarter Results, October 29, 2026](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx) | October 29, 2026 |
| `ad_fiducia` | [Fiducia (ANA benchmark partner): Always-On Measurement Separates the Leaders: ANA Q3 2026 Benchmark Shows Performance Gap Widening to 23.6 Points, November 19, 2026](https://www.fiducia.eco/post/always-on-measurement-separates-the-leaders-ana-q3-2026-benchmark-shows-performance-gap-widening-to) | November 19, 2026 |
| `ad_isba` | [ISBA and PwC: Programmatic supply chain transparency study II, summary, January 18, 2023](https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20(summary)-%2018%20January%202023.pdf) | January 18, 2023 |
| `ad_comcast` | [NBCUniversal: Comcast Announces Plans to Separate Media and Technology Businesses into Two Leading Public Companies, June 29, 2026](https://nbcuniversal.com/article/comcast-announces-plans-separate-media-and-technology-businesses-two-leading-public-companies) | June 29, 2026 |
| `ad_openx_ceo` | [OpenX: OpenX Appoints Robert Horler as Chief Executive Officer to Lead The Intelligent SSP's Next Phase of Growth, November 2, 2026](https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/) | November 2, 2026 |
| `ad_launchmetrics` | [Launchmetrics: Home page, no date shown, read December 23, 2026](https://www.launchmetrics.com/) | December 23, 2026 |
| `ad_launchmetrics_miv` | [Launchmetrics: What is MIV, edited June 9, 2026](https://www.launchmetrics.com/resources/blog/what-is-miv) | June 9, 2026 |
| `ad_adx_judgment` | [AdExchanger: Google And The DOJ Filed Their Proposed Final Judgments In The Ad Tech Case, October 5, 2026](https://www.adexchanger.com/publishers/google-and-the-doj-filed-their-proposed-final-judgments-in-the-ad-tech-case-heres-what-theyre-still-arguing-about/) | October 5, 2026 |

### Construction and engineering (83 sources)

Every source was opened on 2026-12-23 unless its title says otherwise. "No date on the page" means the page shows none. The research note `research_notes/Industry knowledge for interviews/construction.md` gives what each source supports.

| Key | Source | Date |
|---|---|---|
| `build_census` | [US Census Bureau: Value of private construction put in place, seasonally adjusted annual rate (October 2026 data), released 2026-12-01](https://www.census.gov/construction/c30/pdf/privsa.pdf) | 2026-12-01 |
| `build_census_all` | [US Census Bureau: Construction spending, current release, 2026-12-01](https://www.census.gov/construction/c30/current/index.html) | 2026-12-01 |
| `build_bls_rates` | [US Bureau of Labor Statistics: Incidence rates of nonfatal occupational injuries and illnesses by industry and case type, 2024 data](https://www.bls.gov/web/osh/table-1-industry-rates-national.htm) | 2024 |
| `build_bls_calc` | [US Bureau of Labor Statistics: How to compute nonfatal incidence rates, undated](https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm) | undated |
| `build_bls_elec` | [US Bureau of Labor Statistics: Occupational Outlook Handbook, Electricians, modified 2026-11-30](https://www.bls.gov/ooh/construction-and-extraction/electricians.htm) | 2026-11-30 |
| `build_scotus` | [Supreme Court of the United States: Learning Resources, Inc. v. Trump, No. 24-1287, decided 2026-02-20](https://www.supremecourt.gov/opinions/slipopinion/25) | 2026-02-20 |
| `build_loudoun` | [Loudoun County: Data center standards and locations, undated](https://www.loudoun.gov/datacenterstandards) | undated |
| `build_dg` | [Court of Appeals of Virginia: opinion on the Prince William Digital Gateway rezonings, 2026-03-31](https://www.vacourts.gov/opinions/opncavwp/1584254.pdf) | 2026-03-31 |
| `build_scva` | [Supreme Court of Virginia: Retail Energy Advancement League v. State Corporation Commission, No. 260277, 2026-12-23](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf) | 2026-12-23 |
| `build_va_gov` | [Office of the Governor of Virginia: M.C. Dean expansion in Caroline County, 2026-10-13](https://www.governor.virginia.gov/newsroom/news-releases/2026/october-releases/name-1124740-en.html) | 2026-10-13 |
| `build_noaa` | [NOAA: FY2027 Congressional Justification, April 2026](https://noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf) | April 2026 |
| `build_far36` | [Acquisition.gov: FAR Overhaul, Part 36, construction and architect-engineer contracts, updated 2026-07-28](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36) | 2026-07-28 |
| `build_omb` | [The White House, Office of Management and Budget: formal publication of the FAR overhaul's regulatory changes, 2026-06-25](https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/) | 2026-06-25 |
| `build_dfars` | [Acquisition.gov: DFARS Part 234, section 234.201 on earned value management systems, change effective 2026-05-07](https://www.acquisition.gov/dfars/part-234-major-system-acquisition) | 2026-05-07 |
| `build_dol` | [US Department of Labor, Wage and Hour Division: Davis-Bacon and Related Acts, undated](https://www.dol.gov/agencies/whd/government-contracts/construction) | undated |
| `build_epa` | [US EPA: Build America, Buy America Act overview, updated 2026-06-04](https://www.epa.gov/baba/build-america-buy-america-baba-act-overview) | 2026-06-04 |
| `build_heat_agenda` | [Reginfo.gov: RIN 1218-AD39, the OSHA heat rule in the regulatory agenda labeled 2026](https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1218-AD39) | 2026 |
| `build_aace` | [AACE International: list of current recommended practices, live list](https://www.pathlms.com/aace/courses/2928) | no date on the page |
| `build_holder_dc` | [Holder Construction: Data and Telecom, undated](https://www.holderconstruction.com/data-telecom) | undated |
| `build_holder_pce` | [Holder Construction: Project Controls Engineer posting, Manassas, updated 2026-12-02](https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009) | 2026-12-02 |
| `build_holder_sched` | [Holder Construction: Construction Scheduler posting, Herndon, updated 2026-12-02](https://job-boards.greenhouse.io/holderconstruction/jobs/4182958009) | 2026-12-02 |
| `build_mcd_sched` | [M.C. Dean: Scheduler posting, Ashburn, posted 2026-11-04](https://mcdean.dejobs.org/ashburn-va/scheduler-ashburn-va/F4D6D4B8FD0F4E33B312596E0C4677F5/job/) | 2026-11-04 |
| `build_mcd_ps2` | [M.C. Dean: Project Scheduler 2 posting, Tysons, posted 2026-11-07](https://mcdean.dejobs.org/tysons-va/project-scheduler-2-tysons-va/0052C2E1426149A09120784ADFF027F1/job/) | 2026-11-07 |
| `build_mcd_pce` | [M.C. Dean: Project Controls Engineer 2 posting, Aldie, posted 2026-06-25](https://mcdean.dejobs.org/aldie-va/project-controls-engineer-2/F52ABED5B88D435391D07D21DC55C83D/job/) | 2026-06-25 |
| `build_mcd_proc` | [M.C. Dean: Procurement Agent 2 posting, Tysons, posted 2026-12-16](https://mcdean.dejobs.org/tysons-va/procurement-agent-2/7B5F0338F43D4F2BB05426C9F86EF0AA/job/) | 2026-12-16 |
| `build_mcd_qts` | [M.C. Dean: Celebrating modular power milestones with QTS, undated (about October 2026)](https://www.mcdean.com/celebrating-modular-power-milestones-with-qts/) | October 2026 |
| `build_mcd_news` | [M.C. Dean: News library, as of December 2026](https://www.mcdean.com/news-events/news-library/) | December 2026 |
| `build_mcd_bells` | [M.C. Dean: Majority acquisition of Bells Power Group, 2026-01-15](https://www.mcdean.com/m-c-dean-announces-strategic-majority-acquisition-of-bells-power-group/) | 2026-01-15 |
| `build_woolpert_rank` | [Woolpert: Woolpert ranks No. 36 on ENR Top 500 Design Firms list, 2026-04-23](https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/) | 2026-04-23 |
| `build_woolpert_bg` | [Woolpert: Woolpert acquires B-Global Tech, 2026-11-17](https://woolpert.com/news/woolpert-acquires-b-global-tech/) | 2026-11-17 |
| `build_woolpert_noaa` | [Woolpert: Selected by NOAA for a hydrographic survey contract, 2025-01-14](https://woolpert.com/news/woolpert-selected-by-noaa-for-hydrographic-survey-idiq-contract-supporting-safety-of-navigation/) | 2025-01-14 |
| `build_woolpert_job` | [Woolpert: Business Intelligence Developer posting, first published 2026-12-17](https://job-boards.greenhouse.io/woolpert/jobs/4541376009) | 2026-12-17 |
| `build_hilton_10k` | [Hilton Worldwide Holdings: Form 10-K for 2025, filed 2026-02-11](https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/hlt-20251231.htm) | 2026-02-11 |
| `build_hilton_job` | [Hilton: Associate, Global Capital Projects posting, posted 2026-12-22](https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/235031) | 2026-12-22 |
| `build_nyu` | [NYU Stern, Aswath Damodaran: Operating and net margins by sector (US), January 2026](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html) | January 2026 |
| `build_abc_backlog` | [Associated Builders and Contractors: Construction Backlog Indicator rebounds in November, 2026-12-15](https://www.abc.org/News-Media/News-Releases/abcs-construction-backlog-indicator-rebounds-in-november-confidence-slips) | 2026-12-15 |
| `build_abc_prices` | [Associated Builders and Contractors: Construction materials prices in November, 2026-12-15](https://www.abc.org/News-Media/News-Releases/abc-fuel-prices-drive-construction-materials-prices-down-in-november) | 2026-12-15 |
| `build_abc_2025` | [Associated Builders and Contractors: Tariffs drive construction materials prices up 2.8% in 2025, 2026-01-30](https://www.abc.org/News-Media/News-Releases/abc-tariffs-drive-construction-materials-prices-up-28-in-2025) | 2026-01-30 |
| `build_abc_labor` | [Associated Builders and Contractors: Construction industry must attract 349,000 workers in 2026, 2026-01-15](https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-349000-workers-in-2026-despite-macroeconomic-headwinds) | 2026-01-15 |
| `build_abc_labor25` | [Associated Builders and Contractors: Construction industry must attract 439,000 workers in 2025, 2025-01-24](https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-439000-workers-in-2025) | 2025-01-24 |
| `build_agc_outlook` | [Associated General Contractors of America and Sage: 2026 construction outlook survey, 2026-01-08](https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about) | 2026-01-08 |
| `build_agc_work` | [Associated General Contractors of America and NCCER: 2026 Workforce Survey Analysis, survey of July and August 2026, released 2026-09-03](https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf) | 2026-09-03 (review 2026-12-23: the 81% electrician figure and the non-data-center wording of the 55% figure are in this PDF, not in the press release that was linked before) |
| `build_agc_cancel` | [Associated General Contractors of America: Input costs climb 8.9% from August 2025 to August 2026, with a member survey, 2026-09-10](https://www.agc.org/news/2026/09/10/construction-input-costs-climb-89-between-august-2025-and-august-2026-association-survey-finds-war) | 2026-09-10 |
| `build_agc_prices` | [Associated General Contractors of America: Construction input costs rise 11.5% from November 2025 to November 2026, 2026-12-15](https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel) | 2026-12-15 |
| `build_agc_metro` | [Associated General Contractors of America: Construction employment expands in 53 percent of metro areas, 2026-12-22](https://www.agc.org/news/2026/12/22/construction-employment-expands-53-percent-metro-areas-between-november-2025-last-month-association) | 2026-12-22 |
| `build_cbre` | [CBRE: North America Data Center Trends H1 2026, 2026-08-27](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026) | 2026-08-27 |
| `build_deloitte` | [Deloitte: 2027 Engineering and Construction Industry Outlook, 2026-11-17](https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html) | 2026-11-17 |
| `build_crefc` | [CRE Finance Council: Data Centers E-Primer, February 2026](https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf) | February 2026 |
| `build_woodmac` | [Wood Mackenzie: Supply shortages give rise to high power transformer lead times, 2024-04-02](https://www.woodmac.com/news/opinion/supply-shortages-and-an-inflexible-market-give-rise-to-high-power-transformer-lead-times/) | 2024-04-02 |
| `build_lci` | [Lean Construction Institute: Last Planner System, undated](https://leanconstruction.org/lean-topics/last-planner-system/) | undated |
| `build_dbia` | [Design-Build Institute of America: What is design-build, undated](https://dbia.org/what-is-design-build/) | undated |
| `build_enr400` | [ENR: 2026 Top 400 Contractors, preview, issue of about 2026-05-25](https://www.enr.com/toplists/2026-Top-400-Contractors-1-preview) | 2026-05-25 |
| `build_forbes` | [Forbes: Holder Construction company profile, updated 2026-11-18](https://www.forbes.com/companies/holder-construction/) | 2026-11-18 |
| `build_eenews` | [E&E News: Data center construction delays grow, 2026-02-24](https://www.eenews.net/articles/data-center-construction-delays-grow-report/) | 2026-02-24 |
| `build_procore` | [Procore: Procore AI product page, undated (copyright 2026)](https://www.procore.com/helix) | 2026 |
| `build_nplan` | [nPlan: home page, undated](https://www.nplan.io/) | undated |
| `build_wiki_tariffs` | [Wikipedia (secondary): Tariffs in the second Trump administration, live article](https://en.wikipedia.org/wiki/Tariffs_in_the_second_Trump_administration) | no date on the page |
| `build_wiki_gmp` | [Wikipedia (secondary): Guaranteed maximum price, live article](https://en.wikipedia.org/wiki/Guaranteed_maximum_price) | no date on the page |
| `build_wiki_cm` | [Wikipedia (secondary): Construction management, reached from "Construction manager at risk", live article](https://en.wikipedia.org/wiki/Construction_manager_at_risk) | no date on the page |
| `build_wiki_ccpm` | [Wikipedia (secondary): Critical chain project management, live article](https://en.wikipedia.org/wiki/Critical_chain_project_management) | no date on the page |
| `build_wiki_est` | [Wikipedia (secondary): Cost estimate, citing AACE 17R-97, live article](https://en.wikipedia.org/wiki/Cost_estimate) | no date on the page |
| `build_wiki_emr` | [Wikipedia (secondary): Experience modifier, live article](https://en.wikipedia.org/wiki/Experience_modifier) | no date on the page |
| `build_wiki_pmbok` | [Wikipedia (secondary): Project Management Body of Knowledge, live article](https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge) | no date on the page |
| `build_fr36` | [Federal Register: FAR overhaul proposed rule for Parts 14, 28, 36 and 52, published 2026-09-18](https://www.federalregister.gov/documents/2026/09/18/2026-19158/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-14-28-36) | 2026-09-18 (added in review 2026-12-23) |
| `build_agc_dbra` | [Associated General Contractors of America: Davis-Bacon expansion vacated by a federal court, 2026-06-24](https://www.agc.org/news/2026/06/24/biden-era-effort-expand-davis-bacon-rules-beyond-construction-vacated-federal-court-after-agc-and) | 2026-06-24 (added in review 2026-12-23) |
| `build_achr_dbra` | [ACHR News: Federal court rolls back key Davis-Bacon expansion, 2026-06-25](https://www.achrnews.com/articles/166365-federal-court-rolls-back-key-davisbacon-expansion-drawing-new-lines-around-construction-work) | 2026-06-25 (added in review 2026-12-23) |
| `build_232_st25` | [The White House: Proclamation adjusting imports of steel, signed 2025-02-10, effective 2025-03-12](https://www.whitehouse.gov/presidential-actions/2025/02/adjusting-imports-of-steel-into-the-united-states/) | 2025-02-10 (added in review 2026-12-23) |
| `build_232_al25` | [The White House: Proclamation adjusting imports of aluminum, signed 2025-02-10, effective 2025-03-12](https://www.whitehouse.gov/presidential-actions/2025/02/adjusting-imports-of-aluminum-into-the-united-states/) | 2025-02-10 (added in review 2026-12-23) |
| `build_232_jun25` | [The White House: Proclamation adjusting imports of aluminum and steel, signed 2025-06-03, effective 2025-06-04](https://www.whitehouse.gov/presidential-actions/2025/06/adjusting-imports-of-aluminum-and-steel-into-the-united-states/) | 2025-06-03 (added in review 2026-12-23) |
| `build_232_cu` | [The White House: Proclamation adjusting imports of copper, signed 2025-07-30, effective 2025-08-01](https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/) | 2025-07-30 (added in review 2026-12-23) |
| `build_232_apr26` | [Federal Register: Proclamation 11021 on aluminum, steel and copper, signed 2026-04-02, effective 2026-04-06](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm) | 2026-04-09 (added in review 2026-12-23) |
| `build_232_jun26` | [Federal Register: Proclamation 11032, further adjusting the tariffs on aluminum, steel and copper, signed 2026-06-01, effective 2026-06-08](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm) | 2026-06-04 (added in review 2026-12-23) |
| `build_bls_ppi` | [US Bureau of Labor Statistics: Producer Price Index, steel mill products (WPU1017), November 2026 preliminary](https://data.bls.gov/timeseries/WPU1017) | November 2026 data (added in review 2026-12-23) |
| `build_bls_ppi_cu` | [US Bureau of Labor Statistics: Producer Price Index, copper and brass mill shapes (WPU102502), November 2026 preliminary](https://data.bls.gov/timeseries/WPU102502) | November 2026 data (added in review 2026-12-23) |
| `build_aace18r` | [AACE International: Recommended Practice 18R-97, estimate classes for the process industries, revision of 2011-11-29, copy posted by the Government of Canada](https://canadabuys.canada.ca/documents/pub/att/2021/10/28/2305b22cf3ce2931a9ca532a8274cba4/appendix_e_-_annex_7.2_-_classification_system_cost_estimate_matrix.pdf) | 2011-11-29 (added in review 2026-12-23) |
| `build_va_cm` | [Code of Virginia, section 2.2-4382: design-build or construction management contracts for local public bodies, live text](https://law.lis.virginia.gov/vacode/title2.2/chapter43.1/section2.2-4382/) | no date on the page (added in review 2026-12-23) |
| `build_woodmac25` | [Wood Mackenzie and American Clean Power: Making the connection, executive summary, September 2025, copy posted by POWER magazine](https://www.powermag.com/wp-content/uploads/2026/01/making-the-connection-executive-summary-september-2025.pdf) | September 2025 (added in review 2026-12-23) |
| `build_bechtel` | [Bechtel: About us, undated](https://www.bechtel.com/about-us/) | no date on the page (added in review 2026-12-23) |
| `build_dcma` | [Deltek (secondary): DCMA 14-point assessment metric descriptions, Acumen 8.11 help, undated](https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html) | no date on the page (added in review 2026-12-23) |
| `build_bdc` | [Building Design+Construction: The average US contractor has 8.6 months of work in the pipeline, 2026-12-18](https://www.bdcnetwork.com/market-data/article/55426275/the-average-us-contractor-has-86-months-worth-of-construction-work-in-the-pipeline-as-of-november-2026) | 2026-12-18 (added in review 2026-12-23) |
| `build_vabiz_steel` | [Virginia Business: M.C. Dean and a steel fabricator launch a joint venture for data center parts, 2026-12-03](https://virginiabusiness.com/m-c-dean-steel-fabricator-launch-jv-for-data-center-parts/) | 2026-12-03 (added in review 2026-12-23) |
| `build_wtop_dg` | [WTOP, from InsideNoVa: report that QTS withdrew its Digital Gateway appeals, 2026-07-02](https://wtop.com/?p=29400462) | 2026-07-02 (added in review 2026-12-23) |
| `build_vabiz_dg` | [Virginia Business: Prince William Digital Gateway data center project officially dies, 2026-07-06](https://virginiabusiness.com/prince-william-digital-gateway-data-center-project-officially-dies/) | 2026-07-06 (added in review 2026-12-23) |
