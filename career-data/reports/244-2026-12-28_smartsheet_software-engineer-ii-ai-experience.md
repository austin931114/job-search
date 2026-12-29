# Evaluation: Smartsheet - Software Engineer II, AI Experience (Remote Eligible)

**Date:** 2026-12-28
**Archetype:** Applied AI without a LeetCode loop (rank 4; a coding round is still likely here)
**Score:** 3.6/5
**Decision:** Apply
**Legitimacy:** High Confidence. Employer's own Greenhouse board with a detailed product and pay band.
**Work Auth:** "Legally eligible to work in the U.S. on an ongoing basis."
**URL:** https://job-boards.greenhouse.io/smartsheet/jobs/8412232
**Location:** -REMOTE, USA-
**Pay:** $125,000 - $175,000 US base
**Posted:** 2026-11-23
**Posting copy:** jds/244-2026-12-28_smartsheet_software-engineer-ii-ai-experience.md
**PDF:** output/244-smartsheet-ai-eng-cv-yong-nan-chang-2026-12-29.pdf
**Status:** Applied 2026-12-29 (batch 9).

**Apply.** The agent, tool calling and MCP duties match the CV well. Eval design with golden datasets, a listed requirement, has no direct evidence, the upper half of the pay is above the ceiling, and a coding test is likely.

## A) Role Summary

A full stack engineer on Smart Assist, Smartsheet's AI agent for work management. The work covers React components, the orchestrator that routes to sub-agents, agent tools and MCP Apps, streaming output, quality measures with scorers and regression gates, tracing and dashboards, and shared on-call. It asks for 2 to 4 years of professional software engineering and at least 1 year of LLM features in production.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Strength |
|---|---|---|
| "2-4 years of professional software engineering shipping production systems" | Software roles at Stampin' Up! and Volvo Cars, freelance since 2023 | strong |
| "Strong in Python and/or TypeScript/React" | Python strong; React and Next.js listed | strong |
| "customer-facing features end to end, including APIs, data modeling" | Proptimal agent with FastAPI and SSE streaming (product is pre-launch) | partial |
| "1+ years building LLM-powered features in production: tool or function calling, agent loops" | Tool-calling agent; multi-agent LangGraph chatbot at Volvo Cars | strong |
| "how agents fail ... and how to design around it" | Human-in-the-loop approval; deterministic engine computes numbers | strong |
| "designing eval scorers and golden datasets" | No direct evidence; export verified against recalculation is adjacent | missing |
| "MCP tools ... structured tool calling" | MCP server and RAG project | strong |
| "production observability and ... data-heavy environments (Databricks or equivalent)" | Logging and metrics; Spark platform | partial |
| "AI coding agents" | Claude Code listed | strong |

Gaps: evals and LLM tracing tools; React depth is listed but not described in a bullet.

## C) Level and Strategy

Level II is mid level and not senior. Lead with agent design and failure handling. Do not claim an eval framework that the CV does not show. The Smartsheet full stack posting seen earlier was skipped for a Java backend; this one is Python and React and fits better.

## D) Comp

$125,000 to $175,000. The midpoint is $150,000, so the base is not mostly above the ceiling, but it is at the limit. An offer in the lower half would fit.

## E) Customization Plan

- Summary: AI engineer who ships agents with tool calling in Python and React.
- Lead with the Proptimal agent, streaming and approval flow.
- Add the 69% cut in uncached prompt tokens and 55% cut in history for cost control.
- Include the LangGraph chatbot that answers support requests.
- Name MCP, React, Next.js, Spark and Claude Code in skills.

## F) Interview Plan

- Likely coding test, plus a design round on an agent orchestrator.
- Prepare how to build a golden set and scorers for one agent feature.
- Have a story about an agent failure and the fix.
- Practice a short React component task.

## G) Posting Legitimacy

Specific roadmap, team boundaries and success measures. About five weeks old; no warning signs.
