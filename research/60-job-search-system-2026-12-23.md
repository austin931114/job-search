# 60. The job search system: sources, filter and strategy (2026-12-23)

The owner's request: "find ways to improve the job search system, get all possible sources, better matching to my criteria, better apply strategy". Details, links and method are in `research_notes/Job search sources and strategy/`. This adds to `research/21-job-search-improvements-2026-12-22.md` and doesn't repeat it.

## 1. What to change first

1. **Read every public job board, the useful ones daily.** The scan knows 231 employers. The new `tools/board-sweep.mjs` reads all 8,925 live boards on Greenhouse, Ashby and Lever once a week, the ones with fitting jobs every day, and Workable's public file of all its jobs. A daily run takes 3 to 10 minutes and nobody has to watch it. The first full read found 1,383 jobs that pass the rules and that the system had missed.
2. **Let plain rules read each posting first.** The new `tools/prescreen.mjs` opens every new posting, checks level, pay, years, place and travel, and says in one line why. It keeps 91% of the good jobs, where the present filter keeps 47%. It stops 76% of the bad ones, where the present filter stops 6%.
3. **Apply to the newest postings first.** 45 of the 101 applications with a known posting date went to jobs older than 7 days, 27 of them older than 30 days.
4. **Give 5 hours a week to people.** Referred candidates get a first interview far more often than cold applicants (about 40% against 3%, `research/21`).
5. **Count the results once a week.** Without that, nobody can say which source or role works.

## 2. Sources, ranked by new fitting jobs for each hour of upkeep

None of the six costs money, needs a login or bars programs. "Missed" means it passes the new rules and was in no record. "Real fits" is an estimate from two blind checks (section 3).

| Source | Missed jobs that pass | Posted in the last 7 days | Real fits a week | Run time a day |
|---|---|---|---|---|
| Workable's public file | 261 | 54 | 13 to 23 | 35 seconds |
| Venture funds' boards, small remote boards | 26 | 13 | 3 to 7 | 13 seconds |
| Jobs the daily scan drops on title or place | 147 in one day | 35 | 9 to 13 for one day | 2 minutes |
| Ashby, all employers | 365 | 80 | 20 to 36 | 1 to 3 minutes |
| Greenhouse, all employers | 516 | 110 | 27 to 49 | 3 to 5 minutes |
| Lever, all employers | 241 | 46 | 11 to 19 | 4 to 7 minutes |

- **In all: 1,568 missed jobs pass, 593 marked "read first" and 975 "maybe".** About 390 to 710 of them should be worth an Apply or Consider.
- **Not worth building:** a sweep of all Workday employers (18 of 28 new jobs sit behind a robot check), iCIMS (no working addresses), the Getro fund boards (0 of 30 fit).
- **121 local employers:** 36 answer a program, and only 5 of their jobs pass. NOVEC, Northern Virginia Community College and George Washington University need a look by hand once a week.
- **LinkedIn, Indeed, GovernmentJobs and Dice** forbid programs. `hand-sources.md` has the searches to save and a routine of 10 minutes a day.

## 3. The filter, measured

The past decisions were split by employer. The rules were set on one part and measured once on the other.

| | Present filter | New rules |
|---|---|---|
| Good jobs kept, of 99 | 47 (its title words alone: 78) | **90** |
| Bad jobs stopped, of 67 | 4 | **51** |

**On new postings,** a second reader who did not see the verdicts judged 110 of them. Of the jobs that pass, 25% were worth an Apply or Consider in the first check. After repairs it was 46% in the second (likely range 32 to 61%). For the scan of 2026-12-23 it was 14%. About 1 in 5 good jobs is still lost.

The rules cannot tell if the work itself fits, so somebody still reads what passes.

## 4. What the owner's own results say

126 applications went to 112 employers from December 15 to 23. So far they brought 1 assessment and 1 interview. **That is too early and too small to compare anything:** 89 of the 126 are at most 3 days old, and the usual wait for a first interview is about 6 days. All had a tailored CV, so tailoring can't be tested either. Look again when 150 applications are 4 weeks old, around January 20.

**What outside evidence supports:**

| Question | Answer | How strong |
|---|---|---|
| Speed | Later applicants to the same job got over 65% fewer interviews. 56% of applications arrive within 4 days. | One study (2019 data, other kinds of jobs) and one large dataset (2017) |
| Tailoring | Tailored CVs got 4.2% interviews against 2.1%. A summary with a dollar figure got 7.0% against 4.8%. | Large dataset from a seller, not proof of cause |
| Cover letter | A tailored one got 53% more callbacks than none | One experiment by a seller, 2019 to 2020 |
| Ghost jobs | 18 to 22% of Greenhouse postings in a quarter | Greenhouse's own data |
| Follow-ups, messages to hiring managers, staffing firms, meetups | Nobody has usable numbers on interviews | Opinion only |

**Mass applications:** Ashby and Greenhouse flag a shared device, internet address, email or phone, and a person then looks. So submit by hand, from home, with one email and phone, without a VPN or an auto-apply tool. Google takes 3 applications in 30 days, and the same job again only after 90 days.

## 5. The weekly plan

| Hours | What |
|---|---|
| 5 | **Five-minute applications,** newest first, about 10 a day |
| 5 | **One-hour applications,** 1 a day |
| 2 | **People you know:** 5 messages a week, from a list of 20 names (messages 1 and 2) |
| 1 | **The recruiter or hiring manager** of your one-hour jobs (message 3) |
| 1 | **Staffing firms:** their live local postings only (message 5) |
| 1 | **One local group,** the same one every time, or the career center |
| 1 | **Sites by hand,** 10 minutes a day |
| ½ | **The weekly count:** replies and interviews by source, posting age and kind of message |

That is 16½ hours. Interview practice gets the rest of the week: at about 3% each, one interview costs 33 cold applications. The split of the people hours is judgment, because no study compares them.

**An hour, if all three are true:**

1. The score is 4.0 or more, or it is 3.5 or more and the job is close to home.
2. It was posted in the last 7 days.
3. There is a person to write to, or a letter field and something specific to say.

Spend it on a summary line with a real number, 3 bullets, a short letter and one message.

**Five minutes** for every other job at 3.5 and up: the CV of its role family, the standard answers, and no letter unless the form requires one.

**Last:** jobs older than 30 days, and only if the employer's own page still shows them.

The rules in force stay: no daily cap, at most 2 applications to one employer in 30 days, and every batch needs the owner's yes. `message-templates.md` has 8 short messages for the owner to send.

## 6. What only the owner can do

1. **Say yes or no** to three changes:
   - The daily run gets `board-sweep.mjs` and `prescreen.mjs`, and applies newest first.
   - 11 venture fund boards join the settings.
   - GovernmentJobs and SmartRecruiters leave the scanner, because their rules bar programs. GovernmentJobs brought 9 good jobs, so use its email alerts instead. SmartRecruiters brought 1.
2. **Once, about an hour:** save the alerts listed in `hand-sources.md`, and write down 20 people you worked or studied with.
3. **Every week:** send the messages, and tell the assistant who replied.

Nothing here needs a paid account or a key. Dice, ZipRecruiter, USAJOBS and CareerOneStop offer official access with an account or a key. It was not tested, so its benefit is unknown.

## 7. Limits

- The estimates rest on 110 judged postings, and none of them came from Greenhouse.
- The first read of Lever went 5 times faster than its robots.txt asks. Nothing was refused, and both tools now keep to 1 request a second.
- Both tools were tried on copies of the pipeline files. The daily session has to run them for real.
