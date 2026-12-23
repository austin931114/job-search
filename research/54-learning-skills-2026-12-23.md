# 54. Learning skills, and what they change in the study site (2026-12-23)

## In short

**Question.** The owner asked to find existing AI skills for building this kind of learning system, install the ones
that are safe, and use them to make the site better for learning and easier to learn, for an interview 1 to 2 days
away.

**Answer.** Nothing new was installed. The two skills that pass every test are Anthropic's `learn` and
`skill-creator`, and both were already installed. Every other candidate fails at least one test, or could not be
read in full before the search stopped:

- Most come from GitHub or skills.sh, not from Anthropic or the owner's catalog.
- Some fire on requests that are not about studying, or change every session through a hook.
- Some send data to a service.

Their methods were still read and used, with each source named (section 3). The search of the owner's catalog
stopped before it was finished, when the account reached its weekly limit (it resets 2026-12-30 at 1 pm Eastern).
The one catalog skill that looked close, Study Desk, is listed in section 2 with what is still to check.

**What was built.** Three things, all in new files:

- `site/learn/review.js`: one set of review rules for the whole site. From the answer log alone, it says which
  questions are missed, due or mastered, with the rules of study.html. It adds a short schedule for an interview
  less than 48 hours away. Today the quiz page and the subject progress read a record that lives in one browser, so
  a miss on the iPad or by voice does not come back on the laptop's quiz page. `tests/learn-test.js` checks it
  against study.html's own rules.
- `.claude/skills/voice-quiz/`: a project skill. Claude quizzes the owner out loud or in chat from the question bank:
  the answer from memory first, then the options, then why. Each answer goes into the same log as the pages. It also
  drills spoken answers from the interview guides, and it takes an employer card or two interviews at once. 14 checks
  are in `test.mjs`.
- Length cue lists: `research_notes/Learning skills for the study site/answer-length-cues.csv` and
  `03-length-cues-first.md`. In 395 questions the right option is at least 30 percent longer than every other
  option, so a learner can pick it without knowing the answer. 62 of them are More important for the two jobs used
  in the audit.

**What changes on the site.** A learner's audit (section 4) and this review found 22 changes in the pages and their
scripts, ranked in section 6. The three most useful are small:

1. "Retry the ones I missed" clears the misses it should keep.
2. In a short plan, the short answer is shown above the question it answers.
3. The 1-hour plan covers 2 subjects and leaves 15 to 20 minutes empty.

Those files belong to the session that builds the short plans ("fast-prep"), so all 22 were sent to it. It has done
1, 3 and 11, and is building 2, 8, 13 and 15. It handed the rest back. They wait for the coordinator to assign them,
because each one touches a page that fast-prep is still editing (section 6).

## 1. How the skills were found and checked

- **Where we looked:**
  - the owner's claude.ai catalog: SearchSkills found nothing; SearchPlugins found 10 study plugins in the Anthropic
    Directory, 9 from community authors and 1 (Studytote) from a partner;
  - Anthropic's official plugin marketplace (the local copy, 316 plugins);
  - the skills already on this computer;
  - the public lists: skills.sh, three "awesome" lists and web search, 15 skills read in full.
- **Rules for each candidate.** Read the whole SKILL.md and every file it ships. Install only if all three hold:
  - (a) it comes from Anthropic or the owner's catalog;
  - (b) its description fires only on study or learning requests;
  - (c) it runs no script that was not read, and sends no data anywhere.

  Nothing from another source was downloaded or installed: its text was read on the web as data.
- **What stopped early.** The agent vetting the catalog plugins reached the weekly limit before it wrote its notes.
  It had finished Study Desk and was still reading these:
  - the education library;
  - learning-framework and learning-tutor;
  - Learning App Design, whose files it had not found;
  - five more finds: Adaptive Tutor, Agora Learning, interview-sim, Socratic Tutor and Anthropic's law-student.

  Its work so far is saved, and it can go on after 2026-12-30.

## 2. Skills found, and the verdict on each

### Anthropic

| Skill | What it does | Verdict |
|---|---|---|
| `anthropic-skills:learn` | Teaching and tutoring: diagnose first, one step per turn, quizzes and flashcards on request. SKILL.md (13,448 bytes) and a licence file, no scripts | **Passes. Already installed.** It triggers on "quiz me" too, so the voice-quiz description says it takes over in this repository, where only it records answers |
| `anthropic-skills:skill-creator` | Writing and testing skills. 18 files (284 KB), with Python scripts for benchmarks, a review page and packaging | **Passes. Already installed.** Used to build voice-quiz: the test cases in `evals/`, a test run by a separate agent, the description. Only its instructions and test format were used; none of its scripts was run |
| `learning-output-style`, `explanatory-output-style` (official marketplace) | Change Claude's answers into teaching mode | **Fail (b).** A SessionStart hook adds its instructions to every session, whatever the request |
| `learn-with-coursera` (official marketplace, by Coursera) | Courses through a Coursera connector | **Fails (c).** It works through a connector that sends requests to Coursera |
| `law-student` (Anthropic, legal plugins) | Flashcards for law school | Not checked: the catalog agent stopped. Off topic for this site |

