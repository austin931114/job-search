# The filter, measured before and after (2026-12-23 and 24)

Two questions: how many good jobs does the filter lose, and how many bad ones does it let through? The rules are in `tools/job-rules.mjs`, in plain words and with all their numbers at the top of the file.

## Result

| Test | Present filter (title words and place) | New rules |
|---|---|---|
| Past decisions, the part kept aside: good jobs kept, of 99 | 47 (title words alone: 78) | **90** |
| Past decisions, the part kept aside: bad jobs stopped, of 67 | 4 | **51** |
| New postings: good jobs kept | 50% (11 of 27) | **79%** (26 of 27) |
| New postings: bad jobs let through | 28% (20 of 63) | 34% (46 of 63) |
| New postings: right when the rules say `read` | no such mark | **52%** (22 of 42, likely range 38 to 67%) |

The shares for new postings are carried over to the whole list, because the sample took more of the jobs that pass. That is why 26 of 27 becomes 79%: the one lost job stands for many. With 18 stopped jobs in the sample, that share is only a rough number.

## The tests

**1. Past decisions.** 534 postings with a decision and a text: 219 good (applied, or judged Apply or Consider) and 315 bad. They were split by employer before any rule was written, 60% to set the rules and 40% kept aside. The part kept aside was looked at once.

**2. New postings, for setting the points.** A separate reader (a small model, Claude Sonnet) judged 537 new postings by their full text and the written criteria, without seeing what the rules said: 110 on the evening of 12-23, then 390 missed jobs of the last 7 days or without a date, and 37 that the rules had stopped. The points were set on these. In a check on employers left out of the setting, a good job stood above a bad one in 80 of 100 pairs, against 70 with the first points.

**3. New postings, clean test.** With the rules frozen, 90 more postings were drawn from employers that no reader and no rule had seen, 8 days old or older: 42 `read`, 30 `maybe` and 18 stopped. The reader judged them, and the result was looked at once.

| The rules said | Good, first version of the rules | Good, rules now |
|---|---|---|
| `read` | 14 of 29 (44%) | 22 of 42 (52%) |
| `maybe` | 13 of 43 (28%) | 4 of 30 (13%) |
| stopped | 0 of 18 | 1 of 18 (6%) |

- `read` now holds 58% of all good jobs. With the first version it was 37%. So the order is better.
- The first version lost no good job here, and the present one lost 1. 90 postings are too few to say which one is better overall.
- After the clean test, two mistakes with places were repaired ("Anywhere in Latin America" and "EU Remote" had passed as remote US).
- A second set gave the same picture. From the two job systems that were added last, BambooHR and Paylocity, the reader judged the best 90 finds: 24 of 50 `read` jobs were good (48%), and 5 of 40 `maybe` jobs (13%). All 13 jobs that it would apply to were marked `read`.
- That set showed three more mistakes with places, now repaired: "Remote (ANZ)", which is Australia and New Zealand; "Remote" on the board while the posting itself says "Location: Remote (based in Cape Town or Nairobi)"; and "This is not a remote position". On all 717 postings that a reader judged, the repair stops 6 more bad jobs and no good one.
- Two new steps came from the same set: a text that looks for a senior under a title without that word, and a certification that is required. On the 717 postings they touch 17 bad jobs and no good one. No good job of the past decisions changed either.

**4. A cheap reader as the next step.** The same kind of reader judged 61 past postings that had passed the rules and had a full evaluation, without knowing the decision.

| Full evaluation | Reader: apply | consider | skip |
|---|---|---|---|
| Good (3.5 and up), 34 | 20 | 10 | 4 |
| Bad, 27 | 3 | 11 | 13 |

So 20 of the 23 jobs it marked apply were good. `tools/pre-read.mjs` makes this a daily step: one reader, 90 postings, one minute, about 2,000 tokens each.

**Two cautions**

- The good jobs among the past decisions are those that somebody found and judged. Jobs that nobody ever saw are not in it.
- In tests 2 and 3 the reader decides what is good. It is a little stricter than a full evaluation. How often two readers agree was not tested.

## What the present filter gets wrong

**It drops good jobs:**

- 21 of the 99 good titles hold no word on the title list.
- "Remote" with no country, and "United States" with no remote mark, both fail its place rule. Many boards write exactly that. The cause is in `career-ops/providers/_country.mjs`.
- On 2026-12-23 the scan dropped 8,326 rows on title or place. 380 of them pass the new rules on title and place, and 147 still passed after their text was read. Of the 79 newest of those, the reader called 26 good.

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
- Place: a town outside Northern Virginia, another country, a remote job for other states only, "based in", or an on-site rule in the text.
- Travel above 30%.
- Also: another language required, a posting that is not in English, a field that only shares a word with the target titles, an employer that is not named, commission only, unpaid, paid by the task, part-time, no open job behind the posting, closed, posted too long ago, the same job twice, or 2 applications to that employer in 30 days.

**Otherwise it gets points.** The title group gives the start, from 3.7 for software and data work down to 2.7. Then small steps move it:

| Up | Down |
|---|---|
| SQL or Python in the text +0.5 | Regular office days -0.7 |
| Pay in the target range +0.3 | A title from a special field, such as benefits or compliance -0.6 |
| 0 to 2 years required +0.2 | The required years must be in a special field -0.5 |
| | 6 years -0.5, 5 years -0.4 |
| | The title doesn't say senior, but the text looks for one -0.5 |
| | A certification is required, not only welcome -0.5 |
| | Pay that ends below $80,000 -0.4, and never above `maybe` |
| | An office elsewhere is named -0.4 |
| | Sales quota, manager title, level 3, fewer than 4 technical tools named -0.3 each |

3.5 and up is `read`, 2.7 to 3.4 is `maybe`.

**It says why in one line,** for example:

- `read 3.9: $85K-$135K, 2+ years, remote US`
- `maybe 3.2: pay not posted, 3-5 years, United States, remote not stated`
- `skip: pay: $200K-$255K`

## Missing words in the title list

The daily scan could also get 35 more title words. On the part of the set kept aside, the kept titles rise from 72 to 79 of 94, and the bad titles that pass stay at 101 of 105. The second look at dropped jobs (`--dropped`) finds the same jobs without a change in the settings, so the words are not needed while that step runs.

## What the rules cannot see

- Whether the work itself fits. In the clean test, 13 of the 20 wrong `read` marks asked for years in one field or one tool (capital markets, fraud cases, payments, Java), and 6 had a place or time zone that the text gave away only in passing. That is why the cheap reader comes next.
- Whether a posting is real. Greenhouse counts 18 to 22% of its postings in a quarter as ghost jobs.
- What an application form asks.

## How to measure it again

The tools write their verdict into the note of each job in `pipeline.md` (`rules read 3.9`). After about 100 new decisions, count how many `read` and `maybe` jobs ended as Apply or Consider. If `maybe` stays under 1 in 5, add only the `read` ones.
