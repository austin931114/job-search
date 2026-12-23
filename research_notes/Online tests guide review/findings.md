# Review of the online tests guide, 2026-12-23: one row per claim checked

What was reviewed: the material that the session "Online assessments and screening tests" added on 2026-12-23: the guide `site/interview.html?guide=oa` (files `site/data/interview/oa-*.js`), the quiz `site/data/q/oatests.js`, the term cards `site/data/t/oatests.js`, the 8 subjects in the group "Online tests and screens" (`site/data/subjects.js`), the links in `site/data/paths.js`, the section `ai-rnd` that the subject `rounds-ai` reads (`site/data/guide/ai-rounds.js`), research note 39 and the report `reports/Online assessments and screening tests.md`.

How: each claim was checked against the vendor's or employer's own page where one could be opened on 2026-12-23, and against the employer cards in `career-data/interview-prep/`. A claim counts as wrong when the source says something different, as outdated when the source changed in 2025 or 2026, and as unsupported when the cited source does not say it. Line numbers are those of the files before this review (commit `9294e90` and its parent). Candidate reports are labeled as such.

Verdicts: **OK** (the source says it), **Wrong**, **Outdated**, **Unsupported**, **Privacy** (the text stated or implied the owner's own status, which the brief keeps out of the public repository), **Gap** (missing coverage). Fixes say where the change was made. The seven fact-check reports in sections 4 to 10 were written by helpers working in parallel and use their own words: **Correct**; **Overstated** (true in part, or surer than the source); **Unverified** (no readable source confirms it); **Mislabeled source** (true, but the cited page doesn't say it); **Wrong**; **Outdated**. Section 11 sorts practice items into **Close paraphrase**, **Generic** and **Original**. Their line numbers and abbreviations are explained at the top of each report.

**Counts.**

- Sections 4 to 10: 304 claims. 201 were correct. 103 were not right as written: 13 wrong, 40 overstated, 27 citing a page that doesn't say it, 18 unverified and 5 outdated. Of the 103, 92 were fixed in the site files; a second check found 10 of those only partly done, and they were finished afterwards. The other 11 concern only research note 39 and the raw notes (see "Research note and report" at the end).
- Section 2: 19 employer claims checked against the cards. 2 were right; the other 17 were changed.
- Section 3: 9 other checks; 1 was right and 8 led to changes. Two of the errors found in sections 2 and 3 were made during this review (E18, a wrong review link, and O6, a wrong page address), and both were fixed.
- Section 1: 8 lines that tied the guide to the owner's own status, all removed.
- Section 11: 25 practice items and quiz questions checked for copying. 2 were close paraphrases of Wonderlic items and 1 was borderline; all 3 were replaced.
- Section 13, added after the review: 14 checks for the new topic "A phone as a second camera". 12 were right. 2 led to changes: the guide's Sovos phone line lost its source when the Sovos card dropped the report, so it was removed, and a source title gave a day that the card no longer supports. The research-note helper's doubt about Lumen's 3 days was checked, and the guide was right.
- Section 14, added after the review: 7 checks on the four-fifths rule and a Vervoe link, passed on from other reviews. 4 were right. 2 were outdated and fixed: the rule appeared in 5 places without the EEOC vote of 2026-12-08, and 2 raw notes now carry a correction. The dead Vervoe page had already been removed, and nothing cited it.

## 1. The owner's details in public files

| # | Claim (short) | File:line | Source checked | Verdict | Fix |
|---|---|---|---|---|---|
| P1 | A Can skip reason for USA Hire that rested on the owner's own work eligibility (idea "Skip only with evidence", source `cfr73`) | `site/data/interview/oa-review.js:22` | The brief's rule on the owner's citizenship, residency and clearance status; the tracker `career-data/data/applications.md` (no federal job, 2026-12-23) | Privacy | Now: USA Hire tests only federal applicants, and no federal job is in the tracker. Source `usahire`. |
| P2 | A sentence on whether county jobs are open to the owner, based on the owner's own status | `site/data/interview/oa-topics-3.js:153` | Same rule; tracker rows for local governments | Privacy, and Outdated (a sixth local government row, Town of Vienna, was added 2026-12-23) | Sentence removed; the count now names all six rows and says Vienna is not yet checked. |
| P3 | Federal USA Hire row: a reason drawn from federal eligibility rules, read against the owner's own status | `site/data/interview/oa-topics-3.js:229` | Same rule; tracker | Privacy | Reason is now that no federal job is in the tracker. |
| P4 | Police, sheriff and 911 exams: a reason drawn from eligibility rules, read against the owner's own status | `site/data/interview/oa-topics-3.js:230` | Same rule | Privacy | Reason is now that they are outside the target roles; the typing and polygraph steps are named. |
| P5 | Sources `ffx_faq` and `cfr73`, cited only for eligibility | `site/data/interview/oa-sources.js:83, 105` | Unused after P1 to P4 | Privacy | Both sources removed. |
| P6 | The same kind of statement about the owner's own eligibility in the Fairfax, public safety and USA Hire rows, and a row on a federal eligibility rule | `research/39-online-assessments-and-screening-tests-2026-12-23.md:301, 303, 310, 314` | Same rule | Privacy | Phrases and the federal rule's link removed; USA Hire is Can skip because no federal job is in the tracker. |
| P7 | Same four statements in the report | `reports/Online assessments and screening tests.md:208, 223, 239, 240` | Same rule | Privacy | Same fix; line 208 now notes the unchecked Town of Vienna row. |
| P8 | An eligibility analysis tied to the owner's own status (19 lines in sections 3, 4 and 6) | `research_notes/Online assessments and screening tests/government-tests.md:5, 155, 158, 167, 168, 176, 185, 192, 197, 199, 203, 204, 208, 209, 214, 215, 220, 250, 256, 259, 263` | Same rule | Privacy | Text moved verbatim to `private/online-tests/work-eligibility-county-notes.md` (git-ignored); the public note keeps the test and background check facts. Older commits still hold the old text; rewriting history is the owner's decision. |

## 2. Employer claims, checked against the employer cards

The cards in `career-data/interview-prep/` were read on 2026-12-23 between 15:30 and 16:55, while another session was still rewriting them, so a card line can differ from what is quoted here. Pages marked "read" were opened directly on 2026-12-23. Glassdoor pages were not opened directly; counts from them rest on the cards' search summaries.

| # | Claim (short) | File | Source checked | Verdict | Fix |
|---|---|---|---|---|---|
| E1 | "About 35 employers from A to E were never searched" | `oa-review.js` idea 1; `oa-topics-1.js` likely, why; `oa-topics-3.js` outofreach | 44 A to E cards dated 2026-12-23, which add tests at Alarm.com, Beam, BJAK, Boomi, Chainguard and Databento | Outdated | Reworded in all three; the new topic "Test steps at your other employers, from their cards" lists what the cards found |
| E2 | "About a dozen" employers describe a work task | `oa-review.js` idea 2; `oa-topics-1.js` worktask, why | Cards: more than 20, often "if applicable" | Wrong (undercount) | "More than 20", with the cards as source |
| E3 | Hilton video "in about six reports"; "a 2023 Hilton report mentions an Excel test" | `oa-topics-1.js` likely, row 4 and answer; `oa-topics-2.js` excel, why | Hilton card sources [4] [7], two Glassdoor pages read as search summaries; its Excel claim rests on an AI-written prep page that says it is not a verified account | Wrong | 4 of 9 analyst reports, 3 naming HireVue; the Excel claim removed, and Lumen's FAQ (Excel among the skills its Vervoe test checks) and a March 2026 Leidos report used instead |
| E4 | AI interviewers: "None is confirmed at an employer in your tracker" | `oa-topics-2.js` aiint, why | Lumen FAQ; Built In Colorado copy of a Coinbase posting, read: for select roles Coinbase is piloting an AI tool "to conduct initial screening interviews", and won't use AI to make employment decisions (posting removed 2025-11-24) | Wrong | Rewritten with both. The Optum card's "AI-based coding round" (LeetCode, February 2026) was left out: LeetCode refused automated reading (403) |
| E5 | Coinbase engineering test is AI-assisted since March 2026 | `oa-topics-1.js`, `oa-topics-3.js` | Coinbase card: a May 2026 software engineer still had one CodeSignal problem besides the AI-assisted round (PracHub) | OK, detail missing | Not added: Less important |
| E6 | Salesforce HackerRank "by report"; Salesforce AI rule from `sf_tips` | `oa-topics-1.js` likely, row 2; `oa-topics-3.js` airules | Trailhead roadmap, read: "Milestone 3: HackerRank Take-Home Assessment", timed and asynchronous, no length given; Salesforce blog of 2025-08-13 (report a6 row 30, Correct) | Outdated (platform); OK (AI rule) | Row 2 now cites the roadmap. The Salesforce card no longer states the AI rule, so the card, not the guide, is behind |
| E7 | Comcast, Affirm and Micron use HackerRank "by report" | `oa-topics-1.js` likely, row 2 | Cards: Comcast's reports are old; Affirm's analyst test names no platform (a prep site says HackerRank); for Micron a prep site says HackerRank and a test-prep seller says SHL | Overstated | "Comcast in older reports, and Affirm and Micron by prep sites" |
| E8 | Personality tests: "No employer in your tracker is confirmed to use one" | `oa-topics-2.js` personality, why | Cards: Freestar's form asked about the Culture Index Survey; Sovos names Criteria and an April 2026 report describes a personality part; Shopify reports one; Keeper has 1 report and a prep site naming PI | Overstated | Rewritten with each, ending "No employer's own page names the test it uses" |
| E9 | CoderPad, Karat, Codility and TestGorilla not known at your employers; Codility "Optum has 1 report" | `oa-topics-1.js` why lines of the four topics | Cards: CoderPad for a Coinbase SQL screen and for Onebrief and Fieldguide engineers, and by a prep guide for ElevenLabs; Karat at CircleCI (2025); Codility at Inovalon (internship, undated) and Shift5 (2020), while the Optum card has none; TestGorilla at BJAK, in at least 2 reports | Wrong | All four rewritten |
| E10 | Work-task table: BJAK and Capital One "Not stated"; Honeycomb "reports ... 1 to 3 hours, within 48 hours" | `oa-topics-1.js` worktask, table | BJAK posting (only "an online assessment or practical task"; 30 minutes to about 3 hours and TestGorilla come from candidate reports); Capital One FAQ, read: a Virtual Job Tryout that takes 20 to 45 minutes on average, depending on the role; one October 2025 report of about 9 days for the Data Science Challenge; Honeycomb's VP of Engineering in a 2025-04-22 newsletter interview, read: a coding challenge with a time window, sent back as a zip file or a pull request in a private repository, then a debrief with two team members, no length given | Gap, and Mislabeled source | Rows rewritten; the 48 hours now credited to the prep site |
| E11 | Carrot and Recidiviz "print" a take-home | `oa-topics-1.js` likely, row 1 | Recidiviz's form for this job: live SQL and pandas; Carrot's posting, read: a 60-minute performance task with no format given | Overstated | Recidiviz taken out of the take-home list; Carrot named as a 60-minute performance task |
| E12 | Capital One "names CodeSignal on its own page, and about 7 candidate reports agree" | `oa-topics-1.js` codesignal, why; likely, row 3 and answer | `c1_aiml` is the page for AI and machine learning engineers; for data science CodeSignal is candidate-reported | Overstated | Reworded in all three places |
| E13 | ElevenLabs CodeSignal "by one prep site" | `oa-topics-1.js` likely, row 3; codesignal, why | ElevenLabs card: only Aced's guide names CodeSignal; the candidate report calls the test "CodeSignal-style" | OK | Now "one prep guide", with its source |
| E14 | AI-rule exceptions are only Coinbase and Clipboard | `oa-topics-3.js` airules, why | Sardine engineering blog of 2025-06-11, read: search engines and AI assistants "encouraged" in its coding interview, a format it was trying; Carrot posting, read: no rule on AI in interviews, only that it values people who use AI thoughtfully at work | Gap (Sardine) | Sardine added. Carrot not added: its card's "welcomes careful use" overstates the posting |
| E15 | Leidos: "US analyst reports show no test" | `oa-topics-3.js` outofreach | Leidos card (current): 4 of 11 Reston financial analyst reports, October 2023 to March 2026, describe a group case, and one of them an Excel question | Overstated | Reworded |
| E16 | Twilio: "one October 2026 report had a live Karat round" | `oa-topics-1.js` hackerrank, karat and upcoming | Twilio card: the detail came from a search summary of a Glassdoor page, and the card dropped it in a later revision (commit c44e90f) | Unsupported | Removed in all three places; source `twilio_gd26` replaced by the Twilio card |
| E17 | Twilio test length | `oa-topics-1.js` hackerrank and upcoming | Twilio card (current): 90 to 120 minutes for 1 to 3 mostly medium problems in 2021 to 2024 reports; three mediums in 50 minutes and about 3 hours (2025) in two other software engineer II reports | Outdated | Added |
| E18 | Source `sovos_gd` linked review RVW102124233 | `oa-sources.js` | Sovos card source [8]: the April 2026 report is RVW103695226 | Wrong link, made earlier in this review | Fixed |
| E19 | Test steps the guide never mentioned (about 60 employers) | the guide | The cards' interview steps | Gap | New topic "Test steps at your other employers, from their cards" (Less important), in the subject Online tests |

## 3. Other checks made in this session

| # | Claim (short) | File | Source checked | Verdict | Fix |
|---|---|---|---|---|---|
| O1 | Vervoe "can skip": only Leidos Australia uses it | `oa-topics-3.js` outofreach | Lumen FAQ, read 2026-12-23: a Vervoe skills assessment for some roles, due at the latest within 3 days of applying, and only finishers are considered | Wrong | New More important topic "Vervoe: a skills test that mixes video, writing and code", from Vervoe's help center (report a3) and Lumen's FAQ; the Can skip row now points to it |
| O2 | No topic prepared the four tests coming up | the guide | Lumen, Twilio, Sovos and Keeper cards | Gap | New first topic "Your tests coming up: Lumen, Twilio, Sovos and Keeper" (More important), and a PI Cognitive topic for Keeper |
| O3 | `rounds-ai` (`site/data/guide/ai-rounds.js`): Twilio "no AI help in live interviews"; Navy Federal "2026 page"; Sovos "Probably an aptitude test ... (our guess)"; Coinbase "We read only a summary"; Lumen "best done within 3 days" | `ai-rounds.js` section `ai-rnd` | Twilio policy PDF and Navy Federal pages (report a6); Sovos card; Coinbase post of 2026-07-13; Lumen FAQ | Incomplete, Outdated | Twilio row adds disclosure, the ban on avatars, deepfakes and third-party agents, monitoring and "may lead to disqualification"; Navy Federal "undated page, read 2026-12-23", no penalty, and the assessment rule from its FAQ; Sovos from evidence; Coinbase cites its own post; Lumen's deadline exact |
| O4 | Twilio and Navy Federal "ban AI in live rounds"; Twilio's test "must be done on your own" | `site/data/paths.js` (AI engineer coding round, software engineer test round) | Twilio policy: "candidates should complete it independently"; Navy Federal: "Avoid using AI tools or other external assistance" | Overstated | "Twilio bans AI help in live interviews and asks you to disclose AI that significantly shaped your work, Navy Federal asks you to avoid AI tools or outside help"; "should be done on your own" |
| O5 | Sovos's oa-speed reason ("names Criteria ... as its test vendor"); Coinbase's "30-minute cognitive test for all roles"; no Keeper step on the implementation sheet | `site/data/paths.js` | Sovos card; Coinbase blog of 2024-03-19 (report a6 row 18); Keeper card | Overstated, Gap | Sovos and Coinbase reasons rewritten; Keeper's reported test added to the implementation recruiter round |
| O6 | Source `navy_int`: I first gave it a wrong address | `oa-sources.js` | Navy Federal interview guidance page | Wrong, my own error | Fixed before publishing to any page |
| O7 | Two items were close paraphrases of Wonderlic items (the people-and-days item in `oa-practice.js` and the train item in the Wonderlic topic), and a third shared a Wonderlic item's setting (the discounted shirt) | `oa-practice.js`, `oa-topics-2.js` | Report a9 | Copied (2), borderline (1) | All three replaced with new settings and frames: two printers working together, a backup job's speed, and a laptop bag at 10% off |
| O8 | CodeSignal monthly update rows (January, July, October, November 2026) | `oa-topics-1.js` cschanges | support.codesignal.com refused automated reading (403) | Unverified | Kept, and the topic now says these rows rest on search summaries |
| O9 | Exiger names Karat and HackerRank | `oa-topics-1.js` likely and karat | Greenhouse API, Technical Recruiter posting, updated 2026-11-04: "platforms such as Karat and HackerRank" (reports a2 and a6) | OK | Kept, now worded as "an Exiger recruiting posting lists it", roles not said |

Left unchecked: the Town of Vienna row (added by another session on 2026-12-23); OPM's USA Hire help pages, which refused automated reading, so "timed" stays unverified in the research note; the court docket of the Colorado suit; a June 2026 Connecticut AI hiring law that a law firm alert mentions and the guide doesn't cover.

## 4. CodeSignal and HackerRank (report a1)

**Status.** A second check of the site files, at about 17:15, found that of the 19 rows not marked Correct, 15 were fixed and 4 only partly (rows 12, 18, 21 and 47). Those 4 were finished afterwards: the data analyst test round in `paths.js` (outside apps are only for exploring the files), the July and December rows of "What CodeSignal changed in 2025 and 2026" with its checks and model answer (now credited to prep sites and search summaries), and the title of `hr_detect` (an unsigned marketing article). The practice tip in the ranking table no longer assumes that the first GCA tasks are the easiest (row 2).

**CodeSignal and HackerRank claims in the online tests guide: fact check, 2026-12-23**

**Headline:** Most claims hold. I found 3 plain errors and 1 outdated claim:
- HackerRank's desktop app names Cluely and Ultracode, not InterviewCoder.
- HackerRank shows your own output on hidden cases, so "you can't see them" is wrong.
- HackerRank row order only counts when the task asks for an order.
- AI Fluency grades: since October 2026 HackerRank gives none on single-file Coding questions, so the guide's claim is outdated.

**Unverified:** Several CodeSignal monthly-update rows. support.codesignal.com refused every automated read (HTTP 403). I used search-engine text of those pages instead and did not work around the block.

I changed no files and ran no git.

**Files**:
- T1 = `site/data/interview/oa-topics-1.js`
- T2 = `site/data/interview/oa-topics-2.js`
- T3 = `site/data/interview/oa-topics-3.js`
- R = `site/data/interview/oa-review.js`
- P = `site/data/interview/oa-practice.js`
- S = `site/data/interview/oa-sources.js`
- Q = `site/data/q/oatests.js`
- C = `site/data/t/oatests.js`
- N = `research/39-online-assessments-and-screening-tests-2026-12-23.md`

