# Map: IT and DB rows against the site (2026-12-23)

Area: end-user IT and Windows (Active Directory, Windows troubleshooting, Microsoft 365, Entra ID and Intune, PC hardware, tickets, remote support), databases (SQL, slow queries, distributed data) and the database vendors' own products. Rows: `bank-ITDB.tsv`, 58 rows, families IT (16) and DB (42).

## 1. Summary

- Rows scored: 58.
- Before: Covered 24, Shallow 19, Missing 15.
- After: Covered 55, Shallow 3, Missing 0.
- Follow-up chains added: 9 (db#window, db#nosql for Snowflake, db#redis, db#mongo, db#cap, and new rows on db#plans, db#login, db#joins, db#grouping). 23 new `next` rows, 5 new `deep` rows.
- Interview topics added: 3 in the Databases interview guide (`db#redis`, `db#mongo`, `db#cap`), with 16 new sources and 1 new source group.
- Guide text added: 5 new h3 blocks in my IT sections (blue screens and crashing apps; Outlook and Exchange Online; a sign-in prompt nobody asked for, and phishing; Teams adoption and Power Platform; helping a user remotely or over the phone), 4 extended blocks (printers, Windows 11 and UEFI, Intune, tickets), 1 new bullet in `sup-db`.
- Quiz items added: 23 (`its-19` to `its-30`, `db-70` to `db-78`, `sup-sql-01`, `sup-sql-02`).
- Term cards added: 23 (14 in `t/itsupport.js`, 9 in `t/databases.js`).
- Tags: 1 changed (`db#window` Less to More). 8 new tagged items: 5 new guide h3 blocks (4 More, 1 Less) and 3 new interview topics (all Less, each with a `why`).

## 2. Topic table, sorted by row count

C/S/M = Covered, Shallow, Missing.

| Topic | Rows | Role groups | Before | After | Site items | Tag before, after |
|---|---|---|---|---|---|---|
| SQL screens and timed tests | 6: TSEA-18, TSEC-39, TSEC-47, TSED-01, TSED-16, TSED-20 | TSE | 5/1/0 | 6/0/0 | scen/sql.js, db#joins, db#grouping (new next row on CASE), db#window | sql subject More (unchanged); db#window Less, More |
| Slow queries and plans | 5: TSEA-40, SRE-98, TSEC-52, TSEC-53, TSED-10 | TSE, SRE | 3/2/0 | 5/0/0 | db#plans (2 new next rows), db#indexes, db#slowcase | db#plans More (unchanged) |
| Redis | 5: TSED-44, TSED-45, TSED-46, TSED-47, TSED-48 | TSE | 0/1/4 | 4/1/0 | db#redis (new), db-70 to db-72, 4 new terms | new: Less (More if the employer makes Redis) |
| Blue screens and crashing apps | 4: IT-32, TSEC-32, TSEC-22, TSEC-28 | IT, TSE | 0/2/2 | 4/0/0 | it-pc "Blue screens and apps that crash" (new), its-19 to its-22 | new: More |
| SQL basics and join types | 3: TSEA-25, TSEC-45, TSEC-46 | TSE | 2/1/0 | 3/0/0 | db#joins (new next row on join kinds), sup-sql-01, sup-sql-02 | db#joins More (unchanged) |
| SQL or NoSQL, database basics | 3: TAM-18, TAM-48, TSED-56 | TAM, TSE | 3/0/0 | 3/0/0 | db#dbtypes, db#parts, db#acid | unchanged |
| Account lockout | 3: IT-35, IT-36, TSEC-31 | IT, TSE | 3/0/0 | 3/0/0 | it-accounts, sup-osbasics | unchanged |
| Outlook and Exchange | 3: IT-39, TSEC-12, TSEC-13 | IT, TSE | 0/0/3 | 3/0/0 | it-m365 "Outlook and Exchange Online" (new), its-23 to its-25 | new: More |
| Window functions | 2: TSEC-48, TSEC-54 | TSE | 1/1/0 | 2/0/0 | db#window (3 new next rows), existing sql.js items | Less, More |
| Data on many machines: CAP and consistent hashing | 2: SRE-92, ZH-02 | SRE | 0/0/2 | 2/0/0 | db#cap (new), db-77, db-78 | new: Less |
| MongoDB | 2: TAM-16, TSED-13 | TAM, TSE | 0/2/0 | 2/0/0 | db#mongo (new), db-73, db-74 | new: Less |
| Snowflake | 2: TSED-18, TSED-59 | TSE | 1/1/0 | 2/0/0 | db#nosql (3 new next rows, 1 deep), dai-cloud, db-75 | db#nosql Less (unchanged) |
| Spark and Databricks | 2: TSED-33, TSED-34 | TSE | 2/0/0 | 2/0/0 | sup-spark, sup-hadoop (not mine) | unchanged |
| Phishing and a stolen sign-in | 2: IT-37, IT-45 | IT | 0/0/2 | 2/0/0 | it-m365 "A sign-in prompt nobody asked for, and phishing" (new), its-26, its-27 | new: More |
| Teams and Power Platform | 2: TAM-22, TAM-32 | TAM | 0/1/1 | 1/1/0 | it-m365 "Teams adoption and Power Platform" (new) | new: Less |
| A PC that will not start | 2: IT-02, IT-21 | IT | 2/0/0 | 2/0/0 | it-pc table | unchanged |
| Tickets | 2: IT-33, IT-09 | IT | 1/1/0 | 2/0/0 | it-tickets (new callout on ticketing software), support#u-queue | unchanged |
| Remote help and phone walk-through | 2: IT-17, IT-27 | IT | 0/2/0 | 2/0/0 | it-tickets "Helping a user remotely or over the phone" (new), its-29 | new: More |
| PostgreSQL row level security | 1: TSEA-19 | TSE | 0/0/1 | 1/0/0 | db#login (3 new next rows, 1 deep), db-76 | db#login Less (unchanged) |
| Elastic partners | 1: TAM-44 | TAM | 0/1/0 | 0/1/0 | se#partner (not mine) | unchanged |
| Intune | 1: IT-44 | IT | 0/1/0 | 1/0/0 | it-m365 Intune block (3 new bullets), its-28 | Less (unchanged) |
| A slow PC | 1: IT-47 | IT | 1/0/0 | 1/0/0 | it-pc table | unchanged |
| Printers | 1: IT-38 | IT | 0/1/0 | 1/0/0 | it-pc printers block (new USB bullet) | Less (unchanged) |
| UEFI and BIOS | 1: TSEC-20 | TSE | 0/1/0 | 1/0/0 | it-pc Windows 11 block (new UEFI bullet), its-30 | Less (unchanged) |

## 3. Row table

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| TSEA-18 | How strong is your SQL (screen) | SQL screens | db#joins, db#grouping, db#window, scen/sql.js | Covered | same | Covered |
| TSEC-39 | SQL coding | SQL screens | scen/sql.js, db#joins, db#grouping | Covered | same | Covered |
| TSEC-47 | Two SQL queries, then rewrite a nested subquery with CASE | SQL screens | db#grouping (CASE only in a note) | Shallow | db#grouping next "rewrite several subqueries ... as one query" | Covered |
| TSED-01 | Online test: an SQL query and a Bash script | SQL screens | scen/sql.js, support#r-code | Covered | same | Covered |
| TSED-16 | Medium to hard SQL problems | SQL screens | scen/sql.js | Covered | same | Covered |
| TSED-20 | Timed round with medium SQL | SQL screens | scen/sql.js | Covered | same | Covered |
| TSEA-25 | Basic SQL concepts | SQL basics | db practice, term sql | Covered | same | Covered |
| TSEC-45 | What SQL is and what it is for | SQL basics | term sql, db#parts | Covered | same | Covered |
| TSEC-46 | What types of join exist | SQL basics | db#joins (inner and left only) | Shallow | db#joins next "What kinds of join are there?", sup-sql-01, sup-sql-02 | Covered |
| TSEC-48 | Window function questions | Window functions | db#window (Less, no follow-ups) | Shallow | db#window (More) with 3 next rows | Covered |
| TSEC-54 | RANK and DENSE_RANK, then a two-part query | Window functions | db#window table, sql.js items, scen exercise | Covered | db#window next "second highest salary" | Covered |
| TSEA-40 | Speed up a query that joins several tables | Slow queries | db#plans, db#indexes | Shallow | db#plans next "speed up a query that joins several tables", "nested loop, hash and merge joins" | Covered |
| SRE-98 | SQL challenges on optimizing complex queries | Slow queries | db#plans, db#indexes | Shallow | same plus the two new db#plans next rows | Covered |
| TSEC-52 | A database troubleshooting scenario | Slow queries | db#slowcase, db scenarios | Covered | same | Covered |
| TSEC-53 | Follow-ups on indexing and optimization | Slow queries | db#indexes with next and deep | Covered | same | Covered |
| TSED-10 | Optimize a slow database | Slow queries | db#slowcase | Covered | same, plus db#mongo | Covered |
| TAM-18 | Generic SQL and NoSQL questions | SQL or NoSQL | db#dbtypes, db#parts | Covered | same | Covered |
| TAM-48 | SQL versus NoSQL | SQL or NoSQL | db#dbtypes | Covered | same | Covered |
| TSED-56 | Database basics and core concepts | SQL or NoSQL | db#parts, db#acid, db#keys | Covered | same | Covered |
| SRE-92 | Consistent hashing and the CAP theorem | CAP | nothing | Missing | db#cap (q, a, table, checks, 3 next rows), db-77, db-78 | Covered |
| ZH-02 | Keep session counts consistent across many machines | CAP | nothing | Missing | db#cap next "keep counts right when the work runs on many machines" | Covered |
| TSED-44 | How AOF persistence works | Redis | db#nosql (one Redis row) | Missing | db#redis q and a, table, deep rows on AOF repair and multi-part AOF, db-70 | Covered |
| TSED-45 | How high availability works in Redis | Redis | db#nosql check on replicas | Shallow | db#redis next "How does high availability work in Redis?", db-72 | Covered |
| TSED-46 | How Redis clustering works | Redis | nothing | Missing | db#redis next "How does Redis Cluster split the data?", db-71 | Covered |
| TSED-47 | Why one data type over another, digging deeper | Redis | nothing | Missing | db#redis next "Why choose one data type over another?" and deep row on memory | Covered |
| TSED-48 | Lab task: set up a lab and share results (topic only) | Redis | nothing | Missing | db#redis deep row: a Sentinel failover lab to run and record | Shallow |
| TAM-16 | What you know about MongoDB Atlas | MongoDB | support#s-laptop, db#nosql | Shallow | db#mongo q and a, next "What is Atlas, in one minute?", db-73 | Covered |
| TSED-13 | Questions on indexing (MongoDB) | MongoDB | db#nosql (ESR, COLLSCAN), db-67 | Shallow | db#mongo table and checks (explain numbers, ESR, Performance Advisor) | Covered |
| TSED-18 | Questions on the Snowflake platform | Snowflake | dai-cloud, support#s-morning, support#s-load | Covered | same | Covered |
| TSED-59 | SQL query analysis and optimization (Snowflake) | Snowflake | db#nosql Snowflake row, dai-cloud | Shallow | db#nosql next rows on the query profile, spilling, UNION; deep on pruning; db-75 | Covered |
| TSED-33 | Spark and Hive partitioning | Spark | sup-spark, sup-hadoop | Covered | same | Covered |
| TSED-34 | Spark architecture and tuning | Spark | sup-spark | Covered | same | Covered |
| TSEA-19 | Explain Postgres row level security | RLS | only Power BI RLS | Missing | db#login next rows on RLS, Supabase, WITH CHECK; deep on policy speed; db-76 | Covered |
| TAM-44 | Elastic's partner network as an advantage | Elastic partners | se#partner | Shallow | same | Shallow |
| IT-35 | Account keeps locking with the right password | Lockout | sup-osbasics, it-accounts | Covered | same | Covered |
| IT-36 | What shows an AD account is locked, and unlock steps | Lockout | it-accounts table | Covered | same | Covered |
| TSEC-31 | Forgot password and locked out of AD | Lockout | it-accounts | Covered | same | Covered |
| IT-32 | What to do about a blue screen | Blue screens | it-pc table row | Shallow | it-pc "Blue screens and apps that crash", its-19 | Covered |
| TSEC-32 | Event Viewer or dump files for a blue screen | Blue screens | Event Viewer named only | Missing | same h3 (dump paths, WinDbg `!analyze -v`, Event Viewer), its-20 | Covered |
| TSEC-22 | A customer's app keeps crashing: debug it | Blue screens | sup-osbasics, generic method | Shallow | same h3 with a 60-second answer, its-21 | Covered |
| TSEC-28 | Software conflicts that crash an app at launch | Blue screens | nothing | Missing | same h3 (clean boot, DISM and SFC, app dumps), its-21, its-22 | Covered |
| IT-39 | Recover mail deleted from Deleted Items; online vs offline | Outlook | nothing | Missing | it-m365 "Outlook and Exchange Online" (Recoverable Items, cached mode), its-23, its-24 | Covered |
| TSEC-12 | What free/busy is | Outlook | nothing | Missing | same h3, free/busy bullet, term free-busy | Covered |
| TSEC-13 | What Autodiscover is | Outlook | nothing | Missing | same h3, Autodiscover bullet, its-25 | Covered |
| IT-37 | Unrequested sign-in prompts; why a reset is not enough | Phishing | it-m365 MFA bullet | Missing | it-m365 "A sign-in prompt nobody asked for, and phishing" with 60-second answer, its-26 | Covered |
| IT-45 | Signs of spam or phishing | Phishing | nothing | Missing | same h3, phishing bullet (CISA), its-27 | Covered |
| IT-44 | Enroll a device in Intune; configuration and Conditional Access | Intune | it-m365 Intune block (2 bullets) | Shallow | 3 new bullets (enrollment, configuration and compliance, Conditional Access), its-28 | Covered |
| TAM-22 | Help a customer make a Teams rollout a success | Teams | se#tam | Shallow | it-m365 "Teams adoption and Power Platform" with a 60-second answer | Covered |
| TAM-32 | A question on Power Platform (topic only) | Teams | nothing | Missing | same h3, Power Platform bullet (environments, data policies) | Shallow |
| IT-02 | A computer that will not power on | PC start | it-pc table and answer | Covered | same | Covered |
| IT-21 | Power but a black screen | PC start | it-pc table, its-07 | Covered | same | Covered |
| IT-47 | A slow computer | Slow PC | it-pc table | Covered | same | Covered |
| IT-38 | A USB printer will not connect | Printers | it-pc printers block | Shallow | new USB printer bullet | Covered |
| TSEC-20 | Why UEFI replaced BIOS | UEFI | it-pc (UEFI named), term bios-uefi | Shallow | new UEFI bullet (GPT, MBR limit, Secure Boot), its-30 | Covered |
| IT-33 | Rank competing tickets | Tickets | it-tickets answer, support#u-queue | Covered | same | Covered |
| IT-09 | Experience with ticketing software | Tickets | it-tickets (no answer frame) | Shallow | it-tickets callout "If they ask about ticketing software" | Covered |
| IT-17 | Walk someone through a fix by phone | Remote | it-hire story frame | Shallow | it-tickets "Helping a user remotely or over the phone" with a 60-second answer (frame, not a work story) | Covered |
| IT-27 | Video answers, then remote into a PC and work tickets | Remote | nothing on remote tools | Shallow | same h3 (Quick Assist, Remote Help, scams, the hands-on test), its-29 | Covered |

## 4. Every edit

Interview guide `db` (window.INTERVIEW.db):

- `site/data/interview/db-sources.js`: new source group "Data on many machines" in `sourceGroups`. New sources: `pg_joinplan` (postgresql.org planner-optimizer), `pg_rls` (ddl-rowsecurity), `sb_rls` (Supabase row level security), `pg_winfn` (functions-window), `sf_qp` (Snowflake query profile), `sf_spill` (Snowflake spilling), `rd_pers`, `rd_sent`, `rd_clus`, `rd_info`, `rd_types` (redis.io), `mg_atlasip`, `mg_pa`, `mg_skey` (mongodb.com), `cas_dyn` (cassandra.apache.org), `cap_brewer` (InfoQ article by Eric Brewer). All are used.
- `site/data/interview/db-topics-3.js`:
  - `window`: imp less to more, new `why`. Sources: none new.
  - new topic `redis` (group engines, Less, basis know): what, why, table of RDB, AOF, Sentinel, Cluster, 4 checks (`INFO persistence`, `INFO replication`, `SENTINEL get-master-addr-by-name`, `redis-cli -c`), terms, q and a. Sources: rd_pers, rd_sent, rd_clus, rd_info.
  - new topic `mongo` (group engines, Less, basis know): table (Atlas access list, slow query, election, shard key), 3 checks, q and a on a slow Atlas cluster. Sources: mg_atlasip, mg_pa, mg_plan, mg_esr, mg_elec, mg_skey, mg_shard.
  - new topic `cap` (group copies, Less, basis know): table (CAP, consistent hashing, quorum, hash slots), 3 checks, q and a. Sources: cap_brewer, cas_dyn, rd_clus.
- `site/data/interview/db-topics-4.js` (MORE):
  - `plans`: 2 next rows (a query that joins several tables; nested loop, hash and merge joins). Sources: pg_explain, pg_joinplan.
  - `login`: 3 next rows (what RLS is; a Supabase user sees an empty table; an insert fails on a policy) and 1 deep row (policy speed, `(select auth.uid())`). Sources: pg_rls, sb_rls.
  - `joins`: 1 next row (kinds of join). Source: pg_sel.
  - `grouping`: 1 next row (conditional aggregation with CASE and FILTER). Source: pg_agg.
  - `window` (new key): 3 next rows (second highest with dense_rank; running total and the default frame; lag and lead). Sources: pg_win, pg_winfn.
  - `nosql` (new key): 3 next rows (slow Snowflake query; spilling; UNION versus UNION ALL), 1 deep row (partitions scanned). Sources: sf_prof, sf_qp, sf_queue, sf_spill.
  - `redis` (new key): 3 next rows (high availability; Cluster; data types), 4 deep rows (AOF repair, multi-part AOF, memory by type, a lab plan). Sources: rd_sent, rd_rep, rd_clus, rd_types, rd_pers.
  - `mongo` (new key): 3 next rows (Atlas in one minute; elections; shard key). Sources: mg_atlasip, mg_pa, mg_elec, mg_roll, mg_skey.
  - `cap` (new key): 3 next rows (counts across machines; W + R > RF; Redis Cluster versus a ring). Sources: cas_dyn, rd_clus.

Guide sections:

- `site/data/guide/dc-tech.js`, `it-pc`: new In-one-minute bullet; new h3 "Blue screens and apps that crash" (More) with 6 bullets, a 60-second answer and key terms; new USB printer bullet; new UEFI bullet in "Windows 11, and setting up new PCs"; 6 new links in Sources; 2 new Check-yourself questions; `sub`, `when` and `sources` (8 to 14) updated. Sources: learn.microsoft.com stop-code-error-troubleshooting, support.microsoft.com clean boot, support.microsoft.com System File Checker, learn.microsoft.com collecting-user-mode-dumps, learn.microsoft.com windows-and-gpt-faq, learn.microsoft.com oem-secure-boot.
- `site/data/guide/dc-tech.js`, `it-m365`: intro paragraph updated (it said no report asks about Entra ID, Intune or MFA; 2026 vendor rows now do); new h3 "Outlook and Exchange Online: deleted mail, cached mode, Autodiscover and free/busy" (More) with a 60-second answer and key terms; new h3 "A sign-in prompt nobody asked for, and phishing" (More) with a 60-second answer and key terms; 3 new Intune bullets (enrollment, configuration and compliance, Conditional Access); new h3 "Teams adoption and Power Platform, for customer success roles" (Less) with a 60-second answer and key terms; 14 new links in Sources; 3 new Check-yourself questions; `sub`, `when` and `sources` (7 to 21) updated. Sources: Recoverable Items folder, Cached Exchange Mode, Autodiscover, Sharing in Exchange Online, Sharing policies, Report suspicious activity (howto-mfa-mfasettings), number matching, revoke user access, CISA phishing, Intune enrollment guide, Intune compliance, Teams adoption, Power Platform environments, Power Platform data policies.
- `site/data/guide/dc-tech.js`, `it-tickets`: new callout "If they ask about ticketing software" (frame, no invented experience); new h3 "Helping a user remotely or over the phone" (More) with 5 bullets, a 60-second answer marked as a shape to replace with a real case, and key terms; 2 new links in Sources; 1 new Check-yourself question; `sub`, `when` and `sources` (5 to 7) updated. Sources: learn.microsoft.com Quick Assist, learn.microsoft.com Remote Help.
- `site/data/guide/support.js`, `sup-db`: new "Database companies" bullet in Worth knowing, linking `db#t-redis`, `db#t-mongo`, `db#t-nosql`, `db#t-cap` by title.

Quiz items:

- `site/data/q/itsupport.js`: its-19 (first step on a blue screen, More), its-20 (minidump and `!analyze -v`, Less), its-21 (clean boot result, More), its-22 (DISM then SFC, Less), its-23 (Recoverable Items, More), its-24 (Cached Exchange Mode, Less), its-25 (Autodiscover, Less), its-26 (revoke sessions after a takeover, More), its-27 (phishing signs, More), its-28 (no compliance policy counts as compliant, Less), its-29 (Quick Assist code and consent, More), its-30 (UEFI and GPT, Less). Each `s` is the Microsoft or CISA page above.
- `site/data/q/databases.js`: db-70 (AOF everysec), db-71 (Cluster hash tags), db-72 (three Sentinels), db-73 (Atlas IP access list), db-74 (growing shard key), db-75 (Snowflake spilling), db-76 (RLS with no policy), db-77 (modulo hashing versus consistent hashing), db-78 (W + R > RF). All Less for support.
- `site/data/q/sql.js` (added only, roles support): sup-sql-01 (FULL OUTER JOIN to find rows without a partner, More), sup-sql-02 (self join with LEFT JOIN, Less). Source: postgresql.org sql-select.

Term cards:

- `site/data/t/itsupport.js`: stop-code, minidump, clean-boot, system-file-checker, recoverable-items, cached-exchange-mode, autodiscover, free-busy, mfa-fatigue, revoke-sessions, compliance-policy, quick-assist, remote-help, phishing.
- `site/data/t/databases.js`: redis-rdb, redis-aof, redis-sentinel, redis-hash-slot, mongodb-replica-set, mongodb-shard-key, cap-theorem, consistent-hashing, read-write-quorum. Aliases that would clash were left out ("Sentinel" alone, which is also Microsoft's security product; "CAP" alone; "shard", which is the Kinesis and OpenSearch card).

Files I did not need to touch: db-review.js, db-patterns.js, db-scenarios.js, db-practice.js, `it-hire`, `it-accounts`, `it-apps`.

## 5. Tag changes and new tags, with evidence

| Item | Old | New | Evidence |
|---|---|---|---|
| db#window (interview topic) | Less | More | TSEC-48 and TSEC-54 (two rounds, one with RANK and DENSE_RANK); db-sql is the most frequent database tag in the bank (17 rows); depth file lists window functions in db-sql at support-screen level. |
| it-pc "Blue screens and apps that crash" (new) | none | More | IT-32, TSEC-22, TSEC-28, TSEC-32: 4 rows from 2 sources (glassdoor and other); win-os has 7 rows bank-wide and the depth file names "first steps on a blue screen" in A+ Core 2 software troubleshooting. |
| it-m365 "Outlook and Exchange Online" (new) | none | More | IT-39, TSEC-12, TSEC-13: 3 rows from 2 sources (vendor list and another report). |
| it-m365 "A sign-in prompt nobody asked for, and phishing" (new) | none | More | IT-37, IT-45 (2 rows) but core: the depth file puts phishing response and MFA recovery in A+ Core 2 Security and MD-102. |
| it-tickets "Helping a user remotely or over the phone" (new) | none | More | IT-17, IT-27 in my slice, 4 it-remote rows bank-wide; the depth file names remote assistance tools and user consent (MD-102 Remote Help). |
| it-m365 "Teams adoption and Power Platform" (new) | none | Less | TAM-22, TAM-32: 2 rows, both from one employer's customer success interviews; not core for IT support. |
| db#redis (new) | none | Less | TSED-44 to TSED-48: 5 rows, but all from one interview at Redis itself; `why` says More if the employer makes Redis. |
| db#mongo (new) | none | Less | TAM-16, TSED-13: 2 rows, both from MongoDB itself. |
| db#cap (new) | none | Less | SRE-92, ZH-02: 2 rows, both SRE. |

No item was tagged Can skip. Existing Less tags on db#login, db#nosql, the Intune block, the printers block and the Windows 11 block stay Less (1 or 2 rows each, not core).

## 6. Top 5 topics to study first in this area

1. Window functions, joins and grouping (db#window, db#joins, db#grouping in the Databases interview guide, plus the SQL subject): SQL is the most reported database subject for support screens, and the new follow-ups (second highest, running totals, CASE rewrites, join kinds) are what the screens ask.
2. Slow queries and plans (db#plans, db#indexes, db#slowcase): 5 rows, and the follow-ups on many-table joins and join types are now there.
3. Blue screens and apps that crash (guide section "Desktops, laptops, printers and devices"): 4 rows across IT and vendor support, with Event Viewer, dumps, clean boot and DISM then SFC.
4. Outlook and Exchange Online, and the stolen sign-in (guide section "Microsoft 365, Entra ID and Intune"): 5 rows together; Recoverable Items, cached mode, Autodiscover, and why a password reset is not enough.
5. Helping a user remotely or over the phone (guide section "Tickets, priorities and changes"): IT interviews test it hands-on; know Quick Assist consent, Remote Help, and the scam warning. Vendor products (Redis, MongoDB, Snowflake) come first only when the employer makes them.

## Shared file changes for the coordinator

1. `site/data/subjects.js`, group `db`: add a new subject after `db-server`:

```js
    { id: 'db-products', name: 'Database products: Redis and MongoDB', can: 'Explain how Redis keeps data and fails over, and where to start with a slow MongoDB Atlas cluster.',
      read: 'db#redis db#mongo', also: 'sup-an', topics: 'databases', find: '\\bRedis\\b|MongoDB|\\bAtlas\\b|Sentinel|shard key|hash slot|replica set|\\bAOF\\b|\\bRDB\\b' },
```

   `also: 'sup-an'` points to the OpenSearch block (cluster health) for Elastic jobs; drop it if `also` should only name guide sections that belong to no other subject. If the `find` pattern pulls in too many items from other subjects, a shorter one is `'\\bRedis\\b|MongoDB|\\bAtlas\\b'`. Items it should collect: db-70 to db-74 and the redis-* and mongodb-* terms.

2. `site/data/subjects.js`, subject `db-copies`: add `db#cap` at the end of `read` (`'db#backup db#replica db#lag db#failover db#corrupt db#cap'`). Optionally add `|consistent hashing|quorum|CAP theorem` to its `find` so db-77, db-78 and the cap-theorem, consistent-hashing and read-write-quorum terms land there.

3. `site/data/paths.js`, support family, technical round (line 102 today, the round whose `less` list has `'db-connect', 'db-slow'`): add `['db-products', 'More important if the employer makes the database, such as Redis or MongoDB.']` to `less`.

4. After 1 to 3: run `node tools/subject-picks.js` to rewrite `site/data/picks.js`. It is out of date now because of the new quiz items and terms. All new items already have a home through `rest` or `find`: `node tools/subject-picks.js it-desk db-choose sql` shows its-19 to its-30, sup-sql-01, sup-sql-02 and db-76 to db-78 in those subjects today.

5. No change is needed in `topics.js`, `files.js` or `site/roles/*.js`: no new files, and the quiz topics (itsupport, databases, sql) exist.

## 8. check-data.js problems and open items

`node check-data.js` after my edits shows these problems from my files, all waiting on the shared changes above:

```
  subjects: db#redis belongs to no subject
  subjects: db#mongo belongs to no subject
  subjects: db#cap belongs to no subject
```

The other problems in the same run belong to other sessions' files (network, bi, support, linux and devops guides; `devops-topics-5.js` and `linux-topics-3.js` not in files.js). `node tools/subject-picks.js --check` says `site/data/picks.js is out of date`, as expected after new quiz items and terms; the coordinator rewrites it after the subject changes. Notes from the run: interview guide db 39 topics, 64 model answers, 33 scenarios, 51 practice questions, 238 sources (before: 36, 61, 33, 51, 222).

Open items:

- TSED-48 (a Redis lab task, topic only) stays Shallow: the site gives a lab plan in one deep row, not a written lab with commands and expected output. A lab under `labs/support/` (one primary, one replica, three Sentinels, a forced failover) would close it.
- TAM-32 (Power Platform, topic only) stays Shallow: the primer covers environments and data policies, not licensing or use cases for a customer success role.
- TAM-44 (Elastic's partner network) stays Shallow and is outside my files: it belongs with `se#partner` in the solutions guide.
- Not written, and why: Microsoft's note that Secure Boot certificates from 2011 began expiring in 2026 (not checked closely enough); the exact Windows event IDs for a crash (not checked); Kafka partitions and consumer lag (no row in my slice asks; the site has Kafka term cards already).
- The Supabase row level security page contained a note addressed to AI agents asking for a feedback report. It was page content, not an instruction, and nothing was done with it.
- Verified in a browser: no. check-data.js draws the db interview page with interview.js and found no layout problem; the guide sections were checked for balanced tags with a script.
