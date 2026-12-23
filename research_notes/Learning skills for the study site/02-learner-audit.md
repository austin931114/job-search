# Learner audit of the study site, 2026-12-23

The study site in `site/`, used the way a learner would use it with one hour to two days of notice. This note is part of
the learning-skills work (note 54). The owner's own findings are in `00-own-findings.md`; this note says where it agrees
with them, so the same point is not counted twice.

## How it was tested

- Playwright 1.65.1 with Chromium, a fresh browser context for each run, on a desktop window of 1280x900 and on an
  iPad size of 820x1180 with touch and the iPad Safari user agent. WebKit was not installed, so this is Chromium
  imitating an iPad, not Safari itself.
- The server was a scratch copy of `serve.js` on port 8449 that wrote to a temporary answer log. No test answer
  reached the owner's log.
- Every page opened was watched for console errors, page errors and failed requests.
- Timing: the pages and quizzes were driven by scripts. Reading and speaking times are estimates from what was on
  screen: 180 words a minute for reading (the site's own figure, `tools/subject-picks.js` line 20), the stated
  length of each spoken model answer, and about 1 minute for each quiz question with recall first and feedback.
- Evidence: screenshots and raw numbers are in the audit's scratch folder,
  `/private/tmp/claude-501/s/758349970264/scratchpad/audit/` (screenshots under `shots/`). That folder can be
  cleared, so every number used here is also written out below.
- **The site changed during the audit.** At about 17:17 to 17:36, other sessions added short plans: a "Get a plan"
  picker on the start page, a "Short on time? A plan" button on each study sheet, `site/plan.js`,
  `site/data/plans.js`, and employer cards inside the site (`site/data/card/`). Scenario A was run twice, once on
  the study sheet path that existed at the start and once on the new plan path. Each finding says whether plans
  change it.

What already works well and should stay:

- Every wrong option has a reason (1,000 of 1,000 support questions). After a wrong answer the feedback gives the
  answer, the explanation, why the chosen option is wrong (open) and why the others are wrong (folded), plus the
  terms behind the question.
- Recall first is on by default: the options stay hidden until the learner has tried from memory.
- A miss or a guess comes back once at the end of the quiz, and that repeat is not counted as a new answer.
- The new plans have the right shape: short blocks of learn, quiz, then say out loud. A 1-day plan ends with a redo
  of the day's misses and adds a 15-minute redo on the morning of the interview. A 2-day plan starts day 2 with a
  quiz on day 1. In plan mode a subject page shows only the plan's part (Terraform: 312 of 2,387 words visible), and
  the quiz results link back to the plan and on to the speaking step.
- Answers given in one browser show up in another: Study next and the plan's redo counts both read the server log.
- On the iPad size no page scrolled sideways, and the plan's tick boxes have 44x44 touch areas.

## 1. Scenario A: one hour before the Deployment round (Cloud support engineer)

### Path 1: the study sheet (the site as it was at the start)

| Step | What the site says it takes | What was on screen | Likely real time |
|---|---|---|---|
| Start page, search "Support Engineer II", open the job family, open the Deployment round | nothing | 3 taps; each page loaded in 0.05 to 0.7 s | 1 to 2 min |
| Read the Deployment sheet | "45 to 60 minutes" (the length of the interview, shown above the reading times); "12 important subjects, about 5 h 25 min to read"; Less important 1 h 47 min | 12 More important subjects | 1 to 2 min |
| Subject 1: Deployment: the quick review and three core questions | 30 min for the important parts | 4,792 visible words (27 min of reading), 3 closed model answers (about 3.5 min spoken), 14 terms; 15 desktop screens, 12.2 iPad screens | 35 to 40 min |
| Subject 2: Release strategies and rollback | 23 min, plus 10 min of follow-up drills | 4,622 visible words (26 min), 17 model answers (about 6.5 min spoken), 8 drill chains; the first likely question comes after 354 words of explanation | 40 to 45 min |
| Subject 3: Deployment cases | 26 min, plus 18 min for the rest | 957 visible words, then 48 closed practice answers (4,749 words: 26 More important, 22 Less important) | 60 to 75 min if each case is said out loud first; 35 to 40 min for the 26 More important ones |
| Mixed quiz from the sheet button | nothing on the button | 20 questions plus 8 repeats of misses and guesses; about 63 words per question, 62 words of feedback after a right answer and 168 after a wrong one | about 30 min |
| Results page | | "14 / 20 (70%)" | 1 to 2 min |
| Study next, then "Redo 8" | | page loaded in 0.67 s; 8 questions | 5 to 6 min |

The first three subjects, the quiz and the redo come to about 2 h 50 min to 3 h 20 min, against a claim of 1 h 29 min
for the three subjects. Within one hour, a learner who reads in sheet order finishes subject 1 and never reaches a
quiz. A learner who takes the quiz and the redo first (about 36 minutes) has about 24 minutes left for reading, less
than subject 1 needs.

### Path 2: the short plan (added during the audit)

Start page, "Get a plan", job Cloud support engineer, round Technical round, time 1 hour, then "Open my plan".

| Step | What the plan says it takes | What was on screen | Likely real time |
|---|---|---|---|
| Picker to plan | | 3 taps; the time choice starts on "1 day" and has to be changed | 1 min |
| Block 1: How this round goes | 5 min | two short paragraphs | 1 to 2 min |
| Block 2, learn: Terraform | 7 min | 312 visible words, 4 likely questions to answer out loud | 6 to 8 min |
| Block 2, learn: CloudFormation and CDK | 5 min | 256 visible words, 1 likely question | 3 min |
| Block 2, quiz | 10 questions, 10 min | 10 questions plus 5 repeats (3 wrong on purpose, 2 guessed) | 13 to 16 min |
| Block 2, say out loud | 10 min | 10 follow-ups (8 for Terraform, 2 for CloudFormation) | 5 to 8 min |
| Right before the call | 5 min | introduction, biggest risk, two questions to ask | 5 min |
| Whole plan | "About 42 min of study. It covers 2 of 55 important subjects" | the next block (39 min) did not fit | 35 to 45 min, leaving 15 to 20 min of the hour with nothing in it |

The plan's times are close to what was measured. The gaps are what it chooses first and what fills the rest of the
hour (finding 1).

### The checks in Scenario A, in short

- **Feedback after a wrong answer:** detailed and specific (see above). A confident wrong answer and a guessed wrong
  answer both get only "Not quite" (finding 4).
- **Pretest and free recall:** recall first hides the options, but there is nowhere to put the recalled answer
  (finding 6). In plan mode the short answer is shown above the question (finding 2).
- **Confidence:** only "I'm guessing" (finding 4).
- **Spacing with the interview tomorrow:** without a plan, a redo done straight away clears every miss, and nothing
  else comes back that day. The plans add a redo at the end of the day and on the morning of the interview, but an
  early retry empties both (finding 3).
- **Interleaving:** the sheet's mixed quiz and the 40-question quiz built for Scenario B mixed subjects well. Plan
  quizzes are blocked by subject (finding 18).
- **Worked examples and spoken answers:** model answers are closed until opened, which is good. Nothing rates or
  records a spoken answer, and a scoring checklist exists only on the Exercises page (finding 5).
- **Term cards:** no way to hide the meanings and test yourself (finding 14).
- **Quick or deep:** "Only More important" does nothing on Deployment cases (finding 11). Plan mode gives the short
  view.
- **iPad:** after "Check answer" the Next button is below the fold, and many tap targets are small (finding 9).
- **Voice and keyboard:** Enter does nothing on the "I'm guessing" box, and the option names run the letter into the
  text (finding 16).
- **Unclear wording:** see finding 19.

## 2. Scenario B: one study day for two interviews

The two interviews: the Amazon support job family (Cloud support engineer, role `support`), and the ElevenLabs
forward deployed engineer card (job family `fde`, role `solutions`). The card's loop: a recruiter call, a 60-minute
online test, live Python, a customer case, then a founder. Its biggest risk is the timed online test.

How the site maps them:

- Amazon: the plan kind "Technical round" covers the rounds tech, linux, deploy, webmobile and customer
  (`site/data/plans.js` line 59). The Deployment sheet alone has 12 More important subjects.
- ElevenLabs: before 17:17 the card existed only in `career-data/interview-prep/`, which `serve.js` does not serve:
  it returned 404, so it could not be opened on the iPad. Now it is in `site/data/card/` and has its own plans. The
  "Online test" plan starts with "The job in 15 minutes", then Algorithm puzzles, Practical code on messy data (two
  parts), Online tests, CodeSignal and HackerRank, APIs, SQL (two parts), reading code you did not write, and AI
  tools.
- The two lists share no subject, so no study counts for both.

The day built on the site:

| When | What | Where |
|---|---|---|
| 0:00 | ElevenLabs: The job in 15 minutes | `prepare.html?card=elevenlabs-forward-deployed-engineer&kind=test&time=1d`, block 1 |
| 0:15 | Amazon: How this round goes | `prepare.html?job=aws-support&kind=tech&time=1d`, block 1 |
| 0:20 | A 40-question pretest mixed from both: 18 Amazon questions and 22 ElevenLabs questions, 19 switches between the two, at most 5 in a row from one side | a hand-built address, `quiz.html?subjects=<12 Deployment ids>,<12 card ids>&count=40&start=1`. No button makes it; the `subjects=` form is documented only in `README.md` and code comments |
| 1:05 | Blocks of the two plans in turn: Amazon block 2 (Terraform, CloudFormation), ElevenLabs block 2 (Algorithm puzzles), Amazon block 3 (Pipelines, Release, Auto Scaling), ElevenLabs block 3 (Practical code on messy data), and so on, with a 10-minute break after each | two tabs, one plan in each |
| about 6:00 | Redo the misses of both | two separate redo blocks, one in each plan; Study next has to be opened twice, once for each role |
| next morning | Each plan's "The morning of the interview", 15 min each | two plans |

Time to put it together: with plans, about 2 minutes for the two plans, plus 10 to 15 minutes to type the
combined quiz address on a computer (24 ids, about 600 characters). That is not practical on an iPad. Before
plans, about 15 to 20 minutes, and only if the `subjects=` form was known.

What was missing:

- **One plan for two interviews.** The start page's "Go on with your plan" keeps only the last plan opened. After
  both plans were opened, Study next showed neither (finding 7).
- **Dates.** The picker offers time-left buckets (1 hour, 4 hours, 1 day, 2 days), not interview dates. Two
  interviews on different days cannot be set.
- **A mixed quiz across both** from a button. The hand-built one worked (0.65 s to load). Its results page had no
  link back to either plan or sheet.
- **One redo list.** Study next splits by role (support or solutions), and each plan's redo covers only its own
  subjects.
- **Time.** Each 1-day plan fills a whole day (Amazon: 7 h 50 min, plus 15 minutes the next morning). Nothing trims
  two plans into one day. Before plans, the More important reading alone was about 5 h 25 min for the Deployment
  sheet and about 5 h 9 min for the card's More important subjects.
- **Content.** The card itself notes that voice agents are missing from the site, and ElevenLabs sells voice AI.

## 3. Findings

Ranked by how much each helps someone with one to two days left. Size: S is under a day of work, M is one to three
days, L is more.

**1. The 1-hour plan covers 2 of 55 subjects, leaves 15 to 20 minutes empty, and starts somewhere other than the
sheet does.** Size S.
- Where: `site/data/plans.js` line 84 (the ranking for aws-support, technical round: terraform first, `deploy`
  24th); `site/plan.js` `build()`, which adds only whole blocks and stops at the first block that does not fit;
  the "If you finish early" list in `site/prepare.html`.
- What happened: the 1-hour plan is one learning block, Terraform and CloudFormation (32 min), plus 5 minutes before
  and after. It says "About 42 min of study. It covers 2 of 55 important subjects". The rest of the hour has nothing
  in it, and "If you finish early" lists 18 Less important subjects, all new reading. The Deployment sheet starts with
  "Deployment: the quick review and three core questions". The plan ranks that subject 24th, leaves it out of the
  1-day plan, and reaches it only on day 2 of the 2-day plan. A learner who opens both pages gets two different first
  steps for the same interview. `research/49-short-plans-2026-12-23.md` is named in `plans.js` as the evidence for
  the ranking, but it was not in the repository at 17:45.
- Method: cognitive load (deciding what comes first), retrieval practice (using spare minutes for recall rather than
  new reading).
- Evidence: `shots/p02-plan-aws-tech-1h.png`, `shots/p03-plan-aws-tech-2d.png`, `shots/a04-deploy-sheet.png`.
- Change: fill the rest of a 1-hour plan with a 10 to 15 minute block: a recall pass over the round's quick review
  (or the sheet's "In one minute" boxes), then a redo of that hour's misses. Make the plan and the sheet agree on
  the first subject, or have the sheet say why the plan starts elsewhere.

**2. In plan mode the short answer comes before the question.** Size S.
- Where: `site/interview.js` lines 111 to 116 (the short view: "the short answer first ... then the likely
  question"). Plan-mode subject pages tell the learner the reverse: "Read the question, say your answer out loud,
  then check the short answer."
- What happened: each item shows the title, the tag, the short answer, then "Likely question", then a closed model
  answer. The order was confirmed in the page structure and on screen, on both desktop and iPad. The learner reads
  the answer first and is then asked to come up with it.
- Method: pretesting, generation.
- Evidence: `shots/p11-plan-learn-Terraform.png`, `shots/q04-ipad-subject-plan-mode.png`.
- Change: in the short view, put the likely question first and hide the short answer behind "Show the short answer"
  (one tap). Do the same for the "In one minute" boxes when they are used for review.

**3. An immediate retry wipes out the misses.** Size S.
- Where: `site/quiz.html` line 652 (`retryMissed` starts a normal session, not a repeat); `site/plan.js` `missed()`
  (lines 236 to 245) and `site/study.html` both go by the last answer that is not a repeat.
- What happened: question core-07 was missed in one quiz; its repeat at the end of that quiz was right, which
  correctly did not count. "Retry the ones I missed or guessed" was pressed seconds later and the question answered
  right. It left Study next at once. The plan's "The end of the day: redo what you missed" uses the same rule, so a
  learner who retries straight after a quiz finds the end-of-day redo empty: no delayed test of exactly what they
  did not know.
- Method: spacing, successive relearning.
- Evidence: the browser's log for core-07 read wrong, repeat right, right (`a8-retry.js`).
- Change: log Retry answers as repeats, or clear a miss only with a right answer at least 10 minutes later. The
  short schedule in `00-own-findings.md` section 2 does the second.

**4. Confidence is one tick box, and the score counts lucky guesses.** Size M.
- Where: `site/quiz.html` line 73 (`#guess`), line 584, line 597 (`finish()`).
- What happened: the only confidence input is "I'm guessing", which appears with the options after recall. A
  confident wrong answer and a guessed wrong answer get the same "Not quite". The results page counted guessed right
  answers as right: "14 / 20 (70%)" for a session that Study next showed as 60% "Right, not guessed". The plan's
  quiz showed 7/10 with 2 of the 7 guessed.
- Method: confidence ratings. Wrong answers given with confidence are the ones most worth flagging, and they are
  corrected best when flagged.
- Evidence: `shots/a21-feedback-confident-wrong.png`, `shots/a23-feedback-wrong-guess.png`,
  `shots/a24-results.png`, `shots/p20-plan-quiz-results.png`.
- Change: after recall, three taps: Sure, Not sure, Guess. Mark "Sure, but wrong" plainly in the feedback, put those
  first in every redo, and show the score as "right and sure" with guesses counted apart. The voice quiz already
  uses sure, not sure and guess, so the same words fit.

**5. Spoken answers are neither rated nor recorded.** Size M.
- Where: `site/subject.html` line 99 (the "Say it out loud" step in plan mode); `site/interview.js` line 83 (model
  answers); `site/scenarios.html` (the only scoring checklist).
- What happened: block 2's speaking step had 10 follow-ups, each "Say it, then open the answer", and no way to mark
  how it went; nothing is saved. The 8 drill chains on Release behave the same way. A 10-point checklist with a
  score exists only on the Exercises page. The plan's end-of-day block says "say again the answers you were unsure
  of", but nothing records which ones those were.
- Method: retrieval practice with feedback, worked examples, successive relearning.
- Evidence: `shots/p21-plan-say-step.png`, `shots/a53-release-drill.png`, `shots/a52-exercise-feedback.png`.
- Change: once an answer is opened, show three buttons (Got it, Partly, Missed) and save them with the answer log.
  `serve.js` needs a kind for this, as `00-own-findings.md` notes. The end-of-day block then lists the Partly and
  Missed ones. For model answers in the guides, show 3 to 5 key points as ticks beside the model answer.

**6. Recall first leaves no trace.** Size M.
- Where: `site/quiz.html` line 44 (recall first on) and line 436 (the hint).
- What happened: the hint says "Answer from memory first. Say or write your answer, then show the options." There
  is nowhere to write or dictate, and nothing compares the attempt with the answer, so the recall attempt is lost
  once the options appear. No question in the bank is a free-recall question.
- Method: generation, retrieval practice, feedback.
- Change: add an optional text box under the question (dictation on the iPad works in a text box). After Check,
  show it beside the right answer with one tap: "My recall was right, partly right, or wrong". When the recall was
  wrong but the option picked was right, count it as a guess.

**7. Two or three places answer "what next", and they disagree.** Size M.
- Where: `site/study.html` line 146 (the sheet card appears only when the saved home step has a round);
  `site/common.js` line 213 (`setHome`); `site/prepare.html` line 115 (a plan saves the home step without a round);
  the start page's "Go on with your plan".
- What happened: once a plan is opened, Study next shows neither the plan nor the sheet card. It shows only the
  role card ("Deployment basics and the three core questions: 1 missed. The set holds 1 questions."). The start page
  shows only the last plan. With the clock set to 08:00 the next morning, the quiz setup said 0 missed and 0 due for
  Second pass, while Study next said 9 missed and 22 due. The quiz reads only this browser's record, and
  `00-own-findings.md` section 1 found the same split.
- Method: spacing (one queue of what is due), cognitive load.
- Evidence: `shots/a40-study-next-tomorrow-0800.png`, `shots/a41-quiz-setup-tomorrow-0800.png`; the Study next
  text after both plans were opened (`d1.json`).
- Change: have Study next open with the current plan's next block and its redo count, all read from one record of
  misses (the `review.js` approach in `00-own-findings.md`).

**8. Follow-up answers are open on the reading pages.** Size S.
- Where: `site/interview.js` line 120 (the "What they ask next" table: "If they ask" beside "Say").
- What happened: on normal subject pages and in the guides, each follow-up question shows with its answer beside
  it. That was 56 tables on the DevOps guide and 7 rows on Release. In plan mode they move to "Say it out loud" and
  are closed, which is right.
- Method: retrieval practice.
- Evidence: `shots/a11-subject-release.png`, `shots/i15-guide-devops.png`.
- Change: close the Say column everywhere, with a tap on a row to show it, as plan mode already does.

**9. iPad: Next ends up below the fold, and tap targets are small.** Size S.
- Where: the feedback area in `site/quiz.html`; navigation and chip styles in `site/style.css`.
- What happened (Chromium at iPad size): after "Check answer", the Next button was below the fold on 5 of 6
  questions, needing 38 to 320 px of scrolling each time. Under 44 px were the top navigation links (37 px tall),
  sheet chips (about 30 px), the "I can do this" box on subject pages (22x22), term buttons (29 px) and "End now"
  (34 px). Each page had 58 to 315 small targets. The hints on how to study ("Say it out loud first...") are 13 to
  14 px muted text, against 17 px body text. The term pop-up is 526 px tall. The DevOps guide is 123 iPad screens
  long and the terms page 474.
- Method: cognitive load (friction on every question).
- Evidence: `shots/i10-quiz-recall.png`, `shots/i11-quiz-after-check.png`, `shots/q02-ipad-plan-1h.png`.
- Change: keep Check and Next in one bar fixed to the bottom of the screen, scroll the feedback to its top, make
  targets at least 44 px, and show the study hint once at body size.

**10. Two interviews cannot share a plan.** Size M for a first step, L in full.
- What happened: see section 2.
- Method: interleaving, spacing, cognitive load.
- Change: first step (M): "Add another job to today", which takes turns between the blocks of two plans and ends
  with one redo of both. In full (L): a short list of upcoming interviews with a date for each, one Today view, and
  one mixed quiz from a button.

**11. "Only More important" does nothing on Deployment cases.** Size S.
- Where: the filter in `site/subject.html` line 130; the case and question blocks in deploy-cases carry no
  `data-imp`.
- What happened: of 48 practice cases, 22 are tagged Less important. With the filter on, all 48 stayed. The filter
  hid nothing on the Deployment subject, removed 9% of the words on Release (4,622 to 4,219) and 26% on the DevOps
  guide (38,982 to 28,797).
- Method: cognitive load.
- Evidence: `a9b.js` (filter on, 48 cases still visible).
- Change: give every case and question block its tag, and have `check-data.js` check that every tagged item can be
  filtered.

**12. Results do not lead back to the reading.** Size S.
- Where: the results rows and feedback links in `site/quiz.html` (line 542: "Study guide" opens `guide.html` in a
  new tab).
- What happened: results rows use quiz topic names ("Web and mobile apps on AWS 2/5"). These are not the sheet's
  subjects and are not links. On an iPad, the new-tab links pile up tabs. In plan mode the results do have "Back to
  my plan" and "Next: say it out loud".
- Method: elaborative feedback.
- Evidence: `shots/a24-results-full.png`, `shots/b03-combined-results.png`.
- Change: list each missed question with a link to its subject item (`subject.html?id=...#t-...`), opening in the
  same tab.

**13. A plan does not show what a block achieved.** Size S.
- Where: `paintPlan` in `site/prepare.html`; `missed()` in `site/plan.js`.
- What happened: after block 2's quiz (7/10), the plan still said "0 of 3 done" until the learner ticked it, and
  showed no score. The end-of-day redo counts every earlier miss on those subjects, from any day. In a fresh browser,
  before any block was done, it already showed "Redo 15 missed questions" from older answers, under the heading
  "redo the questions you missed today".
- Method: feedback, spacing.
- Change: show each block's last quiz score on the plan, tick the quiz part automatically, and split the redo into
  today's misses and older ones.

**14. Terms cannot be tested.** Size S to M.
- Where: `site/subject.html` line 111 ("Cover the right side and say it"); `site/terms.html` (1,211 terms for the
  support role; it offers only Find and Quick review).
- What happened: the page asks the learner to cover the meanings but has no way to hide them, and no way to mark a
  term as known or not sure.
- Method: retrieval practice.
- Evidence: `shots/a54-terms.png`, `shots/i16-terms.png`.
- Change: add a "Hide meanings" switch with tap to show, plus a "Not sure" mark that feeds the redo. A 10-term recall
  round would fit at the start of a plan block.

**15. The right option is often the longest.** Size M.
- Agrees with `00-own-findings.md` section 3, so it is counted there.
- Counted separately for the support role: the right option was the only longest one in 33% of 987 single-answer
  questions, and at least 30% longer than every other option in 13%. In these families it is the longest almost
  every time: lc-infra 9 of 9, chd 94% (18 questions), chdata 92% (12), chw 90% (20), chb 88% (17), its 82% (34),
  spk 63% (35). In the Deployment mixed quiz, 5 of 20 (4 of them chd).
- Method: retrieval practice (a test that can be passed on length measures nothing).
- Change: even out the options, starting with these families and the list in `answer-length-cues.csv`.

**16. Keyboard and voice control.** Size S.
- Where: `site/quiz.html` line 693 (key presses are ignored when focus is in a form field); `site/style.css` lines
  317 and 318 (key hints hidden on touch screens).
- What happened: after ticking "I'm guessing", Enter does nothing, so a keyboard user is stuck until they Tab to
  Check. Reaching the box took 17 Tab presses, because each term button in the question is a stop. There is no key
  for "guessing". Option names read "ADuration" and "BErrors, for a longer period", with the letter run into the
  text, which is what VoiceOver and Voice Control hear. An iPad with a keyboard shows no key hints.
- Evidence: `shots/a50-keyboard-guess.png`, `shots/a22-feedback-right-guess.png`.
- Change: let Enter submit from the box, add a G key, name options "Option A: ...", and show the hints once a key
  has been pressed.

**17. Ticks need no check.** Size S.
- Where: "I can do this. Can you already do this? Tick it and go on." on every subject page; the sheet counts a tick
  as done.
- Method: retrieval practice (feeling that you know is not the same as being able to recall).
- Change: offer "Check me" (3 quick questions) before a tick counts, or show unchecked ticks apart.

**18. Plan quizzes are blocked by subject.** Size S.
- Where: each plan block quizzes only its own 1 to 3 subjects. The mixed quizzes come only in "Test yourself on
  everything so far" and at the start of day 2. The sheet quiz picks new questions first, then missed, then oldest,
  not balanced by subject (`site/map.js` lines 79 to 86). Misses all come back together at the end.
- Method: interleaving, spacing within the session.
- Change: bring each miss back after 3 to 5 other questions instead of all at the end, and balance the sheet quiz
  across its subjects. Blocked practice followed by a mixed quiz is a fair order for one to two days, so this is
  small.

**19. Wording.** Size S.
- `site/study.html` line 119: "The set holds 1 questions." and "Start these 1".
- `site/quiz.html` line 101: "Progress is stored only in this browser. Nothing is sent anywhere." This is not true
  when the site is served by `serve.js`: every answer goes to `/api/answers`.
- The quiz progress adds repeats to the total, so the end keeps moving ("Question 3 of 21", later "16 of 28"). Count
  repeats separately.
- On the sheet, "45 to 60 minutes" is the length of the interview but sits above reading times measured in hours.
  Write "The interview takes 45 to 60 minutes".
- The Second pass hint says "With an interview tomorrow, use Missed questions instead", but Missed questions reads
  only this browser (finding 7).
- In plan mode the subject side menu lists both "Say it out loud: follow-up chains" and "Say it out loud", while the
  plan links to only one of them.

**20. Answer uploads show as failed when leaving the quiz.** Size S. See the next section.

## Answer log round trip

Passed. Of 36 answers given in one browser, `GET /api/answers` (status 200) returned all 36 with that browser's
device id: 28 quiz answers and 8 repeats. The browser's queue of unsent answers was empty afterwards, and Study next
counted them ("Using 20 recorded answers ... from every device ... plus this browser" during the first quiz). A
fresh browser saw the same answers in the plan's redo counts. The scratch log held 112 lines at the end with no
duplicate ids.

## Console errors and failed requests

- About 420 pages were opened: 403 in a sweep covering 12 page types, 23 job families, 143 sheets and 225 subjects,
  plus all 18 interview guides and the new plan pages (picker, the 1-hour, 1-day and 2-day plans, three ElevenLabs
  plans, plan-mode subject pages, a plan quiz), on desktop and at iPad size. **No console errors, no page errors and
  no failed loads of site files.**
- The one recurring item: `net::ERR_ABORTED` for `POST /api/answers`, reported for `quiz.html` when the learner
  leaves the quiz page, once for each answer given on it (15 in the plan run, which had 15 answers). No data was
  lost: the server had stored every answer, and the unsent queue was empty afterwards. Source: `flush()` in
  `site/common.js` (line 426) checks the response status but never reads the response body, so each request stays
  open until the page unloads, and the browser then reports it as aborted. If a send really is cut off, the answer
  stays queued for the next page, and `serve.js` stores each id once, so nothing is counted twice. Change: read or
  cancel the body in `flush()` (`r.text()` or `r.body.cancel()`), and add `keepalive: true` for a page closed right
  after an answer. Size S.
- Before 17:17 the ElevenLabs card, linked from the job's prep file, returned 404 through `serve.js`, because it
  lived in `career-data/`. It is now in `site/data/card/`.
