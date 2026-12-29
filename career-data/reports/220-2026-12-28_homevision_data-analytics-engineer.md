# Evaluation: HomeVision - Data & Analytics Engineer

**Date:** 2026-12-28
**Archetype:** Data, Analytics and Automation (rank 2)
**Score:** 4.1/5
**Decision:** Apply
**Legitimacy:** High Confidence, with a specific small team, named tools and a posted range.
**Work Auth:** "Candidates must be authorized to work in the United States. HomeVision is unable to sponsor or assume sponsorship of employment visas at this time or in the future."
**URL:** https://jobs.ashbyhq.com/homevision/471bb81c-e1dd-4367-ac68-5708afd39200
**Location:** United States, Remote
**Pay:** $85,000 to $135,000 depending on location, experience and talent level
**Posted:** 2026-12-07
**Posting copy:** jds/220-2026-12-28_homevision_data-analytics-engineer.md
**PDF:** output/220-homevision-data-engineer-cv-yong-nan-chang-2026-12-28.pdf
**Status:** Evaluated 2026-12-28; draft ready for batch 7, not submitted.

**Apply.** A strong data role match: pipelines, modeling, dashboards and AI automation on a cloud warehouse. dbt and Redshift are learnable gaps.

## A) Role Summary
A data and analytics engineer on a small data team at a mortgage automation company of about 50 people. The person builds pipelines that bring XML, protobuf and event data into Redshift, models it in dbt, builds a semantic layer of certified metrics and creates AI automation that detects source changes and drafts pipeline updates.

## B) Match with CV
| Requirement in the posting's words | Evidence in cv.md | Match |
|---|---|---|
| Proficiency in SQL and Python | Core languages across data and AI work | strong |
| Data modeling, ETL and ELT concepts | Spark ETL into Azure Synapse and ADLS; automated ETL for SQL Server; Data Modeling in skills | strong |
| Data analysis and dashboard design | Interactive BI dashboards at Aden; BI engineer at Yatta Ops; Tableau | strong |
| Built and run pipelines on a cloud warehouse, AWS basics | Azure Synapse pipelines; BigQuery CVE database; AWS S3, EC2, SageMaker | strong |
| Model data in dbt and build a semantic layer | No dbt or semantic layer named | missing |
| Pipelines into Redshift | Other warehouses used; no Redshift | partial |
| AI agents as real consumers of the warehouse | Tool-calling agent; MCP server and RAG | strong |
| High standards for data quality | Great Expectations checks and automation cut validation time 50% | strong |

**Gaps:**
- dbt is not in the CV, and it is named in the duties.
- Redshift is not used; experience is Synapse, BigQuery and SQL Server.
- No mortgage or XML and protobuf work is named.

## C) Level and Strategy
No years are stated and the company is small, so a mid level candidate who can own a project end to end is a natural fit. The angle is rare overlap: data pipelines and quality checks plus real agent building. Say plainly that dbt is new and that SQL modeling and data tests carry over.

## D) Comp
The range of $85,000 to $135,000 starts above the floor and covers the $100,000 target.

## E) Customization Plan
- Lead with the Stampin' Up! Spark ETL and Great Expectations results.
- Add the Yatta Ops warehouse performance gain of 20% and the automated ETL.
- Show the CrowdStrike BigQuery database of normalized CVE data.
- Add the agent and extraction pipeline lines, including rows read rising from 40 to all 301.
- Put Synapse, BigQuery and AWS together in the skills line.

## F) Interview Plan
- A practical SQL and Python exercise or take-home is likely; a heavy algorithm loop is not indicated.
- Study dbt basics: models, tests, sources and metrics.
- Prepare a design answer for schema change detection with human review.
- Prepare a story about finding and fixing a data loss bug.
- Ask how certified metrics are owned today and what the first project is.

## G) Posting Legitimacy
The posting names the warehouse, the modeling tool and the data formats, which points to a real team need. Nothing suspicious in the text.
