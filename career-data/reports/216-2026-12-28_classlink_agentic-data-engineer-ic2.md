# Evaluation: ClassLink - Agentic Data Engineer, IC2

**Date:** 2026-12-28
**Archetype:** Data, Analytics and Automation (rank 2)
**Score:** 4.2/5
**Decision:** Apply
**Legitimacy:** High Confidence: detailed duties, a level code, a stated salary range and benefits.
**Work Auth:** not stated
**URL:** https://recruiting.paylocity.com/Recruiting/Jobs/Details/4538038
**Location:** Fully Remote · United States · Development
**Pay:** $105,000 to $115,000
**Posted:** not shown
**Posting copy:** jds/216-2026-12-28_classlink_agentic-data-engineer-ic2.md
**PDF:** output/216-classlink-data-engineer-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; draft ready for batch 7, not submitted.

**Apply.** The required stack (Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL, ETL, AI-assisted development) is close to a line-by-line match with the CV. The weaker points are the depth of AWS work and a likely coding test.

## A) Role Summary
Mid-level (IC2) data engineer at an education software company that serves schools with sign-on, rostering and usage analytics. The work is data pipelines, REST APIs and cloud-native data services on AWS: integrating vendor data through APIs, SFTP and queues, multi-tenant data design, schema migrations, database tuning, automated tests and runbooks. The person also reviews code and gives design guidance to Associate Data Engineers. It is fully remote with quarterly in-person strategy meetings. The posting does not say where those meetings are held or how long they last.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Fit |
|---|---|---|
| "3-5 years of experience in data engineering, backend software engineering, or cloud-based data platform development" | Summary states 4+ years; Volvo Cars platform work, Stampin' Up! Spark ETL, Yatta Ops BI engineering, Aden backend and pipelines | strong |
| "Advanced proficiency in Python" including asynchronous programming | Python FastAPI agent with SSE streaming at Proptimal | partial to strong |
| "SQLAlchemy ORM, Alembic migrations, relational database design, and PostgreSQL" | SQLAlchemy, Alembic and PostgreSQL in Technical Skills; data modeling | partial to strong (listed, no bullet) |
| "REST APIs using FastAPI or similar" | FastAPI agent; backend API at Aden; AI text extraction API | strong |
| "ETL/ELT pipelines and integrating data from APIs, SFTP, vendor systems" | Spark ETL from OAuth REST APIs into Azure Synapse and ADLS | strong (SFTP not named) |
| "AWS cloud services and cloud-native data solutions" including serverless | AWS S3, EC2, SageMaker; a model deployed as an API on AWS. Deeper cloud work is on Azure | partial |
| "Git, CI/CD pipelines, automated testing, observability" | CI/CD best practices at Aden, Pytest, logging and metrics on Kubernetes | strong |
| "AI-assisted software development tools" | Claude Code, tool-calling agents | strong |

Gaps: serverless and AWS data services are not shown. Multi-tenant SaaS design is preferred and not named. Snowflake, orchestration tools and vector databases are preferred; the CV shows RAG but no named vector database.

## C) Level and Strategy
IC2 is the right level. Pitch as a data engineer who also builds the APIs around the data and works well with AI tools. Do not stretch to a senior framing; the mentoring line can be answered with the technical lead work.

## D) Comp
$105,000 to $115,000, above the $80,000 floor and close to the $100,000 target.

## E) Customization Plan
- Lead with Python, FastAPI, SQLAlchemy, Alembic and PostgreSQL in the summary and skills.
- Put the Spark ETL from OAuth REST APIs first under data work, then the 50% cut in validation time with Great Expectations.
- Show the PDF pipeline fix: rows read rose from 40 to all 301, and a 22-page read fell from 87s to 29s.
- List AWS S3, EC2 and SageMaker plainly, next to Terraform and Kubernetes.
- Add the four-engineer lead role and code review for the mentoring line.

## F) Interview Plan
- A coding test is likely, since the posting asks for advanced Python features by name.
- Review decorators, context managers, type hints and async in Python.
- Prepare a pipeline design question: vendor ingestion, idempotency, retries and tenant isolation.
- Refresh PostgreSQL indexing, query plans and safe migrations.
- Read up on AWS Lambda, S3 events and queues so the AWS gap is answered honestly.

## G) Posting Legitimacy
The posting names the product, the duties, the required tools, the range and the benefits. It shows no posting date, so confirm it is still open before drafting.
