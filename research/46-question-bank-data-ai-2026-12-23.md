# 46. Data, analytics and AI question bank: the site now answers 586 of 594 reported questions at the depth asked, up from 224, 2026-12-23

## 1. The short version

668 interview questions reported from 2024 to 2026 were collected for the data, analytics and AI job family, and 594 of them were matched to the study site and scored. The family covers data analyst, senior data analyst, BI analyst, analytics engineer, data engineer (Snowflake included), statistical and data specialist, technology product analyst, AI business analyst, the applied, associate, growth, agentic and enterprise enablement AI engineer titles, and software engineer II or L2. **Before this work the site had 224 Covered, 307 Shallow and 63 Missing. After it, the site has 586 Covered, 8 Shallow and 0 Missing.** The other 74 rows only describe a round, list an employer's topics, carry no date, or come from outside the US, so they were not scored.

**To study, you don't need this note. Open [the start page](../site/index.html)** and choose the job and the round. The ranked lists are in [Study these first](#8-study-these-first).

How the scores work ([counts][counts] and the six coverage files):
- **Covered**: the site answers the question at the depth asked, meaning the opening question plus the follow-ups the reports show. Where a report gives no follow-ups, the usual chain for that topic in the bank was used.
- **Shallow**: the topic is on the site, but not the twist the report names, or not its follow-ups.
- **Missing**: nothing on the site answers it.
- **Lab only**: a research-level question asked by a model lab or an LLM core team, such as the math of LoRA or speculative decoding. These rows are scored, but they matter only for applications to those teams.

Site items are written `guide#topic`. For example, `coding#fanout` is the topic `fanout` in [the SQL and Python rounds guide](../site/interview.html?guide=coding). Drills are `guide#pN`. Ids such as `dai-bi-05` are quiz questions and `ana-m07` is an exercise.

**What interviews ask, in short.** Business and profit cases lead (44 rows, almost all Capital One). Next come AI-assisted coding rounds (39 rows, 32 of them for software engineer titles), Power BI, Tableau and dashboards (35), SQL joins and row counts (33) and metric questions (33). SQL is the one skill nearly every data posting names: 9 of 13 analyst postings and every BI and data engineer posting. Agents, RAG, evals and LLM system design hold 28, 27, 26 and 27 rows, nearly all for AI engineer titles. Algorithm puzzles (24 rows) are a software engineer topic. Only 7 of 44 saved postings print their interview steps, and none prints a LeetCode step.

**How sure this is.** About half the rows (338 of 668) come from prep vendor pages that say a question was asked. 196 are candidate reports read in full, 107 were seen only as a search snippet, and 27 are employer or official pages. 405 rows are from 2026. No question-level report was found for 6 of the 14 target titles: associate AI engineer, AI growth engineer, enterprise AI enablement engineer, AI business analyst, technology product analyst, and the county statistical and data specialist. Their study lists borrow from the nearest roles.