### The owner's catalog (Anthropic Directory, community authors)

| Plugin | What it is | Verdict |
|---|---|---|
| Study Desk (Naji Kayal) | 6 skills: study cards, exam, explain, grade, plan, quiz | **Not installed.** The agent found SKILL.md files only, with no scripts, hooks, connectors or network use, so (a) and (c) hold. But one trigger phrase is very broad ("is this right?"), so (b) fails as written. It is the only catalog candidate close to passing. Adding it needs the owner's click on its catalog card, and the voice quiz already covers what it would add here |
| Claude Education Skills Library (Gareth Manning) | 165 skills | **Fails (b).** 164 of its 165 skills fire on their own |
| learning-tutor (shuaige white) | A tutor skill plus a Stop hook | **Fails (b)** as far as checked: a Stop hook runs after every reply, whatever the request. Not fully read |
| learning-framework (Choi Hee Chul) | 13 skills, one named `learn` | Not finished. Its `learn` would compete with Anthropic's skill of the same name |
| StudyPath, Noteflix Study Loop, Anchrs Flashcards, Studytote | Study tools that work through their own remote connectors | **Fail (c).** Each sends the study material to its own service |
| Learning App Design (Better Designs) | 3 skills for designing a learning app, with an optional Subframe connector | **Not vetted.** Its files were not found to read, so it cannot pass (c). Of the catalog finds it is the closest to building a learning site |
| Loopky flashcards (Joao Victor Sena) | 1 skill that builds decks for the separate Loopky phone app | Not finished. Its decks are studied in that app, outside this site's answer log |

### Other sources (not downloaded; methods read as data)

| Skill | Source | What is worth taking |
|---|---|---|
| teach (Matt Pocock) | On this computer under `~/.agents/skills/`, not linked into `~/.claude/skills/` | Fluency is not storage strength; retrieval, spacing and interleaving; quiz options of equal length; a tight feedback loop. Fails (a) |
| find-skills (vercel-labs) | On this computer | Fails (a). It installs skills with `npx skills`, which downloads code, so it was not run |
| socratic-tutor (janestreet) | github.com/janestreet/agent_skills | A level rises only after 2 or more separate checks, one of them unprompted recall; a vague answer counts as wrong; earlier parts are retested without warning. The best guard against firing by mistake |
| book-study (sanyuan0704) | github.com/sanyuan0704/sanyuan-skills | Each answer checked on 4 points: accurate, says why, applied to a new case, told apart from a near neighbour. The learner rates themselves before the reveal. Its bare trigger words ("review", "read") would misfire |
| drill-me (timini) | github.com/timini/drill-me | Confidence before the answer is shown; confident wrong answers retested first; one hint per turn; free recall first |
| interview-coach (noamseg) | github.com/noamseg/interview-coach-skill | The candidate scores themselves before the coach; one redo of the weakest answer; a story bank with a 10-second recall drill. Its setup makes it always on and it overlaps career-ops |
| mock-interview (TrainWithShubham) | github.com/TrainWithShubham/skills | Scenario questions instead of definitions; exactly one follow-up aimed at the weakest part (scale, cost, failure, metric, rollback, simpler way, tradeoff); model answers sized for 60 to 90 seconds. Its trigger is deliberately aggressive |
| InterviewMentor (PrepLabsAI) | github.com/PrepLabsAI/InterviewMentor | Timed phases per problem and four levels of hint. Its 45 skills would add 45 triggers |
| memento-flashcards (NousResearch) | github.com/NousResearch/hermes-agent | Free answers graded correct, partial or incorrect; feedback names what was missed. One script downloads video transcripts |
| coding-tutor (EveryInc) | skills.every.to | Fails (c) on its own terms: it downloads and runs scripts from a server that can change them |
| tutor (bevibing), learn (Bhala-Srinivash), memory-retrieval-learning (lyndonkl), mock-interview (careerforge), anki (terkelg), interview-simulator (curiositech), check-understanding (rohitg00) | skills.sh and GitHub | Fair multiple-choice rules; explain back, then apply it to a new case; ask before writing a card; scores that spread out; link every miss to its study page. Most have broad triggers, and some write day plans, which the owner's notes rule out |
| Set aside: four more | skills.sh and GitHub | Two failed a registry security audit, one adds cards without asking, and one contradicts itself on scheduling |

No public skill schedules with a real spaced-repetition library; the ones that schedule do the arithmetic in chat.
Scheduling belongs in the site's code, which is where `review.js` puts it.

## 3. Methods taken, with their sources

