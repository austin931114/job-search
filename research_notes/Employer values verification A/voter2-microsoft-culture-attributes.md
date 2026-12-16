# Voter 2: Microsoft careers culture page, "four cultural attributes" (checked 2026-12-16)

Claim: "Microsoft's official careers culture page lists four cultural attributes: Growth mindset, Customer obsessed, Diverse and inclusive, and One Microsoft."
Cited source: https://careers.microsoft.com/v2/global/en/culture

Checks:
- curl: the cited URL returns HTTP 200 (server date Wed, 16 Dec 2026 17:41 GMT), title "Culture | Microsoft Careers". https://careers.microsoft.com/v2/global/en/life-at-microsoft/culture.html (the page's canonical link, and the "Learn more about Microsoft culture" link on the interview tips page) returns a byte-identical file, Last-Modified Wed, 16 Dec 2026 07:56:19 GMT. So the page is current.
- Server HTML: H1 "Committed to our culture", then H2 "Our cultural attributes" with a tab list of exactly four items, in this order: Growth mindset, Customer obsessed, Diverse and inclusive, One Microsoft. The small-screen dropdown has the same four options. No fifth tab.
- WebFetch of the cited URL also reports four attributes under that heading.

Verdict: correct, not refuted. The names and the count match the page word for word.

Caveats worth knowing (they do not make the claim wrong):
- Right after the tab box, the page has a separate section headed "Making a difference" (an H3 in a different page component, not in the attributes list). Older Microsoft culture material treated this as a fifth culture element, so a list of four is complete only for the "Our cultural attributes" box.
- Content error on the page: the "One Microsoft" tab shows the "Making a difference" text ("We build technology that earns trust and drives impact..."), not a description of One Microsoft. So this page names One Microsoft but does not explain it. The explanation is on the interview tips page (https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html): "Actively seeks collaboration with others and looks for common ground across differences..."
- Wording differs between pages: the culture page says "Customer obsessed"; the interview tips page says "Customer obsession". Both are Microsoft's own pages.
- The interview tips page lists the "key aspects of our culture" it interviews for as Growth mindset, Diverse and inclusive, One Microsoft, Customer obsession, Values (respect, integrity, accountability) and Manager expectations. That fits the four attributes.
- Microsoft's 2026 Annual Report letter (https://www.microsoft.com/investor/reports/ar26/index.html, dated October 14, 2026) talks about growth mindset and new operating frameworks but does not list or replace the attributes.

Limits: the shared web search budget was used up, so no third-party search was run. All evidence is from Microsoft's own pages, fetched directly on 2026-12-16.
