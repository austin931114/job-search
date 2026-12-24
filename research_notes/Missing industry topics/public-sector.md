# Public sector: human services, grants and federal buying (gaps-industries, slug `public`, codes `hs`, `gr`, `fed`)

Working notes, 2026-12-23. The draft goes to the coordinator, who merges it into the site. Study modes pass done the same evening: each section now has an `ask` question on its short answer (75 words at most), exactly 3 self-test questions in `check`, 5 follow-ups at most in the quick review (the rest are in "Deep dive: more follow-up questions"), traps of 40 words at most, and no `when`.

- Sections: `gi-hs-county` (County human services: casework, records and sign-off), `gi-gr-reports` (Grant reporting: agreements, deliverables and funder numbers), `gi-gr-eval` (Program evaluation: logic models, outcomes and PDSA cycles), `gi-fed-vehicles` (Federal contract vehicles and the September rush), `gi-fed-revenue` (Government orders as revenue: options, funding, ARR and renewals).
- Questions: `gi-hs-01` to `gi-hs-04`, `gi-gr-01` to `gi-gr-06`, `gi-fed-01` to `gi-fed-06`.
- Terms (21, all new): `ldss`, `child-protective-services` (local), `adult-protective-services` (local), `ccwis`, `community-services-board` (local), `uniform-guidance`, `cost-sharing`, `logic-model`, `process-evaluation`, `pdsa-cycle`, `cqi`, `contract-vehicle`, `gsa-schedule` (local), `gwac`, `bpa` (local), `sbir-phase-iii` (local), `task-order`, `year-end-spending` (local), `option-period`, `obligated-amount`, `period-of-performance`.
- Subjects (group `industry`): `ind-human` "County human services: casework, records and sign-off", `ind-grants` "Grants and program evaluation: reports, allocations and outcomes", `ind-fedbuy` "Federal buying: contract vehicles, options and ARR".

## Why the topic