The research was checked against the papers or their published abstracts. Where a figure rests only on a secondary
source, it is not used.

| Method | What the evidence says | Where it is used |
|---|---|---|
| Test, do not reread | Testing beat restudy at 2 days (68 vs 54 percent) and 1 week, while restudy won at 5 minutes (Roediger and Karpicke 2006). Practice testing and spacing are the two techniques rated high utility (Dunlosky and others 2013). Quizzing to bring back key content is rated Strong (Pashler and others 2007) | The voice quiz; every change that turns reading into recall (changes 2, 9, 14, 16) |
| Feedback that says why | Testing helps most with feedback: g 0.73 with feedback, 0.39 without (Rowland 2014). Feedback should name what is missing, not praise the person (Hattie and Timperley 2007) | The voice quiz's feedback; "earned praise only" in its SKILL.md |
| A right guess is not known | Feedback doubled the retention of right answers given with low confidence (Butler, Karpicke and Roediger 2008) | A guess counts as a miss on the site and in the voice quiz; change 7 |
| Confident errors first | Errors made with high confidence are the most likely to be corrected after feedback (Butterfield and Metcalfe 2001), but they are also more likely to return a week later (Butler, Fazio and Marsh 2011) | Sure, not sure, guess in the voice quiz; sure-wrong first in `review.js`; change 7 |
| Try before you read | Trying to answer first, then seeing the answer, beats studying both together (Kornell, Hays and Bjork 2009). Only the questions tried benefit (Richland, Kornell and Kao 2009) | The voice quiz asks the stem before the options; changes 2 and 14 |
| Practise to 3 right recalls | Practise to 3 right recalls, then relearn 3 times at wide gaps (Rawson and Dunlosky 2011; the shortest delay tested was a month) | The short schedule in `review.js`: a miss is done after 3 right in a row |
| Space within the time left | Spaced beats massed at every delay; the best gap grows with the delay (Cepeda and others 2006). The best gap was about 20 to 40 percent of a 1-week delay, falling to 5 to 10 percent of a year (Cepeda and others 2008, published abstract). For a test tomorrow that would be 5 to 10 hours, an extrapolation: no study tested 1 to 2 days. Anki's manual keeps same-day learning steps under a day, such as 10 or 30 minutes | Learning steps of 10 minutes, 1 hour and 4 hours, plus the plan's end-of-day and morning reviews as the spaced ones; change 6 |
| Practice is not learning | Scores while practising are a poor guide to later recall; judge with a cold test after a break (Soderstrom and Bjork 2015) | A repeat inside a session does not count; change 1 |
| Mix similar things | Mixed practice: 63 vs 20 percent a week later, though practice scores were lower (Rohrer and Taylor 2007, 18 students). Interleaving g 0.42 overall, larger when the categories look alike, and worse for word lists (Brunmair and Richter 2019) | The voice quiz mixes subjects; two interviews in one quiz; changes 13 and 17 |
| Learn a new topic before drilling it | Feedback corrects a wrong idea well, but does little where there is no idea yet (Hattie and Timperley 2007) | The voice quiz offers the subject first when fewer than half are right |
| Fair options | Keep the options about the same length (guideline 24) and avoid clues such as a conspicuous right option (guideline 28) (Haladyna, Downing and Rodriguez 2002; numbers from a course page that reproduces its table) | The length cue lists; change 5 |
| Say it in your own words | Explaining each step to yourself improves understanding (Chi and others 1994, 24 students) | Say-back after a sure wrong answer; spoken answers in the voice quiz |
| From the skills | Self-rating before the comparison (interview-coach); four points for a spoken answer (book-study); one push on the weakest part (mock-interview); one step per turn and no answer hidden in a hint (`learn`); ask from memory first and keep the options equal in length (teach) | The talk mode of the voice quiz |

## 4. The site as a learner sees it

A separate agent used the site for 2 scenarios. It ran a scratch server on port 8449 with a temporary answer log,
on a desktop window and at iPad size (Chromium imitating an iPad, not Safari). The full note is
`research_notes/Learning skills for the study site/02-learner-audit.md`. The short plans arrived during the audit, so
the 1-hour scenario was run both before and after them.

- **One hour before the Deployment round (Cloud support engineer).**
  - The study sheet's first three subjects, its quiz and the redo come to about 2 h 50 min to 3 h 20 min. The site
    says 1 h 29 min for the three subjects alone, so someone with an hour never reaches a quiz.
  - The new 1-hour plan says 42 minutes, and the audit measured 35 to 45. But it covers only Terraform and
    CloudFormation, 2 of 55 important subjects. It leaves 15 to 20 minutes with nothing in it, and it starts
    somewhere other than the sheet does.
