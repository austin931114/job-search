# Short answers, key points and reasons in five interview guides (2026-12-23)

The guides are support, incident, linux, db and devops: 202 topics. Each topic now has everything that a quick review and a deep dive show. The format is the one that all guides on the site share.

| Part | What it holds | State |
|---|---|---|
| `short` | An answer to the topic's question that you can say out loud in about 30 seconds: at most 4 sentences and 75 words | All 202 |
| `points` | 3 to 5 things that a good answer says | All 202 |
| `why` | Why it is asked: the tag, then the evidence for it (reports, postings or an employer's own page) | All 202 |
| `next` | Follow-up questions with an answer of at most 75 words | All 202 |
| `breaks` | What goes wrong | All 202 |
| How it works | At least one of these: a table, commands with real output, an example, or a longer text (`deep`) | All 202 |

## How they were checked

The writer worked only from the topic's own text, which had been checked before. A second agent then compared every short answer and every list of points with that text, and every new `why` with the notes behind it. "Fixed" means that a word, a number or a sentence changed. "Replaced" means that the checker wrote it again.

| Guide | Topics | Short answers: kept, fixed, replaced | Points: kept, fixed, replaced | Reasons checked: kept, fixed, replaced |
|---|---|---|---|---|
| devops | 63 | 49, 14, 0 | 57, 6, 0 | 30, 9, 1 |
| db | 39 | 36, 3, 0 | 36, 3, 0 | 27, 7, 1 |
| support | 36 | 33, 2, 1 | 33, 3, 0 | 14, 12, 4 |
| incident | 20 | 11, 7, 2 | 15, 4, 1 | 8, 11, 0 |
| linux | 44 | 37, 7, 0 | 40, 4, 0 | 21, 21, 2 |
| **All** | **202** | **166, 33, 3** | **181, 20, 1** | **100, 60, 8** |

The most common fault in a reason was a claim that was a little stronger than its evidence, for example "most candidates" where the note counts 6 of 15.

Afterwards, 31 topics lost a sentence that stood both in the explanation and in the reason under it. The fact stays in one of the two places. That step had one reader, not two.

## Tags that went up to More important

The rule is the owner's: where the evidence is thin, a topic that the job posting names is More important. A tool counts when two saved postings name it, or when one requires it.

| Guide | Topics |
|---|---|
| devops | `git`, `helm`, `gitops`, `gha`, `ansible`, `rbac`, `ingress`, `drain`, `drift` |
| db | `failover`, `nosql` |
| support | `r-code`, `y-product`, `t-count`, `u-hand`, `t-proof`, `u-call` |
| incident | `pre-docs` |
| linux | `links`, `history`, `script`, `tcpdump`, `image` |

Kept as Less important after a look at the postings: devops `windows` (PowerShell is named by 5 of 35, mostly as one of several languages), db `deadlock` and `keys` (only one AWS posting, for analytics, prefers them), linux `firewall`, support `r-learn`, and incident `res-quota`. The counts are in [depth-certs-and-postings.md](../Support%20infra%20question%20bank/depth-certs-and-postings.md).

## Thin evidence to know about

- devops `dfail`, `pull` and `failed`, db `corrupt` and `blocking`, and incident `res-area`, `res-protect` and `pre-game` have few reports or none. Each of their reasons says what the tag rests on: the AWS posting, how often postings name troubleshooting in general, or our own judgment.
- support `y-ai` and `a-role` are frames to fill in. They claim nothing about the owner.
- `research/22-database-troubleshooting-2026-12-22.md` may miscount the roles that name SQL (12 or 13 of 25). This was not settled.
