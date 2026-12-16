# Adversarial voter 2: basic qualifications 1, 2 and 7, "seven in total" (job 10624392, 2026-12-16)

Claim checked: "The basic qualifications are a bachelor's degree in computer science or equivalent, or 3+ years of technical support experience, plus 3+ years of technical engineering experience, plus experience building with AI and AI agents in daily engineering work (seven basic qualifications in total)."

Verdict: correct. Not refuted.

## Sources read on 2026-12-16 (all Amazon's own, fetched with curl)

1. https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5 (the cited source). hits: 1, id_icims 10624392, title "Support Engineer II, AWS Support Engineering", company "Amazon Web Services, Inc.", posted_date "December  9, 2026", updated_time "7 days". The `basic_qualifications` field splits into exactly 7 items on `<br/>`.
2. https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering. The "Basic Qualifications" heading lists the same 7 items.
3. https://atoz.amazon/en-us/jobs/job/10624392. Rendered "Basic qualifications" list and the JSON-LD `qualifications` field hold the same 7 items. JSON-LD datePosted 2026-12-09T14:56:48Z.

All three agree word for word.

## Checks

- Item 1, "Bachelor's degree in computer science or equivalent, or 3+ years of technical support experience": verbatim in the basic list.
- Item 2, "3+ years of technical engineering experience": verbatim, a separate bullet, so "plus" is right.
- Item 7, "Experience building with AI and AI agents in daily engineering work": verbatim, in the basic list, not the preferred list.
- Count: 7 basic items. "Seven in total" is right.
- Current: posted 9 Dec 2026 and still live on 16 Dec 2026.

## Caveat (not an error)

The claim names only 3 of the 7 items. It leaves out item 3 (troubleshooting in three or more of nine areas in a distributed systems environment) and items 4 to 6 (customer-facing technical lead or advisor; driving discussions with senior technical and business stakeholders about incidents, trade-offs and risk management; leading technical work across teams). Because the claim says "seven in total", it does not present the three as the full list. A study page should still name all seven.

The web search budget was used up, so no outside search for other copies of the posting ran. The three Amazon sources above agree.
