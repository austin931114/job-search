# Voter 3: Freddie Mac "We perform with excellence"

Checked 2026-12-16.

Claim: the value "We perform with excellence" means approaching challenges thoughtfully and reliably delivering on commitments. Verdict on the file: correct, though the file's text leaves out the delivery half.

File entry (employers-B.json, Freddie Mac, value id freddiemac-we-perform-with-excellence):

- Name: "We perform with excellence"
- Text: "Approach challenges thoughtfully."
- Source: https://careers.freddiemac.com/us/en/values-and-competencies

The same text is in site/data/behavioral.js (lines 770 and 771), so the practice site shows the shortened version too.

## Source 1: Freddie Mac careers site, Values and Competencies page (primary)

https://careers.freddiemac.com/us/en/values-and-competencies

Fetched today with curl: HTTP 200, 154,213 bytes, server date Wed, 16 Dec 2026, cache-control no-cache. The text is in the server HTML (not added by script). A second fetch with WebFetch gave the same wording and order.

Under "What We Value", third of four values:

- Heading: "We perform with excellence"
- Text: "We thoughtfully approach challenges. And we reliably deliver on our commitments."

WebFetch reported no other text under that heading (no bullets or expanded description), only a decorative icon.

## Source 2: The Freddie Mac Code of Conduct (primary, separate document)

https://www.freddiemac.com/governance/pdf/code_of_conduct.pdf, HTTP 200, Last-Modified 5 Jan 2026, cover says "Effective Date: January 1, 2026". Page 2, "Freddie Mac's Values":

- "We perform with excellence. We thoughtfully approach challenges, and We reliably deliver on our commitments."

Same two halves, same order, joined by "and" instead of a full stop.

## Checks

- Quote vs claim: the supporting quote matches the careers page word for word. The claim's paraphrase ("approaching challenges thoughtfully and reliably delivering on commitments") keeps both halves and adds nothing.
- File vs source: the file's name matches exactly. Its text, "Approach challenges thoughtfully.", is a fair rewording of the first sentence only. It drops "And we reliably deliver on our commitments." So the claim's note that the file leaves out the delivery half is accurate.
- Verdict category: the file's text is true, current and supported by the cited page, so it is not wrong, outdated or unsupported. "Correct but incomplete" is the fair reading, and the claim says exactly that.
- Current: the careers page was served live today; the Code took effect 2026-01-01. No sign of a newer wording.
- Other Freddie Mac pages: freddiemac.com/about, the careers home page, the Our People page and the recruitment-process article were fetched directly. None words this value differently; the Our People page links to the values page.
- Web search could not be run (the shared search limit for this turn was used up), so third-party pages were not checked. They could not overrule two primary sources anyway.
- Marketing concern: the claim is only about what Freddie Mac states as its value, not whether staff live by it, so the employer's own pages are the right evidence.

## Verdict

Not refuted. The claim is correct. Suggested fix for the file and site (not made here): change the text to "Approach challenges thoughtfully and reliably deliver on commitments." The missing half also lines up with the "Deliver Results" competency, which is useful for interview answers.
