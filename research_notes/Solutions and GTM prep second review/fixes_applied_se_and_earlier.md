# Fixes applied from the second review: the solutions and forward deployed guide, and the earlier fixes

Applied on 2026-12-23, from two notes in this folder: `se_guide_changes_check.md` (RE-1 to RE-51) and `earlier_fixes_check.md` (RF-1 to RF-15), in that order, then one side note, then the copies of the same wording.

**How.** Every Current and Replacement block was copied out of the two notes by a script, not by hand. Each edit was made by a short node script that read the file again right before writing, refused to write unless the Current text occurred exactly once, compiled the new file as JavaScript for the site files, and checked once more that nobody had changed the file since it was read. Other sessions edited `se-sources.js`, `se-topics-1.js`, `se-topics-2.js` and `guide/solutions.js` while this work went on: they added question bank sources (keys starting with qb1_ and qb2_) and new text. None of their text overlapped a Current text, and after the last edit every fix was checked again and found in place. No git command that writes was run, nothing in `research_notes/Solutions and GTM prep verification/` or in research/36 was edited, and no web page was opened except to confirm the three links that the fixes add or change.

Files changed: `site/data/interview/se-sources.js`, `se-topics-1.js` and `se-topics-2.js`; `site/data/t/seloop.js`, `site/data/q/seloop.js` and `site/data/t/discovery.js`; `site/data/guide/solutions.js`, and `site/data/guide/analyst.js` (section ana-sales only); `research/11-analyst-hiring.md`, `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md` and `research/20-light-system-design-2026-12-22.md`. `se-review.js` needed no change.

## 1. Results

Places are given by topic and field, because the other sessions kept adding lines to the same files.

