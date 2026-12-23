# Fixes applied to the revops guide, second review (2026-12-23)

This log covers the four files of the sales, revenue and GTM operations interview guide that this step owns:

- `site/data/interview/revops-sources.js` (short name below: sources.js)
- `site/data/interview/revops-review.js` (review.js)
- `site/data/interview/revops-topics-1.js` (topics-1.js)
- `site/data/interview/revops-topics-2.js` (topics-2.js)

The fixes come from three notes in this folder: `revops_rounds_gtm_check.md` (RA), `revops_growth_and_terms_check.md` (RB and RX) and `revops_pipeline_crm_check.md` (RC). Two more came from `sheets_and_note36_check.md` (RG-29 and RG-32), sent by the coordinator during the work. The rule for the duplicates topic comes from RD-3 in `revops_questions_check.md`.

How the fixes were applied:

- Each fix's Current and Replacement text was copied from its note by a script, not retyped.
- Each edit was made by a short node script. Right before the edit it read the file again, and it wrote only if the Current text occurred exactly once and the new file still compiled. Every edit found its Current text exactly once, except the two marked adapted below, whose text another session had changed earlier.
- Order: the RA fixes, then RB-1 to RB-10, then RX-1, then the RC fixes, then RG-29 and RG-32, then the copies of the same wording. Where a fix adds a source line, the line went in before the text that cites it: RB-2's line before its table cell, RC-6 before RC-5, RC-10 before RC-8. RG-29 came after RB-6, as asked.
- No file in `research_notes/Solutions and GTM prep verification/` was opened for editing, and no git command that writes was run. Other sessions' hooks committed these edits as they went (commits 82549e1 to f6718b1).
- No facts were re-judged. The only web pages opened were the five new links the fixes add (see the check results).

## 1. Fixes

Items in a list (more, breaks, checks) are counted from 1, as in the rounds note. The pipeline note counts them from 0, so its forecast.more.1 is item 2 here.