- **One day for two interviews** (the Amazon support family and the ElevenLabs forward deployed card).
  - The two plans worked in two tabs. A hand-built 40-question mixed quiz worked too: 18 Amazon questions, 22
    ElevenLabs questions and 19 switches, but no button makes it.
  - Missing: one plan or dates for two interviews, one redo list for both, and any trimming. Each 1-day plan alone
    is 7 h 50 min.
- **What already works:**
  - a reason for every wrong option;
  - recall first by default;
  - a miss comes back once at the end of the quiz;
  - the plans' shape: learn, quiz, then say it out loud, with reviews at the end of the day and on the morning of
    the interview;
  - answers from one browser show up in another.
- **Console:** about 420 pages opened (all page types, 23 job families, 143 sheets, 225 subjects, 18 guides, the
  plans), on desktop and at iPad size.
  - No console errors, page errors or failed file loads.
  - The one recurring item is `net::ERR_ABORTED` for `POST /api/answers` when leaving the quiz page. No answer was
    lost: 36 of 36 came back from the server.

## 5. Problems found in the code

### 5.1 Two records of what is missed

| Record | Where it lives | Read by |
|---|---|---|
| `qstats` in the browser's storage | one browser only | quiz.html (Missed, Second pass, unseen first), map.js (subject progress, the questions of a subject quiz), index.html, plan.js as a fallback |
| The answer log: `private/answers.jsonl` through serve.js, plus this browser's unsent answers | every device | study.html, plan.js (the missed questions of a review block) |

So a question missed on the iPad, or by voice, is on the laptop's Study next but not in the laptop's quiz Missed
mode. The audit set the clock to the next morning and saw the quiz say 0 missed and 0 due while Study next said 9
missed and 22 due. Second pass means "answered 20 hours ago or more", while due on Study next means 1, 3 or 7 days
after a right day, so the two lists hold different questions.

`review.js` gives every page the rules of study.html from the log. For a question the log has no answer for, it falls
back to the older counts, exactly as study.html does. `tests/learn-test.js` runs study.html's own
rules and `review.js` on the same 4,000 made-up answers for 300 questions, and checks that the status, the due date
and the older counts agree for every one. It fails when either side changes alone: three broken copies of
`review.js` were each caught.

### 5.2 Nothing comes back soon enough before an interview tomorrow

Study next waits 1, 3 and 7 days between reviews, and the quiz brings a miss back once at the end. With the
interview tomorrow, a miss is seen in the quiz and at the end of the day's plan, and an early retry empties the
end-of-day redo (change 1).

The short schedule in `review.js` covers the last 48 hours before the interview:

- A miss comes back 10 minutes later, then 1 hour and 4 hours after each right answer, until it has been right 3
  times in a row.
- A question right the first time comes back once, 4 hours later.
- In the last 3 hours, everything missed in the window comes back once more.
- A review that would fall after the interview is dropped.

Section 3 gives the reasons for these numbers. They are settings with plain labels in `review.js`, not facts about
this learner.

### 5.3 The right option is often the longest

Options are shuffled on screen, so the position of the right option gives nothing away. Its length does:

- Of 2,028 single-answer questions, the right option is the longest in 748 (36.9 percent; chance is 25 to 33
  percent).
- It is at least 30 percent longer than every other option in 395 (19.5 percent), and at least twice as long in 177.
- By role, at least 30 percent longer: analyst 35.6 percent, dc-tech 34.1, data-ai 17.8, pm 14.9, dc-capacity
  14.8, support 12.9, devops 10.7, solutions 10.7, bi-ae 9.9.
- The files with the most: salesops.js 28, itsupport.js 25, chains-deploy.js 16, linux.js 13, bi.js 13, cloud.js 13,
  llm.js 13. The support role has 127, the solutions role 38.
- The audit found families of the support role where the right option is the longest 82 to 100 percent of the time
  (`02-learner-audit.md`, finding 15).

## 6. The change list

Ranked by what each adds for an interview 1 to 2 days away. S is under a day of work, M one to three days.

### Done in this session (new files)

- **A. One set of review rules: `site/learn/review.js`.** Missed, due, mastered, sure-wrong first, the short
  schedule, calibration and interleaving, for the pages and the voice quiz. Method: spacing and relearning to a
  criterion (section 3). Gain: once the pages use it (changes 4 and 6), every device and the voice quiz agree. Done:
  14 checks.
- **B. The voice-quiz skill.** Method: retrieval with feedback, confidence, mixing, saying answers out loud.
  - Gain: hands-free practice on the iPad, recorded where the site sees it.
  - It already does part of changes 6, 7, 13 and 14 by voice: a short schedule with `--interview`; sure, not sure
    and guess; a mixed quiz over two interviews; recall before the options.
  - Done.
- **C. The length cue lists.** The CSV of 395 questions, and `03-length-cues-first.md` with the 62 More important
  ones for the two jobs (47 support, 15 solutions). Done. Fixing the questions is change 5.

