# Job search, 2026-12-24

The daily routine ran from the latest main: the scanner, the JazzHR reader, the rules step (`tools/prescreen.mjs`) on the new postings and on the jobs the scanner dropped, a reading on the employer's own site of the postings the tools could not open, and full evaluations. Verdicts are in `career-data/data/pipeline.md` as notes dated 2026-12-24. Evaluated jobs are rows 208 to 214 of the tracker. Failed postings moved to Processed with the reason. No application was drafted or sent today, and no tailored CV was made: the next batch makes them. The 2026-12-23 report (`research_notes/job-search-2026-12-23/REPORT.md`) has the batches and the earlier searches.

## 1. Sources

| Source | What was read | Result |
|---|---|---|
| Scanner (`node scan.mjs`) | 49,158 jobs on 213 companies and 6 job boards | 37 new postings went to the rules step |
| Rules step on new postings (`node tools/prescreen.mjs --write`) | 37 postings | 5 read first, 5 maybe, 18 skipped (pay 7, years 6, level 4, field 4, low score 3, place 1; some for more than one reason), 9 not read. Of the 10 read first or maybe, 3 went to full evaluation and 7 failed on reading. |
| Rules step on dropped jobs (`node tools/prescreen.mjs --dropped --write`) | 2,125 jobs the scanner dropped; 26 pass the rules | 2 maybe (both failed on reading), 8 skipped, 16 not read |
| JazzHR reader (`node tools/jazzhr-sitemap.mjs`) | 104,800 links on 7,273 boards; 3,970 pass the title filter | new links on 48 boards: 59 outside the area, 1 closed; 0 added |
| Postings the tools could not read | 22 of the 25, on the employer's own site (2 helpers) | 16 read: 4 went to full evaluation, 12 failed; 6 not reached (section 5) |
| Full evaluations (`oferta`) | 7 postings, reports 208 to 214 | 3 Apply, 3 Consider, 1 skip |

The board sweep (`tools/board-sweep.mjs`) did not run: the board list it reads was not on this computer. The wider sources in `_custom.md` (web searches and boards read by hand) were not searched today.

## 2. Apply (3, best first)

