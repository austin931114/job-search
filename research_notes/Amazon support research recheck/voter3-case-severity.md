# Voter 3: AWS case severity claim (checked 2026-12-16)

Source fetched: https://docs.aws.amazon.com/awssupport/latest/user/case-management.html
- Table: General guidance (low) 24 hours; System impaired (normal) 12 hours; Production system impaired (high) 4 hours; Production system down (urgent) 1 hour. Each row says "(AWS Business Support+, AWS Enterprise Support, or AWS Unified Operations plan)".
- Fifth row: Business-critical system down (critical): Business Support+ under 30 min, Enterprise under 15 min, Unified Operations 5 min.
- Page mentions Basic Support (no technical cases) but not Developer, Business or Enterprise On-Ramp.

Also fetched https://aws.amazon.com/premiumsupport/plans/ : lists Basic, Business Support+, Enterprise Support, Unified Operations only. No retirement dates given.

Verdict: claim correct. Note the claim omits the fifth severity (Business-critical system down), which is not an error in what it states.
