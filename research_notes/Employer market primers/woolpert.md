# Market primer notes: Woolpert

Slug `woolpert`, section `mkt-woolpert`, order 95, roles `bi-ae`. Job: Business Intelligence Developer, tracker #66 (Applied 2026-12-22; remote US; $75,400 to $94,300). Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/woolpert.json` (validator: no problems, no warnings; about 944 words by its count). Researched 2026-12-23.

Note on method: the web search budget shared by all agents in this session ran out at the start of this employer's research. Everything after the Databento primer was found by opening known pages directly (the company's own pages, the card's links, the US Code, the FAR, USGS, NOAA). No search engine was queried another way. Facts that would have needed a search are listed under "Could not confirm".

## What I read

Repository (read only):
- Interview card `career-data/interview-prep/woolpert-business-intelligence-developer.md` (header, 15-minute version, company facts, "Missing from the site").
- Tracker row #66 in `career-data/data/applications.md`.
- Site texts: `site/data/interview/industry-build.js` (topics "How builders make money: contracts, margins, backlog" and "What changed in 2025 and 2026: demand, prices, lead times", with Woolpert's ENR rank, 2025 revenue, B-Global Tech and the NOAA hydrographic contract), `site/data/guide/pm-rounds.js` ("Cost forecasting, billing and month-end", `pm-forecast`), `site/data/guide/pm.js` (the block "Profit and loss on a services project": revenue, cost, margin, fade), term cards `utilization` (capacity utilization, global), `idiq`, `firm-fixed-price`, `cost-reimbursable`, `time-and-materials`, `construction-backlog`; `subjects.txt`; `existing-terms.txt` (no card for lidar, GIS, map layer, datum, Brooks Act, QBS, multiplier, net revenue or billable hours). I also checked `site/gloss.js`: the cards that match "layer" and "vector" are local to their own topics, so they will not underline words in this primer; `utilization` is global and will underline "utilization" here.

Web (opened in full unless marked, all on 2026-12-23):
1. Posting, Woolpert on Greenhouse, https://job-boards.greenhouse.io/woolpert/jobs/4541376009. Open: Apply button, no closed notice; Remote, United States; $75,400 to $94,300. Prefers "familiarity with geospatial or project-based financial data sets"; requires experience with Finance on project profitability.
2. Woolpert, About, https://woolpert.com/about/ (service lines, markets, 3,500+ professionals, 75+ locations, founded 1911 in Dayton, rankings, Esri, Google and Trimble as partners, acquired mapping firms; ownership and revenue not stated).
3. Woolpert, Careers, https://woolpert.com/careers/ (Principal Program: employees who lead may own shares; "We have a unique ownership structure", quoted from the CEO).
4. Woolpert, ranked No. 36 on ENR Top 500 Design Firms, 2026-04-24, https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/
5. Woolpert, acquires B-Global Tech, 2026-11-17, https://woolpert.com/news/woolpert-acquires-b-global-tech/
6. Woolpert, acquires Dawood, 2025-07-22, https://woolpert.com/news/woolpert-acquires-dawood-award-winning-pennsylvania-based-infrastructure-and-geospatial-firm/
7. Woolpert, News page 1, https://woolpert.com/news/ (2026 items: B-Global Tech 2026-11-17, Hitachi design review 2026-12-10, two leadership items, a park groundbreaking).
8. Woolpert, News page 2, https://woolpert.com/news/page/2/ (USACE Mobile District I-ATLAS contract 2026-03-26; Saildrone and Woolpert map the Mariana Islands seafloor for NOAA 2026-02-24; NOAA shoreline mapping IDIQ 2025-06-19; Bluesky 2025-05-13; ENR No. 39 on 2025-04-24; others).
9. Woolpert, selected by NOAA for hydrographic survey IDIQ, 2025-01-14, https://woolpert.com/news/woolpert-selected-by-noaa-for-hydrographic-survey-idiq-contract-supporting-safety-of-navigation/ (not used in the primer; the site's construction guide already has it).
10. GeoWeek News, Woolpert acquires Bluesky International, 2025-05-13, https://www.geoweeknews.com/articles/woolpert-acquires-bluesky-international/ (press).
11. PRWeb, Woolpert announces strategic investment by MSD Partners, 2021-03-24, https://www.prweb.com/releases/woolpert-announces-strategic-investment-by-msd-partners-881036554.html (Woolpert's release; Long Point Capital exited; 1,100 employees and 42 offices then).
12. 40 U.S.C. 1102, 1103 and 1104 (Brooks Act), Cornell LII copies: https://www.law.cornell.edu/uscode/text/40/1102 , /1103 , /1104 (uscode.house.gov returned 404 for the chapter link I tried).
13. FAR subpart 36.6, https://www.acquisition.gov/far/subpart-36.6 (FAC 2026-01, effective 2026-03-13; page last updated 2026-07-28; no FAR overhaul renumbering shown).
14. USGS, 3D Elevation Program, https://www.usgs.gov/3d-elevation-program (first national baseline as of 2026-09-30).
15. USGS, Topographic data quality levels, https://www.usgs.gov/core-science-systems/ngp/3dep/topographic-data-quality-levels-qls
16. USGS, Partner with USGS to acquire data, https://www.usgs.gov/3d-national-topography-model/partner-usgs-acquire-data (the Data Collaboration Announcement replaced the Broad Agency Announcement from FY2024; partners fund work through the Geospatial Products and Services Contracts or act as the acquiring authority).
17. USGS, 2025 post-wildfire lidar data, Los Angeles, dated 2025-01-24, https://www.usgs.gov/3d-elevation-program/science/2025-post-wildfire-lidar-data-los-angeles-ca (NV5 named as a prime contractor to 3DEP through the Geospatial Products and Services Contracts).
18. NOAA, What is lidar?, updated 2026-09-23, https://oceanservice.noaa.gov/facts/lidar.html
19. NOAA National Geodetic Survey, new datums, https://geodesy.noaa.gov/datums/newdatums/index.shtml (NAD 83 to be replaced by NATRF2022, PATRF2022, CATRF2022 and MATRF2022; NAVD 88 by a geopotential datum; no release date on the page).
20. Esri, About Esri overview, https://www.esri.com/en-us/about/about-esri/overview, and What is GIS?, https://www.esri.com/en-us/what-is-gis/overview (definition of GIS; customer counts without dates; not cited in the primer).
21. NV5, home page, https://www.nv5.com/ (investor link goes to TiC Solutions; ir.nv5.com redirects to the home page).
22. TiC Solutions, home page, http://ticsolutions.com/ ("parent company of Acuren and NV5"; Geospatial among its service areas; 11,000 technical experts; 200+ locations).
23. Dewberry, About us, https://www.dewberry.com/about-us ("family-owned"; Fairfax, Virginia; geospatial, mapping and survey among its services).
24. Merrick and Company, home page, https://www.merrick.com/ ("100% Employee-Owned"; aerial lidar and imagery; 1,100+ staff; 27+ locations).
25. Deltek, 47th Annual Clarity Architecture and Engineering Industry Study, https://info.deltek.com/Clarity-AE (nearly 900 US and Canadian A&E firms; median operating profit on net revenue 16.7%; industry survey; the page gives no utilization or multiplier figures).

Pages that failed: https://woolpert.com/?p=27443 (404), a guessed USGS GPSC page (404), a guessed NGS timeline page (404), investors.ticsolutions.com (no such host).

## Facts used, with dates

- Woolpert: architecture, engineering, geospatial, data and technology, planning and consulting; founded 1911 in Dayton; 3,500+ professionals in 75+ locations (About, read 2026-12-23).
- No. 36 on ENR's 2026 Top 500 Design Firms (No. 39 in 2025); 2025 revenue more than $750 million, about $650 million in 2024; staff from about 2,700 to more than 3,200 during 2025 (Woolpert, 2026-04-24).
- Acquisitions: Bluesky International, the UK's largest commercial aerial survey firm, with its own aircraft and sensors (2025-05-13); Dawood, Harrisburg, survey, laser scanning, GIS and digital twins, 150+ staff (2025-07-22); B-Global Tech, Barcelona, 200+ data center designers, bringing Woolpert to 1,200+ data center staff (2026-11-17).
- Federal work: NOAA National Geodetic Survey shoreline mapping, a multiple-award IDIQ with a $250 million ceiling, covering topographic and bathymetric lidar, aerial imagery and ground control, for a national digital shoreline of about 95,000 miles (2025-06-19); USACE Mobile District, $49.9 million over two years to run and maintain I-ATLAS airborne lidar sensors and process their data, ending March 2028 (2026-03-26); NOAA Office of Coast Survey hydrographic survey IDIQ, shared ceiling $450 million, five years to 2029 (2025-01-14).
- Ownership: Principal Program share ownership for employees (Careers, read 2026-12-23); MSD Partners invested in partnership with management in 2021 (release 2021-03-24). Neither page says who holds what share today.
- Brooks Act: surveying and mapping are architect-engineer services (40 U.S.C. 1102); rank at least three most highly qualified firms on published criteria (1103); negotiate fair and reasonable compensation with the top firm, then the next if talks fail (1104). FAR 36.6: SF 330, evaluation boards, discussions with at least three firms, negotiation in order; surveying must be bought this way (36.601-4(a)(4)); mapping not tied to real property work may be bought under FAR parts 13, 14 or 15.
- 3DEP: first national baseline as of 2026-09-30; DCA since FY2024; QL2 is at least 2 points per square meter and 10 cm RMSEz; NV5 a prime contractor through GPSC (2025-01-24).
- Lidar: pulsed laser from aircraft, with GPS and an inertial measurement unit, gives a point cloud; topographic lidar uses near-infrared light, bathymetric lidar green light (NOAA, updated 2026-09-23).
- Competitors: NV5 under TiC Solutions with Acuren; Dewberry family-owned, Fairfax; Merrick 100% employee-owned (their pages, read 2026-12-23).
- Design firm profit: median operating profit 16.7% of net revenue (Deltek, 47th study, 2026; industry survey).

## Could not confirm

- UMC Architects (2026-04-21, on the card from a PR Newswire search summary): it is not on Woolpert's news pages 1 and 2 as read, and I could not search. The primer says "at least three acquisitions since May 2025" and names only the three I confirmed.
- When Acuren's purchase of NV5 closed, and when TiC Solutions took that name. The TiC Solutions page calls itself the parent of Acuren and NV5; no dates.
- That Quantum Spatial became NV5 Geospatial (in the brief): no page I could open says so. Left out.
- Which firms hold the current USGS GPSC contracts, and whether Woolpert is one: not found. Left out.
- Release dates of the new NGS datums: not on the page; the primer says "release date not found".
- Typical utilization and multiplier figures for design firms: no primary or survey page I could open gives them, so the primer uses made-up numbers, marked as such.
- Whether MSD Partners (now part of BDT & MSD Partners) still holds its stake: no source after 2021.
- How states and cities buy design and mapping work: not checked; the primer says only that they buy by their own rules.

## Left out, and why

- The card's CI/CD for Power BI and Microsoft Fabric items: not market items.
- Esri tools in depth: product detail; Esri and ArcGIS are named only.
- The NOAA hydrographic contract, the Hitachi design review and the data center staff count: already in "Construction and engineering" on the site.
- Builders' backlog, margins and the work-in-progress schedule: named by title ("Construction and engineering", "Cost forecasting, billing and month-end"), not explained again.
- The Saildrone survey and the Mariana Islands: interesting but not needed for the market picture.

## Differences from the card

- The card's facts I checked match Woolpert's pages: 3,500+ staff, 75+ locations, ENR No. 36, the Bluesky, Dawood and B-Global Tech dates.
- The card lists UMC Architects (2026-04-21); I could not confirm it on Woolpert's own news list (see above). This is not proof it is wrong.
- The card does not mention the two federal contracts the primer uses (NOAA shoreline, 2025-06-19; USACE I-ATLAS, 2026-03-26), or that USGS reported a national lidar baseline as of 2026-09-30.
