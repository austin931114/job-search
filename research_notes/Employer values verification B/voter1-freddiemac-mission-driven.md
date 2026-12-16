# Voter 1: Freddie Mac's first value is "We are mission driven"?

Checked 2026-12-16.

Claim: Freddie Mac's first value is "We are mission driven", about putting the health of the housing finance market first in business decisions. The employers-B.json entry is correct, a fair paraphrase.

employers-B.json entry `freddiemac-we-are-mission-driven`: name "We are mission driven", text "Put the health of the housing finance market first in business decisions.", src https://careers.freddiemac.com/us/en/values-and-competencies

## Source 1: Freddie Mac careers site, Values and Competencies page

https://careers.freddiemac.com/us/en/values-and-competencies, fetched today with curl: HTTP 200, 154,213 bytes, footer "(c) 2026 Freddie Mac. All Rights Reserved."

Under the heading "What We Value", the page lists four values. Text taken from the raw HTML:

1. We are mission driven: "We put the health of the housing finance market at the forefront of our business decisions. And our mission drives everything we do."
2. We do the right thing: "We lead the company and our industry with integrity. And we take responsibility for our actions."
3. We perform with excellence: "We thoughtfully approach challenges. And we reliably deliver on our commitments."
4. We are welcoming: "We embrace different perspectives and strive for a supportive professional environment. And we engage with respect and positive intent."

Order check: in the raw HTML, "What We Value" is at character 74,448, then the four headings at 78,384, 82,923, 87,411 and 91,896, in the order above. The values block has no tabs, carousel, hidden items or CSS reordering, so the order on screen is the order in the source. A text-only fetch (WebFetch) gave the same order and wording.

## Source 2: The Freddie Mac Code of Conduct (PDF)

https://www.freddiemac.com/governance/pdf/code_of_conduct.pdf, linked from https://www.freddiemac.com/governance/code-conduct. HTTP 200, 38 pages, "Effective Date: January 1, 2026". Page 2, headed "FREDDIE MAC'S VALUES", lists the same four values in the same order. The first one reads: "We are mission driven. We put the health of the housing finance market at the forefront of our business decisions, and Mission drives everything we do."

This is a second primary source, separate from the careers site, and it is dated this year.

## Checks

- Quote vs claim: the supporting quote is word for word the first sentence under "We are mission driven" on the cited page.
- "First": correct. Both primary sources put "We are mission driven" first of four.
- Paraphrase: "at the forefront of our business decisions" becomes "first in business decisions". "Forefront" means the leading or most important place, so "first" is a fair plain-English rendering, at most a slight tightening. The entry drops the second sentence ("And our mission drives everything we do."), which only restates the heading, so nothing of substance is lost.
- Name: "We are mission driven", no hyphen, matches both sources exactly.
- Current: the live page (2026 footer) and the Code effective 2026-01-01 both carry this wording.
- Other Freddie Mac pages: www.freddiemac.com/about states the mission ("provide liquidity, stability and affordability to the U.S. housing market in all economic environments") but lists no values, so it does not conflict.
- Web search could not be run (the shared search limit for this turn was used up), so third-party pages were not checked. They could not overrule two primary sources anyway.
- Marketing concern: the claim is only about what Freddie Mac states as its values, not whether it lives by them, so stated values are the right evidence.

## Verdict

Correct. Not refuted. The employers-B.json entry for this value (name, text and source) needs no change.
