# Fact check and missing topics: AI, design, project management, business (2026-12-24)

This report covers four areas of the study site: `ai`, `design`, `pm` and `biz`. The jobs are AI engineer, machine learning engineer, solutions engineer, project or program manager, and business analyst. Part 1 lists wrong facts, Part 2 missing topics. The texts were read at commit `940b54b0`. Quotes and line numbers were checked again by script at `65d2a3ba`. Paths start at `site/data/`. Another report, on how the site is organized, also has the number 65.

## Result

- **Status, 2026-12-24: all 24 points are corrected** on the site and in the research notes behind it. No answer key changed. "Now" and the line numbers below show the texts from before.
- **They stood in more places than this report first said.** Also corrected are:
  - Point 5: `t/llm.js:253`, and the example of the word `bedrock-knowledge-bases`. `RetrieveAndGenerate` [works only](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrieveAndGenerate.html) with a customer-managed knowledge base.
  - Point 7: `guide/gaps-health-risk.js:6123` and `:6287`, and the word `roc-aoc`.
  - Point 8: a practice answer about Clay in `interview/revops-practice.js:104`.
  - Point 11: a trap in `guide/analyst.js:158` and three sentences in the words `interchange` and `reg-ii`.
  - Point 15: four sentences that rested on the wording of the list of 2025 (`interview/aieng-topics-2.js:99` and `:143`, `interview/aieng-topics-4.js:248`, `interview/aieng-review.js:19`).
- **Status of Part 2, the same day:** the machine learning engineer is a job of its own, with a plan and an answer for gaps 1, 2, 3, 5, 6, 7 and 8. `research/78-machine-learning-engineer-2026-12-24.md` says what was done. From the list "Useful", numbers 12, 13, 14 and 15 are done, and 11 in short.
- **The rest of Part 2, later that day:**
  - Gap 4 is the new question `analytics#ba-reqs`, "Functional and non-functional requirements", in the topic Agile. The word has the analyst role too.
  - Useful, as follow-up questions: 9 in `analytics#ba-process`; 10 in `pm-delivery`, with the ART Sync, and one line in `analytics#ba-scrum`; 16 in `se#partner` (kinds of partners, selling together); 17 in `se#value`; 18 in `design#cache`; 20 in `aieng#a-graph`; 21 in `aieng#a-frame`. Number 19 is the new word `reference-architecture`.
  - One sentence each: mixture of experts and reward hacking in `aieng#b-lab`, pre-LN in `aieng#b-transformer`, ONNX in `aieng#d-serve`, trajectory in `aieng#e-agent`, OKR in the word KPI, the report for a steering group in `pm-stakeholders`, and the registration with an MCP server in `chg-agents`.
  - From "Optional": quiz `cr-02` has its numbers, `aieng#d-store` says that both kinds of compaction can keep the last turns, and three old counts say "in our first count".
  - Two gaps that the reports named and this list did not: a sprint that starts to slip, with velocity and the burndown chart (`pm-delivery`), and a customer who needs SaaS while you sell IaaS (`se#sales`).
  - The question bank has eight of the reports that are linked below: Coforge, Epsilon, Booz Allen Hamilton and Morgan Stanley (BI-161 to BI-176), Palo Alto Networks and Fortinet (SE-70 to SE-77), Deloitte and Macquarie (PM79 and PM80 in `dc-buying-program.json`).
  - Left out, because a plan without a date would get one set longer, and the owner doesn't want that: the link of row TAM-44 (support), and one question of the Epsilon report, what the candidate knew about the company (business operations).
  - The new texts were compared with their sources a second time on the same day, and what that found is corrected.
  - Still open: four points under "Not confirmed".
- **The facts hold up well.** 1,385 checks were made, against official pages, papers, laws or by calculation. 24 points need a change: 9 medium, 15 low, none high. Ten of them were right once and are outdated now.
- **No quiz question has a wrong answer key.** All 589 were read. One can't be answered on its own.
- **The arithmetic in the design answers is right.** I recomputed all estimates myself. The only two calculation errors are in two writing tasks, one for project managers and one for analysts.
- **The biggest gap was a whole job.** The machine learning engineer had no plan, only a line in the plan of the AI engineer. Seven of the eight must-have topics belong to this job.
- **The eighth is for business analysts:** what a requirement is, functional against non-functional.
- **No must-have topic is missing** for AI engineers, solutions engineers, and project or program managers. Only an AI engineer at a company that trains models also needs gap 6.

## Part 1: facts to correct

How serious an error is in an interview:

- **High:** an interviewer would mark the answer as wrong. None was found.
- **Medium:** an interviewer who knows the subject would correct you.
- **Low:** hardly anybody would notice.

### Medium

**1. The agent loop stops with a current Claude model** (`interview/aieng-topics-1.js:310`, question `aieng#a-loop`)

- **Now:** `return reply[0]['text'], messages`
- **Correct:** `return ''.join(b['text'] for b in reply if b['type'] == 'text'), messages`
- **Checked:** run. A reply that starts with a thinking block gives `KeyError: 'text'`. The new line works with and without such a block. The loop sends the whole reply back unchanged, and that part is right. Source: [Claude, migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide): select blocks "by their type, not their position".
- **Serious:** medium. The example itself runs, because its model is a fake one. In a take-home with a real model, the same code stops at the last step.

**2. SageMaker takes 25 MB, not 6 MB** (`guide/support-chains-data.js:505`, `:537`, `:540`, topic `sup-ch-ml`; `q/chains-data.js:227`, `:249`)

- **Now, line 505:** "Real-time calls have limits: a 6 MB body and 60 seconds to answer. For more, use Asynchronous Inference."
- **Now, line 537:** "A ValidationError, 400, means the request was wrong, for example a body over 6 MB."
- **Now, line 540:** "Those are the limits of real-time inference: the request body may be at most 6 MB, and the container must answer within 60 seconds."
- **Now, quiz `chdata-10` and `chdata-11`:** "Raise the InvokeEndpoint body limit above 6 MB" and "The request body was over 6 MB"
- **Correct:** 25 MB in all five places. The 60 seconds stay. The answer keys stay right.
- **Source:** [AWS, inference options](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html): real-time 25 MB and 60 seconds, serverless 4 MB and 60 seconds, asynchronous 1 GB and an hour.
- **Serious:** medium in an AWS interview. The site contradicts itself: quiz `xai-17` (`q/exam-ai.js:409`) says 25 MB.

**3. A trigger that fires is not yet an issue** (`guide/pm.js:2031`, topic `pm-risk`; `t/risk.js:98`, word `risk-trigger`)

- **Now, the answer:** "When the trigger fires, the owner carries out the planned response and the item moves to the issue log."
- **Now, the word:** "Answer: the owner executes the planned response and the item moves to the issue log."
- **Correct, both:** "When the trigger fires, the owner carries out the planned response. The item moves to the issue log only when the event has happened, or is certain to happen."
- **Source:** [US Department of Defense, risk, issue and opportunity guide](https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf): an issue is an event "that has occurred (such as a realized risk) or is certain to occur".
- **Serious:** medium. A question from 2026 asks for exactly this difference (row IMP-P28). The site has it right in `guide/pm.js:1977` and `:2063`, in `t/risk.js:44` and in the new chart, so it contradicts itself.

**4. Task `ana-w01` names the wrong main cause** (`scen/write.js:476`, label in `:452`)

