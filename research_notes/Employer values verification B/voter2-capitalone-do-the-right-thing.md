# Voter 2: Capital One "Do the right thing" has four values?

Checked 2026-12-16.

Claim: Under "Do the right thing", Capital One names four values: Responsible, Vulnerable, Teamwork Mindset and Respectful.

Source: https://www.capitalonecareers.com/how-we-work (Capital One's own careers site). Fetched today: HTTP 200, 70,312 bytes, footer "(c) 2026 Capital One".

## What the page says

Section "Living by our values" has two tabs. Each tab has its own content panel in the HTML:

- Tab "Excellence" (panel `#tab1`): Strategically Bold, Intellectually Rigorous, Responsible.
- Tab "Do the right thing" (panel `#tab2`): Vulnerable, Teamwork Mindset, Respectful.

Three separate signs agree that Responsible sits under Excellence:

1. The Responsible heading and text are inside the `#tab1` panel, before the `#tab2` panel opens. The `#tab2` panel starts with its own subhead ("At the end of the day, this is who we are...") and then Vulnerable.
2. The Responsible block carries `data-custom-category="Excellence"`. Vulnerable, Teamwork Mindset and Respectful carry `data-custom-category="Do the right thing"`.
3. The site script (tbcdn.talentbrew.com/company/234/js/57198-GST.min.js) labels the first carousel, which holds Responsible, "Value of Excellence Carousel" and the second one "Value of Doing the Right Thing Carousel". The tab code only hides and shows the two panels. Nothing moves a value from one panel to the other.

Responsible's text is: "Doing the right thing is so important to us. That's why we encourage every associate to act ethically and thoughtfully, no matter their role or level." That opening line, plus a flattened text view that loses the panel borders (WebFetch gives one list of six headings), probably explains the mix-up.

## Other Capital One pages

- capitalonecareers.com/culture names only the two top-level values (Excellence, Do the right thing), with no sub-values.
- capitalonecareers.ca/life-at-capital-one says "core values of Excellence and Doing The Right Thing", with no sub-values.
- capitalone.com/about builds its text with JavaScript; the static HTML has no values text.

None of them puts Responsible under Do the right thing. Web search was not available for this check (the search limit for the run was used up), so no third-party pages were read this time.

## Verdict

Wrong. Refuted.

Correct fact: on the cited page, "Do the right thing" names three values: Vulnerable, Teamwork Mindset and Respectful. Responsible is the third value under Excellence.

The supporting quote ("We work collaboratively, sharing our information, time and knowledge with one another.") is the Teamwork Mindset text. It says nothing about how many values sit under Do the right thing or which ones.

Fix for employers-B.json: entry `capitalone-do-the-right-thing-responsible` should be "Excellence: Responsible", not "Do the right thing: Responsible". Its short text ("Act ethically and thoughtfully, whatever your role or level.") is a fair paraphrase of the page.