**Sources:**
- CS = https://support.codesignal.com/hc/en-us/articles/ + id (search-engine text only, see above).
- EX = https://app.codesignal.com/explore-assessments. This is CodeSignal's public catalog, read in the Browser pane on 2026-12-23. The page shows no date.
- HRC = https://candidatesupport.hackerrank.com/articles/
- HRS = https://support.hackerrank.com/articles/
- HRK = https://hackerrank-knowledge-base.help.usepylon.com/articles/
- HackerRank dates are each page's own "last updated" marker.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | GCA: 4 tasks in 70 min, all open at once, any order, one sitting, clock never pauses | T1:74,164,244,248-249; R:39; Q:542; N:45 | EX (1 h 10 m, 4 tasks); CS 360040370853, 360046708714 | Correct | None |
| 2 | GCA tasks get harder in order; task 4 is the hardest; the second half decides | T1:40,244,280 | CS 360040370853 | Overstated | CodeSignal says the 4 tasks vary in difficulty and gives no order. N:322 already lists this as unchecked |
| 3 | Only submitted code counts; best submission of each task graded; unlimited submissions | T1:262,270,280; R:8; P:15-16; Q:542-547; N:45 | CS 360051960134 | Correct | None |
| 4 | Scores 200 to 600; 500+ Expert, 400-499 Advanced, 300-399 Intermediate | T1:250; N:45 | CS 1500001320521 | Correct | Text I could see: 500-600 Expert, 400-499 Advanced, 200-299 Developing. 300-399 not seen, but it fits |
| 5 | Base points per completed task in a module; bonus only for a whole module | T1:250,268,280; Q:582-599 | CS 13408542717079 | Correct | None |
| 6 | Face photo and government photo ID; camera, mic and screen recorded; recordings deleted within 15 days | T1:116,251; C:62; N:47 | CS 360039872174; https://codesignal.com/cheating-and-fraud/ (undated) | Correct | Could add that only CodeSignal reviews the data |
| 7 | Suspicion Score inputs: similarity, pastes, language switches, copying the question text, retyping | T1:251,265,280; T3:62; P:51-52; Q:547,844; C:108-111; N:47 | CS 16957476906135; cheating-and-fraud page | Correct | None |
| 8 | 1, 2 or 3 attempts per 180 days, never more than 2 in 30 | T1:77,144,252,264; R:18; Q:642,1797; C:772-773; N:48 | CS 11635510785047 | Correct | Add: the GCA allows 3; the ICA and DAA allow 2 |
| 9 | Assessment Hub shares your best verified score; Decline can't be undone | T1:83,89,263; Q:635,642,645; N:48 | CS 13261900596887; CS 1500001392002 (employer side) | Correct | Add: you can't undo it, but the employer can reactivate a declined invitation |
| 10 | Catalog lists 1,837 certified tests | T1:73 | EX shows 1,837 results, 44 job categories, 255 roles | Correct | None |
| 11 | SQL Assessment: 4 tasks in 60 min, from SELECT up to complex joins. Data Science and Data Engineering: 4 tasks in 90 min | T1:165,257; N:46 | EX pages for all three | Correct | None |
| 12 | DAA: 1 coding task and 14 quiz questions in 70 min on downloaded files, in Excel, Sheets, R or Python | T1:257; N:46 | EX (1 h 10 m, 15 tasks); CS 4407377063447 | Overstated | Outside apps are only for working with the CSV files. The coding answer is written in CodeSignal's editor, and outside IDEs are not permitted |
| 13 | ICA: one problem in 4 levels, 90 min, Level 4 forces a refactor | T1:259; N:46 | EX (1 h 30 m, 1 task); CS 19116922232983 | Correct | None |
| 14 | Google allowed for how a method works, not for solution logic; standard GCA bans AI even for syntax; no outside editors | T1:273; T3:37; Q:547; N:45 | CS 360040370993, 360051960134 | Correct | None |
| 15 | Practice area: employers can't see it, and it mirrors the real test since Oct 2026 | T1:272,299,318; N:48 | CS 21025134150423, 12984563824279 | Unverified | Employers not seeing it is confirmed. The practice area holds one question per question type, so say "the same question types" |
| 16 | 500 Kb/s; latest Chrome or Firefox | T1:116; N:48 | CS 360039872334 | Correct | None |
| 17 | Jan 2026: a rejected proctored result expires at once; new Kubernetes and AI-assisted RAG tests | T1:295; N:49 | CS 38541497611287 (search text shows AI-interview creation, Workday, easier proctoring results, new tests); EX | Unverified | The catalog has a Kubernetes Administration Assessment. It has no test named AI-assisted RAG, only a RAG Assessment and Agentic RAG Pipelines |
| 18 | Jul 2026: a score can be reshared only into a test with the same AI setting | T1:297,311,317,322; Q:632-649; N:49 | CS 43346994129047 (no page text found) | Unverified | Only prep sites repeat it |
| 19 | Sep 2026: AI interviewers ask one question at a time; Python 2 starts to retire | T1:298,312; T2:388; C:579 | CS 43885134871447 (updated 2026-11-03) | Correct | Add: one-at-a-time applies only to newly created Conversation questions. The Python 2 phase-out has started |
| 20 | Oct 2026: pastes from Cosmo's chat not flagged; new prompt-writing test; highest-scoring attempt counts | T1:299,316,322; C:108 | CS 44756135372567 (no page text found); EX | Unverified | The LLM Prompt Evaluation Assessment exists (1 h, 3 tasks). Say what "attempt" means, so readers don't take it as whole-test retakes |
| 21 | Nov 2026: minimum proctoring rule, languages limited per question, 10 custom practice questions. Dec 2026: no change for candidates | T1:300-301 | CS 45498136053015, 46002995695767 (no page text found) | Unverified | None |
| 22 | May 2025: Cosmo as full co-pilot or guided support. Apr 2026: Cosmo builds a test from a job description | T1:294,296,315; N:49 | codesignal.com press releases, 2025-05-28 and 2026-04-28 | Correct | None |
| 23 | Agentic Interviewing with Claude Code, Codex or Cursor | T1:306; N:49 | CS 38841637349015 | Correct | It is one question type inside a live interview |
| 24 | Flagged proctored attempts rose from 16% in 2024 to 35% in 2025 | T1:307; T3:73; N:47 | Press release, 2026-02-25 | Correct | It is CodeSignal's own data, described as attempt rates |
| 25 | AI Interviewer: about 15 min, by phone or browser, scored 1 to 5 | T2:388; C:579 | https://codesignal.com/ai-interviewer (undated) | Correct | Typically 15 minutes, and the employer can change it |
| 26 | Capital One names CodeSignal; 70 min, 4 algorithm questions, pass or fail, 10 days, one sitting | T1:31,59,255,258; N:50 | Capital One AI and ML tips page (© 2026) | Correct | The page says its live coding round runs on CodeSignal, the same platform as the first test. The 10 days is the window to start |
| 27 | After a connection drop on CodeSignal: reopen the same link and email the recruiter | T1:144; P:85-86; Q:1797 | CS 360046708714, 29795096108567, 360039877014 | Overstated | CodeSignal says refresh the page to reconnect. After you leave, the link can show an "Assessment not Found" error. Write to support@codesignal.com and the employer: an attempt that CodeSignal rules a technical issue doesn't count against your limit |
| 28 | GCA is still CodeSignal's main general test in Dec 2026 | T1:244 | EX default list | Correct | It is still listed first and unchanged. A separate AI-Assisted General Coding Assessment is 1 task in 1 hour |
| 29 | HackerRank: credit per hidden test case; 8 to 15 recommended; cases target boundary values and error handling | T1:336,356-357,366; P:45-46; Q:744,747; C:154,199-200; N:60 | HRC 6052652546 (about Dec 2025); HRK 3245197419 (about Jul 2026) | Correct | None |
| 30 | You can't see hidden cases, and print statements can't reveal them | T1:363; Q:738,748; C:153,156 | HRC 6052652546 | Wrong | Run Code runs the hidden cases and shows your own output and debug output, though not the expected output, unless the question setter turned that off. HackerRank suggests print statements for debugging them |
| 31 | SQL scored all or nothing by default, still so in Dec 2026 | T1:39,336,377; R:9; P:17-18; Q:693-697; C:199-200; N:60 | HRK 8826242281 (about Mar 2026); October 2026 notes list no change | Correct | Add: the employer can award partial credit by hand |
| 32 | SQL output must match exactly, including row order; 9.0 does not match 9 | T1:377,382; R:9; Q:693,697; N:60 | HRC 9680920868 (about Feb 2026); HRK 8826242281 | Overstated | Exact string match and 9.0 vs 9 are confirmed. Row order is not: when the task names no order, rows may come back in any order, and the setter chooses whether order counts. Say "order counts when the task asks for one" |
| 33 | Code never run or submitted scores nothing at time-out; switching language resets the editor | T1:332,337-338,349,358; R:8; Q:784-801,834-851 | HRC 3576626591 (about Dec 2025); HRC 9623161883 (about Feb 2026) | Correct | Add: code that was run but not submitted is graded on its last run |
| 34 | Python 3.14.2: 10 s, 512 MB, 1,024 MB with pandas, numpy and pyspark. MySQL 8.0.33 and PostgreSQL 14.3: 60 s | T1:337,357,366,384; Q:744,844 | HRC 2201684846 (about Nov 2026) | Correct | T1:384 reads as if only those two engines run. SQL Server 2022, Oracle 11g and DB2 10.5 run too |
| 35 | SQL time guide of 15, 30 and 45 to 60 min; role skill lists; what SQL (Advanced) covers | T1:166,344,391; R:16,40; N:61 | HRK 8826242281; hackerrank.com roles and skills directories (undated) | Correct | The times are advice to employers |
| 36 | Project tasks in a VS Code editor since October 2025 | T1:332; N:61 | https://www.hackerrank.com/release/oct-2025 | Overstated | October 2025 upgraded the existing project editor to VS Code 1.103.2 and let Code Repository questions into tests. Project questions existed before |
| 37 | Onboarding says whether the AI assistant is on; guarded or unguarded modes | T1:84,345 | oct-2025 notes; HRS 9416207922 (2026-12-23) | Correct | None |
| 38 | An AI button means only that the platform has an assistant | P:88 | oct-2025 notes; April 2026 notes | Overstated | The assistant is an add-on the employer switches on, and onboarding says whether it is on for that test. If the recruiter's rule differs, ask in writing |
| 39 | Paste and tab tracking on by default, plus a code similarity check | T1:339,366; T3:62; Q:1436-1451; C:62,820; N:62,268 | oct-2025 notes; HRK 7287334157 (about Jul 2026) | Correct | T3:62 cites hr_proctor for this; cite hr_oct25 |
| 40 | Proctor Mode: screenshot every 15 s (every 5 after a suspicious event), webcam image every 5 s, copy and paste off, one monitor | T1:339; C:63; Q:1441,1451 | HRS 5663779659 (about Nov 2026) | Correct | Add: webcam images only in tests that collect personal details. Proctor Mode is part of the AI add-on |
| 41 | Desktop app closes overlay tools, needs macOS 12 or later, refuses virtual machines | T1:76,117,339; N:62,268 | HRS 5973590014 (2026-12-22); HRC 5105545533 (about Nov 2026) | Mislabeled source | All three are correct, but macOS 12 is on hr_app, not hr_desktop (T1:117) |
| 42 | Desktop app names Cluely and InterviewCoder | T3:64 | HRS 5973590014 | Wrong | HackerRank names Cluely and Ultracode. Keep InterviewCoder only if Codility's page names it |
| 43 | Phone and gaze detection added in 2026 | T1:339; T3:63; N:61 | jan-2026 notes; July 2026 notes, HRS 8142080826 | Mislabeled source | Phone and tablet detection came in January 2026 (AI add-on, needs Proctor Mode). Gaze Detection came in July 2026, in limited availability. T3:63 cites only hr_jan26 |
| 44 | AI fluency grade since January 2026; candidates who barely use AI get none | T1:345; N:61 | October 2026 notes, HRS 9093711123 | Outdated | Since October 2026 there are no AI Fluency grades on single-file Coding questions. Project and Code Repository questions keep them |
| 45 | July 2026 added plan, build and review tasks, written like support tickets, to tests | T1:345 | July 2026 notes; blog post 2026-07-29 | Overstated | The release notes list them as repository tasks for Interviews, and October 2026 puts them under Interview |
| 46 | AI plagiarism model claimed at 85% precision | T3:65; Q:1446; C:820; N:62 | HRK 7287334157 | Correct | Add: it is off by default, switched on per test, needs your consent, and covers coding questions only |
| 47 | HackerRank warns its detector may flag a legitimate fast coder | T1:346; T3:72; Q:1446; C:820; N:62; S:157 | hackerrank.com/writing/ article (no date, no author) | Mislabeled source | The words are there, but only in a table in an unsigned marketing article, not a help page. Label it as vendor marketing |
| 48 | Twilio and Amazon name HackerRank | T1:30,342; T2:189; N:63 | Twilio candidate resources page; Amazon assessment FAQ (both undated) | Correct | None |
| 49 | Exiger's posting names HackerRank | T1:342; N:63 | exiger.com posting | Unverified | The text sits in an embedded application form, which I did not open |
| 50 | HackerRank's desktop app needs a computer, not an iPad | T1:112; P:27-28 | HRC 6145743949 (about Oct 2026) | Correct | Stronger: every HackerRank test needs a PC or laptop, and iPads aren't supported |

**Late-2026 rule changes:**
- **Retakes:** No change found for either vendor.
- **HackerRank:** October 2026 changed AI Fluency grading (row 44) and added AI-model controls (gap 7). It made no change to SQL scoring.
- **CodeSignal:** I could not read its October to December 2026 notes.

**What the guide lacks for these two platforms:**
- **CodeSignal's AI-assisted versions use other formats:**
  - General Coding: 1 task in 1 h.
  - Data Analytics and Data Science: 4 tasks in 90 min.
  - Data Engineering: 1 task in 1 h.
  - https://app.codesignal.com/explore-assessments?search=AI-Assisted
- **CodeSignal agentic coding tests (since April 2026):** you build with Claude Code, Cursor or Codex inside the test itself, not only in live interviews. https://codesignal.com/resource/agentic-coding-assessments-data-sheet/
- **CodeSignal invitations expire:** after 14 days by default, and the employer can reactivate an expired or declined one. https://support.codesignal.com/hc/en-us/articles/1500001392002
- **CodeSignal technical problems:** an attempt CodeSignal rules a technical issue doesn't count against your limit. Report it at once to support@codesignal.com and to the employer. https://support.codesignal.com/hc/en-us/articles/11635510785047 and https://support.codesignal.com/hc/en-us/articles/360039877014
- **CodeSignal proctoring data:** only CodeSignal reviews it, and it is not shared with the employer. https://support.codesignal.com/hc/en-us/articles/360039872174
- **HackerRank April 2026 changes:**
  - Offline tests in your own editor are discontinued.
  - Session replay records the whole browser screen.
  - Text typed and then deleted is flagged.
  - A webcam check of your face and lighting runs before the start.
  - The desktop app blocks screen mirroring.
  - https://support.hackerrank.com/articles/4368819843-april-2026-release-notes
- **HackerRank October 2026 changes:**
  - Employers choose which AI models are allowed, and a default.
  - Employers can give the assistant instructions per question.
  - Code Repository questions can open Claude Code or Codex in a terminal.
  - https://support.hackerrank.com/articles/9093711123-october-2026-release-notes
- **HackerRank rescheduling and sample test:** HackerRank does not reschedule tests itself, so ask the employer. The sample test can be retaken with a different email each time. https://candidatesupport.hackerrank.com/articles/6145743949-frequently-asked-questions-before-the-test

**Not checked (outside the listed priorities):** the Coinbase, ElevenLabs, Comcast, Affirm, Salesforce, Snowflake and Micron reports.

**Browser pane tab:** The catalog only renders in a browser, so I used the Browser pane, in its tab "tab-1". That tab now shows Exiger's careers page. The pane said the tab had earlier been on jobs.cambiumlearning.com, so the owner may want to check it.

## 5. CoderPad, Karat, Codility and TestGorilla (report a2)

**Status.** A second check of the site files, at about 17:15, found that of the 12 rows not marked Correct, 9 were fixed, 1 only partly (row 27: finished afterwards, the quick review now cites `cod_devices` and `cod_setup`), and 2 concern only the research notes (rows 9 and 19).

Files: T1, T2, T3 = site/data/interview/oa-topics-1, -2, -3.js; RV = oa-review.js; PR = oa-practice.js; Q = site/data/q/oatests.js; TC = site/data/t/oatests.js; N39 = research/39-online-assessments-and-screening-tests-2026-12-23.md; RAW = research_notes/Online assessments and screening tests/coding-platforms.md. Nothing in the repository was changed.

