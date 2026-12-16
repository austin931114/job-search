# A1: Data center operators (set A), checked 2026-12-15

Method: employer ATS JSON (Workday cxs API, Oracle Recruiting API, Paylocity board page, ironmountain.jobs API) read directly, then each candidate job record opened. All "CONFIRMED OPEN" items showed canApply true or were listed on the employer board today. No anomalies or AI-directed text found on any page, except one title/description mismatch (NTT JR102455, noted below).

## FITS

| Employer | Title | Job ID | Location as posted | Workplace | Commute | Base pay | Years required | Citizenship/clearance | Travel | Top 3 requirements | Weakest for candidate | Rank | Posted | URL | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Vantage Data Centers | Data Infrastructure and Systems Specialist, NA | R25648 | Denver, Colorado; also VA11 (Ashburn, VA per body text "Denver, CO, Ashburn, VA, New Albany, OH or Santa Clara, CA") | Hybrid (3 days on site, 2 flexible) | OK if Ashburn site chosen | "$110,000 - $115,000 Base" (range "based on Colorado market data and may vary in other locations") plus bonus | "3 to 6 years of relevant experience supporting production databases, data systems, or data-intensive applications"; "3 years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server" | none found | not stated | 1) intermediate to advanced SQL; 2) Python and Bash, with Golang and/or Java; 3) GitHub, Azure DevOps, Azure Data Lake, CI/CD, Liquibase | Golang/Java and 3 years production PostgreSQL/SQL Server administration-type experience; no Liquibase | 2 | 2026-12-15 | https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648 | CONFIRMED OPEN |

Notes: utility metering and billing data pipelines for data centers (BMS/Ignition into PostgreSQL and SQL Server, Azure Data Lake). Confirm with recruiter that the Ashburn site is a real hiring location (the posting header lists Denver first and the API lists extra locations as VA11, OH11, CA11).

## NEAR MISSES (hard limit broken)

