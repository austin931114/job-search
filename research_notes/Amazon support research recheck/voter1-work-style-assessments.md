# Adversarial check (voter 1 of 3): work style assessments (basis, timing, example item)

Checked 2026-12-16.

Claim under review: "Work style assessments are built around Amazon's culture and Leadership Principles and typically take 10 to 20 minutes. They ask which of two statements best describes the candidate, for example 'I like for things to be clearly structured' or 'I look forward to the opportunity to learn new things'."

Cited source: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## What I fetched

1. The cited atoz.amazon page with curl (HTTP 200 on 2026-12-16). The page renders with JavaScript, so the text was read from the JSON embedded in the HTML. A summarizing fetch of the same page saw only the headings.
2. https://www.amazon.jobs/content/en/how-we-hire/assessments. A normal GET ends on the atoz.amazon page above (same file size), so that page is Amazon's current careers page for assessments.
3. https://aws.amazon.com/careers/how-we-hire/ (HTTP 200), a second Amazon-owned page.
4. https://atoz.amazon/en-us/faq/assessment (HTTP 200).
5. Two role pages, to test the timing: https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/software-development-engineer-ii and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii

## Text on the cited page (verbatim)

"WORK STYLE ASSESSMENTS These assessments are centered around our peculiar culture and Leadership Principles, and they typically take 10 to 20 minutes to complete. We will ask you to choose the extent to which a statement represents your work style. For instance, we may ask you which of the two statements “I like for things to be clearly structured,” or “I look forward to the opportunity to learn new things,” best describes you."

## Text on the AWS page (verbatim)

"Work style assessment These questions are centered around Amazon’s peculiar culture and Leadership Principles. For example, we may ask you to choose which statement represents your work style: "I like for things to be clearly structured,” or “I look forward to the opportunity to learn new things." These assessments typically take 10-20 minutes to complete."

## Text in the FAQ (verbatim)

"The Workstyle Assessment is an Amazon-custom assessment derived from our Leadership Principles."

## Things that qualify the claim (none refute it)

- Item format. Amazon's general description is "choose the extent to which a statement represents your work style", and it gives the two-statement item only as an example ("For instance, we may ask you"). The claim's second sentence drops "may" and the "extent" wording, so it reads as if every item is a pick between two statements. Answers may be graded by how far a statement fits. research/02 line 38 already covers both forms, and research/04 line 29 keeps "may ask".
- Timing varies by role. The SDE II online assessment page lists "Work Styles (untimed, estimated 10 minutes)", and the SDE II interview prep page says "an 8-minute multiple choice Work Style Survey". "Typically" covers this. Amazon publishes no timing for the Support Engineer II survey.
- Web search was not available in this run (the shared search limit was used up), so this check rests on direct fetches of Amazon's own pages. Candidate reports were not checked.

## Verdict

Correct. The basis, the 10 to 20 minute timing and the two example statements match the cited page almost word for word, the AWS careers page says the same, and the page was live on 2026-12-16. Small wording fix if the site uses this claim: say Amazon "may ask" which of two statements fits you better, and that some items may ask how far a statement fits you.
