# Fixes in the revops guide and the sales operations quiz files, from the question bank (2026-12-23)

This log covers the Shallow and Missing rows of the question bank scoring (`scoring_impl_gtm.md`, `scoring_forums.md`; research note 45 when it is written) whose place is in these files, and the follow-up chains for every More important topic in them:

- `site/data/interview/revops-topics-1.js` and `revops-topics-2.js` (topics-1, topics-2 below)
- `site/data/interview/revops-sources.js` (sources), `revops-practice.js` (practice), `revops-review.js` (review)
- `site/data/q/salesops.js`, `site/data/t/salesops.js`, and new items at the end of `site/data/q/excel.js`

How the work was done:

- Each edit was a small exact-text edit, made right after reading the same lines again. Another session (the second review) applied its fixes to the same files during this work; none of its wording was undone (section 3).
- Every new fact about an employer's process cites its source, with an honest title (for example "search summary"), and says when it rests on one report. No reported prompt was copied: the practice questions are original questions on the same themes. No take-home content, candidate or recruiter name, or link to a candidate's submission was added.
- Product facts cite the vendor's own pages: Clay University, Trailhead, Microsoft Support and Microsoft Learn, the SEC and Penn State Extension. Each page was opened on 2026-12-23.
- Every number was worked out again by a short script: 40 / 100 = 40% margin and 40 / 60 = 66.7% markup on a $100 deal that costs $60; at 10% off, the profit per deal falls from $40 to $30 (25% less), so it takes 40 / 30 = 1.333 times the deals; in the waterfall example, 100 rows = 50 + 20 + 10 found + 20 not found; a trigger with one query per record runs 200 queries in its first batch of 200, twice the limit of 100.

## 1. Changes

