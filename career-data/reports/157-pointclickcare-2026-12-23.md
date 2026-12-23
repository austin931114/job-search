# Evaluation: PointClickCare - Database Analyst, Data Operations (SQL Server)

**Date:** 2026-12-23
**Via:** direct application on PointClickCare's own Lever board
**Archetype:** Data, analytics, automation (rank 2), with escalation and consulting work from rank 1
**Score:** 4.0/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed (no citizenship or clearance line)
**URL:** https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754
**Job number:** Lever e4bde500-bef3-4e53-a52e-f4caf5e1b754
**Location:** "Remote - US", no state limits stated. A second Lever copy (Remote or Mississauga, Canada) exists; this US copy is the one to use.
**Closing date:** not stated. Created on Lever 2026-12-22, listed on 2026-12-23.
**PDF:** output/157-pointclickcare-db-analyst-cv-yong-nan-chang-2026-12-23.pdf
**Batch ID:** 157
**Status:** Applied 2026-12-23 (owner approved in chat, 2026-12-23 batch 5). Lever

**Apply.** A remote SQL Server data role on a small senior team that fixes and imports customer data for a health record product. Pay sits right on your target. Your SQL Server ETL and warehouse work at Yatta Ops, your data quality checks and your stakeholder work fit. The risks are a required screening question that asks for 3+ years of writing SQL in Microsoft SQL Server, no healthcare data, and an on-call rotation. Lowered from the quick 4.2 after reading that question.

## A) Role Summary

Takes escalated cases and implementation requests from Support Analysts and Project Managers, investigates the data, and writes, tests and runs SQL Server scripts for data fixes and imports. Backs up and validates every change, asks for peer review on risky scripts, advises requesters on options, documents standard solutions, uses the team's AI tools, and joins the shared on-call rotation. No years are stated; the success plan is "handle routine requests on your own" within six months.

**Gates passed:** remote US; no clearance or citizenship line; not senior; posted range $84,300 to $105,400, above the floor and under the ceiling; not Amazon.

## B) CV Match

| Requirement | Importance | Match | Evidence / gap |
|---|---|---|---|
| Advanced SQL in Microsoft SQL Server (set-based changes, transactions, backups, batches) | required | ⚠️ Partial | Built automated ETL pipelines for Microsoft SQL Server and improved warehouse performance 20% (Yatta Ops); SQL across 4+ years; transaction-safe data-fix scripts are not described in cv.md |
| Complex relational database, mapping screens to tables | required | ⚠️ Partial | Data modeling and warehousing; PostgreSQL and SQL Server in skills |
| Careful production data changes; understand any script, including AI-written ones | required | ⚠️ Partial | Great Expectations checks and validation automation (Stampin' Up!); reviewed community pull requests (Aden/Hive); no production data-fix work named |
| Explain technical options and risks to non-technical people | required | ✅ Strong | Presents to executives and stakeholders; turned requirements into specs as product owner (Proptimal) |
| Healthcare data (EHR, clinical, billing) | preferred | ❌ Missing | None in cv.md |
| Data conversions or imports during implementations | preferred | ⚠️ Partial | PDF and spreadsheet extraction pipeline (rows read 40 to all 301); Spark ETL from REST APIs |
| Production support and on-call | preferred | ⚠️ Partial | Ran Kubernetes clusters with high availability, logging and metrics; no on-call stated |
| AI tools to write or review code | preferred | ✅ Strong | Claude Code in skills; builds LLM tools |
| Git, pull requests, Bash or PowerShell | preferred | ✅ Strong | Reviewed pull requests and set CI/CD practice on an 11,000+ star project; Bash scripts; no Java or PowerShell |

## C) Level and Strategy

Right level: the posting names no years and Built In tags it entry level. Lead with SQL Server ETL, warehouse tuning, validation automation and data quality checks, then the root-cause fix on lost rows. Be honest that healthcare data and formal on-call work are new. Expect a SQL exercise (likely, not stated).

## D) Compensation and Demand

Posted: $84,300 to $105,400 a year. It contains your $100,000 target. **Comp score:** 4.5/5.

## E) Personalization Plan

Headline "SQL & Data Engineer". Summary names the SQL Server ETL pipelines, the 20% warehouse gain, the 50% validation cut with Great Expectations, and the lost-rows fix. Volvo bullets lead with the support classifier and support chatbot (escalations), then platform reliability. Freelance bullets lead with the extraction fix, the Excel export verified against recalculation, the enterprise data pipelines and pull request review. Skills open with Databases.

## F) Interview Plan

Prepare: writing an UPDATE across related tables inside BEGIN TRAN / TRY...CATCH with ROLLBACK; backing up affected rows to a holding table first; checking row counts before and after; batching a large DELETE with TOP (n) in a loop; how you would explain to a project manager that a data change is the wrong fix. Learn the basics of skilled nursing data (residents, census, MDS assessments, billing). Read up on PointClickCare's products.

## G) Posting Legitimacy

High confidence: employer's own Lever board, posted pay, created 2026-12-22, detailed team description. The apply page uses hCaptcha, which you solve when submitting.

## Risk Summary

- Required question: "How many years of experience do you have writing SQL in Microsoft SQL Server?" (Less than 3 years / 3+ years). cv.md shows SQL Server by name only at Yatta Ops; you decide the honest answer.
- No healthcare or EHR data.
- Shared on-call rotation.

## Score Evidence

| Dimension | Score | Note |
|---|---|---|
| CV match | 3.6 | SQL Server ETL and data quality strong; production data fixes, healthcare and on-call not shown |
| North Star alignment | 4.0 | Rank 2 data work with rank 1 escalations and consulting |
| Compensation | 4.5 | $84,300 to $105,400, on target |
| Location | 5.0 | Remote US |
| Legitimacy and access | 4.5 | Employer board, short form, hCaptcha |
| **Global** | **4.0/5** | Apply |

## Machine Summary

company: PointClickCare | role: Database Analyst, Data Operations (SQL Server) | score: 4.0 | decision: Apply | location: Remote - US | pay: $84,300 - $105,400 | job number: Lever e4bde500-bef3-4e53-a52e-f4caf5e1b754 | closes: not stated | url: https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754
