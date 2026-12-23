# mcp: notes for the lead (2026-12-23)

Draft: `drafts/mcp.json`. Builder: `drafts/build/build_mcp.py`. It reads the drill files in `drafts/mcp-drill/`, so the server code and the transcripts in the JSON are the files that ran.

Validator: OK (5 questions, 6 terms, 2 exercises, quick review 668 words, deep dive 1817 words).

## Sources opened (all read 2026-12-23)

- MCP specification 2026-07-28: https://modelcontextprotocol.io/specification/2026-07-28 and its pages basic, basic/versioning, basic/transports/stdio, basic/transports/streamable-http, basic/authorization, server/discover, server/tools, server/utilities/caching, changelog; https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
- MCP 2025-11-25 lifecycle (the legacy initialize flow): https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle
- JSON-RPC 2.0: https://www.jsonrpc.org/specification
- Python SDK: https://py.sdk.modelcontextprotocol.io/ (whats-new, run, servers/handling-errors, servers/structured-output, fastmcp, llms.txt), the python-sdk README on GitHub, https://pypi.org/project/mcp/
- MCP Inspector: https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector and the inspector repository README
- Postings: jds 064, 082, 093, 106, 149, 156, 158; report 009 (Honeycomb requirement row); report 013 (Navy Federal). Cards for Sovos, vCluster, Adaption, Databento, Shopify.

## What the site already had

- Term `mcp`: primitives, transports, 2026-07-28 stateless, the deprecations. Terms `tool-annotation`, `indirect-prompt-injection`, `least-privilege-agent`, `human-approval`, `tool-use`, `structured-outputs`, `stdout-stderr`, `sigterm`, `oauth-2`, `loopback-address`.
- `aieng#a-frame` and `chg-agents`: what MCP is, the version history, token passthrough. The `dai-llm` guide: invalid arguments as `isError` since 2026-07-28.
- Questions ait-15 (readOnlyHint is untrusted), ait-16 (a bad date gives `isError`) and llm-13. I wrote no question that repeats them.
- Subjects `agents` and `ai-tools`: using and vetting outside servers. No build drill anywhere.

## What I added

A drill that builds the smallest server twice: `ticket_server.py` (Python standard library, tested) and `ticket_server_sdk.py` (official SDK v2, not run). Also the real transcripts of a modern client and a legacy client, what the SDK does for you, Inspector commands, one paragraph on Streamable HTTP and authorization, and a security list. 5 questions; terms json-rpc, stdio-transport, streamable-http, server-discover, input-schema, mcp-inspector; exercises on a stray `print()` (real transcript) and on a data-changing tool steered by text in a ticket.

## The drill runs (Python 3.14.2)

`python3 -I drive.py modern`, `legacy` and `bad-stdout` in `drafts/mcp-drill/`. The driver starts the server as a child process, writes one message per line and reads stdout. The modern run sends server/discover, tools/list, a good call, a bad argument (result with `isError: true`), an unknown tool (-32602), a request with no `_meta` (-32602) and an unsupported version (-32022 with the supported list). The legacy run sends initialize, notifications/initialized (no reply), tools/list and tools/call, as you asked. The bad-stdout run uses a copy with one `print()`, and every reply arrives one request late. A second run at the end of the task matched the saved transcripts byte for byte. Field names were checked against the 2026-07-28 pages and, for the legacy flow, the 2025-11-25 lifecycle page.

## Choices you may want to revisit

- Your brief describes the initialize handshake. Version 2026-07-28, current as of December 2026, has none, so the server is dual-era: it serves 2026-07-28 requests and the legacy flow, and the section shows both.
- `supportedVersions` and the -32022 `data.supported` list only "2026-07-28", the version served without a handshake. The spec's example error for a dual-era server lists "2026-07-28" and "2025-11-25". Change `MODERN` in the server if you prefer that; the transcripts would then need a new run.
- The official SDK v2 (2.0.0 on 2026-07-28; 2.4.1 now) imports `MCPServer` from `mcp.server`. The brief's "FastMCP" is the v1 name, and FastMCP is now a separate project. No site text says FastMCP, so `changesToExisting` is empty.

## Left out, and why

See `leftOut` in the JSON: resources and prompts in code, an HTTP server in code and the full OAuth flow, input-required results, subscriptions, tasks and elicitation, the TypeScript SDK, and Claude Code skills. Also: Shopify's "Checkout MCP" (a commerce product, not a build skill), and Databento, whose card names MCP only in the owner's experience.

## Not confirmed

- Navy Federal (#13): your brief lists it among the postings that name MCP, but its posting text (report 013) does not. MCP appears there only in the owner's CV, so it is not used for any tier.
- `ticket_server_sdk.py` was not run, because the SDK is not installed and I may not install it. It passed a syntax check. What the section says about it comes from the SDK docs (handling errors, structured output, run), not a test.
- The Inspector commands were not run. They need Node.js 22.23.4+, 24.22.1+ or 26.12.1+, and this computer has 20.20.2.
- The Streamable HTTP and authorization paragraph comes from the spec pages; no HTTP server was built or tested.
- Adaption's practical round and Telnyx's practical step are the cards' inferences, marked as such on the sheets.
