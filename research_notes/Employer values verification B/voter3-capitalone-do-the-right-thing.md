# Voter 3: Capital One "Do the right thing" has four values?

Checked 2026-12-16.

Claim: Under "Do the right thing", Capital One names four values: Responsible, Vulnerable, Teamwork Mindset and Respectful.

Cited source: https://www.capitalonecareers.com/how-we-work (Capital One's own careers site). Fetched today with curl: HTTP 200, server Date header Wed, 16 Dec 2026, footer "(c) 2026 Capital One". Fetched a second time with a different tool (WebFetch); same content.

## What the page shows

Section "Living by our values" has two tabs: `#tab1` "Excellence" and `#tab2` "Do the right thing". Each value block also carries an analytics tag, `data-custom-category`, naming its tab.

- Tab 1, Excellence: Strategically Bold, Intellectually Rigorous, Responsible. The Responsible block is tagged `data-custom-category="Excellence" data-custom-label="Responsible"`. Its text begins "Doing the right thing is so important to us", which is probably why it was misfiled.
- Tab 2, Do the right thing: Vulnerable, Teamwork Mindset, Respectful. That is three values. The tab's subhead ("At the end of the day, this is who we are...") comes after Responsible and before Vulnerable.

The supporting quote ("We work collaboratively, sharing our information, time and knowledge with one another.") is on the page word for word. It is the Teamwork Mindset text, though. It says nothing about how many values are in the tab or where Responsible sits.

## Other primary pages checked

- https://www.capitalonecareers.com/culture names the two values (Excellence, Do the right thing) without the sub-values.
- https://www.capitalone.com/about/, /about/corporate-information/ and /about/corporate-information/our-company/ have no values list.
- None of the other capitalonecareers.com pages that a crawl turned up list the values. "Vulnerable" and "responsible" appear only in ordinary sentences there.
- No primary source puts Responsible under Do the right thing.

I could not run a web search for third-party pages that disagree, because this run had used up its shared search limit. Third-party pages could not overrule the careers page anyway.

## Verdict

Wrong. Do the right thing has three values (Vulnerable, Teamwork Mindset, Respectful). Responsible is the third Excellence value, after Strategically Bold and Intellectually Rigorous. Voter 2 noted the same thing.

## Side notes on the same file entries

- employers-B.json id `capitalone-do-the-right-thing-responsible` should be Excellence: Responsible. Its text ("act ethically and thoughtfully, whatever your role or level") is a fair paraphrase.
- The Vulnerable text in the file ("Treats admitting what you do not know as courage, not weakness") goes beyond the page. The page says vulnerability "isn't weakness. It's courage. It's strength" and lets people "show up as ourselves, speak our truth, share our ideas". It does not mention admitting what you do not know.
- The Teamwork Mindset and Respectful texts match the page.
