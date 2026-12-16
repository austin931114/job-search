# Voter 1: CoreSite "Commitment to Excellence"

Checked 2026-12-16.

## Claim

The "Commitment to Excellence" value is about the highest standards, constant innovation, and exceptional customer experiences. This matches the paraphrase in employers-C.json.

## Verdict

Correct. Not refuted.

## Evidence

- Source: https://www.coresite.com/about/careers (CoreSite's own careers page, so a primary source). HTTP 200. Server date Wed, 16 Dec 2026 17:45:33 GMT. Last-Modified Tue, 08 Dec 2026 22:55:40 GMT. Footer reads "© 2026 CoreSite."
- The raw HTML, under the heading "CORESITE VALUES", has the title "COMMITMENT TO EXCELLENCE" and this text, word for word: "We hold ourselves to the highest standards, constantly innovating and delivering exceptional customer experiences."
- The page lists six values in this order: Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, Win as a Team. That matches the six entries in employers-C.json.
- employers-C.json text: "Hold the highest standards, keep innovating, and deliver an exceptional customer experience." All three parts of the source text are there: highest standards, constant innovation, exceptional customer experiences.

## Small wording differences (do not change the verdict)

- The file drops "ourselves to". The source says "hold ourselves to the highest standards" (we demand them of ourselves). The file says "Hold the highest standards". The meaning is nearly the same.
- The source says "customer experiences" (plural). The file says "an exceptional customer experience".
- The page prints the name in capitals. The file uses title case. An image alt text on the page reads "Commitment to excellence icon".

## Side note, outside this claim

The file tags this value with the themes excel, cust and simple. In site/data/behavioral.js, "simple" means "Simplifying a process". The value says "constantly innovating" and does not mention simplifying. The theme list has no innovation tag, so "simple" is the nearest one. This is a tagging choice, not a factual error about the source.

## Contradiction check

- https://www.coresite.com/about and https://www.coresite.com/about/why-coresite do not list the values. They use "Operational Excellence" as a marketing line, which does not conflict with the careers page.
- This run had no web searches left, so no outside sources were searched. Only primary sources can overrule this value, and CoreSite's own pages agree.
