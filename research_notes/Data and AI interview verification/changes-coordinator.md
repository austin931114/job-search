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
