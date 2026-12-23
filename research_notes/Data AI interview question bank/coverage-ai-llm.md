# How well the study site covers the reported LLM, RAG, agent and eval questions (checked 2026-12-23)

This note scores each row of `ai-llm.md` in this folder against the study site in `site/data/`. The site was read on 2026-12-23 between about 12:40 and 13:10. That includes the four sections that `site/data/guide/posting-skills.js` gained at 12:55 (`psk-frameworks`, `psk-torch`, `psk-aicode`, `psk-review`). Other sessions were editing the site while this check ran, so anything added after 13:10 is not counted. No site file was changed.

## How the scores work

- **Covered**: an item teaches the same skill with the same twist, at the depth the row asks, including the follow-ups that were reported. Where a row reports no follow-ups, the usual follow-up chain for its topic from the summary of `ai-llm.md` is used. A row still counts as Covered when one or two minor steps of that chain are thin; the "What is missing" column names them.
- **Shallow**: the topic is on the site (a term card, a definition, a guide paragraph or an easier exercise), but the twist or a reported follow-up is only touched.
- **Missing**: no item teaches the skill.
- **Missing (lab only)**: a research-level question (attention math, RoPE, RLHF and its variants, quantization, speculative decoding, GPU batching) asked by a model lab, a big tech model team or an LLM core team. These rows are scored, but they matter only for applications to those teams.
- **Not scored**: AI-022 and AI-044 record only that a round happened, with no question, so there is nothing to score. AI-074 (undated), AI-076 (outside the US) and AI-081 (undated) are not counted in the bank and are left out here too.
- **Topic tag** is the first tag the bank gives the row.
- **Role tag missing on** names the best items for the row that are not tagged for the `data-ai` role. Most of them are in the `design` and `se` interview guides, which are tagged `solutions` only. The subjects `rag`, `agents`, `aieval` and `aicost` still link to them from their subject pages.
- Item ids: `dai-llm`, `ai-rnd`, `sol-evals`, `sup-ml` and `psk-*` are study guide sections. `design#rag` is a topic of the interview guide `design`, and `se#manager` a topic of the guide `se`. `llm-04`, `ev-18`, `ml-24`, `ait-12`, `design-30` and `lc-11` are quiz questions. `dai-code-s01` and the other `dai-*-s*` ids are scenarios. Lower-case words such as `bm25` or `hnsw` are term cards.

## At a glance

- 114 rows were scored. 51 are Covered (45%), 37 Shallow (32%) and 26 Missing (23%). 13 of the 26 Missing rows are lab only.
- Leave out the lab only rows and 101 remain: 51 Covered (50%), 37 Shallow (37%) and 13 Missing (13%).
- Strong areas: RAG basics, retrieval metrics, evaluation pipelines, agent limits and tool failures, hallucination, RAG versus fine-tuning, AI-assisted coding, retries and async calls.
- The biggest gaps:
  - Transformers and attention: 10 rows, none Covered.
  - LLM system design with streaming, fallback models and scaling: 8 rows, none Covered.
  - Product sense for AI features: 5 rows, none Covered.
  - Building an agent in a take-home: no exercise writes the tool loop.
  - Prompt writing: 2 rows, no guide or exercise.
- Without the four `psk-*` sections added at 12:55, the counts would be 50 Covered, 37 Shallow and 27 Missing. `psk-frameworks` lifts AI-021 to Covered and AI-033 to Shallow.
- Part 5 scores the file again after the `aieng` and `coding` interview guides were added later the same day. After them, 91 rows are Covered, 21 Shallow and 2 Missing (86, 13 and 2 without the lab only rows).
- Part 6 is the final score, after a second pass on the `aieng` guide: 106 Covered, 8 Shallow and 0 Missing. Without the lab only rows, all 101 are Covered. The 8 Shallow rows are all lab only.

