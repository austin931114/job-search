# Voter 2 check: Freddie Mac students page (2026-12-16)

Claim: the students page does not list recruitment stages itself; it links to a step-by-step guide whose URL could not be read; so the page cannot confirm any Freddie Mac interview stage.

Source: https://careers.freddiemac.com/us/en/students (fetched 2026-12-16)

- Page text has the heading "Navigating Our Early Career Recruitment Process" and says the "step-by-step breakdown ... outlines the recruitment process", with a LEARN MORE button. No steps, assessments or interviews are listed on the page itself. Supported.
- Correction: the raw HTML of the page does contain the guide link on that button, as ph-href and data-ph-href attributes:
  - https://careers.freddiemac.com/us/en/blogarticle/meet-freddie-mac%E2%80%99s-university-program-our-recruitment-process-and-timeline
  - https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-mac%E2%80%99s-university-recruitment-process-and-timeline
  So the URL can be read from the page source, though a text-only reader does not show it.
- Both guide URLs return HTTP 200, but their article text is loaded by script: neither the static HTML nor a WebFetch reader showed any steps, interviews or assessments. The guide content is unreadable with these tools.
- Web search budget was used up, so no further search was possible.

Verdict: substantially correct (the page itself confirms no specific stage). Wording fix: the guide URL is in the page source (see above); its content is what could not be read.
