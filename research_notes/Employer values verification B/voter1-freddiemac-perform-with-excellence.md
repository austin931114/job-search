# Voter 1: Freddie Mac's "We perform with excellence" has two halves?

Checked 2026-12-16.

Claim: The value "We perform with excellence" means approaching challenges thoughtfully and reliably delivering on commitments. Verdict on the employers-B.json entry: correct, though the file's text leaves out the delivery half.

employers-B.json entry `freddiemac-we-perform-with-excellence`: name "We perform with excellence", text "Approach challenges thoughtfully.", src https://careers.freddiemac.com/us/en/values-and-competencies

## Source 1: Freddie Mac careers site, Values and Competencies page

https://careers.freddiemac.com/us/en/values-and-competencies, fetched today with curl: HTTP 200, 154,213 bytes. The page's structured data says datePublished and dateModified "2026-02-17".

In the raw HTML, the heading "We perform with excellence" sits at character 87,414. The description block that follows it (instance-id F3McyL) reads, word for word:

"We thoughtfully approach challenges. And we reliably deliver on our commitments."

The next heading, "We are welcoming", starts at character 91,899, so this text belongs to "We perform with excellence" and not to a neighbouring value. A text-only fetch (WebFetch) gave the same two sentences under the same heading.

## Source 2: The Freddie Mac Code of Conduct (PDF)

https://www.freddiemac.com/governance/pdf/code_of_conduct.pdf, linked from https://www.freddiemac.com/governance/code-conduct. Cover: "Effective Date: January 1, 2026". Page 2, headed "FREDDIE MAC'S VALUES", reads:

"We perform with excellence. We thoughtfully approach challenges, and We reliably deliver on our commitments."

This is a second primary source, separate from the careers site, with the same wording (only the joining word differs: "And" on the web page, ", and" in the PDF).

## Checks

- Quote vs claim: the supporting quote is word for word the full description under "We perform with excellence" on the cited page. The claim's plain-English restatement ("approaching challenges thoughtfully and reliably delivering on commitments") keeps both halves and adds nothing.
- Name: "We perform with excellence" matches both sources exactly.
- File text vs source: the file says only "Approach challenges thoughtfully." That is a fair rendering of the first sentence, but it drops the second sentence, "And we reliably deliver on our commitments." So the claim's verdict holds: nothing in the entry is wrong, but it is half the value. The missing half matters for interview prep, since it pairs with the "Deliver Results" competency on the same page ("I will be accountable, distinguishing between results and effort.").
- Current: the live page (modified 2026-02-17, served today) and the Code effective 2026-01-01 both carry this wording. Nothing suggests it is outdated.
- Web search could not be run (the shared search limit for this turn was used up), so third-party pages were not checked. They could not overrule two primary sources anyway.
- Marketing concern: the claim is only about what Freddie Mac states as its values, so Freddie Mac's own pages are the right evidence.

## Verdict

Correct. Not refuted. The entry's name and source are right. Suggested fix to the entry's text so it carries both halves: "Approach challenges thoughtfully and reliably deliver on commitments."

Side note, outside this claim: the file's text for "We are welcoming" ("Embrace different perspectives and support each other.") is a loose paraphrase. The source says "We embrace different perspectives and strive for a supportive professional environment. And we engage with respect and positive intent."