Access: Karat's and TestGorilla's help centers return HTTP 403 to automated reading; I read the same articles through Zendesk's public Help Center API, which gives edit dates. Codility's demo page shows bots only a browser notice. Exiger's page needs JavaScript; I used Greenhouse's job API. Codility's "Wed 16 Dec" has no year; that weekday fits 2026.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | CoderPad Screen: timed-out question auto-submitted, keeps its points; graders differ from visible checks | T1:420,424,438,439,445; Q:794,797; TC:156; N39:74 | https://coderpad.io/resources/docs/for-candidates/screen-preparation-guide/ (modified 2026-03-27) | Correct | T1:420 "questions set per question" is garbled: "a time limit on each question". |
| 2 | Full screen, 10-second grace; question text can't be copied; multiple-choice timers | T1:118,425,432,445; RAW:152 | https://coderpad.io/resources/docs/screen/tests/cheating-prevention-detection/ (2026-04-17) | Correct | Full screen only when the employer turns it on; RAW:152 "required" overstates. MC timers are on by default. |
| 3 | AI follow-up questions about your code | T1:425,441,445; N39:120 | same | Overstated | Employer opt-in: ChatGPT asks one question about part of your code and checks it. No timing stated; drop "after I submit" (T1:445). |
| 4 | Webcam proctoring in beta for Enterprise | T1:425; N39:74; RAW:153 | https://coderpad.io/resources/docs/screen/tests/cheating-prevention-detection/webcam-proctoring/ (2025-04-25) | Correct | Enterprise only, on request; "Beta" only in a screenshot. No newer page found. |
| 5 | Stack Overflow and Google allowed for programming help | T1:426,440; N39:74 | Screen guide (2026-03-27) | Correct | Add: nobody else may solve it. Silent on AI. |
| 6 | AI Assist only where the employer turns it on; Dvorak unsupported | T1:426,435; RAW:156 | https://coderpad.io/resources/docs/for-candidates/ (2026-10-16) | Correct | None. |
| 7 | Language switch on a question with a database attached | T1:433; RAW:157 | https://coderpad.io/resources/docs/for-candidates/interview-preparation-guide/ (2026-10-16) | Correct | Say why: you can lose access to the database. |
| 8 | Live pads: Ask, Edit, Plan; every prompt saved in playback | T1:427,442 | https://coderpad.io/resources/docs/interview/pads/interview-ai-assist/ (2026-07-02) | Correct | Plan is Interview only; Edit also in Screen (recap 2026-05-27). |
| 9 | AI Assist on by default in pads | N39:74; RAW:158,159 | same | Overstated | "Available on all pads by default"; an org setting decides whether it starts on or off, and the interviewer switches it per pad. |
| 10 | Browsers: Chrome, Firefox, Edge 132+, Safari 18+ | T1:118; N39:74; RAW:160 | https://coderpad.io/resources/docs/screen/more-screen-resources/supported-languages-frameworks-technologies/browser-versions/ (2025-12-04) | Correct | None. |
| 11 | Meta's AI-enabled round runs on CoderPad (prep site) | T1:430; N39:74 | https://www.hellointerview.com/blog/meta-ai-enabled-coding (undated; rollout from Oct 2025); https://coderpad.io/blog/hiring-developers/ai-in-the-interview-is-not-cheating-it-is-the-job-according-to-meta/ (2025-10-30) | Correct | CoderPad's own post confirms it; cite it. |
| 12 | Karat: 45 to 60 minutes, 10 to 20 intro, 30 to 45 coding | T1:455,459; N39:84 | https://customer-operations.zendesk.com/hc/en-us/articles/30935741301527-Candidate-Resource-FAQ (edited 2025-10-27); https://customer-operations.zendesk.com/hc/en-us/articles/30935912597655-Candidate-Resource-Interview-Best-Practices (edited 2025-04-16) | Mislabeled source | FAQ: 45 to 60, "at least half" coding; the split is in Best Practices. Cite both. |
| 13 | ChatGPT only for documentation, if you tell the interviewer | T1:459; N39:84 | FAQ | Correct | Never for an approach or solution; classic only. |
| 14 | 15 Mbps | T1:119,134,469; N39:84 | FAQ; NextGen guide | Overstated | Recommended; the FAQ says slower can work. T1:469: "a slow connection". |
| 15 | No tablets; Chrome or Firefox | T1:112,119,469; RV:17; PR:28 | FAQ | Correct | Safari may have audio or video trouble. |
| 16 | NextGen: 50 minutes, multi-file, built-in AI only, five languages, demo 48 hours ahead | T1:460,470; N39:84 | https://customer-operations.zendesk.com/hc/en-us/articles/40486716461079-Karat-NextGen-Interview-Candidate-Prep-Guide-FAQ (edited 2026-05-27) | Correct | 50 minutes is the problem block, about an hour in all. Web search is banned too (T1:470). Demo opens "up to 48 hours" ahead. |
| 17 | Scoring: progress first, optimality second, slight edge-case penalty, running free, a minute or two on a better approach, parts unlock in order | T1:455,461,473,474,475,476,480; PR:61,62; Q:934-949 | Best Practices; FAQ | Correct | Page adds: no more than a minute on the edge-case check. |
| 18 | Integrity flags don't change the score or stop the interview | T1:462; N39:84 | https://customer-operations.zendesk.com/hc/en-us/articles/30928539529623-Overview-Interview-Integrity (edited 2026-06-26) | Correct | Add: candidates are never told; the employer decides. |
| 19 | Redo: current use unconfirmed | N39:84,322; RAW:187 | https://customer-operations.zendesk.com/hc/en-us/articles/30940354526743-FAQs-for-ATS-integrations (updated 2026-08-13); https://customer-operations.zendesk.com/hc/en-us/articles/30970926262935-Karat-Greenhouse-Receive-notifications (2025-10-27) | Outdated | Still offered where the employer enables it: email after the interview, 24 hours to request, both results sent together. |
| 20 | Karat survey: 62% of 400 leaders ban AI; 38% of US firms allow it live | T3:14; RV:13; Q:1496 | https://karat.com/engineering-interview-trends-2026/ (2026-01-07) | Correct | Sample: US, India and China. 38% is a chart label. |
| 21 | Exiger posting names Karat, roles not said | T1:38,465; N39:63 | https://boards-api.greenhouse.io/v1/boards/exiger/jobs/6215240004 (published 2026-10-01, updated 2026-11-04) | Correct | Technical Recruiter: "platforms such as Karat and HackerRank". |
| 22 | Codility: 30 minutes to 2 hours, no pause, auto-submit | T1:74,490,494; N39:94 | https://support.codility.com/support/solutions/articles/205000083768-how-much-time-does-a-codility-assessment-take- (16 Dec 2026) | Correct | None. |
| 23 | Correctness and scalability tested after you finish; must compile; time used doesn't count | T1:490,495,502,508,509,510,511,515; PR:63,64; Q:984-998 | https://support.codility.com/support/solutions/articles/205000083769-how-will-my-solutions-be-assessed- (16 Dec 2026) | Correct | None. |
| 24 | Non-compiling code "ends a Codility test early" | Q:994 | same | Wrong | It can't be evaluated, so it scores nothing. Only time-out or finishing ends the test. |
| 25 | Standard libraries only | T1:497 | https://support.codility.com/support/solutions/articles/205000083776-which-libraries-can-i-use- (16 Dec 2026) | Correct | None. |
| 26 | Browsers; Chrome for recording; no phones or tablets | T1:112,120,504; PR:28 | https://support.codility.com/support/solutions/articles/205000083773-supported-browsers-and-devices (16 Dec 2026) | Correct | None. |
| 27 | Second monitor blocks proctored tests; tablets ruled out (both cited to cod_integrity) | T1:120,496,503; RV:17; N39:94 | https://support.codility.com/support/solutions/articles/205000083677-screen-setup-check-test-your-connection-camera-and-microphone-before-your-screen-assessment (17 Dec 2026) | Mislabeled source | Both true, but not on the integrity page. Cite the setup check (an extra display blocks the start under camera, snapshot or screen proctoring) and cod_devices. |
| 28 | Similarity check, over 12 million assessments, not for SQL; risk None to High, no automatic rejection | T1:496; TC:820,823; N39:95 | https://support.codility.com/support/solutions/articles/205000083614-assessment-integrity-features (16 Dec 2026) | Correct | Incomplete: also skips project, bug-fix, multiple-choice, free-form, upload and VS Code tasks, and checks only scores at the pass mark (or 40%). Risk rating is in Beta. |
| 29 | AI on or off per task | T1:496; N39:268 | same; https://www.codility.com/1p/codility-technical-assessments-with-full-ai-control/ (undated, 2026 footer) | Mislabeled source | Integrity page: account, assessment and template settings only. The AI-control page says per task in Screen; cite it. |
| 30 | Take-homes: three AI follow-ups, two minutes each | T1:212; N39:95,120 | https://support.codility.com/support/solutions/articles/205000083674-follow-up-questions-for-take-home-assessments (11 Dec 2026) | Correct | After a single-file task in Screen; copy-paste blocked; set per test. |
| 31 | 30-minute demo and 17 lessons | T1:512; N39:94 | https://app.codility.com/programmers/lessons/ (17 counted); https://www.codility.com/candidates/ (2026 footer) | Correct | Demo page refused automated reading; the candidates page says about 30 minutes. |
| 32 | Its app names "and closes" Cluely and InterviewCoder | T3:64; N39:268 | https://www.codility.com/1p/cheating-apps-detection/ (undated, 2026 footer) | Overstated | The Desktop App surfaces them for a human reviewer; nothing says it closes them. Write "flags". HackerRank part not checked. |
| 33 | Microsoft: 2 problems in 80 to 110 minutes, six threads | T1:500; N39:96 | https://www.teamblind.com/post/microsoft-codility-test-for-senior-swe-gejqpvoc (2022-01-17) | Wrong | Cited thread: 2 problems in 70 minutes. Other Blind threads (snippets) give 2 to 4 problems in 60 to 140 minutes, mostly old. |
| 34 | TestGorilla: up to 5 tests per assessment | T1:525; N39:100 | https://candidates.testgorilla.com/hc/en-us/articles/19092940874395-Comprehensive-guide-to-taking-your-assessment (edited 2026-11-18) | Correct | None. |
| 35 | Most multiple-choice tests about 10 minutes, about 30 seconds a question | T1:163,525,543,549; Q:884,894,898; N39:106 | https://support.testgorilla.com/hc/en-us/articles/9028441070619-Advanced-assessment-settings (edited 2026-11-16) | Overstated | 12, 15 or 20 questions, so 30 to 50 seconds each; 30 is the tightest case. T1:163 cites tg_guide, which gives no lengths. |
| 36 | A skip counts as wrong; no going back; no penalty for wrong answers | T1:163,525,529,536,542,549; T2:154; PR:19,20; Q:894,896 | guide; https://candidates.testgorilla.com/hc/en-us/articles/30851898009115-Common-questions-about-assessments-and-tests (edited 2026-07-20) | Correct | None. |
| 37 | Coding tests 15 to 35 minutes, scored on hidden cases | T1:525,529; N39:106 | https://www.testgorilla.com/test-library/ (2026 footer); https://support.testgorilla.com/hc/en-us/articles/9028257950619-Interpreting-a-coding-test-report (edited 2025-02-13) | Correct | Your own test runs don't count. |
| 38 | An exception, a changed signature or a timeout gives 0% | T1:529,537,545,549; RV:8; N39:106 | coding report | Correct | Whole test: an exception in any case gives 0% even if others passed; a timeout gives "0% score on the test"; a changed signature stops compiling. |
| 39 | SQLite tests reject MySQL-only commands | T1:384,538,546 | coding report | Correct | The error reads "Unsupported operand type". |
| 40 | Honesty agreement bans AI; full screen; mouse off the page hides the question while the timer runs | T1:530,539,549 | guide; https://support.testgorilla.com/hc/en-us/articles/9028797639451-Understanding-anti-cheating-measures-and-behavior-tiers (edited 2026-11-18) | Correct | All always on. |
| 41 | Webcam snapshots every 15 seconds | T1:530; T3:63 | https://support.testgorilla.com/hc/en-us/articles/58463281691419-Automatic-snapshot-analysis (created 2026-11-10) | Correct | Employer can turn them off. |
| 42 | Second monitor blocked by default since late 2026 | T1:121,530 | https://support.testgorilla.com/hc/en-us/articles/59748938934811-RELEASE-NOTES-SEPTEMBER-NOVEMBER-2026 (published 2026-12-07) | Correct | Employer can switch it off. Pages differ on whether the timer pauses. |
| 43 | ID checks since December 2025 | T1:530; N39:106 | https://support.testgorilla.com/hc/en-us/articles/44321353666715-ID-Verification (created 2025-12-12) | Correct | Add: Plus plan only, when the employer turns it on (photo ID plus live selfie). |
| 44 | Retakes only if the employer allows | T1:531 | Common questions | Correct | The link works once. |
| 45 | 1.5 Mbps down, 2 up; Chrome on a laptop | T1:121 | https://candidates.testgorilla.com/hc/en-us/articles/30851909195675-Common-questions-about-devices-and-connectivity (edited 2025-10-09) | Correct | "Laptop or desktop". |
| 46 | Practice questions don't count | T1:544; Q:894 | guide | Correct | Many tests, not every test, start with them. |
| 47 | Excel General 12 minutes (sheet basics, VLOOKUP, SUMIF), Advanced 10, Sheets simulation 60 | T2:142; Q:1747; N39:175 | https://www.testgorilla.com/test-library/software-skills-tests/microsoft-excel-general-test/ ; https://testgorilla.com/test-library/role-specific-skills-tests/microsoft-excel-advanced-test ; https://www.testgorilla.com/test-library/software-skills-tests/google-sheets-spreadsheet-simulation-test/ (all 2026 footer) | Correct | None. |
| 48 | "No going back, skip counts as wrong" cited to the Excel and Sheets pages | T2:142 | same | Mislabeled source | Those pages don't say it; cite tg_guide. The Sheets page is silent. |
| 49 | eSkill: Chrome, wired connection, close programs, scores only to the employer | T3:197; N39:175 | https://www.eskill.com/faq (2026 footer) | Correct | Edge and Firefox also listed; close apps using the connection; results and retakes come from the employer. |

Gaps a candidate would need:
1. Karat Redo: if the employer offers one, an email follows the interview; ask within 24 hours. Both results go to the employer. https://customer-operations.zendesk.com/hc/en-us/articles/30940354526743-FAQs-for-ATS-integrations
2. Codility video proctoring needs Chrome or Edge 137+ or Opera 118+, not Safari or Firefox; the clock starts after the setup check. https://support.codility.com/support/solutions/articles/205000083677-screen-setup-check-test-your-connection-camera-and-microphone-before-your-screen-assessment
3. Some Codility tests require the Codility App (macOS or Windows). https://www.codility.com/candidates/
4. TestGorilla employers can add up to 90% extra time per test: ask before starting. https://support.testgorilla.com/hc/en-us/articles/9028441070619-Advanced-assessment-settings
5. TestGorilla keeps only submitted answers at time-out: submit open-ended answers early. https://candidates.testgorilla.com/hc/en-us/articles/30851898009115-Common-questions-about-assessments-and-tests
6. CoderPad has a free sandbox without AI Assist (app.coderpad.io/sandbox); some employers add a "Request retake" button to the results email. https://coderpad.io/resources/docs/for-candidates/interview-preparation-guide/ and https://coderpad.io/resources/docs/for-candidates/screen-preparation-guide/

## 6. Criteria, Wonderlic, PI and Vervoe (report a3)

**Status.** A second check of the site files, at about 17:15, found that of the 13 rows not marked Correct, 10 were fixed, 1 only partly (row 16: finished afterwards, the Criteria topic now says Criteria publishes no wait before a retake, with its sample retake email and its 2014 post, `crit_trust`), 1 concerns only the research notes (row 42), and 1 could not be judged on the site (row 40, the tags in research note 39; see the status note at the end).

I checked this on 2026-12-23 without editing any repo file or running git. I read the Criteria PDFs with pdftotext, and the page numbers below are PDF pages. help.vervoe.com refused WebFetch (HTTP 403), so I read its public articles in the built-in browser, with no sign-in and no challenge. One vervoe.com fetch hit the tool's rate limit, and one later fetch worked.

**Main fixes:**
- Row 5: Criteria publishes ranges for 42 job families, not one.
- Row 7: PR:66 gets the Invalid Result wrong.
- Row 35: PI gives 1 attempt by default.
- Row 21: the EPP's "140 prompts" needs another source.
- Row 28: Wonderlic's guessing rule is an inference, not a vendor statement.
- Rows 41 and 42: Lumen does name Vervoe.

**Path keys**:
- T1, T2, T3 = site/data/interview/oa-topics-1.js, -2.js, -3.js
- RV = site/data/interview/oa-review.js; PR = site/data/interview/oa-practice.js
- Q = site/data/q/oatests.js; TM = site/data/t/oatests.js
- R39 = research/39-online-assessments-and-screening-tests-2026-12-23.md
- APT, PG, EFO = research_notes/Online assessments and screening tests/aptitude-and-excel-tests.md, personality-and-game-tests.md, employers-f-to-o.md

