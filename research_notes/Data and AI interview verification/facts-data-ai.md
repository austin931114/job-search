# Data and AI study material: fact check (2026-12-23)

Scope: the AI engineering material for the data-ai role in `site/data/`: `guide/data-ai.js`; `q/llm.js`, `q/evals.js`, `q/aiml.js`, `q/dsml.js`, `q/python.js`, `q/livecoding.js`, `q/aitools.js`; the matching `t/` files; and the `scen/` items whose roles include data-ai. Every line names the page that settles it, read on 2026-12-23. "run" means the code was run on Python 3.14.2 here. "knowledge" means it was checked from general knowledge and no page was fetched for it. No repo file other than this one was written. The Navy Federal Associate AI Engineer posting is an Azure AI Foundry job, so the Foundry and Foundry IQ facts were checked most closely.

Line formats, as asked: `FIX | file | item | what is wrong | corrected text | source`, `OK | file | item | claim checked | source`, `SOURCE | file | item | dead or weak source | better URL`.

## 1. Are the LLM API facts (Anthropic, OpenAI, MCP) current?

### Takeaway

The mechanics are right. Prompt caching, tool use, parallel tool results, injection defenses, Structured Outputs, Agents SDK approvals and the MCP primitives all match the vendor docs as of 2026-12-23. Two things are out of date. The first is temperature. Since Claude API version 2026-10-21, sending temperature, top_p or top_k returns a 400 error on every model, even at the default value. Claude 4.7 and later accept only the default anyway, and OpenAI reasoning models can return HTTP 400 when sampling fields are set. The files still present temperature 0 as the way to get consistent output. The second is an example that names gpt-4o, which OpenAI shuts down on January 14, 2027. The files name no Claude model, price or context-window size, so nothing else in them goes stale quickly.

### Cited Findings

FIX | guide/data-ai.js | dai-llm, terms table, row "Temperature" | The row says only "Controls randomness. Even at 0, output is not fully deterministic." That reads as if every model accepts the setting. Claude 4.7 and later accept only the default. Claude API version 2026-10-21 returns a 400 error for any temperature, top_p or top_k, even at the default value. OpenAI's reasoning guide says to remove sampling fields, because keeping them can cause an HTTP 400 error. | Controls randomness on models that still accept it. Many current models do not: Claude 4.7 and later take only the default, Claude API version 2026-10-21 returns a 400 error if temperature, top_p or top_k is sent at all, and OpenAI reasoning models can return a 400 error for sampling fields. Where it works, 0 is still not fully deterministic. Get consistency from instructions, examples and Structured Outputs. | https://platform.claude.com/docs/en/api/migration-2026-10-21 and https://developers.openai.com/api/docs/guides/reasoning

FIX | t/aiml.js | temperature (test field, and the data-ai text) | The card treats temperature as something you can always adjust. Many newer models take only the default (see the row above). The data-ai example "An extraction job runs at temperature 0" fails on those models. The support example (0 to 0.2 for a policy bot) still holds for models that accept the setting. | Add to test: "Some newer models, such as Claude 4.7 and later, accept only the default temperature and return a 400 error for other values. Check the model's docs before you rely on it." Replace the data-ai example with: "An extraction job checks every response against a schema, because no sampling setting guarantees identical output, and some newer models do not accept a temperature at all." | https://platform.claude.com/docs/en/api/migration-2026-10-21 and https://developers.openai.com/api/docs/guides/reasoning

FIX | t/dsml.js | llm-mesh (ex) | The example LLM id `openai:myopenai:gpt-4o` names gpt-4o. OpenAI lists it as deprecated: notice on October 14, 2026, shutdown on January 14, 2027, replacement gpt-6-luna. The example points at a dead model within weeks. | Python: `llm = project.get_llm("openai:<connection>:<model>")`, then `llm.new_completion().with_message("Summarize this ticket").execute()`. Use a model id that your connection lists, because model names change often. | https://developers.openai.com/api/docs/deprecations

