# Voter 3: CoreSite "Own It", "Do the Right Thing" and "Have Fun"

Checked 2026-12-16.

## Claim

"Own It" is about acting to drive impact and being accountable for results. "Do the Right Thing" is about earning trust by leading with integrity. "Have Fun" is about recognizing success and celebrating together. All three match the paraphrases in employers-C.json.

## Verdict

Correct. Not refuted.

## Primary source

https://www.coresite.com/about/careers, CoreSite's own careers page.

- Fetched with curl on 2026-12-16: HTTP 200. Response headers: `date: Wed, 16 Dec 2026 17:46:55 GMT`, `last-modified: Tue, 08 Dec 2026 22:55:40 GMT`, `x-hs-prerendered: Tue, 08 Dec 2026 22:55:40 GMT`. The page is pre-rendered, so the downloaded HTML is the text a visitor sees. It also mentions the "2026 Coresite Circle of Excellence Awards Gala", so it is current.
- The three values sit under the heading "CORESITE VALUES", as items 3, 4 and 5 of six. The page text, word for word:
  - OWN IT: "We take action to drive impact and are accountable for our results."
  - DO THE RIGHT THING: "We earn the trust of our customers and our colleagues by leading with integrity and always doing the right thing."
  - HAVE FUN: "We recognize our success, celebrate together and contribute to a positive work environment."
- Each of these sentences appears exactly once in the raw HTML. There is no second or hidden version with different wording.
- The page prints the names in capitals. The icon alt texts are "Own it icon", "Do the right thing Icon" and "Have fun icon". A later section says "As part of our 'have fun' value", which confirms "Have Fun" is a value name. The title case in the file is fine.

## Comparison with employers-C.json

| Value | Page text | File text | Match |
| --- | --- | --- | --- |
| Own It | We take action to drive impact and are accountable for our results. | Take action to drive impact and be accountable for results. | Yes. Only the grammar changes ("we" dropped, "our" dropped). |
| Do the Right Thing | We earn the trust of our customers and our colleagues by leading with integrity and always doing the right thing. | Earn the trust of customers and colleagues by leading with integrity. | Yes. The file drops "and always doing the right thing", which the value's name already says. |
| Have Fun | We recognize our success, celebrate together and contribute to a positive work environment. | Recognize success, celebrate together, and add to a positive workplace. | Yes. "Contribute to a positive work environment" becomes "add to a positive workplace", with the same meaning. |

The claim's own short summaries leave out one part each for "Do the Right Thing" and "Have Fun". Those are gaps in the summary, not errors, and the file's text for "Have Fun" keeps the third part.

## Points checked against the checklist

1. Quote support. The supporting quote covers only "Own It". I checked the other two parts on the same page myself, and they match.
2. Contradicting evidence. The job post (https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI, HTTP 200) has no values list. Its culture line, "With a culture built on collaboration, ownership, and operational excellence", does not conflict. The Jobvite careers home page and https://www.coresite.com/about (both HTTP 200) have no competing values list.
3. Source quality. The source is the employer's own careers page, which is the right source for what the employer says its values are.
4. Date. The page was last changed on 2026-12-08 and was read on 2026-12-16, so the claim is current.
5. Marketing. The values are the company describing itself. The research question asks what the employer says its values are, not whether it lives by them, so a primary source is enough here.

## Limits

- Web search was not available: this turn's shared search budget was used up. I did not try to get around that.
- American Tower's pages (https://www.americantower.com/careers/ and /about-us/) returned HTTP 403 to both curl and WebFetch, so I could not compare the parent company's values. They could not overrule CoreSite's own page about CoreSite's values anyway.
- The theme tags in the file (Own It: own, press; Do the Right Thing: integ; Have Fun: team) were not part of this claim and were not checked.
