# Missed sources and openings: deep research, 2026-12-15

This follows `REPORT.md` in this folder. A research run searched five angles:
- the Loudoun and Prince William data center ecosystem;
- Dulles corridor employers;
- remote-US data and infrastructure software companies;
- Mandarin-bilingual employers;
- channels: staffing firms, associations, workforce boards and job fairs.

**How the openings were checked.** On 2026-12-15 I re-opened every posting in sections 2 and 3 on the employer's own hiring system. `check-liveness.mjs` found all 25 of them active. The only "uncertain" result was a print-only copy of the Manassas posting, and its regular page is active. Pay, years and location come from the posting text or the employer's public job record. "Research figures" marks the few facts I did not re-read myself.

**How the scores were made.** These are quick triage scores from `career-data/modes/_brief.md`, not full evaluations. Full evaluations earlier ran 0.1 to 0.7 lower. When a posting gives no pay, career-ops leaves pay out of the score, which pushes the score up. Those scores carry a `*`.

## 1. Act first

**Bechtel, Supply Chain Specialist (requisition 302202), Reston.**
- Bechtel's own page closes it at 06:00 UTC on 2026-12-18, which is 1 a.m. Eastern.
- Treat Thursday 2026-12-17 as the last day to apply.

## 2. New openings inside your hard limits (ranked by quick score)

| # | Employer | Title | Job ID | Location | Base pay as posted | Years asked | Score | Weakest point | Link |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Yugabyte | Technical Support Engineer | 4683728006 | Remote, Americas (Central time preferred) | Not posted ("competitive") | None stated ("technical background in any discipline") | 4.8* | Pay unknown. Open since 2026-05-22, so it may be an always-open posting | https://job-boards.greenhouse.io/yugabyte/jobs/4683728006 |
| 2 | Backblaze | Solutions Engineer (AI and application storage) | 5456407008 (req 342) | Remote, US | $99,000 to $108,000 plus variable pay and stock | None stated | 4.7 | Wants direct customer-facing work (solutions engineering, support, TAM or consulting) | https://job-boards.greenhouse.io/backblaze/jobs/5456407008 |
| 3 | Backblaze | Same job, higher pay band | 5482299008 (req 370) | Remote, US | $128,000 to $144,000 plus variable pay and stock | None stated | 4.5 | Same text as #2; apply to one and ask which level fits | https://job-boards.greenhouse.io/backblaze/jobs/5482299008 |
| 4 | Honeycomb | Forward Deployed Engineer | 5492289008 (req 1114) | Remote, US | $112,000 to $148,000 (OTE $140,000 to $185,000) | 3+ | 4.6 | Observability depth (tracing, SLOs) and instrumenting apps | https://job-boards.greenhouse.io/honeycomb/jobs/5492289008 |
| 5 | Elastic | Analytics Engineer, HR Analytics | 8244449 (req R12486) | United States (Elastic works distributed) | Not posted | 2+ building GCP data pipelines | 4.6* | HR and recruiting data modeling | https://job-boards.greenhouse.io/elastic/jobs/8244449 |
| 6 | SingleStore | Support Engineer | 8230462 | Remote, US; hours 9 a.m. to 6 p.m. Pacific (noon to 9 p.m. Eastern) | $90,000 to $130,000 | 4+ customer-facing technical support | 4.5 | 4+ years of support; MySQL-style databases | https://job-boards.greenhouse.io/singlestore/jobs/8230462 |
| 7 | Tailscale | Customer Reliability Engineer | 4715160005 | Remote, US | $115,000 to $144,000 | 4+ in support or escalation | 4.3 | 4+ years of support; the form asks for your years | https://job-boards.greenhouse.io/tailscale/jobs/4715160005 |
| 8 | Holder Construction | Project Controls - Engineer | 4320899009 (req 356) | Manassas, VA, in person (CloudHQ MCC7 data center build) | Not posted; form asks your desired salary | None stated | 4.1* | No construction cost background; open since 2026-07-15 | https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009 |
| 9 | Holder Construction | Cost Engineer | 4469392009 (req 589) | Bristow, VA, in person (about 18 miles in a straight line) | Not posted; form asks your desired salary | None stated | 4.1* | Same as #8 | https://job-boards.greenhouse.io/holderconstruction/jobs/4469392009 |
| 10 | Bechtel | Supply Chain Specialist | 302202 | Reston, VA, hybrid (part-time telework) | $72,000 to $109,800 | University hire with 1 to 2 years, or 5 to 6 years | 3.9 | Basic contracting and purchasing knowledge. **Closes 2026-12-17** | https://bechtel.jobs.hr.cloud.sap/job/Reston-Supply-Chain-Specialist-VA-20190/1457785000/ |
| 11 | CircleCI | Support Engineer | 8950379002 (req P000590) | Remote, US | $68,000 to $92,250 | 2+ | 3.8 | Pay sits mostly below your $90,000 floor; on-call rotation | https://job-boards.greenhouse.io/circleci/jobs/8950379002 |
| 12 | Vultr | Technical Program Manager, Data Center Architecture | Ashby d1b05cb1 | Remote, US | $120,000 to $140,000 | None stated | 3.8 | Asks for a background in data center architecture and program management | https://jobs.ashbyhq.com/Vultr/d1b05cb1-b44e-4995-baa5-347a2f236ba5 |
| 13 | OVHcloud US | Technical Account Manager | No ID shown (URL code Zih7mXMdYl) | Irving, TX; "hybrid or fully remote" by location | $115,000 to $140,000 | At least 5 years customer-facing | 3.8 | Remote from Virginia not confirmed; up to 10% travel; on-call | https://ovhus.applytojob.com/apply/Zih7mXMdYl/Technical-Account-Manager |
| 14 | OVHcloud US | Product Enablement Engineer | No ID shown (URL code 2BHnG3EJHT) | Reston, VA (hybrid or remote by location) | $130,000 to $150,000 | 4+ in product, sales or solutions engineering, or enablement | 3.7 | 4+ years; pay starts at your band's top | https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer |
| 15 | Align Communications | Procore Administrator | 5265951007 (req 2492 - 2) | Sterling, VA, hybrid about 2 days a week | $100,000 to $115,000 | 4 to 6 in Procore administration | 3.7 | Needs hands-on Procore (construction software) administration | https://job-boards.greenhouse.io/align46/jobs/5265951007 |
| 16 | City of Manassas | Budget Analyst | 3300-01 | Manassas City Hall, on-site | Hiring range $78,374.40 to $107,785.60 | 1+ of technical budget preparation or analysis | 3.3 | No budget experience; degree field asked is finance or public administration | https://www.governmentjobs.com/careers/manassas/jobs/5536316/budget-analyst |
| 17 | Holder Construction | Construction Scheduler | 4182958009 | Herndon, VA (CloudHQ MDC3 build, Manassas) | Not posted | "Preferably 5+" in construction management or scheduling | 3.2* | Years of scheduling experience | https://job-boards.greenhouse.io/holderconstruction/jobs/4182958009 |
| 18 | Electrify America | Financial Planning & Investor Relations Specialist | 33014 | Remote, US (up to 100%) | $69,900 to $125,900 (most locations) | 2 to 5 in EV infrastructure, automotive or utility | 3.0 | A finance role (SAP, financial modeling); your Volvo Cars work counts as automotive | https://jobs.volkswagen-group.com/Electrify_America/job/Financial-Planning-&-Investor-Relations-Specialist/1459432633/ |

