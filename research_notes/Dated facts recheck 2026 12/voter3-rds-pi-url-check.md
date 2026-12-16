# Voter 3: RDS former Performance Insights URL check (2026-12-16)

Claim: the RDS User Guide page at Viewing_Unifiedmetrics.PInavigationPane.html is now titled for CloudWatch Database Insights, does not mention Performance Insights, and gives no end-of-life date.

Findings:
- The URL returns HTTP 301 to https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DatabaseInsights.html.
- Served title: "Monitoring Amazon RDS databases with CloudWatch Database Insights".
- grep for "Performance Insights" in the served HTML: 0 hits. No end-of-life or July 2026 date in it.
- Wayback snapshot 2024-12-18 of the old URL had the title "Choosing the new monitoring view from the Performance Insights page", so it was a Performance Insights page.
- USER_PerfInsights.html is now titled "Monitoring DB load with Amazon CloudWatch Database Insights on Amazon RDS"; it still links the Performance Insights API and CloudTrail pages.

Verdict: claim supported (small caveat: the page is reached by a 301 redirect, not served at the old URL itself). This page does not confirm the July 31, 2026 end-of-life date; that needs a separate source.
