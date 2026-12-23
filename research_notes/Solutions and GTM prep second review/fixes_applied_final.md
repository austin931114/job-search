# Fixes applied from the second review: the last set (GTM recount, enablement, hedges, survey year, sweep)

Applied on 2026-12-23, in the order the task gave: `gtm_postings_recount.md` (RX1-2, then RX1-1, RX1-3 and RX1-4), `enablement_roles_check.md` (RX2-5, RX2-6 and RX2-7, then RX2-1 to RX2-4), the hedges on the 15-minute teaching session (V-76), one line in `site/data/q/discovery.js`, the year of the presales hiring survey, a sweep for leftover wrong wording, and the site's checks. RX1-5 to RX1-9 belong to the other fixer and were not touched. Nothing in research/36 or in research_notes/ was edited except this log.

**How.** The Current, Replacement and "Lines to add" blocks were copied out of the two notes by a script, not by hand. Each edit was made by a short node script that read the file again right before writing, refused to write unless the Current text occurred exactly once (for a new source line: unless exactly one line started with the anchor, and the new key did not exist yet), refused any em or en dash, compiled the new file as JavaScript, and checked that nobody had changed the file since it was read. The anchors of the four new sources in `se-sources.js` were found by how the line starts, not by line number. Every changed file was then loaded with node's vm module in a context of `{ window: {} }`: the revops and se guides as whole guides, in the order of `data/files.js`; `paths.js` alone and together with `subjects.js` and `picks.js`; `q/discovery.js` and `q/salesops.js` alone. All of them loaded. At the end, a script confirmed that each of the 35 new texts occurs exactly once in its file. Other sessions edited `se-topics-2.js` and other files while this work went on (the file grew between two of these edits), and the hooks committed the changes as they came. None of their text overlapped a Current text, so nothing had to be adapted or held. No git command that writes was run.

**Links.** The only web pages opened were the six links that these fixes add or change. All six answered HTTP 200 on 2026-12-23: the two GitHub links to `gtm_postings_recount.md` and `enablement_roles_check.md` (both files are committed); Patreon's posting (the page names "AI Enablement Manager"); Conagra Brands' posting (the page names "Senior Automation Enablement Engineer"); Microsoft Learn's page on security and governance in Copilot Studio; and https://otexts.com/fpp3/toolbox.html#sec-accuracy (the page has the section id sec-accuracy).

**Files changed.** `site/data/interview/revops-sources.js`, `revops-topics-1.js`, `se-sources.js`, `se-review.js`, `se-topics-1.js` and `se-topics-2.js`; `site/data/paths.js` (families gtm, fde and solutions only); `site/data/q/discovery.js` (line 179 only); `site/data/q/salesops.js` (so-07 and so-10); and, in the follow-up at the end, `site/data/q/seloop.js` (sel-11) and `site/data/t/seloop.js` (three cards). Step 7's `node tools/subject-picks.js` rewrote `site/data/picks.js`, as AGENTS.md asks.

## 1. Results

Places are given by topic and field, because other sessions kept adding lines to the same files.

