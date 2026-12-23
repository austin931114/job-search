# Review of the solutions and GTM question bank work: findings (2026-12-23)

This review checked what the session "Question bank audit for solutions and GTM" added on 2026-12-23 (research note 45): 4 topics, 2 design cases, 24 exercises, 33 quiz items, 11 study guide parts, the new follow-ups in the `se`, `design` and `revops` guides, and its tag and subject changes. It did not redo the checks of the second review (`research/36` and `research_notes/Solutions and GTM prep second review/`), and it left `site/data/t/cs.js` and the subject `rounds-fde` to the session that is still fixing them.

How: nine checkers worked in parallel on separate packets (A to H below), and the lead reviewer ran the machine learning coding part, settled the disputed tags, placed the follow-ups and tested the pages. Code ran in scratch environments outside the repository: Python 3.14 with scikit-learn 1.10.0, pandas 3.1.2 and FastAPI 0.168.4; PostgreSQL 16.14; LibreOffice 25.8; React 19.3.1 in jsdom. Sources were read as of December 2026. Glassdoor (HTTP 403) and Taro (HTTP 429) refuse automated reads; where a claim rests on them, the row says so, and checker G read the Taro and Palantir pages in a browser.

Each row is one claim: what the site says, where (file and line as of the check), the source, the verdict, and the fix. "Partly right" means true but overstated, missing a condition, or credited to the wrong source.

## Counts

| Who | Claims checked | Correct | Partly right | Wrong | Outdated | Could not verify | Other | Rows fixed |
|---|---|---|---|---|---|---|---|---|
| A, code | 48 | 43 | 3 | 2 | 0 | 0 | 0 | 5 |
| B, revenue operations | 62 | 55 | 5 | 1 | 0 | 1 | 0 | 6 |
| C, Salesforce | 53 | 47 | 4 | 0 | 1 | 1 | 0 | 5 |
| D, language models and ML | 54 | 42 | 10 | 1 | 0 | 0 | 1 not applicable | 12 |
| E1, se follow-ups 1 | 49 | 45 | 3 | 1 | 0 | 0 | 0 | 4 |
| E2, se follow-ups 2 | 74 | 61 | 9 | 4 | 0 | 0 | 0 | 13 |
| F, design follow-ups | 86 | 81 | 4 | 1 | 0 | 0 | 0 | 6 |
| G, pages re-read | 16 | 14 | 2 | 0 | 0 | 0 | 0 | 3 |
| H, study guide parts | 73 | 59 | 10 | 1 | 3 | 0 | 0 | 14 |
| Lead (rows L) | 35 | 24 | 4 | 0 | 2 | 0 | 5 gaps | 11 |
| **All** | **550** | **471** | **54** | **11** | **6** | **2** | **6** | **79** |

So 71 claims were wrong, outdated or partly right, and all 71 are fixed. The 5 gaps (L rows) are filled. "Rows fixed" also counts 3 rows that were right but still changed: D-45 changed with D-26, a source was added for F-51, and advice was added for G-11. The 10 edits under "Edits made from the checkers' notes" come on top. H-72 was "could not verify" for its checker, but checker G read the Palantir page in a browser (G-2), so it counts as Correct. The 2 rows still not verified are source lists that only Glassdoor holds (B-62, C-50); Glassdoor refuses automated reads, and the bank rows match the site.

Coverage: of 30 rows re-scored (15 Covered from the start, 15 turned Covered by the fixes), 28 hold as Covered. SE-17 and FD-49 were Shallow on a strict reading and got one follow-up each (checker G). FD-65, React build practice, was the last Shallow row: it is Covered now by the exercise "A chat page in React: send, wait, then stream the answer" (L-26). SE-42, Wi-Fi 7 for a wireless seller, stays Missing, as the brief allowed.