- **Now:** "The likely driver is a shift toward borrowers with high debt payments."
- **Now, the label:** "Names the likely driver (higher DTI share)"
- **Calculated** from the numbers of the task: the other 2025 loans are at 0.81 / (0.82 + 3 x 0.18) = 0.60%. That is already above the whole 2024 group with 0.55%. The shift explains only about a quarter to a third of the rise.
- **Correct, from the second paragraph on:** "A shift toward borrowers with high debt payments explains part of it, about a quarter to a third. Loans with a debt-to-income ratio above 45% are 18% of the 2025 group, up from 11%, and they go late about three times as often as the rest. But even the other 2025 loans are at about 0.60%, above all of 2024, so something else got worse too. I don't know yet what. / This is early: the 2025 loans are only 12 months old. / Next step: I will look at what changed in the other loans, such as credit scores, and report back next week." With the first paragraph, that is 139 words, inside the limit of 170.
- **Correct, the label:** "Names the higher DTI share as part of the cause"
- **Serious:** medium for a credit or business analyst. The text does say that other factors may play a part, but the task's own numbers show that they weigh more.

**5. Bedrock has two kinds of knowledge bases** (`t/aiml.js:1651` and `:1652`, word `bedrock-knowledge-bases`; `:1375`, word `vector-database`)

- **Now, line 1651:** "A managed Amazon Bedrock feature that builds RAG for you: it chunks your documents, embeds them, stores the vectors and retrieves relevant passages at query time."
- **Now, line 1652:** "Data sources include S3 and other connectors; after documents change, you sync the data source."
- **Now, line 1375:** "As of December 2026, Amazon Bedrock Knowledge Bases can use Amazon OpenSearch Serverless, Amazon S3 Vectors, Aurora PostgreSQL and others as the vector store."
- **Correct, line 1651:** "An Amazon Bedrock feature for RAG, in two kinds. In a managed knowledge base, which AWS recommends, Bedrock runs everything from reading the sources to the vector store and the reranking. In a customer-managed one, you run the vector store yourself and have more choices, for example how to split the documents."
- **Correct, line 1652:** begin with "A customer-managed one reads from S3 or from your own source. The managed kind also has connectors, for example to SharePoint, Confluence and Google Drive, and can check who may read a document. After documents change, you sync the data source."
- **Correct, line 1375:** "a customer-managed knowledge base in Amazon Bedrock can use" in place of "Amazon Bedrock Knowledge Bases can use".
- **Source:** [AWS, knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html), [comparison of the two](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html), [release notes, June 2026](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html).
- **Serious:** medium in an AWS interview, else low. The managed kind is nowhere on the site. Hierarchical and semantic splitting (`t/llm.js:253`) exist only in the customer-managed kind.

**6. Meta changed its click numbers too** (`guide/gaps-data-biz.js:6327`, topic `gdb-attrib`)

