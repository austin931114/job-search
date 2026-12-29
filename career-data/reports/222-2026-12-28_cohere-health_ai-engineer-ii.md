# Evaluation: Cohere Health - AI Engineer II

**Date:** 2026-12-28
**Archetype:** Applied AI without a LeetCode loop (rank 4)
**Score:** 4.0/5
**Decision:** Apply
**Legitimacy:** High Confidence: named interview steps, posted range and specific duties
**Work Auth:** not stated
**URL:** https://job-boards.greenhouse.io/coherehealth/jobs/8225778003
**Location:** United States; remote-first
**Pay:** $125,000 to $145,000 annually, plus bonus
**Posted:** 2026-12-09
**Posting copy:** jds/222-2026-12-28_cohere-health_ai-engineer-ii.md
**PDF:** output/222-cohere-health-ai-engineer-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; form filled in for batch 7, waiting for the owner, not submitted.

**Apply.** This is a close match: backend services for AI agents, model deployment and monitoring, and data preparation. The design interviews and the thinner evidence for formal evaluation suites are the main risks.

## A) Role Summary

Cohere Health builds clinical intelligence and prior authorization software for health plans. The AI Engineer II builds backend services and tools that give agents access to clinical data and policy context, tests and deploys models on structured and unstructured data, writes tests and runs evaluation suites, versions prompts and models, reports accuracy, latency and cost, and triages alerts with runbooks. Travel is about 5%, with possible onboarding in Boston.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Match |
|---|---|---|
| 2+ years building and shipping production software, degree in CS, software engineering or related field | Software and platform roles since 2022; M.Eng. IEOR, B.S. Statistics, Minor in IT | strong |
| Strong backend experience with services that run in production | FastAPI agent service; Aden backend API; Volvo Cars Helm-deployed microservices | strong |
| Models retrieve external context, coordinate components, and are evaluated against quality criteria | Multi-agent LangGraph chatbot; RAG and MCP server; tool-calling agent | strong for retrieval and agents, partial for evaluation |
| Deployed, versioned and monitored models in a cloud environment | AWS model API; Kubernetes with logging and metrics; self-hosted Qwen platform | partial |
| Event-driven systems or workflow orchestration | LangGraph orchestration; SSE streaming | partial |
| Version control, testing, automated deployment pipelines | Pytest, GitHub Actions listed; CI/CD practices on Aden/Hive | strong |
| Healthcare or other regulated industry is a plus | None shown | missing |

Gaps: no explicit model versioning or drift monitoring, no formal evaluation suite described, no event bus or queue work, no healthcare experience.

## C) Level and Strategy

Level II with a 2+ year bar fits an entry-to-mid pitch. The strategy is to lead with agent systems that run behind a real backend, then show cost and latency work, which this posting asks to have reported. The human-in-the-loop design, where a deterministic engine computes the numbers, is a strong point for clinical software where safety matters. The posting is three weeks old, so apply soon.

## D) Comp

$125,000 to $145,000 is above the target of about $100,000 and below the $150,000 ceiling signal. Bonus, health coverage and a 401K match are listed. Expect the lower half of the range.

## E) Customization Plan

- Summary: AI engineer who builds and operates the backend services behind LLM agents.
- Lead with the Proptimal tool-calling agent in FastAPI with human-in-the-loop approval.
- Show cost and latency numbers: 69% fewer uncached prompt tokens, chat history cut 55%, 22-page read from 87s to 29s.
- Add the Volvo Cars multi-agent chatbot, Kubernetes microservices with logging and metrics, and Terraform.
- Add UC Berkeley Haas: accuracy from 62% to 71%, as evidence of measuring models.

## F) Interview Plan

- Stated steps: recruiter screen, hiring manager, feature design, system design, cross-functional. No LeetCode round is listed, but the list is subject to change.
- Prepare a feature design: a tool that gives an agent access to guideline documents, with tests and versioning.
- Prepare a system design: model service with queue, monitoring, alerts and rollback.
- Prepare an evaluation story: test set, pass criteria, regression check before rollout.
- Read the basics of prior authorization and of handling protected health data.

## G) Posting Legitimacy

The posting has a concrete duty list, required experience, a pay range, benefits, a named interview process and the employer's own Greenhouse board. It was posted 2026-12-09. High Confidence.
