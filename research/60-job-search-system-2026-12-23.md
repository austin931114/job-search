# 60. The job search system: sources, filter and strategy (2026-12-23, updated 2026-12-24)

The owner's request: "find ways to improve the job search system, get all possible sources, better matching to my criteria, better apply strategy". Details, links and method are in `research_notes/Job search sources and strategy/`. This adds to `research/21-job-search-improvements-2026-12-22.md` and doesn't repeat it.

## 1. What to change first

1. **Start with the jobs that are already read.** 176 missed jobs were read in full and judged good: 67 to apply to and 109 to consider. 31 of the 67 are at most 7 days old. The daily session has the lists.
2. **Read every public job board.** The scan knows 231 employers. `tools/board-sweep.mjs` reads the boards of all employers on six job systems, the useful ones daily. That takes 2 to 10 minutes, and nobody has to watch it.
3. **Let plain rules read each posting.** `tools/prescreen.mjs` checks level, pay, years, place, travel and special fields, and says in one line why. On new postings it keeps 79% of the good jobs, where the present filter keeps 50%.
4. **Let a cheap reader go next.** `tools/pre-read.mjs` packs 90 postings for one small model, which judges them in a minute. 20 of the 23 jobs it marked "apply" in a test were also good in the full evaluation. So the slow, full evaluations go to the right jobs.
5. **Apply to the newest first, and don't stop over the holidays.** 38 of the 97 applications with a known posting date went to jobs older than 7 days, 23 of them older than 30 days.
6. **Give 5 hours a week to people.** Referred candidates get a first interview far more often than cold applicants (about 40% against 3%, `research/21`).
7. **Count the results once a week** with `node tools/results.mjs`. Without that, nobody can say which source or role works.

## 2. Sources, ranked by new good jobs for each hour of upkeep

All are free, need no login and don't bar programs. "Good jobs" were read in full and judged worth an Apply or Consider. The system had missed every one of them.

| Source | Good jobs posted in the last 7 days | Missed jobs that pass the rules: `read`, `maybe` | Run time a day |
|---|---|---|---|
| Jobs that the daily scan drops on title or place | 14, from one scan | 53, 70 | 2 minutes |
| Workable, one public file of all its jobs | 20 | 79, 65 | 35 seconds |
| Venture funds' boards, small remote boards | 4 | 11, 14 | 13 seconds |
| Ashby, all employers | 18 | 135, 185 | 1 to 3 minutes |
| Greenhouse, all employers | 27 | 177, 255 | 3 to 5 minutes |
| Lever, all employers | 6 | 42, 88 | 4 to 7 minutes |
| Paylocity and BambooHR, all employers (new) | 8, of the best 46 that were read | 44, 213 | 6 minutes |

- **In all, 97 good jobs in 7 days, 32 of them worth applying to.** About 1,440 missed jobs pass the rules, and by the tests in section 3 about 1 in 4 of them is good.
- **Not worth building:** a sweep of all Workday employers (18 of 28 new jobs sit behind a robot check), iCIMS (no working addresses), the Getro fund boards (0 of 30 fit).
- **121 local employers:** 36 answer a program, and only 5 of their jobs pass. Look at NOVEC, Northern Virginia Community College and George Washington University by hand once a week.
- **LinkedIn, Indeed, GovernmentJobs and Dice** forbid programs. `hand-sources.md` has the searches to save and a routine of 10 minutes a day.

## 3. The filter, measured

| | Present filter | New rules |
|---|---|---|
| Past decisions kept aside: good jobs kept, of 99 | 47 | **90** |
| Past decisions kept aside: bad jobs stopped, of 67 | 4 | **51** |
| 90 new postings: good jobs kept | 50% | **79%** |
| 90 new postings: bad jobs let through | 28% | 34% |
| 90 new postings: right when it says `read` first | no such mark | **52%** (likely range 38 to 67%) |

The 90 came from employers that the rules had never seen, and a separate reader judged them. A second set of 90, the best finds of the two newest systems, gave 48% for `read`. About 1 in 5 good jobs is still lost, and the rules cannot tell if the work itself fits. That is why the cheap reader comes next.

## 4. What the owner's own results say

126 applications went to 112 employers from December 15 to 23. So far they brought 1 assessment and 1 interview. **That is too early and too small to compare anything:** none of the 126 is 14 days old, and the usual wait for a first interview is about 6 days. The first count that means something is on January 6. All had a tailored CV, so tailoring can't be tested either.