| Fix ID | File and place | Result | Note |
|---|---|---|---|
| RA-1 | topics-1.js, loop, table, row Hiring manager, column How often | applied | Now "3 of 21, and 30 minutes at Clipboard", citing count and clip_job. |
| RA-2 | topics-1.js, loop, table, row Panel or senior leader | applied | "A panel or onsite in 4 of 21". |
| RA-3 | topics-1.js, loop, more, item 3 (Leidos) | applied | Panels in three of the four reports, as the conflict rule asks. |
| RA-4 | topics-1.js, loop, model answer | applied | "Yes, a few." The answer goes from 133 to 134 words. |
| RA-5 | topics-1.js, kinds, table, row What they grade | applied | The row is now called What they look for, and each cell says where the advice comes from. |
| RA-6 | topics-1.js, kinds, more, item 2 | applied | Adds the two planted items that were missing. |
| RA-7 | topics-1.js, walkthrough, more, item 3, last sentence | applied | |
| RA-8 | topics-1.js, aiwork, what, first sentence | applied | "All three postings we read in full". |
| RA-9 | topics-1.js, aiwork, why | applied | Names Clipboard, Kin and Leidos. |
| RA-10 | topics-1.js, aiwork, more, item 1 | applied | |
| RA-11 | topics-1.js, gtmloop, table, row Live build | applied | Cites bluejay_job, folsom_job and secfix_job, which all exist. The row keeps 3 cells. |
| RA-12 | topics-1.js, gtmloop, why | applied | "6 of 8 include a founder or the CEO". |
| RA-13 | topics-1.js, gtmloop, more, item 1, last sentence | applied | |
| RA-14 | topics-1.js, gtmmeasure, table, row Spam rate | applied | |
| RA-15 | review.js, method table, row Panel at a government contractor | applied | "a panel of two or more people". |
| RA-16 | review.js, idea 6 | applied | See conflict 1. |
| RA-17 | review.js, idea 7 | applied | See conflict 2. |
| RA-18 | review.js, idea 11, first sentence | applied | |
| RA-19 | review.js, idea 16 | applied | "6 of 8 include a founder or the CEO". |
| RA-20 | review.js, idea 18, imp and d | applied | Tag less to more. Adds capture_job, which exists. |
| RA-21 | review.js, idea 19, first sentence | applied | See conflict 5. |
| RA-22 | sources.js, gmail_rules, u | applied | The new address opens (see section 4). |
| RA-23 | sources.js, fpp, u | applied | The new address opens (see section 4). |
| RA-24 to RA-30 | count notes in the verification folder | count note | Skipped, as asked. 7 fixes. |
| RB-1 | topics-1.js, govpipe, why | applied | "7 of 8 growth operations postings". |
| RB-2 | topics-1.js, capture, table, row Capture plan; and sources.js, a new line after the shipley line | applied | The shipley_capture line went in first, then the cell that cites it. The key was not defined before. |
| RB-3 | topics-1.js, capture, why | applied | "PWin or competitive intelligence in 3 of 8". |
| RB-4 | topics-1.js, capture, checks | applied | "one simple way". |
| RB-5 | topics-1.js, colors, table, row Pink | applied | |
| RB-6 | topics-1.js, colors, why | applied | Adds capture_job, which exists. |
| RB-7 | topics-1.js, feddata, why | applied | Adds leidos_job, which exists. |
| RB-8 | topics-1.js, update, why | applied | "3 of 8". |
| RB-9 | topics-1.js, leaveout, table, row Commission math | applied | See conflict 5. |
| RB-10 | topics-1.js, leaveout, s | applied | Now "varicent count". |
| RB-11 to RB-15 | `site/data/t/salesops.js`, term cards | other fixer | Not touched. 5 fixes. |
| RB-16 to RB-29 | count note in the verification folder | count note | Skipped, as asked. 14 fixes. |
| RX-1 | review.js, idea 19 | already done | It targets the same sentence as RA-21, which changed it first. The point (general Excel practice material, not tests for commission analysts) is in place, so it was applied once, with RA-21's wording. Its Current text no longer occurs. |
| RX-2 to RX-6 | `research/36-solutions-gtm-verification-2026-12-23.md` | other fixer | For a later step. Not touched. 5 fixes. |
| RC-1 | topics-2.js, winrate, what | applied | Then one citation was added under the win rate rule. See the row Conflict: win rate and conflict 1. |
| RC-2 | topics-2.js, coverage, what | applied | See conflict 2. |
| RC-3 | topics-2.js, coverage, table, row Coverage, column Formula | applied | See conflict 2. The example (3.5x) is unchanged. |
| RC-4 | topics-2.js, forecast, more, item 2 | applied | |
| RC-5 | topics-2.js, forecast, more, item 5 | adapted | Another session had added a date (commit 41acd8d), so the Current text no longer occurred. The fix was applied to the text as it read, keeping the date. Old: `**Names changed.** As of December 2026, Salesforce calls the feature Salesforce Forecasting. Older material says Collaborative Forecasts, so know both names. [[sf_map]]` New: `**Names changed.** As of December 2026, Salesforce Help calls the feature Salesforce Forecasting and says some places still call it Collaborative Forecasts. Some Help pages say Pipeline Forecasts, so know all three names. [[sf_forecasting sf_map]]` Applied after RC-6. |
| RC-6 | sources.js, a new sf_forecasting line after the sf_map line | applied | Applied before RC-5. The key was not defined before. |
| RC-7 | topics-2.js, dupes, table, row Salesforce matching rule | applied | Adds sf_duprules, which exists. |
| RC-8 | topics-2.js, dupes, table, row Salesforce merge | applied | Applied after RC-10. |
| RC-9 | topics-2.js, dupes, breaks, item 3 | applied | |
| RC-10 | sources.js, a new sf_mergeui line after the sf_merge line | applied | Applied before RC-8. The key was not defined before. |
| RC-11 | topics-2.js, hygiene, table, row Impossible value | applied | |
| RC-12 | topics-2.js, hygiene, table, row No owner, or an owner who left | applied | Adds sf_assign, which exists. |
| RC-13 | topics-2.js, hygiene, more, item 2 | applied | |
| RC-14 | topics-2.js, bulk, table, row Rehearse | applied | |
| RC-15 | topics-2.js, capacity, more, item 3 | applied | |
| RC-16 | topics-2.js, territory, what | adapted | Another session had changed "is now called" to "is called ... (as of December 2026)" (commit 4334d7b), so the Current text no longer occurred. The fix's intent, adding th_terr to the citation, was applied to the text as it read. Old: `In Salesforce the feature is called Sales Territories (as of December 2026), formerly Enterprise Territory Management. [[sf_terr]]` New: `In Salesforce the feature is called Sales Territories (as of December 2026), formerly Enterprise Territory Management. [[th_terr sf_terr]]` |
| RC-17 | topics-2.js, territory, table, row Region | applied | Removes th_terr from the cell. th_terr is still cited in territory what (RC-16) and in its s field. |
| RC-18 | sources.js, sf_terr, title | applied | Now "Salesforce Help: Sales Territories Concepts". |
| RC-19 | topics-2.js, routing, more, item 2 | applied | Removes revhero from the item. The routing table still cites revhero. |
| RC-20 | topics-2.js, bottleneck, why | applied | |
| RC-21 | topics-2.js, bottleneck, why | applied | |
| RC-22 | topics-2.js, sqlops, table, row 4, column Question | applied | "Accounts with no active owner". |
| RC-23 | topics-2.js, sqlops, why | applied | |
| same wording (RG-29) | topics-1.js, colors, why | applied | From the coordinator, after RB-6: "Who leads them differs by company." became "Neither posting says who leads them." The sheets note asks to change the site and research/36 together; the research/36 side is for the later step. T-34 in the growth note had kept the old sentence. |
| same wording (RG-32) | topics-2.js, winrate, why | applied | From the coordinator: "are named in 6 of 8 growth operations postings." became "are named in 7 of 8 growth operations postings.", the same pipeline count that RB-1 raises. No other copy of this pipeline count is in the four files. V-12 in the pipeline note had marked 6 of 8 correct against the count note's old line, which RB-17 and RB-22 raise to 7. The research/36 side is for the later step. |
| Conflict: win rate (RC-1 and RA-16) | topics-2.js, winrate, what | adapted | Added a HubSpot citation under the rule, so that the topic and idea 6 cite the same source for it. Old: `the share of decided deals that were won: won divided by won plus lost. Leave open deals out, and say whether you count deals or dollars.` New: `the share of decided deals that were won: won divided by won plus lost. [[hs_coverage]] Leave open deals out, and say whether you count deals or dollars.` |
| Same wording: win rate (step 4a) | topics-1.js, govpipe, table, row Win rate | applied | Old: `["Win rate", "Won divided by decided (won plus lost)", "By count or by value? Are cancelled pursuits left out?"]` New: `["Win rate", "Won divided by decided (won plus lost)", "Only decided bids, or pending ones too? By count or by value? Are cancelled pursuits left out?"]` See section 3. |
| Same wording: merge map (step 4b, RD-3) | topics-2.js, dupes, more, item 3 | applied | Old: `**Keep a map of what was merged into what.** In Salesforce, a merged-away record keeps the ID of the survivor in MasterRecordId. Use it to repoint counts and other systems. [[sf_account]]` New: the same text, then `If a survivor was itself merged away later, follow its MasterRecordId too, until you reach a record that still exists. Merged-away records stay in the Recycle Bin for up to 15 days, so build the map soon after the merge, with a query that includes deleted records, such as queryAll. [[sf_merge]]` See section 3. |

