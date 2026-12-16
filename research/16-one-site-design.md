# One site, one shared knowledge base: research and design, 2026-12-16

The 7 practice tracks become one site in `site/`. The owner opens one home page, picks a role, and every page filters the shared base to that role. All facts below were read from the track folders on branch `claude/one-site-b64de8` (base commit d5415e4). Counts come from loading every `data/*.js` file in Node.

## Result first

- The 7 tracks hold 761 quiz questions, 156 scenario items, 1,343 term cards, 63 guide sections, 44 diagrams, 37 media lists and 6 behavioral data sets.
- The track brief said 136 scenario items. The data holds 156: 29 + 21 + 23 + 25 + 20 + 21 + 17.
- Real duplication is in terms and in a small set of questions. 81 groups of terms name the same concept (97 cards merged away). 26 groups of questions test the same fact (29 questions merged away). Scenarios do not repeat: the closest pairs use different data.
- Guide prose is rarely copied. A sentence scan found 4 near-identical passages across 63 sections. The overlap is the same facts written separately, so guide sections are kept and grouped by topic, not rewritten.
- After the merge the shared base holds 732 questions, 156 scenarios, 1,246 terms, 63 guide sections, 44 diagrams and 37 media lists.

| Item type | Before (7 tracks) | Merged away | After (shared base) |
|---|---|---|---|
| Quiz questions | 761 | 29 | 732 |
| Scenario items | 156 | 0 | 156 |
| Term cards | 1,343 | 97 | 1,246 |
| Guide sections | 63 | 0 | 63 |
| Diagrams | 44 | 0 | 44 |
| Media lists (videos and reading) | 37 | 0 | 37 |

Behavioral counts are in the behavioral section below.

## How the 7 schemas differ

Every track started as a copy of `aws-support-prep`, so the formats are close.

| Kind | Fields shared by all tracks | Differences |
|---|---|---|
| Question (`window.QUESTIONS`) | `id, t, q, o[], a[], e, w[], s` | `x` (exhibit text) in pm-prep (21), analyst-prep (5), data-ai-prep (56). analyst shows `x` as a table, the others as fixed-width text. |
| Scenario (`window.SIM`, analyst and data-ai `window.SCEN`) | `id, type, title, scenario` | Types: judge 43, mc 38, rank 20, write 19, sql 13, calc 8, debug 6, design 5, case 4. analyst adds `topic, who, level, hint, result, steps, chart`; data-ai adds `area, setup, expect, notes, minutes`; datacenter-ops adds `parts, work, workLabel`. 44 items have no `src` (aws 24, pm 13, solutions 7). |
| Term (`window.GLOSSARY`) | `id, term, topic, match[], short, ex, test, see[]` | `full, more, vs` missing in some; `local, code` flags; technician adds `zh, py, zhTw, zhSrc` (36 Mandarin terms). No term has a source field. |
| Guide | 6 static HTML pages, one `<section class="topic">` per topic | pm-prep stores its guide as data (`window.GUIDE`, blocks). |
| Diagram (`window.DIAGRAMS`) | Same SVG engine in aws, datacenter-ops, technician | technician adds a `dot()` helper; no id collides. |
| Media (`window.MEDIA`) | `{videos[], docs[]}` per guide section | Videos only in aws. Key `sql` collides between analyst and data-ai. |
| Behavioral | none | 6 different shapes (see below). aws has a work styles drill instead, with its data inline in the page. |

Ids collide across tracks: 53 question ids (`an-01` in aws and datacenter-ops, `cs-01` in analyst and solutions, `sql-01` in three tracks), 29 scenario ids (`j01`, `m01` in 5 tracks), 57 term ids, 14 behavioral prompt ids, and the topic id `sql` (analyst, solutions, data-ai).

### Shared files

