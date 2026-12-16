# Adversarial check, voter 1: basic qualifications, "seven in total" (2026-12-16)

Claim under review: the basic qualifications are a bachelor's degree in computer science or equivalent, or 3+ years of technical support experience, plus 3+ years of technical engineering experience, plus experience building with AI and AI agents in daily engineering work (seven basic qualifications in total).

## Sources fetched today (both primary, Amazon's own job board)

1. https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5 (fetched with curl). hits: 1. id_icims 10624392, title "Support Engineer II, AWS Support Engineering", posted_date "December  9, 2026", updated_time "7 days". The basic_qualifications field splits on `<br/>` into exactly 7 items.
2. https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering (fetched with curl). The "Basic Qualifications" section shows the same 7 lines, word for word.

## The 7 basic qualifications, verbatim

1. Bachelor's degree in computer science or equivalent, or 3+ years of technical support experience
2. 3+ years of technical engineering experience
3. Experience with operational parameters and troubleshooting for three (3) or more of the following: Compute, Storage, Networking, CDN, Databases, DevOps, Big Data & Analytics, Security, or Application Development in a distributed systems environment
4. Demonstrated experience in a customer-facing environment as a technical lead or advisor
5. Proven ability to drive discussions with senior technical and business stakeholders regarding incidents, trade-offs, and risk management
6. Experience leading technical work across teams, such as incident response, migrations, or customer engagements
7. Experience building with AI and AI agents in daily engineering work

## Verdict: correct

- The three items the claim names are items 1, 2 and 7, word for word.
- The total of seven is right in both the JSON and the rendered page.
- The claim does not pretend the three are the whole list; it says there are seven. Items 3 to 6 are left unnamed, which is a gap in detail, not an error.
- One reading risk: "A, or B, plus C" could be misread as "A, or (B plus C)". On the page, item 1 is the either/or and item 2 is a separate bullet, so 3+ years of technical engineering experience is required either way.
- Not outdated: the posting was live on 2026-12-16, posted 2026-12-09.
- Limit: the web search budget for this run was used up, so no search for other copies of the posting was run. Only primary sources can overrule this claim anyway, and two Amazon URLs agree.
