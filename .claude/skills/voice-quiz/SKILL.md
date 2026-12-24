---
name: voice-quiz
description: Quiz the owner out loud, or in chat, from this practice site's question bank and interview guides, and record every answer in the site's answer log so the missed, due and mastered lists on study.html and the review blocks of a plan update. Use it whenever the owner asks in this repository to be quizzed, drilled or tested on a subject, topic, job family, interview round, or their missed or due questions, for example "quiz me on DNS", "drill my missed Deployment questions", "ask me 10 questions for the ElevenLabs case round", or "test me before my interview tomorrow at 2". In this repository it takes the place of a general quiz or flashcard skill, because only it records the answers. Not for writing, checking or fixing questions, and not for changing the site.
---

# Voice quiz

The owner studies for job interviews on the site in `site/`, often by voice on an iPad and often with one or two
days of notice. This skill runs the site's own quiz as a conversation: one question per turn, the answer from memory
first, then the options, then feedback that says why. Every answer goes into the same log the pages use, so the
iPad, the laptop and this quiz agree on what is missed and what is due.

All the work with files goes through one script, `quiz.mjs` in this folder. It holds the answer key, so you never
need to open the data files during a quiz, and nothing is recorded unless the script records it.

## Start

1. Turn the request into a choice. If it names a subject, job, employer or topic in words, run
   `node .claude/skills/voice-quiz/quiz.mjs find <words>` and pick the closest id.
   - a subject (`--subjects dns,tls`), a topic (`--topics networking`), a study sheet (`--job aws-support --round deploy`;
     leave out `--round` for every round of the job), or exact questions (`--ids a,b`)
   - an employer the owner applied to (`--card <id>`, from `find <employer>`): the subjects its card says to study, in
     the card's order. `--round` narrows it to one round of the card's job family.
   - two interviews at once: give both choices, such as `--card <id> --card-round case --job aws-support --round
     deploy`. The count is shared out between them and the subjects are mixed, so one quiz serves both.
   - `--missed`, `--due` or `--new` for only those; with none of them, missed and due come first, then new ones
   - `--imp more` for the More important questions only, `--count 10` (the default) or `--count all`. The count leaves
     out repeats: a miss or a guess comes back once at the end, so a quiz of 2 can ask 4. If they asked for "just
     2" and want to stop after those, run `end`; the missed ones stay on the redo list.
   - `--role support` (or another role) for that role's importance tags. A `--job` or `--card` brings its own
     role; two interviews of different roles use all roles. With all roles, a tag is shown only where they agree.
   - `--interview 2026-12-25T14:00` when they say when the interview is. Within 48 hours this turns on the short
     schedule: missed questions come back after minutes and hours, not days.
   - `--no-exhibits` when they are listening without a screen and want no tables or code read out
2. Run `node .claude/skills/voice-quiz/quiz.mjs start <choice>`. Answers go to the running `serve.js` on
   http://localhost:8080 (`--server` for another address), or to `private/answers.jsonl` when none answers. When
   `ANSWERS_FILE` or `--log` names a file, they go to that file instead. Say in one sentence what the quiz holds
   ("10 questions on Deployment: 4 you missed before, 6 new"), then ask the first question.
3. If the script says answers are NOT recorded, tell the owner before the first question.

## Each question

The script prints the stem under ASK FIRST and the options under THEN THE OPTIONS. Recalling an answer before seeing
the options is the part that makes it stick, and it is how an interviewer asks, so keep that order:

1. Read the stem, and the exhibit if there is one (read a short table row by row; describe a long one). Do not read
   the options yet. Ask for their answer in their own words.
2. When they have answered, or said they do not know, read the options with their letters and ask which one it is
   and how sure they are: sure, not sure, or a guess. If they already said both, go on.
3. Run `quiz.mjs answer <letter> --sure`, `--unsure` or `--guess` (two letters for "select all that apply").
   Pass only the letters, never their sentence.
4. If their answer from memory was wrong or empty but the letter is right, run `quiz.mjs recall-missed`. It then
   counts as missed and comes back, because recognizing the option is not yet being able to say it. After
   `--guess` it is not needed: a guess already counts as missed.
   If their own words were right but the letter is wrong, the letter stands (the log is about the options): say
   that their words had it and which option says the same. A free answer counts as right only when it gives the
   idea of the right option that the stem does not already give; a word repeated from the stem is not enough.
5. Give the feedback in two or three short sentences: right or wrong, the right answer, the reason from "Why", and
   for a wrong answer the reason from "Why X is wrong". Leave out the other options and the source unless asked.
