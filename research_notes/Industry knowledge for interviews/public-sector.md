# Industry knowledge for public sector interviews: counties, civic tech nonprofits and companies that sell to government (as of 2026-12-23)

For: data analyst, IT, integration, BI, growth operations and deployment interviews at Fairfax County, Loudoun County, Recidiviz, Oddball, Onebrief, Leidos, Ethicrithm and American Forests.

How to read the tags:
- **More important**: touches several of these employers, or is the core of one employer's work, and interviewers in this industry bring it up.
- **Less important**: know it in two sentences; it touches one or two employers, or no posting names it.
- **Can skip**: background only; no posting names it and it rarely changes an answer.

Section 1 lines are reference facts: each is More important for that employer's own interview and Can skip for the others.

Research limits in this session: the shared web search budget ran out partway through, and a few official sites refused automated reading (DoD CIO, FBI, Federal Register main site, GovConWire, Leidos investor site). Where a fact comes only from a search result that I could not open, it says "search result only". Everything else was opened on 2026-12-23.

---

## 0. Evidence base, and what the existing site material leaves out

### Takeaway
None of the 9 saved postings names a single federal or state rule (FedRAMP, CMMC, CJIS, Section 508, FOIA and so on). What they name is money and proof: grants and grant reporting, outcomes and program evaluation, pipeline, awards and bookings, SaaS metrics, data governance, legacy systems, and background checks. So the interview question "What do you know about our industry?" is mostly a question about how the employer is funded, what pressure it is under in 2025 and 2026, and how it proves results. Rules matter as one or two sentences each, with a few exceptions for the county roles (accessibility, FOIA) and the contractor roles (budget calendar, contract types).

### What the 9 saved postings name (counted on 2026-12-23 in `career-data/jds/`)