OK | q/llm.js | llm-03 | Cached prefix order tools, system, messages; exact match up to the cache_control block; a change invalidates that level and every later one; 5-minute default lifetime, refreshed free on each use; largest minimum cacheable length 4,096 tokens | https://platform.claude.com/docs/en/build-with-claude/prompt-caching
OK | t/llm.js | prompt-caching | Same mechanism; 1-hour lifetime option | https://platform.claude.com/docs/en/build-with-claude/prompt-caching
OK | guide/data-ai.js | dai-llm, row "Prompt caching" | Exact prefix in the order tools, system, messages; 5-minute default | https://platform.claude.com/docs/en/build-with-claude/prompt-caching
OK | guide/data-ai.js | dai-llm, tool definition; t/llm.js tool-use | A tool is a name, a detailed description and a JSON Schema; the description is by far the biggest factor in tool performance | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools
OK | q/llm.js | llm-09; t/llm.js tool-use, agentic-loop | The model only asks for a tool call and never runs anything itself; client tools run in your code and you return tool_result; server tools run on the provider side; the loop continues while stop_reason is tool_use | https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works
OK | q/llm.js | llm-10; t/llm.js parallel-tool-calls; guide dai-llm | One tool_result per tool_use, all in the next user message, before any text; a wrong format teaches Claude to stop making parallel calls | https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use
OK | q/llm.js | llm-11; t/llm.js indirect-prompt-injection, least-privilege-agent | Treat retrieved and tool content as data; screen inputs; give the agent only the rights it needs | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks
OK | q/llm.js | llm-14; t/llm.js llm-as-judge | Choose the fastest, most reliable, most scalable grading; code grading lacks nuance; avoid human grading where possible; test an LLM grader's reliability first; use a detailed rubric and a clear scale (correct or incorrect, or 1 to 5); judge with a different model; prefer many test cases over a few perfect ones | https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
OK | t/llm.js | context-window (data-ai text) | The window holds system prompt, conversation, tool definitions, retrieved chunks and the output, separate from training data | https://platform.claude.com/docs/en/build-with-claude/context-windows
OK | t/aiml.js | hallucination (data-ai text) | Documented mitigations: let the model say it does not know, extract word-for-word quotes first from long documents, cite each claim and retract unsupported ones, restrict answers to the provided documents; they reduce hallucinations but do not remove them | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
OK | q/llm.js | llm-01; t/llm.js structured-outputs | JSON mode guarantees only valid JSON; Structured Outputs with strict true follow the schema; every field in required and additionalProperties false; optional values allow null; check for a refusal before parsing | https://developers.openai.com/api/docs/guides/structured-outputs
OK | q/llm.js | llm-12; t/llm.js human-approval | An approval pauses the run and returns interruptions and a resumable state; the app approves or rejects, then resumes the same run; guardrails are the automatic checks on input, output and tools | https://developers.openai.com/api/docs/guides/agents/guardrails-approvals
OK | q/llm.js | llm-13; t/llm.js mcp; guide dai-llm | One MCP client per server; JSON-RPC 2.0; stdio for local and Streamable HTTP for remote servers; tools, resources and prompts with tools/call, resources/read and prompts/get; sampling and roots deprecated in protocol version 2026-07-28 | https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture

### Inferences

- "Set temperature to 0" is a classic interview answer, and an interviewer who follows the 2026 API changes may push back. A safer answer: "Where the model accepts it, a lower temperature gives more consistent output. Many current models fix it, so I get consistency from the prompt, examples, schemas and evals." This is my wording, not a quote.
- The files leave out model names and prices, and that keeps them from going stale. If prices are added, give them as multiples of the base input price and date them. Cache writes cost 1.25 times base input for 5 minutes and 2 times for 1 hour. Reads cost 0.1 times on most models, but less on some newer ones: 0.05 times on Opus 5.5 and 5.6 and Sonnet 5.5 and 5.6, and 0.025 times on Fable and Mythos 5.1 and 5.2 (as of 2026-12-23). Source: https://platform.claude.com/docs/en/build-with-claude/prompt-caching

### Gaps

Topics in the task's key questions that the files do not cover, with checked sources. These are suggestions, not errors.

- MCP: t/llm.js mcp could add that protocol version 2026-07-28 also deprecates protocol logging and makes the protocol stateless, with server/discover. https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
- Claude Message Batches: 50 percent off, most batches finish within 1 hour, batches expire after 24 hours, results stay available for 29 days. https://platform.claude.com/docs/en/build-with-claude/batch-processing
- OpenAI Batch API: 50 percent lower cost, a queued-token limit separate from per-minute limits, a 24-hour completion window. https://developers.openai.com/api/docs/guides/batch
- OpenAI prompt caching: on by default for supported models, cached input discounted by up to 95 percent, minimum prefix of 1,024 tokens on GPT-5.6 and later. https://developers.openai.com/api/docs/guides/prompt-caching
- Responses vs Chat Completions: Chat Completions is still supported, and OpenAI recommends Responses for all new projects. The Assistants API shut down on August 26, 2026, and the Responses and Conversations APIs replace it. https://developers.openai.com/api/docs/guides/migrate-to-responses and https://developers.openai.com/api/docs/deprecations
- Extended thinking: Anthropic now calls fixed-budget thinking (type enabled with budget_tokens, at least 1,024) deprecated. Adaptive thinking lets Claude decide how much to think, and the newest models (Fable 5.2, Mythos 5.2, Opus 5.6, Sonnet 5.6) return a 400 error for type enabled. https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration
- Claude model names: none in the files, which is fine. If one is added, check the deprecation list first. For example, Claude Sonnet 4.5 was retired on Anthropic platforms on November 30, 2026. https://platform.claude.com/docs/en/about-claude/model-deprecations

## 2. Are the Microsoft Foundry and Foundry IQ facts current?

### Takeaway

Yes, including the late-2026 renames. Azure AI Search became Foundry IQ in November 2026, and its pages are now titled "Foundry IQ (Azure AI Search)". Content filters are now guardrails made of controls. The Azure AI roles are now Foundry roles with the same role IDs. Classic agents retire on March 31, 2027. Every evaluator, Prompt Shields, keyless auth, quota and deployment-type fact checked matches Microsoft Learn. One scenario still uses the old term "content filters".

### Cited Findings

