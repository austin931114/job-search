# Voter 2: CoreSite "Own It", "Do the Right Thing" and "Have Fun"

Checked 2026-12-16.

## Claim

"Own It" is about acting to drive impact and being accountable for results. "Do the Right Thing" is about earning trust by leading with integrity. "Have Fun" is about recognizing success and celebrating together. All three match the paraphrases in employers-C.json.

## Verdict

Correct. Not refuted.

## Primary source

- URL: https://www.coresite.com/about/careers (CoreSite's own careers page).
- Fetched with curl: HTTP 200, server date Wed, 16 Dec 2026 17:46:58 GMT. Headers `last-modified` and `x-hs-prerendered` both read Tue, 08 Dec 2026 22:55:40 GMT, so the page is current. The page is pre-rendered, so the HTML holds the same text a visitor sees.
- The values sit under the h2 heading "CORESITE VALUES", as six `pwr-services-item` blocks. None of them is hidden.
- A second fetch through WebFetch returned the same three sentences, word for word.

## Comparison

| Value | Page text, word for word | File paraphrase | Claim's summary | Match |
| --- | --- | --- | --- | --- |
| OWN IT (icon alt "Own it icon") | "We take action to drive impact and are accountable for our results." | "Take action to drive impact and be accountable for results." | acting to drive impact and being accountable for results | Yes. Only "we" and "our" are dropped |
| DO THE RIGHT THING (icon alt "Do the right thing Icon") | "We earn the trust of our customers and our colleagues by leading with integrity and always doing the right thing." | "Earn the trust of customers and colleagues by leading with integrity." | earning trust by leading with integrity | Yes. File and claim drop "and always doing the right thing", which only repeats the name. The claim also leaves out "customers and colleagues" |
| HAVE FUN (icon alt "Have fun icon") | "We recognize our success, celebrate together and contribute to a positive work environment." | "Recognize success, celebrate together, and add to a positive workplace." | recognizing success and celebrating together | Yes. "add to a positive workplace" means the same as "contribute to a positive work environment". The claim leaves that third part out, but says nothing wrong |

The page prints the names in capitals. The file uses title case, which matches the icon alt text. The difference does not matter.

## How the file's text is shown

In site/behavioral.html, value `text` is shown without quotation marks. A value shows in quotation marks only if it has a `quote` field. The page footer says "the summaries are paraphrases unless quoted". The CoreSite entries have no `quote` field, so they correctly appear as paraphrases. That makes "same meaning" the right test, not "same words".

## Contradiction check

- https://www.coresite.com/about (HTTP 200): has no values list. Its only hits on "value" or "ownership" are history text (customer value, Stonepeak's ownership stake).
- The job post https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI (HTTP 200): has no values list.
- On the careers page itself, the "HOW WE HAVE FUN" section begins "As part of our 'have fun' value" (curly quotes on the page). It points back to the same list and is not a second list.
- Web search: not done. This turn's shared search budget was used up. I did not search any other way. Under the task rules only primary sources can overrule, and CoreSite's own pages agree.

## Limits

This confirms only what CoreSite says its values are. It does not show whether the company acts on them. The theme tags in the file (own, press, integ, team) were not part of this claim and were not checked.
