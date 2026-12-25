# Plan review: the best way to study for 1 hour, 4 hours, 1 day and 2 days (2026-12-24)

**Short answer: the site does this partly.** It teaches the right way: say the answer first, then look, check the key points, and repeat what was missed. The timetable is not right yet:

- **Too many new questions.** The 1-day plan has 60. About 25 fit, or 45 if you know part of them already.
- **Time is missing.** Repeats, stories, the cheat sheet and breaks get no minutes. The 1-day plan says "About 5 h". With all of that it takes about 9 hours, without breaks.
- **The plan does not look at the clock.** 12 minutes before the interview, the main button (under "Next") still starts a new set of about 20 minutes.

**The best use of the time before a technical round:**

| Time left | New questions that fit | If you know part of them | In the site's plan | The rest of the time |
|---|---|---|---|---|
| 1 hour | 5 (1 set) | 10 | 15 (3 sets) | "Tell me about yourself", one project, one story, everything a second time |
| 4 hours | 15 (3 sets) | 25 | 35 (7 sets) | One task, one project, one story, everything once more at the end |
| 1 day | 25 (5 sets) | 45 | 60 (12 sets) | Two tasks, one project, two stories. Missed questions in the evening and again in the morning |
| 2 days | 40 (8 sets) | 70 | 110 (22 sets) | Day 2 starts with the 25 questions of day 1. Nothing new after noon |

- "If you know part of them" means: a third is new, a third half forgotten, a third known.
- The first two columns are my calculation, not the result of a study. Report 70 says 40 for one day, but it counts stories too and has a longer day (section 1.3). You can set these numbers on the site today (section 3).
- "In the site's plan" is the plan of a cloud support engineer. The middle value of all 23 jobs is 15, 35, 60 and 95.

**The first change to make:** let the main button follow the clock, and give repeats their own minutes. Section 6 has all ten, and says which of them were built on the same day.

**What was reviewed:** commit `2371503e` (2026-12-24, 16:47), in a copy on another port with an empty answer log. All line numbers are from this commit. I measured the plans of all 23 jobs and went through one 1-day and one 2-day plan. The site was not changed.

**How sure is this?** "Strong", "medium" and "weak" rate the studies. "Opinion" is what experienced interviewers and career advisers write. "My conclusion" is a step from the studies to an interview. There are many such steps, because nearly all studies used students, word pairs or short texts, and typed answers. None tested how to learn spoken answers for an interview in 1 or 2 days. For a gain such as 0.5: 0.2 is small, 0.5 medium, 0.8 large.

**Sections:** 1 research, 2 the site, 3 time tables, 4 rules for code, 5 the 5-minute check, 6 the 10 changes, 7 limits.

## 1. What the research says

### 1.1 How to split the time

| Finding | How sure |
|---|---|
| Answering beats reading. After 2 days, people who read a text twice kept 54%. People who read it once and then recalled it kept 68% [1]. The gain is 0.73 when the right answer is shown afterwards, and 0.39 without it [2] | Strong |
| Try first, also when a question is new. One look and one try with the answer gave as much 2 days later as five looks (40 and 41%) [3] | Medium to strong |
| In a new area, read a short explanation first. Beginners learn better with much help (0.51), people who know the area with little help (0.43) [4] | Medium to strong |
| Open answers beat multiple choice 3 days later, when the right answer is shown [5] | Medium |
| Pupils who spoke about a new lecture did better the next day than pupils who wrote about it [6] | Medium, one study |
| Practice helps when something tells you what to change. 20 minutes with feedback gave 0.60 [7]. Practice with only your own video did not beat advice videos [8]. The key points are such feedback | Medium |

How I would split the time for topics (my conclusion):

| | Read | Short recall | Full answer out loud | Quick quiz | Tasks |
|---|---|---|---|---|---|
| Area you know | 10% | 15% | 45% | 5% | 25% |
| New area | 35% | 20% | 30% | 10% | 5% |
| Last hour | 25% | 15% | 60% | 0 | 0 |

For an online test, the quiz and tasks take the place of speaking.

### 1.2 When to repeat a question

| Finding | How sure |
|---|---|
| One right answer is not enough. After one, 39% of the easy and 20% of the hard ones were left 2 days later. After three: 66 and 36%. After five: 70 and 67% [9] | Medium to strong |
| Not in a row. Three more answers in a row added nothing a week later (25 and 26%). Spread over some minutes, they gave 49 to 75% [10]. After 2 days, one recall at once gave 24%, one after a short wait 36% [11]. One large stack of cards beat four small ones [12] | Strong |
| For tomorrow, 4 to 12 hours between two rounds are good. After such a wait almost nothing was lost the next day, after 7.5 minutes 9% [13]. A smaller, earlier study found 7 minutes, 20 minutes and 12 hours about equal after one day [14] | Medium |
| Use the night. People who slept between two sessions needed half the practice the second time [15] | Weak to medium, 40 people |
| Study every topic on both days. Both topics on both days gave 36% a week later, one topic a day 22% [16] | Medium, one study |
| A third session still pays. Right at the first try: 24, 68 and 82% in three sessions [17] | Strong |

What this means (my conclusion):

| Question | Interview tomorrow | Interview in 2 days |
|---|---|---|
| Missed | After 5 other questions, in the next block, in the evening, in the morning | The same, and first thing on day 2 |
| Right at once | Once more, in the evening or in the morning | First thing on day 2 |
| Done | After 3 right answers at two or more times of day. Right at the first try: after 2 | The same |

### 1.3 How much fits into one day