**Source keys** (vendor or employer pages, read 2026-12-23):
- CP https://criteriacorp.com/candidates/ccat-prep (undated, ©2005-2026)
- CB https://www.criteriacorp.com/files/Criteria-InfoBrief-CCAT.pdf (file 2026-06-25)
- CG https://www.criteriacorp.com/files/Criteria-ScoreReportGuide-CCAT.pdf (file 2026-11-12)
- CS https://www.criteriacorp.com/files/Criteria-Sample-CCAT.pdf (file 2026-06-23)
- CF https://www.criteriacorp.com/candidates/candidate-faqs (undated)
- CK https://www.criteriacorp.com/files/Criteria-eBook-CandidateCommunicationsToolkit.pdf (file 2026-02-26, employer email templates)
- CT https://www.criteriacorp.com/files/Criteria-AssessmentGuide-AssessmentTypes.pdf (©2025, file 2025-06-26)
- WF https://wonderlic.com/?p=37164 (2025-10-02)
- WC https://wonderlic.com/select-hiring-assessment/cognitive/ (undated, ©2026)
- WH https://wonderlic.com/test-takers/ (undated, ©2026)
- PD https://docs.predictiveindex.com/en/articles/10579885-what-is-the-pi-cognitive-assessment (2025-12-10)
- PS https://predictiveindex.com/learn/support/introduction-to-the-pi-cognitive-assessment (undated, ©2026)
- PA https://docs.predictiveindex.com/en/articles/11465247-allowing-and-viewing-multiple-cognitive-assessment-attempts (2026-07-17)
- PX https://docs.predictiveindex.com/en/articles/10579881-sending-the-pi-cognitive-assessment-to-candidates (2026-11-23)
- LF https://jobs.lumen.com/global/en/faq (no date shown)

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | CCAT: 50 questions, 15 minutes, verbal, math and logic, spatial; no calculator | T1:158,183-184; T2:13,17,31,40; RV:11,36; PR:7-8; Q:42,142,242; TM:388; R39:130 | CP; CB | Correct | None |
| 2 | CCAT: no penalty for a wrong answer | T1:158,184; T2:13,17,46; RV:10; PR:8; Q:92,442,446; TM:388 | CP | Correct | None |
| 3 | CCAT: "average" 24 right; under 1% answer all 50 | T1:170,184; T2:17; RV:11; Q:442; TM:388; R39:130 | CP; CB p.11 | Correct | CP says "average"; CB calls 24 the median. Say "median" wherever numbers are given. |
| 4 | Norm group 106,740 adults, median 24, SD 7; 31 right near the 84th percentile, 35 near the 94th | T2:25; TM:246-247,292-295 | CB p.11 | Correct | Adults 18 and over, applicants and incumbents. The percentile arithmetic checks out and is labeled. |
| 5 | The one range Criteria publishes is Management, starting at 20 | T2:25; TM:292; APT:26,73; R39:322 | CS p.2-3; CG p.5-6 | Wrong | "Criteria's public sample report lists suggested ranges for 42 job families, for example Analyst 22-50, Data Analytics and Statistics 24-50, Engineering 22-50, IT and Computing Systems 21-50, IT Support 20-50, Software Development 20-50. Employers can set their own." Close the open question at R39:322. |
| 6 | A very fast, error-free run is marked an Invalid Result | T2:27; PR:65; R39:130 | CG p.7 | Correct | None |
| 7 | The Invalid Result "guards against help" | PR:66 | CG p.7-8 | Wrong | "It means the system judges that you have taken that version before. A separate Candidate Integrity section flags signs of outside help." |
| 8 | No restarts | T2:27,32; TM:772; R39:130 | CF; CK p.15,18 | Correct | Add: only the employer can send a new link, as in CK's retake email after an invalid result (p.19). |
| 9 | Results are not shared between companies | T2:27 | CF | Correct | None |
| 10 | Employers can switch on AI proctoring | T2:27; R39:132 | https://www.criteriacorp.com/ai-proctoring (undated) | Correct | Add: candidates are told before they start. |
| 11 | About a minute at most per item, then an educated guess | T2:37 | CP | Correct | None |
| 12 | After a drop, resume with your Event ID at oda1.com | T1:144; Q:1797; APT:328 | CG p.3 (www.oda1.com); CF (ondemandassessment.com); oda1.com returns a 301 redirect to it | Correct | Use CF's wording: "open ondemandassessment.com in a new tab and enter your Event ID" (au.ondemandassessment.com for Asia-Pacific and the Middle East). Q:1797 cites HireVue's FAQ; add CF. |
| 13 | Taking the CCAT on a phone is a mistake | T2:33 | CB p.5 ("device-agnostic") | Unverified | "Criteria says any device works. A computer is this guide's advice." |
| 14 | Gap: can a Criteria test be paused? | Not stated; T1:144 implies resuming | CK p.15,18; CF | Unverified | Add: "Criteria's sample invitations say a begun assessment can't be stopped or restarted. After a drop, re-enter the Event ID to continue. Whether the clock stops is not stated." |
| 15 | Gap: an aptitude plus personality battery of about 30 minutes | Not stated | CK p.15,17; CT p.2 | Unverified | Add: "Criteria advises pairing an aptitude and a personality test and keeping the total under 40 to 45 minutes. Its sample invitation for that pair says 20 to 30 minutes, the personality part untimed at about 10." |
| 16 | Gap: retakes and verification tests | Not stated | CK p.19; https://www.criteriacorp.com/blog/how-can-i-trust-test-scores-from-remote-tests (2014-02-19) | Unverified | Add: "Criteria publishes no retake wait. An employer may send a retake link after an invalid result. A 2014 Criteria post suggests an onsite retest on a different version." |
| 17 | UCAT: 40 items in 20 minutes, no verbal part | T1:161; T2:18; T3:234; R39:126,131 | https://criteriacorp.com/assess/cognitive-aptitude/universal-cognitive-aptitude-test-ucat (undated) | Correct | None |
| 18 | CTRS Express (June 2025): 12 adaptive items, about 5 minutes, up to 60 seconds each | T2:19; TM:339-340; R39:131 | https://www.criteriacorp.com/blog/introducing-ctrse-our-fastest-cognitive-assessment-yet (2025-06-30) | Correct | None |
| 19 | Cognify: 3 games, about 10 minutes | T2:20; TM:484; R39:131 | https://criteriacorp.com/assess/cognitive-aptitude/cognify (undated); CT p.3 | Correct | Add "plus tutorials". CT lists 15 minutes. |
| 20 | Excel 365: 12 questions in about 5 minutes, or 3 simulations plus 12 in about 7; scored 1 to 20 | T2:143; R39:132 | https://www.criteriacorp.com/files/Criteria-Overview-Excel365.pdf (file 2024-04-01); CT p.9 | Correct | Optional: "with a level from Beginner to Advanced." |
| 21 | EPP: 140 prompts, about 10 minutes, 12 traits | T2:224; R39:132 | https://www.criteriacorp.com/files/Criteria-Overview-EPP.pdf (file 2026-10-23); CT p.5 | Mislabeled source | The EPP overview gives 10 minutes and 12 traits, no prompt count. Cite CT for "140 prompts". |
| 22 | Emotify: about 20 minutes | R39:132 | https://www.criteriacorp.com/files/Criteria-InfoBrief-Emotify.pdf (file 2025-10-21); CT p.7 | Correct | Three timed parts. |
| 23 | Retest gain of 0.26 SD across 50 studies, about 2 CCAT points | T2:26; R39:132 | Hausknecht and others 2007, J Appl Psychol 92(2), https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=17371085&rettype=abstract&retmode=text | Correct | 0.26 times 7 is 1.8. Research, not vendor. |
| 24 | Sovos's privacy notice names Criteria but no test | T1:33; T2:23,227; R39:12,133 | https://recruit.hirebridge.com/v3/applicationv2/JobApplylogin.aspx?cid=6875&jid=613322 (no date; read without signing in) | Correct | None |
| 25 | Wonderlic Select cognitive part: 50 items in 12 minutes, harder as it goes | T1:159; T2:54,56,60-61,68; Q:192,292,392,482,492; TM:341,388; R39:143 | WC | Correct | None |
| 26 | Then 58 motivation and 150 personality items, untimed, about 35 minutes in all; no pass mark | T2:60-61; R39:143 | WF | Correct | None |
| 27 | Scoring weighs item difficulty and the effect of guessing | T1:159; T2:56,61; RV:10; Q:492; R39:143 | WC | Correct | None |
| 28 | So a quick informed guess helps and random clicking doesn't | T2:56,68,75; Q:492,496 | WC; WF; WH | Overstated | Wonderlic publishes no guessing rule. Write: "Wonderlic weighs the impact of guessing and advises a best guess and moving on. Avoiding blind clicks is our inference." |
| 29 | A link stays active up to 14 days | T2:62,72 | WF | Correct | Add: the employer can disable it sooner. |
| 30 | Wonderlic advises against skipping to come back | T2:68,74; Q:492,494 | WF | Correct | None |
| 31 | Free sample: 5 questions in 72 seconds | T2:63; R39:143 | WH | Correct | T2:63 has no source tag; add [[wl_takers]]. |
| 32 | The classic Wonderlic average is about 20 | T2:68; R39:143 | WH | Correct | None |
| 33 | PI Cognitive: 50 items in 12 minutes, or 18 or 24 with approved extra time | T1:160; T2:54,56,60; TM:388,870; R39:153 | PD; PS; PX | Correct | PD doesn't say "approved". PS ties the longer versions to accommodations, and PX lets the admin pick time and a half or double time. Add [[pi_score]] at T2:60. |
| 34 | Only right answers count; scale of 100 to 450 | T1:160; T2:56,61,69; RV:10,37; Q:442; TM:388 | PS | Correct | None |
| 35 | Up to 3 attempts; an expired or abandoned attempt uses one | T2:62,73; RV:18; PR:31-32; Q:1797,1799; TM:772; R39:153 | PD; PA; PX | Overstated | "By default one attempt. The employer can resend it up to 2 more times. An invitation not started in time (expired), or started and not finished (abandoned), uses an attempt." PR:31 mixes the two cases. |
| 36 | The official sample test | T2:63,79; R39:153 | https://cogsample.predictiveindex.com/ (©1955-2026) | Correct | Add: "20 questions in 4 minutes 48 seconds, the real pace. One sitting, no breaks, no score conversion." |
| 37 | Gap: can you skip items and go back? | T2:69 implies it; PG:127 lists it as a gap | Sample page above; https://media.predictiveindex.com/legacy/explore/wp-content/uploads/2019/03/Cognitive-Assessment-Admin-Guide.pdf (2019) | Correct | Add: "PI's sample and its 2019 admin guide (five items a page, Previous and Next) let you move back and forth. Current docs don't say." |
| 38 | PI Behavioral: two lists of 86 adjectives, at least 6 picks, about 6 minutes, untimed, unreadable past 80 picks | T2:222,234,242; R39:153 | https://docs.predictiveindex.com/hire/assessments/what-is-the-pi-behavioral-assessment/ (2026-03-25); https://www.predictiveindex.com/learn/support/introduction-to-the-pi-behavioral-assessment/ (undated) | Correct | Say "the same 86 adjectives, twice". The docs cap picks at 79 a list. |
| 39 | A 10-point fit rating since 2026-05-05, no new test version | T2:222; R39:153 | https://docs.predictiveindex.com/en/articles/14626811-5-5-2026-long-form-job-assessment-numerical-filterable-fit-ratings-enable-cog-admin-for-tpus-hire (2026-05-05) | Overstated | Behavioral fit already had a 10-point star scale. "Since 2026-05-05 employers can show behavioral and cognitive fit as numbers out of 10 and filter by a minimum. The fit math and the tests did not change." |
| 40 | Wonderlic and PI Cognitive are More important | R39:139,149; T2:53 tags the topic "less" | Internal | Wrong | Make the note and the site agree. |
| 41 | Vervoe appears only as Leidos Australia, Can skip | T3:238; R39:229,233 | LF; https://jobs.lumen.com/global/en/interviewing-at-lumen (no date) | Outdated | Lumen uses a Vervoe skills assessment for some roles. Add a Vervoe topic. |
| 42 | No test platform is named for Lumen | EFO:36,72,131,144 | LF | Wrong | "Lumen's FAQ names Vervoe for some roles." |
| 43 | Lumen: complete it within 3 days of applying | None | LF | Correct | Lumen recommends "as soon as possible", at latest 3 days. Vervoe's default deadline is 4 days. |
| 44 | Lumen: only those who complete it stay in consideration | None | LF | Correct | For jobs with a Vervoe assessment assigned. |
| 45 | Lumen: scored against answers its experts set | None | LF | Correct | "Lumen leaders and subject matter experts" define a great answer. |
| 46 | Lumen: never on looks, accent or time used | None | LF | Correct | Precisely: not using all the allotted time doesn't hurt. Content only. |
| 47 | Lumen: Talent Acquisition audits | None | LF | Correct | Lumen also posts an annual NYC bias audit. The file names suggest October 2023 (my inference). |
| 48 | Lumen: a score reused for 6 months | None | LF | Correct | Only for the same Vervoe assessment; each job's is tailored. Video interview results are reused for 12 months. |
| 49 | Lumen: no facial recognition | None | LF; Vervoe "Is AI Grading Me?" (2025-05-06) | Correct | Vervoe's AI reads only the transcript of audio and video. |

**Vervoe facts**

- **Content:** a mix the employer picks: multiple choice, written answers, video or audio, Google Docs, Sheets or Slides tasks, simulations and coding. The full list adds uploads, typing, numbers, Excel and simulations for support, sales, QA and marketing. https://help.vervoe.com/hc/en-us/articles/360057411132-What-to-Expect-From-Your-Vervoe-Assessment (updated 2025-05-20); https://help.vervoe.com/hc/en-us/articles/22941758548244-Question-Types (2025-05-01). Vendor doc.
- **Time limits:** the employer sets an overall timer that starts when you begin, timers on single questions, and the deadline. https://help.vervoe.com/hc/en-us/articles/360039994432-Customising-Assessment-and-Invitation-Settings (2026-04-15). Vendor doc.
- **Deadline:** 4 days by default, with a reminder 48 hours before, unless the employer changes it. https://help.vervoe.com/hc/en-us/articles/25439594200980-Managing-Assessment-Deadlines-and-Extensions (2025-07-31). Vendor doc.
- **Pausing:** only if a "Complete Later" button shows, and timers keep running. What to Expect (2025-05-20). Vendor doc.
- **Extensions:** only the employer can extend or resend. If granted, timers reset and saved answers stay. https://help.vervoe.com/hc/en-us/articles/37512657320980-Requesting-an-Extension-for-Your-Assessment (2025-05-15); Customising settings (2026-04-15). Vendor doc.
- **Retakes:** one attempt per email address. An employer may allow a retake after a reapply window, 180 days by default. https://help.vervoe.com/hc/en-us/articles/36678288677908-Vervoe-s-Anti-Cheating-Features (2025-10-22); Customising settings. Vendor doc.
- **Scoring:** employers set the criteria. The AI learns from their grading and "correct answer samples", recruiters can override it, and the employer decides. https://help.vervoe.com/hc/en-us/articles/36799905343508-How-to-Use-and-Train-Vervoe-s-AI (2025-09-01); https://vervoe.com/assessments/ai-scoring/ (undated, ©2026; claims a Holistic AI bias audit). Vendor doc; vendor claim.
- **What the AI reads:** content only. For audio and video it reads the transcript, not face, tone or accent. The employer gets the recording too. https://help.vervoe.com/hc/en-us/articles/36643610251412-Is-AI-Grading-Me (2025-05-06). Vendor doc.
- **AI tools:** the employer decides, and Vervoe gives sample wording to ban or allow ChatGPT. With plagiarism checks on, a mandatory screen says: no AI tools, flagged answers go to the employer, no pasting. https://help.vervoe.com/hc/en-us/articles/39391539186580-Communicating-AI-Expectations-to-Candidates (2026-09-29); https://help.vervoe.com/hc/en-us/articles/37441087500052-Are-Candidates-Informed-About-Plagiarism-and-AI-Detection (2025-05-13). Vendor doc.
- **Cheating checks:**
  - matching of the first 500 words of answers across candidates
  - paid matching against ChatGPT and web content
  - flags for logins from different places within 30 minutes
  - random question order
  - copying blocked, and pasting optionally blocked
  - full-screen mode
  - paid proctoring by random camera stills

  Vervoe says the checks don't penalize research with ChatGPT or the web. Anti-Cheating (2025-10-22). Vendor doc.
- **Devices:** Chrome on a PC or laptop. Phones work, but spreadsheets are easier on a computer. Avoid Safari. Video and audio questions need a webcam, a microphone and a setup check first. What to Expect (2025-05-20). Vendor doc.
- **Reviews:** typically 1 to 4 weeks. Ask the employer, not Vervoe, for status. What to Expect (2025-05-20). Vendor doc.
- **Tips:** a quiet room, Chrome, take your time unless timed, and review before submitting. Vervoe says no practice is needed. Ask the employer for extra time or an untimed version. https://help.vervoe.com/hc/en-us/articles/36643730530836-Accessible-Assessments-That-Focus-on-What-You-Can-Do (2025-04-24). Vendor doc.
- **Lumen:** each job's Vervoe assessment is tailored. Named skills include decision making, Excel, data analysis and communication. LF (no date). Employer page.

## 7. SHL, Excel tests, personality tests and games (report a4)

**Status.** A second check of the site files, at about 17:15, found that of the 14 rows not marked Correct, 12 were fixed, 1 only partly (row 37: finished afterwards, "existing" is gone from the Cappfinity row and its source title), and 1 concerns only the research notes (row 36). The title of the Landers source no longer says the faking spread to all applicants (row 40).

T1, T2, T3 = `site/data/interview/oa-topics-1/2/3.js`. REV, PRA, SRC = `oa-review.js`, `oa-practice.js`, `oa-sources.js` in the same folder. Q = `site/data/q/oatests.js`. TC = `site/data/t/oatests.js`. R39 = `research/39-online-assessments-and-screening-tests-2026-12-23.md`. AE and PG = `research_notes/Online assessments and screening tests/aptitude-and-excel-tests.md` and `personality-and-game-tests.md`.