| Employer | Title | Job ID | Location | Pay | Limit broken / reason | URL |
|---|---|---|---|---|---|---|
| STACK Infrastructure | AI Application Engineer (data engineering, Databricks) | JR00354 | Denver, CO, "Hybrid · Denver" | $128,260.00 - $146,017 | Location excluded (Denver hybrid). Role itself is a strong match (rank 4/2), years "3-5 years", no citizenship text. Worth asking if remote is possible. | https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER/job/Denver-CO/AI-Application-Engineer_JR00354 |
| Digital Realty | Implementation Manager | 9216 | Ashburn, VA, On-site | Compensation range: $110-130k | "3-5 ye[ars]" required, construction/MEP drawing and mission-critical project management, colo deployments; weak fit | https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9216 |
| Digital Realty | Associate Market Manager | 9287 | Ashburn, VA, Hybrid | not checked | "At least five years" real estate asset management; finance/CRE degree | https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9287 |
| CyrusOne | Manager, Data Center Planning | R0008520 | Sterling, VA, 5 days on site | not posted in text read | People manager, "2-4 years of formal people-management", 20-30% travel, "U.S. Citizenship may be required ... government contract" | https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Manager--Data-Center-Planning_R0008520 |
| Vantage | Lead Operations Budget Analyst, NA | R24516 | Denver, CO; Ashburn, VA; Santa Clara, CA | $120,000 - $130,000 + bonus | "Five or more years" financial analysis; senior-level finance | https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Lead-Operations-Budget-Analyst--NA_R24516 |
| Vantage | Business Optimization Specialist, Global | R24325 | Remote - US | not posted | "4 to 7 years" FP&A/budgeting/business analysis | https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Remote---US/Business-Analyst--Budget-Planning---Financial-Operations--Global_R24325 |
| Vantage | Interconnection and MMR Manager, NA | R25417 | San Antonio / New Albany / Port Washington / Shackelford | not posted | Location excluded, regular travel | https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/San-Antonio-Texas/Interconnection-and-MMR-Manager--NA_R25417 |
| Aligned | Customer Technical Program Manager | JR101217 / JR101183 | DFW01_02 plus IAD-02 among 6 sites | $110,000 - $175,000 + bonus | "5 years" project mgmt in data centers, mechanical/electrical background, travel up to 25% | https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/DFW01_02/Customer-Technical-Program-Manager_JR101217 |
| Aligned | Project Manager, Procurement | JR101184 | DFW01_02 plus IAD-01 among 7 sites | not posted | "5 years" project management, travel 25% | https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/DFW01_02/Project-Manager--Procurement_JR101184 |
| Aligned | Associate, Customer Technical Program Manager | JR101230-1 / JR101219 | PHX-04, DFW, ORD-01, PDX-01 | not posted | Location excluded (no Virginia site listed); "1-3 years", travel up to 25% | https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/PHX-04/Associate--Customer-Technical-Program-Manager_JR101230-1 |
| QTS | Customer Success Manager - Hyperscale | R2026-2580-1 | US VA Ashburn 1 DC1 | $103,350.00 - 155,714 | "9 years" customer success/account/program mgmt | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-VA-Ashburn-1-DC1/Customer-Success-Manager---Hyperscale_R2026-2580-1 |
| QTS | Enterprise IT Support Engineer | R2026-2668 | US VA Ashburn 1 DC1 | $71,984.25 - 110,083 | "Citizenship for this position is required by law due to federal customer contracts" | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-VA-Ashburn-1-DC1/Enterprise-IT-Support-Engineer_R2026-2668 |
| QTS | Project Manager II Infrastructure (DCIM) | R2026-2474-1 | Irving TX plus Ashburn among 7 sites | not posted | Same citizenship-required wording | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-TX-Irving-DAL1/Project-Manager-II-Infrastructure--DCIM-_R2026-2474-1 |
| QTS | Analyst, Insurance & Risk | R2026-2254-1 | Ashburn, VA (also Richmond, Duluth, Overland Park) | $98,670.00 - 150,892 | "Three or more years of experience with insurance and bonding in the real estate and construction industry" | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/Ashburn-VA/Analyst--Insurance---Risk_R2026-2254-1 |
| QTS | Procurement Operations Analyst | R2026-2524 (also R2026-2186) | Irving TX; Duluth GA | not posted | Location excluded (no Virginia, no remote stated); R2026-2186 travel up to 20% | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-TX-Irving-DAL1/Procurement-Operations-Analyst_R2026-2524 |
| QTS | Community Procurement Program Manager | R2026-2742-1 | Irving TX, Duluth GA, Overland Park KS | not posted | "8 years" experience; location | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-TX-Irving-DAL1/Community-Procurement-Program-Manager_R2026-2742-1 |
| QTS | Manager, Demand Planning - Power Equipment | R2026-2600-1 | Irving TX, Overland Park KS | not posted | "5 years"; location | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-TX-Irving-DAL1/Manager--Demand-Planning---Power-Equipment_R2026-2600-1 |
| QTS | Interior Design Occupancy and Space Planner Analyst | R2026-2129-1 | Overland Park KS; Ashburn VA among 5 | not posted | AutoCAD required, "2-5 years" design/space planning, not data | https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/Overland-Park-KS/Interior-Design-Occupancy-and-Space-Planner-Analyst_R2026-2129-1 |
| NTT Global Data Centers | Client Success Manager | JR102504-1 | Remote, USA | $83,300 - 136,900 | "5 years of relevant experience" including "minimum of 2 years in the data center co-location industry"; travel to sites | https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Client-Success-Manager_JR102504-1 |
| NTT GDC | Continuous Service Improvement/Operational Excellence Analyst | JR102455 | Remote, USA | $76,000 - $105,000 | "Travel required upon request. 25% to 50% possible." Anomaly: body text describes a "Senior Associate Business Operations Specialist" (finance/investment ops), not the title. | https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Continuous-Service-Improvement-Operational-Excellence-Analyst_JR102455 |
| NTT GDC | Incident Management Program Lead | JR102160-1 | Remote, USA | $123,025 - $155,000 | "4-6 years" / "5 years" incident management; pay above target, travel domestic and international | https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Incident-Management-Program-Lead_JR102160-1 |
| NTT GDC | Global Supply Chain Category Manager | JR102079 | Remote, USA | $135,500 - $193,500 | "10 years", leadership, travel 25% | https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Global-Supply-Chain-Category-Manager_JR102079 |
| NTT GDC | Service Delivery Program Manager, GID Operational Excellence | JR102007 | Remote, USA | $118,300 - $175,000 | Pay mostly above $130k; posted 2026-09-23; not read in full for years | https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Service-Delivery-Program-Manager--GID-Operational-Excellence_JR102007 |
| Iron Mountain | Pre-Sales Solution Architect | J0108015 | Remote US (states listed TN, TX, CA, WA, FL; Virginia not seen in list) | $107,500 - $143,300 | "5+ years" solutions/pre-sales/data engineering; travel "20% to 30%" | https://ironmountain.jobs/ (search reqid J0108015) |
| Iron Mountain | Project Controls Specialist - Data Center | J0107107 | Remote US | $81,200 - $108,300 | "5-7 years" mission-critical construction project delivery | https://ironmountain.jobs/ (search reqid J0107107) |
| CloudHQ | Information Security & Compliance Senior Analyst | 4614876 | Ashburn, VA - LC1 | not posted | "5 years" GRC | https://recruiting.paylocity.com/Recruiting/Jobs/Details/4614876 |
| CloudHQ | Systems Administrator | 4505898 | Ashburn, VA | not posted | "5+ years of technical support" | https://recruiting.paylocity.com/Recruiting/Jobs/Details/4505898 |
| CloudHQ | Telecom Infrastructure Project Manager | 4537995 | Ashburn, VA - LC4 | not posted | "5+ years" infrastructure management | https://recruiting.paylocity.com/Recruiting/Jobs/Details/4537995 |
| Equinix | Data Center Customer Operations III | JR-165095 | Ashburn, On-site | not read | Hands-on operations technician work | https://equinix.wd1.myworkdayjobs.com/External/job/Ashburn/Data-Center-Customer-Operations-III_JR-165095 |
| Equinix | Hyperscale Customer Program Manager 4/5 | JR-164041 | Singapore (hybrid) | not read | Location excluded | https://equinix.wd1.myworkdayjobs.com/External/job/Singapore/Hyperscale-Customer-Program-Manager-4_JR-164041 |
| Sabey | Identity Security Engineer | not shown | Ashburn, VA (also Tukwila, Austin, NY) | not posted | Not a target role (security), no ID or years on page | https://sabeydatacenters.com/about/careers |
| CloudHQ | Assistant Cost Manager | 4702472 | Ashburn, VA - LC4 | n/a | Already in the found list (Paylocity 4702472); still listed as published 2026-12-03 | https://recruiting.paylocity.com/Recruiting/Jobs/Details/4702472 |

