# Fact check and missing topics: developer, DevOps, data engineer, data analyst (2026-12-24)

This report covers four areas of the study site: code, ship, db and data. Part 1 lists wrong facts. Part 2 lists missing topics. The texts were read at commit `1059107c`. The line numbers were checked again at `2c4cd5da`. Paths start at `site/data/`.

## What was done with it (2026-12-24)

- **All 10 errors are corrected** on the site, and so are the three optional points. The line numbers below are from before the correction.
- **The four must-have topics are added:** a new question `web#web-authz` (authentication against authorization), a new question `devops#conflict` (solving a merge conflict), three follow-ups and one table row in `db#isolation`, and two follow-ups and a better answer in `web#web-jwt`.
- **Links:** the six rows of gap 1 and row IM-10 lead to `web#web-authz`, and rows 1126 and 1513 lead to `devops#conflict`.
- **Places in the developer plan for 2 days:** `web#web-authz` is 81 and `devops#conflict` is 131. The first 110 are "enough", so the second one is extra. Only 2 reports name it.
- **From the list "Useful", as follow-up questions of answers that exist:** 6 in `devops#pipe`; 7 in `db#indexes` (view, materialized view) and `db#acid` (procedure, trigger); 8 in `web#web-styles`; 9 in `devops#mlt`; 10 in `dataeng#sfchange`; 11 in `dataeng#lakehouse`; 13 in `web#code-python`; 14 in `coding#pandas`. A line in `bi#quality` names the topic on data contracts (15). `db#ddl` also got a follow-up on the copy of a table, because a candidate at Epsilon was asked for it.
- **Links, 12 and 16:** row 1008 has a second row that leads to `sup-ch-db`. Row 1311 leads to `pm-delivery`, row 1724 to `devops#mlt`, row 0630 to `web#code-python` and row 1901 to `db#indexes`.
- **New reports in the question bank:** 14 questions of the DevOps interview at Meesho (DEV-94 to DEV-107).
- **Left out, because a plan without a date would get longer, and the owner doesn't want that:** the new links of rows 2074, 0756 and SQL-071 (one or two sets more for software engineers or data engineers), and three questions of the Meesho report (two puzzles, and moving from AWS to Google Cloud). Row 1487 (SQL triggers) has no link either: with it, a question with fewer reports would come before one with more in the final loop of software engineers. And number 5: isolation levels and Git would add two sets to the list of data engineers, and no report of a data engineer names them.
- **Second reading:** the new texts were compared with their sources once more on the same day, and the commands on copying a table and on `commit` were run on PostgreSQL 16 again. What that found is corrected.
- **Still open:** three points under "Not confirmed". A second try settled the others.

## Result

- **No answer is badly wrong.** There are 10 errors: 3 medium, 7 low. One more line is right today and could use an addition.
- **No quiz question has a wrong answer key**, among the 356 that were read.
- **All four topics to check first are on the site.** What is missing is a direct answer to the usual wording. For data engineers, isolation levels and Git are in no plan.
- The site says that one answer covers "What is a phantom read?". It does not.

## Part 1: facts to correct

"Serious" means: what happens if a candidate says this in an interview.

### Medium

**1. A singleton with `__new__`** (`interview/coding-topics-8.js:731`, topic `coding#pyclass`)

- **Now:** "If `__new__` returns something else, `__init__` doesn't run. That's how some people build a singleton, but an object in a module is simpler."
- **Correct:** "If `__new__` returns an object of another class, `__init__` doesn't run. A singleton is different: its `__new__` returns the same object of the same class, so `__init__` runs again on every call and can reset the values. An object in a module is simpler."
- **Checked:** run in Python. The second call ran `__init__` again and overwrote the value. Source: https://docs.python.org/3/reference/datamodel.html#object.__new__
- **Serious:** medium. An interviewer who asks about singletons knows this trap.

**2. `@retry` without brackets** (`interview/coding-topics-8.js:294`, topic `coding#decor`)

- **Now:** "The function lands in `times`, and the first call fails with a strange TypeError (tested). Write `@retry(times=3)`."
- **Correct:** "The function lands in `times`. The first call, such as `load(7)`, raises nothing: it gives back a function instead of the result, and your code never ran. An error comes only later, when something uses that result. With no argument, the call fails at once with a TypeError. Write `@retry(times=3)`."
- **Checked:** run with the site's own example.
- **Serious:** medium. The silent failure is the point of the question.

