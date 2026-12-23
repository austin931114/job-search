# Second review of the solutions and GTM prep: what was checked and fixed (2026-12-23)

This file sums up the second review of the solutions and GTM prep in the practice site (the solutions and forward deployed guide, the sales, revenue and GTM operations guide with its questions and term cards, the study sheets, and research note 36): nine notes with the checks and fixes, and six logs of how the fixes were applied, all in this folder. A scratch script (`build_summary.js`) computed every number below from those files on 2026-12-23 at 15:23. It parsed each note's verdict tables and fix headings, and each log's results table, and it stops with an error when a fix entry is settled in no log or in two. Section 6 also searched the files that the logs name, at the same time.

## 1. The reviews

Rows are the rows of each note's verdict tables. Fix entries are the headings with a fix ID, each with its Current and Replacement texts.

| Note | What it checked | Rows | Correct | Partly right | Wrong | Outdated | Cannot verify | Fix entries |
|---|---|---|---|---|---|---|---|---|
| [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) | Revops guide: rounds and GTM engineering | 152 | 115 | 25 | 3 | 2 | 7 | 30 (RA-1 to RA-30) |
| [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) | Revops guide: growth operations, and the term cards | 132 | 108 | 21 | 1 | 0 | 2 | 35 (RB-1 to RB-29, RX-1 to RX-6) |
| [revops_pipeline_crm_check.md](revops_pipeline_crm_check.md) | Revops guide: pipeline and CRM | 160 | 138 | 20 | 0 | 0 | 2 | 23 (RC-1 to RC-23) |
| [revops_questions_check.md](revops_questions_check.md) | Revops practice and quiz questions | 113 | 89 | 17 | 5 | 0 | 2 | 40 (RD-1 to RD-40) |
| [se_guide_changes_check.md](se_guide_changes_check.md) | Solutions and forward deployed guide | 143 | 98 | 28 | 1 | 9 | 7 | 51 (RE-1 to RE-51) |
| [earlier_fixes_check.md](earlier_fixes_check.md) | Fixes applied earlier on 2026-12-23 | 99 | 90 | 8 | 0 | 0 | 1 | 15 (RF-1 to RF-15) |
| [sheets_and_note36_check.md](sheets_and_note36_check.md) | Study sheets, their subjects, and note 36 | 159 | 113 | 38 | 3 | 0 | 5 | 46 (RG-1 to RG-46) |
| All seven | | 958 | 751 | 157 | 13 | 11 | 26 | 240 |

Counted under their first word: 4 rows in revops_growth_and_terms_check.md read "Correct (developer.salesforce.com, read in the browser)". The 5 entries RE-8, RE-11, RE-14, RE-24, RE-25 propose no change: their Replacement is their Current text, and their Why says so.

The two gap checks:

| Note | What it checked | Rows with a verdict | Fix entries |
|---|---|---|---|
| [gtm_postings_recount.md](gtm_postings_recount.md) | GTM engineer postings, counted again: 30 postings in its record (table 2.1), 7 counts set next to the site's numbers (section 3), and 3 tags tested (section 5) | 0 (it has no verdict table) | 9 (RX1-1 to RX1-9) |
| [enablement_roles_check.md](enablement_roles_check.md) | Product and AI enablement roles: 11 postings open on 2026-12-23 that count, 8 more read in full but outside the definition, and the claims and tag of the topic | 6: Correct 2, Partly right 1, Cannot verify 3 | 7 (RX2-1 to RX2-7) |

In all nine notes: 964 rows with a verdict and 256 fix entries.

**Cross-check.** The reviewers reported 958 rows in the seven reviews (Correct 751, Partly right 157, Wrong 13, Outdated 11, Cannot verify 26) and 256 fix entries in all nine notes. The script gets the same numbers.

## 2. The fix logs

Each fix entry is settled in exactly one place. A log that sent an entry to another fixer counts it under "Sent to another log", and the other log settles it. "Other rows" are rows that are not fix entries: copies of a corrected fact in other places, same-wording changes, the steps of a task, and notes.

