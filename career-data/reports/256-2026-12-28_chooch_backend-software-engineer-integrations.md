# Evaluation: Chooch - Backend Software Engineer, Integrations

**Date:** 2026-12-28
**Archetype:** Data, Analytics and Automation (rank 2); closest to the Integration Engineer target title
**Score:** 3.4/5
**Decision:** Consider
**Legitimacy:** High Confidence: a specific product, a stated pay range and clear duties.
**Work Auth:** not stated
**URL:** https://apply.workable.com/j/689A5DA113
**Location:** United States · Remote
**Pay:** $120,000-$150,000 base
**Posted:** 2026-12-17
**Posting copy:** jds/256-2026-12-28_chooch_backend-software-engineer-integrations.md
**PDF:** not made yet
**Status:** Evaluated 2026-12-28; not submitted.

**Consider.** Backend APIs and data flows are covered, but the hard parts of this job, secure service authentication and integrations that survive repeated events, have little direct evidence. It is also a software engineering title, and Chooch has a better fitting posting for the one open slot.

## A) Role Summary
Chooch builds inventory tools for hospital supply rooms. This engineer builds the backend services that connect its products, an analytics module and customer systems: APIs, data contracts and validation, ERP and enterprise integrations that handle late or repeated events, service authentication and SSO, tests and operational dashboards, and handoff documents.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Match |
|---|---|---|
| Experience shipping and operating backend services, APIs, and relational data models | FastAPI agent backend; backend API and data pipelines for Aden; PostgreSQL, SQL Server, SQLAlchemy | strong |
| Debug production data flows | Traced lost rows in a PDF extraction pipeline and raised rows read from 40 to 301 | strong |
| Design for retries, duplicate protection, and failure recovery | Nothing stated | missing |
| Automated testing | Pytest, Playwright and Cypress in skills; Great Expectations checks | partial |
| Secure API design | Loaded data from OAuth REST APIs; no authorization design stated | partial |
| Clear engineering documentation | Turned requirements into specs | partial |

**Gaps.** No ERP integration, event-driven system, SSO or OIDC work appears in the CV, and no healthcare data work. Retry and duplicate protection design is not shown. The Proptimal product was pre-launch, so production operation evidence rests on Volvo Cars, Stampin' Up! and Aden.

## C) Level and Strategy
Level appears to be mid and no years are stated. Chooch already has one application from 2026-12-23. With the cap of 2 per employer in 30 days, pick the DevOps posting first. Apply here instead only if the owner prefers integration work or says yes to a third.

## D) Comp
$120,000 to $150,000 base is within limits.

## E) Customization Plan
- Lead with the FastAPI and Aden backend and data pipeline work.
- Show the lost rows troubleshooting story as data flow debugging.
- Mention Spark ETL from OAuth REST APIs and Great Expectations checks.
- List Pytest and PostgreSQL from the skills section.

## F) Interview Plan
- Likely coding test, since this is a software engineer role.
- Expect an integration design question with repeated and late events.
- Study idempotency keys, retries with backoff and OAuth and OIDC basics before any call.
- Prepare one API and data model walk through.

## G) Posting Legitimacy
Posted on Chooch's Workable board on 2026-12-17. The posting is short but specific, with pay. No warning signs.
