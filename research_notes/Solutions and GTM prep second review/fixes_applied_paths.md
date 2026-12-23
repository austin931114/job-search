# Fixes applied to the study sheets in site/data/paths.js

Applied on 2026-12-23, from 14:06:32 to 14:06:56, from the fixes RG-1 to RG-22 in `sheets_and_note36_check.md` in this folder. Only these parts of `site/data/paths.js` were changed: the job families solutions, fde, implementation, bizops and gtm, and the match pattern of the devops family (RG-19). The auto-sync committed the edits in 1e88d0b, 99b1676 and 8aac32c. RG-23 to RG-46 change research note 36 and are left for a later step.

How each fix was applied: a short node script read the file again right before each edit. It wrote only when the Current text occurred exactly once, inside the family the fix names, and only after the new text had loaded with node's vm module and a context of `{ window: {} }`. Right before writing, it read the file once more and stopped if anything had changed. Nothing else in the file was rewritten or reformatted.

Another session changed paths.js at 14:06:04 (commit 58228a4, with online assessment items, one of them in the implementation aws round). All 22 Current texts were checked again after that change, and each still occurred exactly once, in its own family.

## 1. The fixes

| Fix ID | Family, round and field | Result | Note |
|---|---|---|---|
| RG-1 | solutions, round demo, what | applied | GitLab: "10 to 15 minutes of questions" is now "10 to 15 minutes of introductions and discovery". |
| RG-2 | solutions, round demo, time | applied | "45 to 90 minutes" is now "30 to 90 minutes". |
| RG-3 | fde, round code, reason of tests | applied | The test no longer "comes first". It now comes up at 3 of 10 named employers, and at ElevenLabs, according to a prep site, right after the recruiter call. |
| RG-4 | fde, round code, reason of code-puzzle | applied | Its Current text, added by another session at about 13:45, was still in the file exactly once at 14:06, before the edit. It now says that at Palantir and ElevenLabs a timed online test can come right after the recruiter call. |
| RG-5 | fde, round case, time | applied | "75 minutes to 2 hours" is now "45 minutes to 2 hours". |
| RG-6 | fde, round enable, time | applied | "30 to 60 minutes" is now "a lesson of about 15 minutes, or a take-home build". |
| RG-7 | implementation, round customer, what | applied | "present it" is now "present a case, a topic you choose or a demo", and the 5 of 7 customer success jobs have "a demo or a presentation". |
| RG-8 | implementation, round customer, more and less | applied | roleplay moved from More to Less, with the reason that a mock customer call is at only 3 of 24 implementation employers, but where it appears it is a whole round of 30 to 60 minutes. |
| RG-9 | implementation, round customer, more | applied | tam-account stays More, now with a reason saying it is for technical account manager titles. The reviewer also named another way (Less, with a reason that starts "More important for technical account manager titles") and said its author may prefer to decide. The Replacement was applied as written. |
| RG-10 | implementation, round customer, reason of advise | applied | Now 10 of the 28 postings that name consulting are implementation jobs, and feedback to the product team "comes up most often in implementation jobs", without the count of 26. |
| RG-11 | implementation, round build, time and what | applied | The time is now "often a take-home", and "as a take-home or live" is now "often as a take-home". |
| RG-12 | implementation, round aws, time | applied | "45 to 60 minutes each" is now "about 1 hour each". |
| RG-13 | bizops, sure | applied | The 4 Leidos reports are now "2 from 2017 and 2018, and 2 with no date", not "mostly from before 2024". |
| RG-14 | bizops, round tech, what | applied | "Kin requires basic SQL" is now "basic SQL is on the list of what Kin wants you to bring". |
| RG-15 | bizops, round case, reason of pm-agile | applied | The reason now cites the Leidos business analyst report with Agile and Scrum questions, not a case of requirements to write. |
| RG-16 | bizops, round panel, what | applied | 3 of the 4 Leidos reports describe a panel, and the fourth calls the interview straightforward and behavioral. |
| RG-17 | gtm, round founder, what | applied | "usually first" is now "in at least 3 of them it is the first call". |
| RG-18 | gtm, round live, what | applied | The 3 live parts are now live coding, a live session on a systems problem, or a live sprint, and of the 3 technical talks only one is said to be with the CTO. |
| RG-19 | devops, match | applied | "systems engineer" now skips titles with the word GTM. The pattern part is now `release engineer\|^(?!.*\\bgtm\\b).*systems engineer\|observability`, as the file writes it. |
| RG-20 | implementation, match | applied | `integration (engineer\|specialist\|analyst)` is now `integrations? (engineer\|specialist\|analyst)`, so the plural titles land here too. |
| RG-21 | dc-tech, match | held: other family, handed over | The dc-tech family belongs to another session, and the title it fixes, Data Center Field Engineer, is a test title, not one of this review's job titles. Its Current text is still in the file once, so it can be applied as written. Until then that title lands only on fde. |
| RG-22 | bizops, match | applied | Adds `(sales\|revenue\|business\|commercial) strategy (and\|&) operations` before capture analyst. |

