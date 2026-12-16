# Voter 2: CoreSite "Commitment to Excellence" value

Checked 2026-12-16. Verdict: correct (claim not refuted).

## Claim checked

The "Commitment to Excellence" value is about the highest standards, constant innovation, and exceptional customer experiences, and this matches the paraphrase in employers-C.json.

## What employers-C.json records

- id: coresite-commitment-to-excellence
- name: Commitment to Excellence
- text: "Hold the highest standards, keep innovating, and deliver an exceptional customer experience."
- src: https://www.coresite.com/about/careers, read 2026-12-16

## Primary source

URL: https://www.coresite.com/about/careers (CoreSite's own careers page, page title "Data Center Jobs - Data Center Careers - CoreSite").

- Fetched with curl: HTTP 200. Response header `date: Wed, 16 Dec 2026 17:46:04 GMT`, `last-modified: Tue, 08 Dec 2026 22:55:40 GMT`. So the page is current.
- Section heading in the raw HTML: `CORESITE VALUES`. The intro line says CoreSite is "a subsidiary of American Tower".
- Value heading in the raw HTML: `COMMITMENT TO EXCELLENCE`. The page shows it in capitals. An image's alt text reads "Commitment to excellence icon", so the title-case name in the file is fine.
- Value text in the raw HTML, word for word: "We hold ourselves to the highest standards, constantly innovating and delivering exceptional customer experiences."
- WebFetch gave the same heading and sentence.

All six values on the page, as extracted from the HTML: Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, Win as a Team. That is the same set and order as the file.

## Comparison

| Source wording | File paraphrase | Match |
| --- | --- | --- |
| hold ourselves to the highest standards | Hold the highest standards | Yes. A small loss of "ourselves to", same meaning |
| constantly innovating | keep innovating | Yes |
| delivering exceptional customer experiences | deliver an exceptional customer experience | Yes. Singular instead of plural only |

## Contradiction check

- CoreSite's About page (https://www.coresite.com/about) and Leadership page (https://www.coresite.com/about/leadership) have no other values list. There, "excellence" appears only as the "Operational Excellence" menu item and in marketing copy.
- The Jobvite careers landing page (https://jobs.jobvite.com/coresite-careers) lists jobs only, with no values.
- Web search was not available (the turn's search limit was used up), so I could not look for third-party sources. That doesn't matter much here: the employer's own live page is the deciding source for what the employer states as its values.

## Caveat

This confirms only what CoreSite says its value is. It says nothing about whether the company acts on it. The theme tags in the file ("excel", "cust", "simple") were not part of this claim and were not checked.