The SHL, Hogan and Harver PDFs were read as text. PubMed's pages refused automated reading (cookie wall), so the three abstracts were read through NCBI E-utilities instead.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | Verify G+: 30 items, 36 min | T2:99; R39:164; AE:110,115 | https://www.shl.com/assets/documents/rebranded-assets/product-factsheet-verify-g-plus.pdf (© 2022) | Correct | Sheet: maximum 30 questions, 36 minutes, adaptive. |
| 2 | Verify Interactive G+: up to 24 in 36 min | T2:100; R39:164; AE:110,116 | https://service.shl.com/docs/Verify%20Interactive%20G%20plus%20Factsheet.pdf (© 2018); https://shl.com/c/global/ibm-kenexa-catalog/view/34469-shl-verify-interactive-g (© 2026) | Correct | Add: SHL's 2026 catalog adds 10 minutes for instructions and practice. |
| 3 | Interactive Numerical: up to 10 in 18 min | T2:101; R39:164; AE:110,117 | SHL fact sheet `product-factsheet-verify-interactive-numerical-reasoning.pdf`, same folder as #1 (© 2022) | Correct | None. |
| 4 | Interactive Inductive: up to 15 in 18 min | T2:102; R39:164; AE:110,118 | `product-factsheet-verify-interactive-inductive.pdf` (© 2022) | Correct | None. |
| 5 | Deductive: up to 18 in 20 min, adaptive, plus verification test | T1:162; T2:103; R39:164; AE:110,119 | `product-factsheet-verify-deductive-reasoning.pdf` (© 2022) | Correct | Sheet: "One plus Verification Test". |
| 6 | "Short" verification test, "expect your score to be checked" | T2:109 | Same sheet | Overstated | The sheet gives no length and doesn't say employers always use it. Write: "An employer can add a verification test." |
| 7 | Verify tests are adaptive | T2:95; TC:339 | All five sheets ("computer adaptive technology") | Correct | SHL's 2026 page doesn't use the word, so cite the sheets. |
| 8 | Interactive tests give partial credit and can be proctored remotely | T2:95; R39:164; AE:120 | https://www.shl.com/en/assessments/cognitive-ability/ (© 2026; the old catalog URLs redirect here) | Correct | Page: "partial-scoring methodology", "remotely proctored". |
| 9 | Each Verify answer is final | T2:95,115,120; REV:38; TC:339 | Five sheets; https://www.shl.com/shldirect/en/assessment-advice/ (© 2026) | Unverified | No SHL source says it, and REV:38 cites two sheets that don't. Credit prep sites or drop it. |
| 10 | 28 free practice tests, including Excel 365 and a simulation with an AI helper | T2:108; R39:164; AE:110,127 | https://www.shl.com/practice-tests/ (© 2026) | Correct | One of the 28 is an unscored trial of the platform. |
| 11 | Read the instructions and do the examples first | T2:118 | SHL advice page in #9 | Correct | None. |
| 12 | OPQ32r: 104 blocks of 3, 15 to 25 min, untimed [[shl_opq]] | T2:223,246; TC:435; R39:164; PG:134,137 | The cited page, https://www.shl.com/products/product-catalog/view/occupational-personality-questionnaire-opq32r (© 2026), says only "takes 20 minutes". Checked against https://service.shl.com/docs/OPQ%20Product%20Fact%20Sheet%20(1).pdf (© 2022) | Mislabeled source | The facts match the 2022 sheet and SHL Direct's example page ("forced-choice triplets", © 2026). Cite those two. |
| 13 | SHL sells an Excel 365 simulation, alongside the Kenexa content | T2:140; R39:165; AE:194 | https://www.shl.com/products/product-catalog/view/microsoft-excel-365-new (now a general Business Skills page, © 2026) | Correct | The page gives no time and doesn't mention Kenexa. Cite the practice page for "365" and the Kenexa catalog for "alongside". |
| 14 | Are the Verify sheets still current in December 2026? | SRC:214-219; R39:164 | Cognitive page in #8 (lists G+, Deductive, Interactive Inductive and Interactive Numerical, and links sheets in the same rebranded-assets folder); https://support.shl.com/documents/2030/attachments/7507 (release notes, 2026-08-12) | Correct | No replacement line found. New since June 2026: candidates can hide the timer. Worth adding. |
| 15 | SHL has delivered Kenexa content since 2020 | T2:139; T3:232; Q:1696; R39:165; AE:140,159,164 | https://www.prnewswire.com/news-releases/shl-partners-with-ibm-for-kenexa-talent-assessments-300984065.html (2020-01-09); https://shl.com/c/global/ibm-kenexa-catalog/ (© 2026) | Correct | The release says SHL will "provide" the Kenexa materials on its Talent Central platform. |
| 16 | Kenexa Excel: Normal User or Power User, timed or untimed, shortcuts work, a task counts only if done correctly | T2:139,153,159; Q:1696; TC:199; R39:165; AE:159,168-170 | https://www.unmc.edu/human-resources/_documents/nu-values/KX-Assessment-Catalog.pdf (SHL, file 2020); https://shl.com/c/global/ibm-kenexa-catalog/view/34307-microsoft-excel-2010-normal-user-%5Btimed%5D (© 2026) | Correct | Still listed in 2026 (pages seen for Excel 2003 to 2019). Excel 2010 Normal User [Timed] has a 45-minute limit. SHL never uses the name "Prove It": IBM moved Prove It! into Kenexa Assess by 2018 (https://www.ibm.com/support/pages/prove-it-migration-assess-overview, 2018-06-26). Write "Kenexa Excel tests". |
| 17 | Kenexa Assess closed at the end of 2021 | T3:232; R39:160,165; AE:165 | https://www.riotiq.com/articles/specific-iq-tests-and-formats/what-is-the-kenexa-assessment (2026-08-23; cites no source for the date); SHL release in #15 ("transition path", no end date) | Unverified | No IBM or SHL notice found. Add "a secondary source says", as T3:233 does for Indeed. |
| 18 | IKM: adaptive, 5 options with up to 3 correct, partial credit, extreme wrong answers lose heavily | T2:141; PRA:60; TC:199,339; R39:175; AE:159,174 | https://ikmnet.com/?p=35230 (undated, © TeckChek) | Correct | Page: extreme wrong answers "lose substantial credit". |
| 19 | IKM: pick only the options you're sure of; "a wild pick loses more than it gains" | T2:149,160; PRA:59-60 | Same page | Overstated | IKM publishes no point values, and says slightly wrong answers that show partial understanding lose less. Write: "Add an option only when you have a reason." |
| 20 | WikiJob: 30 to 50 questions in 30 to 60 min, no going back | T2:149; R39:175; AE:176 | https://wikijob.co.uk/aptitude-tests/test-types/ikm-assessment (updated 2025-09-19) | Correct | Already labeled as a prep site. |
| 21 | Indeed Assessments ended in October 2024 | T3:233; R39:171,176; AE:159,197 | https://ophyai.com/indeed-assessments (checked 2026-11-03); https://www.indeed.com/lead/indeed-assessments-review-the-man-who-took-them-all (2025-12-18) | Correct | Correct as labeled. Indeed's own note says it "has been sunset" but gives no date; cite that note too. Indeed's help article on it now redirects to a general help page. |
| 22 | Hogan HPI, HDS and MVPI: 15 to 20 min each, can stop and resume | T2:221; R39:198; PG:54,58 | https://www.hoganassessments.com/about/faq/ (undated) | Correct | Answers save automatically. |
| 23 | Hogan tests are "untimed" | T2:221 | Same FAQ; Hogan white paper hosted on gmac.com (2013) | Mislabeled source | Neither Hogan source says untimed; only prep sites do. Write "Hogan states no time limit", as PG:54 does. |
| 24 | Hogan 2016 sample: minimums near the 10th to 15th percentile | T2:221; R39:198; PG:69,272 | https://www.hoganassessments.com/sites/default/files/uploads/Sample_Tech%20Report_2016-07-06_FINAL.pdf (March 2016) | Correct | The 10th percentile on three HPI scales, the 15th on Ambition. |
| 25 | Risk scales capped near the 90th, "so ordinary answers pass" | T2:221,230; R39:198; PG:69,272 | Same report, Table 12 | Overstated | Only 3 of the 11 HDS scales had a 90th-percentile limit, and only in the High Fit tier. The minimum cutoffs used no risk scale. 70% of a US archive sample met the minimums. |
| 26 | Harver: 11 core games on 14 traits, 4 cognitive games, in a browser with no app | T2:260; TC:483; R39:208; PG:14,18-20 | https://harver.com/gamified-assessments/ (© 2026) | Correct | The page now says "15 interactive games in two sets", so the inconsistency noted at PG:18 is out of date. |
| 27 | Harver's 2025 audit: tiers split at the 50th percentile | T2:261; R39:208; PG:14,27 | https://www.sc.com/en/uploads/sites/66/content/docs/Harver_SSP_Public-Summary-2.pdf (BABL AI, 2025-07-17) | Correct | Add "by default": employers can change the bands. |
| 28 | Versions for color blindness, dyslexia and ADHD; "Ask before you start" | T2:269,282; R39:208; PG:24,265 | https://harver.com/wp-content/uploads/2024/08/accessibility-accommodations.pdf (pymetrics-branded, undated) | Wrong | The versions are right, but candidates choose the modified version themselves and don't have to disclose a disability. Asking the recruiter is for other conditions, such as blindness. Match PG:265. |
| 29 | Prep sites: about 330 days before a pymetrics retake | T2:268; TC:483,772; R39:208; PG:35,36,48,266 | https://www.myconsultingcoach.com/bcg-pymetrics (published 2026-06-17, updated 2026-07-11) | Correct | Correct as labeled; Harver doesn't confirm it. |
| 30 | The same 330-day wait stated as fact | REV:18; T2:285 | Same page | Mislabeled source | Add "prep sites report". |
| 31 | Study of 1,746 positions: adverse impact on Black applicants in 10.62% | T2:267; R39:208; PG:14,31 | https://fortune.com/2026/05/26/ai-hiring-algorithm-racial-disparities-pymetrics-stanford-study/ (2026-05-26); paper: https://arxiv.org/abs/2605.27371 (2026-05-26, FAccT 2026) | Correct | Cite the paper. Fortune is press but is filed in the research group (SRC:262). |
| 32 | "4% of people were rejected by all 10 positions they applied to" | T2:267; PG:31 | The same two sources | Overstated | Paper: of applicants who applied to 10 positions, 4% were "recommended for rejection" by all of them. Write: "Of those who applied to 10 positions, the tool recommended rejecting 4% at every one." |
| 33 | HireVue games: adaptive, under 20 min each | T2:262; TC:339; R39:209; PG:228 | https://www.hirevue.com/platform/game-based-assessments (© 2026) | Correct | None. |
| 34 | HireVue games can't be tried in advance [[hv_prep]] | T2:268,275; T3:236; R39:204,209 | The cited 2019 post, https://www.hirevue.com/blog/candidates/how-to-prepare-for-your-hirevue-assessment (2019-04-16), doesn't say it. https://hirevue.com/blog/what-are-game-based-assessments (2023-03-09) does. | Mislabeled source | Cite the 2023 post. |
| 35 | Plum is now part of Phenom (2026-04-28) | R39:209; PG:207,216 | https://www.phenom.com/blog/phenom-acquires-plum (2026-04-28) | Correct | None. |
| 36 | Arctic Shores, Plum and Sova "sell similar games" | R39:209 | https://www.arcticshores.com/candidate-guidance (© 2024); Phenom post in #35; https://www.sovaassessment.com/ (© 2025) | Overstated | Arctic Shores sends up to nine game-like tasks. Plum's behavioral and judgment assessments and Sova's tests, video interviews and AI role simulations aren't called games by their vendors. |
| 37 | Cappfinity's 2026 platform is for existing leaders, not applicants | T3:239; SRC:295; R39:204,209; PG:225 | https://www.prnewswire.com/apac/news-releases/cappfinity-announces-launch-of-new-leadership-contribution-platform-302824236.html (2026-07-14) | Overstated | The release covers "assessment and development" of an organisation's "leadership population". It never says "existing" or mentions applicants. Write: "for developing leaders; the release doesn't mention hiring." |
| 38 | Hausknecht 2007: a retest gain of 0.26 SD across 50 studies | T2:26; R39:132; AE:310 | PMID 17371085 via https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=17371085&rettype=abstract&retmode=text (J Appl Psychol 92(2), 2007) | Correct | 50 studies, 107 samples, 134,436 people. The gain was larger with coaching or the same test form. AE:310 still says the paper was not read. |
| 39 | Hogan, Barrett and Hogan 2007: at most 5.2% improved on a retest after rejection | T2:229; R39:198; PG:75,251 | PMID 17845085 via E-utilities (J Appl Psychol 92(5), 2007) | Correct | 5,266 applicants, same job, 6 months later. |
| 40 | Landers 2011: about 32,000 retail manager applicants, a coaching rumor, extreme answers spreading | T2:229; REV:19; Q:1146; R39:198; PG:76,252,270 | PMID 20718510 via E-utilities (J Appl Psychol 96(1), 2011) | Overstated | 32,311 managerial applicants, but extreme answering rose only among internal applicants. T2:229 and Q:1146 read as if it spread among all 32,000. "The signature these tests look for" (T2:229) and "the signature of faking" (REV:19) go beyond the paper; write "a known faking pattern". |

Gaps:
1. SHL's practice page has an interactive Deductive test (https://www.shl.com/practice-tests/), but no SHL page gives its timing. The guide covers only the standard Deductive test.
2. A copy of SHL's catalog gave Interactive Numerical as 23 minutes. https://online-auth.shl.com/us/en-gb/products/verify_interactive_numerical_reasoning would not load (DNS failure), so this is still open.
3. No primary source was found for when Kenexa Assess ended. The IBM pages found, such as https://www.ibm.com/support/pages/node/558361, are how-to pages from 2018.
4. Indeed's archived notice, https://web.archive.org/web/20250415050610/https://support.indeed.com/hc/en-us/articles/30539516013837-Product-Update-Indeed-is-Discontinuing-Assessments, could not be opened, because the archive refuses automated reading.
5. No SHL source says whether you can go back in a Verify test. https://support.shl.com/ shows only menus.

This was read-only: no repository file was changed and git was not run.

## 8. Recorded video and AI interviewers (report a5)