FIX | scen/design.js | dai-des-s05 | Uses the old term "Content filters on input and output". Foundry now calls them guardrails: a named set of controls applied at user input, tool call, tool response and output. The other Foundry items already use the new term. | Guardrails (formerly content filters) on input and output | https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview

OK | guide/data-ai.js | dai-llm, heading "RAG on Foundry IQ (called Azure AI Search until November 2026)", and the names table | The November 2026 entry says Azure AI Search is now Foundry IQ, the service is unchanged and nothing needs to be done | https://learn.microsoft.com/en-us/azure/search/whats-new
OK | guide/data-ai.js | dai-llm, names table; t/llm.js microsoft-foundry, foundry-project | Azure AI Studio and Azure AI Foundry became Microsoft Foundry; Azure AI Services became Foundry Tools; the Assistants API (Agents v0.5 and v1) became the Responses API (Agents v2); hub-based projects are in the classic portal | https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry
OK | guide/data-ai.js | dai-llm, names table | Threads become conversations, runs become responses, assistants become agents, built on the Responses API | https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate
OK | guide/data-ai.js | dai-llm, names table | Classic agents are deprecated and retire on March 31, 2027 | https://learn.microsoft.com/en-us/azure/foundry-classic/agents/whats-new
OK | guide/data-ai.js | dai-llm, names table; t/llm.js foundry-project | Foundry User, Foundry Owner, Foundry Account Owner and Foundry Project Manager were the Azure AI roles; role IDs and core permissions are unchanged | https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview
OK | t/llm.js | foundry-guardrails; guide dai-llm, row "Content filters" | A guardrail is a named collection of controls; four intervention points (user input, tool call and tool response in preview for agents only, output); models get Microsoft.DefaultV2 by default; PII and task adherence are preview | https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview
OK | t/llm.js | foundry-guardrails; guide dai-llm, row "Member data in outputs" | The PII filter scans model output, in Annotate or Annotate and Block mode, set for each category | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/content-filter-personal-information
OK | q/llm.js | llm-18; t/llm.js prompt-shields, system-prompt | User prompt attack detection on by default and document attack detection off; tool response scanning for agents in preview; do not send the system prompt to Prompt Shields; Spotlighting is preview and off by default; Prompt Shields do not judge harm or groundedness | https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection
OK | q/llm.js | llm-15; t/llm.js groundedness-evaluator, retrieval-evaluator; guide dai-llm | AI-assisted evaluators score 1 to 5 with a default pass threshold of 3; Groundedness is the precision side and Response Completeness the recall side; Groundedness Pro (preview) uses Content Safety, returns True or False and needs no deployment; Document Retrieval returns Fidelity, NDCG, XDCG, Max Relevance and Holes; Retrieval takes query and context, Groundedness takes response and context | https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators
OK | guide/data-ai.js | dai-llm, tool evaluators | Tool Call Accuracy, Tool Selection, Tool Input Accuracy, Task Adherence, Intent Resolution and Task Completion are current names; Quality Grader is deprecated | https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/agent-evaluators
OK | q/llm.js | llm-19; t/llm.js keyless-auth | Grant Cognitive Services User at the Foundry resource; token scope https://ai.azure.com/.default; a fixed credential such as ManagedIdentityCredential in production; turn off key auth and regenerate both keys | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/configure-entra-id
OK | q/llm.js | llm-20; t/llm.js tpm-quota; guide dai-llm, quota paragraph | Quota is per subscription, region, model and deployment type; 6 RPM per 1,000 TPM on older chat models; rate limits count real input and generated tokens, not the max output setting; checked over 1 or 10 second windows; retry-after-ms header; failed requests still count | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota
OK | scen/debug.js | dai-dbg-s06 | 60,000 TPM gives 360 RPM, about 6 requests a second or 60 per 10 seconds, so bursts hit 429 below the minute quota (arithmetic checked) | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota
OK | t/llm.js | foundry-deployment-type | Global, Data Zone (US, EU or APAC) and regional types; Global Batch has a 24-hour target at 50 percent less than Global Standard; Developer is for evaluating fine-tuned models only, lasts 24 hours, no SLA | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types
OK | q/llm.js | llm-02; t/aiml.js fine-tuning (data-ai text); guide dai-llm | Training does not replace retrieval for current facts or app-level safety controls; Managed Training covers SFT, DPO and RFT | https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/overview
OK | t/llm.js | foundry-agent-service; guide dai-llm | Prompt, voice-based prompt and hosted agents; built-in web search, file search, code interpreter and memory; custom tools through functions, OpenAPI and MCP | https://learn.microsoft.com/en-us/azure/foundry/agents/overview
OK | q/llm.js | llm-17; t/llm.js continuous-evaluation; scen/rank.js dai-rk-s02 | Continuous evaluation on a sampled share of live traffic; scheduled evaluation and red teaming; Azure Monitor alerts; evaluation before production | https://learn.microsoft.com/en-us/azure/foundry/concepts/observability
OK | q/llm.js | llm-16; t/llm.js agent-tracing; guide dai-llm, row "Member data in logs" | OpenTelemetry semantic conventions in Application Insights; invoke_agent and execute_tool spans; keep secrets out of traces; treat trace data as production telemetry | https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept
OK | scen/design.js | dai-des-s05 (rest of the answer) | Hybrid retrieval, groundedness checks, keyless auth and redaction match the pages above | the pages above

