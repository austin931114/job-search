# Fixes applied to research note 36, and the count note corrections (2026-12-23)

This log records how the second review's fixes were applied to `research/36-solutions-gtm-verification-2026-12-23.md` (note 36), and what was written to [count_note_corrections.md](count_note_corrections.md) in this folder. A node script made each edit to note 36. Right before each edit it read the note again, and it wrote only if the Current text occurred exactly once and the Replacement was not there yet; it kept the cell count of any table row, checked that the file had not changed since the read, and checked the file after the write. Only note 36 and the two new files in this folder were changed. No git command that writes was run.

Steps 1 to 6 are those of the task: the sheets review (RG-23 to RG-46), the growth review (RX-2 to RX-6), the review of earlier fixes (RF-11 to RF-13), the Gmail link (RA-22), Kin (RC-23), and copies of corrected facts. "Later request" is the coordinator's message about the GTM engineer postings recount (RX1-5 and RX1-6). Line numbers are those of note 36 after all edits; no edit added or removed a line.

## 1. Fixes to note 36

| Fix ID | Line or place | Result | Note |
|---|---|---|---|
| RG-23 | Step 1: line 160 | applied | Row N-07 (Wrong). "27 topics in 7 groups" is now "27 topics in 8 groups". |
| RG-24 | Step 1: line 160 | applied | Row N-08 (Partly right). Adds that 3 Glassdoor pages refuse automated reads. |
| RG-25 | Step 1: line 171, topic table, gtmloop row | applied | Row N-11 (Wrong). "a founder" is now "a founder or the CEO". |
| RG-26 | Step 1: line 174, topic table, govpipe row | applied | Row N-12 (Partly right). Pipeline reporting: 6 of 8 is now 7 of 8 growth operations postings. |
| RG-27 | Step 1: line 175, topic table, capture row | applied | Row N-13 (Partly right). "PWin or a competitive assessment in 2 of 8" is now "PWin or competitive intelligence in 3 of 8". |
| RG-28 | Step 1: line 176, topic table, colors row | applied | Row N-14 (Partly right). The color teams sentence now says what the analyst does in each of the 2 postings. |
| RG-29 | Step 1: line 176, topic table, colors row | applied | Row N-15 (Cannot verify). "Who leads them differs by company." is now "Neither posting says who leads them." |
| RG-30 | Step 1: line 177, topic table, feddata row | applied | Row N-16 (Partly right). Federal market research: 3 of 8 is now 4 of 8, and not among the duties in the Leidos posting. |
| RG-31 | Step 1: line 178, topic table, update row | applied | Row N-17 (Partly right). Executive reporting: 2 of 8 is now 3 of 8. |
| RG-32 | Step 1: line 181, topic table, winrate row | applied | Row N-18 (Partly right). 6 of 8 is now 7 of 8 growth operations postings. |
| RG-33 | Step 1: line 192, topic table, sqlops row | applied | Row N-19 (Partly right). "required at Kin" is now "basic SQL is on Kin's list of what you'll bring". |
| RG-34 | Step 1: line 208, delivery row | applied | Row N-22 (Wrong). ProServe: some coding in 3 of 9, and 4 of the 9 say there was no LeetCode or no coding question. |
| RG-35 | Step 1: line 231 | applied | Row N-24 (Partly right). The old wording is now quoted in full. |
| RG-36 | Step 1: line 250, impl row | applied | Row N-26 (Partly right). "presenting it" is now "presenting a case, a topic or a demo". |
| RG-37 | Step 1: line 270 | applied | Row N-28 (Partly right). "0 of 7 integration reports" is now "0 of 7 integration employers". |
| RG-38 | Step 1: line 281 | applied | Row N-30 (Partly right). An automated online coding test at 3 of 10 named employers; the ElevenLabs order rests on a prep site. |
| RG-39 | Step 1: line 316, top 10, item 4 | applied | Row N-33 (Partly right). "all 4 Leidos reports describe a behavioral panel" is now "3 of 4 Leidos reports describe a panel with behavioral or resume questions". |
| RG-40 | Step 1: line 317, top 10, item 5 | applied | Row N-34 (Partly right). "often as the first call" is now the counts of first calls: 6 of 25, 4 of 22 and at least 3 of 8. |
| RG-41 | Step 1: line 321, top 10, item 9 | applied | Row N-35 (Partly right). 6 of 8 is now 7 of 8, for pipeline reviews or pipeline reporting. |
| RG-42 | Step 1: line 322, top 10, item 10 | applied | Row N-36 (Partly right). "required at Kin" is now "on Kin's list of what you'll bring (basic SQL)". RX1-6 later changed the GTM count earlier in the same sentence. |
| RG-43 | Step 1: line 332 | applied | Row N-37 (Partly right). "mostly from before 2024" is now "2 are from 2017 and 2018, and 2 have no date". |
| RG-44 | Step 1: line 114 | applied | Row N-38 (Cannot verify). so-16: its old link refused automated reads (HTTP 403) on 2026-12-23, so the redirect was not checked again. |
| RG-45 | Step 1: line 331 | applied | Row N-39 (Cannot verify). The same change as RG-44, for the so-16 link in "What is still open". |
| RG-46 | Step 1: line 329 | applied | Row L-05 (Cannot verify). Adds the 10 more links in note 36 that refused automated reads (HTTP 403) on 2026-12-23. |
| RX-2 | Step 2: line 174, topic table, govpipe row | already done | Same Current and Replacement texts as RG-26, applied in step 1; its heading says it is the same as RB-1. Applied once. |
| RX-3 | Step 2: line 175, topic table, capture row | already done | Same Current and Replacement texts as RG-27, applied in step 1; its heading says it is the same as RB-3. Applied once. |
| RX-4 | Step 2: line 176, topic table, colors row | already done | Same Current and Replacement texts as RG-28, applied in step 1; its heading says it is the same as RB-6. Applied once. |
| RX-5 | Step 2: line 177, topic table, feddata row | already done | Same Current and Replacement texts as RG-30, applied in step 1; its heading says it is the same as RB-7. Applied once. |
| RX-6 | Step 2: line 178, topic table, update row | already done | Same Current and Replacement texts as RG-31, applied in step 1; its heading says it is the same as RB-8. Applied once. |
| RF-11 | Step 3: line 63 | applied | Row B-18 (Partly right). Now gives what Amazon said in January 2026, that its technical assessments let candidates work with an AI assistant, instead of a start date for its online coding test. |
| RF-12 | Step 3: line 109 | applied | Row G-71 (Partly right). The closed Cisco posting names software licensing, building quotes and tracking orders, so "not quoting" is gone. |
| RF-13 | Step 3: line 100 | adapted | RF-13 was written for a Trailhead link (RF-5). RF-5 was held, and RD-7 changed so-17 to HubSpot, so the row now names HubSpot and says why. Exact texts in section 2. The HubSpot page opened on 2026-12-23 (HTTP 200). |
| RA-22 | Step 4: line 127, spam rate row | adapted | RA-22 changes the address in revops-sources.js; its Current text (a JavaScript line) is not in note 36, so the same address change was made to the link in the spam rate row. The new address opened on 2026-12-23 (HTTP 200, "Email sender guidelines", Gmail Help). Exact texts in section 2. |
| RC-23 | Step 5: line 192 | already done | RG-33 already put RC-23's wording into the sqlops row (line 192), and RG-42 changed the copy in item 10 of the top 10 (line 322). No "required at Kin" is left. |
| RE-31 (copy) | Step 6: line 255; Tags changed, Kept at Less important, item "Online tests" | adapted | RE-31 and row V-103 in se_guide_changes_check.md. RE-31's Current text is in se-topics-2.js, not here. Exact texts in section 2. |
| RB-3 (copy) | Step 6: line 139; Facts fixed, new revops guide table, row on capture words, column What it says now | adapted | RB-3 and RX-3 (revops_growth_and_terms_check.md), the count after the G7 posting was read in full. The quote is now the site's current wording, as RG-27 made it on line 175. Exact texts in section 2. |
| RE-18, RE-19 (copies) | Step 6: line 208; Topics added, solutions guide table, delivery row (line 208) | already done | RG-34 already set some coding at 3 of 9, and 4 of 9 with no LeetCode or no coding question. No other copy of the coding count is in note 36. |
| RF-8, RF-11 (copies) | Step 6: line 63; Facts fixed, solutions guide table, B-18 row (line 63) | already done | RF-11 already removed the start date and the online coding test claim. No other copy is in note 36; line 260 names the topic only. |
| RF-6, RF-7, RF-12 (copies) | Step 6: line 109; Facts fixed, study guides table, G-71 row (line 109) | already done | RF-12 already names software licensing, building quotes and tracking orders. Lines 110 and 336 make no claim about quoting. |
| RA-12, RA-19 (copies) | Step 6: line 171; Topic table, gtmloop row (line 171) | already done | RG-25 already says a founder or the CEO. Line 140 (6 founders or CEOs) and line 317 (a founder or senior leader in 6 of 8 GTM loops) already fit 5 of 8 founders and 6 of 8 founders or CEOs. |
| Leidos panels (copy) | Step 6: line 316; Top 10, item 4 (line 316) | already done | RG-39 already says 3 of 4 Leidos reports describe a panel. No other count of Leidos panels is in note 36. |
| RA-16, RA-17, RC-1, RC-2, RC-3 (copies) | Step 6: line 94; Facts fixed, G-10 row (line 94) and G-32 row (line 100) | already done | Line 94 already gives coverage as open pipeline divided by the target, and partway through a period by what is left to close. Line 100 was changed by RF-13 (adapted). No other win rate or coverage formula is in note 36. |
| RA-21 (copy) | Step 6: line 324; Can skip for this family (line 324) | already done | Line 324 says only commission math (0 of 21 descriptions), which RA-21 keeps. The words "tests for commission analysts" are not in note 36. |
| RB-1, RB-7, RB-8 (copies) | Step 6: line 174; Topic table and top 10 (lines 174, 177, 178, 181, 321) | already done | RG-26, RG-30, RG-31, RG-32 and RG-41 already set pipeline at 7 of 8, market research at 4 of 8 and executive reporting at 3 of 8. RG-27 set PWin at 3 of 8 on line 175; the copy of the PWin count on line 139 is the RB-3 row. |
| RX1-5 | Later request: line 172, table row for topic enrich | applied | From gtm_postings_recount.md, added at the coordinator's later request. The new text names the recount file as a plain path, not as a link. |
| RX1-6 | Later request: line 322, item 10, SQL on business data | applied | From gtm_postings_recount.md, added at the coordinator's later request. RG-42 had changed the end of the same sentence; the Current text still occurred exactly once. |