### For the pages and their scripts (fast-prep's files)

Sent to fast-prep on 2026-12-23 at about 18:00 with the evidence. Its answer, the same evening:

| Change | Status |
|---|---|
| 1. A retry counts as a repeat | **Done** by fast-prep |
| 2. Say it first in a short plan | In progress at fast-prep, as part of a Quick review mode on every subject |
| 3. The 1-hour plan | **Done** by fast-prep: the technical plan starts with Deployment, and spare minutes go to the next block |
| 4. One record of misses | Open, handed back |
| 5. Fair options | Open, handed back. The lists for the content fix are ready (C) |
| 6. The short schedule in the plans | Open, handed back. fast-prep is adding the time a plan was first opened, which gives the interview time |
| 7. Sure, not sure, guess | Open, handed back. Needs the `serve.js` change |
| 8. Rate spoken answers | In progress at fast-prep, kept in the browser until `serve.js` takes a kind for them |
| 9. Follow-up answers closed | Waits: fast-prep's study modes change how follow-ups show. Check it once they land |
| 10. iPad bottom bar | Open, handed back |
| 11. Study next shows the plan | **Done** by fast-prep: a "Your plan" card on Study next |
| 12. Block scores | Open, handed back |
| 13. Two interviews in one day | In progress at fast-prep, through saved mixes of subjects |
| 14. A box for the recall | Open, handed back |
| 15. Results lead back to the reading | In progress at fast-prep: a "Read again" link on each answer |
| 16 to 20 | Open, handed back |
| 21. Wording | fast-prep fixes "1 questions" and "Nothing is sent anywhere" if time allows |
| 22. The aborted upload | Open, handed back |

"Open, handed back" means fast-prep is not taking it now. Each one touches a page or script that fast-prep is
editing at the moment. With one writer per file, they wait for the coordinator to assign them once those edits land,
or for phase 2. The `serve.js` changes (a `conf` field and a kind for spoken answers) are in no session's files, so
the coordinator decides who makes them.

1. **A retry counts as a repeat.**
   - Where: `quiz.html` line 652. "Retry the ones I missed" starts a new session, so its answers count as ordinary
     ones. A right answer seconds after the feedback then clears the miss from Study next and from the plan's
     end-of-day redo.
   - Change: log retry answers with `repeat: true` and leave `qstats` alone.
   - Method: practice is not learning (Soderstrom and Bjork 2015). Gain: misses survive until a later test. S.
2. **Say it first in a short plan.**
   - Where: `interview.js` lines 111 to 116, which put the short answer above the likely question.
   - Change: the question first, with the short answer behind a tap.
   - Method: try before you read (Kornell, Hays and Bjork 2009). Gain: every plan step becomes a recall attempt.
     S.
3. **The 1-hour plan starts where the round starts and fills the hour with recall.**
   - Where: `data/plans.js` line 84 ranks `deploy` 24th for the aws-support technical round; `plan.js` `build()`
     stops at the first block that does not fit; "If you finish early" in `prepare.html` offers new reading.
   - Change: start with the round's quick review, and use spare minutes for a recall pass and a redo. Make the
     sheet and the plan agree on the first step.
   - Method: testing over rereading (Dunlosky and others 2013). Gain: the first hour covers what is asked most. S.
4. **One record of misses on every page.**
   - Where: `quiz.html` `missedIds`, `dueIds` (lines 271 to 279) and unseen first (324); `map.js` `stat()` (63) and
     `quizIds()` (79); `index.html` (30).
   - Change: `Learn.states(log, { ids, qstats })` from `review.js`.
   - Method: spacing needs a true record. Gain: the iPad, the laptop and the voice quiz agree. M.
5. **Fair options.**
   - Change: a `check-data.js` note that counts questions whose right option is 30 percent longer than every other
     and names the worst 10. The questions themselves are content files: the review sessions fix them, starting with
     the 62 in `03-length-cues-first.md`.
   - Method: Haladyna and others 2002, guidelines 24 and 28. Gain: a quiz score that means the answer is known. M.
6. **The short schedule in the plans.**
   - Change: store an interview time with the plan (now plus the time left, or a date). Start each block with
     "Redo first" from `Learn.redo` over the earlier blocks' questions, at most 5, and feed the review and morning
     blocks from it too. In the quiz, bring a miss back after 3 to 5 other questions instead of all at the end.
   - Method: practise to 3 right recalls; spacing. Gain: each miss comes back 10 minutes, 1 hour and 4 hours later
     until it holds. M.
7. **Sure, not sure, guess.**
   - Change: three taps after recall in place of the one "I'm guessing" box (`quiz.html` line 73), and a `conf`
     field in `serve.js` with its test. Say "sure, but wrong" plainly. Count lucky guesses apart in the score
     (`finish()`, line 597); today's results say 70 percent where Study next says 60. Add a calibration line on
     Study next (`Learn.calibration`).
   - Method: confident errors first; a right guess is not known. Gain: the most dangerous errors are fixed first. M.
