# Snowflake beyond SQL and data shares; moving data off a legacy system: working notes (2026-12-23)

Notes for the session gaps-data-biz, written by the writer of these two topics. The drafts are `parts/snowflake.json` and `parts/legacy.json` in the session's scratch folder; both pass the part checker ("No problems found."). Every source was read on 2026-12-23 unless a line says otherwise. All companies, tables and numbers in the examples and exercises are made up.

## Snowflake beyond SQL, and data shares

- Subject: `snowflake-more` (new, group data, after `warehouse`), "Snowflake beyond SQL: Cortex, Streamlit and data shares". Quiz topic: `snowflake`.
- Section `gdb-snowflake`, "Snowflake beyond SQL: Cortex AI functions, Cortex Search, Streamlit and data shares": data-ai More important, solutions More important. Every deep part is More important. 38 sources.
- Questions: `gdb-snowflake-01` to `03` (data-ai More important: AI function cost, Cortex Search owner's rights, testing retrieval), `gdb-snowflake-04` to `06` (solutions More important: a share across regions, a secure view filter on the wrong account ID, a time zone split of daily counts).
- Terms: `cortex-ai-functions`, `cortex-search`, `streamlit-in-snowflake`, `secure-data-sharing`, `reader-account`, `snowflake-listing`, `bigquery-sharing`, `opensharing`.
- Exercise: `gdb-snowflake-x1` (debug, solutions More important): a listing whose refreshes into another region stopped.

### Why the tags

- Bold Orange, Snowflake Data Engineer (data engineer family, so data-ai), applied 2026-12-22: the posting's GenAI duties name Cortex Search, Cortex AI functions, retrieval quality evaluation and Streamlit in Snowflake apps, and requires at least one RAG or GenAI build. Its card expects a round on RAG and GenAI on Snowflake (inferred from the posting) and says no AI help is allowed in any interview. So More important for data-ai.
- Dune, Solutions Engineer (solutions family), applied 2026-12-22: customers receive Dune's tables as datashares in Snowflake, BigQuery, Databricks or S3, and the card expects a practical exercise such as onboarding a bank to a BigQuery datashare or debugging a missing-data complaint (inferred). So More important for solutions, for the share parts.

### Sources

Snowflake documentation:
- [Cortex AI Functions (including LLM functions)](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql): the list of functions; functions not marked as preview are generally available.
- [Release note 2025-06-02, Cortex AI Functions preview](https://docs.snowflake.com/en/release-notes/2025/other/2025-06-02-cortex-aisql-public-preview): AI_FILTER, AI_CLASSIFY, AI_AGG, AI_SUMMARIZE_AGG, AI_SIMILARITY and AI_COMPLETE in preview; AI_CLASSIFY with up to 500 labels. The URL keeps the 2025 name, Cortex AISQL.
- [Release note 2025-11-04, Cortex AI Functions GA](https://docs.snowflake.com/en/release-notes/2025/other/2025-11-04-cortex-aisql-operators-ga): AI_CLASSIFY, AI_TRANSCRIBE, AI_EMBED and AI_SIMILARITY generally available; AI_TRANSLATE, AI_EXTRACT and AI_SENTIMENT already were.
- [Release note 2025-11-21, AI_COMPLETE GA](https://docs.snowflake.com/en/release-notes/2025/other/2025-11-21-ai-complete-ga): AI_COMPLETE is the updated version of SNOWFLAKE.CORTEX.COMPLETE.
- [COMPLETE (legacy)](https://docs.snowflake.com/en/sql-reference/functions/complete-snowflake-cortex) and [CLASSIFY_TEXT (legacy)](https://docs.snowflake.com/en/sql-reference/functions/classify_text-snowflake-cortex): kept for backward compatibility; start new work with AI_COMPLETE and AI_CLASSIFY; both legacy functions "will be deprecated by the end of 2026".
- [Release note 2025-07-25, AI_SENTIMENT](https://docs.snowflake.com/en/release-notes/2025/other/2025-07-25-cortex-aisql-ai-sentiment): aspect-based sentiment for up to 10 aspects, five categories, and SENTIMENT still offered for a quick overall score.
- [AI_FILTER](https://docs.snowflake.com/en/sql-reference/functions/ai_filter) and [AI_AGG](https://docs.snowflake.com/en/sql-reference/functions/ai_agg): syntax, Boolean result, the optimization of 2 to 10 times on qualifying queries, and AI_AGG over more rows than one model context.
- [Privileges and access](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-privileges-and-access): USE AI FUNCTIONS (release note 2026-02-20), CORTEX_USER and AI_FUNCTIONS_USER (GA 2026-04-02), the PUBLIC defaults, model access through SNOWFLAKE.MODELS or CORTEX_MODELS_ALLOWLIST.
- [Cost](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-cost): token billing, about 4 characters per token, input and output tokens, the advice of a warehouse no larger than MEDIUM, AI_COUNT_TOKENS, METERING_DAILY_HISTORY with AI_SERVICES.
- [CORTEX_AI_FUNCTIONS_USAGE_HISTORY](https://docs.snowflake.com/en/sql-reference/account-usage/cortex_ai_functions_usage_history): hourly rows, columns, an update within 5 minutes, data from 2026-01-05.
- [Cross-region inference](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cross-region-inference): CORTEX_ENABLED_CROSS_REGION, its values, the default of ANY_REGION for organizations created after 2026-03-09 and a same-cloud geography for other accounts, what travels and where credits are charged.
- [Cortex Search overview](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview), [CREATE CORTEX SEARCH SERVICE](https://docs.snowflake.com/en/sql-reference/sql/create-cortex-search) and [Query a Cortex Search service](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/query-cortex-search-service): hybrid search, the syntax and defaults, the embedding model that cannot be changed, change tracking, privileges, cost parts, the 400 million row and 20 and 140 queries per second limits, the REST request fields, filters, and owner's rights.
- [Release note 2026-11-18, Retrieve Cortex Search GA](https://docs.snowflake.com/en/release-notes/2026/other/2026-11-18-cortex-search-retrieve-ga): CORTEX_SEARCH_RETRIEVE from SQL, one query or one per row with LATERAL (preview note 2026-10-23). Cortex Search itself has been GA since 2024-10-04 (release notes, read as a search summary).
- Streamlit in Snowflake: [About](https://docs.snowflake.com/en/developer-guide/streamlit/about-streamlit), [Owner's rights](https://docs.snowflake.com/en/developer-guide/streamlit/object-management/owners-rights), [Runtime environments](https://docs.snowflake.com/en/developer-guide/streamlit/app-development/runtime-environments), [Limitations](https://docs.snowflake.com/en/developer-guide/streamlit/limitations), and [Privileges](https://docs.snowflake.com/en/developer-guide/streamlit/object-management/privileges) (read as a search summary): the two runtimes, the container runtime GA on 2026-03-09, packages, Python versions, uploads, the content security policy, replication, and USAGE on the app, database and schema. Showing an app on an outside page went GA on 2026-09-15 (release note title, seen in a search summary).
- Sharing: [Introduction to Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro), [secure objects](https://docs.snowflake.com/en/user-guide/data-sharing-secure-views), [CURRENT_ACCOUNT](https://docs.snowflake.com/en/sql-reference/functions/current_account), [Cross-Cloud Auto-Fulfillment](https://docs.snowflake.com/en/collaboration/provider-listings-auto-fulfillment) and [sharing across regions](https://docs.snowflake.com/en/user-guide/secure-data-sharing-across-regions-platforms): no copies, who pays, reader accounts, direct shares limited to one region, secure views filtered by CURRENT_ACCOUNT() (which returns the account locator), SIMULATED_DATA_SHARING_CONSUMER, refreshes from 1 minute to 8 days, LISTING_REFRESH_HISTORY for 14 days, the daily failure email, the 10 TB default size limit.
- [MFA rollout](https://docs.snowflake.com/en/user-guide/security-mfa-rollout): phase 1 September 2025 to January 2026, phase 2 May to July 2026, phase 3 August to October 2026; dates may change; reader accounts, trial accounts and Snowflake Postgres are not covered.
- [Release note 2025-11-04, Snowflake CoWork GA](https://docs.snowflake.com/en/release-notes/2025/other/2025-11-04-snowflake-intelligence): what CoWork does; the URL keeps the earlier name, Snowflake Intelligence, and the sidebar lists a CoWork preview on 2025-08-01.
- [Release note 2025-05-30, Openflow GA](https://docs.snowflake.com/en/release-notes/2025/other/2025-05-30-openflow) and [About Openflow](https://docs.snowflake.com/en/user-guide/data-integration/openflow/about): GA with some connectors in preview; an integration service built on Apache NiFi with BYOC and Snowflake deployments (the Snowflake deployments GA on 2025-11-04, from the release note title).

Other vendors:
- [Google Cloud: Introduction to BigQuery sharing](https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction) and [BigQuery release notes](https://docs.cloud.google.com/bigquery/docs/release-notes): "BigQuery sharing (formerly Analytics Hub)", renamed 2025-04-09; linked datasets, who pays, egress controls.
- [Databricks: OpenSharing](https://docs.databricks.com/aws/en/delta-sharing/) and [Databricks press release of 2026-06-10](https://www.databricks.com/company/newsroom/press-releases/databricks-announces-opensharing): the new name for Delta Sharing, hosted by the Linux Foundation; Databricks-to-Databricks and open sharing, history sharing, egress fees.
- Dune: [Datashare](https://dune.com/docs/datashare/datashare), [Datashare FAQs](https://dune.com/docs/datashare/datashare-faqs) and [Changelog](https://dune.com/docs/changelog.md): the four targets and the identifiers each needs, freshness by plan, the 5-minute Databricks default (October 2026), the Datashare status page section (February 2026) and table health in the app (December 2026).

### What I could not confirm

- The date Snowflake Intelligence became Snowflake CoWork. A search summary of Snowflake's press release says June 2026 at Snowflake Summit ("formerly Snowflake Intelligence"); snowflake.com refused automated reads (HTTP 403). The docs confirm only the new name. The part says "renamed in June 2026".
- The GA dates of AI_FILTER and AI_AGG. Their pages carry no preview banner, which by the docs' rule means GA, but no dated release note was found. The part does not give a date for them.
- AI_EXTRACT's exact GA date. The 2025-11-04 note says it was already GA; a search summary says 2025-10-16. The part says "GA by 2025-11-04".
- A built-in way to evaluate Cortex Search. The docs read show none, so the part teaches a golden set with recall at 5 and links Does the AI work? Test sets and graders.
- The code call a Streamlit app uses to read a secret. The part states only that secrets attach to the app object with an external access integration.
- The SQL code blocks were checked against the docs but not run, because no Snowflake account was used.

## Moving data off a legacy system

- Subject: `legacy-move` (new, group data), "Moving data off a legacy system". Quiz topic: `legacymove`.
- Section `gdb-legacy`, "Moving data off a legacy system: discovery, field maps, patient matching and mainframe files": solutions More important, data-ai More important. The REDEFINES and OCCURS part is Less important; every other deep part is More important. 15 sources.
- Questions: `gdb-legacy-01` (solutions: contract and send log disagree), `gdb-legacy-02` (solutions and data-ai: what matching counts prove), `gdb-legacy-03` (data-ai: two rows with one name and birth date before an import that cannot be undone), `gdb-legacy-04` (data-ai: lowering a match threshold), `gdb-legacy-05` (solutions: a mainframe file sent in text mode), `gdb-legacy-06` (solutions: decoding a packed decimal field). All More important.
- Terms: `copybook`, `ebcdic`, `packed-decimal`, `patient-matching`, `empi`, `patient-overlay`, `data-profiling`.
- Exercises: `gdb-legacy-x1` (SQL, solutions and data-ai More important): reconcile an old and a new claims table where counts by client hide a missing and a duplicated claim. `gdb-legacy-x2` (Python, solutions Less important): decode a 24-byte EBCDIC record with two packed decimal fields.

### Why the tags

- Machinify, Migration Discovery Analyst (implementation family, so solutions), applied by 2026-12-23: the job moves the merged companies' clients from legacy platforms onto the Machinify Platform. The card marks the hiring manager round (discovery and requirements), a possible work sample and migration and data readiness as More important (inferred from the posting).
- Oddball, Integration Engineer (implementation family, so solutions), applied by 2026-12-23: the card's technical interview covers integrations, REST and data files, and the posting asks for data mapping and ingestion of CMS data files to replace legacy Medicare claims processing, with COBOL or mainframe experience a plus. The REDEFINES and OCCURS part and the decoding exercise are Less important, because no round is known to ask for code on mainframe files.
- EverHealth, Data Engineer (data engineer family, so data-ai), applied by 2026-12-23: the card's likely technical question is the design of a load for a new practice's export from its old EHR, with pushes on a file sent twice, patients who share a name and date of birth, and an import that cannot be undone.

### Sources

- [Machinify: Migration Discovery Analyst](https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009): discovery sources, requirement documents, workarounds, Jira tickets linked to requirements, mail room readiness, letter checks after go-live.
- [Oddball: Integration Engineer](https://job-boards.greenhouse.io/oddball/jobs/8213812003): data mapping and ingestion of CMS data files, REST APIs, AWS pipelines, troubleshooting data during testing, COBOL or mainframe experience a plus.
- [DrChrono: Importing Data into DrChrono, Official FAQ](https://support.drchrono.com/help/360024272832) (last modified 2025-01-14): formats per data type, no billing data, duplicates on first name, last name and birth date skipped by default, a name and/or birth date match updates an existing patient, imported records cannot be removed, about three weeks, Box.com or SFTP.
- [The Sequoia Project: A Framework for Cross-Organizational Patient Identity Management](https://sequoiaproject.org/wp-content/uploads/2018/06/The-Sequoia-Project-Framework-for-Patient-Identity-Management-v31.pdf) (2018): the three steps, blocking and the 100 million comparisons example, deterministic and probabilistic matching, false positives and negatives, overlays, default values, thresholds and weights.
- [HL7 FHIR R4: Patient $match](https://hl7.org/fhir/R4/patient-operation-match.html): candidates from a master patient index with a score from 0 to 1 and a match grade.
- [ONC: Today's the day for Project US@](https://healthit.gov/blog/health-data/todays-the-day-for-project-us/) (2022-01-07): a common specification for US patient addresses that supports matching.
- IBM Enterprise COBOL 6.4: [examples of numeric data](https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari20e.html) (the bytes of +1234 and -1234 as DISPLAY, COMP-3 and BINARY), [formats for numeric data](https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari09.html), [sign representation](https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/ref/rpari25.html), [controlling how numeric data is stored](https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=arithmetic-controlling-how-numeric-data-is-stored). Read as search summaries only: [defining numeric data](https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=arithmetic-defining-numeric-data) (the V takes no storage), [REDEFINES](https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=entry-redefines-clause) and [OCCURS](https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=entry-occurs-clause).
- [IBM z/OS Basic Skills: data set record formats](https://www.ibm.com/docs/en/zos-basic-skills?topic=set-data-record-formats): F, FB, V, VB and U, and the 4-byte RDW whose first 2 bytes hold the record length, RDW included.
- [AWS DMS: data validation](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html): row-by-row comparison by primary key, the failure types RECORD_DIFF, MISSING_SOURCE and MISSING_TARGET, and no support for consolidating several databases into one.
- EBCDIC code pages 037, 1140 and 1047 from IBM's Db2 for z/OS internationalization guide, read as a search summary. Python's codecs were checked directly: python3 3.14.2 decodes `cp037`, `cp500` and `cp1140` and has no `cp1047`.

### How the exercises were checked

- `gdb-legacy-x1`: the model query ran in sqlite3 3.54.0 (the installed version, not the 3.51 the brief names) on exactly the exhibit rows, with `.headers on`, `.separator " | "` and `.nullvalue (null)`; the `result` field is the printed output. A second query by client confirmed the point of the exercise: Acme has 3 rows on both sides but totals of 50,050 and 28,100 cents.
- `gdb-legacy-x2`: the model ran in python3 3.14.2 with `-I`; the test bytes were built with Python's `cp037` codec and a small packer, and the `result` field is the printed output. The worked example's bytes (C0009310, NGUYEN, +88.10, +3) and the text-mode corruption (`01 23 45 6C` becomes `01 83 E1 25` through the cp037 and Latin-1 tables) were computed the same way.

### What I could not confirm

- IBM's own advice to move such files in binary mode: IBM's FTP support page refused automated reads (HTTP 403). The part gives the reason and the Python demonstration instead of quoting IBM.
- Which matching error is worse. Sources define both; the part says both harm care and does not rank them.

## Left out, for both topics

- Snowflake data clean rooms, data exchanges and Native Apps; Cortex Analyst and Cortex Agents beyond a mention (covered by Metric definitions and Data for AI tools); model lists and per-model credit prices (they change often); Batch Cortex Search (GA 2026-05-18, seen only as a release note title).
- Medicare claims data and the Common Working File, which the Oddball card lists as a separate gap; vendor tools that convert copybook files; clinic billing data, which DrChrono cannot import; real matching weights; code page 1047 and variable-length records in the decoding exercise.

## Changes suggested for existing site text

- `site/data/interview/dataeng-topics-3.js`, the Secure Data Sharing row in "Snowflake streams, tasks, Snowpipe, Time Travel, clones and sharing": add that Cross-Cloud Auto-Fulfillment copies data to other regions on a 1 minute to 8 day schedule, paid by the provider. Source: Snowflake's auto-fulfillment page.
- `site/data/guide/changes.js`, `chg-warehouse`: add that the password phases do not cover reader accounts, trial accounts or Snowflake Postgres, and that LEGACY_SERVICE users move to SERVICE. Source: Snowflake's MFA rollout page.
- `site/data/card/dune-solutions-engineer.js` and the Dune card: "Delta Sharing" is now OpenSharing (2026-06-10). Source: Databricks' docs and press release.
- Term matches that are too broad, found while checking which words the glossary underlines (`site/gloss.js` matches every spelling on every page unless a card is marked local, and treats the first letter of a spelling as either case unless the spelling is all capitals). Each should keep only a specific spelling or be marked local:
  - `a-record` in `site/data/t/networking.js`: its spelling "A record" also matches the everyday phrase "a record", so any page that says "a record" shows the DNS definition. Mark it local to the networking topics. This is the one most worth fixing.
  - `governance-profile` in `site/data/t/products.js` matches "profile" and "profiles"; `token-scope` in `site/data/t/web.js` matches "scope" and "scopes"; `field-mapping` (Outreach) matches the plain phrase "field mapping".
  - `open-ended-question` in `site/data/t/discovery.js` matches "open question", which in project writing usually means a question not yet answered.
  - `db-snapshot` and `dms` in `site/data/t/databases.js` match "snapshot" (Iceberg snapshots, for example) and "full load"; `playbook` in `site/data/t/support.js` matches any "playbook"; `http-status-code` in `site/data/t/networking.js` matches "status codes" of any kind.
  - `http-redirect` in `site/data/t/webbase.js` matches "301" at the start of a number such as 301,870. The rule in `gloss.js` that skips numbers looks only at the text before the number; it could also skip a number followed by a comma and a digit.
  - Both parts were reworded so that none of these fire in them.
