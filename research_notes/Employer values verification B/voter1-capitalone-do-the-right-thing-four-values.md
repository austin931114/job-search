# Voter 1: Capital One "Do the right thing" has four values?

Checked 2026-12-16.

Claim: Under "Do the right thing", Capital One names four values: Responsible, Vulnerable, Teamwork Mindset and Respectful.

Source: https://www.capitalonecareers.com/how-we-work (Capital One's own careers site). Fetched today with curl: HTTP 200, 70,312 bytes, footer "(c) 2026 Capital One".

## What the page says

Section "Living by our values" has two tabs. The tab links are `#tab1` "Excellence" and `#tab2` "Do the right thing". Parsing the raw HTML and finding the tab container for each value heading gives:

| Heading | Tab container | data-custom-category |
|---|---|---|
| Strategically Bold | tab1 | Excellence |
| Intellectually Rigorous | tab1 | Excellence |
| Responsible | tab1 | Excellence |
| Vulnerable | tab2 | Do the right thing |
| Teamwork Mindset | tab2 | Do the right thing |
| Respectful | tab2 | Do the right thing |

So "Do the right thing" holds three values, not four. Responsible is the third value under Excellence. Its text is: "Doing the right thing is so important to us. That's why we encourage every associate to act ethically and thoughtfully, no matter their role or level."

## Checks

- Quote vs claim: the supporting quote ("We work collaboratively, sharing our information, time and knowledge with one another.") is word for word the Teamwork Mindset text, which does sit under Do the right thing. It shows that one value only. It does not support the count of four, or placing Responsible there.
- Likely cause of the error: Responsible's text opens with "Doing the right thing", and a text-only fetch of the page (WebFetch, run today) flattens the tabs into one list of six headings, with Responsible just before Vulnerable. The raw HTML is clear.
- Other Capital One pages: the careers /culture page names the two values (Excellence, Do the right thing) with no sub-values. capitalone.com/about and /about/corporate-information build their content with JavaScript, so curl got no values text. capitalonecareers.ca/how-we-work and /culture return 404. No Capital One page found that puts Responsible under Do the right thing.
- Web search could not be run (the shared search limit for this turn was used up), so third-party pages were not checked. They could not overrule the primary page anyway.

## Verdict

Wrong. Refuted.

Correct fact: Capital One's How We Work page lists three values under "Do the right thing" (Vulnerable, Teamwork Mindset, Respectful) and puts Responsible under "Excellence" with Strategically Bold and Intellectually Rigorous.

Fix needed in employers-B.json: the value id `capitalone-do-the-right-thing-responsible`, named "Do the right thing: Responsible", should be "Excellence: Responsible". Its text ("Act ethically and thoughtfully, whatever your role or level.") matches the page.