8. **Rate spoken answers and keep the ratings.**
   - Where: the "Say it out loud" step (`subject.html` line 99) and the model answers (`interview.js` line 83).
   - Change: Got it, Partly, Missed, saved with a new kind of answer in `serve.js`; the end-of-day block lists
     Partly and Missed. The voice quiz then logs its spoken answers the same way.
   - Method: retrieval with feedback. Gain: "say again the ones you were unsure of" gets a list. M.
9. **Follow-up answers stay closed on reading pages.**
   - Where: `interview.js` line 120, "What they ask next" (56 tables in the DevOps guide).
   - Change: close the answers and show them with a tap, as plan mode already does.
   - Method: retrieval. Gain: each follow-up becomes a recall attempt. S.
10. **iPad: Check and Next in a bar at the bottom.**
    - What the audit saw: Next was below the fold on 5 of 6 questions, and tap targets were 22 to 37 pixels.
    - Change: the bar, targets of at least 44 pixels, and the study hint once at body size.
    - Method: less friction on every question. S.
11. **Study next shows the plan.**
    - Where: once a plan is open, Study next shows neither the plan nor the sheet (`study.html` line 146,
      `common.js` line 213, `prepare.html` line 115).
    - Change: open Study next with the plan's next block and its redo count.
    - Method: one queue of what is due. S.
12. **A plan shows what each block achieved.**
    - Change: show the block's quiz score, tick the quiz part by itself, and split the redo into today's misses and
      older ones. Today the redo said 15 before any block was done.
    - Method: feedback. S.
13. **Two interviews in one day.**
    - Change: "Add another job to today", which takes turns between two plans' blocks and ends with one redo of
      both and a mixed quiz from a button. The voice quiz already does the mixed quiz: `start --card <id> --job
      <family>`.
    - Method: mixing similar things; spacing. M.
14. **A box for the recall.**
    - Change: a text box under the question (dictation works on the iPad), then "my recall was right, partly,
      wrong". A wrong recall with a right letter counts as a guess.
    - Method: generation; recognition is not recall. M.
15. **Results lead back to the reading.**
    - Change: each missed question links to its subject item, in the same tab (`quiz.html` line 542).
    - Method: feedback that says why. S.
16. **Test the terms.**
    - Change: a "Hide meanings" switch, and a "Not sure" mark that feeds the redo (`subject.html` line 111,
      `terms.html`).
    - Method: retrieval. S.
17. **Mixed quizzes share out the subjects.**
    - Change: in `map.js` `quizIds()`, balance the questions across the subjects (`Learn.interleave`).
    - Method: mixing. S.
18. **"Only More important" works on cases.**
    - Where: the filter in `subject.html` line 130. The case blocks carry no tag, so 22 of the 48 Deployment cases
      are Less important and stay visible.
    - Change: tag every case and question block, and have `check-data.js` check that each tagged item can be hidden.
    - Method: less to read. S.
19. **Keyboard and voice control.**
    - Change: Enter works from the guess box, a G key, options named "Option A: ..." for VoiceOver and Voice
      Control, and key hints after the first key press.
    - S.
20. **A tick needs a check.**
    - Change: "Check me", 3 questions, before "I can do this" counts.
    - Method: practice is not learning. S.
21. **Wording.**
    - "1 questions" (`study.html` line 119).
    - "Nothing is sent anywhere" is not true when the site is served (`quiz.html` line 101).
    - Progress counts repeats in the total.
    - "The interview takes 45 to 60 minutes" sits above reading times.
    - The Second pass hint points to Missed, which reads one browser.
    - S.
22. **The answer upload shows as aborted.**
    - Where: `common.js` line 426, `flush()`, never reads the response, so leaving the quiz reports one aborted
      request per answer. Nothing is lost.
    - Change: read or cancel the body, and add `keepalive`.
    - S.

Questions put to fast-prep with the list, and its answers:

- `serve.js` is in neither session's list: who adds `conf` and the spoken kind? Not fast-prep: the coordinator decides.
- Should the `review.js` checks also live in `tests/`? Yes: `tests/learn-test.js` is new, with 7 checks (section 8).

## 7. What was built, in detail

### 7.1 `site/learn/review.js`

A UMD module: `window.Learn` in a page, `require()` in Node. Nothing in it touches the page, the storage or the
network.

- `states(log, { ids, qstats, interviewAt, now })`: each question's status (unseen, missed, learning, mastered), due
  and next due by the days schedule, and `sureWrong` (the last answer was wrong although marked sure). With an
  interview time, the short schedule too. With `qstats`, the older counts for questions the log has no answer for.