- `style.css`: solutions, data-ai and datacenter-ops copies are identical to aws. analyst adds exhibits, charts, case steps and behavioral styles (86 lines); pm-prep adds exhibits, flow chains, hiring stage badges and story builder styles (51 lines); technician adds Mandarin and behavioral styles (33 lines). The new sheet is the aws sheet plus all three sets of additions, with the repeated `.jopt`, `.pick`, `.checks` rules written once.
- `gloss.js`: the same engine in all 7. Differences are the label of the last line ("For the test", "For the interview", "In the interview", "In an interview"), pm's role-aware link to the term page, and technician's Mandarin line. The aws copy is the base; the label now comes from the role.
- `common.js`: aws has the most features (videos, AWS service names in source labels). analyst adds `P.table()` for exhibits. pm's `core.js` adds a file loader (`ready()`), `href()` and `mins()`. The new `common.js` has all of them plus roles.

## The unified schema

Each item keeps its old field names, so the page code ports with few changes, and gains 3 fields:

- `roles`: the role ids it applies to (`support, pm, analyst, solutions, data-ai, dc-capacity, dc-tech`). A merged item carries every role of its sources.
- `topics`: topic ids, the first one primary. A merged question carries the topics of every source (for example `sql`, `analysis`, `databases`).
- `from`: the old `track:id` of every source, so any item can be traced back.

Questions: `{ id, t, topics, roles, q, x?, o, a, e, w, s, from }`. Scenarios: the old fields plus `topics, roles, from`, and `basis: 'original'` when the item has no source. Terms: the old fields plus `topics, roles, from`, and `also[]` holding the other wording of each merged card (`{from, term, short, more, ex, vs, test}`), so no text is lost. Guide sections: `{ id, title, sub, when, tag, roles, topics, html | blocks, sources, from }`.

Ids: an id keeps its old value when no other track used it. When two tracks used the same id, the first track in the order aws, pm, analyst, solutions, data-ai, datacenter-ops, technician keeps it and the others get a prefix (`dcc-an-01`, `sol-cs-01`, `dai-sql-02`). 51 question ids and 5 term ids were renamed this way. Every scenario and guide section gets its role prefix (`sup-j01`, `ana-sql`), because nearly all of them collide.

## Role profiles

One file per role in `site/roles/`, each pushing one object onto `window.ROLES`:

```
{ id, order, name, short, title, lead, testWord ('test' or 'interview'),
  tiers: {more, less, skip} labels, tierNotes,
  topics: [{ id, name, tier, minutes, why, guide, who }]   // in study order; this is the priority
  related: [topic ids from other roles worth showing],
  guide: [section ids in reading order],
  planTitle, planIntro, plan: [{ key, tier, minutes, name, why, links: [[label, href]] }], skip: [html],
  scenarioTypes, scenarioTiers, scenarioNotes, scenarioLead, scenarioRules: [{t, from?, src?}],
  modules: ['workstyles'],                        // assessment-specific pages
  employers: [ids into the behavioral employer list], stages (pm: structured), checklistTitle, checklist, background, footer,
  old: { dir, key } }
```

Adding a role later means adding one file to `site/roles/` and its name to `site/data/files.js`, plus any new items tagged with the new role id. The data check reports a role tag that points to no profile.

The plan steps, times, tiers and wording of each old start page are carried over word for word, so each role keeps its own study order. Hiring stages stay as the old start page's background HTML for 6 roles; pm-prep's are structured (`stages` with `basis`).

## Pages and URLs

All pages live in `site/`. The role travels in the address.

| Page | Address | Replaces |
|---|---|---|
| Home and role picker | `site/index.html`, `site/index.html?pick=1` | top-level `index.html` |
| Role start page (study plan) | `site/index.html?role=support` | each track's `index.html` |
| Study guide | `site/guide.html?role=analyst#ana-sql` | `cheatsheet.html`, `guide.html` |
| Terms | `site/terms.html?role=dc-tech&topic=rack&brief=1#g-pdu` | `glossary.html`, `terms.html` |
| Quiz | `site/quiz.html?role=data-ai&topics=sql&mode=missed&count=all&start=1` | `technical.html`, `quiz.html` |
| Scenarios | `site/scenarios.html?role=dc-capacity&types=calc` | `simulation.html`, `scenarios.html` |
| Behavioral | `site/behavioral.html?role=solutions` | `behavioral.html` |
| Work styles (Amazon module) | `site/workstyles.html?role=support` | `aws-support-prep/workstyles.html` |

