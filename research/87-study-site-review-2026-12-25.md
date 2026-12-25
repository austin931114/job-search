# Review of the study site: easier to use, and less time to learn (2026-12-25)

**In short.** Sixteen agents reviewed the practice site, each with one question, such as "How long does it take to the first question?" or "Is it true what the site says?" What was clearly wrong was repaired in the same night, in ten commits (`adc67a6c` to `6bea42b3`). What changes a decision of the owner was not built. It stands in part 3, with its numbers.

- **The plan repeats enough now.** In a simulated technical plan of 1 day, 20 of 21 questions are right at three separate times. Before it was 6.
- **The cards ask what interviewers ask.** In the technical plan for AWS support, 71% of the reports on its questions ask the question that the card shows. Before it was 47%.
- **On a phone the answer gets the screen,** and a practice goes on at its place after a reload or on another device.
- **The largest gain that is left** is the start: with the cheat sheet first, question 1 comes after 15 minutes.

## 1. What is better now

| What | Before | Now | Measured with |
|---|---|---|---|
| Right at three separate times: technical, 1 day, from 10 AM to 10 AM | 6.3 of 21 | 20.0 | Simulated reader, average of six jobs |
| The same, final loop | 7.3 of 23 | 20.0 | " |
| The same, technical, begun at 5 PM on the day before | 5.2 of 21 | 11.3 | " |
| The same, technical, 2 days | 23.8 of 36 | 28.3 | " |
| The price: minutes of repeats in the first of these plans | 54 | 88 | ". The number of sets is the same |
| 1-day plans opened between 10:15 and 11:10 PM that had no set at all | 46 to 48 of 72 | 0 | All cases counted |
| Without a typed time: the last steps end before the interview begins | 38% | 88% | " |
| Reports that ask the question on the card: AWS support, technical | 109 of 231 | 164 | Question banks |
| The same, data center technician | 47 of 92 | 62 | " |
| Height for the answer on a phone after "Show the answer" | 147 of 587 px | 461 | Browser, 390 x 844 |
| Quick quiz on a phone: "Correct" or "Wrong" is in view | 0 of 9 | 9 of 9 | " |
| Words on the card of a tapped word (median of 79) | 147 | 51 | " |
| Start page on a weak connection | 8.9 s | 5.2 s | Browser, 300 ms and 1.5 Mbit/s |
| "Continue" on a weak connection | 5.8 s | 2.9 s | " |

The first mock interview did not get faster on a weak connection (10.6 and 11.0 s). One plan got shorter: a technical plan of 1 day that begins at 5 PM does 93% of its sets instead of 97%, because its evening repeat is longer.

## 2. What was wrong

**The plan and the clock**
- "1 day" meant 24 hours after the tap. A plan made in the evening put its last steps after the interview. It counts to 10:00 AM now and says so, and a typed date also picks the time left.
- The evening repeat took 15 questions, the last one 10. Now it is up to 25 and 20.
- "Got it" right after reading an answer counted as an answer from memory.
- "Later" did nothing in the evening. Going past the cheat sheet left set 1 open for good.
- A question that never sticks stood first in every repeat. After three misses in a row it comes last now. With 2 days left, and one question in five that never sticks, 24 instead of 19 of the 32 others are right at two separate times. In a 1-day plan it changes little.
- After the interview time had passed, the plan offered only new sets.

**The questions**
- 24 cards asked a harder or another question than the reports behind them. 34 cards showed a first mistake that belongs to another question.
- 193 reports that only say "there was an online test" counted for a question. One report from a program manager's online test counted for every job, so ten online test plans began with it. (The message of commit `8b449cc3` says 11. Ten is right.)
- "Why this job" led to a page without the reason, in the plan of every job.
- The first AWS answers used words that nobody explained. They explain them now, and a tapped word opens a short card. Some facts were corrected after a second reading, among them the order of a TLS 1.3 handshake, public subnets in a VPC, and what 100% busy means for an SSD.

**The screens**
- After a tap on "Show the answer" a phone showed three lines of the answer. A quick quiz jumped past its result.
- Quizzes, tasks and mock interviews that a link started lost their place at a reload.
- Stories came back only after hours of other stories. The seven that are asked most come first now, and again after hours, a day and three days.
- Labels: "Time left" did not say until what, "set" had two meanings, and a mock interview without a single tick said "Well done".

## 3. What waits for the owner

