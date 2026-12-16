# A3 Hyperscalers (Microsoft, Google, Oracle, Meta), searched 2026-12-15

Amazon/AWS excluded per instructions.

## FITS (both are weak fits; see caveats)

| Employer | Title | Job ID | Location as posted | Workplace | Commute | Base pay as posted | Years required | Citizenship/clearance | Travel | Top 3 requirements | Weakest for candidate | Rank | Posted | URL | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Oracle | Business Process Analyst 3 | 350412 | United States | Description says "This is a remote, non-federal role." | remote | "US: Hiring Range in USD from $34.66 to $71.30 per hour; from: $72,100 to $148,300 per annum" | Preferred "5+ years of experience in business process analysis, business operations, consulting, strategy, program management, or a related field" (no hard minimum found) | none found ("non-federal") | not stated | Process analysis and project management; leading cross-functional projects without authority; advanced Excel and PowerPoint | Sales Ops / go-to-market business process work, not technical or data engineering; 5+ yrs preferred | 3 (loose) | 2026-11-17 | https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/350412 | CONFIRMED OPEN (Oracle Recruiting Cloud API record, no end date; I did not open the human page in a browser) |
| Oracle | Business Systems Analyst- Sales Compensation | 353560 | United States | not stated | not stated (likely remote, unverified) | "US: Hiring Range in USD from $29.81 to $63.65 per hour; from: $62,000 to $132,400 per annum" | Preferred "Six or more years of experience in business systems analysis, sales compensation..." (no hard minimum found) | none found | not stated | Business requirements gathering; Excel and data reconciliation; testing and validating changes | Sales compensation domain; location/remote not stated | 2 (loose) | 2026-12-14 | https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/353560 | CONFIRMED OPEN (API record); remote status not stated, verify before applying |

Oracle URL pattern is the standard Oracle Recruiting Cloud job page; I confirmed the jobs through the public requisition API, not the rendered page.

## NEAR MISSES

| Employer | Title | ID | Location | Limit broken |
|---|---|---|---|---|
| Microsoft | Business Program Manager | 200070604 | Reston + 3 more, 1 day/week in office | Citizenship: "This position requires verification of U.S citizenship"; also 3+ yrs required, DC-metro residency required. Pay USD $97,600 - $188,400 (IC4). Posted Dec 10, 2026 |
| Microsoft | Senior Data Center Technician | 200071200 | Richmond | Hands-on technician, citizenship verification, location. $34.13 - $56.54/hr |
| Microsoft | Power Platform Technology Consultant-CTJ-Top Secret | 200070594 | Springfield, VA | Top Secret clearance, on-site |
| Microsoft | All "CTJ" Reston roles (TPM, Security, SRE, Data Scientist, Cloud Network Engineer) | various | Reston | Clearance / TS/SCI / Poly, mostly Senior+ |
| Microsoft | Logistics Technician | not captured | Ashburn | Hands-on technician |
| Microsoft | Critical Environment / Senior Critical Environment Technician | not captured | Dulles / Boydton | Hands-on technician |
| Google | Program Manager III, Spares Management, Data Center Equipment | no ID shown on results page | Leesburg, VA + 22 more | 5 yrs program management plus supply/demand planning experience. Closest topic fit but years too high |
| Google | Technical Program Manager II, Colocation Infrastructure, Cloud Networking | no ID shown | Reston, VA; Thornton, CO | 2 yrs program mgmt but needs data center/colocation and network infrastructure experience. Likely the already-found TPM II 138419014865953478 |
| Google | Customer Engineer roles, Google Public Sector (Databases; Platform Federal Financials; Field Sales) | no ID shown | Reston | 10 yrs customer-facing cloud architecture, federal |
| Google | Agentic Data Cloud Customer Engineer, Startups | no ID shown | Atlanta, NY + 2 | 6 yrs cloud native architecture, not NoVA |
| Google | Senior SWE AI/ML Technical Delivery, Sr Infra SWE SRE/Platform (Public Sector) | no ID shown | Reston | Senior, Top Secret/SCI |
| Google | Global Threat Analyst | no ID shown | Reston + others | 4+4 yrs security intel experience |
| Google | Data Center Manager / Technician / Facilities roles | no ID shown | Chester VA, Richmond | Location, critical facilities, hands-on |
| Oracle | Senior Data Center Operator | 352268, 352270 | Ashburn | Hands-on operations, likely 3+ yrs facilities |
| Oracle | Principal TPM, Data Centers (x4); Director Data Center Infrastructure Delivery; Sr Principal TPM End-to-End DC Delivery | 351635, 351636, 351645, 351643, 351627, 349897, 348956 | VA, United States | Principal/Director level |
| Oracle | GDI roles: Agentic AI Developer, Consulting Technical Project Manager, Chief Cloud Architect (Reston) | 348548, 348561, 348558, 348549 | Reston | Senior/manager level, Oracle Government/GDI (likely citizenship; not opened) |
| Oracle | Senior Security Engineer; Cloud Adoption Engineering Manager; SREs (Sovereign Cloud, ONSR) | 353709, 352307, 340915, 349999, 350003, 341027 | Reston / Austin | Senior; ONSR/sovereign roles typically need citizenship (not opened) |
| Oracle | Technical Proposal Writer | 350572, 347710 | Reston | Not in target role types; not opened |
| Oracle | Project Coordinator (Construction, Engineering, Energy and Water) | 353930 | United States (remote) | "Must be able to travel up to 50% based on customer needs"; pay $59,100 - $118,200 |
| Oracle | Oracle Cloud Technical Consultant | 346839, 346837 | United States | Pay $71,200 - $166,100, ERP consulting, not opened in detail |
| Meta | Manager, Energy Analytics | not captured | Reston + 8 more | Manager level; third-party listing (Remotive) shows $197,000 to $271,000, over pay cap |
| Meta | Manager, Global Infrastructure Site Services; Manager, Network Deployment & Support; Design Project Lead; Preconstruction Manager; Mechanical Engineer; Connectivity Systems Engineer; Network Engineer | not captured | Reston | Manager/senior/engineering level, not opened |

