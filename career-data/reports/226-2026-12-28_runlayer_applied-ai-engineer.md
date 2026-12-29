# Evaluation: Runlayer - Applied AI Engineer

**Date:** 2026-12-28
**Archetype:** Applied AI without a LeetCode loop (rank 4)
**Score:** 3.8/5
**Decision:** Apply
**Legitimacy:** High Confidence: named funding round, customers and a concrete internal role.
**Work Auth:** not stated
**URL:** https://jobs.ashbyhq.com/runlayer/5286d9d0-792d-4465-954b-ea2cbab6bb7c
**Location:** Remote (US Timezones) · NYC · SF · Remote
**Pay:** not posted
**Posted:** 2026-12-22
**Posting copy:** jds/226-2026-12-28_runlayer_applied-ai-engineer.md
**PDF:** output/226-runlayer-ai-engineer-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; draft ready for batch 7, not submitted.

**Apply.** The LLM work asked for, agents, retrieval and structured extraction with internal users, is what the CV shows. The posting asks for a strong full-stack engineer, which the CV supports only partly, and the bar at this company is likely high.

## A) Role Summary
Runlayer sells a control layer for enterprise AI agents. This is its first Applied AI Engineer, sitting in Engineering and building the internal agents that run sales and marketing: end to end projects with stakeholders, integrations with company tools and data, retrieval, extraction and evaluation pipelines, internal tools, and practices for observability, evals and security.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Match |
|---|---|---|
| Proficiency in full-stack development, web frameworks, backend systems, and cloud infrastructure | FastAPI backend; React and Next.js in skills; Azure architecture with Terraform | partial |
| A track record of full-stack AI projects, particularly production use cases of LLMs | Volvo Cars multi-agent chatbot and classification system; Proptimal agent (pre-launch) | strong |
| Backend systems and infrastructure that support AI-driven products | Agent with SSE streaming; Kubernetes and Helm microservices | strong |
| Partnering with non-technical teams and turning their workflows into dependable systems | Patent drafting tool; support automation that cut processing time 90% | strong |
| Retrieval, extraction, and evaluation pipelines | PDF and spreadsheet extraction pipeline; RAG and MCP for a crypto agent | strong |
| Agents and automations that run sales and marketing functions | No sales or marketing domain work | missing |

**Gaps.** No front end experience is described in the work history, only listed as a skill. No evaluation framework for LLM outputs is described. No sales or marketing systems experience appears.

## C) Level and Strategy
No years are stated. The company highlights a team with shipped products at large scale, so expect strong competition. Runlayer uses Ashby, so this should be the one best fit application there. Lead with ownership: a 4-engineer team and a product from specs to delivery.

## D) Comp
Pay is not posted. A venture funded company hiring for New York and San Francisco could set a base above $150,000, so confirm the range in the first call.

## E) Customization Plan
- Lead with the tool-calling agent, human approval and the MCP and RAG work.
- Show the extraction pipeline numbers: 40 to 301 rows and 87s to 29s.
- Include prompt caching, 69% fewer uncached prompt tokens, as cost control.
- Put the Volvo Cars 90% processing time cut under work with non-technical teams.
- Name React and Next.js only as listed skills.

## F) Interview Plan
- Likely a take-home or live build of an agent; a coding round is possible.
- Prepare an agent design with permissions, audit logs and evals, which matches the company product.
- Read how MCP servers handle authorization.
- Have one story about turning a non-technical workflow into a tool.

## G) Posting Legitimacy
Posted on Ashby on 2026-12-22 with a named Series B round and investors. Remote is offered for US time zones. No pay range.