| Fix ID or step | File and place | Result | Note |
|---|---|---|---|
| RX1-2 | revops-sources.js, new source gtmrecount, right after the gtmcount line | applied | Done first, as asked, because RX1-1 cites it. The link opens. |
| RX1-1 | revops-topics-1.js, topic enrich, why | applied | Now cites [[gtmrecount]]. The topic's `s` field still lists gtmcount; the fix does not change it, and gtmcount still backs the 8 printed loops. |
| RX1-3 | revops-sources.js, source gtmcount, title | applied | Now "Our count: 8 printed GTM engineer loops, and notes on Clay's postings (research note, 2026-12-23)". |
| RX1-4 | paths.js, family gtm, sure | applied | The line still ends with "(Research notes 36 and 45)", as the fix leaves it. |
| RX2-5 | se-sources.js, block "Postings that say what the job is, or print one rule", right after the line that starts with `ovh: { g: OWN,` | applied | Two lines, patreon_aie then conagra_aae. Exactly one line had that start. Both links open. |
| RX2-6 | se-sources.js, block "Candidate reports", right after the line that starts with `tally_fde: { g: CAND,` | applied | New line enable_jobs. The link opens. |
| RX2-7 | se-sources.js, block "How the work is done", right after the line that starts with `psc_rfp: { g: HOW,` | applied | New line ms_cps_gov. The link opens. |
| RX2-1 | se-topics-2.js, enablement, what | applied | Replaces RE-23's version, as the note says. |
| RX2-2 | se-topics-2.js, enablement, why | applied | |
| RX2-3 | se-topics-2.js, enablement, more, item 1 | applied | The rest of the item ("For explaining one idea at three levels, see Teach me something in three minutes.") is unchanged. |
| RX2-4 | se-topics-2.js, enablement, more, item 3 | applied | |
| Step 3 | se-topics-2.js, enablement, table row 1 (Teach), third cell | hedge (V-76) | Old: "A short teaching session or training presentation, such as 15 minutes on a topic that you choose". New: the same, then " (that length is from one candidate report, and none of 11 enablement postings prints its steps) [[enable_jobs]]". The key is there because the table shows before the collapsed why. The row keeps 3 cells, and the heading row has no key. |
| Step 3 | se-topics-2.js, enablement, breaks, item 1 | hedge (V-76) | Old: "A teaching session that tries to cover the whole product in 15 minutes." New: "A teaching session that tries to cover the whole product in 15 minutes (the length in one report)." |
| Step 3 | paths.js, family fde, round enable, time | hedge (V-76) | Old: 'a lesson of about 15 minutes, or a take-home build'. New: 'a short lesson (15 minutes in one report), or a take-home build'. Lower case kept, like the other time fields in the file. |
| Step 3 | se-topics-2.js, enablement, checks, item 1 | no change | "Prepare a 15-minute session on one small task..." is a practice length, not a claim about what employers do. |
| Step 3 | se-topics-2.js, enablement, next, item 1 | no change | "Teach exactly that in 15 minutes, inside a meeting that they already have" is advice for the job itself, not a claim about interviews. |
| Step 3 | se-topics-2.js, enablement, more, item 1 | no change | After RX2-3 it says the 15 minutes is our advice. |
| Step 3 | se-topics-2.js, enablement, q and a | no change | Kept as a practice length, as the task allows. The model answer keeps its 176 words. |
| Step 4 | q/discovery.js, line 179, field e | applied | Read again first: the text had not changed. "GitLab's variant adds a second P, Partner, to MEDDPICC" is now "GitLab's variant adds another P, Partner, to MEDDPICC". |
| Step 5 | paths.js, family solutions, round manager, what | applied | "In a survey, 95% of 103 managers" is now "In a survey published in 2023, 95% of 103 managers". |
| Step 5 | se-review.js, key idea 2 "Rehearse the round you act out", d | applied | "About 71% of 103 pre-sales managers call..." is now "In a survey published in 2023, about 71% of 103 pre-sales managers call...". |
| Step 5 | se-topics-1.js, topic manager, more, item 1 | applied | "the managers in the survey used this interview" became "the managers in the survey published in 2023 used this interview". |
| Step 5 | se-topics-1.js, topic why, what | applied | "Pre-sales managers gave motivation 9.3 out of 10" became "In a survey published in 2023, pre-sales managers gave motivation 9.3 out of 10". |
| Step 5 | se-topics-1.js, topic why, next, item 13 (answer) | applied | "Trust is a good pick: pre-sales managers rated..." became "Trust is a good pick: in a survey published in 2023, pre-sales managers rated...". This is a next answer, not the model answer. |
| Step 5 | se-topics-1.js, topic leader, more, item 1 | applied | "In the survey, about 89%" became "In the survey published in 2023, about 89%". |
| Step 5 | se-topics-1.js, topic discovery, more, item 2 | applied | "managers in the survey used a separate discovery exercise" became "managers in the survey published in 2023 used a separate discovery exercise". |
| Step 5 | se-topics-1.js, topic discovery, deep, item 3 | applied | "Managers rated building trust at 9.4" became "Managers in a survey published in 2023 rated building trust at 9.4". |
| Step 5 | se-topics-1.js, topic demo, what | applied | "one of the three steps that weigh most, next to" became "one of the three steps that weigh most in a survey published in 2023, next to". |
| Step 5 | se-topics-1.js, topic demo, more, item 2 | applied | "managers in the survey used a demo exercise" became "managers in the survey published in 2023 used a demo exercise". |
| Step 5 | se-topics-1.js, topic demo, checks, item 3 | applied | "The survey's author tells companies" became "The author of a survey published in 2023 tells companies". |
| Step 5 | se-topics-1.js, topic objections, more, item 1 | applied | "Managers rated handling objections 8.6" became "Managers in a survey published in 2023 rated handling objections 8.6". |
| Step 5 | se-topics-1.js, topic value, more, item 3 | applied | "In the survey, about 52%" became "In the survey published in 2023, about 52%". |
| Step 5 | se-topics-1.js, topic sales, more, item 1 | applied | "Managers rated working in account teams 9.2" became "Managers in a survey published in 2023 rated working in account teams 9.2". |
| Step 5 | se-topics-1.js, topic sales, checks, item 1 | applied | "The survey says that this skill" became "A survey published in 2023 says that this skill". |
| Step 5 | se-topics-1.js, topic rfp, why | applied | "Managers rated filling in requests for proposal" became "Managers in a survey published in 2023 rated filling in requests for proposal". |
| Step 5 | se-topics-2.js, topic close, more, item 1 | applied | "managers in the survey asked people they knew" became "managers in the survey published in 2023 asked people they knew". |
| Step 5 | se-topics-2.js, topic leaveout, table row 6, second cell | applied | "just under 20% of managers [[survey]]" became "just under 20% of managers in a survey published in 2023 [[survey]]". The row keeps 2 cells. |
| Step 5 | se-sources.js, source survey, title | no change | It already gives a year: "(PDF, mostly late 2022)". |
| Step 5 | se-topics-1.js, topic loopse, more, item 4 | no change | Already says "mostly from late 2022". |
| Step 5 | se-practice.js, practice question 3 | no change | Already says "mostly in late 2022". |
| Step 5 | se-topics-1.js, topic why, more ("Besides the survey, values, behavior or motivation...") | no change | Gives no figure from the survey and cites no source. It refers back to the topic's what, which now has the year. |
| Step 5 | se-topics-1.js, topic leader, more, item 2 ("The survey's author says that their yes helps a lot.") | no change | Cites psc_inside, whose title already says "July 2023, the same survey". |
| Step 6 | q/salesops.js, so-07, s | sweep | "https://otexts.com/fpp3/accuracy.html" is now "https://otexts.com/fpp3/toolbox.html#sec-accuracy", the address the revops guide's source fpp already uses. The link opens. |
| Step 6 | q/salesops.js, so-10, e | sweep | "related records move to the main (master) record, and its values win, even blank ones." is now "related records move to the main (master) record, and in Apex its values win, even blank ones." The rest ("In code, copy the phone...; on the merge screen, pick the value to keep.") is unchanged. G-22 had found the text correct; the two added words only make the first sentence say what the second already implies, as the guide's dupes table does. |

