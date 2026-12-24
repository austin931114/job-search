# Job sources: what was tested, and what each one brings (night of 2026-12-23)

Every number comes from a real request made that night (30 job systems, boards and feeds in tables A and B, and 121 local employers in section D), or from the scan log since 2026-12-17 (12 more sources in table C).

**How to read the counts**

- "Missed" means: not in the scan log, `pipeline.md` or the tracker, at most 45 days old, and it passes all the rules in `tools/job-rules.mjs` after its text was read. The first number is `read` (read it first), the second is `maybe`.
- "Real fits a week" is an estimate. It takes the jobs posted in the last 7 days and the share that a separate reader called Apply or Consider in two blind checks (`filter-measurement.md`). The low end uses the first check (about 1 in 4), the high end the second (65% of `read`, 33% of `maybe`). Neither check held a Greenhouse posting, so Greenhouse uses the rate of the others.
- "Run time" is unattended computer time. All the sources in table A are free and need no login or key.

## A. Sources that bring fitting jobs the system had missed

Ranked by real fits for each hour of run time.

| Source | How to read it | Rules for programs | Missed: read, maybe | Posted in the last 7 days | Real fits a week | Run time a day |
|---|---|---|---|---|---|---|
| Workable, every employer | One file with full texts, renewed every hour: `https://www.workable.com/boards/workable.xml` | Made for job boards; robots.txt allows it | 117, 144 | 17, 37 | 13 to 23 | 35 seconds |
| Venture funds' boards on Consider (11 of 12 answered), and three small boards: NoDesk, Jobspresso, a16z speedrun | career-ops reads Consider boards: `job_boards` in `portals.yml` | No bar found, but Jobspresso closes addresses with a question mark | 16, 10 | 7, 6 | 3 to 7 | 13 seconds |
| Jobs the daily scan itself drops on title or place | `node tools/prescreen.mjs --dropped` | Same sites as the scan | 48, 99 (one day's scan) | 5, 30 | 9 to 13 for one day | 2 minutes |
| Ashby, every employer on the public list | `https://api.ashbyhq.com/posting-api/job-board/<name>` | Documented public API; it has no robots.txt | 157, 208 | 29, 51 | 20 to 36 | 1 to 3 minutes |
| Greenhouse, every employer on the public list | `https://boards-api.greenhouse.io/v1/boards/<name>/jobs` | Documented public API; robots.txt closes only `/embed/` | 206, 310 | 38, 72 | 27 to 49 | 3 to 5 minutes |
| Lever, every employer on the public list | `https://api.lever.co/v0/postings/<name>?mode=json` | Documented public API; robots.txt asks for 1 request a second | 42, 199 | 13, 33 | 11 to 19 | 4 to 7 minutes |
| Local employers' own boards, 121 looked up | See section D | Differs | 2, 3 | 0, 0 | under 1 | by hand, once a week |

`tools/board-sweep.mjs` reads Workable, Ashby, Greenhouse and Lever in one run, side by side. The employer names come from the public list that career-ops already uses (Feashliaa/job-board-aggregator on GitHub).

**What the first full read found**

| System | Names asked | Live boards | Jobs read | Minutes | Refusals |
|---|---|---|---|---|---|
| Greenhouse | 8,091 | 4,900 | 150,426 | 27 | 0 |
| Ashby | 3,161 | 2,293 | 40,489 | 11 | 0 |
| Lever | 4,368 | 1,732 | 51,786 | 16 | 0 |
| Workable | 1 file | all | 172,549 | 0.6 | 0 |

This read sent 5 requests a second to each system. Lever's robots.txt asks for 1 a second, which was noticed only afterward. Both tools now keep to it. The earlier sweeps sent 6 requests at a time without a pause, and on 2026-12-22 Greenhouse refused 7,751 of 8,333.

**A trial of the next day's run** read 1,393 boards that were due and the Workable file, and opened every new posting, in 2 minutes and 42 seconds, with no refusal. With the slower pace for Lever, expect 3 to 10 minutes.

## B. Tested, and not worth building now

| Source | Result |
|---|---|
| Workday, every employer | The public list has 6,785 sites. Of 200 random ones, 180 answered, with 31 jobs that fit by title and place, 28 of them new, from 13 employers. But 18 of the 28 postings sit behind Cloudflare's robot check. Keep adding single employers instead. |
| iCIMS, every employer | The list has 10,108 names. None of 70 random ones has a working address. The same was true on 2026-12-21. |
| Getro fund boards (Revolution, Techstars and others) | Sitemaps with 10,436 jobs. Of 30 random recent ones, 0 fit, and 18 lead to Greenhouse or Ashby, which the sweep covers. The robots.txt of `api.getro.com` forbids programs. |
| Recruitee, Teamtailor, Jobvite, Personio, Breezy, BambooHR | Each answers one plain request for each employer (7, 24, 215, 68, 21 and 4 jobs in the tests). career-ops reads them, but no public list of US employers was found. Add an employer when one turns up. |
| Paycom, Pinpoint, Gem, Comeet | No job data in the plain page, or no answer. |
| Rippling | The list of jobs can be read. The posting pages answer 403. |
| Working Nomads, Startup Jobs, Generalist World | 37, 50 and 15 jobs, 0 new fits |
| Agentic Engineering Jobs, EchoJobs, Torre | Gone or retired |
| dejobs.org | No job data for plain requests |
| `jobs.workable.com` search pages | Allowed, but the file in table A holds the same jobs |

## C. In daily use already: yield since 2026-12-17

Recorded means rows in the scan log. Good means judged Apply or Consider, wherever the link was found.

| Source | Recorded | Added to the pipeline | Good | Applied |
|---|---|---|---|---|
| Greenhouse | 1,601 | 41 | 80 | 53 |
| Ashby | 859 | 86 | 44 | 24 |
| Workday | 1,784 | 75 | 34 | 5 |
| Oracle | 6,074 | 13 | 17 | 7 |
| Lever | 132 | 40 | 13 | 8 |
| BambooHR | 25 | 24 | 9 | 1 |
| NEOGOV (GovernmentJobs) | 144 | 11 | 9 | 3 |
| Workable | 33 | 28 | 7 | 3 |
| JazzHR | 3,901 | 20 | 5 | 1 |
| Built In | 412 | 62 | 3 | 0 |
| Eightfold | 835 | 3 | 1 | 0 |
| Hacker News and YC | 102 | 3 | 1 | 0 |
| SmartRecruiters | 106 | 0 | 1 | 0 |
| Paylocity | 15 | 12 | 1 | 0 |
| Jobicy | 1,095 | 98 | 0 (18 more through the employers' own links on 2026-12-21) | 0 |
| Himalayas, We Work Remotely, Remotive | 3,156 | 4 | 0 | 0 |

Of 326 good jobs so far, the scanner had added 67 by itself. It never saw 201 of them, and it dropped 58 (48 on title, 5 on age, 5 on place).

**Two of these do not allow programs:**

- **GovernmentJobs (NEOGOV):** its terms, dated December 2026, ban robots. Use its email alerts instead.
- **SmartRecruiters:** the robots.txt of its API allows only LinkedIn's program. It brought 1 good job in 106.

## D. Local employers

`local-employers.csv` lists 121 employers around Northern Virginia with the address and the answer of each board: 33 data center owners, builders and suppliers, 26 large local offices, 17 Taiwanese and Chinese hardware firms, 14 staffing firms, 13 schools and universities, 12 government bodies and utilities, 6 hospitals. 36 returned job data to a plain request, and 25 refused.

| Board | Jobs | Fit by title and place | After reading |
|---|---|---|---|
| Virginia Community College System (Northern Virginia Community College) | 584 | 23 by title | Posting pages closed to programs |
| State of Virginia | 794 | 28 by title, about 6 of them in Northern Virginia | No text for programs, none a clear fit by its title |
| George Washington University | 168 | 7 | Posting pages closed to programs, mostly research administration |
| Children's National | 40 | 6 | 1 read, 2 maybe |
| Salas O'Brien | 362 | 5 | 1 read |
| Clune | 24 | 3 | 1 maybe |
| Washington Gas, NOVEC, Zayo | 40 | 6 | Not opened |
| Dominion Energy, JE Dunn, United Bank, Graybar, Carrier, CARFAX, University of Virginia | about 700 | 0 | |

ID.me and Expel are on Greenhouse, so the sweep covers them. The posting pages of George Washington University, the community college and NOVEC are closed to programs, so look at those by hand once a week.

## E. Sites for a person only

`hand-sources.md` has 39 sites and groups with their alerts, terms and robots.txt, the searches to save, and a routine of 10 minutes a day. How many fitting jobs they bring cannot be measured by program. The owner can count them for two weeks.

**Official routes that need a key or an account** (none tested, so none has a number): Dice, ZipRecruiter and Levels.fyi each offer a connection for AI assistants, Himalayas has a free API, and USAJOBS and CareerOneStop have free APIs with a key. Nothing in table A needs one.
