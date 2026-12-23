# Second review: growth operations topics of the revops guide, and the sales operations term cards

Checked on 2026-12-23.

Scope: in `site/data/interview/revops-topics-1.js`, the topic groups "growth" (govpipe, capture, colors, feddata, update) and "end" (leaveout), every field each topic has (what, table, why, more, breaks, checks, next, q, a, s, terms, see; none of the six topics has a `deep` field), and the 12 sources they cite in `site/data/interview/revops-sources.js`; and all 40 cards in `site/data/t/salesops.js` (short, full, ex, vs, test, see). The files were loaded with node's vm module and a context of `{ window: {} }`. Every number was recomputed with node. My verdicts were written before I opened any earlier verdict file; the comparison is in its own section near the end.

File short names used below:

- GUIDE = `site/data/interview/revops-topics-1.js`
- SRC = `site/data/interview/revops-sources.js`
- CARDS = `site/data/t/salesops.js`
- NOTE = `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md` (the count note)

How pages were read. Most pages were read with the fetch tool. These were read in the desktop app's built-in browser instead:

- help.salesforce.com and jobs.ashbyhq.com pages, usaspending.gov/search and a Fed-Spend article, because they render by script.
- The Cisco 10-K on sec.gov and FAR 16.504, because the fetch tool would not return their full text.
- Four developer.salesforce.com pages (rows C-08, C-09, C-37, C-42), which returned HTTP 403 to the fetch tool. If reading them in a browser after a 403 counts as working around a block, treat those four rows as Cannot verify.
- FAR 4.606, the two Shipley pages, the Varicent page and the Loopio page were read with the fetch tool and then reopened in the browser to check their exact wording.

Pages that refused or are gone were not worked around: The Muse (HTTP 403), GovConWire (HTTP 403), Federal News Network (HTTP 403), jobg8 (HTTP 410), Himalayas (HTTP 404), and the old Leidos listing for G3 (it opens the careers home page). Glassdoor pages were not opened.

## Are the federal contracting facts right?

### Takeaway

Almost all are right. Two claims go past their source: the Pink row adds "with the request for proposal", which Shipley's page does not say, and the capture plan list leaves out the solution, which Shipley's description of the plan names. The list of pursuit stages is a fair simple version of vendor lists, but no source shows that it is a common naming. The SAM.gov card leaves out that award data now lives there. The warning that companies may use other colors, or give a color a different job, holds: Shipley and Loopio give Pink and White different jobs.

### Cited Findings

