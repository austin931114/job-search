# Voter 1: AWS case severity claim (checked 2026-12-16)

Source fetched: https://docs.aws.amazon.com/awssupport/latest/user/case-management.html
- Table: General guidance (low) 24 hours; System impaired (normal) 12 hours; Production system impaired (high) 4 hours; Production system down (urgent) 1 hour. Each row ends "(AWS Business Support+, AWS Enterprise Support, or AWS Unified Operations plan)".
- Fifth row: Business-critical system down (critical): Business Support+ under 30 min, Enterprise under 15 min, Unified Operations 5 min from an Incident Management Engineer.
- Page names Basic Support, Business Support+, Enterprise Support, Unified Operations. No mention of Developer, Business or Enterprise On-Ramp.

Cross-check: https://aws.amazon.com/premiumsupport/plans/ lists Basic, Business Support+, Enterprise Support, Unified Operations only. It gives no retirement date for the old plans.

Verdict: claim correct. Caveat: the claim leaves out the fifth severity (Business-critical system down). It is not wrong, because it only describes four rows. A web search for retirement dates was not possible (search budget used up).
