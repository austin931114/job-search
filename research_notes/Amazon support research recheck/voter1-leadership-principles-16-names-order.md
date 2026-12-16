# Adversarial check (voter 1 of 3): the 16 Leadership Principles, names and order

Checked 2026-12-16.

Claim under review: "Amazon's official Leadership Principles page lists exactly 16 Leadership Principles, in this order: Customer Obsession; Ownership; Invent and Simplify; Are Right, A Lot; Learn and Be Curious; Hire and Develop the Best; Insist on the Highest Standards; Think Big; Bias for Action; Frugality; Earn Trust; Dive Deep; Have Backbone; Disagree and Commit; Deliver Results; Strive to be Earth's Best Employer; Success and Scale Bring Broad Responsibility."

Cited source: https://atoz.amazon/en-us/discover/leadership-principles

Supporting quote given: "Customer Obsession: Leaders start with the customer and work backwards."

## What I fetched

1. The cited atoz.amazon page with curl (HTTP 200 on 2026-12-16, about 1 MB of HTML after decompression). I pulled every heading out of the HTML. A summarizing fetch of the same page gave the same list.
2. https://www.amazon.jobs/en/principles. It answers 302 to https://www.amazon.jobs/content/en/our-workplace/leadership-principles, and a normal GET of that ends on the atoz.amazon page above (same file size). So the atoz.amazon page is what Amazon's careers site now serves for the Leadership Principles.
3. https://www.aboutamazon.com/about-us/leadership-principles (HTTP 200), a second Amazon-owned page.
4. The "reference copy" PDF linked from the aboutamazon.com page: https://assets.aboutamazon.com/d4/9b/6d5662ec4a75961ae78c473e7d03/amazon-leadership-principles-070621-us.pdf (HTTP 200). Its footer reads "Updated: July 1, 2021."

## What the cited page shows

The page has one h1, "Leadership Principles", then 16 h2 headings, one per principle, in this order:

1. Customer Obsession
2. Ownership
3. Invent and Simplify
4. Are Right, A Lot
5. Learn and Be Curious
6. Hire and Develop the Best
7. Insist on the Highest Standards
8. Think Big
9. Bias for Action
10. Frugality
11. Earn Trust
12. Dive Deep
13. Have Backbone; Disagree and Commit
14. Deliver Results
15. Strive to be Earth's Best Employer (the page uses a curly apostrophe)
16. Success and Scale Bring Broad Responsibility

The only other h2 headings are footer links (Discover, Jobs, Resources, Equal opportunity). The supporting quote is on the page word for word: the "Customer Obsession" section opens "Leaders start with the customer and work backwards."

The page intro reads: "We use our Leadership Principles every day, whether we're discussing ideas for new projects or deciding on the best way to solve a problem. It's just one of the things that makes Amazon peculiar." The page never states the number 16 in a sentence; the count comes from the 16 sections.

## Cross-checks

- aboutamazon.com numbers the same 16 names 1 to 16 in its page overview, in the same order.
- The reference PDF (updated July 1, 2021) has the same 16 names in the same order, read column by column.

## Things that qualify the claim (none refute it)

- "Have Backbone; Disagree and Commit" is one principle whose official name contains a semicolon. The claim separates names with semicolons, so a reader who splits on semicolons counts 17. The site should show the names as a numbered list or otherwise keep that name as one item.
- The principles carry no official numbers on the atoz.amazon page. aboutamazon.com does number them in its navigation, but a question asking for a principle's number is still not worth testing.
- Web search was not available in this run (the shared search limit was used up), so I could not look for third-party reports of a change. The live primary pages fetched today govern anyway, and all three Amazon sources agree.

## Side notes on research/03-assessment-fact-bank.md item I1 (outside this claim)

- I1 says "The page intro says the principles describe how Amazon does business, how leaders lead, and how Amazon keeps the customer at the center of its decisions." That sentence is the intro on aboutamazon.com and in the PDF, not on the atoz.amazon page, whose intro is the "We use our Leadership Principles every day" text above.
- I1's note that "the page's overview navigation shows Customer Obsession twice" describes aboutamazon.com (a dropdown label plus item 1), not the atoz.amazon page.
- The July 1, 2021 date for the current list is supported by the PDF footer "Updated: July 1, 2021."

## Verdict

Correct. The cited page, live on 2026-12-16, lists exactly 16 principles in the claimed order with the claimed names, and aboutamazon.com and the official reference PDF agree. Only caveat: present "Have Backbone; Disagree and Commit" as a single item.