## 2. Exact texts of the adapted fixes

### RF-13, line 100

Old text:

```text
| G-32 | so-17 | Win rate is cited to Salesforce's own page, not to an article that never mentions it | [Salesforce: win rate](https://www.salesforce.com/sales/win-rate/) |
```

New text:

```text
| G-32 | so-17 | Win rate is cited to HubSpot's formula, won divided by won plus lost, which the question's key uses, not to an article that never mentions it. G-32 had moved the link to Salesforce's own page, but that page divides won deals by all opportunities, so the second review moved it to HubSpot (RD-7) | [HubSpot: how to measure your sales process](https://blog.hubspot.com/sales/how-to-measure-your-sales-process) |
```

### RA-22, line 127

Old text:

```text
[Google, sender guidelines](https://support.google.com/a/answer/81126)
```

New text:

```text
[Google, sender guidelines](https://support.google.com/mail/answer/81126)
```

### RE-31 (copy), line 255

Old text:

```text
Veeva's personality test (required in all 22 of its presales consultant postings that print their steps)
```

New text:

```text
Veeva's personality test (on 2026-12-23, 19 of its 32 solution consultant postings print their steps, and all 19 include the test; an earlier count of 22 did not reproduce)
```

### RB-3 (copy), line 139

Old text:

```text
"PWin or a competitive assessment in 2 of 8"
```

