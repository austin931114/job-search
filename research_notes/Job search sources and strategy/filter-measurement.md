# The filter, measured before and after (2026-12-23 and 24)

Two questions: how many good jobs does the filter lose, and how many bad ones does it let through? The rules are in `tools/job-rules.mjs`, in plain words and with all their numbers at the top of the file.

## The test set

- 534 past postings with a decision and a text to read: 219 good (applied, or judged Apply or Consider) and 315 bad (judged no).
- They were split by employer before any rule was written: 60% to set the rules, 40% kept aside. The part kept aside was looked at once, with the rules frozen.
- After that look the rules were repaired, so later numbers on the same postings are not a fair test. Two blind checks on new postings replace them.

## Result on the past decisions

| Filter | Part of the set | Good jobs kept | Bad jobs stopped |
|---|---|---|---|
| Present filter (title words and place) | kept aside | 47 of 99 (47%) | 4 of 67 (6%) |
| Its title words alone | kept aside | 78 of 99 (79%) | |
| **New rules, frozen, first look (fair test)** | **kept aside** | **90 of 99 (91%)** | **51 of 67 (76%)** |
| New rules, the part they were set on | 60% part | 116 of 122 | 226 of 248 |
| New rules after all repairs (not a fair test) | all | 209 of 219 (95%) | 286 of 315 (91%) |

Two cautions:

- The place result of the present filter is a little too harsh here. Some boards send a "remote" mark that the saved decisions do not hold.
- The good jobs in this set are those that somebody found and judged. Jobs that nobody ever saw are not in it.

## Two blind checks on new postings

A second reader (Claude Sonnet) got the full texts and the written criteria, and not the verdicts of the rules. The postings came from Ashby, Lever, Workable and the jobs that the scan had dropped. No employer appears in both checks.

| Verdict of the rules | First check: worth Apply or Consider | Second check, after repairs |
|---|---|---|
| `read` | 5 of 21 | 13 of 20 |
| `maybe` | 5 of 20 | 6 of 18 |
| `skip` | 1 of 21 | 1 of 10 |
| **Share of the jobs that pass which are worth it** | **25%** (95% range 15 to 41%) | **46%** (95% range 32 to 61%) |
| Share of all worthwhile jobs that pass | about 85% | about 80% |

- The shares are weighted by how many jobs of each kind there were, because the samples took the same number from each.
- For comparison: of the 98 new jobs that the scan of 2026-12-23 brought, 14 were worth Apply or Consider (14%). A full evaluation is stricter than this reader, so expect fewer than 46%.
- In the second check the reader exchanged the answers of two neighbours. Its reasons show it. With the two put right, the result is 14 of 20 and 5 of 18, and the 46% becomes 45%.
- After the second check, five small repairs followed (a town that exists in two states, pay by the month, and similar). They did not change what the past decisions show.

## What the present filter gets wrong

**It drops good jobs:**

- 21 of the 99 good titles hold no word on the title list.
- "Remote" with no country, and "United States" with no remote mark, both fail its place rule. Many boards write exactly that. The cause is in `career-ops/providers/_country.mjs`.
- On 2026-12-23 the scan dropped 8,326 rows on title or place. 380 of them pass the new rules on title and place. Their texts were read, and 48 came out as `read` and 99 as `maybe`.

**It lets bad jobs through,** because it never opens the posting. Of 553 jobs that passed it and then failed:

| Why the job failed | Jobs |
|---|---|
| Pay above the range in the settings | 160 |
| More years required than the settings allow | 122 |
| Level (lead, manager of people, level 4 and up) | 115 |
| Place | 49 |
| Repeated posting, or the limit for one employer | 39 |
| Travel | 32 |
| Pay below the range | 15 |
| Everything else | 180 |

(One job can count twice.)

## How the new rules work

**A stop rule ends it.** Each one needs words in the posting. Missing information never stops a job.

- Level: senior, staff, principal, director, lead, level 4 and up, a manager of people. A mixed title such as "Mid/Senior" passes with the note "ask".
- Pay: the middle of the range above $150,000, unless the range starts at $110,000 or less.
- Years: 7 or more required.
- Place: a town outside Northern Virginia, another country, "based in", or an on-site rule in the text.
- Travel above 30%.
- Also: another language required, a posting that is not in English, a field that only shares a word with the target titles, an employer that is not named, commission only, part-time, closed, posted too long ago, the same job twice, or 2 applications to that employer in 30 days.

**Otherwise it gets points.** The title group gives the start (3.7 for the target roles, down to 2.7). Small steps move it: entry level +0.3, 0 to 2 years +0.2, 5 years -0.4, office days in the text -0.8, contract -0.2, coding test -0.1, and so on. 3.5 and up is `read`, 2.8 to 3.4 is `maybe`.

**It says why in one line,** for example:

- `read 3.9: $85K-$135K, 2+ years, remote US`
- `maybe 3.2: pay not posted, 3-5 years, United States, remote not stated`
- `skip: pay: $200K-$255K`

## Missing words in the title list

The daily scan could also get 35 more title words. On the part of the set kept aside, the kept titles rise from 72 to 79 of 94, and the bad titles that pass stay at 101 of 105. The second look at dropped jobs (`--dropped`) finds the same jobs without a change in the settings, so the words are not needed while that step runs.

## What the rules cannot see

- Whether the work itself fits. A posting can pass on title, pay and years, and still ask for a special background (medical billing, one industry's software, mapping). In the second check this was the most common reason for a wrong `read` or `maybe`. A person or a model still has to read those jobs.
- Whether a posting is real. Greenhouse counts 18 to 22% of its postings in a quarter as ghost jobs.
- What an application form asks.

## How to measure it again

The tools write their verdict into the note of each job in `pipeline.md` (`rules read 3.9`). After about 100 new decisions, count how many `read` and `maybe` jobs ended as Apply or Consider. If `maybe` stays under 1 in 5, add only the `read` ones.