- **About 25 new questions in one day, 40 in two.** This is my calculation, because no study gives a number. On the site, 25 questions are also about 25 topics.
- **What one question costs.** Learning 8 to 10 long definitions took 30 to 40 minutes. The next session took about 15 minutes, the third less than 5 [18]. That is about 6 minutes each. For a spoken answer with key points I count 8 minutes in a 1-day plan, with all repeats. A half forgotten one costs 3.5, a known one 2.
- **When more makes it worse:** as soon as a new question takes the minutes that a more likely one needs for its second and third answer. I put the site's report counts together with the rates of [9]. In 240 minutes, 22 to 36 new questions with repeats end with 31 to 40% of all reported questions answered. 60 questions asked once end with 14 to 29%. This is a model. It knows no tiredness and no mix-ups. Weak to medium.
- **Which questions.** In the example plan, the first 30 cover 39% of all questions that people reported. The next 30 add 17 points. Practice helps the question itself, and hardly the rest of its topic (0.54 against 0.04, for questions asked before reading) [19].
- **Three other reviews of the same day fit this number.** Report 70 (`research/70-plan-review-support.md`) says about 40 for one day. 30 of them are technical, the others are stories and questions about you, which I count apart. Its day has 7.6 hours of work, mine 5.8. So both hold about 4 technical questions per hour of work. Report 71 (`research/71-plan-review-ai-dev-data.md`) gives one day 25 questions in depth, and 45 more only in short. Report 72 (`research/72-plan-review-datacenter-program.md`) says 40 to 45 for the site's plan. But the day that it recommends to a technician has 18, and five tasks.
- **More questions add little.** From 35 to 60 questions, the plans fully cover only 2 to 6 points more of new interview questions (measured in report 70).
- **Half forgotten ones first.** They cost less than half. A program that practiced what was nearly known gave about 40% more than a usual schedule [20]. Medium, one study.
- **New areas:** one in 4 hours or 1 day, two in 2 days. My judgement.
- **Hours:** 5 to 6 hours of work a day. In tests of up to 5.5 hours, people got tired but did not score lower [21]. The limit is my judgement.

The site's numbers fit only when you know at least 4 of 5 questions already.

### 1.4 When to read the cheat sheet

No study tested a cheat sheet before an interview. The closest ones used texts.

- **Reading alone is the weak part.** Read, answer, read gave 77% five minutes later. Answer, read, read gave 71%. Read, read, answer gave 56% [22]. Medium to strong.
- **Before practice: only for a new area,** and only that area. Use the 60 min version with the filter "Area". One area has 80 to 2,500 words there, so 1 to 20 minutes. Its questions follow at once.
- **After practice: only what you missed.** Full is for one topic that you missed twice, 5 minutes at most.
- **In the last hour: the 15 min version.** Minutes before a test, reading again is fine (81 against 75% after 5 minutes). Two days before, it is not [1]. Say what the word means, then read its line.
- **As an overview at the start?** Reports 70, 71 and 72 advise to read the 15 min version first. It has words from many more topics than the first sets. Read first, it raised the share of new interview questions that you have some help for: by 6 to 9 points after a quarter of the day, in four AI, data and software jobs. At the end of the day, 0 to 3 points were left (report 71). That counts what was seen, not what stays. No study compared it with a start check. My advice: with 4 hours or more, read it first when the whole field is new to you. It takes the same 13 minutes as the start check and the new area, so it can replace both.
- **Speed.** People who read to remember do about 93 to 150 words a minute [23]. The site counts 100 for the 15 min version, which is fair, but 167 for the 60 min version. Its "about 52 minutes" is more like 73.

### 1.5 Blocks, breaks, sleep, last evening, last hour

- **Blocks:** no study shows a best length. Fixed breaks after 25 minutes and own breaks gave the same results [24, 25]. I use 45 minutes of work and 10 of break. That is a habit, not a finding.
- **Breaks** help energy (0.36), but not clearly the result (0.16) [26]. Medium.
- **Sleep:** 7 hours or more [27]. Nights of 3 to 6.5 hours cost new memories 0.29 [28]. In one study with sleep trackers, the single night before the test was not related to the score [29]. So never trade sleep for study, and don't worry about one bad night. Medium.
- **Last evening:** the missed questions for 30 minutes, then stop at about 21:00. A new topic would get no second answer. Opinion: four guides also say nothing new, or stop early [30, 31, 32, 33]. The last coffee is about 9 hours before bed [34].
- **Nerves** cost little: stress lowers recall by 0.22 [35]. Saying "I am excited" did not improve rated speeches when the study was repeated [36].
- **Last hour** (my conclusion, no study tested it):

| Minutes before | What |
|---|---|
| 60 to 45 | Missed questions, "Tell me about yourself" and one story, out loud |
| 45 to 30 | The 15 min cheat sheet |
| 30 to 10 | Walk, water, link, camera, sound, or the way there |
| 10 to 5 | The page "Last 10 minutes" |
| 5 to 0 | Nothing |

### 1.6 How to divide the time for each round

No study compared ways to divide the time. These findings stand behind the table below:

- **The rounds.** At Amazon, about half of the interviews for technical jobs are technical, the rest are about behavior [37]. GitLab gives 5 to 10% of an interview to your questions [38].
- **Real examples win.** In the calculation of one study, an interview with only stories scores 28 points higher (scale 0 to 100) than one without a story. One with only descriptions of your own qualities scores 11 points lower. Only 23% of the answers were stories [39]. Medium: 62 applicants, a relation and no proof.
- **The hard part is to find an example** [40]. So choose your stories before the interview. Medium.
- **About 2 minutes for a story.** With a limit of 3 minutes, people spoke for 127 seconds and were rated best [41]. Medium.
- **The first minutes count:** a relation of 0.42 with the final rating, where 1 would be perfect [42]. But about 70% of the decisions came after 5 minutes or more [43]. Medium.
- **Fit with the job counts first.** Fit with the company gains weight towards the last round [44]. Medium, from what recruiters say.
- **Being watched is hard.** 61.5% failed a coding task while watched, 36.3% alone [45]. Weak to medium, 48 students.
- **A timed test helps twice.** The second try gains 0.33, the third 0.17 more, the fourth nothing [46]. Strong for ability tests. No study for job quizzes.
- **Opinion:** prepare 3 to 5 stories as notes, not as a script [47]. 4 to 5 for a support job, and questions for each interviewer [48]. One or two examples for each principle of the employer, and practice with a person you trust [49]. The behavioral round is the hardest one without preparation [50].