### Inferences

- The renames are recent: role names in May 2026 (Azure notice AZ562533, found by web search), Foundry IQ in November 2026. Interviewers may still use the old names, so say both in an answer: "Foundry IQ, which was Azure AI Search".
- t/llm.js microsoft-foundry mentions `kind AIServices`. The what-is-foundry page I read did not show it, and I did not look for it elsewhere. It matches my knowledge of the resource type, but it is not verified here.

### Gaps

Suggested additions (not errors):

- guide dai-llm, tool evaluators: add Tool Output Utilization and Tool Call Success, and mark Task Completion, Task Adherence, Intent Resolution and Customer Satisfaction as preview. https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/agent-evaluators
- guide dai-llm, "need a judge model deployment": add "except Groundedness Pro and Document Retrieval, which need none". https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators
- Agentic retrieval in Foundry IQ: planning and answer synthesis are generally available in REST API 2026-10-01, and other parts are still in preview. Worth dating in the rag card. https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview
- The guardrails page says groundedness detection (preview) retires on April 30, 2027. https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview

## 3. Are the RAG facts right (chunking, embeddings, cosine, hybrid search, reranking, HNSW and IVF)?

### Takeaway

Yes. The RAG facts follow the Foundry IQ (Azure AI Search) docs closely: 512-token chunks with 25 percent overlap, RRF with k = 60, a semantic ranker over the top 50 with scores from 0 to 4, vector k set to 50, and security trimming with search.in. The worked RRF numbers recompute correctly. One wording point: the input limit of text-embedding-3-small is 8,191 tokens on the Azure page but 8,192 in OpenAI's guide. HNSW appears only as a name and IVF not at all.

### Cited Findings

FIX | guide/data-ai.js dai-llm, chunk step; q/llm.js llm-08 (E); t/llm.js llm-token (ex) | All three state the limit of text-embedding-3-small as exactly 8,191 tokens. That matches the Azure chunking page, but OpenAI's own embeddings guide gives 8,192 as the maximum input for all three embedding models. An interviewer who knows the OpenAI figure may question it. Low priority. | text-embedding-3-small accepts about 8,000 input tokens (8,191 in the Azure docs, 8,192 in OpenAI's guide). For llm-token ex: "so the roughly 8,000-token limit of text-embedding-3-small is about 6,000 words." | https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents and https://developers.openai.com/api/docs/guides/embeddings

OK | q/llm.js | llm-08; t/llm.js rag-chunking; guide dai-llm, chunk step | Start at 512 tokens (about 2,000 characters) with 25 percent overlap (128 tokens); Text Split defaults pages, 2000 and 500; overlap must be less than half the page length; sentence mode gave 13,361 chunks for the sample | https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents
OK | t/llm.js | llm-token (ex) | About 4 characters per token, so the limit is roughly 6,000 words | https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents
OK | q/llm.js | llm-05; t/llm.js rrf; guide dai-llm, fuse step | RRF adds 1/(rank + k) with k = 60, separate from the vector k; it uses positions, not raw scores; vector weights scale a list; 1/62 + 1/62 = 0.0323 against 1/61 = 0.0164 (recomputed) | https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking
OK | q/llm.js | llm-04; t/llm.js bm25, hybrid-search | Keyword search wins on product codes, jargon, dates and names because it matches exactly; hybrid runs search and vectorQueries in parallel and fuses them with RRF | https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
OK | q/llm.js | llm-06; t/llm.js semantic-ranker; guide dai-llm, rerank step | The semantic ranker reranks only the top 50; @search.rerankerScore runs from 0 to 4; captions and answers are verbatim, not generated; free monthly allowance | https://learn.microsoft.com/en-us/azure/search/semantic-search-overview
OK | q/llm.js | llm-06; t/llm.js semantic-ranker, hybrid-search; guide dai-llm | With semantic ranking over vectors, set k to 50 | https://learn.microsoft.com/en-us/azure/search/hybrid-search-how-to-query
OK | q/llm.js | llm-07; t/llm.js security-trimming; guide dai-llm, trim step | Group ids in a Collection(Edm.String) field that is filterable and not retrievable, filtered with search.in; the principal is just a string; built-in ACL support exists; not retrievable is not field-level security | https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search
OK | scen/debug.js | dai-dbg-s05 | Hybrid search fixes product-code misses; the groundedness and retrieval evaluators tell a retrieval failure from a generation failure | https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview and https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators
OK | t/aiml.js | embedding (data-ai text) | OpenAI recommends cosine similarity; its vectors have unit length, so a dot product gives the same value and cosine and Euclidean distance rank alike; text-embedding-3-small has 1,536 dimensions (3-large has 3,072) | https://developers.openai.com/api/docs/guides/embeddings
OK | t/aiml.js | embedding (main text) | Amazon Titan Text Embeddings V2 returns 1,024 numbers by default (512 and 256 also possible) | https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
OK | t/aiml.js | rag (data-ai text) | Foundry IQ docs describe classic RAG (hybrid search with semantic ranking) and agentic retrieval (an LLM plans subqueries over knowledge sources) | https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview

### Inferences

