# Voter 3: CoreSite six values on the careers page

Checked 2026-12-16.

## Claim

CoreSite's careers page lists six company values: Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, and Win as a Team.

## Verdict

Correct. Not refuted.

## What I checked

- Source: https://www.coresite.com/about/careers. Fetched 2026-12-16, HTTP 200. The server's Last-Modified header is 2026-12-08, so the page is current. The page is pre-rendered, so the downloaded HTML shows the same text a visitor sees.
- The values sit under one visible h2 heading, "CORESITE VALUES". The HTML has exactly six value items (icons Icon1 to Icon6), and none of them is marked hidden.
- The six headings, in page order: COMMITMENT TO EXCELLENCE, BUILD CONNECTIONS, OWN IT, DO THE RIGHT THING, HAVE FUN, WIN AS A TEAM. The names and order match the claim.
- The supporting quote matches the page word for word: "We operate as one, knowing we achieve more together."
- There is no second or competing values list on the page. "Win as a team" appears three times in the HTML: once as the heading, once as that item's icon alt text, and once as an avatar image alt text further down. A "How We Have Fun" section refers back to the "have fun" value and is not a separate list.
- The text above the list says CoreSite is a subsidiary of American Tower, which supports the "about" note in employers-C.json.
- The job post (https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI) has no values list. Its culture line, "collaboration, ownership, and operational excellence", matches the "about" note. The About page (https://www.coresite.com/about) has no values list either.
- The six value texts in employers-C.json are faithful paraphrases of the page wording, not quotes. None changes the meaning.

## Limits

The shared web search budget was used up, so I could not search third-party sites for a conflicting list. That does not affect the verdict: only primary sources can overrule, and CoreSite's own pages show no conflict.
