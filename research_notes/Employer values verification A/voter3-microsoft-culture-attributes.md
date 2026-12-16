# Voter 3: Microsoft culture page, "four cultural attributes" (checked 2026-12-16)

Claim: Microsoft's official careers culture page lists four cultural attributes: Growth mindset, Customer obsessed, Diverse and inclusive, and One Microsoft.
Cited source: https://careers.microsoft.com/v2/global/en/culture

How it was checked: the page was fetched with curl (HTTP 200, no redirect, server date Wed, 16 Dec 2026 17:41:55 GMT, title "Culture | Microsoft Careers") and read in the raw HTML. WebFetch of the same URL gave the same result.

What the page says:
- A section headed "Our cultural attributes" (an h2) holds a tab list with exactly four items, in this order: "Growth mindset", "Customer obsessed", "Diverse and inclusive", "One Microsoft".
- The phone-size dropdown version of the same list has the same four options and no others.
- "Making a difference" is not in that list. It is a separate h3 section further down the page, next to slides on giving and inclusion.
- The page's canonical address is https://careers.microsoft.com/v2/global/en/life-at-microsoft/culture.html. It serves the same content. The old address https://careers.microsoft.com/us/en/culture redirects to the cited URL.

Verdict: correct. Not refuted. High confidence. The source is Microsoft's own careers site, read today, and the four names match word for word.

Caveats worth knowing (they do not change the verdict):
- Microsoft calls these "cultural attributes", not values. Its values are three: respect, integrity and accountability (About page, "Our corporate values").
- The interview tips page (https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html) uses a different list for interviews: "For our interview process, we focus on these key aspects of our culture:" Growth mindset, Diverse and inclusive, One Microsoft, Customer obsession, Values, Manager expectations. Note "Customer obsession" there versus "Customer obsessed" on the culture page.
- A content slip on Microsoft's side: on the culture page, the text under the "One Microsoft" tab is about making a difference ("We build technology that earns trust and drives impact"), the same text as the later "Making a difference" section. So the culture page has no real description of One Microsoft. For a definition of One Microsoft, use the interview tips page.

For employers-A.json (Microsoft): the values list has "Customer obsession" and "One Microsoft" (matching interview tips) but has no "Diverse and inclusive" entry, which both Microsoft pages list.

Limits: the shared web search budget was used up, so no third-party search for contradicting reports was possible. Only Microsoft's own pages were read, directly.
