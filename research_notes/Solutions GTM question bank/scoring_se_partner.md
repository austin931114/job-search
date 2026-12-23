# Scoring: presales and partner or delivery questions against the site (2026-12-23)

This note scores every counted row (2024 to 2026) of `se_presales.md` (SE-1 to SE-69) and `partner_delivery.md` (PD-1 to PD-51) against the practice site, with the clusters, scores and weights of `scoring_method.md`. The older and undated tables are not scored.

## How the scoring was done

- **Site state.** Scored against the site as described in the inventory made at 17:23 UTC on 2026-12-23 (fingerprint 9d1d2a7418b749d5, 313 files), reading each item in full from `site/data`. Other sessions edited the site while this ran. When the scoring was done, the files that had changed were all outside the scored items (`files.js`, `picks.js`, the support chain guides and quizzes, `q/aiml.js`, `q/llm.js`, `q/python.js`, `scen/pandas.js`, `t/aiml.js`, `t/python.js`). By the time this note was written, about 90 files in `site/data` were newer than the inventory. Among them are files that hold scored items: `interview/design-topics-1.js`, `-3.js`, `-4.js`, `design-scenarios.js`, `incident-topics.js`, `support-topics-1.js` to `-3.js`, `guide/data-ai.js`, `paths.js` and `subjects.js`. They keep the same topic ids. The `se-*` files, `design-topics-2.js`, `guide/solutions.js`, `guide/support.js` and `behavioral.js` had not changed. A keyword search of the current files still finds nothing on feature stores, governor limits, Salesforce Platform Events, object-oriented programming or Wi-Fi 7, and MLflow only as a glossary term, so the main gaps below are still open. The new ML quiz (`q/aiml.js`, roles support and data-ai) and pandas exercises (`scen/pandas.js`, data roles) may help PD-10, PD-11, SE-13 and SE-43 once the solutions role links them.
- **Weights.** Employer pages and first-hand reports that were opened: 1. Glassdoor search snippets: 1, marked "snippet". PD-25 (a dated Reddit report relayed by PracHub, opened): 1, marked "relayed". Hiring-side scorecard (SE-63 to SE-69) and the prep vendor guide that names no source (SE-52, SE-53, Interview Query): 0.5. All 120 rows: 115.5 weighted.
- **Items from other roles count.** The whole site was searched, not only the solutions role. When the best item belongs to another role (support, data-ai, devops, analyst), the row says so, because the solutions study sheets do not link it.
- **Behavioral rule.** A prompt in `behavioral.js` with its "what a strong answer shows" list, or a fill-in answer in `se-patterns.js` (`se#sq-s1` to `se#sq-s9`), counts as a frame.
- **Product rule (C38).** Elastic and Salesforce (SE-41, SE-58) are scored against the site's method for learning a product (`support#t-y-product`, subject `why`, `se#t-why` checks). GitLab (`sol-devsecops`) and Databricks (pieces in `dai-cloud` and `sup-spark`) count as employers the site covers, so those rows are scored against that coverage. The Salesforce platform rows (PD-38, PD-39, PD-42) are Shallow: the method exists, but it does not reach platform-development depth.
- **Format rows** are scored on whether the site describes the format and how to prepare for it.
- **Item names.** `guide#t-id` is a topic, `guide#q-N` a practice question, `se#sq-*` an answer pattern, `se#ss-*` and `design#s-*` scenarios. Section ids (such as `sol-devsecops`), quiz ids (such as `sel-02`) and behavioral ids (such as `sef-p01`) are given as they are in the data.

**Result:** of 120 rows, 79 Covered, 35 Shallow and 6 Missing. Weighted (of 115.5): 74.5 Covered, 35 Shallow, 6 Missing. Presales file: 49 Covered, 17 Shallow, 3 Missing. Partner and delivery file: 30 Covered, 18 Shallow, 3 Missing.

## 1. Presales rows (se_presales.md)