A follow-up check later on 2026-12-23 checked 52 more claims: the last edits of the session "Verify solutions, sales, and GTM prep" (the customer success cards and Vultr's forward deployed engineer job) and 20 of the second review's site fixes drawn at random. 45 were Correct, 6 partly right and 1 outdated, and all 7 are fixed; 18 of the 20 sampled fixes were right as applied. See "Follow-up check of 2026-12-23" below.

## Lead reviewer rows

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| L-1 | The scikit-learn code of "Train and check a model" was "not run" | `site/data/guide/solutions-rounds.js:53` (sol-code) | Both parts run on a made-up file of 1,000 customers with 20 cancels, with `-W default`: no error, no warning | Outdated | Text now says both parts ran on 2026-12-23 with scikit-learn 1.10.0, pandas 3.1.2 and Python 3.14; research/45 caveat updated |
| L-2 | "This FastAPI version passed its test with FastAPI 0.139" | same | PyPI: FastAPI 0.168.4 (2026-12-21); 0.139.0 was 2026-07-01; test run again: 2 passed, plus extra tests for 201, 409, the 404 detail and 422 | Outdated | Now "passed again on 2026-12-23 with FastAPI 0.168.4 and Python 3.14" |
| L-3 | "TestClient needs the httpx package" | same | FastAPI testing page still says to install httpx; Starlette 1.2.0 (2026-05-28) looks for httpx2 first and warns that httpx is deprecated there; run with each | Partly right | Added the httpx2 sentence |
| L-4 | (missing) Time-ordered folds with few cancels | same, "Rows in time order" trap | Run: the first TimeSeriesSplit fold with no cancel stops with "This solver needs samples of at least 2 classes" | Gap | New trap sentence: use fewer folds or more months |
| L-5 | `train_test_split(shuffle=False, stratify=...)` raises | same | Run: "Stratified train/test split is not implemented for shuffle=False" | Correct | none |
| L-6 | Plain Python outputs 750 250 5; 0.98 (0.0, 0.0, 0.0); [0.333, 0.8, 0.471] | same | Run | Correct | none |
| L-7 | "About 1 time in 5", twice (hypergeometric) | same | scipy 1.18.1: P(X=5) = 0.204; P(X<=2 or X>=8) = 0.189 | Correct | none |
| L-8 | Balanced class weights for 15 cancels in 750 | same | Run: [0.5102, 25.0] | Correct | none |
| L-9 | The 0.5 threshold is "most certainly not ideal for most use cases"; tuning it is new in 1.5 | same | scikit-learn docs, classification_threshold.rst, `versionadded` 1.5 | Correct | none |
| L-10 | The default scoring is balanced accuracy; the default folds are 5, stratified | same | scikit-learn 1.10 source of TunedThresholdClassifierCV | Correct | none |
| L-11 | Tuning the threshold on the training data overfits | same | scikit-learn docs warning | Correct | none |
| L-12 | Confusion matrix layout (rows true, columns predicted) | same | scikit-learn docs | Correct | none |
| L-13 | TimeSeriesSplit tests only on later rows; cross_val_score uses stratified folds for a classifier | same | scikit-learn docs and run | Correct | none |
| L-14 | fetch_all retries 429, 503 and connection errors with waits 1, 2, then gives up; a 401 fails at once | same | Run with a fake server: waits [1, 2, 1]; constant 500 gives 4 tries, waits [1, 2, 4] | Correct | none |
| L-15 | `requests.ConnectionError` and `Timeout` are not the built-in ConnectionError and TimeoutError | same | Run: `issubclass` is False for both | Correct | none |
| L-16 | The join answer gives 370, and (250, 250) | same | sqlite3 run | Correct | none |
| L-17 | FastAPI answers 201, 409, 404 with a detail, 422 with a list, JSON content type | same | pytest run | Correct | none |
| L-18 | se#t-rfp: "Keep it at Less important for presales consultant jobs at large companies" | `site/data/interview/se-topics-1.js:838` | Saved postings: Appspace junior sales engineer ("respond to RFPs") and NICE product solution consultant ("RFIs/RFPs") | Partly right | Now More important when the posting names requests for proposal or information, as those two do |
| L-19 | se#t-teach is More important | se guide | 15 bank rows checked (10 in cluster C14, 5 in C36); 6 of 10 solutions postings name explaining AI | Correct | Tag stays |
| L-20 | se#t-upset: Less important, not Can skip | se guide | 7 rows and Ashby's printed 45-minute escalation call | Correct | Tag stays |
| L-21 | se#t-fit and se#t-change: Less important | se guide | FD-49, PX-19 and a Stripe guide; 6 rows | Correct | Tags stay |
| L-22 | se#t-assessment: More important | se guide | 12 rows in cluster C35; the test gates the process | Correct | Tag stays |
| L-23 | se#t-learning: More important for forward deployed engineers | se guide | About 8 Palantir reports (FD-26 to FD-28, PX-17) | Correct | Tag stays; rests on Palantir only (see Left open) |
| L-24 | The revops "Leave out" rows, so-11, P13, P23 and review idea 19: Can skip | revops guide | Can skip needs a source that the round does not test it; none of the 8 saved revenue, sales and commercial operations postings (career-data/jds, checked 2026-12-23) names commission, OTE or quota, so the evidence is thin either way | Partly right | Kept at Less important (by the posting rule) |
| L-25 | The two Can skip rows (proposals, clearance) | se guide | Positive posting evidence | Correct | none |
| L-26 | FD-65: React build practice was Shallow | research/45 | Chooch forward deployed engineer posting (row 146): "Strong React and modern JavaScript or TypeScript"; Mistral reports (June and August 2026) | Gap | New exercise `sef-s23` "A chat page in React: send, wait, then stream the answer", Less important, More important when the posting names React |
| L-27 | The model answer of `sef-s23` works | `site/data/scen/solution-rounds.js` | React 19.3.1 (npm, 2026-10-14) in jsdom: question shows at once, "Thinking...", three streamed pieces, a 500 with Try again, a cut connection, a letter split across pieces, a second click while waiting, and the colleague's version that loses the question; no React warning | Correct | none |
| L-28 | Model APIs such as Mistral's stream as server-sent events ending with `data: [DONE]` | `sef-s23` explanation | Mistral TypeScript SDK docs and API reference | Correct | none |
| L-29 | The design round (se#t-design, More important, 5 follow-ups) is on a subject page | `site/data/subjects.js` | It was only a link in `design-how` | Gap | Added to Read of `rounds-solutions` |
| L-30 | The new More important parts of "APIs and integrations" (keys, directories, webhooks) are where the owner studies | `subjects.js`, `api` and `signin` | They sat only under "More, if there is time" of `api`, and nowhere on `signin` | Gap | Two follow-up chain sections for the solutions role: `sol-ch-auth` on `signin`, `sol-ch-hooks` on `api` |
| L-31 | The new More important date part of "SQL and scripting" is where the owner studies | `subjects.js`, `sql` | Only under "More, if there is time"; `coding#dates` covers other date tasks | Gap | Follow-up chain `sol-ch-dates` on `sql` |
| L-32 | Stripe: events can arrive twice and out of order; retries for up to three days in live mode; libraries allow 5 minutes between the signed time and now; compare in constant time | `sol-ch-hooks`, `sol-ch-auth` | docs.stripe.com/webhooks and /webhooks/signatures | Correct | none (new text) |
| L-33 | With Stripe Elements the card fields come from Stripe's domain and the card data goes to Stripe; that is SAQ A | `sol-ch-auth` | Stripe's PCI guide and security guide | Correct | none (new text) |
| L-34 | PostgreSQL: January 31 plus 1 month twice is March 28, plus 2 months is March 31; March 31 plus 1 month is April 30; BETWEEN with timestamps misses most of the last day | `sol-ch-dates` | PostgreSQL 16.14 run | Correct | none (new text) |
| L-35 | "Only More important" hides the Less important parts of "APIs and integrations" | `site/data/guide/solutions.js:70` | Playwright on `subject.html?id=api&role=solutions`: 5 rows of the status code table (200 to 204, 301 and 302, 409, 415, 422) and the paragraph "Versions and breaking changes" carried their tag inside a cell or a sentence, so they stayed visible | Partly right | The rows and the paragraph now carry `data-imp="less"`, as list items do elsewhere; with the filter on, the page hides 12 tagged parts instead of 6 |

## Edits made from the checkers' notes

These are changes a checker proposed in its notes, outside its table, or the same fix in a second place. They are not counted as claims again.

| # | From | What changed | Where |
|---|---|---|---|
| N-1 | A, note | Parking garage hint said "the pass is one more line" while its explanation says two; now "a change of two lines" | `site/data/scen/solution-rounds.js`, sef-s14 |
| N-2 | E2, note | "Detection problems, such as fraud, where a review team can check only so many alarms" went beyond the cited guide, which lists money laundering and fraudulent tax returns; now "such as money laundering or tax fraud" | `site/data/interview/se-topics-2.js:500`, se#t-decomp |
| N-3 | F-51 | "People review the changes before they are merged" now also cites GitLab's Fix CI/CD Pipeline flow page (new source `qb3_gitlabfix`) | `site/data/interview/design-sources.js`, `design-topics-3.js:514` |
| N-4 | H-64, H-70 | sel-16 now names PD-28 and sef-p12 names SE-8 in `from`, the bank rows that their text cites | `site/data/q/seloop.js`, `site/data/behavioral.js` |
| N-5 | H, notes | "APIs and integrations" now lists Microsoft's pages on LDAP signing and on access control for reads, behind its corrected facts; sources 24 to 26 | `site/data/guide/solutions.js:70` |
| N-6 | D-26 | The split by time needs a gap as long as the 30-day label: the exercise rubric line and the quiz explanation now say so | `site/data/scen/solution-design.js:181`, `site/data/q/design.js` design-56 |
| N-7 | E1-16 | The survey rated trust 9.36 among 13 traits and discovery 8.44 among 9 parts of the job; the text now says trust was the top trait, above every task | `site/data/interview/se-topics-1.js:275`, `:452` |
| N-8 | E1-4 | The same Google Gemini pilot fact in the research note: a Google spokesperson confirmed it to Business Insider in May 2026; October 2026 reports of a wider pilot are marked as secondhand | `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md:200` |
| N-9 | G-13 | The forward deployed sheet note on Mistral's deployment round now ends "An AI tool writes much of the code, and you explain what it generated." | `site/data/paths.js:168` |
| N-10 | G-12 | `sef-s23` names which Mistral report says what: the setState question is from June 2026, "a chat website from scratch" from August | `site/data/scen/solution-rounds.js`, sef-s23 |

## Coverage re-score (checker G)

| Row | Question (short) | First score | Bank's final score | Review's score | Site items checked | What is missing | Fix |
|---|---|---|---|---|---|---|---|
| PD-18 | Google CE: customer requests and problems about the cloud and migrations (snippet) | Covered | Covered | Covered | design#t-migrate (Less important: sample answer, next on forty applications leaving the data center), se#q-40 (More important), se#t-delivery (More important) | The migration answer itself is in a Less important topic. Hybrid and on-premises talk, which group (a) postings imply, appears only nearby: design#t-clouds next on "runs in your cloud account", design#s-owncloud | none |
| SE-17 | Talkdesk demo panel: "My system already integrates with Salesforce. Why is yours better?" | Covered | Covered | Shallow, now Covered | se#t-objections (More important: row "We already use another tool", next "Is your product better than theirs?", four steps), se#q-27 (Less important), se#t-junior | Only a generic answer for a tool they already have. Nothing on what an existing integration really does: whether the record opens by itself, whether calls and notes are logged, routing on CRM data, who keeps it working. That is the angle of this question, and Talkdesk's posting lists Salesforce | Added a next to se#t-objections: `site/data/interview/se-topics-1.js:606`, cites [[qb2_bank]] |
| PD-48 | Shopify craft interview: deep dive on past projects | Covered | Covered | Covered | design#t-ownproject (More important: five follow-ups, what you would change, three lengths), se#t-partner checks (Less important) | none | none |
| SE-61 | Respond to a customer objection | Covered | Covered | Covered | se#t-objections (four steps, sample answer, 7 nexts) | none | none |
| SE-55 | PostHog TAE: engineers, prospecting, closing, long relationships | Shallow | Covered | Covered | se#t-sales (more "When you are the seller", nexts on finding customers, getting to a yes, a yes that stalls), se#sq-w4 and se#sq-w6 (talks with engineers), se#t-tam (growing an account) | Long relationships rest on se#t-tam, tagged Less important | none |
| SE-35 | MongoDB: most important part of presales | Shallow | Covered | Covered | se#t-why next "Which part of presales matters most?" (More important) | Short (three sentences), but it answers the question as asked | none |
| PD-37 | Salesforce TC: old workflows to a target state; the client resists | Shallow | Covered | Covered | se#t-impl nexts on moving a client and on resistance (More important) | Generic, not specific to Salesforce beyond "standard features first". Enough for a snippet | none |
| SE-13 | Databricks coding assignment with data frames (format) | Shallow | Covered | Covered | se#t-coding more "At data and AI vendors, expect a data frame", check, nexts on data frames and Spark; se#t-sa checks; dai-py and sup-spark, named by title | The practice is in other roles' guides. Scala is named but never practiced | none |
| FD-58 | Mistral: what RAG is; RAG or fine-tuning | Covered | Covered | Covered | design#t-rag, design#w-finetune, design#q-9 (all More important), se#t-evals (Less important, More important at AI companies), llm-02 (not on the solutions sheet) | none | none |
| FD-74 | Sierra HR: why Sierra, why CS, intern project, visa | Covered | Covered | Covered | se#t-why, se#t-recruiter next "big choices in your career", all-b02, design#t-ownproject, hire#t-auth (all More important) | No frame named for "why computer science". The next on career choices covers it | none |
| FD-64 | Mistral: live coding against an outside API | Covered | Covered | Covered | sup-s15 (More important for solutions: pages, 429, Retry-After), sol-code part on reading all pages and retrying, dai-code-s04 (Less important), se#t-integration (kinds of auth, 429, a webhook that arrives twice), se#q-24 | none | none |
| FD-49 | Databricks DSA: your own framework for running a project | Covered | Covered | Shallow, now Covered | se#t-impl (stages, a one-page plan check), se#t-fit (Less important; its why cites this report and points to decomposition), pm-s01 and pm-planning (pm role, not on the sheet) | Pieces only. Nothing ran from the goal through the people, the breakdown and the effort to the deliverables, which is exactly what the report asked (re-read on Taro) | Added a next to se#t-impl: `site/data/interview/se-topics-2.js:856`, cites [[qb2_dbx_dsa]] |
| FD-27 | Palantir learning round: a product taught, then constraints added | Shallow | Covered | Covered | se#t-learning (More important: ten-minute plan, nexts "Now a new rule applies", hints, own mistakes), se#t-change next (Less important, no longer Can skip), sef-l01 (More important) | The practice adds only one rule | none |
| FD-10 | Struggled with something technical, then the chain of follow-ups | Shallow | Covered | Covered | se#t-manager nexts on the hardest part and on being stuck; se#t-leader nexts on three years and what you would build one day; se#t-why next on your next role; all-b02 | none | none |
| FD-9 | What impact means to you | Shallow | Covered | Covered | se#t-leader next "When does work count as impact, for you?" (More important) | none | none |
| FD-51 | Scale AI: one hard algorithm test; onsite rounds (format) | Shallow | Covered | Covered | se#t-algo (Less important; its why says More important for Scale AI; next on 70 minutes; a hard case walked through), sef-s15 (Less important), se#t-loopfde next "Is it like a software engineer loop?", se#t-unfamiliar next (300 files) | The site never names Scale AI's values ("credo") round, its system design or its hiring manager round. Minor for a format row | none |
| GT-33 | HubSpot: why this role, why HubSpot | Covered | Covered | Covered | se#t-why (More important) | none | none |
| IM-69 | TrustedTech: how your past consulting applies | Covered | Covered | Covered | hire#t-switch (More important: pull, proof, plan, stay), all-b02, se#q-47 | none | none |
| GT-22 | Signifyd: how you are improving your technical skills | Covered | Covered | Covered | support#t-g-how (More important; nexts on the last month and keeping up), hire#t-switch (the plan part), se#t-recruiter nexts (do you still code, learned lately) | none | none |
| IM-52 | Simpro: a 10-minute talk on a topic you choose | Covered | Covered | Covered | se#t-teach next "Teach us something for ten or fifteen minutes" and se#t-enablement sample answer (both More important) | none | none |
| IM-74 | Boomi: how familiar are you with APIs | Shallow | Covered | Covered | se#t-integration next with the self-rating frame (More important) | none | none |
| IM-49 | Heidi Health: build a small API in Python (format) | Shallow | Covered | Covered | sol-code part "Serve a small API, in JSON or XML" | The only answer is tagged Less important, though More important for integration postings | none |
| IM-56 | Enforce Excel test | Shallow | Covered | Covered | revops#t-sheettest (More important, read by subject `excel`), ops-ex-01, 02, 03 and 06 | none | none |
| GT-1 | Clay: how you would start designing a GTM motion | Shallow | Covered | Covered | revops#t-gtmloop more "Designing a GTM motion" and its check (More important), terms gtm-motion and ideal-customer-profile | none | none |
| PX-14 | Scale AI HM: fit, FDE versus software engineer | Covered | Covered | Covered | se#t-loopfde nexts (the contrast, what you will miss, which skills), se#t-why next | none | none |
| PX-24 | Google FDE: keep a customer's data in sync; abstract; ran out of time | Covered | Covered | Covered | design#t-sync, design#t-clarify (5 to 8 minutes of 45), design#t-structure (break about running out of time, a 30-minute plan), all More important | none | none |
| PX-32 | Databricks FDE: had to move very fast; speed versus quality | Covered | Covered | Covered | p07 (prompt with a look list: the deadline, what you cut and what you protected, how you checked quality) | A frame only, with no sample answer. Enough under the behavioral rule | none |
| PX-55 | Adobe: keep cloud costs down while scaling (vendor, 0.5) | Shallow | Covered | Covered | design#t-app nexts (More important): cost per user, scaling down when idle, sizing from real use, log retention, storage class, interruptible machines, a commitment, a budget alert | none | none |
| PX-11 | Scale AI: debugging in a large unfamiliar codebase | Shallow | Covered | Covered | se#t-unfamiliar (More important: more on a very large code base, nexts on 300 files and on code you have read only half of), sef-s20 (More important) | none | none |
| PX-33 | Amazon SA recruiter: tell me about your cloud experience | Shallow | Covered | Covered | se#t-sa next (a one-minute frame) and se#t-recruiter next (both More important) | none | none |

## Site test

Served with a scratch answers log outside the repository (`ANSWERS_FILE=... node serve.js 8441`) and opened in headless Chromium (Playwright 1.65.1). The server was stopped afterwards.

- **Checks.** `node tools/subject-picks.js` wrote 225 subjects and 1,386 places. `node check-data.js`: "No problems found" after the last edit. `node tests/serve-test.js`: 42 passed, 0 failed.
- **Study sheet minutes for the solutions role** match `site/data/picks.js`, follow-up chains included:

| Subject | On the sheets | From picks.js |
|---|---|---|
| Sign-in: OAuth, OpenID Connect, SAML and tokens | 25 min (solutions tech, implementation build) | More 17 + chains 8 |
| APIs: pages, limits, retries and webhooks | 16 min (solutions tech and code, forward deployed code, implementation build) | More 13 + chains 3 |
| SQL | 67 min for solutions; 63 min for business operations, role analyst | More 63 + chains 4 |
| Solutions engineer interviews, round by round | 10 min (solutions recruiter) | More 10 |
| Practical code on messy data | 76 min | More 76 |
| Excel | 14 min | More 14 |
| Connect two systems | 34 min | More 34 |
| A web app that stays up | 6 min | More 6 |

- **Subject pages.** With role `solutions`, "Say it out loud: follow-up chains" shows "Follow-up chains: API keys and directory sign-in" on the sign-in subject, "Follow-up chains: webhooks" on the API subject and "Follow-up chains: date windows in SQL" on the SQL subject. With role `support`, the sign-in subject keeps its own chains there and shows the solutions chains under "More, if there is time". The new items show where they belong: "How a language model works" and "A machine learning system" on "Machine learning basics", "The live spreadsheet test" on "Excel", "Salesforce platform basics for consultants and forward deployed engineers" on the architect and partner interviews subject, "A point of sale for 30 bakeries" on "Connect two systems", "A social app" on "A web app that stays up", "The design round" on "Solutions engineer interviews, round by round", and "A chat page in React" on "Practical code on messy data". "Train and check a model" is a Less important part of "Practical code with someone watching", under "More, if there is time" of "Practical code on messy data".
- **Pages and links.** 53 pages opened: the three guides, the solutions start page, all 37 study sheets of the five families, and 12 subject pages. None logged a console error or a failed request. All 1,132 links between the site's own pages load. Three anchors looked missing at first: `guide.html#sol-api` from the sign-in subject under role support, and `guide.html#sup-ml` and `#sup-auth` under role solutions. Each names a section of another role. The guide page then widens its list to related sections and scrolls to the part, which a check with a longer wait confirmed. None is broken.
- **"Only More important"** was checked in a fresh browser per page, after every closed part had drawn. On the three guides it hides every tagged part (se 97, design 90, revops 75) and keeps every More important heading (141, 152, 64) and chain. On the 12 subject pages it hides every tagged topic, case and box too, and keeps all More important parts. One fix (L-35): in "APIs and integrations", 5 rows of the status code table and one paragraph carried their tag inside a cell or a sentence, where the filter does not read it. What stays visible by design:
  - the tag legend;
  - the "Can skip" label on the video and reading card;
  - questions under "Check yourself", whose tag sits in the question line (122 such lines across the guide files, by many sessions).
- **The forward deployed code sheet** shows the new note on the Mistral AI deployment round.

## Checkers' rows

Each checker's table as it reported it, with the rows numbered by checker. Line numbers are those at the time of the check.

### A: Code: every Python, SQL and JavaScript answer in the new exercises, run

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| A-1 | sef-s12 model gives the 3 stated results | scen/solution-rounds.js:1499 | `python t12.py` | Correct | none |
| A-2 | sef-s12 handles no players, all tie, zero rounds | :1499 | `t12.py`, 2000 random games against a reference | Correct | none |
| A-3 | sef-s12 "In reports of this shape, the real test is the rule that comes next" | :1501 | FD-31 (follow-up: a working answer, not an optimal one); a new rule is in FD-52, FD-84 | Partly right | Rewrote: Palantir wanted a working answer; in other tasks a new rule comes next, such as a joker |
| A-4 | sef-s13 score and best_score give the 7 stated results | :1528 | `t13.py` | Correct | none |
| A-5 | sef-s13 pair before triple makes 4,4,4 score 10; two jokers = 81 tries | :1530 | `t13.py` (wrong order run) | Correct | none |
| A-6 | sef-s14 exhibit: 9, 24, 0, 33, "ValueError: NOPE is not inside" | :1557 | `t14.py` | Correct | none |
| A-7 | sef-s14 "3 dollars for each hour that has started": `math.ceil(time - start)` | :1557 | `t14.py`: 2.2 - 1.2 = 1.0000000000000002, so a 1.2 to 2.2 stay paid 6; 254 such pairs on a 0.1 hour grid | Wrong | Model rounds first: `hours = math.ceil(round(time - start, 6))`; e adds one sentence on floats. `t14b.py`: 0 mismatches on a 0.01 hour grid, exhibit unchanged |
| A-8 | sef-s14 errors on double enter and leave without enter | :1557 | `t14.py` | Correct | none |
| A-9 | sef-s15 six results 5, -1, 6, 4, 10, 8 | :1587 | `t15.py`; examples 5 and 6 also by hand | Correct | none |
| A-10 | sef-s15 BFS would take the wet top path, cost 7 | :1589 | `t15.py` (BFS: 4 steps, cost 7) | Correct | none |
| A-11 | sef-s15 cost: squares x (breaks+1) x log | :1589 | `t15b.py`, 1500 random grids against Bellman-Ford | Correct | none |
| A-12 | sef-s16 results; Park 4, others 2; ties by name | :1615 | `t16.py`, 3000 random against sorted() | Correct | none |
| A-13 | sef-s16 nsmallest = sorted()[:n], heap pays off for small k | :1617 | https://docs.python.org/3/library/heapq.html | Correct | none |
| A-14 | sef-s17 80, 0, 0; greedy 70; upward loop takes a parcel twice; cost n x limit | :1642 | `t17.py` (upward gives 90), 3000 random against brute force | Correct | none |
| A-15 | sef-s18 2, 3, 1, 0; left = right case; n log n | :1669 | `t18.py`, 3000 random against brute force | Correct | none |
| A-16 | sef-s19 results; dict keeps insertion order; counts need a tuple | :1696 | `t19.py` (Counter as key: TypeError) | Correct | none |
| A-17 | sef-s20 buggy code gives "Ana", "Ben", "Bo", ValueError as stated | :1716 | `t20.py` | Correct | none |
| A-18 | sef-s20 fixed model and average_minutes give the stated results | :1724 | `t20.py` | Correct | none |
| A-19 | sef-s21 five results; trapped_slow agrees | :2022 | `t21.py`, 5000 random | Correct | none |
| A-20 | sef-s21 "some point on the right is higher than everything seen on the left" | :2024 | `t21b.py`, every list up to length 7 | Correct | none |
| A-21 | sef-s21 Why Less important: Palantir grid, Scale AI, Decagon | :2024 | FD-33, FD-51, PX-9, FD-91 | Correct | none |
| A-22 | sef-s22 `node orders.js` prints "All 6 tests passed." | :2056 | `node orders.js` | Correct | none |
| A-23 | sef-s22 page: loading, 500 with Try again, retry, rows, filter " cafe ", "zoo"; names stay text | :2056 | `jsdom/page-test.js` with a fake fetch | Correct | none |
| A-24 | sef-s22 hint "`fetch` fails only when no answer arrives" | :2044 | MDN Using Fetch: rejects on "a network error or a bad scheme" (also abort, CORS) | Partly right | Now "fails on a network error, not on an error status" |
| A-25 | sef-s22 Why Less important: Mistral React chat, Stripe API page | :2058 | FD-65, FD-81 | Correct | none |
| A-26 | sef-b05 exhibit returns 7 | :1743 | `tb05.py` | Correct | none |
| A-27 | sef-b05 option 2: deque, mark when added, gives 1 | :1746 | `tb05.py` | Correct | none |
| A-28 | sef-b05 option 3: (1,0) last gives 1, right square 9 | :1747 | `tb05.py` | Correct | none |
| A-29 | sef-b05 option 1 why: "A wrong bound ... would not make the path longer" | :1745 | Skipped squares can force a longer path; a bound too big indexes past the grid | Wrong | Now "would skip squares or crash at the edge of the grid. It cannot explain why a square next to the start comes out 7 steps away." |
| A-30 | sef-b05 option 4 why | :1748 | reading | Correct | none |
| A-31 | sef-b06 missing await: `r.json()` fails on the first item | :1777 | `tb06.py`: AttributeError 'coroutine' object has no attribute 'json' | Correct | none |
| A-32 | sef-b06 other points (client never closed, blocking sleep, over 100 s for 200 ids, gather and Semaphore, raise_for_status, `id` is a built-in) | :1777 | `tb06.py`, fixed version on MockTransport: 5 ids in 0.50 s, 500 gives HTTPStatusError, no price gives KeyError; https://www.python-httpx.org/async/ | Correct | none |
| A-33 | sef-b06 model 169 words; aim 100 to 220 but check 80 to 240 | :1777 | `checks.js`; 26 items use the same margin | Correct | none |
| A-34 | sef-l01 answers: Leeds 2, Hull 1, York 1; 190, 95, 60; no total after COUNT BY; Leeds 2 | :1803 | by hand, and SQL in sqlite3 ("no such column: total") | Correct | none |
| A-35 | sef-l01 the new rule changes none of the first three answers | :1803 | by hand | Correct | none |
| A-36 | sef-l02 arithmetic 7.2, 0.5, 79.8 below 84.0; 249 words; 8 checks | :2091 | `checks.js` | Correct | none |
| A-37 | api-sol-01 client key public, limited to allowed origins; API key secret; HMAC checks webhooks | q/api.js:1369 | https://docs.adyen.com/development-resources/client-side-authentication/ ; .../api-credentials/ ; .../verify-hmac-signatures/ | Correct | none |
| A-38 | api-sol-02 OIDC and SAML authenticate, OAuth 2.0 authorizes | q/api.js:1403 | https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization (updated 2026-12-05) | Correct | none |
| A-39 | api-sol-03 Sender: do not resend without change; Receiver: may succeed later | q/api.js:1437 | https://www.w3.org/TR/soap12-part1/ 5.4.6 | Correct | none |
| A-40 | api-sol-04 header, 24 months, 410 Gone, rename breaks, add does not, Deprecation and Sunset | q/api.js:1471 | https://docs.github.com/en/rest/about-the-rest-api/api-versions | Correct | none (doc now says "supported for 24 months"; "at least" still true) |
| A-41 | api-sol-05 406 or the default format; 415 is about the body sent | q/api.js:1506 | RFC 9110 12.5.1; MDN 406 ("may be preferable") | Correct | none |
| A-42 | api-sol-06 signing rejects unsigned SASL and clear text simple binds; "Strong Authentication Required"; 636, 3269, code 49 | q/api.js:1540 | https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-signing-in-windows-server (2026-02-12) | Correct | none |
| A-43 | dec-15 lateness can be measured from orders alone | q/decomp.js:498 | the table in the item: orders has no promised time | Partly right | Added "The promised time is not in orders, so ask for it."; "first question" became "next question" |
| A-44 | dec-16 one accounts query tests all three causes | q/decomp.js:522 | reading | Correct | none |
| A-45 | dec-17 random holdout; clickers are self-selected | q/decomp.js:546 | Kohavi 2009 survey (link loads) | Correct | none |
| A-46 | dec-18 decision first, then gaps | q/decomp.js:570 | Palantir open-ended page (loads) | Correct | none |
| A-47 | dec-19 Rules of ML names a feedback loop as a cause of trouble | q/decomp.js:594 | Rules of ML: "A feedback loop between your model and your algorithm"; Rule #34 held-out sample | Correct | none |
| A-48 | All 16 cited links load | the items | curl, HTTP 200 for each | Correct | none |

### B: Revenue operations: the live spreadsheet test, follow-ups, practice items and terms

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| B-1 | TEXTSPLIT is listed for Excel for Microsoft 365, the web and Excel 2024, not Excel 2021 | revops-topics-2.js:563; q/excel.js:538 (ops-ex-01 e) | https://support.microsoft.com/en-us/excel/functions/textsplit-function (Applies To: 365, 365 for Mac, web, 2024, 2024 for Mac) | Correct | none |
| B-2 | `TEXTSPLIT(A2, ", ")` spills the parts across columns | revops-topics-2.js:565 | same page (syntax TEXTSPLIT(text,col_delimiter,[row_delimiter],...)); LibreOffice run: "Lee, Dana" gives Lee / Dana, "Lee, Dana Marie" gives Lee / Dana Marie | Correct | none |
| B-3 | Text to Columns: Data, Text to Columns, Delimited, tick the delimiters | revops-topics-2.js:565 | https://support.microsoft.com/en-us/office/split-text-into-different-columns-30b14928-5550-41f5-97ca-7a3e9c363ed7 | Correct | none |
| B-4 | `TEXT(A2,"yyyy-mm-dd")` shows 3 March 2026 as 2026-03-03, and the result is text | revops-topics-2.js:566; q/excel.js:574 | https://support.microsoft.com/en-us/excel/functions/text-function ("converts numbers to text, which may make it difficult to reference in later calculations"); run: 2026-03-03, ISTEXT TRUE, serial 46084 | Correct | none |
| B-5 | A rule starts with = and returns TRUE or FALSE; `=$C2<TODAY()` colors whole rows | revops-topics-2.js:567; q/excel.js:610 | https://support.microsoft.com/en-us/office/use-formulas-to-apply-conditional-formatting-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f ; mixed references page ($B4); run: rule translated from A2 to every cell of A2:F6, and a real rule exported to HTML colored exactly the past-due rows | Correct | none |
| B-6 | MAXIFS(C:C,B:B,"West") is the largest West amount; MINIFS the smallest; both 0 when nothing matches | revops-topics-2.js:568; q/excel.js:646 | MAXIFS and MINIFS pages (example 6: 0, "No cells match the criteria"); run: 75000, 30000, 0, 0 | Correct | none |
| B-7 | Mismatched range sizes give #VALUE! | ops-ex-04 e | MAXIFS and MINIFS remarks | Correct | none (LibreOffice shows Err:502 instead; Excel docs say #VALUE!) |
| B-8 | The recorder writes VBA; a macro recorded on a range runs only on that range | revops-topics-2.js:569; q/excel.js:682 | https://support.microsoft.com/en-us/office/automate-tasks-with-the-macro-recorder-974ef220-f716-4e01-b015-3ea70e64937b ("will not run the process on the new row") | Correct | none |
| B-9 | .xlsx can't store VBA; save as .xlsm | revops-topics-2.js:569; q/excel.js:682 | https://support.microsoft.com/en-us/excel/save-a-workbook-in-another-file-format | Correct | none |
| B-10 | Live Excel test, revenue operations, Figment, Nov 2025 | sheettest table row 1 | GT-20 | Correct | none |
| B-11 | Which Excel functions you use, Signifyd, May 2025 | table row 2 | GT-23 | Correct | none |
| B-12 | Formulas and pivot tables, Salesforce sales strategy and operations, June 2025 | table row 3 | GT-29 | Correct | none |
| B-13 | About 10 tasks in 15 minutes, Enforce implementation analyst, about mid 2024 | table row 4 | IM-56 | Correct | none |
| B-14 | S&P Global task: lookups, smallest and largest, macro, SQL; "likely" implementation analyst | table row 5 | IM-57 ("minimum and maximum"; title not confirmed) | Correct | none (MINIFS and MAXIFS is the guide's reading of "minimum and maximum") |
| B-15 | Excel in 3 of 51 GTM rows, SQL in 1 | revops-topics-2.js:561; revops-review.js:25 | gtm_revops.md GT-20, 23, 29 and GT-34; scoring_impl_gtm.md C22 and C21 | Correct | none |
| B-16 | Two analyst tests, one title not confirmed; each row one review read as a search summary | revops-topics-2.js:561 | IM-56, IM-57 and all five rows "search snippet" | Correct | none |
| B-17 | Tag More important | sheettest imp | jd_depth.md: Excel and BI in all 9 GTM and revops postings; owner rule on posting-named skills. The round itself is rare (1 live test in 51 rows) | Correct (judgment) | none |
| B-18 | Named sections Excel, Excel and SQL analysis; see bi#t-live; terms pivot, xlookup | sheettest what, see, terms | guide/analyst.js ana-excel; guide/dc-capacity.js dcc-analysis (has a timed-test method); bi-topics-4.js live; t/analysis.js | Correct | none |
| B-19 | Model answer: count empty second parts to find the names with no comma | sheettest a | run: COUNTIF of empty second parts = 1 for the one no-comma name | Correct | none |
| B-20 | Model answer fallback: "Text to Columns on a copy of the column" | revops-topics-2.js:590 | CSV-import simulation: comma only leaves " Dana" with a leading space; comma plus space splits the middle names off and splits "Dana Lee" too, which hides the no-comma rows from the check | Partly right | Fixed: "with only the comma ticked, and then TRIM, which removes the space left before each first name" |
| B-21 | Follow-ups: pivot versus formula; 3 rows off; weekly report | sheettest next | reasoning; macro range as row 8 | Correct | none |
| B-22 | Item 1A of the 10-K lists the most significant risks; GT-30 | revops-topics-1.js:56 | https://www.sec.gov/answers/reada10k.htm (loads, modified 07/01/2011); GT-30 | Correct | none |
| B-23 | Loop, kinds and ownership follow-ups (5 pairs, no facts) | revops-topics-1.js:57, 100, 101, 188, 190 | none needed | Correct | none |
| B-24 | Pin one model version and watch retirement dates | revops-topics-1.js:238 | GT-12; https://platform.claude.com/docs/en/about-claude/models/overview ("Every Claude model ID is a pinned snapshot"; retirement dates on Model deprecations) | Correct | none |
| B-25 | How well do you know Clay; without Clay, why take the risk | revops-topics-1.js:292, 293 | GT-8, GT-9 | Correct | none |
| B-26 | One Clay table holds at most 50,000 rows | revops-topics-1.js:344; review idea "Know how Clay works" | https://university.clay.com/docs/sources ("a 50,000-row limit across all plans"; Enterprise auto-delete for more) | Correct | none |
| B-27 | Accounts that match nothing go to an owned review list | revops-topics-1.js:345 | none needed | Correct | none |
| B-28 | Cost per meeting and per pipeline dollar: "tools, data and people's time, divided by the meetings" | revops-topics-1.js:387 | arithmetic: the per-dollar figure divides by pipeline dollars, not meetings | Partly right | Fixed: "add up tools, data and people's time, then divide by the meetings, and separately by the pipeline dollars" |
| B-29 | Sequence follow-up; govpipe award gap | revops-topics-1.js:388, 433 | none needed | Correct | none |
| B-30 | Average PWin 60% against 30% won means the estimates run high; capture lead follow-up | revops-topics-1.js:475, 476 | arithmetic | Correct | none |
| B-31 | Dashboard page: each chart fed by one report | revops-topics-1.js:580 | Trailhead reports and dashboards overview ("Each dashboard widget is based on a single source report") | Correct | none |
| B-32 | Dynamic dashboard, "so each manager sees their own team" | revops-topics-1.js:581 | Trailhead: running user's "security settings determine which data to display"; dynamic means the logged-in user. Own team only when access is limited to the team | Partly right | Fixed: "so each manager sees what their own access allows. If that is more than their team, also filter the source report to the viewer's team." |
| B-33 | Funnel, win rate, hygiene, bottleneck follow-ups (6 pairs) | revops-topics-2.js:41, 79, 80, 282, 283, 491 | none needed; 50% then 40% consistent with line 78 | Correct | none |
| B-34 | Duplicate rule: "start with alerts and a report, then block" so a nightly load does not fail | revops-topics-2.js:241 | Salesforce Help, Things to Know About Duplicate Rules, as read by the second review (P25, V-70: through the APIs "no alert is shown and users can't save records"); Metadata API DuplicateRule (search summary: without alert, "The API inserts the record"); the guide's own bulk topic, line 311 | Wrong | Fixed: "...and through the API an alert blocks the save too. So start with a rule that allows the save and only reports the duplicate, then block. [[sf_duprules sf_dupheader]]" |
| B-35 | Triggers get batches of 200; 100 SOQL queries per transaction; per-record queries or saves run out | revops-topics-2.js:328; practice P49 | https://trailhead.salesforce.com/content/learn/modules/apex_triggers/apex_triggers_bulk (200 records; 100 sync, 200 async; 150 DML); 200 / 100 = 2 | Correct | none |
| B-36 | SQL rating; latest stage with ROW_NUMBER ... DESC, keep row 1 | revops-topics-2.js:533, 534 | sqlite run on made-up history: one row per deal, the newest stage | Correct | none |
| B-37 | Ties: the pick can change between runs; tie-breaker on the row ID | revops-topics-2.js:535 | https://learn.microsoft.com/en-us/sql/t-sql/functions/row-number-transact-sql (no guarantee unless ORDER BY values are unique); sqlite: same query on reversed input picked another stage | Correct | none |
| B-38 | Ties: "then check that every deal returns one row" | revops-topics-2.js:535 | sqlite: rows with rn = 1 equal distinct deals (3 = 3) even with a tie present, so the check cannot fail; counting deals whose latest time appears twice found the tie | Partly right | Fixed: "To see how often it decides, count the deals whose latest time appears twice. Getting one row per deal proves nothing here, because ROW_NUMBER always keeps exactly one." |
| B-39 | Margin 40%, markup 66.7% | practice P44; term gross-margin | https://extension.psu.edu/whats-the-difference-between-markup-and-profit (updated September 23, 2026); 40/100, 40/60 | Correct | none |
| B-40 | 10% off: profit $40 to $30, 1.33 times the deals, 25% of profit | practice P45; term gross-margin test | arithmetic: 40/30 = 1.333, 10/40 = 0.25 | Correct | none |
| B-41 | Clay in three sentences; in a waterfall you pay only when a provider finds data | practice P46 | https://university.clay.com/docs/work-email-waterfall ("You only pay credits for the provider that finds a match"); https://www.clay.com/claygent | Correct | none |
| B-42 | Waterfall on 100 rows: 50, 20, 10 paid, 20 rows pay nothing; Actions on top; validation costs credits | practice P47 | email waterfall page ("The validation step does cost Clay credits"); https://www.clay.com/faq/do-unsuccessful-searches-consume-data-credits-what-about-actions (a waterfall with no result uses no credits or Actions); 100 - 50 - 20 - 10 = 20 | Correct | none |
| B-43 | Dynamic dashboard: each viewer sees what their own access allows | practice P48; term dynamic-dashboard | Trailhead reports and dashboards overview | Correct | none |
| B-44 | Win rate idea: 12 / 23 = 52.2%, 12 / 29 = 41.4%, HubSpot same stage, Salesforce divides by qualified opportunities | revops-review.js:11 | HubSpot coverage page ("8 and lost 24, you're at 25%"; "same stage"); https://www.salesforce.com/sales/win-rate/ (June 29, 2026); second review RA-16 | Correct | none |
| B-45 | Coverage idea: target "usually a quarter", 1 / win rate, 25% gives 4x, 3x fits 33% | revops-review.js:12 | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | Correct | none |
| B-46 | AI output idea; capture words idea | revops-review.js:16, 23 | second review I-18, RA-9, RA-20 (not redone) | Correct | none |
| B-47 | Loops idea: one review says Clay's loop had a mock discovery call | revops-review.js:21 | GT-6 (Feb 2026, search snippet); counts per second review I-24 to I-26 | Correct | none |
| B-48 | Commission math: 0 of 51 bank rows | revops-review.js:24 | gtm_revops.md (GT-27 is deal margin, not commission) | Correct | none |
| B-49 | 4 of 51 rows ask about Clay itself | revops-review.js:26 | GT-2, GT-5, GT-8, GT-9 | Correct | none |
| B-50 | ops-ex-01 key and the three wrong-option notes (rows, " Dana", wrong order) | q/excel.js:538 | LibreOffice run: TEXTSPLIT(A2,,", ") spilled down; TEXTSPLIT(A2,",") gave "[ Dana]"; TEXTSPLIT(", ",A2) gave ", " | Correct | none |
| B-51 | ops-ex-02 wrong options: 03-03-2026, Mar 3, 2026, wrong order | q/excel.js:574 | run: 03-03-2026; Mar 3, 2026; TEXT("yyyy-mm-dd",A2) gave "yyyy-mm-dd" | Correct | none |
| B-52 | ops-ex-03 wrong options: no $ drifts (B2 checks D2); $C$2 all or none; > colors future | q/excel.js:610 | run: translated rules as stated | Correct | none |
| B-53 | ops-ex-04 wrong options: swapped ranges give 0; MAX ignores region; MINIFS smallest | q/excel.js:646 | run: 0, 90000, 30000 | Correct | none |
| B-54 | ops-ex-05 options and notes | q/excel.js:682 | macro recorder page | Correct | none |
| B-55 | ops-ex-06: Delimited with Space; comma does nothing; fixed width fails; Destination | q/excel.js:718 | Text to Columns page; CSV simulation: "Dana Lee" split at space, unchanged at comma; a cut after 5 characters gave "Chris" and "topher Park" | Correct | none |
| B-56 | gtm-motion and operating-model definitions | t/salesops.js:982, 1083 | GT-1; definitions | Correct | none |
| B-57 | ICP describes the company, a persona a person | t/salesops.js:1011 | HubSpot blog, ICPs and buyer personas ("An ideal customer profile (ICP) defines the perfect company"; persona "an individual decision-maker") | Correct | none |
| B-58 | Actions: 1 per record enriched or exported; Data Credits buy data or AI; own key removes the Data Credit, the Action stays | t/salesops.js:1035 | https://university.clay.com/docs/credits | Correct | none |
| B-59 | Claygent: inputs and instructions, web research, structured output with reasoning | t/salesops.js:1069 | https://www.clay.com/claygent ("Every Claygent decision comes with a full reasoning trace") | Correct | none |
| B-60 | Claygent test: "check ... against the pages it cites" | t/salesops.js:1070 | Clay's page names a reasoning trace, not citations; Clay Community answers say source URLs are not included unless you add an output for them | Partly right | Fixed: "It doesn't always say which page an answer came from, so before the results go to the CRM, open the web pages yourself for a sample of rows and check its answers." |
| B-61 | Sources load: 10 Microsoft pages, SEC, Penn State, 5 Clay pages, 2 Trailhead modules | revops-sources.js:93-113 | each opened 2026-12-23; all 113 [[keys]] in the guide resolve (script) | Correct | none |
| B-62 | Glassdoor sources qb4_g_figment, signifyd, sfops, enforce, spglobal, clay | revops-sources.js:131-144 | Glassdoor refuses automated reads | Cannot verify | none (claims match bank rows) |

### C: Salesforce platform facts, and the sales operations quiz items

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| C-1 | what: platform parts (Apex, components, Flow, permissions, sharing, events) | se-topics-2.js:1154 | Trailhead units below | Correct | none |
| C-2 | what: "Consultant and architect interviews at Salesforce and its partner firms ask how these work" | se-topics-2.js:1154 | PD-37 to PD-43: every employer is Salesforce. No bank row is from a partner firm | Partly right | Dropped "and its partner firms" |
| C-3 | what: forward deployed interviews add Agentforce | se-topics-2.js:1154 | Salesforce FDE postings are titled "Agentforce Forward Deployed Engineer" (careers.salesforce.com jr305527, Built In). FD-66 to FD-68 ask about LLMs, LangChain and AI work | Correct | none |
| C-4 | why: 12 of 417 rows | se-topics-2.js:1155 | Bank: 69+51+94+75+51+77 = 417. Salesforce platform or AI rows: PD-37 to PD-43, FD-66 to FD-69, PX-62 = 12 | Correct | none |
| C-5 | why: "7 for technical consultants and architects, 4 for forward deployed engineers" | se-topics-2.js:1155 | FD-69's role is "AI Engineer" (London, Taro) | Partly right | Now "3 for forward deployed engineers, 1 for an AI engineer" |
| C-6 | why: most rows rest on Glassdoor search summaries | se-topics-2.js:1155 | 9 of 12 (PD-37 to PD-43, FD-66, FD-67) | Correct | none |
| C-7 | Tag Less important | se-topics-2.js:1150 | 12 of 417 rows (2.9%), all from one employer, 9 of them snippets, PX-62 weighted 0.5. 27 of 170 saved postings name Salesforce. Only 2 name platform skills (SOQL, admin). None name Apex, LWC, Flow, MuleSoft or Agentforce | Correct | none |
| C-8 | Triggers: before (check or change) and after (system values such as Id) | :1159 | trailhead .../apex_triggers_intro | Correct | none |
| C-9 | A trigger runs on up to 200 records at a time | :1159 | Trailhead bulk unit: "Triggers execute on batches of 200 records at a time" | Correct | none |
| C-10 | Limits: 100 queries sync, 200 async, 150 DML | :1160 | Apex Dev Guide 68.0, Per-Transaction Apex Limits (also: 50,000 rows, 10,000 DML rows, CPU 10 s and 60 s, heap 6 and 12 MB, 100 callouts) | Correct | none (see note A) |
| C-11 | 75% coverage, all tests pass, each trigger some coverage | :1161 | trailhead .../apex_testing_intro | Correct | none |
| C-12 | Future, batch, queueable, scheduled | :1162 | trailhead .../async_apex_introduction | Correct | none |
| C-13 | Flow before or after save; Apex for busy objects | :1163 | Trailhead record-triggered flows. Architect guide: "Use Apex triggers for Salesforce Objects for high density automations" | Correct | none |
| C-14 | LWC files; LDS shared cache and single records; Apex for one transaction | :1164 | Trailhead lwc, lds ("LDS functions allow you to work with single records only"), lwcapex | Correct | none |
| C-15 | One profile, several permission sets and groups; FLS | :1165 | trailhead .../data_security_objects, _fields | Correct | none |
| C-16 | OWD most restrictive; role hierarchy; sharing rules only add | :1166 | trailhead .../data_security_overview | Correct | none |
| C-17 | CDC fixed shape, PE your fields, both replay 3 days | :1167 | Architect event-driven guide: "3 days" for both. PE guide 68.0: high-volume events kept 72 hours. Legacy standard-volume events: 24 hours, retired in Summer '27, and new events are high volume since API 45.0. CDC guide 68.0: three days | Correct | none |
| C-18 | MuleSoft system, process, experience APIs | :1168 | Trailhead API-led connectivity | Correct | none |
| C-19 | Subagents, formerly topics; actions: flow, prompt template, Apex | :1169, :1206 | Trailhead agent actions: topics are being renamed subagents, with "same functionality, new name" | Correct | none |
| C-20 | OWD never gives more than the object permission; Salesforce recommends permission sets | :1173 | Trailhead records, objects | Correct | none |
| C-21 | API 67.0+: database operations in user mode by default; older classes in system mode | :1173, :1211 | Apex Dev Guide 68.0, Versioned Behavior Changes, Version 67.0. Trailhead Winter '27 maintenance unit (object permissions, FLS and sharing enforced) | Correct | none |
| C-22 | Models API: Bedrock, Azure OpenAI, OpenAI, Vertex AI; Apex and REST; BYOLLM; all calls through the Trust Layer | :1174 | Trailhead Models API: "All Models API calls go through the Einstein Trust Layer" | Correct | none |
| C-23 | Name "Einstein Trust Layer" | :1174 | salesforce.com/financial-services/ai-stewardship-imperative-financial-services: "Agentforce Trust Layer (formerly Einstein Trust Layer)". Trailhead unit: "Meet the Agentforce Trust Layer" | Outdated | Now "the Agentforce Trust Layer, which many pages still call by its old name, the Einstein Trust Layer", cites qb2_sf_trust too |
| C-24 | Trust Layer features; masking off for agents | :1174 | Trailhead trust unit: "Data masking for LLMs is currently disabled for agents" | Correct | none |
| C-25 | "In one search summary, a Salesforce FDE was asked about another LLM and LangChain" | :1175 | FD-66 (undated) and FD-67 (Mar 2026, no offer) are two rows | Partly right | Now "In Glassdoor search summaries, Salesforce forward deployed engineer candidates were asked" |
| C-26 | Blind: first round on own AI work and its problems | :1175 | FD-68. The Blind post opens: a commenter's first round was "more about experience in AI, challenges in AI projects" (Sep 2025) | Correct | none |
| C-27 | London AI engineer walked through an agent system | :1175 | FD-69 (read in a browser by the bank). Taro answers HTTP 429 today | Correct (bank row) | none |
| C-28 | breaks: query or save in a loop hits the limit with 200 records | :1179 | 200 > 100 queries; 200 > 150 DML | Correct | none |
| C-29 | breaks: page layout does not secure a field | :1183 | Trailhead fields | Correct | none |
| C-30 | breaks: one entry point per object | :1184 | Architect guide: "For a given Salesforce Object, use one mechanism as your entry point into automation" | Correct | none |
| C-31 | next: query limit and the map fix | :1193 | Trailhead bulk | Correct | none |
| C-32 | next: batch Apex 200 by default, new limits each batch | :1194 | Trailhead batch: "The default batch size is 200 records"; "Every transaction starts with a new set of governor limits" | Correct | none |
| C-33 | next: PE or CDC; LLM choice; LangChain; Agentforce parts | :1195 to :1198 | as rows 17, 19, 22 | Correct | none |
| C-34 | next: LDS and Apex in LWC (@AuraEnabled, cacheable, no DML, imperative, refreshApex) | :1199, :1200 | Trailhead lwcapex: "LDS is unaware of the data that's cached by Apex methods" | Correct | none |
| C-35 | next: Flow or Apex; missing field; component shows a field | :1201 to :1203 | as rows 13, 15, 21 | Correct | none |
| C-35b | next (added at 17:03 by another session, not in the packet): connectedCallback and disconnectedCallback | :1200 | LWC Developer Guide page qb6_lwc_dom, read in the built-in browser. It covers parent to child, firing more than once, "You can't access child elements from the callbacks because they don't exist yet", and not marking the hooks async | Correct | none |
| C-36 | q/a: 5,000 / 200 = 25 calls; 200 queries fail at the 101st | :1205 | Arithmetic checked. True in normal (synchronous) code | Correct | none (see note A) |
| C-37 | deep: CDC payload predefined, PE user defined, Pub/Sub API recommended | :1209 | Architect guide: "use it for any new publish/subscribe patterns" | Correct | none |
| C-38 | deep: PE defined like a custom object, messages cannot be changed or deleted | :1210 | Trailhead PE: "you can't update or delete event messages" | Correct | none |
| C-39 | so-44: pay only the provider that finds a match; validation costs credits | salesops.js:1481 | university.clay.com/docs/work-email-waterfall | Correct | none |
| C-40 | so-45: Actions and Data Credits; your own key removes the Data Credit cost, the Action stays | salesops.js:1517 | university.clay.com/docs/credits: "an Action will still be consumed" | Correct | none |
| C-41 | so-45: 50,000 rows per table on every plan | salesops.js:1517 | university.clay.com/docs/sources: "Clay tables have a 50,000-row limit across all plans". The cited credits page does not say it | Correct | none |
| C-42 | so-46: margin 40%, markup 66.7% | salesops.js:1553 | 40/100, 40/60, recomputed; PSU Extension | Correct | none |
| C-43 | so-47: 33.3% more deals; the discount takes 25% of the profit | salesops.js:1589 | 40/30 = 1.333; 10/40 = 0.25 | Correct | none |
| C-44 | so-48: batches of 200; 100 sync queries; 150 DML | salesops.js:1625 | Trailhead bulk; Apex guide | Correct | none (see note A) |
| C-45 | so-49: running user; dynamic dashboard; one source report per component | salesops.js:1661 | Trailhead dashboards: "Each dashboard widget is based on a single source report" | Correct | none |
| C-46 | so-50: 10-K Item 1A risks in order of importance; Item 7; EDGAR | salesops.js:1697 | sec.gov/answers/reada10k.htm (WebFetch reads it, curl gets 403) | Correct | none |
| C-47 | term: External ID holds the other system's ID | t/salesops.js:1155 | Apex guide 68.0, upsert on external ID fields | Correct | none |
| C-48 | term test: upsert none, one or several matches | t/salesops.js:1155 | Second review V-69 (revops_pipeline_crm_check.md), reused. Apex guide: "matched multiple times ... not inserted or updated" | Correct | none |
| C-49 | term vs: the AWS external ID | t/salesops.js:1155 | docs.aws.amazon.com IAM third-party access (confused deputy). AWS adds that it is not a secret | Correct | none |
| C-50 | Sources qb2_sf_tc, qb2_sf_ta, qb2_sf_fde (Glassdoor) | se-sources.js:317-319 | HTTP 403, as in the bank | Cannot verify | none |
| C-51 | Source qb2_pf_sa (Prepfully) | se-sources.js:322 | Opens: "How do you approach governor limits when designing Apex code or automations?", tagged Salesforce, about 4 months old | Correct | none |
| C-52 | Note 45 copy: "forward deployed loops (... FD-66 to FD-69)" | research/45...:264 | FD-69 is an AI engineer | Partly right | Now "forward deployed and AI engineer loops" |

### D: How a language model works, the machine learning system, and the two design cases

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| D-1 | llmwork why: 4 of 417 rows on how a model works or is served, all forward deployed or applied AI | design-topics-3.js:656 | FD-48, FD-59, FD-60, FD-61 | Correct | none |
| D-2 | Databricks and Mistral asked what a transformer is; Mistral asked the KV cache (intro call) and latency against RPS, one report each | design-topics-3.js:656 | FD-48, FD-59, FD-60, FD-61 (Jointaro pages returned HTTP 429, not reopened) | Correct (per bank rows) | none |
| D-3 | "Two solutions architect screens" asked what generative AI is, or AI against ML | design-topics-3.js:656 | SE-40 (round "Technical"), PD-28 (round "Not given"), both search snippets | Partly right: neither row says screen | "screens" changed to "interviews ... both seen only in search summaries" |
| D-4 | Prefill reads the prompt and sets the time to first token; decode one token per step sets the flow | design-topics-3.js:657, 665, 698 | https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html (TTFT = queuing + prefill + network) | Correct (simplified: vLLM chunks long prefills, which the deep line covers) | none |
| D-5 | Attention: each token weighs earlier tokens; works on all prompt tokens at once; transformer used attention alone, parallel, faster training | design-topics-3.js:663, 701 | https://arxiv.org/abs/1706.03762; HF causal mask | Correct | none |
| D-6 | KV cache keeps keys and values of earlier tokens, grows with every token; trades compute for memory | design-topics-3.js:664, 670, 693 | https://huggingface.co/docs/transformers/en/cache_explanation ("memory grows linearly") | Correct | none |
| D-7 | Common mistake line: "It holds the keys and values of one request's tokens" | design-topics-3.js:689 | https://arxiv.org/abs/2309.06180 (KV sharing within and across requests); prefix caching | Partly right | now "of the text processed so far" |
| D-8 | vLLM paper: per-request cache large, grows and shrinks, waste limits the batch; 2 to 4 times throughput at the same latency | design-topics-3.js:671, 694 | https://arxiv.org/abs/2309.06180 | Correct | none |
| D-9 | NVIDIA metrics (TTFT, ITL, end-to-end, TPS, RPS); total TPS rises to saturation while per-user TPS falls | design-topics-3.js:672 | NVIDIA NIM metrics page (v2.0.0, loads) | Correct | none |
| D-10 | Cost per token on own GPUs = hourly price / tokens per hour | design-topics-3.js:673 | arithmetic | Correct | none |
| D-11 | KV sum: 2 x 32 x 8 x 128 x 2 B = 128 KiB per token; 10, 39, 156 GiB | design-topics-3.js:678 | rerun: 131,072 B; 9.77, 39.06, 156.25 GiB | Correct | none |
| D-12 | Full cache: vLLM pauses requests and recomputes; cap requests at once | design-topics-3.js:684, 702 | https://docs.vllm.ai/en/latest/configuration/optimization.html | Correct | none |
| D-13 | "In vLLM, fewer requests at once means less waiting for each and less in total" [[qb3_vllm_tune]] | design-topics-3.js:702 | vLLM page has no such sentence; NVIDIA page has it | Partly right (wrong source) | re-cited to qb3_nim, "less output in total" |
| D-14 | vLLM schedules decode first; smaller token budget helps ITL, larger helps TTFT and throughput | design-topics-3.js:702 | vLLM optimization page | Correct | none |
| D-15 | Topic titles named in text (aieng KV cache, transformers; se "Teach me something in three minutes"; "Which model, how fast, how much") | design-topics-3.js:670, 674, 701 | aieng-topics-3.js:449, 491; se-topics-1.js:756 | Correct | none |
| D-16 | mlsystem why: 6 of 417 rows; Blind loop with ML system design, ML coding, DS depth and breadth | design-topics-3.js:767 | PD-9 to PD-11; Blind post opened (Oct 25, 2025) | Correct | none |
| D-17 | Secondhand post: deployment, latency, throughput, nightly against real-time | design-topics-3.js:767 | PD-U39; Blind opened (Jul 12, 2025, "From what I've gathered") | Correct | none |
| D-18 | Snowflake feature store, Databricks RSA Spark and MLflow (search summaries); one AWS review saw no AI | design-topics-3.js:767 | PD-29, PD-32, PD-8 | Correct (per bank rows) | none |
| D-19 | Databricks prep guide asks about pipelines for ML applications | design-topics-3.js:767 | Databricks PDF, Technical Screen: "analytical stacks, machine learning applications" | Correct | none |
| D-20 | Feature store: offline all history, online latest, millisecond reads, less skew | design-topics-3.js:776, 804 | https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html | Correct | none |
| D-21 | Offline store in S3, Parquet, append-only; read data as at a point in time | design-topics-3.js:805, 812 | same page | Correct | none |
| D-22 | MLflow registry: run lineage, alias champion, models:/name@alias, move alias without code change | design-topics-3.js:777, 813 | https://mlflow.org/docs/latest/ml/model-registry/ | Correct | none |
| D-23 | Model Monitor: data quality, model quality, bias drift, feature attribution drift against a baseline; no longer open to new customers | design-topics-3.js:778, 812 | Model Monitor page and availability-change page (banner; AWS points to open-source MLflow plus Evidently, QuickSight, CloudWatch) | Correct | none |
| D-24 | Google: three causes of skew; log served features (rule 29); reuse code (rule 32); Jan 5 / Jan 6 (rule 33); launch without ML (rule 1); simple first model (rule 4) | design-topics-3.js:782-790; solutions.js:175 | https://developers.google.com/machine-learning/guides/rules-of-ml | Correct | none |
| D-25 | sklearn: KFold assumes independent rows; TimeSeriesSplit tests later rows; fit preprocessing on train in a Pipeline; StratifiedKFold keeps class shares; 98% for "nobody cancels" | design-topics-3.js:783-784 | https://scikit-learn.org/stable/modules/cross_validation.html | Correct | none |
| D-26 | Split for a 30-day cancel label: train Jan to Sep, test Oct to Dec (also 60-second answer, sol-des-06 "first 30 months, last 6") | design-topics-3.js:783, 789, 809; solution-design.js:188 | TimeSeriesSplit `gap` (docstring); sklearn time-feature example uses a gap | Partly right: late training labels reach into the test period, so the test is not "how it will be used" | gap added: "leave that much time" sentence; Jan to Aug, Sep left out; "first eight months"; exercise 29 months, one left out, last 6 (29+1+6=36) |
| D-27 | s-feed sum: 300,000 x 5 = 1.5 million reads against 50,000 posts = 30 | design-scenarios.js:445 | arithmetic | Correct | none |
| D-28 | Feeding Frenzy: push or pull per poster and reader pair, by rates; millions of followers; Facebook treats wide-fanout users differently | design-scenarios.js:446-447 | PDF p.1-2 (4.6 million followers; "reportedly employs different feed materialization strategies") | Correct | none |
| D-29 | Hot counters: shard keys and sum on read, or count in memory [[ddb_hot]] | design-scenarios.js:449 | DynamoDB write sharding page (covers only sharding) | Partly right (citation) | citation moved after the sharding clause |
| D-30 | s-pos: parties, yes or no in seconds, settlement in days | design-scenarios.js:465 | Stripe resource page | Correct | none |
| D-31 | Counter: auth and capture in one step; a reader hold lasts about two days | design-scenarios.js:466 | Stripe Terminal "capture within two days"; capture_method automatic; hold table (Visa card-present 5 days) | Correct | none |
| D-32 | Offline: "The reader stores the card payments" | design-scenarios.js:468 | Stripe offline overview: smart reader stores; mobile readers: SDK on the POS device stores | Partly right | "The card reader, or the payment software on the tablet, stores..." |
| D-33 | Offline: authorization only after forwarding; merchant risk; cap each sale and the total | design-scenarios.js:468 | Stripe collect offline (iOS, smart reader): advice to restrict amounts and sums; Stripe max 10,000 USD; Adyen floor limits | Correct | none |
| D-34 | Idempotency key stops a double charge on retry | design-scenarios.js:469 | https://docs.stripe.com/api/idempotent_requests | Correct | none |
| D-35 | Dispute "weeks later"; money taken back at once | design-scenarios.js:470 | https://docs.stripe.com/disputes/how-disputes-work ("usually within 120 days"; debited when it opens) | Partly right (timing) | "days or even months later" |
| D-36 | Less important tags: s-feed (PD-15, one snippet), s-pos (IM-19, IM-20, one Stripe report) | design-scenarios.js:438, 458 | bank rows | Correct | none |
| D-37 | Note 45: "Stripe and Adyen rows (IM-19, IM-20), each from one report" | research/45-...:264 | IM-19 and IM-20 are both Stripe, same report | Wrong | "two Stripe rows (IM-19, IM-20), both from one report" |
| D-38 | PCI DSS v4.0.1 scope | s-pos | no PCI claim in the case | n/a | none |
| D-39 | design-54 key 0; w[1] | q/design.js:1834-1858 | NVIDIA NIM | Correct | none |
| D-40 | design-54 w[2] "Load does not change what the model writes" | q/design.js:1856 | batch size can change outputs slightly (batch invariance) | Partly right | "Load does not make the answers longer. The length comes from the model, the prompt and the limits you set." |
| D-41 | design-54 w[3] "one request's own tokens" | q/design.js:1857 | as row 7 | Partly right | "the text processed so far ... finished answers to hand to other users" |
| D-42 | design-55 key 1 (TTFT), explanation and reasons | q/design.js:1868 | NVIDIA ("longer prompt, larger TTFT") | Correct | none |
| D-43 | design-56 key 3 and reasons | q/design.js:1902 | sklearn cross-validation | Correct | none |
| D-44 | design-57 key 1 and reasons | q/design.js:1936 | Google rules 29, 32 | Correct | none |
| D-45 | sol-des-06 numbers (3% churn, 400 calls, 10% not called) and checks | solution-design.js:165-188 | arithmetic | Correct | split changed, row 26 |
| D-46 | sol-dsml evidence line: one Blind report, 2025 | solutions.js:175 | Blind post Oct 25, 2025 | Correct | none |
| D-47 | Logistic regression: default solver poor on unscaled inputs; correlated inputs make weights unstable | solutions.js:175 | sklearn 1.10: solver "auto" picks lbfgs; tested, ConvergenceWarning says scale; OLS multicollinearity | Correct | none |
| D-48 | Decision trees: little preparation; overfit; unstable; dominant class biases | solutions.js:175 | https://scikit-learn.org/stable/modules/tree.html | Correct | none |
| D-49 | Gradient boosting: "excellent model ... tabular"; HGB gaps and categories; faster above tens of thousands; lr <= 0.1; early stopping above 10,000 | solutions.js:175 | ensemble page; HGB docstring | Correct | none |
| D-50 | kNN: majority vote; brute force slow; curse of dimensionality; scale first | solutions.js:175 | neighbors page (says "less effective", not why) | Correct | none |
| D-51 | Naive Bayes; neural networks (partial_fit, no GPU, scaling, random starts) | solutions.js:175 | naive_bayes and neural_networks_supervised pages | Correct | none |
| D-52 | k-means; PCA centers not scales; IsolationForest; contamination; LOF novelty | solutions.js:175 | clustering, outlier_detection pages; PCA and LOF docstrings | Correct | none |
| D-53 | Feature steps: StandardScaler, outliers; OneHotEncoder unknowns; OrdinalEncoder order; TargetEncoder zip code, shrinkage, fit_transform; imputer strategies, indicator "tends to help", dropping rows adds bias; sine and cosine; 0.76 against 0.5 | solutions.js:175 | preprocessing, impute, cyclical example, common pitfalls pages; code checks | Correct | none |
| D-54 | Check yourself: logistic regression "with the gaps filled and the inputs scaled" on numbers and categories | solutions.js:175 | categories need encoding first | Partly right (omission) | "the gaps filled, the categories one-hot encoded and the numbers scaled" |

### E1: Solutions engineer guide follow-ups, part 1

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| E1-1 | Review idea: about 71% of 103 pre-sales managers call a demo exercise a strong or a good sign (survey published 2023) | se-review.js:7 | Bright Dynamics survey PDF (loads); earlier check A-119 | Correct | none |
| E1-2 | Review idea: at Eightfold, flawless interviewees often failed the demo | se-review.js:7 | pslc (loads); A-16 | Correct | none |
| E1-3 | Google's hiring page allows no AI in interviews | se-review.js:21 | https://www.google.com/about/careers/applications/how-we-hire/ : "AI tools are not permitted to be used during your interviews" (read with curl; WebFetch missed it) | Correct | none |
| E1-4 | "Business Insider reported that Google would test Gemini ... (not confirmed by Google as of December 2026)" | se-review.js:21 | google_pilot, Entrepreneur, May 8, 2026: "A Google spokesperson confirmed the initiative", and Google's vice president of recruiting "told Business Insider" that it is "rolling out a pilot for software engineering interviews" | Wrong | Now "but in May 2026 Google confirmed to Business Insider a test in which some software engineer candidates use Gemini in one round." (close to the wording that check A-131 proposed) |
| E1-5 | Anthropic allows none live or at home unless it says so | se-review.js:21 | anth_ai (loads); A-132 | Correct | none |
| E1-6 | Snowflake allows none in coding interviews, take-homes or written answers | se-review.js:21 | snow_ai (loads); A-132 | Correct | none |
| E1-7 | Sierra wants its software engineers to use AI tools | se-review.js:21 | sierra (April 22, 2026, loads); A-133 | Correct | none |
| E1-8 | GitLab remote-work chain: places and time zones; when writing was not enough | se-topics-1.js:54-55 | gl_peer: "the challenges and benefits of distributed teams" (the page does not say "time zones", but distributed covers it); SE-5 | Correct | none |
| E1-9 | Why forward deployed and not product engineering; what you will miss; which skills | se-topics-1.js:104-106 | advice; fits loopfde | Correct | none |
| E1-10 | loopfde count "8 Palantir reports" (topic text the chain builds on) | se-topics-1.js:63 topic | FD-2: 8 links, Oct 2024 to Mar 2026 | Correct | none |
| E1-11 | Cloud experience: Amazon S3 matches Google Cloud Storage for files | se-topics-1.js:158 | both are object storage services; PX-33 | Correct | none |
| E1-12 | Do you still code; built lately; why a bank should trust you; big career choices | se-topics-1.js:162-163, 165-166 | advice; FD-45, PX-69, SE-29, FD-13 | Correct | none |
| E1-13 | Banks buy with "long security reviews of every vendor" | se-topics-1.js:164 | OCC Bulletin 2023-17 (June 6, 2023): third-party risk management is "commensurate with the bank's risk profile and complexity", so not every vendor gets a long review; PX-38, SE-29 | Partly right | "of every vendor" is now "before they buy software" |
| E1-14 | Stuck on it; risk six months in; how we would know; what you need | se-topics-1.js:209, 212-214 | advice; PD-35 (one search summary, and the topic says so); FD-10 | Correct | none |
| E1-15 | Why: beliefs, customers people argue about, AI safety, what you know about us, founding story, five-year challenges, next role, why three times, how long you stay | se-topics-1.js:263-273 | advice; "Homework on the product" exists (support guide) | Correct | none |
| E1-16 | Managers rated building trust 9.4 of 10, above discovery at 8.4 (survey published 2023) | se-topics-1.js:275 | survey PDF: Building trust 9.36, Discovery 8.44, both importance ratings out of 10 from the same 103 managers | Correct | none; see note 2 below |
| E1-17 | Government work: ask early about citizenship or a clearance; hiring guide topic named | se-topics-1.js:276 | hire#t-citizen exists with that title | Correct | none |
| E1-18 | Weakness chain; deciding for an absent client | se-topics-1.js:329-332 | advice; PX-8 | Correct | none |
| E1-19 | Any problem; impact; build one day; senior executives; own time | se-topics-1.js:386-390 | advice; FD-8, FD-9, FD-44, FD-94 | Correct | none |
| E1-20 | Discovery depth chain | se-topics-1.js:441-443 | advice; fits the topic | Correct | none |
| E1-21 | Head of engineering and product manager; engineer cuts in; which part first; devices you install yourself | se-topics-1.js:499-502 | advice; PX-46, SE-20 (Samsara) | Correct | none |
| E1-22 | More architecture; the other design; build again; the cloud for leaders | se-topics-1.js:560-563 | advice; PD-25, PD-19 | Correct | none |
| E1-23 | HDFS is built for batch work on large files, throughput over fast answers | se-topics-1.js:607 | qb1_hdfs (Apache docs, loads): "designed more for batch processing rather than interactive use", "high throughput of data access rather than low latency" | Correct | none |
| E1-24 | "MongoDB has asked this" | se-topics-1.js:607 | SE-37: one Glassdoor search snippet, date uncertain; qb1_mongo is Glassdoor (403, Cannot verify the page) | Partly right (one report stated as a fact) | Now "One MongoDB report has this question." |
| E1-25 | Let me think about it; an objection you could not answer; practice prompt named | se-topics-1.js:609-610 | advice; prompt sef-p10 (role solutions) exists; FD-86 | Correct | none |
| E1-26 | Technical account executive chain: signals, getting to a yes, champion | se-topics-1.js:743-745 | advice; SE-55 (PostHog handbook) | Correct | none |
| E1-27 | Explain your approach to someone who does not code | se-topics-1.js:784 | advice | Correct | none |
| E1-28 | AI, machine learning and deep learning defined | se-topics-1.js:785 | standard definitions; SE-40 | Correct | none |
| E1-29 | Generative AI: makes new content; a language model writes the next word | se-topics-1.js:786 | standard; PD-28 | Correct | none |
| E1-30 | An agent for an office manager, then for an engineer (loop of tool calls) | se-topics-1.js:787-788 | matches the tool-use loop in model providers' docs; "How a language model works" exists (design guide) | Correct | none |
| E1-31 | "Simpro and one training job asked for 10 and for 15 minutes" | se-topics-1.js:789 | IM-52 (one Glassdoor search snippet, about Dec 2024; qb1_simpro 403); IM-73 (one Reddit thread, Apr 2024; qb1_training returns 200 but only a login stub) | Partly right (one report each, Simpro not hedged) | Now "One Simpro report asked for about 10 minutes, and one training job for 15." |
| E1-32 | One closed Ashby posting listed a 30-minute Product Complexity talk with its VP of customer success | se-topics-1.js:790 | ashby_spec (loads; "no longer accepting applications"); IM-63 | Correct | none |
| E1-33 | Less important topic upset: PwC asked how you stay calm in an escalation | se-topics-1.js:824 | qb1_pf_sol2 (Prepfully, loads); PX-51 | Correct | none |
| E1-34 | Model API guard rails: timeout, retry on 429 and 5xx with growing waits, schema check | se-topics-2.js:46 | qb2_rfc429 (RFC 6585), qb2_backoff (Builders' Library: timeouts, backoff, jitter), qb2_oai_be (loads) | Correct | none |
| E1-35 | Reject a bad answer, retry once with the error, then queue for a person | se-topics-2.js:47 | advice | Correct | none |
| E1-36 | Small test set of real inputs; compare score and cost | se-topics-2.js:48 | evals (Anthropic: 20 to 50 simple tasks drawn from real failures; track cost and latency) | Correct | none |
| E1-37 | All-remote GitLab asks about remote work in its technical round | se-topics-2.js:49 | gl_peer; SE-5 ("Technical peer interview") | Correct | none |
| E1-38 | Classes for things with state and rules (card game) | se-topics-2.js:95 | qb2_pal_class (Taro, 429, Cannot verify the page); FD-34, FD-31 (3 reports) | Correct (on the bank rows) | none |
| E1-39 | Class diagram: three compartments, lines with multiplicity | se-topics-2.js:96 | qb5_uml (IBM, loads) | Correct | none |
| E1-40 | Is-a is inheritance (Book is a Publication); has-a is composition | se-topics-2.js:97 | qb5_isa (Microsoft Learn, loads) | Correct | none |
| E1-41 | Composition is usually the safer default; subclasses depend on the parent's inside | se-topics-2.js:98 | qb5_gamma (Artima, June 2005, loads) | Correct | none |
| E1-42 | Joker follow-up: try each value, cost grows with two jokers | se-topics-2.js:99 | qb2_scale_poker (Taro, 429, Cannot verify the page); FD-52 | Correct (on the bank row) | none |
| E1-43 | Explain your build to an office manager | se-topics-2.js:100 | qb2_pal_explain (Aced, loads; Palantir, Aug 2026); PX-23 | Correct | none |
| E1-44 | Data frame: split, apply, combine; a trailing space makes its own group | se-topics-2.js:101 | qb2_pandas (pandas docs, loads) | Correct | none |
| E1-45 | Spark plans until an action; group by shuffles; filter first | se-topics-2.js:102 | qb2_spark (Spark docs, loads) | Correct | none |
| E1-46 | Small page with loading, error and empty states (Stripe) | se-topics-2.js:103 | c_stripe (Aced, loads); FD-81 | Correct | none |
| E1-47 | setState is a request; batching, since React 18 also in timers and promises; updater function | se-topics-2.js:104 | qb5_react_class: "Think of setState as a request rather than an immediate command"; qb5_react_state; qb5_react18 (all load) | Correct | none |
| E1-48 | Placement: every More important topic has at least 3 follow-ups with answers | se guide, 28 More topics | script count: lowest is 4 (loopse, assessment, integration, enablement, ask) | Correct | none |
| E1-49 | Cited keys all defined; links | 30 keys | curl: 25 load; Reddit returns 200 with only a stub (qb1_training); Glassdoor 403 (qb1_mongo, qb1_simpro); Taro 429 (qb2_pal_class, qb2_scale_poker) | No dead link | none |

### E2: Solutions engineer guide follow-ups, part 2, and eight exercises

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| E2-1 | Anagram key: sorted letters or 26 counts; cost n k log k against n k | se-topics-2.js:156 | IM-30, IM-35 (Tennr); recomputed, both keys run in Python | Correct | none |
| E2-2 | "Other ways" came before the code was finished, in one report; pairs cost n times n; tuple as key | se-topics-2.js:157 | IM-35 | Correct | none |
| E2-3 | Hard problem, 70 minutes: slow version first, name the family; hidden tests | se-topics-2.js:158 | Aced f232b4 (one hard problem, no time given), FD-35 | Correct (70 minutes is the practice prompt, not a reported fact) | none |
| E2-4 | "Mistral candidates were asked what they expected to happen" | se-topics-2.js:209 | FD-62; only one report cited (qb2_mis_vibe) | Partly right: plural rests on one cited report | "One Mistral candidate was asked..." |
| E2-5 | Noticing a model error; Stripe judges catching the model | se-topics-2.js:210 | Aced 5498d0: "break work down, steer the model, and review it critically" | Correct | none |
| E2-6 | Requirement changes: write small changes yourself | se-topics-2.js:211 | advice | Correct | none |
| E2-7 | GitLab's technical round asks how you think about AI agents | se-topics-2.js:213 | gl_peer: "investing heavily in agentic workflows. We'll be interested in how you're thinking about this space" | Correct | none |
| E2-8 | One Glean reviewer expected the bonus part | se-topics-2.js:266 | FD-87 (Nov 2024) | Correct | none |
| E2-9 | The same reviewer expected a copy running in the cloud | se-topics-2.js:267 | FD-87 | Correct | none |
| E2-10 | 300 files in 40 minutes: run it, entry point, one path | se-topics-2.js:319 | Aced f232b4 ("dropped me into a giant repo") | Correct | none |
| E2-11 | Half-read code: say what you know and guess | se-topics-2.js:320 | advice | Correct | none |
| E2-12 | Fix, then add a feature and show the output; two ways | se-topics-2.js:321 | FD-30 ("Different ways to do it") | Correct | none |
| E2-13 | Async "helps only if the whole chain is async" | se-topics-2.js:322 | FD-57; docs.python.org asyncio-dev: blocking code delays every task, and an executor runs it in another thread | Partly right: overstated | "It helps only if the slow calls are async too: one blocking call stops every task while it runs, unless you move it to a thread." |
| E2-14 | PR review without AI: what breaks first, then names | se-topics-2.js:323 | FD-56 (async syntax, company API, naming, typos; no AI in Sep 2026) | Correct | none |
| E2-15 | Leak cause: "the access filter ran after the search" | se-topics-2.js:368 | the topic's own answer (filter before the model sees anything) | Partly right: a filter after the search but before the model leaks nothing | "ran too late, after the model had read the passages" |
| E2-16 | Provider down: timeout, sources, a second model | se-topics-2.js:369 | Builders' Library: "set a timeout on any remote call" | Correct | none |
| E2-17 | First two weeks: test set of 30 real questions | se-topics-2.js:370 | Anthropic evals: "20-50 simple tasks"; the topic's own answer says 50 | Partly right: clashes with its topic | 30 changed to 50 |
| E2-18 | Own edge cases before you submit; hidden tests | se-topics-2.js:423 | FD-35 | Correct | none |
| E2-19 | Out of time: a slow answer that passes some hidden cases scores | se-topics-2.js:424 | oa#t-hackerrank (credit per hidden test case) | Correct | none |
| E2-20 | Intern test: one problem in three growing parts, last about speed | se-topics-2.js:425 | FD-35 ("optimization under constraints") | Correct | none |
| E2-21 | Three causes, each with its data | se-topics-2.js:518 | Aced 414e04: "What do you think the root causes are?" | Correct | none |
| E2-22 | Tables, one row each, linked on the id | se-topics-2.js:519 | 414e04 "datasets ... how would they connect"; FD-21 | Correct | none |
| E2-23 | Write the query that tests one cause | se-topics-2.js:520 | 414e04 "Write a query to test whether the explanation actually worked" | Correct | none |
| E2-24 | Holdout, main number and guardrail | se-topics-2.js:521 | FD-21; 414e04 (pilot) | Correct | none |
| E2-25 | Matching function as a dictionary lookup | se-topics-2.js:522 | FD-17 (Dec 2025 matching function) | Correct | none |
| E2-26 | One Palantir report: a new limit right after each answer | se-topics-2.js:603 | Aced 2d15ae: "kept adding follow-up questions right after I answered" | Correct | none |
| E2-27 | One strategist, object-style query language, "why this way" | se-topics-2.js:646 | 414e04: "object-oriented version of SQL", "Why did you choose that approach?" | Correct | none |
| E2-28 | Same report asked about fixing your own mistake | se-topics-2.js:647 | 414e04: "Can you fix that mistake?" | Correct | none |
| E2-29 | New rule: change only the steps it touches | se-topics-2.js:648 | 2d15ae | Correct | none |
| E2-30 | Seoul report: cost question after a library task, functional style | se-topics-2.js:649 | FD-28 | Correct | none |
| E2-31 | First pass about ten minutes: title, abstract, introduction, headings, conclusion; Scale AI had the round | se-topics-2.js:650 | Keshav PDF ("about five to ten minutes"); FD-53 | Correct | none |
| E2-32 | Kinds of paper: method, measurement, analysis | se-topics-2.js:651 | Keshav "Category" (measurement, analysis of an existing system, research prototype) | Correct (close paraphrase) | none |
| E2-33 | Baseline definition | se-topics-2.js:652 | Google ML glossary | Correct | none |
| E2-34 | Ablation definition | se-topics-2.js:653 | Google ML glossary | Correct | none |
| E2-35 | Weak spots: leakage, error bars, noise | se-topics-2.js:654 | scikit-learn pitfalls; Keshav ("error bars") | Correct | none |
| E2-36 | Test on the customer's own cases; topic title "Testing an AI feature" exists | se-topics-2.js:655 | se#t-evals title | Correct | none |
| E2-37 | Amazon recruiter screen checked past cloud work | se-topics-2.js:744 | PX-33; Aced 677d4a: stage "recruiter", question "Cloud experience", "just confirmation what you have done" | Correct | none |
| E2-38 | Why that database | se-topics-2.js:745 | advice | Correct | none |
| E2-39 | Tenfold traffic: the part with a fixed limit | se-topics-2.js:746 | advice | Correct | none |
| E2-40 | Google Cloud customer engineer got "grow an account" | se-topics-2.js:790 | PD-17 (Glassdoor link 403) | Correct | none |
| E2-41 | Old workflows to a new system | se-topics-2.js:853 | PD-37 | Correct | none |
| E2-42 | The client resists | se-topics-2.js:854 | PD-37 follow-up | Correct | none |
| E2-43 | Operating model; one Rippling candidate presented it | se-topics-2.js:855 | IM-47 | Correct | none |
| E2-44 | "Shopify's Life Story is built from turns like this" | se-topics-2.js:993 | Shopify posting ("themes of your career journey"); blog 2022 (one-hour talk). Neither names turning points | Partly right | "asks about the themes of your career so far, so have two or three turns like this ready" |
| E2-45 | Craft assessment asks how you got good | se-topics-2.js:994 | Shopify posting: "personal journey toward mastery" | Correct | none |
| E2-46 | One Boomi candidate: "How familiar are you with APIs?" | se-topics-2.js:1042 | IM-74 (link 403) | Correct | none |
| E2-47 | Salesforce consultant MuleSoft case; se#t-sfdc title and layers | se-topics-2.js:1043 | PD-40; se#t-sfdc MuleSoft row | Correct | none |
| E2-48 | Split by time; scikit-learn warns of an inflated score | se-topics-2.js:1091 | scikit-learn CV, "A note on shuffling" | Correct | none |
| E2-49 | Rules of ML: three causes of training-serving skew | se-topics-2.js:1092 | rules-of-ml, section before Rule #29 | Correct | none |
| E2-50 | Some ProServe ML postings prefer SageMaker and Bedrock | se-topics-2.js:1093 | aws_proml (loads; checked by the second review, RE-3) | Correct | none |
| E2-51 | Measure training by what people do | se-topics-2.js:1139 | advice | Correct | none |
| E2-52 | A small flow that saves sales time | se-topics-2.js:1140 | advice | Correct | none |
| E2-53 | "What made you ask it?" | se-topics-2.js:1246 | advice | Correct | none |
| E2-54 | Last pilot failed | se-topics-2.js:1247 | advice | Correct | none |
| E2-55 | Anything that would stop you | se-topics-2.js:1248 | advice | Correct | none |
| E2-56 | d07 model meets check 1 ("how often, and on which shifts") | 1828 | own checks | Partly right: shifts not asked | Question now asks which shifts; assumption adds "most of them nights and weekends" |
| E2-57 | d07 other checks, numbers (30 shifts, 12 wards) | 1808 | own checks | Correct | none |
| E2-58 | d08 5% of 200,000 = 10,000; checks met | 1833 | recomputed | Correct | none |
| E2-59 | d09 list compares stock with "the next ship" | 1873, 1877 | own text: order 4 months before a ship, ships twice a year, "next two ships" | Partly right: an order on the next ship must last until the ship after it, so that list misses what the order must cover | Check 7, first version and close now use the ship after next |
| E2-60 | d09 "three times in five years" against "one every two seasons" | 1877 | recomputed | Correct if a season is the half year between ships | none |
| E2-61 | d10 numbers and checks | 1902 | own checks | Correct | none |
| E2-62 | d11 numbers and checks | 1925 | own checks | Correct | none |
| E2-63 | d12 9,000 / 300 = one in 30 | 1949 | recomputed | Correct | none |
| E2-64 | d12 close: "300 most likely ... plus 20 at random" | 1949 | own text: "20 of the 300 checks" go to random returns | Wrong: 320 checks; close also lacked the biggest risk (check 8) | "the 280 most likely returns ... plus 20 at random, because we learn only from the returns that we check" |
| E2-65 | d13 3% to 6% is double | 1974 | recomputed | Correct | none |
| E2-66 | d13 test, 200 against 200 for four weeks | 1974 | recomputed: about 12 cancellations a group; halving churn is detected about 3 times in 10 | Partly right: no word on how weak the test is | Added: too few to prove a small change, a first signal, repeat with more customers |
| E2-67 | d13 question 2 against later text (reminder before renewal) | 1974 | own text | Partly right | Question 2's answer now includes the reminder |
| E2-68 | d14 one spare train, one driver, two short trips at 8:05 and 8:20; turn-back only at the fourth station | 1999 | own text | Wrong: a 15-minute round trip through the busy part and the center is not possible, and a short trip needs a place to turn back after the center | One trip at 8:15; question 4 adds a turn-back after the center; close says one short trip |
| E2-69 | d14 other numbers, checks | 1999 | own checks | Correct | none |
| E2-70 | src of all 8: Palantir open-ended questions page | 1830 and others | page loads (200); its embedded text: "Deliver a functioning idea first, then expand it afterwards" | Correct | none |
| E2-71 | No copied prompt (d07 to d14) | 1808 to 2003 | FD-17, FD-19, FD-20, FD-21, FD-77, PX-19 (Aced taxi wording), PX-75 (Aced guide wording: Chegg, NYC subway, fraud) | Correct: all are new scenarios on the same themes | none |
| E2-72 | No SQL or code in the exercises; the se#t-decomp shift-swap query runs in sqlite3 | se-topics-2.js:532 | sqlite3 | Correct | none |
| E2-73 | "Two 2026 Amazon architect candidates were not given one [a test]" | se-topics-2.js:419 | Aced 677d4a (Oct 2026: "Online assessment went to approaches for a problem, how you deal with customers and behavioral"; locked round online_assessment) and eb24fb (Aug 2026: stage online_assessment, "an online phychometry test ... which of the 2 options") | Wrong | Now: ask the recruiter; both 2026 reports had one, described |
| E2-74 | Same claim in note 45 | research/45...md:309 | as above | Wrong | Rewritten: the point is withdrawn, with the check date |

### F: Design guide follow-ups and two practice questions

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| F-1 | The worker fills up: add workers, then check the calls they make next | 1:56 | Advice. Consistent with structure | Correct | none |
| F-2 | Partner allows 50 calls/s: more workers don't help; batch, hold the rate, the queue drains later | 1:57 | Advice | Correct | none |
| F-3 | The five questions to write down | 1:119 | Advice | Correct | none |
| F-4 | Only two answered: assume the rest out loud | 1:120 | Advice | Correct | none |
| F-5 | "They will watch you deploy **two** small apps" | 1:121 | Bank FD-63 (`fde_strategist.md:71`): "deploy small applications", with no number. The Taro report page returned HTTP 429 twice | Partly right (the number is not in the bank row; Cannot verify on Taro) | Removed "two" |
| F-6 | `helm upgrade --install` with `--wait`: a rerun is safe, and you see when it is ready | 1:121 | https://helm.sh/docs/helm/helm_upgrade/ (Helm 4.3.3: `--install` runs an install if no release exists; `--wait` waits until resources are ready, up to `--timeout`, default 5m) | Correct | none |
| F-7 | 40 stores, so 2,000 orders a day, with the busiest hour at 5 times the average | 1:179 | Advice. The numbers topic's example uses 10 times, but this is a stated assumption with a reason | Correct | none |
| F-8 | Guess 10 times too low: go back to the boxes that depended on it | 1:180 | Advice | Correct | none |
| F-9 | Bill twice the estimate: split by service and day; check data sent between zones and to the internet | 1:238 | Advice (both kinds of transfer are billed) | Correct | none |
| F-10 | Budget alert at 80%, tags, a weekly look | 1:239 | Advice | Correct | none |
| F-11 | How a table with a status column works | 1:299 | Advice. Consistent with pushback | Correct | none |
| F-12 | When that stops being enough | 1:300 | Advice | Correct | none |
| F-13 | 500 records, check 100 by hand, count wrong matches and missed ones apart | 1:359 | Advice | Correct | none |
| F-14 | Low match rate: look for a pattern, add a rule, send unclear ones to a person | 1:360 | Advice | Correct | none |
| F-15 | Admin won't grant read access to all accounts | 2:47 | Advice. Consistent with crm | Correct | none |
| F-16 | Keeping the integration user safe | 2:48 | Advice | Correct | none |
| F-17 | Finding the records a bad sync touched | 2:107 | Advice | Correct | none |
| F-18 | Undoing them | 2:108 | Advice | Correct | none |
| F-19 | Webhooks carry later events: the bank confirms, the customer disputes | 2:162 | https://docs.stripe.com/webhooks ("asynchronous events, such as when a customer's bank confirms a payment, a customer disputes a charge"); https://docs.stripe.com/disputes. Section "APIs and integrations" exists | Correct | none |
| F-20 | The page says paid but no webhook came: which to trust | 2:163 | Advice. Consistent with webhooks | Correct | none |
| F-21 | Noticing that webhooks stopped | 2:164 | Advice | Correct | none |
| F-22 | The mistake is ours: what next | 2:221 | Advice | Correct | none |
| F-23 | Telling the customer | 2:222 | Advice | Correct | none |
| F-24 | Partners on the API: what stops them seeing too much | 2:330 | Advice | Correct | none |
| F-25 | Authentication versus authorization | 2:389 | Standard definitions | Correct | none |
| F-26 | Signs in but one page refuses: authorization failed | 2:390 | Standard | Correct | none |
| F-27 | LDAP is the older directory protocol; cloud products sync AD to Entra ID and use SSO | 2:391 | https://www.rfc-editor.org/rfc/rfc4511 (loads); Microsoft's Entra Connect page (loads; it now says Entra Cloud Sync "replaces" Entra Connect). The answer names no sync tool, so that change does not affect it | Correct | none |
| F-28 | Places to test besides the API | 2:448 | Advice. Consistent with tenants | Correct | none |
| F-29 | Shared helper plus a database row rule | 2:449 | Advice. Consistent with tenants | Correct | none |
| F-30 | Block Public Access overrides public policies and ACLs; expiring links or CloudFront instead | 2:509 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html ("override these policies and permissions"); https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html ("time-limited access ... without updating your bucket policy") | Correct | none |
| F-31 | CloudTrail does not log object reads by default; turning them on costs extra | 2:510 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html ("By default, CloudTrail doesn't log data events ... Additional charges apply") | Correct | none |
| F-32 | Block Public Access set once for the organization; IAM Access Analyzer alert | 2:511 | Block Public Access page (organization-level S3 policy; Access Analyzer for S3 alerts on public buckets) | Correct | none |
| F-33 | Open source flaw: SBOM, mitigate, patch, tell customers | 2:512 | Advice. Section "DevSecOps and CI/CD (GitLab)" exists | Correct | none |
| F-34 | Separate accounts; ranges that never overlap; overlapping VPCs can't be peered; one template with parameters | 2:566 | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html ("cannot create a VPC peering connection between VPCs that have matching or overlapping ... CIDR blocks"); the multiple-accounts and multi-VPC whitepapers; CloudFormation best practices ("parameters, mappings, and conditions") | Correct | none |
| F-35 | Transit Gateway with two route tables, isolated plus shared services | 2:567 | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html, "Example: Isolated VPCs with shared services" (isolated VPCs associate with the isolated table and propagate to the shared one; the shared services VPC propagates to both) | Correct | none |
| F-36 | Oldest message two hours old | 3:47 | Advice. Consistent with queue | Correct | none |
| F-37 | Dead-letter queue after a few tries, then send the message back | 3:48 | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html (maxReceiveCount; redrive) | Correct | none |
| F-38 | "Stripe removes a key after 24 hours" | 3:103 | https://docs.stripe.com/api/idempotent_requests ("For API v1, Stripe automatically removes keys after they're at least 24 hours old"); https://docs.stripe.com/api-v2-overview (v2: within 30 days) | Partly right (API v1 only) | Question now starts "In version 1 of its API," (matches deep line 3:111) |
| F-39 | A timeout means unknown, not failed | 3:162 | Advice. Consistent with retries | Correct | none |
| F-40 | Waits that double, with jitter and a cap | 3:163 | Builders' Library article ("exponential backoff", "Jitter adds some amount of randomness", "cap their backoff"). Its URL now redirects (see below) | Correct | none |
| F-41 | Bucket in shared Redis, one per customer; take and check in one step; Stripe does this | 3:219 | https://stripe.com/blog/rate-limiters (Redis, a bucket per user). The one-step detail is in the gist the post links, https://gist.github.com/ptarjan/e38f45f2dfe601419ca3af937fff574d ("relies on the fact that Redis scripts execute atomically") | Correct | none |
| F-42 | Store down: let calls through and alert; dark launch new limits | 3:220 | Blog ("Dark launch each rate limiter"; fail open); gist ("Make sure to set an alert") | Correct | none |
| F-43 | Five-minute dashboard with 20 s charts | 3:324 | Advice | Correct | none |
| F-44 | Hadoop spreads big files and batch jobs over many machines; a database serves small reads and writes | 3:389 | https://hadoop.apache.org/ ("distributed processing of large data sets across clusters of computers"; 3.5.0, 2 April 2026) | Correct | none |
| F-45 | They already run Hadoop: why add a database | 3:390 | Advice | Correct | none |
| F-46 | Who looks after each | 3:391 | Advice | Correct | none |
| F-47 | A long prompt delays the first word | 3:450 | NVIDIA NIM metrics page (TTFT includes prefill). Topic "How a language model works" exists | Correct | none |
| F-48 | Cache the prompt start, stream, a smaller model for easy questions | 3:451 | Advice | Correct | none |
| F-49 | Stuck check: the same call with the same input "twice in a row" | 3:510 | Its own topic, 3:496: "Stop after three" | Wrong (contradicts its topic) | Now "three times in a row" |
| F-50 | What the person who takes over sees | 3:511 | Advice | Correct | none |
| F-51 | GitLab flows for a failed pipeline, merge request review and issue to MR; people review before merge | 3:514 | https://docs.gitlab.com/user/duo_agent_platform/ (GA in 18.8; lists the flows). The review step appears only on the flow pages: https://docs.gitlab.com/ci/pipelines/fix_pipeline/ ("review and apply the suggestions", or a new MR "that contains the fix") | Correct (cited page supports only the flows) | listed: add a source |
| F-52 | 0.99^300 is about 0.05; 1 in 1,000 needs about ten times as many cases | 3:568 | Recomputed: 0.99^300 = 0.049; 0.999^n = 0.05 gives n = 2,994 | Correct | none |
| F-53 | A weekly sample of 20, the daily limit kept | 3:569 | Advice | Correct | none |
| F-54 | Split results by group; compare recall and false alarms, as NIST suggests | 3:572 | NIST AI 600-1 MS-2.11-002 ("performance across demographic groups and subgroups"; "equalized odds, equal opportunity"); AI 100-1 MEASURE 2.11 | Correct | none |
| F-55 | Guardrail masks prompts and answers; invocation log is off by default and keeps the original; mask it with CloudWatch data protection | 3:573 | Bedrock sensitive filters page (masking "does not apply to Model invocation logs"); invocation logging page ("disabled by default"); OWASP LLM02 | Correct | none |
| F-56 | Usage rules, limits per user and day, monitoring, human oversight that AWS's policy requires | 3:574 | https://aws.amazon.com/ai/responsible-ai/policy/ (updated 13 Jan 2025: "implement appropriate human oversight"); OWASP LLM10 | Correct | none |
| F-57 | Policy breach means no; NIST includes deciding not to deploy | 3:575 | NIST AI 100-1 MANAGE 1.1 ("whether its development or deployment should proceed") | Correct | none |
| F-58 | New model version: pin, test, a small share of traffic | 3:631 | Advice | Correct | none |
| F-59 | Retired model calls fail; Anthropic gives at least 60 days' notice | 3:632 | https://platform.claude.com/docs/en/about-claude/model-deprecations | Correct | none |
| F-60 | More requests per second but slower for each user | 3:745 | NIM page (TTFT, inter-token latency) | Correct | none |
| F-61 | Traffic and bill doubled: check cost per user | 4:47 | Advice | Correct | none |
| F-62 | Safe cost fixes this week; commitments later | 4:48 | Advice | Correct | none |
| F-63 | Control plane in the vendor's account; machines in yours, or the vendor's for serverless; "the data stays in your storage" | 4:108 | https://docs.databricks.com/aws/en/getting-started/overview (classic: "workspace storage bucket is in your AWS account"; "Workspace storage in serverless workspaces is stored in the workspace's default storage"); https://docs.databricks.com/aws/en/storage/default-storage ("ready-to-use storage in your Databricks account") | Partly right (misses serverless workspaces) | Added "except in a serverless workspace, which keeps it in storage the vendor manages" |
| F-64 | Fabric: OneLake under connectors, Spark, a warehouse and Power BI; shortcuts read S3 without copying | 4:109 | https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview (updated 2026-12-16; "more than 200 native connectors"; shortcuts give "zero-copy access to ... Amazon S3") | Correct | none |
| F-65 | Foundations first; the first wave is small apps moved as they are | 4:210 | AWS migration strategies page (rehost "without making any changes"). Choosing the wave is advice | Correct | none |
| F-66 | COPY INTO with your warehouse; Snowpipe serverless, within minutes; Streaming writes rows with no files; partner tool | 4:317 | https://docs.snowflake.com/en/user-guide/data-load-overview (all four quoted); Fivetran sync page loads | Correct | none |
| F-67 | Snowpipe Streaming for rows within seconds | 4:318 | Snowpipe Streaming overview ("as low as 5 seconds") | Correct | none |
| F-68 | Another Snowflake account can share "with nothing copied" | 4:318 | https://docs.snowflake.com/en/user-guide/data-sharing-intro ("no actual data is copied"; "A direct share works only with accounts in the same region") | Partly right | Added "in the same region" |
| F-69 | 64 days of load history per table; the same file is not loaded twice | 4:319 | https://docs.snowflake.com/en/user-guide/data-load-considerations-load ("expires after 64 days"; "prevent reloading"). Support case title exists | Correct | none |
| F-70 | One service drops the ID | 4:378 | Advice | Correct | none |
| F-71 | Confirming the cause | 4:379 | Advice | Correct | none |
| F-72 | Where the model step goes in a nightly pipeline | 4:441 | Advice | Correct | none |
| F-73 | Empty or malformed model answers | 4:442 | Advice | Correct | none |
| F-74 | Provider down at 2 a.m. | 4:443 | Advice | Correct | none |
| F-75 | Error rate up on day two | 4:494 | Advice. Consistent with golive | Correct | none |
| F-76 | Going back | 4:495 | Advice | Correct | none |
| F-77 | New field for customer 20: code or setting | 4:549 | Advice | Correct | none |
| F-78 | Settings a mess after ten customers | 4:550 | Advice | Correct | none |
| F-79 | Switch to X now for a second team? | 4:606 | Advice | Correct | none |
| F-80 | What the move would cost | 4:607 | Advice | Correct | none |
| F-81 | What the test looks like | 4:663 | Advice | Correct | none |
| F-82 | Tests pass, still worried | 4:664 | Advice | Correct | none |
| F-83 | What changed after the renamed columns | 4:719 | Matches the topic's food bank example (4:718) | Correct | none |
| F-84 | Totals compared daily for two weeks | 4:720 | Advice. Consistent with the example | Correct | none |
| F-85 | Practice: the prefill grows with the prompt, so the first token waits | practice:86-87 | https://docs.nvidia.com/nim/benchmarking/llm/latest/metrics.html ("includes ... prefill time"; "Longer prompts increase TTFT") | Correct | none |
| F-86 | Practice: don't shuffle before a time split; train on older months | practice:88-89 | https://scikit-learn.org/stable/modules/cross_validation.html (shuffling gives "an inflated validation score"; TimeSeriesSplit) | Correct | none |

### G: Pages nobody could re-read before (Palantir, Taro), checked in a browser

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| G-1 | Number and format of interviews depend on your skills and the role; the process is personal | site/data/interview/se-practice.js:170 | palantir.com/careers/getting-hired/ | Correct | none |
| G-2 | The onsite asks how you motivated others (next to how you executed, judged and failed) | se-patterns.js:106 (sq-s10), behavioral.js:8674, q/seloop.js:415 | same | Correct | none |
| G-3 | The onsite asks what you are passionate about | se-patterns.js:115 (sq-s11), se-topics-1.js:366 | same | Correct | none |
| G-4 | Developers spend far more time on existing code than on new code | se-topics-2.js:300 | .../working-inside-existing-systems/ | Correct | none |
| G-5 | Palantir tells you to reject the urge to rewrite | se-topics-2.js:307; guide/solutions-rounds.js:53 (sol-code, "resist that wish") | same | Correct. The reason sol-code gives ("old code often has reasons") is the site's fair reading of the page's exercise of rereading your own old code | none |
| G-6 | Did you read every line, or form an idea, test it and refine it? | q/livecoding.js:312 | same | Correct | none |
| G-7 | Writing good code: what they never ask | solutions-rounds.js:53 (Read more) | .../writing-good-code/ | Correct: no tricky or obscure features of one language | none |
| G-8 | Edge cases, ways the code can break, knowing what each library call does and costs | se-topics-2.js:111, q/livecoding.js:394 | same | Correct | none |
| G-9 | Just try something; a new problem is rarely unique | se-topics-2.js:141, :167 | .../solving-technical-problems/ | Correct | none |
| G-10 | Cost in memory as well as time; what a faster version changes in practice | se-topics-2.js:166 | .../analyzing-the-efficiency-of-code/ | Correct | none |
| G-11 | Mistral: a chat website in React, and the setState question, in June and August 2026 reports | se-topics-2.js:73, scen/solution-rounds.js:2058 | Taro ba1ef9a3 (June 16), d6d49db6 (Aug 25) | Correct for the pair: the setState question is from June, the "chat website from scratch" task from August | Added the June advice: practice simple chat apps without AI, and React basics rather than architecture |
| G-12 | Source titles: both reports "full stack: a chat website in React, and React state" | se-sources.js:368-369 | same | Partly right. June: a React front-end app as the first stage, chat apps only as practice advice, no "full stack". August: a full stack role, a React session, no setState question | Rewrote both titles |
| G-13 | Nov 2026 round: set up Docker, Helm and the company's CLI, then deploy small apps while sharing the screen | design-topics-1.js:132 and :121, paths.js:168 | Taro 3f366468 (posted Nov 28) | Partly right. It leaves out the point of the round: it is live vibe coding, where an AI tool writes the code and you explain the generated code and the deploy. The team talk before it asked basics of Kubernetes, generative AI and infrastructure, which matches FD-63 | Added one sentence to :132 and one to :121. paths.js is listed below |
| G-14 | Anthropic SA: HR screen mostly about AI safety and ethics; offer; read the CEO's essays | se-topics-1.js:246, design-topics-3.js:536, se-sources.js:169, design-sources.js:328 | Taro 5bf6837c (posted Nov 13; process of 20 days) | Correct | none |
| G-15 | AWS Sr. Delivery Consultant GenAI/ML: ML system design, ML coding, data science depth and breadth, loop still ahead, unsure whether algorithm or libraries | se-topics-2.js:1074, solutions-rounds.js:53 ("Train and check a model"), design-topics-3.js:767, paths.js:197 | Blind 0egt2gxj (Oct 2025); no reply says what the round holds | Correct | none |
| G-16 | Databricks DSA hiring manager intro asked for a personal project framework (the basis of my new next) | se-topics-2.js:856 (new), se-topics-2.js:544 | Taro 003b8e99 (May 2025) | Correct: planning, people, breakdown, effort and deliverables; the candidate had not expected so much project management | none |

### H: Study guide parts (API keys, directories, SQL dates, GitLab), terms, quiz items and prompts

| # | Claim | File:line | Source | Verdict | Fix |
|---|---|---|---|---|---|
| H-1 | In one minute: client key "works only from the sites you allow" | solutions.js:70 | https://docs.adyen.com/development-resources/client-side-authentication/ ; https://docs.stripe.com/keys (publishable keys have no origin list) | Partly right (Adyen only) | Now "Adyen accepts it only from the sites you allow" |
| H-2 | In one minute: secret API key on server; HMAC key only proves a webhook | solutions.js:70 | Stripe keys; Adyen HMAC page | Correct | none |
| H-3 | AuthN proves who you are; AuthZ grants an authenticated party permission; OIDC and SAML sign in, OAuth 2.0 grants access; 401 vs 403 | solutions.js:70 | https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization (updated 2026-12-05) | Correct | none |
| H-4 | Keys part evidence: one Adyen implementation engineer report | solutions.js:70 | IM-2 (Glassdoor link: 403, Cannot verify live) | Correct per row | none |
| H-5 | API key row: server only, roles limit it, a copy calls the API as you | solutions.js:70 | https://docs.adyen.com/development-resources/api-credentials/ ; Stripe keys | Correct | none |
| H-6 | HMAC key row: one per endpoint, proves origin and integrity, cannot call the API, a copy forges webhooks | solutions.js:70 | Adyen verify HMAC ("Each secret HMAC key is linked to one webhook endpoint"); Stripe webhooks | Correct | none |
| H-7 | Client key row: "It cannot make API requests" | solutions.js:70 | Adyen: "not used when making requests to our APIs"; Stripe: publishable key "supports only limited API operations" (tokens) | Partly right | Cell now says Adyen does not accept it for API requests and Stripe's works only for a few calls from the page |
| H-8 | New Adyen API key works at once; old one keeps working 24 hours | solutions.js:70 | Adyen API credentials ("previous key remains active for 24 hours"; can also expire now) | Correct | none |
| H-9 | Adyen shows the API key only once | solutions.js:70 | Adyen: "You cannot copy the API key again after you leave the page" | Correct | none |
| H-10 | Why a webhook: later results reach only the server; Stripe examples; "start fulfillment from the webhook, not from the page" | solutions.js:70 | https://docs.stripe.com/webhooks ; https://docs.stripe.com/checkout/fulfillment.md?ui=full-page (webhook required, landing page also recommended) | Partly right | "not only from the page"; Check yourself question reworded the same way |
| H-11 | Adyen: final status not always known right after the request | solutions.js:70 | https://docs.adyen.com/development-resources/webhooks/ | Correct | none |
| H-12 | Evidence: Adyen case round of API and troubleshooting questions | solutions.js:70 | IM-1 | Correct per row | none |
| H-13 | Adyen and Stripe sign with HMAC-SHA256; Stripe over timestamp and raw body, check before parsing | solutions.js:70 | Stripe webhooks (signed_payload = t + "." + raw body); Adyen HMAC | Correct | none |
| H-14 | GitHub: breaking only in new version, X-GitHub-Api-Version, default 2022-11-28, 410 Gone, 24 months | solutions.js:70 | https://docs.github.com/en/rest/about-the-rest-api/api-versions (also lists 2026-03-10; 2022-11-28 ends 2028-03-10) | Correct | none |
| H-15 | Stripe: account default version, Stripe-Version header, advises naming it in code | solutions.js:70 | https://docs.stripe.com/upgrades | Correct | none |
| H-16 | Evidence IM-5 (Seismic, version an API) | solutions.js:70 | IM-5 | Correct per row | none |
| H-17 | AD part evidence: Blend "heavy focus"; Keeper AD and LDAP, Zero Networks AD; presales postings silent | solutions.js:70 | IM-10; jd_depth.md lines 74, 87 | Correct | none |
| H-18 | AD DS stores users, groups, computers; DCs replicate | solutions.js:70 | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview | Correct | none |
| H-19 | Bind fails with 49 invalidCredentials | solutions.js:70 | RFC 4511 | Correct | none |
| H-20 | Search: "Too few rights: code 50, insufficientAccessRights" | solutions.js:70 | https://learn.microsoft.com/en-us/windows/win32/ad/access-control-and-read-operations ("a search operation can succeed, but the search results don't include objects or properties..."); RFC 4511 code 50 | Partly right | Row now says too few rights often look like no user found, and code 50 comes back for an operation it may not do, such as a change |
| H-21 | LDAPS 636, 3269 GC, TLS before LDAP traffic, cert trusted and naming the DC FQDN | solutions.js:70 | https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-over-ssl-3rd-certification-authority | Correct | none |
| H-22 | Signing rule rejects simple binds on plain 389; "Strong Authentication Required"; move to LDAPS | solutions.js:70 | Troubleshoot page (ldp shows "Strong Authentication Required"); https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing ("Windows Server 2025 or later requires LDAP signing by default for new Active Directory deployments"); channel binding page (WS2025 default "When supported"; does not apply to simple binds over TLS) | Outdated framing | Added "new Windows Server 2025 domains do by default". LDAPS advice still holds under channel binding |
| H-23 | Entra Connect, or Cloud Sync "which Microsoft says replaces it"; password hashes optional | solutions.js:70 | https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect (updated 2026-12-08: "It replaces Microsoft Entra Connect") | Correct | none |
| H-24 | Group claims: 150 SAML, 200 JWT, nested included; omitted above; assigned groups or app roles for new apps | solutions.js:70 | https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-fed-group-claims | Correct | none |
| H-25 | Check yourself: payment page key answer, "works only from the sites they allow" | solutions.js:70 | as row 1 | Partly right | Now "Adyen accepts it only from the sites they allow" |
| H-26 | Check yourself: managers with no role; nightly sync grant | solutions.js:70 | group claims page; RFC 6749 | Correct | none |
| H-27 | sources 24, quiz 21 questions | solutions.js:69-70 | count of Read more items; quiz data (21 api items for solutions) | Correct | none |
| H-28 | Date part evidence: Seismic joins and date intervals | solutions.js:122 | IM-7 | Correct per row | none |
| H-29 | d + 7 gives a date; ts + interval '7 days' | solutions.js:122 | Ran: 2026-03-08 (date); timestamp | Correct | none |
| H-30 | d2 - d1 whole days; timestamps give "63 days 15:00:00" | solutions.js:122 | Ran: 11 (integer); 63 days 15:00:00 (interval, PostgreSQL docs example) | Correct | none |
| H-31 | March 31 + 1 month = April 30 | solutions.js:122 | Ran: 2026-04-30 00:00:00 | Correct | none |
| H-32 | DATEADD(day, 7, ts) in Snowflake and SQL Server | solutions.js:122 | https://docs.snowflake.com/en/sql-reference/functions/dateadd | Correct | none |
| H-33 | Snowflake Jan 31, 2023 + 1 month = Feb 28 | solutions.js:122 | Snowflake DATEADD example returns 2023-02-28 | Correct | none |
| H-34 | DATEDIFF(day) counts boundaries, not 24 hours; 11:30 PM to 12:10 AM is 1 | solutions.js:122 | https://learn.microsoft.com/en-us/sql/t-sql/functions/datediff-transact-sql ("datepart boundaries crossed"); Snowflake DATEDIFF ("Smaller units are not used", "day uses the entire date"); emulated in PG: 1 | Correct | none |
| H-35 | First-week query: half-open, exactly 7 days falls in week two, no double count, users with none show 0 | solutions.js:122 | Ran: counts 3, 0, 1; week two 2, 0, 1; filter in WHERE drops the user with none; a closed window counts the 7-day order twice | Correct | none |
| H-36 | BETWEEN with timestamps stops at midnight on March 12 | solutions.js:122 | Ran (timestamp and timestamptz): BETWEEN keeps only 00:00:00 of the 12th; half-open keeps all of it | Correct | none |
| H-37 | Check yourself first-week answer; sources 11; quiz 11 | solutions.js:122 | as above | Correct | none |
| H-38 | Peer round: 60 minutes, DevSecOps (CI/CD, agile, AI) in customer talk, levels of complexity | solutions.js:157 | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/peer_instructions/ ; SE-2 | Correct | none |
| H-39 | GitLab definition; shift left, automation, shared responsibility, small iterations, one platform | solutions.js:157 | https://about.gitlab.com/topics/devsecops/ | Correct | none |
| H-40 | Engineer version: Ultimate shows new findings in the MR next to the diff; policy approval; DORA | solutions.js:157 | SAST docs ("New findings in merge request changes view": Ultimate) | Correct | none |
| H-41 | Agentic workflows, "investing heavily" | solutions.js:157 | peer page; SE-3 | Correct | none |
| H-42 | Duo Agent Platform GA since 18.8 "for Premium and Ultimate" | solutions.js:157 | https://docs.gitlab.com/subscriptions/gitlab_credits/ (Free with a credit commitment: 18.10 on GitLab.com, 19.0 Self-Managed); GitLab 18.10 blog, 2026-03-19 | Outdated | Added "and since 2026 on Free too for those who buy GitLab Credits" |
| H-43 | "Flows include ... the Security Analyst Agent" | solutions.js:157 | https://docs.gitlab.com/user/duo_agent_platform/ (it is an agent; all listed are GA) | Partly right | "Generally available ones include" |
| H-44 | Flows in the browser run in CI/CD on own or GitLab-hosted runners; sessions under AI > Sessions | solutions.js:157 | https://docs.gitlab.com/user/duo_agent_platform/flows/ | Correct | none |
| H-45 | Composite identity: service account plus user, more restrictive rights, ai_workflows and mcp scopes; author service account, committer person; meta.scoped_user; MR attributed to the person | solutions.js:157 | https://docs.gitlab.com/user/duo_agent_platform/composite_identity/ | Correct | none |
| H-46 | Approvals for single agent actions in beta | solutions.js:157 | https://docs.gitlab.com/user/ai-governance/tool-governance/ (beta since 19.1, Ask mode needs approval) | Correct | none |
| H-47 | Cost: GA consumes Credits; beta starts at GA | solutions.js:157 | Duo Agent Platform page: one beta table "consume GitLab Credits", another does not | Partly right | Now "and so do some beta features. The other beta features start to when they become generally available" |
| H-48 | Remote work evidence; handbook drawbacks and answers | solutions.js:157 | peer page; SE-5; handbook source file (raw drawbacks.md) | Correct | none |
| H-49 | New flaw: group dependency list (Ultimate, default branch, projects) exports to JSON, CSV or CycloneDX | solutions.js:157 | https://docs.gitlab.com/user/application_security/dependency_list/ ("CycloneDX format (for projects only)") | Partly right | "exports to JSON or CSV (CycloneDX for one project)" |
| H-50 | Evidence SE-39 Elastic snippet, page not found | solutions.js:157 | SE-39 | Correct per row | none |
| H-51 | Check yourself (finance leader, agent rights, handbook); sources 13; quiz 14 | solutions.js:157 | as above | Correct | none |
| H-52 | Growing an account: evidence and answer consistent with the section | solutions.js:53 | PD-17; section's own lifecycle, signals, EBR rows | Correct | none |
| H-53 | Dataset case evidence: Palantir FDSE onsite, ship within a week, why, outcome, simply | solutions-rounds.js:36 | PX-19; aced page loads (FDSE Commercial, Aug 2026; round not named on the page) | Correct | none |
| H-54 | Bike-share example (starts minus ends, counting not a model) | solutions-rounds.js:36 | logic | Correct | none |
| H-55 | Quiz button "vague problems (14 questions)" | solutions-rounds.js:36 | site/data/q/decomp.js: 19 items, all role solutions | Wrong | Now 19 |
| H-56 | client-key short, more (test_/live_, not for API requests, HTTPS origins) | t/api.js:1146-1147 | Adyen client-side auth | Correct | none |
| H-57 | client-key test "limited to the sites you allow" | t/api.js:1150 | as row 1 | Partly right | "which Adyen accepts only from the sites you allow" |
| H-58 | hmac-key | t/api.js:1169 | Adyen HMAC; Stripe webhooks | Correct | none |
| H-59 | authn-authz | t/api.js:1202 | Microsoft page | Correct | none |
| H-60 | ldap more | t/api.js:1248 | as rows 19, 21, 22 | Outdated framing | Added "New Windows Server 2025 domains require it by default." |
| H-61 | group-claim | t/api.js:1271 | group claims page | Correct | none |
| H-62 | content-negotiation (406 or a default, MDN says default may be better) | t/api.js:1303 | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/406 ("a 200 response with a default resource ... may be preferable") | Correct | none |
| H-63 | sel-15 key 1, reasons; "8 Palantir reports Oct 2024 to Mar 2026", comes back most | q/seloop.js:490 | FD-2 (8 links, the highest count in fde_strategist.md) | Correct | none |
| H-64 | sel-16 key 2, nesting, foundation models; Elastic and Snowflake | q/seloop.js:524 | IBM page loads; SE-40; PD-28 | Correct | none |
| H-65 | sel-17 key 3, reasons; Stripe FDE decides for a client | q/seloop.js:558 | FD-79; aced 6a178a loads and matches | Correct | none |
| H-66 | demo-14 key 1; Samsara final round with installed devices | q/demo.js:410 | SE-20 (Taro 429: Cannot verify live) | Correct per row | none |
| H-67 | demo-15 key 0; ThoughtSpot CTO vs PM | q/demo.js:444 | PX-46; Prepfully page loads and matches | Correct | none |
| H-68 | sef-p10 objection: Glean HM, Meta list; se guide tags objections More | behavioral.js:8504 | FD-86 (Taro 429), PX-61 (Prepfully matches); se-topics-1.js "objections" imp more | Correct | none |
| H-69 | sef-p11 handing work over: Airbnb values round | behavioral.js | IM-17 (Taro 429) | Correct per row | none |
| H-70 | sef-p12 your part in a yes: Databricks guide, PwC | behavioral.js | PX-56 (Prepfully matches); SE-8 (Databricks PDF) | Correct | none (see notes) |
| H-71 | sef-p13 why: "how it would show on a team or with a customer" | behavioral.js:8637 | PX-8; aced 414e04 loads: "How would you handle that on a real team or with a customer?"; PD-35 | Partly right | "how you would handle it on a team or with a customer" |
| H-72 | sef-p14 Palantir getting hired lists motivated others | behavioral.js | FD-94; palantir.com/careers/getting-hired/ renders by script | Cannot verify here; Correct by G-2, where checker G read the page in a browser | none |
| H-73 | sef-p15 trait in others disliked, Palantir Feb 2025 | behavioral.js | FD-13 (Taro 429) | Correct per row | none |

## Follow-up check of 2026-12-23: the customer success cards, the Vultr job, and 20 fixes of the second review

The coordinating session asked for this check after the session "Verify solutions, sales, and GTM prep" finished. Nobody else reviews that session's work. Its log of these edits is `research_notes/Solutions and GTM prep second review/fixes_applied_cards_followup.md` (rows a to c and 1 to 11). The postings were read again on 2026-12-23 from the employers' public job board feeds, and GitLab's pages from its handbook.

### The customer success cards and the Vultr job

| # | Log row | Claim (short) | File | Source | Verdict | Fix |
|---|---|---|---|---|---|---|
| FU-1 | 1 | GitLab's CSM owns the success plan, cadence calls, EBRs and risk management on the Essentials tier, and is advisory | `t/cs.js` card csm, `more` | GitLab handbook, [CS and SA roles overview](https://handbook.gitlab.com/handbook/customer-experience/roles-overview/) ("Advisory, not hands-on keyboard"; designated owner for Essentials tier accounts) and the [CSM page](https://handbook.gitlab.com/handbook/customer-experience/csm/) (the Essentials CSM owns the success plan, cadence calls and renewal strategy) | Correct | none |
| FU-2 | 1 | UserGems' CSM drives renewals, finds upsell, and by day 60 meets a net retention target | `t/cs.js` card csm, `more` | [UserGems, Customer Success Manager](https://job-boards.greenhouse.io/usergems/jobs/5353624004), Greenhouse job 5353624004, updated 2026-12-18 ("driving successful renewals and account expansions"; "Identify upselling"; day 60: "achieving your net retention target") | Correct | none |
| FU-3 | 1 | Ping Identity's CSM is a hands-on technical resource for day-to-day operational needs and manages communication in major incidents | `t/cs.js` card csm, `more` | [Ping Identity, Customer Success Manager](https://job-boards.greenhouse.io/pingidentity/jobs/8912619002), Greenhouse job 8912619002, published 2026-11-09 ("technical resource for day-to-day operational needs"; point of contact for major incidents, "managing expectations and communications"; "Willingness to be a hands-on contributor") | Correct | none |
| FU-4 | 2 | Where the AE or a renewals team owns the renewal, as at GitLab and Ping Identity, the CSM supports it | `t/cs.js` card csm, `test` | GitLab roles overview (the Renewals Manager owns "the renewal moment"); [Ping Identity, Senior Renewals Account Manager](https://job-boards.greenhouse.io/pingidentity/jobs/8961300002), Greenhouse job 8961300002, published 2026-11-30 (owns the territory's maintenance, subscription and SaaS renewals) | Correct | none |
| FU-5 | 2 | Where the posting gives a net retention target, as UserGems' does, talk about renewals and expansion as your own number | `t/cs.js` card csm, `test` | UserGems CSM posting (as FU-2), and UserGems' open [Account Manager, Expansion](https://job-boards.greenhouse.io/usergems/jobs/6266158004) posting, Greenhouse job 6266158004, updated 2026-12-01: "commercial counterpart to the CSM: CS owns adoption/health; you own expansion pipeline and closes" | Partly right: the expansion account manager closes the upsells, which the line left out. The interview card `career-data/interview-prep/usergems-customer-success-manager.md` already says so | Added: "UserGems also has an expansion account manager job that owns the expansion pipeline and closes the upsells, so say how you would find upsell and hand it over." (commit a9ba2e35) |
| FU-6 | 3, 4 | At GitLab Customer Success advises and Professional Services does the hands-on work; Ping's CSM posting wants a hands-on contributor | `t/cs.js` card professional-services, `vs` and `test` | GitLab roles overview (CSA: "PS handles implementation"; PSE "Explicitly hands-on"); Ping CSM posting (as FU-3) | Correct | none |
| FU-7 | 5 | Where both roles exist, as at GitLab, the CSM asks the early, soft renewal question and the RM owns the commercial renewal; UserGems gives the renewal to the CSM | `t/cs.js` card renewals-manager, `vs` | GitLab's [CSM renewals page](https://handbook.gitlab.com/handbook/customer-experience/csm/renewals/) ("Soft renewal question": the CSM asks it; the renewal DRI is the AE or RM); UserGems CSM posting (as FU-2). UserGems lists no renewals job | Correct | none |
| FU-8 | (card, not changed) | When an RM is involved, they contact the customer 10 weeks before the renewal date | `t/cs.js` card renewals-manager, `more` | GitLab CSM renewals page: "they will be reaching out the customer about the renewal itself, 10 weeks before the renewal" | Correct | none |
| FU-9 | 10 | At GitLab customer success advises and hands-on work is Professional Services; some CSM postings ask for hands-on work or a renewal target | `guide/solutions.js` sol-cs, "In one minute" | as FU-1, FU-2, FU-3 | Correct; "a renewal target" is loose for UserGems' net retention target | "a renewal target" changed to "a net retention target" |
| FU-10 | 6, 11 | At some employers, such as Vultr, the forward deployed title is a 24/7 support shift job | `paths.js` family fde, `about` | [Vultr, Forward Deployed Engineer](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180), Ashby, published 2026-12-22, listed on 2026-12-23: "As part of a 24/7 shift group"; "Fixed 5 × 8-hour shifts, including weekends on a rotating pattern"; "The ideal candidate is an infrastructure or support engineer". Its Senior and Manager postings of the same day describe the same 24/7 team | Correct | none |
| FU-11 | 7, 8 | Vultr's posting of December 22, 2026 is for a 24/7 shift group that troubleshoots GPU, bare metal, storage and network faults; use the sheets under Support and operations | `interview/se-topics-1.js` topic loopfde; source `vultr_fde` in `interview/se-sources.js` | Vultr posting ("Troubleshoot GPU (NVIDIA and AMD), bare metal, storage, and networking issues"); the group "Support and operations" exists in `paths.js`; the source's link and title match the posting | Correct | none |
| FU-12 | 9 | Some employers use the title for other work: Vultr's is a 24/7 shift job on infrastructure faults | `t/seloop.js` card forward-deployed-engineer, `more` | Vultr posting | Correct | none |
| FU-13 | a | Cisco's fiscal 2022 release defined ARR as the annualized revenue run-rate of active subscriptions, term licenses and maintenance contracts; its release of November 12, 2026 no longer reports ARR | `t/cs.js` card arr, `also` entry, `ex` | [Cisco's fiscal 2022 release](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2022/m08/cisco-reports-fourth-quarter-and-fiscal-year-2022-earnings.html) (the definition, word for word); [Cisco's release of November 12, 2026](https://www.sec.gov/Archives/edgar/data/858877/000085887726000170/exhibit991pressrelease-q1f.htm) on SEC EDGAR and the newsroom: no "ARR" and no "annualized recurring revenue" in either copy | Correct | none |
| FU-14 | b, c | In 2026 GitLab's handbook replaced the CREDIT values with three operating principles | `guide/solutions.js` sol-values | [GitLab, Operating Principles](https://handbook.gitlab.com/handbook/company/operating-principles/): Speed with Quality, Ownership Mindset, Customer Outcomes, with a section "Acknowledging CREDIT"; the old `/handbook/values/` address now leads there. The handbook repository's history: the page was added on 2026-06-10, and the values page's last change was on 2026-10-30 | Correct | none |

**The subject `rounds-fde`.** Not changed. The design round needs no link there: topic loopfde already has the design round in its table and links "Which round is this: eight shapes of the same interview", and the forward deployed family's case and design sheets carry the subject "How to answer a design question", whose `also` already links the solutions guide's topic "The design round" (`se#design`). The earlier note in "For the session that owns `site/data/t/cs.js` and the subject `rounds-fde`" is settled by this.

### 20 of the second review's site fixes, drawn at random

**How.** The frame was the 177 numbered fix entries that the second review's logs (`fixes_applied_*.md`) mark as applied or adapted in site files; its summary counts 175 site fixes. Twenty were drawn with the seed 20261223, at least one from each check note: RA 3, RB 2, RC 3, RD 4, RE 4, RF 1, RG 2, RX 1. Two checkers (I and J) took 10 each. For each fix they checked the Replacement against the source in its verdict row, read the fixed text in place, recounted every count from the count notes, read the live postings through the employers' public job board feeds, and searched `site/data`, `research/` and `reports/` for the old wording. Rows SI are checker I's, rows SJ checker J's.

**Result.** 18 of the 20 fixes are right as applied. Two were partly right and are corrected now:

- RE-47: the AWS half is right, but the Shopify half overstated the job. Shopify's posting combines "partner and project management responsibilities" but says it is "not a true project management role". The term card now says the architect "also manages the partner and does some project management" (SJ-5).
- RX1-3: the new title of the source `gtmcount` is right, but the topic "Enrichment, signals, scoring and routing" still cited it for its lead score answer, which it no longer backs. The topic now cites the recount of 30 GTM engineer postings, where 17 name scoring or routing (SJ-14).

Six copies of old wording or nearby problems were found, and all are fixed: the analyst guide's "In one minute" still defined pipeline coverage over the remaining quota only, and its quiz button said 43 questions where there are 50 (SI-14, SI-15); the coverage card's example did not say which base it uses (SI-13); Kin's employer card still said "basic SQL is required" (SI-18); and research note 36 kept two old wordings in its current text, the aiwork row (a "Second review" note added, as that note does elsewhere) and "the postings of all 20 GTM employers" (now "22 of 30 GTM engineer postings read on 2026-12-23", recounted from table 2.2 of the recount).

#### Checker I

| # | Fix | Claim (short) | File:line | Source (URL or record) | Verdict | Fix |
|---|---|---|---|---|---|---|
| SI-1 | RA-13 | At Clay the GTM engineer title is also used for customer-facing technical sellers | site/data/interview/revops-topics-1.js:268 | Clay's Ashby feed on 2026-12-23 lists "Account Executive (GTME - Majors)", "Account Executive (GTME - New Business)", "Sales Manager (GTME)", "Strategic Sales Manager (GTME)" | Correct | none |
| SI-2 | RA-13 | The posting for that team's manager names discovery methods, demo structures and qualification | site/data/interview/revops-topics-1.js:268 | https://jobs.ashbyhq.com/claylabs/0bfc4016-f5b2-4957-a305-ec5dd96d4fa4 (Sales Manager (GTME), published 2026-06-01, isListed true today): "designing frameworks, discovery methodologies, demo structures, and qualification criteria"; "coach GTMEs who can balance technical depth and consultative selling". [[gtmcount]] (coverage_se_presales.md:213) records the same, and its GitHub link opens | Correct | none |
| SI-3 | RA-13 | "Prepare the solutions engineer material too" is now advice, not a stated round | site/data/interview/revops-topics-1.js:268 | coverage_se_presales.md:223 (an inference); the posting prints no interview steps | Correct | none |
| SI-4 | RA-9 | AI work is in all 3 postings read in full (Clipboard, Kin, Leidos) | site/data/interview/revops-topics-1.js:217 | coverage_sales_revops.md:83 (3 of 3), :7 and :142 (read in full); saved copies career-data/jds/058, 070, 053 | Correct | none |
| SI-5 | RA-9 | In none of the 18 candidate reports | site/data/interview/revops-topics-1.js:217 | Recount of coverage_sales_revops.md:29 to :46: S4 to S21 are the 18 candidate rows; none mentions AI ("0 of 21", :83) | Correct | none |
| SI-6 | RA-9 | The reports are mostly older than these postings | site/data/interview/revops-topics-1.js:217 | Recount: 12 of 18 are dated (S4, S5, S6, S9, S10, S11, S12, S14, S16, S18, S19, S21), all June 2026 or earlier; 6 undated. Postings: 2026-08-20, 2026-12-16, 2026-12-18 | Correct | none |
| SI-7 | RA-20 | Idea 18 tag more | site/data/interview/revops-review.js:23 | coverage_sales_revops.md:336 (capture words More important, gates and Win Plan 4 of 8); capture topic imp more (revops-topics-1.js:444); only color teams are Less (:341) | Correct | none |
| SI-8 | RA-20 | Gate review, PWin, bid or no bid, the Win Plan, color teams [[leidos_job capture_job count]] | site/data/interview/revops-review.js:23 | Leidos R-00199234, open, posted 2026-12-16: "Coordinate Sector Gate Reviews" (no PWin, Win Plan or color teams); ClearanceJobs 9348109, open: "gate review materials, PWin assessments", "color team reviews"; count note G2, G5 (Win Plan) and :336 (bid or no bid). All three keys are defined | Correct | none |
| SI-9 | RA-20 | Leidos reports: behavioral and resume questions, mostly in panels, no take-home | site/data/interview/revops-review.js:23 | coverage_sales_revops.md:172 to :175 (L1 to L4: a panel in L1, L3, L4; behavioral or resume in all 4) and :198 (take-home 0 of 4); GitHub copy opens | Correct | none |
| SI-10 | RB-4 | "One simple way" to name the stages; companies name and split them differently | site/data/interview/revops-topics-1.js:471 | https://www.shipleywins.com/blogs/business-development-lifecycle (7 phases, 0 to 6); https://www.govdash.com/glossary/business-development-in-govcon (6 stages, "Opportunity Identification" to "Award & Debrief") | Correct | none |
| SI-11 | RB-11 | Coverage = open pipeline / revenue target for the period | site/data/t/salesops.js:40 | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage ("your open pipeline divided by your revenue target for the period, usually a quarter"; "1 ÷ win rate"); https://www.salesloft.com/resources/blog/pipeline-coverage-ratio (June 19, 2026, "divided by your revenue target for a defined period") | Correct | none |
| SI-12 | RB-11 | Partway through a period, some teams divide by the quota still left | site/data/t/salesops.js:40 | https://www.bigtincan.com/resources/pipeline-coverage/ (Oct 28, 2024: "dividing your open pipeline by how much quota you need to close", example with "remaining quota for Q1") | Correct | none |
| SI-13 | RB-11, in place | The card's ex ("against a $2.4 million gap") did not say which base it uses, though the new short says to; HubSpot uses "gap" for the missing pipeline | site/data/t/salesops.js:41 | HubSpot page ("the gap tells you how much pipeline you're missing") | Partly right | ex now: "$9.6 million of open pipeline against $2.4 million of quota still left to close is 4x coverage of what is left." |
| SI-14 | RB-11, copy | Analyst guide, section ana-sales, In one minute: "Pipeline coverage = open pipeline / remaining quota." | site/data/guide/analyst.js:143 | HubSpot, as row 11 | Partly right (old definition survived in site data) | Now: "Pipeline coverage = open pipeline / the revenue target for the period. Partway through the period, some teams divide by the quota still left to close, so say which one you use." |
| SI-15 | (same section) | Button "Quiz me on sales ops (43 questions)" | site/data/guide/analyst.js:143 | site/data/q/salesops.js holds so-01 to so-50 (so-44 to so-50 added from the question bank today) | Outdated | Now "50 questions" |
| SI-16 | RC-23 | SQL is named in 2 of 3 postings, a strong plus at Clipboard | site/data/interview/revops-topics-2.js:516 | Clipboard feed (published 2026-08-20, listed): "SQL and Python experience are strong pluses"; Leidos names no SQL (career-data/jds/053) | Correct | none |
| SI-17 | RC-23 | Basic SQL is on Kin's list of what you'll bring | site/data/interview/revops-topics-2.js:516 | Kin feed, 2026-12-23 (published 2026-12-18, listed): heading "What You'll Bring", bullet "Basic SQL and familiarity with Looker or Databricks-style reporting platforms, or the ability to pick them up quickly"; "Bonus if you have": "Proficiency in SQL, including aggregating data and joining multiple tables" | Correct | none |
| SI-18 | RC-23, copy | Kin employer card: "basic SQL is required; joins and aggregation are a bonus." | site/data/card/kin-insurance-revenue-operations-analyst-ai-agents.js:105 (built from career-data/interview-prep/kin-insurance-revenue-operations-analyst-ai-agents.md:107) | as row 17 | Partly right (old claim survived in site data) | Fixed by the lead reviewer in the card and in its generated file, with the same words: "basic SQL is on Kin's list of what you'll bring; joins and aggregation are a bonus." `node tools/card-digest.js --check` confirms the generated file matches the card (commit 5ce20e36) |
| SI-19 | RC-18 | sf_terr title "Salesforce Help: Sales Territories Concepts" | site/data/interview/revops-sources.js:76 | https://help.salesforce.com/apex/HTViewHelpDoc?id=tm2_territory_mgmt_overview.htm (title "Sales Territories Concepts"; no "formerly"). Trailhead's Resources link to this article reads "Salesforce Help: Sales Territories (formerly known as Enterprise Territory Management)", which the old title copied | Correct | none |
| SI-20 | RC-18, in place | Sentences that cite sf_terr: "formerly Enterprise Territory Management" [[th_terr sf_terr]]; only one model active at a time | site/data/interview/revops-topics-2.js:381, :393 | th_terr page: "Salesforce Sales Territories (formerly known as Enterprise Territory Management)"; Help: "You can have only one active territory model at a time", models can stay "in planning or archived state" | Correct | none |
| SI-21 | RC-21 | A reply on Blind about preparing for LinkedIn's case advises structure, thought process and data mindset | site/data/interview/revops-topics-2.js:470 | https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn (posted Sep 12, 2021, asks what to prepare; a reply on Sep 13, 2021: "Structure, thought process and data mindset!") | Correct | none |
| SI-22 | RD-33 | so-30 tag analyst less (roles: analyst only) | site/data/q/salesops.js:1005 | coverage_sales_revops.md:319 (capacity, headcount or quota model Less important, 2 of 21); twin P21 less (revops-practice.js:49); none of the three postings names capacity planning | Correct | none |
| SI-23 | RD-33, in place | so-30 key and option notes | site/data/q/salesops.js:1007 to :1021 | 9.6M / (960K x 0.8) = 12.5; 12 x 768K = 9.216M; 9.6M / 960K x 0.8 = 8 | Correct | none |
| SI-24 | RD-17 | so-14 tag analyst more to less | site/data/q/salesops.js:458 | coverage_sales_revops.md:320 (territory design and lead routing Less important, 0 of 21, "Clipboard owns an account distribution system"); twin P22 less (revops-practice.js:51); topics routing and territory less; picks.js:230 routing more 0, less 9 | Correct against its source | none: kept Less important by the lead reviewer (see "Decisions" below) |

#### Checker J

| # | Fix | Claim (short) | File:line | Source (URL or record) | Verdict | Fix |
|---|---|---|---|---|---|---|
| SJ-1 | RD-28 | so-07 (forecast error as a share of the actual) tagged `analyst: less` | site/data/q/salesops.js:219-221 | `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md` section 4: "Forecasting: categories, coverage, accuracy", Less important, 1 of 21. Practice twin P18 is `imp: "less"` (site/data/interview/revops-practice.js:43). Guide section ana-sales tags "Forecasts, pipeline and revenue terms" Less important; site/roles/analyst.js gives topic salesops tier less. Borderline only for Leidos growth operations ("pipeline review metrics ... forecast against plan" is More there), but a role-level tag follows the sales ops row and the twin | Correct | none |
| SJ-2 | RD-27 | so-06 (Cisco orders and backlog against flat revenue) tagged `analyst: less` | site/data/q/salesops.js:185-187 | coverage_sales_revops.md section 4: "Metric definitions: bookings, ARR, win rate, conversion", Less important; section 5, item 6: tag the Cisco-only facts Less important. Same tag as so-05 (Cisco ARR) | Correct | none |
| SJ-3 | RE-3 | aws_proml now points to job 10626473, a machine learning consultant posting in ProServe that prefers SageMaker and Bedrock, Vancouver, December 2026; old job 2774442 is gone | site/data/interview/se-sources.js:93 | amazon.jobs search API and https://atoz.amazon/en-us/jobs/job/10626473 (the amazon.jobs link forwards there): "Consultant - Machine Learning, ProServe Shared Delivery Team - Data & AI", Vancouver (also Calgary, Toronto), posted December 10, 2026, preferred: "proficiency in a wide range of AWS services (e.g., SageMaker, Bedrock, EC2, ...)". Job 2774442: atoz says "the job you're looking for is not available", search API 0 hits. Both uses read right (se-topics-2.js:1071 and :1093) | Correct | none |
| SJ-4 | RE-47 (a) | At AWS a partner development manager owns the business side, such as the partner's growth and joint selling | site/data/t/seloop.js:507 | amazon.jobs job 10630750 (Senior Partner Manager, System Integrators, London, posted December 16, 2026): a "Partner Development Manager (PDM) to own the strategic growth and field activation of a portfolio of System Integrators", "joint go-to-market execution", "co-sell". aws_psa job 10593744: "ASP teams include business development, specialist and technical solutions architecture." | Correct | none |
| SJ-5 | RE-47 (b) | "At Shopify the architect also manages the partner and the project." | site/data/t/seloop.js:507 | https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539: "This position combines technical consulting and partner and project management responsibilities", but also "This is not a true project management role, but does share some skills with it" | Partly right | Changed the sentence to "At Shopify the architect also manages the partner and does some project management." |
| SJ-6 | RE-28 | "Debugging is in the loops of 5 of 10 named forward deployed employers, and at 3 of them it is in code that somebody else wrote." Tag More | site/data/interview/se-topics-2.js:289 | coverage_fde_implementation.md, row "Debugging, or code you did not write": 5 of 10 (Palantir, Scale AI, Honeycomb, Ramp, Anthropic). Ramp (https://builders.ramp.com/post/forward-deployed-engineering): "We validate fundamentals: coding, debugging, data structures, system design". Aced's Anthropic guide: "Debugging instinct" in a staged coding round on your own code. Code not written by the candidate: Palantir, Scale AI, Honeycomb (older code) = 3. Tag: the note recommends More (5 of 10, its quarter rule) | Correct | none |
| SJ-7 | RE-9 | Bold head "Selling with the partner is part of the job"; the former AWS partner architect names an account manager and goals for what the partner uses and resells | site/data/interview/se-topics-2.js:974 | https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj (WebFetch read it): reply of June 1, 2022 by someone who "used to be in that role": "articulate technical concepts, work with an account manager on sell to and sell through goals", and maintaining relationships. No half anywhere. The 80/20 split is a separate reply (June 4, 2022) in the same thread | Correct | none |
| SJ-8 | RF-4 | New row: Security Manager manages vulnerabilities, compliance settings and audit events, cannot push code, a beta role added in GitLab 18.11; placed between Reporter and Developer | site/data/guide/solutions.js:157 (sol-devsecops, roles table) | https://docs.gitlab.com/user/permissions/ and the doc source on master: "Roles are ordered from the fewest permissions to the most": Minimal Access, Guest, Planner, Reporter, Security Manager, Developer, Maintainer, Owner. Security Manager: "View and manage security vulnerabilities, compliance configurations, and audit events", "without code push access", "introduced as a beta in GitLab 18.11. Disabled by default", "Enabled on GitLab.com in GitLab 18.11". The Reporter row staying is expected: the Replacement keeps it and adds a row after it | Correct | The lead reviewer added what GitLab says about availability: "on for GitLab.com, off by default on GitLab Self-Managed" (commit 4f9817e1) |
| SJ-9 | RG-1 | At GitLab: 10 to 15 minutes of introductions and discovery, 20 to 30 of demo, then a discussion | site/data/paths.js:149 | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/: "Introductions & Brief Discovery" 10 to 15, "Tailored Demo" 20 to 30, "Discussion & Q&A" 15 to 20, 60 minutes, "only a guideline" | Correct | none |
| SJ-10 | RG-14 (a) | Clipboard calls SQL and Python strong pluses | site/data/paths.js:335 | Ashby posting API, Clipboard, Sales Operations Analyst (published 2026-08-20, listed on 2026-12-23): "SQL and Python experience are strong pluses" | Correct | none |
| SJ-11 | RG-14 (b) | Basic SQL is on the list of what Kin wants you to bring | site/data/paths.js:335 | Ashby posting API, Kin, Revenue Operations Analyst, AI Agents (published 2026-12-18, listed on 2026-12-23), under "What You'll Bring": "Basic SQL and familiarity with Looker or Databricks-style reporting platforms, or the ability to pick them up quickly"; bonus: "Proficiency in SQL, including aggregating data and joining multiple tables". Same in career-data/jds/070, lines 74 and 83 | Correct | none (see "Decisions" below) |
| SJ-12 | RX1-3 (a) | gtmcount title: "8 printed GTM engineer loops, and notes on Clay's postings" | site/data/interview/revops-sources.js:123 | coverage_se_presales.md section 6: the table of 8 printed loops and the bullet on Clay's own postings. The GitHub link opens | Correct | none |
| SJ-13 | RX1-3 (b) | No site text uses the unlisted count of 20 employers | site/data (search) | grep of site/data: no match. (A research note still had it: see below) | Correct | none |
| SJ-14 | RX1-3 (c) | The key still fits every place that cites it | site/data/interview/revops-topics-1.js:350 | Topic enrich's model answer (a lead score) listed only gtmcount as its source. With the new title (loops and Clay's postings) it no longer backs anything there; the topic's why now cites gtmrecount for the same counts. The RX1-1 log kept it on the reason that gtmcount backs the 8 loops, which topic enrich does not mention | Partly right | Changed `s: "gtmcount"` to `s: "gtmrecount"` for topic enrich |

**Decisions.**

- RD-17, the quiz item on lead routing (so-14), stays Less important for the analyst role. The owner's rule says to tag by the posting when the evidence is thin. Of the three operations postings read in full, Clipboard's names account distribution, and Kin's and Leidos's do not; candidate reports name routing in 0 of 21. A tag here is per role, and the topic "Lead routing: match first, then rotate" already tells Clipboard applicants to give it more time. Moving the quiz item alone would break it away from its topic and its practice twin P22. See "For the owner to decide".
- RC-23 and RG-14, Kin and SQL: the wording "basic SQL is on Kin's list of what you'll bring" stays. A sharper version with "or the ability to pick it up quickly" was not used: in Kin's bullet, "them" comes right after "reporting platforms", so that softener may cover only the platforms.
- RE-28, debugging at 5 of 10 forward deployed employers, stays as the count note has it. One of the five, Honeycomb, describes hiring for engineers in general, and its pages are offline; without it the counts would be 4 and 2. The sentence after the count already says the post is no longer online.

**Old wording kept in records.** These copies record what was decided then and stay: `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md:84` and `:312` ("required at Kin") and `coverage_se_presales.md:156` and `:210`, corrected in `count_note_corrections.md`; `reports/Solutions and GTM prep second review.md` lines 27, 58, 64, 74 and 119, a dated report of the changes.

**Counts of this follow-up check.**

| Part | Claims checked | Correct | Partly right | Wrong | Outdated | Rows fixed |
|---|---|---|---|---|---|---|
| Cards and the Vultr job (FU) | 14 | 13 | 1 | 0 | 0 | 2 |
| Sample, checker I (SI) | 24 | 20 | 3 | 0 | 1 | 4 |
| Sample, checker J (SJ) | 14 | 12 | 2 | 0 | 0 | 3 |
| **All** | **52** | **45** | **6** | **0** | **1** | **9** |

So 7 claims were partly right or outdated, and all 7 are fixed. "Rows fixed" also counts 2 rows that were right but now say more: FU-9 (a net retention target) and SJ-8 (where GitLab's Security Manager role is on). The 2 old wordings in research note 36 come on top.

**Checks after the edits.** `node tools/subject-picks.js`: 263 subjects, 1,426 places. `node tests/serve-test.js`: 47 passed, 0 failed. `node check-data.js`: 1 problem, in `site/data/plans.js` ("times must be 1h, 4h, 1d and 2d, in that order"), from another session's commit 95948856; none from this check. On a server on port 8441 with a scratch answers file (stopped afterwards), the new wording shows on the solutions study guide and the terms page, and checker I saw its edits in the analyst guide and the terms page. Kin's plan page loads but does not print the study list's reasons, so the card file was checked with `node tools/card-digest.js --check` instead. No console errors, once another session's half-saved edit of `site/plan.js` had settled.

## Left open

### For the owner to decide

- `se#t-learning` "Learning something new in front of them" is More important for forward deployed engineers. Its evidence is Palantir's learning round only (about 8 reports), and the second review judged Less correct (V-108). Keep it at More important only if a Palantir or similar forward deployed loop is likely.
- `se#t-rfp` "Security questionnaires and requests for proposal" is Less important, and More important when the posting names requests for proposal or for information, as Appspace's junior sales engineer posting and NICE's product solution consultant posting do. The second review judged Can skip correct (0 of 20 loops), so the evidence is split between loops and postings.
- The React exercise "A chat page in React: send, wait, then stream the answer" is Less important, and More important when the posting names React, as Chooch's forward deployed engineer posting does. Two Mistral AI reports from 2026 describe a React round.
- The study guide part on GitLab pipelines and security (`sol-devsecops`) is reachable only under "More, if there is time" of the pipelines subject. No GitLab application is in the tracker, so it was left there.
- Lead routing for the analyst role (the topic "Lead routing: match first, then rotate", quiz item so-14 and practice item P22) is Less important. Your rule of 2026-12-23 says to tag by the posting when the evidence is thin, and Clipboard's posting names account distribution, while Kin's and Leidos's do not and no candidate report names routing. The tag was kept per role (RD-17 under "Decisions" in the follow-up check). If you want any posting that names a topic to raise it for the whole role, move these three together to More important. For the Clipboard application itself, routing and account distribution belong among that job's More important items either way.

### For the session that owns `site/data/t/cs.js` and the subject `rounds-fde`

- Settled by the follow-up check of 2026-12-23 (see that section): the cards in `site/data/t/cs.js` were checked against GitLab's handbook and the UserGems and Ping Identity postings, with one fix (FU-5).
- `rounds-fde` was not changed: topic loopfde already has the design round in its table, and the forward deployed family's case and design sheets carry "How to answer a design question", which links the solutions guide's topic "The design round" (`se#design`, page anchor `se#t-design`).

### Records not edited

These notes of the question bank session keep old wording that the site no longer has. They record what was decided then, so they were left alone: in `research_notes/Solutions GTM question bank/`, `scoring_fde.md:281` and `:318`, `scoring_se_partner.md:37`, `forums_videos_vendors.md:139`, `scoring_forums.md:177`, `fixes_design.md:49` and `fde_strategist.md:134`; and `research_notes/Solutions and GTM prep second review/fixes_applied_final.md:64` (the old Simpro sentence).

`research_notes/Recent changes review/findings.md:831` (G73) changed the Google Gemini sentence to "not confirmed by Google". E1-4 reverses that: a Google spokesperson confirmed the pilot to Business Insider in May 2026.

### Not verified

- B-62 and C-50: source lists that only Glassdoor holds (HTTP 403 to automated reads). The bank rows match the site.
- The October 2026 reports of a wider Gemini pilot came from sites citing Business Insider, not from Business Insider itself.
- SE-42 (Wi-Fi 7 for a wireless seller) stays Missing.

### Other sessions' check problems

During the review, `node check-data.js` reported problems from other sessions' work, none from this review: card files under `site/data/card/` that `site/data/files.js` did not list yet, and unused sources in the hire guide. By the last run they were fixed: "No problems found".

During the follow-up check, also from other sessions' work: `node check-data.js` reported "data/plans.js: times must be 1h, 4h, 1d and 2d, in that order" (commit 95948856); `node tools/card-digest.js --check` found 3 card files older than their cards (`amazon-web-services-associate-delivery-consultant-ai-ml`, `recidiviz-impact-analytics-data-analyst` and `usergems-customer-success-manager`), which this check did not rebuild; and a plan page threw "SP.saidMissed is not a function" while another session was saving `site/plan.js`, which was gone after a reload.
