# Voter 1: Amazon Leadership Principles count (checked 2026-12-16)

Claim: atoz.amazon lists exactly 16 Leadership Principles; amazon.jobs redirects there.

- https://atoz.amazon/en-us/discover/leadership-principles fetched 2026-12-16: 16 headings, in order:
  Customer Obsession; Ownership; Invent and Simplify; Are Right, A Lot; Learn and Be Curious;
  Hire and Develop the Best; Insist on the Highest Standards; Think Big; Bias for Action; Frugality;
  Earn Trust; Dive Deep; Have Backbone; Disagree and Commit (one principle); Deliver Results;
  Strive to be Earth's Best Employer; Success and Scale Bring Broad Responsibility.
- Intro sentence present: "We use our Leadership Principles every day, whether we're discussing ideas for new projects"
- amazon.jobs/en/principles 302 -> amazon.jobs/content/en/our-workplace/leadership-principles, which WebFetch saw
  answer 301 Moved Permanently -> atoz.amazon/en-us/discover/leadership-principles. (A plain curl got 200 with no
  LP text in the HTML, so the redirect may depend on the client.)

Verdict: correct. Note: "Have Backbone; Disagree and Commit" is one principle; the claim's semicolon list is
ambiguous but its count of 16 is right only if read that way.