- `lists(states, ids)`: missed (sure-wrong first), learning, mastered, unseen, due and short.
- `redo(states, ids, { interviewAt, max })`: what to answer again, most useful first.
- `calibration(log, ids)`: right answers by how sure the learner said they were.
- `interleave(items, keyOf)`: an order that changes subject, or interview, as often as it can.
- `SETTINGS` and `LABELS`: every number with a plain description. `SETTINGS.days` must stay equal to `SETTINGS` in
  study.html; `tests/learn-test.js` fails when they differ.

### 7.2 The voice-quiz skill

`.claude/skills/voice-quiz/` holds:

- `SKILL.md`: when it fires, and how to run a quiz by voice or in chat;
- `quiz.mjs`: one Node script with no packages;
- `test.mjs`: 14 checks;
- `evals/`: 3 test cases in the skill-creator format.

What it does:

- **Choosing the questions:**
  - a subject, a topic, a job family and round, an employer card (with a round of its family), exact ids, or only
    missed, due or new ones;
  - More important only, and a count;
  - missed and due come first, then new ones, More important first;
  - subjects are mixed. With two choices, such as a card and a job family, the count is shared between them.
- **Each question:**
  - the stem first, without the options; then the options with letters; then the letter and a confidence (sure,
    not sure, a guess);
  - feedback: right or wrong, the answer, why, and why the chosen option is wrong;
  - a wrong answer given as sure is said plainly, and the learner says the right idea back;
  - a miss or a guess comes back once at the end, logged as a repeat like on the quiz page;
  - when fewer than half are right, it offers to go through the subject first.
- **Recording:**
  - each answer goes to `POST /api/answers` of the running serve.js with `mode: 'voice'`, or into the log file when
    no server answers, with only the fields serve.js keeps;
  - a log file named in `ANSWERS_FILE` or `--log` wins over the default server, so a test never reaches the owner's
    running site.
- **Spoken answers (`talk`):**
  - a topic's main question from the interview guides, with up to two of its follow-ups;
  - the learner rates their own answer first. The model answer and its key points show only after that;
  - the comparison checks four points: accurate, why, applied, told apart from its near neighbour;
  - one push follow-up on the weakest part if the guide has none left;
  - a "partly" or "missed" comes back at the end;
  - these ratings are not logged yet, because serve.js has no kind for them (change 8).
- **The end:** the score, the sure-wrong answers with the right option, when the missed ones come back, and links
  that open them on the quiz page on this computer and on the iPad.
- **Test run:** a separate agent ran the skill on DNS with a temporary log and listed every point that made it
  hesitate. All were fixed:
  - the count says misses come back, and the progress line counts new questions and repeats apart;
  - a sure wrong answer is named at the end with the right option;
  - links are full addresses, and one style of path is used;
  - importance tags follow the role;
  - SKILL.md no longer disagrees with itself on "I don't know" and on links in a voice conversation.
- **Safety:** the skill holds no personal details. It reads the site's data when it runs, and testing it never
  touches the real answer log.

## 8. Checks

Run on 2026-12-23 after the last change.

- `node tests/learn-test.js`: 7 checks, all passing. They cover:
  - `review.js` loads in a page as `window.Learn`, with the functions the pages call;
  - the days schedule has the numbers of study.html;
  - study.html's own rules, taken from the page, and `review.js` agree on 4,000 made-up answers for 300 questions:
    status, due date and the older counts. The answers are spread so that every status comes up (in the last run
    121 missed, 58 learning, 116 mastered, 5 unseen, 17 due);
  - repeats and right guesses, the short schedule, the redo order, calibration, the 48-hour window and interleaving.

  Three broken copies of `review.js` (mastered after 3 days, older counts ignored, repeats counted) each made it fail.
- `node .claude/skills/voice-quiz/test.mjs`: 14 checks, all passing. They cover:
  - the main rules again, since the voice quiz depends on them too;
  - recording against a real serve.js on a free port with a temporary log;
  - the file fallback, a dry run, and a named log file winning over the default server;
  - the sure-wrong summary and the full links;
  - talk mode, employer cards, and two interviews in one quiz.
- `node tools/subject-picks.js`, `node check-data.js` and `node tests/serve-test.js`, as `AGENTS.md` asks.
  - `check-data.js` reported one problem on each of the last two runs, both in other sessions' unfinished edits:
    first in the hire guide (`site/data/interview/hire-topics-2.js`), then in the plan times of `site/data/plans.js`
    while fast-prep adds "No limit". Neither is in a file of this work. The run before them found none, and an
    earlier one listed 122 employer card files missing from `data/files.js`, which another session has fixed since.
  - Its one note concerns other sessions' files: 3 card files are older than their cards, and
    `node tools/card-digest.js` rebuilds them.
  - `serve-test.js`: 47 passed, 0 failed.
- No page was changed in this work. On a scratch server, study.html and quiz.html showed no console errors, and
  `review.js` loaded into study.html and read its answer log. The audit opened about 420 pages with no errors
  (section 4).