| Score | Company | Role | Place | Pay | Report | Notes |
|---|---|---|---|---|---|---|
| 4.1 | Litify | [Associate Technical Architect (AI Agents)](https://job-boards.greenhouse.io/litify/jobs/8430337) | Remote US ("Anywhere, USA"); staff in New York City and New Jersey are the exception | $95,000-$115,000 base plus bonus | 208 | Forward deployed work: build legal AI agents on AWS and Salesforce and deploy them at customer firms. Asks 2+ years. Gaps: hands-on AWS (IAM, serverless) and Salesforce. The posting gives the travel share as "[X]%", so ask at the first call. First published 2026-11-30. |
| 3.6 | Sumo Logic | [PreSales Solutions Engineer](https://job-boards.greenhouse.io/sumologic/jobs/8318216) | Remote US | $114,000-$133,000 base | 209 | Ask first: a form for this job was filled on 2026-12-15 (section 6). Asks 3+ years. Gaps: Proof of Value work, presales selling, hands-on SIEM and security tools. First published 2026-11-17; no deadline. |
| 3.5 | Nestle USA | [Technical Project Manager](https://jobdetails.nestle.com/job/Arlington-Technical-Project-Manager-VA-22209/1463618433/) (req 430348) | Arlington, VA; office days not stated | $103,556.93-$142,976.05 plus bonus | 211 | Leads cross-functional teams on product Innovation and Renovation projects. Asks 3+ years of project management, coordination or execution. Gaps: no project manager title in the CV; project tools and schedules. Posted 2026-12-04. |

## 3. Consider (3)

| Score | Company | Role | Place | Pay | Report | Why not Apply |
|---|---|---|---|---|---|---|
| 3.2 | Actabl (ASG) | [Enterprise Customer Success Manager](https://job-boards.greenhouse.io/asgjobs/jobs/8986714002) | Remote US; travel about once a month, up to 3 days | $105,000-$115,000 base plus bonus | 213 | Asks 5+ years of customer success or account management with enterprise customers, a hospitality background, ChurnZero and Salesforce. About 10 hotel accounts. First published 2026-12-23. |
| 3.0 | Tanium | [Quoting Operations Analyst](https://job-boards.greenhouse.io/tanium/jobs/8510284) | Hybrid, at least 3 days a week in one of 5 offices; Reston, VA is one | $68,000-$104,000 base plus equity | 210 | Quoting, renewals and Marketplace deals in Salesforce CPQ for the sales teams. Asks 1-3+ years in sales, sales support or deal management, which would be new. First published 2026-12-23. |
| 3.0 | Inova Health | [User Support Systems Administrator (Smart Square)](https://elar.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/690304) | Falls Church, VA (Inova System Office), day shift; work model not stated | $63,336-$103,230 | 212 | Support, releases, configuration, reports and training for a staff scheduling system. Asks 4 years as a scheduling-workflow expert, preferably in health care. Applications close 2026-12-26 at 3:45 p.m. |

Skipped after the full evaluation: Keeper Security [Customer Success Manager, Mid-Market](https://job-boards.greenhouse.io/keepersecurity/jobs/4566956009) (2.7, report 214). It is a renewals seat against a revenue quota, its form screens for closed SaaS renewals, and pay is not posted. Keeper's SLED posting has the same requirements and was filed as a fail.

## 4. Near misses and notable fails

- Pay above the $150,000 ceiling: Harvey Data Operations Engineer ($148,000-$203,000, also 5+ years), Reddit Front End Software Engineer ($164,200-$229,900), Reddit Full-Stack Software Engineer, Tailscale, Capital One Cloud Engineer 4, BETA Technologies, and two people-manager jobs at Grafana Labs and Fivetran.
- Too many years asked: ServiceNow Customer Success Executive (7+), Cyware Cybersecurity Sales Engineer (7+), Neuron7.ai Program Manager (10+), Sonatype Sales Engineer and Associate Sales Engineer (15+), Polygon Labs Forward Deployed Engineer, Payments (5+ and US payment rails), Fivetran Developer Experience Program Manager (5+; it also failed on 2026-12-17), Dot Compliance Customer Success Manager (5+, life sciences), Tapcheck Lead Customer Success Manager (5+, lead level).
- Amplemarket Solutions Engineer: asks 3+ years in a senior technical customer-facing role at a B2B SaaS company; remote in Europe or the USA; pay not posted.
- Litify Enterprise Program Manager (ELM): $140,000-$155,000 for a seasoned enterprise program manager. Litify's Associate Technical Architect (report 208) is the better Litify job.
- Worldly Account Manager, Supply Chain ESG ($110,000-$125,000): quota-carrying account management.
- Compass Group Field Systems Engineer ($86,000-$90,000): field work with late hours; 3 years of point-of-sale support.
- Southland Industries Project Manager in Northern Virginia ($91,000-$126,000): 5+ years in construction.
- Fieldguide Implementation Consultant, Audit ($115,000-$130,000): years in audit asked; travel 25%.
- Inova Health Logistics Resource Coordinator and Resource Coordinator: hospital supply-room ordering and stocking on site; 3 years of experience asked; hourly pay.
- Lowe's Services Project Coordinator ($17.73-$29.61 an hour): installation scheduling by phone; posted 2026-11-16.
- Cash App Disputes Resolution Specialist: complaints from regulators and the BBB; 3+ years of conflict resolution.
- Goodstack Grant Operations Administrator: a contract for administrative and data-entry work; the US states it lists leave out Virginia.
- Yurts (Legion) Mission Success Manager: a standing posting; the employer says it is not hiring for it now.
- Low-paid support and call jobs: CGS Nexus night-shift technical support ($16 an hour), Davinci Virtual client specialist ($16 an hour, training in Utah), Arkscale cold-email lead generation (commission only).
- Not the target field or level: Litify and Stripe account executive jobs, Proxima AI Scientist, a Volga Partners clinical AI evaluation job for Latin America, and a Nextech Systems lead test engineer job.

## 5. Blocked or not reached

- Cloudflare stopped the scanner (HTTP 429) part way through these Workday boards: Clark Construction (20 of 431 jobs), Comcast (80 of 595), NTT Global Data Centers (120 of 230), nVent (20 of 557), Southland Industries (120 of 473) and Vantage Data Centers (100 of 140). Microsoft's Virginia board stopped on HTTP 429 after its first query, so the queries analyst, program manager, datacenter, data center, support and operations did not run. Nothing was retried around the block.
- Cut short at the page limit in `portals.yml`: Lenovo (304 postings), Eaton (2,000 of 2,274), Micron (2,000 of 3,070) and Himalayas (1,000).
- The scanner has no reader for 18 companies set to web search: OpenAI, LivePerson, Talkdesk, Genesys, Salesforce, Langfuse, Cognigy, Make.com (Celonis), Vinted, Revolut, Bosch, Shopify, Aiven, Zendesk, MessageBird, Tiqets, Zep AI and Maxim AI. They were not searched today.
- Not read on the employer's site:
  - AbsenceSoft Customer Success Manager II: its Rippling board returned HTTP 403. absencesoft.com lists the job as remote US, and Built In shows $76,000-$95,000. It waits in `pipeline.md` to be opened by hand.
  - CrowdStrike DevOps Engineer: CrowdStrike's Workday returned HTTP 403, and Built In shows the listing removed on 2026-12-23.
  - CAS SA51P3 Customer Success Manager: its UKG board shows only an unsupported-browser notice.
  - Optum Reporting and Portfolio Data Analyst: not found on UnitedHealth Group's site.
  - INTOO Software Engineer III, 2 postings: INTOO's job board link returns HTTP 404.
- Not read on purpose: a behavioral-health call-taker job (We Work Remotely returned HTTP 403) and two Inova Perioperative Support Specialist 1 postings (clinical).
- ServiceNow's site showed a Cloudflare check after two reads, so no more requests went to it.

## 6. Open questions for the owner

- Sumo Logic PreSales Solutions Engineer (job 8318216, report 209): the 2026-12-16 report says its form was filled on 2026-12-15 and the submission was never confirmed. Was it sent? Until you say, its tracker row stays Evaluated.
- Inova Health's Smart Square posting (report 212) closes on 2026-12-26, so it needs a yes or no before then.