Every replacement was checked against the rules: no em dash or en dash, no topic named by anything but its title (none of these replacements names a topic), and no new subject id (roleplay, tam-account, tests, code-puzzle, advise and pm-agile were already in `site/data/subjects.js`). No fix contradicted its own notes.

## 2. Old counts that other reviews changed

After step 1, every text of the five families was searched: about, sure, the round names, times and what texts, every reason, ask and link (141 texts), and also the raw lines of their blocks.

| Old count | Facts from | What the five families say after step 1 | Result |
|---|---|---|---|
| "6 of 8" GTM engineer loops with a founder | RA-12, RA-19 | Only the gtm founder round counts it: "6 of 8 printed loops have a call with a founder, the CEO or another executive". That counts a founder or the CEO, so it agrees with the fact. No text says that 6 of 8 include a founder. | nothing to fix |
| Leidos panels in "4 of 4" reports | RA-3, RA-15 | RG-16 fixed the bizops panel round. No other Leidos panel count is in the five families. | fixed by RG-16 |
| The founder call "usually first" | RA-30 | RG-17 fixed the gtm founder round. No other "usually first" is in the five families. The fde final round's "Sometimes it is the first call" is about 18 of 25 forward deployed jobs, which P-33 marks Correct. | fixed by RG-17 |
| Growth operations counts of 8 postings, after G7 | RB-1, RB-3, RB-7, RB-8, RB-16 to RB-26 | The bizops sure text says only "8 postings". The five families give no count of pipeline tracking or reviews, market research, competitor intelligence or PWin, executive reporting, or proposal sections. | not found |
| Kin "requires" SQL | RC-23 | RG-14 fixed the bizops tech round. No other text names Kin. | fixed by RG-14 |
| ProServe or delivery reports with some coding in "4 of 9" | RE-18, RE-19 | Not found. The aws round counts only Leadership Principle questions (7 of 9) and the phone screen (6 of 9). | not found |
| Veeva and its personality test | RE-31 | Veeva is not named in the five families. | not found |
| Commission math "only in tests for commission analysts" | RA-21, RB-21 | Commission math is not named in the five families. | not found |

No "same wording" fix was needed.

Two things seen and left as they are:

- RG-14's new wording, like RC-23's for the guide, puts basic SQL on Kin's list but does not mention its "or the ability to pick it up quickly" option. It no longer says "requires", which is what the fix was for.
- The aws round says "6 of 9 a phone screen on cloud basics". RE-18 rewords the guide's version of that count to "6 a phone screen, which in 4 of them mixed technical questions with the principles". P-50 in `sheets_and_note36_check.md` marks the sheet's wording Correct, and this count was not on the list for this step.

## 3. Title routing

Checked with the real `findJobs` of `site/map.js`, loaded with node's vm module together with paths.js: a family's match pattern first, then the words in its name, short and also. "Before" is paths.js as it was right before the first edit (14:06:27). "After" is the file at 14:09, after RG-19, RG-20 and RG-22.