## UNCONFIRMED (not opened in detail)
- Meta "Global Schedule & Technical Integration Manager, Data Centers" and "Strategic Cost Management Lead, Infrastructure Data Centers" (both list Reston, VA). Titles suggest 5+ years and manager-level pay, so probably not fits, but I did not read the postings. Source: https://www.metacareers.com/jobsearch/?offices[0]=Reston%2C%20VA (employer page, 19 Reston items on 2026-12-15, I only read page 1 of 2).
- Oracle 353560 remote status (see FITS).

## Employer coverage notes
- Microsoft: browsed apply.careers.microsoft.com for Virginia + remote with queries "data center", "program manager", "analyst" (6 results, all federal/CTJ/senior) and US-wide "capacity planning" (list only). Did NOT run separate customer success, support engineer, procurement, supply chain queries. Almost all Virginia Microsoft postings are federal (citizenship verification or clearance). The direct JSON API refused non-browser calls.
- Google: searched Virginia with early/mid filter, "analyst", and "customer OR support OR solutions". Nothing under 3 yrs that matches. Results page does not show job IDs.
- Oracle: used the public requisition API (keywords Reston, Virginia, Ashburn, Herndon, Chantilly, remote variants, customer success, TAM, support engineer, data engineer, etc.). Keyword search also matches location text. No entry-level customer-facing or data roles in NoVA beyond the above.
- Meta: Reston office filter only, page 1 of 2 read.
- Anomalies: none (no prompt-injection text seen). One in-page JavaScript call to Microsoft's search API was blocked by the permission system, so I used the visible UI instead.

## ATS boards found
- Microsoft: https://apply.careers.microsoft.com/careers (Eightfold PCSX; also jobs.careers.microsoft.com)
- Google: https://www.google.com/about/careers/applications/jobs/results/
- Oracle: https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/jobs ; API: https://eeho.fa.us2.oraclecloud.com/hcmRestApi/resources/latest/recruitingCEJobRequisitions?onlyData=true&expand=requisitionList&finder=findReqs;siteNumber=CX_45001,limit=100,keyword=%22Reston%22,sortBy=POSTING_DATES_DESC
- Meta: https://www.metacareers.com/jobsearch/?offices[0]=Reston%2C%20VA