| ID | Cluster | Question, in short | Best site items | Score | What is absent | Weight |
|---|---|---|---|---|---|---|
| SE-1 | C10 | GitLab panel: discovery, then a tailored demo for a financial firm after a security incident; DevOps director, SVP and CISO | `se#t-discovery` (deep: call plan, four personas), `se#t-demo` (deep: GitLab's seven grades), `sel-02`, `design#t-security` (GitLab's case at a financial company), `se#sq-w2` | Covered | | 1 |
| SE-2 | C38 | GitLab: DevSecOps principles (CI/CD, agile, AI) and how they come up with customers; explain at several levels | `sol-devsecops`, glossary `gitlab-duo`, `se#t-teach` | Shallow | `sol-devsecops` is a product reference (offerings, runners, scans by tier, DORA). No plain account of the principles (security checks early in the same pipeline, small changes, automation), no word on where customers raise them (many tools, security findings that come late, slow releases), and no two-level version | 1 |
| SE-3 | C26 | GitLab: how you think about agentic workflows in software delivery | `design#t-agents`, `se#t-aicoding`, glossary `gitlab-duo` | Shallow | No spoken view on agents in the software lifecycle: which steps they take (fixing a failed pipeline, a security finding, a review), and what a buyer asks about permissions, human review, cost and audit. `design#t-agents` is about agents that answer customers | 1 |
| SE-4 | C14 | Explain a concept for a technical and a non-technical listener | `se#t-teach` (three-level table, next "Now explain it to an engineer"), `se#q-1` | Covered | | 1 |
| SE-5 | C43 | GitLab: remote work, its challenges and benefits | `se#t-loopse` next and `se#t-screen` more only say the round asks it | Missing | No answer, frame or behavioral prompt on remote work | 1 |
| SE-6 | C43 | GitLab: scenario questions tied to its values | `sol-values`, choice drills `sol-m01` to `sol-m04` | Covered | | 1 |
| SE-7 | C01 | Why this company and role, and how it fits your goals | `se#t-why`, `all-b04`, `p12` | Covered | | 1 |
| SE-8 | C06 | Deals you won and deals you lost | `se#t-manager` (bring deals as well; cites the Databricks guide on deals won and lost), `se#sq-s9`, `se#t-stories` | Covered | | 1 |
| SE-9 | C23 | Data warehouses versus data lakes | `db#t-dbtypes` (warehouse row), `dai-cloud` (lakehouse building blocks, data-ai role), `design#t-pipeline` deep (medallion) | Shallow | No item compares a warehouse, a lake and a lakehouse: what each stores, whether the schema comes before or after loading, who uses each, and what it costs | 1 |
| SE-10 | C23 | Pipelines for analytics stacks and machine learning applications | `design#t-pipeline`, `design#t-batch`, `sol-dsml` | Shallow | The analytics half is Covered. The ML half exists only as Dataiku product facts: no walk-through of a pipeline that feeds a model (training set cut by date, features, batch scoring or an endpoint, drift) | 1 |
| SE-11 | C24 | Scale a data system and put it into production | `design#t-pipeline` (next "100 times bigger"), `design#t-production`, `design#t-golive` | Covered | | 1 |
| SE-12 | C19 | Databricks: cloud and platform architecture questions | `design#t-app`, `design#t-clouds`, `design#s-owncloud` | Shallow | Nothing on how a data platform runs in the customer's cloud: the vendor's control plane, compute in the customer's account or the vendor's, storage in the customer's bucket, private network paths. `design#s-owncloud` has the idea of cutting along the data, without these words | 1 |
| SE-13 | C28 | Databricks coding assignment with data frames in Python or Scala (format) | `se#t-sa` more, `se#t-coding`, `dai-py` (data-ai role), `sup-spark` (support role) | Shallow | The site names a Databricks coding round, but not that it uses data frames, and the solutions sheets link no pandas or PySpark practice | 1 |
| SE-14 | C11 | Databricks presentation: ask questions, then pitch the value and a solution | `se#t-demo`, `se#t-discovery`, `se#q-44` | Covered | | 1 |
| SE-15 | C38 | Databricks: what you know of its offerings, and your depth in data and AI | `se#t-why` checks, `support#t-y-product`, `dai-cloud`, `sup-spark` | Shallow | Databricks appears only in pieces in other roles' guides (Delta, Unity Catalog, Lakeflow, Spark). No short map of what it sells for the solutions role | 1 |
| SE-16 | C11 | Talkdesk: set up a trial instance and demo it to a made-up client | `se#t-junior` (q and checks), `se#ss-7`, `se#t-demo` | Covered | | 1 (snippet) |
| SE-17 | C12 | Talkdesk: "My system already integrates with Salesforce. Why is yours better?" | `se#t-objections` (row "We already use another tool", next "Is your product better than theirs?"), `se#q-27` | Covered | | 1 (snippet) |
| SE-18 | C11 | Talkdesk: 90-minute case with a presentation and a custom demo, with curveballs (format) | `se#t-junior` (case with a demo for a panel), `se#q-45`, `se#sq-w1` to `se#sq-w9` | Covered | `se#q-45` says the form is unknown; the 90-minute case could be added there | 1 (snippet) |
| SE-19 | C01 | From engineering: how will you make up for the sales skills you lack? | `se#t-junior` next "You have no sales experience", `se#q-47`, `se#q-25` | Covered | | 1 |
| SE-20 | C11 | Samsara: install the devices yourself and build a demo with them (format) | `se#t-demo`, `se#ss-7` | Shallow | Nothing on a hardware demo: install and test the devices days ahead, keep a recorded backup, say what you show when a device fails | 1 |
| SE-21 | C04 | A change you made to be more customer oriented, with deep follow-ups | `sef-p08`, `p01`, `se#sq-s1`, `se#t-stories` next | Covered | | 1 |
| SE-22 | C04 | A challenging deal | `se#sq-s9`, `se#t-manager` | Covered | | 1 (snippet) |
| SE-23 | C18 | Confluent: networking, databases and the software life cycle (topics only) | network guide, subject `net-short`, `design#t-basics`, `db#t-dbtypes`, `sol-devsecops` | Covered | No item names the stages of the software life cycle, but pipelines and releases are covered | 1 (snippet) |
| SE-24 | C23 | Snowflake: your experience getting data into the platform | `dai-cloud` (COPY INTO, Snowpipe; data-ai role), `support#s-load`, `design#t-pipeline`, `design#t-ownproject` | Covered | | 1 (snippet) |
| SE-25 | C05 | The salesperson says something untrue on a call | `se#t-sales` (sample answer), `se#q-38` | Covered | | 1 (snippet) |
| SE-26 | C21 | Hard database and SQL questions | `sol-sql`, SQL quiz (`q/sql.js`), `dai-cloud` (Snowflake compute and storage), database guide | Covered | | 1 (snippet) |
| SE-27 | C21 | SQL pseudo code, the value proposition, your sales approach | `sol-sql`, `se#t-value`, `se#q-44`, `se#t-sales` | Covered | | 1 (snippet) |
| SE-28 | C21 | Snowflake: a verbal round and a written SQL test (format) | `se#t-screen` more (SQL first at data platforms), `se#t-impl` checks (timed SQL test), subject `sql` | Covered | | 1 |
| SE-29 | C02 | Your experience with financial services clients | `se#q-47`, `se#t-recruiter` | Shallow | No answer for an industry you have not served, and nothing on what financial buyers care about (regulators, audits, risk). `se#q-47` covers missing sales experience only | 1 (snippet) |
| SE-30 | C11 | MongoDB "SA Challenge": present to three people; follow-up on how it differs from a relational database | `se#t-demo`, `db#t-dbtypes` (document row and sample), `design#t-basics` | Covered | | 1 (snippet) |
| SE-31 | C23 | SQL versus NoSQL | `db#t-dbtypes`, `design#t-basics` (q, sample, next "When would you leave SQL?") | Covered | | 1 (snippet) |
| SE-32 | C25 | How RAG is used and what it solves for a chatbot | `design#t-rag`, `design#q-9` | Covered | | 1 (snippet) |
| SE-33 | C24 | A cloud-native architecture you designed or studied: scale and high availability | `design#t-app`, `design#t-ownproject` | Covered | | 1 (snippet) |
| SE-34 | C26 | Explain AI agents and a simple agent, to a technical and a non-technical audience | `design#t-agents`, `se#t-teach` (checks only) | Shallow | No non-technical explanation of an agent. `se#t-teach` tells you to practice it, and gives no text | 1 (snippet) |
| SE-35 | C01 | The most important part of presales work | `se#q-1`, `se#q-7`, `se#t-discovery` deep (trust 9.4, discovery 8.4) | Shallow | Material only. No answer to the question as asked | 1 (snippet) |
| SE-36 | C23 | Basics: object-oriented programming, JSON and ACID | `db#t-acid`, API quiz (`q/api.js`), `design#t-basics` | Shallow | Nothing on object-oriented programming (classes, objects, inheritance, encapsulation), and no two-sentence answer to "what is JSON" | 1 (snippet) |
| SE-37 | C12 | Position this database against Hadoop | `se#t-objections` (method), `sup-hadoop` (support role) | Shallow | No comparison of an operational database with a Hadoop batch cluster: updates in place, indexes, response time, the work of running a cluster | 1 (snippet) |
| SE-38 | C28 | Datadog: a terminal test with two coding tasks and Linux questions on the product (format) | `se#t-coding`, `se#t-assessment`, Linux guide (support role) | Shallow | No solutions item says that a presales test can run in a terminal with Linux questions, and the solutions sheets do not link the Linux guide | 1 (snippet) |
| SE-39 | C20 | How you would defend against an open source vulnerability | `devops#t-supply` (scan, SBOM, sign; devops role), `sol-devsecops` (dependency scanning) | Shallow | Covers scanning images and packages, not the response to a newly announced flaw in a library: find every place it runs from the SBOM, reduce the risk before a patch exists, patch and check, tell customers | 1 (snippet) |
| SE-40 | C25 | The difference between AI and machine learning | none | Missing | No item defines AI, machine learning, deep learning and generative AI. `sup-ml` starts at model basics | 1 (snippet) |
| SE-41 | C38 | Elastic: your understanding of our offerings; troubleshooting and customer questions | `support#t-y-product` (frame), `se#t-why` checks, `se#q-39` | Covered | Scored by the product rule | 1 (snippet) |
| SE-42 | C18 | Wi-Fi 7 compared with Wi-Fi 6 and 6E | none | Missing | No wireless standards anywhere. Only a Cisco or wireless seller needs it | 1 (snippet) |
| SE-43 | C28 | Arize: live Python and pandas, a past project, a demo; data science concepts (format) | `se#t-coding`, `dai-py` (data-ai role), `sup-ml` (support role), `design#t-ownproject`, `se#t-demo` | Shallow | No item describes this kind of loop. Pandas and data science concepts sit in other roles' guides that the solutions sheets do not link | 1 (snippet) |
| SE-44 | C02 | How your current role translates to this one | `se#t-recruiter`, `se#q-47`, `p12`, `all-b01` | Covered | | 1 (snippet) |
| SE-45 | C13 | A proof of concept you ran, a result the customer did not want, how you reported it | `sef-p02`, `se#sq-w5` (sample), `se#t-pilot`, `se#t-manager` checks | Covered | | 1 |
| SE-46 | C32 | A technical problem you dug into yourself | `sup-b02` (support role prompt), `se#t-unfamiliar` | Covered | The prompt is in the support role only | 1 |
| SE-47 | C05 | How you work with customers and account executives | `se#t-sales`, `sef-p01`, `se#sq-s6` | Covered | | 1 |
| SE-48 | C05 | You disagreed with an account executive about a deal | `sef-p01`, `se#sq-s6`, `se#q-38` | Covered | | 1 (snippet) |
| SE-49 | C14 | Explain an API to your grandmother | `se#t-teach` (sample: an API for someone in accounting), `se#q-1` | Covered | | 1 (snippet) |
| SE-50 | C19 | A technical question about Azure and AWS | `design#t-clouds`, `design#q-37`, AWS core quiz | Covered | The question is not given; scored at the cloud depth of group (a) in `jd_depth.md` | 1 (snippet) |
| SE-51 | C11 | Retool: build and present a demo for a business you make up | `se#t-demo`, `se#t-junior` checks | Covered | | 1 (snippet) |
| SE-52 | C34 | Fireworks AI: a basic coding take-home that drives the technical talk (format) | `se#t-takehome` (defense, readme, next), `design#t-defense` | Covered | | 0.5 |
| SE-53 | C10 | Fireworks AI: a mock discovery call, then a presentation (format) | `se#t-discovery`, `se#t-present`, `se#t-leader` | Covered | | 0.5 |
| SE-54 | C11 | PostHog: a 15 to 20 minute demo to someone who knows nothing, judged on how you interact | `se#t-demo` (deep: PostHog), `se#t-tam` table | Covered | | 1 |
| SE-55 | C04 | PostHog technical account executive: talks with engineers, prospecting and closing, long relationships | `se#sq-w4`, `se#sq-w6`, `se#t-tam`, `se#t-objections` next (closing a meeting) | Shallow | Nothing on prospecting or closing as the seller: finding accounts from product use, the first message, asking for the decision | 1 |
| SE-56 | C34 | PostHog paid SuperDay with a real task and a "would I buy from you" meeting (format) | `se#t-trial`, `se#t-tam` (paid day, ten accounts to put in order), `se#ss-30`, `se#q-29` | Covered | | 1 |
| SE-57 | C01 | Why solution engineering? | `se#t-why`, `p12`, `se#q-25` | Covered | | 1 (snippet) |
| SE-58 | C38 | Salesforce: your favorite product of ours | `support#t-y-product` (frame, next "What would you change about it?"), `se#t-why` checks | Covered | Scored by the product rule | 1 (snippet) |
| SE-59 | C14 | Present a product to a non-technical audience | `se#t-demo`, `se#q-17`, `se#t-teach` | Covered | | 1 (snippet) |
| SE-60 | C05 | Resolve a disagreement at work; you as a team player | `se#sq-s6`, `sef-p01`, `p09`, `se#sq-w6` | Covered | | 1 (snippet) |
| SE-61 | C12 | Respond to a customer objection | `se#t-objections` | Covered | | 1 (snippet) |
| SE-62 | C11 | Salesforce associate: a case and a mock pitch with slides, coached first | `se#t-junior` (dry run, coachability), `se#q-32`, `se#t-present` | Covered | | 1 (snippet) |
| SE-63 | C11 | A 45-minute demo for eight people, among them a VP and procurement | `se#t-demo` (sample opens with the business problem and says what each person gains), `se#q-18`, `se#ss-8` | Covered | Procurement is not named anywhere | 0.5 |
| SE-64 | C12 | "A competitor does everything we need" | `se#t-objections`, `se#q-27` | Covered | | 0.5 |
| SE-65 | C12 | The finance chief blocks the deal over unclear return | `se#t-value`, `se#ss-27` | Covered | | 0.5 |
| SE-66 | C05 | Disagree with an account executive, with evidence | `se#q-38`, `se#t-sales`, `p11` | Covered | | 0.5 |
| SE-67 | C13 | Scope a proof of concept with success criteria and a written agreement | `se#t-pilot` (one-page plan), `se#q-8`, `se#q-19`, `se#q-20` | Covered | | 0.5 |
| SE-68 | C14 | Explain a complex idea to a non-technical VP; what you do when you don't know | `se#t-teach`, `se#q-13` (when you don't know) | Covered | | 0.5 |
| SE-69 | C09 | Hard feedback, and a skill you improved on purpose this year | `se#sq-s7`, `sef-p07`, `all-b03` | Covered | | 0.5 |