| Term in the posting | Postings (of 9) | Which |
|---|---|---|
| FedRAMP, GovRAMP, NIST 800-53 or 800-171, CMMC, CJIS, FISMA, Section 508, WCAG, FOIA, HIPAA, Privacy Act, Login.gov, First Step Act, Justice Counts, "recidivism" | 0 | none |
| NCIC (the FBI's national crime records system), in a background check | 1 | Loudoun Data Analyst |
| Background check of some kind | 3 county postings name the checks | Fairfax (criminal and Child Protective Services Registry), Loudoun Data Analyst (fingerprints, credit, NCIC, driving record, TB test), Loudoun IT Technician (fingerprints, criminal, credit, driving record) |
| Clearance or citizenship wording | 4 | Leidos (Clearance: None), Onebrief (eligibility preferred, not required), Oddball ("certain roles may" need citizenship and a federal background investigation), Ethicrithm (no clearance; travel without visa delays) |
| Grants or grant reporting | 2 | Fairfax (9 mentions), American Forests |
| "Local, state and federal" reporting rules, or "federal and state laws" | 2 | Fairfax, Loudoun Data Analyst |
| Outcomes, program evaluation, quality improvement | 5 | Fairfax, Loudoun Data Analyst, Recidiviz, Onebrief, Ethicrithm |
| Data governance or AI governance | 4 | Fairfax, Leidos, American Forests, Ethicrithm |
| Power BI | 4 | Fairfax, Loudoun Data Analyst, Leidos, Onebrief |
| Pipeline reviews, awards, bookings, gate reviews, CRM | 1 | Leidos |
| SaaS metrics (ARR, retention) | 1 | Onebrief |
| Legacy systems, COBOL or mainframe, Medicare claims | 1 | Oddball |
| ServiceNow | 1 | Loudoun IT Technician |

Across all 170 saved postings: FedRAMP appears in 1, CMMC and NIST 800-171 in 1, FOIA in 1 (Prince William County), Public Trust in 2. Source: grep of the local files, 2026-12-23.

### Which of these jobs need citizenship or a clearance

| Employer and role | What the posting says | Reading |
|---|---|---|
| Fairfax, Statistical and Data Specialist II | Criminal background and Child Protective Services Registry checks; no citizenship line | No citizenship line, as far as the posting shows |
| Loudoun, Data Analyst (Mental Health, Substance Abuse and Developmental Services) | Fingerprints, credit, NCIC, driving record, TB test; Virginia or regional driver's license | Open, as far as the posting shows |
| Loudoun, IT Technician (Parks, Recreation and Community Services) | Fingerprints, criminal, credit, driving record | Open, as far as the posting shows |
| Recidiviz, Impact Analytics Data Analyst | No visa sponsorship; hires remotely in the US | Open to anyone already allowed to work in the US |
| Oddball, Integration Engineer (CMS team) | Must be authorized to work; "certain roles may" need US citizenship and a federal background investigation or clearance; this role says neither | Unclear: ask early whether the CMS contract needs a federal background investigation and whether non-citizens qualify |
| Onebrief, BI Analyst | Clearance not required; eligibility preferred; the form asks about an active clearance | Open; the role is business operations, not classified work |
| Leidos, Growth Operations Analyst | "Clearance: None" | Open |
| Ethicrithm, Foundry Deployment Strategist | About 5% travel in Canada and the US "without the need for Visas" or documents that take processing time | Check before applying further: whether your travel documents let you enter Canada without a visa or electronic travel authorization (not checked in this session) |
| American Forests, Data Systems Administrator | No citizenship or clearance wording | Open |

### What the existing site material covers, leaves out, or gets wrong
Read on 2026-12-23: `site/data/q/govdata.js` (10 quiz questions), the `ana-gov` section of `site/data/guide/analyst.js`, the `it-hire` section of `site/data/guide/dc-tech.js`, and the topics `govpipe`, `capture`, `colors`, `feddata` (they are in `site/data/interview/revops-topics-1.js`, not `revops-topics-2.js`).

- **What it covers well:** the Fairfax and Prince William hiring process (panel interviews, referred lists, supplemental questions), rates per 1,000, small-cell suppression, HIPAA Safe Harbor, ACS margins of error, and for Leidos: pipeline numbers, win rate by count and by value, IDIQ ceilings, capture, gate reviews, color teams, SAM.gov, FPDS, USAspending and GovWin.
- **What it leaves out (all new in these notes):** fiscal years and the budget cycle; continuing resolutions and the 2025 and 2026 shutdowns; how each employer is funded; contract types other than IDIQ; backlog, funded backlog, book-to-bill and revenue per employee (Leidos reports these every quarter); county revenue facts (Fairfax real estate tax share, Loudoun data center taxes and the November 2026 pause); federal job losses in Northern Virginia; every rule in section 3; DOGE, OneGov, the FAR overhaul, CMMC's pause, FedRAMP 20x; Virginia's new executive orders on AI and data centers; Recidiviz's 2026 milestones and its rules for AI.
- **What could mislead:** I found no wrong facts in the parts I read. Two framing risks: (1) The site's privacy material leans on HIPAA. A domestic violence services division may not be covered by HIPAA at all; the site already says programs outside HIPAA have their own confidentiality rules, so keep that caveat when talking about Fairfax's data, and ask which rules the division follows. (2) The growth operations topics treat awards and win rate as the main story, but in 2025 and 2026 the bigger story at a contractor like Leidos was timing: shutdowns, the DHS funding lapse and continuing resolutions, which delay awards no matter how good the bids are.

### Gaps
- Interview question banks for these exact employers were not part of this search (and the site rules forbid leaked questions). Interview expectations here are inferred from postings and from what each employer publishes.

---

## 1. Employers in this group (one verified line each)

### Takeaway
Two counties funded mainly by local property taxes; one nonprofit that sells software to corrections agencies and also raises philanthropy; three companies paid by federal contracts (one large, two smaller); one Palantir services partner whose named clients are commercial; one conservation nonprofit funded by donors and partners.

### Cited findings
- **Fairfax County Government (Virginia):** a county government serving a projected 1,213,511 residents in FY2027, with $5.97 billion in General Fund spending; real estate taxes are 64.6% of its General Fund revenue, and $3.05 billion (51.12%) goes to the schools. [Fairfax FY2027 Adopted Budget Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- **Loudoun County Government (Virginia):** a county with what it calls the highest concentration of data centers in the world; in its FY2026 proposed budget, property taxes were 81.5% of General Fund revenue, and computer equipment taxes from data centers alone were $794.8 million of $3.0 billion. [Loudoun Story](https://www.loudoun.gov/6408/Data-Centers-The-Loudoun-Story); [Loudoun FY2026 proposed General Fund revenue chapter](https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF)
  - (Review 2026-12-23: the FY 2027 Adopted Budget, adopted 2026-04-07, replaces these: $879.1 million of computer equipment tax in a $3.218 billion General Fund (27.3%), plus $417.7 million of real property tax on data centers, about $1.3 billion (40%) in all; general property taxes 83.2%; https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document.)
- **Recidiviz:** a nonprofit that builds software and data tools for corrections agencies, paid by earned revenue from about twenty agency partners and supported by philanthropy, much of it unrestricted; in 2026 it added its first federal partner (the Bureau of Prisons) and its first jail and city contract (New York City). [Why Recidiviz is a nonprofit, 2026-07-09](https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit); [2026: A Year of Milestones](https://www.recidiviz.org/updates/2026-a-year-of-milestones)
- **Oddball:** an Arlington, Virginia technology company paid through federal contracts; its site says its teams run the platform under VA.gov and the VA Design System, ran 13 applications behind HealthCare.gov enrollment, and worked for the SEC and the Air Force; the saved posting is for its CMS team, replacing legacy Medicare claims processing. [Oddball home](https://oddball.io/); local posting `130-2026-12-22_oddball_integration-engineer.md`
  - Correction to the brief: this posting is CMS work (Centers for Medicare and Medicaid Services), not VA work.
- **Onebrief:** a venture-backed company that sells a planning and "command decision" software platform to the US military services and commands; it raised a $200 million Series D at a $2.15 billion valuation and bought Battle Road Digital (both listed 2026-01-23), and says it runs on classified networks (SIPR and JWICS). [Onebrief Media Center](https://www.onebrief.com/media-center); [Onebrief home](https://www.onebrief.com/)
  - (Review 2026-12-23: both were announced 2026-01-13, on Business Wire (release 20260113042010) and in news reports the same day; 2026-01-23 is the date of Onebrief's own copy; https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital.)
- **Leidos:** a Reston, Virginia contractor of about 50,000 people paid mostly by federal contracts, with four segments (Intelligence and Digital, Health, Homeland, Defense); 2026 revenue guidance is $18.0 to $18.2 billion and backlog was $49.6 billion on 2026-11-03. The saved posting is in the Homeland sector. [Leidos Q3 2026 release (copy)](https://finviz.com/news/413958/leidos-delivers-strong-third-quarter-and-enhances-full-year-guidance)
- **Ethicrithm:** verified as a Palantir partner (its site says it was "Canada's first Palantir Partner"); it sells Foundry and AIP delivery, integration, governance and change management, and its named case studies are commercial (manufacturing, insurance, healthcare, finance), with no public sector clients named. [Ethicrithm home](https://www.ethicrithm.com/); [Ethicrithm About](https://www.ethicrithm.com/about)
- **American Forests:** a Washington, DC 501(c)(3) conservation nonprofit (founded 1875) funded by individual donors and corporate partners; its posting carries the USDA nondiscrimination statement that USDA-funded programs must print, which points to some federal program money. [American Forests About](https://www.americanforests.org/about-us/); local posting `088-2026-12-22_american-forests_data-systems-administrator.md`
  - (Review 2026-12-23: its Form 990 for the year to 2024-09-30 shows $7.87 million of government grants, about 30% of $26.3 million of revenue, so it is not funded by donors and partners alone; https://docs.candid.org/990/530/530196544/530196544_2024_202531929349300508_990.pdf.)

### Inferences
- Ethicrithm sits in this group because Palantir is a large government vendor, not because Ethicrithm shows government clients. Prepare its interview as a Foundry delivery and value interview first, government second.
- Oddball, Leidos and Onebrief all depend on federal appropriations, so the federal calendar (section 2.1) is the shared story for the company answer.

### Gaps
- Oddball's size, revenue and 2025 to 2026 contract news: not found.
- American Forests' revenue mix and whether any federal grants were cut in 2025: not found.
- Ethicrithm's headquarters city: not stated on its pages.

---

## 2. How the work is funded or makes money, main metrics, and how data, AI and support work there

### Takeaway
Counties live on a July 1 year and local property taxes; federal sellers live on an October 1 year and on Congress passing spending laws, which it did late and with shutdowns in fiscal 2026 and again by continuing resolution in fiscal 2027; nonprofits mix contracts with grants and philanthropy. Each kind of employer measures itself differently: contractors with backlog and book-to-bill, counties with tax shares and performance measures, nonprofits and SaaS companies with impact numbers or recurring revenue.

### 2.1 The money calendar
- **Federal fiscal year starts October 1.** Tag: More important. Why: it sets the timing of awards for Leidos, Oddball and Onebrief. When no spending law is in place on October 1, the government shuts down, as it did on 2025-10-01. [CRFB FY2026](https://crfb.org/blogs/appropriations-watch-fy-2026)
- **Appropriations and continuing resolutions.** Tag: More important. Why: every federal seller and every county grant depends on them. An appropriation is a law that lets agencies spend money; Congress is meant to pass 12 of them each year. A continuing resolution (CR) is a stopgap law that keeps agencies running at last year's level for a set time. Fiscal 2027 so far: H.R. 6500, signed 2026-09-02, funded the government through 2026-12-11; H.R. 1520 passed the House 344 to 74 on 2026-12-09 and the Senate 82 to 14 on 2026-12-11, was signed 2026-12-12, and funds most agencies through **2027-03-19**, with full-year bills only for the Legislative Branch and Military Construction and VA. [CRFB FY2027](https://www.crfb.org/blogs/appropriations-watch-fy-2027)
- **Virginia counties: fiscal year July 1 to June 30.** Tag: More important. Why: both county employers. Fairfax's FY2027 runs 2026-07-01 to 2027-06-30; its board adopted the budget on 2026-05-05 after a markup on 2026-04-28. Virginia law requires a county board to approve its budget and set its tax rate no later than the day the fiscal year begins. [Fairfax FY2027 Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf); [Code of Virginia § 15.2-2503](https://law.lis.virginia.gov/vacode/title15.2/chapter25/section15.2-2503/)
- **Virginia's state budget is a two-year (biennial) budget**, and state aid to counties is set in it (Fairfax's budget refers to the 2024 to 2026 biennium and the 2026 General Assembly session). Tag: Less important. Why: it matters through state aid, which is only a few percent of county revenue. [Fairfax FY2027 Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf). The state fiscal year also starts July 1 (long-standing; not opened this session).
- **County budget cycle in practice (Fairfax):** the County Executive proposes an "advertised" budget in the winter, the board holds public hearings and a markup in April, and adopts in early May; one cent of the real estate rate equals about $35.15 million. Tag: More important for the county roles. [Fairfax FY2027 Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)

### 2.2 How each kind of employer gets paid
- **Counties: local taxes first.** Tag: More important. Fairfax: real estate tax is 64.6% of FY2027 General Fund revenue; the rate fell from $1.1225 to $1.12 per $100 of assessed value; federal revenue is small but key in human services and transportation. Loudoun: FY2026 proposed General Fund revenue was 47.7% real property tax, 33.8% personal property tax, 3.6% state aid and 0.5% federal aid; the personal property rate that applies to data center equipment is $4.15 per $100 for tax years 2026 and 2027, and the real property rate is $0.805 per $100 for tax year 2026. [Fairfax FY2027 Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf); [Loudoun revenue chapter](https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF); [Loudoun data center taxes](https://www.loudoun.gov/6409/Data-Centers-Tax-Revenues-County-Budget)
- **County programs also run on grants.** Tag: More important for Fairfax. The Fairfax posting asks for grant metrics, outcome tracking and "local, state, and federal reporting and grant requirements". A grant is money given for a stated purpose, with reporting rules attached. Local posting `020-2026-12-17_fairfax-county_statistical-and-data-specialist-ii.md`
- **Federal contractors: contracts paid from appropriations.** Tag: More important. Leidos books awards into backlog and earns revenue as it delivers; during the 2025 shutdown it said some projects were paused (search result only: [Washington Technology, Oct 2025](https://www.washingtontechnology.com/companies/2025/10/shutdowns-ripple-effect-contractors-small-businesses-face-devastating-economic-hit/408565/)). Unlike federal employees, contractors are not guaranteed back pay for work stopped in a shutdown (search results only: law firm analyses from October 2025).
- **Venture-backed government software (Onebrief):** investor money plus software sales to the military; its posting asks for ARR (annual recurring revenue: the yearly value of subscription contracts), retention and pricing analysis. Tag: More important for Onebrief. [Onebrief Media Center](https://www.onebrief.com/media-center); local posting `078-2026-12-22_onebrief_business-intelligence-analyst.md`
- **Civic tech nonprofit (Recidiviz):** earned revenue from agency partners, plus philanthropy, a high share of it unrestricted, which pays for research and development before an agency contract does. Tag: More important for Recidiviz. [Recidiviz, 2026-07-09](https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit)
- **Conservation nonprofit (American Forests):** donors (monthly giving, planned giving, workplace giving) and corporate partners; its finance system is Unanet and its fundraising system Raiser's Edge, and the new Impact Hub shows funders the impact of their money. Tag: More important for American Forests. [American Forests About](https://www.americanforests.org/about-us/); local posting

### 2.3 Contract types (how the government pays a vendor)
- **Firm fixed price (FFP):** one agreed price for the work, not adjusted for the vendor's actual costs; under the FAR overhaul text, fixed price is now "the default and preferred" type. Tag: More important for Leidos. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
- **Cost-reimbursement ("cost plus"):** the government pays allowable costs up to a ceiling plus a fee (fixed, incentive or award fee); allowed only when uncertainty rules out fixed price. Tag: Less important. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
- **Time and materials (T&M) and labor hour:** the government pays set hourly rates for hours worked (plus materials); the RFO text says plainly these are not fixed-price contracts. Tag: Less important. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
- **New approval rule, Executive Order 14402 (2026-04-30):** any contract that is not fixed price needs a written justification approved by the agency head above $100 million at DoD, $35 million at NASA, $25 million at DHS and $10 million at other agencies. Tag: More important for Leidos (it shifts how bids are priced). [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
  - (Review 2026-12-23: the page says at or above each amount, not above; same source.)
- **IDIQ (indefinite delivery, indefinite quantity):** a contract that sets limits and a minimum, under which the agency later places task orders; multiple awards are preferred. Already on the site (topic govpipe). Tag: Less important here. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
- **GSA Multiple Award Schedule (MAS):** GSA's long-term contracts with set prices from which any agency can order; the 2026 OneGov ChatGPT offer, for example, is bought through MAS. Tag: Less important. [GSA release, 2026-09-10](https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026)
- **Other transaction authority (OTA):** a way for DoD and some agencies to fund prototypes outside the FAR rules; it matters for defense startups like Onebrief. Tag: Less important. Not verified in this session (search budget ran out); check 10 U.S.C. 4022 before using details.

### 2.4 Main metrics with formulas and typical numbers

| Metric | Formula, in plain words | Real number | Source | Tag |
|---|---|---|---|---|
| Backlog | Value of signed contract work not yet delivered. Total backlog = funded + unfunded | Leidos $49.6 billion total on 2026-11-03, about 2.7 years of its 2026 revenue | [Leidos Q3](https://finviz.com/news/413958/leidos-delivers-strong-third-quarter-and-enhances-full-year-guidance) | More important (Leidos) |
| Funded backlog | The part of backlog the customer has already put money against (obligated) | Leidos $11.1 billion; up 22% in a year (the growth figure is search result only) | same | More important (Leidos) |
| Book-to-bill | Net bookings in a period / revenue in the same period. Above 1.0 means backlog grows | Leidos Q3 2026: $5.5 billion / $4.63 billion = 1.2; trailing 12 months 1.1 (search result only) | same; [GovConWire, search result only](https://www.govconwire.com/articles/leidos-q3-2026-earnings-guidance-raise) | More important (Leidos) |
| Win rate | Bids won / bids decided (won plus lost), by count or by value | No reliable public typical number found | gap | More important (already on the site) |
| Recompete rate and recompete win rate | Share of bids (or revenue) that are re-bids of current work; recompetes kept / recompetes decided | No public number found; analysts called Leidos's VA disability exam recompete the central variable for 2027 (search result only) | [StockStory, search result only](https://stockstory.org/us/stocks/nyse/ldos/news/earnings-call/ldos-q3-deep-dive-revenue-shortfall-and-guidance-reset-as-defense-and-energy-accelerate) | Less important |
| Revenue per employee | Annual revenue / employees | Leidos about $362,000 ($18.1 billion guidance midpoint / about 50,000 people; my arithmetic) | Leidos Q3 | Less important |
| Real estate tax share | Real estate tax revenue / General Fund revenue | Fairfax 64.6% (FY2027) | [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf) | More important (counties) |
| Value of one cent of tax rate | Taxable assessed value x $0.01 / $100 | Fairfax about $35.15 million | same | Less important |
| Positions per 1,000 residents | Authorized positions / population x 1,000 | Fairfax 11.33 (13,755 positions, down 105) | same | Less important |
| Data center tax share (Loudoun) | Data center taxes / General Fund revenue (say which base) | FY2026 proposed: data center computer equipment tax $794.8 million of $3.003 billion (26.5%), before data center real estate taxes. Other bases seen only in search results: "38% of General Fund revenue" (older county FAQ) and "40% of the total budget" in FY2027. (Review 2026-12-23: the FY 2027 Adopted Budget gives $879.1 million of $3.218 billion (27.3%), and $1.297 billion (40.3%) with $417.7 million of data center real property tax, which confirms the 40%; https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document.) | [Loudoun revenue chapter](https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF); county FAQ (search result only) | More important (Loudoun) |
| Real property share of local tax revenue (Loudoun) | Real property tax / General Fund local tax revenue | 74% in FY2013, 51.5% in FY2022; staff want it near 60% so one industry does not carry the budget | same | More important (Loudoun) |
| County performance measures | Program outputs, efficiency, outcomes; Fairfax groups its Key County Metrics under 10 Community Outcome Areas, with data dashboards for 8 of them | Fairfax FY2027 | [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf) | More important (counties) |
| Service level, such as 311 response time | Median time from a request opened to closed; share closed within the target | No Fairfax or Loudoun number verified | gap | Less important |
| FOIA on-time rate | Requests answered within 5 working days (or the 7-day extension) / all requests | No county number found; the rule is in section 3 | [§ 2.2-3704](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/) | Less important |
| Recidiviz impact | People who earned release, early discharge or lower supervision, counted over time; staff hours saved | 350,000+ people (up from 250,000 a year earlier); 1.2 million hours saved | [Recidiviz 2026](https://www.recidiviz.org/updates/2026-a-year-of-milestones) | More important (Recidiviz) |
| ARR and retention (Onebrief) | ARR = annual value of active subscriptions; net retention = this year's revenue from last year's customers / last year's revenue from them | Not public | posting | More important (Onebrief) |

### 2.5 How data, AI and support work in government
- **Records and public requests.** Tag: More important (counties). Virginia citizens and media can ask a public body for its records; the answer is due in 5 working days, with 7 more if needed, and the body may charge actual cost, must offer a cost estimate, and may ask for a deposit above $200. Data analysts often pull the data for these requests. [§ 2.2-3704](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/)
- **Records retention.** Tag: Less important. The Library of Virginia publishes retention and disposition schedules for state and local governments under the Virginia Public Records Act, plus guidance on electronic records and on texting and private email. [Library of Virginia records](https://old.lva.virginia.gov/agencies/records)
- **Case management and outcomes.** Tag: More important (county data roles, Recidiviz). Loudoun's data analyst works in quality assurance for behavioral health services and should know electronic health record systems; Fairfax's data specialist serves the Domestic and Sexual Violence Services division, where data is sensitive and grant funders define the measures. Local postings.
- **Legacy systems.** Tag: More important (Oddball). The CMS team ingests CMS data files and builds REST APIs to replace legacy Medicare claims processing; Java, COBOL or mainframe experience is a plus. Local posting.
- **Tickets and support.** Tag: More important (Loudoun IT). The Loudoun technician posting prefers ServiceNow, SharePoint and Teams, and a recreation database such as RecTrac. At federal scale, GSA's OneGov list offers ServiceNow ITSM Pro bundles at up to 70% off list. Local posting; [GSA OneGov list](https://itvmo.gsa.gov/onegov/)
- **AI in government.** Tag: More important (all). Federal agencies must keep AI use case inventories, write a generative AI policy and apply minimum safeguards to high-impact AI (section 3). GSA says OneGov AI deals reached about 3.5 million federal employees and $1.4 billion of its $1.68 billion in savings. [GSA release](https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026). Recidiviz uses AI only for narrow language tasks (drafting case notes from meeting transcripts, sorting notes, flagging crisis signs), never to classify people or score risk; staff approve every draft, and early on 100% of outputs are reviewed by hand, then a second model grades every output and staff check that grader daily. [Recidiviz, 2026-11-02](https://www.recidiviz.org/updates/why-we-dont-use-ai-to-classify-people-in-prisons). Leidos asks for "approved AI tools"; American Forests asks for human review of AI outputs under its AI governance guidelines; Oddball asks for AI-assisted coding tools. Local postings.

### Inferences
- In a county interview, "industry knowledge" means: the budget is local and tight, federal changes push work onto county human services staff, and data has to be accurate, private, accessible and ready for public requests.
- In a contractor interview, it means: timing of money (CRs, shutdowns), how awards turn into backlog and revenue, and the new buying rules (fixed price default, OneGov).

### Gaps
- Fairfax and Loudoun open data portals and 311 statistics: not verified this session.
- Typical win rates and recompete rates: companies do not publish them; I found no reliable source.

---

## 3. Rules and standards (each tagged), with status in December 2026

### Takeaway
The rules that change daily work in these jobs are the ADA web accessibility rule and FOIA (counties), and the budget and contract rules (contractors). The security frameworks (FedRAMP, CMMC, CJIS, NIST) are all in transition in 2026 and are worth one or two sentences each.

**FedRAMP (Federal Risk and Authorization Management Program).** Tag: Less important. Why: 0 of 9 postings name it; it touches Onebrief and other federal cloud sellers.
- What: the federal program that checks the security of a cloud service once so many agencies can reuse that review. In 2026 FedRAMP calls this a "certification" ([FedRAMP CR26](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/)); each agency still authorizes its own use (FedRAMP's agency page https://www.fedramp.gov/2026/agencies/use/, as quoted in `research_notes/knowledge-check-2026-12-22/findings.csv`; not reopened this session).
- Two paths: the older Rev5 path, with control lists (baselines) at Low, Moderate and High taken from NIST SP 800-53 Rev 5; and FedRAMP 20x, which replaces long documents with automated evidence called Key Security Indicators.
- Status: 20x ran pilots in 2025 (13 20x authorizations since May 2025, against 131 Rev5 authorizations in fiscal 2025) [FedRAMP FY25](https://www.fedramp.gov/2025-09-30-fedramp-built-a-modern-foundation-in-fy25-to-deliver-massive-improvements-in-fy26/). The Consolidated Rules for 2026 (CR26) were announced 2026-06-25 and become mandatory for all on **2027-01-01**; FedRAMP Ready went to legacy on 2026-07-28; Class A pipelines opened 2026-08-03 and Class B and C on 2026-08-31; FedRAMP stops taking new Rev5 applications on **2027-06-11** [FedRAMP CR26](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/). Phase 4 runs 2026-10-01 to 2027-06-30, with a Class D (High) pilot from January 2027 [FedRAMP Phase 4](https://www.fedramp.gov/20x/phase4/).
- Conflicts: one search summary said CR26 took effect 2026-07-04, and one FedRAMP page seen only in search gave Phase 4 an end of 2027-03-31. The pages I opened say 2027-01-01 and 2027-06-30.
- For a data or integration person: 20x turns compliance into a data pipeline (configs, scans and logs collected automatically), so it is a good bridge from data engineering skills.

**GovRAMP (formerly StateRAMP).** Tag: Can skip. Why: no posting names it; one sentence covers a county IT question about vetting cloud vendors.
(Review 2026-12-23: Onebrief's media page lists a GovRAMP High authorization on 2026-11-24, so GovRAMP is Less important, not Can skip, for its interview; https://www.onebrief.com/media-center.)
- What: a nonprofit program modeled on FedRAMP that verifies cloud vendors' security once for many state and local governments. StateRAMP announced on 2025-02-14 that it would do business as GovRAMP, with the change rolling out during 2025 [GovTech, 2025-02-14](https://govtech.com/news/stateramp-is-now-govramp-reflecting-broader-participation). Onebrief lists a GovRAMP High authorization through Second Front (2026-11-24) [Onebrief Media Center](https://www.onebrief.com/media-center).

**NIST SP 800-53 Rev 5 (Release 5.2.0).** Tag: Less important. Why: it is the control catalog behind FedRAMP, GovRAMP and the new CJIS policy, but no posting names it.
- What: the federal catalog of security and privacy controls, grouped in families such as AC (access control), AU (audit), CM (configuration management), RA (risk assessment) and SI (system integrity).
- Status: Release 5.2.0 came out 2025-08-27 and added guidance on deploying software updates and patches safely; I found no later release on NIST's news page [NIST risk management news](https://csrc.nist.gov/projects/risk-management/news). The new controls include root cause analysis of failed updates (SI-02(07)) (search result only: [NIST news](https://csrc.nist.gov/news/2025/nist-releases-revision-to-sp-800-53-controls)).
- For a data person: you will see these control IDs in audit tickets, for example a request for an access review report.

**NIST SP 800-171 Rev 3.** Tag: Can skip. Why: 0 of 9 postings; it matters to security staff at defense contractors.
- What: security requirements for Controlled Unclassified Information (CUI: sensitive government information that is not classified) held in contractor systems. Rev 3 was published 2024-05-14 (older source; unchanged) [NIST](https://csrc.nist.gov/pubs/sp/800/171/r3/final).
- Status: DoD still enforces Rev 2 for contractors under CMMC [Hunton, 2026-11-10](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next).

**CMMC 2.0 (Cybersecurity Maturity Model Certification).** Tag: Less important. Why: touches Leidos and Onebrief (defense work); no posting names it.
- What: DoD's program to confirm that contractors protect federal contract information (Level 1) and CUI (Level 2 and 3).
- Status: Phase 1 (self-assessments) began with the DFARS rule effective 2025-11-10 (DoD CIO page, search result only; DoD site refused automated reading). Phase 2, which would have required third-party assessments from 2026-11-10, was suspended on **2026-07-13**; a 60-day review ended in mid-September, and as of 2026-11-10 DoD had announced nothing more. Level 1 and Level 2 self-assessments, FAR 52.204-21 and NIST SP 800-171 Rev 2 still apply. [Hunton, 2026-11-10](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next). Later phases planned for 2027-11-10 and 2028-11-10 (search results only) are uncertain.
- For Leidos growth operations: CMMC level can be a pass or fail item in a solicitation, so it belongs in bid tracking.

**FBI CJIS Security Policy.** Tag: Less important. Why: touches county public safety IT and possibly Recidiviz's state data; no posting names it, but the Loudoun posting runs an NCIC check.
- What: the FBI's security rules for criminal justice information (CJI: criminal histories, fingerprints, records from FBI systems). It applies to every person, contractor or private company with access to CJI or that supports criminal justice services. [California DOJ bulletin, 2026-07-24](https://oag.ca.gov/system/files/media/2026-isrs-001.pdf)
- Status: version 6.0 (December 2024) rebuilt the policy in the NIST 800-53 style; version 6.1 took effect **2026-06-26**, with corrections and changes such as monthly vulnerability scanning [California DOJ bulletin](https://oag.ca.gov/system/files/media/2026-isrs-001.pdf). All CJIS agencies are expected to meet the updated requirements by **2027-10-01** [NACo, 2026-01-06](https://naco.org/news/new-fbi-criminal-justice-information-services-cjis-security-rule-requirements); vendor sources say the first group of controls became auditable from 2025-10-01 (search results only).
- For county IT and data people: multi-factor sign-in, fingerprint-based checks for anyone with access, and no moving CJI into unapproved tools, including AI tools.
  - (Review 2026-12-23: the California DOJ bulletin on 6.1 names neither fingerprint checks nor AI tools; its changes are corrections, such as encryption of CJI at alternate work sites, so the guide keeps only multi-factor sign-in and CJI in approved systems; https://oag.ca.gov/system/files/media/2026-isrs-001.pdf.)

**FISMA (Federal Information Security Modernization Act of 2014).** Tag: Can skip. Why: 0 of 170 saved postings name it.
- What: the law that makes each federal agency run and report on an information security program; it is why agency systems need formal security approval. Not opened this session; long-standing.

**Section 508 (Rehabilitation Act).** Tag: Less important. Why: touches Oddball's VA.gov work and any federal website or dashboard; no posting names it.
- What: requires federal agencies to make their technology and digital content accessible to people with disabilities. Not opened this session; no 2025 or 2026 change found.

**ADA Title II web and mobile accessibility rule.** Tag: More important. Why: it touches both county employers (3 of 9 postings), it has a dated deadline, and dashboards, PDFs and apps count as web content.
- What: the 2024 Justice Department rule that requires state and local governments to make web content and mobile apps meet WCAG 2.1 Level AA (a technical standard for accessible content: text alternatives, contrast, keyboard use and so on).
- Status: an interim final rule published and effective **2026-04-20** moved the deadline for governments of 50,000 people or more (Fairfax and Loudoun) from 2026-04-24 to **2027-04-26**, and for smaller governments and special districts from 2027-04-26 to **2028-04-26**; the standard did not change; comments closed 2026-06-22. DOJ said it had overestimated what governments could do and that AI tools cannot yet fix inaccessible content reliably at scale. [Federal Register via govinfo](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm). The duty to serve people with disabilities still applies in the meantime. A Small Business Administration office asked DOJ in June 2026 to withdraw the rule for small governments (search result only).
- For a county data or BI person: Power BI reports and PDF grant reports need alt text, readable colors, keyboard access and a data table behind each chart.

**Virginia Freedom of Information Act.** Tag: More important. Why: both county employers; data people often fulfill requests.
- What and status: see 2.5. Last amended in 2023 per the code history. [§ 2.2-3704](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/)

**Virginia Public Records Act and Library of Virginia schedules.** Tag: Less important. Why: both counties; no posting names it.
- What: the law under which the Library of Virginia sets how long state and local records must be kept and how they are destroyed. [Library of Virginia](https://old.lva.virginia.gov/agencies/records). The specific locality schedules were not opened this session.

**Virginia Consumer Data Protection Act (VCDPA).** Tag: Can skip. Why: it does not apply to either county, to Recidiviz or to American Forests.
- What: Virginia's consumer privacy law for businesses that handle data of at least 100,000 Virginia consumers a year (or 25,000 if over half their revenue comes from selling data). It exempts state agencies and political subdivisions such as counties, nonprofits, higher education, HIPAA covered entities and GLBA financial institutions. [§ 59.1-576](https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/)

**OMB memos M-25-21 and M-25-22 (2025-04-03), and M-26-04 (2025-12-11).** Tag: Less important. Why: they shape what Leidos, Oddball and Onebrief can sell; no posting names them.
- M-25-21 (agency use of AI) replaced M-24-10. Deadlines from its issue date: Chief AI Officer in 60 days; a public AI strategy (large agencies) and compliance plan in 180 days; a generative AI policy in 270 days; minimum risk practices for high-impact AI in 365 days (by 2026-04-03); an AI use case inventory every year. High-impact AI means AI whose output is a principal basis for decisions with a legal, material or significant effect on rights or safety. [M-25-21](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf)
- M-25-22 (buying AI) replaced M-24-18 and bars vendors from training on non-public government data without agency consent (search results only: [Brookings](https://www.brookings.edu/articles/new-omb-memos-signal-continuity-in-federal-ai-policy/)).
- M-26-04 requires agencies buying large language models to get enough information from vendors to judge them against the "Unbiased AI Principles" of Executive Order 14319 (2025-07-23) (search results only: [M-26-04 PDF](https://www.whitehouse.gov/wp-content/uploads/2025/12/M-26-04-Increasing-Public-Trust-in-Artificial-Intelligence-Through-Unbiased-AI-Principles-1.pdf)).

**America's AI Action Plan (July 2025).** Tag: Less important. Why: background for federal sellers.
- Three pillars: speed up AI innovation, build AI infrastructure (including faster permits for data centers), and lead in AI diplomacy and security. For government it calls for a formal Chief AI Officer Council, a GSA AI procurement toolbox, and access to frontier models for federal staff whose work benefits. It also tells agencies with AI-related funding to consider a state's AI regulatory climate when deciding funding. [AI Action Plan](https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf)

**Virginia executive actions on AI.** Tag: Less important. Why: they bind state agencies, not counties, but they set the tone both counties follow.
- Executive Order 22 (2026-09-18, Governor Spanberger) creates a rapid-response AI Task Force and an AI Policy Planning Unit, and rescinds Executive Order 30 (2024-01-18) and Executive Directive 5 (2023-09-20) from the previous governor; the AI standards published under Order 30 stay in effect until replaced. Executive Directive 6 (2026-10-23) orders a statewide approach to cyber threats posed by AI. [EO 22](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf); [Executive actions list](https://www.governor.virginia.gov/executive-actions/)

**Privacy Act of 1974.** Tag: Can skip. Why: federal systems only; no posting names it. It governs how federal agencies collect and share records about individuals; it reaches Oddball's work through its contracts. Not opened this session.

**Login.gov.** Tag: Can skip. Why: no posting names it. GSA's shared sign-in service for public websites. Not opened this session; no status checked.

**21st Century IDEA Act (2018).** Tag: Can skip. Why: no posting names it. It requires federal websites to be accessible, mobile friendly and consistent. Not opened this session.

**First Step Act (2018).** Tag: Less important (More important for Recidiviz). Why: 1 of 8 employers, but Recidiviz's first federal contract supports it.
- What: Public Law 115-391, passed 2018-12-18, which made the Bureau of Prisons use a risk and needs tool (PATTERN) and lets people earn time credits. It covers federal prisoners. [BOP](https://www.bop.gov/inmates/fsa/). Recidiviz will support First Step Act time credit calculations for more than 150,000 people in BOP custody [Recidiviz 2026](https://www.recidiviz.org/updates/2026-a-year-of-milestones).
  - (Review 2026-12-23: the post says Recidiviz will support the Bureau's time credit calculation, and that the Bureau, the largest system it has worked with, holds more than 150,000 people; it does not say the calculations cover all of them; same source.)

**Justice Counts.** Tag: Less important. Why: Recidiviz only.
- What: a Bureau of Justice Assistance initiative led by the CSG Justice Center with 19 partner groups, setting shared metrics for criminal justice data. [Justice Counts](https://justicecounts.csgjusticecenter.org/). Recidiviz's role in its tools was not confirmed in pages I opened.

**Recidivism definitions.** Tag: More important (Recidiviz only). Why: impact analytics stands or falls on the definition.
- A recidivism rate needs three choices: the event (rearrest, reconviction, or return to prison, which can be for a new crime or a parole or probation violation), the follow-up window (1, 3 or 5 years), and the starting group (for example everyone released in one year). In BJS's study of people released from prison in 34 states in 2012, 62% were arrested within 3 years, 71% within 5 years, and 46% returned to prison within 5 years. [BJS, 2021-07-29](https://bjs.ojp.gov/library/publications/recidivism-prisoners-released-34-states-2012-5-year-follow-period-2012-2017) (older source; I did not find a newer multi-state study in this session).

### Gaps
- Exact FBI CJIS dates for each priority group: the FBI site refused automated reading.
- Section 508, FISMA, Privacy Act, Login.gov and the IDEA Act were not opened this session; their 2026 status is unchecked.

---

## 4. What changed in 2025 and 2026, with exact dates (each tagged)

### Takeaway
In 2025 the federal government shrank and stopped for 43 days; in 2026 it reopened in pieces, lapsed again for DHS, and moved to stopgap funding for fiscal 2027. Buying rules, AI rules and security rules all changed. Northern Virginia lost federal jobs, Fairfax cut positions and Loudoun paused data center votes.

### Federal money
- 2025-10-01 to 2025-11-12: the longest shutdown on record, 43 days. H.R. 5371, signed 2025-11-12, gave full-year money to Agriculture, Military Construction and VA, and the Legislative Branch, and a CR to 2026-01-30. Tag: More important. Why: every employer felt it. [CRFB FY2026](https://crfb.org/blogs/appropriations-watch-fy-2026)
- 2026-01-23: Commerce-Justice-Science, Energy-Water and Interior bills enacted. 2026-01-31 to 2026-02-03: a short partial shutdown, ended by H.R. 7148, which enacted Defense, Labor-HHS-Education, Transportation-HUD, Financial Services and National Security-State. Tag: Less important. [CRFB FY2026](https://crfb.org/blogs/appropriations-watch-fy-2026)
- 2026-02-14 to 2026-04-30: DHS shutdown over ICE and border funding; H.R. 7147 funded most of DHS on 2026-04-30, and ICE and Border Security Operations were funded by a reconciliation law signed 2026-06-10. Tag: More important for Leidos. Why: the posting is in Leidos's Homeland sector, whose customers include TSA, CBP and ICE. [CRFB FY2026](https://crfb.org/blogs/appropriations-watch-fy-2026); [Leidos Q3](https://finviz.com/news/413958/leidos-delivers-strong-third-quarter-and-enhances-full-year-guidance)
- 2026-09-02: first fiscal 2027 CR (H.R. 6500) to 2026-12-11. 2026-12-12: second CR (H.R. 1520) to **2027-03-19**. Tag: More important. Why: the current state of federal money. [CRFB FY2027](https://www.crfb.org/blogs/appropriations-watch-fy-2027)
- 2026-10-01: federal changes from H.R. 1 (the "One Big Beautiful Bill" Act) shift SNAP administrative costs to states and localities, and Medicaid eligibility must now be renewed every six months, which Fairfax says adds county staff work. Tag: More important for Fairfax. [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)

### Federal workforce and DOGE
- January 2025: DOGE created by executive order, with an end date of 2026-07-04; it officially closed in November 2025. OMB counts more than 260,000 federal employees who left in 2025 through layoffs, early retirement, deferred resignation and the hiring freeze. DOGE claimed about $215 billion in savings; GAO and others could not confirm how much was saved. Tag: More important. Why: it reshaped Northern Virginia's economy and contractor work. [FOX 5 DC, 2026-07-05](https://www.fox5dc.com/news/doge-july-4-expiration)
- December 2024 to December 2025: Northern Virginia lost more than 16,000 jobs (1.0%), mainly 12,400 federal jobs (13.1%), the fewest federal employees in the region since 2008; Fairfax unemployment averaged 3.2% in 2025, up from 2.6%. An earlier section of the same budget gives 13,300 federal jobs (13.9%), from older data. Tag: More important for both counties. [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- 2025: the Fairfax County Economic Development Authority counted about 1,628 contractor employees laid off because of contract cancellations (WARN filings only, likely an undercount). Search summary of fall 2025 news coverage only; I could not identify and open the exact article. Tag: Less important.
- VA digital services: during the 2025 shutdown, stop-work orders came mostly from civilian agencies, with more at HHS and VA (search result only, Federal News Network). I found no reliable source on DOGE cuts to VA digital service contracts. Tag: Less important.

### Federal buying and AI
- 2025-04-03: OMB M-25-21 and M-25-22. Tag: Less important. [M-25-21](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf)
- 2025-04-15: executive order "Restoring Common Sense to Federal Procurement" starts the Revolutionary FAR Overhaul (a plain-language rewrite of the Federal Acquisition Regulation, applied first through agency "class deviations"). Proposed rules: the White House announced the first of three packages, covering 17 FAR parts, on 2026-06-25 (a law firm counted 20 parts published 2026-06-23; search result only). A proposed rule for Parts 16, 17 and 35 appeared 2026-09-18 (search listing only). No final rule found. Tag: Less important (More important for Leidos growth operations). [White House, 2026-06-25](https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/); [Acquisition.gov](https://www.acquisition.gov/far-overhaul)
- 2026-04-30: Executive Order 14402 (approval needed for non-fixed-price contracts above set amounts). Tag: More important for Leidos. [RFO Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16)
- July 2025: AI Action Plan; 2025-07-23: Executive Order 14319 on "unbiased" AI in federal buying; 2025-12-11: OMB M-26-04 to implement it (the last two from search results). Tag: Less important.
- GSA OneGov: deals that give every agency one government-wide price. The current list includes OpenAI (50% off tokens, to 2028-12-31), Anthropic (40% off tokens, to 2029-01-31), Google Gemini for Government ($0.47 per agency for 12 months, to 2027-02-28), Microsoft Copilot (no cost in year 1), AWS (up to $1 billion in credits), xAI Grok ($0.42 per agency, to 2027-03-14), Perplexity, Box, ServiceNow, Snowflake and others [GSA OneGov list](https://itvmo.gsa.gov/onegov/). On 2026-09-10 GSA started the "next phase" with a 27-month OpenAI offer from 2026-10-01, open to state, local and tribal governments too [GSA release](https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026). Tag: Less important. Why: good conversation for Leidos and Onebrief, rarely a question.

### Security and accessibility rules
- 2025-02-14: StateRAMP announces the GovRAMP name. Tag: Can skip. [GovTech](https://govtech.com/news/stateramp-is-now-govramp-reflecting-broader-participation)
- 2025-08-27: NIST SP 800-53 Release 5.2.0. Tag: Can skip. [NIST](https://csrc.nist.gov/projects/risk-management/news)
- 2025-11-10: CMMC Phase 1 begins; 2026-07-13: Phase 2 suspended; no update as of 2026-11-10. Tag: Less important. [Hunton](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next)
- 2026-04-20: ADA Title II deadlines moved to 2027-04-26 (large governments) and 2028-04-26. Tag: More important for the counties. [Federal Register via govinfo](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm)
- 2026-06-25: FedRAMP CR26 announced, mandatory 2027-01-01; 2026-10-01: 20x Phase 4 begins. Tag: Less important. [FedRAMP CR26](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/)
- 2026-06-26: CJIS Security Policy 6.1 in effect; full compliance expected by 2027-10-01. Tag: Less important. [California DOJ](https://oag.ca.gov/system/files/media/2026-isrs-001.pdf); [NACo](https://naco.org/news/new-fbi-criminal-justice-information-services-cjis-security-rule-requirements)

### Virginia
- 2026-01-17: Governor Abigail Spanberger's first executive orders (Orders 1 to 10 are dated that day). 2026-03-25: Order 14 creates a Chief Energy Officer. Tag: Less important. [Executive actions](https://www.governor.virginia.gov/executive-actions/)
- 2026-07-01: a law signed in April 2025 takes effect that automatically seals records of offenses that ended in acquittal or dismissal; Fairfax added two positions in the Sheriff's office to do it (the budget prints it as "Senate Bill 2723"; I could not check the number). Tag: Less important (county records work). [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- 2026-09-18: Executive Order 22 sets a Virginia Data Center Accountability Framework with five pillars (transparency with communities, environment, affordability, clean energy and grid reliability, workforce), bans new state agency nondisclosure agreements about proposed data centers, orders a planning toolkit for local governments within 120 days, and refers to Virginia's "first-in-the-nation energy consumption tax" on data centers; it also creates the AI Task Force. Tag: More important for Loudoun. Why: it touches Loudoun's largest taxpayers. [EO 22](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf)
- 2026-10-23: Executive Directive 6 on AI cyber threats. Tag: Less important. [Executive actions](https://www.governor.virginia.gov/executive-actions/)

### The two counties
- 2025-03-18: Loudoun ends "by right" data centers (approval without a public vote); new data centers need a special exception with a public hearing and a board vote (vote 7 to 2, per search results; the county confirms the change was made in 2025). Tag: More important for Loudoun. [Loudoun Story](https://www.loudoun.gov/6408/Data-Centers-The-Loudoun-Story)
- 2026-05-05: Fairfax adopts its FY2027 budget: General Fund spending $5.97 billion, revenue $5.96 billion, real estate rate $1.12, positions down 105 to 13,755, more money for the Reserve for Economic Uncertainty to cover lost federal funding; it says federal funding cuts can no longer be backfilled. Tag: More important for Fairfax. [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- 2026-11-17: Loudoun's board pauses votes on legislative data center and electrical substation applications for up to 12 months (the most state law allows), retroactive to 2026-09-15 and affecting 33 active applications; staff review continues; it ends when the board adopts the Data Center Standards and Locations amendments, expected in summer 2027. Tag: More important for Loudoun. [Loudoun News Flash, 2026-11-18](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)
  - (Review 2026-12-23: the News Flash says the pause could affect 33 applications, not that it does; same source.)

### The companies and nonprofits
- Leidos: agreed on 2026-01-26 to buy ENTRUST Solutions Group (power and utility engineering, about 3,100 people) for about $2.4 billion and closed it on 2026-03-30 (search results only: [Nasdaq](https://www.nasdaq.com/press-release/leidos-completes-24-billion-acquisition-entrust-2026-03-30)). On 2026-11-03 it reported Q3 revenue of $4.63 billion (up 4%), $5.5 billion of bookings (book-to-bill 1.2), $49.6 billion backlog, lowered 2026 revenue guidance to $18.0 to $18.2 billion and raised earnings guidance. Tag: More important for Leidos. [Leidos Q3](https://finviz.com/news/413958/leidos-delivers-strong-third-quarter-and-enhances-full-year-guidance)
  - (Review 2026-12-23: the Q3 release on SEC EDGAR gives ENTRUST's acquisition date as 2026-03-27, not 2026-03-30 (the Nasdaq item's date), and $142 million of Q3 revenue from it; growth without acquisitions was 0.6%, and the guidance cut follows the 2026-10-05 move of two businesses into a joint venture with Altaris; https://www.sec.gov/Archives/edgar/data/1336920/000133692026000290/ldos100226q3pressreleaseex.htm.)
- Onebrief: Series C money in 2025 (2025-03-20, and a $20 million extension at a $1.1 billion valuation on 2025-06-18); $200 million Series D at $2.15 billion and the Battle Road Digital purchase (2026-01-23); IL5, IL6 and Top Secret authorizations for "AtomEngine" (2026-07-08); FedRAMP "Class D (High)" and GovRAMP High through Second Front Systems (2026-07-23 and 2026-11-24); an Army contract for the Next Generation Command and Control application ecosystem (2026-10-19). These are headlines from Onebrief's own media page. Tag: More important for Onebrief. [Onebrief Media Center](https://www.onebrief.com/media-center)
  - Note: FedRAMP's own page says the Class D (High) pilot starts in January 2027, so ask what the July 2026 "Class D" label means if it comes up.
  - (Review 2026-12-23: the Series D and Battle Road Digital were announced 2026-01-13; 2026-01-23 is the date of Onebrief's own copy. Class D is FedRAMP's new name for High under the 2026 rules, and the January 2027 pilot is for the 20x path, so the July label is a High certification, not a conflict; https://www.fedramp.gov/brand/fedramp-marketplace/marketplace-designations/.)
- Recidiviz in 2026: named to Fast Company's Most Innovative Companies (2026-03-24); first federal partner (Bureau of Prisons, First Step Act time credits); first jail and city contract (New York City, Rikers Island tablets); Colorado partnership moved more than 16,000 release dates earlier; its Meetings Module, which drafts case notes from transcripts, was launched by seven agencies; more than 100 staff and a new forward-deployed engineering team. Tag: More important for Recidiviz. [Recidiviz blog](https://www.recidiviz.org/blog); [Recidiviz 2026](https://www.recidiviz.org/updates/2026-a-year-of-milestones)
  - (Review 2026-12-23: the post credits the 16,000 earlier release dates to the Colorado Department of Corrections' updated earned time policy, which Recidiviz supports with a course catalog in its app; "seven state agencies"; same source.)
- Ethicrithm: named a "Global Product Challenger" in two categories of ISG's 2026 study of Palantir ecosystem partners. Tag: Less important. [Ethicrithm home](https://www.ethicrithm.com/)

### Coming up (useful for "what do you see next?")
2027-01-01 FedRAMP CR26 mandatory; 2027-03-19 the CR ends; 2027-04-26 ADA Title II deadline for Fairfax and Loudoun; 2027-06-11 last new Rev5 FedRAMP applications; summer 2027 Loudoun data center standards; 2027-10-01 CJIS compliance.

### Gaps
- New Virginia laws from the 2025 and 2026 sessions on AI and on the data center energy consumption tax (bill numbers, rates, dates): not verified, because the search budget ran out. Check LIS before using them.
- Any American Forests or Oddball news in 2025 to 2026: not found.

---

## 5. Two 60-second spoken answers to "What do you know about our industry?"

### 5.1 For a county government (Fairfax or Loudoun) [154 words]
"Counties like yours run on a July 1 fiscal year, and most of the money is local. In Fairfax, real estate taxes are about 65 percent of General Fund revenue, so the budget follows home values, and the board adopts it each spring. In Loudoun, data centers pay a large share of the taxes, which is why the board is rewriting its data center rules. The last two years were hard on this region. The 43-day federal shutdown in 2025 and about 12,400 lost federal jobs in Northern Virginia slowed the local economy, and federal changes to SNAP and Medicaid add work for human services staff. So budgets are careful, and every program has to show results. That is where data work matters: clear performance measures, grant reports that hold up, dashboards that meet the new accessibility rule, and records requests answered on time. I want to help you show what each dollar achieves."

Swap-in sentences:
- **Fairfax (Statistical and Data Specialist II):** "Fairfax adopted a $5.97 billion General Fund budget for FY2027 that cut 105 positions, so a division like Domestic and Sexual Violence Services has to prove its impact to grant funders with numbers that are accurate and protect victims' privacy."
- **Loudoun (Data Analyst, Mental Health, Substance Abuse and Developmental Services):** "Loudoun's board paused votes on new data center applications in November 2026, and since data centers carry so much of the tax base, programs like behavioral health need outcome data that shows which services work."
- **Loudoun (IT Technician, Parks, Recreation and Community Services):** "For Parks and Recreation, good IT means the registration and payment systems work at every front desk, with each ticket tracked and the tip sheets kept current, because residents feel any outage at once."

### 5.2 For a company or nonprofit that sells to government [152 words]
"Selling to government means your money arrives on the customer's calendar. Federal agencies start their year on October 1, and right now they are running on a continuing resolution through March 19, 2027, after a record 43-day shutdown in 2025. That slows new awards, so companies watch bookings, backlog and book-to-bill closely; Leidos reported a book-to-bill of 1.2 last quarter. The buyers have changed too. DOGE cut contracts and staff in 2025, the FAR rewrite makes fixed price the default, and GSA's OneGov deals put AI tools from many vendors at one low price. Security is the price of entry: FedRAMP moves to its new 20x rules in January, and defense work adds CMMC, though its third-party phase is paused. States and counties buy on a July 1 year and often pay nonprofits through contracts and grants. What wins now is proof: measured outcomes, clean data and software that people actually use."

Swap-in sentences:
- **Recidiviz:** "Recidiviz earns revenue from about twenty corrections agencies plus philanthropy, and in 2026 it added the Bureau of Prisons for First Step Act time credits and New York City's jails, so measuring impact well is how it keeps both kinds of funders."
- **Oddball:** "Oddball runs the platform under VA.gov and works on CMS systems, and this team is replacing legacy Medicare claims processing, which is the kind of modernization agencies keep funding even on a tight budget."
- **Onebrief:** "Onebrief sells planning software to military staffs, raised a $200 million Series D at a $2.15 billion valuation in January 2026, and now lists authorizations up to Top Secret networks, so its numbers look like a SaaS company's with a defense customer."
- **Leidos:** "Leidos ended the third quarter with $49.6 billion in backlog and about $18 billion in expected 2026 revenue, and its Homeland sector lived through the DHS funding lapse from February 14 to April 30, 2026."
- **Ethicrithm:** "Ethicrithm delivers Palantir Foundry and AIP projects, mostly for commercial clients so far, so a deployment only counts when it moves the client's own operating numbers."
- **American Forests:** "American Forests is funded by donors and corporate partners, and its new Impact Hub has to show each funder what its money planted, so every agreement and tree allocation has to match across program, finance and fundraising systems."
  - (Review 2026-12-23: government grants were also about 30% of revenue in the year to 2024-09-30, per its Form 990; https://docs.candid.org/990/530/530196544/530196544_2024_202531929349300508_990.pdf.)

---

## 6. Five terms to define without notes

1. **Fiscal year.** Tag: More important. Definition: the 12-month period a government budgets for. Example: Fairfax's FY2027 runs from July 1, 2026 to June 30, 2027, while the federal FY2027 began on October 1, 2026.
2. **Continuing resolution (CR).** Tag: More important. Definition: a temporary law that keeps agencies funded at about last year's level when Congress has not passed full-year spending bills, which usually blocks new programs. Example: the CR signed on December 12, 2026 funds most federal agencies through March 19, 2027.
3. **Book-to-bill ratio.** Tag: More important. Definition: new contract value booked in a period divided by revenue in that period; above 1.0 means backlog, the signed work still to deliver, is growing. Example: Leidos booked $5.5 billion on $4.63 billion of revenue in Q3 2026, a book-to-bill of 1.2, and ended with $49.6 billion of backlog.
4. **FedRAMP certification.** Tag: Less important. Definition: the federal government's one-time security review of a cloud service, which each agency then reuses when it authorizes its own use. Example: under the 2026 rules, every certified provider must follow the new FedRAMP 20x rules from January 1, 2027.
5. **FOIA request (Virginia).** Tag: More important. Definition: a request from a Virginia citizen or media outlet for a public body's records, which must be answered within 5 working days, or 7 more with a stated reason. Example: a resident asks Loudoun for a spreadsheet of permits, and the county must send it, withhold parts citing the code section, say it does not exist, or take the extension, and may charge its actual cost.

---

## 7. The 3 facts to know first (all More important)

1. **The money calendar and where it stands.** Federal year October 1, county year July 1. After the record 43-day shutdown (October 1 to November 12, 2025), a brief lapse (January 31 to February 3, 2026) and a DHS shutdown (February 14 to April 30, 2026), federal agencies now run on a CR through March 19, 2027. [CRFB FY2026](https://crfb.org/blogs/appropriations-watch-fy-2026); [CRFB FY2027](https://www.crfb.org/blogs/appropriations-watch-fy-2027)
2. **Northern Virginia's local squeeze.** The region lost 12,400 federal jobs in 2025 (13.1%); Fairfax relies on real estate taxes for 64.6% of General Fund revenue and cut 105 positions in FY2027; Loudoun relies heavily on data center taxes ($794.8 million in data center computer equipment taxes alone in the FY2026 proposal) and paused data center votes on November 17, 2026. [Fairfax Overview](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf); [Loudoun revenue](https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF); [Loudoun pause](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)
   (Review 2026-12-23: the FY 2027 Adopted Budget gives $879.1 million, and about $1.3 billion with data center real property tax; https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document.)
3. **Rule deadlines that touch data work.** ADA Title II web accessibility (WCAG 2.1 AA) for Fairfax and Loudoun by April 26, 2027; FedRAMP's new rules mandatory January 1, 2027; CMMC third-party assessments paused since July 13, 2026; federal agencies must apply minimum safeguards to high-impact AI under M-25-21. [govinfo](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm); [FedRAMP CR26](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/); [Hunton](https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next); [M-25-21](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf)

---

## 8. Twelve practice questions with short answers

1. **When does each fiscal year start, and why does it matter to you?** (More important) Federal October 1, Virginia and its counties July 1. It decides when money is approved, so it decides when projects start and when reports are due.
2. **What happens to a contractor in a shutdown?** (More important) Agencies send stop-work orders, work pauses, and unlike federal employees, contractors have no guaranteed back pay. Companies track the costs to claim an adjustment later.
3. **What is a continuing resolution, and what is the current one?** (More important) A stopgap funding law at last year's level. H.R. 1520, signed December 12, 2026, runs to March 19, 2027.
4. **Leidos booked $5.5 billion on $4.63 billion of revenue. What is the book-to-bill, and what does it tell you?** (More important) 1.2. It booked more than it billed, so backlog grew; check whether the bookings are funded and whether any are protested.
5. **Why does fixed price matter more after April 2026?** (Less important) The FAR overhaul makes fixed price the default, and Executive Order 14402 requires agency head approval for other types above $10 million at most agencies ($100 million at DoD). Pricing risk moves to the vendor.
   (Review 2026-12-23: at or above each amount, per the RFO Part 16 page.)
6. **How much of Fairfax's General Fund comes from real estate taxes, and what does one cent of the rate raise?** (More important) 64.6% in FY2027; one cent is about $35.15 million.
7. **Why is Loudoun careful about data center revenue?** (More important) One industry pays a large share of taxes (data center computer equipment tax alone was $794.8 million of a $3.0 billion General Fund in the FY2026 proposal), equipment values change fast, and the board paused data center votes on November 17, 2026 while it writes new standards.
   (Review 2026-12-23: in the FY 2027 Adopted Budget it is $879.1 million of $3.218 billion (27.3%), about $1.3 billion (40%) with data center real property tax, and the county keeps a Revenue Stabilization Fund for shortfalls in that revenue; https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document.)
8. **When must a large county's website and dashboards meet WCAG 2.1 AA?** (More important) April 26, 2027, after DOJ's April 20, 2026 extension. Smaller governments by April 26, 2028.
9. **A resident asks for data under Virginia FOIA. What is your clock?** (More important) 5 working days to send it, withhold parts with the code section, say it does not exist, or take 7 more working days with a reason; charges are actual cost, with an estimate on request and a possible deposit over $200.
10. **Does the Virginia Consumer Data Protection Act apply to the county?** (Can skip) No. It exempts state agencies and political subdivisions, and also nonprofits.
11. **How would you define recidivism for an impact study?** (More important for Recidiviz) Pick the event (rearrest, reconviction or return to prison), the window (for example 3 years) and the starting group (people released in a given year), then keep them fixed. BJS found 62% rearrested within 3 years in its 34-state study.
12. **Where should AI be used in government work, and where not?** (More important) For narrow language tasks with human review, such as drafting case notes or sorting requests. Not as the main basis for decisions about people's rights or liberty, which M-25-21 calls high-impact and which Recidiviz keeps on rules-based tools.

---

## 9. Sources

All opened on 2026-12-23 unless marked otherwise.

### Opened
| Title | URL | Published | Opened |
|---|---|---|---|
| CRFB, Appropriations Watch: FY 2027 | https://www.crfb.org/blogs/appropriations-watch-fy-2027 | updated 2026-12-14 | 2026-12-23 |
| CRFB, Appropriations Watch: FY 2026 | https://crfb.org/blogs/appropriations-watch-fy-2026 | updated 2026-06-11 | 2026-12-23 |
| Fairfax County, FY 2027 Adopted Budget Plan (Overview), PDF | https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf | budget adopted 2026-05-05 | 2026-12-23 |
| Fairfax County, Board of Supervisors Adopts FY 27 Budget, Reduces Real Estate Tax Rate | https://www.fairfaxcounty.gov/budget/board-supervisors-adopts-fy-27-budget-reduces-real-estate-tax-rate | 2026-05-05 | 2026-12-23 |
| Loudoun County, FY 2026 Proposed Budget, General Fund Revenue and Trends, PDF | https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF | early 2025 (FY2026 proposed) | 2026-12-23 |
| Loudoun County, Data Centers: The Loudoun Story | https://www.loudoun.gov/6408/Data-Centers-The-Loudoun-Story | no date shown | 2026-12-23 |
| Loudoun County, Data Centers: Tax Revenues and County Budget | https://www.loudoun.gov/6409/Data-Centers-Tax-Revenues-County-Budget | no date shown | 2026-12-23 |
| Loudoun County News Flash, Board pauses data center and substation applications | https://www.loudoun.gov/m/newsflash/Home/Detail/10993 | 2026-11-18 | 2026-12-23 |
| Code of Virginia § 59.1-576 (VCDPA scope and exemptions) | https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/ | current code | 2026-12-23 |
| Code of Virginia § 2.2-3704 (FOIA requests and charges) | https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/ | last amended 2023 | 2026-12-23 |
| Code of Virginia § 15.2-2503 (county budget deadline) | https://law.lis.virginia.gov/vacode/title15.2/chapter25/section15.2-2503/ | current code | 2026-12-23 |
| Library of Virginia, Records Management | https://old.lva.virginia.gov/agencies/records | footer 2024 | 2026-12-23 |
| Governor of Virginia, Executive Actions | https://www.governor.virginia.gov/executive-actions/ | list through 2026-12-18 | 2026-12-23 |
| Virginia Executive Order 22 (2026), PDF | https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf | 2026-09-18 | 2026-12-23 |
| Federal Register (govinfo), Extension of Compliance Dates for ADA Title II web rule, 2026-07663 | https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm | 2026-04-20 | 2026-12-23 |
| FedRAMP, Propelling Change: FedRAMP Launches Consolidated Rules for 2026 | https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/ | 2026-06-25 | 2026-12-23 |
| FedRAMP, The latest on FedRAMP 20x Phase 4 | https://www.fedramp.gov/20x/phase4/ | no date shown | 2026-12-23 |
| FedRAMP, FedRAMP Built a Modern Foundation in FY25 to Deliver Massive Improvements in FY26 | https://www.fedramp.gov/2025-09-30-fedramp-built-a-modern-foundation-in-fy25-to-deliver-massive-improvements-in-fy26/ | 2025-09-30 | 2026-12-23 |
| NIST CSRC, Risk Management news | https://csrc.nist.gov/projects/risk-management/news | items to 2025-08-27 | 2026-12-23 |
| NIST CSRC, SP 800-171 Rev. 3 | https://csrc.nist.gov/pubs/sp/800/171/r3/final | 2024-05-14 (older; unchanged) | 2026-12-23 |
| Hunton Andrews Kurth, CMMC Phase 2 Remains Paused: What's Next? | https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next | 2026-11-10 | 2026-12-23 |
| California DOJ, Information Bulletin 2026-ISRS-001 (CJIS Security Policy 6.1), PDF | https://oag.ca.gov/system/files/media/2026-isrs-001.pdf | 2026-07-24 | 2026-12-23 |
| NACo, New FBI CJIS Security Rule Requirements (sponsored) | https://naco.org/news/new-fbi-criminal-justice-information-services-cjis-security-rule-requirements | 2026-01-06 | 2026-12-23 |
| OMB, M-25-21 Accelerating Federal Use of AI, PDF | https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf | 2025-04-03 | 2026-12-23 |
| White House, America's AI Action Plan, PDF | https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf | July 2025 | 2026-12-23 |
| White House, OMB Advances Revolutionary FAR Overhaul with Formal Publication of Regulatory Changes | https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/ | 2026-06-25 | 2026-12-23 |
| Acquisition.gov, Revolutionary FAR Overhaul | https://www.acquisition.gov/far-overhaul | updated 2026-07-28 | 2026-12-23 |
| Acquisition.gov, FAR Overhaul Part 16 (Types of Contracts) | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | includes EO 14402 of 2026-04-30 | 2026-12-23 |
| GSA, GSA Expands OneGov AI Offerings with Discounted, Consumption-Based Access to OpenAI's ChatGPT | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026 | 2026-09-10 (updated 2026-09-29) | 2026-12-23 |
| GSA ITVMO, OneGov agreements | https://itvmo.gsa.gov/onegov/ | no date shown | 2026-12-23 |
| FOX 5 DC, DOGE's official July 4 expiration date leaves a lasting legacy | https://www.fox5dc.com/news/doge-july-4-expiration | 2026-07-05 | 2026-12-23 |
| Leidos, Q3 2026 results release (copy on Finviz) | https://finviz.com/news/413958/leidos-delivers-strong-third-quarter-and-enhances-full-year-guidance | 2026-11-03 | 2026-12-23 |
| Recidiviz, home page | https://www.recidiviz.org/ | no date shown | 2026-12-23 |
| Recidiviz, blog index | https://www.recidiviz.org/blog | posts to 2026-12-17 | 2026-12-23 |
| Recidiviz, The Same Side of the Table: Why Recidiviz is a Nonprofit | https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit | 2026-07-09 | 2026-12-23 |
| Recidiviz, 2026: A Year of Milestones | https://www.recidiviz.org/updates/2026-a-year-of-milestones | 2026-12-17 | 2026-12-23 |
| Recidiviz, Why We Don't Use AI to Classify People in Prisons | https://www.recidiviz.org/updates/why-we-dont-use-ai-to-classify-people-in-prisons | 2026-11-02 | 2026-12-23 |
| Oddball, home page | https://oddball.io/ | no date shown | 2026-12-23 |
| Onebrief, home page | https://www.onebrief.com/ | no date shown | 2026-12-23 |
| Onebrief, Media Center | https://www.onebrief.com/media-center | items to 2026-11-24 | 2026-12-23 |
| Ethicrithm, home page | https://www.ethicrithm.com/ | no date shown | 2026-12-23 |
| Ethicrithm, About | https://www.ethicrithm.com/about | no date shown | 2026-12-23 |
| American Forests, About Us | https://www.americanforests.org/about-us/ | no date shown | 2026-12-23 |
| CSG Justice Center, Justice Counts | https://justicecounts.csgjusticecenter.org/ | no date shown | 2026-12-23 |
| BJS, Recidivism of Prisoners Released in 34 States in 2012: A 5-Year Follow-Up Period (2012 to 2017) | https://bjs.ojp.gov/library/publications/recidivism-prisoners-released-34-states-2012-5-year-follow-period-2012-2017 | 2021-07-29 (older) | 2026-12-23 |
| Federal Bureau of Prisons, First Step Act | https://www.bop.gov/inmates/fsa/ | no date shown | 2026-12-23 |
| GovTech, StateRAMP Is Now GovRAMP, Reflecting Broader Participation | https://govtech.com/news/stateramp-is-now-govramp-reflecting-broader-participation | 2025-02-14 | 2026-12-23 |

### Seen only in search results on 2026-12-23 (not opened, or the site refused automated reading)
| Title | URL | Published |
|---|---|---|
| DoD CIO, About CMMC (refused, HTTP 403) | https://dodcio.defense.gov/CMMC/About/ | not shown |
| FBI, CJIS Security Policy Resource Center (refused, HTTP 403) | https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center | not shown |
| Federal News Network, Pentagon suspends CMMC phase two requirements, launches review of program | https://federalnewsnetwork.com/cybersecurity/2026/07/pentagon-suspends-cmmc-phase-two-requirements-launches-review-of-program/ | July 2026 |
| GovConWire, Leidos Books $5.5B in Q3 Awards, Raises Full-Year Outlook (refused, HTTP 403) | https://www.govconwire.com/articles/leidos-q3-2026-earnings-guidance-raise | November 2026 |
| StockStory, LDOS Q3 deep dive | https://stockstory.org/us/stocks/nyse/ldos/news/earnings-call/ldos-q3-deep-dive-revenue-shortfall-and-guidance-reset-as-defense-and-energy-accelerate | November 2026 |
| Nasdaq, Leidos completes $2.4 billion acquisition of ENTRUST | https://www.nasdaq.com/press-release/leidos-completes-24-billion-acquisition-entrust-2026-03-30 | 2026-03-30 |
| Washington Technology, Shutdown's ripple effect: Contractors, small businesses face devastating economic hit | https://www.washingtontechnology.com/companies/2025/10/shutdowns-ripple-effect-contractors-small-businesses-face-devastating-economic-hit/408565/ | October 2025 |
| Federal News Network, Vendors starting to take shutdown-related austerity measures | https://federalnewsnetwork.com/government-shutdown/2025/10/vendors-starting-to-take-shutdown-related-austerity-measures/ | October 2025 |
| NIST, NIST Releases Revision to SP 800-53 Controls | https://csrc.nist.gov/news/2025/nist-releases-revision-to-sp-800-53-controls | August 2025 |
| Brookings, New OMB memos signal continuity in federal AI policy | https://www.brookings.edu/articles/new-omb-memos-signal-continuity-in-federal-ai-policy/ | April 2025 |
| OMB, M-26-04 Increasing Public Trust in AI Through Unbiased AI Principles, PDF | https://www.whitehouse.gov/wp-content/uploads/2025/12/M-26-04-Increasing-Public-Trust-in-Artificial-Intelligence-Through-Unbiased-AI-Principles-1.pdf | 2025-12-11 |
| Wiley, FAR Council Begins Rulemaking to Implement FAR Overhaul, Proposing Revisions to 20 FAR Parts | https://www.wiley.law/alert-FAR-Council-Begins-Rulemaking-to-Implement-FAR-Overhaul-Proposing-Revisions-to-20-FAR-Parts | 2026-06-23 |
| SBA Office of Advocacy, recommends DOJ withdraw ADA accessibility rule for small governments | https://advocacy.sba.gov/2026/06/23/advocacy-recommends-that-doj-withdraw-ada-accessibility-rule-for-small-governments/ | 2026-06-23 |
| Holland and Knight, Loudoun County, Virginia Eliminates By-Right Data Center Development | https://www.hklaw.com/en/insights/publications/2025/04/loudoun-county-virginia-eliminates-by-right-data-center-development | 2025-04-04 |
| Loudoun County News Flash 10874 (by-right data centers) | https://www.loudoun.gov/CivicAlerts.aspx?AID=10874 | 2025 |
| Loudoun County FAQ on data center revenue (the page returned 404 when opened) | https://www.loudoun.gov/FAQ.aspx?QID=1791 | not shown |

### Local files read on 2026-12-23
- Saved postings in `career-data/jds/`: `020-2026-12-17_fairfax-county_statistical-and-data-specialist-ii.md`, `041-2026-12-18_loudoun-county_data-analyst.md`, `052-2026-12-18_loudoun-county_it-technician.md`, `035-2026-12-18_recidiviz_impact-analytics-data-analyst.md`, `130-2026-12-22_oddball_integration-engineer.md`, `078-2026-12-22_onebrief_business-intelligence-analyst.md`, `053-2026-12-18_leidos_growth-operations-analyst.md`, `098-2026-12-22_ethicrithm_foundry-deployment-strategist.md`, `088-2026-12-22_american-forests_data-systems-administrator.md`.
- Site material: `site/data/q/govdata.js`, `site/data/guide/analyst.js` (section `ana-gov`), `site/data/guide/dc-tech.js` (section `it-hire`), `site/data/interview/revops-topics-1.js` (topics `govpipe`, `capture`, `colors`, `feddata`).