- The how-to page adds a detail behind "set k to 50": on API 2024-05-01-preview and later, k and maxTextRecallSize together should reach at least 50. The simple advice in the files is still safe.
- The two limits (8,191 and 8,192) are two docs describing the same model. "About 8,000 tokens" is the answer that cannot be wrong.

### Gaps

- HNSW and IVF: HNSW is named in t/llm.js hybrid-search but not explained, and IVF is missing. Azure AI Search offers HNSW (approximate) and exhaustive KNN (exact). IVF is an index that some other vector stores use. I did not fetch the vector ranking page in this pass, so verify before adding: https://learn.microsoft.com/en-us/azure/search/vector-search-ranking
- Cosine scores in Azure hybrid results range from 0.333 to 1.00. Not in the files; worth knowing when someone compares raw scores. https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking

## 4. Are the eval facts right (judge biases, pairwise and pointwise, golden sets, offline and online, retrieval metrics, faithfulness)?

### Takeaway

What the files cover is right. q/evals.js and t/evals.js match Anthropic's "Demystifying evals for AI agents". The Wilson interval numbers and the pass^k arithmetic recompute correctly. Online and offline evaluation appear as Foundry's continuous evaluation and pre-production evaluation, and faithfulness appears as groundedness. Judge biases, pairwise vs pointwise grading and the classic retrieval metrics (precision@k, recall@k, MRR) are not covered. nDCG appears only as an output of the Document Retrieval evaluator.

### Cited Findings

OK | q/evals.js | ev-01 to ev-07, ev-09, ev-11; t/evals.js eval-set, grader, rubric, outcome-check, pass-at-k, regression-set, passing-on | 20 to 50 simple tasks from real failures make a good start; pass@k and pass^k drift apart as k grows; 0.75 to the third power is about 42 percent; one-sided evals give one-sided optimization; grade the outcome, the final state in the environment; two domain experts should reach the same verdict on a good task; 0 percent pass@100 usually means a broken task; regression evals should pass nearly 100 percent and tasks graduate into them; calibrate model graders against human grading; track latency, tokens, cost per task and errors | https://www.anthropic.com/research/demystifying-evals-for-ai-agents
OK | q/evals.js | ev-08 | Wilson 95 percent intervals: 5 of 600 gives 0.36 to 1.94 percent; the upper bound for 12 of 600 is 3.46 percent | run
OK | q/evals.js | ev-02 | Its arithmetic recomputes | run
OK | q/evals.js | ev-10 | "It seems to work" (vibe-based) evaluation is named as an anti-pattern | https://developers.openai.com/api/docs/guides/evaluation-best-practices
OK | t/llm.js | continuous-evaluation (ex) | Sampling a share of live conversations and alerting on a falling pass rate is the documented pattern | https://learn.microsoft.com/en-us/azure/foundry/concepts/observability

### Inferences

- The files teach grader choice, task design and pass@k well. An AI engineer interview may also ask for retrieval metric definitions and judge biases, and those are the two holes.

### Gaps

- Judge biases (verified): Zheng et al. (2023) study position, verbosity and self-enhancement biases in LLM judges, and report that strong judges such as GPT-4 agree with human preferences over 80 percent of the time, about as often as humans agree with each other. https://arxiv.org/abs/2306.05685 . Suggested card text: "LLM judges favor the answer shown first (position bias), longer answers (verbosity bias) and answers from their own model (self-enhancement bias). Run each pairwise comparison in both orders, use a clear rubric, and judge with a different model from the one being graded." The last point is also in https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
- Pairwise vs pointwise: the same paper compares pairwise comparison with single-answer grading. I read only its abstract in this pass, so check the body before you quote details.
- precision@k, recall@k, MRR, nDCG: standard definitions, not fetched in this pass. precision@k is the share of the top k results that are relevant. recall@k is the share of all relevant items that appear in the top k. MRR is the average of 1 divided by the rank of the first relevant result. nDCG divides the ranking's discounted gain by the gain of the ideal ranking. A primary source to cite after checking: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ndcg_score.html

## 5. Are the classic ML facts right (precision, recall, F1, ROC AUC and PR AUC, cross-validation, leakage, regularization, bias and variance, gradient boosting)?

### Takeaway

The metric and leakage cards in t/aiml.js match scikit-learn. These cards and all of q/aiml.js are support-role items for the AWS job, mostly SageMaker and Bedrock. Besides the metric cards I checked two questions and one Bedrock quota card. The question cites a page that does not cover its claim, and the card leaves out the output-token burndown rate, which changes how fast Claude requests use up a Bedrock quota.

### Cited Findings

FIX | t/aiml.js | bedrock-token-quotas (more) | It says Bedrock reserves input plus max_tokens and "then corrects to actual use". That leaves out the burndown rate. At the end of a request Bedrock charges input tokens, cache write tokens, and output tokens times the model's burndown rate. For Anthropic Claude models the rate is listed on each model card (the page's example is 10x: 1 output token uses 10 tokens of quota). For OpenAI GPT-5.6 models on bedrock-runtime it is 10x. Other models are 1:1 unless their card says otherwise. | Input and output tokens both count. When a request starts, Bedrock reserves its input tokens plus max_tokens. When it ends, Bedrock charges the input tokens, the cache write tokens, and the output tokens times the model's burndown rate. Some models, including Anthropic Claude models, count each output token as several tokens of quota, and their model cards list the rate. So a large max_tokens and long answers both use up the quota early. Cross-Region inference has separate quotas. | https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html

