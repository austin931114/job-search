# Voter 2 of 3: Dallas pay range claim

Claim: "The posted pay range for the Dallas location is 95,600 to 160,000 USD a year."

Checked 2026-12-16 with curl, against Amazon's own pages.

1. https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5 returns 1 hit: id_icims 10624392, title "Support Engineer II, AWS Support Engineering", location "US, TX, Dallas", posted_date "December 9, 2026". Its preferred_qualifications field says "The base salary range for this position is listed below. Your Amazon package will include sign-on payments and restricted stock units (RSUs)." and then lists:
   - USA, TX, Dallas - 95,600.00 - 160,000.00 USD annually
   - USA, VA, Herndon - 95,600.00 - 160,000.00 USD annually
   - USA, WA, Seattle - 95,600.00 - 160,000.00 USD annually
2. https://www.amazon.jobs/en/jobs/10624392 redirects (302) to https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering, which shows the same three lines and the same "base salary range" sentence.
3. Amazon's own search for the same title in Dallas returned 24 postings (10624392 and 23 siblings, posted 2026-11-11 to 2026-12-09). All 24 show the same Dallas range, 95,600.00 to 160,000.00 USD annually. No posting contradicts the claim.

Verdict: correct. The figure is base salary only. Amazon says sign-on payments and RSUs come on top, so the range is not total pay. A general web search for third-party copies could not run, because the session's search limit was used up. Third-party copies could not overrule Amazon's own posting anyway.