| Log | Rows in its results table | Fix entries settled there | Sent to another log | Other rows |
|---|---|---|---|---|
| [fixes_applied_revops_guide.md](fixes_applied_revops_guide.md) | 66 | 78: applied 54, adapted 2, already done 1, count note 21 | 10 (RB-11 to RB-15, RX-2 to RX-6, settled in fixes_applied_revops_questions_and_cards.md and fixes_applied_note36.md) | 5: applied 4, adapted 1 |
| [fixes_applied_revops_questions_and_cards.md](fixes_applied_revops_questions_and_cards.md) | 49 | 46: applied 45, held 1 | 0 | 3: adapted 3 |
| [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) | 67 | 62: applied 47, no change 5, count note 10 | 4 (RF-5, RF-11 to RF-13, settled in fixes_applied_revops_questions_and_cards.md and fixes_applied_note36.md) | 1: side note 1 |
| [fixes_applied_paths.md](fixes_applied_paths.md) | 22 | 22: applied 21, held 1 | 0 | 0 |
| [fixes_applied_final.md](fixes_applied_final.md) | 44 | 11: applied 11 | 0 | 33: applied 19, no change 9, hedge (V-76) 3, sweep 2 |
| [fixes_applied_note36.md](fixes_applied_note36.md) | 63 | 34: applied 28, adapted 1, already done 5 | 0 | 29: copies 12 (adapted 3, already done 9), notes 13 (applied 13), decision edits 4 (decision (RE-18) 4) |
| [count_note_corrections.md](count_note_corrections.md) (listed in section 5 of fixes_applied_note36.md, not in its results table) | | 3: count note 3 (RX1-7 to RX1-9) | 0 | |
| All | 311 | 256 | 14 | 71 |

The se log also fixed 2 copies of the same wording in its own files, which its results table does not list (its section 5). In the note 36 log, "copy" rows are copies in note 36 of facts that a fix corrected in a site file, "note" rows are the short "Second review" notes on lines that keep the first pass's record, and "decision" rows are the edits that followed the coordinator's decision on RE-18 (section 6).

Totals, by what was done and where the fix points:

| Result | Fix entries | In site files | In research notes | In count notes |
|---|---|---|---|---|
| Applied | 206 | 175 | 31 | 0 |
| Adapted (the intent applied with the smallest change) | 3 | 2 | 1 | 0 |
| Already done | 6 | 1 | 5 | 0 |
| Held | 2 | 2 | 0 | 0 |
| No change (the entry itself proposes none) | 5 | 5 | 0 | 0 |
| Recorded in count_note_corrections.md | 34 | 0 | 0 | 34 |
| All | 256 | 185 | 37 | 34 |

So 175 fixes were applied to site files and 31 to research notes; 3 were adapted, 6 were already done, 2 are held (RF-5 and RG-21), and 34 were recorded in [count_note_corrections.md](count_note_corrections.md), because the count notes in `research_notes/Solutions and GTM prep verification/` are never edited. Handed over: 14 entries went from one fixer's log to another and were settled there (counted once above), and RG-21 is held and handed over to the session that owns its job family (section 6). The 37 entries of the corrections file hold these 34 fix IDs and also items of the sheets review and the enablement check that have no fix ID.

## 3. Files changed

Site files, as each log lists them:

| File | Changed by |
|---|---|
| `site/data/guide/analyst.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) |
| `site/data/guide/solutions.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) |
| `site/data/interview/revops-practice.js` | [fixes_applied_revops_questions_and_cards.md](fixes_applied_revops_questions_and_cards.md) |
| `site/data/interview/revops-review.js` | [fixes_applied_revops_guide.md](fixes_applied_revops_guide.md) |
| `site/data/interview/revops-sources.js` | [fixes_applied_revops_guide.md](fixes_applied_revops_guide.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/interview/revops-topics-1.js` | [fixes_applied_revops_guide.md](fixes_applied_revops_guide.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/interview/revops-topics-2.js` | [fixes_applied_revops_guide.md](fixes_applied_revops_guide.md) |
| `site/data/interview/se-review.js` | [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/interview/se-sources.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/interview/se-topics-1.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/interview/se-topics-2.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/paths.js` | [fixes_applied_paths.md](fixes_applied_paths.md), [fixes_applied_final.md](fixes_applied_final.md), [fixes_applied_note36.md](fixes_applied_note36.md) |
| `site/data/picks.js` | [fixes_applied_final.md](fixes_applied_final.md) (rewritten by `node tools/subject-picks.js`, as AGENTS.md asks) |
| `site/data/q/discovery.js` | [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/q/salesops.js` | [fixes_applied_revops_questions_and_cards.md](fixes_applied_revops_questions_and_cards.md), [fixes_applied_final.md](fixes_applied_final.md) |
| `site/data/q/seloop.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) |
| `site/data/t/discovery.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) |
| `site/data/t/salesops.js` | [fixes_applied_revops_questions_and_cards.md](fixes_applied_revops_questions_and_cards.md) |
| `site/data/t/seloop.js` | [fixes_applied_se_and_earlier.md](fixes_applied_se_and_earlier.md) |

19 site files in all. The se log says that `se-review.js` needed no change from its fixes; the final log changed it.

Research notes changed: `research/11-analyst-hiring.md` (fixes_applied_se_and_earlier.md); `research/20-light-system-design-2026-12-22.md` (fixes_applied_se_and_earlier.md); `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md` (fixes_applied_se_and_earlier.md); `research/36-solutions-gtm-verification-2026-12-23.md` (fixes_applied_note36.md). New in this folder besides the notes: the six logs, [count_note_corrections.md](count_note_corrections.md) and this file. Nothing in `research_notes/Solutions and GTM prep verification/` was edited.

## 4. The site's checks after the last fixes

From section 3 of [fixes_applied_final.md](fixes_applied_final.md), run from the repository root after the last edit:

| Check | Result | Output or problems |
|---|---|---|
| `node tools/subject-picks.js` | pass (exit 0) | None. "Wrote site/data/picks.js: 225 subjects, 1332 places, 199 KB." |
| `node check-data.js` | fail (exit 1), 3 problems, none of them ours | See the list below. It counts 113 sources in the revops guide and 295 in the se guide; this work added 1 and 4 of them, all cited. |
| `render.js revops` | pass | "hits: 0 length: 341940" |
| `render.js se` | pass | "hits: 0 length: 928943" |
| `node tests/serve-test.js` | pass (exit 0) | "42 passed, 0 failed". It uses a temporary answers file, so private/ was not touched. |

The 3 problems of `check-data.js`, none from the second review: `data/guide/changes.js: not listed in data/files.js, so no page loads it`; `role analyst: topic python has no question for this role`; `subjects: se#sfdc belongs to no subject`. No problem names a text or key changed by the second review. The run before the first edit had 7 problems: the first and the third above, and design#llmwork, design#mlsystem, design#s-feed, design#s-pos and revops#sheettest belonging to no subject. Other sessions cleared those five during this work. A second run of `node check-data.js`, after this log was first written, found 1 problem: `subjects: se#sfdc belongs to no subject`. The other two had been cleared by the sessions that own them. The saved output above is from the first run.

## 5. What stays Cannot verify, and why

All 29 rows with the verdict Cannot verify (26 in the seven reviews and 3 in the enablement check), grouped by the reason that each row gives. No refusal was worked around.

| Reason | Rows | Count |
|---|---|---|
| Glassdoor or Reddit refuse automated reads, so the excerpts behind these rows could not be read again | L-27 (revops_rounds_gtm_check), L-28 (revops_rounds_gtm_check), V-102 (revops_pipeline_crm_check), L-09 (revops_pipeline_crm_check), V-41 (se_guide_changes_check), V-57 (se_guide_changes_check), V-76 (se_guide_changes_check), V-76 (enablement_roles_check), P-1 (enablement_roles_check) | 9 |
| developer.salesforce.com answers automated reads with HTTP 403, and Salesforce Help pages show only a script page. Where a fact was at stake, it was read in Salesforce's official PDF guides instead (L-17 to L-19, L-DEV and the old links). N-38, N-39 and L-05 are about whether the links themselves open; L-05 also covers 2 Cisco investor releases, the CMS nursing home data dictionary and a BLS article | L-17 (revops_rounds_gtm_check), L-18 (revops_rounds_gtm_check), L-19 (revops_rounds_gtm_check), L-DEV (revops_questions_check), Old links (earlier_fixes_check), N-38 (sheets_and_note36_check), N-39 (sheets_and_note36_check), L-05 (sheets_and_note36_check) | 8 |
| Postings that are closed or gone (HTTP 410 and 404), that a listing site refused (HTTP 429 and 403), or that the count note does not list, so the count cannot be rerun (EN-3; the GTM recount of 30 postings replaced that count) | EN-3 (revops_rounds_gtm_check), N-7 (revops_rounds_gtm_check), N-10 (revops_growth_and_terms_check), V-74 (se_guide_changes_check), V-78 (se_guide_changes_check) | 5 |
| Interview prep sites that refuse automated reads (HTTP 403 and 429) | V-33 (se_guide_changes_check), V-64 (se_guide_changes_check) | 2 |
| No source found that supports or settles the claim | C-11 (revops_growth_and_terms_check), so-19a (revops_questions_check), P-62 (sheets_and_note36_check), N-15 (sheets_and_note36_check), V-78 (b) (enablement_roles_check) | 5 |
| All | | 29 |

Closed postings that were still read in full stay Correct or Partly right, not Cannot verify: for example G7, read in full after it closed on December 15, 2026, which changed four growth operations counts (RB-1, RB-3, RB-7 and RB-8). The Cisco posting is closed to new applications; its fixes (RF-6, RF-7 and RF-12) say so.

## 6. Held, handed over, and copies left in other sessions' files

- **RG-21** (`site/data/paths.js`, dc-tech, match): held: other family, handed over. The dc-tech family belongs to another session, and the title it fixes, Data Center Field Engineer, is a test title, not one of this review's job titles. Its Current text is still in the file once, so it can be applied as written. Until then that title lands only on fde. At 15:23 its Current text occurs once in the file.
- **RF-5** (`site/data/q/salesops.js`, so-17, s): held: replaced by RD-6 and RD-7. RD-7 changed the same line to the HubSpot page, so RF-5's Current text no longer occurs. The Trailhead link was not added.
- **Sent between fixers:** 14 entries, all settled: RB-11 to RB-15, RX-2 to RX-6 from fixes_applied_revops_guide.md; RF-5, RF-11 to RF-13 from fixes_applied_se_and_earlier.md.

Copies of old wording that a log found outside the files it owned and left for their owners. "Now" is a search at 15:23 for the words in the second column.

| File | Words searched | What it is | Listed in | Now |
|---|---|---|---|---|
| `site/data/guide/pm.js` | "otexts.com/fpp3/accuracy.html" | the old address of the forecasting textbook page, which the sweep replaced in so-07 | revops guide log, section 3; final log, sweep item 16 | still there, line 1838 |
| `site/data/guide/dc-capacity.js` | "otexts.com/fpp3/accuracy.html" | the same old address | the same | still there, lines 229 and 278 |
| `site/data/q/cost.js` | "otexts.com/fpp3/accuracy.html" | the same old address | the same | still there, line 284 |
| `site/data/q/salesops.js` | "support.google.com/a/answer/81126" | the old Gmail Help address in so-42 | revops guide log, section 3; fixed by SW-2 in the questions log | gone |
| `site/data/behavioral.js` | "licensing and order support" | Cisco's duties without quotes. The reviewers say no change is needed; the se log notes that it could now name quotes | se log, section 3 | still there, line 972 |
| `site/data/paths.js` | "a phone screen on cloud basics" | RE-18's claim, in the aws round of the implementation sheet. Row P-50 of the sheets review marked these words Correct; the coordinator chose RE-18, and the note 36 log changed them (row "RE-18 (decision)") | se log, section 3 | gone |
| `site/data/interview/oa-topics-2.js` | "since January 2026" | RF-8's claim about Amazon's AI assistant | se log, section 3 | gone |
| `research/39-online-assessments-and-screening-tests-2026-12-23.md` | "since January 2026" | RF-8's claim | se log, section 3 | gone |
| `research_notes/Online assessments and screening tests/employers-a-to-e.md` | "mixing cloud basics and Leadership Principles in 6, some coding in 4" | RE-18 and RE-19 | se log, section 3 | still there, line 135 |
| `research_notes/Solutions GTM question bank/scoring_se_partner.md` | "some coding in 4 of 9 ProServe reports" | RE-19 | se log, section 3 | still there, line 227 |
| `research_notes/Solutions GTM question bank/scoring_impl_gtm.md` | "video interview that may include an exercise" | RE-35 (MeridianLink) | se log, section 3 | still there, line 81 |
| `research_notes/Employer cards ElevenLabs to Oddball/g1-ai-and-deployment-roles.md` | "older code" | Honeycomb's exercise, cited to slides whose link returns 404 (RE-2 and RE-29) | se log, section 3 | still there, line 20 |

Also listed and left as they are: the count notes and the other records in `research_notes/Solutions and GTM prep verification/` (never edited; their corrections are in [count_note_corrections.md](count_note_corrections.md)), and dated records that keep old wording on purpose, such as `research/17-knowledge-verification-2026-12-16.md` and the files in `research_notes/knowledge-check-2026-12-22/` (se log, section 3). The final log flags one near match in a fixer's own file: "how many people reached the target last year" in topic pay of `site/data/interview/se-topics-2.js` (sweep item 7), our own advice rather than the old paraphrase of RF-10; it is still there.

**Decided by the coordinator.** The reviews disagreed on "cloud basics in 6 of 9" for the AWS Professional Services phone screens: rows N-23 (note 36, line 208) and P-50 (the aws round of the study sheet) marked the words Correct, while row V-72, behind RE-18, read the reports and found that 4 of the 6 phone screens mixed technical questions with the principles. The coordinator chose RE-18, because rows N-23 and P-50 only matched the count note. [fixes_applied_note36.md](fixes_applied_note36.md) records 4 edits as "decision (RE-18)": site/data/paths.js, family implementation, round aws, what (line 196); line 208, delivery row, cell Evidence; line 232, bullet "Implementation"; line 376, section "Second review, 2026-12-23", paragraph "Still open".

## 7. Note 36

Besides its fixes, `research/36-solutions-gtm-verification-2026-12-23.md` got 13 short "Second review" notes on lines that keep the first pass's record, a closing section "Second review, 2026-12-23" with the totals above, the main errors fixed, and links to this folder, and, after the coordinator's decision on RE-18, 3 more edits (section 6). [fixes_applied_note36.md](fixes_applied_note36.md) lists them all.