**3. The filter for a very large Snowflake table** (`interview/bi-topics-2.js:210`, topic `bi#incremental`)

- **Now:** "Take the rows of the last 3 days, `where event_ts >= (select dateadd(day, -3, max(event_ts)) from {{ this }})`, merge them on `event_id`, and limit the side that is already there: ..."
- **Correct:** "First look up the newest `event_ts` in a query of its own (in dbt, `run_query` inside `{% if is_incremental() %}`). Put the result minus 3 days into the filter as a fixed date, because Snowflake can't skip data with a filter that holds a subquery. Then merge on `event_id`, and limit the side that is already there: ..." The rest can stay.
- **Checked:** Snowflake's page says that it does not prune micro-partitions based on a predicate with a subquery. Not run on Snowflake. Source: https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions
- **Serious:** medium. The site states the rule correctly in `bi#speed` (`interview/bi-topics-1.js:229`) and `bi#s-55`, so it contradicts itself. The normal dbt examples elsewhere give right results and can stay.

### Low

**4. `git push --force-with-lease`** (`interview/devops-topics-7.js:32`, topic `devops#gitsync`)

- **Now:** "On a branch of your own, `git push --force-with-lease` stops if somebody else has pushed in between."
- **Correct:** "`git push --force-with-lease` stops if the branch on the server has moved since your last fetch. After a `git fetch`, by you or by your editor, it no longer protects you. Add `--force-if-includes`, or look at the new commits first."
- **Checked:** run in Git. Without a fetch the push was refused. After a fetch it removed the colleague's commit. With `--force-if-includes` it was refused. Source: https://git-scm.com/docs/git-push
- **Serious:** low to medium. The same topic tells the reader to fetch first.

**5. The riddle of the three boxes** (`interview/coding-topics-10.js:792` and `:800`, topic `coding#riddles`)

- **Now, line 792:** "From any other box, a nail could come from the nails or from the mix, and I'd know nothing."
- **Now, line 800:** "From any other box, one piece wouldn't tell me anything for sure."
- **Correct:** "Another box may not decide it. From the box that says \"screws\", a nail could come from the nails or from the mix. A screw would prove that it's the mix, but I can't count on that."
- **Checked:** by going through all the cases.
- **Serious:** low to medium. A careful interviewer will object.

**6. Who counts as "did not return"** (`scen/gaps-data-biz.js:941`, task `gdb-tte-x1`)

- **Now:** "The naive rate, 4 of 12 or 33.3%, counts P08 to P12 as 'did not return', but they were released less than a year before 2026-06-30 and have not had the time."
- **Correct:** "The naive rate, 4 of 12 or 33.3%, counts P08, P10, P11 and P12 as 'did not return', but they were released less than a year before 2026-06-30 and have not had the time."
- **Checked:** the query was run. P09 came back after 106 days and is one of the 4. The query and its result are right.
- **Serious:** low to medium. It confuses the one idea that the task teaches.

**7. FastAPI and code 201** (`guide/solutions-rounds.js:164`)

- **Now:** "With FastAPI, POST creates and gives 201."
- **Correct:** "POST creates and gives 201. In FastAPI I set that with `status_code=201`, because the default is 200."
- **Checked:** run, and https://fastapi.tiangolo.com/tutorial/response-status-code/
- **Serious:** low.

**8. Old row versions in SQL Server** (`interview/db-topics-3.js:242`, `interview/db-topics-4.js:334`)

- **Now, topics-3:** "Version store in tempdb"
- **Now, topics-4:** "SQL Server uses a version store in `tempdb`, but only for features that need row versions, such as snapshot isolation."
- **Correct:** add "With Accelerated Database Recovery, the versions stay in the database itself. In Azure SQL Database it is always on."
- **Source:** https://learn.microsoft.com/en-us/sql/relational-databases/accelerated-database-recovery-concepts
- **Serious:** low.

**9. `docker events`** (`interview/devops-deep.js:38`, topic `devops#dexit`)

- **Now:** "`docker events --since 24h` shows stop and kill events with their times, and it still has the exit code after a restart."
- **Correct:** add "Docker returns only the last 256 events, so on a busy server the line may be gone." The site says this already in `interview/linux-patterns.js:92`.
- **Source:** https://docs.docker.com/reference/cli/docker/system/events/
- **Serious:** low.