- **Now:** "The 1-day, 7-day and 28-day click windows, 1-day engaged view and 1-day view remain, so a 2025 report built on 7-day view numbers has no like-for-like number in 2026."
- **Correct:** "The 1-day, 7-day and 28-day click windows, 1-day engaged view and 1-day view remain. But in March 2026 Meta also narrowed what counts as a click. For website and in-store conversions, only link clicks do. Shares, saves and other clicks moved to engaged view, now called engage-through attribution. So neither the view numbers nor the click numbers of 2025 match 2026 like for like."
- **Source:** [Meta, March 3, 2026](https://business.meta.com/news/click-attribution/?locale=en_US).
- **Serious:** medium in a marketing analytics interview, else low.

**7. PCI: a QSA isn't the only one who can write the report** (`guide/gaps-health-risk.js:6133`, `:6149`, `:6280`, topic `ghr-pci-dss`; `t/gaps-health-risk.js:3137`, word `qsa`)

- **Now, line 6133:** "for Visa, a merchant with over 6 million Visa transactions a year, or a service provider with over 300,000, is Level 1 and needs a yearly ROC by a QSA."
- **Now, line 6149:** "**Is a QSA always needed?** No. Level 1 needs a QSA's ROC; others self-assess, though a brand or acquirer can ask for a QSA or an Internal Security Assessor (ISA, a Council-qualified employee)."
- **Now, line 6280:** "7.2 million is over 6 million: Level 1, so a QSA writes a ROC."
- **Now, the word:** "A Level 1 merchant's yearly ROC is written by a QSA."
- **Correct, line 6149:** "**Is a QSA always needed?** No. A Level 1 merchant needs a yearly ROC, usually from a QSA. Visa also accepts one from the merchant's own internal auditor, if an officer of the company signs it. A Level 1 service provider needs a QSA. Others self-assess, though a brand or acquirer can ask for more."
- **Correct, the other three:** "a yearly ROC, usually by a QSA", "so it needs a ROC, usually from a QSA", "is usually written by a QSA". The word "usually" is also missing in `guide/gaps-health-risk.js:6198` and `t/gaps-health-risk.js:3106`.
- **Source:** [Visa, security compliance](https://www.visa.co.uk/support/small-business/security-compliance.html): "or Internal Auditor if signed by officer of the company". The page that the site cites, for the Caribbean, names only the QSA.
- **Serious:** medium at a security assessor, else low. The key of quiz `ghr-80` stays right.

**8. Clay: "you pay only for a match" is true for one waterfall** (`t/salesops.js:1044`, word `data-credits`; `interview/revops-topics-1.js:337`, question `revops#enrich`; `q/salesops.js:1470`, quiz `so-44`)

- **Now, the word:** "In a waterfall, you pay credits only for the provider that finds a match."
- **Now, the answer:** "You pay credits only for the provider that finds a match, and a validation step costs credits too."
- **Now, the quiz:** "you pay credits only for the provider that finds a match."
- **Correct, word and answer:** "In the Work Email waterfall, you pay credits only for the provider that finds a match. Many other actions charge even when they find nothing." In the answer, keep the validation step. In the quiz, begin the explanation with "This waterfall asks". Its key stays right.
- **Source:** [Clay, credit refunds](https://university.clay.com/docs/credit-refunds): "Many actions charge whether or not the provider finds a match". [Work Email waterfall](https://university.clay.com/docs/work-email-waterfall).
- **Serious:** medium for a job that builds with Clay, else low.

**9. Salesforce: "Use Any API Client" no longer opens apps** (`guide/gaps-data-biz.js:2239`, topic `gdb-crm`)

- **Now:** "So do users with the Approve Uninstalled Connected Apps or Use Any API Client permission."
- **Correct:** "Users with the permission Approve Uninstalled Connected Apps keep it too, but Salesforce wants only trusted admins and developers to have that permission. Since December 2025, Use Any API Client no longer helps."
- **Source:** [Salesforce, changes to connected apps](https://help.salesforce.com/s/articleView?id=005228838&language=en_US&type=1).
- **Serious:** medium in an interview for an admin or for sales operations, else low.

### Low

**10. Task `pm-w01`: two weeks late can't mean 11 days later** (`scen/write.js:215`, `:256`)

- **Now, the facts:** "Today the switchgear vendor confirmed a 2-week delay (delivery now 14 March). Switchgear is on the critical path, so energization moves from 1 April to about 12 April."
- **Now, the model text:** "the switchgear vendor confirmed today that delivery moves 2 weeks, to 14 March. Switchgear is on the critical path, so energization moves about 11 days."
- **Calculated:** on the critical path, 14 days late means 14 days later: April 15.
- **Correct:** write "an 11-day delay" in the facts and "delivery moves 11 days, to 14 March" in the model text. Then April 12, April 4 and the check of the task still fit.
- **Source:** [Microsoft, critical path](https://support.microsoft.com/en-us/office/show-the-critical-path-of-your-project-in-project-ad6e3b08-7748-4231-afc4-a2046207fd86). The site says the same in `guide/pm.js:1018`.
- **Serious:** low, medium for a scheduler.

**11. The Fed did ask for a new hearing on the debit fee cap** (`guide/analyst.js:163`; `q/payments.js:265`, quiz `pay-08`; `interview/industry-fin.js:328`)

- **Now, the answer:** "If nobody asked for a rehearing, the mandate was due about December 17, 2026. No report of a rehearing petition or of the mandate was found (checked 2026-12-23)."
- **Now, the quiz:** "That takes effect when the court's mandate issues, due about December 17, 2026 if nobody asked for a rehearing (no report of it by 2026-12-23)."
- **Now, the industry answer:** "No change was found after the Eighth Circuit decision of October 26, 2026 on Regulation II, the debit fee cap"
- **Correct:** "On December 10, 2026, the Federal Reserve asked the full court to hear the case again. The ruling takes effect only after the court has decided on that, so the cap of 21 cents still applies for now."
- **Source:** [law firm report, December 24, 2026](https://www.consumerfinancemonitor.com/2026/12/24/federal-reserve-seeks-en-banc-rehearing-of-eighth-circuit-decision-invalidating-debit-card-interchange-fee-cap/); [when the ruling takes effect](https://www.venable.com/insights/publications/2026/11/eighth-circuit-vacates-federal-reserves-debit-card). The answer key stays right.
- **Serious:** low, medium at a card network. The site marks the topic "Can skip".

**12. Ollama's context depends on the graphics card** (`interview/aieng-topics-7.js:274` and `:280`, question `aieng#d-own`)

- **Now:** "Ollama starts with a context of 4,096 tokens unless you change it."
- **Correct:** "Ollama picks the context by the memory of the graphics card: about 4,000 tokens below 24 GB, 32,000 from there, and 256,000 from 48 GB." In line 274, "A short context by default" becomes "On a small card, a short context by default".
- **Source:** [Ollama, context length](https://docs.ollama.com/context-length) and [its code](https://github.com/ollama/ollama/blob/main/server/routes.go). Ollama's own FAQ still has the old number.
- **Serious:** low.

**13. Azure AI Search is called Foundry IQ since November 2026** (`scen/design.js:166`; `interview/design-topics-3.js:474`; `t/aiml.js:1469`; `q/llm.js:123`, `:157`, `:226`, `:236`, `:270`, `:865`; `t/llm.js:218`, `:269`, `:302`, `:339`, `:371`, `:405`, `:1251`, `:1288`, `:1321`)

- **Now:** only the old name.
- **Correct:** "Foundry IQ (Azure AI Search until November 2026)" the first time it appears in a text. One sentence in the word `hybrid-search` can explain it: "The service is the same."
- **Source:** [Microsoft, what's new](https://learn.microsoft.com/en-us/azure/search/whats-new): "The service, its features, and its capabilities are unchanged." The site has the new name in `guide/changes.js:2755`.
- **Serious:** low, medium for an Azure job.

**14. BM25 and hybrid search are not Azure features** (`t/llm.js:269`, word `bm25`; `:302`, word `hybrid-search`)

- **Now, line 269:** "The ranking algorithm Azure AI Search uses for full-text (keyword) queries."
- **Now, line 302:** "One Azure AI Search request that runs a full-text query and one or more vector queries in parallel and merges them."
- **Correct, line 269:** "The usual formula for ranking the results of a keyword search. Lucene, Elasticsearch and Azure AI Search use it by default."
- **Correct, line 302:** "A keyword search and a vector search over the same documents. The two result lists are merged into one, often by RRF."
- **Source:** [Elastic, similarity](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/similarity) and [hybrid search](https://www.elastic.co/docs/solutions/search/hybrid-search).
- **Serious:** low, medium if you say it at a company without Azure.

**15. OWASP has a new list for AI applications** (`interview/aieng-sources.js:25`, `:142` to `:146`; `interview/design-sources.js:163` to `:166`, `:305`; `interview/design-topics-3.js:552`; `q/design.js:995`, `:1445`; `q/rounds-talk.js:505`)

- **Now:** source names and links of the 2025 list, for example number 6 for Excessive Agency, and one quote: "Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not"
- **Correct:** in the list of September 2026, Excessive Agency is number 3, Unbounded Consumption 6, Misinformation 7, and Vector and Embedding Weaknesses 9. Prompt Injection stays 1 and Sensitive Information Disclosure 2. The quote now reads "Implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not."
- **Source:** [OWASP, list of 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/). The new pages look like [this one](https://genai.owasp.org/llm2026/llm032026-excessive-agency/).
- **Serious:** low. It matters only if you say a number. The advice in the answers is the same in both lists.

**16. LangGraph: two parallel writers always give an error** (`interview/aieng-topics-6.js:79`, question `aieng#a-graph`)

- **Now:** "**Forgetting the reducer.** Two parallel nodes write to the same field, and one result is lost or the run stops with an error."
- **Correct:** "**Forgetting the reducer.** If two parallel nodes write to the same field, the run stops with an error. If they run one after the other, the later value replaces the earlier one, and nobody tells you."
- **Source:** [LangGraph, INVALID_CONCURRENT_GRAPH_UPDATE](https://docs.langchain.com/oss/python/langgraph/errors/INVALID_CONCURRENT_GRAPH_UPDATE).
- **Serious:** low.

**17. Long prompts at OpenAI also raise the output price** (`guide/changes.js:2722` and `:2744`)

- **Now, line 2722:** "At OpenAI, once a request passes 272,000 input tokens, the whole request is billed at twice the input price."
- **Now, line 2744:** "OpenAI bills the whole request at twice the input price once it passes 272,000 input tokens"
- **Correct:** add "and 1.5 times the output price".
- **Source:** [OpenAI, prices](https://developers.openai.com/api/docs/pricing).
- **Serious:** low.

**18. Thinking can be switched off on the smallest Claude model** (`interview/aieng-topics-7.js:78`, question `aieng#b-shots`)

- **Now:** "On the newest Claude models, thinking can't be switched off."
- **Correct:** "On the large new Claude models, such as Opus 5.6 and Sonnet 5.6, thinking can't be switched off. On Haiku 5.5 it can."
- **Source:** [Claude, thinking configuration](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration).
- **Serious:** low.

**19. The same model still lets you force a tool** (`interview/aieng-topics-6.js:314`, question `aieng#a-pick`)

- **Now:** "Some models let you force a tool, but the newest Claude models refuse that setting."
- **Correct:** "Some models let you force a tool. The large new Claude models refuse that setting, and Haiku 5.5 accepts it."
- **Source:** [Claude, define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools).
- **Serious:** low.

**20. The model sees more than names and descriptions** (`interview/aieng-topics-6.js:300` and `:304`, question `aieng#a-pick`)

- **Now, line 300:** "If it's the wrong tool, I look at the names and descriptions, because that's all the model sees."
- **Now, line 304:** "**Names and descriptions.** They are all that the model sees, so say when to use each tool and when not."
- **Correct:** "names, descriptions and input fields" in both. The first follow-up of the same answer already says so, and quiz `xai-19` too.
- **Source:** the page of point 19.
- **Serious:** low.

**21. High temperature and made-up answers** (`t/aiml.js:1536`, word `hallucination`)

- **Now:** "Gaps in its knowledge, vague prompts and a high temperature all make hallucination more likely."
- **Correct:** "Gaps in its knowledge and vague prompts make hallucination more likely. For temperature, studies disagree. A low one makes answers more repeatable, not more true." The last sentence is already in `interview/aieng-topics-2.js:369`.
- **Checked:** three papers. [One](https://arxiv.org/abs/2406.07070) sees more errors at high values, [one](https://arxiv.org/abs/2602.01031) calls the influence negligible, and [one from 2026](https://arxiv.org/abs/2603.08274) finds that most models make up less at higher values, while 0 is most often the most accurate.
- **Serious:** low.

**22. PostGIS measures in meters only with one of its two types** (`interview/design-topics-6.js:120`, question `design#nearby`)

- **Now:** "PostGIS, where `ST_DWithin` takes meters and uses an index"
- **Correct:** "PostGIS, where `ST_DWithin` takes meters on the `geography` type and uses an index"
- **Source:** [PostGIS, ST_DWithin](https://postgis.net/docs/ST_DWithin.html). With `geometry`, the unit is the one of the map projection.
- **Serious:** low.

**23. Opus 4.5 is about to go** (`interview/design-topics-3.js:442`, question `design#rag`)

- **Now:** "Some older models still on sale, such as Opus 4.5, take 200,000"
- **Correct:** write "Haiku 4.5" there. Opus 4.5 ends on January 22, 2027.
- **Source:** [Claude, model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations).
- **Serious:** low.

**24. Task `dai-des-s04`: in Airflow 3, this daily load reads nothing** (`scen/design.js:126`)

- **Now:** "DAG (one run per day, schedule daily)"
- **Correct:** "DAG (one run per day, with `CronDataIntervalTimetable`, because in Airflow 3 a plain cron string gives an interval that starts and ends at the same time)"
- **Checked:** the answer selects the rows between `data_interval_start` and `data_interval_end`. With the default of Airflow 3, the two are equal, so no row fits. The answer does mean Airflow 3, because it says that catchup is off by default. The site itself explains this in `guide/changes.js:1916` and asks for it in `q/pipelines.js:87`. Source: [Airflow, release notes](https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html) and [timetables](https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timetable.html): "the default trigger timetables use a zero-width interval".
- **Serious:** low, medium for a data engineer.

### Optional

- **Quiz `cr-02` can't be answered alone** (`q/credit.js:48`). "The same borrower also takes a $38,000 second mortgage at closing. What changes?" needs the numbers of `cr-01`. Better: "A borrower takes a $342,000 first mortgage on a home that counts at $380,000, and also a $38,000 second mortgage at closing. What does the second mortgage change?" The key is right. No other question of the 589 leans on another one.
- **Claude's own compaction can keep the last turns too** (`interview/aieng-topics-3.js:110`, question `aieng#d-store`). The text names this only for a summarizer that you write yourself. Better: "Both can keep the most recent turns word for word." Source: [Claude, compaction](https://platform.claude.com/docs/en/build-with-claude/compaction).
- **Some counts in the "why" lines are older than the question bank.** `aieng#d-recsys` says "One question in our count", but 8 rows lead there now, 7 of them from 2026. `aieng#b-transformer` says 10 (now 47 rows), `aieng#e-halluc` 6 (27), `aieng#b-choose` 6 (13).

### Not confirmed

Nothing suggests that these are wrong. A second try on December 24, 2026 found more for two of them.

- **HubSpot Credits "(June 2025)":** search results of [HubSpot's own release](https://ir.hubspot.com/node/14426/pdf) name June 2, 2025 as the start. The page refuses to open.
- **Mastercard's rule for Level 1 merchants:** search results of [Mastercard's own page](https://www.mastercard.com/us/en/business/cybersecurity-fraud-prevention/site-data-protection-pci.html) say what the site says: a yearly Report on Compliance, by a QSA or a certified internal assessor. The page refuses to open.
- **Still open: debit fee cap.** The request of the Fed is known from a law firm. The court's own list of filings was not opened.
- **Still open: quiz `pay-04`.** Capital One's "issuer rate" and the move of its debit cards were read in a copy of the annual report. The report at the SEC opens only in part.
- **Still open: Salesforce,** `interview/se-topics-2.js`, "Child elements don't exist yet in either hook." The page refuses scripts. A search result shows this only for `connectedCallback()`.
- **Still open: quiz `so-43`** rests on the site's own count of postings, which was not repeated.

## Part 2: missing topics

This part shows the state from before. What is done since then stands under Result.

Evidence comes from three places: reports by candidates from 2026, open job postings of December 2026, and the question bank in `research_notes/Asked questions by job/` ("row"). `research/48` was the start: it counts 212 of 223 skills as covered. Before a topic was called missing, `site/data/` was searched for its other names too.

### First: a plan for the machine learning engineer

- **Today:** "Machine Learning Engineer" is only another title of the job AI engineer (`paths.js:549` to `:551`). There, `ml` and `ml-basics` count as less important, with the note "Classic ML came up in 7 of 30 reports, none at AI startups." That is right for an AI engineer.
- **Evidence:** 57 reports by machine learning engineers from 2026, all read for this check. 28 had questions on ML basics (17 employers). About 20 had a design of recommendations, ranking, search, ads or a feed (10 employers). About 16 had transformers or LLMs.
- **Care:** 41 of the 57 come from one website, and 8 are about LinkedIn.
- **Do:** make it a job of its own. Put `ml-basics`, `ml` and `stats` first, then the design questions of gaps 1, 2, 5 and 7. Agents, MCP and AI tools come last.

Place in the plan for the technical round today, with 2 days and an empty history. The first 110 are "enough".

| Question | Place |
|---|---|
| `aieng#b-transformer` | 5 |
| `aieng#b-fit`, bias and variance | 29 |
| `aieng#d-recsys`, recommendations | 43 |
| `aieng#b-measure`, precision and recall | 65 |
| `design#mlsystem` | 92 |
| `gdb-trees`, boosted trees | 131 |
| `aieng#b-scratch`, logistic regression | 161 |
| `aieng#b-nn`, neural networks | 167 |
| `psk-torch`, PyTorch | 211 |
| `aieng#e-online`, A/B tests | 230 |

### Must have

**Gap 1. Learn a ranking from clicks** (`ai`, `ml-basics`, next to `aieng#d-recsys`; machine learning engineer)

- **Evidence:** 6 reports from 3 employers: LinkedIn ([September][li09], [October][li10], [November][li11], [December][li12]), [Airbnb][airbnb], [Reddit][reddit08]. How to calibrate a score also came up at [Stripe][stripe] and again at [LinkedIn][li02]. Ranking stands in 14% of 279 postings, recommendations in about 20%.
- **On the site:** the stages of such a system, in `aieng#d-recsys`. Nothing on learning to rank, propensity, popularity bias or late labels. "Position bias" appears only for a model that judges answers.
- **Text:** "Each training row is one item that was shown to one user, with the features as they were at that moment. A click counts as positive, shown without a click as negative. But people click what stands on top, so raw clicks teach the model the old order again. That's position bias. I give the model the position as an input in training, and one fixed position for all items when it serves. Or I divide each click by the chance that this place was seen at all, which I measure with a small random test. To rank, I can predict the chance of a click and sort by it, or learn pairs within one list, as LambdaMART in XGBoost does. If the score is used as a number, as in an ad auction, it must be calibrated: of the items with a prediction of 2%, about 2% get a click."
- **Follow-ups:** The sale comes days later: wait a fixed time before a row counts as negative. Too short loses real sales, too long makes the data old. Only 1% of the negatives were kept: a true 0.1% then looks like 9.1%, and q = p / (p + (1 - p) / 0.01) brings it back.
- **Sources:** [Google, Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml) 29 and 36, [learning from biased clicks](https://arxiv.org/abs/1608.04468), [XGBoost](https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html), [ads at Facebook](https://quinonero.net/Publications/predicting-clicks-facebook.pdf).

**Gap 2. Train the model that finds the candidates** (`ai`, `ml-basics`; machine learning engineer)

- **Evidence:** 6 reports from 4 employers: LinkedIn ([September][li09b], [November][li11], [December][li12]), [Airbnb][airbnb], [Snap][snap02], [Outersignal][outersignal].
- **On the site:** "nearest neighbors on embeddings" as one line in a table. No hits for two-tower, dual encoder, matrix factorization, hard negatives or sampled negatives.
- **Text:** "I train two networks, a two-tower model. One turns the user or the query into a vector, the other turns the item into a vector, and the score is their dot product. The item vectors don't need the user, so I compute them before and keep them in a nearest neighbor index. During the request, I compute only the user vector. Positives are pairs that people chose. The cheap negatives are the other items in the same batch. Popular items come up there too often, so I correct their score by how often they occur. Items that were shown but not clicked shouldn't be the only negatives. Those are the hard cases, and most of the catalog is easy. Matrix factorization is the simpler ancestor, with one learned vector per user and item. It has no vector for a new item."
- **Follow-up:** What happens with only "shown, not clicked" as negatives? In Facebook's people search, that model found 55 points less of what it should find.
- **Sources:** [Google, two-tower models](https://developers.google.com/machine-learning/recommendation/dnn/softmax) and [negatives](https://developers.google.com/machine-learning/recommendation/dnn/training), [correcting for popular items](https://research.google/pubs/sampling-bias-corrected-neural-modeling-for-large-corpus-item-recommendations/), [Facebook search](https://arxiv.org/abs/2006.11632).

**Gap 3. Losses, gradients and optimizers** (`ai`, `ml-basics`, follow-ups of `aieng#b-scratch` and `aieng#b-nn`; machine learning engineer)

- **Evidence:** 10 reports from 6 employers: LinkedIn ([February][li02], [October][li10], [November][li11], [December][li12]), Snap ([August][snap08], [September][snap09]), [Yahoo][yahoo11], [Moloco][moloco], [Roblox][roblox], [Zoox][zoox]. Row rq-ai-engineer-0115 (2026).
- **On the site:** the code of logistic regression with its gradient, and one line on Adam. No hits for maximum likelihood, stochastic gradient or separable classes.
- **Text:** "Logistic regression gives the chance that the label is 1. I choose the weights that make the labels I saw most likely. That's maximum likelihood, and minus its log is the log loss. Its gradient is short: prediction minus label, times the input. With squared error after a sigmoid, the gradient almost disappears when the model is sure and wrong. With truth 1 and a prediction of 0.01, it's 0.02 instead of 0.99. If one line separates the classes perfectly, the weights keep growing, and an L2 penalty or early stopping ends that. Full batch uses every row for one step. Mini-batch SGD takes a sample: noisier, but many more steps for the same work. Adam gives each weight its own step size. AdamW takes the weight decay out of that step. Accuracy can't be the loss. It only jumps when a prediction crosses the cut, so its slope is zero almost everywhere."
- **Sources:** Deep Learning book, [chapter 6](https://www.deeplearningbook.org/contents/mlp.html) and [chapter 8](https://www.deeplearningbook.org/contents/optimization.html), [Google, loss and regularization](https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization), [Adam](https://arxiv.org/abs/1412.6980), [AdamW](https://arxiv.org/abs/1711.05101).

**Gap 4. Functional and non-functional requirements** (`pm`, `pm-agile`, next to `analytics#ba-jira`; business analyst)

- **Evidence:** 3 reports from 3 employers: [Coforge][coforge], [Epsilon][epsilon], [Booz Allen Hamilton][booz]. At least 68% of 288 analyst postings ask for work on requirements, 34% name a BRD or a functional specification. Rows BI-119 (2026) and IMP-P37 (2025) ask how to gather them.
- **On the site:** `analytics#ba-jira` has what a BRD holds. The word `non-functional-requirement` exists, but only for solutions engineers. No hits for functional specification or FRD.
- **Do:** a new question, and give the word the analyst role too.
- **Text:** "A requirement is a need, written down so that people can build it and check it. A functional requirement says what the system does: a sales manager can approve a discount. A non-functional one says how well, or under which limits: speed, users at once, security, downtime. \"The app must be fast\" can't be tested. \"95% of searches answer in under 2 seconds\" can. Users rarely bring up the second kind, so I ask. How many people work at the busiest hour? What happens if it's down for an hour? Who may see which data? Above both stands the business requirement, which says why. A transition requirement is needed only for the change itself, such as moving the data or training. Companies use the names of the documents differently, so I ask what a BRD or a functional specification holds here."
- **Sources:** Microsoft on [functional](https://learn.microsoft.com/en-us/training/modules/work-with-requirements/3-functional-requirements) and [non-functional requirements](https://learn.microsoft.com/en-us/training/modules/work-with-requirements/4-non-functional-requirements), [IIBA, kinds of requirements](https://www.iiba.org/contentassets/38e412c7b77d456297d953de5bf5ca61/requirement-types-infograph.pdf), [NASA, good requirements](https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/). The examples and the three questions are made up.

**Gap 5. Serve a model inside a request** (`ai`, `ml-basics`, next to `design#mlsystem`; machine learning engineer)

- **Evidence:** 5 reports from 5 employers: [Xometry][xometry], [Faire][faire], [Netflix][netflix], [Reddit][reddit09], [DoorDash][doordash]. Serving models stands in 35% of 279 postings or more, depending on the words that count.
- **On the site:** the parts stand in five places, such as the feature store in `design#mlsystem` and shadow mode in `guide/pm-rounds.js`. No answer joins them. Nothing on a feature that comes too late.
- **Text:** "First I ask if it has to be live. If all inputs are known before, I score in a batch and only look the answer up. If it has to be live, I split the time. Of 200 ms, for example: 20 for the network, 40 for features, 30 for candidates, 70 for the model, 10 for rules, and 30 in reserve. Slow features, such as purchases in 90 days, come from the online store. Fresh ones come from the request or a stream. Every call gets a time limit. If a feature is late, I use a default that the model also saw in training. If the model fails, I show something simple, such as bestsellers. A new model first gets a copy of the real requests, and nobody sees its answers. Then it gets a small share, with an alarm that rolls back. Then everybody."
- **Not from a source:** the split of the 200 ms and the default value.
- **Sources:** [Google, static or dynamic](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference), AWS on [shadow tests](https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html), [a small share first](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html) and [time limits](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), [Feast](https://docs.feast.dev/getting-started/concepts/feature-view).

**Gap 6. Train on several GPUs** (`ai`, `ml`; machine learning engineer, and AI engineer at a company that trains models)

- **Evidence:** 5 reports from 5 employers: [ByteDance][bytedance12], [Roblox][roblox], [OpenAI][openai09], [Scale AI][scale], [Cursor][cursor]. 11 to 13% of 279 postings.
- **On the site:** parallel GPUs only for serving, in `aieng#d-own`. No hits for FSDP or DDP in this sense.
- **Do:** a new question. Lead rows rq-ai-engineer-0564, -1966 and -0102 there. They stand at `aieng#d-own` today.
- **Text:** "I ask first if the problem is time or memory. If the model fits on one GPU, I use data parallelism, DDP in PyTorch. Each GPU has a full copy and its own part of the batch, and the gradients are averaged, so all copies stay the same. If it doesn't fit, DDP doesn't help. Training with Adam in 32 bits takes about 16 bytes for each parameter: 4 for the weight, 4 for the gradient, 8 for Adam's two values. So 7 billion parameters need about 112 GB, before the activations. FSDP splits all three over the GPUs, about 14 GB each on 8 GPUs, and pays with more communication. Tensor parallelism splits the matrices inside a layer, so these GPUs should sit in one server. Pipeline parallelism gives each group of GPUs some of the layers. I save checkpoints with the state of the optimizer, because one failed process can stop the job."
- **Sources:** PyTorch on [DDP](https://docs.pytorch.org/docs/2.16/notes/ddp.html), [FSDP](https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html) and [restarts](https://docs.pytorch.org/tutorials/beginner/ddp_series_fault_tolerance.html), [ZeRO](https://arxiv.org/abs/1910.02054), [Megatron](https://arxiv.org/abs/2104.04473). The gigabytes were calculated.

**Gap 7. Better offline, but the A/B test shows nothing** (`ai`, `ml-basics`, linked from `aieng#e-online` and `design#mlsystem`; machine learning engineer)

- **Evidence:** 3 reports from 3 employers: [LinkedIn][li11], [Yahoo][yahoo11], [Airbnb][airbnb]. 32% of 279 postings name experiments, 8% A/B tests by name.
- **On the site:** `aieng#e-online` says offline first, then an A/B test. `design#mlsystem` has the causes of skew. No answer to "won offline, lost online".
- **Text:** "First I check the test: group sizes as planned, enough users, no errors or slower pages in the new group. Then I check that the live model is the one I tested. The same example must get the same score in both places. I compare the features logged while serving with the training features, because an old or missing value is a common cause. Then I ask if the offline test was fair. The old ranker decided which items could get a click at all, and a random split lets the model see the future. Last, a better AUC may not move the goal. Booking.com compared 23 pairs of models and found no link between the gain offline and the gain for the business. I ship only if the agreed number moves."
- **Care:** that is one company. The correlation was -0.1, and its 90% interval went from -0.45 to 0.27.
- **Sources:** [Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml) 29 and 37, [Booking.com](https://doi.org/10.1145/3292500.3330744) (read from a copy).

**Gap 8. Find the bug in training code, or a loss that is NaN** (`ai`, `ml`, next to `psk-torch`; machine learning engineer)

- **Evidence:** 3 reports from 3 employers: [LinkedIn][li10], [Zoox][zoox], [OpenAI][openai11]. [Netflix][netflix] gave a change to a data pipeline to review. PyTorch stands in 50% of 279 postings.
- **On the site:** a table of symptoms in `aieng#b-nn`, and "learn 20 examples by heart". `psk-torch` leaves this topic out on purpose. Good as a "spot the bug" task.
- **Text:** "I make it small and repeatable: a fixed seed, one batch, no dropout. Before training, the loss should be what chance gives. With 10 classes that's about 2.3. Then I let it learn about 20 examples by heart. If the loss doesn't go close to zero, the code or the learning rate is wrong. In any case, I read along the data: shapes, the right axis for softmax, the mask, and labels shifted exactly once. In the loop, raw scores go into the cross-entropy loss, old gradients are cleared, and the model is in training mode for training and in evaluation mode for tests. For NaN, I look for the first step where it appears: a learning rate that's too high, a log of zero, a division by zero, or a row where every position is masked. I check the output of each layer. If only the gradients have a NaN, PyTorch's anomaly detection names the operation."
- **Traps:** True in a mask means "may look" in `scaled_dot_product_attention` and "hide" in `MultiheadAttention`. Models from Hugging Face shift the labels themselves.
- **Sources:** [Stanford, checks before training](https://cs231n.github.io/neural-networks-3/), PyTorch on [attention masks](https://docs.pytorch.org/docs/2.16/generated/torch.nn.functional.scaled_dot_product_attention.html) and [anomaly detection](https://docs.pytorch.org/docs/2.16/autograd.html), [Hugging Face](https://huggingface.co/learn/llm-course/chapter7/6).

### Useful

| # | Gap | Evidence | Where | Short explanation, with source |
|---|---|---|---|---|
| 9 | Gap analysis, or fit-gap | [Morgan Stanley][ms] (December 2025). 12% of 288 analyst postings | Follow-up of `analytics#ba-process` | Compare today's process with the target and list what is missing. In a software project, ask for each requirement if the standard product covers it, needs settings, or needs custom work. Start with the standard, because custom work must be built, tested and maintained. [Microsoft](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-fit-to-standard-fit-gap-analysis) |
| 10 | PI Planning in SAFe | [Deloitte][deloitte]. 9% of 646 project postings, 7% of the analyst ones | Follow-up of `pm-delivery`. `analytics#ba-scrum` has one paragraph | Usually two days, every 8 to 12 weeks, led by the Release Train Engineer. Open risks are sorted as resolved, owned, accepted or mitigated (ROAM). At the end, everybody shows one to five fingers for how sure they are. If the average is below three, the plan is changed. The ART Sync is the regular check in between. [SAFe](https://framework.scaledagile.com/pi-planning), [guide](https://framework.scaledagile.com/wp-content/uploads/2026/03/SAFe-PI-Planning-Facilitators-Guide.docx.pdf), [ART Sync](https://framework.scaledagile.com/art-sync) |
| 11 | Stolen accounts or harmful posts as an ML system | 4 reports: ByteDance ([March][bytedance03], [December][bytedance12]), [Roblox][robloxsafety], [Pinterest][pinterest] | `ml-basics`, with links to `pm-sysdesign` and `id-fraud`, which have most of it | Rules catch the known tricks, a model scores the rest. Attackers adapt, so this model is renewed more often than a ranker. What is blocked never gets a label, so let a small random share through, or have it reviewed. [Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml) 15 and 34 |
| 12 | Make a model smaller | 4 reports: [LinkedIn][li11], [ByteDance][bytedance12], [Yahoo][yahoo11], [Cohere][cohere] | Follow-ups of `aieng#b-lab` | Distillation: the small model learns from the probabilities of the large one, because they also show which wrong answers are almost right. INT8: each number takes 8 bits, with a scale and a zero point, a quarter of the memory of 32 bits. [Distillation](https://arxiv.org/abs/1503.02531), [INT8](https://arxiv.org/abs/1712.05877) |
| 13 | Prepare a table for a model | 4 reports: [Stripe][stripe], [Reddit][reddit10], [Roblox][roblox], [Yahoo][yahoo08]. Feature engineering in 15% of 279 postings | `ml-basics` | No new text. The box "Model families and feature basics" in `sol-dsml` has it, only for solutions engineers. Give it its own question |
| 14 | Contrastive loss and CLIP | [Snap][snap02], [Apple][apple] | Follow-up of gap 2 | It pulls pairs that belong together close and pushes the others apart. CLIP does that with images and their texts. In a batch of N pairs, the N real ones should be similar and all other combinations not. [CLIP](https://arxiv.org/abs/2103.00020) |
| 15 | FlashAttention | [Point72][point72], [Raiffeisenbank][raiffeisen]; rows rq-ai-engineer-0040 and -1549 | Follow-up of `aieng#b-kv` | The same result as normal attention, not an estimate. It works in small blocks that fit into the fast memory of the GPU, so less data moves. That saves time and memory. [Paper](https://arxiv.org/abs/2205.14135) |
| 16 | Kinds of partners, selling together | [Palo Alto Networks][paloalto], [Intercom][intercom]; row TAM-44. 9 to 15% of 394 solutions postings, depending on the words that count | `gtm-build`, linked from `se#partner` | Ask what the partner does: sell, install, build or host. A reseller buys at one price and sells to its own customers at another. In co-selling, the sales teams of both companies work on the same customer and share leads. [AWS](https://docs.aws.amazon.com/marketplace/latest/userguide/channel-partner-offers.html), [Microsoft](https://learn.microsoft.com/en-us/partner-center/referrals/co-sell-overview) |
| 17 | The same value for a security chief and a finance chief | [Fortinet][fortinet] | Follow-up in `se` | The first asks about risk and rules, the second about cost, fewer suppliers and payback. From the advice of that candidate, no official source |
| 18 | Cache penetration, breakdown and avalanche | Rows rq-developer-0597, -0672, -0876 | Follow-up of `design#cache`, which has the first two fixes, but not the names or the third | Penetration: people ask for keys that exist nowhere, so keep a short "not found". Breakdown: one popular key ends, so only one request loads it again. Avalanche: many keys end together, so add a random part to their times. [AWS](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/), [Alibaba Cloud](https://www.alibabacloud.com/en/knowledge/developer1/detailed-explanation-caching-problems) |
| 19 | Reference architecture | 12% of 394 solutions postings | A new word | A tested design for a common case, with the services and the reasons. You start from it and change what the customer needs. [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/guide/) |
| 20 | Resume a paused run in LangGraph | Row rq-ai-engineer-0272 | `aieng#a-graph`. `interrupt()` is in `interview/aieng-topics-1.js:188` | `Command(resume=...)` hands the person's answer back. The node starts again from its first line, so anything before the pause must be safe to repeat. [LangGraph](https://docs.langchain.com/oss/python/langgraph/interrupts) |
| 21 | Agents that the provider hosts | 7% of 328 AI postings | `ai-tools` or `agents` | The provider runs the loop and the place where tools run. The site has AgentCore and Foundry. Missing are [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) and [OpenAI's Agents API](https://developers.openai.com/api/docs/guides/agents-api), both in beta |

**One sentence each is enough:**

- **Mixture of experts** (row rq-ai-engineer-1712): only a few parts of the model work on each token, so an answer costs less, but all parts must fit in memory. [Mixtral](https://arxiv.org/abs/2401.04088)
- **Reward hacking** (row rq-ai-engineer-2082, [Outersignal][outersignal]): the model finds a way to a high score without doing what you want. [Paper](https://arxiv.org/abs/2210.10760)
- **Pre-LN or post-LN** (row rq-ai-engineer-2028): normalizing before each block makes the training more stable. [Paper](https://arxiv.org/abs/2002.04745)
- **ONNX** (8% of 279 postings, with TensorRT): a file format for trained models, so that a faster program can run them. [ONNX Runtime](https://onnxruntime.ai/docs/)
- **Trajectory** (9 of 328 AI postings): the list of steps that an agent took. You can grade the steps, not only the answer. [LangSmith](https://docs.langchain.com/langsmith/trajectory-evals)
- **OKR** ([Google][googlepm]): the objective says where you want to go, and the key results show with numbers how far you are. [Google](https://rework.withgoogle.com/en/guides/set-goals-with-okrs)
- **Report for a steering group** ([Macquarie][macquarie]): are we on track, what are the main risks, and what do we need from you? [Microsoft](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/project-governance-classic-structures)
- **How a program registers with an MCP server:** since the version of July 2026, the older automatic registration is on its way out. The program gives a web address that describes it instead. [MCP, changes](https://modelcontextprotocol.io/specification/2026-07-28/changelog)

### Skip, and why

- **TensorFlow:** in 34% of 279 machine learning postings, but none of the 57 reports asks about it. They use PyTorch, NumPy or pandas.
- **Pictures and video** (segmentation, IoU, mAP): only teams for vision ask. Learn it only for such a job.
- **Time series methods, graph networks, bandits, diffusion models, GAN, SVM, Kubeflow:** one report or none.
- **Reinforcement learning basics:** the reports mean the training of LLMs, and `aieng#b-lab` has that.
- **DMAIC and Six Sigma:** one report, 2% of project postings, and `dcc-ie` has it.
- **ADKAR, Scrum working agreement, trade life cycle, software validation for medicine:** two reports at most, or 1% of postings.
- **ISO 42001, TOGAF, DSPy, ColBERT:** no report.

### Searched for, and already there

Class imbalance, k-means, boosted trees, dropout, batch and layer normalization, vanishing gradients, bias and variance, cross-validation, sampling settings, context engineering, RAG, agents, evals, MCP, prompt injection, text to SQL, AI governance, risks of a supplier's AI (`industry#saas-rules`), low use of a product, objections about a competitor, order to cash (`se#o2c`), traceability matrix, and leading without authority.

### Links in the question bank to repair

These rows led to an answer that doesn't treat their topic. The first four lines of the table are repaired, and so is rq-ai-engineer-2084: it leads to `aieng#e-halluc`, which has a follow-up on how sure a model is. Rows 1357 and 1446 stay. TAM-44 has an answer in `se#partner`, but no link, see Result:

| Rows | Topic | Leads to | Better |
|---|---|---|---|
| rq-ai-engineer-0564, -1966, -0102 | Training on several GPUs | `aieng#d-own` | Gap 6 |
| rq-ai-engineer-0115 | Optimizers | `aieng#b-nn` | Gap 3 |
| rq-ai-engineer-0982 | Position in a transformer | `aieng#b-embed` | `aieng#b-enc` |
| rq-developer-2133, -2189 | Recommendations and ranking | `design#mlsystem` | `aieng#d-recsys` |
| rq-ai-engineer-1357, -1446 | Finding unusual values | `design#mlsystem` | The text is in `guide/solutions.js:188` |
| rq-ai-engineer-2084 | How sure a model is of its answer | `design#mlsystem` | No answer yet |
| TAM-44 | Partners | nothing | Row 16 of the table |

## What was checked

| Kind | Items | With a logged check of their own |
|---|---|---|
| Answers | 249 | 218 |
| Design cases | 26 | 20 |
| Quiz questions | 589 | 239 |
| Tasks | 69 | 41 |
| Words | 575 | 118 |
| Charts | 49 | 6, the others together with their answer |

- **Read:** every one of the 1,557 items at least once, the quiz questions with their answer key, the charts also as pictures.
- **Facts:** 1,385 logged checks: about 920 on official pages, 357 by calculation or by running code, 45 in the text of a law, 40 in a paper, the rest in news, blogs or search results. Some facts were checked twice, so the number of different facts is a little lower.
- **New and changed first:** all 206 texts that changed after `research/62` (commit `ed16c5e3`) were read.
- **Facts that change fast:** model names, context sizes, prices, limits, API settings, agent tools and ways to test. About 265 of the checks.
- **Calculations:** every estimate in the design answers was recomputed, about 95 in unchanged texts and all in new ones. 54 of 55 Python examples in the four areas were run and match. The other one is point 1.
- **Second look:** I found or repeated every error myself, in the file and at the source. I also repeated 28 random facts that a researcher had marked as right. All 28 were right.
- **Reports:** 57 by machine learning engineers were read in full by me. In all, 173 from 2026 were read. I opened every report that is linked above, and lowered several counts of the researchers after that.
- **Postings:** 1,935 that were open on December 24, 2026, from about 1,000 employers, at most 8 per employer and job: 279 machine learning, 328 AI, 394 solutions, 646 project or program, 288 business analyst.
- **Work:** three researchers and one main reviewer. The skill for deep research could not be used in this session, so the work was done directly.

## What was not checked

- **The source of many small facts.** 350 quiz questions, 457 words, 31 answers, 28 tasks and 6 cases were read and judged, but not compared with a source.
- **SQL in the tasks** was read, not run.
- **Who asked what:** the names of companies and the counts in the "why" lines, except where a link above needed them.
- **50 of the 266 links** that the answers in `ai` and `design` cite refuse scripts, most of them to interview reports. They were not opened.
- **The private versions** of the guides.
- **Real services:** nothing was run on AWS, Azure, Salesforce, Clay or a GPU. PyTorch facts come from its documentation.
- **Dates of reports:** one website gives only the month, another only a rough date. The reports are often retold.
- **SAFe and the BABOK Guide** show only a part of their pages without a login.

## When you correct the site

- **Other places with the same error:** point 6 in research/50, line 360; point 8 in "research_notes/Solutions GTM question bank/fixes_revops.md", line 30; point 12 in research/57, line 130; point 15 in research/20, lines 1898 and 1899; point 23 in research/20, line 693, and research/40, line 164. For point 11, research/11, /17 and /37 describe the state before the request of the Fed. For the other points, a first search in the public files found no second place. A wider one found those at the top under Status.
- **No answer key changes.** Only texts and explanations do.
- **`search.js`, `picks.js` and `asked.js` are made by a program.** Build them again after a change.

[li12]: https://prachub.com/interview-experiences/linkedin-senior-machine-learning-engineer-interview-experience-ads-system-design-coding-with-ai-and-an-ml-fundamentals-round
[li11]: https://prachub.com/interview-experiences/linkedin-staff-machine-learning-engineer-interview-experience-five-onsite-rounds-rejected-after-a-chaotic-system-design
[li10]: https://prachub.com/interview-experiences/linkedin-senior-machine-learning-engineer-interview-experience-debugging-logistic-regression-then-job-click-prediction-design
[li09]: https://prachub.com/interview-experiences/linkedin-machine-learning-engineer-interview-experience-an-ambiguous-recommender-training-task
[li09b]: https://prachub.com/interview-experiences/linkedin-senior-machine-learning-engineer-interview-experience-five-onsite-rounds-and-an-offer
[li02]: https://prachub.com/interview-experiences/linkedin-staff-machine-learning-engineer-interview-experience-phone-screen-plus-a-five-round-onsite-full-of-probability-questions
[airbnb]: https://prachub.com/interview-experiences/airbnb-senior-machine-learning-engineer-interview-experience-four-ml-system-design-rounds-rejected-on-calibration
[reddit08]: https://prachub.com/interview-experiences/reddit-machine-learning-engineer-interview-experience-general-pooling-and-a-ranking-interview
[reddit09]: https://prachub.com/interview-experiences/reddit-machine-learning-engineer-interview-experience-onsite-with-a-cat-dog-comment-tree-filter-and-a-comment-likelihood-ml-design
[reddit10]: https://prachub.com/interview-experiences/reddit-machine-learning-engineer-interview-experience-ml-coding-phone-screen-on-imbalanced-data
[stripe]: https://prachub.com/interview-experiences/stripe-machine-learning-engineer-interview-experience-two-phone-screens-account-matching-and-a-kaggle-style-round
[snap02]: https://prachub.com/interview-experiences/snapchat-machine-learning-engineer-interview-experience-two-rounds-on-video-retrieval-and-clip-then-silence
[snap08]: https://prachub.com/interview-experiences/snapchat-machine-learning-engineer-interview-experience-a-60-minute-split-between-ml-and-coding
[snap09]: https://prachub.com/interview-experiences/snapchat-machine-learning-engineer-interview-experience-model-deep-dives-and-organization-chart-coding
[outersignal]: https://prachub.com/interview-experiences/outersignal-machine-learning-engineer-interview-experience-round-1-questions-on-post-training-and-recommender-systems
[yahoo08]: https://prachub.com/interview-experiences/yahoo-machine-learning-engineer-interview-experience-60-minute-screen-with-a-numpy-embedding-ranking-question
[yahoo11]: https://prachub.com/interview-experiences/yahoo-senior-machine-learning-engineer-interview-experience-phone-screen-five-round-panel-and-a-20-minute-hiring-manager-round
[moloco]: https://prachub.com/interview-experiences/moloco-machine-learning-engineer-interview-experience-ranking-design-two-pointers-and-ml-fundamentals
[roblox]: https://prachub.com/interview-experiences/roblox-machine-learning-engineer-interview-experience-pandas-pipeline-project-talk-and-ml-modeling-onsite
[robloxsafety]: https://prachub.com/interview-experiences/roblox-machine-learning-engineer-interview-experience-ml-coding-safety-moderation-design-and-team-match
[zoox]: https://prachub.com/interview-experiences/zoox-machine-learning-engineer-interview-experience-phone-screen-with-ml-fundamentals-and-vectorized-pytorch
[xometry]: https://prachub.com/interview-experiences/xometry-seniorplus-machine-learning-engineer-interview-experience-a-deploy-under-200ms-deep-dive
[faire]: https://prachub.com/interview-experiences/faire-machine-learning-engineer-interview-experience-ml-infra-onsite-day-1-data-governance-and-inference-platform-design
[netflix]: https://prachub.com/interview-experiences/netflix-machine-learning-engineer-interview-experience-ml-fundamentals-plus-a-production-pr-review-rejected
[doordash]: https://prachub.com/interview-experiences/doordash-machine-learning-engineer-interview-experience-onsite-with-an-ai-assisted-real-time-prediction-system-rejected
[openai11]: https://prachub.com/interview-experiences/openai-software-engineer-interview-experience-60-minute-ml-coding-screen-with-transformer-debug-and-kv-cache
[openai09]: https://prachub.com/interview-experiences/openai-software-developer-interview-with-an-llm-training-infrastructure-design-question-30073
[bytedance12]: https://prachub.com/interview-experiences/bytedance-machine-learning-engineer-interview-experience-lc-560-fraud-style-ml-design-and-llm-basics-no-offer
[bytedance03]: https://prachub.com/interview-experiences/bytedance-machine-learning-engineer-interview-experience-xgboost-dp-and-a-fraud-detection-system-design-that-didnt-land
[scale]: https://prachub.com/interview-experiences/scale-applied-ai-engineer-interview-with-model-training-questions-and-a-poker-hand-coding-exercise-12749
[cursor]: https://www.aced.io/experiences/cursor-senior-machine-learning-engineer-interview-bcc133
[cohere]: https://www.aced.io/experiences/cohere-staff-machine-learning-engineer-interview-b49af6
[pinterest]: https://prachub.com/interview-experiences/pinterest-new-grad-machine-learning-engineer-interview-experience-four-rounds-over-two-days-coding-plus-ml-each-day-rejected
[apple]: https://prachub.com/interview-experiences/apple-sde-agentic-ai-interview-on-contrastive-loss-transformers-and-computer-vision-12121
[point72]: https://prachub.com/interview-experiences/point72-ai-engineer-interview-kv-cache-agents-and-a-disrupted-new-york-superday-3941
[raiffeisen]: https://prachub.com/interview-experiences/raiffeisenbank-machine-learning-engineer-interview-experience-22-questions-from-tf-idf-to-rag
[coforge]: https://prachub.com/interview-experiences/business-analyst-rounds-on-sql-apis-and-stakeholder-management-36503
[epsilon]: https://prachub.com/interview-experiences/epsilon-business-systems-analyst-interview-with-functional-and-business-rounds-2631
[booz]: https://prachub.com/interview-experiences/booz-allen-hamilton-business-analyst-panel-on-conflict-and-requirements-14957
[ms]: https://prachub.com/interview-experiences/morgan-stanley-business-analyst-three-round-interview-and-gap-analysis-9016
[deloitte]: https://prachub.com/interview-experiences/deloitte-technical-program-manager-interview-with-safe-and-client-facing-presentations-38466
[paloalto]: https://prachub.com/interview-experiences/palo-alto-networks-solutions-engineer-interview-with-a-partner-go-to-market-case-and-a-ciso-panel-38067
[intercom]: https://prachub.com/interview-experiences/intercom-solutions-engineer-interview-on-customer-success-partnerships-37669
[fortinet]: https://prachub.com/interview-experiences/fortinet-solutions-engineer-interview-with-ciso-and-cfo-pitches-and-a-second-loop-38530
[googlepm]: https://prachub.com/interview-experiences/google-technical-program-manager-interview-on-failover-and-execution-37319
[macquarie]: https://prachub.com/interview-experiences/macquarie-technical-program-manager-interview-on-risk-and-project-reporting-37728

## The 10 most important fixes

1. **Agent loop** (`aieng#a-loop`): read the parts of a reply by their type. With a current Claude model, the code stops (point 1).
2. **SageMaker:** 25 MB in place of 6 MB, in five places (point 2).
3. **Risk and issue** (`pm-risk`): a trigger that fires is not yet an issue. Correct the answer and the word (point 3).
4. **Task `ana-w01`:** the higher share of borrowers with high debt payments explains only about a quarter to a third of the rise (point 4).
5. **Bedrock:** say that there are two kinds of knowledge bases, and that AWS recommends the managed one (point 5).
6. **Give the machine learning engineer a plan,** with ML basics first, and add how a ranker learns from clicks and how candidates are found (gaps 1 and 2).
7. **Losses, gradients and optimizers:** the follow-ups that come after the formula. No other gap has as many reports (gap 3).
8. **Functional and non-functional requirements** for business analysts (gap 4).
9. **Three more answers for machine learning engineers:** serve a model inside a request, train on several GPUs, and "better offline, but the A/B test shows nothing" (gaps 5, 6 and 7).
10. **Facts for one kind of job:** Meta's click numbers, the PCI report of a Level 1 merchant, Clay's credits, and the Salesforce permission (points 6 to 9).
