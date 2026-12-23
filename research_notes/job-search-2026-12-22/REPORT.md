# Job search, 2026-12-22

On 2026-12-22 the owner asked: "do another job search for today". This note covers what is new since the 2026-12-21 search. The search itself submitted nothing and drafted no applications. Another session sent applications today; see the next paragraphs and section 7.

All scores use the quick triage in `career-data/modes/_brief.md`, from reading each posting, not a full evaluation. 3.5 and up is Apply; 3.0 to 3.4 is Consider. Every job below is also a Pending line in `career-data/data/pipeline.md` with the same note.

Yesterday's list (79 Apply, 57 Consider) is in `research_notes/job-search-2026-12-21/REPORT.md`. Another session has been working through it today. By about 3 PM on 2026-12-22 the tracker (`applications.md`) showed 15 of those jobs applied to (rows 054 to 073), one skipped (Bechtel AI Engineer, whose form asks for US citizenship), and more evaluations in progress (reports 068 to 079). The rest are still Pending. Section 7, written by that session, covers its later batch from yesterday's list.

That session then worked through today's list too. At about 4:30 PM the tracker showed 16 of the morning's 22 Apply jobs applied to (rows 080 to 100, "2026-12-22 no-cap batch 2"). Four more had a report but had not been sent: American Forests, Fieldwire, Lumen and Microsoft (reports 088, 094, 096 and 099). GuideWell and the M.C. Dean job had no report yet, and neither did the two Apply jobs the sweep added in the afternoon (Canvas Medical and Beam).

## 1. Act on these first

**Closing soon (today's finds and yesterday's list together):**

