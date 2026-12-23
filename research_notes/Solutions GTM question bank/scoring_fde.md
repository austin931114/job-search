# Forward deployed, strategist and applied AI questions, scored against the site (2026-12-23)

This scores every counted row (2024 to 2026) of `fde_strategist.md` against the study site, by the rules in `scoring_method.md`. Where a report names no follow-ups, the depth comes from `jd_depth.md`, group (b), forward deployed. The older and undated table and the prep-site lists are not scored.

How to read it:

- Items are named the way the site names them: `se#t-why` (a topic in a guide), `se#q-25` (a practice question), `se#sq-s1` or `se#ss-8` (question patterns and scenarios), quiz ids such as `dec-11`, exercise ids such as `sef-s06` or `dai-code-s06`, study sections such as `sol-code` or `psk-review`, and behavioral prompt ids such as `p05`.
- "(off sheet)" means the best item is tagged only for other roles, or no subject on the fde study sheet points to it. "(new)" marks items in two files that appeared while this pass ran (see Site state, at the end).
- Weight: every row is 1. FD-66 and FD-67 come from Glassdoor search snippets ("1, snippet"). FD-76 and FD-94 are employer pages. There are no vendor or scorecard rows.

## Results

- 85 counted rows: **Covered 45, Shallow 34, Missing 6.**
- Without the six near-scope rows (FD-44, FD-45, FD-49, FD-50, FD-86, FD-88): 79 rows, Covered 43, Shallow 30, Missing 6.
- 9 format rows, scored on whether the site describes the format and how to prepare: Covered 5 (FD-39, FD-55, FD-75, FD-85, FD-90), Shallow 4 (FD-35, FD-51, FD-70, FD-87). FD-87 is also near scope (Glean, solutions architect).
- The six Missing rows: FD-4 (comfortable with all of Palantir's work), FD-8 (any problem you would solve), FD-48 and FD-59 (how a transformer works), FD-53 (read a research paper), FD-60 (the KV cache).

## Scores, row by row

| Row | Cluster | Question, in a few words | Best site items | Score | What is absent | Weight |
|---|---|---|---|---|---|---|
| FD-1 | C01 | Why Palantir; what do you know about what we do | se#t-why, se#t-leader, all-b04, support#t-y-product (off sheet) | Shallow | No answer to "what do you believe in?" or "why us rather than a conventional software company?". The prep stops at trying the product; nothing on reading the employer's mission and who its customers are. | 1 |
| FD-2 | C01 | Why FDE and not a software engineer job; the difference | se#t-why (next "Why not stay in engineering?"), se#q-25, p12, hire#t-switch (new), se#t-loopfde, term forward-deployed-engineer | Shallow | The prepared contrast is solutions engineer against FDE. Nothing contrasts FDE with a product software engineer, and nothing answers "which skills do you have to succeed in it?". | 1 |
| FD-3 | C01 | Why government work; why you suit it | hire#t-citizen (new), design#t-security (next "They are a federal agency.") | Shallow | Eligibility (clearance and citizenship) is covered. Why you want government-facing work, and why you fit it (past work with public bodies, rules, procurement), is not. | 1 |
| FD-4 | C43 | Comfortable with all of our work? | none | Missing | No item on an honest stance toward an employer's contested customers or work. | 1 |
| FD-5 | C08 | Unclear requirements; scoping them yourself | se#sq-s1, sef-p04, se#sq-s8, pm-s10 (off sheet) | Covered | | 1 |
| FD-6 | C07 | A time you took initiative | p02, ana-b07 (off sheet) | Covered | | 1 |
| FD-7 | C09 | Something you learned this year | se#sq-s5, p08, support#t-g-how next "What have you learned in the last month?" (off sheet) | Covered | | 1 |
| FD-8 | C43 | Any problem you could solve; what you would build | none | Missing | No answer for "which problem would you choose?" or "with unlimited resources, what would you build?". | 1 |
| FD-9 | C43 | What impact means to you | p01 | Shallow | Only a story prompt about a measurable result. No short answer that says what impact means to you. | 1 |
| FD-10 | C06 | A time you struggled with something technical | se#t-manager next (the hardest part), hire#t-manager next "What was the hardest part?" (new), design#t-ownproject, se#sq-s3 | Shallow | The opening question has frames. The chain's follow-ups, what you want career-wise and "your ideal end goal for something you want to create", have no answer. | 1 |
| FD-11 | C03 | A resume project end to end | design#t-ownproject, se#t-manager, sef-p06, ana-b12 (off sheet) | Covered | | 1 |
| FD-12 | C38 | Which of our products interests you | se#t-leader (checks, own), se#t-recruiter (checks), psk-tools (new), support#t-y-product (off sheet) | Covered | Note: scored on the method for learning a product. The site has no Palantir product material. | 1 |
| FD-13 | C02 | Decisions that brought you here; a trait you dislike | all-b02, hire#t-intro (new), all-b01, all-b03, cc-03 (off sheet) | Shallow | No answer told as decisions and their reasons. "Which trait in others do you dislike most, and how do you work with it?" has only cc-03, which is tagged for data-ai. | 1 |
| FD-14 | C01 | Where in 5 to 10 years; your goals and ours | se#t-why next (three years), se#t-leader next (three years), hire#t-switch (new) | Covered | | 1 |
| FD-15 | C01 | This job needs travel. Is that OK? | se#t-recruiter (table: "Place and travel: a clear yes or no"), hire#t-illegal (new, a sample sentence), se#t-loopfde (checks) | Covered | Note: the only sample sentence sits in a Less important topic about personal questions. | 1 |
| FD-16 | C01 | Why leave your current company | se#t-manager next "Why are you looking for a new job?", hire#t-gap (new), all-b01 | Covered | | 1 |
| FD-17 | C31 | An internal system for staff, then the matching function | se#t-decomp, sol-decomp, sef-d01, se#sq-v1 to se#sq-v10 | Shallow | No internal staff-tool prompt. The coding follow-up has no worked example: se#t-decomp says only "It can end in code". | 1 |
| FD-18 | C31 | A consumer app at a high level | design#t-structure, design#t-app, design#t-kinds, se#t-design | Covered | | 1 |
| FD-19 | C31 | A hospital tracks its medicine | sef-d01, se#t-decomp, sol-decomp | Covered | | 1 |
| FD-20 | C31 | A base on Mars | se#t-decomp, sol-decomp | Shallow | The method starts from a customer, a number and data. Nothing shows an open problem with none of these: choosing the goal yourself, needs by urgency, hard limits, phases. | 1 |
| FD-21 | C31 | Does a recommendation feature work; which data and tables | se#t-decomp next "How do you know that it worked?", dec-11, design#t-numbers, ana-k01 (off sheet) | Shallow | No answer names the tables to ask for (events, who saw the feature, users), sets up a holdout or A/B test with a guardrail number, or says what the company does with each result. | 1 |
| FD-22 | C31 | An organization's problem and the data it has | se#t-decomp, sol-decomp, design#t-pushback, design#t-structure next "Nobody knows the volume." | Covered | | 1 |
| FD-23 | C31 | Strategist decomposition into data and logic | se#t-decomp (breaks: not a consulting case; the interviewer is the customer), sol-decomp, se#t-strategist, se#t-manager | Covered | | 1 |
| FD-24 | C31 | How do you break down a large problem | se#t-decomp, sol-decomp | Covered | | 1 |
| FD-25 | C24 | An app idea: how would you build it | design#t-structure, design#t-kinds, se#t-design | Covered | | 1 |
| FD-26 | C09 | A made-up SQL-like language, from its docs | se#t-learning, db#t-joins, bi#t-sql, sol-sql | Shallow | No practice with a made-up query language. Nothing on writing queries that cannot be run, or on checking them by hand on a small table. | 1 |
| FD-27 | C09 | Taught a product, then constraints added | se#t-learning (one next: "Do you want a hint?"), se#t-change, design#t-pushback, dec-06 | Shallow | No practice of learning a product and answering as the rules pile up. se#t-change, the closest topic, is Can skip. | 1 |
| FD-28 | C09 | A new library from its docs; cost; functional style | se#t-learning (checks), se#t-integration, se#t-algo next "What does it cost?" | Shallow | Nothing on functional style, and the cost and improvement follow-up is not tied to the learning round. | 1 |
| FD-29 | C30 | Duplicate alerts in code you did not write | se#t-unfamiliar (next "Who was hit by this?" and "How do you clean up?"), sef-b01, sol-dbg-02, design#t-defense (one design, three listeners), sol-code | Covered | | 1 |
| FD-30 | C30 | Debug, then add a feature and show its output | se#t-unfamiliar, sol-code, psk-review (new), sef-b01 to sef-b04 | Shallow | No item on adding a feature to code you did not write, showing its output, or comparing ways to add it. | 1 |
| FD-31 | C28 | Simulate a card game; count the wins | se#t-coding, sol-code, sef-s06, se#t-algo (count pattern) | Shallow | No rule-simulation exercise (players, rounds, ties) that asks for a working answer first. | 1 |
| FD-32 | C28 | Hash maps, buckets and dates; then the cost | se#t-coding, sol-code, sef-s01 to sef-s09, lc-15, lc-17, py-01 | Covered | | 1 |
| FD-33 | C29 | A path in a grid; trapped rainwater | lc-21, sef-s10, se#t-algo, sol-code | Shallow | No grid problem to write from scratch, and nothing at the hard level, such as a heap over a grid. Tagged Less important. | 1 |
| FD-34 | C28 | A class diagram; "code this object" | sef-s06 | Shallow | One small class only. Nothing on designing several classes and how they relate, drawing the diagram, or when a class beats a function. | 1 |
| FD-36 | C14 | Why that approach; the trade-off for a non-technical person | design#t-defense, incident#t-adv-trade, se#t-takehome next, se#t-teach, sel-12 | Covered | | 1 |
| FD-37 | C14 | Hardest challenge; explain a technique you know | se#t-teach, p04, se#t-manager next | Covered | | 1 |
| FD-38 | C35 | A test with networking, an algorithm and SQL | se#t-assessment, sol-sql, se#t-algo, the network guide and q/networking (off sheet) | Covered | | 1 |
| FD-40 | C29 | An easy algorithm with AI; time and memory | se#t-aicoding, se#t-algo next, sol-code, lc-17 | Covered | | 1 |
| FD-41 | C03 | A project you drove end to end | se#t-manager, sef-p06, design#t-ownproject | Covered | | 1 |
| FD-42 | C38 | Have you used the OpenAI API? | se#t-leader (own), psk-tools (new), llm-22, llm-23 | Covered | | 1 |
| FD-43 | C11 | Present to executives after being told it was for teammates | se#t-present (its breaks name this case; two openings), design#t-defense, se#ss-8 | Covered | | 1 |
| FD-44 | C04 | Used to working with C-suite executives? (near scope) | se#t-leader, se#t-present, p11, se#ss-8, se#ss-27 | Shallow | No direct answer: the honest share, the closest example, and what you do differently with executives. | 1 |
| FD-45 | C38 | How we started, what sets us apart; do you still code; keeping up (near scope) | se#t-recruiter (breaks), se#t-why, support#t-g-how (off sheet) | Shallow | No method for the employer's history and what sets it apart. "Do you still code?" and "How do you keep up?" have no answer for solutions. | 1 |
| FD-46 | C31 | A vague enterprise problem, the interviewer as client | se#t-loopfde (the Databricks break), se#t-decomp, sol-decomp, se#t-discovery | Covered | | 1 |
| FD-47 | C01 | Why Databricks; where you are based; proudest work | se#t-why, se#t-recruiter, sef-p06, design#t-ownproject | Covered | | 1 |
| FD-48 | C25 | What is a transformer | none | Missing | No item explains how a language model works: tokens, vectors, attention, one token at a time. | 1 |
| FD-49 | C37 | Your framework for running a project (near scope) | se#t-impl, se#t-fit, pm-s01 and pm-planning (off sheet) | Covered | | 1 |
| FD-50 | C23 | Spark performance; warehouse and mart design (near scope) | support#s-skew, spk-09, spk-12, strm-01, bi#t-star (all off sheet) | Covered | Note: only through support, data-ai and bi-ae items. | 1 |
| FD-52 | C28 | Score a poker hand; objects; a wild card | se#t-algo (count pattern), sef-s06 | Shallow | No rules-scoring exercise with objects, and no answer for the change to a wild card. | 1 |
| FD-53 | C27 | Read a research paper, then answer questions | none | Missing | No item on reading an ML paper under time pressure. | 1 |
| FD-54 | C04 | A customer's pain point | p01, sef-p08, se#sq-s1 | Covered | | 1 |
| FD-56 | C30 | Review a messy Python pull request | psk-review (new), dai-code-s06, devops#rv5 and devops#rv6 (off sheet) | Shallow | The review method and one five-comment review exist. Nothing trains spotting Python async mistakes (a missing await, a blocking call inside async code) or misuse of a client library, quickly and without AI. | 1 |
| FD-57 | C30 | A refactoring round; "do you know what async is?" | dai-code-s03, psk-langs (new; async in JavaScript) | Shallow | No refactoring practice, and no plain answer to "what is async in Python, and when would you keep code sync?". | 1 |
| FD-58 | C25 | RAG; RAG or fine-tuning | design#q-9, design#t-rag, design#w-finetune, se#t-evals, llm-02 (off sheet) | Covered | | 1 |
| FD-59 | C25 | How a transformer works | none | Missing | As FD-48. | 1 |
| FD-60 | C25 | The KV cache | none | Missing | No item explains the KV cache. | 1 |
| FD-61 | C25 | Latency against requests per second when serving an LLM | term latency-and-throughput, design#t-modelcost next "It takes eight seconds." | Shallow | Only the general trade-off. Nothing on serving a model: batching, time to first token against tokens per second, memory for each request. | 1 |
| FD-62 | C28 | Build an app with AI tools, then defend it | se#t-aicoding, sol-code, psk-aicode (new), design#t-defense, design#t-ownproject | Covered | | 1 |
| FD-63 | C19 | Deploy live with Docker and Helm | devops#t-image, devops#t-pods, devops#t-helm, devops#t-rounds (all off sheet) | Shallow | No FDE checklist or practice for a live deploy (tools ready the day before, build, push, install, check, roll back), and the fde sheet does not link these topics. | 1 |
| FD-64 | C28 | Live coding with an outside API | se#t-integration, sol-code, sup-s15, dai-code-s04, se#q-24 | Covered | | 1 |
| FD-65 | C28 | A chat site in React; is setState synchronous? | psk-langs (new), web#t-code-js (off sheet) | Shallow | React only at reading level. Nothing on building a small React page, and no answer on whether a state update takes effect at once. | 1 |
| FD-66 | C25 | The client insists on another LLM | design#t-modelcost next "How do you choose between two models?" and "The customer allows only models in their own cloud.", design#t-pushback, support#t-u-idea (off sheet) | Covered | | 1, snippet |
| FD-67 | C26 | Questions about LangChain | psk-frameworks (new), design#t-agents | Covered | | 1, snippet |
| FD-68 | C03 | Your AI experience and its challenges | design#t-ownproject, design#t-agents, se#t-manager | Covered | | 1 |
| FD-69 | C26 | How you built an agent system | design#t-agents, design#t-ownproject, psk-frameworks (new) | Covered | | 1 |
| FD-71 | C26 | A cancellation agent on a live whiteboard | design#t-agents, design#s-refund, se#sq-v8, design#t-guardrails | Covered | | 1 |
| FD-72 | C25 | How do you use AI regularly | se#t-aicoding, incident#t-ai-work, psk-aicode (new), sef-p09 | Covered | | 1 |
| FD-73 | C02 | Your work in the past year (post-sales) | se#t-recruiter, se#t-impl, hire#t-intro (new) | Covered | | 1 |
| FD-74 | C01 | Why Sierra; why computer science; intern project; visa | se#t-why, all-b02, design#t-ownproject, hire#t-auth (new) | Covered | | 1 |
| FD-76 | C30 | Employer page: improve a colleague's draft pull request with coding agents | psk-review and psk-aicode (both new), dai-code-s05, design#t-production, design#t-datamodel, design#t-defense | Covered | Note: Sierra's page is about its engineering loops in general. | 1 |
| FD-77 | C31 | Launch ride-hailing in a new country | se#t-decomp, q/case items (off sheet) | Shallow | No market-launch case: which city first, drivers and riders, local rules, prices, the number that says the launch worked. | 1 |
| FD-78 | C24 | An integration nobody here has done | se#t-integration, design#t-structure | Covered | | 1 |
| FD-79 | C04 | Difficult clients; deciding on their behalf | p05, psk-advise (new), se#sq-s2, support#t-u-idea (off sheet) | Shallow | No answer to "how would you make decisions on a client's behalf, and which factors would you weigh?". | 1 |
| FD-80 | C02 | Your share of client-facing work | se#t-recruiter next "How much of your work was with customers?", se#t-impl | Covered | | 1 |
| FD-81 | C28 | AI allowed: API data shown in a UI, extended later | sol-code, se#t-aicoding, psk-aicode and psk-langs (new), sup-s15 | Shallow | The AI half is covered. No practice for the UI half: fetch the data, show it with loading, error and empty states, then extend it. | 1 |
| FD-82 | C01 | Why Stripe ("I love the product" was not enough) | se#t-why (breaks), se#t-leader, all-b04 | Covered | | 1 |
| FD-83 | C10 | A discovery role play, and a past project | se#t-discovery, sol-disc, design#t-ownproject | Covered | | 1 |
| FD-84 | C28 | Food delivery: three APIs, then an extra part | sef-s06, se#t-takehome next "Please change it now." | Shallow | No exercise that builds several related functions over shared data and then adds a part. | 1 |
| FD-86 | C12 | A time you handled an objection (near scope) | se#t-objections, se#sq-w3, se#sq-w4 | Shallow | Role-play answers exist, but there is no story prompt with a frame. | 1 |
| FD-88 | C43 | Your views on AI ethics and safety (near scope) | nf-02 (off sheet), design#t-guardrails | Shallow | No item on forming a view on AI safety, or on reading the employer's published positions. | 1 |
| FD-89 | C26 | Agent harnesses | psk-aicode and psk-frameworks (both new), design#t-agents | Covered | Note: the site never uses the word "harness"; a term card would make the material findable. | 1 |
| FD-91 | C29 | A medium data structures and algorithms problem | se#t-algo, sol-code, sef-s05, sef-s10, sup-s12, lc-19 to lc-21 | Shallow | No medium practice with dynamic programming, trees or heaps. Tagged Less important. | 1 |
| FD-92 | C02 | Tell me about yourself; the Gov fit | all-b02, se#t-recruiter, hire#t-intro (new) | Shallow | The opening question is Covered. The Gov follow-up, why you are suited to it, is not (as FD-3). | 1 |
| FD-93 | C01 | What you look for in your next role | se#t-why, se#t-leader next, hire#t-intro next "So why are you looking right now?" | Shallow | No answer for "what are you looking for in your next role?" or "your ideal job and setup", and nothing on the chain of "why" questions behind it. | 1 |
| FD-94 | C06 | Employer list: executed, motivated others, judged, failed, passionate | sel-12, se#sq-s3, sef-p05, p02, se#sq-s8, se#sq-s5, sup-b11 (off sheet) | Shallow | No solutions prompt on motivating others, and no answer to "what are you passionate about?". | 1 |

### Format rows

| Row | Cluster | Format, in a few words | Best site items | Score | What is absent | Weight |
|---|---|---|---|---|---|---|
| FD-35 | C35 | HackerRank: SQL, a REST task and code in 105 minutes; hidden tests | se#t-assessment, se#t-strategist (Palantir's printed timeline), sol-code, sol-sql | Shallow | Nothing on hidden test cases (write your own edge cases before you submit), on splitting the time over three problems, or on a problem that grows in three parts. | 1 |
| FD-39 | C34 | OpenAI take-home: semantic search, then a team talk | se#t-takehome, design#t-rag, design#t-defense, design-53 | Covered | | 1 |
| FD-51 | C35 | Scale AI: one hard algorithm test; the onsite rounds | se#t-loopfde, se#t-unfamiliar, se#t-assessment, se#t-algo, se#t-stories | Shallow | The format is described; there is no hard-level practice. | 1 |
| FD-55 | C35 | Ramp: parse JSON and calculate, two weeks | se#t-coding, py-11, sup-s08 (off sheet), se#t-takehome | Covered | | 1 |
| FD-70 | C34 | Salesforce take-home exam: code, a written question, theory | se#t-assessment, se#t-takehome | Shallow | No description of a take-home that mixes coding, a written communication question and theory multiple choice, or of how to prepare for it. | 1 |
| FD-75 | C34 | Sierra: a practical test; extend the take-home; debugging | se#t-takehome, sol-code, se#t-unfamiliar, design#t-defense | Covered | | 1 |
| FD-85 | C34 | Cognition: build or buy, a small build, present it | se#t-takehome, se#t-present next "Why not buy something?", design#w-buy, design#t-defense | Covered | | 1 |
| FD-87 | C34 | Glean: a take-home with a bonus part, then a review (near scope) | se#t-takehome, se#q-30, design#t-defense, design#t-rag | Shallow | No advice on optional bonus parts, or on deploying the hand-in so that it runs. se#q-30 says to stop near the stated time, which this report contradicts. | 1 |
| FD-90 | C35 | ElevenLabs: algorithm test, pair programming, culture talk | se#t-assessment, sol-code, se#t-stories | Covered | | 1 |

## Summary by cluster

Every weight is 1, so weighted rows equal rows.

| Cluster | Rows | Weighted rows | Covered | Shallow | Missing | Near-scope rows in it |
|---|---|---|---|---|---|---|
| C01 Why this job, company, FDE | 10 | 10 | 6 | 4 | 0 | |
| C02 About you, background, fit | 4 | 4 | 2 | 2 | 0 | |
| C03 Presenting past work | 3 | 3 | 3 | 0 | 0 | |
| C04 Behavioral: a customer | 3 | 3 | 1 | 2 | 0 | FD-44 (Shallow) |
| C06 Behavioral: failure | 2 | 2 | 0 | 2 | 0 | |
| C07 Behavioral: ownership | 1 | 1 | 1 | 0 | 0 | |
| C08 Behavioral: ambiguity | 1 | 1 | 1 | 0 | 0 | |
| C09 Learning fast or live | 4 | 4 | 1 | 3 | 0 | |
| C10 Discovery | 1 | 1 | 1 | 0 | 0 | |
| C11 Mock demo and pitch | 1 | 1 | 1 | 0 | 0 | |
| C12 Objections | 1 | 1 | 0 | 1 | 0 | FD-86 (Shallow) |
| C14 Explain simply | 2 | 2 | 2 | 0 | 0 | |
| C19 Cloud basics | 1 | 1 | 0 | 1 | 0 | |
| C23 Data modeling and pipelines | 1 | 1 | 1 | 0 | 0 | FD-50 (Covered) |
| C24 System or solution design | 2 | 2 | 2 | 0 | 0 | |
| C25 AI, LLMs, RAG, evals | 7 | 7 | 3 | 1 | 3 | |
| C26 AI agents | 4 | 4 | 4 | 0 | 0 | |
| C27 ML depth | 1 | 1 | 0 | 0 | 1 | |
| C28 Practical coding | 9 | 9 | 3 | 6 | 0 | |
| C29 Algorithm coding | 3 | 3 | 1 | 2 | 0 | |
| C30 Code you did not write | 5 | 5 | 2 | 3 | 0 | |
| C31 Decomposing a vague problem | 10 | 10 | 6 | 4 | 0 | |
| C35 Online test | 1 | 1 | 1 | 0 | 0 | |
| C37 Project delivery | 1 | 1 | 1 | 0 | 0 | FD-49 (Covered) |
| C38 The employer's product | 3 | 3 | 2 | 1 | 0 | FD-45 (Shallow) |
| C43 Values and culture | 4 | 4 | 0 | 2 | 2 | FD-88 (Shallow) |
| **Total** | **85** | **85** | **45** | **34** | **6** | 6 rows: Covered 2, Shallow 4 |

Format rows, kept apart:

| Cluster | Format rows | Covered | Shallow | Missing | Near scope |
|---|---|---|---|---|---|
| C34 Take-home or build | 5 (FD-39, FD-70, FD-75, FD-85, FD-87) | 3 | 2 | 0 | FD-87 (Shallow) |
| C35 Online test | 4 (FD-35, FD-51, FD-55, FD-90) | 2 | 2 | 0 | |

No counted row has C05, C13, C15 to C18, C20 to C22, C32, C33, C36, C39 to C42, C44 or C45 as its main cluster. SQL and APIs still appear inside FD-26, FD-35, FD-38 and FD-64.

## Gaps, ranked by the weighted rows they fix

A row counts for a gap only if that gap alone would make it Covered. Ties are broken by the rows inside scope, then by the number of reports linked in those rows. Format rows are named but not counted. Each fix below prefers a `next` follow-up or a deeper existing item over a new topic, as AGENTS.md asks. Every new topic, question, exercise or prompt needs a subject; after a change run `node tools/subject-picks.js`, then `node check-data.js`. The suggested prompts are new ones on the same theme, not the reported prompts.

| Rank | Gap | Rows fixed | Of them near scope | Reports linked |
|---|---|---|---|---|
| 1 | Decomposition that ends in tables and code, and three new shapes | FD-17, FD-20, FD-21, FD-77 | 0 | 9 |
| 2 | Questions about what you want: a problem, impact, what you would build, your next role | FD-8, FD-9, FD-10, FD-93 | 0 | 9 |
| 3 | Coding shapes: a rule simulation, a few classes, a small service | FD-31, FD-34, FD-52, FD-84 | 0 | 7 |
| 4 | How a language model works: transformer, KV cache, serving | FD-48, FD-59, FD-60, FD-61 | 0 | 6 |
| 5 | Mission and values: government work, the employer's contested work, AI safety | FD-3, FD-4, FD-92, FD-88 | 1 | 8 |
| 6 | Code you did not write: async review, refactoring, adding a feature | FD-30, FD-56, FD-57 | 0 | 8 |
| 7 | Learning round practice | FD-26, FD-27, FD-28 | 0 | 7 |
| 8 | Customer-side follow-ups | FD-79, FD-44, FD-86 | 2 | 3 |
| 9 | Why FDE and not a software engineer job; why us | FD-1, FD-2 | 0 | 12 |
| 10 | Algorithm practice at medium and hard level | FD-33, FD-91 (and format rows FD-51, part of FD-35) | 0 | 3 |
| 11 | Front end: show API data in a page; React state | FD-65, FD-81 | 0 | 3 |
| 12 | People prompts: motivating others, passion, a trait you dislike | FD-13, FD-94 | 0 | 2 |
| 13 | A live deploy with Docker and Helm | FD-63 | 0 | 1 |
| 14 | Reading a research paper | FD-53 | 0 | 1 |
| 15 | The employer's history; still coding; keeping up | FD-45 | 1 | 4 |
| 16 | Take-home and test formats | format rows FD-35, FD-70, FD-87 | (FD-87) | |

Together gaps 1 to 15 fix all 40 Shallow and Missing counted rows. Gap 9 is small (two `next` items) and covers FD-2, the question with the most linked reports in the bank (8), so it may be worth doing first despite its rank.

### 1. Decomposition that ends in tables and code, and three new shapes

- **Add:** three `next` items on se#t-decomp ("Now write the function that does it.", "Which tables would you ask for?", "How would you find out whether the new feature works?"); a worked example in its `deep` list that ends in a table layout and a short function; four exercises next to sef-d01 (subject `vague`).
- **Where:** `site/data/interview/se-topics-2.js` (se#t-decomp); `site/data/scen/solution-rounds.js` (next to sef-d01).
- **Prompts:** a school district with 40 schools must match substitute teachers to the open classes each morning by subject and distance: break it down, then write the matching function (staff system plus code). A grocery delivery app now suggests one recipe with each order: did it work, and which tables do you need? (feature test). Plan a research station for 12 people through one Antarctic winter (no customer, hard limits). A bike-sharing company wants to open in a city abroad: what do you do first? (market launch).
- **Depth:** each answer reaches tables with keys and "one row is one what"; a function of 10 to 20 lines that runs, with its cost (group (b) postings want production-level code and working SQL); for the feature test, a holdout or A/B split, one main number and one guardrail chosen before the start, how long it runs, and what the company does for each outcome; for the no-customer case, a goal you choose and say out loud, needs by urgency, hard limits and phases; for the launch, the first city, supply and demand, local rules, prices and the number that says it worked.
- **Fixes:** FD-17, FD-20, FD-21, FD-77.

### 2. Questions about what you want

- **Add:** `next` items on se#t-leader: "If you could work on any problem, which one would you pick?", "What does impact mean to you?", "What would you like to build one day?". On se#t-why: "What are you looking for in your next role? Describe your ideal setup.", with an answer that survives two rounds of "why?".
- **Where:** `site/data/interview/se-topics-1.js`.
- **Prompts:** "Which job would you turn down even at a higher salary, and why?"; "What should the people you worked for say about your work in five years?"
- **Depth:** 30 to 45 seconds each, one real example each, tied back to this job. The next-role answer names three must-haves (a share of customer work, code that runs in production, a field you care about), one thing you can do without, and how this job matches.
- **Fixes:** FD-8, FD-9, FD-10, FD-93.

### 3. Coding shapes: a rule simulation, a few classes, a small service

- **Add:** three exercises next to sef-s06 (subject `code-data`), and two `next` items on se#t-coding: "Which classes would you make, and why?" and "Now one rule changes. What do you touch?".
- **Where:** `site/data/scen/solution-rounds.js`; `site/data/interview/se-topics-2.js` (se#t-coding).
- **Prompts:** a dice game where each round every player rolls two dice, the highest total wins the round and a tie shares it: count each player's wins. A made-up tile game: score a hand by sets, runs and one color, then add a joker tile that can stand for any tile. A parking garage with `enter(plate, time)`, `leave(plate, time)` that returns the fee, and `revenue(day)`; then add monthly passes.
- **Depth:** a working version first, then the odd cases (ties, an empty hand, a car that leaves twice), then the cost. A class sketch in words: each class with its fields and methods, which object owns which rule, and why a function would or would not do. Tests for each rule.
- **Fixes:** FD-31, FD-34, FD-52, FD-84.

### 4. How a language model works: transformer, KV cache, serving

- **Add:** one new topic (nothing on the site explains this, so deepening is not possible), two `next` items on design#t-modelcost ("What is the KV cache?" and "Latency or requests per second: which do you give up?"), and three or four quiz questions with role `solutions`.
- **Where:** `site/data/interview/design-topics-3.js`, group `ai`, next to t-rag and t-modelcost; `site/data/q/llm.js`. Subject `aicost` or `rag` on the fde design round.
- **Depth:** a 60-second spoken answer: text becomes tokens, tokens become vectors, each layer lets every token weigh the tokens before it (attention) and mix in what matters, the last layer gives a probability for each possible next token, and generation repeats one token at a time. The KV cache keeps the keys and values of earlier tokens, so each new token computes only its own part; that makes generation faster and costs GPU memory that grows with the length of the context and with the number of requests at once. Serving: bigger batches raise requests per second, and each request waits longer; time to first token against tokens per second for each user; set a latency target, then raise the load until it breaks. With a hosted API the levers are the ones already in design#t-modelcost. Check every fact against primary sources before it goes on the site (the 2017 paper "Attention Is All You Need", and the documentation of a serving library such as vLLM).
- **Tag:** Less important in general, More important for Mistral, Databricks and other companies that build models.
- **Fixes:** FD-48, FD-59, FD-60, FD-61.

### 5. Mission and values: government work, the employer's contested work, AI safety

- **Add:** `next` items on se#t-why: "Why government-facing work, and why are you suited to it?" (pointing to hire#t-citizen for the clearance and citizenship limits), "Are you comfortable with all of the work we do?", "What are your views on AI safety and ethics?".
- **Where:** `site/data/interview/se-topics-1.js` (se#t-why).
- **Prompts:** "One of our customers is a police department. Would you work on that account?"; "Name one way AI could do harm in a product like ours, and what you would do about it."
- **Depth:** before the call, read what the employer does and for whom, including the customers people argue about; answer with where you stand and why, and never with a yes you do not mean. For government work: one real reason (public scale, hard rules), any past work with public bodies, comfort with procurement and security rules, and the eligibility limits said early, as hire#t-citizen advises. For AI safety: one risk you take seriously, one practice from your own work (evals, or saying no to an unsafe launch, as in nf-02), and what the employer's own published positions say.
- **Fixes:** FD-3, FD-4, FD-92, FD-88 (near scope).

### 6. Code you did not write: async review, refactoring, adding a feature

- **Add:** one exercise next to dai-code-s06: a messy async Python pull request of about 40 lines that calls a client library, to review in 20 minutes without AI. Plant a missing `await`, a blocking sleep inside async code, a new client on every call, a misspelled name, vague names, a swallowed error and a wrong library method. Two `next` items on se#t-unfamiliar: "The bug is fixed. Now add [a small feature] and print the result." and "What is async in Python, and when would you keep it sync?". One follow-up in psk-review: "Refactor this function without changing what it does."
- **Where:** `site/data/scen/code.js`; `site/data/interview/se-topics-2.js` (se#t-unfamiliar); `site/data/guide/posting-skills.js` (psk-review).
- **Depth:** comments ranked (correctness first, style marked as a nit), each with a reason and a fix, done at speed. A feature added with a test first, the smallest change, the output shown, and a second way named with the reason it lost. Async in plain words: one thread waits on many network calls at once; keep CPU work and simple scripts sync; never block inside async code. Refactoring in small steps, with the tests run after each one.
- **Fixes:** FD-30, FD-56, FD-57.

### 7. Learning round practice

- **Add:** one exercise: a one-page spec of a made-up query language and five business questions, answered on paper, with model answers and a hand check on six sample rows. Three `next` items on se#t-learning: "Now a new rule applies. What changes?", "What does your solution cost, and how would you improve it?", "Can you write it without changing a list in a loop?" (functional style). Link the learning round from the fde sheet.
- **Where:** `site/data/scen/solution-rounds.js`; `site/data/interview/se-topics-2.js` (se#t-learning); `site/data/paths.js` (fde sheet).
- **Depth:** translate from the SQL you know; trace every query by hand on a tiny table, because the round may not let you run anything; repeat a new rule back, find the steps it touches, and change only those; name the cost and one improvement.
- **Fixes:** FD-26, FD-27, FD-28.

### 8. Customer-side follow-ups

- **Add:** a `next` on se#t-stories: "How would you make a decision on a client's behalf, and which factors would you weigh?". A `next` on se#t-leader: "Are you used to working with C-suite executives?". A new behavioral prompt with role `solutions`: "Tell me about a time someone gave you a strong reason not to go ahead. What did you do?", with a look list built from the four steps in se#t-objections.
- **Where:** `site/data/interview/se-topics-1.js`; `site/data/behavioral.js`.
- **Depth:** for a client decision: what they would want, whether it can be undone, cost and risk, deciding alone only inside limits agreed before, telling them the same day and writing it down. For executives: the honest share, the closest example, and what changes (start with the decision, its cost and risk; one page). For the objection story: the reason they gave, the question you asked, the proof, and how it ended.
- **Fixes:** FD-79, FD-44 (near scope), FD-86 (near scope).

### 9. Why FDE and not a software engineer job; why us

- **Add:** a `next` on se#t-loopfde: "Why forward deployed and not a regular software engineer job? Do you know the difference?". A `next` on se#t-why: "What do you believe in? Why us rather than a conventional software company?".
- **Where:** `site/data/interview/se-topics-1.js`.
- **Depth:** contrast a product engineer (one product for many users, a roadmap, deep in one codebase) with an FDE (one customer's problem inside their data and systems, short cycles, unclear requests, often travel, judged by use); say what you give up, and two skills you bring, each with proof. For "why us": one belief tied to the employer's own statement of its mission, with an example from your work; read its pages about its mission and its customers, not only the product.
- **Fixes:** FD-1, FD-2.

### 10. Algorithm practice at medium and hard level

- **Add:** four small programs (subject `code-puzzle`): a warehouse floor map where a robot must reach the packing table, and in how few steps (grid search); the 10 busiest bike stations each hour as counts stream in (a heap); parcels for a van with a weight limit, chosen for the most value (dynamic programming); one two-pointer or interval task. One hard case walked through in the `deep` list of se#t-algo. A new why text and tag for se#t-algo (see Tag evidence).
- **Where:** `site/data/scen/solution-rounds.js`; `site/data/interview/se-topics-2.js` (se#t-algo).
- **Depth:** medium problems written from scratch in 25 to 30 minutes, with the time and memory cost said out loud; one hard grid case seen once, because a Palantir screen had one.
- **Fixes:** FD-33, FD-91; helps the format rows FD-51 and FD-35.

### 11. Front end: show API data in a page; React state

- **Add:** a follow-up in the JavaScript, TypeScript and React part of psk-langs: "Is a React state update applied at once?". One exercise: fetch a list from an API and show it in a page with loading, error and empty states, then add a search box. A `next` on se#t-coding: "Now show the result to the user in a small page."
- **Where:** `site/data/guide/posting-skills.js` (psk-langs); `site/data/scen/solution-rounds.js` or a file in `labs/`; `site/data/interview/se-topics-2.js` (se#t-coding).
- **Depth:** read and write a small component with state and a fetch; know that a state update schedules a new render and that the variable keeps its old value until then. Check the wording against React's own documentation.
- **Fixes:** FD-65, FD-81.

### 12. People prompts: motivating others, passion, a trait you dislike

- **Add:** the role `solutions` on sup-b11 ("somebody who got better at their work because of you") and cc-03 ("a teammate whose working style or background was very different"), with a tip for the variant "Which trait in others do you dislike most?". A `next` on se#t-leader: "What are you passionate about?". A `next` on se#t-recruiter: "What decisions brought you to where you are today?".
- **Where:** `site/data/behavioral.js`; `site/data/interview/se-topics-1.js`.
- **Depth:** the prompts keep their look and avoid lists. Short answers of about 30 seconds: for passion, one thing, proof that you spend time on it, and its link to the job; for decisions, two or three choices, each with its reason and what it taught you.
- **Fixes:** FD-13, FD-94.

### 13. A live deploy with Docker and Helm

- **Add:** links from the fde sheet to devops#t-image, devops#t-pods and devops#t-helm (the design round's `design-cloud` subject, or the trial round). A `next` on design#t-production: "You will deploy two small apps live with Docker and Helm. What do you set up before?".
- **Where:** `site/data/paths.js` (fde sheet) or `site/data/subjects.js`; `site/data/interview/design-topics-4.js` (design#t-production).
- **Depth:** a checklist: the tools installed and tried the day before (Docker, a local cluster, the kubectl context, Helm, the employer's own command-line tool signed in), then build, tag, push, `helm upgrade --install`, check the Pods, read the logs, roll back. Group (b) postings name Docker, CI/CD and basic Kubernetes, and two of them prefer Helm.
- **Fixes:** FD-63.

### 14. Reading a research paper

- **Add:** a `next` on se#t-learning: "Here is a paper. You have 20 minutes, then we ask questions."
- **Where:** `site/data/interview/se-topics-2.js`.
- **Depth:** the abstract and the conclusion first, then the main figure and the results table; the problem, what is new, the baseline, how it was measured, the limits; one question you would ask the authors, and one thing you would test first.
- **Fixes:** FD-53.

### 15. The employer's history; still coding; keeping up (near scope)

- **Add:** `next` items on se#t-why: "Do you know how we started and what sets us apart?" and "Do you still code?". Add `solutions` to support#t-g-how, or copy its follow-up "What have you learned in the last month?".
- **Where:** `site/data/interview/se-topics-1.js`; the support guide topic t-g-how.
- **Depth:** two sentences of the founding story from the employer's own pages and one difference you can explain; an honest share of coding with the last thing you built; one habit for keeping up, and one recent thing you learned.
- **Fixes:** FD-45 (near scope).

### 16. Take-home and test formats (format rows only)

- **Add:** a `next` on se#t-takehome: "There is an optional bonus part. Do you do it?" (ask who reviews and what a strong hand-in looks like; when time allows, do the bonus and deploy it so that it runs; say what you skipped), and a matching note on se#q-30. In se#t-assessment: a row for take-home exams that mix coding, a written communication question and theory multiple choice; a check on hidden test cases; a line on tests with three problems (decide the time for each before you start).
- **Where:** `site/data/interview/se-topics-2.js`; `site/data/interview/se-practice.js` (se#q-30).
- **Fixes:** format rows FD-70, FD-87 (near scope), and FD-35 together with gap 10.

## Tag evidence

The owner's rule applies throughout: a lack of reports is not evidence that a topic is untested. No row in "Evidence of what is not tested" argues for lowering an item tagged More important. The rows there (Databricks and Sierra without algorithm rounds, Vultr's "no puzzles", OpenAI's light algorithms, Anthropic's and Mistral's rules against AI help) touch only items that are already Less important or Can skip. What the bank shows instead is a set of frequent clusters whose items are tagged low.

| Site item and its tag now | Evidence in fde_strategist.md | Suggestion |
|---|---|---|
| se#t-algo, Less important; subject `code-puzzle`, Can skip on the solutions sheet's code round and Less important on the fde code round; lc-19, lc-20, lc-21 (solutions=less) | The "not tested" section: Palantir's reports without LeetCode are contradicted by a hard grid problem in a 30-minute screen (Mar 2026), "medium-hard" problems (Apr 2025) and "medium to hard" on HackerRank (Nov 2024), and the bank concludes that algorithms cannot be skipped for Palantir. Scale AI's online test was hard, at the software engineer bar. Counted rows with algorithm work: FD-33, FD-38, FD-40, FD-91; format rows FD-35, FD-51, FD-90. That is 5 of the bank's 15 employers (Palantir, OpenAI, Decagon, Scale AI, ElevenLabs). The topic's why text counts 4 of 14 reports. | Keep Less important as the default, but name Palantir, Scale AI, ElevenLabs and Decagon as More important in the why text, and consider More important for `code-puzzle` on the fde code round. The Databricks, Sierra and Vultr reports do not justify Can skip elsewhere. |
| se#t-learning, Less important ("For Palantir, treat it as More important"); it sits in subject `explain`, Less important on the fde case round; the fde sheet has no learning round | FD-26 (4 linked reports), FD-27, FD-28: 7 links, all Palantir. The "not tested" section quotes "You can't really prepare for the learning round" (Sep 2026) next to a candidate who failed for SQL written without running it (Nov 2025). | Put the learning round on the fde sheet, or list se#t-learning in the code round as More important for Palantir. "Can't prepare" is a claim, not evidence that the round is untested. |
| Subject `sql` on the fde code round, Less important (its why: More important for Palantir) | The Nov 2025 SQL failure; FD-35 (an online test with one SQL problem); FD-38 (a SQL question); `jd_depth.md`: working-level SQL in 3 of 6 group (b) postings. | More important on the fde code round. |
| se#t-aicoding, Less important (its why counts 3 of 76 reports) | FD-40 (OpenAI's AI-enabled screen), FD-62 (Mistral's vibe coding, 4 links), FD-63, FD-72 and FD-76 (Sierra), FD-81 (Stripe, judged on catching the model). The "not tested" section adds that Mistral's code review and Anthropic's live rounds forbid AI, so the rules differ by round. | More important. The rules table matters more, not less, when rounds differ. psk-aicode is already More important. |
| dai-code-s06 and dai-code-s03, solutions=less; psk-review "How you review a pull request", Less important | FD-56 (Mistral's Python code review, 4 links), FD-57, FD-76 (Sierra). | solutions=more for dai-code-s06, and More important for the review part of psk-review on the fde sheet. |
| se#t-change, Can skip (its why: 3 of 76 reports) | FD-27 (constraints added after each answer), FD-22 (fold in feedback as you go), FD-52 (a wild card added), FD-84 (an extra part added), format row FD-75 (extend the take-home). | At least Less important. The same skill is in dec-06, which is More important. |
| psk-frameworks, all three parts Can skip | FD-67: Salesforce FDE candidates got questions about LangChain (a Glassdoor snippet, undated). | Less important for "When to use a framework, and when a plain loop". |
| design#t-modelcost, Less important; subject `aicost`, Less important on the fde design round | FD-60 and FD-61 (Mistral), FD-66 (Salesforce, answered by this topic's `next` items). | More important for companies that build or serve models. |
| sel-12, solutions=less | FD-36 (behavioral questions inside every technical round at Palantir), FD-94 (Palantir's own page). | More important. |
| hire#t-illegal, Less important, holds the only sample sentence about travel | FD-15 (Palantir screens ask about travel, together with "why FDE"). | Put a travel answer in se#t-recruiter, which is More important, rather than re-tag hire#t-illegal. |
| se#t-fit, Can skip (its why: one Stripe source) | FD-49 (Databricks, near scope): planning, staffing, effort and deliverables. | A second source, though near scope; Less important would fit. |
| psk-langs "JavaScript, TypeScript and React", Less important; web#t-code-js, Less important (support); subject `browser`, Less important on the fde code round | FD-65 (Mistral, 2 links), FD-81 (Stripe's UI task); `jd_depth.md` names React for one group (b) posting. | Keep Less important, but add the build-level material of gap 11. |
| No transformer item exists | The "not tested" section says one Mistral quiz (Jul 2025) had no questions on LLM architecture, and itself calls this unreliable, because other Mistral reports did get transformer questions (FD-59); Databricks asked too (FD-48). | Add it (gap 4); the Mistral report is no reason to leave it out. |

## Site state and limits

- The site changed while this pass ran. The inventory was taken at fingerprint 9d1d2a7418b749d5. This pass began at 20d468e0ea0c58c4 (320 files) and ended at a8acebfce34e91f0 (330 files). Two sources appeared or changed during scoring and were read: `site/data/guide/posting-skills.js` (the `psk-` sections, dated 2026-12-23) and the hire guide (`site/data/interview/hire-*.js`). They moved six scores: FD-67 from Missing to Covered (psk-frameworks), FD-76 and FD-89 from Shallow to Covered (psk-review, psk-aicode), FD-15 from Shallow to Covered (hire#t-illegal), FD-3 and FD-65 from Missing to Shallow (hire#t-citizen, psk-langs). Anything added after a8acebfce34e91f0 is not reflected.
- Scores rest on the site's text, wherever it is. Reach is flagged with "(off sheet)" but does not change a score. The new `psk-` sections and the hire guide may not yet be linked from the subjects on the fde sheet; check the subject pages before counting on them.
- Strict calls worth knowing: FD-92 is Shallow only because of its Gov follow-up, and FD-10 only because of its chain of follow-ups. FD-15 is Covered through one sample sentence in a Less important topic. FD-50 is Covered only through support, data-ai and bi-ae items.
- The facts in the suggested answers (React state updates, the KV cache, serving trade-offs) are short summaries for planning. Check each against a primary source before it goes on the site.

## After the fixes (2026-12-23)

This pass scored again the 44 rows that the tables above score Shallow or Missing: 40 counted rows, and the format rows FD-35, FD-51, FD-70 and FD-87. It used the same rules (`scoring_method.md`) and the site as it was on the afternoon of 2026-12-23, up to about 15:05 EST. Every item named below was opened in `site/data` and read. The editors' logs (`fixes_se1.md`, `fixes_se2.md`, `fixes_design.md` and `fixes_solguide.md`; `fixes_revops.md` names no FD row) served only as pointers. Rows that were Covered before were not checked again.

- Counts for these 44 rows. Before: Covered 0, Shallow 38, Missing 6. After: Covered 37, Shallow 7, Missing 0. The 40 counted rows went from 34 Shallow and 6 Missing to 33 Covered and 7 Shallow. All 4 format rows are now Covered.
- The whole file, 94 rows of weight 1: Covered 87, Shallow 7, Missing 0, against 50, 38 and 6 before.
- Two guides that the first pass did not have carry several of the new scores. Both belong to other roles, and the forward deployed sheet reaches them through its subjects: the applied AI engineer guide (`aieng#t-...`) through `ml` and `aicost` in the design round, and the SQL and Python rounds guide (`coding#t-...`) through `code-data`, `code-puzzle`, `code-read` and `ai-tools` in the coding round.
- The site changed during the pass: the coding guide's files were saved again at 14:59. The scratch loader's fingerprint of the 391 data files was 8fe7f6b42cdecc5c at the start and 179e5bbf75b64968 at the end. At the end, every item named below still existed and still held the passage that its score relies on.

| ID | Score | Site items now | Note |
|---|---|---|---|
| FD-1 | Covered | se#t-why next (what you care about, and why not a normal software company; what you know about us; how we started) and checks (the mission page, contested customers, one critic) | |
| FD-2 | Covered | se#t-loopfde more ("The question that comes back most") and next (the contrast with a product engineer, what you will miss, which skills); sel-15 | |
| FD-3 | Covered | se#t-why next ("This team works for government agencies"); hire#t-citizen for eligibility | One short frame, but it answers both why and fit, through any work with public bodies. |
| FD-4 | Covered | se#t-why next (customers that people argue about) and checks (their own statement and one critic) | |
| FD-8 | Covered | se#t-leader next (any problem you would pick; what you would like to build one day) | |
| FD-9 | Covered | se#t-leader next (when work counts as impact) | |
| FD-10 | Covered | se#t-manager next (were you ever really stuck); se#t-leader next (three years; what you would build one day); se#t-why next (three years) | |
| FD-13 | Shallow | se#t-recruiter next (the big choices in your career); all-b07; cc-03 (data-ai role only) | The decisions half is answered. Still no prompt for solutions on a trait you dislike in others, and how you work with people who show it. |
| FD-17 | Covered | se#t-decomp more (shapes), next (the matching function) and deep (a worked case with tables, a query and the matching key); sef-d07 | |
| FD-20 | Covered | se#t-decomp more (a problem with no customer, such as a base on Mars); sef-d09 | |
| FD-21 | Covered | se#t-decomp next (three causes, the tables, the query, a holdout with a guardrail); sef-d08; dec-15 to dec-19 | |
| FD-26 | Covered | se#t-learning checks (queries on paper) and next; sef-l01 | |
| FD-27 | Covered | se#t-learning next ("Now a new rule applies"); se#t-change next (one more rule, then another); sef-l01 question 4 | |
| FD-28 | Covered | se#t-learning checks (a new library each week) and next (cost, an improvement, functional style) | Functional style gets one sentence and no practice. |
| FD-30 | Covered | se#t-unfamiliar more and next (300 files in 40 minutes; add a feature and show the output); sef-s20; coding#t-debugrepo | |
| FD-31 | Covered | sef-s12; se#t-coding more (shapes that come back) | |
| FD-33 | Shallow | sef-s15 (Hard); coding#t-bfs; se#t-algo deep (a grid searched with a heap) | The 0/1 grid path is covered. Still no practice for rainwater trapped on a height map. |
| FD-34 | Shallow | se#t-coding next (which classes, and why); coding#t-classes; sef-s14 | "Code this object" is covered. Still nothing on drawing a class diagram: the classes, their fields and methods, and is-a or has-a links. |
| FD-35 | Covered | se#t-assessment table (timed code with hidden tests), checks (your own edge cases, a time split) and next (part two); oa#t-hackerrank | Format row. |
| FD-44 | Covered | se#t-leader next (senior executives) | Near scope. |
| FD-45 | Covered | se#t-why next (how we started); se#t-recruiter next (do you still code, how you keep up); se#t-integration next (how familiar are you with APIs) | Near scope. |
| FD-48 | Covered | aieng#t-b-transformer; design#t-llmwork; aieng#t-b-choose; design#t-agents | |
| FD-51 | Covered | se#t-algo why and next (a hard problem in 70 minutes); sef-s15; se#t-loopfde next (Scale AI); se#t-unfamiliar next (300 files) | Format row. |
| FD-52 | Covered | sef-s13; coding#t-aitasks (poker hands ranked by a key); se#t-coding next (classes; the joker) | |
| FD-53 | Shallow | se#t-learning next (a research paper) | One reading method in about 60 words. No practice paper with questions, and nothing on what such rounds ask, such as baselines and ablations. |
| FD-56 | Covered | sef-b06; se#t-unfamiliar why, more (async faults) and next (a review on a timer, without AI) | |
| FD-57 | Covered | se#t-unfamiliar next (what async is, and when to stay sync); coding#t-review (refactoring with tests first); sef-b06 | |
| FD-59 | Covered | aieng#t-b-transformer; design#t-llmwork; aieng#t-b-choose and design#t-rag for the fine-tuning and RAG questions | |
| FD-60 | Covered | design#t-llmwork table and next (the KV cache); aieng#t-b-kv; design-55; design#t-mlsystem for deploying ML systems | |
| FD-61 | Covered | design#t-llmwork more (what to measure) and next (latency against requests per second); design-54; aieng#t-d-cost | |
| FD-63 | Covered | design#t-kinds next (a live deploy with Docker and Helm) and deep; devops#t-helm; subjects docker and k8s, now on the forward deployed sheet's coding round | |
| FD-65 | Shallow | se#t-coding more (which language) and next (a small page); web#t-code-js; psk-langs | Still no React build, such as a chat page, and no answer on whether setState is synchronous. |
| FD-70 | Covered | se#t-takehome more (a take-home exam); se#t-assessment table (a take-home exam) | Format row. |
| FD-77 | Covered | sef-d10; se#t-decomp more (a launch in a new country) | The practice case is meal kits, without the two sides of a ride market. |
| FD-79 | Covered | se#t-stories next (deciding for a client who is away); sel-17; p05; se#t-upset | |
| FD-81 | Shallow | se#t-aicoding; se#t-coding next (a small page with loading, error and empty states); coding#t-airound; web#t-code-js | The AI side is covered. Still no front-end exercise: fetch from an API, show the data with loading, error and empty states, then extend it. |
| FD-84 | Covered | sef-s14; se#t-coding more (three APIs, then an extra part); coding#t-stages | |
| FD-86 | Covered | sef-p10; se#t-stories table (a strong reason not to go ahead); se#t-objections next | Near scope. |
| FD-87 | Covered | se#t-takehome more (optional parts and a running copy) and next (the bonus part; try it now); se#q-30 | Format row, near scope. |
| FD-88 | Shallow | se#t-why more (the Anthropic screen) and next (AI safety); all-b12 | Near scope. One short frame on safety. Nothing on ethics, such as bias, privacy and misuse, and no chain of questions for a screen that is mostly this. |
| FD-91 | Covered | se#t-algo checks and deep; sef-s17 (Medium); sef-s15 to sef-s19; coding#t-heap; coding#t-tree | |
| FD-92 | Covered | se#t-recruiter; hire#t-intro; se#t-why next (government agencies) | |
| FD-93 | Covered | se#t-why next (what you look for in your next role, then "Why that?" two or three times) | Work setup shows only through the must-haves. |
| FD-94 | Covered | sef-p14; se#sq-s10; se#sq-s11; se#t-leader next (your own time); sef-p05; sef-p06 | |

## After the second fixes (2026-12-23)

This pass scored again the 7 rows that the section above leaves Shallow: FD-13, FD-33, FD-34, FD-53, FD-65, FD-81 and FD-88. It used the same rules (`scoring_method.md`) and the site as it was from 15:40 to 15:43 EST. Every item named below was opened in `site/data` and read. The two logs of the second round (`fixes_round2_se.md` and `fixes_round2_design.md`) served only as pointers. No other row was checked again.

- Counts for these 7 rows. Before: Covered 0, Shallow 7, Missing 0. After: Covered 6, Shallow 1, Missing 0.
- The whole file, 94 rows of weight 1: Covered 93, Shallow 1, Missing 0. The 85 counted rows are 84 Covered and 1 Shallow, and all 9 format rows are Covered.
- The new exercises are in the subject picks: sef-s21 with the puzzle exercises, sef-s22 with the practical code exercises, and sef-l02 next to sef-l01. The scratch loader's fingerprint of the 391 data files was 984e4056dbf4916b at the start and 49146e69038f2637 at the end. The files saved in between (`media.js`, `guide/data-ai.js`, `t/aiml.js`) hold none of the items below, and at the end every item below still held the passage that its score relies on.

| ID | Score | Site items now | Note |
|---|---|---|---|
| FD-13 | Covered | sef-p15 (a habit in a coworker that you find hard, with the follow-up "Do you ever have that habit yourself?"); se#t-recruiter next (the big choices in your career) | |
| FD-33 | Covered | sef-s21 (Hard: the slow way, then two pointers; its explanation gives the grid version with a heap of border squares); sef-s15; coding#t-bfs | The height matrix version is described in two sentences, without its own code. |
| FD-34 | Covered | se#t-coding next (draw the class diagram first; is-a or has-a; why composition is the safer default); coding#t-classes; sef-s14 | |
| FD-53 | Covered | se#t-learning more ("A research paper round") and next (the claim, the baseline, the ablation, the weak spots, a test on the customer's own cases); sef-l02 | |
| FD-65 | Shallow | se#t-coding more ("Front-end tasks") and next ("Is setState synchronous?"); sef-s22; web#t-code-js | The setState question is answered. Still no React build practice, such as a chat page with components, useState and useEffect: sef-s22 is plain JavaScript. |
| FD-81 | Covered | sef-s22 (data from an API with loading, error and empty states, then a filter); se#t-coding more ("Front-end tasks") and next (a small page); se#t-aicoding; coding#t-airound | |
| FD-88 | Covered | design#t-guardrails why, next (unfair results, data in prompts and logs, misuse, a harmful request) and deep (the NIST frame, bias in numbers, where the prompt goes); se#t-why more and next (AI safety); all-b12 | Near scope. |