**What this changes from [research/37][r37].** That check worked from the top down: it tested about 1,500 claims in the existing data and AI material and set tags by counted evidence. Its first 10 topics were SQL, practical code on messy data, your own project, business cases, data modeling, numbers that disagree, statistics, agents, evals and RAG. This check worked from the bottom up, counting what interviews asked, and it changes 3 things:
1. **AI-assisted coding is the second most asked topic** (39 rows). research/37 listed reading and repairing code only as a runner-up.
2. **Business cases outrank SQL by rows**, because Capital One reports dominate: Capital One is 48 of 128 rows in the statistics bank and 26 in the BI bank.
3. **Depth was the gap, not the topic list.** Most of the 307 Shallow rows named topics the site had, but not the follow-ups. The four new guides answer each topic with a model answer and a chain of 2 to 4 follow-ups (2 to 5 since the review of 2026-12-23, in [section 11](#11-review-2026-12-23)).

## 2. Question counts

**668 rows, 594 scored.** Each row is a reported question, paraphrased, with its source, date, role and round. The rows sit in 6 banks, listed in [Sources](#10-sources).

Rows by source and role group ([counts][counts]). The role group is set by a script from the role each report names, so a few rows may sit in a neighboring group.

| Source | DE | AI/ML | DA | SWE | DS | BI | Mixed | BA | Product | AE | Stat | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| PracHub | 23 | 56 | 16 | 59 | 53 | 3 | 1 | 8 | 11 | 5 | 0 | 235 |
| aced.io | 17 | 44 | 4 | 5 | 2 | 0 | 22 | 1 | 13 | 0 | 1 | 109 |
| Glassdoor | 14 | 5 | 36 | 3 | 6 | 3 | 9 | 14 | 0 | 1 | 3 | 94 |
| MeetAssist | 0 | 0 | 27 | 0 | 0 | 34 | 9 | 22 | 0 | 0 | 0 | 92 |
| No link (vendor list or search summary) | 33 | 0 | 1 | 0 | 0 | 9 | 0 | 0 | 2 | 1 | 0 | 46 |
| DataDriven | 30 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 30 |
| Employer or government page | 1 | 7 | 2 | 0 | 0 | 1 | 8 | 3 | 0 | 0 | 1 | 23 |
| LeetCode Discuss | 6 | 3 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 10 |
| Interview Query | 6 | 0 | 2 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 9 |
| Other (blogs, Medium, forums) | 1 | 3 | 0 | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 8 |
| Blind | 0 | 0 | 2 | 0 | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 7 |
| Hello Interview | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| Reddit | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 |
| **Total** | **131** | **118** | **90** | **72** | **64** | **54** | **51** | **48** | **26** | **9** | **5** | **668** |

The column names:
- **DE**: data engineer.
- **AI/ML**: AI and ML engineer.
- **DA**: data analyst, senior data analyst included.
- **SWE**: software engineer.
- **DS**: data scientist. These rows matter for the statistics and case rounds, and many are Capital One.
- **BI**: BI analyst or developer.
- **Mixed**: no role stated, prep pages that pool several roles, and AI product manager pages.
- **BA**: business analyst.
- **Product**: product, technology and AI product roles.
- **AE**: analytics engineer.
- **Stat**: statistical and data specialist. 3 of the 5 rows are Census Bureau mathematical statistician reports.

Rows by bank and role group:

| Bank | DE | AI/ML | DA | SWE | DS | BI | Mixed | BA | Product | AE | Stat | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SQL | 55 | 0 | 11 | 0 | 0 | 14 | 1 | 1 | 3 | 2 | 0 | 87 |
| Python and coding | 10 | 21 | 2 | 61 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 100 |
| Statistics and cases | 0 | 0 | 16 | 0 | 63 | 0 | 22 | 9 | 14 | 0 | 4 | 128 |
| Data engineering | 66 | 0 | 1 | 3 | 0 | 2 | 1 | 0 | 0 | 1 | 0 | 74 |
| AI and LLM | 0 | 97 | 0 | 8 | 1 | 0 | 4 | 0 | 9 | 0 | 0 | 119 |
| BI, business analyst and employers | 0 | 0 | 60 | 0 | 0 | 38 | 23 | 38 | 0 | 0 | 1 | 160 |

- **By year:** 2024: 32 rows; 2025: 184; 2026: 405; no date: 42. 5 older rows (2011: 1, 2021: 3, 2023: 1) were kept as context.
- **By how each row was read:** 338 from a prep vendor page that says it was asked, 196 from a candidate report read directly, **107 seen only as a search snippet**, and 27 from an employer or official page.
- **Analytics engineer has only 9 rows.** The analytics engineer evidence from the earlier round-level research is in [research/32][r32].

## 3. Covered, Shallow and Missing, before and after

**Overall: 224 Covered, 307 Shallow, 63 Missing before; 586 Covered, 8 Shallow, 0 Missing after.** C/S/M in the tables below means Covered, Shallow, Missing.

The fill ran in passes. "After the first fill" is the count in section 5 of each coverage file, taken after the four new guides were first built. Later passes then closed most of what was left, and a review on 2026-12-23 closed the last 3 BI rows (BI-102, BI-107, BI-140).

| Bank | Scored | Before C/S/M | After the first fill C/S/M | Final C/S/M | Coverage file |
|---|---|---|---|---|---|
| SQL | 86 | 52/31/3 | 79/7/0 | 86/0/0 | [coverage-sql][c-sql] |
| Python and coding | 93 | 19/62/12 | 53/40/0 | 93/0/0 | [coverage-python-coding][c-py] |
| Statistics and cases | 125 | 31/81/13 | 108/17/0 | 125/0/0 | [coverage-stats-cases][c-st] |
| Data engineering | 71 | 21/50/0 | 64/7/0 | 71/0/0 | [coverage-data-engineering][c-de] |
| AI and LLM | 114 | 51/37/26 | 91/21/2 | 106/8/0 | [coverage-ai-llm][c-ai] |
| BI, business analyst and employers | 105 | 50/46/9 | 65/37/3 | 105/0/0 | [coverage-bi-ba][c-bi] |
| **All** | **594** | **224/307/63** | **460/129/5** | **586/8/0** | |

What each bank lacked before, and what closed it. The topic counts come from the topic ranking in [counts][counts].
- **Python and coding was the thinnest bank: 19 of 93 Covered.** The site had algorithm patterns, but few practical builds (9 of 29 scored rows Covered before), no class design (0 of 14) and only 2 of 24 algorithm rows at the depth asked. Two more passes took it from 53 to 82, then to 91 Covered, and a review on 2026-12-23 closed the last 2 (PY-002, PY-079).
- **Statistics and cases: 31 of 125 Covered.** The site taught break-even and payback, but not the case variants Capital One asks most. Of the 47 scored Capital One rows, only 6 were Covered before; all 47 are Covered now. A second pass took the bank to 123 Covered, and the two chart exercises (`ana-m07`, `ana-m08`) closed the last 2.
- **AI and LLM had the most Missing rows: 26.** LLM basics had 2 of 19 scored rows Covered and LLM system design 6 of 26. 13 of the 114 scored rows are lab only. Leave those out and the AI bank is 101 of 101 Covered. The 8 Shallow rows that remain are all lab only.
- **Data engineering had no Missing rows but 50 Shallow.** The site named the topics, but not the chains: keys and cardinality, partitioning past 1 TB, type 2 history. Data models had 5 of 23 rows Covered before.
- **BI, business analyst and employers: 50 of 105 Covered.** Excel had 2 of 11 scored rows Covered, and requirements and Agile 7 of 21. 55 of its 160 rows are not scored: 35 have no date, 12 describe an employer's round format and 8 describe a government panel.
- **SQL was the strongest bank: 52 of 86 Covered.** The gaps were follow-ups, such as predicting the row count when a join key repeats, which the new `coding` topics answer.

## 4. The 15 most asked topics

A row can count under several topics, so the row counts add up to more than 594. The order is the topic ranking in [counts][counts]. **Status** is Covered when every scored row is Covered; otherwise it names the Shallow rows.

| # | Topic | Rows | Covered before | Covered now | Shallow | Not scored | Status |
|---|---|---|---|---|---|---|---|
| 1 | Business and profit cases | 44 | 6 | 33 | 0 | 11 | Covered |
| 2 | AI-assisted coding rounds | 39 | 10 | 37 | 0 | 2 | Covered |
| 3 | Power BI, Tableau and dashboards | 35 | 13 | 31 | 0 | 4 | Covered |
| 4 | SQL joins, NULLs, fan-out and dedup | 33 | 23 | 32 | 0 | 1 | Covered |
| 5 | Metrics: define, diagnose a drop, product cases | 33 | 15 | 29 | 0 | 4 | Covered |
| 6 | Practical builds (small service, API client, in-memory store, parser) | 30 | 9 | 29 | 0 | 1 | Covered |
| 7 | Agent design and agent failures | 28 | 16 | 26 | 0 | 2 | Covered |
| 8 | SQL totals by group (GROUP BY, HAVING, ratios, share of total) | 27 | 20 | 27 | 0 | 0 | Covered |
| 9 | RAG design, chunking and debugging | 27 | 16 | 26 | 1 | 0 | AI-051 open (lab only) |
| 10 | Data pipeline and system design | 27 | 10 | 26 | 0 | 1 | Covered |
| 11 | LLM system design, cost and latency | 27 | 6 | 21 | 5 | 1 | 5 lab-only rows open |
| 12 | Statistics: probability, regression, distributions | 26 | 4 | 24 | 0 | 2 | Covered |
| 13 | A/B test design and pitfalls | 26 | 9 | 26 | 0 | 0 | Covered |
| 14 | LLM evals, judges, hallucination and guardrails | 26 | 14 | 25 | 0 | 1 | Covered |
| 15 | Algorithms: graphs, heaps, two pointers, recursion | 24 | 2 | 24 | 0 | 0 | Covered |

**1. Business and profit cases.** Covered: all 33 scored rows. 9 of the 11 unscored rows are Capital One case reports with no date; the other 2 describe a round, not a question: a Capital One Power Day with four cases (ST-113) and a case from a Prosper hiring manager (ST-128). Before, only 6 were Covered.
- **Where:** [the statistics, tests and cases guide](../site/interview.html?guide=analytics): `analytics#c-breakeven` (break-even and profit, with the numbers read aloud), `c-cannibal`, `c-return`, `c-capacity`, `c-deals`, `c-ev`, `c-income`, `c-card`, `rd-capone`, `rd-takehome`; drills `p19`, `p23`, `p57` to `p61` and `p64` (the cost and benefit of fixing a fee bug, ST-117, added in the review of 2026-12-23); and the exercise `ana-m08` (a weighted average and a mix shift).
- **Follow-ups:** work out the profit or break-even, then say how sensitive it is to the inputs, then name the risks and levers, then go or no-go, sometimes with a test ([stats-cases][b-st]). Break-even means the volume at which revenue just covers costs.

**2. AI-assisted coding rounds.** You code with an AI tool, then explain and check what it wrote. Covered: all 37 scored rows. The last one open was PY-079: a maze with keys and doors plus a suffix problem, with AI allowed. `coding#bfs` and drill `p41` cover the maze, and drill `p88`, added in the review of 2026-12-23, covers the suffix part with a backward trie. The title is senior level, which the owner skips, so `p88` is Less important.
- **Where:** `coding#airound` (a timed round with an AI assistant allowed), `aitasks`, `debugrepo`, `review`, `stages`, `service`, `apibuild`, `classes`; drills `p67` to `p70` and `p73` to `p75`.
- **Follow-ups:** how did you check the AI's code, then a new requirement or operator, then add tests and explain each change ([python-coding][b-py]). 32 of the 36 rows with this tag in the Python bank name a software engineer title, 2 are AI engineer rows, and 2 are rounds open to several engineering roles (Canva, AngelList).

**3. Power BI, Tableau and dashboards.** Covered: all 31 scored rows. A review on 2026-12-23 closed the last two:
- **BI-102:** the follow-up "a Tableau visual that Power BI lacks" is answered in `bi#tableau`: the box plot, which Power BI has only as a custom visual. The migration itself is covered by `dai-bi-15` and `bi#service`.
- **BI-140:** `dai-ex-14` flags anomalies with a variance column and a conditional formatting rule against a stated limit. `dai-ex-11` and `bi#dashboard` cover the rest of that build.
- **Where:** [the BI guide](../site/interview.html?guide=bi): `bi#powerbi`, `bi#service`, `bi#tableau`, `bi#dashboard`, each with new follow-ups; the quiz items `dai-bi-01` to `dai-bi-16`, `dai-ex-11`, `dai-ex-12` and `dai-ex-14`; `analytics#ba-leaders`; `dataeng#bridge`.
- **Follow-ups:** the Power BI data model, then DAX filter context. DAX is Power BI's formula language, and filter context is the set of filters a measure is computed under. Tableau rows ask about moving reports to Power BI. Dashboard rows ask what leaders need on one screen ([bi-ba-employers][b-bi]).

**4. SQL joins, NULLs, fan-out and dedup.** Covered: all 32 scored rows. Fan-out is a join that multiplies rows because a key repeats; dedup means keeping one row per key.
- **Where:** `coding#fanout` (row counts with repeated keys, NULL keys and a change of grain), `latest`, `reconcile`, `selfjoin`, `debug`; drills `p1`, `p2`, `p6`.
- **Follow-ups:** predict the row count when keys repeat or are NULL, then move a filter from WHERE into ON and say what changes, then find why a multi-join lost rows, then rewrite with EXISTS. For dedup, number the rows with ROW_NUMBER before a FULL OUTER JOIN ([sql][b-sql]).

**5. Metrics: define, diagnose a drop, product cases.** Covered: all 29 scored rows.
- **Where:** `analytics#pr-drop` (diagnosing a metric drop), `pr-success`, `pr-case`, `pr-north`, `ab-network`; `dataeng#method`.
- **Follow-ups:** a North Star metric (the one number that tracks the value users get), then how to define success, then guardrail metrics that must not get worse, then defend a trade-off between them ([stats-cases][b-st]).

**6. Practical builds.** A small service, an API client, an in-memory store or a parser, built live. Covered: all 29 scored rows. The last one open was PY-002: a Stripe round where drawing the route on a map took the candidate the most time. Reading the docs and calling the API were covered, and the review of 2026-12-23 added the drawing step to a follow-up in `coding#apibuild` (matplotlib, or a text map, then a check of the output).
- **Where:** `coding#service`, `apibuild`, `api`, `stages`, `lru`, `ratelimit`; drills `p44`, `p55`, `p66`, `p77`; `aieng#d-live`.
- **Follow-ups:** more parts are added, then a harder level such as login, then a talk about scaling ([python-coding][b-py]).

**7. Agent design and agent failures.** Covered: all 26 scored rows. An agent is an LLM that calls tools in a loop until a task is done.
- **Where:** [the applied AI guide](../site/interview.html?guide=aieng): `aieng#a-loop` (writing the tool loop yourself), `a-design`, `a-state`, `a-frame`, `a-fail`, `a-define`, `a-secure`; drill `p20`.
- **Follow-ups:** define "agentic", then design one for a named business process, then which framework and why, then state, memory and routing, then failures: loops, tool timeouts and multi-agent systems with nobody checking. Personal data comes up last ([ai-llm][b-ai]).

**8. SQL totals by group.** GROUP BY, HAVING, ratios and share of total. Covered: all 27.
- **Where:** `coding#having`, `history`, `strings`, `speed`, `dates`; drill `p16`.
- **Follow-ups:** the grain changes (an employee in two departments), then "any other way?", then edge cases added partway, then make it faster. Grain is what one row stands for. In one Amazon business intelligence engineer report, a dashboard question came after the SQL ([sql][b-sql]).

**9. RAG design, chunking and debugging.** RAG (retrieval-augmented generation) is an assistant that looks up documents before it answers. 26 of 27 Covered. AI-051 is Shallow and lab only: LoRA from first principles, asked by an LLM core team. LoRA is a way to fine-tune a model by training two small matrices instead of the full weights. `aieng#b-lab` gives the formula and the count of trained numbers. It does not explain why a low rank works, why one matrix starts at zero, or how the result is merged back.
- **Where:** `aieng#r-design`, `r-defend`, `r-debug`, `r-fresh`, `r-access`, `r-explain`, `d-docs`, `b-choose`; drill `p24`.
- **Follow-ups:** the pipeline, then chunk size, embedding and fusion choices, then recall@k (the share of the right documents found in the top k results), then stale and conflicting documents, then permissions and scale ([ai-llm][b-ai]).

**10. Data pipeline and system design.** Batch and streaming loads, backfills (rerunning past days) and monitoring. Covered: all 26 scored rows.
- **Where:** [the data engineering guide](../site/interview.html?guide=dataeng): `dataeng#answer` (the data system design answer, step by step), `airflow`, `cumulative`, `kafka`, `monitor`, `flaky`, `docs`, `cdc`, `sfchange`, `clicks`, `trending`, `active`, `platform`, `lakehouse`, `spark`.
- **Follow-ups:** the volume, then failure cases, then batch against streaming and late data. Idempotency (a rerun gives the same result, with no duplicates) comes up mostly inside designs; one 2026 Amazon ETL round asked it directly, together with change data capture (DE-050) ([data-engineering][b-de]).

**11. LLM system design, cost and latency.** 21 of 26 scored rows Covered. 5 are Shallow, all lab only:
- **AI-052, quantization:** why storing weights in fewer bytes speeds up each token, and how numbers map to integers.
- **AI-053, speculative decoding:** a small model drafts tokens and the large model checks them. The site lacks the acceptance rule.
- **AI-088:** debug a transformer, then add a KV cache (saved attention results, so earlier tokens are not recomputed). No bug list or cache code.
- **AI-089:** batching requests on one GPU. No code for a queue with a size and a wait limit.
- **AI-090:** an API for batched sampling. No API shape and no continuous batching.
- **Where:** `aieng#d-stream` (a streaming chatbot that switches models at a rate limit), `d-lb`, `d-store`, `d-cost`, `d-live`, `d-docs`, `d-monitor`; drills `p45` (rate limits shared by 50 servers) and `p46` (a stream that breaks halfway).
- **Follow-ups:** a streaming chatbot, then streaming behind a load balancer, then storage, then a fallback model when the rate limit hits, then memory and security. GPU batching appears only in Anthropic rows ([ai-llm][b-ai]).

**12. Statistics: probability, regression, distributions.** Covered: all 24 scored rows. Before, only 4 were Covered.
- **Where:** `analytics#st-bayes`, `st-regression`, `st-logistic`, `st-sd`, `st-tests`, `st-pvalue`, `st-errors`, `st-causal`, `c-ev`; drills `p40`, `p41`, `p55`; the exercise `ana-m07` (Bayes read off a bar chart).
- **Follow-ups:** critique a model's output for someone who is not a statistician, then which inputs are coded wrongly (a category treated as a number), then which model gives a probability (logistic regression), then what correlated inputs do to the model ([stats-cases][b-st]). The regression rows come almost all from Capital One's statistics role play.

**13. A/B test design and pitfalls.** Covered: all 26.
- **Where:** `analytics#ab-design`, `ab-pitfalls`, `ab-strat`, `ab-network`, `ab-readout`, `ab-did`, `ab-defend`, `pr-notest`.
- **Follow-ups:** the unit of randomization, then the main and guardrail metrics, then power or the minimum detectable effect (the smallest change the test can reliably see), then a twist such as peeking at results early or users who affect each other ([stats-cases][b-st]).

**14. LLM evals, judges, hallucination and guardrails.** Covered: all 25 scored rows. An eval is a test set and a grading method for an AI feature.
- **Where:** `aieng#e-offline`, `e-online`, `e-judge`, `e-halluc`, `e-regress`, `d-monitor`, `ps-govern`, `a-secure`, `ps-metrics`.
- **Follow-ups:** how do you check an answer, then grade retrieval and the answer separately, then how big the eval set should be, then the eval pipeline, then benchmarks, then production metrics. No US candidate report names an LLM-as-judge (a model that grades another model's answers) or prompt injection ([ai-llm][b-ai]). The site still teaches both, because postings name them.

**15. Algorithms: graphs, heaps, two pointers, recursion.** Covered: all 24. PY-079, the same senior-level row as in topic 2, was closed by drill `p88`.
- **Where:** `coding#bfs`, `heap`, `twoptr`, `window`, `intervals`, `backtrack`, `tree`, `greedy`, `hashmap`, `lru`; drills `p11`, `p12`, `p41`, `p45`, `p48`, `p49`, `p54`, `p57`, `p76`, `p88`.
- **Follow-ups:** the time and space cost, then a faster bound such as O(n log k) with a heap, then write it in SQL, then a bigger version of the same puzzle, such as more robots or a larger map ([python-coding][b-py]). An LRU cache (keep recent items, and drop the least recently used one when full) is the most repeated named problem.

Topics 16 to 27 are fully Covered except one. LLM basics (20 rows) has 4 Shallow lab-only rows: AI-051, AI-056 (RoPE, the way some models encode word position), AI-085 (a custom attention variant with its cost) and AI-088. Excel (13 rows) is Covered since the review on 2026-12-23 added `dai-ex-13` for BI-107 (blank IDs when you flag duplicates). The others are fully Covered: stakeholders and numbers that disagree (24 rows), data models (23), SQL dates and retention (22), requirements and Agile (21), Python dicts and strings (19), SQL window functions (18), Python classes (15), data engineering take-homes and tools (14), debugging an existing repo (13), and AI product sense (12).

## 5. What was added to the site

The full list is in [site-changes][changes]. Four new interview guides:

| Guide | Page | Topics | Drills | Sources | Roles | Topic groups |
|---|---|---|---|---|---|---|
| analytics, "Statistics, tests and cases" | [guide=analytics](../site/interview.html?guide=analytics) | 41 | 64 | 89 | analyst, data-ai, bi-ae | cases, ab, stats, product, ba, rounds |
| coding, "SQL and Python rounds" | [guide=coding](../site/interview.html?guide=coding) | 38 | 88 | 172 | analyst, bi-ae, data-ai | sql, pydata, patterns, practical |
| dataeng, "Data engineering" | [guide=dataeng](../site/interview.html?guide=dataeng) | 34 | 56 | 145 | data-ai, bi-ae | model, pipes, tools, design, takehome |
| aieng, "Applied AI engineering" | [guide=aieng](../site/interview.html?guide=aieng) | 39 | 52 | 146 | data-ai, analyst | agents, rag, evals, design, basics, product |
| **Total** | | **152** | **260** | **552** | | |

The table gives the guides as they stand after the review of 2026-12-23, which added 4 drills (`analytics#p64`, `coding#p88`, `dataeng#p55` and `dataeng#p56`) and 37 sources (analytics 2, coding 15, dataeng 12, aieng 8). As first built, the four guides had 256 drills and 515 sources.

- **Every topic** has an opening question, a spoken model answer of 75 to 225 words, and a chain of 2 to 5 follow-ups with short answers (most have 3 or 4).
- **What was run.**
  - Every SQL answer was run in SQLite or PostgreSQL 16. The review of 2026-12-23 ran each one again in PostgreSQL 16.14, SQLite 3.54 and DuckDB 2.0.1.
  - Every Python answer was run in Python 3.14.2. The review of 2026-12-23 also ran the pytest, pydantic, FastAPI and SQLModel code there (pytest 9.2.0, pydantic 2.14.4, FastAPI 0.168.4 under uvicorn 0.58.0, SQLModel 0.0.51).
  - pandas, NumPy and pyarrow answers were run in pandas 3.1.2, NumPy 2.5.5 and pyarrow 27.0.0, and again in pandas 2.2.2, NumPy 1.26.4 and pyarrow 14.0.2 (review of 2026-12-23). The results matched; only the text dtype differs, `str` in pandas 3 and `object` in 2.2.2.
- **What was not run.** PySpark code (no working Java here), and Snowflake task graphs and REVOKE statements. The guides label these "checked against the docs, not run".
- **Topics added in the later passes:**
  - analytics: `ba-push`, `ba-notready`, `ba-leaders` and `ba-process` (stakeholders), plus the minimum detectable effect and credit outcomes that arrive late.
  - coding: `history`, `reconcile`, `service`, `apibuild` and `aitasks`.
  - dataeng: `docs`.
  - aieng: `d-live` and `d-recsys`.
- **Added to dataeng in the review of 2026-12-23:** 12 sources (the Kafka 4.0 and 4.2 release announcements; Snowflake's pages on version 4 of its Kafka connector and on CREATE INDEX; four Databricks pages on Delta Lake, table history, job task dependencies and table update triggers; PostgreSQL's page on partial indexes; three Redshift pages on unsupported features, sort keys and distribution styles) and 2 drills (`p55`, a 15 minute window count in plain Python; `p56`, indexes for a type 2 dimension), so it lists 145 sources and 56 drills (133 and 54 as first built).

Items added to shared files:

| File | New items | Roles | What they practice |
|---|---|---|---|
| `site/data/q/excel.js` | `dai-ex-01` to `dai-ex-14` (the review added 13 and 14) | analyst, bi-ae | Lookups, duplicates, pivots, slicers, messy-data traps, flagging anomalies |
| `site/data/q/bi.js` | `dai-bi-01` to `dai-bi-16` | analyst, bi-ae | Power BI models, DAX, the Power BI service, Tableau and migration |
| `site/data/q/python.js` | `ana-py-01` to `ana-py-03` | analyst | pandas tasks of the kind analyst online tests use |
| `site/data/scen/mc.js` | `ana-m07`, `ana-m08` | analyst | Bayes read off a bar chart; a weighted average and a mix shift read off a chart and a table |
| [the BI guide](../site/interview.html?guide=bi) (`bi-topics-3.js`, `bi-sources.js`) | 14 follow-ups: `powerbi` 4, `service` 4, `tableau` 4, `dashboard` 2 (the review of 2026-12-23 added a fifth on `tableau`); 16 sources | bi-ae | The follow-ups the BI bank reports |

The study map ([research/34][r34] explains it):
- **`subjects.js`:** a new subject, [AI at work: use cases, value and rules](../site/subject.html?id=ai-biz). On 2026-12-23, 31 subjects link to the new guide topics: 28 that were there before this work, the new `ai-biz`, and `oa-gov` and `program-sense`, which other sessions added the same day. (The review of 2026-12-23 counted them; this line read "about 25" before.) [Algorithm puzzles and small functions](../site/subject.html?id=code-puzzle) now lists 8 exercises.
- **`paths.js`:** new review lists link the guides from the rounds of 6 job families: analytics-eng, data-analyst, data-eng, data-sci, ai-eng and swe. New evidence lines were added for data-eng, data-sci and ai-eng.
- **`roles/analyst.js`:** a new tier, "Python and pandas for analysts". It is Less important and takes about 20 minutes, because Python is required in only 3 of 13 analyst postings.

`node check-data.js` ended with "No problems found" after the last pass of this work. A rerun at about 15:45 found 1 problem: `site/data/picks.js` is out of date. Another session was editing `guide/analyst.js` at that moment, so the fix (`node tools/subject-picks.js`) is left to that session. (Review 2026-12-23: the review ran `node tools/subject-picks.js` again after its changes, and `node check-data.js` ended with "No problems found" at 17:47.)

## 6. Tag changes

**No existing tag was changed by this work.** All the tags below are on new items, set when each item was written. Each new topic has a `why` line that names the bank rows and employers behind its tag, so the reason for every tag can be read on the page. The depth table in [job-postings-depth][depth] was used where the postings make a topic core.

| Where | More important | Less important | Can skip |
|---|---|---|---|
| analytics topics | 19 | 22 | 0 |
| coding topics | 24 | 14 | 0 |
| dataeng topics | 24 | 10 | 0 |
| aieng topics | 28 | 11 | 0 |
| **All 152 topics** | **95** | **57** | **0** |
| Drills: analytics, coding, dataeng, aieng | 24, 37, 41, 43 | 39, 50, 13, 9 | 0 |
| Excel quiz `dai-ex-01` to `dai-ex-14` | 8 for analyst | the same 8 for bi-ae; the other 6 for both roles | 0 |
| BI quiz `dai-bi-01` to `dai-bi-16` | 6 for bi-ae | the same 6 for analyst; the other 10 for both roles | 0 |
| Python quiz `ana-py-01` to `ana-py-03` | none | all 3, analyst | 0 |
| Subject `ai-biz` in `paths.js` | none | the bizops and ai-eng technical rounds | 0 |
| Topic tier "Python and pandas for analysts" | none | analyst | 0 |

**Changed in the review of 2026-12-23 (analytics guide).** `ba-push` and `ba-leaders` moved from Less to More important, because the postings name them: 3 of the 13 analyst postings ask to manage multiple priorities (Affirm's among them, with row BI-033), and 8 of the 13 ask for presenting or explaining findings to leaders, stakeholders or partners; Navy Federal's business analyst posting names both. Rows: BI-120, BI-144, BI-091, BI-124, BI-125, BI-090 and BI-149. The analytics guide now has 21 More and 20 Less important topics, and its new drill `p64` (More) makes the drills 25 and 39. The table above keeps the tags as first set.

**Checked in the review of 2026-12-23 (dataeng guide).** No dataeng tag changed. `spark` and `kafka` stay More important for data engineer interviews: Spark is named in 5 of the 8 saved data engineer postings and required in 3, Kafka, Kinesis or Flink in 4 and required in 2, and screens asked Spark basics directly (DE-027, DE-028, DE-048). Their `why` lines now add that neither is named in the 5 saved analytics engineer and BI postings, so both are Less important for those interviews. The new drills `p55` (More) and `p56` (Less) make the dataeng drills 42 and 14.

**Changed in the review of 2026-12-23 (coding guide).** `debug` moved from Less to More important: 6 bank rows ask you to read or fix a query (SQL-004, SQL-051 to SQL-053, SQL-079 and SQL-080), from analyst, BI engineer and data engineer interviews, and the SQL bank calls it a task type of its own for analysts as well as data engineers. The coding guide now has 25 More and 13 Less important topics, and its new drill `p88` (Less) makes the drills 37 and 51.

Where the Less important topics sit:
- **analytics:** `ab-defend`, `ab-did`, `ab-network`, `ab-strat`, every `ba` topic except `ba-story`, `ba-push` and `ba-leaders`, `c-capacity`, `c-churn`, `c-income`, `pr-north`, `pr-notest`, `rd-gov`, `rd-takehome`, `st-causal`, `st-errors`, `st-tests`.
- **coding:** `backtrack`, `greedy`, `intervals`, `ratelimit`, `tree`, `twoptr`, `window`, `review`, `bigfile`, `islands`, `reconcile`, `state`, `strings` (`debug` was here until the review above). The puzzle patterns are Less important here because they matter only for software engineer II jobs. The software engineer family's own sheets carry them as More important (see [research/37][r37]).
- **dataeng:** `active`, `docs`, `platform`, `retention`, `bridge`, `cumulative`, `fitness`, `contracts`, `flaky`, `temporal`.
- **aieng:** `b-kv`, `b-lab`, `d-docs`, `d-lb`, `d-recsys`, `r-fresh`. Five more were Less important until the review below.

**Changed in the review of 2026-12-23 (aieng guide).** Five topics moved from Less to More important, because the postings name them and the owner's rule is that a missing report is not proof a topic goes unasked. `e-judge`: Lendistry's posting names LLM-as-judge and Twilio's names it with offline and online evals; no US candidate report names it (AI-076, from Berlin, is not counted). `e-regress`: Lendistry names golden sets; rows AI-039 and AI-116. `e-online`: Kin asks for A/B tests of prompts and models, and Twilio for online evals; rows AI-042 and AI-110. `r-access`: 4 of the 7 AI engineer postings ask for governance, privacy or personal data handling, and 3 of the 5 AI business postings for governance, human oversight or access control; rows AI-019 and AI-082. `ps-rollout`: QTS, Leidos and ELLKAY ask for adoption and value measures. Three drills moved with them: `p15` (an adoption rate), `p20` (MCP, which the postings depth table lists under agents) and `p26` (a judge's position bias). The guide now has 33 More and 6 Less important topics, and 46 More and 6 Less important drills. `b-kv` and `b-lab` stay Less important, not Can skip.

**Changes the coverage files proposed for older items, not yet made.** These items belong to the data verification session's files, so they were left for that session. Each was checked again at about 15:45 on 2026-12-23 and still had its old tag.

| Item | File | Tag now | Proposed | Rows behind it |
|---|---|---|---|---|
| `dai-pipe` part "Tasks, sensors, and trigger rules" | `guide/data-ai.js` | Can skip | Less | DE-012 (a dependency between two nightly jobs) |
| `dai-pipe` parts "How Spark runs a job" and "Spark tuning defaults" | `guide/data-ai.js` | Less | More | DE-027, DE-028, DE-048 |
| Part "Structured Streaming: watermarks" | `guide/data-ai.js` | Less | More | DE-037 |
| Parts "Delta Lake on Databricks" and "Lakehouse building blocks" | `guide/data-ai.js` | Less | More for Databricks jobs | DE-003, DE-007, DE-010, DE-011 |
| Quiz `strm-01` to `strm-08`; `dbt-01` to `dbt-03`; `bi#incremental` | `q/`, `interview/bi-*.js` | Less | More, to match "Incremental models" | DE-056, DE-057 |
| `ana-pay` (payment networks) | `guide/analyst.js` | Can skip | Less for Capital One | BI-010 (a 2025 Power Day card authorization case) |

Two items have changed since the coverage files were written. The `ana-sql` part "Window functions" is now More important, as the SQL coverage file proposed (4 of 15 analyst SQL rows). `psk-frameworks`, which the AI coverage file read as Can skip, now shows Less important on each part.

`ana-c02` (a network fee cut case) is also Can skip for analysts. The statistics coverage file first flagged it, then noted that `analytics#c-deals` now covers the same Capital One rows, so the tag no longer leaves a gap.

**No new item was tagged Can skip.** Can skip needs evidence that interviews do not test a topic, and the banks hold none. A lack of reports is not that evidence, and several sources could not be read in full. Lab-only topics such as `aieng#b-lab` are Less important, not Can skip, because an LLM core team at Capital One did ask them.

## 7. Process facts that change how to prepare

"How sure" gives the number of reports and how each was read: read directly, a prep vendor page, a search snippet, or an employer's own page.

| Role group | Employer | What the process is | What it changes | How sure | Source |
|---|---|---|---|---|---|
| Software engineer | Capital One | A level 4 full-stack Power Day (Capital One's final round day) had 2 AI coding parts with Claude inside CodeSignal (an online coding platform): a bug fix, then a new feature. A case-study coding task followed, with rules that changed. Another loop had a CodeSignal test, a business case and an agentic coding final. That candidate was warned that the highest reasoning setting could run past the time limit. | Practice fixing and extending a small repo with an AI tool on the clock, and pick a fast model setting (`coding#airound`, `coding#debugrepo`) | 2 candidate reports on PracHub, read directly; both are from 2026-11 | [PracHub][c1-swe] |
| Software engineer | Stripe, Bloomberg, Salesforce | Debug an existing repo: failing tests in a Python project (Stripe); about 5 planted bugs with AI allowed (Bloomberg); an AI agent assessment that runs until all tests pass (Salesforce) | Read the tests first, fix, explain, add a test (`coding#debugrepo`) | 3 candidate reports, read directly | [python-coding][b-py] |
| Software engineer | Canva | Candidates use their own AI tools on a problem built so that one prompt cannot solve it. The round replaced the computer science fundamentals screen | Show your checking and your design, not only the code | Employer page, 2025-06-11 | [Canva][canva] |
| Software engineer | Shopify | An empty repo, your own editor and AI tools, requirements that grow, and the result pushed to a branch. The page says the problems are not hard as algorithms; the design is the test | `coding#stages` | Prep vendor that draws on candidate reports (Hello Interview), 3 rows | [Hello Interview][hi-shop] |
| Software engineer | AngelList | A take-home with Claude provided, then ship a pull request | Treat the take-home as real work: tests, a clear pull request | Employer page, 2026-05-15 | [AngelList][angel] |
| Software engineer | Coinbase | A CodeSignal test with one simple problem, then an AI coding round graded on prompting, checking the output and choosing what to keep | Say out loud why you keep or reject each AI suggestion | 1 candidate report, read directly | [PracHub][coinbase] |
| AI engineer | Meta | An "AI-native" round of linked problems in which the AI's suggestions were often misleading | Check every suggestion against a test | 1 candidate report (PracHub) | [PracHub][meta-ai] |
| Data analyst, analytics engineer | Any | No AI-assisted round was found for these titles. Posting 084 (Bold Orange) bars AI from interviews, and Navy Federal asks candidates to avoid AI tools in them; posting 058 (Clipboard) encourages AI tools in its take-home | Ask the recruiter for the AI rule at each step | Employer pages and saved postings | [Navy Federal][nfcu], [job-postings-depth][depth] |
| Business analyst | Capital One | A mini case, then a virtual Power Day with 2 to 3 cases and a product strategy conversation. The example case is break-even units, and the tips page uses a bus route's profit. Expect a lot of math, think aloud, and keep track of the numbers | `analytics#c-breakeven`, `analytics#rd-capone` | Employer pages, read directly | [Capital One BA][c1-ba], [Capital One tips][c1-tips] |
| Senior data analyst | Capital One | A Power Day of 2 cases, a data challenge and a behavioral round | Prepare the case and the take-home defense together (`analytics#rd-takehome`) | 1 Blind report, 2025-02 (row BI-024) | [bi-ba-employers][b-bi] |
| Data analyst | Capital One | An online test of 70 minutes and 15 questions: 1 SQL task, easy to medium, and 14 short tasks on Excel, SQL and statistics. This matches CodeSignal's published framework for data analytics tests. Some versions add a procedural problem in code. A pandas test covers merging files, a pivot, rates and ties | Practice short timed items across all three areas (`dai-ex-*`, `ana-py-*`, `coding#pandas`) | 1 candidate report, read directly (2025-10); the framework is a vendor document; the pandas topics come from a prep vendor | [CodeSignal framework][cs-daa], [stats-cases][b-st] |
| Data scientist | Capital One | A statistics role play in which you explain model output, such as a regression table, to a business partner with no statistics. Second-hand: the Power Day has an ML business case, the role play, a hiring manager round and a technical code round. Interviewers give little help when you go off track | `analytics#st-regression`, `analytics#st-logistic` | 1 aced.io report (2026-05); the Power Day list is second-hand, from an evaluation report in `career-data/reports/` | [stats-cases][b-st] |
| LLM core team | Capital One | LoRA, quantization, speculative decoding and attention math | Less important unless you apply to that team (`aieng#b-lab`) | 1 candidate report, read directly (a PracHub repost of an Interview Query report; rows AI-051 to AI-054) | [ai-llm][b-ai] |
| Data engineer | Meta | A 60-minute screen in two halves: 5 SQL questions in about 25 minutes, then 5 Python questions in about 25 minutes, with at least 3 right in each half to pass. One November 2025 candidate reported 3 of each | Speed on medium SQL and Python (`coding#speed`) | Prep vendor (Aced); 1 candidate report (Jointaro search extract) | [sql][b-sql] |
| Data engineer | Netflix | An online test that asks for a star schema (one fact table with dimension tables around it), then queries on it | `dataeng#subs`, `dataeng#sqlmodel` | 2 rows from a prep vendor (DataDriven) | [data-engineering][b-de] |
| Data engineer | Hinge Health, Uplight, Datadog, Machina Labs, Torqata | Take-home topics: load CSV files into a database; a PySpark pipeline, then present it and change it live; judged on docs and unit tests; 48 hours, judged not to scale; about a week with a requirements document | `dataeng#thlayout`, `dataeng#thload`, `dataeng#threview`. No employer rubric was found | 5 Glassdoor search snippets | [data-engineering][b-de] |
| AI engineer | Sierra, Distyl | An agent take-home, then a review of the production metrics and dashboards you would track; a streaming speech-to-text take-home | `aieng#a-loop`, `aieng#d-monitor`, drill `aieng#p48` | 2 candidate reports, read directly: aced.io (Sierra) and PracHub (Distyl) | [ai-llm][b-ai] |
| Software and AI engineer | Datadog, Point72, ServiceNow, Ramp, Atlassian | Online tests are mostly easy to medium. A ServiceNow campus AI engineer test had a medium and a hard algorithm, a hard SQL query and a prompt-writing task. Ramp's test builds an in-memory database in stages | Easy to medium puzzles; staged builds (`coding#stages`) | Candidate reports (PracHub, aced.io) | [python-coding][b-py] |
| Public sector | Fairfax County, OPM, Navy Federal, Freddie Mac | Fairfax: a panel of 3 or more interviews a referred list of 10 to 15 applicants, selection takes about 6 to 8 weeks, and reviewers say the questions are handed out shortly before. OPM describes structured interviews. Navy Federal asks opinion, hypothetical and behavioral questions, suggests STAR answers, and asks candidates to avoid AI tools in the interview. Freddie Mac publishes its competencies. Fannie Mae's PDF could not be read | `analytics#rd-gov`; stories scored against the posting | Employer pages, read directly; the handout detail is from Glassdoor | [Fairfax][ffx], [OPM][opm], [Navy Federal][nfcu], [Freddie Mac][fmac] |
| All | Saved postings | Only 7 of 44 print steps. Carrot (055): recruiter 30 minutes, hiring manager 45, panels 45, a 60-minute performance task. BJAK (062, 076): an online test or practical task, a technical interview, then the CEO. Sovos (082): a pre-employment assessment. Kin (070): a skills assessment if applicable. Fairfax (020): a panel that may include an exercise. Testlio (166): 3 to 4 weeks. Clipboard (058): a take-home of about 2 hours, then a 30-minute walk-through with a live change. Deepgram (158): walk through a workflow you built. No posting prints a LeetCode step | Prepare a timed practical task and a walk-through of your own work | 44 saved postings, read directly | [job-postings-depth][depth] |

**What the postings name, and how deep to go** ([job-postings-depth][depth], section 5; the depths are judgment from posting wording):
- **Deep:** SQL for every data family, data modeling for BI and data engineers, agents and evals for applied AI.
- **Working depth:** Python, statistics and A/B tests, metrics and cases, pipelines, dbt, Snowflake, one BI tool (Power BI first), LLM basics, RAG, LLM system design and AI governance.
- **Awareness:** Spark and streaming, unless the posting requires them (005, 160, 173).
- **Easy to miss**, because the postings name them but the site had little or nothing on them before: holdout groups, quasi-experiments, backtesting and out-of-time validation for risk models, Temporal, Power Automate, data loss prevention, Ragas and faithfulness scores for RAG.

## 8. Study these first

**For the whole family**, ranked by rows and by how many role groups ask the topic. Each line gives the tag to study it at, by role.

| Rank | Topic | Rows | Tag | Where on the site |
|---|---|---|---|---|
| 1 | [SQL](../site/subject.html?id=sql): joins and row counts, totals by group, dates, window functions | 33, 27, 22, 18 | More important for every data role; Less important for AI and software engineers | `coding#fanout`, `coding#having`, `coding#latest`, `coding#dates`, `coding#history` |
| 2 | [Business cases](../site/subject.html?id=bizcase) and [metrics](../site/subject.html?id=metrics) | 44 and 33 | More important for analyst, business analyst and data scientist jobs, Capital One above all | `analytics#c-breakeven`, `c-cannibal`, `c-return`, `analytics#pr-drop`, `pr-success` |
| 3 | [Practical code](../site/subject.html?id=code-data) and [AI-assisted rounds](../site/subject.html?id=ai-tools) | 30 and 39 | More important for software and AI engineers; Less important for analysts | `coding#airound`, `coding#debugrepo`, `coding#service`, `coding#apibuild` |
| 4 | [Agents](../site/subject.html?id=agents), [RAG](../site/subject.html?id=rag), [evals](../site/subject.html?id=aieval), [LLM system design](../site/subject.html?id=aicost) | 28, 27, 26, 27 | More important for AI engineers | `aieng#a-design`, `a-fail`, `r-defend`, `e-offline`, `d-stream`, `d-cost` |
| 5 | [Power BI](../site/subject.html?id=powerbi), Tableau and [dashboards](../site/subject.html?id=dash) | 35 | More important for BI and data analyst jobs | `bi#powerbi`, `bi#dashboard`, quiz `dai-bi-*` |
| 6 | [Pipelines](../site/subject.html?id=pipes) and [data models](../site/subject.html?id=model) | 27 and 23 | More important for data and analytics engineers | `dataeng#answer`, `dataeng#daily`, `dataeng#method`, `dataeng#scd2` |
| 7 | [Statistics and A/B tests](../site/subject.html?id=stats) | 26 and 26 | More important for analysts and data scientists | `analytics#st-regression`, `st-bayes`, `ab-design`, `ab-pitfalls` |
| 8 | [Numbers that disagree](../site/subject.html?id=reconcile) and stakeholders | 24 | More important | `analytics#ba-push`, `coding#reconcile` |
| 9 | [Algorithm puzzles](../site/subject.html?id=code-puzzle) | 24 | More important for software engineer II only | `coding#hashmap`, `heap`, `bfs`, `lru` |

**Data analyst and senior data analyst** (90 rows, plus 48 business analyst and 5 statistical and data specialist rows):
1. **More important:** SQL. 11 data analyst rows in the SQL bank, and 9 of 13 analyst postings name it: `coding#fanout`, `coding#having`, `coding#dates`, then `coding#nth`.
2. **More important:** business cases, for Capital One above all: `analytics#c-breakeven`, `c-cannibal`, `c-return`, `c-deals`, `rd-capone`, and `ana-m08`.
3. **More important:** statistics read aloud. 16 data analyst rows in the statistics bank: `analytics#st-regression`, `st-pvalue`, `st-bayes`, then `ana-m07`.
4. **More important:** Excel and one BI tool. A BI tool is named in 7 of 13 analyst postings and Excel in 4: quiz `dai-ex-01` to `dai-ex-14`, `bi#powerbi`, `bi#dashboard`.
5. **More important:** stakeholders and numbers that disagree: `analytics#ba-push`, `analytics#ba-leaders`, `coding#reconcile`. Then **Less important:** pandas for online tests, through `coding#pandas` and `ana-py-01` to `ana-py-03`.

**BI analyst and analytics engineer** (54 BI and 9 analytics engineer rows):
1. **More important:** Power BI and dashboards: `bi#powerbi`, `bi#service`, `bi#dashboard`, quiz `dai-bi-01` to `dai-bi-16`.
2. **More important:** SQL, with 14 BI rows in the SQL bank: `coding#fanout`, `coding#having`, `coding#history`.
3. **More important:** data models and dbt: `dataeng#method`, `dataeng#scd2`, `dataeng#dbtinc`, and [dbt](../site/subject.html?id=dbt).
4. **More important:** numbers that disagree: `coding#reconcile`, `analytics#ba-push`.
5. **Less important:** Tableau, unless the posting names it: `bi#tableau`.

**Data engineer, Snowflake included** (131 rows):
1. **More important:** SQL, with 55 data engineer rows in the SQL bank: `coding#fanout`, `coding#latest`, `coding#speed`, `coding#dates`.
2. **More important:** model a product from a vague prompt: `dataeng#method`, then the worked models (`rides`, `bookings`, `subs`, `supply`), `sqlmodel`, `scale`, `scd2`.
3. **More important:** pipelines that can rerun: `dataeng#daily`, `cdc`, `airflow`, `monitor`, then the design answer `dataeng#answer`, `clicks`, `trending`.
4. **More important:** Snowflake, Spark and Kafka when the posting names them: `dataeng#snowflake`, `sfchange`, `spark`, `kafka`, `lakehouse`.
5. **More important:** the take-home and its review call: `dataeng#thlayout`, `thload`, `threview`. Then plain Python ETL: `coding#etl`, `coding#plain`.

**Applied, associate, agentic and growth AI engineer** (118 rows):
1. **More important:** agents: `aieng#a-define`, `a-design`, `a-loop`, `a-state`, `a-fail`, `a-secure`.
2. **More important:** RAG: `aieng#r-explain`, `r-defend`, `r-debug`, `r-design`, then `b-choose`.
3. **More important:** evals: `aieng#e-offline`, `e-halluc`, then `d-monitor` and `ps-metrics`.
4. **More important:** LLM system design: `aieng#d-stream`, `d-store`, `d-cost`, `d-live`.
5. **More important:** practical and AI-assisted coding, with 21 AI and ML rows in the Python bank: `coding#airound`, `coding#api`, `coding#service`. Then the screen basics `aieng#b-tokens`, `b-sampling`, `b-embed`, `b-transformer`. **Less important:** the lab-only material in `aieng#b-lab` and `b-kv`.

**AI business analyst, enterprise AI enablement and technology product analyst** (no question-level report; the list borrows from the postings and the nearest roles):
1. **More important:** use case intake and when not to use an LLM: `aieng#ps-intake`, `aieng#ps-nollm`, and [AI at work](../site/subject.html?id=ai-biz).
2. **More important:** governance and data risk: `aieng#ps-govern`, `aieng#a-secure`.
3. **More important:** success metrics for an AI feature: `aieng#ps-metrics`, `analytics#pr-success`.
4. **More important:** requirements and user stories: `analytics#ba-story`, then `ba-epic` and `ba-uat`.
5. **More important:** rollout and adoption, which 3 of the 5 AI business postings ask for: `aieng#ps-rollout`. The AI business postings name no Python.

**Software engineer II or L2** (72 rows):
1. **More important:** AI-assisted rounds and debugging a repo: `coding#airound`, `aitasks`, `debugrepo`, `review`.
2. **More important:** staged builds and classes: `coding#stages`, `classes`, `service`, `apibuild`.
3. **More important:** easy to medium puzzles: `coding#hashmap`, `heap`, `bfs`, `lru`, then `intervals` and `window`.
4. **More important:** tests as the follow-up: `coding#tests`.
5. **Less important:** LLM system design, if the job touches AI: `aieng#d-stream`, `aieng#d-cost`.

## 9. Still open

**8 scored rows are still open, all Shallow and all lab only.** A review on 2026-12-23 closed two other groups: the single BI rows BI-102, BI-107 and BI-140, with a follow-up on `bi#tableau` and the quiz items `dai-ex-13` and `dai-ex-14`; and the single coding rows PY-002 and PY-079, with a drawing step in a `coding#apibuild` follow-up and the trie drill `coding#p88`.

| Group | Rows | What is asked | Why it is still open | What would close it |
|---|---|---|---|---|
| Model internals, lab only | AI-051, AI-052, AI-053, AI-056, AI-085, AI-088, AI-089, AI-090 | LoRA from first principles; quantization; speculative decoding; RoPE; a custom attention variant with its cost; debug a transformer and add a KV cache; batching on one GPU; an API for batched sampling | Asked only by model labs and an LLM core team; Less important for the target titles. `aieng#b-lab`, `b-kv` and `d-cost` give the outline, not the math or the code | Worked math and short code in `aieng#b-lab` and `b-kv`, only if the owner applies to such a team |

**Left for other sessions** ([site-changes][changes]):
- **The data verification session's facts and tags:** "WHERE cannot use an alias" in `ana-sql`; the evidence lines of `dai-sql` and `ana-stats`; `ana-pay` at Can skip; the wording on temperature and top-p; Snowflake Gen2 warehouses as the default. The tag proposals in [Tag changes](#6-tag-changes) belong to the same session. (Review 2026-12-23: that session reports the facts done. `ana-pay`'s card purchase part is now Less important, and the Gen2 wording stays, because Gen2 is the default in every region that offers it. See [research/37][r37].)
- **Role tags on other sessions' items:**
  - SQL-071: its best items are tagged support only.
  - SQL-079 and SQL-081: their best items are not tagged analyst.
  - BI-090 and BI-091: they lack bi-ae.
  - DE-043 and DE-067: they are complete only in bi-ae items.
  - 15 Python rows: their best items still lack the role tag. The subject pages link them all the same.
  - (Review 2026-12-23: all but the 15 Python rows are done. `db-59` and the term `db-index` now also carry data-ai, `sol-sql-07` and `dai-sql-s07` carry analyst, and `ae-des-02` and `ae-des-03` carry data-ai, all Less important for the added role. For BI-090 and BI-091, the analytics guide now lists bi-ae, and the analytics engineer final round lists `leader` and `pm-people` with those rows as the reason.)
- **The glossary auto-linker** links some words to the wrong term cards: "static", "region", "recovery", "endpoint" and "500". The new Excel and BI items were reworded around this; for example, they say "fixed rules" instead of "static RLS". (Review 2026-12-23: the industry review has since fixed 44 term cards. On these five guides none of those five words opens a wrong card now, and the BI items say "static RLS" again. The words that still opened the wrong card, listed at the end of the [review's findings][review], were fixed in the term cards after the review, except "glue", which needs the auto-linker itself.)
- **The design guide (solutions session):** done on 2026-12-23. `design#t-mlsystem` and `aieng#t-d-recsys` now link to each other, and `design#t-modelcost` gives both of Claude Haiku 5.5's price levels, below and above 100,000 input tokens. The other current Claude models have one price across the whole context window.
- **The study map:** check-data notes that the subject `db-server` is on no study sheet.

Two fact problems that the coverage files found are fixed. `dai-ex-11` now names Excel for the web's Slicer Settings path. `coding#debug` now states the Hive 3.0.0 rule for dynamic partitions correctly.

**Evidence gaps:**
- **No question-level report** was found for associate AI engineer, AI growth engineer, enterprise AI enablement engineer, AI business analyst, technology product analyst (Navy Federal), or the Fairfax statistical and data specialist. The nearest rows for the last are 3 Census Bureau mathematical statistician rows from 2024, seen as search snippets.
- **No AI-assisted round** was found for a data analyst or analytics engineer title.
- **No US candidate report** names an LLM-as-judge or prompt injection. In 85 of 116 counted AI rows, no follow-up was reported.
- **No employer rubric** was found for a data engineer take-home.
- **No dated report** asked for customer lifetime value, a sample ratio mismatch check, or a correction for multiple tests.
- **Some sites could not be read in full.** Reddit, Glassdoor and 1point3acres blocked reading. PracHub locks many questions, so only the visible part is recorded.
- **Every count is a floor**, because some pages could not be read and the searches did not reach every source.

**Ask the recruiter:**
1. Is there an online test? On which platform, how long, and which areas: SQL, Excel, statistics, Python?
2. Is an AI assistant allowed in the coding round or the take-home? Which tool, and is there a model setting to avoid?
3. Is there a case round? Is it a profit or break-even case, a metric case or a product case, and how much math does it need?
4. For data engineer jobs: is the design round a data model, a pipeline or both? Which tools: Snowflake, dbt, Airflow, Spark, Kafka?
5. For AI engineer jobs: is there a take-home or a project deep dive? Is the design round about agents, RAG or a chatbot?
6. For BI jobs: which tool, Power BI or Tableau, and is there a live dashboard build or a take-home?
7. For county and federal jobs: is there an exercise, and are the questions handed out before the panel?

## 10. Sources

**The banks.** Every row, with its source link, date, role and round, is in the 6 banks. The score and the site items for each row are in the 6 coverage files:
- Banks: [sql.md][b-sql] (87 rows), [python-coding.md][b-py] (100), [stats-cases.md][b-st] (128), [data-engineering.md][b-de] (74), [ai-llm.md][b-ai] (119), [bi-ba-employers.md][b-bi] (160).
- Coverage files: [coverage-sql][c-sql], [coverage-python-coding][c-py], [coverage-stats-cases][c-st], [coverage-data-engineering][c-de], [coverage-ai-llm][c-ai], [coverage-bi-ba][c-bi].
- Counts, changes and postings: [counts-and-top-topics.md][counts], [site-changes-2026-12-23.md][changes], [job-postings-depth.md][depth] (44 saved postings).

Source sites ([counts][counts]):

| Source | Rows | What it is |
|---|---|---|
| PracHub | 235 | Prep vendor with candidate interview reports and question pages; many questions locked |
| aced.io | 109 | Prep vendor with candidate reports and question lists |
| Glassdoor | 94 | Candidate reviews, mostly seen as search snippets |
| MeetAssist | 92 | Prep vendor that pools recorded interviews by role; most rows give a count of interviews |
| No link | 46 | Vendor lists or search summaries with no single page |
| DataDriven | 30 | Prep vendor for data engineer questions by company |
| Employer or government page | 23 | Employers' own process pages and government hiring pages |
| LeetCode Discuss | 10 | First-hand candidate posts |
| Interview Query | 9 | Prep vendor |
| Other | 8 | Blogs, Medium and forums |
| Blind | 7 | Anonymous employee forum |
| Hello Interview | 3 | Prep vendor that draws on candidate reports |
| Reddit | 2 | Forum, mostly blocked for reading |

**Employer process pages:**
- Capital One: [cracking the business analyst interview][c1-ba], [4 tips for the case interview][c1-tips], [what to expect during your interview][c1-expect], [FAQ][c1-faq]
- Canva: [you can use AI in our interviews][canva]
- AngelList: [the interview that ships to production][angel]
- CodeSignal: [data analytics skills evaluation framework][cs-daa]
- Navy Federal: [interview guidance][nfcu]
- Fairfax County: [hiring process overview][ffx]
- OPM: [structured interviews][opm]
- Freddie Mac: [values and competencies][fmac] (the competencies named here; its recruitment process article showed no text when checked on 2026-12-23)

**Official documentation the four new guides cite.** The guides hold 552 sources (515 as first built; the review of 2026-12-23 added 37). The main families:
- **coding:** the Python docs (26 links), PostgreSQL (17), pandas (7), Spark, Snowflake, Apache Hive, MDN, NumPy, FastAPI, pytest, Oracle, SQLite, the RFC editor, Pydantic, Stripe's docs, dbt, Apache Arrow, Starlette, Google's API design guide and NIST.
- **dataeng:** Snowflake (31), Spark (19, 2 of them its source code), Airflow (9), Kafka (8), dbt (7), the Kimball Group (7), Databricks (7), AWS (6), Temporal (4), Ruff, Microsoft Learn, Great Expectations, Confluent, Debezium, the Python docs, pytest, SQLite, PostgreSQL and USENIX.
- **aieng:** Microsoft Learn (4), Google's developer docs (4), NIST, the Model Context Protocol docs, Hugging Face, the Python docs, scikit-learn, Google Research, Anthropic's platform docs and site, OpenAI's developer docs, the OWASP GenAI project, Ragas, LangChain, LlamaIndex, FastAPI, nginx, New York City's Local Law 144, Cornell's Legal Information Institute, AWS, MDN and arXiv papers.
- **analytics:** Atlassian, Capital One's careers pages, NIST, Evan Miller's A/B test tools, the Agile Alliance, arXiv, PubMed Central, SAS, the Scrum Guide, SAFe, scikit-learn, Penn State's statistics courses, Columbia public health, OPM, Microsoft Learn, the CFPB, the SEC, Fairfax County, the American Statistical Association and Google's developer docs.
- **The BI guide's new follow-ups:** Microsoft Learn (Power BI, Fabric and Power Query), Tableau's help pages and blog, and Microsoft Support (Excel).

Candidate reports and prep pages are linked row by row in the banks, not here (one personal blog has no link, because its address names a private person). Rows about take-homes give the topic only, and no bank or guide links to a candidate's take-home or solution repository.

## 11. Review 2026-12-23

A second session checked this work the same day and tried to prove each claim wrong before accepting it. The record, one row per claim with its source and fix, is in the [review's findings][review]. Every SQL answer was run again in PostgreSQL 16.14, SQLite 3.54 and DuckDB 2.0.1, and every Python answer in Python 3.14.2, with the pandas code in pandas 3.1.2 and 2.2.2. Facts were checked against the vendors' pages as of December 2026, and the Claude facts against Anthropic's current docs.

**Counts.** 843 claims checked, and 594 were correct. 182 were not right as written (24 wrong, 42 outdated, 116 imprecise), and all 182 are fixed. 31 additions filled coverage gaps, 11 tags changed, 5 claims could not be verified, and the reviewers left 20 open with a reason. The coordinator closed 5 of those afterwards, so 15 stay open. By part: SQL 166, Python 162, statistics and cases 146, data engineering 140, AI engineering 128, the Excel and BI items 64, and placement and counts 37.

**The corrections that matter most:**
1. **Claude takes no temperature now.** API version 2026-10-21 rejects `temperature`, `top_p` and `top_k` (settings that make word choice more or less random). On the older version 2023-06-01, Claude 4.7 and later models take only temperature 1 and top_p 0.99, and never both in one request. So "lower the temperature" is no answer for current Claude models (`aieng#b-sampling`).
2. **Worked numbers.** The regression example's standard error is 0.13, not 0.30 (`analytics#st-regression`). A churn cohort pays back its cost in about 18 months, not 12 (`analytics#c-churn`). A share-of-month query needs `1.0 *`, or integer division returns 0 in PostgreSQL and SQLite (`coding#dates`).
3. **Code that gave wrong answers.** Top 2 products per region could list one product twice. Free time slots could run past the end of the day. A retry loop crashed when Retry-After gave a date instead of seconds, and a job service swallowed its own cancellation (`coding#plain`, `intervals`, `api` and `service`). A CSV loader stopped on a bad row instead of setting it aside (`dataeng#thload`). Each was fixed and run again.
4. **Rules that changed this month.** On 2026-12-08 the EEOC voted to rescind the selection standards of the Uniform Guidelines on Employee Selection Procedures, which hold the four-fifths rule (a group whose pass rate is under 80% of the top group's is a warning sign). The change takes effect 30 days after it appears in the Federal Register (`aieng#ps-govern`). NIST released a draft 2.0 of its AI risk framework on 2026-12-09, now named the SI Risk Management Framework. Version 4 of Snowflake's Kafka connector, the one to use for new work, loads only through Snowpipe Streaming, which writes rows straight into tables instead of loading files (`dataeng#kafka`).
5. **SQL dialects.** `COUNT(DISTINCT ...)` as a window function works in DuckDB and Snowflake but not in PostgreSQL or SQLite. SQLite has no `DISTINCT ON`. In PostgreSQL, a MERGE whose source repeats a key fails only when that key is already in the target; otherwise it inserts both rows.

**Tags changed (11 rows).** Moved from Less to More important: `coding#debug`; `analytics#ba-push` and `ba-leaders`; `aieng#e-judge`, `e-regress`, `e-online`, `r-access` and `ps-rollout`, with drills `aieng#p15`, `p20` and `p26` and the guide's review card; and the subject `aicost` on the AI engineer design round. The reasons are in [Tag changes](#6-tag-changes).

**Study sheets and roles.** `leader` is More important on the data analyst and business operations final rounds and Less on the analytics engineer final round, each with its reason. `pm-people` is Less important on the data analyst and analytics engineer final rounds and the business operations manager round, with a note that its topic on pushing back is More important. `credit` stays Less important on the data scientist case round, with a note that it is More important for Capital One and other card lenders. The role tags that section 9 lists as missing are added, except on the 15 Python rows.

**Drill numbers.** The page numbers each guide's drills from 1, but many pointers in this note and the coverage notes counted from 0, partly because the review's own brief said so. All 284 drill numbers in this note and the 7 coverage and change notes were checked against the drill each line means: 221 were one too low and 1 pointed at a drill that had moved, and all 222 are fixed; 58 were right. Every pointer now uses the page's number.

**For the owner to decide:**
- Keep the 11 new More important tags above?
- Should `analytics#ba-scrum` and `ba-jira` be More important when you apply for business analyst jobs? Navy Federal's posting names Scrum, SAFe and the backlog.
- `dataeng#kafka` stays More important for data engineer jobs, though no US report asks about Kafka internals.
- `aieng#r-fresh` is Less important while its drill `p22` is More.
- PY-080's "AI allowed" tag could not be confirmed. Without it, 35 rows are AI-assisted.
- Watch the Federal Register for the date the EEOC change takes effect.

**For other sessions** (not changed here): the online tests guide still gives the four-fifths rule without the EEOC vote (`t/oatests.js` bias audit card, `oa-topics-2.js`, `oa-practice.js` and its research note; passed to the online tests review); and the subject `db-server` is still on no study sheet. `node check-data.js` ended with "No problems found" at 17:47, and `node tests/serve-test.js` passed 42 of 42.

**Fixed after the review** (2026-12-23, at the coordinator's request): the temperature term card's example now holds only for models that accept a temperature; the data engineering bank calls the prep site Aced, formerly Exponent, with its links unchanged; and the words that opened the wrong term card were fixed in the term cards. "Fixes after the review" at the end of the [findings][review] lists each change. One word, "glue", needs `site/gloss.js` and went to the fast-prep session. Afterwards `node check-data.js` found no problems and `node tests/serve-test.js` passed 51 of 51.

## 12. Added 2026-12-24: your AI session is read too

The question `coding#aisession` came in after report 67 (`67-check-interviews-employers.md`, gap 3). It is in `site/data/interview/coding-topics-4.js`, in the topic "Coding rounds that allow an AI assistant". `oa#disclose` and `se#takehome` have one new line each: save the AI conversation of a take-home from the first minute. Each statement was compared with its page on 2026-12-24.

| What the site says | Words on the page |
|---|---|
| AngelList records the chat and every keystroke | [AngelList](https://blog.angellist.com/the-interview-that-ships-to-production): "We record the ai chat alongside every keystroke" |
| Rootly wants the log in the repo. Two solutions were almost the same, and only the logs told them apart | [Rootly](https://rootly.com/blog/re-thinking-candidates-take-homes-in-the-ai-era-transcripts-over-code) (February 24, 2026): "Include your AI session transcripts in the repo", "pasted the entire spec into a single prompt", "Same output. Completely different engineer." |
| Codility saves every prompt and every answer | [Codility](https://www.codility.com/candidates/): "every prompt and response is saved for the hiring team to review" |
| HackerRank: three grades for work with AI, and a view of the entire desktop | [Release notes, October 2026](https://support.hackerrank.com/articles/9093711123-october-2026-release-notes): "Framing", "Judging", "Steering", "view a candidate's entire desktop on demand", "check whether they leave the interview workspace" |
| Coderbyte grades prompts, what was accepted or rejected, and the readme | [Coderbyte](https://help.coderbyte.com/knowledge/ai-fluency): "how candidates wrote prompts, what they accepted or rejected from the agent, and how they explained their work in a README" |
| WorkOS: setup before the call, at most 15 minutes, a failed setup doesn't count | [WorkOS](https://github.com/workos/se-live-interview): "Setup failures are not scored" |
| Elicit: your own computer and tools. A plan first is rarer than you'd think, and "looks good" stands out | [Elicit](https://elicit.com/blog/engineering-interviews-in-the-era-of-agents) (March 30, 2026): "You're on your own machine, using whatever tools you're comfortable with", "aren't as widespread as you'd assume" |
| Shopify: an empty repo, your own setup, and a second tool is fine (a prep site) | [Hello Interview](https://www.hellointerview.com/blog/shopify-ai-enabled-coding): "You get an empty GitHub repo and that's it", "it's completely fine to copy the problem to a different tool" |
| Coinbase and Intuit: the candidate felt judged on the work with the tool (one report each, May and October 2026) | [Coinbase](https://prachub.com/interview-experiences/coinbase-software-engineer-interview-with-codesignal-and-an-ai-coding-round-30211): "They paid attention to how I prompted the tool". [Intuit](https://prachub.com/interview-experiences/intuit-software-engineer-interview-with-an-ai-assisted-project-review-and-graph-coding-33602): "evaluating how you work with the tool" |
| Ramp: your own computer, and its problems are yours (one report, July 2026) | [Ramp](https://prachub.com/interview-experiences/ramp-ai-engineer-local-coding-interview-on-an-agentic-workflow-10877): "environmental issues will be your problem, not theirs" |
| ModMed: a hiring manager asked for the prompts to build a feature (one report, 2026) | [takeUforward](https://takeuforward.org/community/interview-experiences/modmed-software-engineer-1-java-backend-developer-2026-batch-selected): "tell the prompts I will be giving to the AI agent" |

**Reports.** Six rows of the bank ask for the session and not only for the result. They lead to `coding#aisession` now, and led to `coding#airound` before: PY-017, PY-019, rq-developer-0568, rq-ai-engineer-0306, rq-ai-engineer-0327 and rq-ai-engineer-1015. In the plans it stands in set 4 for an online test as a software engineer, in set 8 for a test as a forward deployed or AI engineer, and in set 20 or 21 for their technical rounds.

**Our own advice, without a source:** the model answer, the sample prompts, and the list for the day before, except for WorkOS's rule and the second tool.

[review]: ../research_notes/Data%20and%20AI%20question%20bank%20review/findings.md
[counts]: ../research_notes/Data%20AI%20interview%20question%20bank/counts-and-top-topics.md
[changes]: ../research_notes/Data%20AI%20interview%20question%20bank/site-changes-2026-12-23.md
[depth]: ../research_notes/Data%20AI%20interview%20question%20bank/job-postings-depth.md
[b-sql]: ../research_notes/Data%20AI%20interview%20question%20bank/sql.md
[b-py]: ../research_notes/Data%20AI%20interview%20question%20bank/python-coding.md
[b-st]: ../research_notes/Data%20AI%20interview%20question%20bank/stats-cases.md
[b-de]: ../research_notes/Data%20AI%20interview%20question%20bank/data-engineering.md
[b-ai]: ../research_notes/Data%20AI%20interview%20question%20bank/ai-llm.md
[b-bi]: ../research_notes/Data%20AI%20interview%20question%20bank/bi-ba-employers.md
[c-sql]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-sql.md
[c-py]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-python-coding.md
[c-st]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-stats-cases.md
[c-de]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-data-engineering.md
[c-ai]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-ai-llm.md
[c-bi]: ../research_notes/Data%20AI%20interview%20question%20bank/coverage-bi-ba.md
[r32]: 32-bi-analytics-engineer-interviews-2026-12-22.md
[r34]: 34-study-map-and-knowledge-check-2026-12-22.md
[r37]: 37-data-ai-verification-2026-12-23.md

## 13. Added 2026-12-24: functional and non-functional requirements, and smaller follow-ups

The question `analytics#ba-reqs` came in after report 65 (`65-check-ai-design-business.md`, gap 4). Three business analysts were asked about it in 2026: at [Coforge](https://prachub.com/interview-experiences/business-analyst-rounds-on-sql-apis-and-stakeholder-management-36503), [Epsilon](https://prachub.com/interview-experiences/epsilon-business-systems-analyst-interview-with-functional-and-business-rounds-2631) and [Booz Allen Hamilton](https://prachub.com/interview-experiences/booz-allen-hamilton-business-analyst-panel-on-conflict-and-requirements-14957). A fourth report, [Morgan Stanley](https://prachub.com/interview-experiences/morgan-stanley-business-analyst-three-round-interview-and-gap-analysis-9016) (December 2025), asked for a gap analysis. All four are in the question bank.

| What the site says | Source |
|---|---|
| A sales manager can approve a discount: a functional requirement | [Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/work-with-requirements/3-functional-requirements) |
| The kinds of non-functional requirements, "under 3 seconds on average", "100 people at the same time", and no more uptime than the system below | [Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/work-with-requirements/4-non-functional-requirements) |
| Business, stakeholder, solution and transition requirements | [IIBA](https://www.iiba.org/contentassets/38e412c7b77d456297d953de5bf5ca61/requirement-types-infograph.pdf) |
| Words to avoid, such as fast, easy, flexible and user-friendly | [NASA](https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/) |
| What a BRD and a functional specification hold | No source. The names differ from company to company, and the text says so |

The follow-up questions from reports 64 and 65 have their sources in those reports: `analytics#ba-process` (gap analysis), `coding#pandas` (R), `dataeng#sfchange` (masking and row rules), `dataeng#lakehouse` (ETL or ELT), and in the AI answers mixture of experts, reward hacking, pre-LN, ONNX, trajectory, pausing a LangGraph run, agents that the provider hosts, and how sure a model is of its answer.

[c1-swe]: https://prachub.com/interview-experiences/capital-one-software-engineer-interview-experience-level-4-full-stack-power-day-with-ai-coding
[coinbase]: https://prachub.com/interview-experiences/coinbase-software-engineer-interview-with-codesignal-and-an-ai-coding-round-30211
[meta-ai]: https://prachub.com/interview-experiences/meta-ai-engineer-codesignal-and-ai-assisted-coding-loop-10638
[hi-shop]: https://www.hellointerview.com/blog/shopify-ai-enabled-coding
[canva]: https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews
[angel]: https://blog.angellist.com/the-interview-that-ships-to-production
[c1-ba]: https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev
[c1-tips]: https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
[c1-expect]: https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
[c1-faq]: https://www.capitalonecareers.com/faq
[cs-daa]: https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf
[nfcu]: https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance
[ffx]: https://www.fairfaxcounty.gov/hr/hiring-process-overview
[opm]: https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/
[fmac]: https://careers.freddiemac.com/us/en/values-and-competencies
