# Job search, 2026-12-21

On 2026-12-21 the owner asked: "now do a job search to get the latest list from our setup, make sure the list is comprehensive". This note records what every source returned and lists the jobs worth applying to. Nothing was submitted, and no application was drafted.

All scores use the quick triage in `career-data/modes/_brief.md`, from reading each posting, not a full evaluation. 3.5 and up is Apply; 3.0 to 3.4 is Consider. Every job below is also a Pending line in `career-data/data/pipeline.md` with the same note.

## 1. Act on these first

**Closing soon:**

| Closes | Company | Role | Score | Note |
|---|---|---|---|---|
| 2026-12-21, 11:59 PM ET (tonight) | Navy Federal Credit Union | [Project Manager](https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/35513), Vienna, hybrid | 4.1 Apply | $79,200 to $124,500. Oracle site, you sign in (same as 040) |
| 2026-12-21 (listed on 12-18) | Clark Construction | [Project Controls Analyst (R5025991)](https://clark.wd503.myworkdayjobs.com/ClarkExternal/job/McLean-VA/Project-Controls-Analyst_R5025991), McLean | not scored | $45,000 to $85,000. Clark's board blocks scripts, so it was not read today |
| 2026-12-22 | TEKsystems, client unnamed | [Network Deploy Planner II](https://careers.teksystems.com/us/en/job/JP-006469369/Network-Deploy-Planner-II), Herndon | 3.3 Consider | $36 to $50 an hour, W2 contract |
| 2026-12-22 | Virginia Department of Health | District IT Analyst (ref 5116559), Prince William | not scored | $58,800 to $62,500, below your floor |
| 2026-12-26 | Metropolitan Washington Airports Authority | [Public Safety Financial and Procurement Analyst (R0007683)](https://mwaa.wd1.myworkdayjobs.com/en-US/MWAA/job/Dulles-International-Airport/Public-Safety-Financial-and-Procurement-Analyst_R0007683), Dulles | not scored | $32.85 to $45.99 an hour. Board blocks scripts |
| 2026-12-28 | City of Alexandria | [Project Manager](https://www.governmentjobs.com/careers/alexandria/jobs/5571136/project-manager) | 3.3 Consider | $78,147 to $137,521; construction projects |
| 2026-12-29 | City of Alexandria | [HRIS Technician II](https://www.governmentjobs.com/careers/alexandria/jobs/5580589/hris-technician-ii) | not scored | $55,547 to $97,749 |
| 2027-01-06 | Prince William County | [IT Analyst](https://www.governmentjobs.com/careers/pwcgov/jobs/5585758/it-analyst), Woodbridge, hybrid | 3.9 Apply | Hiring range $83,273 to $112,663 |
| 2027-01-11 | George Mason University | [Consultant](https://listings.jobs.gmu.edu/jobs/consultant-fairfax-va-virginia-united-states-other-05c8f9fd-029c-48a0-8309-4fe5a7539cf0), Fairfax, hybrid | 3.8 Apply | $90,000 to $115,000; asks for 3 references |

**PenFed's application site says it is down.** Three PenFed jobs score well: Forward Deployed Engineer, AI & Agentforce (4.8), Engineer I, AI (4.4) and Data Governance Analyst (4.1). Try again in a day or two.

**Check these before applying:**
- Oddball Integration Engineer (4.0): the work is for a federal health agency (CMS). Confirm it does not ask for citizenship or public trust.
- SOSi Data Analyst (3.6): it says "Clearance Requirement: None" but asks for "ability to obtain a federal background investigation". Ask whether that is a public trust check.
- Xentity Junior Business Analyst (3.8): a Department of Transportation contract. Check for background-check wording.
- Northramp Data Engineer, BigQuery (3.5): remote work for a federal civilian agency. It asks for the "ability to meet federal security, suitability and information protection requirements". Ask whether that means public trust.
- Evolv Customer Success Manager (3.7) and CX Deployment Specialist (3.2): both say 25 to 30% travel, right at your limit.
- TEKsystems Network Deployment Planner (3.5) and Planner II (3.3): the client is not named and may be AWS. Ask the recruiter before applying, because of the Amazon rule.
- Agilent Project Coordinator (4.2): the location reads "US-CA-Remote". Confirm Virginia is allowed.
- Machinify (4.2), Tillster (3.4) and Rain (3.3): it is unclear whether they are fully remote.
- Zillow Applications Analyst (3.7) and Teach Plus (3.0): read only on Built In. Find each on the employer's own site before applying.
- M.C. Dean postings from 2025 (Procurement Agent 1 and 2, Project Scheduler 1 and 2, Financial Analyst 26919): confirm they are still open.
- Coinbase Custody Product Operations (3.7): Coinbase allows 3 applications in 6 months. You have used 1 (051) and are holding 043.
- New-graduate programs (Appian Solution Engineering Analyst 3.6, Alarm.com rotation programs, Appian Associate roles): some require a degree still in progress.

## 2. What each source returned

| Source | What was read | Result |
|---|---|---|
| Scanner, `node scan.mjs` (231 companies and 5 job boards in `portals.yml`) | 49,007 jobs; 137 new after the title, location and date filters | 38 dropped on the title alone (37 wrong level, place or field, 1 duplicate). 99 read in full: 22 Apply, 15 Consider, 53 Skip, 9 not found at the employer |
| Of those, the 5 job boards added on 2026-12-21 | Jobicy 69 new, Built In 26, Himalayas 2, We Work Remotely 0, Remotive 0 | Jobicy gave 10 Apply and 8 Consider. Built In gave 5 Apply and 6 Consider. Himalayas gave 1 Apply |
| Of those, the companies added on 2026-12-21 | Hilton 4,283 jobs, Nestle 1,995, Appian 160, Southland 140, George Mason 125, Alarm.com 95, Tanium 71, Microsoft 67, TEKsystems 56, City of Alexandria 52, PenFed 47, Verisign 19 | Apply: PenFed FDE (4.8), Alarm.com PM Corporate IT (4.1), Appian SWE II (3.5), TEKsystems Planner (3.5). Most of the rest were dropped by the title filter (section 5) |
| Retry of the blocked boards, one at a time | 21 boards | Southland read (0 new). QTS read in part (3 new, all outside Virginia). The rest still blocked (section 6) |
| Title review: jobs the title filter dropped | 827 local or remote-US jobs listed; 66 with promising titles read | 14 Apply, 11 Consider, 36 Skip, 5 blocked or closed |
| M.C. Dean (its own job site, not scannable) | All open Northern Virginia jobs | 11 Apply, 13 Consider; 5 more failed only on the word "Staff" (section 4) |
| NOVEC, NOVA Community College, Arlington County | Through the co-op job board, jobs.virginia.gov and Arlington's Oracle site | 1 Consider each from NOVA and NOVEC; nothing from Arlington |
| Built In search (remote US and DC area, last few days) | 1,455 listings (673 DC area, 782 remote US), screened by title, level and place | 28 confirmed on the employer's own page: 21 Apply, 7 Consider |
| Wellfound | 830 listings | Nothing that fits |
| LinkedIn, Dice, Indeed | Not read | LinkedIn and Dice forbid automated reading; Indeed returns HTTP 403 |
| Sweep of career-ops' directory of public job boards (`scan-ats-full.mjs`, posted in the last 4 days, Workday left out) | 58,408 boards listed on Greenhouse, Lever, Ashby, iCIMS, BambooHR, Paylocity, JOIN and Workable; 30,101 could not be read, mostly because Greenhouse throttled the sweep and iCIMS was unreachable (section 6) | 101 matches: 4 already known, 21 dropped on the title, 76 read: 11 Apply, 9 Consider, 26 failed triage, 30 unusable (24 Jobgether and 3 Weekday AI listings that hide the employer, 2 agency listings with an unnamed client, 1 duplicate) |

## 3. The list

Sorted by score. "Found by" says where it came from: Scanner (`node scan.mjs`), Built In (search, then confirmed on the employer's page), M.C. Dean site, Hand check (NOVA and NOVEC), Title review (jobs the scanner's title filter had dropped; see section 5), Sweep (career-ops' directory of public job boards).

### Apply (3.5 and up): 79

| Score | Company | Role | Where | Pay posted | Note | Found by |
|---|---|---|---|---|---|---|
| 4.8 | PenFed Credit Union | [Forward Deployed Engineer, AI & Agentforce](https://careers.penfed.org/jobs/forward-deployed-engineer-ai-agentforce-mc-lean---virginia---2026-11698-jobs) | Tysons/McLean hybrid | $69,000-$146,491 + bonus | FDE direct hit: LLM agents, data pipelines; applicant system says it is down, retry | Scanner |
| 4.6 | Carrot | [Business Intelligence Analytics Engineer](https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004) | Remote US | $98,000-$125,000 + equity | BI direct hit; take-home task | Scanner |
| 4.6 | Spreedly | [Support Engineer](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861) | Remote US | not posted | Direct-hit support engineer; SDK and Ruby gaps | Scanner |
| 4.5 | Bechtel | [AI Engineer](https://jobs.bechtel.com/us/en/job/302421/AI-Engineer) | Reston hybrid, 3 days in office | $84,600-$122,400 | Applied AI direct hit: Azure, Databricks, agents, human-in-the-loop | Scanner |
| 4.5 | Clipboard | [Sales Operations Analyst](https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3) | Remote (North America) | $75K-$110K | Automation/SQL/AI-agent ops analyst; take-home test | Scanner |
| 4.5 | Dune | [Solutions Engineer](https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5) | Remote, US East Coast or Europe | not posted | Data-heavy solutions engineer: SQL, Python, APIs, Snowflake/BigQuery; blockchain data is the gap | Sweep |
| 4.5 | YipitData | [Solutions Engineering Analyst](https://job-boards.greenhouse.io/yipitdata/jobs/8164264) | Remote US | $125K base | Junior sales engineer doing data validation for clients; direct hit | Scanner |
| 4.4 | BaubleBar | [Analytics Engineer - Remote](https://boards.greenhouse.io/baublebar/jobs/8303479) | Remote US | $105,000-$115,000 | Direct analytics engineer hit; pay on target; posted 2026-10-20, still live | Scanner |
| 4.4 | BJAK | [Applied AI Engineer](https://jobs.ashbyhq.com/bjakcareer/a88550fb-d5ce-4ecf-ba8a-9583629a02d7) | Remote, must be based in US | not posted | LLM agents, RAG, support and KYC automation match the CV; online assessment; same company as the AI Finance Agent role | Sweep |
| 4.4 | BJAK | [Applied AI Engineer - AI Finance Agent](https://jobs.ashbyhq.com/bjakcareer/b4b2a2a0-fe31-4ee8-9a41-dc4f87c62784) | Remote, must be based in US | not posted | Applied-AI direct hit: LLM agents, support automation; online assessment first; Malaysia-based insurtech | Sweep |
| 4.4 | ELLKAY | [ePMO - AI Business Analyst](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=5154a6eb-14d1-4663-b31c-c91a4fc4a51a&ccId=19000101_000001&lang=en_US&jobId=9201884565329_123) | Remote, US | $125,000-$145,000 | AI and workflow automation analyst for healthcare data | Built In |
| 4.4 | PenFed Credit Union | [Engineer I, AI](https://careers.penfed.org/jobs/engineer-i-ai-mc-lean---virginia---2026-11734-jobs) | Tysons/McLean VA, hybrid; limited travel | $69,000-$149,399 | Applied-AI direct hit: LLMs, agents, RAG, Python/SQL; PenFed's application system says it is down; possible coding test | Title review |
| 4.4 | vCluster Labs | [People Engineer (AI Engineer for HR)](https://jobs.ashbyhq.com/vClusterLabs/3e372ebf-b7d7-4bec-bf9c-3e77f049bbb0) | Remote, US | $90K-$130K + equity + bonus | LLM automation of internal tools | Built In |
| 4.3 | NICE | [AI Interactions Engineer, CX](https://boards.eu.greenhouse.io/nice/jobs/5082190101) | USA, Remote | $102,080-$125,280 | builds customer AI agents; conversational design gap | Built In |
| 4.3 | Woolpert | [Business Intelligence Developer](https://job-boards.greenhouse.io/woolpert/jobs/4541376009) | Remote, US | $75,400-$94,300 | direct BI role | Built In |
| 4.2 | Agilent | [Project Coordinator, Global Technology (4041413)](https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Remote-Location/Project-Coordinator--Global-Technology_4041413) | US-CA-Remote Location | $91,849-$143,514 + bonus | confirm remote from Virginia is allowed (location says CA) | Built In |
| 4.2 | ElevenLabs | [Forward Deployed Engineer - Software Engineer - USA](https://jobs.ashbyhq.com/ElevenLabs/6c4c57c1-ec72-42ba-af3a-eb7aebbde2e6) | Remote US; regular customer-site travel | not posted | Direct-hit FDE; likely coding test | Scanner |
| 4.2 | Entrata | [Implementation Project Manager](https://jobs.lever.co/entrata/64c55a38-431e-4ac0-bb31-9a74907fbacc) | US, remote | $62,300-$99,400 | customer implementation; travel as needed | Built In |
| 4.2 | Hilton | [Analyst, Workforce Insights & Analytics](https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/232177) | McLean, VA, hybrid | $67,500-$95,000 | HR workforce analytics: dashboards, SQL/Power BI, reporting automation; junior level, pay midpoint near floor; last full day to apply 2027-01-30 (ends 12:00 AM Eastern on 2027-01-31; corrected 2026-12-23) | Title review |
| 4.2 | Machinify | [Migration Discovery Analyst](https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009) | US (remote status unclear) | $110,000-$130,000 + bonus | implementation and discovery analysis; confirm remote | Built In |
| 4.2 | Onebrief | [Business Intelligence Analyst](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f) | Remote US | $126,000-$154,000 + equity | BI direct hit; defense-software employer | Scanner |
| 4.1 | Alarm.com | [Program Manager, Corporate IT](https://job-boards.greenhouse.io/alarmcom/jobs/8967031002) | Tysons, office 4 days | $90,000-$115,000 | Azure/SaaS IT program role; formal PM gap | Scanner |
| 4.1 | Kin Insurance | [Revenue Operations Analyst, AI Agents](https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc) | Remote, 41 states including VA | $70K-$80K + equity | AI agent QA, dashboards, A/B tests; pay tops out at the $80K floor; closes 2027-01-11 | Sweep |
| 4.1 | MeridianLink | [Implementation Analyst](https://jobs.ashbyhq.com/meridianlink/dc3d547f-dfb9-4822-ac48-1c90dfafca73) | US Remote | $69,840-$90,000 | software implementation | Built In |
| 4.1 | Navy Federal Credit Union | [Project Manager](https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/35513) | Vienna VA (or Pensacola FL), hybrid, M-F 8:0… | $79,200-$124,500 | Mid-level PM in Vienna, pay in band; gap in formal PM experience; CLOSES TONIGHT; closes 2026-12-21 11:59 PM ET | Title review |
| 4.1 | PenFed Credit Union | [Data Governance Analyst](https://careers.penfed.org/jobs/data-governance-analyst-mc-lean---virginia---2026-11706-jobs) | Tysons/McLean, VA, hybrid | $60,000-$124,233 | Data quality and governance fit; Ataccama and credit-union gaps; PenFed's application system says it is down; closes 2027-01-01 | Title review |
| 4.1 | SAI360 | [Presales Consultant](https://sai360.bamboohr.com/careers/224) | Remote US, Central or Eastern time | $120,000-$135,000 base + bonus | no presales history | Built In |
| 4.0 | Confiant | [Support Engineer](https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b) | Remote US, occasional on-call | $85K-$160K (Support Engineer III) | Direct support-engineer hit; ad tech and JavaScript ad-markup debugging are gaps | Sweep |
| 4.0 | Duetto | [Technical Support Specialist](https://job-boards.greenhouse.io/duettoresearch/jobs/8500219) | Remote (US) | $67,100-$89,800 | hospitality gap; shift rotation | Built In |
| 4.0 | Elliott Davis | [Associate Data Engineer (R1237)](https://elliottdavis.wd5.myworkdayjobs.com/en-US/ED/job/Greenville-SC/Associate-Data-Engineer_R1237) | 8 locations including US Remote | pay not posted, associate level may be… |  | Built In |
| 4.0 | M.C. Dean | [Procurement Agent 1 (29531)](https://mcdean.dejobs.org/tysons-va/procurement-agent-1-tysons-va/93DA7446E6DE458A9ED28DA0293F9439/job/) | Tysons, VA; vendor travel as needed | $65,280-$97,920 | entry procurement (RFPs, quote leveling); no citizenship wording; old posting, confirm open | M.C. Dean site |
| 4.0 | M.C. Dean | [Project Scheduler 1 (29928)](https://mcdean.dejobs.org/tysons-va/project-scheduler-1-tysons-va/435C897B14444AA1991535389C3FD0BF/job/) | Tysons, VA | $75,520-$94,400 | same role as the Schedulers; old posting, confirm open | M.C. Dean site |
| 4.0 | M.C. Dean | [Scheduler - Ashburn (33546)](https://mcdean.dejobs.org/ashburn-va/scheduler-ashburn-va/F4D6D4B8FD0F4E33B312596E0C4677F5/job/) | Ashburn, VA | $75,520-$94,400 | same text as 33536 | M.C. Dean site |
| 4.0 | M.C. Dean | [Scheduler - Manassas (33536)](https://mcdean.dejobs.org/manassas-va/scheduler-manassas-va/C3BDD54C11A04910BE95E3117EEDE5CD/job/) | Manassas, VA | $75,520-$94,400 | entry planning and scheduling; P6 preferred, not required | M.C. Dean site |
| 4.0 | Oddball | [Integration Engineer](https://job-boards.greenhouse.io/oddball/jobs/8213812003) | Remote US | $100,000-$130,000 | Data integration/ETL; CMS federal contract, confirm citizenship first | Scanner |
| 4.0 | Socure | [Data Scientist II, Client Analysis](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576) | Remote or hybrid; the "Washington DC" hub is… | $130K-$155K base + commission + equity | Customer-facing data science; Python, PySpark, Databricks fit; identity-fraud experience preferred | Sweep |
| 4.0 | TTM Technologies | [Procurement Buyer (R19761)](https://ttmtech.wd5.myworkdayjobs.com/en-US/jobs/job/Sterling-VA/Procurement-Buyer_R19761) | Sterling, VA | $54,785-$91,309 + bonus | ITAR: US citizens and permanent residents (green card OK) | Built In |
| 3.9 | EverHealth (EverCommerce) | [EverHealth - Data Engineer (Remote, US)](https://evercommerce.wd1.myworkdayjobs.com/EverCommerce_Careers/job/Remote--US/EverHealth---Data-Engineer--Remote--US-_R-106798) | Remote, US; occasional travel to Denver | $130,000-$150,000 | Data engineering direct hit: Python/SQL ETL, data quality, agentic workflows; asks 5-7 years | Sweep |
| 3.9 | Hambleton Handyman | [Business Operations Analyst](https://hambletonhandyman.bamboohr.com/careers/95) | Manassas, VA, office | $65,000-$80,000 | tops out at the floor | Built In |
| 3.9 | Inovalon | [Cloud Operations Engineer](https://jobs.ashbyhq.com/Inovalon/8c54d596-17c6-4872-97bc-aab0340526bb) | Remote US | $94K-$131K | Azure, Terraform, Kubernetes match | Built In |
| 3.9 | M.C. Dean | [Procurement Agent 2 (35665)](https://mcdean.dejobs.org/tysons-va/procurement-agent-2/7B5F0338F43D4F2BB05426C9F86EF0AA/job/) | Tysons, VA | $78,320-$97,900 | lacks 2 years of purchasing; no citizenship wording | M.C. Dean site |
| 3.9 | M.C. Dean | [Procurement Agent 2 - Tysons (29363)](https://mcdean.dejobs.org/tysons-va/procurement-agent-2-tysons-va/87EFDEEA72A04AAC8079E642518E5F79/job/) | Tysons, VA | $75,680-$113,520 | same duties as 35665; old posting, confirm open | M.C. Dean site |
| 3.9 | Prince William County Government | [IT Analyst](https://www.governmentjobs.com/careers/pwcgov/jobs/5585758/it-analyst) | Woodbridge, VA, hybrid telework (longer comm… | $70,921.50-$125,014.50 (hiring range $8… | Oracle HCM application support, SQL reports, tier-3 support; HCM gap; credit check; closes 2027-01-06 11:59 PM ET | Title review |
| 3.8 | Agilent | [Procurement Buyer - Genomics Materials (4041210)](https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Santa-Clara/Procurement-Buyer---Genomics-Materials_4041210) | Santa Clara or remote US | $82,480-$154,650 | years gap | Built In |
| 3.8 | Alarm.com | [DevOps Engineer](https://job-boards.greenhouse.io/alarmcom/jobs/8936184002) | Tysons, VA; on-site 4 days/week | $90,000-$135,000 | Terraform, Kubernetes, Azure match the CV; CI/CD build-release gap; on-call after ramp-up | Title review |
| 3.8 | Alarm.com | [DevOps Engineer (second opening)](https://job-boards.greenhouse.io/alarmcom/jobs/8828043002) | Tysons, VA, office 4 days/week | $90,000-$135,000 | Same role as the other Alarm.com DevOps opening; Terraform, Kubernetes, Azure match; CI/CD gap; on-call | Title review |
| 3.8 | Bechtel | [Forward Deployed Engineer (AI)](https://jobs.bechtel.com/us/en/job/302411/Forward-Deployed-Engineer) | Reston hybrid; project-site visits | $91,000-$138,800 | Customer-facing AI FDE: Copilot Studio, Power Platform, Databricks agents | Scanner |
| 3.8 | George Mason University | [Consultant](https://listings.jobs.gmu.edu/jobs/consultant-fairfax-va-virginia-united-states-other-05c8f9fd-029c-48a0-8309-4fe5a7539cf0) | Fairfax, VA, hybrid eligible | $90,000-$115,000 | Internal business consulting and process improvement fit IEOR; formal PM gap; needs 3 references; closes 2027-01-11 | Title review |
| 3.8 | M.C. Dean | [Project Controls Engineer 2 (31921)](https://mcdean.dejobs.org/aldie-va/project-controls-engineer-2/F52ABED5B88D435391D07D21DC55C83D/job/) | Aldie, VA | $90,640-$135,960 | schedules, WBS, earned value; body text also calls it Project Controls, Staff | M.C. Dean site |
| 3.8 | M.C. Dean | [Project Scheduler 2 (29929)](https://mcdean.dejobs.org/tysons-va/project-scheduler-2-tysons-va/9B73BEC260384486A6471475B5BF5A72/job/) | Tysons, VA | $90,640-$113,300 | older copy of 33744; apply to one only | M.C. Dean site |
| 3.8 | M.C. Dean | [Project Scheduler 2 (33744)](https://mcdean.dejobs.org/tysons-va/project-scheduler-2-tysons-va/0052C2E1426149A09120784ADFF027F1/job/) | Tysons, VA | $90,640-$113,300 | critical path and earned value; lacks 2 years of scheduling | M.C. Dean site |
| 3.8 | Wildix | [Sales Engineer - USA, remote](https://wildix.bamboohr.com/careers/378) | Remote US | $100K-$140K total incl. commission | UCaaS gap; travel amount not stated | Built In |
| 3.8 | Xentity | [Junior Business Analyst - Aviation Data and Reporting](https://xentity.bamboohr.com/careers/85) | Remote | $75K-$85K | USDOT contract, check for background-check wording before applying | Built In |
| 3.7 | ArmorCode | [Forward Deployed Engineer (US)](https://job-boards.greenhouse.io/armorcode/jobs/5312352007) | Remote US, travel up to 25% | not posted | FDE direct hit (Python, APIs, LLM agents); 7+ years and AppSec domain are stretches | Scanner |
| 3.7 | Coinbase | [Specialist, Custody Product Operations](https://www.coinbase.com/careers/positions/8477722?gh_jid=8477722) | Remote US (quarterly in-person sessions) | $95,030-$111,800 | Remote launch-readiness ops; pay on target; lacks crypto custody knowledge; uses one of Coinbase's 3 applications per 6 months | Title review |
| 3.7 | Evolv Technology | [Customer Success Manager, Sports & Entertainment](https://apply.workable.com/j/761ECA3985) | Remote, Central or Eastern US (ideally Chica… | $79,000-$129,000 base + bonus, equity | Adjacent non-technical CSM role. Eastern US remote accepted, pay fits; 25-30% travel flagged | Sweep |
| 3.7 | Lendistry | [AI Agentic Engineer (JR100208)](https://lendistry.wd108.myworkdayjobs.com/en-US/Careers_Join_Us/job/Hybrid---Dallas-TX/AI-Agentic-Engineer_JR100208-1) | Hybrid Dallas, TX or Remote | $126,300-$144,100 | likely coding test; apply as remote | Built In |
| 3.7 | SentiLink | [Fraud Intelligence Analyst, Insurance](https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0) | Remote US | $110,000-$120,000 + equity | Remote analytics; SQL/Python preferred; no fraud domain experience | Title review |
| 3.7 | Solen Software Group (Trackit) | [Customer Success Representative](https://solen-software-group.breezy.hr/p/3e0823d67f0b) | Remote US/Canada | not posted | Support, implementation, training; pay may be under $80K | Scanner |
| 3.7 | Zillow | [Applications Analyst, Incentive Planning & Finance Operations](https://builtin.com/job/applications-analyst-incentive-planning-finance-operations/13818651) | Remote USA | Virginia: $88,200-$140,800 | SQL, Python, Databricks fit; Anaplan required, you lack it; read from the Built In copy, confirm on Zillow's own site first | Title review |
| 3.6 | Acquia | [Cloud Financial Analyst (FinOps)](https://job-boards.greenhouse.io/acquia/jobs/8488139) | Remote, US | $90,000-$100,000 | cloud cost analysis, finance-heavy | Built In |
| 3.6 | Affirm | [Client Success Support Specialist II](https://job-boards.greenhouse.io/affirm/jobs/8219403003) | Remote US | $89,000-$109,000 (VA) | Non-technical client success (adjacent); remote, pay in band; account-management gap | Title review |
| 3.6 | Alarm.com | [Quality Engineer I](https://job-boards.greenhouse.io/alarmcom/jobs/8973390002) | Tysons VA, on-site 4 days/week | $85,000 | Early-career systems QA: log analysis, troubleshooting, scripting, AI tools; QA is adjacent | Title review |
| 3.6 | Appian | [Solution Engineering Analyst (Dec 2026 Grads)](https://job-boards.greenhouse.io/appian/jobs/8458492) | McLean, VA (work model not stated) | $50,000-$125,000 | New-grad program; customer onboarding, cloud site configuration and automation; quarter-end late shift | Title review |
| 3.6 | Chooch | [Forward Deployed Engineer - Inventory Control Tower](https://apply.workable.com/j/9EB8AE3D06) | Remote, United States; travel to hospital cu… | $120,000 to $150,000 base | FDE direct hit, remote; gap 4+ yrs Django and React web apps; site travel frequency unstated | Sweep |
| 3.6 | GE HealthCare | [Machine Learning Engineer (R4050887)](https://gehc.wd5.myworkdayjobs.com/en-US/GEHC_ExternalSite/job/Remote/Machine-Learning-Engineer_R4050887-1) | Remote | pay not posted | likely coding round | Built In |
| 3.6 | M.C. Dean | [Early Planning Engineer (31584)](https://mcdean.dejobs.org/tysons-va/early-planning-engineer/4F31F895799246A7B57B37D1642B2926/job/) | Tysons, VA | pay posted oddly as $104,240 to $94,400 | accepts a data analytics degree; Power BI, cost and risk modeling; 5+ years flag | M.C. Dean site |
| 3.6 | M.C. Dean | [Subcontracts Administrator 2 (30595)](https://mcdean.dejobs.org/tysons-va/subcontracts-administrator-2-tysons-va/7BDFF46D572147B282449C22EB7F9C77/job/) | Tysons, VA | pay not posted | procurement match, no procurement history | M.C. Dean site |
| 3.6 | Mercury | [Revenue Strategy Associate - AI Solutions Consulting](https://job-boards.greenhouse.io/mercury/jobs/5806201004) | Remote US | $112,100-$126,100 | AI finance-workflow consulting; lacks 3+ yrs finance | Scanner |
| 3.6 | Mews | [Customer Success Manager](https://www.mews.com/en/careers/jobs/5080815101?gh_jid=5080815101) | Remote US (Virginia eligible), 20% travel | $82,000-$109,000 | Hotel SMB CSM (adjacent); values AI fluency | Scanner |
| 3.6 | SOSi | [Data Analyst](https://jobs.smartrecruiters.com/SOSi1/3743990017521066-data-analyst) | Reston, VA, office | pay not on employer page | "Clearance Requirement: None" but asks for ability to obtain a federal background investigation; ask if it is public trust | Built In |
| 3.6 | UserGems | [Customer Success Manager](https://job-boards.greenhouse.io/usergems/jobs/5353624004) | Remote (Americas) | $100,000-$125,000 | Adjacent CSM, pay on target | Scanner |
| 3.5 | Appian | [Software Engineer II - Customer Networking](https://job-boards.greenhouse.io/appian/jobs/8473884) | McLean, office | $100,000-$200,000 | Infra SWE on Kubernetes/Terraform VPN platform; likely coding interview; midpoint $150K | Scanner |
| 3.5 | Expensify | [Customer Success Manager](https://jobs.ashbyhq.com/expensify/924c1b98-5f5f-4035-ba60-175e1ffbb097) | Remote US | $90K-$150K | Technical CSM (APIs, SSO, integrations); lacks renewals experience | Scanner |
| 3.5 | Northramp LLC | [Data Engineer (Google BigQuery)](https://apply.workable.com/j/5BF843A625) | Remote (Washington DC tag), federal civilian… | not posted | Direct data engineer hit. Flags: 5+ yrs, 2 yrs BigQuery production, federal suitability may mean public trust | Sweep |
| 3.5 | Ping Identity | [Customer Success Manager](https://job-boards.greenhouse.io/pingidentity/jobs/8912619002) | Remote US | $76,000-$95,000 + variable | Technical CSM (incidents, support data, cloud identity); 4-yr CS gap | Scanner |
| 3.5 | PostHog | [Data Scientist (Sales)](https://jobs.ashbyhq.com/PostHog/f154781c-0777-4374-8108-5140de5f3871) | Remote US or EU | not posted | Data science fit; forecasting gap; PostHog's public pay method may put base above $150K, check | Sweep |
| 3.5 | RFA | [Automation Engineer](https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498) | Remote US; some client meetings | not posted | IT automation with AI agents; MSP/RMM/PowerShell gaps | Scanner |
| 3.5 | TEKsystems (client unnamed) | [Network Deployment Planner Project](https://careers.teksystems.com/us/en/job/JP-006466278/Network-Deployment-Planner-Project) | Herndon, on-site; travel to Sterling, Manass… | $36-$50/hr contract | Data center deployment planning; networking gap; client may be AWS (check before applying) | Scanner |

### Consider (3.0 to 3.4): 57

| Score | Company | Role | Where | Pay posted | Note | Found by |
|---|---|---|---|---|---|---|
| 3.4 | Alarm.com | [Cloud Systems Engineer](https://job-boards.greenhouse.io/alarmcom/jobs/8696114002) | Tysons VA, on-site 4 days/week | $100,000-$135,000 | GPU/HPC Linux sysadmin and hardware ops; lacks 3-5 yrs Linux admin; rack-and-stack, on-call | Title review |
| 3.4 | Appian | [Associate Consultant (2027 Graduates)](https://job-boards.greenhouse.io/appian/jobs/8041245) | McLean, VA, on-site 5 days/week; travel up t… | $90,000-$95,000 | New-grad program that requires a degree in progress; you have already graduated | Title review |
| 3.4 | Appian | [Business Technology Analyst II](https://job-boards.greenhouse.io/appian/jobs/8499570) | McLean, VA; on-site 5 days/week | $50,000-$125,000 | Internal IT service desk and incidents; lacks MDM, RMM, Active Directory, Okta; weekend on-call | Title review |
| 3.4 | Bluesight | [Implementation Specialist - Procurement Solutions](https://jobs.lever.co/bluesight/526f6c08-8e2c-4760-8f06-f0f54f89283d) | US Remote | $75,000-$85,000 | big domain gap | Built In |
| 3.4 | M.C. Dean | [Cost Engineer Associate (31755)](https://mcdean.dejobs.org/tysons-va/cost-engineer-associate/50268A2A4457440C8E8A68584B8B3946/job/) | Tysons, VA | $75,520-$94,400 | electrical bid estimating; electrical domain gap | M.C. Dean site |
| 3.4 | M.C. Dean | [Project Engineer, Associate (30232)](https://mcdean.dejobs.org/ashburn-va/project-engineer-associate/33C4C7A06D0547C59F973D79BBF23F65/job/) | Ashburn, VA | $75,520-$94,400 | same role as 35562 | M.C. Dean site |
| 3.4 | M.C. Dean | [Project Engineer, Associate (31679)](https://mcdean.dejobs.org/aldie-va/project-engineer-associate/F314C62ED7A14201AE007AB1AE5A7402/job/) | Aldie, VA | $75,520-$94,400 | same role as 35562 | M.C. Dean site |
| 3.4 | M.C. Dean | [Project Engineer, Associate (35562)](https://mcdean.dejobs.org/manassas-va/project-engineer-associate/869D79810B4B43D8B9A89E21B0B4708D/job/) | Manassas, VA | $75,520-$94,400 | construction project admin (submittals, RFIs, change orders); also posted in Aldie (31679) and Ashburn (30232) | M.C. Dean site |
| 3.4 | M.C. Dean | [Quality Engineer Associate (33416)](https://mcdean.dejobs.org/sterling-va/quality-engineer-associate/6856D7DD94C24A469FA3588952F0D15F/job/) | Sterling, VA | $75,520-$94,400 | quality data, root cause, Lean Six Sigma | M.C. Dean site |
| 3.4 | Microsoft | [Customer Success Account Manager](https://apply.careers.microsoft.com/careers/job/1970393557004791) | US multiple locations, hybrid | IC3 $86,100-$169,800 | Hybrid at unnamed office (confirm Reston); job 200057317 | Scanner |
| 3.4 | New Flyer | [Supply Chain Business Analyst](https://apply.workable.com/j/E3D7A72E65) | Remote, tagged Crookston, MN; restriction no… | $83,000 | Supply chain Power BI analyst fits archetype 3; asks 5+ yrs analyst and manufacturing; remote status unclear (Crookston MN) | Sweep |
| 3.4 | NielsenIQ | [Pre-Sales Consultant - GDSN Specialist](https://jobs.smartrecruiters.com/NielsenIQ/744000168041639-pre-sales-consultant-gdsn-specialist) | US Remote | $69,800-$90,000 | FMCG and GDSN gap | Built In |
| 3.4 | Tillster | [Data Analyst](https://jobs.ashbyhq.com/Tillster/98d79319-e358-47e2-8a55-3ba102adbf13) | Ashby says Remote, JD says HYBRID Atlanta | EUR70K-85K as posted | Confirm remote before applying; if hybrid Atlanta it fails | Scanner |
| 3.4 | Valdera | [Chemical Data Scientist](https://jobs.lever.co/valdera/0e194789-14c4-4352-979c-9826b846bae1) | Remote US | not posted | Pipelines and LLM extraction fit; chemistry domain and 5+ yrs | Scanner |
| 3.4 | Valdera | [Customer Success Manager (North America)](https://jobs.lever.co/valdera/c6107f3f-0544-4d75-bd11-e2acea9cbd72) | Remote | not posted | Enterprise CSM, procurement domain | Scanner |
| 3.4 | Web Travel Group (WebBeds) | [Customer Success Manager](https://webtravelgroup.wd103.myworkdayjobs.com/WebBeds_Jobs/job/USA/Customer-Success-Manager_JR00000433) | Hybrid per Workday, no city | not posted | Remote status unclear | Scanner |
| 3.4 | Worldly | [Account Manager, Supply Chain ESG](https://jobs.ashbyhq.com/worldly/42656c08-0355-4f69-9203-b7045357e06f) | Remote US | $110K-$125K + bonus + equity | Revenue-target account management; supply-chain angle; good pay | Sweep |
| 3.3 | Alarm.com | [Management Development Program Associate](https://job-boards.greenhouse.io/alarmcom/jobs/8159050002) | Tysons, VA; office 4 days/week | $80,000-$90,000 | Rotational early-career program; pay at the floor; travel amount not stated | Title review |
| 3.3 | AlphaSense | [Digital CSM, Corporate](https://job-boards.greenhouse.io/alphasense/jobs/8973850002) | Remote US | $75,000-$88,000 | Renewals CSM; pay near floor | Scanner |
| 3.3 | City of Alexandria | [Project Manager](https://www.governmentjobs.com/careers/alexandria/jobs/5571136/project-manager) | Alexandria VA, work model not stated (longer… | $78,146.90-$137,521.28 | Capital construction project management; lacks 3 yrs construction PM; PMP/CCM a plus; closes 2026-12-28 11:59 PM ET | Title review |
| 3.3 | ControlUp | [Sales Engineer (US, West)](https://jobs.lever.co/controlup/7e4ba512-60dd-430f-bc99-c888f95a0d52) | Remote US, Pacific time preferred, travel up… | pay not posted | West territory | Built In |
| 3.3 | EOS IT Solutions | [Inventory Analyst](https://eosits.com/company/careers/?gh_jid=8992869002) | Ashburn, VA, on-site | pay not posted | data center hardware logistics | Built In |
| 3.3 | Givebacks | [CSM - Schools](https://ats.rippling.com/givebacks/jobs/ff078b2b-4fd8-4451-8e0f-7124d85cd76b) | Remote US | not posted | K-12 CSM; screening needs 2+ yrs CS | Scanner |
| 3.3 | M.C. Dean | [Engineer 1 - New College Graduate (32350)](https://mcdean.dejobs.org/tysons-va/engineer-1-new-college-graduate-2026-2027-season/BD8D81E6492344268A3B97488213D772/job/) | Tysons, VA | $75,520-$94,400 | software and systems tracks; new-grad program may screen out experienced applicants | M.C. Dean site |
| 3.3 | M.C. Dean | [OFCI Coordinator (34962)](https://mcdean.dejobs.org/tysons-va/ofci-coordinator-tysons-va/F65AC0A73D184B1C8AD70E60412BBB31/job/) | Tysons, VA; field work at data center sites | $94,000-$117,500 | data center owner-furnished equipment coordination; needs strong electrical systems knowledge | M.C. Dean site |
| 3.3 | M.C. Dean | [Program Support Specialist 2 (33449)](https://mcdean.dejobs.org/tysons-va/program-support-specialist-2/C7E8CD725EF0450CB84161C2A05A77FA/job/) | Tysons, VA | $78,320-$97,900 | contract, proposal and document admin; twin posting 33450 | M.C. Dean site |
| 3.3 | M.C. Dean | [Program Support Specialist 2 (33450)](https://mcdean.dejobs.org/tysons-va/program-support-specialist-2/738512983E0E4123AAD07BED39E3674C/job/) | Tysons, VA | $78,320-$97,900 | twin of 33449 | M.C. Dean site |
| 3.3 | Mitratech | [Technical Customer Success Manager](https://job-boards.greenhouse.io/mitratech/jobs/8447899) | Remote, filed under UK office | not posted | Confirm it is US | Scanner |
| 3.3 | Nixtla | [Research Scientist, Decision Science and Supply Chain Optimization](https://apply.workable.com/j/048590144F) | Remote, text says anywhere in the world (sta… | not posted | Supply chain optimization fits IEOR degree, but expects PhD or first-author papers; long shot | Sweep |
| 3.3 | Northern Virginia Community College | [IT Technology Support Analyst (103740)](https://jobs.vccs.edu/postings/103740) | Woodbridge campus (Dumfries), VA, on-site, n… | $75,000-$85,000 | level-2 desktop support (Intune, JAMF); longer commute | Hand check |
| 3.3 | Rain | [Program Coordinator](https://jobs.ashbyhq.com/rain/8398b8ba-9e94-4904-bf16-fb02941558a7) | DC listed; remote per Jobicy | $85,000-$120,000 | Bank-charter coordination; confirm remote (DC hybrid fails) | Scanner |
| 3.3 | Solace | [Compliance Program Manager](https://jobs.ashbyhq.com/Solace/41194a36-542e-4b3c-9f55-1d239c0b1f08) | Remote US | $90K-$135K + equity | Program role; healthcare compliance domain gap | Scanner |
| 3.3 | TEKsystems | [Network Deploy Planner II](https://careers.teksystems.com/us/en/job/JP-006469369/Network-Deploy-Planner-II) | Herndon, on-site contract | $36-$50/hr | Data center network capacity planner; network deployment gap; closes 2026-12-22 | Scanner |
| 3.3 | Vetcove | [Account Manager-Customer Success](https://jobs.ashbyhq.com/Vetcove/24fed81a-5068-47fc-b448-4e366b01651d) | Remote US | $80,000-$110,000 + bonus | Non-technical account management | Scanner |
| 3.2 | Evolv Technology | [CX Deployment Specialist](https://apply.workable.com/j/0442D316E2) | Remote US (ideally Chicago, others considere… | $79,000-$129,000 base + bonus, equity | Implementation program role, good pay; gaps: 3+ yrs program management, hospital deployment experience; 25-30% travel flagged | Sweep |
| 3.2 | iSpeedToLead | [CSM - Agent Partners](https://jobs.ashbyhq.com/iSpeedToLead/662cdd19-68b1-49c5-b2de-f769f88dc292) | Remote global | not posted | Non-technical CSM, low pay likely | Scanner |
| 3.2 | Legal Intake Pros | [Lead Docket Implementation Specialist](https://apply.workable.com/j/62D969DEF7) | Remote US | $65,000-$80,000 | Remote implementation role. Pay tops out at exactly the $80,000 floor. Lacks legal CRM and law firm experience | Sweep |
| 3.2 | M.C. Dean | [Financial Analyst (CIM) (33580)](https://mcdean.dejobs.org/tysons-va/financial-analyst-cim-tysons-va/3DDE57DDAC0545C0B46F9E23CB8204AC/job/) | Tysons, VA; occasional travel | $78,320-$117,480 | project finance and forecasting; accounting gap | M.C. Dean site |
| 3.2 | OSC Edge | [Business Analyst](https://oscglobal.bamboohr.com/careers/453) | Remote US | not posted | Federal BD analytics with Power BI; mandatory DoD contractor BD experience missing; check clearance wording | Sweep |
| 3.2 | Vector Security | [Project Manager](https://recruiting.ultipro.com/VEC1000/JobBoard/efa47289-614a-853c-0fbf-b23f53b84946/OpportunityDetail?opportunityId=5cdec710-b034-451b-b18f-e444a93fea6a) | Remote/US | pay not posted | security installation projects | Built In |
| 3.2 | VergeSense | [Project Coordinator](https://jobs.lever.co/vergesense/6e4f812c-7119-4c6b-bd0a-7632cef8ef3d) | Remote, US | $30-$34 an hour, below your $80,000 flo… |  | Built In |
| 3.1 | Appian | [Associate Application Engineer (2027 Graduates)](https://job-boards.greenhouse.io/appian/jobs/8035372) | McLean VA, on-site 5 days/week | $90,000-$95,000 | AI-app fit, but new-grad program that requires a current degree; posted July 2026; likely coding test | Title review |
| 3.1 | Data Trust | [Data Quality Coordinator](https://datatrust.bamboohr.com/careers/136) | Arlington, VA, in person Mon-Thu | $58,000-$60,000, below your $80,000 flo… |  | Built In |
| 3.1 | Graphiant | [Sales Engineer / Solution Architect](https://graphiant.bamboohr.com/careers/108) | Remote US | not posted | SD-WAN pre-sales; lacks 5+ years SE and channel sales | Sweep |
| 3.1 | M.C. Dean | [Financial Analyst (26919)](https://mcdean.dejobs.org/tysons-va/financial-analyst-tysons-va/2C164FD5E36342E099278BF9C81035BA/job/) | Tysons, VA | $78,320-$97,900 | accounting gap; very old posting, confirm open | M.C. Dean site |
| 3.1 | M.C. Dean | [System Administrator 2 (34275)](https://mcdean.dejobs.org/tysons-va/system-administrator-2/0C35B456CB7344E3B42EEA803E49825B/job/) | one on-site customer site, not named | $90,640-$113,300 | physical security systems support; nights, weekends, on-call | M.C. Dean site |
| 3.1 | PenFed Credit Union | [Observability Engineer II](https://careers.penfed.org/jobs/observability-engineer-ii-mc-lean---virginia---2026-12296-jobs) | Tysons/McLean, VA, hybrid; on-call | $79,400-$167,871 | Needs 6+ yrs observability plus Dynatrace and LogicMonitor; closes 2027-01-01 | Title review |
| 3.1 | Socket | [Customer Success Engineer](https://jobs.ashbyhq.com/socket/41042cb5-8cea-4b30-ad45-0a0878e31276) | Remote US or Canada, travel as needed | not posted | Direct CSE hit, but 6+ years and AppSec/DevSecOps background | Sweep |
| 3.0 | Alarm.com | [Software Rotation Program Associate](https://job-boards.greenhouse.io/alarmcom/jobs/8923631002) | Tysons, VA, office 4 days/week; first 3 mont… | $105,000-$110,000 + $5,000 bonus | New-grad program starting June 2027; likely coding test; 3 months in Minnesota | Title review |
| 3.0 | BJAK | [Backend Software Engineer - AI Finance Agent](https://jobs.ashbyhq.com/bjakcareer/b40a76d9-d71e-47f1-a44e-1638d20990de) | Remote, must be based in US | not posted | Backend fintech SWE; Python and API overlap; payments gap; coding assessment | Sweep |
| 3.0 | ElevenLabs | [Site Reliability Engineer](https://jobs.ashbyhq.com/ElevenLabs/2a99d0a0-adae-41b5-a7ef-f1d3faee60a7) | Remote global | not posted | SRE on-call and backend gap | Scanner |
| 3.0 | George Mason University | [Project Manager, Partnerships](https://listings.jobs.gmu.edu/jobs/project-manager-partnerships-arlington-va-virginia-united-states-other) | Arlington VA, on-site, part-time hourly (lon… | not posted | Part-time hourly; defense R&D partnership PM needing CRADA/MOU experience; closes open until filled | Title review |
| 3.0 | Hilton | [Revenue Specialist, RMCC Americas](https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/233948) | McLean, VA or Dallas, TX, hybrid | $52,500-$75,000 | Below the $80,000 floor; hotel pricing analytics fits IEOR; closes 2027-01-08 | Title review |
| 3.0 | M.C. Dean | [Program Support Specialist 1 (35126)](https://mcdean.dejobs.org/tysons-va/program-support-specialist-1-tysons-va/C6CF97AD23264C18AE98D54CB18BC3E1/job/) | Tysons, VA | $65,280-$81,600 | commissioning program admin; pay near floor | M.C. Dean site |
| 3.0 | NOVEC | [Engineer II - Operations Reliability (22606883)](https://careers.electric.coop/jobs/22606883/engineer-ii-operations-reliability) | Manassas, VA | pay not posted | outage data analytics and predictive models; EE and power-industry gaps; old posting, confirm open on NOVEC's own board | Hand check |
| 3.0 | Teach Plus | [Program and Operations Associate - Data](https://builtin.com/job/program-and-operations-associate-data/13822789) | Remote US; prefers Eastern/Central states | $68,000 fixed | Remote ops and data role; $68,000 is below the $80,000 floor; not yet confirmed on the employer's page | Title review |
| 3.0 | Verse | [Customer Success Manager](https://job-boards.greenhouse.io/verse/jobs/5465897008) | Remote; travel 20-30% | $115,000-$150,000 | Renewable-energy procurement knowledge required | Scanner |

## 4. Questions for the owner

1. **Microsoft Azure Advanced Cloud Engineer 2** ([posting](https://apply.careers.microsoft.com/careers/job/1970393556971484), $102,100 to $202,200, needs the "Microsoft Cloud Background Check", which is not a clearance) failed only because its pay midpoint is $152,150, just over the $150,000 rule. It would otherwise score about 4.0. Apply anyway?
2. **M.C. Dean "Staff" titles** failed only on the title word: Project Controls Staff (31389, 33101), Cost Engineer Staff (31741, 32880) and Project Engineer Staff (31931). At M.C. Dean these may be a pay level, not a senior role. Read them?
3. **Apply bar:** keep 3.5, or count the 3.0 to 3.4 Consider jobs toward the 10 a day? (Asked on 2026-12-21, not yet answered.)
4. **Amazon and AWS rule:** keep it now that the assessment is done?
5. **Title filter:** add the keywords in section 5?
6. **Greenhouse sweep:** Greenhouse refused about 7,370 boards tonight with "too many requests" (section 6). Should a slower Greenhouse-only sweep be set up? It needs a small change to career-ops and several hours of running.

## 5. Gap found: the scanner's title filter

The scanner keeps a job only if its title contains one of 108 keywords in `portals.yml`. Today it dropped 10,555 jobs on title alone; 827 of them were in Northern Virginia or remote US. A read of 66 of those found 14 Apply and 11 Consider jobs, including Navy Federal Project Manager (4.1), PenFed Engineer I, AI (4.4), Hilton Workforce Insights Analyst (4.2) and George Mason Consultant (3.8).

None of these titles contains a keyword:

| Keyword to add | Local or remote-US jobs it would have kept today | Good finds it would have caught |
|---|---|---|
| Project Manager | 10 | Navy Federal (4.1), City of Alexandria (3.3) |
| word:AI | 8 | PenFed Engineer I, AI (4.4) |
| Systems Engineer | 6 | Alarm.com Cloud Systems Engineer (3.4) |
| Client Success | 5 | Affirm (3.6) |
| DevOps | 3 | Alarm.com DevOps Engineer, 2 openings (3.8) |
| Product Operations | 2 | Coinbase (3.7) |
| Quality Engineer | 2 | Alarm.com Quality Engineer I (3.6) |
| IT Analyst, Technology Analyst | 2 | Prince William County (3.9), Appian (3.4) |
| Consultant (alone) | not counted | George Mason Consultant (3.8) |
| Fraud | 1 | SentiLink (3.7) |

Each keyword adds only a few jobs a day, so the extra triage is small. The same filter is why 52 City of Alexandria jobs and 119 of 125 George Mason jobs never reached the pipeline. Some job titles there are generic ("Consultant", "Project Manager").

## 6. Sources that need a person or a later retry

- **Job boards that block scripts (Cloudflare "challenge", HTTP 429 or 403).** Each was retried once, 45 seconds apart. Getting around the block was not attempted. Open these in a browser:
  - **Not read at all (15):** Equinix, CyrusOne, Vantage Data Centers, Prime Data Centers, nVent, Johnson Controls, Rosendin, Metropolitan Washington Airports Authority, Fannie Mae, Freddie Mac, TransUnion, Hewlett Packard Enterprise, Cisco, NVIDIA, CelerData.
  - **Read in part:**
    - Clark Construction: 140 of 447 jobs.
    - HITT Contracting: 100 of 294.
    - NTT Global Data Centers: 100 of 236.
    - Comcast: 100 of 584.
    - QTS: partly; its 3 new jobs all failed.
  - **Microsoft:** 4 of its 7 searches did not run ("datacenter", "data center", "support", "operations").
  - **The pattern:** most of these are Workday boards, the same block as on 12-18 and on the other computer. The scanner reports NVIDIA, Prime Data Centers and CelerData as unreachable for 3 or more runs.
- **Sites that forbid automated reading** (robots.txt or terms):
  - Not searched: LinkedIn and Dice.
  - Read through public copies instead: NOVEC's own job site (through the electric co-op job board) and NOVA Community College's (through jobs.virginia.gov).
  - Indeed still returns HTTP 403.
- **PenFed:** its application site says it is down (see section 1).
- **18 entries in `portals.yml` have no reader:** OpenAI, LivePerson, Talkdesk, Genesys, Salesforce, Langfuse, Cognigy, Make.com, Vinted, Revolut, Bosch, Shopify, Aiven, Zendesk, MessageBird, Tiqets, Zep AI and Maxim AI. Most came with the career-ops starter list and hire in Europe. OpenAI is the only one worth a hand check.
- **Aggregators in the sweep:** Jobgether (24 matches) and Weekday AI (4 matches) post jobs for other companies and usually do not name them. Under the aggregator rule those were skipped; one Weekday AI job failed on its title first. One Jobgether job that named its employer (EverHealth) was confirmed on the employer's own site and kept. An OpenDataJobs job named its recruiter (Peregrine Advisors) and failed because it requires citizenship.
- **The sweep could not read 30,101 of the 58,408 boards in its directory:**
  - **Greenhouse (7,763 of 8,333):** 393 of those boards no longer exist. Greenhouse answered almost all the rest with HTTP 429, "too many requests". A Greenhouse-only rerun at about 7:50 PM was refused the same way, so it was stopped. In a check of 20 of the missed boards, 11 were live, so perhaps 3,500 live Greenhouse boards were not read. The Greenhouse employers in `portals.yml` were not affected: the scanner read them normally this morning. Reading the rest would need a slower sweep (a change to career-ops) running for several hours.
  - **iCIMS (all 10,108):** the address that all iCIMS job sites point to (`dist-sdl-prd.cloud.icims.tools`) had no IP address tonight, both from this computer and from a public DNS server. That looks like a problem on iCIMS's side. Try the sweep again another day.
  - **JOIN (all 5,746):** not read. JOIN mostly lists European employers.
  - **Lever, BambooHR, Ashby and Paylocity:** almost every board that could not be read (6,483 of 6,484) answered "not found": the employer no longer uses it. Their gaps are not a problem.
- **One slip to note:** while looking up the Milliman job, an agent made one request to a search page that Milliman's robots.txt disallows. The job failed triage anyway.
- **28 employers the scanner misses.** The Built In jobs in section 3 come from employers that are not in `portals.yml`, though all of their boards are readable (BambooHR, ADP, Workday, Ashby, Greenhouse, Lever, SmartRecruiters, UltiPro). They could be added.

## 7. Setup on this computer

- career-ops v1.41.0 is now installed on this computer in `career-ops/` (outside git), with `.career-ops-data` pointing at `../career-data`.
- `node doctor.mjs` passes with 3 warnings: the web dashboard's packages are not installed, no Playwright browser tool is set up for the assistant, and `profile.yml` has a key the tool does not know ("dealbreakers").
- career-ops v2.0.0 is out. It was not installed, because `README.md` pins 1.41.0. Updating is the owner's call.

## 8. Files changed

- `career-data/data/pipeline.md`:
  - Today's scanner jobs that failed triage moved to Processed as skipped, each with its reason.
  - The rest carry a triage note.
  - For aggregator jobs, the employer's link replaced the aggregator's.
  - New Pending lines for the M.C. Dean, NOVA, NOVEC, Built In and title-review finds, the four dated leads from the 2026-12-18 sources research, and the sweep's matches (Apply and Consider as Pending, the rest as Processed skips).
- `career-data/data/scan-history.tsv`: rows written by the scanner, and the 101 rows the sweep wrote. `career-data/data/dead-boards.tsv` and `empty-boards.tsv` record boards the sweep found gone or empty, so later sweeps can skip them.
- This report.

## 9. Applications submitted (owner said "apply those in chrome", scope "Top 10 tonight")

Submitted in Chrome after the owner approved each batch of new answers in chat. Each one is recorded in the tracker, its draft's first line and its report's Status line.

| # | Company | Role | Score | Submitted | New answers the owner approved |
|---|---|---|---|---|---|
| 054 | Navy Federal Credit Union | Project Manager (job 35513, Vienna hybrid) | 4.1 | 2026-12-21, about 9 PM ET (closed that night) | E-signature with the no-AI-in-interviews clause |
| 058 | Clipboard | Sales Operations Analyst | 4.0 | 2026-12-21 | none |
| 055 | Carrot | Business Intelligence Analytics Engineer | 4.4 | 2026-12-22 | Drug test and background check Yes; knows nobody at Carrot |
| 060 | YipitData | Solutions Engineering Analyst | 4.4 | 2026-12-22 | Minimum salary $100,000; NY tax and reference-call acknowledgments; why-text |
| 059 | Dune | Solutions Engineer | 4.2 | 2026-12-22 | Why-text; blockchain-data answer (limited experience) |
| 061 | BaubleBar | Analytics Engineer - Remote | 4.1 | 2026-12-22 | Salary $110,000; core hours 9 to 6 Eastern |
| 064 | vCluster Labs | People Engineer (AI Engineer for HR) | 4.1 | 2026-12-22 | none |
| 056 | Spreedly | Support Engineer | 4.0 | 2026-12-22 | Rippling terms; AI review left on |
| 062 | BJAK | Applied AI Engineer | 3.8 | 2026-12-22 | Nationality Taiwanese; marketing consent; Node.js Yes and AI evaluation Yes (owner's own answers, not in cv.md) |
| 063 | ELLKAY | ePMO - AI Business Analyst | 3.7 | 2026-12-22 | Salary $125,000; e-signature attestation (verification incl. credit and criminal record) |

Not applied: 057 Bechtel AI Engineer (4.5). The job text says nothing about citizenship, but the form's own screening question requires US citizenship. Recorded as SKIP. Bechtel's Forward Deployed Engineer (302411) has no such question but asks for 5 to 8 years.

Notes:
- Rippling (Spreedly) failed with "Unable to apply" until the location was picked from the suggestion list.
- The Rippling resume parser read the website as austin93114; it was corrected by hand.
- ADP (ELLKAY) needed an email code (owner entered it) and offered a BrightJump account, declined.
- Next after these: Clipboard sends a 2-hour take-home (48 hours); BJAK sends an online assessment; Carrot interviews include a 60-minute task.

Running total: 20 applications on 2026-12-18 plus 10 here (054 to 064, without 057) = 30 in this session.