- FAR 16.504(a): "An indefinite-quantity contract provides for an indefinite quantity, within stated limits, of supplies or services during a fixed period. The Government places orders for individual requirements. Quantity limits may be stated as number of units or as dollar values." The minimum "must be more than a nominal quantity". The page shows FAC 2026-01, effective 03/13/2026 ([FAR 16.504](https://www.acquisition.gov/far/16.504)).
- FAR 4.606 says agencies report contract actions to FPDS and "any modification to these contract actions that change previously reported contract action data, regardless of dollar value" ([FAR 4.606](https://www.acquisition.gov/far/4.606)).
- SAM.gov: "All contract award data that was previously available in FPDS.gov is now available in SAM.gov"; "Users attempting to access FPDS.gov will be redirected to SAM.gov"; "A user account is required to access public data, but no specific role is needed" ([SAM.gov award data](https://sam.gov/fpds)). Contract Opportunities are "procurement notices from federal contracting offices" ([SAM.gov opportunities](https://sam.gov/content/opportunities)). "A registration allows you to bid on government contracts and apply for federal assistance" ([SAM.gov registration](https://sam.gov/entity-registration)).
- USAspending covers "federal awards such as contracts, grants, and loans", and the FPDS data it extracts "is known as File D1"; DOD and Army Corps of Engineers contract data reach FPDS with "a 90-day delay" ([USAspending Data Sources](https://www.usaspending.gov/data/data-sources-download.pdf)). Its Advanced Search has Recipient, Agency, Award Type and Time Period filters ([USAspending Advanced Search](https://www.usaspending.gov/search)).
- Deltek calls GovWin IQ an "expert-backed opportunity intelligence application", sold by subscription, with "small business solutions starting at less than $400 per month" ([Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin)).
- Shipley's capture page: a capture manager "leads the strategy and activities that position an organization to win a specific business opportunity"; "Much of the most valuable capture work happens before the final solicitation is released"; "The capture plan brings together what the team knows about the customer, opportunity, competition, solution, and positioning." and "It sets out the win strategy: how the organization intends to win and what it needs to do to get there." Capture managers then turn the plan into actions "covering customer engagement, competitive intelligence, solution gaps, teaming, staffing, pricing, and risk." "Pwin, or probability of win, is an estimate of how likely an organization is to win a specific opportunity." ([Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt)).
- Shipley's color team page: "While decision gates determine whether to advance an opportunity to the next phase or end pursuit, color teams strengthen capture planning and proposal development efforts between gates."; Pink is held "to verify compliance and execution of your win strategy"; the page tells readers to "Define your organization's color team review points" and speaks of "adapting the review to the size and complexity of the pursuit" ([Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews)).
- Loopio, a seller of proposal software, lists Blue, Pink, Red, Green, Gold and White reviews: Pink "Creates a compelling narrative by completing a first draft", and White "Serves as the final quality check before submission" ([Loopio](https://loopio.com/blog/proposal-color-team-reviews/)).
- A government contracting training vendor defines weighted pipeline value as "Pipeline value adjusted for win probability", the sum of each opportunity's value times its Pwin ([GovCon Giants](https://govcongiants.com/guides/pipeline-management)).
- GAO defines procurement administrative lead time as "The length of time between when an agency solicits offers from potential contractors" "and the date it awards a contract" ([GAO-24-106528](https://www.gao.gov/products/GAO-24-106528)). The Interior Business Center sets goals of 60 to 180 days for orders for services and up to 365 days for competitive contracts over $50M ([IBC PALT goals](https://ibc.doi.gov/node/53)).

### Inferences

- Proposals are due between the solicitation and the award, so lead times of this size mean awards often come months after submissions, as the guide says.
- No page I opened says in so many words that companies use the colors differently, but two published sets of definitions differ, and Shipley tells each company to set its own review points. That is enough to support the guide's warning.

### Gaps

- No source I found uses exactly the six stage names "identify, qualify, capture, proposal, submit, award"; two vendor lists come close (T-24).
- No government source I found gives a typical time from submission to award; the PALT figures run from the solicitation (GAO) or from a complete acquisition package (Interior) to the award.

## Do the Leidos and other posting claims match the postings?

### Takeaway

Yes. Every Leidos claim matches the live posting, and every claim about the Leesburg capture analyst posting matches that posting.

### Cited Findings

- The live Leidos posting (R-00199234, posted December 16, 2026, still open) lists "Coordinate monthly Sector and annual CGO Pipeline Reviews" first, then "Leverage approved AI tools, automation, and advanced analytics to simplify workflows, automate reporting", "Coordinate Sector Gate Reviews" and "Develop weekly 5-15 leadership updates, executive briefings, dashboards, and actionable insights". Clearance: None. Pay: $89,700 to $162,150. It names no Win Plan, PWin, color teams, proposal writing, pricing or market research duty ([Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824)). The saved copy, `career-data/jds/053-2026-12-18_leidos_growth-operations-analyst.md`, matches.
- Leidos has a Chief Growth Officer who "leads business growth initiatives aimed at expanding the company's pipeline" ([Leidos leadership page](https://www.leidos.com/company/leadership/albanese)).
- The Leesburg posting: "Develop and present capture briefings, gate review materials, PWin assessments, and pursuit recommendations."; "Coordinate with Business Development, Operations, Solutions, Pricing, Contracts, and Proposals"; "Experience with federal market intelligence platforms, including GovWin IQ, DACIS, SAM.gov, and USAspending.gov."; support for "color team reviews, including content reviews and input coordination" ([Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst)).

### Inferences

- "CGO, most likely the chief growth officer" is the right hedge: the posting never expands CGO.

### Gaps

- The steps of the Leidos Win Plan are not public; only a closed Leidos intern posting uses the words.

## Do the counts match the count note, does the note match its sources, and do the tags follow?

### Takeaway

The guide's counts match the count note exactly, and every tag follows from its counts plus the note's rule that the owner's posting decides when the two disagree. But the note does not fully match its sources. G7, which the note took from a search summary, reads in full as a posting with pipeline tracking and dashboards, competitor intelligence, federal market intelligence work with GovWin IQ and SAM.gov, QBR presentations, and help drafting proposal sections. So four counts go up by one (pipeline 7 of 8, market research 4 of 8, PWin or competitive intelligence 3 of 8, executive reporting 3 of 8), and the note's "0 of 8" for proposal writing is wrong. No tag changes. The note's commission row also overstates its two sources.

### Cited Findings

- G7, read in full (closed on December 15, 2026): "Monitor federal procurement portals to identify upcoming RFIs, RFPs, Sources Sought notices, and contract recompetes."; "Analyze agency budgets, strategic plans, and spending trends"; "Maintain and enrich pipeline tracking with accurate lead data," with "agency org charts, incumbent contract details, and competitor intelligence."; "Assist in drafting, formatting, and tailoring non-technical proposal sections,"; "Coordinate data calls, schedule color team reviews (Pink, Red, Gold), and track action items to ensure on-time submissions."; "Develop pipeline dashboards, win/loss analyses, and quarterly business review (QBR) presentations"; tools "GovWin IQ, SAM.gov". It names no CRM, gate reviews, PWin or AI duty ([G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)).
- G5, a closed Leidos intern posting: "Performs research and evaluates data included in government procurement sites (sam.gov, FPDS, eBuy, GSA, GovWin, etc.)"; "Supports scheduling and preparation for Gate Reviews and Win Plan activities" ([G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/)).
- The note's commission sources: JobTestPrep's Excel practice question says "As part of your duty as an analyst, you need to calculate commissions", and one answer choice "has a logical error" ([JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test)); GoSkills Excel Challenge 36 is a self-study exercise that uses Goal Seek to fit a 700,000 commission budget ([GoSkills](https://goskills.com/Resources/Excel-challenge-36)). Neither is tied to commission analysts or to hiring for these roles.

### Inferences

- Pipeline reporting and executive reporting stay More important, and federal market data stays Less important, because the note's tag rule follows the Leidos posting, which has the first two and not the third.

### Gaps

- G2 (HTTP 410), G3 (opens the careers home page), G4 (HTTP 403) and G8 (HTTP 404) cannot be reopened, so their entries rest on the note's search summaries.
- The candidate reports behind "0 of 21 descriptions" and "0 of 4 reports" are Glassdoor search summaries, which were not opened by rule.

## Are the 40 cards right and up to date?

### Takeaway

35 of the 40 cards are right as written. Five need a fix: pipeline-coverage (one of two definitions in use, stated as the only one), matching-rule (duplicate rules also act when a user views a record that has duplicates), fill-rate (the churn claim has no source), capture-plan (same list problem as the guide) and sam-gov (leaves out the award data). Every card number recomputes.

### Cited Findings

- Pipeline coverage: HubSpot divides open pipeline "by your revenue target for the period, usually a quarter" ([HubSpot](https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage)); Salesloft, dated June 19, 2026, divides "by your revenue target for a defined period" ([Salesloft](https://www.salesloft.com/resources/blog/pipeline-coverage-ratio)); Bigtincan, dated October 28, 2024, divides "by how much quota you need to close" ([Bigtincan](https://www.bigtincan.com/resources/pipeline-coverage/)).
- Duplicate rules: "A duplicate rule defines what happens when a user views a record with duplicates or starts creating a duplicate record." ([Salesforce Help](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&type=5)).
- RPO: Cisco's FY2022 10-K gives remaining performance obligations of $31,539 million at July 30, 2022, made of deferred revenue ($23,264 million) and unbilled contract revenue ($8,275 million), and says "Unbilled contract revenue represents noncancelable contracts for which we have not invoiced, have an obligation to perform, and revenue has not yet been recognized in the financial statements." ([Cisco 10-K](https://www.sec.gov/Archives/edgar/data/858877/000085887722000013/csco-20220730.htm)).
- The other card sources are in rows C-01 to C-43 of the table.

### Inferences

- The Bridge Group figures (48% at quota, 6.2 months ramp) are from a survey run in the first half of 2026 and published on June 22, 2026, so they are current as of 2026-12-23. The Cisco RPO figure is dated in the card, so it is not out of date.

### Gaps

- No source opened supports "Low fill after a win often leads to churn".

## Verification table

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| T-01 | GUIDE, govpipe, imp | Tag "more" (More important) | Correct | The note tags pipeline review metrics More important, as the first duty in the Leidos posting. With the recount in T-06 it is 7 of 8, so the tag holds. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-02 | GUIDE, govpipe, what | Growth means winning contracts; the Leidos posting asks for monthly sector pipeline reviews and a yearly review for the CGO; pipeline health, awards, bookings, submissions, forecasts, against the growth plan; reconcile awards with Finance | Correct | Live posting: "Coordinate monthly Sector and annual CGO Pipeline Reviews", analyze "pipeline health, awards, bookings, submissions, forecasts, and performance against growth plans", "Partner with Finance on awards reconciliation". The saved copy matches. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-03 | GUIDE, govpipe, what | "CGO, most likely the chief growth officer" | Correct | The posting does not expand CGO. Leidos has a Chief Growth Officer who "leads business growth initiatives aimed at expanding the company's pipeline". | [Leidos leadership page](https://www.leidos.com/company/leadership/albanese) | 2026-12-23 |
| T-04 | GUIDE, govpipe, table (5 rows) | Pipeline value "often weighted by PWin"; submissions; awards; win rate "Won divided by decided (won plus lost)"; bookings "As Finance defines them" | Correct | A government contracting training vendor defines weighted pipeline value as "Pipeline value adjusted for win probability", the sum of each opportunity's value times its Pwin. Salesforce counts the opportunities that were not won as "lost to competitors or dropped out of the pipeline entirely", so the base is decided deals. Leidos's own definitions of awards and bookings are not public, so "ask" is right. | [GovCon Giants](https://govcongiants.com/guides/pipeline-management); [Salesforce win rate](https://www.salesforce.com/sales/win-rate/) | 2026-12-23 |
| T-05 | GUIDE, govpipe, table head | 3 columns, no [[key]] in the heading | Correct | Checked with node: 3 columns, 5 rows of 3 cells. | (script) | 2026-12-23 |
| T-06 | GUIDE, govpipe, why | "named in 6 of 8 analyst postings for growth or business development operations" | Partly right | Matches the note (G1, G2, G3, G4, G6, G8). But G7, read in full today, asks the analyst to "Maintain and enrich pipeline tracking with accurate lead data," and to "Develop pipeline dashboards, win/loss analyses, and quarterly business review (QBR) presentations". By the note's own rule that is 7 of 8. Also, 3 of the 8 are capture or federal sales operations postings, not growth or business development operations. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-07 | GUIDE, govpipe, why | "it is the first duty in the Leidos posting" | Correct | "Pipeline & performance management" is the first of the Primary Responsibilities. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-08 | GUIDE, govpipe, more 1 | An IDIQ "sets limits, and the government then places orders under it"; so the award of a large IDIQ "may bring little money until task orders come" | Correct | FAR 16.504(a): "An indefinite-quantity contract provides for an indefinite quantity, within stated limits, of supplies or services during a fixed period. The Government places orders for individual requirements." The minimum "must be more than a nominal quantity". | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| T-09 | GUIDE, govpipe, more 2 and 3, breaks, next | "Awards often come months after submissions"; reconcile with Finance by contract number; the three ways it breaks; the two follow-up answers | Correct | GAO defines procurement administrative lead time as "The length of time between when an agency solicits offers from potential contractors" "and the date it awards a contract"; the Interior Business Center's goals run from 60 to 180 days for orders for services to up to 365 days for competitive contracts over $50M. The rest is method advice. | [GAO-24-106528](https://www.gao.gov/products/GAO-24-106528); [IBC PALT goals](https://ibc.doi.gov/node/53) | 2026-12-23 |
| T-10 | GUIDE, govpipe, checks 1 | 10 decided bids, 4 won worth 20, 5, 5 and 2 million, 6 losses worth 40 million | Correct | Recomputed: by count 4 / 10 = 40%; by value 32 / (32 + 40) = 44.4%. The exercise states no answer, so nothing is wrong. | (node) | 2026-12-23 |
| T-11 | GUIDE, govpipe, checks 3 | A recompete is "a new competition for work whose current contract is ending"; the incumbent bids to keep it | Correct | GovCon in a Box: a recompete procurement is "an acquisition action to award a new contract for requirements currently being performed" "under an existing contract that is ending", and "incumbents typically have advantages". Fed-Spend (February 17, 2026, read in the built-in browser because it renders by script): "A recompete is when the government re-solicits work from an expiring contract." Both are vendor pages; no FAR definition was found. | [GovCon in a Box](https://govconinabox.com/glossary/rp-recompete-procurement); [Fed-Spend](https://fed-spend.com/blog/what-does-recompete-mean-government-contracting) | 2026-12-23 |
| T-12 | GUIDE, govpipe, q and a | 45% by count against 30% by value; base, period and ceiling as causes; 147 words | Correct | Winning many small bids and losing a few large ones does make the count rate higher than the value rate. 147 words is inside 75 to 225. | (node) | 2026-12-23 |
| T-13 | GUIDE, govpipe, terms, see, s | terms pwin, win-rate, idiq, bookings-billings-revenue; see bi#t-reconcile; s "far_idiq leidos_job" | Correct | All four cards exist; bi#t-reconcile resolves to the bi topic "When two numbers disagree"; both source keys exist. | (script) | 2026-12-23 |
| T-14 | GUIDE, capture, imp | Tag "more" | Correct | Note: More important, 4 of 8 for gates and the Win Plan, and "Leidos coordinates Sector Gate Reviews". | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-15 | GUIDE, capture, what | Capture is positioning to win one contract, "often long before the request for proposal comes out"; a gate review is a go or stop meeting; PWin is the estimated chance of winning | Correct | Shipley: a capture manager "leads the strategy and activities that position an organization to win a specific business opportunity"; "Much of the most valuable capture work happens before the final solicitation is released"; "Pwin, or probability of win, is an estimate of how likely an organization is to win a specific opportunity". Deltek: tracking starts "from the earliest budget signal, often months or years before a solicitation is released". | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt); [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin) | 2026-12-23 |
| T-16 | GUIDE, capture, what | "Leidos calls its own process the Win Plan, and its steps are not public." | Correct | G5, a Leidos posting read today, has "Supports scheduling and preparation for Gate Reviews and Win Plan activities" and "Develops and maintains artifacts to support Win Plan activities". No public description of the steps was found. | [G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/) | 2026-12-23 |
| T-17 | GUIDE, capture, table row Capture plan | "How the company will win this one contract: the customer, the competitors, the team, the price strategy" | Partly right | Shipley: "The capture plan brings together what the team knows about the customer, opportunity, competition, solution, and positioning." and "It sets out the win strategy: how the organization intends to win and what it needs to do to get there." The team and the price are covered too: capture managers turn the plan into actions "covering customer engagement, competitive intelligence, solution gaps, teaming, staffing, pricing, and risk." The row leaves out the solution, which the plan description names. | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-18 | GUIDE, capture, table rows 2 to 4 | Gate review: go on or stop, and "Shipley puts the color team reviews between the gates"; bid or no bid; PWin kept current in the CRM | Correct | Shipley: color teams "strengthen capture planning and proposal development efforts between gates"; "Capture gives decision-makers credible information to decide whether an opportunity warrants further investment". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-19 | GUIDE, capture, why | "Gate reviews or the Win Plan are named in 4 of 8 growth operations postings" | Correct | Note: G1, G2, G5, G6. G1, G5 and G6 were confirmed today; G2's page is gone (HTTP 410), so that one rests on the note's search summary. G7 names no gates. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-20 | GUIDE, capture, why | "and PWin or a competitive assessment in 2 of 8" | Partly right | Matches the note (G6, G8), but G8 counts for "developing competitive intelligence", and G7 keeps pipeline tracking with "incumbent contract details, and competitor intelligence." By the same rule that is 3 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| T-21 | GUIDE, capture, why | Leidos asks the analyst to coordinate the sector gate reviews; a Leesburg capture analyst posting asks for capture briefings, gate review materials and PWin assessments | Correct | Leidos: "Coordinate Sector Gate Reviews". Leesburg: "Develop and present capture briefings, gate review materials, PWin assessments, and pursuit recommendations." | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-22 | GUIDE, capture, more 1 | "In Shipley's words, decision gates decide whether a pursuit goes on, while color team reviews strengthen the capture plan and the proposal between the gates, and are often more tactical than strategic." | Correct | Shipley: "While decision gates determine whether to advance an opportunity to the next phase or end pursuit, color teams strengthen capture planning and proposal development efforts between gates." "Color team reviews are often more tactical than strategic." | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-23 | GUIDE, capture, more 2, breaks, checks 1 and 2, next | The analyst supports and leaders decide; stale PWin, decks that differ from the CRM, actions with no owner; the one-slide sketch | Correct | Shipley: "Decision gates reflect executives' strategies, directions, goals, and priorities". The rest is method advice. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-24 | GUIDE, capture, checks 3 | "Learn one common way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award." | Partly right | No source I found uses these six names or shows that this naming is common. Two vendor lists come close: GovDash runs from "Opportunity Identification" and "Capture & Positioning" through "Proposal Development" to "Award & Debrief", with pre-RFP planning and submission steps between; GovCon in a Box (updated September 3, 2026) has "Qualification", "Capture", "Proposal" and "Award / loss analysis" among its steps. Shipley "defines seven formal phases, numbered 0 through 6", from "Phase 0: Market Segmentation" to "Phase 6: Post-Submittal Activities". So the list is a fair simple version, and the hedge that companies differ is right. | [GovDash](https://www.govdash.com/glossary/business-development-in-govcon); [GovCon in a Box steps](https://www.govconinabox.com/fractional-bd/govcon-business-development); [Shipley lifecycle](https://www.shipleywins.com/blogs/business-development-lifecycle) | 2026-12-23 |
| T-25 | GUIDE, capture, q and a | One gate slide: decision, facts, cost to bid, risks, open actions; 141 words | Correct | Method answer, consistent with the purpose of a gate in Shipley's pages. 141 words. | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-26 | GUIDE, capture, terms, see, s | terms capture-plan, gate-review, pwin, color-team; see se#t-rfp; s "shipley leidos_job" | Correct | All exist; se#t-rfp resolves to "Security questionnaires and requests for proposal". | (script) | 2026-12-23 |
| T-27 | GUIDE, colors, imp | Tag "less" | Correct | Note: Less important, 2 of 8, "Analysts coordinate them; they do not run them"; not in the Leidos posting. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-28 | GUIDE, colors, what (sentences 1 and 2) | "set points where a team reads a proposal or its plan and improves it. Each color has a job." | Correct | Shipley calls color team reviews business development milestones, and gives each color its own step. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-29 | GUIDE, colors, what (sentence 3) | "Companies may use other colors, or give a color a different job, so ask which ones this company uses." | Correct | No page I opened says it in these words (the count note marks it "not confirmed"), but comparing published definitions shows it. Shipley holds a Pink Team "to verify compliance and execution of your win strategy"; Loopio (updated July 7, 2026) says a Pink review "Creates a compelling narrative by completing a first draft". Loopio has a White review that "Serves as the final quality check before submission", where Shipley has a White Hat review to "record lessons learned and make process improvements", and Loopio has no Black Hat. Shipley also tells each company to "Define your organization's color team review points". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [Loopio](https://loopio.com/blog/proposal-color-team-reviews/) | 2026-12-23 |
| T-30 | GUIDE, colors, table rows Blue, Black Hat, Red, Green, Gold, White Hat | Blue: the capture plan and the strategy; Black Hat: competitors' likely offer; Red: likely score and improvements; Green: price review and approval; Gold: Red and Green changes in, before the decision to submit; White Hat: lessons learned and process changes | Correct | Shipley: Blue "assess the capture plan and strategy"; Black Hat "predict competitors' likely solutions and strategies"; Red "predict how your proposal will be scored and make improvements to it"; Green "review and approve pricing"; Gold "confirm your proposal incorporates necessary changes from Red and Green Teams" and is ready "for the Proposal Submittal Decision"; White Hat "record lessons learned and make process improvements". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-31 | GUIDE, colors, table row Pink | "Whether the proposal complies with the request for proposal and carries out the win strategy" | Partly right | Shipley: "Conduct a Pink Team to verify compliance and execution of your win strategy". It does not say "with the request for proposal", and the column heading promises Shipley's words, simplified. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-32 | GUIDE, colors, table head | 2 columns; [[shipley]] sits in a cell, not the heading | Correct | Checked with node: 7 rows of 2 cells. | (script) | 2026-12-23 |
| T-33 | GUIDE, colors, why | "named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions" | Partly right | 2 of 8 is right (G6 and G7, both read today). Only G7 has the analyst "schedule color team reviews (Pink, Red, Gold), and track action items". G6 has the analyst support "color team reviews, including content reviews and input coordination". | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-34 | GUIDE, colors, why | "Who leads them differs by company. Know the words, but don't spend long on them." | Correct | In both postings the analyst supports reviews that others lead; G7's analyst works with "Capture Managers and Proposal Managers". No page I opened says who leads each review, so "differs by company" is a hedge, and it fits Shipley telling each company to define its own review points. The tag reason matches the note. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-35 | GUIDE, colors, breaks and checks | Reviews scheduled too late; Red findings not checked at Gold; say what Pink, Red and Gold check; what the analyst does | Correct | Method advice, consistent with Shipley's Gold step. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-36 | GUIDE, colors, a (all but the last sentence) | A gate is a decision; a Red team reviews the draft as the evaluators will; "In Shipley's method the color teams sit between the gates"; 128 words | Correct | Matches Shipley's gate and Red definitions. 128 words. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-37 | GUIDE, colors, a (last sentence) | "because companies may use the names differently" | Correct | Same evidence as T-29: Shipley and Loopio give Pink and White different jobs. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [Loopio](https://loopio.com/blog/proposal-color-team-reviews/) | 2026-12-23 |
| T-38 | GUIDE, colors, terms and s | terms color-team; s "shipley" | Correct | The card and the key exist. | (script) | 2026-12-23 |
| T-39 | GUIDE, feddata, imp | Tag "less" | Correct | Note: Less important. Even at 4 of 8 (T-44) it stays Less important under the note's rule, because the duties in the Leidos growth operations posting name no market research. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-40 | GUIDE, feddata, table row SAM.gov | Opportunities that agencies post [[sam_opps]]; the registration of companies that want to do business with the government [[sam_reg]]; now also the award data that used to be in FPDS [[fpds]] | Correct | Contract Opportunities are "procurement notices from federal contracting offices". "A registration allows you to bid on government contracts and apply for federal assistance." "All contract award data that was previously available in FPDS.gov is now available in SAM.gov." | [SAM.gov opportunities](https://sam.gov/content/opportunities); [SAM.gov registration](https://sam.gov/entity-registration); [SAM.gov award data](https://sam.gov/fpds) | 2026-12-23 |
| T-41 | GUIDE, feddata, table row FPDS | The record of awards and changes to them; FPDS.gov now sends you to SAM.gov, where searching the award data needs a SAM.gov account | Correct | FAR 4.606: report contract actions and "any modification to these contract actions that change previously reported contract action data, regardless of dollar value". SAM.gov: "Users attempting to access FPDS.gov will be redirected to SAM.gov"; "To view results, users will need to sign into SAM"; "A user account is required to access public data, but no specific role is needed." | [SAM.gov award data](https://sam.gov/fpds); [FAR 4.606](https://www.acquisition.gov/far/4.606) | 2026-12-23 |
| T-42 | GUIDE, feddata, table row USAspending | "Federal spending, including contracts and grants, searchable by agency and company" | Correct | The Data Sources guide covers "federal awards such as contracts, grants, and loans". The Advanced Search page, read in the built-in browser, has Recipient and Agency filters among others. | [USAspending Data Sources](https://www.usaspending.gov/data/data-sources-download.pdf); [USAspending Advanced Search](https://www.usaspending.gov/search) | 2026-12-23 |
| T-43 | GUIDE, feddata, table row GovWin; what | "A paid service from Deltek that tracks opportunities and the market" | Correct | Deltek: an "expert-backed opportunity intelligence application"; subscriptions; "small business solutions starting at less than $400 per month". | [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin) | 2026-12-23 |
| T-44 | GUIDE, feddata, why | "named in 3 of 8 growth operations postings, mostly for capture analysts and interns" | Partly right | Matches the note (G5, G6, G8). G7, read today, has a "Lead Generation & Federal Market Intelligence" duty: "Monitor federal procurement portals" and "Analyze agency budgets, strategic plans, and spending trends", with "GovWin IQ, SAM.gov" as tools. That is 4 of 8, of which 2 are capture roles (G5 an intern, G6 an analyst), so "mostly" no longer holds. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/) | 2026-12-23 |
| T-45 | GUIDE, feddata, why | "A capture analyst posting names SAM.gov, GovWin IQ and USAspending.gov among its tools." | Correct | "Experience with federal market intelligence platforms, including GovWin IQ, DACIS, SAM.gov, and USAspending.gov." | [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-46 | GUIDE, feddata, breaks and checks | Ceiling against obligated dollars; say which source and which date; look up one contractor for one agency | Correct | USAspending: "it is more common to measure spending by obligations rather than outlays", and DOD and Army Corps of Engineers contract data reach FPDS with "a 90-day delay", so the date matters. | [USAspending Data Sources](https://www.usaspending.gov/data/data-sources-download.pdf) | 2026-12-23 |
| T-47 | GUIDE, feddata, q and a | Search USAspending by agency and company; the SAM.gov award data, formerly FPDS, holds the contract records; ceilings against obligations; GovWin for recompetes and expected requests for proposal; 148 words | Correct | USAspending extracts its contract data from FPDS (File D1). Deltek: GovWin IQ "tracks opportunities from the earliest budget signal, often months or years before a solicitation is released". A Deltek article (March 20, 2026) says it helps users "identify early recompete signals". Both are the seller's own claims. | [USAspending Data Sources](https://www.usaspending.gov/data/data-sources-download.pdf); [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin); [Deltek article](https://www.deltek.com/resources/articles/how-govwin-iq-beats-government-websites/) | 2026-12-23 |
| T-48 | GUIDE, feddata, terms and s | terms sam-gov, fpds, usaspending; s "usaspending fpds govwin" | Correct | All exist. | (script) | 2026-12-23 |
| T-49 | GUIDE, update, imp | Tag "more" | Correct | Note: More important, "In the Leidos posting". | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-50 | GUIDE, update, what | The Leidos posting asks for weekly leadership updates, executive briefings and dashboards, and for automating recurring reports with approved AI tools | Correct | "Develop weekly 5-15 leadership updates, executive briefings, dashboards, and actionable insights"; "Leverage approved AI tools, automation, and advanced analytics to simplify workflows, automate reporting"; the summary says "automate recurring activities". | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-51 | GUIDE, update, why | "Executive reporting is named in 2 of 8 growth operations postings" | Partly right | Matches the note (G1, G4). G7, which reports to the Chief Growth Officer, asks for "pipeline dashboards" and "quarterly business review (QBR) presentations", and its qualifications name "executive briefings". These fit the note's row "weekly updates, briefings, dashboards, PowerPoint". That is 3 of 8. G4's page refuses the fetch tool (HTTP 403), so G4 rests on the note's search summary. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| T-52 | GUIDE, update, why | "it is a main duty at Leidos, together with automating it" | Correct | Executive communications and AI and operational transformation are both Primary Responsibilities. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-53 | GUIDE, update, more 2 | The posting calls them "5-15" updates and does not define the term | Correct | The live posting has "weekly 5-15 leadership updates" with no definition. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-54 | GUIDE, update, table, more 1, breaks, checks, next, q and a | Parts of the update; check AI drafts against the source totals; 145-word answer | Correct | Method advice. 145 words. | (method advice) | 2026-12-23 |
| T-55 | GUIDE, update, terms, see, s | terms status-report, pwin; see incident#t-adv-leaders; s "leidos_job" | Correct | Both cards exist; the anchor resolves to "Talk to leaders about risk and cost". | (script) | 2026-12-23 |
| T-56 | GUIDE, leaveout, imp | Tag "skip" | Correct | Note section 4: commission math, the named tools, a Leidos take-home, proposal writing and the clearance process are all Can skip. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-57 | GUIDE, leaveout, table row Commission math | "0 of 21 descriptions. It shows up only in tests for commission analysts" | Partly right | 0 of 21 matches the note. But neither of the note's two sources is a test for commission analysts: JobTestPrep's Excel practice question says "As part of your duty as an analyst, you need to calculate commissions", and GoSkills Excel Challenge 36 is a self-study exercise not tied to any job or hiring. | [JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test); [GoSkills](https://goskills.com/Resources/Excel-challenge-36) | 2026-12-23 |
| T-58 | GUIDE, leaveout, table row tools | "Named in none of the 3 postings and none of the 21 descriptions. For GTM engineers, Clay is different" | Correct | A word search of the three saved postings (Clipboard, Kin, Leidos) finds none of Clay, LeanData, Gong, Clari or Tableau. The note counts 0 of 21 (the reports are search summaries of Glassdoor pages, not opened). The GTM count note has "Clay 14" among 20 employers with GTM Engineer titles. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md); [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md) | 2026-12-23 |
| T-59 | GUIDE, leaveout, table rows Salesforce trivia and Leidos take-home | "No report asks for it"; "0 of 4 reports and 0 of 8 postings mention one" | Correct | Both match the note. G1, G5, G6 and G7, read today, name no take-home. The 4 Leidos reports are Glassdoor search summaries and were not opened. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-60 | GUIDE, leaveout, table row proposals | "The Leidos posting doesn't list it, and a capture analyst posting names Pricing and Proposals as teams the analyst works with" | Correct | Leidos lists no proposal or pricing duty. Leesburg: "Coordinate with Business Development, Operations, Solutions, Pricing, Contracts, and Proposals". (G7 does ask its analyst to help draft non-technical proposal sections; see N-08.) | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-61 | GUIDE, leaveout, table row clearance | "The Leidos growth operations posting needs no clearance" | Correct | Live posting: Clearance "None". | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-62 | GUIDE, leaveout, what, why, breaks, checks 2 | "Each row has no interview evidence in our count." | Correct | Matches the note's counts. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-63 | GUIDE, leaveout, checks 1 | "OTE is on-target earnings, the pay at 100% of quota. An accelerator pays a higher rate above quota. A clawback takes back commission already paid, for example when the money is not collected or a signed contract changes, such as an early cancellation." | Correct | Varicent: OTE is "the total compensation a rep can expect when they reach their quota goals" and "includes both base salary and 100% commission attainment"; an accelerator is "for performance over their quota (ex. 1.2x)"; a clawback is "The reversal of a commission payout. Typically triggered by a failure to collect, unplanned changes to a signed contract, or for being in violation of company rules and procedures." The early cancellation is the guide's own example of such a change. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-64 | GUIDE, leaveout, q and a | OTE is "what a seller earns in a year at exactly 100% of quota, base pay plus variable pay"; 129 words | Correct | Same Varicent definitions. 129 words. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-65 | GUIDE, leaveout, s | s: "count" | Partly right | The answer's facts (OTE, accelerators, clawbacks) come from Varicent, which is not listed under the answer. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-66 | GUIDE, leaveout, terms | on-target-earnings | Correct | The card exists. | (script) | 2026-12-23 |
| S-01 | SRC, leidos_job | "Leidos: Growth Operations Analyst posting" | Correct | Opens; title right; live (posted December 16, 2026, R-00199234); backs every Leidos claim above. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| S-02 | SRC, count | "Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings (research note, 2026-12-23)" | Correct | Opens on GitHub (HTTP 200); the note has S1 to S21, with S1 to S3 as postings, and G1 to G8. Its content issues are rows N-01 to N-11. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| S-03 | SRC, far_idiq | "FAR 16.504: indefinite-quantity contracts" | Correct | Opens; page title "16.504 Indefinite-quantity contracts." | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| S-04 | SRC, shipley | "Shipley: color team reviews" | Correct | Opens; the heading is "Color Team Reviews" (the browser tab says "Effective Color Team Reviews for Proposal Success"); no author or date shown. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| S-05 | SRC, capture_job | "Capture Analyst posting, Leesburg, Virginia (ClearanceJobs)" | Correct | Opens; live ("Posted 3 weeks ago"); employer The Building People; on site in Leesburg; Public Trust. | [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| S-06 | SRC, sam_opps | "SAM.gov: contract opportunities" | Correct | Opens; title "Contract Opportunities". | [SAM.gov opportunities](https://sam.gov/content/opportunities) | 2026-12-23 |
| S-07 | SRC, sam_reg | "SAM.gov: entity registration" | Correct | Opens; title "Entity Registration". | [SAM.gov registration](https://sam.gov/entity-registration) | 2026-12-23 |
| S-08 | SRC, fpds | "SAM.gov: contract award data, formerly FPDS (the Federal Procurement Data System)" | Correct | Opens; title "Contract Award Data in SAM.gov". | [SAM.gov award data](https://sam.gov/fpds) | 2026-12-23 |
| S-09 | SRC, usaspending | "USAspending.gov: federal spending data" | Correct | Opens; the home page renders by script, so the claims were checked in the site's Data Sources guide and its Advanced Search page. | [USAspending](https://www.usaspending.gov/) | 2026-12-23 |
| S-10 | SRC, govwin | "Deltek: GovWin IQ" | Correct | Opens; title "Deltek GovWin IQ: Find Leads First, Win More Contracts". | [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin) | 2026-12-23 |
| S-11 | SRC, gtmcount | "Our count: 8 printed GTM engineer loops and 20 employers' postings (research note, 2026-12-23)" | Correct | Opens on GitHub (HTTP 200); it has the 8 loops and the 20 employers. | [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md) | 2026-12-23 |
| S-12 | SRC, varicent | "Varicent, a seller of sales pay software: sales compensation terms" | Correct | Opens; title "Sales Comp Terms"; no date shown. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| N-01 | NOTE, section 2, G7 entry | G7: "coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission" (search summary) | Partly right | Read in full today (closed on December 15, 2026), it also has pipeline tracking with competitor intelligence, pipeline dashboards, win/loss analyses and QBR presentations, monitoring of procurement portals, agency budgets and spending trends with GovWin IQ and SAM.gov, and drafting of non-technical proposal sections. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-02 | NOTE, section 2 table and section 4 table, pipeline rows | "6 of 8 postings" (G1, G2, G3, G4, G6, G8) | Partly right | G7 qualifies: 7 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-03 | NOTE, section 2 table and section 4 table, federal market research rows | "3 of 8" (G5, G6, G8) | Partly right | G7 qualifies (procurement portals, agency budgets, GovWin IQ and SAM.gov): 4 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-04 | NOTE, section 2 table and section 4 table, PWin rows | "2 of 8" (G6, G8) | Partly right | G7 keeps "competitor intelligence", the same kind of item G8 was counted for: 3 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-05 | NOTE, section 2 table and section 4 table, executive reporting rows | "2 of 8" (G1, G4) | Partly right | G7's pipeline dashboards and QBR presentations fit the row: 3 of 8. (G6's capture briefings could also be argued; I did not count them.) | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-06 | NOTE, section 1 table, commission row | "Found only in tests for commission analysts: tiered commissions in Excel with one tier's logic broken on purpose, or a goal-seek to fit a commission budget" | Partly right | JobTestPrep frames its question as an analyst's task and has one answer choice whose formula "has a logical error"; GoSkills is a self-study challenge that uses Goal Seek to fit a 700,000 commission budget. Neither is tied to commission analysts or to hiring for these roles. | [JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test); [GoSkills](https://goskills.com/Resources/Excel-challenge-36) | 2026-12-23 |
| N-07 | NOTE, section 2, CGO line | Leidos has a chief growth officer who leads business growth | Correct | The Leidos leadership page gives the title Chief Growth Officer and says the role "leads business growth initiatives aimed at expanding the company's pipeline". | [Leidos leadership page](https://www.leidos.com/company/leadership/albanese) | 2026-12-23 |
| N-08 | NOTE, section 4 table, proposals row | Row "Writing proposals or pricing them", tagged Can skip, "0 of 8 growth operations duties" | Wrong | G7 asks the analyst to "Assist in drafting, formatting, and tailoring non-technical proposal sections," such as executive summaries and past performance narratives, and to manage the proposal content library. That is 1 of 8. The Can skip tag still holds, because the Leidos posting lists no proposal work. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-09 | NOTE, section 2, G5 entry, and the rows CRM 5 of 8, capture governance 4 of 8, color teams 2 of 8, awards with Finance 2 of 8, AI 2 of 8, take-home 0 of 8 | As written | Correct | G5 (read today, closed) has the research sites and the Gate Reviews and Win Plan activities as quoted. G7 names no CRM, gate reviews, Finance work or AI duty, so those rows keep their counts. | [G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/); [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-10 | NOTE, section 2, G2, G3, G4 and G8 entries, and the Glassdoor reports | Facts from search summaries | Cannot verify | G2 returns HTTP 410; G3's link opens the Leidos careers home page; G4 (The Muse) returns HTTP 403; G8 (Himalayas) returns HTTP 404; the Glassdoor reports were not opened by rule. The note already says this for G2, G3 and the Glassdoor reports, but not for G4 and G8. | [G2](https://jobs.jobg8.com/job/business-development-operations-analyst-in-cabin-john-maryland-4658-2740761259AB); [G3](https://careers.leidos.com/jobs/17519151-business-development-operations-analyst); [G4](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21); [G8](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity) | 2026-12-23 |
| N-11 | NOTE, section 2, G6 entry | "capture briefings, gate review materials, and PWin assessments" (in quotation marks) | Partly right | The posting's words are "Develop and present capture briefings, gate review materials, PWin assessments, and pursuit recommendations." The quote adds "and" and leaves out "pursuit recommendations". The rest of the G6 entry matches the live posting. | [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| C-01 | CARDS, forecast-category | Pipeline, Best Case, Commit, Closed or Omitted; Salesforce maps each stage to a category; stage is the step, category is confidence; "With cumulative rollups, Commit includes Closed deals." | Correct | Salesforce Help: "The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed." Trailhead: "Each opportunity stage aligns to a forecast category, which indicates an opportunity's likelihood to close"; under cumulative rollups, "The Commit category includes committed opportunities, plus any closed opportunities." | [Salesforce Help](https://help.salesforce.com/s/articleView?id=sales.forecasts3_customizing_forecasts_categories.htm&type=5); [Trailhead](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) | 2026-12-23 |
| C-02 | CARDS, pipeline-coverage, short | "Open pipeline divided by the remaining quota." | Partly right | Two definitions are in use. HubSpot: "Pipeline coverage is your open pipeline divided by your revenue target for the period, usually a quarter." Salesloft (June 19, 2026): "divided by your revenue target for a defined period". Bigtincan (October 28, 2024): "dividing your open pipeline by how much quota you need to close". The card gives only the second. The ex (9.6 / 2.4 = 4.0) is right, and the test (about 1 / win rate) matches HubSpot, which says the coverage you need is "1 ÷ win rate". | [HubSpot](https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage); [Salesloft](https://www.salesloft.com/resources/blog/pipeline-coverage-ratio); [Bigtincan](https://www.bigtincan.com/resources/pipeline-coverage/) | 2026-12-23 |
| C-03 | CARDS, win-rate | Won over closed (won or lost); 25 of 100 is 25%; count and dollar rates differ; say which and over what period | Correct | Salesforce: "A win rate is the percentage of qualified opportunities your team converts into closed-won deals during a given period", where the others were "lost to competitors or dropped out of the pipeline entirely". 25 / 100 = 25%. | [Salesforce win rate](https://www.salesforce.com/sales/win-rate/) | 2026-12-23 |
| C-04 | CARDS, ana-rpo | Contracted revenue not yet recognized; Cisco $31.5 billion at the end of fiscal 2022; deferred revenue is billed but not recognized, RPO also includes unbilled contract value | Correct | Cisco's FY2022 10-K: RPO $31,539 million at July 30, 2022 = deferred revenue $23,264 million + unbilled contract revenue $8,275 million (recomputed: 23,264 + 8,275 = 31,539); "Unbilled contract revenue represents noncancelable contracts for which we have not invoiced, have an obligation to perform, and revenue has not yet been recognized in the financial statements." The release: "$31.5 billion, up 2% in total, with 54%" to be recognized within 12 months. | [Cisco 10-K](https://www.sec.gov/Archives/edgar/data/858877/000085887722000013/csco-20220730.htm); [Cisco release](https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx) | 2026-12-23 |
| C-05 | CARDS, survivorship-rule | "The written rule that decides which record survives a merge and which field values it keeps." | Correct | Oracle: survivorship rules give "criteria for selecting the record to be retained during a merge operation", in two types, Set Master Record and Set Attribute Value. | [Oracle](https://docs.oracle.com/en/cloud/saas/customer-data-management/faicd/define-survivorship-rules.html) | 2026-12-23 |
| C-06 | CARDS, matching-rule, short and vs | A matching rule says how two records are compared; a duplicate rule says what happens: block the save, or allow it with an alert and an optional report | Correct | "A matching rule defines how duplicate records are identified in duplicate rules and duplicate jobs." Duplicate rules can block, or allow with an alert and a report; "You can configure a duplicate rule to perform an action when a record is created or edited". | [Matching rules](https://help.salesforce.com/s/articleView?id=sales.matching_rule_map_of_reference.htm&type=5); [Customize duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_create.htm&type=5) | 2026-12-23 |
| C-07 | CARDS, matching-rule, test | "They check records as they are created or edited, not old duplicates. Duplicate jobs (Performance and Unlimited Editions) scan existing records." | Partly right | "A duplicate rule defines what happens when a user views a record with duplicates or starts creating a duplicate record." So a rule also acts on an existing record that has old duplicates when a user views it; "not old duplicates" is too strong. Duplicate jobs: "Available in: Performance and Unlimited Editions". | [Duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&type=5); [Duplicate jobs](https://help.salesforce.com/s/articleView?id=sales.duplicate_jobs.htm&type=5) | 2026-12-23 |
| C-08 | CARDS, account-hierarchy | Links between accounts through a Parent Account field | Correct (developer.salesforce.com, read in the browser) | Account object: ParentId, "ID of the parent object, if any", which refers to an Account. | [Account object](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html) | 2026-12-23 |
| C-09 | CARDS, upsert | Update if the key matches, insert if not; update needs the Salesforce Id unless you upsert with updateOnly=true; safe to rerun if the External ID is unique | Correct (developer.salesforce.com, read in the browser) | REST API: with no match a new record is created; "To prevent a new record from being created, use the updateOnly parameter"; several matches return a 300 error and nothing is written; "The Unique attribute prevents the creation of duplicates." | [REST API upsert](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html) | 2026-12-23 |
| C-10 | CARDS, fill-rate, short, ex, vs | Shifts filled divided by shifts posted; 1,200 posted and 1,020 filled is 85% | Correct | 1,020 / 1,200 = 85%. Definitions in use differ. Indeed Flex's reporting API has a booked percentage (booked over posted), a worked percentage (worked over posted) and a "fulfilment rate using true demand as the denominator". GigSmart: "Fill rate is the percentage of open shifts or positions that are successfully filled within a given timeframe", with shifts filled divided by shifts requested. The card's version is one of these. | [Indeedflex API docs](https://docs.indeedflex.com/api/reporting_api/shift_fulfilment/shift-fulfilment); [GigSmart](https://gigsmart.com/glossary/fill-rate) | 2026-12-23 |
| C-11 | CARDS, fill-rate, test | "Low fill after a win often leads to churn." | Cannot verify | No source opened supports "often leads to churn". A search on 2026-12-23 found fill rate benchmarks and the costs of unfilled shifts, but nothing on fill rate and customer churn. | (none found) | 2026-12-23 |
| C-12 | CARDS, sandbox | Isolated copy; Developer copies only the setup; Partial Copy and Full copy some or all records | Correct | "Sandboxes are isolated from your production org"; Developer and Developer Pro copy "configuration (metadata)"; Partial Copy adds "a sample of your production org's data as defined by a sandbox template"; Full is "a replica of your production org, including all data". | [Sandbox types](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5) | 2026-12-23 |
| C-13 | CARDS, live-change | "A small change the interviewer asks you to make to your own take-home work during the walkthrough, while they watch." | Correct | Clipboard's live posting (read today in the built-in browser) and its saved copy: a 30-minute Technical Walkthrough to "demo what you built, explain your decisions, and make a small live change to your system". A recruiter's guide describes an interviewer who changes one fact mid-session. | [Clipboard posting](https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3); saved copy `career-data/jds/058-2026-12-21_clipboard_sales-operations-analyst.md`; [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-14 | CARDS, golden-case | An input with a right answer worked out by hand, rechecked after every change | Correct | The recruiter's guide (updated August 27, 2026) rewards running new rules "back over the thirty-four that routed correctly" to check they still land where they did. | [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-15 | CARDS, ab-test | Random split, one measure decided in advance, a control, enough cases | Correct | Optimizely: A/B testing shows "two variants of a page to users at random"; statistical significance separates results from chance; set metrics before launching. | [Optimizely](https://www.optimizely.com/optimization-glossary/ab-testing/) | 2026-12-23 |
| C-16 | CARDS, gtm-engineer | Builds systems that find, enrich, rank and reach customers, often with Clay, APIs and AI; at Clay also a customer-facing technical seller; hands-on interviews, often with a founder | Correct | GTM count note, 20 employers: "enrichment 18, APIs or webhooks 17", "intent or signals 16, Clay 14", "lead scoring or routing 14", "outbound 13"; AI "in all 20"; "7 of 8 printed loops have a take-home, a timed use case or a multi-day work trial, and 6 of 8 put a founder or CEO in the loop". Clay's live posting "Sales Manager (GTME)" coaches GTMEs who "balance technical depth and consultative selling". | [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md); [Clay posting](https://jobs.ashbyhq.com/claylabs/0bfc4016-f5b2-4957-a305-ec5dd96d4fa4) | 2026-12-23 |
| C-17 | CARDS, enrichment-waterfall | One source after another, stopping at the first that finds an answer | Correct | Clay: "Waterfall enrichment lets you search sequentially across multiple tools until you find a valid match." | [Clay waterfall](https://www.clay.com/waterfall-enrichment) | 2026-12-23 |
| C-18 | CARDS, intent-signal | A pricing page visit, a funding round or a job posting as signs an account may buy now; fit against intent | Correct | ZoomInfo (updated December 1, 2026) lists "pricing and product page visits, demo and trial requests" among digital buying signals, says "A funding round brings budget and growth targets, and growth targets bring new tools.", and counts "A run of job postings for roles that use your product". Clay's signals include "Job postings", "News & fundraising" and "Web intent", which identifies "the companies visiting your own website, along with the pages they looked at and how they arrived." The vs (fit against intent) is method advice. | [ZoomInfo](https://pipeline.zoominfo.com/sales/b2b-buying-signals); [Clay signals](https://university.clay.com/docs/signals) | 2026-12-23 |
| C-19 | CARDS, lead-scoring | Points for fit (who they are) and intent (what they do); test on a past period the model was not built on | Correct | HubSpot (updated November 16, 2026): fit scores use "demographic information through property values" and engagement scores use "actions and interactions", built from points. HubSpot says "engagement" where the card says "intent"; the meaning in brackets matches. Holding data back before tuning is what the recruiter's guide rewards. | [HubSpot](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool); [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-20 | CARDS, spam-rate | Spam reports over email delivered to the inbox; Google asks below 0.3% and advises below 0.1%; Postmaster counts on inbox mail | Correct | Google: all senders "Keep spam rates reported in Postmaster Tools below 0.3%", and "below 0.10% and avoid ever reaching a spam rate of 0.30% or higher". Postmaster: "The spam rate is the percent of your messages that are delivered to engaged recipient's Inbox and then marked as spam by the recipient". | [Google sender guidelines](https://support.google.com/a/answer/81126); [Postmaster dashboards](https://support.google.com/mail/answer/14668346?hl=en) | 2026-12-23 |
| C-21 | CARDS, pwin | The estimated chance of winning a pursuit, "used to weigh the pipeline and to decide whether to bid" | Correct | Shipley: "an estimate of how likely an organization is to win a specific opportunity"; capture information is used "to decide whether an opportunity warrants further investment". The weighting: "Pipeline value adjusted for win probability" (GovCon Giants). | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt); [GovCon Giants](https://govcongiants.com/guides/pipeline-management) | 2026-12-23 |
| C-22 | CARDS, idiq | Limits on quantity and time, then task or delivery orders; "The ceiling is a limit, not money. The dollars come with the orders." | Correct | FAR 16.504(a): an indefinite quantity "within stated limits, of supplies or services during a fixed period"; "The Government places orders for individual requirements. Quantity limits may be stated as number of units or as dollar values." | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| C-23 | CARDS, capture-plan | "The capture plan says how: the customer, the competitors, the team and the price strategy." | Partly right | Same as T-17: the card leaves out the solution, which Shipley's description of the plan names. | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| C-24 | CARDS, gate-review | Go on or stop spending; a color team improves the bid, a gate decides | Correct | Shipley: gates "determine whether to advance an opportunity to the next phase or end pursuit"; color teams strengthen the capture plan and the proposal between gates. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| C-25 | CARDS, color-team, short | "Pink for compliance and the win strategy, and Red for how the proposal will likely be scored" | Correct | Shipley: Pink "verify compliance and execution of your win strategy"; Red "predict how your proposal will be scored". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| C-26 | CARDS, color-team, test | "Companies may use other colors, or give a color a different job, so ask which colors they use." | Correct | Same as T-29. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [Loopio](https://loopio.com/blog/proposal-color-team-reviews/) | 2026-12-23 |
| C-27 | CARDS, sam-gov | "The federal website where agencies post contract opportunities and where companies register to do business with the government." | Partly right | Both parts are right, but since FPDS moved into SAM.gov, "All contract award data that was previously available in FPDS.gov is now available in SAM.gov". The card leaves that out, while the fpds card and the feddata topic say it. | [SAM.gov award data](https://sam.gov/fpds); [SAM.gov opportunities](https://sam.gov/content/opportunities); [SAM.gov registration](https://sam.gov/entity-registration) | 2026-12-23 |
| C-28 | CARDS, fpds | The record of awards and changes; FPDS.gov now sends you to SAM.gov, where the award data lives | Correct | FAR 4.606 (changes are reported); SAM.gov: FPDS.gov users "will be redirected to SAM.gov". | [SAM.gov award data](https://sam.gov/fpds); [FAR 4.606](https://www.acquisition.gov/far/4.606) | 2026-12-23 |
| C-29 | CARDS, usaspending | Public spending data including contracts and grants, searchable by agency and company; say ceiling or obligated, and the date pulled | Correct | Same as T-42 and T-46. | [USAspending Data Sources](https://www.usaspending.gov/data/data-sources-download.pdf); [USAspending Advanced Search](https://www.usaspending.gov/search) | 2026-12-23 |
| C-30 | CARDS, stage-conversion | Same group of deals; 80 of 200 is 40%; follow one group from the month it entered | Correct | Recomputed: 80 / 200 = 40%. Following one group is what the definition needs. | (node) | 2026-12-23 |
| C-31 | CARDS, sales-velocity | Deals times average deal times win rate, divided by cycle days; 150 x $1,000 x 25% / 30 = $1,250 a day | Correct | Salesforce (March 12, 2024): "(Opportunities x Deal Value x Win Rate) / Length of Sales Cycle = Sales Velocity", with the same example and $1,250 per day. Recomputed: 1,250. | [Salesforce blog](https://www.salesforce.com/blog/sales/sales-velocity/) | 2026-12-23 |
| C-32 | CARDS, weighted-pipeline | $100K at 75%, $50K at 90%, $200K at 10% weigh $140K against $350K | Correct | Recomputed: 75 + 45 + 20 = 140; 100 + 50 + 200 = 350. The test is method advice. | (node) | 2026-12-23 |
| C-33 | CARDS, forecast-error | Actual minus forecast; the percentage taken on the actual; $2.0M forecast and $1.7M actual is minus $300K, minus 17.6%; MAPE averages the absolute percentage errors | Correct | FPP3 section 5.8: a forecast error is "the difference between an observed value and its forecast"; the percentage error is 100 times the error divided by the observed value; MAPE is the mean of the absolute percentage errors. Recomputed: minus 0.3 / 1.7 = minus 17.65%. | [FPP3 5.8](https://otexts.com/fpp3/accuracy.html) | 2026-12-23 |
| C-34 | CARDS, lead-conversion | Into an account and a contact, and an opportunity unless the seller says not to; convert into the existing account | Correct | Salesforce Help: relate the contact to "an existing account in Salesforce, or an account that you create", and "if the lead you're converting results in a deal that looks promising, create an opportunity record at the same time". Trailhead: Salesforce creates "a business account, a contact, and an opportunity", and "If you're converting a lead who works for an existing account, you select the existing account instead." | [Convert leads](https://help.salesforce.com/s/articleView?id=sales.leads_convert.htm&type=5); [Trailhead](https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning) | 2026-12-23 |
| C-35 | CARDS, validation-rule | The formula describes bad data; when true, the save stops with your message; it can block an integration's load | Correct | Salesforce Help: the formula "returns a value of" True or False, and the rule includes "an error message to display to the user when the rule returns a value of" True; "Validation rules apply to new and updated records for an object, even if the fields referenced in the validation rule aren't included in a page layout or an API call". | [Validation rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5) | 2026-12-23 |
| C-36 | CARDS, required-field | Required on every save also applies to imports and the API; required only on the page layout does not | Correct | A universally required field "must have a value whenever a record is saved within Salesforce, the Lightning Platform API", and in automated processes such as Web-to-Lead; a page layout requirement works at "the presentation level". | [Required fields](https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5) | 2026-12-23 |
| C-37 | CARDS, record-owner | User or queue; OwnerId; "Changing OwnerId through the API moves only that record, not its contacts or open deals." | Correct (developer.salesforce.com, read in the browser) | "Updating this field via the API changes only the owner of that record. The change of ownership does not cascade to associated records as it does when you transfer record ownership in the Salesforce user interface." Cases and leads can be owned by a queue. | [Frequently occurring fields](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html) | 2026-12-23 |
| C-38 | CARDS, ramp-time | "A 2026 survey of 158 companies found 6.2 months on average."; test "In a capacity plan, count a new seller as a fraction for the first year." | Correct | Bridge Group (published June 22, 2026): "158 B2B companies", an online survey in Q1 to Q2 2026; average ramp time "6.2 mo", "Highest in study history". The test (count a new seller as a fraction of a full seller in the first year's capacity plan) is method advice that fits a ramp of about six months. | [Bridge Group 2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics) | 2026-12-23 |
| C-39 | CARDS, quota-attainment | $900,000 of $1,200,000 is 75%; "In a 2026 survey, 48% of account executives reached quota." | Correct | Bridge Group's 2026 AE study: "48%" "Reps at quota", down from 51% in 2024. Recomputed: 0.75. | [Bridge Group 2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics) | 2026-12-23 |
| C-40 | CARDS, territory | Accounts defined by rules such as region, industry or size, plus the sellers who work them | Correct | Salesforce: "Territories organize groups of accounts, leads, and the Salesforce users who work with them." LeanData: territory routing "assigns leads by geographic region, industry, company size, or named account lists". The test (judge balance with numbers per seller and per territory) is method advice. | [Sales Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5); [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/) | 2026-12-23 |
| C-41 | CARDS, round-robin | In turn among eligible reps; weighted shares; weight 0.5 gets half as many; "In a typical design it runs only after owner, parent and territory rules." | Correct | HubSpot: round robin will "assign records in a rotating, sequential order". LeanData (April 20, 2026): "a lead might first match to an account, then route based on territory ownership" and "fall back to a round robin pool if the account is unowned"; weighted round robin assigns more leads to some reps. A second LeanData page (May 26, 2026) adds the parent step: "A lead from Waymo should probably go to the rep who owns Alphabet." Both are the seller's own pages. 0.5 / 1 = half. | [HubSpot](https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows); [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/); [LeanData hierarchy routing](https://www.leandata.com/blog/account-hierarchy-routing/) | 2026-12-23 |
| C-42 | CARDS, soql | No JOIN; a query starts from one object and follows relationships | Correct (developer.salesforce.com, read in the browser) | "Relationship queries are similar to SQL joins. However, you cannot perform arbitrary SQL joins." | [SOQL relationship queries](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html) | 2026-12-23 |
| C-43 | CARDS, speed-to-lead, and all see fields and ids | Leads go cold fast, so set a target in minutes; every see target exists; no duplicate ids | Correct | HBR (March 2011): "most companies are not responding nearly fast enough". All 2,121 cards in the 91 files of `site/data/t/` load (count at the time of checking; other sessions add cards); every salesops see target resolves; the 40 salesops ids are unique and appear in no other file. | [HBR](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) | 2026-12-23 |

## Fixes needed

Apply the guide fixes RB-1, RB-3, RB-6, RB-7, RB-8 and RB-9 together with the count note fixes RB-16 to RB-26, so that the guide and the note keep saying the same thing. RB-2 needs the new source line given in it. Every Current block below was checked with a script to occur exactly once in its file, and the guide and card fixes were applied to copies of the files to check that they still load, that every [[key]] exists, and that tables keep their cell counts. No fix changes a model answer.

### RB-1 (T-06, Partly right): site/data/interview/revops-topics-1.js, topic govpipe, field why

Current:
```text
Pipeline reporting is named in 6 of 8 analyst postings for growth or business development operations, and it is the first duty in the Leidos posting. [[count leidos_job]]
```

Replacement:
```text
Pipeline reporting is named in 7 of 8 growth operations postings, and it is the first duty in the Leidos posting. [[count leidos_job]]
```

### RB-2 (T-17, Partly right): site/data/interview/revops-topics-1.js, topic capture, table row Capture plan

Current:
```text
"How the company will win this one contract: the customer, the competitors, the team, the price strategy"
```

Replacement:
```text
"How the company will win this one contract: the customer, the competitors, the solution, the team and the price strategy [[shipley_capture]]"
```

Add this line to `site/data/interview/revops-sources.js`, right after the line that begins `      shipley: { g: DOCS,` (line 81 today):

```text
      shipley_capture: { g: DOCS, t: "Shipley: what a capture manager does", u: "https://www.shipleywins.com/blogs/cap-mgmt" },
```

### RB-3 (T-20, Partly right): site/data/interview/revops-topics-1.js, topic capture, field why

Current:
```text
and PWin or a competitive assessment in 2 of 8. [[count]]
```

Replacement:
```text
and PWin or competitive intelligence in 3 of 8. [[count]]
```

### RB-4 (T-24, Partly right): site/data/interview/revops-topics-1.js, topic capture, field checks

Current:
```text
Learn one common way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award. Companies name and split them differently, so ask how this one does.
```

Replacement:
```text
Learn one simple way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award. Companies name and split them differently, so ask how this one does.
```

### RB-5 (T-31, Partly right): site/data/interview/revops-topics-1.js, topic colors, table row Pink

Current:
```text
["Pink", "Whether the proposal complies with the request for proposal and carries out the win strategy"]
```

Replacement:
```text
["Pink", "Compliance, and whether the proposal carries out the win strategy"]
```

### RB-6 (T-33, Partly right): site/data/interview/revops-topics-1.js, topic colors, field why

Current:
```text
Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions. [[count]]
```

Replacement:
```text
Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items; in the other, the analyst supports them with content reviews and input coordination. [[count capture_job]]
```

### RB-7 (T-44, Partly right): site/data/interview/revops-topics-1.js, topic feddata, field why

Current:
```text
Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns. [[count]]
```

Replacement:
```text
Federal market research is named in 4 of 8 growth operations postings, two of them for capture roles, but not among the duties in the Leidos growth operations posting. [[count leidos_job]]
```

### RB-8 (T-51, Partly right): site/data/interview/revops-topics-1.js, topic update, field why

Current:
```text
Executive reporting is named in 2 of 8 growth operations postings
```

Replacement:
```text
Executive reporting is named in 3 of 8 growth operations postings
```

### RB-9 (T-57, Partly right): site/data/interview/revops-topics-1.js, topic leaveout, table row Commission math

Current:
```text
0 of 21 descriptions. It shows up only in tests for commission analysts [[count]]
```

Replacement:
```text
0 of 21 descriptions. It shows up only in Excel practice questions and exercises [[count]]
```

### RB-10 (T-65, Partly right): site/data/interview/revops-topics-1.js, topic leaveout, field s

Current:
```text
s: "count"
```

Replacement:
```text
s: "varicent count"
```

### RB-11 (C-02, Partly right): site/data/t/salesops.js, card pipeline-coverage, field short

Current:
```text
"short": "Open pipeline divided by the remaining quota.",
```

Replacement:
```text
"short": "Open pipeline divided by the revenue target for the period. Partway through a period, some teams divide by the part of the quota still left to close, so say which one you use.",
```

### RB-12 (C-07, Partly right): site/data/t/salesops.js, card matching-rule, field test

Current:
```text
"test": "They check records as they are created or edited, not old duplicates. Duplicate jobs (Performance and Unlimited Editions) scan existing records.",
```

Replacement:
```text
"test": "They act when a user creates or edits a record, or views one that has duplicates. They don't scan all existing records: duplicate jobs (Performance and Unlimited Editions) do that.",
```

### RB-13 (C-11, Cannot verify): site/data/t/salesops.js, card fill-rate, field test

Current:
```text
"test": "Low fill after a win often leads to churn.",
```

Replacement:
```text
"test": "Ask what counts as filled (booked or worked) and what the base is (shifts posted or requested). Each choice changes the rate.",
```

### RB-14 (C-23, Partly right): site/data/t/salesops.js, card capture-plan, field short

Current:
```text
The capture plan says how: the customer, the competitors, the team and the price strategy.
```

Replacement:
```text
The capture plan says how: the customer, the competitors, the solution, the team and the price strategy.
```

### RB-15 (C-27, Partly right): site/data/t/salesops.js, card sam-gov, field short

Current:
```text
"short": "The federal website where agencies post contract opportunities and where companies register to do business with the government.",
```

Replacement:
```text
"short": "The federal website where agencies post contract opportunities, where companies register to do business with the government, and, since FPDS moved into it, where contract award data is searched.",
```

### RB-16 (N-01, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2, G7 entry

Current:
```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice: coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz), search summary).
```

Replacement:
```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice (read in full on 2026-12-23; the posting closed on 2026-12-15): monitor federal procurement portals for RFIs, RFPs, Sources Sought notices and recompetes; analyze agency budgets, strategic plans and spending trends; keep pipeline tracking with lead data, agency org charts, incumbent contract details and competitor intelligence; help draft non-technical proposal sections and keep the proposal content library; coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission; build pipeline dashboards, win/loss analyses and quarterly business review (QBR) presentations; tools named: GovWin IQ, SAM.gov, Excel and PowerPoint; no CRM, gate review, PWin or AI duty ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)).
```

### RB-17 (N-02, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, pipeline row

Current:
```text
| 6 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G8 |
```

Replacement:
```text
| 7 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G7, G8 |
```

### RB-18 (N-03, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, federal market research row

Current:
```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 3 of 8 | Research, opportunity briefs | Briefs backed by sources | G5, G6, G8 |
```

Replacement:
```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 4 of 8 | Research, opportunity briefs, agency budgets and spending trends | Briefs backed by sources | G5, G6, G7, G8 |
```

### RB-19 (N-04, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, PWin row

Current:
```text
| PWin and competitive assessment | 2 of 8 | PWin assessments; competitive intelligence | | G6, G8 |
```

Replacement:
```text
| PWin and competitive assessment | 3 of 8 | PWin assessments; competitive or competitor intelligence | | G6, G7, G8 |
```

### RB-20 (N-05, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, executive reporting row

Current:
```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 2 of 8 | Weekly "5-15" leadership updates at Leidos | Short and actionable | G1, G4 |
```

Replacement:
```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 3 of 8 | Weekly "5-15" leadership updates at Leidos; pipeline dashboards and QBR presentations (G7) | Short and actionable | G1, G4, G7 |
```

### RB-21 (N-06, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 1 table, commission row

Current:
```text
Found only in tests for commission analysts: tiered commissions in Excel with one tier's logic broken on purpose, or a goal-seek to fit a commission budget
```

Replacement:
```text
Found only in Excel practice material, not in any hiring process for these roles: a tiered commission question framed as an analyst's task, with one answer choice whose formula has a logical error (JobTestPrep), and a self-study challenge that uses Goal Seek to fit a commission budget (GoSkills)
```

### RB-22 (N-02, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, pipeline row

Current:
```text
| More important | 6 of 8 postings | First duty in the Leidos posting |
```

Replacement:
```text
| More important | 7 of 8 postings | First duty in the Leidos posting |
```

### RB-23 (N-04, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, capture words row

Current:
```text
4 of 8 (gates and Win Plan); 2 of 8 (PWin)
```

Replacement:
```text
4 of 8 (gates and Win Plan); 3 of 8 (PWin or competitive intelligence)
```

### RB-24 (N-05, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, weekly updates row

Current:
```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 2 of 8 | In the Leidos posting |
```

Replacement:
```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 3 of 8 | In the Leidos posting |
```

### RB-25 (N-03, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, federal market data row

Current:
```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 3 of 8 | |
```

Replacement:
```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 4 of 8 | Not among the duties in the Leidos growth operations posting |
```

### RB-26 (N-08, Wrong): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, proposals row

Current:
```text
| Writing proposals or pricing them | Can skip | 0 of 8 growth operations duties | Capture managers and proposal teams do this |
```

Replacement:
```text
| Writing proposals or pricing them | Can skip | 1 of 8 growth operations postings (G7: help draft non-technical sections); not in the Leidos posting | Capture managers and proposal teams do this |
```

### RB-27 (N-10, Cannot verify): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2, G4 entry

Current:
```text
([The Muse listing](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21), search summary).
```

Replacement:
```text
([The Muse listing](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21), search summary; on 2026-12-23 the page refused the fetch tool with HTTP 403, so it was not reopened).
```

### RB-28 (N-10, Cannot verify): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2, G8 entry

Current:
```text
([Himalayas listing](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity), search summary).
```

Replacement:
```text
([Himalayas listing](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity), search summary; the page returned HTTP 404 on 2026-12-23).
```

G2 and G3 already carry their page status in the note, and line 8 of the note already says the Glassdoor reports are search summaries, so the rest of N-10 needs no text change.

### RB-29 (N-11, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2, G6 entry

Current:
```text
"capture briefings, gate review materials, and PWin assessments"
```

Replacement:
```text
"capture briefings, gate review materials, PWin assessments, and pursuit recommendations"
```

## Related places with the same wording, outside the scope

AGENTS.md says a corrected fact can stand in several places. A search of `site`, `research`, `research_notes`, `reports` and `private` for the old words found these copies outside the files above. The earlier verdict files also quote the old words, but they are records and need no change. Each Current block occurs exactly once in its file.

### RX-1 (same as RB-9): site/data/interview/revops-review.js, review item "Leave commission math out"

Current:
```text
It shows up in 0 of 21 descriptions, only in tests for commission analysts.
```

Replacement:
```text
It shows up in 0 of 21 descriptions, only in Excel practice questions and exercises.
```

### RX-2 (same as RB-1): research/36-solutions-gtm-verification-2026-12-23.md, topic table, govpipe row

Current:
```text
Pipeline reporting is named in 6 of 8 analyst postings for growth or business development operations, and it is the first duty in the Leidos posting.
```

Replacement:
```text
Pipeline reporting is named in 7 of 8 growth operations postings, and it is the first duty in the Leidos posting.
```

### RX-3 (same as RB-3): research/36-solutions-gtm-verification-2026-12-23.md, topic table, capture row

Current:
```text
and PWin or a competitive assessment in 2 of 8. Leidos asks
```

Replacement:
```text
and PWin or competitive intelligence in 3 of 8. Leidos asks
```

### RX-4 (same as RB-6): research/36-solutions-gtm-verification-2026-12-23.md, topic table, colors row

Current:
```text
Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions.
```

Replacement:
```text
Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items; in the other, the analyst supports them with content reviews and input coordination.
```

### RX-5 (same as RB-7): research/36-solutions-gtm-verification-2026-12-23.md, topic table, feddata row

Current:
```text
Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns.
```

Replacement:
```text
Federal market research is named in 4 of 8 growth operations postings, two of them for capture roles, but not among the duties in the Leidos growth operations posting.
```

### RX-6 (same as RB-8): research/36-solutions-gtm-verification-2026-12-23.md, topic table, update row

Current:
```text
Executive reporting is named in 2 of 8 growth operations postings
```

Replacement:
```text
Executive reporting is named in 3 of 8 growth operations postings
```

## Comparison with the earlier verdict files

Opened only after the verdicts above were written: `revops_guide_verification.md` (rows R-40 to R-61), `fixes_applied_revops_guide.md` (F-31 to F-45 and O-1), and Part 2 of `revops_facts_and_salesops_check.md` (rows G-51 to G-70). No tags_and_topics file exists for the revops guide.

Where I agree: the CGO hedge, the recompete definition, IDIQ, the SAM.gov, FPDS, USAspending and GovWin rows, the Shipley gate and color definitions apart from Pink, the warning that companies may use other colors or give a color a different job (F-37, F-40 and P2-23; I first had it as Partly right, until Loopio's definitions showed it), OTE, accelerators and the clawback wording, the tags, the RPO card and the Cisco figure, and the arithmetic.

Where I disagree:

1. R-50 marks the colors why Correct. Its own note says G6 only supports the reviews, so "where the analyst schedules the reviews and tracks the actions" fits one of the two postings (T-33).
2. R-56 and R-57 mark the feddata and update counts Correct, and R-44 and F-34 settle on "PWin or a competitive assessment in 2 of 8". All three rest on G7's search summary. Read in full, G7 adds one to each count, and to the pipeline count (T-06, T-20, T-44, T-51).
3. R-58 marks "only in tests for commission analysts" Correct. The two sources are Excel practice material, not tests for commission analysts (T-57).
4. F-38 replaced "early draft" in the Pink row with "complies with the request for proposal", which Shipley's page does not say either (T-31).
5. F-36 kept "one common way to name the stages". Two vendor lists come close, but neither uses these six names, so I would call it "one simple way" (T-24).
6. G-53 marks the pipeline-coverage card Correct. HubSpot and Salesloft divide by the target for the period, so the card's single definition is one of two (C-02).
7. G-60 led to the current matching-rule test, which says rules do not act on old duplicates. Salesforce says a duplicate rule also defines what happens when a user views a record with duplicates (C-07).
8. The earlier files do not flag the capture plan list (T-17, C-23), the SAM.gov card (C-27), the G6 misquote in the count note (N-11) or the missing Varicent key under the leaveout answer (T-65).

## Counts

- Rows checked: 132 (66 topic rows T-01 to T-66, 12 source rows S-01 to S-12, 11 count note rows N-01 to N-11, and 43 card rows C-01 to C-43). Some rows group claims that share one source.
- Rows per verdict: Correct 108; Partly right 21; Wrong 1; Outdated 0; Cannot verify 2. Four of the Correct rows (C-08, C-09, C-37, C-42) were read in the built-in browser after developer.salesforce.com refused the fetch tool; see the top of this file.
- Fixes needed: 29 (RB-1 to RB-29): 10 in the guide (one of them, RB-2, adds a source line to the sources file), 5 in the term cards and 14 in the count note. Six more copies of the same wording outside the scope are listed as RX-1 to RX-6.
- Tags: all six topic tags follow from the counts and the note's rule; none changes after the recount.
- Answers: all six model answers are between 128 and 148 words, and no fix changes one. All tables have at most 3 columns, the same number of cells in every row, and no [[key]] in a heading.
- Links checked: 77 distinct pages are cited in this file, and all were opened or tried on 2026-12-23: 73 opened and read (with the fetch tool, the built-in browser, or curl for the two GitHub notes), and the 4 count note links G2, G3, G4 and G8 failed. All 12 sources the six topics cite open, with correct titles, and back their claims.
- Links that failed: 7. Four are count note links: G2 jobg8 (HTTP 410), G3 Leidos listing (opens the careers home page), G4 The Muse (HTTP 403) and G8 Himalayas (HTTP 404). Three are pages I tried that are not cited here: a GovConWire article for the CGO (HTTP 403), a Federal News Network article on award lead times (HTTP 403) and a GitLab handbook page on coverage (HTTP 404). In addition, developer.salesforce.com refused the fetch tool (HTTP 403) for the 4 pages read in the built-in browser, and the fetch tool would not return the full text of the Cisco 10-K and FAR 16.504, which were also read in the browser.
