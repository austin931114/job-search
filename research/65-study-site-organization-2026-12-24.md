# How the study site is organized, held against studies and measured (2026-12-24)

**Short answer.** The organization holds up. The site plans back from the interview date, asks before it shows an answer, lets a missed question come back sooner than a known one, and spreads the repeats over several days. Two rules fell short of the studies and were changed: the last repeat could be 10 days before the interview, and the ticked key points had no effect. The other faults found were in how it was built, not in how it is organized.

## What the studies say, and what the site does

A web search from 5 angles read 28 sources. 25 statements were each checked three times, and 23 held. "Strong" means at least two independent studies agree.

| What the studies say | How sure | The site |
|---|---|---|
| Count the repeats back from the test date. No single fixed ladder is best. For a test a week after the repeat, a gap of 1 to 3 days was best. Too late costs less than too soon [1, 2] | Strong | 1, 3 and 7 days. Within 48 hours of the interview, minutes and hours. **Changed:** in the last 36 hours, each question of the plan that was said before comes once more, and none is planned for after the interview |
| Another day helps more than more right answers on the first day [3, 4] | Strong | A question that went well comes back on up to 3 later days |
| With little time, ask fewer questions more often, and give the extra rounds to the missed ones [5] | Medium | A plan for 1 hour has 15 questions. A missed one returns in the same sitting and after 10 minutes |
| Mixing topics or grouping them makes little difference. Another day does [4] | Medium | A set mixes related topics. Left as it is |
| One "Got it" proves little. With the right answer on the screen, students passed 42% of their answers that were not fully right [6] | Strong | A question never leaves after one "Got it", and no page shows a percentage of readiness |
| Key points one by one, and marks that follow from them, make people judge themselves better. The gain is modest [7, 8] | Strong | 3 to 5 key points to tick for each of the 1,158 questions. **Changed:** "Got it" with less than half of them ticked comes back like a "Not yet" |
| A scale finer than "Not yet" and "Got it" has no proven use [9] | Weak | Two buttons |
| After one right answer, answering again beats reading again: 70% against 58% two days later [6] | Strong | Both the reading page and the mock interview ask first and show the answer after a tap |

The studies used typed, short answers of students. None of them tested spoken answers of 75 words, so each step from them to this site is a conclusion and not a result.

**Not answered by the search:** whether mock interviews, follow-up questions or practice out loud help, and which questions should come first. The order on the site comes from interview reports.

## What was measured on the site

- Each plan fits its time: 1 hour takes 50 minutes, 4 hours at most 3 hours, 1 day at most 5 hours, 2 days at most 9 hours and 10 minutes.
- Last repeat before the interview, when every answer goes well (simulated, one practice each evening):

  | Days to the interview | 1 | 2 | 3 | 5 | 7 | 14 | 21 |
  |---|---|---|---|---|---|---|---|
  | Before: days between the last repeat and the interview | 0.1 | 1 | 2 | 1 | 3 | 3 | 10 |
  | Now | 0.1 | 1 | 1 | 1 | 1 | 1 | 1 |

- Loading the quick quiz again on a slow connection (60 ms for each request): 3.3 seconds before, 0.6 now.
- About 5,400 random taps in Chromium and WebKit: no error, no dead end, no page wider than the screen.
- On 9 pages, nothing to tap is lower than 40 pixels. The web standard asks for 24 and advises 44 for important buttons [10].
- A browser that lost all its data gets the plan, the interview time, the marks and the ratings back from the server. This matters because Safari deletes the saved data of a site after 7 days without a tap or a click on it. A site on the home screen is exempt [11].

## What was repaired

- A page of a plan read the saved progress 2,900 times. Now once. Pages with many files ask for them in one request.
- Answers were lost when the storage of the browser was full.
- An interview time that had passed started again at 24 hours.
- A set with "Not yet" answers got a green tick.
- Quick quizzes ask the questions written for the plan's job first. Their share rose from 59% to 79%.
- The two rules above.
- The texts, the plan code, the styles and the redirect folders of the pages before 2026-12-23 were deleted. Nothing showed them any more.

## Open

- No test runs before a push. `tools/git-sync.mjs` looks for secrets only, and a session that was opened in the parent folder doesn't run it.
- A quick quiz is chosen by topic, not by the questions of the set.
- The site does not work without a connection to its server.

## Sources

1. Cepeda and others 2008, Spacing effects in learning: https://www.yorku.ca/ncepeda/publications/CVRWP2008.pdf
2. Küpper-Tetzel and others 2014: https://www.yorku.ca/ncepeda/publications/KKW2014.pdf
3. Rawson and Dunlosky 2011: https://eric.ed.gov/?id=EJ934616
4. Hausman and Kornell 2014: https://hausman.sites.ucsc.edu/files/2023/02/Hausman.Kornell.2014.pdf
5. Repetition and spacing in a fixed study time: https://par.nsf.gov/biblio/10620812
6. Grimaldi and Karpicke 2014: https://learninglab.psych.purdue.edu/downloads/2014/2014_Grimaldi_Karpicke_JEDP.pdf
7. Nederhand and others 2018: https://repub.eur.nl/pub/109964
8. Rawson, O'Neil and Dunlosky 2011: https://www.apa.org/pubs/journals/releases/xap-17-3-288.pdf
9. Li and Zhang 2021: https://doi.org/10.1177/0265532220932481
10. W3C, Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
11. WebKit, Tracking Prevention: https://webkit.org/tracking-prevention/