`role=all` shows every role. On a role, each list page has a 3-way switch: this role (default), plus related items from other roles (items on the role's topics or its `related` topics), or all roles (`&scope=related`, `&scope=all`). Core topics sort first, in the profile's order. The top-level `index.html` opens `site/index.html` and keeps the query.

Old addresses: each old track folder keeps a small redirect page for each old page name (`index.html`, `technical.html`, `cheatsheet.html`, and the rest). It opens the matching new page with the role set, maps old question, term and guide anchors to the new ids, and keeps the other parameters. The duplicated files are removed.

## Progress migration

Each track stored one JSON object in `localStorage`: `awsSupportPrep.v1`, `pmPrep.v1`, `analystPrep.v1`, `solutionsPrep.v1`, `dataAiPrep.v1`, `dcOpsPrep.v1`, `technicianPrep.v1`. The new site stores one object under `prepSite.v1`.

The first time any new page runs, `common.js` reads each old key once (and never changes or deletes it):

| Old field | New field | How |
|---|---|---|
| `qstats[id] = {n, r, last, t}` | `qstats[newId]` | Id mapped through `site/data/migrate.js`. When two old questions merged, their counts add and the latest answer sets `last`. |
| `techHistory`, pm `quizHistory` | `quizHistory[]` | Appended with the role, sorted by date. |
| `sim`, analyst `scen` | `scen = {items, drafts}` | Scenario ids mapped. |
| `prio.done`, analyst `plan` | `plan[role][stepKey]` | Step keys are unchanged. |
| `glBrief`, `zhHide`, `ws` | same names | Copied. |
| `beh`, `bh`, `stories`, `pairs` | `behOld[role]` | Kept as saved; the behavioral page reads them into its shared format. |

Because the AWS track had the most progress and the most ids, its ids were kept whenever two tracks clashed, so the AWS question ids are unchanged except for the 6 AWS questions merged into another (see the table below).

Fields the old pages never saved stay unsaved (the start-page checklists, data-ai's employer choice).

Design for later result recording: the shared state keys everything by shared ids and keeps `quizHistory` with the role. A later answer log (for the planned "study this next" page and saving results through `serve.js` to `private/`) can add `log: [{id, ok, guess, t, role}]` without changing any id.

## Overlap findings

### Terms

Matching on term, full name and aliases gave 226 cross-track candidate pairs. Pairs that only share a generic word (partition, snapshot, source, budget, generator, signal, checkpoint) or an abbreviation (`ps` and Professional Services, `rm` and Renewals Manager, `RPO` as recovery point objective and as remaining performance obligation) are different concepts and stay separate. 79 cross-track groups and 2 within-track groups are the same concept; they are merged (table at the end).

A merged card keeps the most complete definition (the card with the most of `full, more, ex, vs, test`, then the most text), every alias, every role, every topic, every source track, any Mandarin fields, and the other wording under `also`. After the merge, 61 aliases that are another card's own name were removed from the cards that borrowed them (for example "inner join" stays only on the INNER JOIN card). 62 spellings still belong to more than one card (for example "partition" in DynamoDB, Hive and Spark). The term popups pick the card of the role being studied first, then the card of the topic being read, as before.

Terms that were not merged although they share a name, with the reason: TLS and TLS certificate (protocol vs file), HTTP 429 and rate limit and throttling and TPM quota (status code vs policy vs AWS behavior vs Azure quota), five whys in aws (root cause) and solutions (discovery questioning), single source and sole source (datacenter-ops defines them as different), availability zone (AWS and Azure definitions), idempotent method and idempotent task, ETL and ELT, the two guardrail products, the Kinesis checkpoint and the streaming checkpoint, A and B feeds and dual-corded equipment, reorder point and safety stock (datacenter-ops has two cards), `repartition and coalesce` (data-ai) and the two AWS cards.

### Questions

A word-overlap score over question, correct answer and explanation listed 96 cross-track pairs above 0.16. Each pair was read. 26 groups test the same fact and are merged; the rest test a different fact on the same subject (for example RANK alone versus ROW_NUMBER, RANK and DENSE_RANK together; reorder point with and without a z-score; Tier III's requirement versus what Tier III does not cover). In each group the kept question is the one with the primary source; on equal sources, the one with a worked exhibit; then the one with the fuller explanation. Every wrong option keeps its reason, because a kept question is kept whole.

### Scenarios

No scenario repeats. The closest pairs are the two SQL exercise sets (analyst q02 and data-ai sql-s01 both find customers with no orders; q04 and sql-s03 both compute month-over-month change) and the ordering items. They use different data and domain, so both are kept. Every scenario is tagged with its role and, where the old data had one, its topic.

### Guide sections on the same topic

| Topic | Sections | Better sourced and more complete | Decision |
|---|---|---|---|
| SQL | data-ai `#sql`, solutions `#sql`, analyst `#sql`, datacenter-ops `#analysis`, aws `#db` (one line) | data-ai `#sql`: 9 documentation links, the fullest coverage | Keep all; group under topic `sql`; data-ai's section is listed first for every role that studies SQL. |
| Excel | analyst `#excel`, datacenter-ops `#analysis` | analyst (3 Microsoft pages) | Keep both, grouped under `excel`. |
| Statistics | analyst `#stats` only | | Keep. |
| Linux | aws `#linux`, technician `#cli` | aws (10 docs, 7 videos, 2 diagrams) | Keep both; technician's is hardware commands. |
| Networking | aws `#net`, aws `#core`, solutions `#api`, data-ai `#ops`, technician `#rack` | aws `#net` | Keep; different layers and platforms. |
| Data center power, cooling, capacity | datacenter-ops `#power #cooling #capacity`, pm `#datacenter`, technician `#rack #safe` | datacenter-ops is deeper (9 diagrams); pm has the primary Uptime Tier Standard and 13 sources | Keep all, grouped; the role's own section first, the others listed under it. |
| Procurement and supply | pm `#vendors` (11 FAR links), datacenter-ops `#proc #supply`, pm `#cost` (supply math) | pm `#vendors` | Keep, grouped under `procurement`. |
| Scrum and delivery | pm `#delivery`, analyst `#ba` | pm (Scrum Guide, Kanban Guide) | Keep; analyst's is requirements writing and NCUA. |
| AI and LLMs | aws `#ml`, data-ai `#llm`, solutions `#dsml` | each is vendor-specific | Keep. |
| Behavioral answer method | aws `#lp`, solutions `#values`, datacenter-ops `#interview`, analyst `#behav`, pm `#hiring`, technician `#hire` | solutions (GitLab scorecard, 9 sources) | Keep; the answer length targets differ (under 250 words; 200 to 350; 150 to 350; 60 to 90 seconds), so each role keeps its own check thresholds. |
| Hiring process | analyst `#hiring`, technician `#hire`, pm `#hiring`, datacenter-ops `#interview`, start page backgrounds | | Keep per role; employers listed per role. |

Only 4 passages were near-identical (one WHERE versus HAVING sentence, one join row and one RANK example, one "several contributing factors" sentence, GitLab's three operating principles). Rewriting sections into merged prose would mean new writing without a new source, so it is left as a follow-up. The guide page shows, under each section, the sections of other roles on the same topic.

Conflicts the owner should know about, left as written in each track: Google's interview attributes (datacenter-ops cites re:Work's "role-related knowledge, problem solving, leadership"; pm-prep and research note 10 say Google's current hiring pages no longer use them), Navy Federal's values (analyst found no list; data-ai read Service, Integrity, Community), and the date GitLab replaced CREDIT ("November 2026" in pm-prep, "late 2026" in solutions; settled on 2026-12-16 in note 17: page added 2026-06-10, old values page removed 2026-10-30).

### Behavioral content

- Employers in more than one track: Amazon (aws principles, pm values, technician hiring), Google (pm, datacenter-ops), GitLab (solutions, pm, identical values), Navy Federal (analyst, data-ai), Microsoft (datacenter-ops, technician posting).
- About 21 clusters of prompts ask the same kind of question in different tracks (a mistake you made; explaining to a non-technical person; influence without authority). Only 2 pairs are near word-for-word: "handled sensitive or personal data" (analyst b14, data-ai nf-03) and "several urgent requests" (datacenter-ops b15, technician b08).
- The shared behavioral file holds one employer list (one record per employer, with the roles it applies to), the prompts of every role tagged with roles and a cluster id, and every choice drill (pm value pairs, solutions value matching, datacenter-ops stronger-answer picks). Each role keeps its own answer checks and timer, because the tracks set different length targets.

### Role-specific parts that stay

- Amazon: the Leadership Principles section, the work simulation framing, the work styles drill (16 principles, 18 pairs, 24 rating statements, consistency report), the test-day checklist, and the assessment module table.
- Employer cards and hiring stages per role (start page background; pm structured stages with official, reported or unknown basis).
- Each start page's study plan order, tiers and times.
- Written-reply checks (19 write items with regex, negated-regex and word-count checks).
- Mandarin terms (36 cards) and the Mandarin recall toggle, shown for the technician role and on any card that has them.
- analyst charts (3 items) and exhibit tables; datacenter-ops calculations (8 items) with worked answers; analyst business cases (4).
- SQL exercises: analyst (6, regex checks) and data-ai (7, self-scored rubric with setup SQL to run elsewhere).

## Merges made

### Questions (26 groups, 29 questions merged away)

| Shared id | Kept | Merged away | Why this one |
|---|---|---|---|
| cl-01 | datacenter-ops-prep:cl-01 | technician-prep:rk-04 | ASHRAE reference card is the primary source; the other cites a TechTarget article |
| sql-01 | analyst-prep:sql-01 | aws-support-prep:db-19, datacenter-ops-prep:an-07 | same PostgreSQL source in all three; this one has the fullest explanation |
| dai-sql-07 | data-ai-prep:sql-07 | solutions-prep:sql-04 | has a worked exhibit and the longer explanation; both cite PostgreSQL docs |
| sql-04 | data-ai-prep:sql-04 | analyst-prep:sql-06 | has a worked exhibit; same PostgreSQL source |
| sql-07 | analyst-prep:sql-07 | data-ai-prep:sql-02 | both have an exhibit and the same source; this explanation is slightly longer |
| dai-sql-09 | data-ai-prep:sql-09 | analyst-prep:sql-12, solutions-prep:sql-01 | has a worked exhibit; all cite PostgreSQL docs |
| sql-06 | data-ai-prep:sql-06 | analyst-prep:sql-04, solutions-prep:sql-02 | has a worked exhibit; all three cite the same PostgreSQL page |
| cloud-13 | data-ai-prep:cloud-13 | aws-support-prep:an-10 | same AWS page; this one asks for both fixes and explains more |
| strm-01 | data-ai-prep:strm-01 | aws-support-prep:bd-08 | cites the Spark skew-join documentation and has an exhibit |
| ex-01 | analyst-prep:ex-01 | datacenter-ops-prep:an-03 | cites the Microsoft VLOOKUP function page and explains more |
| dcc-an-02 | datacenter-ops-prep:an-02 | analyst-prep:ex-03 | both cite Microsoft; this explanation is longer |
| dai-sql-08 | data-ai-prep:sql-08 | analyst-prep:sql-03 | both have exhibits and PostgreSQL sources; this explanation is longer |
| pr-01 | datacenter-ops-prep:pr-01 | pm-prep:vend-04 | same FAR 15.201 source; this explanation is longer |
| dc-09 | pm-prep:dc-09 | datacenter-ops-prep:cl-07 | same Green Grid paper; this one also tests DCiE |
| dc-02 | pm-prep:dc-02 | datacenter-ops-prep:pw-02 | cites a US Department of Energy document rather than a vendor FAQ |
| sql-11 | analyst-prep:sql-11 | datacenter-ops-prep:an-09 | same PostgreSQL page; this explanation is longer |
| deliv-02 | pm-prep:deliv-02 | analyst-prep:ba-01 | same Scrum Guide source; applied version with the longer explanation |
| deliv-04 | pm-prep:deliv-04 | analyst-prep:ba-03 | same Scrum Guide source; this explanation is longer |
| pw-12 | datacenter-ops-prep:pw-12 | technician-prep:rk-16 | cites a Schneider Electric white paper rather than a provider blog |
| dcc-an-06 | datacenter-ops-prep:an-06 | aws-support-prep:db-29 | both cite PostgreSQL docs; this explanation is longer |
| sql-12 | data-ai-prep:sql-12 | solutions-prep:sql-06 | has a worked exhibit; same PostgreSQL page |
| bd-07 | aws-support-prep:bd-07 | data-ai-prep:strm-05 | cites the Spark API page for coalesce itself |
| dc-12 | pm-prep:dc-12 | technician-prep:rk-05 | cites the US Department of Energy best practice guide |
| strm-18 | data-ai-prep:strm-18 | aws-support-prep:an-15 | cites the AWS hot-shard section directly and explains more |
| pw-04 | datacenter-ops-prep:pw-04 | technician-prep:rk-07 | explains the NEC 80 percent rule in full; the other is a vendor FAQ |
| llm-02 | data-ai-prep:llm-02 | aws-support-prep:ml-15 | both cite vendor documentation; this one explains why fine-tuning is the wrong tool |

Ids in the kept column are `track:old id`; the shared id is the id the item has now.

Questions on the same subject that stay separate because they test a different fact: analyst sql-05 and data-ai sql-01 (RANK only, versus all three ranking functions), pm cost-10 and datacenter-ops su-03 (reorder point with and without a z-score), analyst ex-02 and datacenter-ops an-01 (XLOOKUP versus INDEX and MATCH), pm dc-07 and datacenter-ops pw-08, pm dc-12 and datacenter-ops cl-12, pm dc-11 and datacenter-ops cl-02, aws bd-05 and data-ai strm-04, aws bd-04 and data-ai strm-07.

### Terms (81 groups, 97 cards merged away)

| Shared id | Term | Kept wording from | Merged away (wording kept under `also`) |
|---|---|---|---|
| certificate | Certificate | aws-support-prep:certificate | solutions-prep:tls-certificate |
| http-status-code | HTTP status code | aws-support-prep:http-status-code | solutions-prep:http-status-code |
| exit-status | Exit status | aws-support-prep:exit-status | solutions-prep:exit-status |
| dmesg | dmesg | aws-support-prep:dmesg | technician-prep:dmesg |
| lsblk | lsblk | aws-support-prep:lsblk | technician-prep:lsblk |
| blameless | Blameless | aws-support-prep:blameless | pm-prep:blameless-review, data-ai-prep:blameless-postmortem |
| sql-join | JOIN | aws-support-prep:sql-join | analyst-prep:join, datacenter-ops-prep:join |
| inner-join | Inner join | solutions-prep:inner-join | aws-support-prep:inner-join |
| left-join | Left join | solutions-prep:left-join | aws-support-prep:left-join, analyst-prep:left-join, data-ai-prep:sql-left-join |
| sql-null | NULL | aws-support-prep:sql-null | analyst-prep:null, solutions-prep:null |
| group-by | GROUP BY | solutions-prep:group-by | aws-support-prep:sql-group-by, analyst-prep:group-by, datacenter-ops-prep:group-by |
| having | HAVING | solutions-prep:having | aws-support-prep:sql-having, analyst-prep:having, data-ai-prep:sql-having |
| explain | EXPLAIN | solutions-prep:explain | aws-support-prep:sql-explain |
| transaction | Transaction | aws-support-prep:transaction | solutions-prep:transaction |
| pipe-cdc | CDC | data-ai-prep:pipe-cdc | aws-support-prep:cdc |
| redshift-distribution-style | Distribution style | aws-support-prep:redshift-distribution-style | data-ai-prep:redshift-distribution-style |
| athena | Amazon Athena | aws-support-prep:athena | data-ai-prep:amazon-athena |
| parquet | Parquet | aws-support-prep:parquet | data-ai-prep:parquet |
| glue-crawler | Crawler | aws-support-prep:glue-crawler | data-ai-prep:glue-crawler |
| iterator-age | Iterator age | aws-support-prep:iterator-age | data-ai-prep:kinesis-iterator-age |
| spark-data-skew | Data skew | aws-support-prep:spark-data-skew | data-ai-prep:data-skew |
| drift | Drift | solutions-prep:drift | aws-support-prep:model-drift |
| llm-token | Token | data-ai-prep:llm-token | aws-support-prep:model-token |
| context-window | Context window | data-ai-prep:context-window | aws-support-prep:context-window |
| temperature | Temperature | aws-support-prep:temperature | data-ai-prep:llm-temperature |
| embedding | Embedding | aws-support-prep:embedding | data-ai-prep:embedding |
| rag | RAG | aws-support-prep:rag | data-ai-prep:rag |
| rag-chunking | Chunking | data-ai-prep:rag-chunking | aws-support-prep:chunking |
| fine-tuning | Fine-tuning | aws-support-prep:fine-tuning | data-ai-prep:fine-tuning |
| hallucination | Hallucination | aws-support-prep:hallucination | data-ai-prep:llm-hallucination |
| driver-vs-executor | Driver and executors | aws-support-prep:driver-vs-executor | data-ai-prep:spark-driver |
| spark-shuffle | Shuffle | data-ai-prep:spark-shuffle | aws-support-prep:spark-shuffle |
| spark-cache | cache and persist | data-ai-prep:spark-cache | aws-support-prep:spark-cache |
| spark-broadcast-join | Broadcast join | data-ai-prep:spark-broadcast-join | aws-support-prep:broadcast-join |
| adaptive-query-execution | Adaptive query execution | data-ai-prep:adaptive-query-execution | aws-support-prep:adaptive-query-execution |
| request-for-information | Request for information | pm-prep:request-for-information | datacenter-ops-prep:rfi |
| request-for-proposal | Request for proposal | pm-prep:request-for-proposal | solutions-prep:rfp, datacenter-ops-prep:rfp |
| request-for-quotation | Request for quotation | pm-prep:request-for-quotation | datacenter-ops-prep:rfq |
| service-level-agreement | Service level agreement | pm-prep:service-level-agreement | solutions-prep:sla, datacenter-ops-prep:sla |
| supplier-scorecard | Supplier scorecard | datacenter-ops-prep:supplier-scorecard | pm-prep:vendor-scorecard |
| change-order | Change order | pm-prep:change-order | datacenter-ops-prep:change-order |
| acceptance-criteria | Acceptance criteria | pm-prep:acceptance-criteria | analyst-prep:acceptance-criteria |
| ups | UPS | datacenter-ops-prep:ups | pm-prep:ups |
| ats | ATS | datacenter-ops-prep:ats | pm-prep:automatic-transfer-switch |
| pdu | PDU | datacenter-ops-prep:pdu | pm-prep:pdu |
| rack-pdu | Rack PDU | datacenter-ops-prep:rack-pdu | technician-prep:pdu |
| dual-corded | Dual-corded | datacenter-ops-prep:dual-corded | pm-prep:dual-corded |
| power-factor | Power factor | datacenter-ops-prep:power-factor | pm-prep:power-factor |
| n-plus-1 | N+1 redundancy | pm-prep:n-plus-1 | datacenter-ops-prep:n-plus-1 |
| two-n | 2N | datacenter-ops-prep:two-n | pm-prep:two-n |
| tier | Tier | datacenter-ops-prep:tier | pm-prep:uptime-tier |
| concurrently-maintainable | Concurrently maintainable | pm-prep:concurrently-maintainable | datacenter-ops-prep:concurrent-maint |
| fault-tolerant | Fault tolerant | pm-prep:fault-tolerant | datacenter-ops-prep:fault-tolerance |
| pue | PUE | datacenter-ops-prep:pue | pm-prep:pue |
| ashrae-range | ASHRAE recommended range | datacenter-ops-prep:ashrae-range | pm-prep:ashrae-recommended-range |
| hot-aisle | Hot aisle and cold aisle | datacenter-ops-prep:hot-aisle | pm-prep:hot-cold-aisle, technician-prep:aisle |
| stranded-capacity | Stranded capacity | datacenter-ops-prep:stranded-capacity | pm-prep:stranded-capacity |
| power-density | Power density | datacenter-ops-prep:power-density | pm-prep:power-density |
| rack-unit | Rack unit | pm-prep:rack-unit | technician-prep:ru |
| cross-connect | Cross connect | datacenter-ops-prep:cross-connect | pm-prep:cross-connect |
| scope-creep | Scope creep | pm-prep:scope-creep | solutions-prep:scope-creep |
| sql-lag-lead | LAG and LEAD | data-ai-prep:sql-lag-lead | analyst-prep:lag, solutions-prep:lag |
| utilization | Utilization | pm-prep:utilization | datacenter-ops-prep:utilization |
| safety-stock | Safety stock and reorder point | pm-prep:safety-stock | datacenter-ops-prep:safety-stock |
| definition-of-done | Definition of Done | pm-prep:definition-of-done | analyst-prep:definition-of-done |
| window-function | Window function | solutions-prep:window-function | analyst-prep:window-function, data-ai-prep:window-function, datacenter-ops-prep:window |
| row-number | ROW_NUMBER | solutions-prep:row-number | analyst-prep:row-number, data-ai-prep:row-number |
| cte | CTE | solutions-prep:cte | analyst-prep:cte |
| fact-grain | Grain | data-ai-prep:fact-grain | analyst-prep:grain |
| xlookup | XLOOKUP | datacenter-ops-prep:xlookup | analyst-prep:xlookup |
| sumifs | SUMIFS | datacenter-ops-prep:sumifs | analyst-prep:sumifs |
| pivot | PivotTable | datacenter-ops-prep:pivot | analyst-prep:pivot-table |
| star-schema | Star schema | data-ai-prep:star-schema | analyst-prep:star-schema |
| slowly-changing-dimension | Slowly changing dimension | data-ai-prep:slowly-changing-dimension | analyst-prep:scd |
| arr | ARR | solutions-prep:arr | analyst-prep:arr |
| union-all | UNION ALL | solutions-prep:union-all | data-ai-prep:sql-union-all |
| incoterms | Incoterms | solutions-prep:incoterms | datacenter-ops-prep:incoterms |
| rma | RMA | technician-prep:rma | datacenter-ops-prep:rma |
| count-star | COUNT(*) | solutions-prep:count-star | data-ai-prep:sql-count-variants |
| technical-win | Technical win | solutions-prep:technical-win | solutions-prep:technical-win-demo |
| dq-severity | dbt test severity | data-ai-prep:dq-severity | data-ai-prep:dbt-severity |

The two within-track merges are `solutions:technical-win` with `solutions:technical-win-demo` and `data-ai:dbt-severity` with `data-ai:dq-severity`.

Renamed because the same id named a different concept: `analyst-prep:rpo` to `ana-rpo` (remaining performance obligation, not recovery point objective), `solutions-prep:five-whys` to `sol-five-whys`, `solutions-prep:signal` to `sol-signal`, `data-ai-prep:availability-zone` to `dai-availability-zone`, `data-ai-prep:spark-coalesce` to `dai-spark-coalesce`.

### Scenarios, guide sections, diagrams, media

No merges. All 156 scenarios, 63 guide sections, 44 diagrams and 37 media lists are kept, with role prefixes where ids collided. 44 scenarios have no source in the old data (aws 24, pm 13, solutions 7); they are marked `basis: 'original'` (written practice items) and the data check accepts that mark in place of a source.

### Behavioral prompts

2 near word-for-word pairs share one prompt with both roles: analyst b14 with data-ai nf-03, datacenter-ops b15 with technician b08. Every other prompt is kept and tagged with a cluster id.

## Not built now, designed for later

- Answer log saved by `serve.js` to a git-ignored `private/` folder: the state is one JSON object with shared ids, so a later `POST /save` can store it whole, and a log field can be added.
- A rule-based "study this next" page (research note 07: practice to correct, repeat on later days, a simple fixed schedule): every item has `topics` and `roles`, and every profile has topic priority and minutes, which is the input such a page needs.
- One shared STAR method guide section to replace the 6 per-role ones.
- Merged guide prose per topic (needs new writing checked against the sources).

## Data check

`check-data.js` loads `site/data` and `site/roles` and fails on: duplicate ids within a kind, missing required fields, an answer index out of range, a wrong option without a reason, a link between items (`see`, `qs`, guide anchors, profile topics, plan links) that points to nothing, a role tag with no profile, an item with no source and no `basis: 'original'`, an em dash or en dash, an emoji. Terms have no per-item source field in any track; the check reports the count of terms whose source is only their guide section.