Minutes for topics / own stories with "Tell me about yourself" / employer and "why this job" / questions to ask (my conclusion, plus or minus 10% of the total):

| Round | 1 hour | 4 hours | 1 day | 2 days |
|---|---|---|---|---|
| Recruiter call | 5 / 22 / 17 / 6 | 55 / 65 / 45 / 15 | 45 / 90 / 45 / 20, then the next round | The same |
| Online test | 42 / 0 / 8 / 0 | 170 / 0 / 10 / 0 | 330 / 0 / 15 / 0 | 575 / 0 / 15 / 0 |
| Technical round | 32 / 13 / 3 / 2 | 135 / 32 / 8 / 5 | 248 / 70 / 15 / 12 | 461 / 95 / 22 / 12 |
| Final loop, technical job | 17 / 25 / 4 / 4 | 80 / 75 / 13 / 12 | 170 / 120 / 30 / 25 | 310 / 210 / 40 / 30 |
| Final loop, project or program manager | 10 / 30 / 5 / 5 | 55 / 95 / 18 / 12 | 125 / 160 / 35 / 25 | 255 / 260 / 40 / 35 |

For the online test, "employer" means the invitation, the rules and the tool. A technical round gets about two thirds to three quarters for topics, and about a fifth for stories.

## 2. What the site does

### 2.1 Point by point

| Point | Does the site do it? | Where, and what is missing |
|---|---|---|
| **1. Split** | | |
| Say it first, then look | Yes | `site/learn.html:613`, `site/mock.html:138` |
| Most time for answering | Yes | `site/ask.js:832`. A 1-day plan has 120 minutes to read, 60 out loud, 60 quiz, 60 tasks |
| Online test: quiz in place of speaking | Yes | `site/ask.js:842`, `site/ask.js:845` |
| Another split for a new area | Partly | Practice says "Start here when a topic is new" about reading (`site/practice.html:63`). In a plan, reading drops out only when a whole set was rated Got it (`site/practice.js:65`). Nothing asks what you know |
| Little quiz before a spoken round | No | From 4 hours on, the quiz has as many questions as the mock interview (`site/ask.js:842`) |
| **2. Repeats** | | |
| A miss comes back later in the same sitting | Yes | After 3 to 5 other questions (`site/learn/review.js:237`), in a mock interview at the end (`site/mock.html:268`) |
| Then after 10 minutes, 1 hour and 4 hours, until right 3 times | Partly | The rule exists (`site/learn/review.js:37`). The plan shows it only as a small link beside the main button (`site/plan.html:192`) |
| Everything once more before the interview | Partly | The rule exists (`site/learn/review.js:140`), without minutes. In a 1-day plan all 60 questions fall due for the last morning |
| Day 2 starts with day 1 | No | Day 2 starts with new sets (`site/plan.html:220`). Up to 3 older questions join a mock interview (`site/practice.js:427`) |
| A wait between reading and saying | Partly | The mock interview follows at once with the same questions (`site/practice.html:160`) |
| **3. Amount** | | |
| Likely questions first | Yes | `site/plan.html:166` |
| Fewer questions when most is new | No | The number comes only from the time (`site/ask.js:731`). The sets are "the same for every time left, on every day, and after every rating" (`site/ask.js:735`). You can choose another number yourself (`site/plan.html:253`) |
| A limit for a day | Partly | 300 minutes of sets (`site/plan.html:220`) |
| **4. Cheat sheet** | | |
| It says when to read which version | No | The plan has only a link (`site/ask.js:1057`). That 15 min is for the last minutes stands in the code (`site/concepts.js:123`), not on the page |
| Minutes that fit slow reading | Partly | Yes for 15 min, no for 60 min (`site/read.js:142`) |
| **5. Blocks, breaks, sleep** | | |
| Breaks, a stop in the evening, sleep | No | No page of the plan names them. The code only waits 8 hours before the last round (`site/learn/review.js:37`) |
| A list for the last hours | Partly | `site/plan.html:357`, only on the tab Interview. It says "Read your stories once", not "say them" (`site/plan.html:363`) |
| Nothing new in the last hours | No | The main button starts the next new set, also 12 minutes before the interview (`site/plan.html:180`) |
| **6. Rounds** | | |
| Each round has its own questions | Partly | `site/data/plans.js:37`. But the final loop has few technical ones: 8 of 45 for cloud support and 7 of 40 for DevOps, in the 1-day plan. At Amazon, about half of the interviews for a technical job are technical [37]. Reports 70 and 71 found the same gap |
| "Tell me about yourself" in every live round | Partly | 10 of 23 technical plans for 1 hour don't have it, and 2 of 23 for 1 day. The list for the last hours has it (`site/plan.html:362`) |
| More time gives more practice | No | For the recruiter call, all 23 jobs get the same sets for 1 day and 2 days. For the final loop, 21 of 23. The plan stops after the last question that people reported for the round (`site/ask.js:755`). After that it offers a full mock interview and extra sets |
| Questions to ask | Partly | One line in the list for the last hours (`site/plan.html:364`), no minutes |
| **A check if you are ready** | No | The full mock interview comes only when all sets are done (`site/plan.html:188`) |

### 2.2 One 1-day and one 2-day plan

The 1-day plan of a cloud support engineer for the technical round. In set 1, I missed one question of each kind on purpose.