Notes:
- **Bechtel #10** has a second page on Bechtel's main job search, showing the same job: https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist
- **Holder #8, #9 and #17** are general contractor jobs. Holder names its job sites after the client's building (CloudHQ MCC7, CloudHQ MDC3). They are desk jobs: change orders, billing, cash flow and schedules. They are not trade work. Expect drug testing and a background check.
- **Bristow** was added to the scanner's town list on 2026-12-16, so a job like #9 now comes through the daily scan.

## 3. Near misses (each fails one hard limit)

| Employer | Title | Job ID | Why it fails | Link |
|---|---|---|---|---|
| Starburst | Customer Support Engineer | 5455394008 | Pacific time zone only. A required question asks "Are you in PST timezone?" Pay $95,000 to $125,000 would fit | https://job-boards.greenhouse.io/starburst/jobs/5455394008 |
| Starburst | AI Agent Engineer | 5430686008 | $180,000 to $225,000; 5+ years; 25% travel | https://job-boards.greenhouse.io/starburst/jobs/5430686008 |
| Lenovo | AI Data Specialist | Req WD00108341 | Remote, US, but pay is $120,600 to $184,920 (mostly above $150,000) and 5+ years | https://jobs.lenovo.com/en_US/careers/JobDetail/AI-Data-Specialist/83607 |
| Deltek (Herndon) | IT Business Systems Analyst, Data Migration & Analysis | 11404BR | Says "US Citizenship is required"; 4 to 6 years; $72,000 to $127,000; remote | https://careers.deltek.com/job/24305697/it-business-systems-analyst-data-migration-analysis-remote/ |
| City of Manassas | Buyer I, II, Senior | site ID 5537567 | Research figures: Buyer I tops out at $80,433.60 (below your floor); Senior Buyer needs a CPPB certification | https://www.governmentjobs.com/careers/manassas/jobs/5537567/buyer-i-ii-senior |
| CelerData (StarRocks) | Presales Solutions Architect; Database Support Engineer | Rippling | Research figures: both $150,000 to $200,000; the support role asks 5+ years | https://ats.rippling.com/celerdataopenroles/jobs |

