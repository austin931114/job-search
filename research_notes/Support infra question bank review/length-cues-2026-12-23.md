# The 62 questions with a length cue: what changed (2026-12-23)

In these 62 quiz questions the right option was the longest one, by at least 30 percent, so its length gave the answer away. The list is `research_notes/Learning skills for the study site/03-length-cues-first.md`: 47 questions for the support role and 15 for the solutions role. "Ratio" is the length of the right option divided by the length of the longest wrong one.

**Result.** The ratio was 1.30 to 3.46 before, and is 0.83 to 1.00 now. In none of the 62 is the right option the longest one.

| What changed | Questions |
|---|---|
| The right option is shorter | 57 |
| The right option has other words and the same length | 1 |
| The right option is longer, because the wrong ones got more detail | 2 (chd-15, obs-15) |
| The right option was left alone, and only the wrong ones changed | 2 |
| One or more wrong options changed | 58 (88 options) |
| The reason under a wrong option changed | 7 |
| The explanation changed | 15 |
| The question itself changed | 1 (its-10) |

**How.** First the right option was cut to what makes it right. Where that was not enough, the wrong options got the same kind of detail (a reason, a number or a condition). Facts that left an option went into the explanation if they weren't there already. Every reason under a wrong option was read again after the change.

**Second read.** A second agent, which had not made the changes, read all 62 as they stand on the site. 42 were fine and 20 got a fix. The most common faults were a right option that had lost a needed word, a new cue in the form of the sentence, and a reason that no longer refuted its option. For 29 questions it opened a primary source, and for 6 it ran the code or the numbers. The others hold no fact that wasn't in the question or its explanation before.

**What is left.** In 21 questions length still helps a little: only one wrong option is about as long as the right one, so the choice narrows to two. They are chb-13, chdata-10, chw-05, chw-12, chw-11, its-10, lin-76, lc-infra-05, lc-infra-01, obs-15, scr-32, scr-31, sup-sql-01, dec-17, dec-16, dec-18, design-22, llm-17, py-11, so-45 and sel-16. The clearest is sup-sql-01. The full list of 395 questions with a cue, for all roles, is `answer-length-cues.csv` in the folder of the list. The others on it were not part of this job.

**A side effect to know.** `tools/subject-picks.js` puts a question under a subject by the words of the question and its right option. A shorter right option can lose the word that placed it. For lc-infra-05 and lc-infra-08 the word went back in. lin-76 is no longer under "Disks, mounts and full disks", and lin-81 no longer under "Boot, services and user data": both were there only by a chance word.

## All 62