Other Virginia roles seen and skipped as technician/facilities/electrical/construction/senior: Equinix Critical Facilities V, Sr. Controls Engineer, Director/Senior sales roles; CyrusOne Service Delivery Tech II, Sr. Facility Manager; Aligned IAD Chief Engineer/technician roles; Vantage Director Site Operations (Sterling R25578); STACK Critical Operations Technician (Leesburg), Project Manager Construction (Manassas), Network Engineer (Gainesville Corporate JR00455); NTT Ashburn/Gainesville technician, supervisor, security officer roles; Iron Mountain Manassas/Front Royal facilities roles; CloudHQ construction/design/commissioning roles.

## UNCONFIRMED

- Digital Realty remote or other NoVA analyst roles: none found on the Oracle board (176 jobs read). Aggregator mention of "Sr. Global Solutions Engineer" (CareerBuilder, Ashburn) and "Engineer IT-Support" ($70,000 - $90,000) did not appear on the employer board today, so unconfirmed and likely closed: https://www.careerbuilder.com/job-details/sr-global-solutions-engineer-ashburn-va--de61fc0b-f642-424b-bf0b-95068a823351
- Iron Mountain "Project Controls - Planning & Scheduling - North America" J0100698 lists a Richmond, VA remote entry (last updated 2026-04-17); not opened in full, likely 5+ years/PMP.
- Vantage Analyst Portfolio Management (aggregator) not on the Vantage board; treat as closed.

## ATS boards found

- Equinix -> https://equinix.wd1.myworkdayjobs.com/External (295 jobs read; no NoVA analyst/customer/data roles)
- Digital Realty -> https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003 (Oracle Recruiting, API: /hcmRestApi/resources/latest/recruitingCEJobRequisitions, siteNumber CX_2003)
- CyrusOne -> https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal (99 jobs read)
- QTS -> https://qtsdatacenters.wd5.myworkdayjobs.com/QTS (256 jobs read)
- Vantage -> https://vantagedc.wd1.myworkdayjobs.com/Vantage (140 jobs read)
- STACK -> https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER (46 jobs read)
- Aligned -> https://aligneddc.wd12.myworkdayjobs.com/aligneddc (160 of 203 read; remaining 43 not read)
- CloudHQ -> https://recruiting.paylocity.com/Recruiting/Jobs/All/d38e9867-3cd9-4254-b3ff-46e251ca1eee
- Iron Mountain -> https://ironmountain.jobs/ (JSON: https://ironmountain.jobs/api/v1/solr/search?q=&location=Virginia&page=1&num_items=50; 185 US jobs read)
- NTT Global Data Centers -> https://nttglobaldatacenters.wd501.myworkdayjobs.com/External (254 jobs read)
- Sabey -> https://sabeydatacenters.com/about/careers (page lists 8 jobs; apply links via parent site, no ATS API found; curl gets 403, read via browser)

## Not fully searched

- Aligned: last ~43 of 203 jobs not read (older postings).
- Sabey: no analyst/customer/data roles on its page; page only.
- Equinix, CyrusOne, Digital Realty "N Locations" entries hide extra locations; only the most relevant were opened.
