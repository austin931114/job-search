# Evaluation: Ediphi - Product Engineer, AI

**Date:** 2026-12-28
**Archetype:** Applied AI without a LeetCode loop (rank 4)
**Score:** 3.8/5
**Decision:** Apply
**Legitimacy:** High Confidence. Employer's own Ashby board with named founders, funding, team size and stack.
**Work Auth:** "At this time, we're only hiring applicants located in the U.S. or Canada who do not require a visa sponsorship."
**URL:** https://jobs.ashbyhq.com/ediphi/2b3dfdf1-e077-4412-8ceb-3e7410c34c45
**Location:** Remote U.S. · Remote
**Pay:** not posted
**Posted:** 2026-11-30
**Posting copy:** jds/232-2026-12-28_ediphi_product-engineer-ai.md
**PDF:** output/232-ediphi-product-engineer-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; draft ready for batch 7, not submitted.

**Apply.** The job is an assistant that answers from a customer's own data with checkable numbers, which closely matches the Proptimal agent design. The stack is Node and TypeScript, which the CV does not list, and pay is not shown.

## A) Role Summary

A small AI team (three engineers, a manager, a product manager and a designer) takes Eddy, an assistant inside construction estimating software, to general release. Work includes agent actions, matching calculated numbers between tools and the app, spotting problems in estimates, document import, and an AI platform with observability for other teams. It asks for 3 or more years of engineering and shipped LLM features.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Strength |
|---|---|---|
| "3+ years of engineering experience" | 4+ years | strong |
| "A product engineer or platform engineer who builds with the user in mind" | Technical lead and product owner; self-service infrastructure APIs | strong |
| "LLM features shipped in a real product" | Multi-agent chatbot at Volvo Cars; agent on a pre-launch product | strong |
| "use AI heavily in your own work and know when its output isn't good enough" | Claude Code; human-in-the-loop approval | strong |
| "working closely with a team" | Led a 4-engineer team | strong |
| "evals, feedback loops, or observability" (nice to have) | Logging and metrics; no LLM evals | partial |
| "designed tools for an LLM to call" (nice to have) | Tool-calling agent with approval gates | strong |
| "construction or fintech" (nice to have) | Commercial real estate financial modeling | partial |
| Stack: Node, Express, TypeScript, React | React and Next.js listed; no Node, Express or TypeScript | partial |

Gaps: TypeScript backend; LLM evals.

## C) Level and Strategy

Mid level and a good size of team for this CV. The pitch is the deterministic calculation engine: the model proposes, code computes, a person approves. That answers their central problem of estimators needing to check every answer. Say that the backend work so far is Python and be ready to show React or Next.js work. The posting asks for a resume and a cover letter.

## D) Comp

Not posted; "competitive salary and equity". Ask early and confirm the base reaches $80,000.

## E) Customization Plan

- Summary: AI product engineer who ships agents whose numbers can be checked.
- Lead with the Proptimal agent, approval flow and deterministic engine.
- Add the PDF and spreadsheet extraction pipeline for data import.
- Add the prompt caching and history summarization cost figures.
- Cover letter on checkable answers and document ingestion.

## F) Interview Plan

- Expect a project deep dive and a product design talk on agent actions.
- Possible take-home or live coding in TypeScript; practice it.
- Prepare how to test that a tool figure matches the app figure.
- A LeetCode round is unlikely but not ruled out.

## G) Posting Legitimacy

Detailed and concrete, with links to funding and values in the text. No warning signs apart from the missing pay.