**Step 5, how the places were chosen.** The se guide cites the survey (key `survey`) in 19 places. Two already give a year (late 2022), and so does the source's title. The other 17 state the survey's figures or findings with no year in the item, and each item can be read alone: subject pages show topics in another order, and the source's title shows only in the list at the end of the page or in a hover tooltip, which an iPad does not show. So all 17 got "published in 2023", each with the smallest insertion that still reads well. The same survey is also cited outside se-*.js, in `q/seloop.js` and `t/seloop.js`. Four of those places gave no date, and at the coordinator's request they got "published in 2023" too: see the section "Follow-up: survey date in the quiz and cards" at the end. Question sel-07 was left as it is, because its explanation already says that most answers in the survey are from late 2022.

**Step 3, seen outside its scope.** `se-topics-1.js`, topic teach ("Teach me something in three minutes"), a next answer added by the question bank session: "Simpro and one training job asked for 10 and for 15 minutes. [[qb1_simpro qb1_training]]". It already says that the 15 minutes is one training job, with its source, so nothing there states it as what employers do. Not changed.

## 2. Sweep results

Searched `site/data/interview/revops-*.js` and `se-*.js`, `site/data/q/salesops.js`, `t/salesops.js`, `q/seloop.js`, `t/seloop.js`, `t/discovery.js`, `guide/solutions.js`, section ana-sales of `guide/analyst.js`, and also `q/discovery.js` after step 4. The search ran before and after the two sweep edits. Each line gives what was found and what was done.