| Decision | Today | With the change | What speaks against it |
|---|---|---|---|
| **Cheat sheet only before the interview,** and not before question 1 (cloud support, technical, 1 day, phone) | Question 1 after 17 taps and 15.5 min, set 1 done after 40 min | 4 taps and 0.8 min, set 1 done after 25 min | The reader meets the words of all topics later. In the simulation of note 72, a sheet that was read at the start brought 3 to 7 points at the end of the plan, before or after set 1 |
| **New sets until 11 PM, and until 75 minutes before the interview** (today 9 PM and 3 hours) | Plans begun on the evening before: 16.0 of 22.5 questions answered, 6.0 right at three times | 18.7 answered, 10.3 right at three times | About an hour more work that evening. Rest before the interview is worth something too |
| The same, and the last morning can begin at 7 AM | | 20.0 answered, 11.6 right at three times | Somebody has to get up for it |
| **Answers to follow-up questions behind one button** | 35 to 44% of all words that stand open, 18 to 29 min in a 1-day plan | One tap shows them | One more tap |
| **"New to me" and "I knew it" while reading,** and what was known is left out of the mock interview (simulated before the review, 30% is known) | Sets of a technical 1-day plan: 193 to 222 min | 178 min | Two more words to learn. A wrong "I knew it" shows only in the evening |
| **No agency questions in the call of a named employer,** and no second question with the same answer | 4.4 of 15 questions, 34 of 115 min (average of 125 employers) | Nearly none of them | Some employers do call through an agency. The questions stay in their topics |
| **The exact time on the start page** | One tap further, on My plan | One more field | A longer start page |

- **Why the sheet does not prepare set 1:** of its 105 lines, set 1 needs 19, later sets 26, and 60 stand in no question of the day. Of the 34 words that open an explanation in the first five answers, it has 9.
- **Why the evening stop has weak support:** three studies found that sleep soon after learning helps, also after learning at 9 PM [1, 2, 3]. What costs memory is a short night [4]. Every hour of the clock is a choice of ours.
- **Smaller points:** a plain explanation above the answer (583 of 883 texts could be used as they are), two equal buttons for the rating, no tabs on a phone held sideways, and the last morning stands in two lists.
- **Missing questions:** `research/86-interview-gaps-2026-12-24.md` has them. None was added here.

## 4. What research says about learning fast

23 sources, and three votes on each of 25 claims. 21 held.

| Finding | How sure | Source |
|---|---|---|
| When nothing comes to mind, stop after about 5 seconds and open the answer. 30 seconds of trying were not better | Medium | 5 |
| 20 minutes with a simulated spoken interview, with live feedback on voice and posture, were better than 20 minutes of reading and watching (d = 0.60, one trial with 70 students) | Medium | 6 |
| Answering in the head reaches about 80% of the result of a typed answer, in a third of the time | Medium | 7 |
| A short test at the start, and then only what was still missing, cut the work by about 40%, with no lower score at the end | Medium | 8 |
| With little time, one right answer for each question and then the next one uses the minutes best | Medium | 9 |
| One or two follow-up questions repair a weak answer at once: a specific story in 85% of the answers instead of 62%, a result in 59% instead of 22% | Low | 10 |
| People finish more often when the page says what comes next: 58 to 64%, and 22% when they choose for themselves | Low | 8 |
| To begin with questions and explained answers took less time than to begin with a short video lesson. For problems of a new kind it made no difference | Medium | 11 |
| A multiple-choice quiz is quicker for each question, but brings the same for each minute | Medium | 9 |
| A page that asks for a study plan at the start does not keep people going | High | 12 |

Nearly all of these studies used typed words, facts or statistics. For spoken interview answers they show a direction, and no exact saving.

## 5. Not built

- **Other minutes for a set.** They would bring more sets into a day, and the owner wants few on purpose.
- **A limit of 80 words for the short answer.** Some answers need more.
- **The old start screens of the quick quiz and the tasks.** Only addresses from outside open them now. To take them out is a job of its own.

## 6. How sure is this

- **One reviewer for each question,** and one of the sixteen did not finish. A second round, in which somebody else tries to refute each finding, stopped at a usage limit. What was built was checked in the code and measured again, before and after.
- **The simulated reader** does what the main button says, needs the minutes of the plan, and misses one question in three the first time. It shows what a plan makes possible, and not what a person keeps.
- **No person was timed,** and no result of a real interview is behind any of these numbers.

## Sources (read 2026-12-24)

1. Mazza and others 2016, in Scientific American: https://www.scientificamerican.com/article/a-study-power-move-sleep-between-sessions/
2. Payne and others 2012: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0033079
3. Gais, Lucas and Born 2006: https://ecommons.cornell.edu/entities/publication/f609cbe6-fa54-42f8-842d-d5232c58ce63
4. Crowley and others 2024, number 28 in `research/73-plan-review-study-method.md`
5. Vaughn, Hausman and Kornell 2016: https://doi.org/10.1080/09658211.2016.1170152
6. Langer, König, Gebhard and André 2016: https://doi.org/10.1111/ijsa.12150
7. Rivers, Northern and Tauber 2025, silent and typed recall of definitions: https://scholarcommons.scu.edu/psych/434 and https://doi.org/10.1007/s10648-025-10040-4
8. Bassen and others 2020: https://doi.org/10.1145/3313831.3376518
9. Badali, Rawson and Dunlosky 2023: https://pmc.ncbi.nlm.nih.gov/articles/PMC10060135/
10. Brosy, Bangerter and Ribeiro 2019: https://doi.org/10.1080/1359432x.2019.1704265
11. Asher and Carvalho 2026: https://doi.org/10.1007/s10648-025-10103-6
12. Kizilcec and others 2020, 247 online courses: https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459/