| Fix ID | File and place | Result | Note |
|---|---|---|---|
| RE-1 | se-sources.js, the guide's checked date | applied | Optional; applied as asked. "2026-12-22" is now "2026-12-23". |
| RE-2 | se-sources.js, source honeycomb, title and link | applied | The new link, an archived copy of January 2026, opens (HTTP 200). |
| RE-3 | se-sources.js, source aws_proml, title and link | applied | The new link opens (HTTP 200). amazon.jobs forwards it to the same job on atoz.amazon. |
| RE-4 | se-sources.js, source clay_job, title | applied | |
| RE-5 | se-sources.js, source ashby_impl, title | applied | |
| RE-6 | se-sources.js, source ashby_spec, and the new source ashby_jobs | applied | ashby_jobs was not defined anywhere before. It was added once, before RE-36 cites it. Its link opens (HTTP 200). |
| RE-7 | se-topics-2.js, leaveout, table row 6, second cell | applied | The first try was refused by my own parse check, which ran the file without se-sources.js loaded. The check was changed to compile only, and the fix went in on the second try. |
| RE-8 | se-topics-2.js, junior, why | no change | |
| RE-9 | se-topics-2.js, partner, more, item 3 | applied | |
| RE-10 | se-topics-2.js, integration, more, item 1 | applied | |
| RE-11 | se-topics-2.js, integration, why | no change | |
| RE-12 | se-topics-2.js, delivery, table row 3 (The loop), second cell | applied | See section 2 on the loop. |
| RE-13 | se-topics-2.js, delivery, more, item 2 | applied | |
| RE-14 | se-topics-2.js, delivery, more, item 2 | no change | |
| RE-15 | se-topics-2.js, delivery, more, item 3 | applied | |
| RE-16 | coverage_fde_implementation.md, reasons for a no, AWS row | count note | Not edited. |
| RE-17 | se-topics-2.js, delivery, breaks, item 1 | applied | |
| RE-18 | se-topics-2.js, delivery, why | applied | The same claim in table row 2 of this topic was fixed too (section 3). |
| RE-19 | se-topics-2.js, delivery, table row 5 (Some coding) | applied | The row keeps 3 cells. |
| RE-20 | coverage_fde_implementation.md, ProServe takeaway, phone screen line | count note | Not edited. |
| RE-21 | coverage_fde_implementation.md, ProServe takeaway, coding line | count note | Not edited. |
| RE-22 | coverage_fde_implementation.md, ProServe table, row Some coding | count note | Not edited. |
| RE-23 | se-topics-2.js, enablement, what | applied | As written. A later step may add to this text. |
| RE-24 | se-topics-2.js, enablement, more, item 1 | no change | |
| RE-25 | se-topics-2.js, enablement, more, item 3 | no change | |
| RE-26 | se-topics-1.js, pilot, why | applied | |
| RE-27 | se-topics-1.js, pilot, why | applied | |
| RE-28 | se-topics-2.js, unfamiliar, why | applied | |
| RE-29 | se-topics-2.js, unfamiliar, why | applied | Goes with RE-2. |
| RE-30 | se-topics-2.js, unfamiliar, why | applied | |
| RE-31 | se-topics-2.js, assessment, why | applied | |
| RE-32 | coverage_se_presales.md, consultant table, row on printed steps | count note | Not edited. |
| RE-33 | se-topics-2.js, strategist, why | applied | |
| RE-34 | se-topics-2.js, learning, why | applied | |
| RE-35 | se-topics-2.js, impl, more, item 3 (What employers print) | applied | |
| RE-36 | se-topics-2.js, impl, more, item 3 | applied | Cites ashby_jobs, added in RE-6. |
| RE-37 | se-topics-2.js, impl, more, item 4 (The job and the interview differ) | applied | |
| RE-38 | coverage_fde_implementation.md, implementation section | count note | Not edited. |
| RE-39 | se-topics-2.js, strategist, table row 1, first cell | applied | |
| RE-40 | se-topics-2.js, strategist, table row 2, second cell | applied | |
| RE-41 | se-topics-2.js, strategist, table row 7 (Mistral, printed), second cell | applied | |
| RE-42 | se-topics-2.js, strategist, more, item 1 | applied | |
| RE-43 | se-topics-2.js, strategist, checks, item 4 | applied | |
| RE-44 | se-topics-2.js, screen, breaks, item 4 | applied | |
| RE-45 | se-topics-2.js, screen, breaks, item 4 | applied | |
| RE-46 | se-topics-2.js, screen, breaks, item 4 | applied | |
| RE-47 | t/seloop.js, card partner-solutions-architect, more | applied | |
| RE-48 | coverage_se_presales.md, partner section, AWS reply | count note | Not edited. |
| RE-49 | coverage_fde_implementation.md, ProServe section, postings | count note | Not edited. |
| RE-50 | coverage_fde_implementation.md, reasons for a no, AWS takeaway | count note | Not edited. |
| RE-51 | coverage_fde_implementation.md, forward deployed table, Honeycomb row | count note | Not edited. |
| RF-1 | guide/solutions.js, sol-disc, In one minute, third bullet | applied | |
| RF-2 | guide/solutions.js, sol-design, the sentence under "What the round looks like, by role" | applied | |
| RF-3 | guide/solutions.js, sol-devsecops, roles table, Guest row | applied | Each new row has 2 cells, as the table does. |
| RF-4 | guide/solutions.js, sol-devsecops, roles table, Reporter row | applied | Same. |
| RF-5 | q/salesops.js, question so-17 | other fixer | Not edited. |
| RF-6 | guide/analyst.js, ana-sales, sub | applied | The text sits in ana-sales. Nothing else in analyst.js was changed. |
| RF-7 | research/11, Summary, second paragraph (line 9) | applied | |
| RF-8 | se-topics-2.js, aicoding, table row "Not in interviews" | applied | See section 2: the two reviews give this sentence different verdicts. |
| RF-9 | research/31, AI tools table, row "Amazon, Palantir" (line 203) | applied | |
| RF-10 | q/seloop.js, question sel-06, e | applied | Its copy in t/seloop.js was fixed too (section 3). |
| RF-11 | research/36, line 63 | other fixer | research/36 is a later step. |
| RF-12 | research/36, line 109 | other fixer | Same. |
| RF-13 | research/36, line 100 | other fixer | Same. It applies only with RF-5. |
| RF-14 | research/20, line 843 | applied | Optional; applied as asked. |
| RF-15 | t/discovery.js, card meddppicc, short | applied | Optional; applied as asked. |
| Side note | se-topics-1.js, value ("The business case: does it pay for itself?"), more, item 3 ("Why this tag") | side note | Details below. |