1. **"include a founder." without "or the CEO" (8 GTM engineer loops).** No match. Near matches, all fine: q/salesops.js so-43, e ("6 include a founder or CEO") and w ("6 of 8 include a founder or CEO, and a seventh a VP."); revops-review.js idea 16 and revops-topics-1.js gtmloop, why ("6 of 8 include a founder or the CEO"). They state the corrected fact.
2. **"4 of 4" for Leidos panels.** No match. revops-review.js idea 18 says "mostly in panels", and revops-topics-1.js loop says "Three of the four describe panels".
3. **"usually first" for founder calls.** No match. se-review.js says "sometimes for the first call" and se-topics-1.js says "At several small companies a founder takes the first call": different wording, not the old claim.
4. **"tests for commission analysts".** No match.
5. **"required" or "requires" next to Kin and SQL.** No match. revops-topics-2.js sqlops, why already says "basic SQL is on Kin's list of what you'll bring". revops-topics-1.js aiwork, what has "Leidos lists ChatGPT and Claude among the required skills": a different fact, about Leidos and AI tools. The other 7 mentions of Kin say nothing about SQL being required.
6. **"Since January 2026" for Amazon's AI assistant.** No match. se-topics-2.js aicoding, table row "Not in interviews", now says "In January 2026, Amazon said its technical assessments ... now let candidates work with an AI assistant". The source title amz_ai ends "(January 2026)", which is the date of the article.
7. **"how many people reached it last year".** No match. Near match, left as it is: se-topics-2.js topic pay, checks item 2 ("how many people reached the target last year") and the model answer ("How many people on the team reached their target last year?"). The old wording was a paraphrase credited to the PreSales Collective page (A-135, RF-10). Here it is our own advice on a question to ask, with no source cited in the item, so it is not the old claim. Flagged in case the owner wants the same wording as RF-10.
8. **"second P".** No match anywhere in site/data after step 4. t/discovery.js, card meddppicc, short, already says "with an added P for Partner, placed before Paper Process".
9. **"video interview" for MeridianLink.** No match. se-topics-2.js impl, more, item 3 says "virtual interview".
10. **"22" next to Veeva.** No match. se-topics-2.js assessment, why says "19 of its 32 on 2026-12-23". The other three mentions of Veeva give no count.
11. **"4 of 9" next to coding.** One match, fine: se-topics-2.js delivery, table row "The loop", "4 of 9 reports", which counts the loop, not coding. The row "Some coding" says "3 of 9 reports", and its "4 of the 9 say that there was no LeetCode or no coding question" is a different count. (Outside the sweep list, paths.js family data-analyst has "Affirm gave a case in 4 of 9 accounts": a different fact.)
12. **"Collaborative Forecasts" with no citation of sf_forecasting.** Two matches, both fine: the title of the source sf_forecasting itself, and revops-topics-2.js forecast, more, item 5, which cites [[sf_forecasting sf_map]].
13. **"Enterprise Territory Management" cited to the Help page instead of th_terr.** One match, fine: revops-topics-2.js territory, what cites [[th_terr sf_terr]].
14. **"18 of 20", "17 of 20", "16 of 20" or "14 of 20" for GTM postings.** No match after RX1-1.
15. **"support.google.com/a/answer/81126".** No match. revops-sources.js and q/salesops.js so-42 use https://support.google.com/mail/answer/81126.
16. **"otexts.com/fpp3/accuracy.html".** One match in the sweep files, q/salesops.js so-07, s: fixed (sweep, section 1). Left alone as asked, because they belong to other sessions: `site/data/guide/dc-capacity.js` lines 229 and 278, `site/data/guide/pm.js` line 1838, and `site/data/q/cost.js` line 284.
17. **"Who leads them differs by company".** No match.
18. **"6 of 8 growth operations postings".** No match.
19. **"Partial Copy" described as holding all the data.** Five matches, all fine: revops-topics-2.js bulk, table row 1 ("a Partial Copy sandbox, which copies a sample of it"); revops-practice.js P7 ("Partial Copy and Full sandboxes hold data", which does not say all of it; the second review found P7 correct); q/salesops.js so-15, e ("Use a Partial Copy or Full sandbox, because Developer sandboxes copy only the setup"); t/salesops.js card sandbox, short ("copy some or all records") and ex.
20. **A close date before the created date as an impossible value.** No match. revops-topics-2.js hygiene: the row "Impossible value" uses a billing country, and more item 1 says a rule such as close date before created date is wrong for a deal entered after it was won. revops-topics-1.js kinds has "an activity date before the created date": a planted error in a vendor's work sample, a different fact.
21. **"the main record's values win" without saying this is Apex only.** One place fixed: q/salesops.js so-10, e (sweep, section 1). Fine as they are: revops-topics-2.js dupes, table row 3 ("In Apex, the main record's values win") and breaks ("before an Apex merge"), and q/salesops.js so-33, e ("In an Apex merge, field values on the main record win").