**10. An amount with one decimal** (`interview/coding-topics-8.js:671`, example `Money.from_text`)

- **Now:** the example reads "12.5 EUR" as 1205 cents, and "-0.50 EUR" as plus 50 cents.
- **Correct:** use `Decimal`: `int(Decimal(amount) * 100)`, or refuse a text without exactly two decimals.
- **Checked:** run.
- **Serious:** low. An interviewer may try "12.5" on it.

### Optional

- **`DOCKER-USER`** (`interview/devops-deep.js:50`, `q/chains-deploy.js:464` and `:472`). Right for the default setup. Docker's experimental nftables option has no such chain. Source: https://docs.docker.com/engine/network/firewall-nftables/
- **A broken source reference** in `coding#hashmap`: `[[qb2_tennr jointaro-implementaion-engineer-... qb2_tennr ...]]` repeats itself.
- **"Doubling keeps copies rare: 9 times for 1,000 numbers"** (`interview/coding-topics-10.js:1163`). It is 9 new arrays, and only 8 of them copy older numbers.

### Not confirmed

**Second try on December 24, 2026.** Many pages that refuse a script opened for another reader, so most points are settled. None of them was wrong.

- **Confirmed: Power BI.** Microsoft's page [What's new](https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new) says that standalone Copilot is planned to end "by the end of January 2027". Its notice to administrators says mid-January.
- **Confirmed: dbt.** [dbt Labs](https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss) calls 1.13 "the final minor release to add meaningful functionality".
- **Confirmed: MySQL.** 151 connections [by default](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html), and `ALTER TABLE` and `TRUNCATE TABLE` [commit by themselves](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html).
- **Confirmed: Kafka.** `auto.offset.reset` is [`latest`](https://kafka.apache.org/44/configuration/consumer-configs/), and `retention.ms` is [7 days](https://kafka.apache.org/44/configuration/topic-configs/).
- **Confirmed: Kubernetes.** InPlaceOrRecreate is generally available [since version 1.6.0](https://github.com/kubernetes/autoscaler/releases/tag/vertical-pod-autoscaler-1.6.0) of the Vertical Pod Autoscaler.
- **Confirmed: Terraform.** 1.16 is [from August 26, 2026](https://github.com/hashicorp/terraform/releases/tag/v1.16.0), and [allows import blocks in modules](https://www.hashicorp.com/blog/terraform-116-completes-actions-lifecycles-and-brings-imports-into-child-modules).
- **Confirmed: GitHub.** Node 20 left the runners on [September 23, 2026](https://blog.github.com/changelog/2026-09-24-node-20-is-no-longer-available-in-github-actions/).
- **Confirmed: AWS, quiz `iacx-02`.** The key for a restored snapshot came with version 2.44.1 of the [AWS CLI](https://raw.githubusercontent.com/aws/aws-cli/v2/CHANGELOG.rst), of December 15, 2026.
- **Confirmed: Snowflake,** by its release notes of [June 2](https://docs.snowflake.com/en/release-notes/2025/other/2025-06-02-cortex-aisql-public-preview), [November 4](https://docs.snowflake.com/en/release-notes/2025/other/2025-11-04-cortex-aisql-operators-ga) and [November 21, 2025](https://docs.snowflake.com/en/release-notes/2025/other/2025-11-21-ai-complete-ga), [January 22](https://docs.snowflake.com/en/release-notes/2026/other/2026-01-22-ai-filter-ga) and [November 18, 2026](https://docs.snowflake.com/en/release-notes/2026/other/2026-11-18-cortex-search-retrieve-ga), and for Openflow of [May 30, 2025](https://docs.snowflake.com/en/release-notes/2025/other/2025-05-30-openflow). Two dates were not opened: Cortex Search (October 4, 2024) and the Openflow that Snowflake hosts itself.
- **OpenAI and Astral:** still no report that the purchase is complete. "Will buy" fits.
- **Still open: Excel.** Microsoft's pages disagree. Its page on PIVOTBY names Excel 2024 and 2021, its page on GROUPBY only Microsoft 365.
- **Still open: MySQL,** error 1093 and the default form of `EXPLAIN`.

## Part 2: missing topics

### The four topics to check first

| Topic | What the site has | What is missing |
|---|---|---|
| **JWT** | `web#web-jwt` explains the parts, the end time, refresh tokens and attacks | How to end a session at once, and where to keep the token |
| **Isolation levels** | `db#isolation` explains three levels and lost updates | Dirty, non-repeatable and phantom reads, and the fourth level. The first two terms appear nowhere on the site |
| **Authentication against authorization** | A word card, and a follow-up of `design#signin` | Five reported questions lead to `web#web-oauth` and one to `web#web-jwt`. Neither states the difference |
| **Git merge conflicts** | `devops#git` shows a small conflict, `devops#gitsync` explains merge and rebase | No answer to "How do you solve a merge conflict?". `devops#gitsync` is in no plan of the four jobs |

Place in the plan for the technical round, with an empty history. 0 means that the plan never shows it. The first number of questions in a plan is "enough"; the rest is extra.

| Question | Developer | DevOps | Data engineer | Data analyst |
|---|---|---|---|---|
| Enough in a 2-day plan | 110 | 110 | 95 | 110 |
| `web#web-jwt` | 27 | 0 | 0 | 0 |
| `db#isolation` | 61 | 0 | 0 | 0 |
| `design#signin` | 111 | 0 | 0 | 0 |
| `devops#git` | 74 | 53 | 0 | 0 |
| `devops#gitsync` | 0 | 0 | 0 | 0 |

**Wrong claim on the site:** `asked.js:326` lists "What is a phantom read?" as a wording of `db#isolation`. The answer never mentions it. Add the text of gap 2 rather than take the line out.

### Must have

Evidence: "Row" means a reported question in `research_notes/Asked questions by job/`. The numbers belong to `rq-developer` unless another file is named.

**Gap 1. Authentication against authorization** (web, `signin`)

- **Evidence:** rows 0993 (2025), 1120 (2026), 1554, 1857 (2024), and rq-ai-engineer-1684 (2026). Row 1719 (2023) asks a part of it. A report from [PeopleStrong](https://interviewexperiences.in/experience/peoplestrong/sde-1-peoplestrong-round1-java-backend-developer) (2025) has it next to JWT.
- **Do:** make it a question of its own and lead the six rows to it.
- **Text:** "Authentication asks who you are. Authorization asks what you may do. A password, a token or a second factor proves the first. Roles and rules about each record decide the second, and the server checks them on every request. If the sign-in is missing or invalid, the API answers 401. If it knows me but refuses, it answers 403. It may answer 404, to hide that the record exists. A hidden button in the page is not authorization."
- **Source:** RFC 9110, 15.5.2 and 15.5.4: https://www.rfc-editor.org/rfc/rfc9110.html

**Gap 2. Dirty, non-repeatable and phantom reads** (db, `db-locks`)

- **Evidence:** 12 rows lead to `db#isolation`. 0722 (2026) and 0715 (2025) name phantom reads. Also 0731, 0582, 1589, 1595, 1648.
- **Do:** extend `db#isolation` with Read Uncommitted and these three names.
- **Text:** "A dirty read sees a change that isn't committed. A non-repeatable read finds a row changed when you read it again. A phantom read runs the same search again and finds other rows. By the standard, Read Uncommitted allows all three, Read Committed stops dirty reads, Repeatable Read also stops changed rows, and Serializable stops all three. Products differ. PostgreSQL never shows dirty reads, and its Repeatable Read shows no phantoms. SQL Server's Repeatable Read can."
- **Checked:** the PostgreSQL part was run on version 16. Sources: https://www.postgresql.org/docs/current/transaction-iso.html and https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql

**Gap 3. Solving a merge conflict** (ship, `git`)

- **Evidence:** rows 1126 (2025) and 1513 (2023). A [TCS DevOps report](https://arvindverma021.substack.com/p/tcs-devops-interview-experience-18) (2026, retold by a blogger). Git or version control is named in 14 of 40 data engineer postings.
- **Do:** add the question to `devops#gitsync` and lead both rows there, which should bring it into the plans. Check that after the change.
- **Text:** "A conflict means that both sides changed the same lines, so Git doesn't guess. I run git status to see the files. I read both sides and ask the other author if the reason isn't clear. I write the version that keeps both intentions and delete the markers. Then I run the tests, git add, and continue the merge or rebase. With --abort I'm back at the start. In a rebase the sides are swapped: \"ours\" is the branch I'm moving onto, and \"theirs\" is my own commit."
- **Checked:** the swapped sides were run in Git. Sources: https://git-scm.com/docs/gitmergeconflicts and https://git-scm.com/docs/git-rebase

**Gap 4. Ending a JWT session early, and where the token lives** (web, `signin`)

- **Evidence:** rows 1665, 1509, 1663, 1664, 1777 (2025), 1819 (2026).
- **Do:** two follow-ups in `web#web-jwt`.
- **Text:** "A signed token works until it expires, so signing out doesn't stop a stolen copy. I keep access tokens short. To end one early, the server has to remember something, such as a list of blocked token IDs, or I use a normal session. Refresh tokens change on every use. If an old one comes back, the server cancels the active one too. In a browser I prefer an HttpOnly cookie, because scripts can read localStorage. The cookie then needs protection against CSRF."
- **Sources:** RFC 9700, 2.2.2 and 4.14.2: https://www.rfc-editor.org/rfc/rfc9700.html and https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html. The CSRF sentence repeats what `web#web-cookies` says.

### Useful

| # | Gap | Evidence | Where | Short explanation, with source |
|---|---|---|---|---|
| 5 | Isolation levels and Git for data engineers | 14 of 40 postings name Git. No data engineer row names either topic | `paths.js`: add `db-locks` and `git` as "less" | No new text. Use gaps 2 and 3 |
| 6 | Branching strategy | Row 1631 (2026), the TCS report | Follow-up of `devops#pipe` | Trunk-based: everybody merges small changes into main at least once a day, so merges stay small. Long branches collect work, and the merge gets risky. [DORA](https://dora.dev/capabilities/trunk-based-development/) |
| 7 | View, materialized view, stored procedure, trigger | Rows 1015, 1901, 1487, 1786 | db, a new short question | A view is a saved query and stores no rows. A materialized view stores the result and must be refreshed. A procedure is code that you start with `CALL`. A trigger runs by itself when rows change. [PostgreSQL](https://www.postgresql.org/docs/current/sql-createview.html) |
| 8 | gRPC next to REST and GraphQL | Row 1903 leads to `web#web-styles`, which never names gRPC. 67 of 974 developer postings | Extend `web#web-styles` | The service and its messages stand in a .proto file, and a tool writes the client and server code. Messages are compact and can stream both ways. It fits calls between your own services. [gRPC](https://grpc.io/docs/what-is-grpc/core-concepts/) |
| 9 | Writing PromQL, a first Grafana dashboard | [Meesho DevOps report](https://prachub.com/interview-experiences/meesho-devops-engineer-interview-with-prometheus-kubernetes-metrics-and-network-traffic-38189) (2026), row 1724. Prometheus is in 24% of 93 DevOps postings | Extend `devops#mlt`, place 235 for DevOps | A counter only grows, so graph `rate(http_requests_total[5m])`. Take the rate first and sum after it, because a sum hides restarts. [Prometheus](https://prometheus.io/docs/prometheus/latest/querying/functions/) |
| 10 | Masking and row rules in a warehouse | No rows. Governance is in 10 of 40 data engineer postings, masking or row rules in 3 | data, a new short question | In Snowflake, a masking policy hides a column when the query runs, and a row access policy decides which rows a role sees. [Snowflake](https://docs.snowflake.com/en/user-guide/security-column-ddm-intro) |
| 11 | ETL against ELT | No rows, 4 of 40 postings | Follow-up of `dataeng#lakehouse` | ETL changes the data before it loads it. ELT loads the raw data first and changes it inside the warehouse. [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl) |
| 12 | DELETE, TRUNCATE, DROP | Rows 1008, 2074 and SQL-071 lead to answers without it | Lead them to `sup-ch-db`, which has it | No new text |
| 13 | How Python frees memory | Row 0630 only | Extend `web#code-python` | Each object counts its references, and at zero it is freed. A second collector finds objects that point to each other. [Python](https://docs.python.org/3/library/gc.html) |
| 14 | R for data analysts | 9 of 26 postings, mostly "Python or R". No rows | Follow-up of `coding#pandas` | One of the two is enough. `filter`, `select`, `mutate` and `summarise` in dplyr do the work of the same steps in pandas. [dplyr](https://dplyr.tidyverse.org/articles/base.html) |
| 15 | Data contracts | No rows. The text exists in `dataeng#contracts`, in no plan | Link it from `bi#quality` | No new text |
| 16 | Other wrong links | Row 1311 (Agile) leads to `devops#rounds`. Rows 0756 and 1724 (monitoring) have no answer | `analytics#ba-scrum`, `devops#signals`, `devops#mlt` | No new text |

### Skip

- **Service mesh:** 6 of 93 DevOps postings, no rows.
- **Data vault and data mesh:** no rows, and none of the 40 data engineer postings.
- **Dagster and Prefect:** 3 of 40 postings, no rows. The Airflow answers carry over.
- **More on Flink, DORA metrics, chaos engineering or Go:** the site has enough.
- **RxJS, IQueryable, microfrontends, .NET reflection, Spring calls inside a class:** one row each, tied to one tool.

## What was checked

About 340 facts were run or looked up. The areas counted a little differently, so take this as a close number, not an exact one.

| Area | Facts run or looked up | Read and judged |
|---|---|---|
| **code** | about 140: 25 SQL tasks (from all four areas), 34 script tasks, 32 groups of Python examples, 18 SQL examples, 3 FastAPI and C++ examples, 27 facts about versions and defaults | All new and changed text, 117 quiz questions, 75 words |
| **ship and db** | 69 in new and changed text, and 47 that change over time. Some are in both numbers | All new and changed text, 164 of 351 quiz questions, about 43 words |
| **data** | 84 in new and changed text, and 47 groups of facts that change over time | All new and changed text, 75 quiz questions, 67 words |

"New and changed" means since commit `ed16c5e3`, the state at the last review.

- **Programs:** Python 3.12 and 3.14, pandas 3.1, PostgreSQL 16, SQLite, DuckDB 2.0, PySpark 4.3, dbt-core 1.12, FastAPI, C++, Git.
- **Second look:** every error above was found or repeated by the main reviewer, in the text of the site and with a source or a run.
- **Missing topics:** 15 files of reported questions were searched by word. 1,133 open postings of 60 employers were counted by a script on 2026-12-24: 974 developer, 93 DevOps, 40 data engineer, 26 data analyst. Five outside interview reports were opened.

## What was not checked

- **Not run:** the Java, Go, JavaScript and React examples. Also Docker, Kubernetes, Terraform, Helm, MySQL, SQL Server, Redis, MongoDB, Snowflake, Databricks, BigQuery, DAX, LookML and Tableau.
- **Not read:** 187 quiz questions in ship and db, about 330 in data, and most of the words in those three areas. Most of the unchanged topic text was only searched for versions, defaults and limits.
- **Not checked in data:** about 48 practice tasks, the SQL marked "tested" in unchanged text, and the texts about Domo, Hex, Sigma, ThoughtSpot, GA4 and Adobe.
- **Quiz answers and words** were mostly judged by reading. Not every one was compared with a source.
- **Interview reports:** Glassdoor, LeetCode, Medium and Reddit could not be opened. Outside evidence is thin, so the ranking rests mostly on the reports that the repo already has. The PracHub reports are edited with AI, and the TCS report is second-hand.
- **Postings:** the groups for data engineer and data analyst are small. Many titles are senior, and some jobs are outside the US.
- **Plans** were tested for the technical round with an empty history, not for single employers.
- **Text added during this check** (four commits up to `2c4cd5da`): the new parts about big data and warehouses were read, not looked up.

## The 10 most important fixes

1. **Isolation levels:** add dirty, non-repeatable and phantom reads and the fourth level to `db#isolation`. The site claims that it has this answer (`asked.js:326`).
2. **Authentication against authorization:** make it a question of its own, and lead the six rows to it.
3. **Merge conflicts:** add the question to `devops#gitsync`, lead rows 1126 and 1513 to it, and see that the plans show it.
4. **The singleton:** `__init__` runs again on every call (`interview/coding-topics-8.js:731`).
5. **`@retry` without brackets:** it fails silently (`interview/coding-topics-8.js:294`).
6. **The Snowflake filter:** no subquery on a very large table (`interview/bi-topics-2.js:210`).
7. **JWT:** add how to end a session early and where to keep the token to `web#web-jwt`.
8. **`--force-with-lease`:** it doesn't protect after a fetch (`interview/devops-topics-7.js:32`).
9. **The box riddle:** another box can decide it by luck (`interview/coding-topics-10.js:792` and `:800`).
10. **Task `gdb-tte-x1`:** P09 did return (`scen/gaps-data-biz.js:941`).