## 2. Partner, architect and delivery rows (partner_delivery.md)

| ID | Cluster | Question, in short | Best site items | Score | What is absent | Weight |
|---|---|---|---|---|---|---|
| PD-1 | C29 | AWS ProServe associate: one medium LeetCode-style problem | `se#t-algo` (patterns, about 20 problems), the Scenarios page task set "Write a small program", `web#t-code-cs` | Covered | The content exists, but the AWS Professional Services round on the implementation sheet links no coding subject (see section 5) | 1 |
| PD-2 | C43 | Three Leadership Principle questions with follow-ups | `sup-lp`, `sup-dep-lp`, `se#t-delivery`, `se#t-stories` deep, Work styles drill | Covered | | 1 |
| PD-3 | C35 | AWS work style assessment | `se#t-assessment` table, `workstyles.html`, term `work-style-assessment` | Covered | | 1 |
| PD-4 | C35 | AWS work sample simulation | `se#t-assessment` (row and q "two of the answers look good"), term `work-sample-simulation` | Covered | | 1 |
| PD-5 | C07 | A past challenge and how you handled it | `se#t-stories`, `se#t-delivery`, `sup-lp` | Covered | | 1 |
| PD-6 | C28 | Delivery consultant: a coding question in the first round (format) | `se#t-delivery` table (some coding), `se#t-coding`, `se#t-algo` | Covered | | 1 (snippet) |
| PD-7 | C19 | CI/CD: how you build, test and ship | `sol-devsecops`, DevOps guide (`?guide=devops`) pipeline topics, the Deployment topics of the support role | Covered | | 1 (snippet) |
| PD-8 | C35 | Online test, then two interviews (GenAI and ML delivery) | `se#t-assessment`, `se#t-delivery` | Covered | | 1 (snippet) |
| PD-9 | C27 | ML system design round | `design#t-rag`, `design#t-agents`, `design#t-aieval`, `sup-ml` (SageMaker inference options; support role), `sol-dsml` | Shallow | Designs for generative AI only. No classic ML system design: the label, features, training and validation split by time, batch or real-time serving, drift, retraining | 1 |
| PD-10 | C27 | ML coding round | none | Missing | No ML coding practice (split, fit, evaluate, handle imbalance). The new `q/aiml.js` is a quiz, and it came after the inventory | 1 |
| PD-11 | C27 | Data science depth and breadth | `sup-ml` model basics (support role), `sol-dsml` (drift), statistics quiz (`q/stats.js`, analyst role) | Shallow | Basics only (overfitting, precision and recall, splits). No feature engineering, model choice, handling of rare classes, cross-validation or methods without labels for this role | 1 |
| PD-12 | C35 | AWS solutions architect: an online test like a certification exam (format) | `se#t-assessment` (cloud knowledge row), AWS core quiz, `se#t-sa` | Covered | | 1 (snippet) |
| PD-13 | C24 | AWS solutions architect: design an e-commerce system | `design#t-app`, `design#s-grocery` | Covered | | 1 (snippet) |
| PD-14 | C04 | Your most challenging customer situation | `p05`, `se#sq-s1`, `se#sq-s2` | Covered | | 1 (snippet) |
| PD-15 | C24 | Google CE: architecture of a social media app | `design#t-app`, `design#s-weather` (warnings to two million phones, photo uploads) | Shallow | No feed design: follows, the home timeline, fan-out when a post is written or when the feed is read, very popular accounts, media through a CDN, counters | 1 (snippet) |
| PD-16 | C03 | Google CE presentation: how you communicate, ease with executives | `se#t-present`, `se#t-leader`, `se#t-screen` breaks | Covered | | 1 (snippet) |
| PD-17 | C42 | How you would grow an existing account | `sol-cs` (expansion stage, executive reviews, health), `cs-12`, `se#t-tam` | Shallow | No spoken answer for growing an account: map its teams and uses, prove one result, find the next team through the champion, plan it with the account executive | 1 (snippet) |
| PD-18 | C19 | Customer requests and problems about the cloud and migrations | `design#t-migrate`, `se#q-40`, `se#t-delivery` q | Covered | | 1 (snippet) |
| PD-19 | C14 | A presentation about the cloud for non-technical stakeholders | `se#t-present`, `se#t-teach`, `se#t-value` | Shallow | No worked explanation of the cloud for non-technical leaders: renting instead of owning, who looks after what, how the bill works, the one decision you want from them | 1 (snippet) |
| PD-20 | C02 | Walk through your past work | `se#t-recruiter`, `se#t-manager`, `design#t-ownproject` | Covered | | 1 (snippet) |
| PD-21 | C24 | Google CE: a large-scale system for an e-commerce company | `design#t-app` (marathon: the last place, safe retries), `design#s-grocery` (2,200 orders a day) | Shallow | The large-scale part is missing: catalog reads from a cache and a search index, the cart, holding stock, checkout with a payment provider and safe retries, order events to the warehouses | 1 (snippet) |
| PD-22 | C18 | TCP/IP questions | network guide (`?guide=network`), `net-05`, `net-06`, `design#t-basics` | Covered | | 1 (snippet) |
| PD-23 | C04 | A stubborn client who refused your proposal | `sup-b16` (support role), `p11`, `se#sq-s2` | Covered | | 1 (snippet) |
| PD-24 | C03 | Role-related knowledge: a cloud architecture you designed | `design#t-ownproject`, `design#t-app` | Covered | | 1 (snippet) |
| PD-25 | C03 | Presentation round; feedback: it needed more architectural depth | `se#t-present` breaks (too much architecture), `se#t-screen` breaks | Shallow | The site warns only against too much architecture. Nothing says that the Google customer engineer presentation is also judged on architecture (a diagram, the trade-offs, why each part is there) | 1 (relayed) |
| PD-26 | C21 | A SQL problem, not very hard | `sol-sql`, SQL quiz | Covered | | 1 (snippet) |
| PD-27 | C19 | Microsoft: pick one of its services and say how you would use it (Fabric) | `design#t-clouds` (Azure names), `dai-cloud` (Fabric row), BI guide (Fabric line) | Shallow | No worked "pick one service" answer: what it is, one customer case, how you would set it up, its limits and cost | 1 (snippet) |
| PD-28 | C25 | What is generative AI? | `dai-llm` (terms; data-ai role), `sup-ml` (RAG and terms) | Shallow | Terms only. No plain answer to what generative AI is, and how it differs from a model that predicts a label or a number | 1 (snippet) |
| PD-29 | C27 | What is a feature store? | none | Missing | The term is not on the site | 1 (snippet) |
| PD-30 | C32 | Spark performance problems you solved, and how | `sup-spark` (support role: the slow stage, shuffles, skew, memory) | Covered | The solutions sheets do not link it | 1 (snippet) |
| PD-31 | C23 | Spark architecture | `sup-spark` ("How a job runs", with a 60-second answer) | Covered | Same | 1 (snippet) |
| PD-32 | C28 | Databricks resident architect: a technical challenge with Spark and MLflow (format) | `se#t-sa` more, `sup-spark`, glossary MLflow (`t/dsml.js`) | Shallow | The challenge is not described, and nothing explains MLflow (tracking runs, registering a model) | 1 (snippet) |
| PD-33 | C03 | Hands-on questions, and why you chose each technology in past projects | `design#t-ownproject` (a choice and the option you turned down), `se#t-takehome` next | Covered | | 1 (snippet) |
| PD-34 | C32 | How you would improve performance on Databricks | `sup-spark`, `dai-cloud` (OPTIMIZE, liquid clustering, predictive optimization) | Covered | Spread over two other roles' guides; Photon and cluster sizing are not named | 1 (snippet) |
| PD-35 | C08 | What risks do you see for yourself six months into this role? | none (`se#t-ask` uses six months only as a question for them) | Missing | No answer or prompt | 1 (snippet) |
| PD-36 | C18 | TCP versus UDP | `design#t-basics`, `net-06`, network guide | Covered | | 1 (snippet) |
| PD-37 | C37 | Move a client from old workflows to a target state on Salesforce; the client resists | `design#t-migrate`, `se#t-impl`, as-is and to-be maps in the analyst guide and `q/ba.js`, `se#t-strategist` next, `se#ss-23` | Shallow | Pieces in three guides. No single answer that maps today's work with the people who do it, designs the target on standard features first, rolls it out in steps and handles the resistance | 1 (snippet) |
| PD-38 | C38 | Salesforce platform: triggers, integration, Lightning Web Components, test classes, sharing defaults, automation | `support#t-y-product` (method) | Shallow | Product rule: the site has a way to learn a product, but nothing at platform-development depth | 1 (snippet) |
| PD-39 | C38 | Salesforce security model, asynchronous Apex, scenarios | `support#t-y-product` (method) | Shallow | Same as PD-38 | 1 (snippet) |
| PD-40 | C34 | MuleSoft case: build a production-ready API (format) | `design#t-apidesign`, `design#t-production`, `se#t-integration` | Shallow | No item on building an API in an integration platform as a case: the spec first, policies, errors, logging, deployment | 1 (snippet) |
| PD-41 | C37 | Present to a panel how you would run a project as technical architect | `se#t-impl` (checks: plan a case and present it), `se#t-delivery`, `design#t-golive`, `design#t-migrate` | Covered | | 1 (snippet) |
| PD-42 | C38 | Which governor limits you hit most, and how you got around them | `support#t-y-product` (method) | Shallow | Same as PD-38 | 1 (snippet) |
| PD-43 | C17 | Platform Events versus Change Data Capture | `design#t-webhooks`, `design#t-sync`, `design#t-migrate` deep (change capture with DMS) | Shallow | Events and change capture in general only. Nothing on Salesforce's two options: publishing your own event, or receiving record changes | 1 (snippet) |
| PD-44 | C34 | Productsup: a case study round (format) | `se#t-impl` (the case study is the usual round), `se#t-delivery` more | Covered | | 1 (snippet) |
| PD-45 | C34 | Productsup: a practical exercise like the daily work (format) | `se#t-trial`, `se#t-takehome`, `se#t-impl` | Covered | | 1 (snippet) |
| PD-46 | C02 | Shopify Life Story: a written account of your career | `se#t-partner` (table and checks) | Shallow | The site calls it a talk, while the posting asks for a written account. The content of the checks fits, but there is no outline for writing it | 1 |
| PD-47 | C35 | Shopify: online test, then a craft assessment of your path toward mastery and room to grow | `se#t-assessment` table, `se#t-partner` | Shallow | The site says the posting does not describe the craft assessment. The posting does, and nothing prepares an answer on how you got good at your craft and what you are working on | 1 |
| PD-48 | C03 | Shopify craft interview: a deep dive on past projects | `design#t-ownproject` (five follow-ups, what you would change), `se#t-partner` checks | Covered | | 1 |
| PD-49 | C24 | Shopify craft interview: a design critique | `incident#t-adv-review` (review a design in ten minutes; incident guide, not on the solutions sheets), subject `design-live`, `design#t-production` | Covered | | 1 |
| PD-50 | C21 | Shopify craft interview: explore a dataset with SQL | `sol-sql`, subject `sql`, `design#t-pipeline` (what one row means) | Covered | | 1 |
| PD-51 | C31 | Shopify craft interview: solve a problem with the interviewer as co-pilot | `se#t-decomp` (the interviewer is the customer), `se#t-learning` next (take the hint), `se#t-coding` | Covered | | 1 |