OK | t/aiml.js | bedrock-token-quotas (ex) | 40 requests x (2,000 + 8,000) tokens = 400,000 tokens reserved per minute (recomputed; the start-of-request rule is right) | https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
OK | t/aiml.js | ml-precision, ml-recall, f1-score, ml-accuracy | Precision tp/(tp+fp), so 80 real of 100 flagged is 80 percent; recall tp/(tp+fn), so 40 caught of 50 is 80 percent; F1 is their harmonic mean; the F1 example of 0.18 recomputes | https://scikit-learn.org/stable/modules/model_evaluation.html
OK | t/aiml.js | ml-accuracy, f1-score, class-imbalance; q/aiml.js ml-03 | With very imbalanced classes accuracy misleads, so judge the model by precision, recall or F1 on the rare class | https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
OK | t/aiml.js | data-leakage | Tuning on the test set leaks knowledge of it into the model, so the score stops measuring generalization; shared rows and features known only after the event are the other causes (these two from knowledge) | https://scikit-learn.org/stable/modules/cross_validation.html
OK | t/aiml.js | overfitting, regularization | Validation error falls and then rises while training error keeps falling; L1, L2 and dropout penalties keep a model simpler, and too much causes underfitting | knowledge
OK | q/aiml.js | ml-21 (answer) | Input longer than the window is rejected with a 400 error, so retrying never helps; send only the relevant chunks | https://platform.claude.com/docs/en/build-with-claude/context-windows

### Inferences

- The burndown rule explains a support case: "we get 429s but CloudWatch shows we are under the token quota". With Claude models each output token can count several times.

### Gaps

- ROC AUC vs PR AUC is not compared anywhere. Suggested line: "On a rare class, ROC AUC can look good because false positives are divided by the many negatives. PR AUC (average precision) shows the precision you get at each recall, so use it when positives are rare." The scikit-learn page supports the second sentence. The first is the standard explanation and was not checked against a page here. https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
- Bias and variance, gradient boosting, and the cross-validation variants (stratified, grouped, time series splits) are missing or appear only in passing. The scikit-learn cross-validation page covers the variants: https://scikit-learn.org/stable/modules/cross_validation.html

## 6. Are the Python, pandas and live coding facts right?

### Takeaway

Yes. Every Python and pandas claim checked is right for pandas 3.0 (released January 21, 2026, needs Python 3.11 or later; the docs now show 3.1.2) and for Python 3.14 and 3.15. In pandas 3.0, Copy-on-Write is the only mode, chained assignment raises ChainedAssignmentError, SettingWithCopyWarning is gone, and merge keeps validate and adds left_anti and right_anti joins. Every live coding answer key I ran printed the stated result.

### Cited Findings

