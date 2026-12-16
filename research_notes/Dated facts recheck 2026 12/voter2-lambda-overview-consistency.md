# Voter 2: Lambda quotas page, overview vs quota table (checked 2026-12-16)

Claim: the quotas page overview says one invocation can run up to 30 minutes, matching the 1,800-second quota row.

Result: not refuted.

- https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
  - Overview: "Code can run for up to 30 minutes in a single invocation" (with a 90-minute exception for Lambda Managed Instances, async or event source mapping, except Amazon MQ and DocumentDB).
  - Quota table, Function timeout row: 1,800 seconds (30 minutes); 5,400 seconds (90 minutes) for the Managed Instances case.
- https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html also gives a maximum of 1,800 seconds (30 minutes) and the console range 1 to 1,800 seconds.

Caveat: the 30-minute figure has a qualifier: Managed Instances async and event source mapping invocations can run 90 minutes.