| Moment | What My plan shows |
|---|---|
| Start | 60 questions in 12 sets, about 5 hours, from 50 topics. Two questions are about a project, one is "Why this team?". There is no "Tell me about yourself" and no "Tell me about a time when" |
| After set 1 | "1 of 12 sets done. About 4 h 30 min left." The button starts set 2 |
| 15 minutes later | 2 questions are due. A small link says "Repeat 2 questions". The button starts set 2 |
| Next morning, 11 hours before | 5 questions are due. The rest is the same |
| 2.5 hours before | "About 4 h 30 min left." The button starts set 2 |
| 12 minutes before | The same. Set 2 takes about 20 minutes |
| All 12 sets done, 12 minutes before | The button offers a full mock interview with 10 questions |

The 2-day plan is the same on a larger scale: 110 questions from 73 topics, 12 new sets on day 1 and 10 on day 2. 2.5 hours before the interview it says "About 8 h 40 min left." If 20 to 40% of the answers are missed, 54 to 73 older questions are open during day 2, and all 110 fall due again before the interview (simulated with the site's own code).

### 2.3 Does the plan count the time?

| | Counted? | What it takes |
|---|---|---|
| Cheat sheet | No | About 14 minutes for 15 min, about 73 for 60 min |
| My stories | No | 2 minutes for each story, each time. Only story questions inside a set count |
| Repeats | No | The code keeps 60 minutes a day free for them (`site/plan.html:219`), but the page does not say so. The last round alone needs about 90 |
| Breaks | No | About 10 minutes in each hour |
| Speaking | Partly | The plan counts 1 minute (`site/ask.js:731`). An answer of 72 words and about 190 words to check take about 2 |

So the plan that says "About 5 h" takes **about 9 hours without breaks** when you do all that the site then offers: 300 minutes on the page, 60 more for speaking, about 35 for older questions, 20 for the full mock interview, 90 for the last round, and 30 for stories and the 15 min sheet. The 2-day plan says 9 hours and 10 minutes and takes about 16, also without breaks.

### 2.4 Does a wrong answer change what you do next?

In the sitting, yes. In the plan, almost not. The sets, their order, the minutes left and the main button stay the same.

| Wrong in | In the same sitting | Later |
|---|---|---|
| Read the answers | Comes back after 3 to 5 other questions | Due after 10 minutes, as a small link |
| Mock interview | Once more at the end | Due after 10 minutes. Up to 3 join the mock interview of the next set. "Got it" with less than half of the points counts as missed (`site/ask.js:917`). The site now also compares your words with the points and suggests the rating (`site/mock.html:216`). Both are good |
| Quick quiz | Once more, but not one of the last two (`site/quiz.html:669`) | Opens the next quiz. The spoken question on the same topic does not come back |
| Task | No | Never (`site/ask.js:1043`). The page says "Try this one again tomorrow.", also on the day of the interview (`site/case.html:347`) |

## 3. The time tables

For a technical round. All steps work on today's site.

**Set it up once** (I tested these steps):

1. My plan, tab Change, "Questions in this plan": 5, 15, 25 or 40. That gives 1, 3, 5 or 8 sets.
2. "Choose how" on the card Next: leave only "Read the answers" and "Mock interview" on. It counts for all sets.
3. After the reading of a set, leave it and do the next thing in the table. Later, "Continue" on My plan starts its mock interview.
4. A task comes from Practice: My plan, only "Tasks", 1.
5. For a repeat round: Practice, My plan, only "Mock interview", and as many questions as you have learned so far. The site asks exactly these, the missed ones first. A larger number adds new questions.

**How long things take:** a new set of 5 questions takes about 18 minutes (say it, look, say it again). The same set out loud takes about 8, a task about 12. A block is 45 minutes of work. If you know an area, go faster and take more sets. In the mock interview, speak into the box with the microphone of the keyboard. Typing takes longer.

**The whole field is new to you, and you have 4 hours or more?** Then read the 15 min sheet first, in place of the start check and the new area.

### 1 hour: 1 set

| Minutes | What | Page | Why |
|---|---|---|---|
| 0 to 5 | Start check: the first 5 questions out loud, without reading before | Practice: My plan, Mock interview, 5 | Shows what is new. The try itself helps [3] |
| 5 to 10 | "Tell me about yourself", twice, 60 to 90 seconds each | My stories | It comes first, and the first minutes count [42] |
| 10 to 28 | Set 1, what you missed first. Was most of it right? Then choose 10 questions on the tab Change, and take set 2 too | My plan: Read the answers | Few questions, more than one answer each [9] |
| 28 to 36 | One project and one story, 2 minutes each, then correct them | My stories | Real examples win [39] |
| 36 to 41 | Why this job, three facts about the employer, two questions to ask | My plan: Interview | A few minutes are enough here |
| 41 to 50 | All questions of today out loud. This is also the end check | My plan: Continue | A second answer after a wait [11] |
| 50 to 60 | One look at the page. Link, camera, water. Nothing new | Last 10 minutes | A short look right before is fine [1] |

Leave out: the cheat sheet, the quick quiz, tasks.

### 4 hours: 3 sets

| Minutes | What (minutes) | Page | Why |
|---|---|---|---|
| 0 to 45 | Start check (5). One new area to read, if there is one (8). Set 1, new (18). "Tell me about yourself", three times (8). Missed ones again (6) | Practice. Cheat sheet: 60 min, filter Area. My plan: Read the answers. My stories | In a new area, a short explanation comes first [4] |
| 45 to 55 | Break, without the phone | | Energy [26] |
| 55 to 100 | Set 1 out loud (8). One task out loud (12). Set 2, new (18). Missed ones (7) | My plan: Continue. Practice: Tasks, 1. My plan: the next set | The second answer comes after a break, not at once [11] |
| 100 to 120 | Longer break, food | | |
| 120 to 165 | Set 2 out loud (8). Set 3, new (18). One project and one story (19) | My plan. My stories | Finding the example is the hard part [40] |
| 165 to 175 | Break | | |
| 175 to 220 | All 15 questions out loud, the missed ones first (22). This is also the end check. "Tell me about yourself" and both stories (5). Employer (8). Questions to ask (5). Missed ones once more (5) | Practice: My plan, Mock interview, 15. My stories. My plan: Interview | The third answer [9] |
| 220 to 240 | The lines of the areas you missed (5). The last page (5). Get ready (10) | Cheat sheet: 15 min. Last 10 minutes | A short look right before is fine [1] |

Leave out: the quick quiz, the rest of the 60 min sheet, Full.

### 1 day: 5 sets

| When | Minutes | What (minutes) | Page | Why |
|---|---|---|---|---|
| Block 1 | 45 | Start check (5). The new area (8). Set 1, new (18). "Tell me about yourself", three times (10). Missed ones again (4) | Practice. Cheat sheet: 60 min, filter Area. My plan: Read the answers. My stories | A short explanation helps where the area is new [4] |
| Block 2 | 45 | Set 1 out loud (8). One task out loud (12). Set 2, new (18). Missed ones (7) | My plan: Continue. Practice: Tasks, 1. My plan: the next set | The second answer comes after a break, not at once [11] |
| Block 3 | 45 | Set 2 out loud (8). Set 3, new (18). One project: key words first, then out loud (15). Missed ones (4) | My plan. My stories | Finding the example is the hard part [40] |
| Block 4 | 45 | Set 3 out loud (8). A second task (12). Set 4, new (18). Missed ones (7) | My plan. Practice: Tasks, 1, and What I missed in my plan | Solving while someone listens is a skill of its own, so say the task out loud [45] |
| Block 5 | 45 | Set 4 out loud (8). Set 5, new (18). One story (15). Missed ones (4) | My plan. My stories | Missed ones need more answers than the others [9] |
| Block 6 | 45 | Set 5 out loud (8). A second story (12). Employer and "why this job" (15). Questions to ask (10) | My plan. My stories. My plan: Interview | Nothing new from here on. A reason for this job counts in every round [44] |
| Evening, done by 21:00 | 30 | 15 questions: the missed ones, then the oldest (22). Stories out loud (8) | Practice: My plan, Mock interview, 15. My stories | The third answer, some hours later and before the night [13, 15] |
| Night | | 7 hours of sleep or more | | Short nights cost memory [28] |
| Morning | 45 | End check, cold (5). Missed ones (15). "Tell me about yourself" and stories (10). The whole 15 min sheet: say it, then read the line (13). Pick two questions to ask (2) | Practice. My stories. Cheat sheet: 15 min | A cold answer shows what stayed [51]. Reading helps for a few minutes, so it comes late [1] |
| Last 20 minutes | 20 | The last page once. Link, camera, water | Last 10 minutes | Something new would get no second answer |

"Cold" means: without any look before. Breaks: 10 minutes after each block, 60 after block 3, some free hours before the evening.

Leave out: the quick quiz, the rest of the 60 min sheet. Full only for one topic that you missed twice.

### 2 days: 8 sets

| When | Minutes | What (minutes) | Page | Why |
|---|---|---|---|---|
| Day 1, blocks 1 to 4 | 180 | As in the 1-day plan: sets 1 to 4, two tasks, "Tell me about yourself", one project | As above | As above |
| Block 5 | 45 | Set 4 out loud (8). A second new area in two parts, with its main points out loud after each part (19). Set 5, new (18) | My plan. Cheat sheet: 60 min, filter Area | Two days have room for a second new area. Reading alone is weak, so say it after each part [22] |
| Block 6 | 45 | Set 5 out loud (8). A third task (12). One story (15). Missed ones of today (10) | My plan. Practice: Tasks, 1, and What I missed in my plan. My stories | Missed ones need more answers than the others [9] |
| Evening | 30 | As in the 1-day plan | As above | As above |
| Day 2, block 1 | 45 | Before any reading: all 25 questions of day 1, the missed ones first (38). Look up what failed (7) | Practice: My plan, Mock interview, 25. Cheat sheet: Full, one topic | The most useful block of the plan. The night lies before it, and it shows what is gone [15, 16, 17] |
| Block 2 | 45 | Sets 6 and 7, new (36). Missed ones (9) | My plan. Practice | New questions only while two more answers still fit |
| Block 3, until noon | 45 | Sets 6 and 7 out loud (15). Set 8, new (18). Why this job, and the employer (12) | My plan. My plan: Interview | After noon, a new question would get too few answers |
| Block 4 | 45 | Set 8 out loud (8). A full mock interview, best with a person who listens: "Tell me about yourself", 8 to 10 mixed questions, two stories (27). Write down what was missing (10) | My plan. Practice: My plan, Mock interview, 10. My stories | Being watched is hard [45], and practice needs feedback [7] |
| Block 5 | 45 | Two more stories (25). Employer (10). Questions to ask (10) | My stories. My plan: Interview | Real examples win [39] |
| Evening | 20 | Only missed ones. Stop early | Practice: What I missed in my plan | Sleep is worth more now [28] |
| Last morning | 45 | As in the 1-day plan | As above | As above |
| Last 20 minutes | 20 | The last page once. Link, camera, water | Last 10 minutes | As above |

### Other rounds

| Round | First hour | Put more time into | Leave out |
|---|---|---|---|
| Recruiter call | "Tell me about yourself", why this job, why this employer, pay, place, start date, two questions to ask | Two short stories, and one sentence for each technical word in the posting (15 min sheet). About 3 hours are enough. The rest of a day belongs to the next round | Tasks, quick quiz, 60 min sheet |
| Online test | A quick quiz of 10 as the start check, with "Like a real test" under More options, and with your own clock. Then every miss. Then the rules of the test | Quiz and tasks in the form of the test. A second and a third timed try, not more [46] | Stories, employer, speaking. If the test records your answers: "Tell me about yourself" and two stories |
| Final loop | "Tell me about yourself", "why us", four or five stories out loud | More stories, 8 to 10 for a loop of five talks, and a full mock interview with a listener. For a technical job also technical sets: the plan has them since the evening of 2026-12-24 | Quick quiz |

## 4. Rules that code can apply to any job

The round and the clock decide the split. The job only gives the ordered list of questions, which the site has already. For a technical round:

| | 1 hour | 4 hours | 1 day | 2 days |
|---|---|---|---|---|
| Minutes of work | 50 | 180 | 345 | 590 |
| Of these, for topics | 32 | 135 | 248 | 461 |
| Tasks, 12 minutes each | 0 | 1 | 2 | 3 |
| Checks and cheat sheet, minutes | 5 | 13 | 31 | 57 |
| One new question, with all repeats, minutes | 6 | 7 | 8 | 9 |
| One half forgotten question | 2.5 | 3.5 | 3.5 | 4 |
| One known question | 1 | 2 | 2 | 2 |
| Sets of 5, when most is new | 1 | 3 | 5 | 8 |
| Stories | One project, one story | One project, one story | One project, two stories | One project, three stories |

1. **Clock first.** Take the minutes of work from the table, but never more than three quarters of the waking hours until the interview. Only the last hour may have 50 minutes. A day has at most six blocks of 45 minutes.
2. **Then the fixed parts:** stories, employer and questions to ask, from the table in 1.6. Topics get the rest.
3. **Check, then count.** After the start check, an area with a miss is new and an area with a right answer is known. Without a check, count it as new.
4. **Number of questions** = minutes for topics, less tasks, checks and sheet, divided by the minutes for one question. For 1 day: (248 - 24 - 31) / 8 = about 25. Go down the list of the most asked ones, and take the half forgotten ones first.
5. **Order inside a block:** the last set out loud, a task, a new set, a story or the employer, then what was missed. Not every block has all five.
6. **Nothing new** in the last quarter of the work, and never on the last evening.
7. **The main button takes the first line that is true:**
   1. 20 minutes or less to the interview: Last 10 minutes.
   2. 3 hours or less: missed questions, "Tell me about yourself", stories, 15 min sheet.
   3. After 21:00, with the interview on another day: stop for today.
   4. 45 minutes of work since the last break: break.
   5. First practice after a night: the questions of the day before.
   6. 5 repeats or more are due: repeats.
   7. A set was read, and something else came after it: its mock interview.
   8. A new set fits, with its repeats: the new set.
   9. Nothing fits: stories, then stop.
8. **Missed twice:** show only the short answer and three key points, and link that topic in Full. **Missed three times:** practice one honest sentence ("I don't know that. I would check this first"), and go on.
9. **Too late?** When the rest takes more minutes than are left, drop whole things from the top of this list. Don't shorten everything a little:
   1. Extra sets, then the new questions with the fewest reports
   2. Full, then the 60 min sheet
   3. The quick quiz (not before an online test)
   4. All tasks after the first (not before an online test)
   5. Stories 5, 4 and 3 (not before a final loop)
   6. More than three facts about the employer
   7. The second repeat of questions that were right at once

   **Never drop:** repeats of missed questions, "Tell me about yourself", one project and one story, two questions to ask, breaks, sleep, and the page "Last 10 minutes". Before an online test: one timed try and all its misses.
10. **Real times replace these numbers.** The answer log knows the seconds of each spoken answer. After 20 answers, use them. For typed answers, count two words as one second, as the mock interview does (`site/mock.html:306`).

## 5. The 5-minute check

Five questions of the plan, cold and out loud: about 45 seconds to speak and 15 to check. **Right** means at least half of the key points, and nothing wrong. The site's new check has the same rule (`site/mock.html:216`). For a final loop, ask "Tell me about yourself" and two stories. For an online test, ask 8 quiz questions with your own clock, because the quick quiz has none.

**At the start:** one question from each of the five most likely topics, before any reading.

| Right | What it means | What to do |
|---|---|---|
| 0 to 2 | Mostly new. Someone who knows 80% gets this in only 6 of 100 cases | Take the number under "New questions that fit". Read the new area first |
| 3 | Not clear. It fits a real share from 23 to 88% | Questions first. Two more in each topic that you missed |
| 4 or 5 | Mostly known. Someone who knows 30% gets this in only 3 of 100 cases | Don't read. Start with mock interview, task and stories. Take the number under "If you know part of them", or more |

**At the end:** five questions of the plan by chance, cold. Best on the next morning, at least an hour after the last look. Use the other wordings that the site has for a question, so that you answer the question and not the sentence.

| Right | What it means | What to do |
|---|---|---|
| 5 | Ready for these topics (fits 57 to 100%) | Stop. Rest, sleep, last page |
| 4 | Ready, with one gap | Repair this one, and say it again later. Then stop |
| 3 | Not sure | 25 minutes with only the missed ones. Then stop |
| 0 to 2 | The plan was too big | Keep the 8 to 10 most likely questions, until each was right once. Keep the sleep |

What the check cannot do:

- **It only shows the way.** Even when nothing changed, the second check is better by 2 or more in about 1 of 6 cases, and by 3 or more in about 1 of 20.
- **Right after reading it is too good.** People judge what they know far better after a wait (0.93) [51]. And with the right answer in view, students passed 42% of their answers that were not right, and a scoring program far fewer [52]. So speak into the box of the mock interview and let the site check your words, or tick the points one by one.
- **No study links such a check to the result of an interview.** Interviews vary too: on one practice platform only about 20% of the people performed the same each time [53], and their own rating explained only 18% of the interviewer's rating [54]. So show "what to do next", never "80% ready".

**A better number costs no minutes:** how many questions of the plan were right in their last cold answer. 20 of 26 fits 58 to 89%, while 4 of 5 fits 38 to 96%.

By hand today: Practice, My plan, Mock interview, 5. In a new plan these are its first five questions. The missed ones come once more at the end of the check, but its result counts the first try. If all five were right, set 1 counts as done. At the end of a plan the site takes the missed ones first (`site/practice.js:396`), so that check is harder than a fair one.

## 6. The 10 most valuable changes

**Built on 2026-12-24.** The owner said yes to the three points at the end of this section. Since then the site has 1, 2, 3, 4, 8 and 10, most of 6, and the first half of 7 (commits `6951da3d`, `d08f688a`, `d1a9ca4b` and `48b6b8b3`). Later that day the owner also approved the rest of 6: technical sets in the final loop of a technical job (`research/81-technical-sets-final-loop-2026-12-24.md`). The short cheat sheet now begins set 1 and comes once more before the interview, which is a part of 9.

Still open:

- 5: the 5-minute check.
- 7: a missed quiz question that brings back the spoken question of its topic.
- 9: a line that says when to read the 60 min and the Full version.

A script played 384 readers (24 jobs, four rounds, four times) who only follow the main button. In 381 plans they finish all sets. The other three are online tests with 4 hours, where one set is left. That shows that the timetable fits together, and not that it helps in an interview.

In this order. The first four belong together. Reports 70, 71 and 72 reviewed other plans on the same day and found the same gaps: minutes that are too low, and no time for stories, repeats and breaks. So 2, 4 and 6 are the safest changes.

1. **Let the main button follow the clock.** It starts only what fits before the interview. In the last 3 hours it repeats, in the last 20 minutes it opens "Last 10 minutes" (`site/plan.html:180`).
   - Evidence: measured in section 2.2.
   - Weak: no study tested the last hours. 3 hours and 20 minutes are my judgement.
2. **Give repeats their own minutes and place:** in the evening, in the morning, and first thing on day 2. The rules exist already (`site/learn/review.js:37`). A repeat can be one more practice on the page Practice, as a set is today.
   - Evidence: strong [9, 10, 11, 16, 17].
   - Weak: which hour is best [13, 14].
3. **Plan fewer new questions, with about three answers each.** "What fits the time" should also look at what the reader knows (`site/plan.html:253`). Until then, choose 5, 15, 25 or 40 there yourself.
   - Evidence: strong for more answers for each question.
   - Weak: the numbers 5, 15, 25 and 40. They come from my model.
4. **Count honest minutes.** 2 minutes for a spoken question, plus repeats, stories, sheet and breaks. Never show more minutes than are left.
   - Evidence: measured in section 2.3.
   - Weak: my reading speed is an average. The answer log can replace it.
5. **Add the 5-minute check** at the start and at the end, with one line on what to do next. The new check of spoken answers can decide what is right.
   - Evidence: medium to strong. The try helps [3], and new and known areas need another start [4].
   - Weak: five questions show little, and nothing links them to an interview.
6. **Give stories, "Tell me about yourself", "why this job" and questions to ask fixed minutes** in every live round. For the recruiter call and the final loop, use the second day for stories out loud. "Read your stories once" becomes "Say your stories once". The final loop of a technical job gets technical sets too.
   - Evidence: medium [37, 39, 40, 42].
   - Weak: no study tested the split.
7. **Let every miss count before the interview.** A missed task comes back on the same day, not "tomorrow". A missed quiz question brings back the spoken question of its topic.
   - Evidence: strong for the repeat.
   - Weak: no study shows that a quiz miss predicts a weak spoken answer.
8. **Put a wait between reading and saying.** After a set was read, the main button offers something else first: a break, a story, or the last set out loud. For a spoken round, cut the quick quiz.
   - Evidence: strong for the wait [10, 11, 12], medium for open answers before multiple choice [5].
   - Weak: a set of 5 has a wait of some minutes already, so the gain may be small.
9. **Say on the page when to read which sheet:** a new area first in 60 min, one missed topic in Full, 15 min in the last hour, and also first when the whole field is new. Count 60 min with about 125 words a minute.
   - Evidence: medium for questions around the reading [1, 22], and for the speed [23].
   - Weak: no study with cheat sheets before an interview.
10. **Add breaks, a stop in the evening, and sleep** to plans of 4 hours and more.
    - Evidence: medium for sleep [15, 28].
    - Weak: breaks help energy, not clearly the result [26]. Block length and 21:00 are habit and opinion.

**Three points touch rules in `AGENTS.md`, so they need a decision first:**

- The main button also offers repeats, stories and breaks (1, 2, 6 and 10). Today a plan has "no steps of its own".
- A smaller standard number of questions (3).
- Less quiz than tasks before a spoken round (8). Today both get about the same time. You can already switch the quiz off yourself.

**Keep as it is:** the answer stays hidden, the new check of your words against the key points, the most asked questions first, the short repeat rules, the 8 hours before the last round, two ratings, and no percentage of readiness.

## 7. Limits and corrections

**What no study answers:** the best split between topics, stories and employer. A number of topics for one day. The best block. The last hour. Whether reading about the employer raises the rating. How many stories to prepare. Whether practice with an AI leads to better interviews.

**Limits of this review:** one job in detail, all 23 only by numbers. The simulated reader misses 20 or 40% of the answers. Pages were tested in Chromium. No person tried the time tables. The check of spoken answers came in at 16:42 of this day. I read its code but did not try it, because each check uses a Claude plan.

**Two corrections to earlier notes:**

- `research/54-learning-skills-2026-12-23.md:127` says that no study tested 1 to 2 days, and `site/learn/review.js:18` calls the wait of 5 to 10 hours a guess. Several studies tested this time [9, 11, 13]. They support the site's repeats after 4 hours and overnight.
- `research/65-study-site-organization-2026-12-24.md:13` says: with little time, ask fewer questions more often. Its study tested people about 2 minutes after learning [55]. For an interview tomorrow, [9] is the better evidence. The rule stays.

## Sources

Three research agents searched. I looked up the numbers used here again, in the paper or in its abstract. (a) means that only the abstract was read. (r) means that a number was read only by an agent.

1. Roediger, Karpicke 2006. https://doi.org/10.1111/j.1467-9280.2006.01693.x
2. Rowland 2014, 159 comparisons. https://doi.org/10.1037/a0037559
3. Gupta, Pan, Rickard 2022. https://doi.org/10.3758/s13421-021-01236-4
4. Tetzlaff and others 2025, 60 studies. https://doi.org/10.1016/j.learninstruc.2025.102142
5. Kang, McDermott, Roediger 2007. https://doi.org/10.1080/09541440601056620
6. Luft, Miyamoto, Nückles 2025. https://doi.org/10.1016/j.learninstruc.2025.102250
7. Langer and others 2016 (r). https://doi.org/10.1111/ijsa.12150
8. Hoque and others 2013. https://doi.org/10.1145/2493432.2493502
9. Badali, Rawson, Dunlosky 2022, percentages read from a chart. https://doi.org/10.1007/s10648-022-09665-6
10. Karpicke, Bauernschmidt 2011. https://doi.org/10.1037/a0023436
11. Karpicke, Roediger 2007. https://doi.org/10.1037/0278-7393.33.4.704
12. Kornell 2009 (a). https://doi.org/10.1002/acp.1537
13. Kornmeier, Sosic-Vasic, Joos 2022 (a). https://doi.org/10.1016/j.tine.2022.100173
14. Kornmeier, Spitzer, Sosic-Vasic 2014. https://doi.org/10.1371/journal.pone.0090656
15. Mazza and others 2016 (a). https://doi.org/10.1177/0956797616659930
16. Hausman, Kornell 2014, experiment 4. https://doi.org/10.1016/j.jarmac.2014.03.003
17. Higham and others 2022. https://doi.org/10.1037/edu0000693
18. Dunlosky and others 2023, a guide for teachers. https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf
19. St. Hilaire and others 2024. https://doi.org/10.3758/s13423-023-02353-8
20. Eglington, Pavlik 2020. https://doi.org/10.1038/s41539-020-00074-4
21. Ackerman, Kanfer 2009 (a). https://doi.org/10.1037/a0015719
22. Pan, Sana 2021 (r). https://doi.org/10.1037/xap0000345
23. Brysbaert 2019 (r). https://doi.org/10.1016/j.jml.2019.104047
24. Biwer and others 2023 (a). https://doi.org/10.1111/bjep.12593
25. Smits and others 2025 (a). https://doi.org/10.3390/bs15070861
26. Albulescu and others 2022 (a). https://doi.org/10.1371/journal.pone.0272460
27. Watson and others 2015, agreement of experts (r). https://doi.org/10.5665/sleep.4716
28. Crowley and others 2024 (a). https://doi.org/10.1016/j.neubiorev.2024.105929
29. Okano and others 2019 (a). https://doi.org/10.1038/s41539-019-0055-z
30. Opinion: Interview Cake (sells courses). https://www.interviewcake.com/24-hours-before-onsite-whiteboard-coding-interview
31. Opinion: Exponent (sells courses). https://www.tryexponent.com/blog/3-night-before-tips-for-crushing-your-software-engineer-interview
32. Opinion: Google SRE interview handbook, not by Google. https://aceinterviews.github.io/google-sre-interview-handbook/Cheat_Sheet-Night_Before_Onsite.html
33. Opinion: Umbrex, for consultants. https://umbrex.com/resources/the-future-consultants-guide-to-case-interviews/the-day-before-the-interview/
34. Gardiner and others 2023 (a). https://doi.org/10.1016/j.smrv.2023.101764
35. Shields and others 2017 (r). https://doi.org/10.1037/bul0000100
36. Poynter, Pasqualini 2025 (a). https://doi.org/10.58734/plc-2025-0011
37. Amazon, interview guide. https://www.aboutamazon.com/news/workplace/amazon-interview-guide
38. GitLab, handbook for its interviewers. https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/
39. Bangerter, Corvalan, Cavin 2014. https://doi.org/10.1007/s10869-014-9350-0
40. Brosy, Bangerter, Ribeiro 2020. https://doi.org/10.1080/1359432X.2019.1704265
41. Orji, Bangerter 2025. https://doi.org/10.1111/ijsa.70031
42. Barrick, Swider, Stewart 2010 (a). https://doi.org/10.1037/a0019918
43. Frieder, Van Iddekinge, Raymark 2016 (a, r). https://doi.org/10.1111/joop.12118
44. Chuang, Sackett 2005 (a). https://doi.org/10.2224/sbp.2005.33.3.209
45. Behroozi and others 2020. https://doi.org/10.1145/3368089.3409712
46. Scharfen, Peters, Holling 2018. https://doi.org/10.1016/j.intell.2018.01.003
47. Opinion: career office of MIT. https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/
48. Opinion: Intercom, on its interviews for customer support. https://www.intercom.com/blog/customer-support-interview-at-intercom
49. Opinion: interviewers at Amazon. https://www.aboutamazon.com/news/workplace/amazon-job-interview-questions-tips-bar-raisers
50. Opinion: Jos Visser, engineer. https://josvisser.substack.com/p/candidates-please-prepare
51. Rhodes, Tauber 2011 (a). https://doi.org/10.1037/a0021705
52. Grimaldi, Karpicke 2014. https://doi.org/10.1037/a0033208
53. interviewing.io (sells mock interviews), own data. https://interviewing.io/blog/after-a-lot-more-data-technical-interview-performance-really-is-kind-of-arbitrary
54. interviewing.io, own data. https://interviewing.io/blog/own-interview-performance
55. Cao, Yan, Sana, Carvalho 2025. https://escholarship.org/uc/item/61p4p686