| Place | What changed | Rows it fixes | Sources |
|---|---|---|---|
| topics-1, loop, more (new item "Show your builds at the first step") | How to show evidence at Clipboard's application review: a link or a short write-up for each build, a screen video of a minute or two, one number each, the best build near the top of the resume, links wherever the form allows, nothing that belongs to an employer or a customer. | GT-46 | clip_job (Clipboard's posting, Aug 2026) |
| topics-1, loop, checks (new) | "If the recruiter names a spreadsheet test, read the topic The live spreadsheet test." | GT-20, GT-23, GT-29 (pointer) | none |
| topics-1, loop, next (now 3 rows) | New: "What do you think will be hardest for us in the next few years?" (Item 1A of the 10-K, the last earnings call, the main competitors; for a private company its blog, postings and competitors) and "Pick one. What could sales operations do about it?". "How long did the take-home take you?" moved to kinds. | GT-30 | qb4_g_sfops, qb4_sec_10k |
| topics-1, kinds, next (now 4) | New: "What did you leave out to finish in time?". "What would you do with another day?" gained a sentence on the close calls sent to review. | chain rule (kinds had 2) | none |
| topics-1, ownership, next (now 4) | New: "Was there another way to handle it?" and "And if the owner says to run it anyway?" | chain rule (had 2) | none |
| topics-1, aiwork, more (new item "An AI process, taken to market") | Two halves: the process (high volume and clear cost, who checks the output, a small pilot with one number) and the market (who buys, the message, the price, measuring use). | GT-14 | qb4_g_activecampaign |
| topics-1, aiwork, next (new row 3) | "And when the provider changes or retires the model?": call one fixed version, watch retirement dates, run the held-out cases on the new version, compare accuracy, cost and speed, move a small share first, keep the old version as a fallback. | GT-12 (the part in this file) | none (method) |
| topics-1, gtmloop, terms, see, what, table | what: in 8 printed loops none lists a mock discovery call or demo, but one review from February 2026 says Clay's own loop had one. Table: new row Mock discovery call ("0, but one review reports it at Clay"). see adds se#t-discovery. terms add gtm-motion, ideal-customer-profile, mock-discovery. | GT-6 (the text fix) | gtmcount, qb4_g_clay |
| topics-1, gtmloop, more (5 new items) | "Clay's own loop" (6 of 51 rows from Clay's loop, 4 rows ask about Clay itself); "Clay's take-home" (video walkthrough and live presentation, 40+ hours reported by people new to Clay, one reviewer got no feedback; build one small table first with Clay University open); "Clay asked by name elsewhere" (Improvado, Finout); "Designing a GTM motion" (ICP, buyer, trigger, channel and message, a test on 100 to 200 accounts, the deciding number); "The shape of a build in Clay". | GT-1, GT-5, GT-8, GT-9 | qb4_bank, qb4_g_clay, qb4_taro_clay, qb4_g_clay2, qb4_nora, qb4_g_improvado, qb4_g_finout, qb4_clay_sources |
| topics-1, gtmloop, checks (2 new), next (now 4), s | Checks: say the motion frame in two minutes; build a 20-company Clay table with a two-provider waterfall and one AI column. Next: "How well do you know Clay?" and "Without Clay, why should we take the risk?". s adds qb4_g_clay. | GT-1, GT-8, GT-9 | as above |
| topics-1, enrich, more (4 new items) | "How Clay works, in short" (rows from Clay's search, a CRM, a webhook or a CSV; columns as steps); "Waterfalls and credits in Clay" (stops at the first valid answer, credits only for the provider that matches, which holds for the Work Email waterfall and not for many other actions, corrected 2026-12-24, validation costs credits, Actions and Data Credits, own keys remove the Data Credit cost but not the Action); "AI research, and writing back" (Claygent; HubSpot lookup before create, update needs the HubSpot ID); "Limits to know" (50,000 rows per table on every plan, an import stops at the limit without an error). | GT-2, GT-8, GT-9 | qb4_clay_sources, qb4_clay_http, qb4_clay_waterfall, qb4_clay_email, qb4_clay_credits, qb4_claygent, qb4_clay_hubspot |
| topics-1, enrich, terms, checks, next (now 4) | terms add data-credits and claygent; 2 checks (Clay in three sentences; describe Clay to a buyer in a minute); next adds "Now it must run on 200,000 accounts" and "Some accounts match nothing". | GT-2; chain rule (had 2) | qb4_clay_sources |
| topics-1, gtmmeasure, next (now 3) | "Is outbound worth what it costs us?" and "A sequence books meetings, but few turn into deals. Keep it?" | chain rule (had 1) | none |
| topics-1, govpipe, next (now 3) | "Finance's award total for last month is $4 million below the CRM's. Where do you start?" | chain rule (had 2) | none |
| topics-1, capture, next (now 3) | "Average PWin of 60%, and we won 30%" and "A capture lead won't lower a PWin." | chain rule (had 1) | none |
| topics-1, update, terms, more, next (now 3) | more: a dashboard task in a sandbox, report types, one source report per dashboard part. next: "Could that linked page be a CRM dashboard?" (deals by stage and close month, filtered by owner, each chart fed by one report) and "Each manager should see only their own team" (running user, dynamic dashboard). terms add dynamic-dashboard. | GT-42 | qb4_hs_community, qb4_th_reports |
| topics-1, leaveout, and the group title "end" | Title "What to keep short, and what you can leave out". imp Can skip to Less important. what rewritten. Table head Subject, Tag, Why, with a tag on each row. why rewritten with counts. | tag rule; PX-62 | count, qb4_bank, gtmcount, qb4_prepfully, leidos_job, capture_job |
| topics-2, funnel, next (now 3) | "The stages were renamed in March. How do you compare this year with last?" | chain rule (had 2) | none |
| topics-2, winrate, next (now 3) | "Next quarter it drops to 40%. Where do you look?" and "It's all in one region. What now?" | chain rule (had 1) | none |
| topics-2, dupes, next (now 3) | "What would you watch after the new duplicate rule goes live?" | chain rule (had 2) | none |
| topics-2, hygiene, next (now 3) | "Which fields would you remove?" and "How would you know the sellers use it more?" | chain rule (had 1) | none |
| topics-2, bulk, more (new item "Limits per transaction"), next (new first row), see, terms | Governor limits: triggers get records in batches of 200; Apex may run 100 SOQL queries and 150 DML calls per transaction when it runs right away. Next: "Your automation works on one record and fails when 5,000 are loaded. Why?". see adds se#t-sfdc. terms: sf-external-id instead of external-id. | PX-62; chain rule (had 2) | qb4_th_bulk, qb4_prepfully |
| topics-2, objects, terms | sf-external-id instead of external-id. The card external-id is the AWS meaning ("External ID for access"), so both topics showed the wrong card. | found while checking | none |
| topics-2, bottleneck, terms, more (3 new items), next (now 3) | "Weighing points of view" (Okta, one report, Dec 2024, senior title); "A case on an operating model" (Rippling, one report, about 2024, with the term explained); "Margin on a deal" (Salesforce Tokyo, Mar 2024; the worked numbers above). Next: "The sales leader disagrees and wants the focus on large hospitals." terms add operating-model and gross-margin. | GT-31, IM-47, GT-27; chain rule (had 2) | qb4_g_okta, qb4_g_rippling_ops, qb4_g_sftokyo, qb4_psu_markup |
| topics-2, sqlops, more (new item "Rating yourself"), next (new, 3 rows) | Rating: an honest level, one real example, then offer to write a query; Excel comes up more (3 of 51). Next: "How would you rate your SQL?", "Write one now: the latest stage of each deal" (ROW_NUMBER), "Two changes have the same time. Which one wins?" (a tie-breaker, because the order is not unique). | GT-34; chain rule (had none) | qb4_bank, qb4_g_hubspot, qb4_ms_rownumber |
| topics-2, new topic sheettest, "The live spreadsheet test" (group case, More important) | The round: five reported tests in a table, what to ask before it starts, how to talk, splitting text, rewriting dates, conditional formatting, MINIFS and MAXIFS, what a macro is, checking every number; 4 breaks, 4 checks, 3 next rows, a sample answer of 171 words. It names the study guide sections Excel and Excel and SQL analysis by title and sees bi#t-live. | IM-56, IM-57, GT-20, GT-23, GT-29 | qb4_bank, qb4_g_figment, qb4_g_signifyd, qb4_g_sfops, qb4_g_enforce, qb4_g_spglobal, qb4_ms_textsplit, qb4_ms_ttc, qb4_ms_text, qb4_ms_cf, qb4_ms_refs, qb4_ms_maxifs, qb4_ms_minifs, qb4_ms_macro, qb4_ms_formats |
| practice, P13 "What is OTE?" | imp skip to less | tag rule | count, qb4_bank (section 2) |
| practice, P23 (one facility 7 times) | imp skip to less | tag rule; PX-62 | section 2 |
| practice, 6 new items at the end (P44 to P49) | Margin and markup (easy, less); a 10% discount (medium, less); Clay in three sentences (medium, more); waterfall credits on 100 rows (medium, less); a dashboard for each manager (medium, less); a trigger with one query per record (hard, less). | GT-27, GT-2, GT-42, PX-62 | facts as in the topics |
| review, idea 16 | Kept the second review's wording and added that one review says Clay's own loop had a mock discovery call, so prepare one if the job faces customers. | GT-6 | qb4_g_clay |
| review, idea 19 | Title "Keep commission math short", imp skip to less, the bank count and the no-proof rule added. | tag rule | count, qb4_bank |
| review, 2 new ideas at the end | "Excel shows up more than SQL" (more) and "Know how Clay works before a GTM engineer loop" (more). | GT-20, GT-23, GT-29, GT-34; GT-2, GT-5, GT-8, GT-9 | qb4_bank, qb4_clay_waterfall, qb4_clay_credits, qb4_clay_sources |
| sources | A QB variable and 40 new keys starting with qb4_: 21 product pages (Clay, Trailhead, Microsoft, SEC, Penn State), 16 candidate reports and our bank, 3 prep or vendor pages. All are used. | none | each page opened on 2026-12-23 |
| q/salesops.js, so-11 | analyst skip to less | tag rule; PX-62 | section 2 |
| q/salesops.js, so-43, e | Added: the count is of printed steps only, and one Glassdoor review from February 2026 says Clay's own loop had a mock discovery call. | GT-6 | as before |
| q/salesops.js, so-44 to so-50 (new) | so-44 waterfall credits; so-45 your own API key in Clay; so-46 margin and markup; so-47 the 10% discount; so-48 triggers in batches of 200 and the query limit; so-49 dynamic dashboard; so-50 Item 1A of the 10-K. Roles analyst and solutions. | GT-2, GT-8, GT-9, GT-27, PX-62, GT-42, GT-30 | one vendor page per item |
| t/salesops.js, 8 new terms (all local to salesops) | gtm-motion, ideal-customer-profile, data-credits, claygent, operating-model, gross-margin ("margin and markup"), dynamic-dashboard, sf-external-id. gross-margin matches "margin on a deal", not "markup", which the hiring card bill-rate already matches. | GT-1, GT-2, IM-47, GT-27, GT-42 | as in the topics |
| q/excel.js, ops-ex-01 to ops-ex-06 (new, at the end) | TEXTSPLIT with ", "; TEXT with "yyyy-mm-dd"; conditional formatting with `=$C2<TODAY()`; MAXIFS; a macro recorded on a range; Text to Columns on "First Last" names. Roles analyst and solutions. No existing item or the section ana-excel was changed. | IM-56, IM-57 | one Microsoft Support page per item |

## 2. Tag changes, with the evidence

The owner's rule: Can skip needs evidence that interviews do not test an item. No report is not evidence. The bank note says the same in its section "Evidence of what is not tested".

| Item | Change | Evidence | The second review's row, and why this log differs |
|---|---|---|---|
| revops#t-leaveout (topic) | Can skip to Less important | Four of its six rows rest only on absence: 0 of 21 process descriptions (count) and 0 of 51 GTM and operations rows in the bank. The other two keep Can skip on posting evidence. | No RD row changes this topic's tag. RB-9 and RB-10 changed its commission row and its s; both are kept. |
| leaveout row Commission math | Less important | 0 of 21 descriptions, only in general Excel practice material; 0 of 51 bank rows ask about commission math or OTE (a regex hit on "potential" in GT-2 was checked and is not one). | Kept RB-9's wording and added the bank count. |
| leaveout row Clay, LeanData, Gong, Clari and Tableau, for sales operations | Less important | 0 of 3 postings and 0 of 21 descriptions; in the bank, Gong appears only as an employer, and Clay is asked about only in GTM engineer loops (4 of 51 rows), where the topic Enrichment, signals, scoring and routing is More important. | none |
| leaveout row Salesforce limits and product trivia | Less important | 0 of 51 bank rows ask product limits. But PX-62 (a prep site's list for Salesforce solutions architects, Aug 2026, weight 0.5) asks how you work within governor limits, and the bank notes that Clipboard's listings ask for Salesforce admin or development work, which a take-home may test. | none |
| leaveout row A take-home for Leidos | Less important | 0 of 4 reports and 0 of 8 postings; the 3 Leidos bank rows (GT-36 to GT-38) are behavioral. Absence only. | none |
| leaveout rows Writing or pricing proposals; The security clearance process | stay Can skip | Positive evidence: the Leidos posting does not list proposal work, and a capture analyst posting names Pricing and Proposals as other teams; the Leidos growth operations posting needs no clearance. | none |
| practice P13, "What is OTE?" | skip to less | As the commission row. | T-OKP judged skip Correct, from the count note's line "commission (OTE) Can skip". That line rests on 0 of 21, absence only, so the owner's rule is the stronger evidence; the caller's brief also asks for this change. |
| practice P23, merges for 7 copies | skip to less | 0 of 51 rows ask merge limits, but PX-62 asks about Salesforce limits, and the merge limit decides the number of merges in a duplicate cleanup, which the CRM data case uses. | RD-15 set less to skip, citing the count note (Salesforce product trivia Can skip, 0 of 21) and so-11's tag. Its reason is absence only. This log sets it back to less with the reason above. |
| q/salesops.js so-11, the Salesforce merge limit | analyst skip to less | As P23. | T-OKQ judged skip Correct from the same count note. Absence only; the caller's brief names this change (PX-62). |
| review idea 19, commission math | skip to less | As the commission row. | RA-21 and RX-1 wording kept. |
| New: revops#t-sheettest | More important | Excel in 3 of 51 counted rows (GT-20 a live test, GT-23, GT-29), more than SQL (1, GT-34); two Excel tests for implementation analysts with task lists (IM-56, IM-57). Each rests on one search summary. | none |
| New quiz and practice items | so-44 and so-45: solutions more, analyst less (Clay is asked by name in 4 of 51 rows, all GTM engineer loops, and Adaption's posting asks for Clay enrichment; no sales operations posting names Clay). so-46 to so-50: less (one report or one vendor list each). ops-ex-01 to 04: analyst more, solutions less (IM-56 and IM-57 task lists; GTM engineer rows ask about builds, not Excel). ops-ex-05 and 06: less. Practice: Clay in three sentences more (GT-2), the rest less. | as left | none |

## 3. Overlap with the second review

- RA-19 (idea 16), RA-21 and RX-1 (idea 19), RB-9 (leaveout commission row) and RB-10 (leaveout s) were applied before these edits. Their wording was kept and added to, so their Current texts no longer occur, but their changes are in.
- RB-8 (update why), RC-20 to RC-23 (bottleneck why, sqlops table row 4 and why), RA-5 and RA-6 (kinds) and RA-11 to RA-13 (gtmloop) were not touched.
- RX1-1 (enrich why, the recount of 30 postings) was applied by the second review after these edits to enrich. It changes only the why line; no overlap.
- Tag disagreements, with both reasons in section 2: so-11 (T-OKQ), P13 (T-OKP), P23 (RD-15).

## 4. Subject assignments the caller needs

`subjects.js` was not edited. Subject `salesops` (Pipeline and forecast numbers) takes `rest: 'salesops'`, so any new salesops quiz item or term not named elsewhere lands there. After the changes, run `node tools/subject-picks.js`, then `node check-data.js`.

| Item | Subject | Field |
|---|---|---|
| revops#sheettest (new topic) | excel | read, after oa#excel. It could also go in ops-case as also. check-data reports it until then. |
| so-44, so-45 | gtm-build | q |
| so-46, so-47 | ops-case | q |
| so-48, so-49 | crm-data | q (so-49 could go in growth-ops, beside the topic The weekly leadership update) |
| so-50 | why | q (or rounds-revops) |
| ops-ex-01 to ops-ex-06 | excel | none needed: `all: 'excel analysis'` takes them |
| terms gtm-motion, ideal-customer-profile, data-credits, claygent | gtm-build | term |
| terms operating-model, gross-margin | ops-case | term |
| term dynamic-dashboard | growth-ops | term |
| term sf-external-id | crm-data | term |

The title of revops#t-leaveout changed, so `picks.js` is stale until `subject-picks.js` runs again.

## 5. Gaps left, and notes for other owners

- `guide/analyst.js`, section ana-excel: its button says "Quiz me on Excel (16 questions)". The quiz topic excel now has 6 more items. The data and AI session owns that file.
- `guide/posting-skills.js`, psk-tools: the Clay text it can link to is in the topic Enrichment, signals, scoring and routing (revops#t-enrich), items "How Clay works, in short" and "Waterfalls and credits in Clay", and in the topic GTM engineer rounds: founder, build, debrief, trial (revops#t-gtmloop).
- GT-30 also fits the solutions guide's topic Why this job, why us, why now (se#t-why), which the SE session owns. GT-12 is covered here only in aiwork; design#t-aieval belongs to the design session.
- IM-47: the term and a frame are in bottleneck. A fuller operating model case for implementation jobs belongs in se#t-impl or se#t-delivery.
- IM-74 (rating yourself on APIs) is not in these files; the same frame as sqlops "Rating yourself" would fit se#t-integration.
- GT-42 is answered for Salesforce. HubSpot dashboards are not described.
- se#t-sfdc now exists and is linked from bulk; it belongs to no subject yet (SE session).
- The verification notes in `research_notes/Solutions and GTM prep verification/` count 0 mock discovery calls in 8 printed loops. That count is still true of printed steps, so they were not changed. No private version of this guide exists on this computer.

## 6. Checks run

- `node check-data.js` at the end: 23 problems, none in these files except "revops#sheettest belongs to no subject" (section 4). The rest are in other sessions' files (coding sources, data/guide/changes.js, design and se topics without a subject).
- A script loaded the five revops files: every More important topic has at least 3 next rows; the longest next answer has 52 words; model answers run from 120 to 171 words; practice has 49 items (24 more, 25 less, 0 skip); all 40 qb4_ sources are cited.
- The guide page was opened from the local server (no answers given), and the new topic, tables and term cards render.