**The side note.** No RE fix covers this sentence. Exact old and new text:

- Old: `Mistral has a talk of 45 minutes on business sense for both kinds of job. [[mistral tally]]`
- New: `Mistral has a talk of 45 minutes on business sense in its solution architect postings. [[tally]]`

The key mistral was dropped from this sentence, because that source is an AI deployment strategist posting, which cannot back a claim about solution architect postings. The key tally stays: research/31 and its table `steps.tsv` list Mistral's 3 Solution Architect postings with the 45-minute talk. mistral is still cited in three other places (a row of the loopse table, the what field of manager, and a row of the strategist table), so no source became unused. The side note is not in either review note, or anywhere else in this folder, as saved on this computer (the git history of `earlier_fixes_check.md` was searched too). It was applied as the task described it.

## 2. Conflicts settled

- **RE fixes and RF fixes on the same text.** None. No RF fix touches a text that an RE fix changes, so no two texts had to be merged.
- **RF-8 against V-132.** The second review of the guide calls the Amazon sentence in aicoding Correct (V-132). The review of the earlier fixes calls it Partly right (B-18) and wrote RF-8, because the article gives no start date. No RE entry touches the sentence, so RF-8 was applied. Its new text, that Amazon said in January 2026 that its technical assessments for software development engineers now let candidates work with an AI assistant, also matches how V-132 reads the same article (published 2026-01-22). The title of the source amz_ai was left as it is: it gives the article's month, not a start date.
- **The side note against B-85 and V-121.** As the task gives it, the side note says that Mistral's forward deployed postings print no steps, and that only its Solution Architect postings print the 45-minute talk. B-85 (in `earlier_fixes_check.md`) and V-121 say that 22 of Mistral's 24 AI deployment strategist postings print their steps, and B-85 counts 21 of them with the 45-minute business talk; `steps.tsv` files those postings under forward deployed jobs. The new sentence names the solution architect postings without saying "only", so it is true either way, and it does not contradict the Mistral row of the strategist table, which RE-41 changed.
- **RE-9 and RE-47.** RE-9 reports what the Blind reply says: an AWS partner architect works with an account manager. RE-47 says who owns the business side at AWS, from AWS postings: a partner development manager. The review's own note on RE-47 names both, so both texts were kept as written.
- **RE-12 and RE-18 on the loop.** RE-18 now says that 4 of the 9 reports describe the loop, not that 4 had a loop of 4 or 5 interviews, because one of them (R1) gives the loop in hours. RE-12's new cell already says that one candidate was told 5 to 7 hours in all, so the loop row (third cell "4 of 9 reports") and the why field agree, and both stand as written.
- **Model answers.** No fix changes a model answer (field a). After the fixes, all 75 model answers in the guide had 75 to 225 words, and the six that the review counted kept their counts, without [[keys]]: junior 191, partner 168, integration 203, delivery 194, enablement 176, leaveout 158. Later another session added "unless a round names them" to the leaveout answer (now 163 words) and a new topic, sfdc, with one more answer; at the last check all 76 answers were still within 75 to 225 words.
- **Unused sources.** No fix removed the last citation of a source. `check-data.js` names none of the keys that these fixes touch as unused, and ashby_jobs is cited once.

## 3. The same wording elsewhere