| File in `site/` | Question | Ratio before | Ratio now | Right option, in characters | Wrong options changed | Also changed |
|---|---|---|---|---|---|---|
| `data/q/chains-base.js` | chb-01 | 2.21 | 0.85 | 86 to 50 | 2 | none |
| `data/q/chains-base.js` | chb-09 | 2.03 | 0.94 | 152 to 85 | 2 | none |
| `data/q/chains-base.js` | chb-13 | 1.48 | 0.94 | 71 to 60 | 1 | none |
| `data/q/chains-base.js` | chb-07 | 1.39 | 0.91 | 104 to 88 | 1 | none |
| `data/q/chains-data.js` | chdata-05 | 3.20 | 0.96 | 157 to 72 | 3 | 1 reason, the explanation |
| `data/q/chains-data.js` | chdata-10 | 2.42 | 0.94 | 157 to 81 | 1 | the explanation |
| `data/q/chains-deploy.js` | chd-13 | 3.02 | 0.97 | 127 to 69 | 2 | none |
| `data/q/chains-deploy.js` | chd-16 | 2.91 | 0.89 | 125 to 77 | 2 | none |
| `data/q/chains-deploy.js` | chd-11 | 2.56 | 1.00 | 128 to 74 | 3 | none |
| `data/q/chains-deploy.js` | chd-03 | 2.38 | 1.00 | 114 to 82 | 3 | none |
| `data/q/chains-deploy.js` | chd-06 | 1.77 | 0.94 | 145 to 93 | 2 | none |
| `data/q/chains-deploy.js` | chd-12 | 1.61 | 0.83 | 82 to 60 | 1 | the explanation |
| `data/q/chains-deploy.js` | chd-15 | 1.56 | 1.00 | 61 to 66 | 2 | none |
| `data/q/chains-deploy.js` | chd-08 | 1.50 | 0.98 | 105 to 85 | 2 | none |
| `data/q/chains-deploy.js` | chd-05 | 1.44 | 1.00 | 111 to 77 | none | none |
| `data/q/chains-web.js` | chw-13 | 1.73 | 0.86 | 97 to 60 | 2 | none |
| `data/q/chains-web.js` | chw-14 | 1.63 | 0.97 | 75 to 66 | 2 | none |
| `data/q/chains-web.js` | chw-05 | 1.39 | 0.94 | 75 to 51 | none | the explanation |
| `data/q/chains-web.js` | chw-12 | 1.37 | 0.95 | 81 to 70 | 1 | none |
| `data/q/chains-web.js` | chw-10 | 1.30 | 0.92 | 82 to 76 | 1 | none |
| `data/q/chains-web.js` | chw-11 | 1.30 | 0.96 | 91 to 67 | 1 | none |
| `data/q/customers.js` | sp-24 | 1.47 | 1.00 | 84 to 67 | 1 | 1 reason |
| `data/q/itsupport.js` | its-27 | 2.59 | 0.88 | 140 to 68 | 2 | 1 reason |
| `data/q/itsupport.js` | its-07 | 2.54 | 0.91 | 61 to 42 | 3 | none |
| `data/q/itsupport.js` | its-21 | 2.00 | 0.97 | 104 to 75 | 2 | none |
| `data/q/itsupport.js` | its-23 | 1.96 | 0.85 | 108 to 58 | 1 | the explanation |
| `data/q/itsupport.js` | its-16 | 1.80 | 0.95 | 117 to 76 | 2 | none |
| `data/q/itsupport.js` | its-29 | 1.78 | 1.00 | 123 to 77 | 2 | none |
| `data/q/itsupport.js` | its-02 | 1.67 | 0.93 | 95 to 53 | none | the explanation |
| `data/q/itsupport.js` | its-10 | 1.56 | 0.95 | 75 to 62 | 1 | the question |
| `data/q/itsupport.js` | its-03 | 1.55 | 0.96 | 90 to 70 | 1 | none |
| `data/q/itsupport.js` | its-19 | 1.45 | 0.99 | 109 to 76 | 1 | none |
| `data/q/linux.js` | lin-81 | 3.46 | 0.89 | 90 to 40 | 3 | the explanation |
| `data/q/linux.js` | lin-70 | 2.13 | 0.92 | 83 to 46 | 1 | none |
| `data/q/linux.js` | lin-76 | 1.64 | 0.95 | 82 to 63 | 1 | none |
| `data/q/linux.js` | lin-75 | 1.33 | 0.91 | 60 to 51 | 1 | none |
| `data/q/livecoding.js` | lc-infra-05 | 2.26 | 0.99 | 122 to 74 | 1 | the explanation |
| `data/q/livecoding.js` | lc-infra-08 | 2.02 | 1.00 | 105 to 66 | 1 | the explanation |
| `data/q/livecoding.js` | lc-infra-01 | 1.37 | 0.99 | 103 to 77 | 1 | none |
| `data/q/networking.js` | net-45 | 1.71 | 0.88 | 87 to 58 | 2 | none |
| `data/q/networking.js` | net-19 | 1.33 | 0.83 | 77 to 62 | 1 | none |
| `data/q/obs.js` | obs-15 | 1.43 | 0.96 | 66 to 69 | 1 | none |
| `data/q/scripts.js` | scr-32 | 1.77 | 0.87 | 126 to 78 | 1 | none |
| `data/q/scripts.js` | scr-39 | 1.48 | 0.93 | 95 to 76 | 2 | none |
| `data/q/scripts.js` | scr-31 | 1.44 | 0.94 | 104 to 83 | 1 | the explanation |
| `data/q/scripts.js` | scr-30 | 1.43 | 0.91 | 96 to 67 | 1 | none |
| `data/q/sql.js` | sup-sql-01 | 2.42 | 0.97 | 63 to 63 | 3 | none |
| `data/q/decomp.js` | dec-17 | 2.30 | 0.97 | 138 to 87 | 1 | the explanation |
| `data/q/decomp.js` | dec-19 | 1.63 | 0.90 | 116 to 77 | 1 | none |
| `data/q/decomp.js` | dec-15 | 1.62 | 0.85 | 68 to 50 | 2 | the explanation |
| `data/q/decomp.js` | dec-16 | 1.58 | 0.99 | 114 to 79 | 1 | none |
| `data/q/decomp.js` | dec-18 | 1.47 | 0.91 | 110 to 79 | 1 | none |
| `data/q/demo.js` | demo-15 | 1.93 | 1.00 | 160 to 96 | 1 | none |
| `data/q/design.js` | design-22 | 2.00 | 1.00 | 2 to 2 | 1 | 3 reasons |
| `data/q/design.js` | design-57 | 1.71 | 0.97 | 123 to 70 | none | the explanation |
| `data/q/design.js` | design-55 | 1.40 | 0.93 | 88 to 69 | 1 | 1 reason |
| `data/q/design.js` | design-56 | 1.33 | 0.99 | 109 to 87 | 1 | the explanation |
| `data/q/llm.js` | llm-17 | 2.00 | 0.95 | 114 to 76 | 1 | none |
| `data/q/python.js` | py-11 | 1.46 | 1.00 | 19 to 19 | 1 | 1 reason |
| `data/q/salesops.js` | so-45 | 1.57 | 0.95 | 83 to 73 | 1 | none |
| `data/q/seloop.js` | sel-16 | 2.77 | 1.00 | 277 to 139 | 1 | the explanation |
| `data/q/seloop.js` | sel-15 | 2.36 | 0.94 | 250 to 208 | 3 | 1 reason |