## 4. Mandarin-bilingual roles: none inside your limits today

The research checked the employers most likely to value Mandarin. Every Mandarin role it found is on-site in California or Texas, senior, or below your pay floor:
- **Zenlayer:** Mandarin support roles in Diamond Bar, CA.
- **Delta Electronics Americas:** a Mandarin-speaking buyer in Fremont, CA and a project manager in Plano, TX.
- **QCT:** Account Manager in San Jose, CA, $90,000 to $125,000, Mandarin preferred.
- **PCCW Global / Console Connect:** has a Herndon office, but its Herndon jobs show as filled.
- **Lenovo:** some US infrastructure roles call Mandarin a plus, but they are senior.
- **Sparks Group:** "Customer Resolution Specialist - Mandarin" in Herndon, a contract role at about $30 to $33 an hour. It was found only on an aggregator, so it is unconfirmed.
- **Wiwynn:** recruits by email only (El Paso).
- **AsiaCom Americas (Sterling):** posts field engineer work, which your limits exclude.

The scanner can watch Zenlayer, Delta and Lenovo (section 5), so a new Mandarin role there would show up.

## 5. New sources for the daily scanner (added 2026-12-16)

You approved all 44 on 2026-12-16, and they are now in `portals.yml` under a comment that says "Added 2026-12-16". The scanner list went from 244 to 288 employers, and the old file is backed up. On 2026-12-16 all 44 boards answered `verify-portals.mjs`, and `audit-portals.mjs` found that each carries its own employer's postings. OVHcloud shows only 3 postings, but it is the right board.

**Filter fixes made the same day.** A test scan showed the scanner's own filters were dropping some of the best finds:
- **Location.** Postings written "Remote - US", "Remote, US" or "Remote (US)" were dropped. Only spelled-out "United States" or "USA" passed. That is how both Backblaze jobs were lost. Adding "Remote", "North America" and "Americas" to the first location list fixed it. The second, stricter check still admits a remote job only when it is open to the US, and it still drops on-site jobs outside your towns.
- **Titles.** "Cost Engineer", "Project Controls" and "Customer Reliability" were added, so jobs like Holder's Bristow and Manassas roles and Tailscale's are no longer dropped by title.
- **Still not caught:** a posting whose location is only "United States", with no word saying remote (Elastic and SingleStore write theirs this way). The scanner cannot tell whether those are remote or office jobs, so it skips them. Postings older than 45 days are also skipped, on purpose. Periodic deep research like this one is how those get found.

**Group A: employers with a fitting opening now (14)**

| Employer | Hiring system | Board | Live jobs today |
|---|---|---|---|
| Backblaze | Greenhouse | https://job-boards.greenhouse.io/backblaze | 33 |
| Honeycomb | Greenhouse | https://job-boards.greenhouse.io/honeycomb | 17 |
| Yugabyte | Greenhouse | https://job-boards.greenhouse.io/yugabyte | 20 |
| Elastic | Greenhouse | https://job-boards.greenhouse.io/elastic | 302 |
| SingleStore | Greenhouse | https://job-boards.greenhouse.io/singlestore | 37 |
| Tailscale | Greenhouse | https://job-boards.greenhouse.io/tailscale | 102 |
| CircleCI | Greenhouse | https://job-boards.greenhouse.io/circleci | 18 |
| Holder Construction | Greenhouse | https://job-boards.greenhouse.io/holderconstruction | 282 |
| Align Communications | Greenhouse | https://job-boards.greenhouse.io/align46 | 17 |
| Vultr | Ashby | https://jobs.ashbyhq.com/vultr | 65 |
| Bechtel | Phenom | https://jobs.bechtel.com | 100 on the first page |
| City of Manassas | NEOGOV | https://www.governmentjobs.com/careers/manassas | 24 (the test read the newest 10) |
| OVHcloud US | JazzHR | https://ovhus.applytojob.com/apply | 3 |
| Electrify America | SuccessFactors (VW Group portal) | https://jobs.volkswagen-group.com/Electrify_America | 25 |

**Group B: local or Mandarin-relevant employers, nothing fitting today (9)**

