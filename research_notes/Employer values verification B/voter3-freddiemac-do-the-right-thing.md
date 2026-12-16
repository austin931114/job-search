# Voter 3: Freddie Mac "We do the right thing"

Checked 2026-12-16.

Claim: The value "We do the right thing" means leading with integrity and also taking responsibility for actions. Verdict: correct, though the file's text ("Lead with integrity.") leaves out the responsibility half.

Cited source: https://careers.freddiemac.com/us/en/values-and-competencies (Freddie Mac's own careers site). Fetched today twice: once with curl (HTTP 200, 154 KB of HTML) and once with WebFetch. Both show the same text. The page's structured data gives `dateModified: 2026-02-17`, so the text is current.

## What the page shows

Under "What We Value" there are four values. The "We do the right thing" card has one heading and one description:

- Heading: "We do the right thing"
- Description: "We lead the company and our industry with integrity. And we take responsibility for our actions."

The supporting quote in the claim matches the page word for word. Nothing else sits in that card.

## What the file says

`employers-B.json`, entry `freddiemac-we-do-the-right-thing`: name "We do the right thing" (matches exactly), text "Lead with integrity." That text is true but covers only the first sentence. It drops "And we take responsibility for our actions." It also drops the scope "the company and our industry", which matters less.

The file shortens the other Freddie Mac values the same way. For example, "We perform with excellence" is filed as "Approach challenges thoughtfully." and leaves out "And we reliably deliver on our commitments."

## Other checks

- https://www.freddiemac.com/about has no values list, so it neither supports nor contradicts the careers page.
- I could not run a web search for other pages that disagree, because this run had used up its shared search limit. A third-party page could not overrule Freddie Mac's own page anyway.

## Verdict

The claim holds. The value name is right, the paraphrase is faithful, and the note about the missing responsibility half is accurate. Suggested fuller file text: "Lead the company and the industry with integrity, and take responsibility for your actions."