## 2. Conflicts settled

1. **Win rate (RA-16 and RC-1).** Both were applied as written. RA-16 cites HubSpot for the rule (won divided by won plus lost, from the same stage as the pipeline). RC-1 left the rule under the Salesforce citation only, which now backs the sentence on Salesforce's other base. To keep the guide's rule cited to HubSpot and make the two texts agree, [[hs_coverage]] was added right after "won divided by won plus lost." in the winrate topic. Both texts now say the same three things:
   - The rule is won divided by won plus lost, cited to HubSpot.
   - Salesforce's page divides won deals by all qualified opportunities in a period.
   - So say or ask which base is used.

   The idea also has RA-16's example: 12 / 29 = 41.4% if the 6 open deals were in the base. The topic's table already gives 12 / 23 = 52.2% with the open 6 left out. sf_winrate stays cited in both, for the Salesforce sentence.
2. **Coverage (RA-17, RC-2 and RC-3).** All three were applied as written, because they already agree:
   - All three give HubSpot's definition as open pipeline divided by the target for the period. RA-17 adds "usually a quarter, as HubSpot defines it"; RC-2 says "the revenue target for the period".
   - Target minus what is already closed is the version for partway through the period. RA-17 gives it as advice after the citation. RC-2 gives it as an option ("you can divide by the part of the target that is still open instead, so say which one you use"), not as HubSpot's definition. RC-3's table formula is that version, and it adds that at the start of the period it is the whole target.
   - The coverage you need is about 1 divided by the win rate, and the 3x rule of thumb fits a win rate of about 33%. The coverage topic's own note that HubSpot's page gives no fixed rule is unchanged.
