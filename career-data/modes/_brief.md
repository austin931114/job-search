# Yong Nan Chang -- Triage Brief

<!-- USER LAYER. Written 2026-12-15 from cv.md, config/profile.yml and
     modes/_profile.md. Keep short: read once per role in triage. -->

## Identity
AI and data engineer, entry-to-mid level. Resume says 4+ years; about 3 years full-time non-internship plus freelance since Aug 2023. Aldie, VA 20105 (Eastern). Work authorization and standing form answers: `private/career-profile/profile-private.md` (not in git); ask the owner if it is missing. Fluent English and Mandarin. Available immediately. Weak at LeetCode-style interviews.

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
| $80,000 to $130,000 base | Acceptable (owner, 2026-12-18); a posted range that includes $80,000 is fine |
| Range tops out below $80,000 | Under the owner's floor: noted, Consider at most |

**Pay floor: $80,000 base (owner, 2026-12-18: "I can do job anywhere above 80,000. If the 80,000 is in the range, then it's also fine").** A posted range that reaches $80,000 or more gets no pay penalty. Low pay is noted, not a FAIL: a posted top below $80,000 is listed as Consider with a "below your $80,000 floor" flag, never Apply.
**Ceiling signal: base pay mostly above $150,000 means the role is over-leveled: FAIL.** The owner does not apply to higher-paid roles because they do not expect to get them.

## Location Scoring
- Fully remote, open to US residents -> **5.0**
- Hybrid or on-site anywhere in Northern Virginia -> **5.0** (owner, 2026-12-18). Northern Virginia means Loudoun, Fairfax, Prince William and Arlington counties and the cities inside them (Alexandria, Falls Church, Fairfax City, Manassas, Manassas Park). Note "longer commute" for Arlington, Alexandria, Falls Church, Woodbridge and Dumfries, with no penalty.
- Hybrid or on-site anywhere else (including Washington DC, Maryland, and Virginia outside Northern Virginia) -> **FAIL**. Ask the owner about edge places such as Fauquier or Stafford County.
- Remote status unclear -> score as remote, flag "remote status unclear"
- Travel up to about 30% -> no penalty, flag it
- Travel above about 30% -> **FAIL**

## Hard DQ Criteria -- instant FAIL (< 3.0)
Narrowed 2026-12-18 (owner: "apply as many as possible ... if anything might be good, then it's worth to apply").
- Any line in the "Hard limits" section of the private profile. Read that section too, before the first posting: `../private/career-profile/profile-private.md` from `career-ops/` (at the repository root: `private/career-profile/profile-private.md`). It says how to record a hit. If the file is missing, say so and ask the owner; an unattended run stops there and leaves the postings waiting
- Senior, staff, principal, or director level, or base mostly above $150,000
- Any new Amazon or AWS posting while the Amazon assessment is open
- Low-pay remote-hands, cabling-only, field service, or licensed electrical trade work

## Flags -- note and still score (-0.3 each unless stated)
- Needs 3+ years of something the candidate lacks (cloud architecture, formal program management, critical facilities, sales): flag the gap
- Likely LeetCode-style coding test (data, analytics, AI and software engineer roles at non-big-tech are in scope): flag it; big-tech SDE loops -0.5
- Travel up to about 30%: flag it
- Data center technician or critical facilities at AWS or Google level pay, or with a clear path into operations, capacity or automation: flag "technician backup", -0.5
- Below $80,000 base: flag "below your $80,000 floor"; Consider at most

## Quick Scoring Guide

Bands are relative to `triage_threshold` (default **3.5**). The full-evaluation apply bar is also 3.5 since 2026-12-18 (was 4.0); 3.0 to 3.4 is Consider and is listed for the owner. A score at or above the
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
