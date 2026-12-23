# What this work added to the study site (2026-12-23)

The coordinator's list, written from the builders' reports and checked against `node check-data.js` ("No problems found" at the end). Counts are from check-data's notes.

## Four new interview guides

| Guide | Page | Topics | Practice drills | Sources | Roles | Groups |
|---|---|---|---|---|---|---|
| analytics, "Statistics, tests and cases" | site/interview.html?guide=analytics | 41 | 63 | 87 | analyst, data-ai | cases, ab, stats, product, ba, rounds |
| coding, "SQL and Python rounds" | site/interview.html?guide=coding | 38 | 87 | 157 | analyst, bi-ae, data-ai | sql, pydata, patterns, practical |
| dataeng, "Data engineering" | site/interview.html?guide=dataeng | 34 | 54 | 133 | data-ai, bi-ae | model, pipes, tools, design, takehome |
| aieng, "Applied AI engineering" | site/interview.html?guide=aieng | 39 | 52 | 138 | data-ai, analyst | agents, rag, evals, design, basics, product |

(Review 2026-12-23: this list is the work as it was built. After the review the four guides have 64, 88, 56 and 52 drills and 89, 172, 145 and 146 sources, the analytics guide also lists the role bi-ae, and each topic has 2 to 5 follow-ups. The review ran the pandas code in pandas 3.1.2 as well as 2.2.2, and ran the FastAPI and SQLModel code, so only PySpark and the Snowflake items stay not run. See research/46, sections 5 and 11.)

- Every topic has an opening question, a spoken model answer of 75 to 225 words, and a follow-up chain of 2 to 4 questions with short answers.
- Every SQL answer was run in SQLite or PostgreSQL 16, and every Python answer in Python 3.14.2. pandas and NumPy answers were run in pandas 2.2.2 and NumPy 1.26.4 on Python 3.12.4, and also checked with pandas 3's string and copy-on-write options switched on.
- Not run, and labelled in the guides "checked against the docs, not run": PySpark code (PySpark is not installed), FastAPI and SQLModel code, and Snowflake task graphs and REVOKE statements.
- New topics added in the second and third passes:
  - analytics: ba-push, ba-notready, ba-leaders and ba-process (stakeholders), plus the minimum detectable effect and late credit outcomes.
  - coding: history, reconcile, service, apibuild and aitasks.
  - dataeng: docs.
  - aieng: d-live and d-recsys.

## Items added to shared files (new items only)

- **Excel quiz** (site/data/q/excel.js): dai-ex-01 to dai-ex-12, roles analyst and bi-ae.
- **Power BI and Tableau quiz** (site/data/q/bi.js): dai-bi-01 to dai-bi-16, roles analyst and bi-ae.
- **Python quiz** (site/data/q/python.js): ana-py-01 to ana-py-03, role analyst. These are pandas tasks from analyst online tests.
- **Chart exercises** (site/data/scen/mc.js):
  - ana-m07: Bayes read off a bar chart.
  - ana-m08: a weighted average and a mix shift, read off a chart and a table.
- **The bi guide** (site/data/interview/bi-topics-3.js, bi-sources.js):
  - 14 new follow-ups: powerbi 4, service 4, tableau 4, dashboard 2.
  - 16 new sources.

## Study map, roles and paths

- **subjects.js:**
  - New subject ai/ai-biz, "AI at work: use cases, value and rules".
  - Links to the new guide topics added to the read fields of about 25 subjects. (Review 2026-12-23: counted, 31 subjects link to the four guides: 28 that were there before this work, the new `ai-biz`, and `oa-gov` and `program-sense`, which other sessions added the same day.)
  - The subject code-puzzle now lists 8 exercises (sef-s01, s05, s15, s16, s17, s18, s19, b05).
- **paths.js:**
  - New review lists that link the guides from the rounds of the job families analytics-eng, data-analyst, data-eng, data-sci, ai-eng and swe.
  - New evidence ("sure") lines for data-eng, data-sci and ai-eng.
  - ai-biz is Less important on the bizops and ai-eng technical rounds.
- **roles/analyst.js:** a new topic tier, "Python and pandas for analysts". It is Less important and takes 20 minutes, because Python is required in 3 of 13 analyst postings.

## Still open (8 scored rows, all Shallow)

- **AI, 8 rows.** All are lab-only model internals, Less important for these roles:
  - AI-051: LoRA.
  - AI-052: quantization.
  - AI-053: speculative decoding.
  - AI-056: RoPE.
  - AI-085: a custom attention variant with its cost.
  - AI-088: debug a transformer, then add a KV cache.
  - AI-089: batching on one GPU.
  - AI-090: an API for batched sampling.
- **Python, none since a review on 2026-12-23.** It closed the last 2 rows:
  - PY-002, drawing the route on a map: the follow-up on unfamiliar docs in `coding#apibuild` now ends with the drawing step.
  - PY-079, a suffix or trie problem: the drill `coding#p88`, Less important because the title is senior level, which the owner skips.
- **BI, none since a review on 2026-12-23.** It closed the last 3 rows:
  - BI-102, a Tableau visual that Power BI lacks: a new follow-up on `bi#tableau`.
  - BI-107, blank IDs when you flag duplicates: the quiz item `dai-ex-13`.
  - BI-140, flagging anomalies in an Excel dashboard: the quiz item `dai-ex-14`.

## Left for other sessions

- **Facts and tags in the data verification session's files.** The parent session sent these on:
  - "WHERE cannot use an alias" in ana-sql;
  - window functions' tag in ana-sql;
  - the dai-sql evidence line;
  - the ana-stats evidence lines;
  - ana-pay Can skip;
  - the temperature and top-p wording;
  - Snowflake Gen2 as the default.
  - The list is in the shared notes folder, outside the repo.
- **Role tags on other sessions' items:**
  - SQL-071's best items are tagged support only.
  - SQL-079 and SQL-081: the best items are not tagged analyst.
  - BI-090 and BI-091 lack bi-ae.
  - DE-043 and DE-067 are complete only in bi-ae items.
- **Glossary auto-linker.** Some words link to the wrong term cards: "static" to the ESD card, "region" to the AWS Region card, "recovery" to a storage rebuild card, "endpoint" to api-node, and "500" to HTTP 500. The Excel and BI items were reworded around this; for example, they say "fixed rules" instead of "static RLS". (Review 2026-12-23: the industry review has since fixed 44 term cards. On the five data guides none of these five words opens a wrong card now, and the BI items say "static RLS" again. The words that still open the wrong card are listed at the end of research_notes/Data and AI question bank review/findings.md.)
- **Design guide (solutions session).** design#t-mlsystem and aieng#t-d-recsys touch, and a see link each way is suggested. The prices in design#t-modelcost hold for prompts up to 100,000 tokens.
