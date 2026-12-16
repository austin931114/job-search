# Voter 1: Microsoft culture page, growth mindset and "respect is foundational" (checked 2026-12-16)

Claim: the page describes the Growth mindset attribute as seeing potential as something to nurture rather than something fixed, and says respect is foundational.
Cited source: https://careers.microsoft.com/v2/global/en/culture
Supporting quote given: "we see potential as something to be nurtured, not pre-determined."

How it was checked: fetched with curl (HTTP 200, no redirect, server date Wed, 16 Dec 2026 17:42:20 GMT, title "Culture | Microsoft Careers") and read in the raw HTML. The canonical address, https://careers.microsoft.com/v2/global/en/life-at-microsoft/culture.html, returned the same bytes. WebFetch of the cited URL agreed.

What the page says:
- A section headed "Our cultural attributes" has four tabs, in this order: Growth mindset, Customer obsessed, Diverse and inclusive, One Microsoft.
- The first panel, under Growth mindset, says: "Our culture is rooted in a growth mindset, which means we see potential as something to be nurtured, not pre-determined." The supporting quote matches word for word.
- "respect is foundational" is also on the page, but in the third panel, under Diverse and inclusive, not under Growth mindset. That sentence starts "Our culture is rooted in a growth mindset" and ends "where curiosity is encouraged; learning never stops, and respect is foundational." Microsoft joins the two parts with a dash.
- So the supporting quote backs only the first half of the claim. The second half is on the same page, in another tab.

Verdict: correct. Not refuted. High confidence.
- First half: exact match. Reading "pre-determined" as "fixed" is a fair paraphrase.
- Second half: the claim says the page says it, and the page does. Anyone using this for the Growth mindset entry should cite the respect sentence as the culture page, Diverse and inclusive tab.
- Nothing contradicts it. Microsoft's About page (https://www.microsoft.com/en-us/about, "Our corporate values") lists Respect as one of its three values, with Integrity and Accountability.

For employers-A.json (Microsoft): the Growth mindset entry cites the interview tips page and talks about "learning potential". The culture page gives Microsoft's own definition of growth mindset, so it is a better source for that entry's text.

Limits: the shared web search budget was used up, so no third-party search for contradicting reports was possible. Only Microsoft's own pages were read, directly.