## 1. The questions, one by one

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| AI-001 | llm-guardrails-safety | design-30, llm-12, ait-14, human-approval, least-privilege-agent, design#guardrails | Covered | Nothing at the depth of a test item | design#guardrails |
| AI-002 | new:api-reliability | dai-code-s02, design#s-refund | Covered | None | design#s-refund |
| AI-003 | new:async-api-coding | dai-code-s03, dai-py | Covered | None | None |
| AI-004 | rag-design | dai-llm (RAG on Foundry IQ), design#rag, dai-des-s05, llm-04, llm-06, llm-08, design#aieval | Covered | How to choose an embedding model is thin | design#rag, design#aieval |
| AI-005 | new:project-deep-dive | ai-rnd (six-step walk-through of an AI system), se#manager, se#present, design#aieval | Covered | None | se#manager, se#present |
| AI-006 | agent-failure | design-31, design#agents (what breaks), dai-llm (cap retries and steps), llm-10 | Covered | Detecting a repeated action is shown only as the same search run again | design#agents |
| AI-007 | llm-guardrails-safety | ait-03, llm-16, log-redaction, dai-llm (safety), dai-des-s05, design-18, design#s-review | Covered | Swapping personal data for placeholders and putting it back after the call is not shown | design#s-review |
| AI-008 | llm-cost-latency | ev-11, ev-10, design#modelcost (follow-ups on slow answers and choosing a model) | Covered | None | design#modelcost |
| AI-009 | ai-takehome | llm-09, llm-10, dai-llm (agents and tool use), design#agents, psk-frameworks, se#takehome, design-53 | Shallow | No exercise builds the tool loop itself, and none shows how to cut a support agent down to a few hours of work | design#agents, se#takehome |
| AI-010 | llm-monitoring | agent-tracing, llm-17, llm-16, design#aieval (month three), psk-frameworks (tracing), se#ss-21 | Shallow | No list of production metrics or dashboards (outcome, quality, latency, cost, tool errors, alerts) | design#aieval, se#ss-21 |
| AI-011 | agent-memory | dai-code-s07 | Covered | None | None |
| AI-012 | ai-takehome | as AI-009 | Shallow | As AI-009 | design#agents, se#takehome |
| AI-013 | agent-design | design#agents, design#s-emails, design-29, psk-frameworks (state and memory) | Shallow | The repeated follow-up (where the data lives, and which database) has no answer: no item names a store for runs, steps and the audit log | design#agents, design#s-emails |
| AI-014 | llm-evals | design#b-ai-wrong, design#aieval, ev-12, ev-13, ev-07, ev-15 | Covered | None | design#b-ai-wrong, design#aieval |
| AI-015 | ai-takehome | sup-web-cases (cases 19 and 20 on streams), dai-code-s03 | Missing | Streaming audio as it arrives, several speakers at once, making it faster | sup-web-cases |
| AI-016 | llm-system-design | llm-20, dai-dbg-s06, dai-code-s02, sup-web-cases (cases 19 and 20), design#modelcost | Shallow | No design for streamed answers, a fallback model on a rate limit, streams behind a load balancer, or when to save chat messages | sup-web-cases, design#modelcost |
| AI-017 | new:project-deep-dive | se#manager, ai-rnd | Shallow | Shared platform versus custom per customer, a version per customer, when to migrate | se#manager |
| AI-018 | rag-chunking | llm-08, rag-chunking, bm25, embedding, ev-18 | Shallow | No coding exercise that chunks documents and returns the 3 best in order | None |
| AI-019 | llm-system-design | design#rag, design#agents, psk-frameworks (memory), dai-code-s07, hnsw, design-16 | Shallow | Memory and security are covered, but the follow-up on scaling the store (replicas, partitions, re-embedding) has no answer | design#rag, design#agents |
| AI-020 | llm-embeddings | bm25, hybrid-search, hnsw, ivf-index, exhaustive-knn, llm-25 | Shallow | No side-by-side of what an inverted index stores and what a vector index stores, and how each is searched | None |
| AI-021 | agent-design | ai-agent, design#agents (five levels), ait-12, psk-frameworks | Covered | None (psk-frameworks is tagged Can skip) | design#agents |
| AI-022 | agent-design | (the round is recorded, but no question) | Not scored | | |
| AI-023 | rag-design | rag, dai-llm, design#rag | Covered | None | design#rag |
| AI-024 | llm-attention | neural networks appear only in passing, in the regularization card | Missing | What a transformer is: no page explains it | regularization |
| AI-025 | llm-embeddings | embedding, ml-25, llm-04 | Shallow | No exercise that embeds two kinds of records and matches them with a tuned threshold | None |
| AI-026 | new:ai-assisted-coding | lc-11, dai-code-s05, psk-aicode, ait-02, se#aicoding, dai-py | Covered | None | se#aicoding |
| AI-027 | ai-takehome | se#takehome, bi#takehome, design-53, ait-02, subject design-defend | Covered | None | se#takehome, bi#takehome |
| AI-028 | agent-failure | design#agents (compounding errors, why not several agents, tracing), design-32, ev-03, agent-tracing, psk-frameworks | Covered | None | design#agents |
| AI-029 | llm-evals | design#aieval, ev-01, ev-11, design#modelcost (choosing between two models) | Covered | No current overview of model families across providers | design#aieval, design#modelcost |
| AI-030 | rag-design | dai-llm, design#rag, dai-des-s05, ev-18 | Covered | Embedding model choice and index scaling are thin | design#rag |
| AI-031 | agent-design | design#agents, dai-llm, psk-frameworks, design-29 to design-33 | Covered | None | design#agents |
| AI-032 | llm-system-design | none | Missing | Recommendation systems: candidates, ranking, offline and online measures, cold start | |
| AI-033 | new:frameworks | psk-frameworks | Shallow | LlamaIndex is only named; no trade-off between a retrieval framework and an orchestration framework | None |
| AI-034 | agent-tools-mcp | mcp, llm-13, ait-15, ait-16, dai-llm (MCP), design#agents (deep notes) | Shallow | No trade-off answer: when plain tool calls are enough, and what MCP costs (another process or hop, its own auth, trust in the server) | design#agents |
| AI-035 | llm-attention | fine-tuning, llm-02, design#w-finetune, psk-torch | Shallow | The transformer part is missing, and fine-tuning is taught only as a choice, not how it is done | design#w-finetune |
| AI-036 | agent-design | design#agents, design#guardrails (insurer approval tiers), design#s-refund, design-30, design-48 | Covered | None | design#agents, design#guardrails, design#s-refund |
| AI-037 | llm-hallucination | ait-09, ait-01, ml-18, design#b-ai-wrong, groundedness-evaluator, dai-dbg-s05 | Covered | None | design#b-ai-wrong |
| AI-038 | agent-design | design#agents (worked agent), dai-llm, design#guardrails | Covered | None | design#agents, design#guardrails |
| AI-039 | llm-evals | design#aieval, dai-code-s01, ev-05, ev-12, ev-14, llm-17, dai-rk-s02 | Covered | None | design#aieval |
| AI-040 | agent-tools-mcp | llm-13, mcp, ait-15, ait-16, dai-llm | Covered | None | None |
| AI-041 | new:rlhf-alignment | none | Missing (lab only) | RLHF, reward models, DPO | |
| AI-042 | new:ab-testing | ana-stats, ana-k01, dai-rk-s02 | Covered | None | ana-stats, ana-k01 |
| AI-043 | new:project-deep-dive | ai-rnd, se#manager, se#present | Covered | None | se#manager, se#present |
| AI-044 | agent-design | (the rounds are recorded, but no question) | Not scored | | |
| AI-045 | ai-product-sense | none | Missing | A short, honest view of where AI is going, tied to the employer | |
| AI-046 | llm-attention | design#agents for the agent part only | Missing | The math behind the transformer | design#agents |
| AI-047 | ai-product-sense | ait-12, design-29, design#agents (five levels), ae-aid (checks on AI-written SQL) | Shallow | The ladder starts at one model call: no "no model at all" option, and no way to prove with numbers that the LLM earns its place | design#agents, ae-aid |
| AI-048 | ai-takehome | llm-01, design#agents (worked agent), design-32, lc-08 | Shallow | No build practice for a chat app that books from plain language (extract the details, confirm, then book, demo) | design#agents |
| AI-049 | agent-design | design-18, design-48, psk-health, design#c-health, design#agents | Shallow | No build practice; for a hospital, only the privacy rules are covered | design#c-health, design#agents |
| AI-050 | llm-prompting | system-prompt, structured-outputs, llm-01, dai-llm (LLM basics) | Shallow | No prompt-writing guide or exercise | None |
| AI-051 | llm-finetune-vs-rag | fine-tuning, psk-torch (names LoRA once) | Missing (lab only) | LoRA and its math | |
| AI-052 | llm-cost-latency | none | Missing (lab only) | Quantization | |
| AI-053 | llm-cost-latency | none | Missing (lab only) | Speculative decoding | |
| AI-054 | llm-attention | none | Missing (lab only) | Attention math | |
| AI-055 | llm-evals | eval-set, design#aieval | Missing | No item names a public benchmark or says what benchmarks are good and bad for | |
| AI-056 | llm-attention | none | Missing (lab only) | RoPE and LLM architecture | |
| AI-057 | new:rlhf-alignment | none | Missing (lab only) | GRPO | |
| AI-058 | ml-basics | psk-torch (tensors only) | Missing (lab only) | Nearest neighbor in vector form, written as a forward pass | |
| AI-059 | llm-system-design | sup-web-cases (cases 19 and 20) | Shallow | Only a support case about a stream that breaks; no design for streaming model output at scale | sup-web-cases |
| AI-060 | llm-system-design | design#apidesign (long jobs), long-running-operation | Shallow | The job pattern is there, but nothing on long AI jobs: a GPU queue, progress, cost, where results are kept | design#apidesign, long-running-operation |
| AI-061 | rag-design | dai-llm, design#rag, ai-rnd | Covered | None | design#rag |
| AI-062 | llm-prompting | as AI-050 | Shallow | No checklist for a long prompt and no live practice | None |
| AI-063 | rag-design | dai-llm, llm-08, llm-25, hnsw, ai-rnd | Covered | None | None |
| AI-064 | llm-attention | none | Missing | Self-attention in code (NumPy or PyTorch) | |
| AI-065 | llm-cost-latency | llm-03, llm-22, design-34, design#modelcost, llm-20, dai-code-s03, llm-18 | Shallow | No streaming or time to first token, no checks run alongside the model call, no concurrency limit per customer | design#modelcost |
| AI-066 | agent-design | psk-frameworks (state, nodes, edges), design#agents (workflow versus agent) | Shallow | ReAct is never named; routing between a model, retrieval and the LLM is only defined, with no worked example | design#agents |
| AI-067 | rag-retrieval-rerank | llm-04, design-28, dai-dbg-s05, llm-05, llm-08, dai-llm | Shallow | The follow-up on how to choose the embedding model and the chunk size by measuring has no answer | None |
| AI-068 | llm-evals | ev-18, ev-19, ev-01, ev-07, ev-13, design#aieval, design#rag | Covered | None | design#aieval, design#rag |
| AI-069 | llm-hallucination | ev-08, llm-12, dai-des-s05 (effective dates), design#w-human | Shallow | No rule for which source wins when a model's output and the documents disagree | design#w-human |
| AI-070 | llm-hallucination | dai-dbg-s05, dai-des-s05, ml-18, design#rag | Covered | None | design#rag |
| AI-071 | agent-failure | llm-10, dai-code-s03, dai-code-s02, design#agents | Covered | None | design#agents |
| AI-072 | rag-chunking | llm-08, rag-chunking, vector-database, hnsw, dai-des-s05 | Covered | None | vector-database |
| AI-073 | llm-basics | temperature, ml-24, dai-llm (LLM basics) | Covered | Part 4 has a note on the sampling wording | None |
| AI-075 | llm-attention | none | Missing | Transformers compared with RNNs and LSTMs | |
| AI-077 | rag-design | design#rag (slow and expensive), dai-llm, dai-des-s05, hnsw | Shallow | Scaling: replicas and partitions, ingestion that only processes changes, caching, filters for many customers | design#rag |
| AI-078 | rag-design | dai-llm, design#rag, the llm quiz | Covered | None | design#rag |
| AI-079 | rag-design | dai-llm, design#rag, the llm quiz | Covered | None | design#rag |
| AI-080 | rag-design | dai-llm, design#rag, llm-17, agent-tracing, dai-cloud | Shallow | What to trace and measure in production, and when to alert | design#rag |
| AI-082 | rag-design | dai-llm, design#rag, dai-des-s05, dai-dbg-s05, design-16, llm-02, llm-17 | Covered | Duplicate documents are not handled | design#rag |
| AI-083 | llm-hallucination | ml-18, dai-llm, dai-des-s05, groundedness-evaluator, dai-code-s01, design-32, ev-08 | Covered | None | None |
| AI-084 | rag-design | dai-llm, design#rag, dai-des-s05 | Covered | None | design#rag |
| AI-085 | llm-attention | none | Missing (lab only) | A custom attention mechanism | |
| AI-086 | llm-attention | none | Missing (lab only) | Self-attention, its cost, faster variants | |
| AI-087 | llm-basics | top-p (sampling only) | Missing | Greedy and beam search | top-p |
| AI-088 | llm-attention | none | Missing (lab only) | Transformer internals and the KV cache | |
| AI-089 | llm-cost-latency | llm-21 (a provider's batch API, a different thing) | Missing (lab only) | Grouping live requests into batches on one GPU | |
| AI-090 | llm-system-design | llm-21 | Missing (lab only) | An API for batched sampling | |
| AI-091 | agent-design | design#agents, design#guardrails, design#modelcost, design-34, dai-llm | Covered | None | design#agents, design#guardrails, design#modelcost |
| AI-092 | rag-design | rag, dai-llm, design#rag | Covered | None | design#rag |
| AI-093 | llm-hallucination | design#b-ai-wrong, dai-dbg-s05, ev-08, design#guardrails, design#w-human | Covered | None | design#b-ai-wrong, design#guardrails |
| AI-094 | llm-finetune-vs-rag | llm-02, design#w-finetune | Missing | A product strategy for a fine-tuning offering | |
| AI-095 | llm-guardrails-safety | design#guardrails, llm-18, foundry-guardrails, ml-26, dai-llm (safety) | Shallow | Safety in a consumer app: minors, self-harm, abuse at scale, user reports, answers refused for no good reason | design#guardrails |
| AI-096 | llm-system-design | none | Missing | Designing a model playground (settings, saved prompts, streaming, keys, rate limits) | |
| AI-097 | rag-chunking | dai-des-s05 (headings, whole tables), rag-chunking, design#s-grants (scanned pages) | Shallow | Parsing each file type, OCR and layout, metadata, files that fail to parse | design#s-grants |
| AI-098 | agent-design | design#agents, design#v-ai-support, design#s-refund, design-30, llm-12 | Covered | None | design#agents, design#v-ai-support, design#s-refund |
| AI-099 | agent-tools-mcp | llm-13, ait-10, design#s-review, subject design-connect, design#agents | Covered | None | design#s-review |
| AI-100 | new:project-deep-dive | ai-rnd, design#agents | Covered | None | design#agents |
| AI-101 | llm-system-design | presigned and multipart uploads in the web and design guides, context-window, ml-21 | Shallow | Nothing on handling a large upload on the AI side: limits, parsing, chunking, token budget, malware scan | web guide (support), design guide |
| AI-102 | new:api-reliability | dai-code-s02, dai-code-s03, lc-08 | Covered | The two exercises are separate: none adds async retries to code that already exists | None |
| AI-103 | ai-product-sense | ait-08, ev-10, design#aieval (signals from users), guardrail-metric | Shallow | No set of metrics for an AI feature: an outcome, quality guardrails, cost and time per task | design#aieval, guardrail-metric |
| AI-104 | ai-product-sense | none | Missing | A view on which generative AI skills matter next | |
| AI-105 | llm-finetune-vs-rag | llm-02, design#w-finetune, fine-tuning, rag | Covered | None | design#w-finetune |
| AI-106 | llm-finetune-vs-rag | design#w-finetune, llm-02 | Covered | None | design#w-finetune |
| AI-107 | llm-hallucination | design#b-ai-wrong, dai-dbg-s05, ev-13 | Covered | None | design#b-ai-wrong |
| AI-108 | llm-basics | temperature, top-p, ml-24 | Shallow | No prompt techniques for variety; the top-p card is not tagged data-ai | top-p |
| AI-109 | llm-finetune-vs-rag | ml-04, design#aieval, fine-tuning | Shallow | Synthetic data: when it helps and how it misleads | design#aieval |
| AI-110 | llm-evals | ev-11, design#modelcost, design#aieval | Shallow | Serving efficiency: tokens per second, time to first token, GPU use | design#modelcost |
| AI-111 | llm-evals | none on hiring bias | Missing | Testing a hiring tool for bias, and the rules for such tools | |
| AI-112 | ai-product-sense | ev-13, design#aieval | Shallow | A way to find out why users call a feature useless: who they are, what job they hired it for, which failures | design#aieval |
| AI-113 | ai-governance | design#guardrails (launch ladder, how many good cases are enough), ev-08, design#aieval | Covered | None | design#guardrails, design#aieval |
| AI-114 | new:async-api-coding | dai-code-s03, design#apidesign, long-running-operation, sup-web-cases | Shallow | In code: turn a normal endpoint into a stream, cancel the work when the user leaves, job states | design#apidesign, long-running-operation, sup-web-cases |
| AI-115 | llm-cost-latency | dai-code-s03, llm-21, dai-py | Covered | Cleaning text for fine-tuning is not shown | None |
| AI-116 | ai-takehome | dai-code-s01, design#aieval, psk-frameworks (testing an agent), llm-09 | Shallow | The evaluation half is covered; no exercise writes a multi-step agent | design#aieval |
| AI-117 | agent-design | design#agents, design#s-emails, design-29 to design-33 | Shallow | The graded prompt for each step is not taught | design#agents, design#s-emails |
| AI-118 | new:ai-assisted-coding | psk-review (names this kind of round), dai-code-s05, lc-11, psk-aicode | Covered | None | None |
| AI-119 | new:ai-assisted-coding | psk-aicode, dai-code-s05, lc-08, psk-review, se#takehome | Covered | None | se#takehome |

## 2. Counts

Overall, 114 rows scored: 51 Covered, 37 Shallow, 26 Missing (13 of them lab only). 2 rows not scored.

| Topic tag | Rows | Covered | Shallow | Missing | of the Missing, lab only |
|---|---|---|---|---|---|
| llm-attention | 10 | 0 | 1 | 9 | 5 |
| llm-system-design | 8 | 0 | 5 | 3 | 1 |
| ai-takehome | 6 | 1 | 4 | 1 | 0 |
| ai-product-sense | 5 | 0 | 3 | 2 | 0 |
| agent-design | 10 (plus 2 not scored) | 6 | 4 | 0 | 0 |
| llm-cost-latency | 6 | 2 | 1 | 3 | 3 |
| llm-evals | 7 | 4 | 1 | 2 | 0 |
| llm-finetune-vs-rag | 5 | 2 | 1 | 2 | 1 |
| rag-design | 12 | 10 | 2 | 0 | 0 |
| llm-hallucination | 6 | 5 | 1 | 0 | 0 |
| new:project-deep-dive | 4 | 3 | 1 | 0 | 0 |
| rag-chunking | 3 | 1 | 2 | 0 | 0 |
| llm-basics | 3 | 1 | 1 | 1 | 0 |
| llm-guardrails-safety | 3 | 2 | 1 | 0 | 0 |
| agent-tools-mcp | 3 | 2 | 1 | 0 | 0 |
| agent-failure | 3 | 3 | 0 | 0 | 0 |
| new:ai-assisted-coding | 3 | 3 | 0 | 0 | 0 |
| llm-embeddings | 2 | 0 | 2 | 0 | 0 |
| llm-prompting | 2 | 0 | 2 | 0 | 0 |
| new:rlhf-alignment | 2 | 0 | 0 | 2 | 2 |
| new:async-api-coding | 2 | 1 | 1 | 0 | 0 |
| new:api-reliability | 2 | 2 | 0 | 0 | 0 |
| llm-monitoring | 1 | 0 | 1 | 0 | 0 |
| new:frameworks | 1 | 0 | 1 | 0 | 0 |
| rag-retrieval-rerank | 1 | 0 | 1 | 0 | 0 |
| ml-basics | 1 | 0 | 0 | 1 | 1 |
| agent-memory | 1 | 1 | 0 | 0 | 0 |
| new:ab-testing | 1 | 1 | 0 | 0 | 0 |
| ai-governance | 1 | 1 | 0 | 0 | 0 |
| **All** | **114** | **51** | **37** | **26** | **13** |

Role tags: for 76 of the 114 rows, at least one of the best items is not tagged `data-ai`. Most often these are `design#rag`, `design#agents`, `design#guardrails`, `design#aieval`, `design#modelcost`, `design#b-ai-wrong`, `design#w-finetune` and `se#takehome`, all tagged `solutions` only. Others are `sup-web-cases` cases 19 and 20 and the `top-p` and `vector-database` cards (tagged `support` only), and `ana-stats` and `ana-k01` (tagged for analyst roles). Adding `data-ai` to those items would put them in front of the `data-ai` role.

## 3. The gaps, largest first

Tags are ordered by Missing plus Shallow rows. When two tags tie, the one with more Missing rows that are not lab only comes first. Each entry gives the opening question, the follow-ups, a short correct answer at each level, where the new or deeper item belongs, and the subject on `subject.html?id=` that it fits. The suggested tags (More important, Less important, Can skip) are for the `data-ai` role.

### 3.1 llm-attention: transformers and attention (10 rows: AI-024, 035, 046, 054, 056, 064, 075, 085, 086, 088)

- **Opening: "What is a transformer?"** A neural network that turns each token into a vector and passes the vectors through a stack of layers. Each layer has self-attention, where every token weighs every earlier token to build its new vector, and a small feed-forward network, with residual connections and normalization. Chat LLMs are decoder-only transformers trained to predict the next token. *Less important.*
- **Follow-up: "Why did transformers replace RNNs and LSTMs?"** An RNN reads one token at a time, so training can't run in parallel over a sequence, and it loses track of words far back. An LSTM adds gates that keep memory longer, but it is still sequential. Attention looks at all positions at once, so it trains in parallel and links distant words directly. *Less important.*
- **Follow-up: "Write self-attention, with the math."** Multiply the token vectors by three learned matrices to get queries Q, keys K and values V. The output is softmax(Q K^T / sqrt(d_k)) V. A causal mask stops each token from looking ahead, and several heads run side by side and are joined. In NumPy, that is about 10 lines. *Less important. The live coding version was asked outside model labs too (Infosys).*
- **Follow-up (lab only): "What does it cost, and what is the KV cache?"** Attention over n tokens costs time in proportion to n squared, and the score matrix needs memory in proportion to n squared. FlashAttention computes the same result with fewer memory reads; sliding-window and sparse attention look at fewer tokens; grouped-query attention lets several heads share keys and values. While the model writes, it keeps the keys and values of past tokens in a KV cache, so each new token attends to the cache instead of recomputing the whole text. The cache grows with context length and batch size. RoPE (rotary position embeddings) rotates queries and keys by an angle that depends on position, so their dot product depends on how far apart two tokens are. *Can skip unless applying to a model lab.*
- **Where:** a new part "How an LLM works inside" in `site/data/guide/data-ai.js` (section `dai-llm`), or a deeper `psk-torch`; a script scenario for self-attention in NumPy in `site/data/scen/code.js`; quiz items in `site/data/q/aiml.js`. **Subject:** `ml`.

### 3.2 llm-system-design: streaming chat, fallback models and scale (8 rows: AI-016, 019, 032, 059, 060, 090, 096, 101)

- **Opening: "Design a chatbot that streams its answers and switches to another model when it hits the token rate limit."** The browser opens one streaming response (server-sent events) from a chat service, and the service calls the model with streaming on and passes each piece of text through. A limiter counts tokens per minute for each model. On a 429, or when the budget is nearly used up, the service sends the same request to a fallback model or provider, but only before the first token has gone out, and it records which model answered. *More important.*
- **Follow-up: "How does streaming work behind a load balancer?"** Each stream is one long HTTP response, so it needs no sticky sessions. But every proxy on the way must pass the data through without buffering it (for example `proxy_buffering off` in nginx), and its idle timeout must be longer than the longest pause between events. A comment line sent every 15 to 30 seconds keeps the stream alive. Size the service by the number of open streams, not by requests per second. *More important.*
- **Follow-up: "Where do you store the chat, and do you write per message or at the end?"** Save the user's message before calling the model, and save the answer when the stream ends, with a status of complete, cut off or failed. Then a crash in the middle of a stream never loses the question, and the history never shows half an answer as if it were finished. A table keyed by conversation and turn, in PostgreSQL, is enough for most products. *More important.*
- **Follow-up: "The user closes the tab in the middle of an answer. What now?"** Cancel the call to the model so that it stops writing text nobody will read. Save the partial answer, marked as cut off. If a 429 arrives after some text was already sent, don't switch models in silence: end that answer and retry the whole turn. *Less important.*
- **Also missing in this tag:**
  - A recommendation system (AI-032): a first stage pulls a few hundred candidates, for example by embedding similarity from a nearest-neighbor index. A ranking model then orders them using features of the user and the item. Offline it is judged by recall at k and NDCG, online by an A/B test on engagement, and new users or items start from popular items and item content.
  - Large uploads (AI-101), long AI jobs (AI-060) and a playground (AI-096). The job pattern is already in `design#apidesign`.
- **Where:** a new design scenario in `site/data/scen/design.js`; a term card for token streaming in `site/data/t/llm.js`; tag `sup-web-cases` cases 19 and 20 for `data-ai` too. **Subject:** `aicost` for speed and fallbacks; `design-blocks` for the load balancer and limits.

### 3.3 ai-product-sense: when an LLM is worth it, and how to measure an AI feature (5 rows: AI-045, 047, 103, 104, 112)

- **Opening: "Why does this need an LLM, when if-else rules could map each request to an API call?"** If requests come from a short, fixed list, rules are cheaper, faster and easier to test, and they should win. An LLM earns its place when people phrase things in many ways and the long tail is large. Prove it on real requests: the share that rules parse correctly against the share the model gets right, and the cost and time per request of each. *More important.*
- **Follow-up: "How would you define success metrics for an AI feature?"**
  - One outcome tied to what the user wants done, such as a ticket solved without a person.
  - Quality guardrails: the error rate on a sampled set, hand-overs and complaints.
  - Cost and time per successful task.
  - Set the bar for launch before the test. *More important.*
- **Follow-up: "Users call the feature useless. How do you fix it?"** Read 50 to 100 real sessions and sort what went wrong into a few groups (error analysis). Ask whether the problem is quality, the wrong job, or people not finding the feature. Fix the biggest group first, then check the outcome metric with an A/B test. *Less important.*
- **Follow-up: "What is your vision for AI?" (AI-045, AI-104)** Keep it short, specific and modest. Models are moving from answering to doing work inside tools under human control, and the hard parts now are evaluation, trust and cost. Then tie that to the employer's product. *Less important.*
- **Where:** give `ait-12` and `design-29` a "no model at all" option; add a product part to `ai-rnd` in `site/data/guide/ai-rounds.js`; new questions in `site/data/q/evals.js`. **Subject:** `aieval` for the metrics; `agents` for when not to use a model.

### 3.4 ai-takehome: build an agent in a few hours (5 rows: AI-009, 012, 015, 048, 116)

- **Opening: "Build a small support agent with two or three tools."**
  - Write a plain loop: send the messages and the tool definitions, and while the reply asks for tools, run each one.
  - Send back one result per call, and mark it as an error when it failed.
  - Stop at a final answer or a step limit.
  - Keep the tools few and narrow, check every argument in code, and put any action that moves money behind a check. *More important.*
- **Follow-up: "Why no framework?"** A plain loop is a few dozen lines, and it shows every prompt and response, so it is easy to debug. A graph framework is worth it when the flow needs saved state, branches or a pause for a person, as `psk-frameworks` says. *Less important.*
- **Follow-up: "How did you test it?"** Use 20 to 50 cases with code checks on the outcome: the right tool, the right arguments, the final state in the system. Run each case several times, because the agent does not give the same answer every time, and include a few cases where the right move is to hand over. *More important.*
- **Follow-up: "What would you add with another week?"** A trace of each step, a regression set built from the failures, cost and time per conversation, and limits for each tool. *Less important.*
- **Where:** a new script scenario in `site/data/scen/code.js`: write the tool loop with a step limit and error results, building on `llm-09`, `llm-10` and `dai-code-s01`. The streaming audio take-home (AI-015) is a single report; *Can skip*. **Subject:** `agents`, with a link from `takehome`.

### 3.5 agent-design: storage, prompts for each step, and routing (4 Shallow rows: AI-013, 049, 066, 117)

- **Opening: "Design a system that chains several model and tool steps, and explain each step."** Draw it as a workflow first (sort, look up, decide, act, check). Give each step one job, an input and output schema, and a check in code after it. Let the model choose the next step only where the path can't be fixed in advance. *More important.*
- **Follow-up: "Where do you store the data? Which database?"**
  - A relational database such as PostgreSQL for runs, steps, tool calls, approvals and the audit trail: one row per step, with inputs and outputs as JSON.
  - Object storage for raw files, and a vector index for retrieval.
  - A cache such as Redis only for short-lived session state.
  - Anything that must be exact, like IDs and amounts, lives in tables, not in the chat history. *More important.*
- **Follow-up: "What prompt does each step get?"** A short prompt with one purpose: the role, the exact input, the allowed outputs as a schema, two or three examples of hard cases, and what to do when unsure (return "unknown" and hand over). *Less important.*
- **Follow-up: "How does routing work between an ML model, retrieval and the LLM?"** A router step, made of rules or a small classifier, reads the state and picks the branch. For example, a score below a threshold goes to a person. In LangGraph that is a conditional edge. In a ReAct loop the model picks the next tool itself at every step. *Less important.*
- **Where:** deepen `design#agents` (and tag it `data-ai`) and `psk-frameworks`; a new question in `site/data/q/design.js`. **Subject:** `agents`.

### 3.6 llm-cost-latency: speed under load, and the lab topics (4 rows: AI-065, plus lab only AI-052, 053, 089)

- **Opening: "How do you cut token latency under high concurrency, and keep the guardrails working?"**
  - Stream the answer, so that the first words arrive sooner.
  - Keep prompts short, and cache the fixed opening part.
  - Use the smallest model that passes the test set for each step.
  - Run the input checks at the same time as the main call, and check the output before or while it is shown.
  - Limit how many calls each customer can run at once, so that one customer can't use up the whole rate limit. *More important.*
- **Follow-up: "Where does the time go?"** The time to the first token grows with the length of the input and with waiting in a queue. The total time grows with the number of output tokens, so long answers and thinking cost the most. Measure both, at the median and at p95. *Less important.*
- **Follow-up (lab only): "Why does quantization make inference cheaper?"** Weights stored in 8 or 4 bits instead of 16 take a half or a quarter of the memory. Writing each token is mostly limited by reading the weights from memory, so fewer bytes per weight means more tokens per second and room for larger batches. The cost is a small loss of accuracy, which you measure. *Can skip.*
- **Follow-up (lab only): "What is speculative decoding?" and "Batch requests on one GPU."** In speculative decoding, a small draft model proposes several tokens, and the large model checks them all in one pass and keeps the longest run it agrees with. The output still follows the large model, and it is faster when the draft is usually right. To batch requests on one GPU, put them in a queue and start a batch when it holds the maximum (100 in AI-089) or when a short wait runs out, whichever comes first. Continuous batching adds new requests between generation steps. *Can skip.*
- **Where:** a part on speed in `dai-llm`; deepen `design#modelcost` and tag it `data-ai`; quiz items in `site/data/q/llm.js`. **Subject:** `aicost`.

### 3.7 llm-evals: benchmarks, efficiency and fairness (3 rows: AI-055, 110, 111)

- **Opening: "Which LLM benchmarks have you used?"** Name a few honestly, with what each measures: MMLU-Pro for broad knowledge, GPQA for hard science questions, SWE-bench Verified for coding agents, MTEB for embedding models. Then say that public scores make the short list and your own test set on your own tasks makes the decision, because benchmark questions can leak into training data and seldom match your task. *Less important.*
- **Follow-up: "How do you measure whether an LLM project is efficient?"** Cost and time per successful task, not per call; tokens per task; the cache hit rate; and, on your own servers, tokens per second and GPU use. *Less important.*
- **Follow-up: "Design an AI system that evaluates resumes."** Let it summarize or rank against criteria tied to the job, and let a person decide. Remove names and other stand-ins for protected traits, and compare selection rates across groups; the four-fifths rule from the US federal guidelines has long been a common first screen, though the EEOC voted on 2026-12-08 to rescind it, effective 30 days after the rule appears in the Federal Register (https://www.eeoc.gov/newsroom/eeoc-approves-final-rule-rescinding-uniform-guidelines-employee-selection-procedures). New York City's Local Law 144 requires a yearly independent bias audit of such a tool and notice to candidates. *Less important.*
- **Where:** new questions in `site/data/q/evals.js`; a governance paragraph in the safety part of `dai-llm`. **Subject:** `aieval`.

### 3.8 llm-finetune-vs-rag: synthetic data, LoRA, a fine-tuning product (3 rows: AI-094, 109, plus lab only AI-051)

- **Opening: "How did you validate the model, and what are the trade-offs of fine-tuning against synthetic data?"** Synthetic data is a way to get training or test examples when real ones are scarce or private. It is cheap and can cover rare cases, but it copies the blind spots of the model that wrote it. So check a sample by hand, and always keep a test set of real cases apart from anything you trained on. *Less important.*
- **Follow-up (lab only): "How does LoRA work, given a weight matrix?"** Keep the weight matrix W (d by k) frozen and learn a low-rank update B A, where B is d by r, A is r by k, and r is much smaller than d and k. The layer computes W x + B A x, so only r times (d + k) numbers are trained instead of d times k. After training, B A can be added into W, so serving costs nothing extra. *Can skip.*
- **Follow-up: "What strategy would you give a fine-tuning product?" (AI-094)** Aim at customers who need a format, a tone or a narrow skill that prompting can't reach at an acceptable cost or speed. Count success by tuned models that reach production and stay there, and make the evaluation part of the product. *Can skip: product roles at model labs.*
- **Where:** deepen the `fine-tuning` card and `design#w-finetune`; LoRA in `psk-torch`. **Subject:** `ml`.

### 3.9 llm-basics: creativity and decoding (2 rows: AI-087, 108)

- **Opening: "How would you make a model's output more creative?"** Ask for it in the prompt: several different options, a named audience or style, and examples of what you want. Then pick among them with a grader. Raise temperature or top-p only on models that still accept them; current Claude models accept only fixed values or none, so there the prompt is the main lever (part 4). *Less important.*
- **Follow-up: "Greedy or beam search?"** Greedy decoding takes the most likely token at every step: fast, but it can miss a better whole sentence. Beam search keeps the k best partial sentences and picks the best complete one. That helps translation and short exact answers, but makes open-ended text bland and repetitive, which is why chat models sample instead. *Less important.*
- **Follow-up: "Top-k or top-p?"** Top-k samples from the k most likely tokens. Top-p samples from the smallest set whose probabilities add up to p, so the set grows when the model is unsure. *Can skip.*
- **Where:** tag the `top-p` card for `data-ai`; a decoding card in `site/data/t/llm.js`; a question in `site/data/q/llm.js`. **Subject:** `ml`.

### 3.10 rag-design: scaling and watching it in production (2 rows: AI-077, 080)

- **Opening: "Start with a basic RAG design, then scale it."**
  - Basic: ingest, chunk, embed, index, retrieve the top results with hybrid search, rerank, and answer from the passages with citations.
  - To scale: add replicas for query load and partitions for index size (the terms in Foundry IQ, called Azure AI Search before).
  - Ingest only what changed, through a queue.
  - Cache the fixed prompt parts, and frequent answers where that is safe.
  - Keep customer filters inside the search. *More important.*
- **Follow-up: "How do you watch it in production?"**
  - Trace each request: the query, the passages returned, the model, tokens and time.
  - Score a daily sample for groundedness.
  - Track thumbs-down, hand-overs and "no answer" rates, and alert when one jumps. *More important.*
- **Follow-up: "You change the embedding model. What now?"** Every chunk must be embedded again, because vectors from two models can't be compared. Build the new index next to the old one, compare recall at k on your test set, then switch. *Less important.*
- **Where:** deepen the RAG part of `dai-llm` and the scenario `dai-des-s05`. **Subject:** `rag`.

### 3.11 rag-chunking: code it, and documents of many types (2 rows: AI-018, 097)

- **Opening (live coding): "Chunk these documents and return the 3 most relevant for each prompt, in order."**
  - Split each document into overlapping windows, for example 200 words with 50 overlapping, or at headings.
  - Score each chunk against the prompt with BM25 or TF-IDF and cosine similarity, or with embeddings.
  - Keep each document's best chunk score, and return the top 3 with `heapq.nlargest`.
  - Check the result with recall at 3 on a few prompts whose answers you know. *More important.*
- **Follow-up: "The documents are PDFs, scans, slides and spreadsheets."** Extract text by type: OCR for scans, and a parser that keeps the layout for tables. Keep each table whole. Attach metadata (source, page, date, who may read it), and log every file that fails to parse. *Less important.*
- **Follow-up: "How did you choose the chunk size?"** Try two or three sizes and compare recall at k on your own labeled questions. *Less important.*
- **Where:** a new script scenario in `site/data/scen/code.js`. **Subject:** `rag`, with a link from `code-data`.

### 3.12 llm-embeddings: two kinds of index, and matching records (2 rows: AI-020, 025)

- **Opening: "How are documents indexed and found in keyword search and in vector search?"** A keyword index is an inverted index: for each term, the list of documents (and positions) that contain it, scored with BM25 when a query comes in. A vector index keeps one embedding per chunk in an approximate nearest-neighbor structure such as HNSW, which finds the closest vectors without comparing the query with every one of them. *Less important.*
- **Follow-up: "Match receipts to bank transactions with embeddings."**
  - Embed both sides with the same model, normalize, and compare with cosine similarity.
  - Narrow the pairs by date and amount first.
  - Accept matches above a threshold tuned on labeled pairs, one receipt to one transaction.
  - Report precision and recall. *Less important.*
- **Follow-up: "How do you choose an embedding model?"** Make a short list from a public leaderboard such as MTEB. Then compare two or three on your own queries by recall at k, and weigh the vector size (storage), the input limit, languages and price. *Less important.*
- **Where:** deepen the `bm25` and `hnsw` cards; a matching script in `site/data/scen/code.js`. **Subject:** `rag`.

### 3.13 llm-prompting: write a prompt now (2 rows: AI-050, 062)

- **Opening: "Write a detailed prompt for this complex task, now."** Write these parts, in order:
  - The role and the goal, in one line.
  - The input, clearly set apart (for example in tags).
  - The rules that matter.
  - The exact output format, as a schema.
  - Two or three examples, one of them a hard case.
  - What to do when the input is missing or unclear.
  - Then check spelling, and test it on a few cases. *More important.*
- **Follow-up: "How do you know the prompt is good?"** Run it on a small test set, read the failures, change one thing at a time and compare. *More important.*
- **Follow-up: "Examples or instructions?"** Examples show the format and the edge cases better than rules, but the model may copy them too closely, so make them differ. *Less important.*
- **Where:** a new part "Writing a prompt" in `dai-llm`, with a short written exercise. **Subject:** `rag` (it takes the llm quiz items that no other subject takes). A subject of its own would fit better.

### 3.14 new:rlhf-alignment (2 rows, both lab only: AI-041, 057)

- **Opening: "What is RLHF?"** After pretraining and supervised fine-tuning, people rank pairs of answers. A reward model learns those preferences, and the model is then tuned with reinforcement learning (often PPO) to score well, with a penalty that keeps it close to where it started. *Can skip.*
- **Follow-up: "What is DPO?"** Direct Preference Optimization skips the separate reward model and the reinforcement learning loop, and trains directly on the preferred and rejected answers with a simple loss. *Can skip.*
- **Follow-up: "Have you heard of GRPO?"** Group Relative Policy Optimization, from DeepSeek, samples a group of answers to each prompt, scores them, and judges each answer by how much better it did than the group average, so it needs no separate value model. It is often used with rewards that code can check, such as the answer to a math problem. *Can skip.*
- **Where:** a Can skip block in `psk-torch` or `dai-llm`; term cards in `site/data/t/llm.js`. **Subject:** `ml`.

### 3.15 Tags with one row each

**llm-guardrails-safety (AI-095).**
- *Opening: "How do you approach generative AI safety in a consumer product?"* Write a usage policy, then layer the checks: filters on input and output for the policy's harm categories, and stricter defaults for minors and for topics such as self-harm, with links to crisis help. Add limits and abuse detection for each account, and a way for users to report. Red-team before launch, and watch the flagged rates after it.
- *Follow-up: "What do you trade off?"* Refusing too much frustrates people and hides real needs, so measure both wrong refusals and harmful answers on a labeled set.
- *Follow-up: "Who decides when it ships?"* Set the bar before launch, as a maximum harmful rate on the red-team set, hold it, and release in steps.
- Where: the safety part of `dai-llm`. Subject: `agents`.

**new:async-api-coding (AI-114).**
- *Opening: "Turn this normal endpoint into one that streams."* Make the handler async and return a streaming response that yields each piece as it is ready (server-sent events), with the right content type and no buffering. Keep the old endpoint for clients that need it.
- *Follow-up: "Cancel the work when the user leaves."* Notice the disconnect (in Starlette, `await request.is_disconnected()`, or the server cancels the task), call `task.cancel()` on the work, and clean up in a `finally` block.
- *Follow-up: "Model the job states."* Use an explicit status (queued, running, succeeded, failed, cancelled), check in code that each change is allowed, store it with times, and give the client a job id to poll.
- Where: a new script scenario in `site/data/scen/code.js`. Subject: `api`.

**new:project-deep-dive (AI-017).**
- *Opening: "How do you deploy your product, and why that way?"*
- *Follow-up: "Which parts are a shared platform, and which are custom for each customer?"* Keep one code base and one pipeline, and put each customer's differences in configuration (prompts, tools, data connections, thresholds) that is stored and versioned per customer, not in copies of the code.
- *Follow-up: "How do you keep versions per customer, and decide when to migrate?"* Pin each customer to a version of their configuration and model, run their own test set before moving them, and move customers in waves with a way back.
- Where: add these follow-ups to `ai-rnd`. Subject: `project`.

**llm-monitoring (AI-010).**
- *Opening: "Which production metrics and dashboards would you need for this agent?"* Three groups, each broken down by intent and by tool, with alerts on jumps:
  - Outcome: the share of tasks solved, hand-overs and thumbs-down.
  - Quality: scores on a sample, the tool error rate and how often the step limit is hit.
  - Operations: time to the first token and to the end at p50 and p95, tokens and cost per conversation, and 429s.
- *Follow-up: "How do you notice a drop in quality without labels?"* Score a daily sample with a judge that you checked against people, watch signals such as the same question asked twice, and read 20 traces a week.
- *Follow-up: "What do you log, and what not?"* Trace ids, steps, tool inputs and outputs, tokens and times, with personal data removed before anything reaches the logs.
- Where: a monitoring part in `dai-llm`. Subject: `aieval`.

**new:frameworks (AI-033).**
- *Opening: "How do LlamaIndex and LangGraph differ?"* LlamaIndex is mainly a data framework for RAG: loaders, parsing, chunking, indexes and query engines over your documents. LangGraph is a runtime for agent flows: you define the state, the nodes and the edges, with checkpoints and pauses for a person. You can use both, with LlamaIndex doing retrieval inside one LangGraph node.
- *Follow-up: "When would you use neither?"* When the flow is a few calls and you want to see every prompt; a plain loop is easier to debug.
- *Follow-up: "What is the risk of a framework?"* Hidden prompts and APIs that change often, so pin versions and trace every call.
- Check the current LlamaIndex docs before adding this; `psk-frameworks` says the site has not checked them. Subject: `agents`.

**agent-tools-mcp (AI-034).**
- *Opening: "How does MCP compare with plain tool calls?"* A tool call is how one model API asks your code to run a function you defined. MCP is a protocol that lets any app that speaks it discover and call tools, resources and prompts on a separate server, so one integration serves many apps.
- *Follow-up: "What are the trade-offs?"* MCP gives reuse and one standard interface. It adds another process or network hop, its own sign-in and versions, and a supply-chain risk: a server's tool descriptions go into the model's context, and its annotations are only claims (`ait-15`). For one app with a few tools, plain tool calls are simpler.
- *Follow-up: "How do errors differ?"* A bad argument or a failed action comes back inside the tool result with `isError`, so the model can try again. An unknown tool or a malformed request is a protocol error (`llm-13`, `ait-16`).
- Where: deepen the `mcp` card and the MCP part of `dai-llm`. Subject: `agents`.

**llm-hallucination (AI-069).**
- *Opening: "What if the ML model's output and the retrieved documents disagree?"* Don't let the LLM choose in silence. Apply a rule set in advance (for example, a current policy beats a model score), show both with their sources, and send cases with low confidence or high impact to a person.
- *Follow-up: "Two documents contradict each other."* Prefer the later effective date or the higher authority, and filter old versions out at retrieval. If it is still unclear, say that the sources disagree and cite both.
- *Follow-up: "How does the agent avoid misreading the model's output?"* Pass it as structured fields (value, confidence, model version), not as prose, and check them in code.
- Where: a question in `site/data/q/llm.js`, next to `dai-dbg-s05`. Subject: `rag`.

**rag-retrieval-rerank (AI-067).**
- The core question (why hybrid, and what vector-only search missed) is covered by `llm-04` and `design-28`.
- *Follow-up: "How did you choose the chunk size, the embedding model and the fusion?"* Build 50 to 100 labeled questions, compare two or three chunk sizes and embedding models by recall at k, and keep RRF unless a weighted fusion clearly wins on the same set. See 3.11 and 3.12.
- Subject: `rag`.

**ml-basics (AI-058, lab only).**
- *Opening: "Vectorize one-nearest-neighbor."* With training points X (n by d) and queries Q (m by d), the squared distances are the squared length of each q, plus the squared length of each x, minus 2 Q X^T, all from one matrix product. Take the smallest in each row to get the label.
- *Follow-up: "Write it as a forward pass."* The nearest x is the one with the largest q · x minus half the squared length of x. That is a linear layer whose weights are the training points and whose bias is minus half their squared lengths, followed by an argmax and a matrix of one-hot labels.
- Can skip. Where: `psk-torch`. Subject: `ml`.

## 4. Site items that are wrong or outdated

All model names, prices and context window sizes in the AI items were checked against the live docs on 2026-12-23. Nothing is plainly wrong. Two places say less than the docs and one could be sharper:

1. **Temperature and top-p, in `dai-llm` (the LLM basics table and the paragraph after it), `ml-24`, the `temperature` card and the `top-p` card.** The site says that Claude models from Opus 4.7 on "accept only the default value". On API version 2023-06-01, those models accept temperature only at 1 and top_p only at 0.99, and a top_p of 1 returns a 400 error. They do not accept top_k at all. A request that sends both temperature and top_p returns a 400 error on every model, even at the defaults. On version 2026-10-21, none of the three is accepted on any model. The `top-p` card ("the default value of both") leaves out the rule about sending both and the top_k rule. Source: Anthropic, "Thinking configuration", the Sampling parameters table (https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration), and "Model deprecations" (https://platform.claude.com/docs/en/about-claude/model-deprecations). `ml-24` is about Amazon Bedrock, so check Bedrock's own parameter page too.
2. **Haiku 5.5 price in `design#modelcost` ("from $0.10 and $0.50").** This is right for prompts of up to 100,000 tokens. Above that the price is $0.50 and $2.50, which matters if a reader reuses the worked bill for long documents. Source: Anthropic models overview (https://platform.claude.com/docs/en/about-claude/models/overview) and the batch pricing table in "Batch processing" (https://platform.claude.com/docs/en/build-with-claude/batch-processing).
3. **"Most current Claude models accept 1 million tokens" in `design#rag`.** All four models in Anthropic's current list (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5) accept 1 million tokens. Only older ones such as Opus 4.5 and Haiku 4.5 stop at 200,000. "All current Claude models" is more exact. Source: Anthropic models overview, as above.

Checked and correct (do not change them):

- **Claude models.** The names Claude Opus 5.6 and Sonnet 5.6 and their prices ($4 and $20, and $2 and $10 per million tokens) in `design#modelcost`, `llm-22` and `llm-24` match Anthropic's models overview. An Anthropic SDK skill whose model table was saved on 2026-11-03 lists only Opus 5.5 and Sonnet 5.5, so a tool or person working from that table may wrongly "correct" the site.
- **Prompt caching.**
  - A cache read costs a tenth of the input price or less (5% on Opus 5.6 and Sonnet 5.6).
  - A cache write costs 1.25 times the input price for 5 minutes and 2 times for 1 hour.
  - There are at most 4 breakpoints.
  - The minimum prompt length is 512 tokens on Opus 5.6, and the largest minimum is 4,096 (`llm-03`, `llm-22`, `design-34`, the `prompt-caching` card).
  - Source: https://platform.claude.com/docs/en/build-with-claude/prompt-caching.
- **Thinking types in `llm-24`.** "enabled" returns a 400 error on the models it lists; it still works, deprecated, on Opus 4.6 and Sonnet 4.6. Mythos Preview accepts both types. Opus 4.5 and Haiku 4.5 return a 400 error for "adaptive". Source: the thinking configuration page above.
- **Batch limits in `llm-21`.** A Claude batch holds 100,000 requests or 256 MB, results stay for 29 days, and most batches finish within an hour. An OpenAI batch holds 50,000 requests or 200 MB with a 24-hour window. Both cost half price. Sources: https://platform.claude.com/docs/en/build-with-claude/batch-processing and https://developers.openai.com/api/docs/guides/batch.
- **OpenAI caching.** At least 1,024 tokens on GPT-5.6 and later, on by default, up to 95% cheaper (`llm-22`, `prompt-caching`). Source: https://developers.openai.com/api/docs/guides/prompt-caching.
- **OpenAI Assistants API.** Shut down on August 26, 2026 (`llm-23`, `responses-api`). Source: https://developers.openai.com/api/docs/deprecations.
- **Microsoft names and dates.** Foundry IQ was called Azure AI Search until November 2026, and classic Foundry agents retire on March 31, 2027 (`dai-llm`). Source: Microsoft Learn, "What's new in Foundry IQ (Azure AI Search)" (https://learn.microsoft.com/en-us/azure/search/whats-new) and the Foundry Agent Service (classic) pages.
- **MCP version 2026-07-28 in `llm-13`.** It is stateless, each request carries its version and capabilities in `_meta`, every server must answer `server/discover`, and roots and sampling are deprecated while elicitation remains. Source: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture.
- **text-embedding-3-small.** 8,192 input tokens and 1,536 dimensions (`dai-llm`, `llm-08`, the `embedding` card). Source: https://developers.openai.com/api/docs/guides/embeddings.
- **Arithmetic.** The worked numbers in `ev-18` (0.8), `ev-19` (about 0.48), `llm-05` (B first), `design-33` (42%) and the token bills in the `design` guide all check out.

## 5. After the new guides (2026-12-23)

This part scores the file again after two interview guides were added to the site later on 2026-12-23. It was done at about 14:10 from the inventory of 14:01. No site file was changed.

- **`aieng`**, the AI engineer interview guide (`site/data/interview/aieng-*.js`), tagged `data-ai` and `analyst`. It has 37 topics in six groups: agents, RAG, evals, design, basics and product. Each topic has an opening question, a model answer, and 2 to 4 follow-ups with answers, plus notes, a table or tested code. There are also 50 drills in `aieng-practice.js` (52 after the second pass). Below, `aieng#a-loop` is a topic and `aieng` p44 is a drill, numbered as the page numbers it today (see the note in part 6).
- **`coding`** (`site/data/interview/coding-*.js`), tagged `analyst`, `bi-ae` and `data-ai`. The parts that matter here are its practical group (`coding#stages`, `coding#debugrepo`, `coding#review`, `coding#airound`, `coding#tests`) and drill p34.

How it was done:

- Every row scored Shallow or Missing in part 1 was read again against the full text of each topic and drill that could answer it: the question, the answer, the follow-ups, the notes, the tables and the code. The rules were the same as before.
- Covered rows stayed Covered. No item named in part 1 was removed, because every item id in the first inventory is still in the second.
- The same 13 rows count as lab only before and after, whatever their new score. "Without the lab only rows" always means the other 101.

### 5.1 Rows whose score changed (54 rows)

| Q-ID | Topic tag | Before | After | Items that answer it now | Still thin |
|---|---|---|---|---|---|
| AI-009 | ai-takehome | Shallow | Covered | `aieng#a-loop` (the take-home question itself, a tested loop with a fake model, the README under time pressure), `aieng#a-frame` (plain loop or framework) | Nothing named |
| AI-010 | llm-monitoring | Shallow | Covered | `aieng#d-monitor` (the dashboard question itself: health, quality, cost and safety rows, traces, night alerts) | Nothing named |
| AI-012 | ai-takehome | Shallow | Covered | `aieng#a-loop`, `aieng#d-store`, `aieng#a-state` | Nothing named |
| AI-013 | agent-design | Shallow | Covered | `aieng#a-state` (a checkpoint per step in PostgreSQL, runs and steps tables in SQL, an append-only audit log), `aieng#a-design`, `aieng#a-frame` (production checkpointer) | Nothing named |
| AI-016 | llm-system-design | Shallow | Covered | `aieng#d-stream` (the question itself), `aieng#d-lb` (proxy and load balancer), `aieng#d-store` (save each message when it happens), `aieng` p45, p46 | Nothing named |
| AI-019 | llm-system-design | Shallow | Covered | `aieng#r-design` (version 1 and at scale, index split by tenant or business unit), `aieng#a-state`, `aieng#r-access` | Nothing named: the review of 2026-12-23 added replicas, partitions and a model change to `aieng#r-design` |
| AI-020 | llm-embeddings | Shallow | Covered | `aieng#r-explain` (follow-up: inverted index against a nearest-neighbor index), `aieng#b-embed` (HNSW) | Nothing named |
| AI-025 | llm-embeddings | Shallow | Covered | `aieng#b-embed` (the receipts and card transactions question itself: filters, cosine, a threshold set on labeled pairs, how to measure it) | No runnable notebook code |
| AI-033 | new:frameworks | Shallow | Covered | `aieng#a-frame` (plain loop, LangGraph, LlamaIndex and MCP, each with when to pick it) | Nothing named |
| AI-034 | agent-tools-mcp | Shallow | Covered | `aieng#a-frame` (where MCP fits, what it does not replace, server trust and scopes), `aieng` p20 | Nothing named |
| AI-035 | llm-attention | Shallow | Covered | `aieng#b-transformer`, `aieng#b-choose`, `aieng#b-lab` (LoRA) | The steps of a fine-tuning run (data split, overfitting check) |
| AI-047 | ai-product-sense | Shallow | Covered | `aieng#ps-nollm` (the question itself: a bake-off on real requests, rules plus an LLM, safety of text-to-SQL) | Nothing named |
| AI-048 | ai-takehome | Shallow | Covered | `aieng#a-loop`, `aieng` p44 (an eval for a booking agent), `aieng#a-fail` (controls before an action), `coding#review` | No worked step that repeats the details back before booking; nothing on the demo |
| AI-049 | agent-design | Shallow | Covered | `aieng#a-loop`, `aieng#a-design`, `aieng#e-halluc` (follow-up on healthcare: narrow scope, citations, a clinician in the loop), `psk-health` | No worked hospital example |
| AI-050 | llm-prompting | Shallow | Covered | `aieng#ps-prompt` (structure, a skeleton, testing on labeled cases), `aieng` p16 | Nothing named |
| AI-059 | llm-system-design | Shallow | Covered | `aieng#d-stream`, `aieng#d-lb`, `aieng#d-store` | Nothing named |
| AI-065 | llm-cost-latency | Shallow | Covered | `aieng#d-cost` (the question itself; checks run beside retrieval, tested timing), `aieng` p32, p45 | Nothing named |
| AI-066 | agent-design | Shallow | Covered | `aieng#a-frame` (the question itself), `aieng#a-define` (ReAct), `aieng#a-state`, `aieng#a-design` (routing with a small model) | Nothing named |
| AI-067 | rag-retrieval-rerank | Shallow | Covered | `aieng#r-defend` (the question and all three follow-ups: what vector-only search missed, chunk sizes tested on labeled questions, MTEB then your own set, RRF), `aieng` p24 | Nothing named |
| AI-077 | rag-design | Shallow | Covered | `aieng#r-design` (the question itself: version 1, then sync per source, partitions, a cache, a smaller model), `aieng#r-access` | Nothing named: the review of 2026-12-23 added replicas to `aieng#r-design` |
| AI-080 | rag-design | Shallow | Covered | `aieng#d-monitor`, `aieng#e-online`, `aieng#e-offline`, `aieng#r-debug` | Nothing named |
| AI-097 | rag-chunking | Shallow | Covered | `aieng#r-design` (a parser per file type, OCR, page numbers, a dead-letter queue), `aieng#r-fresh` (versions, near-duplicates), `aieng#d-docs` | Nothing named |
| AI-101 | llm-system-design | Shallow | Covered | `aieng#d-docs` (the question itself: signed multipart upload, a job id, page limits, harmful files) | Nothing named |
| AI-103 | ai-product-sense | Shallow | Covered | `aieng#ps-metrics`, `aieng` p52 | Nothing named |
| AI-108 | llm-basics | Shallow | Covered | `aieng#b-sampling` (follow-up on creative output, and the prompt as the main lever) | Nothing named |
| AI-109 | llm-finetune-vs-rag | Shallow | Covered | `aieng#b-choose` (follow-ups on synthetic data and on proving a fine-tune), `aieng#e-offline` | When synthetic data helps is one phrase |
| AI-110 | llm-evals | Shallow | Covered | `aieng#ps-metrics` (follow-up on efficiency per successful task), `aieng#d-cost`, `aieng#e-offline` | GPU use on your own servers. The review of 2026-12-23 added time to first token, time between tokens and tokens per second to `aieng#d-cost` |
| AI-112 | ai-product-sense | Shallow | Covered | `aieng#ps-metrics` (the question itself) | Nothing named |
| AI-116 | ai-takehome | Shallow | Covered | `aieng#a-loop` (follow-up: add evals), `aieng#e-offline`, `aieng` p44 | Nothing named |
| AI-117 | agent-design | Shallow | Covered | `aieng#a-design` (a prompt and output format per step, routing, checks in code), `aieng#a-fail`, `aieng#ps-prompt` | Nothing named |
| AI-024 | llm-attention | Missing | Covered | `aieng#b-transformer` (the question itself) | No plain definition of a neural network |
| AI-046 | llm-attention | Missing | Covered | `aieng#b-transformer` (the formula, why divide by sqrt(d_k), heads, the mask, tested code), `aieng` p36, p49, `aieng#a-define` | Position encoding (one sentence on RoPE in `aieng#b-lab`), residual connections and layer norm |
| AI-064 | llm-attention | Missing | Covered | `aieng#b-transformer` (self-attention in plain Python with a causal mask, tested) | Nothing named |
| AI-075 | llm-attention | Missing | Covered | `aieng#b-transformer` (the question itself, and a table of RNN, LSTM and transformer) | Nothing named |
| AI-111 | llm-evals | Missing | Covered | `aieng#ps-govern` (the resume screener question itself, the four-fifths rule, New York City Local Law 144), `aieng` p40 | How the screener scores a resume against the job |
| AI-045 | ai-product-sense | Missing | Shallow | `aieng#ps-metrics` (follow-up on a vision for AI: keep it concrete) | A short view of where AI is going, tied to the employer |
| AI-055 | llm-evals | Missing | Shallow | `aieng#e-offline` (follow-up on benchmarks), MTEB in `aieng#r-defend`, MT-Bench in `aieng#e-judge` | No general LLM benchmark is named, and nothing on test questions leaking into training data |
| AI-087 | llm-basics | Missing | Shallow | `aieng#b-sampling` (greedy and beam search in words) | No code, and no beam width, summed log probabilities or length normalization |
| AI-094 | llm-finetune-vs-rag | Missing | Shallow | `aieng#b-choose` (when fine-tuning pays, and OpenAI's shutdown of self-serve fine-tuning) | No product strategy |
| AI-096 | llm-system-design | Missing | Shallow | `aieng#d-stream`, `aieng#d-store`, `aieng#b-sampling`, `aieng` p45 | The parts of a playground: settings per model, saved prompts, side by side runs, keys |
| AI-104 | ai-product-sense | Missing | Shallow | `aieng` p33 (the engineering skills that slow, unreliable model calls need), `coding#airound` | No short, ranked answer |
| AI-041 | new:rlhf-alignment | Missing (lab only) | Covered (lab only) | `aieng#b-lab` (RLHF, DPO and GRPO in a table and a model answer) | PPO is not named, nor reward hacking |
| AI-054 | llm-attention | Missing (lab only) | Covered (lab only) | `aieng#b-transformer`, `aieng` p36, p49 | Nothing named |
| AI-057 | new:rlhf-alignment | Missing (lab only) | Covered (lab only) | `aieng#b-lab` (the question itself) | Nothing named |
| AI-058 | ml-basics | Missing (lab only) | Covered (lab only) | `aieng#b-embed` (follow-up: one-nearest-neighbor with vectors as a linear layer), `coding` p34 (nearest point in NumPy, no loop, tested) | Nothing named |
| AI-086 | llm-attention | Missing (lab only) | Covered (lab only) | `aieng#b-transformer` (code; follow-up on cheaper attention), `aieng` p49, `aieng#b-kv` | FlashAttention is not named |
| AI-051 | llm-finetune-vs-rag | Missing (lab only) | Shallow (lab only) | `aieng#b-lab` (the formula and the count of trained numbers), `aieng#b-choose` | Why a low rank works, B starting at zero, merging B A into W, a worked count |
| AI-052 | llm-cost-latency | Missing (lab only) | Shallow (lab only) | `aieng#b-lab`, `aieng` p50 (memory at 16 and 4 bits) | Why fewer bytes make each token faster, and how a weight maps to an integer |
| AI-053 | llm-cost-latency | Missing (lab only) | Shallow (lab only) | `aieng#b-kv` (speculative decoding in words), `aieng#b-tokens` | The acceptance rule and what sets the speedup |
| AI-056 | llm-attention | Missing (lab only) | Shallow (lab only) | `aieng#b-lab` (RoPE in one sentence) | How the rotation works, and why it gives relative distance |
| AI-085 | llm-attention | Missing (lab only) | Shallow (lab only) | `aieng#b-transformer` (code), `aieng` p49 | No variant written and its cost worked out |
| AI-088 | llm-attention | Missing (lab only) | Shallow (lab only) | `aieng#b-kv` (in words), `aieng#b-transformer` (code) | No list of typical transformer bugs, no code that adds a cache |
| AI-089 | llm-cost-latency | Missing (lab only) | Shallow (lab only) | `aieng#d-cost` (follow-up on batching for one GPU, two sentences) | No code: a queue, a size and a wait limit, a result per caller |
| AI-090 | llm-system-design | Missing (lab only) | Shallow (lab only) | `aieng#d-cost`, `aieng#b-kv` (paged attention), `aieng#d-docs` (batch API) | No API shape, no continuous batching |

Nine rows did not change. Seven stayed Shallow (AI-017, 018, 060, 062, 069, 095, 114) and two stayed Missing (AI-015, 032). Part 5.3 says what each still lacks.

AI-062 needs a comment. `aieng#ps-prompt` now teaches the structure, but the row's two reported follow-ups are still open. The interviewer wanted the prompt written at once rather than explained first, and marked down spelling mistakes. The topic's advice to "say your plan, write the skeleton first" leans the other way, so the row stays Shallow.

Role tags: 28 of the 54 changed rows were among the 76 rows in part 1 whose best item was not tagged `data-ai`. Their best item is now an `aieng` topic, which is tagged `data-ai`. Of the other 48 flagged rows, 38 are now also named as evidence by an `aieng` topic. That leaves 10 rows that no `aieng` topic names, and for them the part 1 column still applies: AI-005, 015, 017, 026, 027, 043, 099, 100, 114 and 119.

### 5.2 Counts after

| | Covered | Shallow | Missing | Rows |
|---|---|---|---|---|
| All rows, before | 51 (45%) | 37 (32%) | 26 (23%) | 114 |
| All rows, after | 91 (80%) | 21 (18%) | 2 (2%) | 114 |
| Without the lab only rows, before | 51 (50%) | 37 (37%) | 13 (13%) | 101 |
| Without the lab only rows, after | 86 (85%) | 13 (13%) | 2 (2%) | 101 |
| Lab only rows, before | 0 | 0 | 13 | 13 |
| Lab only rows, after | 5 | 8 | 0 | 13 |

By topic tag, ordered by the Shallow and Missing rows left after:

| Topic tag | Rows | Covered before | Covered after | Shallow after | Missing after | Of the rows, lab only (Covered / Shallow after) |
|---|---|---|---|---|---|---|
| llm-system-design | 8 | 0 | 4 | 3 | 1 | 1 (0 / 1) |
| llm-attention | 10 | 0 | 7 | 3 | 0 | 5 (2 / 3) |
| llm-cost-latency | 6 | 2 | 3 | 3 | 0 | 3 (0 / 3) |
| ai-product-sense | 5 | 0 | 3 | 2 | 0 | 0 |
| llm-finetune-vs-rag | 5 | 2 | 3 | 2 | 0 | 1 (0 / 1) |
| ai-takehome | 6 | 1 | 5 | 0 | 1 | 0 |
| llm-evals | 7 | 4 | 6 | 1 | 0 | 0 |
| llm-hallucination | 6 | 5 | 5 | 1 | 0 | 0 |
| new:project-deep-dive | 4 | 3 | 3 | 1 | 0 | 0 |
| llm-basics | 3 | 1 | 2 | 1 | 0 | 0 |
| llm-guardrails-safety | 3 | 2 | 2 | 1 | 0 | 0 |
| rag-chunking | 3 | 1 | 2 | 1 | 0 | 0 |
| llm-prompting | 2 | 0 | 1 | 1 | 0 | 0 |
| new:async-api-coding | 2 | 1 | 1 | 1 | 0 | 0 |
| rag-design | 12 | 10 | 12 | 0 | 0 | 0 |
| agent-design | 10 (plus 2 not scored) | 6 | 10 | 0 | 0 | 0 |
| agent-failure | 3 | 3 | 3 | 0 | 0 | 0 |
| agent-tools-mcp | 3 | 2 | 3 | 0 | 0 | 0 |
| new:ai-assisted-coding | 3 | 3 | 3 | 0 | 0 | 0 |
| llm-embeddings | 2 | 0 | 2 | 0 | 0 | 0 |
| new:api-reliability | 2 | 2 | 2 | 0 | 0 | 0 |
| new:rlhf-alignment | 2 | 0 | 2 | 0 | 0 | 2 (2 / 0) |
| agent-memory | 1 | 1 | 1 | 0 | 0 | 0 |
| ai-governance | 1 | 1 | 1 | 0 | 0 | 0 |
| llm-monitoring | 1 | 0 | 1 | 0 | 0 | 0 |
| ml-basics | 1 | 0 | 1 | 0 | 0 | 1 (1 / 0) |
| new:ab-testing | 1 | 1 | 1 | 0 | 0 | 0 |
| new:frameworks | 1 | 0 | 1 | 0 | 0 | 0 |
| rag-retrieval-rerank | 1 | 0 | 1 | 0 | 0 | 0 |
| **All** | **114** | **51** | **91** | **21** | **2** | **13 (5 / 8)** |

### 5.3 The gaps that remain, ranked

23 rows are left: 13 Shallow and 2 Missing outside the lab, and 8 Shallow lab only rows. The ranking puts first the gaps most likely to come up in an applied AI engineer loop and cheapest to close. Where part 3 already gives the opening question, the follow-ups and their answers, this list names only what is still missing and points there. Most of the fixes belong in the `aieng` guide, next to the topic named. The tags (More important, Less important, Can skip) are for the `data-ai` role.

1. **AI-114, changing a small web app live (Shallow).**
   - Left: code for three things. Turn a normal endpoint into a stream, cancel the work when the user leaves, and give jobs explicit states.
   - Today the design side is covered (`aieng#d-stream`, `aieng#d-lb`, `aieng#d-docs`), and so are the changing requirements (`coding#stages`, `coding#airound`).
   - Answers: part 3.15, new:async-api-coding.
   - Where: a practical topic in `site/data/interview/coding-topics-4.js` next to `coding#stages`, which already names this kind of exercise. Subject: `api`. *More important.*
2. **AI-018, live coding: the 3 best documents for each prompt (Shallow).**
   - Already there: `aieng#r-defend` has tested code for chunks with overlap and for a top 3 with `heapq.nlargest`.
   - Left: no code scores a chunk against a prompt.
   - Add a scoring function, such as word overlap, TF-IDF with cosine, or BM25. Keep each document's best chunk score, then return the top 3, with a rule for ties.
   - Answers: part 3.11.
   - Where: extend the example in `aieng#r-defend`, or add a drill in `aieng-practice.js`. Subject: `rag`. *More important.*
3. **AI-062, a long prompt written live (Shallow).**
   - Left: two lines in `aieng#ps-prompt`.
   - First line: when the interviewer says "write it now", give the plan in one sentence and start typing.
   - Second line: read it once for spelling before you hand it over, because spelling was marked down.
   - Answers: part 3.13. Subject: `ai-tools`, where `aieng#ps-prompt` sits. *More important (a small fix).*
4. **AI-032, a recommendation system that uses AI (Missing).**
   - Neither new guide has it.
   - Answers: part 3.2, "Also missing in this tag". The design has candidates from a nearest-neighbor index, then a ranking model, recall at k and NDCG (a score that rewards putting the best items first) offline, an A/B test online, and a plan for cold start.
   - Where: a new topic in the design group of `site/data/interview/aieng-topics-3.js`. Subject: `ml`. *Less important (one report).*
5. **AI-015, a speech-to-text take-home that must handle audio as it arrives (Missing).** Nothing on the site covers this. A short answer:
   - Read the audio in small chunks, a second or two each. Transcribe a sliding window with a little overlap.
   - Show partial text at once, and fix it as final when a pause ends the segment. A voice activity detector finds the pauses.
   - Several speakers at once: give each stream its own buffer and state, and process the streams concurrently. If the speakers share one channel, a second model labels who spoke when (speaker diarization).
   - To make it faster: stop transcribing the whole buffer again, use a smaller model, and batch the chunks of many streams on one GPU.
   - Where: a follow-up in `aieng#a-loop` or a drill. Subject: `takehome`. *Can skip (one report).*
6. **AI-069, an ML model's output against the retrieved documents (Shallow).**
   - Already there: `aieng#r-fresh` covers two documents that disagree, and the model's own memory against the documents.
   - Left: a separate ML model's prediction against the documents. Set the rule for which source wins in advance. Pass the prediction as structured fields (value, confidence, model version). Send cases with low confidence to a person.
   - Answers: part 3.15.
   - Where: a third follow-up in `aieng#r-fresh`. Subject: `rag`. *Less important.*
7. **AI-095, safety in a consumer product (Shallow).**
   - Already there: `aieng#a-secure` is about injection, personal data and least privilege, which is the business setting.
   - Left: the consumer side. That means stricter defaults for minors and for topics such as self-harm, abuse limits per account, user reports, red-teaming before launch, and measuring wrong refusals as well as harmful answers.
   - Answers: part 3.15.
   - Where: a follow-up in `aieng#a-secure`, or a product topic. Subject: `agents`. *Less important.*
8. **AI-060, an asynchronous text-to-video service (Shallow).**
   - Already there: `aieng#d-docs` gives the job pattern (a job id, a queue, progress, cancel and limits).
   - Left: the generation side.
     - GPU workers take jobs from a queue with priorities, and a quota per user keeps one user from filling it.
     - Each job gets a cost estimate (GPU seconds), and long jobs save checkpoints.
     - Results go to object storage, and the user gets a signed link that expires, with a webhook or polling for "done".
     - A failed worker's job is retried under the same job id, so it is not run twice.
   - Where: a follow-up in `aieng#d-docs`. Subject: `rag`, where `aieng#d-docs` sits. *Less important.*
9. **AI-096, design a model playground (Shallow).**
   - Already there: the streaming chat path is in `aieng#d-stream`.
   - Left: the parts of the playground itself.
     - A settings panel built from what each model accepts. Current Claude models take no temperature on the newest API version and only the default on the older one, as `aieng#b-sampling` says.
     - Saved prompts with versions and share links, and runs side by side on two models.
     - Tokens and cost shown for each run.
     - API keys kept on the server and scoped to a project, with rate limits per user.
     - A "view code" button that turns the settings into an API call.
   - Where: a follow-up in `aieng#d-stream`. Subject: `aicost`. *Less important.*
10. **AI-087, greedy and beam search in code (Shallow).**
    - Already there: `aieng#b-sampling` explains both in words.
    - Left: code.
      - Keep the k best partial sequences with their summed log probabilities.
      - Extend each one by its most likely next tokens, and keep the best k.
      - Set aside sequences that reached the end token.
      - Divide the score by the length, so that short answers do not always win.
    - Answers: part 3.9. Where: a code example in `aieng#b-sampling`. Subject: `ml`. *Less important.*
11. **AI-055, which LLM benchmarks you have used (Shallow).**
    - Already there: `aieng#e-offline` says what public benchmarks are for.
    - Left: the names of a few general benchmarks, with what each measures, and their weak points. Test questions leak into training data, and top scores bunch together.
    - Answers: part 3.7. Check the current benchmark names before adding them.
    - Where: the third follow-up in `aieng#e-offline`. Subject: `aieval`. *Less important.*
12. **AI-017, deployment per customer in a project deep dive (Shallow).**
    - Left: the shared platform against custom work, versions per customer, and when to migrate.
    - Answers: part 3.15, new:project-deep-dive.
    - Where: `ai-rnd`, or a follow-up in `aieng#a-design`. Subject: `project`. *Less important.*
13. **AI-045 and AI-104, opinion questions: your vision for AI, and the skills that matter next (Shallow).**
    - Already there: the follow-up in `aieng#ps-metrics` says how to answer a vision question (concrete, modest, with proof).
    - Left: a sample answer.
      - For AI-045: models are moving from answering to doing work inside tools, under human control. Then tie that to the employer's product.
      - For AI-104: name three skills. Evals, designing agents and tools with their limits, and cost and speed control. `aieng` p33 gives a fourth, the distributed systems habits that slow, unreliable calls need.
    - Answers: part 3.3. Where: `aieng#ps-metrics`. Subject: `aieval`. *Less important.*
14. **AI-094, a strategy for a fine-tuning product (Shallow).**
    - Left: the product side.
    - Answers: part 3.8. A current answer should start from OpenAI's shutdown of self-serve fine-tuning on 2026-12-15, which `aieng#b-choose` reports and which was checked (5.4).
    - Subject: `ml`. *Can skip.*

Lab only rows, all *Can skip* unless you apply to a model lab or an LLM core team:

15. **AI-089 and AI-090, batching on one GPU, and an API for batched sampling (Shallow).**
    - Already there: `aieng#d-cost` describes the batcher in two sentences.
    - Left: code. A queue, a batch that starts when it holds 100 requests or a short wait runs out, a future for each caller, an error result for each failed item, and continuous batching between generation steps.
    - Answers: part 3.6. Subject: `aicost`.
16. **AI-088, debug a small transformer, then add a KV cache (Shallow).**
    - Left: a list of the usual bugs, and the cache in code.
    - The usual bugs: no 1/sqrt(d_k) scale, softmax over the wrong axis, a mask that lets a token see later tokens or is applied after softmax, a missing residual add, and heads reshaped in the wrong order.
    - The cache: for each layer, keep K and V. At each step, compute q, k and v for the new token only, append k and v, and attend over the stored ones. Then check that the output matches the version without a cache.
    - Where: a code example in `aieng#b-kv`. Subject: `ml`.
17. **AI-085, a custom attention mechanism (Shallow).**
    - Left: write one variant in the `aieng#b-transformer` code and work out its cost.
    - For example, a sliding window mask of width w costs about n times w scores instead of n squared.
    - Subject: `ml`.
18. **AI-051, LoRA from first principles (Shallow).**
    - Left: four points.
      - Why a low-rank change is enough.
      - B starts at zero, so training starts from the base model.
      - B A can be added into W after training, so serving costs nothing extra.
      - A worked count: with d = k = 4,096 and r = 8, LoRA trains 65,536 numbers instead of about 16.8 million.
    - Answers: part 3.8. Subject: `ml`.
19. **AI-052, quantization with the math (Shallow).**
    - Left: why fewer bytes make each token faster. Writing a token is mostly limited by reading every weight from memory.
    - Also left: how a weight maps to a small integer and back with a scale (and often a zero point).
    - Answers: part 3.6. Subject: `ml`.
20. **AI-053, speculative decoding with the theory (Shallow).**
    - Left: the acceptance rule.
      - Accept each drafted token with probability min(1, p / q). Here p is the large model's probability for the token and q the draft model's.
      - On a rejection, sample from the leftover part of the large model's distribution.
      - That keeps the output exactly as the large model would give it. The speedup grows with the share of drafted tokens accepted.
    - Subject: `ml`.
21. **AI-056, RoPE and LLM architecture (Shallow).**
    - Left: how the rotation works.
      - Each pair of dimensions in a query or key is rotated by an angle equal to the position times a frequency, and each pair has its own frequency.
      - So the dot product of a query and a key depends only on how far apart the two tokens are.
      - Scaling those angles is one way to stretch a model to longer inputs.
    - Subject: `ml`.

### 5.4 Facts in the new guides, checked on 2026-12-23

The new guides name models, prices, context windows, limits and dates. Each claim below was checked against the provider's live docs on 2026-12-23, and each worked number was recomputed. Nothing is wrong. Two places could say more.

1. **`aieng#d-stream`, the table row "429 with no retry-after, on Claude: the spend limit was reached".**
   - The docs say the spend-cap 429 never carries `retry-after`, but also that not every 429 carries it.
   - The reliable test is `error.details.error_code`: `enforced_spend_limit_reached` for the spend cap.
   - The docs also describe ramp limits. A sharp rise in traffic to one model can return a 429 (`ramp_limit_exceeded`) even under the rate limit. The docs say to move heavy traffic between models gradually.
   - That matters for a fallback that sends all traffic to a second model at once (`aieng#d-stream`, `aieng` p45).
   - Source: https://platform.claude.com/docs/en/api/rate-limits.
2. **`aieng#d-stream` (notes) and `aieng` p46, continuing a broken stream.**
   - The strategy for Claude 4.6 and later is right: a user message that holds the partial text and asks the model to continue.
   - The docs add three things.
     - A stream with structured outputs or strict tools should be thrown away and sent again, not continued.
     - Tool use and thinking blocks cannot be partly recovered.
     - Resumable Messages (beta) give a token to resume a stream that stopped at `max_tokens` or the server timeout.
   - Source: https://platform.claude.com/docs/en/build-with-claude/streaming.

Checked and correct (do not change them):

- **Claude models (`aieng#b-tokens`).** The current models are Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5.
  - Each has a 1 million token window and up to 128,000 output tokens.
  - 1 million tokens is about 555,000 words on the tokenizer introduced with Opus 4.7, and about 750,000 words on older models.
  - Source: https://platform.claude.com/docs/en/models/overview.
- **Pages per request (`aieng#d-docs`).** Up to 600 PDF pages or images per request, and 100 when the request's context window is under 1 million tokens. Sources: https://platform.claude.com/docs/en/build-with-claude/pdf-support and https://platform.claude.com/docs/en/build-with-claude/vision.
- **Prices (`aieng#d-cost`, `aieng` p30).**
  - Sonnet 5.6 costs $2 input and $10 output per million tokens. A cache hit costs $0.10 (5%), and a 5-minute cache write $2.50 (1.25 times).
  - Haiku 5.5 costs $0.10 and $0.50 for prompts up to 100,000 tokens.
  - Batch requests cost half.
  - Sources: the models overview above and https://platform.claude.com/docs/en/build-with-claude/prompt-caching.
- **Rate limits (`aieng#d-stream`, `aieng#d-cost`, `aieng` p45).**
  - Limits are per model class, in requests, input tokens and output tokens per minute.
  - They use a token bucket that refills all the time.
  - Cache reads do not count toward the input token limit.
  - Source: the rate limits page above.
- **Server-side fallback (`aieng#d-stream`).** It runs only when the first model refuses. Rate limits, overloads and server errors come back as normal, with no fallback. It is in beta. Source: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback.
- **Errors inside a stream (`aieng#d-stream`).** An `overloaded_error` can arrive as an event in the middle of a stream. Source: the streaming page above.
- **OpenAI fine-tuning (`aieng#b-choose`, `aieng#e-regress`).**
  - The self-serve fine-tuning API and dashboard shut down on December 15, 2026.
  - Fine-tuned models keep working until their base models shut down.
  - OpenAI suggests few-shot prompting with saved training data.
  - Its guide says outputs can change when you switch model snapshots.
  - Sources: https://developers.openai.com/api/docs/deprecations and https://developers.openai.com/api/docs/guides/model-optimization.
- **MCP 2026-07-28 (`aieng#a-frame`).** Every request carries its protocol version and capabilities in `_meta`, and roots, sampling and logging are deprecated. Source: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture.
- **Sampling (`aieng#b-sampling`, `aieng` p11).** These match the rules in part 4, item 1.
  - On version 2026-10-21, no temperature, top_p or top_k is accepted.
  - On 2023-06-01, Claude 4.7 and later accept only temperature 1 and top_p 0.99.
  - Sending both returns an error.
- **Arithmetic.** All of these check out:
  - The cached bill in `aieng#d-cost`: $850.00 against $284.32 a day. The same example's first token time: 1,300 ms against 1,050 ms.
  - The drills: p30 ($1,200 against $60), p24 (D1 0.0325, D3 0.0323), p8 (42% and 98%), p36 (0.88), p40 (0.67).
  - Kappa in `aieng#e-judge` (0.53) and the z test in `aieng#e-online` (2.31, p = 0.021).
  - The return on investment in `aieng#ps-rollout` ($180,000 of licenses, $900,000 or $300,000 saved) and `aieng#ps-intake` ($120,000).

## 6. Final, after the second pass (2026-12-23)

The `aieng` guide had a second pass later on 2026-12-23. It now has 39 topics and 52 drills. This part scores again every row that part 5 left Shallow or Missing, against the files as they stood at about 14:30, with the same rules. The 13 lab only rows are kept apart as before. No site file was changed.

What the second pass added:

- Two new topics, `aieng#d-live` (a streaming endpoint, cancelling on disconnect, and job states) and `aieng#d-recsys` (recommender design).
- New follow-ups, notes or code in ten topics: `aieng#r-defend`, `aieng#r-fresh`, `aieng#e-offline`, `aieng#d-stream`, `aieng#d-docs`, `aieng#b-sampling`, `aieng#b-choose`, `aieng#ps-metrics`, `aieng#ps-prompt` and `aieng#a-secure`.
- Two new drills, p38 (one product for several customers) and p48 (a speech-to-text take-home).

Drill numbers in this file are the numbers the page shows, counted from 1. The review of 2026-12-23 rewrote them that way in parts 5 and 6, which first counted from 0, and part 5 before the two new drills. For example, the booking eval is p44.

### 6.1 Counts

| | Covered | Shallow | Missing | Rows |
|---|---|---|---|---|
| All rows, part 1 | 51 | 37 | 26 | 114 |
| All rows, part 5 | 91 | 21 | 2 | 114 |
| All rows, final | 106 (93%) | 8 (7%) | 0 | 114 |
| Without the lab only rows, part 1 | 51 | 37 | 13 | 101 |
| Without the lab only rows, part 5 | 86 | 13 | 2 | 101 |
| Without the lab only rows, final | 101 (100%) | 0 | 0 | 101 |
| Lab only rows, final | 5 | 8 | 0 | 13 |

AI-022 and AI-044 are still not scored, because they record a round with no question.

### 6.2 Rows that moved to Covered in the second pass (15)

| Q-ID | Part 5 | Final | What answers it now | Still thin |
|---|---|---|---|---|
| AI-114 | Shallow | Covered | `aieng#d-live`: the question itself, with tested code for a stream, a cancel when the client hangs up, and job states with allowed moves, plus the follow-up on keeping work going after the tab closes | Nothing named |
| AI-018 | Shallow | Covered | `aieng#r-defend`: BM25 in plain Python, each document scored by its best chunk, the top 3 with a tie rule (tested) | Nothing named |
| AI-062 | Shallow | Covered | `aieng#ps-prompt`: the "don't explain, just write it" follow-up, and reading for spelling and matching keys | Nothing named |
| AI-032 | Missing | Covered | `aieng#d-recsys`: the stages, offline tests split by time, recall at k and NDCG (tested), an A/B test, cold start, where an LLM helps | Nothing named |
| AI-015 | Missing | Covered | `aieng` p48: chunks and a sliding window, partial and final text, a buffer per speaker, diarization, what makes it slow, and the hosted options | No code |
| AI-069 | Shallow | Covered | `aieng#r-fresh`: the follow-up on an ML prediction against a retrieved record (a rule set in advance, structured fields, a person for conflicts) | Nothing named |
| AI-095 | Shallow | Covered | `aieng#a-secure`: the follow-up on consumer safety (minors, self-harm, limits per account, reports, red-teaming, wrong refusals) | Nothing named |
| AI-060 | Shallow | Covered | `aieng#d-docs`: the follow-up on video generation on GPUs (a queue with priorities, quotas, cost in GPU seconds, checkpoints, retries under one job id, signed links) | Nothing named |
| AI-096 | Shallow | Covered | `aieng#d-stream`: the follow-up on a model playground, on top of the streaming design | Nothing named |
| AI-087 | Shallow | Covered | `aieng#b-sampling`: greedy and beam search in code, with summed log probabilities and division by length (tested) | Nothing named |
| AI-055 | Shallow | Covered | `aieng#e-offline`: MMLU, GPQA, SWE-bench and HumanEval with what each measures, leaked test questions and crowded top scores | Nothing named |
| AI-017 | Shallow | Covered | `aieng` p38: shared against custom, settings versioned per customer, pinned releases that move after the customer's test set passes, and when a customer gets its own deployment | Nothing named |
| AI-045 | Shallow | Covered | `aieng#ps-metrics`: the follow-up on a vision for AI, tied to the employer's product | Nothing named |
| AI-104 | Shallow | Covered | `aieng#ps-metrics`: the follow-up on the skills that matter next, with a reason for each | Nothing named |
| AI-094 | Shallow | Covered | `aieng#b-choose`: the follow-up on a strategy for a fine-tuning product, starting from OpenAI's shutdown of self-serve fine-tuning | Nothing named |

### 6.3 Rows still not Covered (8, all lab only, all Shallow)

The second pass did not change `aieng#b-lab`, `aieng#b-kv`, `aieng#d-cost` or `aieng#b-transformer`, so these rows stand as in part 5. They matter only for applications to a model lab or an LLM core team. Part 5.3 has a short answer for each.

- **AI-051, LoRA from first principles.** `aieng#b-lab` gives the formula and the count of trained numbers. Not yet: why a low rank is enough, B starting at zero, merging B A into W, and a worked count.
- **AI-052, quantization with the math.** `aieng#b-lab` and p50 give the memory at 16 and 4 bits. Not yet: why fewer bytes make each token faster, and how a weight maps to an integer with a scale.
- **AI-053, speculative decoding with the theory.** `aieng#b-kv` explains it in words only. Not yet: the acceptance rule, and what sets the speedup.
- **AI-056, RoPE.** `aieng#b-lab` gives one sentence. Not yet: how the rotation of each pair of dimensions works, and why that gives relative distance.
- **AI-085, a custom attention mechanism.** `aieng#b-transformer` has standard attention in code and its n squared cost. Not yet: a variant, such as a sliding window, written and its cost worked out.
- **AI-088, debug a small transformer, then add a KV cache.** `aieng#b-kv` explains the cache in words. Not yet: a list of typical bugs, and code that adds a cache to a generation loop.
- **AI-089, batching on one GPU.** `aieng#d-cost` describes the batcher in two sentences. Not yet: code with a queue, a size and a wait limit, and a result for each caller.
- **AI-090, an API for batched sampling.** It has the same two sentences, plus paged attention in `aieng#b-kv`. Not yet: the API shape and continuous batching.

### 6.4 Checks on the second pass

- **The new code runs as the site says.** I ran three examples with `python3 -I`, and each printed what the site shows. `aieng#d-live` ends with a cancelled job and a done job, and refuses a move that is not allowed. The BM25 example in `aieng#r-defend` ranks refunds, then gift cards, then delivery. The greedy and beam search example in `aieng#b-sampling` gives A x at 0.20 against B z at 0.36. The NDCG example in `aieng#d-recsys` (0.84) was checked by hand.
- **The new facts match their sources (read on 2026-12-23).**
  - **Spend and ramp limits.** The `aieng#d-stream` rows on `enforced_spend_limit_reached` and `ramp_limit_exceeded`, and the rule to raise traffic by at most one step a minute, match https://platform.claude.com/docs/en/api/rate-limits.
  - **The resend rule.** Resending a stream that used structured outputs or strict tools, and not continuing it, matches https://platform.claude.com/docs/en/build-with-claude/streaming.
  - **OpenAI speech-to-text (p48).**
    - Realtime transcription sends text pieces as speech arrives, and a final transcript for each committed turn.
    - It gives no speaker labels.
    - `whisper-1` shuts down on 2027-02-26.
    - Sources: https://developers.openai.com/api/docs/guides/realtime-transcription and https://developers.openai.com/api/docs/deprecations.
  - **FastAPI.** FastAPI 0.135.0 added server-sent events with `EventSourceResponse`, a keep-alive comment every 15 seconds, and the `X-Accel-Buffering: no` header. Source: https://fastapi.tiangolo.com/tutorial/server-sent-events/.
  - **The GSM1k figure in `aieng#e-offline`.** The current version of the paper says accuracy dropped by up to 8%. Its first version said 13%. Source: https://arxiv.org/abs/2405.00332.
- **Nothing removed.** No topic was removed. The 37 earlier topics are all still there, so no Covered row lost its item.