### Fixed in my files

1. **t/seloop.js, card on-target-earnings, more** (a copy of RF-10).
   - Old: `For pre-sales jobs, common splits are 70/30, 75/25 and 80/20. Ask what the variable part depends on, and how many people reached their target last year.`
   - New: `For pre-sales jobs, common splits are 70/30, 75/25 and 80/20. Ask what the variable part depends on, and how the team did against its targets this year and last.`
   - Why: the card (its field from is `se-fde:on-target-earnings`) gives the same splits and asks the same question as quiz sel-06, and both belong to the topic seloop.
2. **se-topics-2.js, delivery, table row 2 (Phone screen)** (a copy of RE-18).
   - Old: `["Phone screen", "About an hour that mixes cloud basics and your own tools with the Leadership Principles", "6 of 9 reports"]`
   - New: `["Phone screen", "About an hour that mixes technical questions, such as cloud basics and your own tools, with the Leadership Principles", "6 of 9 reports, and 4 of them name both parts"]`
   - Why: the row made the claim that RE-18 corrects in the why field of the same topic. V-72 found that the phone screens mix technical questions with the principles in 4 reports; one does not say what was asked, and one calls it technical fundamentals. The row keeps 3 cells. "About an hour" and "6 of 9 reports" stay, because V-60 found both right.

### Checked in my files and left as they are

- se-topics-1.js, loopse ("Backblaze ... asks about a proof of concept that you ran"), and research/31, line 136 (the Backblaze row): right for Backblaze (V-82). RE-26 corrected only the part about Deepgram.
- se-topics-2.js, decomp, more ("Palantir calls it decomposition, in the timeline on its page for students and new graduates"), and learning, why ("Palantir's timeline for students names it next to decomposition"): the reviews found both right (B-49, B-55, V-107). They are about the engineering rounds, so the problem that RE-33 and RE-39 fix, a student timeline read as one for deployment strategists, does not arise.
- se-topics-2.js, pay, checks ("how many people reached the target last year") and the pay model answer ("How many people on the team reached their target last year?"), and research/31, line 224: none of them is credited to the PreSales Collective page. They rest on the pay site's figure that about 60% meet the target [[quota]], which the same topic cites. The earlier fix log left research/31 line 224 for the same reason.
- se-topics-2.js, partner, model answer ("with our partner manager"): a made-up sample that uses a common job name, not the Blind quote that RE-9 corrects. V-50 found the answer right.
- se-sources.js, title of amz_ai: see section 2.
- t/seloop.js, card bar-raiser ("a trained interviewer from another team"): a definition that cites no source. RE-12 changed only what the guide credits to AWS's page.
- guide/analyst.js, ana-sales, posting details: G-72 found them right, and they do not use the old words "licensing and order support".

### Found in files I do not own (not edited)

Line numbers as of the last search on 2026-12-23; other sessions are still editing some of these files.

Named by the reviewers:

- `research/36-solutions-gtm-verification-2026-12-23.md`, line 63: "Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant, so ask what your round allows" (RF-11, a later step).
- research/36, line 109: "The Cisco posting was closed by 2026-12-23, and it names licensing and order support, not quoting" (RF-12, a later step).
- research/36, line 100: "| G-32 | so-17 | Win rate is cited to Salesforce's own page, not to an article that never mentions it |" (RF-13, only with RF-5).
- `site/data/behavioral.js`, line 972 (line 946 in the review): "Process optimization, program execution, communication and presentation, licensing and order support, SOPs and training." The reviewers say no change is needed. Now that RF-6 is in, it could also name quotes.
- The count notes in `research_notes/Solutions and GTM prep verification/`, which RE-16, RE-20 to RE-22, RE-32, RE-38 and RE-48 to RE-51 would change: `coverage_fde_implementation.md` lines 52, 375, 472, 474, 493, 513, 574 and 592, and `coverage_se_presales.md` lines 116 and 154. RE-32's own note adds coverage_se_presales.md line 302: "Add Veeva (required in all 22 of its postings that print steps)".
- Records that the reviewers keep on purpose: research/17 lines 314 and 315, `research_notes/knowledge-check-2026-12-22/` (claims-6-design-solutions.md line 161, findings.csv line 59, corrections.csv line 64), and the fix logs and fact checks in the verification folder.