## 3. Checks (step 7)

Run from the repository root after the last edit, in the order asked. The full outputs are in `/private/tmp/claude-501/s/096910243036/scratchpad/final/`: `step7-1-subject-picks.txt`, `step7-2-check-data.txt`, `step7-3-render-revops.txt`, `step7-4-render-se.txt` and `step7-5-serve-test.txt`.

| Check | Result | Problem lines and owner |
|---|---|---|
| `node tools/subject-picks.js` | pass (exit 0) | None. "Wrote site/data/picks.js: 225 subjects, 1332 places, 199 KB." |
| `node check-data.js` | fail (exit 1), 3 problems, none of them ours | See the list below. It counts 113 sources in the revops guide and 295 in the se guide; this work added 1 and 4 of them, all cited. |
| `render.js revops` | pass | "hits: 0 length: 341940" |
| `render.js se` | pass | "hits: 0 length: 928943" |
| `node tests/serve-test.js` | pass (exit 0) | "42 passed, 0 failed". It uses a temporary answers file, so private/ was not touched. |

The 3 problems of check-data.js, each with the file it names and its owner:

- `data/guide/changes.js: not listed in data/files.js, so no page loads it`. Another session's: `site/data/guide/changes.js` and `site/data/files.js`. It was already there in a run before the first edit of this work.
- `role analyst: topic python has no question for this role`. Another session's: `site/roles/analyst.js` lists the topic, and `site/data/q/python.js` was changed by another session at 14:44 and synced at 14:45, while the coding guide grew from 33 to 38 topics. It was not there before the first edit, and none of this work touches python questions or the analyst role's topics.
- `subjects: se#sfdc belongs to no subject`. Another session's, the solutions and GTM question bank session: topic sfdc in `site/data/interview/se-topics-2.js`, which no subject in `site/data/subjects.js` reads yet. It was already there before the first edit.