| Employer | Hiring system | Board |
|---|---|---|
| Loudoun County Government | NEOGOV | https://www.governmentjobs.com/careers/loudoun |
| Prince William County Government | NEOGOV | https://www.governmentjobs.com/careers/pwcgov |
| Town of Leesburg | NEOGOV | https://www.governmentjobs.com/careers/leesburgva |
| Fairfax County Government (borderline commute) | NEOGOV | https://www.governmentjobs.com/careers/fairfaxcounty |
| Lenovo | Avature | https://jobs.lenovo.com/en_US/careers/SearchJobs |
| Zenlayer | BambooHR | https://zenlayer.bamboohr.com/careers |
| Delta Electronics Americas | iCIMS | https://careers-delta-americas.icims.com/jobs |
| CelerData | Rippling | https://ats.rippling.com/celerdataopenroles/jobs |
| Cologix (Ashburn data centers) | Lever | https://jobs.lever.co/cologix |

**Group C: remote-US data and infrastructure software companies, nothing fitting today (21)**

The research checked these for remote support, solutions and analytics roles and found none inside your pay and level limits today. Starburst's two openings are near misses (section 3):
- **Greenhouse:** Starburst, Databricks, MongoDB, Datadog, PagerDuty, Fivetran, Cloudflare, Fastly, Rubrik, LogicMonitor.
- **Ashby:** Snowflake, ClickHouse, Airbyte, Astronomer, Sentry, Crusoe, Baseten, Modal, Hex, Cribl, Redis.

Grafana Labs, Cockroach Labs, Pure Storage, Together AI and NetBox Labs did not resolve to a board the scanner can read. DigitalOcean, Sigma Computing and incident.io showed 0 jobs today.

**Town list change (done 2026-12-16):** "Bristow" is now in the commute town list in `portals.yml`, both `allow` and `onsite_locations`. Bristow sits next to Manassas and Gainesville.

## 6. Sources the scanner cannot read (check by hand or set an alert)

- **CBRE (careers.cbre.com):** its site blocks automated reads. Save a search for "data center" coordinator and analyst roles in Ashburn, Sterling and Manassas. An older lead, Project Coordinator - Data Center, Ashburn (273782), dates from April 2026 and is likely filled.
- **CPG (Ashburn, Paycor board):** 133 postings, mostly technician, citizenship-required or high-travel. Nothing fits.
- **Deltek (Herndon):** I checked all 107 postings on 2026-12-15 and none fits. Some roles require US citizenship, and the solutions engineer roles need 40% to 50% travel.
- **Sparks Group (Herndon staffing):** places contract and contract-to-hire IT and office staff. Its job board blocks automated reads. One lead, an HR Data Engineer contract in Herndon (hybrid, $42 to $48 an hour), was seen only on CareerBuilder and is unconfirmed. Set an alert at jobs.sparksgroupinc.com.
- **IBM, for Confluent jobs:** Confluent job links now go to IBM's careers site, so search "Confluent" there. Two remote-US leads are unconfirmed because their pages timed out for the research: Technical Support Professional (jobId 144891) and Technical Support Specialist (jobId 148794).
- **Microsoft (Reston and Ashburn):** nothing fits. The Reston roles are federal and require citizenship, and the Ashburn roles are technician work.

## 7. Channels and events

Research figures from each event or board page:
- **Loudoun Job Fair:**
  - Thursday 2027-01-21, 11 a.m. to 2 p.m., at the Ashburn Recreation & Community Center, 21105 Coopers Hawk Dr, Ashburn.
  - Free; you register for a time slot on Eventbrite. An online prep session runs 2027-01-19 from 10 to 11 a.m.
  - Listed employers lean government, healthcare and trades, so the main value is meeting Loudoun County Government and ManpowerGroup in person.
- **Virginia Career Works Northern job board (jobs.vcwnorthern.com):** free email alerts with a mile radius and a remote filter. It is mostly hourly jobs, so use it for county, nonprofit and utility postings. You would create the account.
- **iMasons job matching (Oplign):** free, skills-based matching to data center industry employers; sign up as "Professional". You would create the account. The partner employers are not listed.
- **7x24 Exchange DC chapter and AFCOM Potomac:** networking only, by member-company invitation. The next posted event is holiday networking on 2026-12-18 in Centreville.

## 8. What this run could not settle

- **Utilities (Dominion, NOVEC):** no confirmed openings. NOVEC's job page did not load.
- **Data center software vendors (DCIM, energy and monitoring):** no confirmed openings.
- **Staffing firms:** postings turn over within weeks and their boards block automated reads, so alerts are the practical route.
- **Research figures:** the research step left some leads unchecked. I re-checked every posting in sections 2 and 3 myself, except where marked "research figures".