New text:

```text
"PWin or competitive intelligence in 3 of 8"
```

## 3. Same wording in note 36 that was left as it is

Step 6 names the copies to fix, and step 7 says to fix only statements that were wrong. These places repeat wording that a second review fix changed on the site, but they are not in the step 6 list, so note 36 keeps them:

- Line 66 (row B-85, Mistral): RE-41 adds a recruiter call and 30 minutes with the hiring manager to the site's Mistral row.
- Line 113 (G-22, "in a merge the main record's values win, even blank ones"): RC-8 says this holds in Apex, and that on the merge screen you choose the values to keep.
- Line 127 (spam reports "against email delivered to the inbox"): RA-14 says the base is mail delivered to engaged recipients' inboxes, as Postmaster Tools counts it for DKIM-authenticated mail.
- Line 131 ("only Partial Copy and Full sandboxes hold a copy of the data"): RC-14 says a Full sandbox copies all the data and a Partial Copy sandbox a sample of it.
- Line 139 ("one common way to name the stages"): RB-4 changes the site's wording to "one simple way".
- Line 191 (Rippling's case, and "Advice from a sales strategy case"): RC-20 and RC-21 say where these come from (a Glassdoor search summary, and a reply on Blind).
- Lines 208 and 232 ("a phone screen on cloud basics in 6 of 9"): RE-18 says 4 of the 6 mixed technical questions with the principles. Row N-23 of the sheets review marks note 36's wording Correct.
- Lines 209, 233 and 258 (enablement, 4 of 12 sources): the counts rest on excerpts that cannot be reopened (rows V-80 and P-1 of the enablement review), which propose no change to them. The corrections file records this for the count note.
- Lines 244 and 266 ("(Backblaze, Deepgram)", a proof of concept that you ran): RE-26 says Deepgram asks about a technical win.
- Line 249 (5 of 10 forward deployed employers, code you did not write): RE-28 says debugging is in 5 of the 10 loops, and code by somebody else at 3 of them.
- Line 256 ("a title some partner firms use", and Palantir's steps for students): RE-42 says at least one partner firm; RE-33 and RE-39 say the timeline is for engineering students.
- Line 211 ("31 sources in `se-sources.js`"): this count was right at the end of the first pass and changes only because the second review adds sources (RX2-5 to RX2-7), so it stays, as step 7 says.

## 4. Checks

- `mdcheck.js` (a scratch script) on note 36 after all edits: 352 lines, 12 tables, 166 table rows after the headers, 13 relative links, 0 problems. Every table row has its header's cell count, every relative link points to a file that exists, and there is no em or en dash.
- A line by line comparison with a copy made before the first edit: 29 lines changed (63, 100, 109, 114, 127, 139, 160, 171, 172, 174, 175, 176, 177, 178, 181, 192, 208, 231, 250, 255, 270, 281, 316, 317, 321, 322, 329, 331, 332), all by the fixes in section 1.
- At the end, every replacement and every new text in sections 1 and 2 was still in note 36, with no Current text left outside it. RC-23's Replacement is the site's text, with its source keys, so it is not in note 36; RG-33 put the same words on line 192.
- Links that a fix adds, opened on 2026-12-23: the HubSpot page that RF-13 names (HTTP 200) and the Gmail Help page that RA-22 names (HTTP 200). In the corrections file, the two links in the corrected texts of RE-49 and RE-51 also open: the Amazon posting (HTTP 200, after a redirect) and the archived Honeycomb blog (HTTP 200).
- `mdcheck.js` on [count_note_corrections.md](count_note_corrections.md) and on this log: no problems, no em or en dash.
- The corrections file says that the site already uses the corrected counts. A script searched the site files for the old wording (for example "4 of 4" Leidos panels, "usually first", Veeva's 22, ProServe coding in 4 of 9, "required at Kin", tests for commission analysts, the old growth operations counts, "partner manager on sell-to", the dead Honeycomb, LeadDev and Amazon links, "50% to 71%" and the old GTM counts of 20 employers) and found none of it. It found the new counts: Veeva's 19, ProServe's 3 of 9, Kin's list, 7 of 8, 30 GTM engineer postings, 8 of 11 enablement postings with training, the archived Honeycomb link, and three of the four Leidos reports with panels.
- The "about 30%" figure for Python or SQL: no site text uses it. The site cites GTME Pulse once, in topic `gtmmeasure` of `site/data/interview/revops-topics-1.js`, for the point that not tying the work to revenue is a common reason for a no.
- Items held: none.

## 5. Corrections recorded in count_note_corrections.md

| Count note | Entries | Fix IDs and items |
|---|---|---|
| coverage_se_presales.md | 6 (3, and 3 in the section on the GTM engineer postings recount) | RE-32 (also line 302), RE-48, RA-30 (with the sheets review item on line 197); RX1-7, RX1-8, RX1-9 |
| coverage_fde_implementation.md | 9 | RE-16, RE-20, RE-21, RE-22 (with the sheets review item on line 513), RE-38, RE-49, RE-50, RE-51, and rows V-80 (again) and P-1 of the enablement review |
| coverage_sales_revops.md | 22 | RA-24, RA-25 (with the sheets review item on line 196), RA-26, RA-27, RA-28 and RB-21 (one entry, as both change the same sentence), RA-29, RB-16 to RB-20, RB-22 to RB-29, and the sheets review items on lines 84, 207 and 312 |
| All three | 37 | 34 fix IDs (7 RA, 14 RB, 10 RE, 3 RX1), 6 sheets review items (3 of them in the entries of RA-25, RA-30 and RE-22), and 1 item from the enablement review |

The closing placeholder line that the task first asked for was replaced, at the coordinator's later request, by the section "GTM engineer postings recount", with RX1-7 to RX1-9, the table of the recount next to the old counts, and the line on the "about 30%" figure.

## 6. Counts per result

| Result | Rows |
|---|---|
| applied | 28 |
| adapted | 4 |
| already done | 14 |
| held | 0 |
| All | 46 |