OK | q/python.js | py-14; t/python.js pandas-copy-on-write; guide dai-py | Copy-on-Write is the default and only mode in pandas 3.0; chained assignment never works and raises ChainedAssignmentError; assign with one .loc call; the old mode option is deprecated and does nothing | https://pandas.pydata.org/docs/user_guide/migration.html
OK | t/python.js | pandas-copy-on-write | SettingWithCopyWarning was removed in 3.0 | https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
OK | q/python.js | py-13; t/python.js pandas-merge-validate; guide dai-py | how defaults to inner; validate one_to_one, one_to_many, many_to_one or many_to_many raises MergeError (a subclass of ValueError) on a violation; indicator adds _merge with left_only, right_only and both; left_anti and right_anti were added in 3.0 | https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html
OK | t/python.js | pandas-groupby-agg; guide dai-py | groupby defaults to sort=True and dropna=True, so rows with a missing key drop out unless dropna=False | https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html
OK | t/python.js | pandas-nullable-int | The pandas 3 default str dtype uses NaN for missing values; Int64 holds pd.NA; int64 turns into float64 when NaN appears (the last two from knowledge; pandas is not installed here, so not run) | https://pandas.pydata.org/docs/user_guide/migration.html
OK | q/python.js | py-01; q/livecoding.js lc-13, lc-17; guide dai-py, cost table | list.append is O(1) amortized; insert and pop(0) are O(n); x in list is O(n); set and dict lookups are O(1) on average | https://docs.python.org/3/builtins/time-complexity.html
OK | guide/data-ai.js | dai-py; q/livecoding.js lc-03 | Dict order is insertion order, guaranteed since 3.7; changing a dict while looping raises RuntimeError or skips entries (doc and run) | https://docs.python.org/3/builtins/stdtypes.html#typesmapping
OK | guide/data-ai.js | dai-py; t/python.js py-counter, py-deque, py-json-load | most_common keeps first-seen order for equal counts; a full deque(maxlen=n) drops items from the other end; JSON keys come back as strings and tuples as lists; JSONDecodeError is a subclass of ValueError (all run) | https://docs.python.org/3/library/collections.html and https://docs.python.org/3/library/json.html
OK | t/python.js | py-gil; guide dai-py | Python 3.14 officially supports the free-threaded build (PEP 779); the single-threaded slowdown is roughly 5 to 10 percent; sys._is_gil_enabled() exists | https://docs.python.org/3/whatsnew/3.14.html
OK | t/python.js | py-aware-datetime; guide dai-py | datetime.utcnow() returns a naive value and is deprecated since 3.12, still present; comparing naive and aware values with < raises TypeError | https://docs.python.org/3/library/datetime.html
OK | q/python.js | py-02 to py-12; t/python.js py-mutable-default, py-late-binding, py-shallow-copy, py-sort-stability, py-generator, py-groupby, py-csv-dictreader, py-try-else-finally, py-defaultdict, py-hash-lookup | Defaults are created once; closures read the variable at call time; copy() is shallow; sorts are stable; a generator can be used once; itertools.groupby groups only neighbors; csv returns strings; zip(strict=True) exists since 3.10 | knowledge and run
OK | t/python.js | py-logging, pytest-fixture, pytest-parametrize | The default logging level is WARNING; the default fixture scope is function; teardown goes after yield | knowledge
OK | q/python.js | ae-py-01, ae-py-02 | 20 / 6 = 3.33 from a return inside the loop; a dict of running totals does the job of GROUP BY with SUM | run and knowledge
OK | q/livecoding.js | lc-02, lc-03, lc-04, lc-05, lc-06, lc-07, lc-10, lc-13, lc-15, lc-17, lc-18 | Every key reproduced: 200 rows in 3 calls; ['Herndon', 'Vienna']; [5, 0, 7]; 4, then 2 after cleaning; False; 13.64; IndexError, and 14 on a tie; 2 billion comparisons; about 3.2 billion; about 3.5 million steps against about 1,000 seconds for all pairs; 10 tests | run
OK | q/livecoding.js | lc-09, lc-14, lc-16, lc-19 | float('1,200.50') raises ValueError with that text; looping over a file is memory efficient; merging intervals needs a sort by start; a cycle in the parts data causes RecursionError | knowledge
OK | q/livecoding.js | lc-01 | The Cresta candidate finished the technical round in 30 minutes, did not ask questions or compare options as the instructions asked, and got no offer | https://richcareers.substack.com/p/an-engineer-passed-the-technical
OK | q/livecoding.js | lc-11 | Sierra candidates build for 2 hours with AI tools of their choice, then demo and review the work | https://sierra.ai/blog/the-ai-native-interview
OK | t/livecoding.js | all 11 cards | Binary search needs about 10 looks for 1,000 items and 20 for a million; BFS finds the fewest steps in an unweighted graph; a sliding window touches each item twice at most | knowledge

### Inferences

- pandas 3.0 also changed the groupby observed default to True for categorical keys. An interviewer who asks "what changed in pandas 3" may expect it, along with Copy-on-Write and the string dtype. https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html

### Gaps

- Integer division (// rounds toward minus infinity, so -7 // 2 is -4) is not in the files. The task listed it. Suggested source: https://docs.python.org/3/reference/expressions.html (not fetched in this pass).
- Python 3.15 adds frozendict (PEP 814). Optional. https://docs.python.org/3/whatsnew/3.15.html

## 7. Do the cited sources still load and support the claims?

### Takeaway

The URL scan found 108 unique addresses in these files. Two are token scopes, not sources (see below), and the other 106 all return HTTP 200. None is dead. Three redirect to new paths, two cite a page that does not hold their claim, one cites a classic-portal page that has a current version, and three Palantir pages load but could not be read by tools. `https://ai.azure.com/.default` and `https://management.azure.com/.default` turned up in the URL scan, but they are token scopes in llm-19 (the right answer and a wrong option), not sources.

### Cited Findings

SOURCE | q/llm.js | llm-06 | The advice to set vector k to 50 for semantic ranking is not on the cited semantic-search-overview page | https://learn.microsoft.com/en-us/azure/search/hybrid-search-how-to-query (add it next to the current link)
SOURCE | q/aiml.js | ml-21 | Cites the Claude context-windows page for a Bedrock ValidationException claim; that page describes the Claude API error (400 invalid_request_error), not Bedrock's | https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html (lists ValidationError, HTTP 400, when the input breaks Bedrock's constraints)
SOURCE | scen/debug.js | dai-dbg-s06 | Cites the foundry-classic quota page; it loads and says the same, but it belongs to the classic portal | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota
SOURCE | q/llm.js | llm-13 | https://modelcontextprotocol.io/docs/learn/architecture redirects to the dated page; works, but the dated link pins the protocol version the item describes | https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
SOURCE | q/livecoding.js | lc-05 | https://docs.python.org/3/library/stdtypes.html#str.strip redirects (built-in types moved under /3/builtins/ in the current docs) | https://docs.python.org/3/builtins/stdtypes.html#str.strip
SOURCE | q/livecoding.js | lc-19 | https://docs.python.org/3/library/exceptions.html#RecursionError redirects | https://docs.python.org/3/builtins/exceptions.html#RecursionError
SOURCE | q/livecoding.js | lc-08 | https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/ loads with the right title, but a script draws the text, so neither curl nor WebFetch could read the question the item quotes. Weak for checking, not dead | none found; the owner can confirm the quote in a browser
SOURCE | q/livecoding.js | lc-10, lc-12 | The Palantir pages writing-good-code and navigating-open-ended-questions load (HTTP 200) and are probably built the same way; I did not read them | none found; check in a browser