## 3. Summary by cluster

Covered, Shallow and Missing are counts of rows. The last line adds the weighted rows in brackets.

| Code | Cluster | Rows | Weighted rows | Covered | Shallow | Missing |
|---|---|---|---|---|---|---|
| C01 | Why this job or company | 4 | 4 | 3 | 1 | 0 |
| C02 | Tell me about yourself, fit | 4 | 4 | 2 | 2 | 0 |
| C03 | Presenting past work | 5 | 5 | 4 | 1 | 0 |
| C04 | Behavioral: customer | 5 | 5 | 4 | 1 | 0 |
| C05 | Behavioral: conflict, working with sales | 5 | 4.5 | 5 | 0 | 0 |
| C06 | Behavioral: failure | 1 | 1 | 1 | 0 | 0 |
| C07 | Behavioral: ownership | 1 | 1 | 1 | 0 | 0 |
| C08 | Behavioral: ambiguity, priorities | 1 | 1 | 0 | 0 | 1 |
| C09 | Behavioral: learning fast | 1 | 0.5 | 1 | 0 | 0 |
| C10 | Discovery role play | 2 | 1.5 | 2 | 0 | 0 |
| C11 | Mock demo and pitch | 9 | 8.5 | 8 | 1 | 0 |
| C12 | Objections, competitors, pricing | 5 | 4 | 4 | 1 | 0 |
| C13 | Proof of concept | 2 | 1.5 | 2 | 0 | 0 |
| C14 | Explain simply | 5 | 4.5 | 4 | 1 | 0 |
| C17 | Webhooks and events | 1 | 1 | 0 | 1 | 0 |
| C18 | Networking and DNS | 4 | 4 | 3 | 0 | 1 |
| C19 | Cloud, migration, cost | 5 | 5 | 3 | 2 | 0 |
| C20 | Security and compliance | 1 | 1 | 0 | 1 | 0 |
| C21 | SQL | 5 | 5 | 5 | 0 | 0 |
| C23 | Data modeling and pipelines | 6 | 6 | 3 | 3 | 0 |
| C24 | System or solution design | 6 | 6 | 4 | 2 | 0 |
| C25 | AI, LLMs, RAG | 3 | 3 | 1 | 1 | 1 |
| C26 | AI agents | 2 | 2 | 0 | 2 | 0 |
| C27 | ML design, ML on the cloud, data science | 4 | 4 | 0 | 2 | 2 |
| C28 | Practical coding | 5 | 5 | 1 | 4 | 0 |
| C29 | Algorithm coding | 1 | 1 | 1 | 0 | 0 |
| C31 | Vague problem | 1 | 1 | 1 | 0 | 0 |
| C32 | Troubleshooting | 3 | 3 | 3 | 0 | 0 |
| C34 | Take-home or build task | 5 | 4.5 | 4 | 1 | 0 |
| C35 | Online assessment | 5 | 5 | 4 | 1 | 0 |
| C37 | Delivery, go-live, change | 2 | 2 | 1 | 1 | 0 |
| C38 | Employer's product or domain | 7 | 7 | 2 | 5 | 0 |
| C42 | Partners, account growth | 1 | 1 | 0 | 1 | 0 |
| C43 | Values, culture, your questions | 3 | 3 | 2 | 0 | 1 |
| All | | 120 | 115.5 | 79 (74.5) | 35 (35) | 6 (6) |