**Status.** A second check of the site files, at about 17:15, found that of the 18 rows not marked Correct, 16 were fixed, 1 only partly (row 8: finished afterwards, the quick review's HireVue row cites the Liff paper), and 1 concerns only research note 39 (row 26). Also finished: the Willo source title no longer names Real Talk, and the detection topic's model answer says "most vendors" instead of "every vendor" (row 24).

Some pages refused automated reading (HTTP 403), so I did not use them: HireVue's Zendesk help centers (hirevuesupport, hvinterviews, hirevuehelpcenter), support.sparkhire.com, and CodeSignal's monthly product-update pages.

**Abbreviations used in the table.**
- T1, T2, T3 = site/data/interview/oa-topics-1.js, -2.js, -3.js
- RV = site/data/interview/oa-review.js
- PR = site/data/interview/oa-practice.js
- Q = site/data/q/oatests.js
- TC = site/data/t/oatests.js
- N39 = research/39-online-assessments-and-screening-tests-2026-12-23.md
- Source keys (hv_faq and so on) are the ones in oa-sources.js.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | HireVue: 5 to 8 questions in 20 to 30 min, plan 45; resume from the same link; 0.35 Mbps up and down | T2:297; T1:122, 144; Q:1797 (oat-36); TC:531; N39:219 | hv_faq, hirevue.com/candidates/faq, © 2026 | Correct | T1:122 says "Any" browser, which is unverified. The FAQ names devices (computer, tablet, phone), not browsers. |
| 2 | Accommodation button appears before the interview | T1:82 and RV:20 (both cite hv_faq); T2:324; TC:869 | The FAQ has no button, only "ask your recruiter". hv_explain PDF (© 2025, file 2025-05-23) shows it in an example notice given in advance | Mislabeled source | Cite hv_explain. Add: in HireVue's example the button relaxes time limits for a qualified disability; other requests go to the employer, which decides. |
| 3 | HireVue retakes are the employer's decision | T1:77, 144; T2:305; Q:1797; TC:774; N39:219 | hv_retake: 403. hv_explain lists "Interview Question Retries (Yes/No)" as an employer setting | Correct | Add hv_explain as a source, since hv_retake can't be opened. |
| 4 | Resetting a deadline does not add attempts | T2:305 | hv_retake: 403. Search snippets of HireVue's recruiter article "Managing Interview Deadlines" (hirevuehelpcenter.zendesk.com/hc/en-us/articles/45490697100308, also 403) agree | Unverified | Label it "HireVue help center, search snippet only", or drop it. |
| 5 | Employer sets prep time (none to 5 min or unlimited) and retakes | T2:301; TC:531 | hv_explain settings list | Correct | TC:531 adds "answer time". HireVue's list has no answer-time setting and the FAQ says only "several minutes", so drop it. |
| 6 | 2025 statement facts (see list below the table) | T2:297, 301-303, 316, 320, 334; T1:167; T3:235, 256; RV:12, 22; PR:21-22, 53-54, 67-68; Q:1186-1203, 1246, 1296; TC:531, 627; N39:220 | hv_explain PDF. legal.hirevue.com still lists the 2025 statement as current (v2.0) | Correct | T2:302 wording: "One of 19 competency models, built on RoBERTa, scores each answer on a 5-level scale; average correlation 0.69." |
| 7 | Candidates used about 1 min 45 s of a 3-minute limit | T2:301; Q:1246, 1250 (oat-25, whose source line Q:1253 is hv_explain); N39:219 | liff PDF (undated; file 2023-09-16; parts given at SIOP 2022); 4 of 5 authors work at HireVue | Mislabeled source | T2:301 is right. Q:1253: use the Liff URL, because the 2025 statement has no such figure. |
| 8 | HireVue's training questions were built on STAR | T2:328; RV:12, 41 (cite hv_explain) | liff requires training questions to follow Situation-Task-Action-Result. hv_explain never mentions STAR | Mislabeled source | RV:12 and RV:41: cite liff. T2:328 is right. |
| 9 | Keyword stuffing doesn't work because the model reads meaning | T2:329 (cites liff); Q:1199 (oat-24), Q:1301 (oat-26) | hv_explain says reading meaning makes gaming "more difficult". Liff's models also use bag-of-words, which counts which words appear | Overstated | "HireVue says its model reads meaning, which makes keyword stuffing harder to game [[hv_explain]]." Soften Q:1199 and Q:1301 the same way. |
| 10 | Interview Insights (Oct 2025); Hireguide purchase (Mar 2026) | T2:317; N39:221 | hv_insights, dated 2025-10-08; hv_hireguide, dated 2026-03-10 | Correct | Optional: HireVue bought Hireguide's technology, and its team joined. |
| 11 | AI Interviewer (Jun 2026): follow-ups, a 1 to 5 rubric, an opt-out | T2:317; TC:578; N39:221 | hirevue.com/press-release/hirevue-launches-ai-interviewer (2026-06-18): two-way voice. hv_aiint (© 2026): follow-ups; scoring by a custom 1-5 rubric, Meets or Does Not Meet, or HireVue competencies; opt-out and non-AI paths | Overstated | "a voice AI Interviewer that asks follow-ups and scores on a 1 to 5 rubric, a meets-or-not check, or HireVue's competencies, with an opt-out" |
| 12 | Since November 2026, HireVue detects browser switching, pasting from AI and live AI answer writing | T2:304; N39:221 | hv_fraud (2026-11-10) calls those three existing tools. New: ID documents with face liveness, IP, VPN and proxy signals, an interviewer checklist. A flag prompts human review | Wrong | "HireVue already flags browser switching, pasting from AI tools and live AI answer writing. In November 2026 it added ID checks with face liveness and IP and VPN signals. A flag goes to a person." |
| 13 | Anything newer from HireVue by December 2026? | none | hirevue.com/news and /press-release: newest item is the fraud release (listed 2026-11-08). No December items, no 2026 statement | Correct | Nothing to add. |
| 14 | UnitedHealth Group: up to 3 minutes, up to 3 takes in most cases, reviewed by a person, not AI | T2:308; T1:32; T3:256; TC:531; N39:222 | uhg_video (© 2026): "up to 3 minutes", re-record "up to 3 times" in most cases, "reviewed by a team member". uhg_hire has only the review sentence | Correct | Optional: use the page's words, "re-record up to 3 times". Neither page names HireVue. |
| 15 | Spark Hire: up to 10 questions | T2:351; N39:233 | sparkhire_ow (© 2026) | Correct | This same page says practice "as many times" as you want. |
| 16 | Spark Hire AI Video Review since about Aug 2025: six factors, 1 to 5 | T2:351; N39:233 | sparkhire_ai (2025-08-07): launched the week before, six unnamed factors, no scale. Help center: 403; snippets show an overall 1-5 badge and factors rated Strong, Neutral or Weak. sparkhire.canny.io changelog, 2026-04-13: factors weighted per job | Mislabeled source | "rates six factors Strong, Neutral or Weak, with an overall 1 to 5 score (help center, snippet only). Since April 2026 employers mark each factor required or not." |
| 17 | "Both now add AI scoring of the transcript" | T2:347 | willo_faq: transcribes and scores against the Blueprint. Spark Hire's pages never say the live feature reads transcripts | Unverified | "Both now add AI scoring; Willo says it scores the transcript." |
| 18 | Willo: Blueprint scoring; Real Talk flags scripted or AI-written answers | T2:352, 358 (Real Talk cited to willo_int); PR:94; N39:233 | willo_faq (© 2026) has both, and says Real Talk cannot guarantee detection. willo_int has the Blueprint but no Real Talk | Mislabeled source | Cite willo_faq for Real Talk at T2:352 and T2:358, and add that it can miss cases. |
| 19 | Willo: unlimited practice; phone, tablet or computer | T2:352, 358; PR:93 ("unlimited practice that doesn't count"); N39:233 | willo_faq: "can practice before recording". No "unlimited". Devices are correct | Unverified | "lets you practice before recording". Unlimited practice is Spark Hire's claim, not Willo's. |
| 20 | Alex (formerly Apriora): video, phone, text or WhatsApp; Proctor watches eyes and tabs; people decide, no auto-reject; 10 Mbps or 5G | T2:389, 409; T1:123; N39:244 | alex_llms ("Last updated: December 2026"; legal name Apriora Inc.); alex_faq (© 2026); YC launch page "Alex (fka Apriora)" | Correct | Optional: Proctor is a separate product the employer turns on. |
| 21 | Alex lets you resume from the same link | T1:144; Q:1797 | alex_faq: "restart a paused interview"; same link if a problem made you miss your slot | Overstated | "Alex lets you restart a paused interview, and use the same link if a problem made you miss it." |
| 22 | Mercor: about 20 min; AI is the only screen; latest Chrome, not Firefox; don't share questions; silences may make the AI cut in | T2:390, 399, 401; T1:123; N39:244 | mercor, talent.docs.mercor.com/support/ai-interview (undated) | Correct | None. |
| 23 | Mercor: up to 3 retakes across all applications, each visible to managers; too-short interviews don't count | T2:390, 402; N39:244 | mercor: 3 retakes "across all applications related to that interview"; managers see the count; a too-short attempt must be redone, and that uses a retake | Overstated | "Up to 3 retakes per interview, shared by every application that uses it; managers see the count. A too-short interview doesn't count, and redoing it uses a retake." |
| 24 | "The vendors say people make the decisions" | T2:383 | mercor: its AI interview is the "standard and only method" | Overstated | "Most vendors say people decide; Mercor's AI interview is its only screen." |
| 25 | Chakra generally available since Oct 2026, after 500,000+ interviews | T2:387; N39:243 | techcrunch (2026-10-05): about a 6-month beta; 500,000+ "during testing", HackerRank's figure | Correct | Optional: "HackerRank says". |
| 26 | Chakra runs on Claude | N39:243 only | hackerrank-knowledge-base.help.usepylon.com/articles/9416207922 (updated about 2026-12-22): Interviewer Agent on Claude; plan and report on OpenAI; LLM-answer detection on Grok and Gemini | Overstated | "Chakra's live interviewer runs on Claude; OpenAI models write its plan and report." |
| 27 | Chakra: same plan for all; specific examples count more; longer is not better; a follow-up doesn't mean you were wrong; people decide | T2:387, 413; TC:578, 581; N39:243 | hr_chakra ("Last updated 1 month ago") | Correct | Optional: the same plan holds within one interview; wording and follow-ups can vary. |
| 28 | CodeSignal AI Interviewer: about 15 min by phone or browser, scored 1 to 5 | T2:388; TC:579; N39:244 | cs_aiint (© 2026): "Typically 15 minutes", configurable; same rubric for all; recruiters decide | Correct | None. |
| 29 | CodeSignal: one question at a time since September 2026 | T2:388; T1:298; TC:579 | cs_sep26: 403, and not in any search result | Unverified | Check the page by hand before keeping it. |
| 30 | Greenhouse: 63% faced an AI interview, 70% said it was not clearly disclosed, 38% withdrew | T2:395; TC:578; N39:245 | greenhouse26 (dated 2026-04-29, also shows 2026-11-12); 2,950 job seekers in 5 countries; a vendor survey | Overstated | The 70% is only of people who had an AI evaluation: "70% of those who had one said it wasn't clearly disclosed beforehand." 63% and 38% are right. |
| 31 | Karat: 62% of 400 engineering leaders ban AI in interviews | T3:14; Q:1496; N39:255 | karat_trends (01.07.2026): 62% "of organizations" prohibit AI in technical interviews; leaders in the US, India and China | Correct | Optional: say "technical interviews". |
| 32 | oat-30: 38% of US organizations allow AI in live interviews | Q:1496 | karat_trends: only in a chart's alt text (US 38%, China 68%); the prose ties it to live interviews | Correct | This is the other half of the 62%, so give it as one finding: "62% prohibit AI in technical interviews; in the US 38% allow it in live ones, against 68% in China." |
| 33 | "AI is banned unless the round says otherwise; rules are set per round" cited to Karat | RV:13 | karat_trends has only the 62% figure | Mislabeled source | Cite the employer rules in the T3 table (for example appian_job, twilio_ai). Keep karat_trends for the 62%. |
| 34 | interviewing.io: 32 cheating mocks, no interviewer noticed, 73% pass on verbatim vs 25% on custom | T3:71, 66; N39:269 | iio (undated): 37 run, 32 analyzed; audio only; modified 67%, control 53% | Correct | The lead-in "People catch what software misses" says the opposite of the result. Use "Custom questions stopped cheating that interviewers missed." At T3:66, iio supports custom questions only. |
| 35 | Talogy: an honesty pledge cut outside help from 28% to 13% | T3:74; N39:269 | talogy (undated, © 2026): an honesty contract at the start; over 2,000 takers; help means AI, search, family and friends | Correct | Optional: say "vendor data". |
| 36 | 9 in 10 US employers think they rejected real applicants over suspected fakes | T3:72; N39:269 | hrdive_fakes (2026-11-19): 90% of US employers, about applications that "appeared fake or AI-generated"; Greenhouse employer report, about 1,350 respondents | Correct | Optional: name Greenhouse, and say it is about applications, not tests. |
| 37 | BrightHire is now Zoom's | T2:393; N39:245 | zoom.com/en/blog/zoom-acquires-brighthire, dated 2025-11-13; closed December 2025 | Correct | None. |

Row 6 covers these 2025 statement facts, all confirmed:
- Rev.ai transcribes the answers.
- A RoBERTa-based model called CUSTARD, with 19 competency models.
- 5-level behaviorally anchored rating scales (BARS).
- Average correlation with expert raters of 0.69.
- Only the words count; face, body, background and tone are left out.
- Short or unclear answers go to a person.
- If you opt out, recruiters rate you on the same scales.
- Models are updated about yearly and must pass adverse impact tests, including the four-fifths rule.
- Word error rate under 10% for US English, against 15 to 25% for the other services HireVue tested.

**Gaps a candidate needs for a one-way video or an AI interviewer (none is in the guide):**

1. **Ask for HireVue's Candidate Feedback Report.** Employers can turn it on, and HireVue's template email offers feedback on request. https://www.hirevue.com/wp-content/uploads/2025/10/HV_2025_AI-Explainability-Statement.pdf
2. **HireVue's AI Interviewer is a two-way voice call, not a recorded video.** Prepare spoken answers to follow-ups. Its page lists opt-out, accommodation and non-AI paths. https://www.hirevue.com/press-release/hirevue-launches-ai-interviewer and https://www.hirevue.com/solutions/ai-interviewer
3. **Chakra listens for reading.** Its detection checks the audio for signs you are reading from another source, and a webcam check flags no face or a second face. https://hackerrank-knowledge-base.help.usepylon.com/articles/9416207922-hackerrank%27s-ai-features
4. **Identity checks.** Since November 2026 HireVue checks ID documents with face liveness and looks at IP and VPN signals. Alex's Identity compares a government ID with a live selfie. Keep your ID out and your VPN off. https://www.hirevue.com/press-release/hirevue-launches-advanced-fraud-detection-to-help-employers-validate-candidate-identity-and-skills and https://www.alex.com/llms.txt
5. **Spark Hire scores English proficiency.** Since 2026-03-20 that factor rewards clarity and job vocabulary over minor grammar slips. https://sparkhire.canny.io/changelog/english-proficiency-update-in-ai-video-review and https://sparkhire.canny.io/changelog/align-ai-video-review-factors-with-job-requirements
6. **Practice that employers don't see.** UnitedHealth Group's practice question can be repeated and "will not be sent to recruiters". Mercor's practice interview is unlimited and doesn't affect applications. https://unitedhealthgroup.com/careers/en/hiring-process/advice/digital-video-interviewing.html and https://talent.docs.mercor.com/support/ai-interview

## 9. Employers' rules on AI tools (report a6)

**Status.** A second check of the site files, at about 17:15, found that of the 17 rows not marked Correct, 14 were fixed, 1 only partly (row 24: finished afterwards, the Lumen row in the AI rounds guide links Lumen's interviewing page for its steps), and 2 concern only research note 39 (rows 26 and 44). The AI rules model answer now adds Elastic's dismissal after hire (rows 6 and 7). Staff names below the CEO were replaced with job titles in this copy of the table.

**Fact check: employer claims in the "Online tests and screens" guide (read-only, 2026-12-23)**

**How I checked.** I opened every page on 2026-12-23 and did not sign in anywhere.
- coinbase.com refused WebFetch (HTTP 403), so I read both Coinbase posts in the built-in browser. I left the cookie banner alone.
- Some pages build their text with scripts. I read those in the browser too: Navy Federal, the answers in Amazon's FAQ, Snowflake, Micron, Cambium, Penn Foster, Shopify, and Twilio's HTML policy page.
- I read Twilio's policy PDF with pdftotext.
- I read the postings through the public Greenhouse, Ashby and Lever APIs.
- Not checked: candidate reports and prep-site claims (Prepfully, Glassdoor, Blind), and the Meta, Google, Shopify-engineering, Tailscale and ElevenLabs rows.

**File key.** T1, T2, T3 = site/data/interview/oa-topics-1.js, -2.js, -3.js. REV = oa-review.js. PRA = oa-practice.js. SRC = oa-sources.js. Q = site/data/q/oatests.js. TC = site/data/t/oatests.js. AIR = site/data/guide/ai-rounds.js (all of its text is on line 6). P = site/data/paths.js. N39 = research/39-online-assessments-and-screening-tests-2026-12-23.md.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | Twilio: no AI that writes or feeds answers in live interviews | T3:22; AIR:6 (one-minute list, AI rules table, list of wrong answers); P:300, 314; N39:258 | Twilio policy PDF, no date. The candidate page (© 2026) links to twilio.com/en-us/company/jobs/candidate-ai-policy, which shows the same PDF in Adobe's viewer | Correct | None |
| 2 | Twilio: tests must be done on your own; help that isn't allowed can end the application | T1:59; T3:22; AIR:6; P:313; N39:258, 271 | Same PDF | Correct | The PDF says "should complete it independently" and help "may result in disqualification". P:313's "must" is a little strong. |
| 3 | Twilio: disclose AI that shaped your work; a short note is enough | T3:101; Q:1396, 1398, 1399; REV:14; N39:279 | Same PDF | Correct | The rule applies to AI that "significantly shaped" the work. |
| 4 | Twilio and Salesforce: ask for an accommodation if you need AI as an accessibility aid | T3:109; TC:869; N39:279 | PDF; Salesforce blog, 2025-08-13 | Correct | None |
| 5 | Twilio: its steps, 3 to 5 team members, interviews of 45 to 60 minutes, HackerRank in tests and live interviews | T1:30, 59, 342; AIR:6 (process table); P:313; N39:10, 22, 63 | twilio.com/en-us/careers/candidate-resources, © 2026, no date | Correct | The page adds that the process "may vary by position". |
| 6 | "Amazon, GitLab, Twilio, Datadog and Elastic all publish disqualification... caught live or found later" | T3:112; REV:14 | ITPro, 2025-03-14; GitLab (no date); Twilio PDF; Datadog (last updated 2026-05-13); Elastic, 2026-07-16 | Overstated | Amazon did not publish this. It is internal guidance that Business Insider saw, reported in 2025. All five say "may". Only Elastic mentions firing someone after hire. |
| 7 | "Every employer in your tracker that publishes a rule bans AI by default; the penalty they publish is disqualification" | T3:29 | Coinbase post, 2026-07-13; Clipboard posting; Snowflake, Appian and Navy Federal pages | Overstated | Coinbase's engineering loop now expects AI at every stage, and Clipboard encourages it in the take-home. Snowflake, Appian and Navy Federal state no penalty. |
| 8 | Navy Federal "ban AI in live rounds" | P:300 | jobs.navyfederal.org interview guidance, no date (built by script; read in the browser) | Overstated | Use: "Navy Federal asks you to avoid AI tools or outside help in interviews." It states no penalty. |
| 9 | Navy Federal says no AI help in live interviews; quotes "Avoid using AI tools or other external assistance"; "2026 page" | AIR:6 (one-minute list, AI rules table) | Same | Correct | The quote is exact. The page has no date; "2026" appears only in award notices in its footer. Write "undated page, read 2026-12-23". |
| 10 | Navy Federal process row: steps, "usually 2 to 3 weeks", test link after you apply, mix of question types, STAR | AIR:6 (process table); P:245, 293 | Navy Federal FAQ (no date); interview guidance | Overstated (one detail) | The 2 to 3 weeks covers only the interview stage; the FAQ says it can't predict total time. P:293: the link comes only if the posting says a test is needed. The rest is correct. |
| 11 | AWS: Work Style Assessment 10 to 20 min, simulation 20 to 60, 16 Leadership Principles | T2:177, 181, 182; PRA:29-30; Q:1045, 1096; N39:186 | aws.amazon.com/careers/how-we-hire (© 2026); aboutamazon.com Leadership Principles page (lists 16) | Correct | The page says the simulation "may include" decisions based on the Leadership Principles, so "both built on" is a bit strong. |
| 12 | "Some roles add a multiple-choice technical test on profiles that you choose" [[aws_hire amazon_lp]] | T2:177, 183 | How-we-hire page | Mislabeled source | AWS's page mentions no technical test and no profiles. Cite aws_test and the candidate reports. |
| 13 | "AWS's general description promises both parts" | T2:186 | How-we-hire page | Overstated | The page says the number of assessments "will depend on the role". |
| 14 | Amazon's FAQ lists a written exercise, HackerRank, Workstyle and the SDE II online assessment; HireVue only for some roles in Europe, the Middle East and Africa; SDE test tied to SDE roles | T1:342; T2:189; T3:237, 256; N39:63, 186 | atoz.amazon/en-us/faq/assessment (© 1996-2026; answers built by script, read in the browser) | Correct | Add that the FAQ ties HackerRank to SDE roles as well, so it is unlikely in support or consultant tests. The raw note's "does not say which roles get HackerRank" is wrong. |
| 15 | Amazon's reimagined SDE test with an AI assistant, January 2026, no start date | T2:188; T3:21; N39:188 | aboutamazon.com article, 2026-01-22, by an Amazon author | Correct | The article names no assistant and gives no rule for candidates. |
| 16 | Amazon "No generative AI in interviews unless explicitly permitted", shown as the rule in 2026 | T3:21; N39:258 | ITPro, 2025-03-14 | Mislabeled source | This is internal guidance that Business Insider saw, reported in March 2025. Label it "press report, 2025". |
| 17 | Amazon: candidates must acknowledge they won't use unauthorized tools | T2:188; N39:188 | NBC News, 2025-03-27 (an Amazon spokesperson) | Correct | The statement covers interviews and assessments. |
| 18 | Coinbase describes a cognitive test "for all roles"; "a speed reasoning test of 12 to 15 minutes: Coinbase describes one" | T1:33; T2:23; P:228; N39:25, 133 | coinbase.com/blog/how-to-interview-at-coinbase, 2024-03-19 | Overstated | The blog describes an assessment of "approximately 30 minutes" on cognitive ability and culture fit, run by an unnamed vendor, for applicants who pass the screens. It says stages "can vary depending on the role". The 15-minute figure comes from a prep site. Add the 2024 date. |
| 19 | "Coinbase names CodeSignal for engineering" | T1:31, 255; N39:23, 50 | Same blog; Coinbase post, 2026-07-13 | Outdated | In 2024 Coinbase named CodeSignal for product, engineering and design. Since March 2026 engineering's first test is an "AI-Assisted Coding Assessment"; the post names no platform. |
| 20 | Coinbase engineering: AI-assisted coding test since March 2026; AI and documentation allowed in live coding | T1:259; T3:19; AIR:6; P:264, 300; N39:13, 50, 256, 260 | coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding, "By Coinbase", 2026-07-13 (its before-and-after table is an image) | Mislabeled source | The claim is correct. Cite Coinbase's own post, not Prepfully, Blind or zeli. AIR's "We read only a summary" and N39's "snippet only" and "secondhand" are now out of date. |
| 21 | Capital One: a take-home Data Science Challenge before the Power Day | T1:203; N39:118 | capitalonecareers.com students-101 page, © 2026 | Correct | This page does not name CodeSignal. |
| 22 | Capital One: CodeSignal; 70 minutes, 4 data structure and algorithm questions, pass or fail, open 10 days, one sitting | T1:31, 59, 255, 258; N39:10, 50 | capitalonecareers.com page with tips for AI and machine learning interviews, © 2026 | Correct | CodeSignal is named only on this page for AI and machine learning engineers. |
| 23 | Capital One publishes no rule on AI use | T3:26; N39:260 | Both pages; a web search | Correct | Its only conduct rule: video stays on in virtual interviews. |
| 24 | Lumen: Vervoe test "best done within 3 days", score reused for 6 months; steps taken from the FAQ; posting asks for data structures and algorithms | AIR:6; P:293, 294, 313 | jobs.lumen.com/global/en/faq (no date); Interviewing at Lumen page; posting 344886 (posted 2026-12-21) | Wrong (detail) | The FAQ says to finish it "at latest within 3 days", and only those who finish are considered. Vervoe is used for some roles, and posting 344886 names no test. The steps are on the Interviewing at Lumen page. The data structures wording is correct. The FAQ also mentions on-demand video interviews, reused for 12 months. |
| 25 | Sovos: assessment, video interview, recruiter, live interviews; its privacy notice names Criteria Corp. | T1:33; T2:23, 227, 308; AIR:6; P:294; N39:12, 24, 133, 223 | Hirebridge posting (© Sovos 2026, no date); privacy notice on the application page | Correct | Criteria appears in the notice's section on moving data out of the EEA. That section still cites the Privacy Shield, which a court struck down in 2020. The step says "regionally specific", so Criteria for US jobs is likely, not certain. N39:12's "speed test vendor" is an inference. |
| 26 | Keeper: "postings name assessment providers" | N39:154 | Greenhouse posting 4566217009, updated 2026-12-22 | Overstated | The privacy notice mentions "assessment providers" but names none. |
| 27 | Clipboard: about 2 hours within 48 hours, AI encouraged, 30-minute walkthrough with a live change, 30-minute manager interview | T1:29, 199, 211; T3:18; REV:7; N39:116, 256 | Ashby feed, published 2026-08-20 | Correct | Some candidates also get an executive talk. |
| 28 | UnitedHealth Group: a test for some positions; up to 3 minutes per answer; up to 3 takes in most cases; a person reviews, not AI | T1:32; T2:308; T3:256; TC:531; AIR:6; N39:24, 222 | UHG hiring process and digital interview pages, © 2026, no date | Correct | The page says you can "rerecord" up to 3 times, which may mean 4 takes. |
| 29 | Snowflake, Elastic and Cambium rules | T1:211; T3:25; N39:120, 258, 271 | Snowflake, 2026-01-20; Cambium REQ-4738 (read in the browser); Elastic, 2026-07-16 | Correct | Snowflake bans AI in coding interviews "currently". |
| 30 | Salesforce and Microsoft: your own work unless explicitly permitted | T3:23; N39:258 | Salesforce, 2025-08-13; Microsoft interview tips page (no date) | Correct | Salesforce also bans recording or transcribing interviews. |
| 31 | Appian: AI restricted unless specified; AI by design announced in advance | T3:20; Q:1346; AIR:6; N39:257 | Greenhouse 8035372, a 2027 graduate posting, updated 2026-12-22 | Correct | T3 and Q should say it comes from a graduate posting, as AIR does. |
| 32 | Bold Orange: suspected AI use ends the candidacy. Micron: AI encouraged for resumes, fabricated qualifications disqualify | T3:24; AIR:6; N39:257 | Lever posting, created 2026-12-22; Micron 44541908 (no date; read in the browser) | Correct | Bold Orange excludes you from the role you applied to, not every role. Micron is now confirmed on the live posting, so N39 can drop "repo note". |
| 33 | GitLab: cite AI used in take-home research. Datadog: not disclosing may disqualify | T3:101, 112; Q:1396, 1398; REV:14; N39:279 | GitLab page (no date); Datadog page (last updated 2026-05-13) | Correct | N39 calls the Datadog page undated. |
| 34 | Canva: an AI-assisted coding round replaced the computer science screen; candidates told ahead; Copilot, Cursor, Claude | T1:224; T3:31, 114; AIR:6; N39:120, 256 | canva.dev, 2025-06-11 | Correct | The post calls the round a pilot. |
| 35 | LinkedIn, ServiceNow, Fidelity and AngelList rows | AIR:6 | LinkedIn (© 2026); ServiceNow (no date); Fidelity (© 2026); AngelList, 2026-05-15 | Correct | Fidelity says "unless specifically instructed"; naming an allowed tool is only ServiceNow's example. AngelList's pull request comes in the follow-up interview. |
| 36 | Carrot, Hologram, BJAK, Kin, vCluster and OVHcloud steps | T1:29, 200, 201, 202, 210; AIR:6; P:227, 293, 295; N39:21, 117, 119 | Greenhouse (2026-11-19, 2026-12-11); Ashby (2026-12-21, 2026-12-18); vcluster.com/careers; OVHcloud FAQ | Correct | BJAK aims for an offer within a week "for strong candidates". |
| 37 | Shopify "starts" its partner architect process with an online assessment, then a craft assessment | T1:210; N39:117 | Shopify posting (no date; read in the browser) | Wrong | Step 1 is the Life Story interview. Step 2 is an online assessment, then a craft assessment. Step 3 is craft interviews. |
| 38 | Talkdesk: a challenge or panel; BrightHire records interviews with consent you can withdraw | T1:210; T2:393; SRC:48; N39:119, 245 | careers.talkdesk.com/hiring-process (published 2026-11-10); Greenhouse posting talkdesk2/jobs/8249947 | Mislabeled source | The hiring page has the challenge or panel step but no BrightHire text. The BrightHire notice and consent question are in the posting, so cite it and fix the SRC:48 title. Zoom has owned BrightHire since December 2025, as N39 says. |
| 39 | Recidiviz: live SQL and pandas; a 45-minute technical interview or a take-home | T1:39, 204; P:245, 246; N39:118 | Greenhouse 4713473006 form question (2026-10-26); recidiviz.org/careers | Mislabeled source | The claim is correct, but "live SQL and pandas" comes from the posting's form question, and SRC:44 cites only the careers page. |
| 40 | Exiger names Karat and HackerRank | T1:30, 38, 342, 465; N39:22, 63 | Greenhouse 6215240004, a technical recruiter posting, updated 2026-11-04 | Correct | It says "platforms such as" and does not say which roles. |
| 41 | Nash: a 2 to 3 minute Loom video for customer success; the support posting doesn't ask | T2:353; N39:223 | Ashby: Engagement Manager posting (2026-11-13); Technical Support Specialist posting (2026-10-20) | Correct | None |
| 42 | Oddball uses AI to review applications | T2:393; SRC:77; N39:245 | oddball.io/careers (no such text); posting 8213812003 (updated 2026-12-04) | Mislabeled source | The notice is in Oddball's postings: AI reviews applications, checks details and flags fraud, and recruiters review the results. Cite a posting and fix SRC:77. |
| 43 | CircleCI: AI may score applications; you can opt out | T2:393; N39:245 | Greenhouse 8950379002, 2026-12-07 | Correct | The opt-out is for AI note-taking in interviews. For applications, you can ask for a human-only review. |
| 44 | Penn Foster: a "video step" | N39:223, 225 | Dayforce posting 4688 (posted 2026-11-12; read in the browser) | Overstated | The posting says only that all video interviews "will be recorded". It lists no video step. |

**Twilio and Navy Federal, exact rules**

**Twilio: "Candidate AI Responsible Use Policy" (PDF, 3 pages).** There is no date or version number anywhere, and the PDF metadata has no date. The candidate page (© 2026) links to the HTML policy page, which shows the same PDF.
- Live interviews: "Do not use AI tools (e.g., ChatGPT, teleprompters, voice synths) to generate or feed answers during live interviews. This includes screen-sharing or hidden browser tabs." Also: "During live interviews, they should not leverage AI to generate real-time responses."
- Pasting answers: "Avoid pasting AI-generated responses directly into applications or interviews."
- Impersonation: "Using AI avatars, deepfakes, third-party agents, or any form of identity masking is prohibited. We verify candidate identity". Also: "We do not allow the use of deepfakes, avatars, or third-party agents to impersonate a candidate or complete interview tasks on candidates' behalf." It says "proxy" and "third-party agents"; it never says "stand-in".
- Assessments: "If we assign a technical or situational assessment, candidates should complete it independently." Also: "AI can support, but should not replace, candidates input during assessments."
- Monitoring: "Don't use unauthorized third-party tools during assessments or interviews. We monitor usage" and Twilio "will ask you to remove tools if detected." Also: "We monitor for use of third-party tools".
- Disclosure: "If AI significantly shaped any part of your application (e.g., writing samples, code, design), please disclose it." Also: "A simple note like 'This section was drafted with support from ChatGPT' is sufficient."
- Accommodations: "please request an accommodation if using AI as an accessibility aid."
- Penalty: "unauthorized assistance may result in disqualification."
- Allowed: "interview practice, grammar refinement, and formatting"; AI can "format your resume" and help structure your experience with STAR.
- HackerRank (candidate page): "Tests and live interviews may use HackerRank".

**Navy Federal.** Both pages build their text with scripts; WebFetch saw only their titles, so I read them in the browser. Neither page has a date; "2026" appears only in award notices in the footers.
- Interview guidance, in the "Practice" tips that apply to phone, video and in-person interviews: "Avoid using AI tools or other external assistance so that we can have an authentic conversation and get to know you better."
- Interview guidance, video interviews: "please respond in your own words and avoid using AI tools or other external assistance so we can have an authentic conversation and better understand your qualifications." Also: "don't use your computer or read texts during the interview."
- Question types: "a mix of opinion-based, hypothetical and behavioral-style questions". It also says: "Research the STAR method".
- FAQ, assessments: "Some positions may require you to complete an assessment to be considered. If that's the case, it will be noted in the job posting, and you'll receive a link to complete it after submitting your application." Also: "If there are required assessments, you will be expected to complete them before your application will be considered complete."
- The FAQ has no rule on AI, and no Navy Federal page states a penalty.
- Is "ban AI in live rounds" (P:300) a fair summary? No. The wording is a request ("avoid", "please"), it covers all interviews, and there is no penalty. A fair line: "Navy Federal asks you to avoid AI tools or outside help in interviews." AIR's one-minute line "say no AI help in live interviews" is acceptable; "asks you to avoid AI help in interviews" would be exact.

## 10. County, state and federal hiring, and AI hiring laws (report a7)

**Status.** A second check of the site files, at about 17:15, found that of the 10 rows not marked Correct, 6 were fixed, 1 only partly (row 19: finished afterwards, the data analyst public sector panel in `paths.js` now credits the same-questions rule to Virginia's state agencies), and 3 concern only research note 39 (rows 26, 32 and 35). Two other study texts say county panels ask every candidate the same questions without naming Fairfax, and were left to their writers: the panel round of the it-gov family in `paths.js`, and the "In one minute" box of the data center technician guide (`site/data/guide/dc-tech.js`).

Most of the Northern Virginia claims check out against official pages, but seven need a fix. The biggest problems:

- **Prince William typing test:** the 30 wpm speed and the software test are not in the county's job portal FAQ, the page the guide cites for them.
- **Virginia accommodation:** the guide overstates what Virginia's accommodation law gives a job applicant.
- **California:** the privacy agency's automated decision rules don't apply to hiring until 2027-01-01.
- **Fairfax exercise count:** my recount differs from the guide's.

Virginia passed no law on AI in hiring in 2026, so "Virginia has no AI hiring law" stands. Policy 2.10 is still the current version.

How to read the paths, from the repository root:
- T2, T3, RV, PR, SRC = site/data/interview/oa-topics-2.js, oa-topics-3.js, oa-review.js, oa-practice.js, oa-sources.js
- Q = site/data/q/oatests.js; TC = site/data/t/oatests.js
- R39 = research/39-online-assessments-and-screening-tests-2026-12-23.md
- GT = research_notes/Online assessments and screening tests/government-tests.md

These files were being edited while I worked: lines moved, and SRC lost ffx_faq and cfr73. The line numbers below are from my last read. I edited nothing.

| # | Claim (short) | File:line (every place it appears) | Source checked (URL, date on page) | Verdict | Correct text or fix |
|---|---|---|---|---|---|
| 1 | Fairfax: HR and the supervisor screen minimum, special and preferred qualifications in about 10 business days; selection ends in 6 to 8 weeks | T3:146; TC:724; GT:29,38,158,161,174 | fairfaxcounty.gov/hr/hiring-process-overview (undated) | Correct | None |
| 2 | Fairfax refers the top 10 to 15 "to panels" (R39: they "meet panels") | T3:146; TC:724; R39:301 | Same page: "if the list includes ten people, six (or more) will be interviewed". FAQ: "one half plus one" | Overstated | "refers usually 10 to 15 to the hiring manager, who interviews at least half plus one, usually with a panel of three or more" |
| 3 | 63 of 70 Fairfax postings say the panel may include an exercise, 20 of them a practical one | T3:146,194; SRC:88; R39:301; GT:86,98,147,163,284 | My recount of every open posting on governmentjobs.com/careers/fairfaxcounty, 2026-12-23 (none opened 12/22 or 12/23) | Wrong | 67 of 71 name an exercise (one says it "will be administered"), 21 a practical one. Only the 3 Deputy Sheriff postings and the Police Officer posting don't. GT:98 is wrong that the County Executive has no such line, and it missed one under a misspelled heading ("SELECTON"). The point stands: write "67 of 71 on 2026-12-23" or "nearly all". |
| 4 | Fairfax checks answers against the application and can reject false statements [[ffx_ch5]] | T3:156,174; Q:1646; TC:677 | Chap5.pdf (footer July 1, 2024): §5.3-1, HR "may investigate" statements; §5.4-1a, a false material fact may be cause for rejection. Tips page: answers "will be compared to your application" | Correct | Add [[ffx_tips]] beside ffx_ch5, since the comparison wording is on the Tips page |
| 5 | 2,080 hours a year, part-time prorated, hours over 40 ignored; oat-32 math | T3:155,174; PR:58; Q:1596; TC:725; GT:42,275 | fairfaxcounty.gov/hr/equivalencies-education-and-experience (undated) | Correct | oat-32's answer of 2 years checks out |
| 6 | Fairfax "needs dates to give credit" [[ffx_equiv]] | T3:155; PR:58; Q:1596 (its link) | The Equivalencies page asks for dates only for volunteer work. The Tips page calls employment dates "critical" for credit | Mislabeled source | Cite [[ffx_tips]] for the dates clause |
| 7 | Complete every field; "see resume" refused; Fairfax, Arlington, Alexandria and Prince William "say the same in other words" | T3:167; Q:1546 | Fairfax Tips (undated); Arlington postings via its Oracle job API (27 of 36 ask not to write "see resume"); alexandriava.gov/go/3050; Prince William posting 5585758 | Correct | None |
| 8 | Statistical and Data Specialist II names SQL, SAS, SPSS, ArcGIS, Power BI, validation queries, life cycle, requirements sessions | T3:188; R39:302; GT:116 | governmentjobs.com/careers/fairfaxcounty/classspecs/1445275 (class 20011851, S-26) | Correct | "Metric design" is really "assists with development of metrics". The "revised 2024-07-13" date (R39:302, GT:115-116) is not in the page text, so it is unverified |
| 9 | Fairfax data postings ask you to rate your Excel level | T2:149; SRC:94; GT:107 | Posting 26-01900 (opened 12/12/2026, closes 12/25/2026) | Correct | Five open Fairfax postings ask it, Crime Analyst II among them |
| 10 | Loudoun: minimum qualifications checked usually within 3 days; eligible list to manager; continuous postings weekly; tests or writing samples for certain positions | T3:147; TC:724; Q:1546; R39:302; GT:47,92 | loudoun.gov/DocumentCenter/View/192800 (PDF created 2025-07-31) | Correct | None |
| 11 | "All 80" Loudoun postings refuse "see resume"; none names a test | T3:147,160; PR:26; Q:1546; SRC:95; GT:49,100,265 | My scan of every open posting, governmentjobs.com/careers/loudoun, 2026-12-23 | Correct | 79 of 79 carry the banner today, and none names a test. Write "every open posting" |
| 12 | Loudoun Data Analyst names Excel, Power BI, SQL; its questions ask about analysis years, Power BI, SQL, sector. IT Technician II class spec | T3:189,190; TC:678; R39:302; GT:108,125,126 | jobs/5503455 (opened 10/05/2026, continuous); classspecs/1615943 | Correct | None |
| 13 | Prince William credits only supplemental answers that the education and work sections verify | T3:148,174; Q:1646; TC:677; RV:15; R39:303; GT:53 | jobs/5585758, question 01 (opened 12/18/2026, closes 1/6/2027) | Correct | None |
| 14 | Prince William "typing test of 30 words a minute and a software test" [[pwc_faq]]; "after an interview invitation" | T3:148,191 | pwcva.gov job portal FAQs (undated): the typing test is only where a posting requires it, for people contacted for interview, before the interview. The FAQ gives no speed and no software test. Both are in the Teletype Warrant Operator posting (opened 12/14/2026), the only one of 59 open postings naming a typing test | Mislabeled source | "Where a posting requires a typing test, only people invited to interview take it [[pwc_faq]]. The one posting that names tests, a 911 center job, asks 30 wpm and a software skills test [[pwc_teletype]]." The Can skip row (T3:230) citing that posting is correct |
| 15 | Timelines: Prince William 1 to 3 weeks; Alexandria 7 to 10 business days; Arlington 1 to 3 months | GT:52,57,184,193,199,203 | Prince William FAQs; alexandriava.gov/11690 (updated 2023-12-11); Arlington Application Tips and FAQs (© 2026) | Correct | Prince William says it varies; Arlington's figure is an average |
| 16 | Alexandria: supplemental answers decide first eligibility, thin answers can make you ineligible; one parks posting needs a writing sample | T3:149; PR:89; TC:677; R39:303; GT:56,102 | alexandriava.gov/go/3050 (updated 2023-12-11); jobs/5579031 (opened 12/14/2026); scan of 56 open postings | Correct | None |
| 17 | Arlington: a person reviews every application, no AI; written exams only for sworn jobs | T3:150; R39:304; GT:62,103 | arlingtonva.us/Government/Careers (© 2026); all 36 postings via the Oracle job API, 2026-12-23 | Correct | Written exams appear only in Deputy Sheriff and Police Officer. Backhoe Operator has an equipment skills test |
| 18 | No posting at the five employers names a test vendor | T3:142 | Scans on 2026-12-23: Fairfax 71, Loudoun 79, Prince William 59, Alexandria 56, Arlington 36 | Correct | None |
| 19 | A county panel "asks every candidate the same questions" | T3:184 | Not in the Fairfax overview, Chapter 5 or the Loudoun guide. Only Policy 2.10 requires it, for state agencies | Unverified | Keep the three-or-more panel [[ffx_hiring]]; attribute same questions to state agencies [[va_210]] |
| 20 | Policy 2.10: simulated exercise notice; validated scored tests not used for most jobs; one question set for every applicant; still current? | T3:157,231; R39:304; GT:71,95,219,223-227 | Policy 2.10 PDF (history ends 07-01-2023); DHRM numeric index lists "2.10 - Hiring (Effective July 1, 2023)" (© 2026; other policies there show 2025 revisions) | Correct | Still the current version in December 2026 |
| 21 | Virginia Jobs: an application changes only by withdrawing and resubmitting while the job is open | T3:171; R39:304; GT:70,296 | jobs.virginia.gov/applicant-frequently-asked-questions (undated) | Correct | None |
| 22 | Code 2.2-3905.1: "timely, good faith interactive process"; "Virginia gives a right to a reasonable accommodation" before a test | TC:869; RV:20; T2:399; R39:286,290 | law.lis.virginia.gov §2.2-3905.1 (2021 Sp. Sess. I c. 12) | Overstated | The interactive process (B5) is owed to "an employee who has requested" one. The duty (B1) is for performing a job, at employers with more than 5 employees. Applicants are protected only from refusal because an accommodation would be needed (B3). Fix: "Virginia requires reasonable accommodation, with an interactive process for employees who ask; for a test while applying, the federal ADA is the clearer right [[ada_ai]]" |
| 23 | HB 2094 vetoed, March 2025 | R39:290 | LIS data behind lis.virginia.gov/bill-details/20251/HB2094 (that page needs JavaScript): lis.blob.core.windows.net/lisfiles/20251/HISTORY.CSV | Correct | Vetoed 2025-03-24; House sustained the veto 2025-04-02 |
| 24 | va_veto filed under "Laws and government hiring rules" | SRC:108; cited at T2:399; R39:290 | iapp.org/news/a/virginia-governor-vetoes-ai-bill (IAPP news, dated 25 March 2025) | Mislabeled source | Move it to the press group, or replace it with the LIS bill page. R39 gives the date as 2025-03-24 and says "snippet only"; the page is dated 2025-03-25 and opens |
| 25 | "Virginia has no AI hiring law" (December 2026) | T2:399; TC:627; R39:286 | LIS 2026 Regular Session and Special Session I data (BILLS.CSV, Summaries.csv) | Correct | HB1514, on automated decision systems in public employers' hiring, died in House Appropriations on 2026-02-18. The enacted AI bills were a JCOTS study (HB797/SB384) and AI in schools (HB1186/SB394). Cite lis.virginia.gov/bill-details/20261/HB1514, not only the 2025 veto |
| 26 | WHRO: most 2026 AI bills tabled until 2027 | R39:290 | whro.org, 2026-02-24 (a VPM story written mid-session) | Outdated | Final status by my count of LIS bill titles: of about 19 AI bills, 7 continued to 2027, 7 died, 4 became law, none on hiring |
| 27 | Virginia's privacy law exempts applicant data | R39:290 | law.lis.virginia.gov §59.1-576 C 14 | Correct | None |
| 28 | Justice Department guidance names online games and personality tests | TC:869; R39:290 | ada.gov/resources/ai-guidance/ (May 12, 2022; returned HTTP 200 on 2026-12-23, no withdrawal notice) | Correct | The exact wording is "online interactive game or personality assessment" |
| 29 | Illinois: video act consent and deletion; no discriminatory AI from 2026 | R39:291 | 820 ILCS 42/5, /15 (P.A. 101-260, eff. 2020-01-01); 775 ILCS 5/2-102(L) (P.A. 103-804, eff. 2026-01-01). Read with curl; WebFetch failed ilga.gov's certificate check | Correct | 2-102(L) also bars zip codes as a proxy and requires notice |
| 30 | NYC Local Law 144: yearly audits and notice; the city found 1 in 32 companies, state auditors at least 17 | TC:627; R39:291 | nyc.gov AEDT page (© 2025): audit within a year of use; State Comptroller report 2024-N-6 (2025-12-02) | Correct | The report's body once says "22 companies"; its highlights say 32. I found no 2026 amendment |
| 31 | California Civil Rights Council rules since 2025-10-01 | R39:291 | Civil Rights Department release, 2025-06-30: approved 2025-06-27, effective 2025-10-01. calcivilrights.ca.gov refused automated reading (403), so I saw this only in a search summary | Correct | None |
| 32 | California privacy agency rules from 2026-01-01 | R39:291 | cppa.ca.gov/regulations/ccpa_updates.html (approved 2025-09-22, effective 2026-01-01); approved text §7200(b) | Overstated | "Took effect 2026-01-01, but the automated decision duties for hiring apply from 2027-01-01" |
| 33 | Colorado: SB 26-189 replaces the AI Act from 2027-01-01 | R39:291 | leg.colorado.gov/bills/sb26-189; Session Laws 2026 ch. 131 PDF (approved 2026-05-14) | Correct | It repeals and reenacts part 17, takes effect 2027-01-01, and applies to decisions from then. Mayer Brown and Chambers are law firm analyses |
| 34 | USA Hire used at more than 80 agencies | T3:229; RV:22; R39:314; GT:247 | opm.gov/agency-services/talent-systems/usa-hire/ (undated) | Correct | None |
| 35 | USA Hire tests are "timed" | R39:310,314; GT:249 | OPM's main and resources pages don't say so. OPM's help pages refused automated reading (403) | Unverified | Drop "timed", or cite an OPM page that says it |

Gaps:
1. California's Civil Rights Department pages refuse automated reading: https://calcivilrights.ca.gov/2025/06/30/civil-rights-council-secures-approval-for-regulations-to-protect-against-employment-discrimination-related-to-artificial-intelligence/
2. OPM's USA Hire help pages, which would settle timing and score reuse, refuse automated reading: https://support-usahire.opm.gov/hc/en-us/articles/45424508107283-General-pre-testing-tips
3. Colorado: law firm pages report a federal suit (xAI v. Weiser) that paused enforcement by the state Attorney General. I did not check the court docket: https://chambers.com/articles/colorado-rewrites-its-ai-law-what-businesses-need-to-know-about-sb-26-189
4. A June 2026 law firm alert mentions a new Connecticut AI law covering hiring. I didn't check it and the guide doesn't cover it: https://www.nelsonmullins.com/insights/alerts/privacy_and_data_security_alert/all/states-take-aim-at-ai-in-employment-decisions-illinois-s-disclosure-and-anti-discrimination-requirements-enforcement-gaps-under-nyc-s-local-law-144-and-connecticut-s-new-ai-law-privacy
5. LIS bill pages need JavaScript, so I used LIS's own data files for the 2025 and 2026 sessions: https://lis.blob.core.windows.net/lisfiles/20261/BILLS.CSV. For citations, use the bill pages, for example https://lis.virginia.gov/bill-details/20261/HB1514

## 11. Practice items and quiz questions: copied or original (report a9)

**Status.** A second check found all five changes made: the people-and-days item and the train item were replaced (two printers; a backup job's speed), the shirt item became a laptop bag, SCARCE became LENIENT, and the file headers now hold. Items added after this check ran (the topics "Your tests coming up", "Test steps at your other employers, from their cards", PI Cognitive and Vervoe, and quiz questions oat-37 to oat-41) ask about rules and strategy, not reasoning items, so none can copy a test item.

**Copied-question check: online tests guide (read-only, 2026-12-23)**

I changed no files and ran no git. No web search or URL included anything about the owner.

**Result:** No item is copied word for word. Two items are close paraphrases of official Wonderlic items: the wording is the same and only the numbers were changed. A third item shares a Wonderlic item's setting but asks a different question. Every other item is Generic or Original. That means two lines in the file headers are not quite true: "Every item is original" in `oa-practice.js` and "Every practice item is original" in `oa-topics-*.js`.

| Item (file, id or line) | Verdict | Matching source (URL) | Note |
|---|---|---|---|
| `site/data/interview/oa-practice.js` L39 (people finishing a job in days, since replaced) | **Close paraphrase** (same wording, new numbers) | Wonderlic's official practice pool, an item about a team finishing a task, https://wonderlic.com/test-takers/ (the 15-item pool behind "Take a Practice Test", in the page's script `assets/test-takers.astro_astro_type_script_index_0_lang.fZLAjzld.js`) | Same sentence frame: N people finish a job in 6 units, then how long M people take "at the same rate". Only the numbers and the unit changed. Rewrite it with new nouns and a new structure, or drop it, since oat-03 already practises this. |
| `site/data/interview/oa-topics-2.js` L84, topic `wonderlic` (a distance at a constant speed, since replaced) | **Close paraphrase** (same wording, new numbers) | A classic Wonderlic sample item about a train's speed (Q5 of Wonderlic's published sample set). Also Wonderlic's practice-pool item about a car's speed at https://wonderlic.com/test-takers/ | Same frame: a train travels X in Y, then at the same speed how far in Z. It sits in the Wonderlic topic itself, which makes it look closer. Change the setting and what it asks, for example a file-copy rate, asking for time instead of distance. |
| `oa-practice.js` L13 (a price before a discount, since replaced) | Generic, borderline | Wonderlic practice pool: an item about a discounted shirt, https://wonderlic.com/test-takers/. Same reverse-percentage type as SHL's official numerical sample: https://www.shl.com/assets/documents/rebranded-assets/product-factsheet-verify-g-plus.pdf | It asks something different (the original price, not the sale price, and 20% not 25%), so it is not a paraphrase. But a $40 shirt with a discount is the same setting. Change the object and the price. |
| `oa-practice.js` L9 (3, 6, 12, 24) | Generic | A CareerEmployer CCAT flashcard has a doubling series: https://careeremployer.com/test-prep/flashcards/ccat-flashcards. Wonderlic's pool has another one | The plainest doubling series. The flashcard is the prep site's own, not a test item. |
| `oa-practice.js` L11 (BOOK : LIBRARY :: PAINTING) | Generic | The same stem turns up in Indian civil-service exam analogy practice sets (search hit at ebooks.bpbonline.com, an SSC CGL analogies page that now redirects, so I could not open it) | A stock pair. Those sets offer different options, including "Gallery". It is not in any vendor sample. |
| `oa-practice.js` L41 (2, 5, 11, 23, 47) | Generic | The same series appears in school and competitive-exam Q&A banks, for example https://byjus.com/question-answer/complete-the-given-series-by-finding-the-missing-term-2-5-11-23-47-95 | A "double plus a constant" series. PI's official sample and TestGorilla's preview have series of the same kind, but different ones. |
| `oa-practice.js` L43 (oak, maple, tulip, pine) | Generic | None found | |
| `oa-practice.js` L71 (A taller than B, and so on) | Generic | No exact match. Many similar height-ordering items exist in exam banks | |
| `oa-practice.js` L73 (up 25%, then down 20%) | Generic | A stock textbook case, for example https://prepp.in/question/the-price-of-an-article-increases-by-25-then-decreases-by-20-6a4760e1496b4254ff8f6817 | From an exam bank, not a hiring test. |
| `oa-practice.js` L75 (1, 4, 9, 16, 25; the 10th term) | Generic | The CareerEmployer flashcards list the same squares but ask for the next term | |
| `oa-practice.js` L47, L49 (top 3 with ties; HAVING over 1,000) | Generic | Textbook patterns, as in w3schools and Neon's PostgreSQL HAVING tutorial | Not in HackerRank's SQL practice track or TestGorilla's SQL preview. |
| `oa-practice.js` L79 (highest-paid per department, ties shown) | Generic | Same task as LeetCode 184, Department Highest Salary: https://leetcode.com/problems/department-highest-salary/ | A different schema (one table) and different wording. It is the classic "top row in each group" pattern. |
| `oa-topics-2.js` L45, topic `ccat` (opposite of SCARCE) | Generic | Wonderlic's pool has a synonym item for ABUNDANT whose options include Scarce and Plentiful, at https://wonderlic.com/test-takers/ | The same word pair, but a different stem and question type. Optionally swap the word. |
| `oa-topics-2.js` L164, topic `excel` (SUMIFS for East in March) | Generic | The pattern of Microsoft's SUMIFS documentation examples | Not in TestGorilla's Excel preview. |
| `oa-topics-2.js` L284, topic `games` (balloon pumps) | Generic | It describes the published research task called the Balloon Analogue Risk Task | It describes the game; no item is copied. |
| `site/data/q/oatests.js` oat-02 (CANDID) | Generic | candid and frank are the usual textbook synonym pair. CareerEmployer uses it as an example | |
| `q/oatests.js` oat-03 (6 analysts, 4 days, 8 analysts) | Generic | Same frame as the Wonderlic pool item above. The same numbers appear in a homework Q&A: https://brightideas.houstontx.gov/ideas/six-people-can-harvest-a-field-of-strawberries-in-4-day-how-jrel | The nouns and wording are its own. Keep it. |
| `q/oatests.js` oat-05 (3, 6, 4, 8, 6, 12) | Generic | The first six terms of a Cuemath worksheet item: https://www.cuemath.com/questions/what-is-the-next-number-3-6-4-8-6-12-10 | A math-help site, not a test. |
| `oa-practice.js`, the other 30 items (L7, L15 to 33, L37, L45, L51 to 67, L77, L81 to 93) | Original | None | Platform rules and scenarios. L37 (reports, documents and confidential) matched nothing. TestGorilla's critical-thinking preview also uses "confidential documents", but in a different syllogism whose conclusion does follow. |
| `oa-topics-1.js`, all 13 worked items (likely, invite, station, pace, worktask, codesignal, cschanges, hackerrank, exactsql, coderpad, karat, codility, testgorilla) | Original | None | Strategy answers. The exactsql task is a generic group-average query. |
| `oa-topics-2.js`, 6 items (shl, amazon, personality, hirevue, oneway, aiint) | Original | None | shl ("Dana" syllogism): SHL's official deductive sample has the same "which MUST be true" format but different content. The amazon scenario is not in JobTestPrep's or PracticeTestGeeks' free Amazon work-simulation samples. The forced-choice statements do not match Wonderlic Select's sample statements. The HireVue and AI-interviewer prompts matched nothing. |
| `oa-topics-3.js`, all 6 (airules, detect, disclose, county, countytest, outofreach) | Original | None | county: Prince William's real supplemental question (posting 5585758) uses different wording and bands. |
| `q/oatests.js`, the other 33 (oat-01, 04, 06 to 36) | Original | None | oat-01 (SKETCH), oat-04 and oat-06 (AZ, CX…) matched nothing. oat-07 and oat-08: no match. PI's official sample Q11 uses the same "never sold to" logic as oat-08 but different content. oat-14: HackerRank's article has no example table. oat-15: the `top_customer` function is not found anywhere. oat-21 and oat-22: not in any Amazon or prep-site sample. oat-34: the Kenexa (KX) catalog has no sample items, only how simulations are scored. oat-35: not in TestGorilla's Excel preview. |
| `site/data/t/oatests.js`, all 19 cards (ex and test) | Original | None | Facts and arithmetic, and their own forced-choice example. |

**What I compared against, read in full:**
- **Criteria:** the CCAT prep page samples and the CCAT product page sample (4 items).
- **Wonderlic:** the 3 samples on the test-takers page, the 15-item official practice pool, the Wonderlic Select sample PDF, and the classic Wonderlic sample set.
- **PI:** all 20 official sample questions at cogsample.predictiveindex.com. I opened them in the built-in browser, answered nothing, and closed the tab.
- **SHL:** the samples in the Verify G+ and Verify Deductive fact sheets.
- **TestGorilla previews:** Excel (4 items), Numerical reasoning (4), Critical thinking (4), Verbal reasoning (4) and SQL intermediate (1).
- **Others:** Codility's demo task (MissingInteger); HackerRank's database-question article and its SQL practice-track titles; Amazon's how-we-hire page (2 work style statements, no work-simulation sample); the KX catalog PDF; free samples from JobTestPrep and PracticeTestGeeks; the CareerEmployer CCAT flashcards.

**Not checked:**
- **Criteria's practice test:** it asks for a name, email and country, and acceptance of its terms. That needs the owner, so I stopped at that form.
- **Sign-in or registration:** SHL's interactive practice tests, the CodeSignal practice area and HackerRank's sample test.
- **IKM:** it publishes no sample questions, only demos.

Apart from oat-15, which matched nothing, the set contains no coding task from these platforms.

**Suggested fixes for the caller:**
1. Rewrite or drop `oa-practice.js` L39.
2. Rewrite the train item in `oa-topics-2.js` L84 with a new setting and a new frame.
3. Change the shirt and the $40 in `oa-practice.js` L13.
4. Optionally swap the stem word in the SCARCE item.

Then correct the header claims, or keep them true once these are fixed.

## 12. Research note and report

A helper applied every row of reports a1 to a7 that touches research note 39, the report `reports/Online assessments and screening tests.md` or the 9 raw notes in `research_notes/Online assessments and screening tests/`. Each raw note now opens with a section "Corrections from the review of 2026-12-23". The 11 rows that only those files carried were checked in note 39 afterwards:

| Row | Claim (short) | Status in note 39 |
|---|---|---|
| a2 row 9 | CoderPad's AI Assist is on by default in pads | Fixed: available in every live pad, starting on or off by the org setting and switched by the interviewer |
| a2 row 19 | Karat's Redo: current use unconfirmed | Fixed: still offered where the employer enables it |
| a3 row 40 | Wonderlic and PI Cognitive both More important | Fixed: Wonderlic Less important, PI Cognitive More important, as on the site |
| a3 row 42 | Lumen doesn't name Vervoe | Fixed: Vervoe has its own More important section, with Lumen's FAQ |
| a4 row 36 | Arctic Shores, Plum and Sova "sell similar games" | Fixed: only Arctic Shores sends game-like tasks |
| a5 row 26 | Chakra runs on Claude | Fixed: its live interviewer runs on Claude, and OpenAI models write its plan and report |
| a6 row 26 | Keeper's postings name assessment providers | Fixed: they mention providers without naming one |
| a6 row 44 | Penn Foster has a video step | Fixed: recorded video interviews, no step listed |
| a7 row 26 | Most 2026 Virginia AI bills tabled until 2027 | Fixed: the final count from the state's bill data |
| a7 row 32 | California's privacy agency rules apply to hiring from 2026-01-01 | Fixed: hiring duties from 2027-01-01 |
| a7 row 35 | USA Hire tests are timed | Fixed: "timed" dropped |

The employer-card corrections of section 2 were then made in note 39 and the report as well: the top-five tables, and the employer lines for HackerRank, CoderPad, Karat, Codility, TestGorilla, work tasks, Criteria and personality tests, Keeper, Excel, recorded video, AI interviewers and AI rules. Note 39 ends with a section "Review 2026-12-23" that gives the counts and the main corrections.

Left as they are, for their writers: two other study texts say county panels ask every candidate the same questions without naming Fairfax (the panel round of the it-gov family in `site/data/paths.js`, and the "In one minute" box of `site/data/guide/dc-tech.js`). The review found that rule only in Virginia's Policy 2.10, for state agencies.

## 13. Added after the review: a phone as a second camera

The session that started this review passed on a gap from the card review of Acquia to ELLKAY: both BJAK cards list "a phone as a second test camera" as missing from the site. The guide had nothing on it. The topic "A phone as a second camera" was added to the subject `oa-start`, with quiz question oat-42 and the term card `second-camera` (More important for the role `data-ai`, Less important for the others), and the AI engineer test sheet now lists `oa-start` with a note for BJAK. A helper read the vendor pages first, and every fact used was then read again directly in the browser on 2026-12-23.

| # | Claim (short) | File | Source checked | Verdict | Fix |
|---|---|---|---|---|---|
| N1 | BJAK's candidates describe a phone camera on the keyboard and monitor while sharing the screen | new topic, what; `oa-topics-1.js` worktask, BJAK row | BJAK card, row 1 of its rounds table (candidate reports, date not shown) | Right, as a candidate report | Labeled "candidate reports, date not shown" |
| N2 | TestGorilla, which BJAK's reports name, describes no second camera | new topic, what | TestGorilla's equipment guide for candidates, opened in the browser (marked updated 8 months ago): laptop or desktop, camera snapshots, nothing on a phone camera | Right for that page | "Describes only webcam snapshots in its guide for candidates", so the owner looks for the steps in BJAK's invitation |
| N3 | TestGorilla takes a snapshot every 15 seconds (an earlier line of the guide) | `oa-topics-1.js` testgorilla, proctoring row | Snapshot analysis page for employers (updated 1 month ago): every 15 seconds. The older guide for candidates says every 30 seconds | Right, from the newer page | No change |
| N4 | TestGorilla flags a phone only when it is in use | new topic, next | Snapshot analysis page: the "Second device" flag is for a phone or tablet being used; one only lying on the desk doesn't trigger it; a flag is a signal to review | Right | Used |
| N5 | HackerRank flags phones and tablets in the webcam feed, for review | new topic, next | HackerRank's January 2026 release notes (an AI add-on feature) and its article on reviewing Proctor Mode | Right | Written as "can flag", since it is part of the AI add-on |
| N6 | Criteria's AI proctoring looks for phones and tablets | new topic, next | Criteria's AI proctoring page: "second devices", phones or tablets identified by audio and visual monitoring | Right | Used |
| N7 | Talview: browser only, QR code then an 8-digit code, Chrome or Safari, diagonal, 2 to 2.5 feet, sideways, a little above eye level, never in your hand, auto-lock off, Do Not Disturb; starting without a required second camera may end the session or disqualify you | new topic table, breaks, checks; term card | Talview's secondary camera setup guide (no date shown) | Right | Used |
| N8 | Talview's fixes: the same Wi-Fi, no mobile data on the phone, close Zoom, Teams or WhatsApp | new topic, breaks and checks | Talview's page on a secondary camera that fails to set up | Right. Its placement tip (left or right of the desk) differs from the setup guide's diagonal one | The table follows the setup guide; the topic says "often off to one side" |
| N9 | Mettl: an email invites you to a setup check; QR code; camera and microphone; front or back camera; 3 meters (10 feet) away | new topic table; term card | Mettl's mobile pairing guide, opened in the browser: "3 meter (10 feet)" and "Updated: 3 years ago" | Right. The helper reported no date, but the page says updated 3 years ago | The table and the source title say the page is about 3 years old |
| N10 | Testlify: the same test link on the phone; no start until it connects; don't continue while it is disconnected; ask the employer for a new attempt; cable out of view; no network switching | new topic table, breaks; oat-42 | Testlify's help page, updated 2026-12-01 | Right | Used |
| N11 | "A December 2026 report mentions setting up a webcam and a phone" for Sovos' test | `oa-topics-1.js` upcoming, Sovos | Sovos card history: the line came in at 16:47 and the card review removed it at 17:02, together with the December 2026 report behind it | No longer supported | Removed. The retake and coding parts stay, since the card still has them |
| N12 | A Sovos source title gave the report's day, "posted 2026-04-23" | `oa-sources.js` sovos_gd | The Sovos card now says "April 2026", from a search summary | Too precise | The title now says April 2026 |
| N13 | Lumen's Vervoe test is due within 3 days of applying, and only those who finish are considered (the research-note helper doubted "of applying") | guide, note 39, report | Lumen's FAQ, opened in the browser: "at latest within 3 days of your application date"; "only candidates who complete the Vervoe process will be considered" | Right | No change |
| N14 | No other employer card mentions a phone camera | new topic, why | A search of every card for a phone near the words camera, webcam, proctor, assessment or test | Right on 2026-12-23 | Used |

## 14. Added after the review: the four-fifths rule's federal status, and a dead Vervoe link

The session that started this review passed on two fixes found by other reviews. Both were checked on the agencies' and the vendor's own pages on 2026-12-23.

| # | Claim (short) | File | Source checked | Verdict | Fix |
|---|---|---|---|---|---|
| F1 | HireVue's models must pass the four-fifths rule, given with no word on the federal rule behind it | `oa-topics-2.js`, HireVue table, Fairness row; `oa-practice.js`, the medium question on the four-fifths rule; `t/oatests.js`, bias audit card; `research/39`, HireVue row; the report's HireVue table | EEOC press release, 2026-12-08 | Outdated (the vote was missing) | Each place now says the rule comes from the federal Uniform Guidelines of 1978, that the EEOC voted on 2026-12-08 to rescind their selection standards, and that the change starts 30 days after it appears in the Federal Register. HireVue's claim stays as HireVue's. |
| F2 | The vote: 2-1, to rescind the selection standards of the Uniform Guidelines (29 C.F.R. Part 1607), keeping their recordkeeping provisions and certain related definitions | new source `eeoc_ugesp` | Same release | Right | Used as written. The release names the four-fifths rule among what the Guidelines adopted, and gives as a reason that the Civil Rights Act of 1991 does not take it in. The final text, which will list the sections kept, was not yet published. |
| F3 | The change starts 30 days after it appears in the Federal Register, and it had not appeared by 2026-12-23 | new source `fr_eeoc`; bias audit card; practice answer | Federal Register search and its API: 6 EEOC documents since 2026-12-01 (the end of the EEO-1 to EEO-6 reports, part 1602, effective 2027-02-09; federal sector EEO, part 1614; meeting notices), none on part 1607; the public inspection list had no EEOC document | Right on 2026-12-23 | So the rule still stood in December 2026. Check the Federal Register again before relying on it in 2027. |
| F4 | Disparate-impact liability under Title VII stays | bias audit card | Same release: the rule "does not eliminate disparate-impact liability under Title VII" | Right | Added to the card, with what it means for a test: the employer can still be asked to show that the test fits the job. |
| F5 | OPM had already removed its references to the Guidelines from federal personnel rules | `research/39`, the new federal row in "Laws on AI in hiring" | Federal Register document 2026-15586, published and effective 2026-07-31 | Right | In the research note only. |
| F6 | The raw notes on HireVue's four-fifths test, and the terms line that calls the rule federal guidance with no status | `personality-and-game-tests.md:21`, `video-and-ai-interviewers.md:43` | Same sources | Outdated | Each file's corrections list at the top has a new bullet with the vote and its status. The dated lines stay as written. |
| F7 | A dead Vervoe FAQ link in `oa-sources.js` | source `vervoe_tech`, "Vervoe: technical hiring FAQs", https://vervoe.com/technical-hiring-faqs | The page returns 404 on 2026-12-23 | Gone | Already removed from `oa-sources.js` during this review (commit 991b62fd, 16:49), and nothing cited it, so no page replaces it. The 8 Vervoe help pages that the guide and quiz cite all open with the titles their sources give, and Lumen's FAQ on its Vervoe test opens too. |

Left alone: the AI engineering guide (`aieng-*.js`) has its own lines on the four-fifths rule and its own EEOC source. It belongs to another review.