3. **Founders (RA-12 and RA-19).** Both now say 6 of 8 include a founder or the CEO. The gtmloop table row already says "Founder or CEO", 6. No text in the four files still says 6 of 8 founders. "Often led by a founder" in gtmloop what was rated correct (GL-1) and stays.
4. **Leidos panels (RA-3, RA-15 and RA-20).** All three now fit 3 of 4: RA-3 says three of the four reports describe panels, RA-15 says a panel of two or more people, and RA-20 says "mostly in panels". "Two to four" no longer occurs. The loop topic's what, "panels that ask about your past work", was rated correct (LP-1) and stays.
5. **Commission math (RA-21, RB-9 and RX-1).** RA-21 changed idea 19 and RB-9 the leaveout table, so both now point to general Excel practice material. RX-1 targets the same sentence as RA-21, so the point was applied once, and RX-1 is logged as already done. "Tests for commission analysts" no longer occurs in the four files.
6. **New source lines.** shipley_capture (RB-2), sf_forecasting (RC-6) and sf_mergeui (RC-10) were each added once, before the text that cites them. None of the three keys was defined before. No other fix adds a source line. The guide's sources go from 69 to 72.
7. **Unused sources.** No fix removed the last citation of a source, so no source line was removed. RC-17 took th_terr out of a table cell, but territory what (after RC-16) and its s field still cite it. RC-19 took revhero out of a routing item, but the routing table still cites it. `check-data.js` reports no unused revops source.
8. **Changes by other sessions.** After the pipeline note was written, another session added "as of December 2026" in three places in topics-2.js (commits 41acd8d and 4334d7b). Two of them were the Current texts of RC-5 and RC-16, which were adapted and keep the date. The third, the HubSpot row of the dupes table, is in no fix. After my last edit, another session added a `QB` variable for question bank links to sources.js (commit 6a2d2fb). It touches none of these fixes, and a script then confirmed that all 62 edits are still in place.

## 3. The same wording in other places

Fixed:

- **Step 4a, win rate in the govpipe table (topics-1.js, line 382).** The row already stated its base (won plus lost) and cites nothing, so it attributes no definition to anyone. In the spirit of RC-1 ("ask which way a company counts"), its column Ask before you count now starts with "Only decided bids, or pending ones too?". The govpipe model answer already names pending bids as a cause of different win rates.
- **Step 4b, the merge map in the dupes topic (topics-2.js, more, item 3).** Two sentences in RD-3's wording were added: follow the chain when a survivor was itself merged away later, and read the merged-away records within the 15 days they stay in the Recycle Bin, with a query that includes deleted records, such as queryAll. The item already cites sf_account (the Object Reference page for MasterRecordId). The new sentences cite sf_merge, the guide's Apex Developer Guide page on merging. RD-3 takes the 15 days from the Apex Developer Guide. The REST API guide that RD-3 cites for queryAll is not a source of this guide, and no source line was added for it. The practice question P40 in `revops-practice.js`, edited by the other fixer, already has RD-3's text, so the two now say the same.
- RG-29 and RG-32 (section 1), and RX-1 through RA-21.

Found and left as they are:

- topics-2.js, winrate breaks: "Dividing won by all deals, including the ones still open." and sqlops breaks: "Dividing by all deals, including the open ones." They state the guide's rule as a mistake to avoid and cite nothing; V-14 rated the winrate breaks correct.
- topics-2.js, sqlops table: "Count won and lost per segment with conditional sums; leave open deals out". It states its base and cites nothing. The title of idea 6, "Win rate leaves open deals out", is the guide's rule.
- topics-2.js, sqlops more, item 2: "map each to its survivor first". It makes no claim about MasterRecordId; the dupes item now carries the two limits.
- topics-1.js, capture table, row Gate review: "Prepares the materials and tracks the actions". It is about gate reviews, not color teams (T-18 rated it correct). `revops-practice.js` line 28 has the same words about a gate review.
- topics-1.js, kinds, more, item 2: "an activity date before the created date". This is the vendor's planted item, not a validation rule example.
- A search of the four files and `revops-practice.js` for the distinctive words of every replaced Current text found no other copy of: "in our sample", "3 of 3", "include a founder." without "or the CEO", "two to four", "questions about your resume", "What they grade", "change a fact halfway", "labeled data", "A live session", "rounds apply", "Spam reports divided", "delivered to the inbox", "famous", "tests for commission analysts", "analyst postings for growth or business development operations", "competitive assessment", "one common way", "complies with the request for proposal", "tracks the actions" for color teams, "capture analysts and interns", "Salesforce now calls", "know both names", "until a duplicate rule uses it" without duplicate jobs, "close date before the created date" as a rule example, "An assignment rule or a queue", "which hold a copy of the data", "as a cushion", "Advice from a sales strategy case", "required at Kin", "Accounts with no owner", "differs by company", the pipeline count "6 of 8", or the old Gmail and FPP addresses.

