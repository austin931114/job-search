# Changes to shared files (site/data/paths.js, subjects.js), 2026-12-23

Format: file | job family / round | subject | old | new | evidence (note)

## paths.js, data-analyst
- sure line | "No count of reports" | process pages of Capital One, Recidiviz, Navy Federal, Fairfax County and Freddie Mac, about 30 candidate accounts (1 to 9 per employer) | coverage-analyst section 1
- test round | renamed "SQL, Excel or data test"; what text now describes the Capital One timed test (1 SQL task and 14 questions on data files in 70 minutes), Navy Federal naming tests in postings, Recidiviz live SQL and pandas | coverage-analyst section 1 (CodeSignal DAA framework; Navy Federal FAQ; Recidiviz form)
- test | tests | less | more | Capital One test accounts (5); Navy Federal FAQ
- test | code-data | less | more | Recidiviz form says live SQL and Python (pandas); Affirm Python 4 of 9
- tech | pm-agile | none | less (for product and technology analyst titles) | Navy Federal posting 32243 (user stories, acceptance criteria)
- case | payments | less | skip (only for card network or payments jobs) | the Capital One payments job was skipped in the tracker; no current target asks network economics
- case | credit | less "For lenders" | less "For lenders and fintech risk teams" | Affirm Risk and Analytics posting
- case | gov | less | moved to the new panel round as more | Fairfax hiring process overview
- case | what text adds "candidates say the cases weigh the most; Affirm gave a case in 4 of 9 accounts" | coverage-analyst section 1
- new round panel "Public sector: structured panel and written exercise" | more gov, stories, explain; less writing (for a timed writing exercise), excel, reconcile | Fairfax hiring process overview (panel of three or more; some processes add a written test or exercise); 2 accounts of questions handed out shortly before
- takehome | explain | none | more | Capital One data challenge discussed on Power Day; Affirm slides 2 of 9

## paths.js, analytics-eng
- sure line | adds 26 candidate reports; cites notes 32 and 37
- new round test "Timed test or performance task" | more sql, tests; less code-data, reconcile, excel | timed test in 3 of 26 reports; Carrot prints a 60 minute performance task (coverage-ae-de)
- sql | code-data | less | more (for analytics engineer titles; less for BI) | Python in 81% of AE postings (note 32); 7 of 26 reports name a Python task
- sql | code-read | none | less | Amazon BIE prep names finding errors in code (note 32); BaubleBar posting
- tools | aidata | less | less, with reason "More important if the posting asks for AI-written SQL that you check" | Onebrief posting

## paths.js, data-eng
- sure line | "five postings..." | 8 analytics and data engineer postings applied to, 11 DE reports, printed steps of Amazon and Coinbase
- new round test "Online test" | more sql, code-data, tests; less code-puzzle | HackerRank or CodeSignal test in 3 of 11 reports
- sqlpy | code-read | less | more | 6 of 8 postings name debugging; Coinbase repo-based debugging (2026 post, read as summary)
- sqlpy | reconcile | less | more | Coinbase DE SQL round described as reconciliation; Woolpert and Elliott Davis postings
- sqlpy | what text adds "Live SQL in 6 of 11 reports, Python in 6"
- tech | dbt | less | more "if the posting names it: 6 of 8 do" | posting counts
- tech | warehouse | more | more with reason "Snowflake is in 6 of 8" | posting counts
- tech | stream | more | less with reason "More important if the posting names Kafka, Spark or streaming: 3 of 8 do" | posting counts
- takehome | pipes | less | more | DE take-home guides check reruns first
- takehome | code-data | less | more | DE take-homes are Python and SQL builds

