# Voter 2: ePlus "Customer First. Services Led. Results Driven." (about note)

Checked 2026-12-16 (17:45 UTC).

Claim under review: the ePlus "about" note in employers-C.json says "The company page adds \"Customer First. Services Led. Results Driven.\"" That phrase is a section heading on the Who We Are page, and the page's body text calls ePlus customer-first, services-led and results-driven. So the note is correct, but it cites only the Greenhouse posting.

Verdict: not refuted. The note's sentence is correct, and it is right that the citation is missing. One small correction: on the Who We Are page the phrase is the heading of a carousel slide, not a section heading. It is a section heading (h2) on the home page.

Evidence (primary sources only):

- employers-C.json, ePlus "about" entry: the text includes the sentence above, and `src` lists only https://job-boards.greenhouse.io/eplusinc/jobs/4375334009.
- https://www.eplus.com/who-we-are (HTTP 200): the first paragraph, under "OUR MISSION" and the h1 "Turning Tech Challenges Into Opportunity", says "ePlus is a customer-first, services-led, and results-driven industry leader offering transformative technology solutions and services to provide the best customer outcomes."
- The same page has the exact words "Customer First. Services Led. Results Driven." as the heading of the second slide in a carousel that changes slides by itself every 3.5 seconds. Under it: "ePlus has proven success in engineering and deploying the solutions our customers need..." and a "Read our profile" link to the 2025 corporate overview PDF. The site's script (/blocks/carousel/carousel.js) shows this kind of slide heading as an `h4` with class `slide-heading`. The page's h2 section headings are different: "Three Decades of Experience Working for You", "Diverse Expertise and Infinite Talent", "World-Class Service. Customer-Validated.", "Deep Knowledge. Vast Expertise. Customer-Centric Focus." and "Certified Technology Expertise".
- https://www.eplus.com/ (home page, HTTP 200): the exact phrase is a real h2 section heading (`id="customer-first-services-led-results-driven"`) under the label "WHAT WE BELIEVE". So the note is correct whether "the company page" means the home page or Who We Are.
- The Greenhouse posting, the note's only source, does not contain the phrase. This was checked through https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009. Its "Who We Are" part has only "At ePlus, we believe technology is a people business." and the four Corporate Values. https://www.eplus.com/who-we-are/careers does not contain the phrase either.

Suggested fix for the file: add https://www.eplus.com/who-we-are (or https://www.eplus.com/) to this note's `src`.

Web search: the shared search budget was used up, so no third-party cross-check was run. Third-party pages could not overrule ePlus's own site anyway.
