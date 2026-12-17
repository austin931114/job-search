# Yong Nan Chang -- Triage Brief

<!-- USER LAYER. Written 2026-12-15 from cv.md, config/profile.yml and
     modes/_profile.md. Keep short: read once per role in triage. -->

## Identity
AI and data engineer, entry-to-mid level. Resume says 4+ years; about 3 years full-time non-internship plus freelance since Aug 2023. Aldie, VA 20105 (Eastern). US green card holder: no sponsorship needed now or later. Cannot hold a US clearance or public trust position. Fluent English and Mandarin. Available immediately. Weak at LeetCode-style interviews.

## Target Archetypes
Ranked: 1 is the top choice. A direct hit scores 4-5; adjacent 3; mismatch 1-2.

| # | Archetype | What they buy (your proof) |
|---|-----------|----------------------------|
| 1 | **Customer-facing technical** (Support Engineer, Cloud Support, TAM, Customer Success Engineer, Solutions Engineer, Forward Deployed Engineer, Incident Management) | Debugs cloud, data and LLM systems; built a GPT support classifier that cut processing time 90%; presents to executives; Mandarin is a plus |
| 2 | **Data, analytics, automation**, best in data center or infrastructure ops (Data Engineer, Analytics Engineer, BI Engineer, Operations or Capacity Analyst, Systems Automation) | Spark ETL into Azure Synapse; Great Expectations checks cut validation 50%; BigQuery; SQL Server warehouse +20% |
| 3 | **Planning, supply chain, procurement, program** (entry or mid) | M.Eng. IEOR UC Berkeley (GPA 4.00); B.S. Statistics; led a 4-engineer team as technical lead and product owner |
| 4 | **Applied AI without a LeetCode loop** (AI Engineer or LLM App Engineer at non-big-tech, AI Solutions or Implementation) | Tool-calling LLM agent with human-in-the-loop; prompt caching cut uncached tokens 69%; QLoRA fine-tuning |

## Proof Points (use exact metrics in matching)
- PDF extraction fix: rows read from a 300-unit rent roll from 40 to all 301; 22-page read from 87s to 29s
- GPT-based text classification at Volvo Cars cut customer support processing time by 90%
- Patent classification accuracy raised from 62% to 71% (UC Berkeley Haas)
- Validation time cut 50% with automation and Great Expectations (Stampin' Up!)
- Azure cloud architecture for an enterprise Spark platform with Terraform; Kubernetes and Helm (Volvo Cars)

## Comp Strategy
| Target | Requirement |
|--------|-------------|
| ~$100,000 base | Target |
| $90,000 to $130,000 base | Acceptable |
| $80,000 to $90,000 base | Acceptable only if the job has good long-term potential (owner, 2026-12-17) |
| Below $80,000 base | Too low: FAIL |

**Pay floor: $80,000 base (owner, 2026-12-17: "I can do as low as 80k if that is a job has good long term potential, not a bad job").** Posted top below $80,000, or an offer that would clearly land below $80,000: FAIL. If the likely offer is $80,000 to $90,000, say in the report whether the job has good long-term potential (a target role, a clear path up, skills that build toward the owner's goals, a stable employer). Good potential: no penalty. Weak potential (dead-end, off-target, or a bad job): treat as a FAIL-level concern and say so.
**Ceiling signal: base pay mostly above $150,000 means the role is over-leveled: FAIL.** The owner does not apply to higher-paid roles because they do not expect to get them.

## Location Scoring
- Fully remote, open to US residents -> **5.0**
- Hybrid or on-site in Aldie, Chantilly, Centreville, South Riding, Ashburn, Sterling, Dulles, Herndon, Reston, Leesburg, Manassas, Gainesville, Haymarket -> **5.0**
- Hybrid or on-site in Fairfax, Tysons, McLean, Vienna -> **4.0**, flag "borderline commute"
- Hybrid or on-site anywhere else (including Arlington, Alexandria, Washington DC, Maryland) -> **FAIL**
- Remote status unclear -> score as remote, flag "remote status unclear"
- Travel above about 25% -> **FAIL**

## Hard DQ Criteria -- instant FAIL (< 3.0)
- US citizenship required, or clearance, clearance eligibility, or public trust required
- Senior, staff, principal, or director level
- Needs 3+ years of cloud architecture, formal program management, or critical facilities engineering
- Hands-on technician, field service, electrical, mechanical, or cabling work
- Software development engineer role with LeetCode-style interviews
- Any Amazon or AWS posting (already applied)

## Quick Scoring Guide

Bands are relative to `triage_threshold` (default **3.5**). A score at or above the
threshold is PASS. From 3.0 up to that line is MARGINAL.

| Score | Verdict | What it means |
|-------|---------|---------------|
| >= threshold (default 3.5) | **PASS** | Strong archetype + comp + location, gaps bridgeable |
| 3.0 - (threshold - 0.1) | **MARGINAL** | Borderline, shown to user as one line |
| < 3.0 | **FAIL** | Filtered |

## Soft Red Flags (-0.5 each, additive)
- JD asks for 5+ years in the core skill (candidate has about 3 full-time)
- Heavy quota-carrying sales role (pure account executive)
- Big-tech AI or engineering role likely to have LeetCode rounds
- Required certification the candidate does not hold (for example CCNA, PMP, CPSM)

## Priority Override List -- always return PASS regardless of score
- (none yet)