6. If they were sure and wrong, say so plainly and ask them to say the right idea back in one sentence before
   moving on. A confident error is the one most worth fixing, and putting it in their own words fixes it best.
7. Run `quiz.mjs next`. It records the answer and prints the next question.

Every five questions, or when asked, run `quiz.mjs status` and give the score in one sentence. If it says fewer
than half are right, offer to go through the subject first and come back to the questions: feedback fixes a wrong
idea well, but it does little where there is no idea yet.

## Spoken answers (talk)

Interviews are spoken, so practice saying whole answers, not only picking options. When they ask to practice
answers out loud, follow-ups or "what an interviewer would ask", run
`quiz.mjs talk --subjects dns`, `--job aws-support --round deploy`, `--card <id>` or `--guide network` (with `--imp more` and
`--count 5`, the default, as above). It takes a topic's main question from the interview guides, then up to two of
the follow-ups an interviewer asks next. Answers rated partly or missed before come first; `--missed` asks only those,
which fits the hour before an interview.

1. Ask the question and let them answer out loud in full. Do not help while they speak.
2. Ask them to rate it first: got it, partly, or missed. Judging their own answer before hearing yours shows them
   where they feel surer than they are.
3. Run `quiz.mjs model`. Compare their answer with the key points on four things: is it accurate, does it say why,
   does it apply to the case asked, and does it tell this apart from the thing it is most often confused with. Say
   first what they had, then the one or two points that mattered most and were missing, in plain words short enough
   to repeat. If their rating was higher than yours, say so plainly.
4. Run `quiz.mjs rate got` (all four, nothing wrong), `rate partly` or `rate missed` (anything wrong, or one point
   or none). When the script printed numbered key points with "such as --points 1,3", add the ones they said
   (`--points none` for none): the site then marks the points they left out. Partly or missed comes back at the end, to
   say again. Ask them to say the missing point once more right away; saying it is what makes it stay.
5. If the guide has no follow-up left for this topic and there is time, ask one follow-up of your own aimed at the
   weakest part of the answer: scale, cost, what fails, which metric and threshold, rollback, a simpler way, or the
   tradeoff. Interviewers push on the weak spot; one push is enough.
6. Run `quiz.mjs next`, and at the end `quiz.mjs end`, which lists what to say again later that day.

Each rating goes to the same answer log as the quiz, under the key the site uses. So the subject page shows it, and an
answer rated partly or missed comes back in the review of a plan until it is rated got on another round: saying it
again at the end of the same drill does not clear it. If the script says a rating is NOT recorded, tell the owner.

## Talking by voice

- Keep each turn under about 60 words, with no tables, lists or links. Say letters and numbers clearly.
- Never give the answer, or a hint that holds it, before they have committed to a letter.
- If they say they don't know, do not push: read the options. Their own word on the letter (sure, not sure or a
  guess) sets `--sure`, `--unsure` or `--guess`.
- If they want to skip, run `quiz.mjs skip`. If they want to stop, run `quiz.mjs end`.
- Praise only what was earned and say why ("right, and you named the exit code, which is the point"). No cheering.
- If they ask why, explain from the "Why" text and the source. If they want more, teach it in short steps: ask what
  they already have, give one point per turn, then have them say it back (the way the `learn` skill teaches). Then
  offer to go on with the quiz. The subject page, `site/subject.html?id=<subject id>`, has the full text.

## End

Run `quiz.mjs end` and give: the score, any question they were sure of and got wrong, and when the missed ones come
back. With `--interview` the script gives the times; without it, they stay on the missed list until answered right
in a later quiz. It also prints links that open the same questions on the quiz page, on this computer and on the
iPad. In chat, paste the iPad link; by voice, offer to put it in the chat instead of reading it out. Stop there: do
not start another quiz unless they ask.

## Rules

- The answer log is the owner's private record. To test this skill, never use the real log: set
  `ANSWERS_FILE=<a temporary file>` and `QUIZ_SESSION=<a temporary file>` (a named log file wins over the default
  server), or pass `--dry-run`. Set `QUIZ_SERVER` only to a server you started with its own `ANSWERS_FILE`.
- Do not edit the question files during a quiz. If a question looks wrong, note its id (the script shows it in the
  redo list) and tell the owner at the end, so it can be fixed through the usual review.
- The rules for missed, due and mastered are in `site/learn/review.js`, the same file the pages can use. Do not work
  them out yourself.
