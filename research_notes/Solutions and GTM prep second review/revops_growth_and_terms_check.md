# Second review: growth operations topics of the revops guide, and the sales operations term cards

Checked on 2026-12-23. Scope: in `site/data/interview/revops-topics-1.js`, the topic groups "growth" (govpipe, capture, colors, feddata, update) and "end" (leaveout), every field each topic has (what, table, why, more, breaks, checks, next, q, a, s, terms, see; none of these six topics has a `deep` field), and the 12 sources they cite in `site/data/interview/revops-sources.js`; and all 40 cards in `site/data/t/salesops.js` (short, full, ex, vs, test, see). The files were loaded with node's vm module and a context of `{ window: {} }`. Every number was recomputed with node. My verdicts were written before I opened any earlier verdict file.

File short names used in the table:

- GUIDE = `site/data/interview/revops-topics-1.js`
- SRC = `site/data/interview/revops-sources.js`
- CARDS = `site/data/t/salesops.js`
- NOTE = `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md` (the count note)

How pages were read: most pages with the fetch tool. developer.salesforce.com returned HTTP 403 to the fetch tool, and help.salesforce.com and jobs.ashbyhq.com render by script, so those pages were read in the desktop app's built-in browser. Rows that rest only on developer.salesforce.com are marked in the table (C-08, C-09, C-35, C-40); if reading them in a browser after a 403 counts as working around a block, treat those four rows as Cannot verify. Pages that refused or are gone were not worked around: The Muse (HTTP 403), GovConWire (HTTP 403), jobg8 (HTTP 410), Himalayas (HTTP 404), and the old Leidos listing for G3 (opens the careers home page). Glassdoor pages were not opened.

Summary of the answers to the key questions:

- Federal contracting facts (SAM.gov, the FPDS move into SAM.gov, USAspending, GovWin, FAR 16.504, PWin, gates, capture, recompetes, Shipley's colors) are right, with three exceptions: the Pink row adds "with the request for proposal", which Shipley's page does not say; the capture plan list leaves out the solution and the win strategy that Shipley names; and "companies may use other colors, or give a color a different job" is not said by any source I opened (Shipley says to define your own review points).
- The Leidos claims match the live posting (R-00199234, posted 2026-12-16, clearance None, pay $89,700 to $162,150). The Leesburg capture analyst posting matches every claim made about it.
- The guide's counts match the count note exactly. The count note does not fully match its sources: G7, which the note took from a search summary, reads in full as a posting with pipeline tracking and dashboards, competitor intelligence, federal market research with GovWin IQ and SAM.gov, QBR presentations, and help drafting proposal sections. That moves pipeline reporting from 6 to 7 of 8, federal market research from 3 to 4, PWin or competitor intelligence from 2 to 3, and executive reporting from 2 to 3, and makes the note's "0 of 8" for proposal writing wrong. The note's commission row also overstates its sources. No tag changes.
- Each tag follows from its counts plus the note's rule that the owner's posting decides when they disagree.
- Of the 40 cards, 36 are right as written and 4 need a fix (capture-plan, color-team test, sam-gov, fill-rate test). Every card number recomputes.

## (1) Verification table

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| T-01 | GUIDE, govpipe, imp | Tag "more" (More important) | Correct | The note tags pipeline review metrics More important, as the first duty in the Leidos posting. With the recount in T-06 it is 7 of 8, so the tag holds. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-02 | GUIDE, govpipe, what (sentences 1 to 3) | Growth means winning contracts; the Leidos posting asks for monthly sector pipeline reviews and a yearly review for the CGO; pipeline health, awards, bookings, submissions, forecasts, against the growth plan; reconcile awards with Finance | Correct | Live posting: "Coordinate monthly Sector and annual CGO Pipeline Reviews", analyze "pipeline health, awards, bookings, submissions, forecasts, and performance against growth plans", "Partner with Finance on awards reconciliation". Matches the saved copy. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-03 | GUIDE, govpipe, what | "CGO, most likely the chief growth officer" | Correct | The posting does not expand CGO. Leidos has a Chief Growth Officer who "leads business growth initiatives aimed at expanding the company's pipeline". "Most likely" is the right hedge. | [Leidos leadership page](https://www.leidos.com/company/leadership/albanese) | 2026-12-23 |
| T-04 | GUIDE, govpipe, table (5 rows) | Pipeline value often weighted by PWin; submissions; awards; win rate = won divided by decided (won plus lost); bookings as Finance defines them | Correct | Salesforce defines win rate on qualified opportunities that were won, lost or dropped, which equals won over decided. PWin is "an estimate of how likely an organization is to win a specific opportunity" (Shipley). The note's Gaps say Leidos's own definitions of awards and bookings are not public, so "ask" is right. | [Salesforce win rate](https://www.salesforce.com/sales/win-rate/); [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-05 | GUIDE, govpipe, table head | 3 columns, no [[key]] in the heading, every row 3 cells | Correct | Checked with node: 3 columns, 5 rows of 3 cells. | (script) | 2026-12-23 |
| T-06 | GUIDE, govpipe, why | "named in 6 of 8 analyst postings for growth or business development operations" | Partly right | Matches the note (G1, G2, G3, G4, G6, G8). But G7, read in full today, asks the analyst to "Maintain and enrich pipeline tracking" and "Develop pipeline dashboards, win/loss analyses, and quarterly business review (QBR) presentations". By the note's own rule that is 7 of 8. Also, 3 of the 8 are capture or federal sales operations postings, not growth or BD operations. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-07 | GUIDE, govpipe, why | "it is the first duty in the Leidos posting" | Correct | "Pipeline & performance management" is the first of the Primary Responsibilities. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-08 | GUIDE, govpipe, more 1 | An IDIQ "sets limits, and the government then places orders under it" [[far_idiq]]; so a large IDIQ award "may bring little money until task orders come" | Correct | FAR 16.504(a): an indefinite-quantity contract "provides for an indefinite quantity, within stated limits", and the Government "places orders for individual requirements". (a)(1) and (a)(2): a stated minimum that "must be more than a nominal quantity" but should not exceed what the Government is fairly certain to order. Page shows FAC 2026-01, effective 03/13/2026. | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| T-09 | GUIDE, govpipe, more 2 and 3, breaks, next | Awards come months after submissions, so match a period's awards with the bids decided in it; reconcile with Finance by contract number; the three ways it breaks; the two follow-up answers | Correct | Method advice with no figure to check. No source needed. | (method advice) | 2026-12-23 |
| T-10 | GUIDE, govpipe, checks 1 | 10 decided bids, 4 won worth 20, 5, 5 and 2 million, 6 losses worth 40 million | Correct | Recomputed: by count 4 / 10 = 40%; by value 32 / (32 + 40) = 44.4%. The exercise states no answer, so nothing is wrong. | (node) | 2026-12-23 |
| T-11 | GUIDE, govpipe, checks 3 | A recompete is a new competition for work whose current contract is ending; the incumbent bids to keep it | Correct | Vendor glossaries (search summary): a recompete procurement awards a new contract for requirements the existing contract covers, which is ending; the government re-solicits work previously performed. No FAR definition found. | [GovCon in a Box glossary](https://govconinabox.com/glossary/rp-recompete-procurement); [Fed-Spend](https://fed-spend.com/blog/what-does-recompete-mean-government-contracting) | 2026-12-23 |
| T-12 | GUIDE, govpipe, q and a | 45% by count against 30% by value; base, period and ceiling as causes; 147 words | Correct | Winning many small bids and losing a few large ones does make the count rate higher than the value rate. 147 words is inside 75 to 225. | (node) | 2026-12-23 |
| T-13 | GUIDE, govpipe, terms, see, s | terms pwin, win-rate, idiq, bookings-billings-revenue; see bi#t-reconcile; s "far_idiq leidos_job" | Correct | All four cards exist; bi#t-reconcile resolves to the bi topic "When two numbers disagree"; both source keys exist. | (script) | 2026-12-23 |
| T-14 | GUIDE, capture, imp | Tag "more" | Correct | Note: More important, 4 of 8 for gates and the Win Plan, and "Leidos coordinates Sector Gate Reviews". | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-15 | GUIDE, capture, what | Capture is positioning to win one contract, often long before the request for proposal; a gate review is a go or stop meeting; PWin is the estimated chance of winning | Correct | Shipley: a capture manager "leads the strategy and activities that position an organization to win a specific business opportunity"; "Much of the most valuable capture work happens before the final solicitation is released"; "Pwin, or probability of win, is an estimate of how likely an organization is to win a specific opportunity". Decision gates "determine whether to advance an opportunity to the next phase or end pursuit". | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt); [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-16 | GUIDE, capture, what | "Leidos calls its own process the Win Plan, and its steps are not public." [[count]] | Correct | G5, a Leidos posting read today, says "Supports scheduling and preparation for Gate Reviews and Win Plan activities" and "Develops and maintains artifacts to support Win Plan activities". The live Leidos growth posting does not use the words. No public description of the steps was found. | [G5 Leidos intern posting (closed)](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/) | 2026-12-23 |
| T-17 | GUIDE, capture, table row 1 | Capture plan: "the customer, the competitors, the team, the price strategy" | Partly right | Shipley: "The capture plan brings together what the team knows about the customer, opportunity, competition, solution, and positioning. It sets out the win strategy". The row leaves out the solution and the win strategy, which is the "how" of the plan. Team and price are fine to keep. | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-18 | GUIDE, capture, table rows 2 to 4 | Gate review: go on or stop, and "Shipley puts the color team reviews between the gates"; bid or no bid; PWin kept current in the CRM | Correct | Shipley: color teams "strengthen capture planning and proposal development efforts between gates"; "Capture gives decision-makers credible information to decide whether an opportunity warrants further investment". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-19 | GUIDE, capture, why | "Gate reviews or the Win Plan are named in 4 of 8 growth operations postings" | Correct | Note: G1, G2, G5, G6. G1, G5 and G6 confirmed today; G2's page is gone (HTTP 410), so that one rests on the note's search summary. G7 names no gates. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-20 | GUIDE, capture, why | "and PWin or a competitive assessment in 2 of 8" | Partly right | Matches the note (G6, G8), but G8 counts for "developing competitive intelligence", and G7 keeps pipeline tracking with "incumbent contract details, and competitor intelligence". By the same rule that is 3 of 8. G8's page now returns HTTP 404. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| T-21 | GUIDE, capture, why | Leidos asks the analyst to coordinate the sector gate reviews; a Leesburg capture analyst posting asks for capture briefings, gate review materials and PWin assessments | Correct | Leidos: "Coordinate Sector Gate Reviews". Leesburg: "Develop and present capture briefings, gate review materials, PWin assessments, and pursuit recommendations." | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-22 | GUIDE, capture, more 1 | "In Shipley's words, decision gates decide whether a pursuit goes on, while color team reviews strengthen the capture plan and the proposal between the gates, and are often more tactical than strategic." | Correct | Shipley: "While decision gates determine whether to advance an opportunity to the next phase or end pursuit, color teams strengthen capture planning and proposal development efforts between gates." "Color team reviews are often more tactical than strategic." A close paraphrase. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-23 | GUIDE, capture, more 2, breaks, checks 1 and 2, next | The analyst supports and leaders decide; stale PWin, decks that differ from the CRM, actions with no owner; the one-slide sketch | Correct | Shipley: "Decision gates reflect executives' strategies, directions, goals, and priorities"; the rest is method advice. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-24 | GUIDE, capture, checks 3 | "Learn one common way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award." | Cannot verify | No source opened names these six stages or shows that this naming is common. The hedge that companies differ is right. | (none found) | 2026-12-23 |
| T-25 | GUIDE, capture, q and a | One gate slide: decision, facts, cost to bid, risks, open actions; 141 words | Correct | Method answer, consistent with Shipley's gate purpose. 141 words. | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| T-26 | GUIDE, capture, terms, see, s | terms capture-plan, gate-review, pwin, color-team; see se#t-rfp; s "shipley leidos_job" | Correct | All exist; se#t-rfp resolves to "Security questionnaires and requests for proposal". | (script) | 2026-12-23 |
| T-27 | GUIDE, colors, imp | Tag "less" | Correct | Note: Less important, 2 of 8; "Analysts coordinate them; they do not run them"; not in the Leidos posting. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-28 | GUIDE, colors, what (sentences 1 and 2) | "set points where a team reads a proposal or its plan and improves it. Each color has a job." | Correct | Shipley: "Color team reviews are business development milestones", and each color has its own step. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-29 | GUIDE, colors, what (sentence 3) | "Companies may use other colors, or give a color a different job, so ask which ones this company uses." | Partly right | No source I opened says this in these words, and the count note marks the same claim "not confirmed". Shipley says "Define your organization's color team review points" and "adapting the review to the size and complexity of the pursuit". A vendor glossary (getvera.ai, 2025-05-01) does not say colors vary. The advice to ask is right. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews); [getvera.ai](https://www.getvera.ai/post/what-are-proposal-color-reviews) | 2026-12-23 |
| T-30 | GUIDE, colors, table rows Blue, Black Hat, Red, Green, Gold, White Hat | Blue: capture plan and strategy; Black Hat: competitors' likely offer; Red: likely score and improvements; Green: price review and approval; Gold: Red and Green changes in, before the decision to submit; White Hat: lessons learned and process changes | Correct | Shipley: Blue "assess the capture plan and strategy"; Black Hat "predict competitors' likely solutions and strategies"; Red "predict how your proposal will be scored and make improvements to it"; Green "review and approve pricing"; Gold "confirm your proposal incorporates necessary changes from Red and Green Teams" and "is ready for the Proposal Submittal Decision"; White Hat "record lessons learned and make process improvements". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-31 | GUIDE, colors, table row Pink | "Whether the proposal complies with the request for proposal and carries out the win strategy" | Partly right | Shipley: "Conduct a Pink Team to verify compliance and execution of your win strategy". It does not say "with the request for proposal", and the column heading promises Shipley's words. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-32 | GUIDE, colors, table head | 2 columns; [[shipley]] sits in a cell, not the heading | Correct | Checked with node. | (script) | 2026-12-23 |
| T-33 | GUIDE, colors, why | "named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions" | Partly right | 2 of 8 is right (G6, G7, both read today). Only G7 has the analyst "schedule color team reviews (Pink, Red, Gold), and track action items". G6 has the analyst support "color team reviews, including content reviews and input coordination". | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-34 | GUIDE, colors, why | "Who leads them differs by company. Know the words, but don't spend long on them." | Correct | In both postings the analyst supports reviews that others lead (G7 partners with capture and proposal managers). The tag reason matches the note. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| T-35 | GUIDE, colors, breaks and checks | Reviews too late; Red findings not checked at Gold; say what Pink, Red, Gold check; what the analyst does | Correct | Method advice, consistent with Shipley's Gold step. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-36 | GUIDE, colors, a (all but the last sentence) | Gate is a decision, Red reviews the draft as evaluators will; color teams sit between the gates; 128 words | Correct | Matches Shipley's gate and Red definitions. 128 words. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-37 | GUIDE, colors, a (last sentence) | "because companies may use the names differently" | Partly right | Same issue as T-29: Shipley backs "define your organization's review points", not "companies use the names differently". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| T-38 | GUIDE, colors, terms and s | terms color-team; s "shipley" | Correct | Card and key exist. | (script) | 2026-12-23 |
| T-39 | GUIDE, feddata, imp | Tag "less" | Correct | Note: Less important. Even at 4 of 8 (T-44) it stays Less important under the note's rule, because the Leidos posting names no market research. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-40 | GUIDE, feddata, table row SAM.gov | Opportunities that agencies post [[sam_opps]]; registration of companies that want to do business with the government [[sam_reg]]; now also the award data that used to be in FPDS [[fpds]] | Correct | Contract Opportunities are "procurement notices from federal contracting offices". "A registration allows you to bid on government contracts and apply for federal assistance." "All contract award data that was previously available in FPDS.gov is now available in SAM.gov." | [SAM.gov opportunities](https://sam.gov/content/opportunities); [SAM.gov registration](https://sam.gov/entity-registration); [SAM.gov award data](https://sam.gov/fpds) | 2026-12-23 |
| T-41 | GUIDE, feddata, table row FPDS | The record of awards and changes to them; FPDS.gov now sends you to SAM.gov, where searching the award data needs a SAM.gov account | Correct | FAR 4.606: agencies report contract actions and "any modification to these contract actions that change previously reported contract action data". SAM.gov: "Users attempting to access FPDS.gov will be redirected to SAM.gov"; "To view results, users will need to sign into SAM"; "A user account is required to access public data, but no specific role is needed." ezSearch was decommissioned on 2026-02-24. | [SAM.gov award data](https://sam.gov/fpds); [FAR 4.606](https://www.acquisition.gov/far/4.606) | 2026-12-23 |
| T-42 | GUIDE, feddata, table row USAspending | Federal spending, including contracts and grants, searchable by agency and company | Correct | USAspending's Data Sources guide covers "contracts, grants, and loans" and says contract data is extracted from FPDS (File D1). The site has agency profiles and recipient profiles. The home page renders by script, so the fetch tool saw only its title. | [USAspending Data Sources (PDF)](https://www.usaspending.gov/data/data-sources-download.pdf); [Recipient profiles](https://www.usaspending.gov/recipient) | 2026-12-23 |
| T-43 | GUIDE, feddata, table row GovWin; what | A paid Deltek service that tracks opportunities and the market | Correct | Deltek: an "expert-backed opportunity intelligence application"; "flexible subscription options"; "small business solutions starting at less than $400 per month". | [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin) | 2026-12-23 |
| T-44 | GUIDE, feddata, why | "named in 3 of 8 growth operations postings, mostly for capture analysts and interns" | Partly right | Matches the note (G5, G6, G8). G7, read today, has "Monitor federal procurement portals to identify upcoming RFIs, RFPs, Sources Sought notices, and contract recompetes", "Analyze agency budgets, strategic plans, and spending trends", and lists GovWin IQ and SAM.gov as tools. That is 4 of 8, of which 2 are capture roles (G5 intern, G6), so "mostly" no longer holds. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz); [G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/) | 2026-12-23 |
| T-45 | GUIDE, feddata, why | "A capture analyst posting names SAM.gov, GovWin IQ and USAspending.gov among its tools." | Correct | "Experience with federal market intelligence platforms, including GovWin IQ, DACIS, SAM.gov, and USAspending.gov." | [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-46 | GUIDE, feddata, breaks, checks | Ceiling against obligated dollars; say source and date; look up one contractor for one agency | Correct | USAspending reports award transaction obligations per award, and contract data for DoD has a reporting delay, so the date matters. | [USAspending Data Sources (PDF)](https://www.usaspending.gov/data/data-sources-download.pdf) | 2026-12-23 |
| T-47 | GUIDE, feddata, q and a | Search USAspending by agency and company; SAM.gov award data (formerly FPDS) holds the underlying records; ceilings against obligations; GovWin for recompetes and expected requests for proposal; 148 words | Correct | USAspending extracts its contract data from FPDS. Deltek says GovWin tracks opportunities "from the earliest budget signal, often months or years before a solicitation is released", and its pages say users can track competitors' contracts "and when they will be re-bid" (search summary for the recompete part). | [USAspending Data Sources (PDF)](https://www.usaspending.gov/data/data-sources-download.pdf); [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin); [Deltek GovWin federal](https://www.deltek.com/products/govwin/federal/) | 2026-12-23 |
| T-48 | GUIDE, feddata, terms and s | terms sam-gov, fpds, usaspending; s "usaspending fpds govwin" | Correct | All exist. | (script) | 2026-12-23 |
| T-49 | GUIDE, update, imp | Tag "more" | Correct | Note: More important, "In the Leidos posting". | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-50 | GUIDE, update, what | The Leidos posting asks for weekly leadership updates, executive briefings and dashboards, and for automating recurring reports with approved AI tools | Correct | "Develop weekly 5-15 leadership updates, executive briefings, dashboards, and actionable insights"; "Leverage approved AI tools, automation, and advanced analytics to simplify workflows, automate reporting"; the summary says "automate recurring activities". | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-51 | GUIDE, update, why | "Executive reporting is named in 2 of 8 growth operations postings" | Partly right | Matches the note (G1, G4). G7 asks for "pipeline dashboards" and "quarterly business review (QBR) presentations", which fit the note's row "weekly updates, briefings, dashboards, PowerPoint". That is 3 of 8. G4's page refuses the fetch tool (HTTP 403), so G4 rests on the note's search summary. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| T-52 | GUIDE, update, why | "it is a main duty at Leidos, together with automating it" | Correct | Executive communications and AI and operational transformation are both Primary Responsibilities. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-53 | GUIDE, update, more 2 | The posting calls them "5-15" updates and does not define the term | Correct | The live posting uses "weekly 5-15 leadership updates" with no definition. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-54 | GUIDE, update, table, more 1, breaks, checks, next, q and a | Parts of the update; check AI drafts against source totals; 145-word answer | Correct | Method advice. 145 words. | (method advice) | 2026-12-23 |
| T-55 | GUIDE, update, terms, see, s | terms status-report, pwin; see incident#t-adv-leaders; s "leidos_job" | Correct | Both cards exist; the anchor resolves to "Talk to leaders about risk and cost". | (script) | 2026-12-23 |
| T-56 | GUIDE, leaveout, imp | Tag "skip" | Correct | Note Section 4: commission math, the named tools, a Leidos take-home, proposal writing and the clearance process are all Can skip. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-57 | GUIDE, leaveout, table row Commission math | "0 of 21 descriptions. It shows up only in tests for commission analysts" | Partly right | 0 of 21 matches the note. But neither of the note's sources is a test for commission analysts: JobTestPrep's Excel practice question says "As part of your duty as an analyst, you need to calculate commissions", and GoSkills Excel Challenge 36 is a self-study exercise not tied to any job or hiring. | [JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test); [GoSkills](https://goskills.com/Resources/Excel-challenge-36) | 2026-12-23 |
| T-58 | GUIDE, leaveout, table row tools | Clay, LeanData, Gong, Clari and Tableau named in none of the 3 postings and none of the 21 descriptions; Clay differs for GTM engineers | Correct | A word search of the three saved postings (Clipboard, Kin, Leidos) finds none of the five. The note counts 0 of 21 (those reports are search summaries of Glassdoor pages, not opened). The GTM count note: "Clay 14" of 20 GTM postings. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md); [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md) | 2026-12-23 |
| T-59 | GUIDE, leaveout, table rows Salesforce trivia and Leidos take-home | No report asks Salesforce trivia; "0 of 4 reports and 0 of 8 postings" mention a Leidos take-home | Correct | Both match the note. G1, G5, G6 and G7, read today, name no take-home. The 4 Leidos reports are Glassdoor summaries and were not opened. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-60 | GUIDE, leaveout, table row proposals | "The Leidos posting doesn't list it, and a capture analyst posting names Pricing and Proposals as teams the analyst works with" | Correct | Leidos: no proposal or pricing duty ("Proposal Management" appears only in the site's category filter). Leesburg: "Coordinate with Business Development, Operations, Solutions, Pricing, Contracts, and Proposals". (G7 does ask its analyst to help draft non-technical proposal sections; see N-08.) | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| T-61 | GUIDE, leaveout, table row clearance | "The Leidos growth operations posting needs no clearance" | Correct | Live posting: Clearance "None". | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| T-62 | GUIDE, leaveout, what, why, breaks, checks 2 | Each row has no interview evidence in our count | Correct | Matches the note's counts. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| T-63 | GUIDE, leaveout, checks 1 | OTE is the pay at 100% of quota; an accelerator pays a higher rate above quota; a clawback takes back paid commission when money is not collected or a signed contract changes, such as an early cancellation [[varicent]] | Correct | Varicent: OTE is "the total compensation a rep can expect when they reach their quota goals" and "includes both base salary and 100% commission attainment"; "The accelerator would be for performance over their quota (ex. 1.2x)"; a clawback is "The reversal of a commission payout", "Typically triggered by a failure to collect, unplanned changes to a signed contract". An early cancellation is the guide's own example of such a change. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-64 | GUIDE, leaveout, q and a | OTE "at exactly 100% of quota, base pay plus variable pay"; 129 words | Correct | Same Varicent definitions. 129 words. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-65 | GUIDE, leaveout, s | s: "count" | Partly right | The answer's facts (OTE, accelerators, clawbacks) come from Varicent, which is not listed under the answer. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| T-66 | GUIDE, leaveout, terms | on-target-earnings | Correct | The card exists. | (script) | 2026-12-23 |
| S-01 | SRC, leidos_job | "Leidos: Growth Operations Analyst posting" | Correct | Opens; title right; live (posted 2026-12-16, open, R-00199234); backs every Leidos claim above. | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) | 2026-12-23 |
| S-02 | SRC, count | "Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings (research note, 2026-12-23)" | Correct | Opens on GitHub (HTTP 200); the note has S1 to S21 with S1 to S3 as postings, and G1 to G8. Its content issues are rows N-01 to N-08. | [Count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md) | 2026-12-23 |
| S-03 | SRC, far_idiq | "FAR 16.504: indefinite-quantity contracts" | Correct | Opens; page title "16.504 Indefinite-quantity contracts." | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| S-04 | SRC, shipley | "Shipley: color team reviews" | Correct | Opens; page title "Color Team Reviews"; no author or date shown. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| S-05 | SRC, capture_job | "Capture Analyst posting, Leesburg, Virginia (ClearanceJobs)" | Correct | Opens; live ("Posted 3 weeks ago"); employer The Building People; on-site in Leesburg; Public Trust. | [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| S-06 | SRC, sam_opps | "SAM.gov: contract opportunities" | Correct | Opens; title "Contract Opportunities". | [SAM.gov opportunities](https://sam.gov/content/opportunities) | 2026-12-23 |
| S-07 | SRC, sam_reg | "SAM.gov: entity registration" | Correct | Opens; title "Entity Registration". | [SAM.gov registration](https://sam.gov/entity-registration) | 2026-12-23 |
| S-08 | SRC, fpds | "SAM.gov: contract award data, formerly FPDS (the Federal Procurement Data System)" | Correct | Opens; title "Contract Award Data in SAM.gov". | [SAM.gov award data](https://sam.gov/fpds) | 2026-12-23 |
| S-09 | SRC, usaspending | "USAspending.gov: federal spending data" | Correct | Opens; the page renders by script, so the claims were checked in the site's Data Sources guide. | [USAspending](https://www.usaspending.gov/) | 2026-12-23 |
| S-10 | SRC, govwin | "Deltek: GovWin IQ" | Correct | Opens; title "Deltek GovWin IQ: Find Leads First, Win More Contracts". | [Deltek GovWin IQ](https://www.deltek.com/en/government-contracting/govwin) | 2026-12-23 |
| S-11 | SRC, gtmcount | "Our count: 8 printed GTM engineer loops and 20 employers' postings (research note, 2026-12-23)" | Correct | Opens on GitHub (HTTP 200); its section 6 has the 8 loops and the 20 employers. | [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md) | 2026-12-23 |
| S-12 | SRC, varicent | "Varicent, a seller of sales pay software: sales compensation terms" | Correct | Opens; title "Sales Comp Terms"; no date shown. | [Varicent](https://www.varicent.com/blog/sales-comp-terms) | 2026-12-23 |
| N-01 | NOTE, section 2, G7 entry | G7: coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items (search summary) | Partly right | Read in full today (the posting closed 2026-12-15): it also has pipeline tracking with competitor intelligence, pipeline dashboards, win/loss analyses and QBR presentations, monitoring of procurement portals, agency budgets and spending trends with GovWin IQ and SAM.gov, and drafting non-technical proposal sections. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-02 | NOTE, section 2 table, pipeline row; section 4 row | 6 of 8 (G1, G2, G3, G4, G6, G8) | Partly right | G7 qualifies: 7 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-03 | NOTE, section 2 table, federal market research row; section 4 row | 3 of 8 (G5, G6, G8) | Partly right | G7 qualifies (procurement portals, agency budgets, GovWin IQ and SAM.gov): 4 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-04 | NOTE, section 2 table, PWin row; section 4 row | 2 of 8 (G6, G8) | Partly right | G7 keeps "competitor intelligence", the same kind of item G8 was counted for: 3 of 8. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-05 | NOTE, section 2 table, executive reporting row; section 4 row | 2 of 8 (G1, G4) | Partly right | G7's pipeline dashboards and QBR presentations fit the row: 3 of 8. (G6's "capture briefings" could also be argued; I did not count it.) | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-06 | NOTE, section 1 table, commission row | "Found only in tests for commission analysts: tiered commissions in Excel with one tier's logic broken on purpose, or a goal-seek to fit a commission budget" | Partly right | JobTestPrep frames its question as an analyst's task and has one answer choice whose formula "has a logical error"; GoSkills is a self-study challenge that uses Goal Seek to fit a 700,000 commission budget. Neither is tied to commission analysts or to hiring for these roles. | [JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test); [GoSkills](https://goskills.com/Resources/Excel-challenge-36) | 2026-12-23 |
| N-07 | NOTE, section 2, CGO line | Leidos has a chief growth officer who leads business growth | Correct | The Leidos leadership page, read directly today, gives the title Chief Growth Officer and says the role "leads business growth initiatives aimed at expanding the company's pipeline". | [Leidos leadership page](https://www.leidos.com/company/leadership/albanese) | 2026-12-23 |
| N-08 | NOTE, section 4, proposals row | "Writing proposals or pricing them: Can skip, 0 of 8 growth operations duties" | Wrong | G7 asks the analyst to "Assist in drafting, formatting, and tailoring non-technical proposal sections", such as executive summaries and past performance narratives, and to manage the proposal content library. That is 1 of 8. The Can skip tag for Leidos still holds, because the Leidos posting lists no proposal work. | [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz) | 2026-12-23 |
| N-09 | NOTE, section 2, G5 and G6 entries, and the other growth rows (CRM 5 of 8, capture governance 4 of 8, color teams 2 of 8, awards with Finance 2 of 8, AI 2 of 8, take-home 0 of 8) | As written | Correct | G5 (read today, closed) has sam.gov, FPDS, eBuy, GSA and GovWin research, Gate Reviews and Win Plan activities. G6 (read today, live) matches its entry. The rows agree with every posting that still opens. | [G5 posting](https://www.wayup.com/i-Information-Technology-and-Services-j-Business-Capture-Analyst-Intern-Leidos-927165836982557/); [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst) | 2026-12-23 |
| N-10 | NOTE, section 2, G2, G3, G4 and G8 entries, and L1 to L4 | Facts from search summaries and Glassdoor | Cannot verify | G2 returns HTTP 410; G3's link opens the Leidos careers home page; G4 (The Muse) returns HTTP 403; G8 (Himalayas) returns HTTP 404; L1 to L4 are Glassdoor pages, not opened by rule. | [G2](https://jobs.jobg8.com/job/business-development-operations-analyst-in-cabin-john-maryland-4658-2740761259AB); [G3](https://careers.leidos.com/jobs/17519151-business-development-operations-analyst); [G4](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21); [G8](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity) | 2026-12-23 |
| C-01 | CARDS, forecast-category | Pipeline, Best Case, Commit, Closed or Omitted; Salesforce maps each stage to a category; stage is the step, category is confidence; with cumulative rollups Commit includes Closed | Correct | Salesforce Help: "The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed." Trailhead: "Each opportunity stage aligns to a forecast category, which indicates an opportunity's likelihood to close"; "The Commit category includes committed opportunities, plus any closed opportunities." | [Salesforce Help](https://help.salesforce.com/s/articleView?id=sales.forecasts3_customizing_forecasts_categories.htm&type=5); [Trailhead](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) | 2026-12-23 |
| C-02 | CARDS, pipeline-coverage | Open pipeline over remaining quota; $9.6M against a $2.4M gap is 4x; coverage counts dollars, unweighted; you need about 1 / win rate | Correct | HubSpot: "open pipeline divided by your revenue target for the period"; "The coverage you need comes from your win rate: 1 ÷ win rate"; its calculator "counts all open pipeline". At the start of a period the remaining quota is the whole target; partway through, the open part is the right base. 9.6 / 2.4 = 4.0. | [HubSpot](https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage) | 2026-12-23 |
| C-03 | CARDS, win-rate | Won over closed (won or lost); 25 of 100 is 25%; count and dollar rates differ; say which and over what period | Correct | Salesforce: "the percentage of qualified opportunities your team converts into closed-won deals during a given period", where the others were lost or dropped out. 25 / 100 = 25%. | [Salesforce win rate](https://www.salesforce.com/sales/win-rate/) | 2026-12-23 |
| C-04 | CARDS, ana-rpo | Contracted revenue not yet recognized; Cisco $31.5 billion at the end of fiscal 2022; deferred revenue is billed but not recognized, RPO adds unbilled value | Correct | Cisco Q4 FY2022: "$31.5 billion, up 2% in total, with 54% of this amount to be recognized as revenue over the next 12 months." Salesforce's definition (as quoted in search results): contracted revenue not yet recognized, including unearned revenue and unbilled amounts. The figure is dated in the card, so it is not out of date. | [Cisco release](https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx); [Deloitte DART, ASC 606 presentation](https://dart.deloitte.com/USDART/home/codification/revenue/asc606-10/roadmap-revenue-recognition/chapter-14-presentation?combine) | 2026-12-23 |
| C-05 | CARDS, survivorship-rule | The written rule that decides which record survives a merge and which field values it keeps | Correct | Oracle CDM: survivorship rules specify "criteria for selecting the record to be retained during a merge operation", in two types, Set Master Record and Set Attribute Value. | [Oracle](https://docs.oracle.com/en/cloud/saas/customer-data-management/faicd/define-survivorship-rules.html) | 2026-12-23 |
| C-06 | CARDS, matching-rule | Matching rule = how to compare; duplicate rule = what happens: block, or allow with an alert and an optional report; rules check records as created or edited; duplicate jobs (Performance and Unlimited) scan existing records | Correct | "A matching rule defines how duplicate records are identified"; "A duplicate rule defines what happens when a user views a record with duplicates or starts creating a duplicate record"; default actions are to alert and to report, and rules can Block; "You can configure a duplicate rule to perform an action when a record is created or edited"; duplicate jobs: "Available in: Performance and Unlimited Editions". | [Matching rules](https://help.salesforce.com/s/articleView?id=sales.matching_rule_map_of_reference.htm&type=5); [Duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&type=5); [Customize duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_create.htm&type=5); [Duplicate jobs](https://help.salesforce.com/s/articleView?id=sales.duplicate_jobs.htm&type=5) | 2026-12-23 |
| C-07 | CARDS, round-robin | In turn among eligible reps; weighted shares; weight 0.5 gets half as many; runs after owner, parent and territory rules | Correct | HubSpot: round robin will "assign records in a rotating, sequential order". LeanData (2026-04-20): weighted round robin assigns more leads to some reps; "a lead might first match to an account, then route based on territory ownership" and "fall back to a round robin pool if the account is unowned". 0.5 / 1 = half. | [HubSpot](https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows); [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/) | 2026-12-23 |
| C-08 | CARDS, account-hierarchy | Links between accounts through a Parent Account field | Correct (developer.salesforce.com, read in the browser) | Account object: ParentId, "ID of the parent object, if any", relationship name Parent, refers to Account. | [Account object](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html) | 2026-12-23 |
| C-09 | CARDS, upsert | Update if the key matches, insert if not; update needs the Id unless you upsert with updateOnly=true; safe to rerun if the External ID is unique | Correct (developer.salesforce.com, read in the browser) | REST API: if no match "a new record is created"; "To prevent a new record from being created, use the updateOnly parameter"; multiple matches return "a 300 error" and nothing is written; "The Unique attribute prevents the creation of duplicates." | [REST API upsert](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html) | 2026-12-23 |
| C-10 | CARDS, fill-rate, short, ex, vs | Shifts filled divided by shifts posted; 1,020 of 1,200 is 85% | Correct | 1,020 / 1,200 = 85%. Definitions in use differ: Indeedflex divides by shifts posted, GigSmart and Beeple by shifts requested, and some count shifts worked (search summary). The card's version is one of them. | [Indeedflex API docs](https://docs.indeedflex.com/api/reporting_api/shift_fulfilment/shift-fulfilment); [GigSmart](https://gigsmart.com/glossary/fill-rate) | 2026-12-23 |
| C-11 | CARDS, fill-rate, test | "Low fill after a win often leads to churn." | Cannot verify | No source opened supports "often leads to churn". | (none found) | 2026-12-23 |
| C-12 | CARDS, sandbox | Isolated copy; Developer copies only setup; Partial Copy and Full copy some or all records | Correct | "Sandboxes are isolated from your production org"; Developer and Developer Pro copy "configuration (metadata)"; Partial Copy adds "a sample of your production org's data as defined by a sandbox template"; Full is "a replica of your production org, including all data". | [Sandbox types](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5) | 2026-12-23 |
| C-13 | CARDS, live-change | A small change the interviewer asks you to make to your own take-home work during the walkthrough, while they watch | Correct | Clipboard's posting: a 30-minute session to "demo what you built, explain your decisions, and make a small live change to your system". A recruiter's guide describes the interviewer changing one fact mid-session. | [Clipboard posting](https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3) (saved copy `career-data/jds/058-2026-12-21_clipboard_sales-operations-analyst.md`); [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-14 | CARDS, golden-case | An input with a known right answer, rechecked after every change | Correct | The recruiter's guide (updated 2026-08-27) rewards running new rules "back over the thirty-four that routed correctly" to check they still land where they did. | [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-15 | CARDS, ab-test | Random split, one measure decided in advance, a control, enough cases | Correct | Optimizely: A/B testing compares two versions by "showing two variants of a page to users at random"; significance tells you if results are "just random chance"; define metrics and goals before launching. | [Optimizely](https://www.optimizely.com/optimization-glossary/ab-testing/) | 2026-12-23 |
| C-16 | CARDS, gtm-engineer | Builds systems that find, enrich, rank and reach customers, often with Clay, APIs and AI; at Clay also a customer-facing technical seller; interviews hands-on, often with a founder | Correct | GTM count note: enrichment 18, APIs 17, intent 16, Clay 14, scoring or routing 14 of 20 postings, AI in all 20; 7 of 8 loops hands-on, 6 of 8 with a founder. Clay's live posting "Sales Manager (GTME)" coaches "GTMEs who can balance technical depth and consultative selling" and owns "discovery methodologies, demo structures, and qualification criteria". | [GTM count note](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md); [Clay posting](https://jobs.ashbyhq.com/claylabs/0bfc4016-f5b2-4957-a305-ec5dd96d4fa4) | 2026-12-23 |
| C-17 | CARDS, enrichment-waterfall | One source after another, stopping at the first answer | Correct | Clay's guides: providers are queried in a fixed order and the lookup keeps the first result that meets the rules (search summary of Clay pages). | [Clay waterfall](https://www.clay.com/waterfall-enrichment) | 2026-12-23 |
| C-18 | CARDS, intent-signal | Pricing page visit, funding round or job posting as signs an account may buy now; fit versus intent | Correct | Clay's signals monitor "funding, job posts, job changes, news, and website visitor intent", including pricing-page visits (search summary of Clay docs). | [Clay signals](https://university.clay.com/docs/signals) | 2026-12-23 |
| C-19 | CARDS, lead-scoring | Points for fit (who they are) and intent (what they do); test on a held-out past period | Correct | HubSpot (updated 2026-11-16): fit scores use "demographic information through property values", engagement scores use "actions and interactions", built from points, for contacts and companies. HubSpot says "engagement" where the card says "intent"; the meaning in brackets matches. Holding back data before tuning is what the recruiter's guide rewards. | [HubSpot](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool); [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) | 2026-12-23 |
| C-20 | CARDS, spam-rate | Spam reports over email delivered to the inbox; Google asks below 0.3% and advises below 0.1%; Postmaster counts on inbox mail | Correct | Google: "Keep spam rates reported in Postmaster Tools below 0.3%" (all senders) and "below 0.10% and avoid ever reaching a spam rate of 0.30% or higher". Postmaster: "the percent of your messages that are delivered to engaged recipient's Inbox and then marked as spam by the recipient". | [Google sender guidelines](https://support.google.com/a/answer/81126); [Postmaster dashboards](https://support.google.com/mail/answer/14668346?hl=en) | 2026-12-23 |
| C-21 | CARDS, pwin | Estimated chance of winning a pursuit, used to weigh pipeline and decide to bid | Correct | Shipley: "an estimate of how likely an organization is to win a specific opportunity". | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| C-22 | CARDS, idiq | Limits on quantity and time, then task or delivery orders; the ceiling is a limit, not money | Correct | FAR 16.504(a): indefinite quantity "within stated limits" "during a fixed period"; orders are task or delivery orders; the Government must order at least the stated minimum, and that too comes through orders. | [FAR 16.504](https://www.acquisition.gov/far/16.504) | 2026-12-23 |
| C-23 | CARDS, capture-plan | "The capture plan says how: the customer, the competitors, the team and the price strategy." | Partly right | Same as T-17: Shipley names the customer, opportunity, competition, solution and positioning, and says the plan "sets out the win strategy". | [Shipley capture](https://www.shipleywins.com/blogs/cap-mgmt) | 2026-12-23 |
| C-24 | CARDS, gate-review | Go on or stop spending; a color team improves the bid, a gate decides | Correct | Shipley: gates "determine whether to advance an opportunity to the next phase or end pursuit"; color teams improve "quality and customer focus". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| C-25 | CARDS, color-team, short | Pink for compliance and the win strategy; Red for likely scoring | Correct | Shipley: Pink "verify compliance and execution of your win strategy"; Red "predict how your proposal will be scored". | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| C-26 | CARDS, color-team, test | "Companies may use other colors, or give a color a different job, so ask which colors they use." | Partly right | Same as T-29. | [Shipley color teams](https://www.shipleywins.com/blogs/color-team-reviews) | 2026-12-23 |
| C-27 | CARDS, sam-gov | Where agencies post opportunities and companies register | Partly right | Both parts are right, but since FPDS moved into SAM.gov, "All contract award data that was previously available in FPDS.gov is now available in SAM.gov". The card leaves that out, while the fpds card and the feddata topic say it. | [SAM.gov award data](https://sam.gov/fpds); [SAM.gov opportunities](https://sam.gov/content/opportunities); [SAM.gov registration](https://sam.gov/entity-registration) | 2026-12-23 |
| C-28 | CARDS, fpds | The record of awards and changes; FPDS.gov now sends you to SAM.gov | Correct | FAR 4.606 (modifications are reported); SAM.gov: FPDS.gov users "will be redirected to SAM.gov". | [SAM.gov award data](https://sam.gov/fpds); [FAR 4.606](https://www.acquisition.gov/far/4.606) | 2026-12-23 |
| C-29 | CARDS, usaspending | Public spending data incl. contracts and grants, searchable by agency and company; say ceiling or obligated, and the pull date | Correct | Same as T-42 and T-46. | [USAspending Data Sources (PDF)](https://www.usaspending.gov/data/data-sources-download.pdf) | 2026-12-23 |
| C-30 | CARDS, stage-conversion | Same group of deals; 80 of 200 is 40%; follow one cohort | Correct | Arithmetic: 80 / 200 = 40%. The cohort method is what the definition needs. | (node) | 2026-12-23 |
| C-31 | CARDS, sales-velocity | Deals x average deal x win rate / cycle days; 150 x $1,000 x 25% / 30 = $1,250 a day | Correct | Salesforce (2024-03-12): "(Opportunities x Deal Value x Win Rate) / Length of Sales Cycle", same example, $1,250 per day. Recomputed: 1,250. | [Salesforce blog](https://www.salesforce.com/blog/sales/sales-velocity/) | 2026-12-23 |
| C-32 | CARDS, weighted-pipeline | $100K at 75%, $50K at 90%, $200K at 10% weigh $140K against $350K | Correct | Recomputed: 75 + 45 + 20 = 140; 100 + 50 + 200 = 350. The test is method advice. | (node) | 2026-12-23 |
| C-33 | CARDS, forecast-error | Actual minus forecast; percentage on the actual; $2.0M forecast, $1.7M actual is minus $300K, minus 17.6%; MAPE averages absolute percentage errors | Correct | FPP3 5.8: error is the observed value minus its forecast; "The percentage error is given by p_t = 100 e_t / y_t"; "MAPE = mean(abs(p_t))". Recomputed: minus 0.3 / 1.7 = minus 17.65%. | [FPP3 5.8](https://otexts.com/fpp3/accuracy.html) | 2026-12-23 |
| C-34 | CARDS, lead-conversion | Into an account and a contact, and an opportunity unless the seller says not to; convert into the existing account | Correct | Salesforce Help: convert to a contact, relate it to "an existing account in Salesforce, or an account that you create", and "if the lead you're converting results in a deal that looks promising, create an opportunity record at the same time". Trailhead: "If you're converting a lead who works for an existing account, you select the existing account instead." | [Convert leads](https://help.salesforce.com/s/articleView?id=sales.leads_convert.htm&type=5); [Trailhead](https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning) | 2026-12-23 |
| C-35 | CARDS, validation-rule | Formula describes bad data; true stops the save with your message; can block an integration's load | Correct | Salesforce Help: the formula returns True or False, with "an error message to display to the user when the rule returns a value of True"; "Validation rules apply to new and updated records for an object, even if the fields referenced in the validation rule aren't included in a page layout or an API call"; verify rules against integrations. | [Validation rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5) | 2026-12-23 |
| C-36 | CARDS, required-field | Required on every save also applies to imports and the API; page layout only does not | Correct | A universally required field "must have a value whenever a record is saved within Salesforce, the Lightning Platform API" and automated processes; page layout requirements work at "the presentation level". | [Required fields](https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5) | 2026-12-23 |
| C-37 | CARDS, record-owner | User or queue; OwnerId; changing OwnerId through the API moves only that record | Correct (developer.salesforce.com, read in the browser) | "Updating this field via the API changes only the owner of that record. The change of ownership does not cascade to associated records as it does when you transfer record ownership in the Salesforce user interface." Cases and leads can be owned by a queue. | [Frequently occurring fields](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html) | 2026-12-23 |
| C-38 | CARDS, ramp-time | A 2026 survey of 158 companies found 6.2 months on average; count a new seller as a fraction in year one | Correct | Bridge Group (published 2026-06-22): "158 B2B companies", online survey Q1 to Q2 2026, ramp "6.2 mo", "Highest in study history". | [Bridge Group 2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics) | 2026-12-23 |
| C-39 | CARDS, quota-attainment | Closed over quota; $900,000 of $1,200,000 is 75%; in 2026, 48% of AEs reached quota | Correct | Bridge Group: "48%" "Reps at quota", down from 51% in 2024, in its 2026 AE study. Recomputed: 0.75. | [Bridge Group 2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics) | 2026-12-23 |
| C-40 | CARDS, territory | Accounts defined by rules such as region, industry or size, plus the sellers who work them | Correct | Salesforce: "Territories organize groups of accounts, leads, and the Salesforce users who work with them." LeanData lists region, industry and company size as territory rules. | [Sales Territories Concepts](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5); [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/) | 2026-12-23 |
| C-41 | CARDS, speed-to-lead | Leads go cold fast, so set a target in minutes | Correct | HBR (March 2011), "The Short Life of Online Sales Leads": "most companies are not responding nearly fast enough". The minutes target is advice. | [HBR](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) | 2026-12-23 |
| C-42 | CARDS, soql | No JOIN; a query starts from one object and follows relationships | Correct (developer.salesforce.com, read in the browser) | "Relationship queries are similar to SQL joins. However, you cannot perform arbitrary SQL joins. The relationship queries in SOQL must traverse a valid relationship path". | [SOQL relationship queries](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html) | 2026-12-23 |
| C-43 | CARDS, all see fields and ids | Every see target exists; no duplicate ids | Correct | All 2,037 cards in `site/data/t/` loaded; every salesops see target resolves; 40 unique salesops ids. | (script) | 2026-12-23 |

## (2) Fixes needed

Apply RB-1, RB-3, RB-9 and RB-10 together with the count note fixes RB-17 to RB-27, so that the guide and the note keep the same counts. RB-2 needs the new source line given in it. Every Current block below was checked with a script to occur exactly once in its file.

### RB-1 (T-06, Partly right): site/data/interview/revops-topics-1.js, topic govpipe, field why

Current:
```text
Pipeline reporting is named in 6 of 8 analyst postings for growth or business development operations, and it is the first duty in the Leidos posting. [[count leidos_job]]
```

Replacement:
```text
Pipeline reporting is named in 7 of 8 analyst postings for growth, business development or capture work, and it is the first duty in the Leidos posting. [[count leidos_job]]
```

### RB-2 (T-17, Partly right): site/data/interview/revops-topics-1.js, topic capture, table row Capture plan

Current:
```text
"How the company will win this one contract: the customer, the competitors, the team, the price strategy"
```

Replacement:
```text
"How the company will win this one contract: the customer, the competitors, the solution, the team, the price and the win strategy [[shipley_capture]]"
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
and PWin or competitor intelligence in 3 of 8. [[count]]
```

### RB-4 (T-24, Cannot verify): site/data/interview/revops-topics-1.js, topic capture, field checks

Current:
```text
Learn one common way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award. Companies name and split them differently, so ask how this one does.
```

Replacement:
```text
Learn the rough order of a federal pursuit: find the opportunity, qualify it, capture it, write and submit the proposal, then the award. Companies name and split the stages differently, so ask how this one does.
```

### RB-5 (T-29, Partly right): site/data/interview/revops-topics-1.js, topic colors, field what

Current:
```text
Companies may use other colors, or give a color a different job, so ask which ones this company uses.
```

Replacement:
```text
Shipley tells each company to define its own review points and to fit each review to the size and complexity of the bid, so ask which ones this company uses. [[shipley]]
```

### RB-6 (T-31, Partly right): site/data/interview/revops-topics-1.js, topic colors, table row Pink

Current:
```text
["Pink", "Whether the proposal complies with the request for proposal and carries out the win strategy"]
```

Replacement:
```text
["Pink", "Compliance, and how well the draft carries out the win strategy"]
```

### RB-7 (T-33, Partly right): site/data/interview/revops-topics-1.js, topic colors, field why

Current:
```text
Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions. [[count]]
```

Replacement:
```text
Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items. In the other, the analyst supports them with content reviews and coordinates input. [[count capture_job]]
```

### RB-8 (T-37, Partly right): site/data/interview/revops-topics-1.js, topic colors, field a

Current:
```text
I'd also ask early which colors this company uses, because companies may use the names differently.
```

Replacement:
```text
I'd also ask early which colors this company uses, because Shipley tells each company to set its own review points.
```

(The answer stays at 129 words.)

### RB-9 (T-44, Partly right): site/data/interview/revops-topics-1.js, topic feddata, field why

Current:
```text
Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns. [[count]]
```

Replacement:
```text
Federal market research is named in 4 of 8 growth operations postings, two of them for capture analysts, but not in the Leidos posting. [[count leidos_job]]
```

### RB-10 (T-51, Partly right): site/data/interview/revops-topics-1.js, topic update, field why

Current:
```text
Executive reporting is named in 2 of 8 growth operations postings
```

Replacement:
```text
Executive reporting is named in 3 of 8 growth operations postings
```

### RB-11 (T-57, Partly right): site/data/interview/revops-topics-1.js, topic leaveout, table row Commission math

Current:
```text
0 of 21 descriptions. It shows up only in tests for commission analysts [[count]]
```

Replacement:
```text
0 of 21 descriptions. It shows up only in Excel practice tests and exercises, not in any interview we read [[count]]
```

### RB-12 (T-65, Partly right): site/data/interview/revops-topics-1.js, topic leaveout, field s

Current:
```text
s: "count"
```

Replacement:
```text
s: "varicent count"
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
The capture plan says how: the customer, the competitors, the solution, the team, the price and the win strategy.
```

### RB-15 (C-26, Partly right): site/data/t/salesops.js, card color-team, field test

Current:
```text
"test": "Companies may use other colors, or give a color a different job, so ask which colors they use.",
```

Replacement:
```text
"test": "Shipley tells each company to define its own review points, so ask which colors this company uses and what each one checks.",
```

### RB-16 (C-27, Partly right): site/data/t/salesops.js, card sam-gov, field short

Current:
```text
"short": "The federal website where agencies post contract opportunities and where companies register to do business with the government.",
```

Replacement:
```text
"short": "The federal website where agencies post contract opportunities, where companies register to do business with the government, and, now that FPDS has moved into it, where the contract award data is searched.",
```

### RB-17 (N-01, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2, G7 entry

Current:
```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice: coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz), search summary).
```

Replacement:
```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice (read in full on 2026-12-23; the posting closed on 2026-12-15): coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission; maintain pipeline tracking with incumbent contract details and competitor intelligence; develop pipeline dashboards, win/loss analyses and quarterly business review (QBR) presentations; monitor federal procurement portals for RFIs, RFPs and recompetes and analyze agency budgets and spending trends, with GovWin IQ and SAM.gov named as tools; help draft non-technical proposal sections ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)).
```

### RB-18 (N-02, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, pipeline row

Current:
```text
| 6 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G8 |
```

Replacement:
```text
| 7 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G7, G8 |
```

### RB-19 (N-03, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, federal market research row

Current:
```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 3 of 8 | Research, opportunity briefs | Briefs backed by sources | G5, G6, G8 |
```

Replacement:
```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 4 of 8 | Research, opportunity briefs, agency budgets and spending trends | Briefs backed by sources | G5, G6, G7, G8 |
```

### RB-20 (N-04, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, PWin row

Current:
```text
| PWin and competitive assessment | 2 of 8 | PWin assessments; competitive intelligence | | G6, G8 |
```

Replacement:
```text
| PWin and competitive assessment | 3 of 8 | PWin assessments; competitive or competitor intelligence | | G6, G7, G8 |
```

### RB-21 (N-05, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 2 table, executive reporting row

Current:
```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 2 of 8 | Weekly "5-15" leadership updates at Leidos | Short and actionable | G1, G4 |
```

Replacement:
```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 3 of 8 | Weekly "5-15" leadership updates at Leidos; pipeline dashboards and QBR presentations (G7) | Short and actionable | G1, G4, G7 |
```

### RB-22 (N-06, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 1 table, commission row

Current:
```text
Found only in tests for commission analysts: tiered commissions in Excel with one tier's logic broken on purpose, or a goal-seek to fit a commission budget
```

Replacement:
```text
Found only in Excel practice material, not in any hiring process for these roles: a tiered commission question framed as an analyst's task, with one answer choice whose formula has a logical error (JobTestPrep), and a self-study challenge that uses Goal Seek to fit a commission budget (GoSkills)
```

### RB-23 (N-02, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, pipeline row

Current:
```text
| More important | 6 of 8 postings | First duty in the Leidos posting |
```

Replacement:
```text
| More important | 7 of 8 postings | First duty in the Leidos posting |
```

### RB-24 (N-04, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, capture words row

Current:
```text
4 of 8 (gates and Win Plan); 2 of 8 (PWin)
```

Replacement:
```text
4 of 8 (gates and Win Plan); 3 of 8 (PWin or competitor intelligence)
```

### RB-25 (N-05, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, weekly updates row

Current:
```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 2 of 8 | In the Leidos posting |
```

Replacement:
```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 3 of 8 | In the Leidos posting |
```

### RB-26 (N-03, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, federal market data row

Current:
```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 3 of 8 | |
```

Replacement:
```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 4 of 8 | Not in the Leidos posting |
```

### RB-27 (N-08, Wrong): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section 4 table, proposals row

Current:
```text
| Writing proposals or pricing them | Can skip | 0 of 8 growth operations duties | Capture managers and proposal teams do this |
```

Replacement:
```text
| Writing proposals or pricing them | Can skip | 1 of 8 growth operations postings (G7: help draft non-technical sections); not in the Leidos posting | Capture managers and proposal teams do this |
```

## (3) Counts

- Rows checked: 135 (66 topic rows T-01 to T-66, 12 source rows S-01 to S-12, 10 count note rows N-01 to N-10, 43 card rows C-01 to C-43, counting C-10 and C-11 as two rows of one card and C-25 and C-26 as two rows of one card). Several rows group claims that share one source, so the number of separate claims checked is larger, about 250.
- Rows per verdict: Correct 115; Partly right 16; Wrong 1; Outdated 0; Cannot verify 3. (Four of the Correct rows, C-08, C-09, C-37 and C-42, were read in the built-in browser after developer.salesforce.com refused the fetch tool; see the top of this file.)
- Fixes needed: 27 (RB-1 to RB-27): 12 in the guide, 1 source line to add in the sources file (inside RB-2), 4 in the term cards, and 11 in the count note.
- Tags: all six topic tags follow from the counts and the note's rule; none changes after the recount.
- Answers: all six model answers are between 128 and 148 words; RB-8 keeps the colors answer at 129 words. All tables have at most 3 columns, the same number of cells in every row, and no [[key]] in a heading.
- Links checked: 51 distinct pages. All 12 sources the six topics cite open, with correct titles, and back their claims. Links that failed: 5, all outside the guide's own sources, and all only cited by the count note: G2 jobg8 (HTTP 410), G3 Leidos listing (opens the careers home page), G4 The Muse (HTTP 403), G8 Himalayas (HTTP 404), and a GovConWire article I tried for the CGO (HTTP 403; the Leidos leadership page was used instead). developer.salesforce.com returned HTTP 403 to the fetch tool for 4 pages, which were then read in the built-in browser.

Comparison with the earlier verdict files: see the last part of the handback report; nothing in this file depends on them.