A second run of `node check-data.js`, after this log was first written, found 1 problem: `subjects: se#sfdc belongs to no subject`. The other two had been cleared by the sessions that own them. The saved output above is from the first run.

No problem names a text or key changed by the second review. The run before the first edit had 7 problems: the first and the third above, and design#llmwork, design#mlsystem, design#s-feed, design#s-pos and revops#sheettest belonging to no subject. Other sessions cleared those five during this work.

My own checks on the two guides after the edits: every [[key]] resolves (0 missing in revops, 0 in se); no table has more than 4 columns, a key in its heading row, or rows of different lengths; every model answer has 75 to 225 words (the enablement answer keeps 176); no text has an em or en dash.

## 4. Counts

- Table rows: 44.
- applied: 30 (RX1-1 to RX1-4, RX2-1 to RX2-7, step 4, and 18 in step 5: paths.js and 17 places in the se guide).
- hedge (V-76): 3.
- sweep: 2.
- no change: 9 (4 in step 3, 5 in step 5).
- already done: 0. adapted: 0. held: 0.
- Sweep phrases: 21 searched; 2 places fixed (phrases 16 and 21); the other matches were fine, for the reasons in section 2; one near match is flagged (phrase 7); four old links left alone in other sessions' files (phrase 16).
- Checks: 4 of 5 pass; check-data.js fails with 3 problems, all from other sessions' work.
- Links opened: 6, all HTTP 200.

## Follow-up: survey date in the quiz and cards

Asked by the coordinator after the report, so that the quiz and the term cards match the se guide. Four places cited the Bright Dynamics survey with no date, and each got "published in 2023", with the smallest insertion. Each file was read again right before the edit, by the same node script as above: it wrote only when the old text occurred exactly once. In `t/seloop.js` the words "In a survey of 103 pre-sales managers," occur twice, so the old texts below carry enough of the sentence to occur once. Question sel-07 was left as it is, because its explanation already says that most answers in the survey are from late 2022.

| File and place | Old text | New text | Result |
|---|---|---|---|
| q/seloop.js, question sel-11, e | In a survey of 103 pre-sales managers, 60% took formal ones | In a survey of 103 pre-sales managers, published in 2023, 60% took formal ones | applied |
| t/seloop.js, card account-executive, more | Pre-sales managers in a survey rated work in account teams | Pre-sales managers in a survey published in 2023 rated work in account teams | applied |
| t/seloop.js, card mock-demo, short | In a survey of 103 pre-sales managers, about 81% used one. | In a survey of 103 pre-sales managers, published in 2023, about 81% used one. | applied |
| t/seloop.js, card back-channel-reference, more | In a survey of 103 pre-sales managers, about 67% did this, | In a survey of 103 pre-sales managers, published in 2023, about 67% did this, | applied |

Checks, run from the repository root after the four edits:

- Both files load with node's vm module in a context of `{ window: {} }`: `q/seloop.js` defines QUESTIONS and `t/seloop.js` defines GLOSSARY.
- `node check-data.js`: pass (exit 0), "No problems found." By then the other sessions had cleared all three problems of the step 7 run. Output: `/private/tmp/claude-501/s/096910243036/scratchpad/final/followup-check-data.txt`.
- `node tests/serve-test.js`: pass (exit 0), "42 passed, 0 failed". Output: `/private/tmp/claude-501/s/096910243036/scratchpad/final/followup-serve-test.txt`.
- `node tools/subject-picks.js --check`, which only reads: "site/data/picks.js is up to date."

Counts for the follow-up: 4 applied, 0 already done, 0 adapted, 0 held.
