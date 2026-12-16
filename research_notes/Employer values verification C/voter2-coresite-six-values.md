# Voter 2 check: CoreSite's six values on its careers page

Checked 2026-12-16.

Claim: CoreSite's careers page lists six company values: Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, and Win as a Team. Supporting quote: "WIN AS A TEAM: We operate as one, knowing we achieve more together."

Verdict: correct. Not refuted.

- Page: https://www.coresite.com/about/careers (HTTP 200, no redirect). The server's date header was 16 Dec 2026, and the page was last modified 8 Dec 2026 (HubSpot "last-modified" and "x-hs-prerendered" headers). The page also mentions the "2026 Coresite Circle of Excellence Awards Gala", so it is current.
- The section heading is "CORESITE VALUES". Below it, the raw HTML has exactly six value items (six `pwr-services-item` blocks, with no hidden seventh). In page order, the headings are:
  1. COMMITMENT TO EXCELLENCE: "We hold ourselves to the highest standards, constantly innovating and delivering exceptional customer experiences."
  2. BUILD CONNECTIONS: "We form and value inclusive and collaborative relationships rooted in fair treatment and respect."
  3. OWN IT: "We take action to drive impact and are accountable for our results."
  4. DO THE RIGHT THING: "We earn the trust of our customers and our colleagues by leading with integrity and always doing the right thing."
  5. HAVE FUN: "We recognize our success, celebrate together and contribute to a positive work environment."
  6. WIN AS A TEAM: "We operate as one, knowing we achieve more together."
- The supporting quote matches the page word for word. The colon only joins the heading to its sentence.
- The page itself spells every heading in capitals; the claim uses title case. The words and the order are the same, so the difference does not matter.
- A later section, "HOW WE HAVE FUN", says "As part of our 'have fun' value", which agrees with the list.
- The same block opens with "As a subsidiary of American Tower", which supports the file's note that CoreSite is an American Tower subsidiary.
- The file's shortened value texts (employers-C.json) say the same as the page text. "Do the Right Thing" drops the closing words "and always doing the right thing", which does not change the meaning.
- Other primary page: https://www.coresite.com/about (HTTP 200) has no competing values list.
- Not done: no general web search, because this turn's search budget was used up. I did not use a search engine any other way. Only CoreSite's own pages could overrule this claim, and they agree.