- Beam, Customer Success Manager (row 139, open). The posting calls US public sector or human services experience a big plus and asks for measurable impact, evidence built ahead of renewals, and experiments that drop what does not work. The card's case is a county social care team that rarely logs in, plus a steering call, and it expects the take-home to test a value case with numbers.
- Loudoun County, Data Analyst (row 41). The job is in the quality assurance team of Mental Health, Substance Abuse and Developmental Services. The posting names outcomes measurement, program evaluation, CQI projects, process and outcome evaluations, electronic health record systems, and federal and state laws and regulations. The card's panel probes program outcome evaluation.
- American Forests, Data Systems Administrator (row 88). The posting names agreements, deliverables, deadlines, funding sources, tree allocations across agreements and projects, on-demand grant reporting, the Impact Hub for funders, and reconciling programs, finance (Unanet) and development (Raiser's Edge). The card's hiring manager round asks for that design.
- Fairfax County (row 20): the posting closed 2026-12-18, so VAWA gets one follow-up only.
- Onebrief, BI Analyst (row 78). The posting names ARR, retention and reconciling operating data with financial reporting. The card's likely talk question is why two reports show different ARR for one quarter.
- Shift5, Revenue Operations Specialist (row 175). The posting names its government contracting business, federal sales cycles, CRM workflows for government business, predictable forecasting, and TechnoMile, GovWin, Usul and Belisar.
- Leidos, Growth Operations Analyst (row 53). The posting names federal or commercial business development processes and WinIT. Reader only.

## What the site had (checked 2026-12-23)

- `industry#gov-money` "Public sector money: taxes, budgets and contracts": budgets, backlog and book-to-bill, shutdown effects on options and funding, and the American Forests row (government grants about 30 percent of $26.3 million revenue, year to 2024-09-30). Not repeated; named by title from `gi-fed-revenue`.
- `industry#gov-rules` "Public sector rules: checks, records, access and security": already has a VAWA confidentiality row (34 U.S.C. 12291(b)(2)). Named by title from `gi-gr-reports`.
- `industry#gov-new` "Public sector in 2025 and 2026: shutdowns, cuts, new rules": SNAP and Medicaid changes, the continuing resolution through 2027-03-19, the fixed price default in the buying rules rewrite. Not re-checked; named by title.
- Guide `revops`: `govpipe`, `capture`, `colors`, `feddata` ("Federal market data: SAM.gov, FPDS, USAspending and GovWin"), `update`, and the IDIQ ceiling against task orders. Not repeated; `feddata` named by title.
- Section `ana-gov` "Public sector data" (small counts, privacy): named by title from `gi-gr-eval`.
- Market primer `mkt-onebrief` in `site/data/guide/gaps-markets.js` (subject `market-onebrief`, added by another session on 2026-12-23): Onebrief's CSO and OT path, its SBIR Phase III IDIQ, yearly license orders, the Air Combat Command renewal across a short gap, and an ARR check question. So `gi-fed-revenue` uses made-up orders, does not retell that story, and both federal sections and `ind-fedbuy` link to the primer.
- Term cards `other-transaction`, `commercial-solutions-opening` and `siprnet` (in `site/data/t/gaps-markets.js`): used in `see`, not made again.
- Glossary search (2325 terms): none of the 21 new terms existed. Reused in `see`: `idiq`, `fiscal-year`, `continuing-resolution`, `book-to-bill`, `outcome-measure`, `public-grant`, `other-transaction`.
- Clashing short forms, so these cards are local: "APS" (Amazon Publisher Services in a support card), "BPA" (Block Public Access in network scenarios), "CPS", "CSB", "MAS", "SBIR Phase III", "year-end spending". "CSO" is used by "CSO Online" in `industry-sec.js`; see the fix below.
- Card files read: the seven cards above and `index-elevenlabs-to-oddball.md` item 11.

## Tags

Owner's rule, as corrected by the coordinator on 2026-12-23: when the round evidence is thin, More important if the posting names the topic, otherwise Less important. No Can skip tags.

| Item | Role | Tag | Evidence |
|---|---|---|---|
| `gi-hs-county`, `gi-hs-01` to `04` | solutions | More | Beam posting names human services; card's case is a county team |
| `gi-hs-county` | analyst | Less | Loudoun posting names behavioral health and laws, not social services |
| Block "how a Virginia county buys software" | all | Less | no posting names procurement |
| `ccwis` | solutions | Less | posting does not name the state case system |
| `community-services-board` | analyst | More | Loudoun job sits in the CSB department |
| `gi-gr-reports`, `gi-gr-01` to `03` | data-ai | More | American Forests posting names grant reporting and allocations |
| `gi-gr-reports` | analyst | Less | Loudoun posting names outcomes, not grant reports |
| Block "the checks, in SQL" | all | Less | the posting names Airtable, not SQL |
| `gi-gr-eval`, `gi-gr-04` to `06` | analyst | More | Loudoun posting names program evaluation, CQI, process and outcome evaluations |
| `gi-gr-eval`, `gi-gr-04` to `06`, `pdsa-cycle` | solutions | More | Beam posting names measurable impact, evidence and experiments |
| `logic-model`, `process-evaluation` | solutions | Less | Beam posting does not name them |
| `gi-fed-vehicles`, `gi-fed-01`, `02` | analyst | More | Shift5 posting names government contracting, federal sales cycles and the tools |
| `gi-fed-vehicles` | bi-ae | Less | Onebrief posting does not name vehicles |
| `gi-fed-03`, `sbir-phase-iii`, `bpa` | analyst, bi-ae | Less | no posting names them |
| `gi-fed-revenue`, `gi-fed-04` to `06`, `option-period`, `obligated-amount` | analyst, bi-ae | More | Onebrief posting names ARR, retention and reconciling with finance |

## Sheet placements

- `ind-human`: `implementation` / `customer`, More (Beam); `data-analyst` / `panel`, Less (Loudoun, background).
- `ind-grants`: `data-analyst` / `panel`, More (Loudoun); `data-eng` / `design`, More (American Forests); `implementation` / `takehome`, More (Beam, the evaluation half).
- `ind-fedbuy`: `bizops` / `case`, More (Shift5); `bizops` / `panel`, Less (Leidos); `analytics-eng` / `case`, More (Onebrief); `data-analyst` / `case`, More (Onebrief).

## Facts and sources (all read 2026-12-23)

Human services (Virginia):
- VDSS About Us: 120 local departments, 5 regional offices, 31 community action agencies, nearly three million people served, about 13,000 state and local staff. https://www.dss.virginia.gov/general-info/about-us
- Code of Virginia 63.2-1505 (finding within 45 days, 60 with written reasons, 90 with police and both agreeing; entry in the statewide system), 63.2-1506 (family assessment within 60 days, no disposition, no central registry), 63.2-1605 (APS for 60 or older, or 18 or older and incapacitated; starts within 24 hours). https://law.lis.virginia.gov/vacode/title63.2/
- VDSS CPS manual, section 4, March 2025: R1 24 hours, R2 48 hours, R3 40 work hours to the face-to-face with the child; safety assessment within 24 hours of first meaningful contact; the narrative sums up all evidence; all documentation within five business days; OASIS, COMPASS Mobile and COMPASS Portal.
- 45 CFR 1355.52 (CCWIS data quality, reviews every two years) and 1356.60 (50 percent federal share). VDSS report RD707 (2025-10-31): CCWIS planning since state fiscal year 2019, RFP then expected in November 2025.
- 42 U.S.C. 624 (95 percent of monthly foster care visits), 7 CFR 273.2 (SNAP 30 and 7 days), 42 CFR 435.912 (Medicaid 45 and 90 days).
- Code of Virginia 2.2-4303 (small purchases up to $200,000, or $80,000 for professional services). Loudoun's selling guide: up to $10,000 by card or PO; three written quotes from $10,000 to $100,000 ($80,000 professional); Board approval for RFP awards and cooperative contracts over $2,000,000 and sole source over $1,000,000. Loudoun MHSADS page: the CSB advises the Board of Supervisors.
- Beam's Fairfax County case study: 38 practitioners in CPS and foster care, admin time down 40 percent, note quality 9 out of 10, workers review and refine drafts before finalizing.

Grants and evaluation:
- 2 CFR 200 on eCFR (2024 revision): 200.328 (SF-425; 30 days after a quarter or half year, 90 after a year), 200.329 (performance reports at least yearly, at most quarterly), 200.344 (all final reports within 120 days; subrecipients 90 days), 200.334 (records 3 years), 200.405 (allocation by benefit; no shifting costs between awards), 200.306 (a match may not count for another federal award), 200.414 (15 percent de minimis rate), 200.501 (single audit at $1,000,000).
- Federal Register 2026-10817 (2026-05-29): proposed binding Regulation for Federal Financial Assistance, with termination for convenience. No final rule found in a Federal Register search on 2026-12-23.
- VAWA MEI site: July to December 2026 progress reports due in JustGrants by 2027-01-30. https://www.vawamei.org/
- CDC Program Evaluation Framework (2024; six steps), its Action Guide steps 2 and 3 (logic model parts; formative, process, outcome, impact and economic designs); IHI Model for Improvement and PDSA worksheet.
- 12VAC35-105-620 (quality improvement plan with measurable goals, reviewed at least yearly); Code of Virginia 37.2-508 (CSB performance contract with measurable performance measures).
- Vendor pages, one line each: Blackbaud Raiser's Edge NXT (fundraising CRM: donors, gifts, campaigns, funds, grants); Unanet (ERP and CRM for government contractors and engineering firms; no nonprofit mention).

Federal buying:
- GSA MAS page (12 categories; fair and reasonable prices; federal, state and local buyers). GSA GWAC page, updated 2026-11-10 (Alliant 2, Alliant 3, Polaris, 8(a) STARS III, VETS 2). NITAAC notice, 2026-09-25 (CIO-SP3, CIO-SP3 Small Business and CIO-CS sunset 2026-10-29; orders end by 2028-12-31 for HHS; GSA administers non-HHS orders that run longer). NASA SEWP home (SEWP VI launched November 2026; SEWP V takes new orders through 2027-01-31).
- Executive Orders 14240 (2025-03-20; GSA as executive agent for governmentwide IT contracts), 14265 (2025-04-09; preference for commercial solutions and OTs), 14275 (2025-04-15; FAR overhaul with deviations until final rules). Federal Register: overhaul proposed rules on 2026-06-23 and 2026-09-18 (four documents each); no final overhaul rule in 48 CFR as of 2026-12-23. The federalregister.gov text endpoints were switched off for heavy use, so the executive orders were read on govinfo.gov.
- Secretary of Defense memo, 2025-03-06 (CSOs and OTs the default for software pathway buys). 10 U.S.C. 3458 and 4022, 15 U.S.C. 638 (Phase III sole source without further justification; program ends 2031-09-30). SBA release, 2026-04-13 (reauthorization through 2031-09-30).
- Missile Defense Agency SHIELD page ($151 billion ceiling, more than 2,400 holders).
- USAspending (award pages and API): Shift5 on SeaPort-NxG (N0017825D7816, $500 minimum) and SHIELD (HQ085926DF845, ordering 2025-12-29 to 2035-12-28, $500 order); F-16 data bus delivery order FA823225FB256, $9,591,641.83, 2025-09-26 to 2027-06-30. Onebrief also has a $500 SHIELD order (HQ085926FF984).
- USAspending monthly contract obligations: FY2024 $740.5 billion (September 17.6 percent, July to September 35.6 percent); FY2025 $778.9 billion (19.1 and 37.3 percent). Computed from the spending over time API, fiscal month 12 is September.
- USAspending glossary: current award amount, potential award amount (the $10 million plus three $1 million options example), obligation, potential end date. 41 U.S.C. 3902 (severable services of up to one year across fiscal years, paid from the first year).
- TechnoMile and Usul: their own pages, one line each.

## Not confirmed for December 2026

- The CCWIS replacement: RD707 expected an RFP in November 2025; no later status read. The text says only that a replacement has been planned since 2019.
- GSA's role inside NASA SEWP: press only, so not claimed.
- Whether NIH's CIO-SP4 will be awarded: not checked; the text names only the CIO-SP3 sunset.
- The overhaul abstract mentions twelve proposed rules; I found eight FAR documents plus two GSAR ones and did not reconcile the count. The text says only that proposed rules came out on two dates and none is final.
- The SBIR lapse from 2025-09-30 to the April 2026 law comes from search summaries, so the text gives only the reauthorization.
- The FY2027 NDAA: not enacted in the govinfo public law feed (to 2026-12-22); P.L. 119-103, the Continuing Appropriations and Extensions Act, 2027, appeared 2026-10-30. Not used.
- The November 2025 defense acquisition memo, Shift5's reported $99 million NGC2 award, and Belisar: not confirmed, not used.
- The 2026-05-29 grants proposal: not final in the Federal Register search; it could be finalized later.

## Left out, and why

- Airtable and the DEI answer (American Forests): not assigned to this draft.
- The frontline training session (Beam card): a training skill, not an industry topic.
- Onebrief's own sales story: already in the market primer.
- Other states' rules, Title IV-E funding, NCANDS, single audit due dates, bona fide need and expired accounts: not needed for these rounds, or not fetched.
- Beam's security claims (encryption, storage): only in the card, not checked, so the sign-off table lists the checks a county runs, not Beam's answers.

## Existing text to fix

- `career-data/interview-prep/index-elevenlabs-to-oddball.md` item 11 says no page mentions VAWA, but `industry#gov-rules` has a VAWA confidentiality row. Logic models and PDSA arrive with `gi-gr-eval`.
- The Fairfax card's Missing item on VAWA: the confidentiality rule is already on the site; only the grant reports were missing. Low priority, the posting is closed.
- Term `commercial-solutions-opening` (`site/data/t/gaps-markets.js`) matches the bare "CSO" and is not local, so "CSO Online" in the text of `industry-sec.js` may open it. Mark it local or drop "CSO" from its match list.
