# AI models, MCP, agents, evals, retrieval and cloud AI: what changed from January 2025 to December 2026, and a check of the study site

Written 2026-12-23. Scope: model names, prices and context limits (Anthropic, OpenAI, Google, Meta, Mistral, DeepSeek, Qwen, Amazon Nova), the Model Context Protocol (MCP) and who runs it, A2A and AGENTS.md, agent frameworks and SDKs, eval and tracing tools, retrieval and embeddings, prompt caching and batch rules, and the AI services on AWS, Azure and Google Cloud. Part B checks the AI files under `site/data/` and research notes 13 and 31. No site or repo file was edited.

How to read the sources:

- "Docs tool" means I read the page through Anthropic's official documentation server (platform.claude.com) on 2026-12-23.
- "Fetched" means I read the page itself on 2026-12-23.
- "Snippet" means I saw only a search-result summary of the page.
- "Secondary" means a news, community or reference site, not the maker.
- "Memory" means my own knowledge, not confirmed this session. Those items are also listed under Gaps.

The shared web-search budget ran out partway through, so the later checks used only direct fetches of official pages.

Line numbers are as of 2026-12-23, about 12:30. Another session is editing the AI files today, so search for the quoted words if a line has moved.

## Changes 2025-2026

### Claude (Anthropic)

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Current lineup, price per million tokens (input / output):<br>- Claude Fable 5.2 (`claude-fable-5-2`): $8 / $40.<br>- Claude Opus 5.6 (`claude-opus-5-6`): $4 / $20.<br>- Claude Sonnet 5.6 (`claude-sonnet-5-6`): $2 / $10.<br>- Claude Haiku 5.5 (`claude-haiku-5-5`): $0.10 / $0.50 for prompts up to 100,000 tokens, and $0.50 / $2.50 above.<br>All four take 1M tokens of context and write up to 128,000 tokens. Claude Mythos 5.2 ($8 / $40) is offered only to some organizations. | Opus 5.6 and Sonnet 5.6: 2026-12-21. Fable 5.2: 2026-11-09. Haiku 5.5: 2026-10-07 | https://platform.claude.com/docs/en/models/overview and https://platform.claude.com/docs/en/about-claude/pricing (docs tool) | More important |
| Older models still on sale:<br>- Fable 5.1 and Fable 5: $10 / $50.<br>- Opus 5.5: $4 / $20.<br>- Opus 5, 4.8, 4.7 and 4.6: $5 / $25.<br>- Sonnet 5.5 and Sonnet 5: $2 / $10. Sonnet 5's introductory price became its standard price on 2026-08-10, so the planned rise to $3 / $15 did not happen.<br>- Sonnet 4.6: $3 / $15.<br>- Haiku 4.5: $1 / $5. | As of 2026-12-23 | Pricing page (docs tool); https://platform.claude.com/docs/en/release-notes/overview (docs tool) | Less important |
| Launch dates:<br>- 2025: Sonnet 3.7 (02-24), Opus 4 and Sonnet 4 (05-22), Opus 4.1 (08-05), Sonnet 4.5 (09-29), Haiku 4.5 (10-15), Opus 4.5 (11-24).<br>- 2026: Opus 4.6 (02-05), Sonnet 4.6 (02-17), Opus 4.7 (04-16), Opus 4.8 (05-28), Fable 5 and Mythos 5 (06-09), Sonnet 5 (06-30), Opus 5 (07-24), Fable 5.1 (09-01), Opus 5.5 (09-22), Sonnet 5.5 (09-28). | 2025 to 2026 | Release notes (docs tool) | Less important |
| Retired models; calls to them fail:<br>- Claude 2.0, Claude 2.1 and Sonnet 3: 2025-07-21.<br>- Sonnet 3.5, both versions: 2025-10-28.<br>- Opus 3: 2026-01-05.<br>- Sonnet 3.7 and Haiku 3.5: 2026-02-19.<br>- Haiku 3: 2026-04-20.<br>- Sonnet 4 and Opus 4: 2026-06-15.<br>- Opus 4.1: 2026-08-05.<br>- Sonnet 4.5: 2026-11-30, except on Bedrock's bedrock-runtime endpoint.<br>Opus 4.5 is deprecated and retires 2027-01-22. | 2025 to 2027 | https://platform.claude.com/docs/en/about-claude/model-deprecations (docs tool) | More important |
| API version `2026-10-21` removes `temperature`, `top_p` and `top_k`; sending them returns a 400 error. On older API versions, Opus 4.7 and later already return 400 for values other than the default. | 2026-10-21 | Release notes (docs tool) | More important |
| Adaptive thinking (`thinking: {type: "adaptive"}`) plus the effort setting replaces manual thinking budgets (`budget_tokens`). Manual budgets are deprecated on Opus 4.6 and return 400 on the newest models, such as Fable 5 and Haiku 5.5. Effort no longer needed a beta header from the same day. | 2026-02-05 (with Opus 4.6) | Release notes (docs tool) | More important |
| Prefilling the assistant message (writing the start of Claude's reply yourself, an old trick to force JSON) is not supported on Opus 4.6. It also returns 400 on Fable 5, Mythos 5 and Haiku 5.5. Structured outputs do that job now. | 2026-02-05 (Opus 4.6) | Release notes (docs tool) | More important |
| Structured outputs (output held to a JSON Schema) launched in beta. | 2025-11-14 | Release notes (docs tool) | More important |
| Prompt caching:<br>- The 1-hour cache became generally available. Writes cost 2x input, against 1.25x for the 5-minute cache.<br>- Automatic caching: one top-level `cache_control` field, and Claude moves the breakpoint forward as a chat grows. It is not available on Bedrock's bedrock-runtime endpoint.<br>- Cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and 5.6 and Sonnet 5.5 and 5.6, and 0.025x on Fable and Mythos 5.1 and 5.2.<br>- The smallest prompt that can be cached is 512 to 4,096 tokens, depending on the model.<br>- The 5-minute cache is refreshed free on each hit. | 1-hour cache GA: 2025-08-13. Automatic caching: 2026-02-19 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching (docs tool); release notes (docs tool) | More important |
| Batches: half price, up to 100,000 requests or 256 MB per batch. Most finish within 1 hour, and requests still unfinished after 24 hours expire. | Current rule | https://platform.claude.com/docs/en/build-with-claude/batch-processing (docs tool) | More important |
| 1M-token context:<br>- Beta on Sonnet 4 from 2025-08-12.<br>- Generally available for Opus 4.6 and Sonnet 4.6 on 2026-03-13.<br>- From the 4.6 models on, the whole window is billed at the standard price. The exception is Haiku 5.5's higher rate above 100,000 tokens. | 2025-08-12; 2026-03-13 | Release notes; pricing page (docs tool) | More important |
| A new tokenizer arrived with Opus 4.7: the same text gives roughly 30 percent more tokens than on older models. Anthropic gives 1M tokens as roughly 555,000 words. | 2026-04-16 | Release notes; models overview (docs tool) | Less important |
| US-only inference (`inference_geo`) costs 1.1 times the price, for models released after 2026-02-01. | 2026-02-05 | Release notes (docs tool) | Less important |
| Agent features:<br>- MCP connector, Files API and code execution: beta 2025-05-22.<br>- Memory tool and context editing: 2025-09-29.<br>- Agent Skills: 2025-10-16.<br>- Tool search and programmatic tool calling: 2025-11-24.<br>- Compaction API: beta 2026-02-05.<br>- Claude Managed Agents (Anthropic hosts the agent loop and a sandbox): beta 2026-04-08.<br>- Files API and Agent Skills generally available: 2026-08-19. | 2025 to 2026 | Release notes (docs tool) | Less important (More for agent roles) |
| Where Claude runs:<br>- Microsoft Foundry: 2025-11-18.<br>- Claude Platform on AWS: 2026-05-11.<br>- Amazon Bedrock: two Anthropic pages, "Claude in Amazon Bedrock" (bedrock-mantle) and "Claude on Amazon Bedrock" (bedrock-runtime, the InvokeModel and Converse APIs).<br>- Claude Managed Agents on Bedrock: beta, announced at re:Invent 2026. | 2025 to 2026 | Release notes; https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock (docs tool) | Less important |
| Rate limits:<br>- Reaching your tier's monthly spending cap returns 429 with `enforced_spend_limit_reached` and no retry-after header.<br>- A lower limit that you set yourself returns 400.<br>- 60 requests a minute may be enforced as 1 a second.<br>- Cache reads do not count toward the input-tokens-per-minute limit. | Current rule | https://platform.claude.com/docs/en/api/rate-limits (docs tool) | Less important |
| The Claude Code SDK was renamed the Claude Agent SDK. The packages are `claude-agent-sdk` and `@anthropic-ai/claude-agent-sdk`, and `ClaudeCodeOptions` became `ClaudeAgentOptions`. | Late September 2025 (date not confirmed) | https://code.claude.com/docs/en/agent-sdk/migration-guide (fetched) | Less important |
| The SDKs moved to the Apache 2.0 license, and a Rust SDK went into beta. | 2026-10-21; 2026-12-16 | Release notes (docs tool) | Less important |

### OpenAI

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Current GPT-6 models, price per million tokens (input / cached input / output):<br>- GPT-6.3 Astra (`gpt-6.3-astra`): $8 / $0.40 / $40.<br>- GPT-6.2 Sol (`gpt-6.2-sol`): $2 / $0.10 / $10.<br>- GPT-6.1 Terra (`gpt-6.1-terra`): $1 / $0.05 / $5.<br>- GPT-6 Luna (`gpt-6-luna`): $0.10 / $0.01 / $0.50.<br>All have about 1.05M tokens of context and up to 128,000 output tokens. Higher "Long" rates apply above 272,000 input tokens. | GPT-6 Astra: 2026-09-03. Sol and Luna: 2026-09-22. 6.1 Sol: 2026-09-29. 6.1 Terra: 2026-10-26. 6.2 Astra and Sol: 2026-11-17. 6.3 Astra: 2026-12-11 | https://developers.openai.com/api/docs/models, https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/changelog (fetched) | More important |
| Models from 2025 to mid-2026, for history questions:<br>- 2025: o3-mini (01-31), GPT-4.5 preview (02-27), GPT-4.1 (04-14), o3 and o4-mini (04-16), GPT-5 (08-07), GPT-5.1 (11-13), GPT-5.2 (12-11).<br>- 2026: GPT-5.4 (03-05), GPT-5.5 (04-24), GPT-5.6 Sol, Terra and Luna (07-09). | 2025 to 2026 | Changelog (fetched) | Less important |
| Shutdowns:<br>- 2026-10-23: o1, o1-pro, o3-mini, o4-mini, gpt-4, gpt-4-turbo and gpt-3.5-turbo.<br>- 2026-12-11: gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro.<br>- Next: gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini on 2027-01-14, and gpt-5.1 on 2027-04-01.<br>The o-series is gone from the API, and the models page no longer lists it. | 2026 to 2027 | https://developers.openai.com/api/docs/deprecations (fetched) | More important |
| APIs:<br>- The Responses API and the Agents SDK launched together.<br>- Responses can call remote MCP servers from 2025-05-20.<br>- The Conversations API arrived on 2025-08-20.<br>- The Assistants API was deprecated on 2025-08-26 and shut down on 2026-08-26. Responses plus Conversations replace it.<br>- Chat Completions is still supported. | 2025-03-11 to 2026-08-26 | Changelog; deprecations; https://developers.openai.com/api/docs/guides/migrate-to-responses (fetched) | More important |
| Shut down: Agent Builder (launched with ChatKit on 2025-10-06), the Evals API and dashboard, and `/v1/prompts`. OpenAI names Promptfoo as the replacement for Evals. | Announced 2026-06-03; shut down 2026-11-30 | Deprecations (fetched) | More important |
| Prompt caching on GPT-5.6 and later:<br>- On by default.<br>- At least 1,024 visible input tokens.<br>- The cache lives 30 minutes by default, or 12 hours on the Responses API.<br>- Reads cost 0.1x input, or 0.05x on GPT-6.1 Sol, 6.1 Terra, 6.2 Sol, 6.2 Astra and 6.3 Astra.<br>- Writes now cost 1.25x input for 30 minutes and 2.5x for 12 hours.<br>On earlier models there is no write charge, and retention is `in_memory` or `24h`. `24h` is the default for organizations without Zero Data Retention. | 24-hour retention: 2025-11-13. Made the default: 2026-05-29. GPT-5.6: 2026-07-09. 12-hour caching: 2026-10-20 | https://developers.openai.com/api/docs/guides/prompt-caching and changelog (fetched) | More important |
| Priority processing was renamed Fast mode. Batch is still about half price. | 2026-07-30 | Changelog; pricing (fetched) | Less important |
| Self-serve fine-tuning was shut down. | 2026-12-15 | Changelog (fetched) | Less important |
| Embedding models unchanged, price per million tokens:<br>- text-embedding-3-small: $0.02.<br>- text-embedding-3-large: $0.13.<br>- ada-002: $0.10.<br>No newer OpenAI embedding model is listed. | As of 2026-12-23 | Pricing (fetched) | Less important |
| Open-weight models: gpt-oss-120b and gpt-oss-20b, then gpt-oss-safeguard. Bedrock serves them without an AWS Marketplace subscription. The OpenAI models and pricing pages do not list them. | August 2025 (memory); safeguard 2025-10-29 | Changelog (fetched); https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html (fetched) | Less important |
| OpenAI agreed to buy Promptfoo, the open-source eval and red-teaming tool. | Announced 2026-03-09 | https://openai.com/index/openai-to-acquire-promptfoo/ (fetched) | Less important |
| OpenAI stopped reporting SWE-bench Verified because many of its tasks are flawed, and pointed to SWE-bench Pro instead. In July 2026 OpenAI found about 30% of the tasks in Pro broken and took that advice back (https://openai.com/index/separating-signal-from-noise-coding-evaluations, read 2026-12-24). | 2026-02-23 | https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (fetched) | Less important |
| OpenAI models on Bedrock: GPT-6 Sol, GPT-6 Luna, GPT-6 Astra, GPT-6.2 Cyber and GPT-5.6 Terra. Remote MCP does not work there. | No date on the page | https://developers.openai.com/api/docs/guides/amazon-bedrock (fetched) | Less important |

### Google

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Gemini 4, price per million tokens (input / output):<br>- gemini-4-carbon: $4 / $20 (2026-11-10).<br>- gemini-4-neon: $3 / $15 (2026-11-18).<br>- gemini-4-hydrogen: $1.50 / $7.50 (2026-11-12).<br>- gemini-helium: $1.50 / $7.50 (2026-12-18).<br>Carbon, Neon and Helium take 1M input tokens. gemini-4-argon (GA 2026-10-13) was deprecated on 2026-12-01, and its calls go to Carbon from 2026-12-15. | 2026-10 to 2026-12 | https://aistudio.google.com/docs/models, https://aistudio.google.com/docs/pricing and https://aistudio.google.com/docs/deprecations (fetched) | Less important (More for Google roles) |
| Gemini 3.x:<br>- 3 Pro preview: 2025-11-18, shut down 2026-03-09.<br>- 3 Flash preview: 2025-12-17, $0.50 / $3.<br>- 3.1 Pro preview: 2026-02-19, $2 / $12 up to 200,000 tokens and $4 / $18 above.<br>- 3.1 Flash-Lite GA: 2026-05-07, $0.25 / $1.50.<br>- 3.5 Flash-Lite and 3.6 Flash GA: 2026-07-21.<br>- 3.8 Flash GA: 2026-09-02. | 2025 to 2026 | https://aistudio.google.com/docs/changelog (fetched) | Less important |
| Shutdowns: Gemini 2.0 Flash and Flash-Lite on 2026-06-01, and Gemini 2.5 Pro and 2.5 Flash on 2026-12-01. 2.5 Flash-Lite is still offered at $0.10 / $0.40. | 2026 | Deprecations (fetched) | Less important |
| Caching and batch: Gemini 4 caches only on its own (implicit caching), and cache reads cost 5 percent of the input price. Cache writes will cost 1.25x from 2027-01-12. Batch Mode is about half price. | Batch Mode: 2025-07-07 | Pricing; changelog (fetched) | Less important |
| Embeddings:<br>- gemini-embedding-001 became stable on 2025-07-14.<br>- gemini-embedding-2, which also embeds images and other media, became generally available on 2026-04-22.<br>- text-embedding-004 was shut down on 2026-01-14. | 2025 to 2026 | Changelog; deprecations (fetched) | Less important |
| Vertex AI became the Gemini Enterprise Agent Platform. Google says all Vertex AI services and plans now come only through the Agent Platform.<br>- Model Garden keeps its name.<br>- Agent Studio (low-code) and a "re-engineered" Agent Runtime are part of it.<br>- Agents reach staff through the Gemini Enterprise app.<br>One secondary source maps Vertex AI Studio to Agent Studio and Agent Engine to Agent Runtime; Google's post does not. | 2026-04-22 (Cloud Next '26) | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform (fetched) | Less important (More for Google roles) |

### Other model makers

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| DeepSeek V4 preview: V4 Pro has 1.6T parameters in total, 49B of them active per token. V4 Flash has 284B, 13B active. Both take 1M tokens of context.<br>Current API prices per million tokens, off-peak:<br>- `deepseek-flash`: $0.15 input (cache miss), $0.60 output.<br>- `deepseek-v4-pro`: $0.66 input, $1.98 output.<br>Peak prices are double. Output goes up to 384,000 tokens. | 2026-04-24 | https://api-docs.deepseek.com/news/news260424 and https://api-docs.deepseek.com/quick_start/pricing (fetched) | Less important |
| Qwen (Alibaba):<br>- Qwen3: 2025-04-29.<br>- Qwen3.8-27B: Apache 2.0 license, 262,000-token native context that can be extended to 1M.<br>- Qwen3.8 flagship: open weights, 2.4T parameters in total, 95B active.<br>Only Wikipedia gives dates for Qwen3.5 (February 2026) and Qwen 4 (late 2026). | 2025-04-29; 2026-08-17 | https://www.alibabacloud.com/es/press-room/alibaba-introduces-qwen3-setting-new-benchmark (official); https://www.alibabacloud.com/blog/alibaba-unveils-qwen3-8-27b-and-releases-weights-of-qwen3-8-flagship-model_603463 (fetched) | Less important |
| Mistral:<br>- Small 4: 2026-03-16.<br>- Medium 3.5: 2026-04-29, a 128B dense model with 256,000 tokens of context.<br>- Large 4: version 26.10.<br>- Open-weight Mistral 5 Nano and Mistral 5 Flash: December 2026 per a TechCrunch report (secondary).<br>Mistral Large 3 was deprecated on 2026-10-31 and retires 2027-04-30. | 2026 | https://docs.mistral.ai/models and https://mistral.ai/news/mistral-small-4/ (fetched) | Less important |
| Meta: Llama 4 Scout and Maverick (April 2025) are still the newest Llama models. Muse Spark (April 2026) has closed weights. One secondary source reports an open 30B model, Muse Glimmer, around August 2026. | 2025-04; 2026-04 | https://finance.yahoo.com/sectors/technology/articles/meta-unveils-muse-spark-first-170548543.html (secondary) | Less important |
| Amazon Nova 2:<br>- Nova 2 Lite: 1M context, $0.30 / $2.50 (prices from a snippet).<br>- Nova 2 Pro: preview, $1.25 / $10 (prices from a snippet).<br>- Nova 2 Sonic (speech) and Nova 2 Omni.<br>At re:Invent 2026 Amazon added Ergo, an open-weights agent model on Bedrock and Trainium3. | 2025-12-02; 2026-12-01 | https://aws.amazon.com/blogs/aws/top-announcements-of-aws-reinvent-2025 (snippet); https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates (fetched) | Less important (More for AWS roles) |

### MCP, A2A and AGENTS.md

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| MCP 2025-03-26:<br>- Authorization based on OAuth 2.1.<br>- Streamable HTTP replaced the HTTP+SSE transport.<br>- JSON-RPC batching.<br>- Tool annotations: hints such as read-only or destructive.<br>- Audio content.<br>- Argument completions. | 2025-03-26 | https://modelcontextprotocol.io/specification/2025-03-26/changelog (fetched) | More important |
| MCP 2025-06-18:<br>- Batching removed.<br>- Structured tool output (`outputSchema`, `structuredContent`).<br>- Servers count as OAuth resource servers. Clients must send resource indicators (RFC 8707), so a token works only for the server it was issued for.<br>- Elicitation: the server asks the user for input.<br>- Resource links in tool results.<br>- The `MCP-Protocol-Version` header is required on HTTP.<br>- A `title` field for display names. | 2025-06-18 | https://modelcontextprotocol.io/specification/2025-06-18/changelog (fetched) | More important |
| MCP 2025-11-25:<br>- OpenID Connect discovery.<br>- Icons.<br>- Scopes granted step by step.<br>- Tool naming rules.<br>- URL-mode elicitation: the server sends the user to a web page, for example to sign in.<br>- Tool calls inside sampling.<br>- Client ID Metadata Documents as the recommended way to register clients.<br>- Tasks for long-running calls (experimental).<br>- Input validation errors come back as tool results with `isError`, so the model can fix its call (SEP-1303).<br>- JSON Schema 2020-12 as the default.<br>- SDK tiers and a governance model. | 2025-11-25 | https://modelcontextprotocol.io/specification/2025-11-25/changelog (fetched) | More important |
| MCP 2026-07-28, the current version, is stateless:<br>- No `initialize` handshake and no protocol sessions (`Mcp-Session-Id`). Each request carries its protocol version and the client's capabilities in `_meta`.<br>- Servers answer `server/discover`.<br>- `subscriptions/listen` replaces the GET stream and `resources/subscribe`.<br>- `ping`, `logging/setLevel` and the roots change notification are gone.<br>- Tasks moved to an extension.<br>- Requests from the server to the client (sampling, elicitation, roots) are replaced by a result that asks the client for input (`InputRequiredResult`, the MRTR pattern).<br>- Resuming an SSE stream with `Last-Event-ID` is removed.<br>- OpenTelemetry trace context.<br>- `Mcp-Method` and `Mcp-Name` headers.<br>- "Resource not found" is error -32602. | 2026-07-28 | https://modelcontextprotocol.io/specification/2026-07-28/changelog and https://blog.modelcontextprotocol.io/posts/2026-07-28/ (fetched) | More important |
| Deprecated in MCP 2026-07-28, under a new 12-month policy:<br>- Roots, sampling and logging, and Dynamic Client Registration (in favor of Client ID Metadata Documents). These can be removed in the first version on or after 2027-07-28.<br>- The old HTTP+SSE transport, to be removed 3 months after SEP-2596 is final. | 2026-07-28 | https://modelcontextprotocol.io/specification/2026-07-28/deprecated (fetched) | More important |
| The tier 1 SDKs (TypeScript, Python, Go, C#) support 2026-07-28. Rust is in beta. | 2026-07-28 | https://blog.modelcontextprotocol.io/posts/2026-07-28/ (fetched) | Less important |
| The Linux Foundation formed the Agentic AI Foundation.<br>- Founding projects: MCP (from Anthropic), goose (Block) and AGENTS.md (OpenAI). OpenAI released AGENTS.md in August 2025, and more than 60,000 projects use it.<br>- Platinum members: AWS, Anthropic, Block, Bloomberg, Cloudflare, Google, Microsoft and OpenAI.<br>- agentgateway joined as a fourth project on 2026-06-04 (secondary). | 2025-12-09 | https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation (fetched); https://latent.space/wiki/aaif/ (secondary) | More important |
| A2A, Google's agent-to-agent protocol, reached version 1.0. Google's anniversary post places it in March 2026, and Microsoft Agent Framework added A2A v1. From memory: A2A started in April 2025 and moved to the Linux Foundation in June 2025. | Early 2026 | https://opensource.googleblog.com/2026/04/a-year-of-open-collaboration-celebrating-the-anniversary-of-a2a.html (fetched); https://devblogs.microsoft.com/agent-framework/a2a-v1-is-here-cross-platform-agent-communication-in-microsoft-agent-framework-for-net/ (snippet) | Less important |

### Agent frameworks and SDKs

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| LangChain 1.0 and LangGraph 1.0 became generally available. `langgraph.prebuilt` is deprecated in favor of `langchain.agents` (`create_agent`). LangGraph 1.1 (2026-03-10) and 1.2 (2026-05-12) followed; there is no 2.0. | 2025-10-22 | https://blog.langchain.com/langchain-langgraph-1dot0, https://docs.langchain.com/oss/python/releases/langgraph-v1 and https://docs.langchain.com/oss/python/releases/changelog (fetched) | More important |
| Microsoft Agent Framework 1.0 (Python and .NET) became generally available. It succeeds Semantic Kernel and AutoGen for new work; its public preview was on 2025-10-01. Sources differ on how much Semantic Kernel is still being developed. | 2026-04-03 | https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/ (fetched) | More important for Azure roles |
| The OpenAI Agents SDK, launched with Responses, covers tools, handoffs, guardrails and human approval. An Agents API entered public beta on 2026-09-10. | 2025-03-11; 2026-09-10 | Changelog (fetched) | Less important |
| Claude Agent SDK: the agent loop behind Claude Code, as a library. Claude Managed Agents: Anthropic runs the loop and the sandbox for you. | 2025-09 (not confirmed); beta 2026-04-08 | Migration guide (fetched); release notes (docs tool) | Less important (More for Anthropic roles) |
| Amazon Bedrock AgentCore: a runtime, memory, gateway, identity and tracing for agents built with any framework. It became generally available in October 2025 (memory).<br>- Policy and Evaluations: preview on 2025-12-02, generally available on 2026-03-03 and 2026-03-31 (GA dates from a snippet). Checked 2026-12-23 on AgentCore's document history (https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/doc-history.html): both GA entries sit under March 2026, and AgentCore itself under October 2025; the page gives months, not days.<br>- re:Invent 2026 added payments and connections (preview) and cost visibility.<br>Strands Agents is AWS's open-source agent SDK (since May 2025, memory). | 2025-10 to 2026-12 | https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-agentcore-policy-evaluations-preview (fetched); https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates (fetched) | More important for AWS roles |
| Google Agent Development Kit (ADK), CrewAI, LlamaIndex and Pydantic AI: not checked (see Gaps). | | | Less important |

### Evals, tracing and benchmarks

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| OpenAI shut down its Evals API and dashboard and names Promptfoo as the replacement. OpenAI had agreed to buy Promptfoo. | Purchase announced 2026-03-09; shutdown 2026-11-30 | https://openai.com/index/openai-to-acquire-promptfoo/ and https://developers.openai.com/api/docs/deprecations (fetched) | More important |
| ClickHouse bought Langfuse, the open-source tool for tracing and evaluating LLM apps. | 2026-01-16 | https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability and https://langfuse.com/blog/joining-clickhouse (fetched) | Less important |
| The clouds now offer managed graders: AWS AgentCore Evaluations, and Microsoft Foundry evaluators, which score 1 to 5 and pass at 3 by default. (Checked 2026-12-23: that scale is for the AI-judged quality evaluators such as groundedness and relevance; Groundedness Pro returns true or false, and Document Retrieval returns ranking metrics.) | AgentCore preview: 2025-12-02; GA March 2026 (AgentCore document history) | https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-agentcore-policy-evaluations-preview; https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators | Less important |
| SWE-bench Verified is no longer OpenAI's headline coding benchmark. | 2026-02-23 | https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (fetched) | Less important |
| Ragas, DeepEval, Braintrust, Arize Phoenix and LangSmith versions, and the status of MMLU, GPQA and Humanity's Last Exam: not checked (see Gaps). | | | |

### Retrieval, embeddings and vector stores

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Amazon S3 Vectors:<br>- Vector buckets and indexes with similarity, full-text (BM25) and hybrid search in the same index.<br>- Queries take under a second, and as little as 100 ms when frequent.<br>- A vector store for Bedrock Knowledge Bases, and a cheaper storage tier for OpenSearch.<br>The page gives no general-availability date. | As of 2026-12-23 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html (fetched) | More important for AWS roles |
| pgvector 1.0.0:<br>- Iterative index scans are on by default for HNSW.<br>- IVFFlat probes default to the square root of the list count.<br>- Asynchronous I/O for indexes.<br>- Postgres 13 and 14 are no longer supported.<br>Before it: 0.8.1 (2025-09-04, Postgres 18 support), then bug-fix releases 0.8.2 to 0.8.7 in 2026. | 2026-12-08 | https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md (fetched) | Less important |
| Microsoft Learn now titles the Azure AI Search docs "Foundry IQ (Azure AI Search)".<br>- Knowledge bases add agentic retrieval: an LLM plans subqueries, runs them in parallel over several knowledge sources, then reranks and merges the results.<br>- Classic search is one index and one request.<br>- Document-level permission filtering became generally available for supported Blob, ADLS Gen2 and SharePoint sources in REST API `2026-10-01`. | Page updated 2026-11-17 | https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search (fetched) | More important for Azure roles |
| Long context against RAG: 1M-token windows are now normal (all four current Claude models, GPT-6.x at about 1.05M, Gemini 4). So the trade-off is cost, speed and who may see what, not whether the text fits. Some prices rise above a size: OpenAI above 272,000 input tokens, Gemini 3.1 Pro above 200,000, Claude Haiku 5.5 above 100,000. | 2026 | Claude models overview (docs tool); OpenAI and Google pricing pages (fetched) | More important |
| OpenAI's embedding models did not change. Google made gemini-embedding-001 stable and released gemini-embedding-2, which also embeds images and other media. Cohere, Voyage, Titan and Nova embeddings were not checked. | 2025 to 2026 | OpenAI pricing; Google changelog (fetched) | Less important |

### AWS AI services

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Bedrock model access:<br>- In commercial Regions, serverless models are enabled automatically on the first call. The Model access page now applies only to GovCloud.<br>- That first call needs AWS Marketplace subscribe permissions and a valid payment method, and setup can take up to 15 minutes.<br>- Anthropic models older than Claude Opus 4.7 still need a one-time use case form, but not through bedrock-mantle. | 2025-10-15 | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-automatic-enablement-serverless-foundation-models (fetched); https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html (fetched) | More important |
| Bedrock has two endpoints:<br>- bedrock-runtime, which AWS recommends for most new apps: InvokeModel, Converse, OpenAI-compatible Chat Completions and Responses, and the Anthropic Messages API.<br>- bedrock-mantle, added with the OpenAI-compatible Responses API: Responses, Chat Completions and Messages, plus server-side tools, background requests, Projects and Workspaces.<br>Guardrails, prompt routing and cross-Region inference work only on bedrock-runtime. The per-token price is the same on both. Bedrock API keys work on both, including with the OpenAI SDK. | 2025-12 (bedrock-mantle) | https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html (fetched); https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-responses-api-from-openai (fetched) | More important |
| Bedrock token quotas:<br>- A request first reserves its input tokens plus `max_tokens`.<br>- At the end Bedrock counts the input, the cache writes, and the output times the model's burndown rate. Each Anthropic model card lists its rate; GPT-5.6 Sol, Terra and Luna count 10 times on bedrock-runtime.<br>- Cache reads do not count.<br>- Models that are only on bedrock-mantle have separate input and output quotas. | As of 2026-12-23 | https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html (fetched) | More important for AWS support |
| re:Invent 2026:<br>- Amazon Ergo, an open-weights agent model.<br>- Bedrock Gateway with smart routing (gated preview).<br>- Claude Managed Agents for Bedrock (preview).<br>- OpenAI GPT-6 Cyber on Bedrock.<br>- AgentCore payments and connections (preview), and cost visibility.<br>- SageMaker AI Catalog, and system tables in SageMaker Unified Studio.<br>- AWS Context (GA) and IAM for agents. | 2026-12-01 | https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates (fetched) | Less important (More for AWS AI roles) |

### Azure AI services

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| New names: Azure AI Foundry became Microsoft Foundry, Azure AI Services became Foundry Tools, and content filters are now called guardrails. Claude models arrived in Foundry the same day. | 2025-11-18 (Ignite 2025) | https://azure.microsoft.com/en-us/blog/microsoft-foundry-scale-innovation-on-a-modular-interoperable-and-secure-agent-stack/ (snippet); Claude release notes (docs tool) | More important for Azure roles |
| Foundry Agent Service v2 uses conversations, items and responses, like OpenAI's Responses API, in place of threads, messages and runs. Classic agents are deprecated and retire on 2027-03-31. | Retirement 2027-03-31 | https://learn.microsoft.com/en-us/azure/foundry-classic/agents/whats-new (snippet; page read in full on 2026-12-23: "Agents (classic) are now deprecated and will be retired on March 31, 2027") | More important for Azure roles |
| There are Ignite 2026 posts for Foundry and Foundry Agent Service, but I did not read them. | About 2026-11-18 | https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/ (not read) | Less important |

## Site fixes needed

Nothing checked was flatly wrong. The site's AI pages were largely brought up to date on 2026-12-22 and 2026-12-23. Two claims leave out something an interviewer could ask about; the other rows are optional.

| File | Line and item id | Old text | New text | Source URL | Date of change |
|---|---|---|---|---|---|
| site/data/t/aiml.js | L1142, `amazon-bedrock` ("more") | "Apps call the `bedrock-runtime` endpoint with `InvokeModel` or `Converse`." | Apps call the `bedrock-runtime` endpoint with `InvokeModel` or `Converse`, or with the OpenAI-compatible Chat Completions and Responses APIs and the Anthropic Messages API. A second endpoint, `bedrock-mantle`, added in December 2025, has the same OpenAI-compatible APIs and the Messages API, plus server-side tools, background requests, Projects and Workspaces. Guardrails, prompt routing and cross-Region inference work only on `bedrock-runtime`, and AWS recommends it for most new apps. The price per token is the same on both (checked 2026-12-23). | https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html ; https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-responses-api-from-openai | December 2025 (bedrock-mantle); page as of 2026-12-23 |
| site/data/t/llm.js | L696, `mcp` ("more") | "Sampling and roots are deprecated as of protocol version 2026-07-28." | Roots, sampling and logging are deprecated as of protocol version 2026-07-28, and can be removed in the first version on or after 2027-07-28. That version also dropped the `initialize` handshake and protocol sessions (`Mcp-Session-Id`). Each request now carries its own protocol version, and a client asks what a server offers with `server/discover`. | https://modelcontextprotocol.io/specification/2026-07-28/deprecated ; https://modelcontextprotocol.io/specification/2026-07-28/changelog | 2026-07-28 |
| site/data/q/llm.js (optional) | `llm-22` (starts L746), "e" | "cached input costs up to 95 percent less, and the usage shows `cached_tokens`." | Keep it, and add after it: "On GPT-5.6 and later, OpenAI also charges for writing the cache: 1.25 times the input price for the default 30-minute lifetime, and 2.5 times for the 12-hour one on the Responses API. Earlier models have no write charge." | https://developers.openai.com/api/docs/guides/prompt-caching | GPT-5.6: 2026-07-09; 12-hour caching: 2026-10-20 |
| site/data/t/aiml.js (optional) | L1693, `bedrock-model-access` ("more") | "Some Anthropic models also need a one-time use case form." | Anthropic models older than Claude Opus 4.7 also need a one-time use case form, except when called through the `bedrock-mantle` endpoint. | https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html | AWS gives no date; Opus 4.7 launched 2026-04-16 |
| site/data/guide/data-ai.js L147 (`dai-llm`) and site/data/interview/design-topics-3.js L440 (optional) | Both places | "Foundry IQ (called Azure AI Search until November 2026)" | Foundry IQ (Azure AI Search). Microsoft's docs now print both names together, so expect either name. | https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search | Page updated 2026-11-17; no official rename date found |
| site/data/interview/design-topics-3.js (optional) | L409 | "Most current Claude models accept 1 million tokens" | All four models in Anthropic's current lineup (Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5) accept 1 million tokens. Some older models still on sale, such as Opus 4.5, take 200,000. | https://platform.claude.com/docs/en/models/overview | 2026-12-21 |

Topics the AI pages do not cover yet, which interviews for these roles may ask about. Each is a suggestion, not a fix:

- More important:
  - Amazon Bedrock AgentCore and Strands Agents. No card names them, and they are AWS's agent platform.
  - The tools people name for evals: Promptfoo (now OpenAI's), Langfuse (now ClickHouse's), LangSmith, Ragas and DeepEval. The site teaches the method but names no tool.
  - No item says that several new Claude models reject a prefilled assistant reply. Prefilling is a common old prompt trick.
- Less important:
  - MCP sign-in changes: resource indicators (2025-06-18), and Client ID Metadata Documents in place of Dynamic Client Registration (2025-11-25 and 2026-07-28).
  - S3 Vectors full-text and hybrid search.

## Add an as-of date

These claims are correct on 2026-12-23 but change often. Add "(checked 2026-12-23)" or "as of December 2026" where there is none yet.

Already dated:

- site/data/interview/design-topics-1.js L208: "The prices in the table are those of Claude Sonnet 5.6 on 2026-12-22".
- site/data/interview/design-topics-3.js L637 to L638: the worked bill, which says "Prices from 2026-12-22".
- site/data/t/aiml.js L1237 and L1281 (`temperature`, `top-p`): Opus 4.7 and later, and API version 2026-10-21.
- site/data/t/aiml.js L1723 (`bedrock-token-quotas`): "checked 2026-12-23".
- site/data/q/llm.js `llm-21` to `llm-25` (from L709): "checked 2026-12-23".

Need a date, Claude prices and limits:

- site/data/interview/design-topics-1.js L203: the AI cost row ($2 and $10 per million tokens).
- site/data/interview/design-topics-1.js L240: about 900 tokens for a 500-word page; a PDF page is 1,500 to 3,000 tokens, plus up to about 1,600 for its picture. Anthropic says at most 1,568 visual tokens per page, so the figure is right: https://platform.claude.com/docs/en/build-with-claude/pdf-support
- site/data/interview/design-topics-3.js L220 to L221: rate limits. 60 a minute may be enforced as 1 a second; 429 at the tier's spending cap; 400 for a limit you set yourself.
- site/data/interview/design-topics-3.js L223 and L661: the batch rules (100,000 requests, half price, usually within an hour, ends after 24 hours).
- site/data/interview/design-topics-3.js L275: the cache prices (writes 1.25x, or 2x for 1 hour; reads a tenth or less).
- site/data/interview/design-topics-3.js L409 and L444: 1M tokens; $2 per million input tokens, and about 5 cents from the cache.
- site/data/interview/design-topics-3.js L660 to L662: the price table (Opus 5.6 $4 and $20, Sonnet 5.6 $2 and $10, Haiku 5.5 from $0.10 and $0.50).
- site/data/interview/design-scenarios.js L149: 900 tokens a page, so 9,000 documents of 12 pages are about 97 million tokens.
- site/data/t/llm.js L170 (`prompt-caching`): 5-minute default lifetime and a 1-hour option.
- site/data/q/llm.js L99 to L106 (`llm-03`): "the largest is 4,096 tokens" and the 5-minute lifetime.
- site/data/q/aiml.js `ml-24` (about L642): temperature on Opus 4.7 and later.

Need a date, MCP:

- site/data/t/llm.js L696 (`mcp`): say that 2026-07-28 is the current version as of 2026-12-23.
- site/data/q/aitools.js `ait-15` (about L471 to L496) and `ait-16` (about L505 to L526): MCP 2026-07-28 rules on annotations and `isError`.

Need a date, AWS:

- site/data/t/aiml.js L1142 (`amazon-bedrock`): after the fix above.
- site/data/t/aiml.js L1310 and L1344 (`embedding`): Titan's 1,024 numbers, and 1,536 dimensions for text-embedding-3-small.
- site/data/t/aiml.js L1362 (`vector-database`): the vector stores that Knowledge Bases can use.
- site/data/t/aiml.js L1693 (`bedrock-model-access`): enabled on first use, up to 15 minutes.
- site/data/guide/support.js L127 (`sup-ml`): the Bedrock model access text.

Need a date, embedding limits:

- site/data/q/llm.js L270 (`llm-08`) and site/data/guide/data-ai.js L147: text-embedding-3-small takes about 8,000 input tokens.

Need a date, Azure:

- site/data/t/llm.js `microsoft-foundry` (about L878 to L888) and `foundry-agent-service` (about L937 to L950): the new names, and classic agents retiring 2027-03-31.
- site/data/guide/data-ai.js L147 (`dai-llm`): the names table and the temperature note.
- research/13-data-ai-engineer-hiring.md L60: the Foundry names and the 2027-03-31 retirement.

Need a date or a note, Google:

- site/data/q/dsml.js L396 (`ds-13`), site/data/t/dsml.js L802 (`external-model`) and site/data/guide/solutions.js L175 (`sol-dsml`) say "Vertex AI". That is right for Dataiku's feature, but add: "Google now delivers Vertex AI through the Gemini Enterprise Agent Platform (April 2026)."
- site/data/interview/se-review.js L21 and research/31 L200: "in May 2026 Google said it would test Gemini in one round". research/31 already marks this as not confirmed. Keep the month.

## What changed in 2025 and 2026, by subject

### Which model, how fast, how much (`aicost`)

- More important: Anthropic's current lineup is Fable 5.2 ($8 in and $40 out per million tokens), Opus 5.6 ($4 and $20), Sonnet 5.6 ($2 and $10) and Haiku 5.5 ($0.10 and $0.50 up to 100,000 tokens). All four take 1M tokens and write up to 128,000.
- More important: OpenAI's current models are GPT-6.x: Astra ($8 and $40), Sol ($2 and $10), Terra ($1 and $5) and Luna ($0.10 and $0.50), each with about 1.05M tokens of context.
  - The o-series and the GPT-4-era models are shut down: o1, o3-mini, o4-mini and GPT-4 on 2026-10-23, then o3 and GPT-5 on 2026-12-11.
  - GPT-4o and GPT-4.1 follow on 2027-01-14.
- More important: Prompt caching changed at all three providers.
  - Claude: automatic caching from 2026-02-19, and reads as cheap as 0.05 or 0.025 times input on the newest models.
  - OpenAI on GPT-5.6 and later: the cache lasts 30 minutes by default, or 12 hours, and writes now cost 1.25 or 2.5 times input.
  - Gemini 4: caching happens on its own, and reads cost 5 percent of input.
- More important: Batches are still about half price at all three providers. A Claude batch holds up to 100,000 requests or 256 MB, and most finish within an hour.
- Less important: Claude's tokenizer since Opus 4.7 makes about 30 percent more tokens for the same text, so a cost estimate from an older model comes out low.
- Less important: Gemini 4 arrived from October to December 2026: Carbon $4 and $20, Neon $3 and $15, Hydrogen and Helium $1.50 and $7.50. Gemini 2.5 Pro and Flash were shut down on 2026-12-01.

### Assistants over documents (RAG) (`rag`)

- More important: Context windows of 1M tokens are now normal at Anthropic, OpenAI and Google. "Do we need retrieval at all?" is now a question of cost, speed and who may see what. Retrieval still wins for collections far larger than 1M tokens, for document-level permissions, and for citing sources.
- More important: Hybrid search (keyword plus vector, merged with Reciprocal Rank Fusion) followed by reranking is still the standard advice. Amazon S3 Vectors now does full-text and hybrid search in the same index.
- Less important: OpenAI's embedding models did not change (text-embedding-3-small and -large).
  - Google made gemini-embedding-001 stable (July 2025) and released gemini-embedding-2, which also embeds images and other media (GA April 2026).
  - Google's text-embedding-004 was shut down on 2026-01-14.
- Less important: pgvector reached 1.0.0 on 2026-12-08. Iterative index scans are on by default for HNSW, and Postgres 13 and 14 are no longer supported.
- Less important: Microsoft's docs now call Azure AI Search "Foundry IQ (Azure AI Search)". Its knowledge bases add agentic retrieval: several planned subqueries, run in parallel, then merged.

### Agents that act, and their limits (`agents`)

- More important: MCP had four versions in this period.
  - 2025-03-26: Streamable HTTP and OAuth.
  - 2025-06-18: structured tool output, elicitation and resource indicators.
  - 2025-11-25: URL elicitation, Client ID Metadata Documents and tasks.
  - 2026-07-28: the protocol became stateless (no handshake, no sessions), and roots, sampling and logging were deprecated.
- More important: On 2025-12-09, MCP, goose and AGENTS.md moved to the Linux Foundation's new Agentic AI Foundation. AWS, Anthropic, Google, Microsoft and OpenAI are among its platinum members.
- More important: OpenAI's agent APIs are now Responses (March 2025) plus Conversations. The Assistants API was shut down on 2026-08-26, and Agent Builder on 2026-11-30.
- More important: The framework versions to know:
  - LangChain and LangGraph 1.0 (2025-10-22; LangGraph 1.2 in May 2026).
  - Microsoft Agent Framework 1.0 (2026-04-03), which replaces Semantic Kernel and AutoGen.
  - The Claude Agent SDK, the renamed Claude Code SDK.
  - On AWS, Strands Agents with Bedrock AgentCore.
- Less important: A2A, the protocol for agents to talk to each other, reached version 1.0 in March 2026 (release v1.0.0 on GitHub, 2026-03-12).
- Less important: Claude's agent tools:
  - Agent Skills (October 2025).
  - Memory and context editing (September 2025).
  - Tool search and programmatic tool calling (November 2025).
  - Claude Managed Agents (beta since 2026-04-08; on Bedrock as a preview since re:Invent 2026).

### Does the AI work? Test sets and graders (`aieval`)

- More important: OpenAI shut down its Evals API and dashboard on 2026-11-30 and points users to Promptfoo, which it agreed to buy in March 2026. If an interviewer asks how you would run evals on OpenAI, name an outside tool, not the old Evals API.
- More important: The clouds now sell managed graders: AgentCore Evaluations on AWS (preview December 2025, GA March 2026), and Foundry evaluators on Azure (the AI-judged ones score 1 to 5, pass at 3).
- Less important: ClickHouse bought Langfuse in January 2026. I did not check LangSmith, Arize Phoenix, Braintrust, Ragas or DeepEval this time.
- Less important: OpenAI stopped reporting SWE-bench Verified in February 2026 because of flawed tasks. Don't quote it as the headline coding score.

### Machine learning basics (`ml`)

- Less important: Amazon SageMaker AI has been the service's name since December 2024. SageMaker Unified Studio is the combined workspace for data and AI, and re:Invent 2026 added an AI Catalog and system tables to it.
- Less important: OpenAI shut down self-serve fine-tuning on 2026-12-15, so fine-tuning questions on OpenAI need care.
- Less important: Open-weight models in this period:
  - DeepSeek V4 (April 2026, 1M context).
  - Qwen3.8 (August 2026).
  - Mistral 5 Nano and Flash (December 2026).
  - OpenAI's gpt-oss, which Bedrock serves without a Marketplace subscription.
  - Meta moved its newest model, Muse Spark (April 2026), to closed weights (secondary source).

### Data for AI tools, and AI-written SQL (`aidata`)

- Less important: MCP servers are the usual way to give an agent data tools. Tool annotations such as read-only are only hints. Since 2025-11-25, input errors come back as tool results with `isError`, so the model can correct its call.
- Less important: Claude added structured outputs (beta 2025-11-14), and OpenAI's strict JSON Schema mode did not change. Several new Claude models (Opus 4.6, Fable 5, Mythos 5, Haiku 5.5) reject a prefilled reply, so use structured outputs to get JSON.
- Less important: Google's Gemini Enterprise Agent Platform and Microsoft's Foundry IQ both package retrieval over company data as a managed service.

### What changed at AWS lately (`aws-news`), AI parts only

- More important: Since 2025-10-15, most Bedrock models are enabled on the first call in commercial Regions, and the Model access page is left only for GovCloud.
  - The first call needs AWS Marketplace subscribe permissions and can take up to 15 minutes.
  - Anthropic models older than Opus 4.7 still need the use case form.
- More important: Bedrock has two endpoints.
  - bedrock-runtime takes InvokeModel, Converse, and the OpenAI-compatible and Anthropic APIs. AWS recommends it for most apps, and only it has Guardrails.
  - bedrock-mantle (December 2025) adds server-side tools, background requests and Projects.
- More important: Token quotas: a request reserves its input plus `max_tokens`. Claude output tokens can count several times (the burndown rate on each model card), and cache reads do not count.
- More important: Bedrock AgentCore is AWS's agent platform (runtime, memory, gateway, identity, policy, evaluations), and Strands Agents is its open-source SDK.
- Less important: Nova 2 arrived on 2025-12-02: Lite (1M context), Pro (preview), Sonic (speech) and Omni.
  - re:Invent 2026 added Amazon Ergo (open weights), Bedrock Gateway (preview), Claude Managed Agents on Bedrock (preview) and GPT-6 Cyber.
  - OpenAI's GPT-6 Sol, Luna and Astra, GPT-5.6 Terra and gpt-oss are on Bedrock.

### Azure operations (`azure`), AI parts only

- More important: At Ignite 2025 (2025-11-18), Azure AI Foundry became Microsoft Foundry, Azure AI Services became Foundry Tools, and content filters became guardrails. Microsoft's Azure AI Search docs now read Foundry IQ (Azure AI Search).
- More important: Foundry Agent Service v2 uses conversations, items and responses, and classic agents retire on 2027-03-31.
- Less important: Claude models are in Microsoft Foundry since 2025-11-18, next to OpenAI's.
- Less important: For new agent code, Microsoft Agent Framework 1.0 (2026-04-03) replaces Semantic Kernel and AutoGen.

### Google Cloud (the site has no subject for it)

- Less important: Vertex AI became the Gemini Enterprise Agent Platform on 2026-04-22. Model Garden keeps its name, and agents reach staff through the Gemini Enterprise app.
- Less important: Gemini 4 replaced Gemini 3.x at the top in late 2026, and Gemini 2.5 Pro and Flash were shut down on 2026-12-01.

## Counts

Claims checked: about 65, in 16 site files and 2 research notes:

- Questions: q/llm.js, q/aiml.js, q/aitools.js and q/dsml.js.
- Terms: t/llm.js, t/aiml.js and t/dsml.js.
- Guides: guide/data-ai.js, guide/support.js, guide/solutions.js, guide/solutions-rounds.js and guide/ai-rounds.js.
- Interview pages: interview/design-topics-1.js, interview/design-topics-3.js, interview/design-scenarios.js and interview/se-review.js.
- Research notes 13 and 31.

I also searched scen/*.js and interview/se-*.js for AI passages; they held no model, price or protocol claims to fix. A case-sensitive search found no mention on the site of Ragas, DeepEval, Promptfoo, LangSmith, Langfuse, Phoenix, Arize, Braintrust, SWE-bench, MMLU, GPQA, HLE, the MCP `initialize` handshake, `Mcp-Session-Id`, HTTP+SSE, prefill, AgentCore or Strands.

Results:

- Flatly wrong: 0.
- Fixes needed: 2. Both are incomplete rather than wrong: the Bedrock endpoints, and the MCP deprecations.
- Optional changes: 4 (wording, precision or an added fact).
- Correct but should carry a date: about 40 places, of which 10 already have one.
- Site items not checked: 7, listed under Gaps.

## Gaps and cautions

- The shared web-search budget ran out partway through. After that I used only direct fetches of official pages and Anthropic's documentation server, with no other workaround.
- Not researched at all:
  - Ragas, DeepEval, Braintrust, Arize Phoenix and LangSmith releases.
  - Humanity's Last Exam, GPQA and how saturated MMLU is.
  - Google ADK, Pydantic AI, CrewAI and LlamaIndex versions.
  - Late chunking.
  - Cohere, Voyage, Titan and Nova embedding updates.
  - The S3 Vectors general-availability date (memory says preview July 2025, GA December 2025).
  - The Bedrock API keys launch date (memory says July 2025).
  - The SageMaker Unified Studio GA date (memory says March 2025).
  - Strands Agents 1.0.
  - The AgentCore GA date (memory says October 2025).
  - Ignite 2026 announcements.
  - Qwen 4.
- Secondary or snippet only, so treat with care:
  - The mapping of old Vertex AI product names to new ones.
  - The Foundry classic agents retirement date (Microsoft Learn seen only as a snippet; the site already says 2027-03-31).
  - The AgentCore Policy and Evaluations GA dates.
  - Nova 2 prices.
  - agentgateway joining the Agentic AI Foundation.
  - Meta's Muse Spark and Muse Glimmer.
  - Qwen3.5 and Qwen 4 dates (Wikipedia).
  - The Mistral 5 date (TechCrunch).
  - The date of the Claude Agent SDK rename.
- Conflicts between sources:
  - Bedrock endpoints: AWS recommends bedrock-runtime for most new apps, while Anthropic files its bedrock-runtime page under a "legacy" URL and calls the bedrock-mantle page "Claude in Amazon Bedrock". AWS's own page says existing bedrock-mantle apps are fully supported.
  - Amazon's re:Invent 2026 page says "GPT-6 Cyber" on Bedrock, while OpenAI's Bedrock guide lists "GPT-6.2 Cyber". Checked 2026-12-23: OpenAI's models page lists both GPT-6.2 Cyber and GPT-6 Cyber, so both names exist.
  - Microsoft sources differ on whether Semantic Kernel is in maintenance mode.
  - Google's Agent Platform post gives no old-to-new name mapping.
- Site items I did not check:
  - `llm-24`, on thinking modes by model. The release notes confirm only that manual budgets return 400 on Fable 5, Mythos 5 and Haiku 5.5.
  - The OpenAI batch limits in `llm-21` (50,000 requests, 200 MB).
  - q/aitools.js `ait-01` to `ait-14` (the OWASP 2026 list).
  - The Google Gemini interview pilot in interview/se-review.js L21.
  - t/aiml.js `ground-truth` ("no longer open to new customers"), and the `bedrock-reserved-tier` and `cross-region-inference` cards.
  - Outside this scope, but worth a check by whoever covers AWS core: guide/support-deploy.js L285 and interview/web-topics-2.js L471 say the Lambda timeout is now 30 minutes, "until November 2026 the most was 15 minutes".
