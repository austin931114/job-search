# Fixes applied to research note 36, and the count note corrections (2026-12-23)

This log records how the second review's fixes were applied to `research/36-solutions-gtm-verification-2026-12-23.md` (note 36), and what was written to [count_note_corrections.md](count_note_corrections.md) in this folder. A node script made each edit to note 36. Right before each edit it read the note again, and it wrote only if the Current text occurred exactly once and the Replacement was not there yet; it kept the cell count of any table row, checked that the file had not changed since the read, and checked the file after the write. Only note 36 and three new files in this folder were changed: count_note_corrections.md, [fixes_applied_summary.md](fixes_applied_summary.md) and this log. No git command that writes was run.

Steps 1 to 6 are those of the task: the sheets review (RG-23 to RG-46), the growth review (RX-2 to RX-6), the review of earlier fixes (RF-11 to RF-13), the Gmail link (RA-22), Kin (RC-23), and copies of corrected facts. "Later request" is the coordinator's message about the GTM engineer postings recount (RX1-5 and RX1-6). "Notes" is the coordinator's second message: a short note at the end of each line that keeps the first pass's record of a fact that the second review changed (section 3). Line numbers are those of note 36 after all edits. No fix and no note added or removed a line, and the section added at the end of the note (section 7) comes after every line named here.

## 1. Fixes and notes in note 36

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
| RE-41 (note) | Notes: line 66, B-85 row (Mistral), cell What changed | applied | Appended: Second review: of 24 postings, the 22 that print steps all start with a recruiter screening call and a 30-minute hiring manager interview (RE-41). |
| RC-8 to RC-10, RD-3 (note) | Notes: line 113, bullet "7 smaller improvements", G-22 and G-34 | applied | Appended: Second review: G-22 is true for Apex merges, but on the merge screen you choose the values to keep (RC-8 to RC-10); for G-34, follow MasterRecordId again when a survivor was itself merged away later, and read merged-away records while they are in the Recycle Bin, which keeps them for up to 15 days (RD-3). |
| RA-14 (note) | Notes: line 127, spam rate row, cell What was wrong | applied | Appended: Second review: Postmaster Tools defines the spam rate as the share of mail delivered to engaged recipients' inboxes that they mark as spam, and shows it only for DKIM-authenticated mail to Gmail (RA-14). |
| RC-14 (note) | Notes: line 131, sandboxes row, cell What was wrong | applied | Appended: Second review: a Full sandbox copies all the data, and a Partial Copy sandbox only a sample of it (RC-14). |
| RB-4 (note) | Notes: line 139, capture words row, cell What it says now | applied | Appended: Second review: no source shows that this naming of the stages is common, so "one common way" is now "one simple way" (RB-4). |
| RC-20, RC-21 (note) | Notes: line 191, bottleneck row, cell Why this tag | applied | Appended: Second review: the Rippling case comes from a candidate's report read only as a Glassdoor search summary, and the advice is a reply on Blind about preparing for LinkedIn's sales strategy and operations case (RC-20, RC-21). |
| V-80 (note, line 209) | Notes: line 209, enablement row, cell Evidence | applied | Appended: Second review: the 12 sources are Glassdoor and Reddit excerpts that could not be checked again; 0 of 11 enablement postings open on 2026-12-23 print a teaching session, a teach-back or a presentation, and 8 of the 11 include training other people (enablement_roles_check.md, V-80). |
| V-80 (note, line 233) | Notes: line 233, bullet "Forward deployed" | applied | Appended: Second review: the 12 sources are Glassdoor and Reddit excerpts that could not be checked again; 0 of 11 enablement postings open on 2026-12-23 print a teaching session, a teach-back or a presentation, and 8 of the 11 include training other people (enablement_roles_check.md, V-80). |
| RE-26, RE-27 (note) | Notes: line 244, pilot row, cell Evidence | applied | Appended: Second review: Deepgram asks about a past technical win, with its success criteria and trade-offs, not about a proof of concept as such (RE-26), and the job that asks you to defend a pilot's result is Cursor's AI deployment manager, not a deployment strategist (RE-27). |
| RE-28 to RE-30 (note) | Notes: line 249, unfamiliar row, cell Evidence | applied | Appended: Second review: debugging is in 5 of the 10 loops, but only Palantir, Scale AI and, in old pages that are no longer online, Honeycomb use code that somebody else wrote; Ramp and Anthropic check debugging in general (RE-28 to RE-30). |
| RE-33, RE-39, RE-42 (note) | Notes: line 256, bullet "Deployment strategist and deployment manager" | applied | Appended: Second review: Palantir's printed steps are its engineering interview process for students and new graduates (RE-33, RE-39), and the count note shows one partner firm with that title, so it is a title that at least one partner firm uses (RE-42). |
| V-80 (note, line 258) | Notes: line 258, bullet "Teach me something in three minutes" | applied | Appended: Second review: the 12 sources are Glassdoor and Reddit excerpts that could not be checked again; 0 of 11 enablement postings open on 2026-12-23 print a teaching session, a teach-back or a presentation, and 8 of the 11 include training other people (enablement_roles_check.md, V-80). |
| RE-26 (note, line 266) | Notes: line 266, demo round, pilot row, cell Evidence | applied | Appended: Second review: Deepgram asks about a past technical win, with its success criteria and trade-offs, not about a proof of concept as such (RE-26). |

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

