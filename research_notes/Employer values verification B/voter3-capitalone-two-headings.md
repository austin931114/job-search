# Voter 3: Capital One value headings (checked 2026-12-16)

Claim: Capital One's careers site groups its values under two headings, "Excellence" and "Do the right thing". It does not list a value called "Succeed Together".

Result: not refuted. The claim is correct and current.

## What I checked

- https://www.capitalonecareers.com/how-we-work, raw HTML fetched with curl (HTTP 200). Heading `Living by <b>our values</b>`, then exactly two tabs: `<a href="#tab1">Excellence</a>` and `<a href="#tab2">Do the right thing</a>`. Each tab holds three cards. The word "succeed" appears 0 times in the page source.
- https://www.capitalonecareers.com/culture (also served at /work-and-culture, /life-at-capital-one and /diversity). It shows the same two values only: "Excellence" ("We strive to raise the bar each day by pushing each other to be better and chasing the questions that matter most.") and "Do the right thing". It also has a section "Together gets us further", which is a culture blurb, not a value.
- Whole careers site: I took every URL in https://www.capitalonecareers.com/sitemap.xml (2,744 URLs, lastmod 2026-12-16) that is not a job, category, location or employment listing. That is 220 pages; 214 returned 200. None contains "succeed together" (or "succeeding together"). The pages that mention "Do the right thing" are only: home, how-we-work, culture, work-and-culture, awards and discover, and none of them lists a third value.
- 28 job postings sampled from the sitemap, plus posting R1007646 (https://www.capitalonecareers.com/job/chicago/sr-business-analyst-global-payment-network/1732/104613599456): no "succeed together", no values list.
- Capital One UK careers home (https://jobs.capitalone.co.uk/) and https://www.capitalone.com/about/: no "succeed together".
- One web search ("Capital One" values "Succeed Together") found no Capital One source with that value. The shared search budget then ran out, so no more searches were made.

## Side notes for the wider check (outside this claim)

- In the how-we-work HTML, the "Responsible" card sits in tab1 with `data-custom-category="Excellence"`. employers-B.json files it as "Do the right thing: Responsible". That does not match the page as published.
- The file's "Vulnerable" text ("admitting what you do not know") is not on the page. The page says "Vulnerability isn't weakness. It's courage. It's strength."
