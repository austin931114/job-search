# Evaluation: Veryon - CX Agentic Forward Deployed Engineer

**Date:** 2026-12-28
**Archetype:** Customer-Facing Technical (rank 1)
**Score:** 4.0/5
**Decision:** Apply
**Legitimacy:** High Confidence: a named product, specific duties and concrete requirements. Pay is not posted.
**Work Auth:** not stated
**URL:** https://recruiting.paylocity.com/Recruiting/Jobs/Details/4716894
**Location:** Fully Remote · USA - Remote · Operations
**Pay:** not posted
**Posted:** not shown
**Posting copy:** jds/223-2026-12-28_veryon_cx-agentic-forward-deployed-engineer.md
**PDF:** output/223-veryon-fde-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; draft ready for batch 7, not submitted.

**Apply.** The role is building LLM agents for customer onboarding and support, which the CV shows directly at Volvo Cars and Proptimal. The gaps are formal eval suites, years in a customer-facing delivery seat and aviation knowledge (preferred only).

## A) Role Summary
A forward deployed engineer inside the customer experience team of an aviation maintenance software company. The person builds agents that map legacy maintenance records, triage and resolve support tickets from a knowledge base and flag renewal risk. They also deploy with strategic accounts, connect agents through APIs and MCP servers, build evals and guardrails, and package the work as reusable skills and runbooks for teammates. The posting says the person also works in the field with operators and repair shops, without stating how much travel that means.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Fit |
|---|---|---|
| "3+ years shipping production software in Python or TypeScript, including LLM agents with tool use, multi-step planning and memory" | Tool-calling agent in Python at Proptimal; multi-agent LangGraph chatbot at Volvo Cars; 4+ years stated | strong (memory not named) |
| "Hands-on with Claude, OpenAI or similar APIs ... skills and MCP servers" | Claude and GPT through LiteLLM; MCP server for a crypto agent; LangGraph | strong |
| "REST APIs, webhooks, SQL and ETL" | Backend API and pipelines at Aden; Spark ETL from REST APIs; SQL | strong (webhooks not named) |
| "Building eval sets, measuring accuracy and cost, and designing human-in-the-loop review" | Human-in-the-loop approval; prompt caching cut uncached prompt tokens 69% per agent turn; patent classification accuracy 62% to 71% | partial to strong |
| "RAG over large document sets" | RAG in the crypto agent; long patent text work | partial to strong |
| "Cloud (Azure or AWS), CI/CD, logging and monitoring" | Azure architecture, Kubernetes, logging and metrics | strong |
| "2+ years with customers; turning a vague CX pain point into a shipped agent" | Client work since August 2023; 90% cut in customer support processing time at Volvo Cars | partial |
| "Ownership" | Technical lead and product owner for a 4-engineer team | strong |

Gaps: no named eval suite or guardrail framework, no CRM or support desk integration, and no aviation maintenance or FAA regulation background (preferred).

## C) Level and Strategy
Three or more years is within reach and the duties are hands-on, so the level fits. Lead with support automation and agents in production, then the human review design, which matters where airworthiness data must be right. Say plainly that aviation is a new field.

## D) Comp
Not posted. Ask for the range on the first call. The target is about $100,000 and the floor is $80,000.

## E) Customization Plan
- Open with the Volvo Cars support classifier (90% less processing time) and the LangGraph chatbot that answers support requests.
- Follow with the Proptimal agent: tool use, streaming, human-in-the-loop approval and a deterministic calculation engine.
- Add the cost figures: 69% fewer uncached prompt tokens and 55% less chat history.
- Name MCP, RAG, FastAPI and Claude Code in skills.
- Include the extraction API with 95%+ accuracy as a record mapping example.

## F) Interview Plan
- Expect a practical build or system walk-through more than algorithm puzzles; the posting does not say.
- Prepare an agent design for ticket triage with retrieval, citations, escalation and human review.
- Prepare how to build an eval set and measure accuracy and cost over time.
- Have a customer story about turning a vague complaint into a shipped tool.
- Learn basic aviation maintenance terms: MRO, AD, SB.

## G) Posting Legitimacy
The text is specific and consistent. It says AI may be used to help review applications, with people making the hiring decisions. No pay and no date are shown.
