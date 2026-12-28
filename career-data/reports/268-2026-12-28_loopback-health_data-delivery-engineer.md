# Evaluation: Loopback Health - Data Delivery Engineer

**Date:** 2026-12-28
**Archetype:** Data, Analytics and Automation (rank 2)
**Score:** 3.1/5
**Decision:** Consider
**Legitimacy:** High Confidence: a named company with history, duties, required tools and a pay range.
**Work Auth:** "T his employer will not sponsor applicants for employment visa status (e.g., H1-B) for this position. All applicants must be currently authorized to work in the United States on a full-time basis."
**URL:** https://loopbackanalytics.bamboohr.com/careers/134
**Location:** Dallas, Texas, United States · Remote
**Pay:** $90,000 to $120,000
**Posted:** 2026-12-16
**Posting copy:** jds/268-2026-12-28_loopback-health_data-delivery-engineer.md
**PDF:** not made yet
**Status:** Evaluated 2026-12-28; not submitted.

**Consider.** The daily work (pipelines, monitoring, quality checks, data extracts) matches the CV well. Two required items are not on it: experience with healthcare or pharmacy data, and hands-on Databricks or Snowflake.

## A) Role Summary
A data operations engineer at a healthcare data company that works with health systems and life sciences customers. The person builds and maintains ETL pipelines on Databricks and Snowflake, monitors production pipelines and deliveries, investigates failures and anomalies, produces customer extracts to agreed formats and schedules, runs profiling and reconciliation, automates repeat tasks and documents mappings, under privacy and access rules.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Fit |
|---|---|---|
| "Bachelor's degree ... or equivalent practical experience" | B.S. Statistics (Data Science); M.Eng. IEOR | strong |
| "2-5 years of relevant experience in data engineering, data operations, ETL development" | Stampin' Up! Spark ETL, Yatta Ops BI engineering, Volvo Cars platform work | strong |
| "Hands-on experience with Databricks or Snowflake" | Apache Spark, SparkSQL, Azure Synapse, BigQuery; neither named tool | missing (close neighbor) |
| "Experience working with healthcare, electronic health record (EHR), pharmacy or medication dispensing data" | None named (the cancer detection model is medical work, but not EHR or pharmacy data) | missing |
| "Strong SQL skills" | SQL across three roles | strong |
| "Python or PySpark" | Python and Spark | strong |
| "ETL processes, relational databases and structured data files" | ETL for SQL Server, Spark ETL into ADLS | strong |
| "investigate data issues, test changes and document" | Lost-rows troubleshooting; Great Expectations checks | strong |

Gaps: the healthcare data requirement is the larger one, since it sits in the required list and cannot be learned quickly. Databricks and Snowflake can be picked up from Spark and SQL work, but the CV shows no hands-on use. Delta Lake, SFTP and HIPAA practice are preferred and not named.

## C) Level and Strategy
The level fits. Applying makes sense only if the employer will accept transferable data work in place of healthcare background. Lead with data quality and on-time delivery, and be open that healthcare data is new.

## D) Comp
$90,000 to $120,000. Above the floor and around the $100,000 target.

## E) Customization Plan
- Summary: reliable ETL, data quality and troubleshooting with SQL, Python and Spark.
- Lead with Spark ETL from OAuth REST APIs into Synapse and Data Lake Storage.
- Show the 50% cut in validation time with Great Expectations.
- Show the pipeline fix: rows read rose from 40 to all 301, and a 22-page read fell from 87s to 29s.
- Add the 20% warehouse performance gain at Yatta Ops.

## F) Interview Plan
- Expect a SQL test on joins, aggregation and reconciliation; an algorithm loop is unlikely.
- Practice finding missing or duplicate rows between a source and an extract.
- Read the Databricks and Delta Lake basics and Snowflake loading.
- Learn the terms NDC, claims, fills and HIPAA minimum necessary.
- Prepare a story about a late or wrong delivery and how it was prevented next time.

## G) Posting Legitimacy
The posting is specific, dated 2026-12-16 and consistent. The sponsorship sentence is quoted above as written, including its typing error. No state list appears.