## paths.js, bizops (small, business analyst titles only)
- tech | pm-agile | none | more (for business analyst titles) | OfferZen BA interview guide (2026); ELLKAY posting
- case | pm-agile | less | less with reason "More important for business analyst titles" | OfferZen
- Not changed on purpose: salesops stays more, because bizops also covers sales and revenue operations titles (the solutions session's area).

## paths.js, ai-eng (evidence: coverage-ai-eng, 30 AI engineer reports, 11 target postings)
- match | adds "people engineer" | vCluster's People Engineer posting is an AI engineer job (LLM workflows, agents, evaluation)
- sure line | "Thin: one employer page..." | 30 reports, 11 target employers, AI tool rules, plus note 33
- new round test "Online test or practical task" | more tests, code-data; less code-puzzle (More if timed puzzles, Lumen), sql | online test in 6 of 30; BJAK, Navy Federal, Lumen (Vervoe)
- new round project "Deep dive into your own project" | more project, design-defend, aieval; less stories, explain, limit | 17 of 30 reports (most common round); vCluster prints a 45 minute deep dive
- tech | aicost | more | less (More for BJAK) | cost or latency in 2 of 30
- tech | ml | less | less with reason (7 of 30, none at AI startups; More for Optum, Twilio ML platform)
- tech | aidata | less | less with reason (More if SQL over a warehouse, Micron)
- tech | discovery | none | less (customer-facing AI titles, NICE)
- tech | pm-agile | none | less (Micron asks for user stories)
- tech | what text adds agents 14 of 30, RAG 7, evals 6
- code | ai-tools | none | more (ask first; Twilio and Navy Federal ban it, Canva, Coinbase, Meta and Google pilots build it in) | AI allowed in 8 of 30 AI reports, 12 of 30 SWE reports
- code | code-puzzle | less | less with reason (8 of 30, 3 at big tech; More before an online test)
- code | api-fault | none | less | Handshake and Ramp reports
- code | what text adds practical 10 of 30, puzzle 8, debugging 4
- design | agents | more | more with reason (9 of the 13 AI design rounds); design-blocks less with reason (retries and duplicates)
- takehome | agents | less | more | 2 of 6 take-homes were agent builds; what text adds 6 of 30, 5 at AI startups
- final | project | none (kind final had it less) | more | 17 of 30 reports
- Not changed: Lumen's AI-native Software Engineer II still routes to ai-eng; the reason on code-puzzle now says it is More important for Lumen's test.

## paths.js, swe (evidence: coverage-ai-eng, 30 software engineer II reports)
- sure line | "Weak: this repository holds no study..." | 30 mid-level reports, only 3 Twilio, 1 Lumen, none Appian
- new round test "Online test" | more tests, code-puzzle; less code-data, sql | 13 of 30 (HackerRank 4, CodeSignal 2); Twilio may use HackerRank; Lumen Vervoe
- code | code-puzzle | more | more with reason (14 of 30, medium; hard alone in none)
- code | ai-tools | less | less with reason (allowed in 12 of 30, all from May 2026; Twilio bans it)
- code | api | none | less | 3 of 30; Twilio messaging L2
- new round existing "Debug or review code that exists" | more code-read; less git, ai-tools, api-fault | debugging existing code 9 of 30, code review 3
- design | what text adds 11 of 30
- web | tcp, net-tools | none | less (More for Appian Customer Networking, packet capture)
- takehome | what text "Rare at this level: 1 of 30 reports"

## subjects.js and topics.js
- subjects.js | new subject rounds-ai "AI and software engineer interviews, and the rules on AI tools" | reads the new section ai-rnd (site/data/guide/ai-rounds.js) | coverage-ai-eng
- paths.js | ai-eng and swe recruiter rounds | more adds rounds-ai | coverage-ai-eng
- subjects.js and topics.js | credit | "Mortgage credit risk" | "Credit and fraud risk"; can adds "say what a score cutoff trades away" | the analyst worker added fintech risk items (Affirm Risk and Analytics posting: fraud cutoffs)

## Fixes made by the coordinator in files whose worker had finished
- t/analysis.js | pivot-table (more) and the analyst-prep PivotTable card (vs) | "does not update until you refresh it" | "In most Excel versions ... Newer Microsoft 365 builds add Auto Refresh for PivotTables built on data in the same workbook (Insider program only, checked 2026-12-23)" | https://support.microsoft.com/en-us/excel/refresh-pivottable-data
- guide/bi-ae.js (2 places) and interview/bi-topics-3.js | "About 1 in 12 men has a color vision deficiency" | "About 1 in 12 men of Northern European ancestry has red-green color vision deficiency ... never let color alone carry the meaning" | MedlinePlus color vision deficiency page (facts-analyst.md); NEI color blindness page
- q/payments.js | pay item on Regulation II (from analyst-prep:pay-08) | explanation cited a law firm summary for the mandate point | the court's opinion says the vacatur takes effect when its mandate issues; "checked 2026-12-23: no report of the mandate found"; source replaced by https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf
- t/payments.js | two Regulation II lines | "pending its mandate" | "effective when its mandate issues (checked 2026-12-23)"
- roles/analyst.js | background | "Navy Federal's interview format comes from search snippets" | read on its FAQ and interview guidance pages on 2026-12-23; dates added to the loan limit and Regulation II lines; cites research note 37 | coverage-analyst section 1
- roles/analyst.js | tierNotes more | "About 2 hours 10 minutes" | "About 3 hours 10 minutes" (the More important topics now add up to 190 minutes)
- t/saas.js customer-cohort, t/cs.js churn and star, t/design.js user-acceptance-test | add role analyst (imp less, more, none, less) so that the analyst guide's terms resolve for analysts
- q/sql.js | 15 analyst items had no analyst tag | imp analyst copied from the bi-ae value: more for sql-01, 02, 04, 05, 06, 08, 09, 10, 11, 15, dai-sql-08, dai-sql-09; less for sql-07, 13, 14 | SQL is in every analyst process (coverage-analyst section 2); bi-ae values were set from note 32
- q/payments.js (pay-01 to pay-08) and t/payments.js (interchange, four-party, reg-ii, authorization) | no tag | imp analyst skip | no current target job asks about card network economics; the Capital One payments job was skipped in the tracker. The topic tier in roles/analyst.js stays less ("Card network jobs only"), because guide.html shows no label for a topic tier of skip
- q/design.js design-53 (take-home README) | roles solutions only | add roles data-ai, bi-ae and analyst, imp more each | the takehome subject is More important on 10 rounds of the data and AI sheets; take-homes in 6 of 30 AI reports and in the analyst and AE processes
- q/aitools.js ait-10 (an agent must never show one customer another's orders) | data-ai less | data-ai more | agents in 14 of 30 AI engineer reports and 9 of 13 AI design rounds; who may see what is part of every agent design (coverage-ai-eng)
- subjects.js code-puzzle | find pattern | adds heap, heapq and top k, so that the new heap items and card land in Algorithm puzzles and not in Practical code on messy data

## Second round of coordinator fixes (afternoon), from the "Needs the coordinator" list in changes-data-ai.md
Format: file | id | old | new | source

- t/sql.js | union-all (more) | "`INTERSECT` and `EXCEPT` also remove duplicates unless written with `ALL`." | PostgreSQL can keep duplicates with INTERSECT ALL and EXCEPT ALL; Snowflake, BigQuery, Amazon Redshift and SQLite have no ALL form of these two; BigQuery makes you write UNION ALL or UNION DISTINCT, and INTERSECT DISTINCT or EXCEPT DISTINCT | https://www.postgresql.org/docs/current/queries-union.html and https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax and https://docs.aws.amazon.com/redshift/latest/dg/r_UNION.html and https://docs.snowflake.com/en/sql-reference/operators-query
- t/sql.js | sql-recursive-cte (more) | "UNION discards rows that repeat earlier results, which can stop a cycle." | true in PostgreSQL and SQLite; BigQuery and Amazon Redshift allow only UNION ALL in a recursive CTE and Snowflake's docs say to use UNION ALL, so there a depth limit or a path check stops a cycle | https://www.postgresql.org/docs/current/queries-with.html and https://docs.cloud.google.com/bigquery/docs/recursive-ctes and https://docs.aws.amazon.com/redshift/latest/dg/r_WITH_clause.html and https://docs.snowflake.com/en/sql-reference/constructs/with
- q/sql.js | dai-sql-15 (skip) | the question did not name an engine, and the key "Change UNION ALL to UNION" fails on BigQuery, Redshift and Snowflake | question now starts "In PostgreSQL"; the explanation adds how the cloud warehouses stop a cycle | same sources as sql-recursive-cte
- t/sql.js | sql-last-value (less) | test "LAST_VALUE with only ORDER BY returns the current row" | engine named (PostgreSQL or SQLite), the last peer case added; more adds that Snowflake reads the whole partition when no frame is written and Redshift needs a ROWS frame | https://www.postgresql.org/docs/current/functions-window.html and https://docs.snowflake.com/en/sql-reference/functions/last_value and https://docs.aws.amazon.com/redshift/latest/dg/r_WF_last_value.html
- t/pipelines.js | airflow-backfill (more) | "`--reprocess-behavior` chooses `none`, `failed`, or `completed` runs to reprocess." | none gives only dates with no run yet, failed also dates whose run failed, completed every date except one still running or queued | https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html (Airflow 3.4.1)
- t/pipelines.js | airflow-depends-on-past | "only if the same task succeeded in the previous DAG run" (short and ex) | "succeeded or was skipped" | https://airflow.apache.org/docs/task-sdk/stable/api.html (BaseOperator depends_on_past)
- t/dbt.js | dbt-ref (more) | "compiles to the full object name in the target schema" | "in the database for the current environment" (a custom schema is not the target schema) | https://docs.getdbt.com/reference/dbt-jinja-functions/ref and https://docs.getdbt.com/docs/build/custom-schemas
- t/cloud.js avro and q/cloud.js cloud-11 | "the dominant format in event streaming systems such as Kafka" (no source says so) | works well with message buses such as Kafka; the original default format of Confluent Schema Registry, which also supports Protobuf and JSON Schema | https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-best-practices and https://docs.confluent.io/platform/current/schema-registry/fundamentals/serdes-develop/index.html
- t/cloud.js delta-vacuum and q/cloud.js cloud-06 | time travel past the deleted file retention blocked "in Databricks Runtime 18.0 and above" | adds "and on Unity Catalog managed tables from Databricks Runtime 12.2 LTS" | https://docs.databricks.com/aws/en/delta/history
- guide/bi-ae.js | ae-rec | roles bi-ae | roles bi-ae and data-ai, so the data-ai reconcile topic's guide link opens the section
- guide/bi-ae.js | ae-met | roles bi-ae | roles bi-ae and analyst, so the new analyst metrics topic has a guide
- roles/data-ai.js | scenarioTypes and scenarioTiers | no script entry (23 Python exercises showed under a generic label with no tier) | "script": "Write the Python", tier more; the how-to text says which Python answers were run and which were checked against the pandas docs
- roles/data-ai.js | topics | 10 topics; 82 data-ai quiz items (36 More important) were on topics the role page did not list, so its quiz could not offer them | adds design ("AI system design: assistants, agents and cost", guide dai-llm), evals (guide dai-llm), livecoding (guide psk-review) and aitools (guide psk-aicode), all Less important with a who note; aiml stays in the related list | counts from the site data on 2026-12-23
- roles/analyst.js | scenarioTypes and scenarioNotes | no labels for calc (2) and script (3) | "Work out the numbers" and "Write the Python", with notes and how-to lines
- roles/analyst.js | topics | no metrics topic, so ana-met-01 to 04 could not be offered | adds metrics ("Metric definitions and workforce numbers", Less important, who "Recidiviz, Onebrief, Hilton", guide ae-met) | coverage-analyst.md (Recidiviz form, Onebrief metrics catalog, Hilton workforce metrics)
- roles/bi-ae.js | scenarioHow | "The model answers were run in SQLite or Python on the rows shown." | SQL run in SQLite, plain Python run, most pandas answers checked against the docs (each explanation says which) | pandas is not installed on this computer (changes-data-ai.md)
- subjects.js | code-data link | "Scripts to write, with tested answers" | "Scripts to write, with checked answers" | same
- Left as is on purpose: pd-09, pd-11, pd-12 and pd-13 keep their own subfolders of ~/practice, because each holds a test file and `python3 -m unittest` would also run other items' tests in a shared folder. Each item names its folder.
- scen/rank.js | dai-rk-s01 (Answer a live SQL question out loud) | data-ai no imp | data-ai more | live SQL in 6 of 11 data engineer reports and 11 of 26 analytics engineer reports (coverage-ae-de.md)
- scen/rank.js | dai-rk-s02 (Evaluate and ship a prompt change) | no imp | data-ai less | a talk about evals in 6 of 30 AI engineer reports (coverage-ai-eng.md); the scenario type rank is Less important for data-ai
- roles/analyst.js | topic salesops who | "Cisco, sales operations" | "Clipboard, Kin, Leidos" | the Cisco posting is closed; the tracker lists Clipboard Sales Operations Analyst (at the assessment step), Kin Insurance Revenue Operations Analyst and Leidos Growth Operations Analyst (suggestion from the solutions session's handover note)
- roles/analyst.js | plan step cs | "Cisco: sales operations" | "Sales and revenue operations: Clipboard, Kin, Leidos", the why text says the Cisco posting closed, and a link to interview.html?guide=revops is added

## Third round (afternoon): tags on items that still had none for their data role
Format: file | role | new tag | ids. Every one had no tag for that role before. Evidence: Python and LLM basics are More important for data-ai (Python in 6 of 11 data engineer reports and 7 of 8 target postings; RAG in 8 of 11 target AI postings; agents in 9 of 13 AI design rounds, coverage-ae-de.md and coverage-ai-eng.md); Spark and Kafka internals follow the Less important stream tier of the data-eng sheet, with Kafka and Flink operations Can skip; Azure cards follow the dai-ops section tiers (hierarchy, identity and monitoring Less important; networking, reliability and cost Can skip; Azure product plumbing in t/llm.js Can skip); analyst SQL, Excel lookup and pivot, grain and STAR cards are More important (SQL in every analyst process, Excel for Hilton and Fairfax, coverage-analyst.md); credit, sales, public sector, delivery and interest rate items follow their topic tiers.
- t/python.js | data-ai | more | py-hash-lookup, py-counter, py-defaultdict, py-mutable-default, py-csv-dictreader, py-json-load, py-aware-datetime, pytest-parametrize, pandas-merge-validate, pandas-groupby-agg
- t/python.js | data-ai | less | py-deque, py-sort-stability, py-generator, py-groupby, py-late-binding, py-shallow-copy, py-try-else-finally, py-logging, pytest-fixture, pandas-nullable-int, pandas-copy-on-write, py-gil
- t/streaming.js | data-ai | more | batch-vs-streaming
- t/streaming.js | data-ai | skip | kraft, kafka-transactions, kafka-log-compaction, flink-savepoint
- t/streaming.js | data-ai | less | spark-lazy-evaluation, spark-shuffle, spark-stage, spark-shuffle-partitions, adaptive-query-execution, spark-broadcast-join, spark-cache, dai-spark-coalesce, pandas-udf, structured-streaming, streaming-trigger, streaming-output-mode, stream-watermark, streaming-checkpoint, exactly-once-semantics, kafka-partition, kafka-offset-commit, kafka-consumer-group, kafka-consumer-lag, kafka-acks, idempotent-producer, event-time, flink-window, kinesis-shard
- t/bigdata.js | data-ai | less | spark-data-skew
- t/llm.js | data-ai | more | llm-token, context-window, system-prompt, structured-outputs, rag-chunking, hybrid-search, security-trimming, tool-use, agentic-loop, indirect-prompt-injection, human-approval, least-privilege-agent, llm-as-judge
- t/llm.js | data-ai | less | prompt-caching, bm25, rrf, semantic-ranker, parallel-tool-calls, mcp, groundedness-evaluator, retrieval-evaluator, continuous-evaluation, agent-tracing, microsoft-foundry, foundry-agent-service, tpm-quota, keyless-auth
- t/llm.js | data-ai | skip | prompt-shields, foundry-guardrails, foundry-project, foundry-deployment-type
- t/aiml.js | data-ai | more | embedding, rag, fine-tuning, hallucination
- t/aiml.js | data-ai | less | temperature
- t/analytics.js | data-ai | less | redshift-distribution-style, athena, parquet, driver-vs-executor
- t/analytics.js | data-ai | skip | glue-crawler, iterator-age
- t/ops.js | data-ai | less | azure-resource-manager, azure-management-group, azure-resource-group, azure-rbac, azure-policy, managed-identity, entra-service-principal, azure-key-vault, log-analytics-workspace, azure-action-group, azure-activity-log, arm-what-if
- t/ops.js | data-ai | skip | network-security-group, azure-private-endpoint, azure-service-endpoint, azure-resource-health, dai-availability-zone, azure-budget
- t/support.js | data-ai | less | blameless
- q/bigdata.js | data-ai | less | bd-07
- q/delivery.js | analyst | less | deliv-02, deliv-04
- q/analysis.js | analyst | less | dcc-an-02
- t/databases.js | analyst | more | sql-join, sql-null
- t/vendors.js | analyst | more | acceptance-criteria
- t/delivery.js | analyst | less | definition-of-done
- t/sql.js | analyst | more | coalesce, left-join, group-by, having, window-function, row-number, cte
- t/sql.js | analyst | less | sql-lag-lead
- t/cs.js | analyst | more | star
- t/cs.js | analyst | less | arr
- t/modeling.js | analyst | more | star-schema, fact-grain
- t/modeling.js | analyst | less | slowly-changing-dimension
- t/analysis.js | analyst | more | xlookup, sumifs, pivot
- scen/judge.js | analyst | more | ana-j01, ana-j02
- scen/judge.js | analyst | less | ana-j03
- scen/mc.js | analyst | more | ana-m02, ana-m05
- scen/mc.js | analyst | less | ana-m01, ana-m03, ana-m04
- scen/mc.js | analyst | skip | ana-m06
- scen/rank.js | analyst | more | ana-r01
- scen/rank.js | analyst | less | ana-r02
- scen/sql.js | analyst | more | ana-q01, ana-q02, ana-q03, ana-q05
- scen/sql.js | analyst | less | ana-q04, ana-q06
- scen/write.js | analyst | more | ana-w02
- scen/write.js | analyst | less | ana-w01
- In all: 156 tags (data-ai 114, analyst 42). Left untagged on purpose: t/salesops.js (40 analyst cards, the solutions session's file) and t/hiring.js (20 cards for analyst and bi-ae, 17 for data-ai, a shared file).

## Fourth round (late afternoon): the analyst study plan, from the note 37 writer's findings
- roles/analyst.js | plan step stats | 35 minutes | 45 minutes, as its topic; why adds A/B tests in the RVO Health, Affirm and Recidiviz postings | coverage-analyst.md
- roles/analyst.js | plan step excel | 20 minutes | 30 minutes, as its topic; why adds the Hilton posting (pivot tables and VLOOKUP) | coverage-analyst.md
- roles/analyst.js | plan step co | Less important, 85 minutes, "Capital One: cases and payment networks", quiz on case and payments | More important, 60 minutes, "Business cases: Capital One and Affirm", quiz on case only; payments stays Can skip in the text | the case topic was already More important; Capital One Power Day cases and Affirm cases in 4 of 9 accounts (coverage-analyst.md)
- roles/analyst.js | plan step fm | "Freddie Mac: mortgage credit risk", 50 minutes | "Credit and fraud risk: Freddie Mac, Affirm", 60 minutes, CRT Can skip | the topic's name, time and tags
- roles/analyst.js | plan step nf | "Navy Federal: requirements and ALM", 25 minutes | "Requirements and delivery: Navy Federal and business analyst jobs", 35 minutes | the topic's time; NCUA interest rate risk is Can skip
- roles/analyst.js | plan step ff | 20 minutes | 30 minutes; why names the panel of three or more and the written exercise | Fairfax hiring process overview
- roles/analyst.js | tierNotes more | "About 3 hours 10 minutes" (the topic times, not the plan) | "About 3 hours 30 minutes", the sum of the More important plan steps (45 + 45 + 30 + 30 + 60 = 210) | the start page adds up the plan steps
- roles/analyst.js | blurb | named Cisco (posting closed) | names Capital One, Affirm, Freddie Mac, Navy Federal, Fairfax County and Hilton | coverage-analyst.md (another place of the Cisco fact)
- roles/analyst.js | lead | named Cisco (posting closed) | names the same six employers | same (another place of the Cisco fact)
- roles/analyst.js | checklist (video interviews) | "Capital One requires video; Cisco uses Webex; Navy Federal may use Teams" | "Capital One requires video; Navy Federal may use Teams" | the Cisco posting is closed (another place of the Cisco fact)
- roles/analyst.js | background (Why this order) | no word on cases | says business cases come fifth because Capital One and Affirm weigh them most | coverage-analyst.md (not a fact fix)

## Fifth round: points from the question bank session's hand-over (data-ai-qbank-to-verify-2026-12-23.md in the shared notes folder)
- guide/data-ai.js | dai-llm (temperature) | said what Claude 4.7 and later models and API version 2026-10-21 accept, but not that the two settings cannot be sent together | adds: on API version 2023-06-01 a request that sets both temperature and top_p returns a 400 error on every current Claude model, even at the defaults, so set one or the other | https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration#sampling-parameters (read 2026-12-23 in the Claude docs; added to the dai-llm list in media.js)
- t/aiml.js | temperature (vs) | no word on sending both | adds: on Claude models, set one or the other; a request with both returns a 400 error, even at the defaults (checked 2026-12-23) | the Claude docs page above
- t/aiml.js | top-p (test) | "Some newer models accept only the default value of both" | Claude 4.7 and later models take only a temperature of 1 and a top_p of 0.99 on version 2023-06-01, version 2026-10-21 takes neither, and a request with both returns a 400 error on every current Claude model | the Claude docs page above
- q/aiml.js | ml-24 (support's Bedrock item) | left as is: its answer (lower the temperature) and its check note stand
- interview/bi-topics-1.js | bi#speed | "In most regions a new standard warehouse is now Gen2 by default." | checked, no change: the page says a standard warehouse created without GENERATION defaults to Gen2 "unless Gen2 isn't available in your region", and lists 5 regions without it | https://docs.snowflake.com/en/user-guide/warehouses-gen2 (read 2026-12-23)
- guide/analyst.js | ana-sql "In one minute" | "That is why WHERE cannot use an alias or an aggregate." | WHERE cannot use an aggregate, and in PostgreSQL it cannot use a SELECT alias either (Snowflake and DuckDB allow one) | PostgreSQL SELECT page; https://duckdb.org/docs/2.0/sql/dialect/friendly_sql.html; https://docs.snowflake.com/en/sql-reference/sql/select (usage notes), read 2026-12-23
- guide/data-ai.js | dai-sql Window functions and frames (Evidence) | window functions "are named by 8 sources, more than any other SQL task" | named by 8 sources and 3 of 8 target postings; in the question bank ranking or top N is in 14 of 87 SQL questions, behind aggregation at the right grain (24), joins (17) and date filters (15) | research_notes/Data AI interview question bank/sql.md, Key question 1
- guide/analyst.js | ana-stats Designing a test (Evidence) | "No interview account found names a sample size question, so this is a Medium bet." | test design is the largest experiment group (17 of 128 rows), analyst titles got it at Capital One, Home Depot, Google and Intuit, and power or the minimum detectable effect follows in Meta, Google and Kikoff reports for data scientist titles | stats-cases.md ST-034, ST-042, ST-043, ST-048; ST-002, ST-037, ST-051
- guide/analyst.js | ana-stats Errors in a test (Evidence) | "no account names it as a question of its own" | one report does: which costs more in a product case, a Type I or a Type II error (Meta, a data scientist title); stays Less important | stats-cases.md ST-007

### Sixth round: the Recidiviz "first gate", found by the Onebrief to vCluster card session
- guide/analyst.js | ana-hiring "In one minute" | "The first gate differs: ... live SQL and pandas coding (Recidiviz)" | "The first test differs: ... live SQL and pandas coding after a 30-minute intro call (Recidiviz's impact analytics job; other Recidiviz roles may get a take-home instead)" | https://www.recidiviz.org/careers (stages: intro call, then a technical interview or a take-home with a follow-up, then 3 to 4 video interviews; "some or all", varies by role) and the application form of https://job-boards.greenhouse.io/recidiviz/jobs/4713473006 (live coding in SQL and pandas), read 2026-12-23
- research_notes/Data and AI interview verification/coverage-analyst.md | section 1 takeaway | "What differs is the gate in front ... Recidiviz has live SQL and pandas coding" | the first test, after a 30-minute intro call, with the take-home other roles may get | same sources
- Not changed: the ana-hiring employer table (it already had the intro call first), the ana-sql evidence lines and paths.js ("Recidiviz codes live in SQL and pandas"), which agree with the form. The card and its notes in career-data/interview-prep/ and research_notes/Employer cards Onebrief to vCluster/ still describe the old wording; they belong to the card session.

### Tags in the fifth round
- guide/analyst.js | ana-sql part Window functions | Less important | More important, with a new "Say it in 60 seconds" answer (133 words) and a Key terms line; the Evidence line adds the question bank counts | sql.md: 4 of the 15 analyst and product analyst rows are window tasks (SQL-074, SQL-077, SQL-083, SQL-086) and 3 more ask for the latest or first row (SQL-078, SQL-081, SQL-084)
- guide/analyst.js | ana-pay part Who does what in a card purchase | Can skip | Less important; Evidence and "In one minute" lines rewritten | bi-ba-employers.md BI-010: a Capital One business analyst Power Day case on card authorization, 2025, search extract
- q/payments.js | pay-03, analyst | skip | less | BI-010
- q/payments.js | pay-06, analyst | skip | less | BI-010
- paths.js | data-analyst case round: payments | Can skip (set earlier today) | Less important, "For a Capital One case: know who does what in a card purchase. One 2025 account had a card authorization case." | BI-010; back to its value from before this check, so note 37 does not count it as changed
- roles/analyst.js | payments topic (who) | "Card network jobs only" | "Capital One cases; card network jobs" | BI-010 (not a tag)
- roles/analyst.js | plan step co (why) | "Payment networks: Can skip unless the job is at a card network." | "Payment networks: Less important. Know who does what in a card purchase, ..." | BI-010 (not a tag)
- Regulation II (ana-pay part, pay-05, pay-08) and the Capital One network facts (pay-01, pay-02, pay-04, pay-07) stay Can skip.

### Checked in the fifth round, no change
- q/excel.js dai-ex-07 (BI-109, FILTER on two conditions), dai-ex-12 (BI-083, a calculated field multiplies sums) and q/bi.js dai-bi-02 (BI-082, calculation groups): already in the site (git: added 15:06 to 15:09 on 2026-12-23, not by this session). Checked against the Microsoft pages for FILTER, XLOOKUP, calculated fields and calculation groups; all claims hold, including "Discourage implicit measures must be enabled", the Calculation group button in Model view and the precedence property.
- q/excel.js already has MINIFS and MAXIFS, conditional formatting, text to columns and macros, which the hand-over listed as shallow.
- Left open for others: pay-11 to pay-13 are More important for data-ai (the industry knowledge session's items, research/41); no stats or case item carries role data-ai (decide with the role split); code-puzzle lists no exercises in subjects.js.
