# Own findings, 2026-12-23

Working notes of the learning-skills session (research note 54). The search for skills is in `01-skill-candidates.md`,
the learner's audit of the site in `02-learner-audit.md`.

## 1. Two records of what is missed

The site keeps two records of past answers, and they disagree.

| Record | Where | Read by |
|---|---|---|
| `qstats` in the browser's storage (`prepSite.v1`) | one browser only | quiz.html: Missed mode, Second pass mode, "unseen first"; map.js: subject progress; index.html |
| The answer log (`Prep.answers()`: the server's `private/answers.jsonl` plus this browser's unsent answers) | every device through `serve.js` | study.html only |

What follows from it:

- A question missed on the iPad is on the laptop's study.html, but not in the laptop's quiz Missed mode.
- Second pass (quiz.html) means "answered 20 hours ago or more, right or wrong". Due on study.html means 1, 3 or 7
  days after a right day. The two lists hold different questions.
- An answer recorded by anything other than the quiz page (the voice quiz below) reaches study.html, but not the
  quiz page's Missed mode or the subject progress.

Fix: `site/learn/review.js` works out missed, due and mastered from the log alone, with the rules of study.html, so
the pages can share one answer. A test on 4,000 made-up answers gives the same status and due flag as study.html for
all 300 questions in it. `node tests/learn-test.js` runs that comparison against study.html's own code. The voice quiz test,
`node .claude/skills/voice-quiz/test.mjs`, has 14 checks, some of them on these rules too. It starts serve.js on a
free port with a temporary log, so it never touches the real one.

## 2. A short schedule for an interview within 2 days

study.html waits 1, 3 and 7 days between reviews and calls a question mastered after right answers on 2 days. With an
interview tomorrow, nothing becomes due before it except after one day, and nothing can be mastered. A miss comes back
once at the end of the same quiz, then not again that day.

`review.js` adds a short schedule for the last 48 hours: a miss comes back 10 minutes later, then 1 hour and 4 hours
after each right answer, until it has been right 3 times in a row; a question right the first time comes back once,
4 hours later; in the last 3 hours, everything missed in the window comes back once more. Sources in note 54.

## 3. The right option is often the longest

Options are shuffled on screen, so the position of the right option gives nothing away (in the files it is the first
option 54 percent of the time). Length does give it away:

- of 2,028 single-answer questions, the right option is the longest in 748 (36.9 percent; chance is about 25 to 33
  percent with 3 or 4 options);
- it is at least 30 percent longer than every other option in 395 (19.5 percent), and at least twice as long in 177;
- by role, at least 30 percent longer: analyst 35.6 percent, dc-tech 34.1, data-ai 17.8, pm 14.9, dc-capacity 14.8,
  support 12.9, devops 10.7, solutions 10.7, bi-ae 9.9 (the bi-ae questions were already evened out once).

A learner who picks the longest option scores well without knowing the answer, and the quiz then reports the
question as known. Item-writing guidelines say to keep the options about equal in length (Haladyna, Downing and
Rodriguez 2002, guideline 24 in the list at https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html;
the article is Applied Measurement in Education 15(3), 309 to 333, doi 10.1207/s15324818ame1503_5). The `teach` skill
says the same for its quizzes.

The 395 questions are listed in `answer-length-cues.csv` (id, file, roles, ratio, lengths, importance), longest ratio
first. The files with the most: salesops.js 28, itsupport.js 25, chains-deploy.js 16, linux.js 13, bi.js 13,
cloud.js 13, llm.js 13. The support role has 127 of them, the solutions role 38.

## 4. What the quiz already does well

Checked in `site/quiz.html` before proposing anything:

- Recall first is on by default: the options stay hidden until the learner has tried from memory.
- After an answer: the right answer, the explanation, why the chosen option is wrong, the other options' reasons
  folded away, and the terms behind the question.
- A right answer with "I'm guessing", or after looking up a term in the options, counts as missed.
- A miss comes back once at the end of the session; the repeat is logged but not counted.
- Every wrong option has a reason (`w`): none of the 2,053 questions lacks one.

## 5. The voice quiz

`.claude/skills/voice-quiz/` (SKILL.md, quiz.mjs, evals/). It asks the stem first, then reads the options, grades the
letter, gives the "why" and "why yours is wrong", asks for a confidence (sure, not sure, guess), and records each
answer to `POST /api/answers` with `mode: 'voice'`, or to the log file when no server runs. Tested against a scratch
server on port 8449: the entries were stored, and the two questions missed by voice appeared in study.html's redo
links.

Added after the first test run:

- `talk`: spoken answers. It takes a topic's main question from the interview guides (through the subjects' `read`
  and `also` entries, a job round's subjects and its `review` guides, or `--guide`), then up to two of its follow-ups.
  The model answer and its key points are shown only after the learner has spoken; a "partly" or "missed" comes back
  at the end. These answers are not logged, because serve.js has no kind for them.
- Where answers go: a log file named by `--log` or `ANSWERS_FILE` wins over the default server, so a test run never
  reaches the owner's running site. Otherwise the running serve.js, otherwise `private/answers.jsonl`.
- From a test run by a separate agent (DNS, 2 questions, temporary log): the count now says that misses come back,
  the progress line counts new questions and repeats apart, a sure wrong answer is named at the end with the right
  option, the end gives full links for this computer and the iPad, one path style is used, importance tags follow the
  role (with no role, only where every role agrees), and SKILL.md no longer disagrees with itself on "I don't know"
  and on links in voice. The transcript is in the session's scratchpad, not in the repository.
