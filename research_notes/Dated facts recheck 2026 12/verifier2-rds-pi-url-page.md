# Verifier 2: RDS page at the former Performance Insights URL (checked 2026-12-16)

Claim: the RDS User Guide page Viewing_Unifiedmetrics.PInavigationPane.html is now titled for CloudWatch Database Insights, does not mention Performance Insights, and gives no end-of-life date.

- Live page (https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Viewing_Unifiedmetrics.PInavigationPane.html), fetched 2026-12-16: title "Monitoring Amazon RDS databases with CloudWatch Database Insights". A grep of the raw HTML (13,945 bytes) found 0 matches for "performance insights", "end of life", "end-of-life" or "2026". Only trace: a topic link whose file name is USER_PerfInsights (link text is "Monitoring DB load with Amazon CloudWatch Database Insights on Amazon RDS").
- Wayback snapshot of 2024-12-18 (http://web.archive.org/web/20241218043702/https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Viewing_Unifiedmetrics.PInavigationPane.html): title "Choosing the new monitoring view from the Performance Insights page", with 16 mentions of "Performance Insights". So it was a Performance Insights URL before.
- Verdict: claim correct. It is a narrow claim about one page. It neither confirms nor refutes the July 31, 2026 end-of-life date, and that date needs a separate source.