Found by this search, in no fix entry:

- `site/data/paths.js`, line 196 (the AWS Professional Services round of the delivery sheet): "7 of 9 reports describe Leadership Principle questions and 6 of 9 a phone screen on cloud basics" (the claim of RE-18).
- `site/data/q/discovery.js`, line 179 (quiz explanation): "GitLab's variant adds a second P, Partner, to MEDDPICC" (the phrase of RF-1 and RF-15).
- `site/data/interview/oa-topics-2.js`, line 188: "Its software engineer test has had a built-in AI assistant since January 2026, but no page says that the support or consultant tests do" (the claim of RF-8).
- `research/39-online-assessments-and-screening-tests-2026-12-23.md`, line 235: "No unauthorized tools; the SDE test has had an AI assistant since January 2026" (the claim of RF-8).
- research/36, line 208: "a phone screen on cloud basics in 6 of 9, some coding in 4 of 9 (3 of them say no LeetCode)" (RE-18 and RE-19).
- research/36, line 232: "(Leadership Principles in 7 of 9 reports, cloud basics in 6 of 9)" (RE-18).
- research/36, line 249: "5 of 10 named forward deployed employers (Palantir, Scale AI, Honeycomb, Ramp, Anthropic)", for working in code you did not write (RE-28).
- research/36, line 255: "Veeva's personality test (required in all 22 of its presales consultant postings that print their steps)" (RE-31).
- `research_notes/Online assessments and screening tests/employers-a-to-e.md`, line 135: "a phone screen mixing cloud basics and Leadership Principles in 6, some coding in 4" (RE-18 and RE-19).
- `research_notes/Solutions GTM question bank/scoring_se_partner.md`, line 227: "`se#t-delivery` itself counts some coding in 4 of 9 ProServe reports" (RE-19).
- `research_notes/Solutions GTM question bank/scoring_impl_gtm.md`, line 81: "MeridianLink: video interview that may include an exercise" (RE-35).
- `research_notes/Employer cards ElevenLabs to Oddball/g1-ai-and-deployment-roles.md`, lines 20 and 21: Honeycomb's "1 to 3 small features or fixes in older code", cited to the LeadDev slides, whose link returns 404 (RE-2 and RE-29).
- `coverage_fde_implementation.md`, lines in no RE entry: 30 ("Debugging code that somebody else wrote appears at 5 of 10 named employers"), 35 ("Honeycomb: a code exercise in older code, then a talk about your change"), 64 ("Honeycomb: a take-home in older code", with the slides link), 131 ("Honeycomb: a change in older code that you then explain"), 271 ("Ashby: 60 minutes, in 2 of its 4 postings"), 511 ("Phone screen that mixes cloud basics with LPs | 6 of 9 (R1, R2, R3, R4, R6, R8)") and 538 ("The one-hour phone screen on cloud basics and your own tools (6 of 9)").
- `coverage_se_presales.md`, line 61: "Google Cloud customer engineer: general cognitive ability, role-related knowledge, and Googleyness and leadership" (the claim that RE-7 softens in the site).
- `research_notes/Solutions and GTM prep verification/se_guide_tags_and_topics.md`, a change log that quotes the old wording: line 31 (Veeva "in all 22"), 34 (Palantir's timeline for students, without "engineering"), 42 (the Clay posting), 49 (the two reasons for a no), 54 (Veeva and Google's general cognitive ability interview), 57 (Ashby's 60-minute mock call in 2 of its 4 postings), 71 (the ProServe counts), 91 (the honeycomb source) and 99 (the clay_job source). A record; it was not edited.
- Dated records with the old wording: `research/17-knowledge-verification-2026-12-16.md` line 218 (Cisco's posting, "licensing and order support"); `research_notes/knowledge-check-2026-12-22/claims-6-design-solutions.md` lines 428 (Mistral, "both kinds of job") and 475 (MeridianLink, "video interview"); in the verification folder, `se_guide_part1_facts.md` lines 117 (Mistral, "both kinds of job") and 152 ("how many people reached it last year"), and `se_guide_part2_facts.md` lines 41, 93 and 251 ("since January 2026" on Amazon's AI assistant) and 156 (MeridianLink's "video interview"). The earlier fix logs in the same folder, `fixes_applied_se_guide.md` and `fixes_applied_study_guides.md`, and `revops_facts_and_salesops_check.md` quote old wording too, as records.

## 4. Checks

| Check | Before the first edit | After the last edit |
|---|---|---|
| `node check-data.js` | 2 problems: `data/guide/changes.js` is not listed in `data/files.js`, and `linux#kernel` belongs to no subject | Four runs gave 131, 109, 60 and 57 problems, as other sessions kept working. The changes.js line is the same as before; the linux#kernel line is gone (fixed elsewhere). Every new line comes from work in progress in other sessions: "source qb... is not used" in the se, design and revops guides (in the se guide 38, then 28, then 22, then none, as that session cites them), "missing term card" in the revops guide, unused or unknown sources in the aieng and dataeng guides, and new topics that belong to no subject. One of those is `se#sfdc`: a topic that another session is adding to se-topics-2.js (not yet committed, and in none of these fixes). It needs a subject in `site/data/subjects.js`, which is outside this task, so it is left for the later step that runs `tools/subject-picks.js`. No line names a key or a text that these fixes touched, and the se guide has no unknown source, word count, table or dash problem. |
| Guide se, in the notes of check-data.js | 44 topics, 75 model answers, 30 scenarios, 47 practice questions, 161 sources | After the fixes: 44 topics, 75 model answers, 30 scenarios, 47 practice questions. At the last check: 45 topics, 76 model answers and 290 sources, with the other session's new topic and question bank sources. The one source that these fixes add is ashby_jobs. |
| `node render.js se` (scratch script) | hits: 0 | hits: 0 |
| Every changed site file loaded with node's vm and a context of `{ window: {} }` | | All parse. The se guide files load in the order of `data/files.js` (44 topics, checked date 2026-12-23); t/seloop.js, q/seloop.js, t/discovery.js, guide/solutions.js and guide/analyst.js each load on their own. |
| Every fix in place, the old text gone | | 55 of 55: 47 applied fixes, 5 entries that change nothing, the side note and the 2 copies. Checked again after the other sessions' later edits. |
| Em or en dashes in new or changed lines | | None, in all 12 files. |
| Links that the fixes add or change | | 3 of 3 open (HTTP 200): the archived Honeycomb post, Amazon job 10626473 and Ashby's job board. |

## 5. Counts

| Result | Count | Entries |
|---|---|---|
| applied | 47 | 36 RE entries; RF-1 to RF-4, RF-6 to RF-10, RF-14 and RF-15 |
| adapted | 0 | |
| already done | 0 | |
| held | 0 | |
| other fixer | 4 | RF-5; RF-11 to RF-13 (research/36, a later step) |
| count note | 10 | RE-16, RE-20, RE-21, RE-22, RE-32, RE-38, RE-48, RE-49, RE-50, RE-51 |
| no change | 5 | RE-8, RE-11, RE-14, RE-24, RE-25 |
| side note | 1 | se-topics-1.js, value |

Total: 67 rows (51 RE, 15 RF and the side note). Besides these, 2 copies of the same wording were fixed in my files, and the copies in files that I do not own are listed in section 3 for later steps. No source line was removed.