## 3. Lines that keep the first pass's record

Step 7 of the task keeps the lines that record what the first pass found or did, and fixes only statements that are wrong. The coordinator's second message asked for a short note, `Second review: <the corrected fact> (<fix ID>).`, at the end of each such line whose fact the second review changed, not just its wording. In a table row the note is inside the cell that holds the claim, so the row keeps its cell count. Each fact in a note was read in the review row or the fix that the note names. Section 1 lists the 13 notes (step Notes), on lines 66, 113, 127, 131, 139, 191, 209, 233, 244, 249, 256, 258, 266.

Lines where the choice needs a word:

- Line 113 records two first pass rows, G-22 and G-34, so its note covers both: RC-8 to RC-10 for the merge screen, and RD-3 for chained merges and the Recycle Bin.
- Line 249: the coordinator asked for a note only if RE-28 to RE-30 changed the fact. They did. The line counts 5 of 10 employers for working in code you did not write, and the second review finds debugging in 5 of the 10 loops but code that somebody else wrote at 3 of them (rows V-95 to V-97).
- Line 256: notes for RE-33, RE-39 and RE-42 only. RE-40 and RE-43 change how the Foundry demo is shown (built over about a week, then a short video or a live demo), and RE-41 changes Mistral's steps, which the note on line 66 carries. Line 256 states none of these facts.
- Lines 209, 233 and 258 carry the same note, from row V-80 (again) of enablement_roles_check.md, which has no fix ID of its own.

Left without a note:

- Lines 208 and 232 ("a phone screen on cloud basics in 6 of 9" on line 208, and "cloud basics in 6 of 9" on line 232). Row N-23 of the sheets review checks these words on line 208 and marks them Correct ("7, 6 and 2 of 9 match"). Row V-72 of the solutions guide review, behind RE-18, says that the phone screens mix technical questions with the principles in R1 to R4, that R6 does not say what was asked and that R8 calls it technical fundamentals; RE-18 changed the site's wording to match. The two reviews differ on whether these words are still right, so no note was added, and the choice is left to the coordinator. The coding count on line 208 was fixed by RG-34 (row N-22).
- Line 211 ("31 sources in `se-sources.js`"): a count of the sources that the first pass added. No review row marks it wrong. The second review added sources of its own (RX2-5 to RX2-7), which do not change what the first pass added.

## 4. Checks

- `mdcheck.js` (a scratch script) on note 36 after all edits: "36-solutions-gtm-verification-2026-12-23.md: 352 lines, 12 tables, 166 table rows after headers, 0 code blocks, 13 relative links checked, 0 problems." Every table row has its header's cell count, every relative link points to a file that exists, the link reference definitions at the end are unchanged and still used, and there is no em or en dash. As asked, the link to the report that is still being written, `../reports/Solutions%20and%20GTM%20prep%20second%20review.md`, was not checked.
- A line by line comparison with the copies made before the first edit and before the notes: 29 lines changed by steps 1 to 6 and the later request (63, 100, 109, 114, 127, 139, 160, 171, 172, 174, 175, 176, 177, 178, 181, 192, 208, 231, 250, 255, 270, 281, 316, 317, 321, 322, 329, 331, 332), 13 lines by the notes (66, 113, 127, 131, 139, 191, 209, 233, 244, 249, 256, 258, 266). No other line changed.
- At the end, every replacement and every new text in sections 1 and 2 was still in note 36, with no Current text left outside it (51 rows have a text; the other 8 are checks of copies, whose note says what was found). RC-23's Replacement is the site's text, with its source keys, so it is not in note 36; RG-33 put the same words on line 192.
- Links that a fix adds, opened on 2026-12-23: the HubSpot page that RF-13 names (HTTP 200) and the Gmail Help page that RA-22 names (HTTP 200). In the corrections file, the two links in the corrected texts of RE-49 and RE-51 also open: the Amazon posting (HTTP 200, after a redirect) and the archived Honeycomb blog (HTTP 200). The notes add no link.
- `mdcheck.js` on [count_note_corrections.md](count_note_corrections.md): "count_note_corrections.md: 795 lines, 1 tables, 8 table rows after headers, 77 code blocks, 55 relative links checked, 0 problems." On this log: "fixes_applied_note36.md: 175 lines, 3 tables, 70 table rows after headers, 8 code blocks, 3 relative links checked, 1 problems."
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

| Kind | applied | adapted | already done | held | All |
|---|---|---|---|---|---|
| Fix entries that change note 36 | 28 | 1 | 5 | 0 | 34 |
| Copies of facts corrected elsewhere | 0 | 3 | 9 | 0 | 12 |
| Notes on lines that keep the first pass's record | 13 | 0 | 0 | 0 | 13 |
| All rows of section 1 | 41 | 4 | 14 | 0 | 59 |