| Closes | Company | Role | Score | Note |
|---|---|---|---|---|
| 2026-12-22 (today) | TEKsystems, client unnamed | [Network Deploy Planner II](https://careers.teksystems.com/us/en/job/JP-006469369/Network-Deploy-Planner-II), Herndon | 3.3 Consider | $36 to $50 an hour, W2 contract. Ask the recruiter whether the client is AWS |
| 2026-12-26 | Metropolitan Washington Airports Authority | [Public Safety Financial and Procurement Analyst (R0007683)](https://mwaa.wd1.myworkdayjobs.com/en-US/MWAA/job/Dulles-International-Airport/Public-Safety-Financial-and-Procurement-Analyst_R0007683), Dulles | not scored | $32.85 to $45.99 an hour. Its board still blocks scripts |
| 2026-12-28 | City of Alexandria | [Project Manager](https://www.governmentjobs.com/careers/alexandria/jobs/5571136/project-manager) | 3.3 Consider | $78,147 to $137,521; construction projects |
| 2026-12-31 | Northern Virginia Community College | [ERP Business Process Analyst](https://jobs.vccs.edu/postings/103333) | 3.4 Consider | $95,000 to $105,000; PeopleSoft gap |
| 2027-01-01 | PenFed Credit Union | [Data Governance Analyst](https://careers.penfed.org/jobs/data-governance-analyst-mc-lean---virginia---2026-11706-jobs) | 4.1 Apply | PenFed's apply link does not work yet (see below) |
| 2027-01-05 | Navy Federal Credit Union | [Technology Product Analyst](https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33203), Vienna, hybrid | 4.2 Apply | New today. $97,100 to $143,150. Oracle site, you sign in |
| 2027-01-06 | Prince William County | [IT Analyst](https://www.governmentjobs.com/careers/pwcgov/jobs/5585758/it-analyst), Woodbridge, hybrid | 3.9 Apply | Hiring range $83,273 to $112,663 |

Closed since yesterday: Navy Federal Project Manager (applied to before it closed, row 054) and Clark Construction Project Controls Analyst (2026-12-21; its Pending line was left as it is).

**PenFed's apply link still fails, and now the cause is clear.** The job pages on careers.penfed.org load, but "Apply" goes to `careers-penfed.icims.com`. That name, like every iCIMS job site, points to `dist-sdl-prd.cloud.icims.tools`, which has had no IP address since at least 2026-12-21. The lookup fails from this computer and through Google's and Cloudflare's public DNS. It looks like an iCIMS outage. Try the link in your own browser. If it fails there too, wait. This affects PenFed's Forward Deployed Engineer (4.8), Engineer I, AI (4.4) and Data Governance Analyst (4.1).

**Best new finds today:** Exiger Technical Account Manager (4.5, McLean hybrid), Productsup Delivery Consultant (4.5, remote), Sovos AI Growth Engineer (4.4, remote), Torc Robotics Application Integration Engineer 1 (4.4, remote), Bold Orange Snowflake Data Engineer (4.3, remote), Nash Technical Support Specialist (4.3, remote) and Navy Federal Technology Product Analyst (4.2, Vienna). The afternoon sweep added Canvas Medical Technical Support Specialist (4.2, remote, $80,000 to $100,000).

**Check these before applying:**
- Lumen (CenturyLink) AI-Native Software Engineer II (3.9): the link is on `internaljobs.centurylink.com`. It loads publicly, but look for the same job (req 344886) on Lumen's external job site before applying.
- TherapyNotes Cloud Systems Engineer (4.0) and GuideWell Data Scientist (4.2): both say remote or hybrid but list no office near you. Confirm that Virginia is allowed.
- Nebius Logistics Planning Specialist (4.1): $30 to $40 an hour (about $62,000 to $83,000 a year), and it is not clear whether the job is remote.
- Ethicrithm Foundry Deployment Strategist (4.2): pay is not posted. An aggregator listed $150,000 to $185,000 earlier, which may be over your ceiling.
- Productsup (4.5) and ECRS (4.0): entry level with pay not posted; it may be below $80,000.
- Vultr Forward Deployed Engineer (3.6): fixed shifts around the clock, including nights and weekends.
- Microsoft Site Procurement Manager (3.6): on site at one data center campus, which could be Dulles or Manassas. The IC5 band is over your ceiling. It needs a Microsoft background check every two years (not a clearance).
- Hilton Associate, Global Capital Projects (3.7): pay tops out at exactly $80,000. Tevora Project Manager (3.6): $72,384 to $85,000.

## 2. What each source returned

| Source | What was read | Result |
|---|---|---|
| Scanner, `node scan.mjs` (213 companies and 5 job boards in `portals.yml`) | 48,956 jobs; 40 new after the title, location and date filters (Jobicy 15, Built In 13, tracked companies 10, Himalayas 2) | 10 dropped on the title alone (manager titles, pay over the ceiling, wrong field, Texas only). 30 read in full: 5 Apply, 5 Consider, 16 failed triage, 4 unusable (1 blocked, 1 duplicate, 1 not found at the employer, 1 employer not named) |
| Title review: jobs the scanner's title filter dropped | 2,079 dropped today; 71 in Northern Virginia or remote US after removing clearly wrong levels and fields; 11 read | 3 Apply (Productsup 4.5, Navy Federal 4.2, Affirm 3.9), 2 Consider, 6 failed (pay over the ceiling or 8+ years) |
| Built In search (remote US and DC area, last day) | 783 listings; 247 passed the place, level and pay screen; 192 were not in yesterday's search; 42 picked for a closer look | 13 Apply and 3 Consider, all confirmed on the employer's own page. 13 failed (mostly citizenship or clearance wording, or tied to another state). 12 could not be confirmed: 11 blocked at the employer's site and 1 not found there. By their Built In copies, 7 of those 12 need citizenship or a clearance anyway. Affirm also came from the title review |
| M.C. Dean (its own job site) | 437 jobs in Northern Virginia or remote; 24 already known; 139 office, analyst and engineering jobs read; 274 trade or out-of-field jobs not read | None posted since 2026-12-18. 1 Apply and 26 Consider among older postings the 12-21 check did not list (section 3). 4 more failed only on the word "Staff" (section 4) |
| Arlington County (Oracle job site) | 37 jobs, the same list as yesterday; nothing new since Friday 12-18 | 1 Consider (Benefits Customer Service Specialist, 3.1); 7 failed |
| NOVA Community College (through jobs.virginia.gov) | 73 jobs; 3 already known; 1 new read | It failed. The site then showed a bot check, so 3 pages were left unread (section 5) |
| NOVEC (through the electric co-op job board) | Nothing | The co-op board now shows a "confirm you are not a robot" check. NOVEC's own site was not touched |
| PenFed | Apply page | Still fails (section 1) |
| Sweep of career-ops' directory of public job boards (`scan-ats-full.mjs`), Greenhouse part (posted in the last 5 days, to cover yesterday's gap) | 8,333 Greenhouse boards | Greenhouse refused 7,751 of them (6,750 "too many requests", then 1,001 "forbidden"); 242 boards no longer exist; about 340 were read, with no matches |
| Sweep, other systems (Lever, Ashby, BambooHR, Paylocity, Workable; posted in the last 2 days) | 34,214 boards. 6,516 could not be read, almost all because the board no longer exists, and 2,222 Paylocity boards were skipped as empty last time, so about 25,500 were read. None refused the sweep | 21 matches. 5 ruled out without scoring (remote only in regions or states that leave out Virginia, or work outside your target roles). Of the 16 read: 2 Apply (Canvas Medical 4.2, Beam 3.7), 2 Consider, 7 failed (4 on pay above $150,000, 2 Athenix jobs needing TS/SCI with polygraph, 1 on 30 to 40% travel), 5 skipped (3 aggregators that do not name the employer; Jobgether listed one job 3 times) |
| LinkedIn, Dice, Indeed, Wellfound | Not searched | LinkedIn and Dice forbid automated reading; Indeed returned HTTP 403 yesterday; Wellfound had nothing that fit yesterday |

## 3. Today's new jobs

Sorted by score. "Found by": Scanner (`node scan.mjs`), Title review (jobs the scanner's title filter dropped), Built In (search, then confirmed on the employer's page), M.C. Dean site, Hand check (Arlington County), Sweep (career-ops' directory of public job boards).

### Apply (3.5 and up): 24

| Score | Company | Role | Where | Pay posted | Note | Found by |
|---|---|---|---|---|---|---|
| 4.5 | Exiger | [Technical Account Manager](https://www.exiger.com/careers/?gh_jid=6303893004) | Hybrid McLean, VA | not posted | Direct TAM match: Python, SQL, Spark pipelines and integrations. Asks 3-6 years in a client-facing technical role. | Built In |
| 4.5 | Productsup | [Delivery Consultant](https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f) | Remote US, must be based on US East Coast | not posted (IC1 level) | Entry implementation role: data transformation in XML, JSON, CSV and XSLT. Pay unposted; IC1 pay may be low. | Title review |
| 4.4 | Sovos | [AI Growth Engineer](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170) | US-Remote (also Atlanta, Wilmington, Hopkins… | not posted | Builds LLM agents and MCP tools for FDE, TAM and support teams. Strong fit. Pre-employment assessment flagged. | Built In |
| 4.4 | Torc Robotics | [Application Integration Engineer 1](https://job-boards.greenhouse.io/torcrobotics/jobs/8924000002) | Remote - US | $89,600 - $107,500 USD | Entry systems integration and automation work (APIs, ETL, data flows). Pay near the $100K target | Scanner |
| 4.3 | Bold Orange | [Snowflake Data Engineer](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c) | Remote US (Minneapolis HQ; travel when reque… | $95,000-$130,000 | Data engineering with RAG and GenAI, client-facing. Lacks Snowflake and dbt. SnowPro Core required within 90 days. | Built In |
| 4.3 | Nash | [Technical Support Specialist, US East Coast](https://jobs.ashbyhq.com/Nash/48e32fea-837b-4c7c-8246-c347543d1861) | Remote, US Eastern time zone required | $75K - $95K + equity | Direct support hit: API and webhook debugging, Datadog, incidents. Shift is Fri-Tue 8-5 ET | Scanner |
| 4.2 | Canvas Medical | [Technical Support Specialist](https://jobs.ashbyhq.com/canvas-medical/4e43e06d-0c63-41da-8a17-9d4a14df78ce) | Fully remote, United States (San Francisco a… | $80,000-$100,000 (estimated salary) | Direct-hit EMR support role using SQL, REST APIs, Python and logs; healthcare, FHIR and Sentry/Elastic are gaps. | Sweep |
| 4.2 | Ethicrithm Inc. | [Foundry Deployment Strategist - USA](https://ethicrithm.bamboohr.com/careers/44) | Remote US, about 5% travel in the US and Can… | not posted | Forward-deployed strategist at a Palantir partner. Pay not posted; an aggregator showed $150K-$185K earlier, so confirm level. | Built In |
| 4.2 | GuideWell (Florida Blue) | [Data Scientist](https://fa-etum-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/42365) | Hybrid per ATS, location "United States", no… | $92,100-$149,600 (typical hiring $92,10… | ML and predictive analytics with SQL and Python, good pay. Tagged Hybrid; confirm remote from Virginia. | Built In |
| 4.2 | Navy Federal Credit Union | [Technology Product Analyst](https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33203) | Vienna VA (Fairfax), hybrid, M-F 8:00-4:30 | $97,100 - $143,150 annually | Data quality and governance coding in Python, SQL and Azure. Pay in band. 5-8 years typical. Lacks Ataccama and Collibra.; last day to apply 2027-01-05 (the record ends at 12:00 AM Eastern on 2027-01-06; corrected 2026-12-23) | Title review |
| 4.1 | Nebius | [Logistics Planning Specialist](https://careers.nebius.com/?gh_jid=5032878101) | United States (remote per Built In; remote s… | $30-$40 per hour | Hardware logistics planning for AI-cloud data centers. Fits your IEOR degree. Hourly pay. Gaps: logistics, ERP and TMS. | Built In |
| 4.0 | ECRS (ECR Software Corporation) | [Implementation Database Specialist](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=cf3e7f5e-75e2-425c-b471-16a0b1f61090&ccId=19000101_000001&lang=en_US&jobId=9202758145264_37) | Remote, US | not posted | Remote data onboarding for retail software customers. Entry level, pay not posted and may be under $80,000. | Built In |
| 4.0 | TherapyNotes | [Cloud Systems Engineer - Infrastructure](https://apply.workable.com/j/E280D07E6D) | Remote, listed under Philadelphia PA | $110,000-$130,000 | Azure, Terraform and AKS match your Volvo work. Gap: 3+ years in cloud or SRE. On-call. Confirm remote outside PA. | Built In |
| 3.9 | Affirm | [Analyst](https://job-boards.greenhouse.io/affirm/jobs/7808667003) | Remote US | not posted | Fraud and risk analytics in SQL and Python. Lacks payments risk background. Likely SQL or Python technical screen. | Title review |
| 3.9 | American Forests | [Data Systems Administrator](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45) | Remote US, up to 5% travel | $85,000-$95,000 | Data systems, automation and AI tools. Gap in Airtable admin. Nonprofit, fully remote. | Built In |
| 3.9 | CenturyLink (Lumen Technologies) | [SOFTWARE ENGINEER II - AI-Native Development & Rapid Prototyping (Rem…](https://internaljobs.centurylink.com/job/Remote-SOFTWARE-ENGINEER-II-AI-Native-Development-&-Rapid-Prototyping/1460335000/) | Work from home, US | VA: $73,013 - $97,350 (national $66,375… | Entry applied AI prototyping (LLMs, RAG, agents). VA pay reaches $80K. Probable coding test (req 344886) | Scanner |
| 3.7 | Beam | [Customer Success Manager (US)](https://jobs.ashbyhq.com/beam-up/66ffad68-9106-4a5b-a6a6-278d51a1cae1) | Remote US; on-site customer visits "a couple… | $90K-$120K base + $18K-$24K bonus + equ… | Adjacent non-technical CSM at an AI company; pay on target; regular US travel flagged | Sweep |
| 3.7 | Hilton | [Associate, Global Capital Projects](https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/235031) | McLean, VA HQ (ATS says Hybrid; text says on… | $57,500-$80,000 | Entry-level project, procurement and budget coordination in McLean. Pay tops out at exactly $80,000.; last full day to apply 2027-01-21 (ends 1:00 AM Eastern on 2027-01-22; corrected 2026-12-23) | Built In |
| 3.6 | Adaption | [GTM Engineer](https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3) | Remote US allowed (Ashby: Hybrid, isRemote t… | not posted | Founding GTM engineer: data stack plus AI agents for sales. Gap in Clay and GTM tools; judged on sales metrics. | Built In |
| 3.6 | M.C. Dean | [Data Center Security Installation Design/Project Engineer (Engineer 2…](https://mcdean.dejobs.org/tysons-va/data-center-security-installation-designproject-engineer-engineer-2/2C6F97DC7B4745CD8607F9023333BFD4/job/) | Tysons, VA (workplace not stated) | $90,640-$124,640 a year | Data center security systems engineering, Tysons; lacks physical security experience; 10% travel; posted Jul 2026 | M.C. Dean site |
| 3.6 | Microsoft | [Site Procurement Manager](https://apply.careers.microsoft.com/careers/job/1970393557070157) | On-site at one datacenter campus, Dulles or… | IC4 $97,600-$188,400; IC5 $116,900-$203… | Datacenter construction procurement. The IEOR master's meets the minimum. IC4 midpoint is $143K; the IC5 band is over the ceiling. | Scanner |
| 3.6 | Tevora | [Project Manager](https://jobs.lever.co/tevora/da5652da-afe8-4e3e-8a96-690a31dfe134) | Hybrid, Fairfax VA or Irvine CA | $72,384-$85,000 | Level 1 client project manager, hybrid in Fairfax. Prefers 3-5 years of coordination. Pay reaches $80,000. | Built In |
| 3.6 | Vultr | [Forward Deployed Engineer](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180) | Remote US, fixed 24/7 shifts including weeke… | $135,000-$160,000 | Direct-hit FDE role; midpoint $147,500 is under the ceiling. Gaps: GPU servers, BMC/IPMI, InfiniBand. Night and weekend shifts. | Scanner |
| 3.5 | Fieldwire (Hilti) | [Deployment Specialist](https://www.fieldwire.com/job/8993367002?gh_jid=8993367002) | Remote US | $90,000-$123,000 plus bonus up to 30% | Remote customer onboarding at good pay. Wants 3+ years of construction experience, which you lack. | Built In |

### Consider (3.0 to 3.4): 13

| Score | Company | Role | Where | Pay posted | Note | Found by |
|---|---|---|---|---|---|---|
| 3.4 | Nebulock | [Enterprise Sales Engineer](https://jobs.ashbyhq.com/nebulock/a1d0f344-5d21-45f5-ae53-744723aff6e6) | Remote US (prefers NYC, Boston, Atlanta); so… | not posted | Security pre-sales engineer. Gaps: 3+ years of SE or security experience, and no threat-hunting background. | Built In |
| 3.3 | MetalBear | [Customer Success Manager](https://www.comeet.com/jobs/metalbear/8A.002/customer-success-manager/C2.777) | Fully remote, North America or EMEA (Dallas… | not posted | Adjacent first CSM for a DevOps tool. Lacks 3-5 yrs CS. Same Comeet job as line 21 (Texas variant) | Scanner |
| 3.3 | Southland Industries | [Technology Analyst - User Experience](https://southland.wd504.myworkdayjobs.com/External/job/Remote/Technology-Analyst---User-Experience_R-2000264) | Remote US, occasional travel to divisional o… | $78,598 - $116,111 plus annual incentive | Internal IT onboarding and training-admin role. Remote, pay in band. Weak archetype fit; lacks 3+ years of tech support. | Title review |
| 3.2 | anecdotes | [Customer Success Manager](https://www.comeet.com/jobs/anecdotes/F9.00B/customer-success-manager/A2.77D) | Remote, USA | not posted | Adjacent CSM: renewals, expansion, QBRs. Needs 3+ yrs CS or account management plus GRC framework knowledge | Scanner |
| 3.2 | Legrand | [Project Manager, High Power Busway](https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/2304) | Remote US (primary Canonsburg PA), travel up… | $110,000 - $135,000 annually | Customer-order PM for data center busway. Needs 5 years manufacturing PM, which you lack. | Title review |
| 3.2 | Ooma | [Implementation Specialist](https://job-boards.greenhouse.io/ooma/jobs/5330207007) | Remote, US | $66,500-$76,500 | Direct-hit onboarding role, but below your $80,000 floor. VoIP and networking gap. | Built In |
| 3.2 | Phaidra | [Technical Program Manager](https://job-boards.greenhouse.io/phaidra/jobs/4703165005) | Remote - US/Canada | US mid-level $96,050-$155,375, senior $… | Customer-facing deployment program lead, mid or senior. Needs 5+ yrs PM and data center or HVAC expertise | Scanner |
| 3.2 | Scope Group | [Supply Chain Specialist (USA)](https://scopegroup.bamboohr.com/careers/337) | Remote US; East Coast or Chicago area prefer… | $82,000 base | Supply chain archetype fits IEOR degree, pay above floor; needs 5+ years hands-on supply chain, S&OP, ERP | Sweep |
| 3.1 | Arlington County | [Benefits Customer Service Specialist (1970)](https://fa-exkk-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/1970) | Arlington, VA, workplace not stated (longer… | $75,400-$116,854.40 a year | Non-technical HR benefits support; Excel and HRIS reporting a plus; benefits domain gap; closes 2026-12-24 | Hand check |
| 3.1 | Domino Data Lab | [Technical Program Manager](https://job-boards.greenhouse.io/dominodatalab/jobs/8325816) | Remote US (East Coast) | $135,000 - $160,000 USD | Program archetype, but needs 5-8 yrs TPM. No formal PM experience. Pay above the $80-130K band | Scanner |
| 3.1 | Legrand (Starline) | [Project Manager, Customer Success](https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/2303) | Remote US (Canonsburg PA base), travel up to… | $115,000-$160,000 | Quote-to-invoice project management. Needs 5+ years of manufacturing project management; PMP preferred. Pay fits. | Scanner |
| 3.1 | Serval | [Solutions Engineer, SLED](https://jobs.ashbyhq.com/Serval/89674c69-da44-4847-8f9a-b43bad312fee) | Remote, United States; travel to customer si… | not posted | Public-sector pre-sales SE; lacks 5+ yrs SE and SLED sales. Federal sibling posts $300K OTE, so pay likely over ceiling. | Sweep |
| 3.0 | Advarra | [Product Support Specialist I](https://recruiting.ultipro.com/ADV1023AVR/JobBoard/6051d363-03fe-4650-945e-f836306a8388/OpportunityDetail?opportunityId=14ca14d9-21ca-41dc-bd1e-d8fba9b893e5) | Remote, US | $50,000-$79,745 | Remote SaaS support role, but below your $80,000 floor. Mostly ticket support. | Built In |

### Consider, M.C. Dean postings missed on 12-21: 26

None of these is new: all were open before 2026-12-21, and the 12-21 check did not list them. Most are construction, estimating or engineering jobs with a field you have not worked in. They are listed so the M.C. Dean picture is complete.

| Score | Company | Role | Where | Pay posted | Note |
|---|---|---|---|---|---|
| 3.4 | M.C. Dean | [Enterprise Software Solution Engineer (30959)](https://mcdean.dejobs.org/tysons-va/enterprise-software-solution-engineer/87B49F6DB4E94AF5B7E8823CEAC6E927/job/) | Tysons, VA (workplace not stated) | not posted | Enterprise software requirements and solutions analysis; 5+ years; wording looks like a labor-certification ad |
| 3.4 | M.C. Dean | [Estimator 2 (33192)](https://mcdean.dejobs.org/tysons-va/estimator-2/14B2E00258004699A1C198C11E04A572/job/) | Tysons, VA (workplace not stated) | $90,640-$113,300 a year | Low-voltage bid estimating; lacks communications and estimating experience; up to 15% travel |
| 3.3 | M.C. Dean | [Construction Engineer (Civil/Structural) - Ashburn, VA (33552)](https://mcdean.dejobs.org/ashburn-va/construction-engineer-civilstructural-ashburn-va/9B8FF6FBC1234A32BB865B5E0A0B7F03/job/) | Ashburn, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Construction Engineer (Civil/Structural) - Manassas, VA (33549)](https://mcdean.dejobs.org/manassas-va/construction-engineer-civilstructural-manassas-va/1D696B79493649AD83DF423BE797F17B/job/) | Manassas, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Construction Engineer (Electrical) - Ashburn, VA (33550)](https://mcdean.dejobs.org/ashburn-va/construction-engineer-electrical-ashburn-va/5849508EC29F4CDE8B94737718AAA82B/job/) | Ashburn, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Construction Engineer (Electrical) - Manassas, VA (33547)](https://mcdean.dejobs.org/manassas-va/construction-engineer-electrical-manassas-va/A913F88114104F65836417C9297817E6/job/) | Manassas, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Construction Engineer (Mechanical) - Ashburn, VA (33551)](https://mcdean.dejobs.org/ashburn-va/construction-engineer-mechanical-ashburn-va/FCAE6C05B7E84FC48A0C3550481F90E1/job/) | Ashburn, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Construction Engineer (Mechanical) - Manassas, VA (33548)](https://mcdean.dejobs.org/manassas-va/construction-engineer-mechanical-manassas-va/602988CC64534EFFB4FEBCD454CF1AD9/job/) | Manassas, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP construction coordination; same text as 30449; domain gap |
| 3.3 | M.C. Dean | [Mechanical Estimator 1 - Tysons, VA (32016)](https://mcdean.dejobs.org/tysons-va/mechanical-estimator-1-tysons-va/5C12F7801EAF4FD99EA99F0BD7241917/job/) | Tysons, VA (workplace not stated) | $75,520-$94,400 a year | Entry mechanical estimating; HVAC and piping domain gap; like known Cost Engineer Associate |
| 3.3 | M.C. Dean | [Program Support Specialist 3 (33096)](https://mcdean.dejobs.org/tysons-va/program-support-specialist-3/866BF58991D944CFA99F229DA7C57269/job/) | Tysons, VA (workplace not stated) | $94,000-$117,500 a year | Program and proposal admin like known Program Support Specialist 2; asks 5+ years |
| 3.3 | M.C. Dean | [Project Engineer (MEP) - Tysons, VA (30449)](https://mcdean.dejobs.org/tysons-va/project-engineer-mep-tysons-va/AB5668ACAC104DCEACFDE9CD6675CD91/job/) | Tysons, VA (workplace not stated) | $75,520-$94,400 a year | Entry MEP project engineering; mechanical and electrical systems gap; like known Project Engineer Associate |
| 3.3 | M.C. Dean | [Quality Engineer (32663)](https://mcdean.dejobs.org/sterling-va/quality-engineer/51561308A58745449B4F0F65F169D57B/job/) | Sterling, VA (workplace not stated) | $90,640-$113,300 a year | Construction QC with data analysis; needs USACE/NAVFAC 3-phase QC and field inspections |
| 3.2 | M.C. Dean | [Accounts Payable Analyst - Tysons, VA (14160)](https://mcdean.dejobs.org/tysons-va/accounts-payable-analyst-tysons-va/5A8125F3A13F4D82A1C95D6053F52006/job/) | Tysons, VA, office-based with occasional rem… | not posted | AP data analysis and KPI reports; office with some remote days; posted Feb 2025 |
| 3.2 | M.C. Dean | [Inventory Specialist 2 - Manassas, VA (31191)](https://mcdean.dejobs.org/manassas-va/inventory-specialist-2-manassas-va/87BF0AF77E964A909FBF494F4FA88326/job/) | Manassas, VA (workplace not stated) | not posted | Warehouse inventory control, supply chain adjacent; no inventory experience; pay not posted |
| 3.2 | M.C. Dean | [Mechanical Estimator 2 - Tysons, VA (32017)](https://mcdean.dejobs.org/tysons-va/mechanical-estimator-2-tysons-va/1314C084C9534D9DA6EB4AB1CE518817/job/) | Tysons, VA (workplace not stated) | $90,640-$113,300 a year | Mechanical estimating; lacks 2 years estimating and mechanical background |
| 3.2 | M.C. Dean | [Network Engineer 2 - Tysons, VA (31556)](https://mcdean.dejobs.org/tysons-va/network-engineer-2-tysons-va/B6C391B3BA9B45FBB4B0EF05A671CFF9/job/) | Tysons, VA (workplace not stated) | not posted | Internal network operations (Cisco, Palo Alto, Azure); lacks hands-on network engineering |
| 3.1 | M.C. Dean | [Corporate Budgeting Analyst 3 - Tysons, VA (33575)](https://mcdean.dejobs.org/tysons-va/corporate-budgeting-analyst-3-tysons-va/DE6F6DF805414EBAACA3C87896B336D9/job/) | Tysons, VA (workplace not stated) | $94,000-$117,500 a year | Corporate budgeting and month-end close; needs accounting degree and 5+ years finance |
| 3.1 | M.C. Dean | [Data Center Security Installation Design/Project Engineer (Engineer 3…](https://mcdean.dejobs.org/tysons-va/data-center-security-installation-designproject-engineer-engineer-3/3883D696FD464AE8816B46F9389E2AF7/job/) | Tysons, VA (workplace not stated) | $100,000-$140,000 a year | Same data center security design role at level 3; 5+ years |
| 3.1 | M.C. Dean | [EHS Safety Analyst (33754)](https://mcdean.dejobs.org/tysons-va/ehs-safety-analyst/EF02B244F4A4481E8B006D0C73DD6D83/job/) | Tysons, VA (workplace not stated) | $75,520-$94,400 a year | Entry safety data and documentation analyst; OSHA domain gap |
| 3.1 | M.C. Dean | [Mechanical Estimator 3 -Tysons, VA (32018)](https://mcdean.dejobs.org/tysons-va/mechanical-estimator-3-tysons-va/78ACCABCF99C40D3B761435840FC73F6/job/) | Tysons, VA (workplace not stated) | $104,240-$130,300 a year | Master's route needs 3+ years estimating; mechanical domain gap |
| 3.1 | M.C. Dean | [Product Marketing Specialist 2 (33053)](https://mcdean.dejobs.org/tysons-va/product-marketing-specialist-2/E6A02A3A46684BB7AD70863AD5E8D7C7/job/) | Tysons, VA (workplace not stated) | $79,000-$107,000 a year | Technical product marketing for security systems; no marketing experience |
| 3.1 | M.C. Dean | [Project Accountant 1 (33407)](https://mcdean.dejobs.org/sterling-va/project-accountant-1/C853C940555B43FCBF73DC70D70974A5/job/) | Sterling, VA (workplace not stated) | $65,280-$81,600 a year | Entry project cost control and forecasting; accounting degree asked; pay tops at $81,600 |
| 3.1 | M.C. Dean | [Strategic Sourcing Manager -Tyson's, VA (31834)](https://mcdean.dejobs.org/tysons-va/strategic-sourcing-manager-tysons-va/2154ECAEDA6148679DFF57EB50148F49/job/) | Tysons, VA (workplace not stated) | not posted | Body describes a purchasing agent role; manager title; 5+ years purchasing you lack |
| 3.0 | M.C. Dean | [Control Engineer 1 (27750)](https://mcdean.dejobs.org/manassas-va/control-engineer-1/6F0BB363F31E4E2F933695E24AFF6CE5/job/) | Manassas, VA (workplace not stated) | $72,320-$89,800 a year | Same controls role in Manassas; EE degree and PLC gap; posted May 2025 |
| 3.0 | M.C. Dean | [Control Engineer 1 (29671)](https://mcdean.dejobs.org/tysons-va/control-engineer-1/E1C72F4CFFBF4EA389B3C59550BEB462/job/) | Tysons, VA (workplace not stated) | $75,520-$94,400 a year | Entry BMS/SCADA controls design; EE degree and PLC gap |
| 3.0 | M.C. Dean | [Inventory Specialist 3 - Manassas, VA (31444)](https://mcdean.dejobs.org/manassas-va/inventory-specialist-3-manassas-va/5EB3FD532B3B4F19B961AC109788BBD0/job/) | Manassas, VA (workplace not stated) | not posted | Same inventory role at level 3; 5+ years asked; pay not posted |

## 4. Questions for the owner

1. **M.C. Dean "Staff" titles.** Today's check found that at M.C. Dean, "Staff" is a level-2 grade, not a senior one. These ask for 2+ years, or a master's with no experience, and pay like other level-2 jobs. Four failed only because of the word "Staff". Should they count as level 2?
   - [Project Controls, Staff (33101)](https://mcdean.dejobs.org/tysons-va/project-controls-staff/114D4EA77A854D838469163C0B6FA124/job/), Tysons, $90,640 to $113,300
   - [Project Controls, Staff (31389)](https://mcdean.dejobs.org/manassas-va/project-controls-staff/94999E7D33984CFC8D218A815034088C/job/), Manassas, $90,640 to $113,300
   - [Project Engineer Staff (31931)](https://mcdean.dejobs.org/tysons-va/project-engineer-staff/DE260AF3001C4DBEBCBC8D1DABAFFFB7/job/), Tysons, $90,640 to $135,960
   - [Project Engineer, Staff (35357)](https://mcdean.dejobs.org/aldie-va/project-engineer-staff/5ED653D2B2DB443FB3B8E20BDBE383C4/job/), Aldie, pay not posted
2. **Title keywords.** The title filter dropped 3 of today's Apply jobs: Productsup Delivery Consultant (4.5), Navy Federal Technology Product Analyst (4.2) and Affirm Analyst (3.9). Add "Delivery Consultant" and "Product Analyst" to `portals.yml`, along with yesterday's list (section 5 of the 2026-12-21 report)? **Done on 2026-12-22, evening:** 12 keywords added and 9 duplicates removed; see section 1 of `research/21-job-search-improvements-2026-12-22.md`.
3. **A slower Greenhouse sweep.** Greenhouse refused today's sweep again (section 5). Reading those boards needs a slower sweep, which means a change to career-ops and several hours of running. Set it up?
4. Still open from yesterday: keep the 3.5 bar or count Consider jobs toward the 10 a day; keep the Amazon rule; apply to the Microsoft Azure engineer job whose pay midpoint is $152,000.

## 5. Sources that need a person or a later retry

- **Job boards that block scripts (Cloudflare check, HTTP 429 or 403).** These are the same as yesterday; getting around the block was not attempted. Open them in a browser:
  - **Not read at all (18):** Prime Data Centers, nVent, Equinix, CyrusOne, QTS, Vantage Data Centers, Hewlett Packard Enterprise, NVIDIA, Cisco, Freddie Mac, TransUnion, CelerData, Clark Construction, Fannie Mae, HITT Contracting, Johnson Controls, Metropolitan Washington Airports Authority, Rosendin.
  - **Read in part:** Comcast (80 of 591 jobs), NTT Global Data Centers (140 of 233), Southland Industries (200 of 476), Microsoft (one search, "operations", did not run).
  - The scanner also lists Speechmatics, Safari AI, Nortal and Delta Electronics Americas as unreachable for 3 or more runs.
- **Built In jobs that look good but could not be confirmed at the employer** (the employer's site blocked the check). Worth a look in a browser:
  - [Ferrovial (I-66 Express Mobility Partners), Toll Operations Analyst](https://builtin.com/job/toll-operations-analyst/13831642), Manassas, $70,000 to $90,000.
  - [Harris Computer, Data Engineer](https://builtin.com/job/data-engineer/13839327), remote with 12 listed locations, $100,000 to $150,000.
  - [Group Voyagers (Globus), Scrum Master](https://builtin.com/job/scrum-master/13843272), remote, $89,514 to $97,266.
  - [Pear Suite, Customer Success Manager](https://builtin.com/job/customer-success-manager/13826131), remote, $75,000 to $106,000 (found by the scanner; Pear Suite's Rippling page returned HTTP 403).
- **NOVEC:** the electric co-op job board, used yesterday as a public copy of NOVEC's jobs, now shows a "confirm you are not a robot" check. NOVEC was not read today.
- **NOVA Community College:** jobs.virginia.gov started showing a bot check partway through. Three pages were left unread: Parking Operations Specialist (Alexandria), Parking Operations Specialist (Dumfries), and Associate Director of Enterprise Integrations & Legacy Forms (the "Director" title would fail anyway).
- **iCIMS:** still no address (section 1). The sweep skipped iCIMS's 10,108 boards, and PenFed's apply link fails for the same reason.
- **Greenhouse refused the sweep again.** Today's Greenhouse-only sweep ran after the morning scan. Greenhouse answered 6,750 boards with HTTP 429 ("too many requests"), then switched to HTTP 403 ("forbidden") for the last 1,001. Only about 340 of 8,333 boards were read. It was not run again. The Greenhouse employers in `portals.yml` are read by the scanner and were not affected this morning; check tomorrow's scan to see whether the 403 carries over to them.
- **JOIN (5,746 boards):** not read; it mostly lists European employers.
- **Nothing refused the rest of the sweep.** No board on Lever, Ashby, BambooHR, Paylocity or Workable answered with a rate limit or a block. Of the 6,516 boards it could not read, 6,462 no longer exist; the other 54 were suspended accounts, timeouts or failed connections. The sweep keeps only jobs with a posting date in the last 2 days, so it dropped 41,948 jobs that show no date. `--include-undated` would keep them, but then the sweep could not tell new jobs from old ones.
- **Arlington County's HR page** (arlingtonva.us) returned HTTP 403 to scripts. Its Oracle job site loaded normally and was read.

## 6. Files changed

- `career-data/data/pipeline.md`:
  - The scanner's 40 new jobs: 10 kept as Pending with a triage note, with the employer's link in place of the aggregator's where they differ. The other 30 moved to Processed as skipped, each with its reason.
  - New Pending lines for the title-review, Built In, M.C. Dean and Arlington finds.
  - The sweep's 21 matches: its 2 Apply and 2 Consider jobs kept as Pending with a triage note; the other 17 moved to Processed as skipped, each with its reason.
- `career-data/data/scan-history.tsv`: rows written by the scanner and the sweep. `dead-boards.tsv` and `empty-boards.tsv` record boards the sweep found gone or empty.
- This report.

## 7. Applications sent today (another session, from the 2026-12-21 list)

This section was written by the session that submits applications. It covers what was sent after the search above was written.

The owner asked for more applications with no daily cap ("if there is chance, should apply"). This round took the next 15 clean jobs from the Apply list in `research_notes/job-search-2026-12-21/REPORT.md`. Helpers built a report, a tailored CV and a form draft for each one. Each application went in through Chrome after the owner approved any answer that was not a standing answer.

### 7.1 Applications submitted (12)

| # | Company | Role | Score | Where | Pay | New answers the owner approved |
|---|---|---|---|---|---|---|
| 069 | Alarm.com | Program Manager, Corporate IT | 3.9 | Tysons, office 4 days | $90K-$115K | Office 4 days a week; band $100K-$110K |
| 066 | Woolpert | Business Intelligence Developer | 3.6 | Remote US | $75.4K-$94.3K | Salary $90,000; privacy and CLEAR identity-check acknowledgements |
| 065 | NICE | AI Interactions Engineer, CX | 4.1 | Remote US | $102K-$125K | Salary "$100,000 to $120,000"; research questions; 120-word Proptimal agent text. Owner entered the email code |
| 073 | Confiant | Support Engineer | 3.7 | Remote US | $85K-$160K (level III) | none |
| 070 | Kin Insurance | Revenue Operations Analyst, AI Agents | 4.1 | Remote (VA allowed) | $70K-$80K | Privacy policy agreed; texts No |
| 071 | MeridianLink | Implementation Analyst | 3.8 | Remote US | $69.8K-$90K | Applicant certification (credit check, drug screen, overtime) |
| 076 | BJAK | Applied AI Engineer - AI Finance Agent | 3.7 | Remote US | not posted | Same answers as 062; recruitment consent |
| 075 | Inovalon | Cloud Operations Engineer | 3.5 | Remote US | $94K-$131K | Applied despite "Senior SRE" in the body; 40-mile office rule Yes |
| 077 | Socure | Data Scientist II, Client Analysis | 3.6 | Tysons hub, Tue and Wed | $130K-$155K | Salary $130K-$140K; why-text; two data consents; no long time off |
| 078 | Onebrief | Business Intelligence Analyst | 3.7 | Remote US | $126K-$154K | BI experience text; no clearance |
| 079 | ElevenLabs | Forward Deployed Engineer - USA | 3.5 | Remote US, customer travel | not posted | Three optional texts |
| 068 | Hilton | Analyst, Workforce Insights & Analytics | 3.8 | McLean hybrid | $67.5K-$95K | Privacy and e-signature consent; salary $85,000; Excel pivot tables Yes; tax-credit question declined. Owner entered the email code |

Each one is recorded in the tracker (`career-data/data/applications.md`, status Applied, note "2026-12-22 no-cap batch"), the first line of its draft, and the Status line of its report.

### 7.2 Not applied (3)

- 067 Entrata, Implementation Project Manager: Entrata hires exempt roles only in 12 states, and Virginia is not one of them. No files written.
- 072 SAI360, Presales Consultant (3.4): owner skipped. Four required essays need real presales stories that are not in the CV.
- 074 Duetto, Technical Support Specialist (3.6): owner skipped. It requires 2+ years in hospitality.

### 7.3 Also today

- Clipboard (058): the owner received the take-home invitation. Tracker row 58 notes it; prep runs in a separate session.
- New standing rule from the owner: no daily cap on applications; apply wherever there is a chance.

### 7.4 What may come next

- Socure travel can reach about 30%; ElevenLabs travel is not stated. Ask in the first call.
- Expect assessments from BJAK (online test) and a 60-minute task from Carrot (from 2026-12-21).

### 7.5 Left on the 2026-12-21 list

Still waiting for checks before applying (see section 1 of the 2026-12-21 report): PenFed (site down), Oddball, SOSi, Xentity, Northramp, Evolv, TEKsystems, Agilent, Machinify, Zillow, M.C. Dean, Coinbase Custody, the new-graduate programs. The rest of the Apply and Consider lists are not yet prepared.

Running total: 20 on 2026-12-18, 10 on 2026-12-21/22 (054 to 064), 12 here (065 to 079) = 42 applications.

## 8. Applications sent today, batch 2 (another session)

The owner said "Yes, keep going" to a second no-cap batch: jobs 080 to 100 from section 3 of this report. The owner picked the jobs and gave every answer that was not a standing answer in chat. The owner signed in, entered the email codes and solved the CAPTCHAs. Each application went in through Chrome.

### 8.1 Applications submitted (19)

| # | Company | Role | Score | Where | Pay | New answers the owner approved |
|---|---|---|---|---|---|---|
| 080 | Exiger | Technical Account Manager | 4.3 | McLean, hybrid | not posted | Salary $100K-$125K (standing answer) |
| 082 | Sovos | AI Growth Engineer | 4.3 | Remote US | not posted | none |
| 085 | Nash | Technical Support Specialist, US East Coast | 4.2 | Remote US Eastern | $75K-$95K + equity | Friday to Tuesday 8 to 5 ET shift, weekends included |
| 081 | Productsup | Delivery Consultant | 4.0 | Remote US East Coast | not posted | Salary $100,000; the form's consent box |
| 083 | Torc Robotics | Application Integration Engineer 1 | 4.0 | Remote US | $89.6K-$107.5K | Salary $100,000 |
| 086 | Navy Federal Credit Union | Technology Product Analyst | 4.0 | Vienna, 3 days on site | $97.1K-$143.2K | 3 days on site; $110,000 noted (the form had no salary question) |
| 088 | American Forests | Data Systems Administrator | 3.8 | Remote US | $85K-$95K | $90,000 noted (the form had no salary question); databases answer taken from the CV |
| 091 | TherapyNotes | Cloud Systems Engineer - Infrastructure | 3.8 | Remote (Virginia allowed) | $110K-$130K | Salary $115,000; on-call |
| 096 | Lumen Technologies | Software Engineer II - AI-Native Development | 3.8 | Remote US | $73K-$97.4K (Virginia band) | Base $95,000 |
| 087 | Affirm | Analyst (Risk & Analytics) | 3.6 | Remote US | not posted | Pronouns: prefer not to say |
| 089 | ECRS | Implementation Database Specialist | 3.6 | Remote US | not posted | Salary "$80,000 to $90,000"; essays from the drafts; AI resume review left on |
| 084 | Bold Orange | Snowflake Data Engineer | 3.5 | Remote US | $95K-$130K | Applied despite the Snowflake and dbt gap |
| 092 | Hilton | Associate, Global Capital Projects | 3.5 | McLean, on site | $57.5K-$80K + bonus | Privacy and e-signature terms; screeners (office Yes, PM and budgeting Yes, on site Yes, corporate real estate No, PM certification No, vendor contracts No); tax-credit question declined; minimum salary $80,000 |
| 093 | Adaption | GTM Engineer | 3.5 | Remote US | not posted | Applied despite low odds |
| 095 | Tevora | Project Manager | 3.5 | Fairfax, hybrid | $72.4K-$85K | Salary $85,000; 1 year of PM; 4 projects at once |
| 099 | Microsoft | Site Procurement Manager | 3.5 | On site, Dulles campus | $97.6K-$188.4K | Dulles only (no Manassas option); required demographics "I prefer not to answer"; three acknowledgment boxes |
| 100 | Vultr | Forward Deployed Engineer | 3.5 | Remote US | $135K-$160K | Fixed 24/7 shifts, weekends included; $135,000 |
| 097 | Nebius | Logistics Planning Specialist | 3.2 | United States | $30-$40/hr | Consider tier; owner chose to apply |
| 098 | Ethicrithm | Foundry Deployment Strategist - USA | 3.2 | Remote US, about 5% travel | not posted | Consider tier; desired pay left blank; no Foundry experience, said plainly |

Each one is recorded in the tracker (`career-data/data/applications.md`, status Applied, note "2026-12-22 no-cap batch 2"), the first line of its draft, and the Status line of its report.

### 8.2 Not applied (2)

- 094 Fieldwire (Hilti), Deployment Specialist (3.3): the owner did not pick it.
- 090 GuideWell (Florida Blue), Data Scientist: fails the location rule (no Northern Virginia office, not fully remote). No files written.

### 8.3 What may come next

- Sovos: the next steps are a Criteria assessment and a one-way video interview.
- Torc is closed from December 24 to January 3, so expect no reply before then.
- Navy Federal shows "Application Being Reviewed"; the last day to apply is 2027-01-05 (corrected 2026-12-23: the record ends at 12:00 AM Eastern on 2027-01-06).
- Vultr and Nash work in fixed shifts that include weekends. Ask about the shift pattern in the first call.
- Microsoft, Lumen and other Eightfold sites end the session after about an hour, so the owner should answer those forms quickly.

Running total: 42 before this batch + 19 = 61 applications.

## 9. Batch 3 (another session, evening)

The owner asked whether anything else should be applied to and chose "only 3.8 and up" from the triage scores. That gave 16 jobs from the 2026-12-21 and 2026-12-22 lists (101 to 116). Helpers read each posting in full and built a report, a tailored CV and a form draft. After the full read, several scored lower; the owner chose to keep all of those except Wildix.

### 9.1 Submitted (3)

| # | Company | Role | Score | Where | Pay | New answers the owner approved |
|---|---|---|---|---|---|---|
| 101 | Canvas Medical | Technical Support Specialist | 4.2 | Remote US | $80K-$100K (estimated) | none (name, email and resume only) |
| 110 | Alarm.com | DevOps Engineer | 3.8 | Tysons, office 4 days | $90K-$135K | Office 4 days Yes; pay band $100K-$110K. The second opening (8828043002) is the same job, so it was not sent twice |
| 106 | EverHealth (EverCommerce) | Data Engineer (Remote, US) | 3.7 | Remote US | $130K-$150K | Two essays (company values; definition of success); salary within range Yes ($130,000); terms consent (calls and emails, privacy policy, E-Verify) |

### 9.2 Ready, waiting on the owner (5)

- 108 Hambleton Handyman, Business Operations Analyst (3.8, Manassas office, $65K-$80K): the form is filled in Chrome. It needs the "I'm not a robot" box ticked right before submitting; the box expired or was not registered twice.
- 102 Elliott Davis, Associate Data Engineer (3.8), 103 TTM Technologies, Procurement Buyer (3.6), and 115 Agilent, Procurement Buyer (3.5): each needs a Workday account the owner creates. Answers are approved (salaries $100K-$125K, $85,000 and $100,000). Agilent accepts applications until at least 2026-12-24.
- 107 Prince William County, IT Analyst (3.7, Woodbridge hybrid, closes 2027-01-06): needs a governmentjobs.com sign-in. Approved: SQL reporting "1-2" years; driver's license Yes.

### 9.3 Held until M.C. Dean's application site is back (5)

M.C. Dean's iCIMS site was offline on 2026-12-22 (the same iCIMS outage that blocks PenFed). The owner said to hold all five: 104 Scheduler Ashburn (3.9), 105 Scheduler Manassas (3.9), 109 Procurement Agent 2 (3.7), 113 Project Scheduler 2 (3.6) and 112 Project Controls Engineer 2 in Aldie (3.5; its body calls it "Project Controls, Staff").

### 9.4 Not applied (2)

- 114 George Mason University, Consultant (3.7): owner skipped; the form requires 3 named references.
- 116 Wildix, Sales Engineer (3.3 after the full read): telecom pre-sales, VoIP and PBX experience required.

Each job has a tracker row (`Applied`, `Evaluated` with a note on what it waits for, or `SKIP`). Running total: 61 + 3 = 64 applications.

Later on 2026-12-22 the owner approved all 5 held M.C. Dean jobs, which goes over the new cap of 2 applications per employer in 30 days. iCIMS (M.C. Dean and PenFed) still did not resolve at that time.

## 10. Amazon allowed again

The owner said "i can also apply to other amazon job now". The rule against Amazon and AWS postings is removed from `_profile.md`, `profile.yml`, `blacklist.md` and `AGENTS.md`. The cap of 2 applications per employer in 30 days still applies to Amazon. The AWS Support Engineer II application (row 117) already counts toward it.

A pull of amazon.jobs found 2,410 Virginia postings, 2,212 of them with a Northern Virginia location. After removing Senior, Lead and Principal titles, clearance or citizenship requirements, more than 5 required years, and pay mostly above $150,000, 156 were left in the owner's target families. Ten are added to `pipeline.md` as a shortlist:

Ranked by recommendation (owner asked for that order). The scores are quick fit estimates from each posting against `cv.md`, not full evaluations.

| Rank | Job ID | Role | Quick fit | Why |
|---|---|---|---|---|
| 1 | 10603466 | Forward Deployed Engineer (Herndon or Arlington) | 4.3 | Closest to the CV: LLM agents, RAG, evals, prompt-cost work, client delivery. Flags: likely coding test, works inside a customer |
| 2 | 10610625 | Data Engineer, Central InfraOps Analytics (Herndon) | 4.1 | Core data engineering: ETL, SQL, Redshift and Glue. Gaps: Oracle and OLAP |
| 3 | 10495910 | Associate Delivery Consultant, AI/ML, ProServe (Arlington) | 4.0 | Entry level, so the bar is low; GenAI and Python. May pay less |
| 4 | 10434525 | Delivery Consultant, AI/ML, ProServe (Arlington or Herndon) | 3.9 | GenAI and fine-tuning match; client work from freelancing covers part of the 3+ years customer-facing |
| 5 | 10634707 | System Development Engineer I, Infrastructure Analytics (Herndon) | 3.8 | Python, CI/CD, Redshift data lake; level I may be below the CV |
| 6 | 10579918 | Delivery Consultant, Data, ProServe (Arlington or Herndon) | 3.7 | ETL and data modeling; asks for 3+ years of cloud architecture |
| 7 | 10631566 | Data Scientist II, Talent Acquisition science (Arlington) | 3.6 | Master STEM and evaluating AI systems match; "data scientist" years are thin |
| 8 | 10610055 | Data Scientist II, Ads Technology (Arlington) | 3.5 | ML and SQL match; ads analytics is new ground |
| 9 | 10630493 | Technical Program Manager, Availability Product (Herndon) | 3.2 | Program management with engineers; data center domain is new |
| 10 | 10610540 | Systems Automation Engineer, Data Center Operations (Herndon) | 3.0 | Asks for 2+ years of Linux administration and 24/7 work, which the CV lacks |

Not shortlisted: Support Engineer II and III (the same pipeline as the application already in progress), the "AMZ" numbered postings (Business Intel Engineer II, Business Analyst III, Sales Operations II; these read as labor-certification ads for a named worker), and the Jr. Software Development Engineer program (students only). Amazon does not post pay for Virginia.

### 10.1 Amazon batch result

Before applying, the owner's A to Z dashboard was checked. It showed 9 active applications (all from 2026-12-14), 2 drafts and 62 archived. Four shortlisted jobs were already applied to: Forward Deployed Engineer 10603466, Delivery Consultant AI/ML 10434525 and Data Engineer 10610625 (archived, no longer under consideration), and Systems Automation Engineer 10610540 (active). Their full postings put three more over the pay rule in Virginia: Delivery Consultant Data 10579918 ($131,300-$177,600), Data Scientist II 10631566 and 10610055 ($136,000-$184,000). The Associate Delivery Consultant in Herndon the owner asked about (10599437) requires US citizenship.

- 118 Associate Delivery Consultant, AI/ML (10495910), Arlington, $98,200-$160,000, score 4.2: **submitted**. New answers from the owner: data warehousing Yes; AWS implementation Yes; government employee "NEVER" (the UC Berkeley Haas work was as a contractor). Saved profile answers kept (relocate Yes, demographics, acknowledgement).
- 122 System Development Engineer I, CIAT (10634707), Herndon, $99,100-$160,000, score 3.9, and 126 Technical Program Manager, Availability Product (10630493), Herndon, $95,300-$160,000, travel up to 25%, score 3.6: ready but **blocked**. Amazon allows at most 10 active applications, and the owner now has 10. Applying needs the owner to withdraw some.
