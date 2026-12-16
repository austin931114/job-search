# Voter 2: Capital One "Strategically Bold"

Checked 2026-12-16.

Claim: Strategically Bold is described as driving breakout innovation and thinking like an entrepreneur, while still respecting the strategic plan.

Source: https://www.capitalonecareers.com/how-we-work (Capital One's own careers site). Fetched today: HTTP 200, footer "(c) 2026 Capital One". The careers home page links to it 4 times and the /culture page twice, so it is current, linked content, not an orphaned old page.

Page text found (raw HTML, section "Living by our values", tab "Excellence", data-custom-category="Excellence"):

- Heading: "Strategically Bold"
- Text: "This is all about driving breakout innovation and thinking like an entrepreneur, while also respecting our strategic plan and direction."

Checks:

- Quote vs claim: the first half is word for word. "while still respecting the strategic plan" is a fair paraphrase of "while also respecting our strategic plan and direction". Dropping "and direction" changes nothing material.
- Contradicting sources: none found. Third-party pages (Hired's Capital One Canada profile, Topworkplaces) also put Strategically Bold under Excellence. They list a longer set of Excellence traits (Best People, Well-Managed, Ownership), which is about how complete the file's list is, not about this description.
- capitalone.com/about pages render with JavaScript, so curl got no values text from them. The careers /culture page lists the two values (Excellence, Do the right thing) without the sub-traits, which fits how-we-work.

Verdict: correct. Not refuted.

Side notes on the same file entry (outside this claim):

- The file's own text for this value says "Breakout ideas"; the page says "breakout innovation". Small wording drift.
- The page puts "Responsible" under the Excellence tab (data-custom-category="Excellence"), but employers-B.json records it as "Do the right thing: Responsible". The Do the right thing tab holds Vulnerable, Teamwork Mindset and Respectful only.
