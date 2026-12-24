# How interviewers score an answer, 2026-12-23

This page holds the scoring rules of the skill `mock-interview` (`.claude/skills/mock-interview/`). The first part says what
official pages publish. The second part is our own rubric, built on them. No employer publishes a rubric for one real question.

## What the official pages say

- **U.S. Office of Personnel Management (OPM), guide to structured interviews, 2008** ([PDF](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf)).
  Every candidate is rated on one common scale with at least three levels, better five to seven. OPM's own scale goes from 1
  (Awareness: the simplest situations, with close guidance) over 3 (Intermediate: difficult situations, occasional guidance) to 5
  (Expert: exceptionally difficult situations, advises others). Each level gets examples of answers. In the sample "what would you do" question,
  a satisfactory answer does the right thing and records it, and a superior one also finds out what is behind the problem.
  Interviewers may ask follow-ups about the situation, the action and the result.
- **Google, guide to structured interviewing** ([re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices)).
  All candidates get the same questions and the same scale: outstanding, solid, borderline, poor, often with an example of each. There are two
  kinds of questions: "tell me about a time" and "what would you do if". Follow-ups are planned, and ask for more detail
  on how the candidate thinks, such as the pros and cons of a recommendation. Google also tells candidates that it uses
  [clear rubrics and open-ended questions, and no brainteasers](https://www.google.com/about/careers/applications/how-we-hire).
- **GitLab, public handbook** ([conducting an interview](https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/)).
  The scale is Strong Yes, Yes, No, Strong No, by how far the answer meets what the job needs. Every scorecard names pros and
  cons. For a story, interviewers look for the situation, the task, the action and the result: is it specific, is it easy to follow,
  is there a result, and was the result measured?
- **Amazon, guide to its interview process** ([About Amazon](https://www.aboutamazon.com/news/workplace/amazon-interview-guide)).
  One situation in detail beats a general overview. A story has the context, your own responsibility, the actions you took,
  a result that can be measured, and what you learned. In technical roles about half of the process is technical. Its page for
  [technical program managers](https://amazon.jobs/content/en/how-we-hire/tpm-interview-prep) says to ask questions to complete and check your design, and to show the tradeoffs you made.

## What this means for each kind of question

This table is ours. It takes from the pages above: at least three levels, one scale for all, examples for each level, and follow-ups that
test the thinking. The parts for "find the cause" and "technical" are the least covered by the pages: there the key points
of the site's own answers decide.

| Kind | Strong | Middle | Weak |
|---|---|---|---|
| Technical | Right, says why, names how to check it, and holds under the follow-up. Most key points. | Right in the main, but the reason or an important point is missing. The follow-up helps. | A wrong fact, only names of tools, or no answer. |
| Find the cause | Asks what, since when and for whom. Narrows it down with one check at a time, names the cause from facts, checks the fix, tells the customer. | Finds the cause, but with checks in a loose order, or without a check of the fix. | Guesses, or changes things before asking. |
| Own story | One real event. Context in a sentence, own actions, a measured result, what was learned. | A real event, but "we" hides the own part, or the result has no measure. | General talk, "I would", or a story without an end. |
| Case | Asks for the goal and the limits first, gives a structure, compares two ways, chooses one and says what it costs. | A good structure, but no clear choice, or the tradeoff comes only when asked. | Jumps to one solution, or never chooses. |

## How the skill uses it

- The rating comes after one follow-up, because the pages use follow-ups to find out how the candidate thinks.
- The site knows two ratings. Strong is "Got it". Weak is "Not yet". Middle is "Got it" only when the follow-up filled the gap, else
  "Not yet". This line is our choice: a question that comes back too often costs three minutes, one that doesn't come back costs more.
- The feedback always names one good part and one missing part, like the pros and cons on GitLab's scorecard.
- English, accent and speed don't count. The question is whether the answer is right, specific and easy to follow.

The parts on scoring were read on 2026-12-23, not every page in full. OPM's guide is from 2008 and is still the version on its site.
