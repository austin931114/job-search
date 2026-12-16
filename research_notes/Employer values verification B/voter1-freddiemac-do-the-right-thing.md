# Voter 1: Freddie Mac's "We do the right thing" means integrity plus responsibility?

Checked 2026-12-16.

Claim: the value "We do the right thing" means leading with integrity and also taking responsibility for actions. Verdict given: correct, though the employers-B.json text ("Lead with integrity.") leaves out the responsibility half.

employers-B.json entry `freddiemac-we-do-the-right-thing`: name "We do the right thing", text "Lead with integrity.", src https://careers.freddiemac.com/us/en/values-and-competencies

## Source 1: Freddie Mac careers site, Values and Competencies page

https://careers.freddiemac.com/us/en/values-and-competencies, fetched today with curl: HTTP 200, 154,213 bytes. The page's own structured data says `"datePublished": "2026-02-17","dateModified": "2026-02-17"`, so this is a 2026 revision.

From the raw HTML, under the heading "What We Value": the heading "We do the right thing" (character 82,926), then the text (character 83,845):

"We lead the company and our industry with integrity. And we take responsibility for our actions."

This is word for word the supporting quote. A text-only fetch (WebFetch) returned the same two sentences.

## Source 2: The Freddie Mac Code of Conduct (PDF)

https://www.freddiemac.com/governance/pdf/code_of_conduct.pdf: HTTP 200, 8,749,659 bytes, 38 pages, "Effective Date: January 1, 2026", PDF created 2026-01-02. The page headed "FREDDIE MAC'S VALUES" (extracted with pdftotext) reads:

"We do the right thing. We lead the company and our industry with integrity, and We take responsibility for our actions."

Same two parts, joined by "and" instead of a new sentence. This is a second primary source, separate from the careers site, and dated this year.

## Checks

- Quote vs claim: the claim's summary ("leading with integrity and also taking responsibility for actions") matches both sentences. It drops the scope "the company and our industry", which changes nothing material.
- File text: "Lead with integrity." is a shortened form of the first sentence only. It is not false, so "wrong" does not fit. It is incomplete: it drops "the company and our industry" and the whole second sentence about taking responsibility. The claim flags exactly this.
- Pattern: the file does the same for the other three Freddie Mac values. Each keeps only the first sentence (for example "Approach challenges thoughtfully." drops "And we reliably deliver on our commitments.").
- Current: the live page (modified 2026-02-17) and the Code (effective 2026-01-01) both carry this wording.
- Other Freddie Mac pages: www.freddiemac.com/about gives the mission but no values. The careers home page and the recruitment-process article (https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process) only refer to "company values and competencies" and give no different wording. Nothing conflicts.
- Web search could not be run (the shared search limit for this turn was used up), so third-party pages were not checked. They could not overrule two primary sources anyway.
- Marketing concern: the claim is only about what Freddie Mac states as its values, not whether it lives by them, so the employer's own pages are the right evidence.

## Verdict

Correct. Not refuted. The name and the integrity half are right; the file text is incomplete. If the file is updated later, a fuller text would be: "Lead the company and the industry with integrity, and take responsibility for your actions." The responsibility half is the part most likely to come up in behavioral questions about owning a mistake.