## 9. For the owner

- **Nothing to click now.** The only catalog plugin close to passing, Study Desk, has a trigger phrase that would
  fire outside study ("is this right?"), and the voice quiz covers its use here. If you want it anyway, it is the
  card "Study Desk" in the plugin catalog; it adds 6 skills.
- **To try the voice quiz:** in Claude Code in this folder, say "quiz me on DNS", "drill my missed Deployment
  questions", or "quiz me for ElevenLabs and the AWS deployment round together, my interview is tomorrow at 2". Keep
  `node serve.js` running so the answers reach the same log as the iPad.
- **What is left:** the changes fast-prep handed back (section 6) wait for the coordinator to assign them. The
  catalog check in section 1 can finish after the weekly limit resets on 2026-12-30.

## Sources

- Brunmair, M., and Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its
  moderators. Psychological Bulletin, 145(11), 1029-1052. https://doi.org/10.1037/bul0000209
- Butler, A. C., Fazio, L. K., and Marsh, E. J. (2011). The hypercorrection effect persists over a week, but
  high-confidence errors return. Psychonomic Bulletin and Review, 18(6), 1238-1244.
  https://doi.org/10.3758/s13423-011-0173-y
- Butler, A. C., Karpicke, J. D., and Roediger, H. L. (2008). Correcting a metacognitive error: Feedback increases
  retention of low-confidence correct responses. Journal of Experimental Psychology: Learning, Memory, and
  Cognition, 34(4), 918-928. https://doi.org/10.1037/0278-7393.34.4.918
- Butterfield, B., and Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. Journal of
  Experimental Psychology: Learning, Memory, and Cognition, 27(6), 1491-1494. https://doi.org/10.1037/0278-7393.27.6.1491
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., and Rohrer, D. (2006). Distributed practice in verbal recall
  tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354-380.
  https://doi.org/10.1037/0033-2909.132.3.354
- Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., and Pashler, H. (2008). Spacing effects in learning: A temporal
  ridgeline of optimal retention. Psychological Science, 19(11), 1095-1102.
  https://doi.org/10.1111/j.1467-9280.2008.02209.x
- Chi, M. T. H., de Leeuw, N., Chiu, M.-H., and LaVancher, C. (1994). Eliciting self-explanations improves
  understanding. Cognitive Science, 18(3), 439-477. https://doi.org/10.1207/s15516709cog1803_3
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., and Willingham, D. T. (2013). Improving students'
  learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4-58.
  https://doi.org/10.1177/1529100612453266
- Haladyna, T. M., Downing, S. M., and Rodriguez, M. C. (2002). A review of multiple-choice item-writing guidelines
  for classroom assessment. Applied Measurement in Education, 15(3), 309-333.
  https://doi.org/10.1207/S15324818AME1503_5. Guideline numbers as reproduced at
  https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html
- Hattie, J., and Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81-112.
  https://doi.org/10.3102/003465430298487
- Kornell, N., Hays, M. J., and Bjork, R. A. (2009). Unsuccessful retrieval attempts enhance subsequent learning.
  Journal of Experimental Psychology: Learning, Memory, and Cognition, 35(4), 989-998. https://doi.org/10.1037/a0015729
- Pashler, H., Bain, P., Bottge, B., Graesser, A., Koedinger, K., McDaniel, M., and Metcalfe, J. (2007). Organizing
  instruction and study to improve student learning (NCER 2007-2004). Institute of Education Sciences.
  https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf
- Rawson, K. A., and Dunlosky, J. (2011). Optimizing schedules of retrieval practice for durable and efficient
  learning: How much is enough? Journal of Experimental Psychology: General, 140(3), 283-302.
  https://doi.org/10.1037/a0023956
- Richland, L. E., Kornell, N., and Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts
  enhance learning? Journal of Experimental Psychology: Applied, 15(3), 243-257. https://doi.org/10.1037/a0016496
- Roediger, H. L., and Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term
  retention. Psychological Science, 17(3), 249-255. https://doi.org/10.1111/j.1467-9280.2006.01693.x
- Rohrer, D., and Taylor, K. (2007). The shuffling of mathematics problems improves learning. Instructional Science,
  35(6), 481-498. https://doi.org/10.1007/s11251-007-9015-8
- Rowland, C. A. (2014). The effect of testing versus restudy on retention: A meta-analytic review of the testing
  effect. Psychological Bulletin, 140(6), 1432-1463. https://doi.org/10.1037/a0037559
- Soderstrom, N. C., and Bjork, R. A. (2015). Learning versus performance: An integrative review. Perspectives on
  Psychological Science, 10(2), 176-199. https://doi.org/10.1177/1745691615569000
- Anki manual, deck options (learning steps): https://docs.ankiweb.net/deck-options.html