Clusters with no row in these two files: C15, C16, C22, C30, C33, C36, C39, C40, C41, C44, C45.

What stands out: the core presales rounds (discovery, demo, objections, working with sales, SQL, behavioral) are nearly all Covered. The weak clusters are C27 (no row Covered), C28 (4 of 5 Shallow, all of them formats at data and AI vendors), C38 (5 of 7 Shallow), C26, and the plain AI definitions in C25.

## 4. Gap list, ranked by weighted rows fixed

All Shallow and Missing rows weigh 1, so weighted rows equal rows. Ties are ordered by fit with the job groups in `jd_depth.md` (groups a and c, and the employers applied to there). "Fit" names who gains. Each row is counted in one gap only. After any change to topics or questions, AGENTS.md asks for `node tools/subject-picks.js` and then `node check-data.js`.

| Rank | What to add | Exact place | Depth needed | Rows fixed | Weighted | Fit |
|---|---|---|---|---|---|---|
| 1 | New topic: Salesforce platform questions for consultants and architects | `site/data/interview/se-topics-2.js`, group `similar`, next to `integration` and `delivery` (new id, for example `salesforce`); tag Less important, More important when the posting is a Salesforce consultant or architect job | A table with one-line answers: triggers (before and after, one per object, safe for many records), test classes and the coverage needed to deploy, Lightning Web Components, the sharing model (org-wide defaults, role hierarchy, sharing rules, profiles and permission sets), the kinds of asynchronous Apex, governor limits and how to stay under them, Platform Events against Change Data Capture, and what makes a MuleSoft API production-ready. Two `next` items: "Which limit do you hit most?" and "Platform Events or Change Data Capture?". Check every number against Salesforce's own documentation | PD-38, PD-39, PD-40, PD-42, PD-43 | 5 | Low: no Salesforce consultant job is among the postings in `jd_depth.md`. Build it only if the owner applies to one |
| 2 | Four short `next` items on fit questions | `site/data/interview/se-topics-1.js`: `manager` ("What risks do you see for yourself six months into this role?"), `recruiter` ("What is your experience with clients in [industry]?"), `why` ("What is the most important part of presales work?", using the survey's trust 9.4 and discovery 8.4), `sales` ("How do you prospect and close?" for technical account executive titles) | One short answer each, in the style of the existing `next` items | PD-35, SE-29, SE-35, SE-55 | 4 | All groups |
| 3 | New topic: a machine learning system, from data to drift | `site/data/interview/design-topics-3.js`, group `ai`, after `rag` and `agents` (new id, for example `mlsystem`). Add subject `ml` (reads `sup-ml`) as Less important to the solutions sheet's design round and to the implementation sheet's `aws` round in `site/data/paths.js` | One worked case (for example a churn score): the label, features with dates so that no future data leaks in, a split by time, the metric, batch scoring or an endpoint (link the SageMaker options in `sup-ml`), drift and retraining. `next`: "What is a feature store?", "How do you track runs and versions?" (MLflow, a model registry), "What do they ask about data science?" (feature engineering, rare classes, cross-validation) | PD-9, PD-11, PD-29, SE-10 | 4 | AWS ProServe GenAI and ML delivery (group c), Dataiku (group a asks for the classic ML lifecycle), Snowflake |
| 4 | Coding formats at data and AI vendors | `se#t-coding` in `site/data/interview/se-topics-2.js`: one `more` entry and two `next` items; add subject `stream` (Spark) and the Linux short subject as Less important to the solutions sheet's `code` round | Name the formats: Databricks prints a data frame assignment in Python or Scala; Databricks resident architects had a Spark and MLflow challenge; Arize had live pandas, then a project review and a demo; Datadog Dublin had two coding tasks and Linux questions in a terminal. Checks that point to `dai-py`, `sup-spark` and the Linux guide. `next`: "Now do it with a data frame", "Now in Spark" | SE-13, SE-38, SE-43, PD-32 (the MLflow line comes from gap 3) | 4 | Data platform and AI vendors; group (c) postings that name pandas or Spark |
| 5 | AI words in plain English | `se#t-teach` in `site/data/interview/se-topics-1.js`: three `next` items | "AI or machine learning: what is the difference?", "What is generative AI?" (how it differs from a model that predicts a label), "Explain an AI agent to someone outside tech, then to an engineer". Two or three sentences each | SE-40, PD-28, SE-34 | 3 | Group (a): 6 of 10 postings name AI and want someone who can explain the ideas |
| 6 | Three rows on the basics for data platform screens | `design#t-basics` in `site/data/interview/design-topics-3.js`: two table rows and one `next` | Rows: "Warehouse, lake or lakehouse?" and "What is JSON? What is object-oriented programming?". `next`: "How would you position an operational database against Hadoop?" | SE-9, SE-36, SE-37 | 3 | MongoDB, Databricks and Snowflake screens; group (a) data sellers |
| 7 | GitLab's technical peer round | `sol-devsecops` in `site/data/guide/solutions.js`: a short block "The principles in plain words, and where customers bring them up", with a version for an executive and one for an engineer, and a paragraph on agents in software delivery (what the Duo Agent Platform flows do, what a buyer asks about permissions, review and cost). Plus a `next` on `se#t-loopse` or a solutions behavioral prompt in `site/data/behavioral.js` on remote work | Spoken answers of about a minute | SE-2, SE-3, SE-5 | 3 | GitLab only |
| 8 | Fix the Shopify partner formats | `se#t-partner` (Life Story row and check) and the Shopify row of `se#t-assessment`, both in `site/data/interview/se-topics-2.js` | Say that the Life Story is written, and give an outline. Replace "Not described in the posting" with the posting's words (your path toward mastery and your room to grow) and add one check: a two-minute account of how you got good at your work and what you are learning now | PD-46, PD-47 | 2 | High: Shopify's partner solutions architect job is in group (a) |
| 9 | The presentation for a technical panel | `se#t-present` in `site/data/interview/se-topics-1.js`: one `more` line and two `next` items | `more`: the Google customer engineer presentation is judged on architecture too, so ask who is in the room and bring one diagram with the trade-offs. `next`: "The panel wants more architecture" and "Present the cloud to non-technical leaders" | PD-25, PD-19 | 2 | Customer engineer and architect titles; executive talks in group (a) |
| 10 | Two design cases at large scale | New scenario in `site/data/interview/design-scenarios.js` (a social feed), and a new step on `design#s-grocery` ("Now it is a national chain on a sale day") | Feed: follows, home timeline, fan-out when a post is written or when the feed is read, very popular accounts, media through a CDN. Shop: catalog from a cache and a search index, cart, holding stock, checkout with a payment provider and safe retries, order events | PD-15, PD-21 | 2 | Google CE and AWS solutions architect titles |
| 11 | A data platform in the customer's cloud, and Databricks in one minute | `next` on `design#s-owncloud` or `design#t-clouds` (`site/data/interview/design-scenarios.js` or `design-topics-4.js`); a short Databricks map as a `deep` point on `se#t-why` or a block in `sol-dsml` | The vendor's control plane, compute in the customer's account or the vendor's, storage in the customer's bucket. What Databricks sells, in five lines | SE-12, SE-15 | 2 | Databricks; Dataiku has the same split |
| 12 | Grow an existing account | `next` on `se#t-tam` (`se-topics-2.js`) | Map the teams and uses, prove one result, find the next team through the champion, plan it with the account executive | PD-17 | 1 | Group (c) TAM subgroup, Google CE |
| 13 | A newly announced flaw in a library | `next` on `design#t-security` (`design-topics-2.js`) | Find where it runs from the SBOM, reduce the risk before a patch, patch and check, tell customers | SE-39 | 1 | Security sellers |
| 14 | Old workflows to a new platform, and resistance | `next` on `se#t-impl` (`se-topics-2.js`) | Map today's work with the people who do it, standard features first, roll out in steps, handle resistance (link `se#t-strategist`) | PD-37 | 1 | Group (c) |
| 15 | Pick one cloud service and use it | `next` on `design#t-clouds` (`design-topics-4.js`) | What it is, one customer case, setup, limits, cost; Fabric or Azure SQL as the example | PD-27 | 1 | Microsoft architect titles |
| 16 | An ML coding exercise | `site/data/scen/pandas.js` (new after the inventory) or a scenario file for the solutions role, plus a line in `se#t-coding` | Split, fit, evaluate, handle rare classes, in about 30 minutes | PD-10 | 1 | AWS ProServe GenAI and ML |
| 17 | A hardware demo | `next` on `se#t-demo` (`se-topics-1.js`) | Install and test the devices days ahead, keep a recorded backup | SE-20 | 1 | IoT sellers (Samsara; Hologram in group a) |
| 18 | Wi-Fi standards | Network guide, only if a wireless seller is applied to | Wi-Fi 6, 6E and 7 in three rows | SE-42 | 1 | Cisco only; skip otherwise |

## 5. Tag evidence

### Frequent clusters whose site items are tagged Less important or Can skip

1. **Explaining simply.** `se#t-teach` is Less important, and subject `explain` is Less important on the solutions sheet's demo round. Yet C14 has 5 rows (4.5 weighted): SE-4 (GitLab's own page), SE-49, SE-59, SE-68 and PD-19. Two more rows ask for two audiences inside another cluster (SE-2's follow-up, SE-34). `se_presales.md` lists it as a recurring question. The topic's own text agrees: as a round it is rare, but "as a question it does come up". Suggest More important.
2. **Product homework.** `support#t-y-product` (the frame for "What do you know about our product?", read by subject `why`) is Less important. C38 has 7 rows (SE-2, SE-15, SE-41, SE-58, PD-38, PD-39, PD-42), and `jd_depth.md` group (a) says that the employer's product and domain is named in all 10 postings and is often a gate. Suggest More important for the solutions roles, or a copy of the frame in `se#t-why`, which is More important.
3. **Designs and clouds for architect and customer engineer titles.** The solutions sheet (its match takes "solutions architect" and "customer engineer") has subject `design-cloud` as Less important on its design round, and `design#t-clouds` and `design#t-migrate` are Less important. The dated Google customer engineer reports have design in 4 rows (PD-15, PD-21, PD-24, PD-25), and AWS (PD-13) and MongoDB (SE-33) add two more; C19 has 5 rows. `design#t-app` itself is More important in the design guide, so only the sheet's tag is low. Suggest More important on that round for architect and customer engineer titles, with a note like the one that the recruiter round has for partner titles.
4. **The basics.** `design#t-basics` is Less important (its own text says More important for architect roles). Rows that ask exactly these basics: SE-31, SE-30's follow-up, SE-36, SE-23, PD-22 and PD-36. Suggest More important for architect titles on the sheet, not only in the topic's text.
5. **Online tests.** `se#t-assessment` is Less important, and the solutions sheet has no online test round and no `tests` subject. C35 has 5 rows (PD-3, PD-4, PD-8, PD-12, PD-47), and `se#t-sa` counts an online test in 10 of 24 solutions architect reports, 7 of them at Amazon or AWS. AWS solutions architect titles land on the solutions sheet. The implementation sheet's AWS Professional Services round already lists `tests` as More important, so the gap is only on the solutions sheet. Suggest a test round there, or `tests` as More important on the recruiter round for AWS and Shopify titles.
6. **Coding at AWS Professional Services.** The implementation sheet's `aws` round has no coding subject at all, and `se#t-algo` (Less important) says that you can skip puzzles outside forward deployed jobs and that "No implementation or integration report names one either". Against that: PD-1 (AWS ProServe associate, Blind, April 2025, opened) had one medium LeetCode problem in the phone screen, PD-6 had a coding question in a delivery consultant's first round, and a Glassdoor summary of ProServe loops (updated November 2025) counts "2 coding and 2 behavioral" rounds (frequency signals of `partner_delivery.md`). `se#t-delivery` itself counted some coding in 4 of 9 ProServe reports when this was scored; the second review corrected that to 3 of 9, because 4 of the 9 say there was no LeetCode or no coding question (RE-19 in research_notes/Solutions and GTM prep second review/se_guide_changes_check.md). Suggest adding `code-puzzle` and `code-data` as Less important to that round, and correcting the sentence in `se#t-algo`.
7. **Pipelines.** `design#t-pipeline` and subject `pipes` are Less important on the solutions design round, and the implementation sheet has no `pipes` subject. C23 has 6 rows, all at data platforms (SE-9, SE-10, SE-24, SE-31, SE-36, PD-31), and `jd_depth.md` group (c) calls pipelines "the core skill of the group". The topic's text already says More important at data companies. The implementation sheet's technical round says that interviews ask much less than postings (SQL and API work at 2 of 24 implementation employers each), so the case rests on the jobs, not on reports: consider `pipes` as Less important on that round, with a note for data platform employers.
8. **Weaker cases.** `se#t-pilot` (Less important) has 2 rows (SE-45 from Backblaze's posting, SE-67 from the scorecard, 1.5 weighted), and `jd_depth.md` group (a) puts the proof of concept with the demo as the core skill. `se#t-tam` (Less important) has 3 rows (PD-17, SE-55, SE-56). `se#t-partner` (Less important) has 8 rows from partner titles (PD-35, PD-36, PD-46 to PD-51), but its text already says More important when you apply for the title, and the Shopify job is in group (a). No change is needed for these three beyond the notes in their text.

### Rows of "Evidence of what is not tested" that bear on items tagged More important

1. **No buyer discovery or demo in partner loops** (`partner_delivery.md`: Pennylane, Lakeside, older AWS pages, the Shopify posting). Partner titles land on the solutions sheet, where `discovery`, `demo` and `objections` are More important on the demo round, and `se#t-discovery` and `se#t-demo` are More important. `se#t-partner` already says this, and the recruiter round points partner titles to it. Suggest one line on the demo round: for partner titles, no source has a buyer demo.
2. **No coding round printed at GitLab, Backblaze, PostHog or Talkdesk; a MongoDB "tech interview" with no technical questions; a Samsara loop with behavioral questions only** (`se_presales.md`). These bear on `se#t-coding`, `se#t-screen` and subject `code-data` (all More important). The same section gives counter-evidence at Databricks, Datadog, Arize, Snowflake and Fireworks AI. So coding appears at data and AI vendors and not at the others. The solutions sheet's code round already calls it rare and names Databricks as the best known exception. Keep the tags; naming the other data and AI vendors (Datadog, Arize, Snowflake's SQL test, Fireworks AI's take-home) in the round's text would say it exactly.
3. **SageMaker and Bedrock named in no dated report** (`partner_delivery.md`). This bears on the SageMaker and Bedrock blocks of `sup-ml` (More important, support role). Keep them: their tag rests on the AWS support test, which went deep on AI and ML, and a lack of reports is not proof that a topic is untested.
4. Consistent with the tags, no change: no algorithm puzzle at a named presales employer (`code-puzzle` is Can skip on the solutions code round); no 10-minute presentation in AWS loops beyond one prep site (`se#t-delivery` already says so); AWS uses no brain teasers; a Google customer engineer RRK round with no behavioral questions (PD-24; other rounds have them); one AWS GenAI and ML loop that discussed no AI (PD-8; the Blind post for the same title lists three ML rounds, PD-9 to PD-11).

## After the fixes (2026-12-23)

The 41 rows scored Shallow or Missing above, scored again with the same rules against the site as it stood at 19:56 UTC (391 data files, fingerprint 8fe7f6b42cdecc5c: the after inventory plus later edits to `se-topics-2.js`, `se-sources.js` and `picks.js`). Each item was opened in `site/data`; the editors' logs served only as pointers. Of the 41 rows, 36 are now Covered, 4 Shallow and 1 Missing. With the 79 rows that were Covered before, the file stands at 115 Covered, 4 Shallow and 1 Missing (weighted 110.5, 4 and 1 of 115.5).

| ID | Score | Site items now | Note |
|---|---|---|---|
| SE-2 | Covered | `sol-devsecops` (new part "DevSecOps in plain words, at two levels", Check yourself) | Five principles, each with where a customer raises it; a version for an executive and one for an engineer |
| SE-3 | Covered | `sol-devsecops` (new part "AI agents in software delivery"), `se#t-aicoding` next, `design#t-agents` next | |
| SE-5 | Covered | `sol-devsecops` (new part "Remote work: challenges and benefits", with a frame and a practice question), `se#t-screen` next, `se#t-loopse` next | |
| SE-9 | Covered | `design#t-basics` (row "A warehouse, a lake or a lakehouse?"), `dataeng#t-lakehouse` | |
| SE-10 | Covered | `design#t-pipeline` (next items name the ML topic), `design#t-mlsystem` (new) | |
| SE-12 | Covered | `design#t-clouds` next "A data platform says that it runs in your cloud account. What runs where?", `design#s-owncloud`, `design#t-app` | A short answer: control plane, compute, storage, private link |
| SE-13 | Covered | `se#t-coding` (more "At data and AI vendors, expect a data frame", a check, next "Now do it with a data frame" and the Spark follow-up), `se#t-sa` more | The practice sits in other roles' guides, named by title |
| SE-15 | Covered | `se#t-why` deep (product map with Databricks as the example), `se#t-why` next "Tell me what you know about us." | |
| SE-20 | Covered | `se#t-demo` (more on Samsara, next "You will set up our devices yourself and demo them."), `demo-14` | |
| SE-29 | Covered | `se#t-recruiter` (more, next "Most of our customers are banks. Have you worked with any?" and "Why should a bank trust you with this?") | |
| SE-34 | Covered | `se#t-teach` next (an AI agent for the office manager, then for an engineer), `design#t-agents`, `design#t-llmwork` (new) | |
| SE-35 | Covered | `se#t-why` next "Which part of presales matters most?" | |
| SE-36 | Covered | `design#t-basics` (rows "What is JSON?", "What is object-oriented code?", "What does ACID mean?"), `db#t-acid` | |
| SE-37 | Covered | `design#t-basics` next (three rows on Hadoop), `se#t-objections` next "Why yours, and not Hadoop?" | |
| SE-38 | Covered | `se#t-coding` (more on Datadog's terminal test, a check, see `linux#t-textlogs`) | |
| SE-39 | Covered | `sol-devsecops` (paragraph "A newly announced flaw in an open source library"), `design#t-security` next, `devops#t-supply` | The paragraph is tagged Less important |
| SE-40 | Covered | `se#t-teach` next "AI and machine learning: are they the same thing?", `sel-16`, `design#t-llmwork` | |
| SE-42 | Missing | none | No wireless standards anywhere on the site; only a Cisco or wireless seller needs them |
| SE-43 | Covered | `se#t-coding` (the Arize format and pandas practice), `design#t-mlsystem` (data science basics), `design#t-ownproject`, `se#t-demo` | The Arize line does not point to the data science topic |
| SE-55 | Covered | `se#t-sales` (more "When you are the seller", next on finding new customers, getting to a yes, and a yes that stalls), `se#t-tam` | |
| PD-9 | Covered | `design#t-mlsystem` (new), `sol-des-06` (new), `design-56`, `design-57`, `se#t-delivery` next (the split, worse in production, on AWS) | |
| PD-10 | Shallow | `se#t-delivery` more (the ML coding round: ask the recruiter what it holds), `design#t-mlsystem` (the plan), `sol-des-06`, `se#t-algo` | No ML code to write anywhere: split, fit and evaluate with a library, rare classes |
| PD-11 | Shallow | `design#t-mlsystem` (deep on the data science round, more on splits and rare classes), `se#t-delivery` next, `sup-ml` and `q/aiml.js` (support and data-ai roles) | Depth on the ML life cycle is there; the breadth is thin: model families, methods without labels, feature engineering |
| PD-15 | Covered | `design#s-feed` (new), `design#t-app` | |
| PD-17 | Covered | `se#t-tam` next "How would you grow an existing account?", `sol-cs` (new part "Growing an account you already have") | |
| PD-19 | Covered | `se#t-present` (more, next "Prepare a talk about the cloud for leaders who are not technical."), `se#t-teach` | |
| PD-21 | Covered | `design#s-grocery` (new last step: a national chain with a sale for millions of shoppers), `design#t-app` | |
| PD-25 | Covered | `se#t-present` (more "Some panels want more architecture, not less", next chain from "We expected more architecture.") | |
| PD-27 | Covered | `design#t-clouds` next "Pick one Microsoft service and say how you would use it." (Microsoft Fabric) | |
| PD-28 | Covered | `se#t-teach` next "So what is generative AI?", `sel-16` | |
| PD-29 | Covered | `design#t-mlsystem` (table row and next "What is a feature store?"), `design-57` | |
| PD-32 | Covered | `se#t-coding` more (names the Spark and MLflow challenge, says what MLflow is) and the Spark follow-up, `se#t-sa` more, `design#t-mlsystem` deep (MLflow registry and aliases), `sup-spark` | MLflow at a basic level only, with no hands-on exercise |
| PD-35 | Covered | `se#t-manager` (more, next chain from "Six months in, what is most likely to go wrong for you here?"), `sef-p13` | |
| PD-37 | Covered | `se#t-impl` next ("How would you move a client from their old workflows to the new system?", "And the client resists changing how they work.") | |
| PD-38 | Shallow | `se#t-sfdc` (new: triggers on 200 records, test classes, sharing defaults, events, MuleSoft) | No Lightning Web Components; automation (Flow) is only named as an agent action |
| PD-39 | Shallow | `se#t-sfdc` (the sharing model, async Apex, a trigger scenario) | The security model covers record sharing only: no profiles, permission sets or field-level security |
| PD-40 | Covered | `se#t-integration` next "Now build it in an integration platform, ready for production.", `se#t-sfdc` (MuleSoft's three layers), `design#t-apidesign`, `design#t-production` | |
| PD-42 | Covered | `se#t-sfdc` (governor limits row, next on the limit you hit most and on a million records each night, model answer) | |
| PD-43 | Covered | `se#t-sfdc` (table row, next "Platform Events or Change Data Capture?", deep) | |
| PD-46 | Covered | `se#t-partner` (more with the Life Story outline, next "Tell me about a turning point in your career.") | The site calls it a talk, from the posting and Shopify's 2022 blog, and gives the outline for a written version too; PD-46 says written. Worth checking against the posting |
| PD-47 | Covered | `se#t-partner` (more and next "How did you get good at what you do?"), `se#t-assessment` (Shopify row) | |

## After the second fixes (2026-12-23)

PD-10, PD-11, PD-38 and PD-39 scored again after the second fix round, with the same rules, and SE-42 checked again. The items were opened in `site/data` at 20:40 to 20:41 UTC; the three files that hold them (`guide/solutions-rounds.js`, `guide/solutions.js`, `interview/se-topics-2.js`) did not change after those reads. The file now stands at 119 Covered, 0 Shallow and 1 Missing (weighted 114.5, 0 and 1 of 115.5).

| ID | Score | Site items now | Note |
|---|---|---|---|
| PD-10 | Covered | `sol-code` (new part "Train and check a model": scikit-learn code with a stratified split, a baseline, a scaler and logistic regression in one pipeline, a confusion matrix, a tuned threshold, a version split by time, the same checks in plain Python, a practice question, two Check yourself questions), `se#t-delivery`, `design#t-mlsystem` deep | No model written from scratch, such as k-means. The site says that its scikit-learn code has not been run yet |
| PD-11 | Covered | `sol-dsml` (new card "Model families and feature basics, for a data science round": 9 model families with when to use each and one trap, 6 feature steps, two Check yourself questions), `design#t-mlsystem`, `sol-code` ("Train and check a model"), `sup-ml` | |
| PD-38 | Covered | `se#t-sfdc` (new rows "Flow" and "Lightning Web Components", next "How does a Lightning web component get its data, and save it?", "And when the component calls Apex?" and "Flow or an Apex trigger?", a break on two entry points for one object) | |
| PD-39 | Covered | `se#t-sfdc` (new row "Profiles and permission sets", more "Two layers of access", a break on fields hidden only on the page layout, next "A user can open the record, but one field is missing. Why?" and the Apex component that shows a field it should not; the sharing model and async Apex rows) | |
| SE-42 | Missing | none | Still no wireless standards anywhere on the site; the editors did not target it |