| Title | Should land first on | Before | After |
|---|---|---|---|
| Solutions Engineer | solutions | solutions | solutions |
| Sales Engineer | solutions | solutions | solutions |
| Junior Sales Engineer | solutions | solutions | solutions |
| Associate Solutions Engineer | solutions | solutions | solutions |
| Presales Consultant | solutions | solutions, implementation | solutions, implementation |
| Partner Solutions Architect | solutions | solutions | solutions |
| Forward Deployed Engineer | fde | fde | fde |
| Foundry Deployment Strategist | fde | fde | fde |
| Implementation Engineer | implementation | implementation | implementation |
| Implementation Analyst | implementation | implementation | implementation |
| Integration Engineer | implementation | implementation | implementation |
| Product Enablement Engineer | fde | fde | fde |
| Delivery Consultant | implementation | implementation | implementation |
| GTM Engineer | gtm | gtm, bizops | gtm, bizops |
| Sales Operations Analyst | bizops | bizops | bizops |
| Revenue Operations Analyst | bizops | bizops | bizops |
| Growth Operations Analyst | bizops | bizops | bizops |
| GTM Systems Engineer | gtm | devops, gtm, bizops | gtm, bizops |
| Integrations Engineer | implementation | no family | implementation |
| Sales Strategy and Operations Analyst | bizops | no family | bizops |

After the fixes, all 20 titles land first on their family. Before them, 3 did not: GTM Systems Engineer landed first on devops, and Integrations Engineer and Sales Strategy and Operations Analyst landed on no family.

The devops family's own also list still lands first on devops, as before: Site Reliability Engineer (devops), Platform Engineer (devops, data-eng), Cloud Operations Engineer (devops) and Infrastructure Engineer (devops).

Wider check, as in the reviewer's `route_cmp2.js`: the 85 also titles of all 23 families, and 355 titles in all (the titles of the saved postings in `career-data/jds`, the title cells of the tracker and the pipeline, and the 20 above). Only the 3 titles above changed. Of the also titles, only GTM Systems Engineer changed.

Other test titles, for the record. Systems Engineer (devops, gtm) and Senior, Linux, Cloud and Network Systems Engineer (devops) did not change. Revenue Strategy & Operations Analyst and Business Strategy and Operations Manager now land on bizops, and before on no family. Commercial Strategy and Operations Lead now lands on bizops, then pm, and before on pm only. Integrations Specialist and Integrations Analyst now land on implementation, and before on no family. Data Center Field Engineer still lands only on fde, because RG-21 is held.

## 4. Checks, before and after

- `node check-data.js`, run from the repository root:
  - Before: 57 problems at 14:04, and 56 problems at 14:06:27, right before the first edit. The one fewer came from the other session's change at 14:06:04. Neither run had a line that names paths.js or a job family.
  - After the last edit, at 14:09: 79 problems. No line names paths.js or a job family (the checks of the study sheets print their problems as "job ..." lines, and there are none). The 23 more are all "interview se: source ... is not used": 26 new lines for qb1_ sources, and 3 lines for qb2_ sources gone. They come from another session's unfinished work on the se guide, whose sources went from 187 to 203 in the same minutes. The study map line is the same before and after: 216 subjects, 23 job families, 143 study sheets.
- Parse check: paths.js loads with node's vm module and a context of `{ window: {} }`, with 23 job families and 4 kinds. The same check ran on the new text before each of the 21 writes.
- After the last edit, every Replacement of RG-1 to RG-20 and RG-22 occurs exactly once in the file, and none of their Current texts is left. RG-21's Current text occurs once.
- Not run, as asked: `tools/subject-picks.js` and `serve.js`.

## 5. Counts per result

- applied: 21 (RG-1 to RG-20, and RG-22)
- adapted: 0
- already done: 0
- held: 1 (RG-21: other family, handed over)
- same wording: 0