**What outside evidence supports:**

| Question | Answer | How strong |
|---|---|---|
| Speed | Later applicants to the same job got over 65% fewer interviews. 56% of applications arrive within 4 days. | One study (2019 data, other kinds of jobs) and one large dataset (2017) |
| Holidays | 3.6% of December applications reached an interview, 3.5% in the whole year, 2.7% in January. 12% fewer people applied in December. On Tuesdays 3.9%, on weekends 2.5%. | Large dataset from a seller (2025), not proof of cause |
| Tailoring | Tailored CVs got 4.2% interviews against 2.1%. A summary with a dollar figure got 7.0% against 4.8%. | Large dataset from a seller, not proof of cause |
| Cover letter | A tailored one got 53% more callbacks than none | One experiment by a seller, 2019 to 2020 |
| Ghost jobs | 18 to 22% of Greenhouse postings in a quarter | Greenhouse's own data |
| Follow-ups, messages to hiring managers, staffing firms, meetups | Nobody has usable numbers on interviews | Opinion only |

**Mass applications:** Ashby and Greenhouse flag a shared device, internet address, email or phone, and a person then looks. So submit by hand, from home, with one email and phone, without a VPN or an auto-apply tool. Google takes 3 applications in 30 days, and the same job again only after 90 days.

## 5. The plan

**An open assessment or interview comes before all of this.** At about 3% each, one costs 33 cold applications.

**The next two weeks**

| Days | What |
|---|---|
| Thu, Dec 24 | 10 applications from the top of the list. 30 minutes: write down 20 people you worked or studied with. |
| Fri, Dec 25 and Fri, Jan 1 | Free |
| Mon, Dec 28 to Thu, Dec 31 | 10 applications a day, one of them with an hour of work. Fewer people apply now. |
| Weekends | Interview practice, and the letters for the one-hour jobs. Send them on Monday. |
| From Mon, Jan 4 | The full week below. The first messages go out then, when people are back at work. |
| Wed, Jan 6 | First count: `node tools/results.mjs` |

**A normal week**

| Hours | What |
|---|---|
| 5 | **Five-minute applications,** newest first, about 10 a day |
| 5 | **One-hour applications,** 1 a day |
| 2 | **People you know:** 5 messages a week, from the list of 20 names (messages 1 and 2) |
| 1 | **The recruiter or hiring manager** of your one-hour jobs (message 3) |
| 1 | **Staffing firms:** their live local postings only (message 5) |
| 1 | **One local group,** the same one every time, or the career center |
| 1 | **Sites by hand,** 10 minutes a day |
| ½ | **The weekly count** |

That is 16½ hours. Interview practice gets the rest. The split of the people hours is judgment, because no study compares them.

**An hour, if all three are true:**

1. The score is 4.0 or more, or it is 3.5 or more and the job is close to home.
2. It was posted in the last 7 days.
3. There is a person to write to, or a letter field and something specific to say.

Spend it on a summary line with a real number, 3 bullets, a short letter and one message.

**Five minutes** for every other job at 3.5 and up: the CV of its role family, the standard answers, and no letter unless the form requires one. **Last:** jobs older than 30 days, and only if the employer's own page still shows them.

A new posting never waits for a better weekday. The rules in force stay: no daily cap, at most 2 applications to one employer in 30 days, and every batch needs the owner's yes. `message-templates.md` has 8 short messages for the owner to send.

## 6. What only the owner can do

1. **Say yes or no** to three changes: the daily run gets the new steps; 11 venture fund boards join the settings; GovernmentJobs and SmartRecruiters leave the scanner, because their rules bar programs. GovernmentJobs brought 9 good jobs, so use its email alerts instead. SmartRecruiters brought 1.
2. **Once, about an hour:** save the alerts listed in `hand-sources.md`, and write the list of 20 people.
3. **Every week:** send the messages, and tell the assistant who replied.

Nothing here needs a paid account or a key. Dice, ZipRecruiter, USAJOBS and CareerOneStop offer official access with an account or a key. It was not tested, so its benefit is unknown.

## 7. Limits

- A small model decided what is a good job here. How often two such readers agree was not tested.
- Workable refuses its file until late on December 24, after several downloads in one night. 99 of its jobs were not read again.
- All tools were tried on copies of the pipeline files. The daily session has to run them for real.
