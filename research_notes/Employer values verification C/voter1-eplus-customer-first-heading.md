# Voter 1: ePlus "Customer First. Services Led. Results Driven."

Checked 2026-12-16 against ePlus's own pages.

Claim under review: the ePlus 'about' note says "The company page adds Customer First. Services Led. Results Driven." The claim says this exact phrase "appears as a section heading on the Who We Are page", that the body text calls ePlus customer-first, services-led and results-driven, and that the note is correct even though it cites only the Greenhouse URL.

Verdict: refuted as written (medium confidence). The note's sentence is true, but the claim describes the evidence wrongly, and the note's only cited source does not carry the phrase.

## What is right

- The note in employers-C.json does say: "The company page adds \"Customer First. Services Led. Results Driven.\"" Its only source is https://job-boards.greenhouse.io/eplusinc/jobs/4375334009.
- https://www.eplus.com/who-we-are (HTTP 200 today) has the body sentence under "OUR MISSION" and the h1 "Turning Tech Challenges Into Opportunity": "ePlus is a customer-first, services-led, and results-driven industry leader". Found in the raw HTML and in the live page.
- The exact phrase "Customer First. Services Led. Results Driven." does appear on the Who We Are page.

## What is wrong

1. It is not a section heading on the Who We Are page.
   - Raw HTML: the phrase sits in a plain div cell of a "carousel" block, slide 2. No h1 to h6 tag.
   - Live page (rendered in a browser): the carousel script turns it into an h4 with class "slide-heading", id "carousel-slide-2-heading", inside a block with classes "block carousel autoplay fading dark". That is slide 2 of 4 in a slideshow that turns by itself every 3.5 seconds (the other slides: "Opportunity Starts Here", "Corporate Social Responsibility", "Sustainability"). The slideshow sits inside the section headed "Diverse Expertise and Infinite Talent".
   - The page's real section headings (h2) are: "Three Decades of Experience Working for You", "Diverse Expertise and Infinite Talent", "World-Class Service. Customer-Validated.", "Deep Knowledge. Vast Expertise. Customer-Centric Focus.", "Certified Technology Expertise".
   - The phrase IS a section heading on the ePlus home page, https://www.eplus.com/ : an h2 with id "customer-first-services-led-results-driven", under the label "WHAT WE BELIEVE". Checked in raw HTML and in the live page.
2. The cited source does not support the sentence.
   - The Greenhouse posting (API https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009?content=true and the job page HTML) has 0 hits for "Customer First", "customer-first", "Services Led", "Results Driven" and "sound guidance". It does have "technology is a people business" and the four "Corporate Values".
   - Under the research question's labels, this sentence is "unsupported by the cited source" (true, but the URL is missing), not plain "correct".

## Corrected finding

The note's sentence is true. The exact phrase is a section heading on https://www.eplus.com/ (h2 under "WHAT WE BELIEVE") and a carousel slide heading on https://www.eplus.com/who-we-are, where the mission text also calls ePlus "customer-first, services-led, and results-driven". The note cites only the Greenhouse posting, which does not contain the phrase, so add the home page or Who We Are URL as the source. The phrase is a marketing tagline, not one of the four "Corporate Values" in the posting.

## Limits

- Web search was not available (the shared search budget was used up). Only ePlus's own pages were checked, and only they could settle this anyway.
- No older copies were checked. Both pages are live today, so the finding is current as of 2026-12-16.