Outside the four files (not edited; for whoever owns them):

- `research/36-solutions-gtm-verification-2026-12-23.md`: RX-2 to RX-6, and the research/36 side of RG-29 and RG-32, for the later step.
- The rounds note lists the old gmail_rules address in `site/data/q/salesops.js`, and the old FPP address in `site/data/guide/pm.js`, `site/data/guide/dc-capacity.js` and `site/data/q/cost.js`. Both old addresses still redirect.

## 4. Check results

Before the first edit, `node check-data.js` from the repository root (saved in the scratchpad as `check_before.txt`):

- Exit code 1, 81 problems. None names a revops file: 79 are unused sources of the se guide, plus `data/guide/changes.js` not listed in files.js and `linux#kernel` in no subject.
- Note line: "interview guide revops: 27 topics, 27 model answers, 0 scenarios, 43 practice questions, 69 sources".

After the last edit (`check_after.txt`):

- Exit code 1, 60 problems. None names a revops file: 57 unused se sources, one unknown se source (qb2_glean2), and the same two lines as before. All the changes in the problem list are in the se guide, which another session is editing. The shared base counts and the subject count also grew, from other sessions' work.
- Note line: "interview guide revops: 27 topics, 27 model answers, 0 scenarios, 43 practice questions, 72 sources". The three new sources are the only change.

Other checks after the last edit:

- **vm load.** All five revops files load in order (sources, review, topics-1, topics-2, practice) with node's vm module in a context of `{ window: {} }`, and each compiles on its own.
- **Site rules, by script.** Every [[key]] and s key is defined. No table has more than 3 columns, every row has the same number of cells as its head, and no head has a [[key]]. No em dash or en dash in the four files. The model answers run from 120 to 165 words; loop's went from 133 to 134.
- **Render.** `node render.js revops` (the scratchpad script) printed "hits: 0" before (page length 267,176) and after (275,514).
- **New links.** The five links the fixes add were opened on 2026-12-23 with curl, and all gave HTTP 200:
  - support.google.com/mail/answer/81126 ("Email sender guidelines - Gmail Help")
  - otexts.com/fpp3/toolbox.html#sec-accuracy (the chapter "The forecaster's toolbox")
  - shipleywins.com/blogs/cap-mgmt ("What Does a Capture Manager Do? Role and Skills")
  - the two Salesforce Help pages for sf_forecasting and sf_mergeui. These draw their text by script, so curl sees only the page titled "Salesforce Help", as the reviewers found. Only the address was confirmed.

A final re-run a few minutes later (`check_final.txt`) gave 116 problems, 26 of them naming the revops guide. None comes from these fixes. All 26 come from the question bank session, which was adding to the same files at the time (commits 0ee09c2 to 290e75c, and an uncommitted change to topics-1.js):

- 22 new qb4_ sources in sources.js that nothing cites yet.
- 4 term ids added to gtmloop and enrich (gtm-motion, ideal-customer-profile, data-credits, claygent) that have no term card yet.

They were left for that session to finish. On the same run, a script confirmed that all 62 edits from this step are still in place, the five revops files still load, and `render.js revops` still prints "hits: 0" (page length 295,031).

## 5. Counts

These count fix IDs. Rows in the table that cover a range count once per ID.

- applied: 58. That is RA-1 to RA-23 (23), RB-1 to RB-10 (10), 21 of the 23 RC fixes, and 4 more edits: RG-29, RG-32, and the same wording in steps 4a and 4b.
- adapted: 3. RC-5 and RC-16, whose text another session had changed, and the win rate conflict edit to RC-1's text.
- already done: 1 (RX-1).
- held: 0.
- other fixer: 10 (RB-11 to RB-15 on the term cards; RX-2 to RX-6 in research/36, for a later step).
- count note: 21 (RA-24 to RA-30, RB-16 to RB-29).
- New source lines: 3 (shipley_capture, sf_forecasting, sf_mergeui). Source lines removed: 0.
