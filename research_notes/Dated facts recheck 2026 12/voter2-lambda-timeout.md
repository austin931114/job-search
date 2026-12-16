# Voter 2: Lambda maximum function timeout (checked 2026-12-16)

Verdict: correct. Not refuted.

- Primary: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  Function timeout row: "1,800 seconds (30 minutes)". Same row adds that Lambda Managed Instances
  allow up to 5,400 seconds (90 minutes) for asynchronous and most event source mapping invocations.
- Announcement: AWS Compute Blog, "Announcing 30-minute timeout for on-demand AWS Lambda event functions" (2026-11-19).
- Caveats for the site: Web Functions request timeout is 30 s default, range 3 to 900 s; MicroVMs allow 8 hours.
  The 1,800 s figure is for on-demand (event) functions.
