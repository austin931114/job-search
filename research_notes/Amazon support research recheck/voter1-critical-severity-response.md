# Voter 1: Business-critical system down first response times

Claim: "critical" severity first response is under 30 minutes (Business Support+), under 15 minutes (Enterprise Support), 5 minutes from an Incident Management Engineer (Unified Operations).

Checked 2026-12-16:
- https://docs.aws.amazon.com/awssupport/latest/user/case-management.html severity table row: "Business-critical system down | critical | AWS Business Support+: Less than 30 minutes; AWS Enterprise Support: Less than 15 minutes; AWS Unified Operations: 5 minutes from an Incident Management Engineer". Matches the claim word for word.
- https://aws.amazon.com/premiumsupport/plans/ lists the same: "< 30 mins", "< 15 mins", "< 5 mins from Incident Management Engineer". Small wording difference only (plans page says under 5 minutes; docs say 5 minutes).
- Both pages list only Basic, Business Support+, Enterprise Support, Unified Operations.

Verdict: correct (not refuted). Caveat: these are targets ("every reasonable effort"), not guarantees.