### Inferences

- The redirects work today. Updating them avoids a break if Python or MCP drops the old paths.

### Gaps

- ait-02 quotes the Amazon posting (https://atoz.amazon/en-us/jobs/job/10624392). The page loads, but I did not check the quote.

## 8. How much was checked, and what was not reached?

### Takeaway

Totals: 173 of the 305 items in scope checked (each guide section counted as one item). Claims checked: 220 facts are named in the 72 OK and 6 FIX lines above. The 2 guide sections and the term cards hold more small facts that I checked but did not list one by one, so the full total is roughly 250 to 300. Wrong: 1 (bedrock-token-quotas leaves out the burndown rate, so its "corrects to actual use" misleads). Outdated: 4 (temperature in the guide, temperature in the t/aiml card, gpt-4o in the llm-mesh example, "content filters" in dai-des-s05). Wording to tighten: 1 (8,191 vs 8,192, in 3 places). Sources replaced or added: 6 (llm-06 and ml-21 do not support their claim; dai-dbg-s06 has a current version of its page; llm-13, lc-05 and lc-19 redirect). Dead sources: 0. Unreadable by tools: 3 Palantir pages.

### Cited Findings

Coverage by file (checked of total):

- guide/data-ai.js: 2 of 9 sections (dai-llm, dai-py).
- q/llm.js: 20 of 20. t/llm.js: 31 of 31.
- q/evals.js: 11 of 11. t/evals.js: 7 of 7.
- q/python.js: 16 of 16. t/python.js: 22 of 22.
- q/livecoding.js: 19 of 19 (for lc-08, lc-10 and lc-12 the answer logic was checked but the Palantir quotes were not). t/livecoding.js: 11 of 11.
- q/aitools.js: 5 of 10 (ait-01, ait-03, ait-04, ait-06 and ait-10, against the OWASP Top 10 for LLMs 2026 pages LLM01, LLM02, LLM03, LLM04 and LLM07, for example https://genai.owasp.org/llm2026/llm042026-supply-chain/ for slopsquatting). t/aitools.js: 2 of 4 (ai-overreliance, package-hallucination, against the same pages).
- q/aiml.js: 2 of 24 (ml-03, ml-21). t/aiml.js: 14 of 62 (ml-precision, ml-recall, f1-score, ml-accuracy, class-imbalance, overfitting, regularization, data-leakage, temperature, embedding, rag, fine-tuning, hallucination, bedrock-token-quotas).
- q/dsml.js: 4 of 13 (ds-03, ds-07 in part, ds-12, ds-13, against https://doc.dataiku.com/dss/latest/flow/building-datasets.html, https://doc.dataiku.com/dss/latest/metrics-check-data-quality/data-quality-rules.html, https://doc.dataiku.com/dss/latest/generative-ai/guardrails/pii-detection.html and https://doc.dataiku.com/dss/latest/mlops/external-models/index.html). t/dsml.js: 3 of 26 (llm-mesh, guardrail for its PII part, external-model).
- scen/: 4 of 20 data-ai scenarios (dai-dbg-s05, dai-dbg-s06, dai-des-s05, dai-rk-s02).

How the claims were checked: most of the 220 against the vendor page on the line. About 30 wholly or partly by running code on Python 3.14.2 (the live coding keys, the Counter, deque, dict and JSON behavior, and the Wilson intervals), plus the arithmetic in llm-05, dai-dbg-s06 and bedrock-token-quotas. About 20 from knowledge only and 10 from knowledge plus a run, each marked "knowledge" on its line.

### Inferences

- The material the data-ai role needs most (LLM apps, Foundry, RAG, evals, Python) is now fully checked and in good shape. The fixes are small and fast to apply.
- Fastest wins: the temperature row and card (an interviewer is likely to probe it), then the gpt-4o example, then the dai-des-s05 term.

### Gaps

Not reached (132 items):

- guide/data-ai.js: dai-sql, dai-mod, dai-pipe, dai-dbt, dai-strm, dai-cloud, dai-ops. These hold version-sensitive claims that are worth a separate pass, for example "dbt v2 is the current default install, written in Rust", Airflow 3.x and Kafka 4.x details.
- scen/: dai-dbg-s01 to s04, dai-des-s01 to s04, dai-rk-s01, dai-sql-s01 to s07 (data engineering and SQL).
- q/aitools.js: ait-02, ait-05, ait-08, ait-09, ait-11. t/aitools.js: ai-agent, log-redaction.
- q/aiml.js: the 22 items other than ml-03 and ml-21 (SageMaker and Bedrock, support role).
- t/aiml.js: the 48 cards other than those listed above. Also, the support text in t/llm.js context-window quotes the Bedrock message "Input is too long for requested model", which is not on the Bedrock error page I read. Not checked.
- q/dsml.js: ds-01, ds-02, ds-04, ds-05, ds-06, ds-08, ds-09, ds-10, ds-11. t/dsml.js: the 23 cards other than those listed.
