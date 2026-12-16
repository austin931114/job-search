# Voter 2: "two common types of online assessment" (checked 2026-12-16)

Claim: Amazon names two common types of online assessment: work style assessments and work sample simulations. The type and number depend on the role, and some must be completed within a set time frame.

Verdict: correct. Not refuted.

## What the source says (live page, read 2026-12-16)

https://atoz.amazon/en-us/jobs/hiring-process/assessments (HTTP 200; the page renders with JavaScript, so the text was read from the JSON in the gzipped HTML)
- "We use online assessments as one way to help us get to know you better..."
- "The type and number of assessments will depend on the role you apply for, and in some cases, must be completed within a certain time frame."
- "The two common types of assessments are work style assessments and work sample simulations."
- Also: "some assessments must be completed by a particular date. If an assessment deadline is missed, we're unable to grant extensions. Many assessments are also timed"

It is Amazon's own page: www.amazon.jobs/assessments redirects (302, then 301s) through amazon.jobs/content/how-we-hire/assessments to this URL. No content date is shown on the page.

## Second primary source agrees

https://aws.amazon.com/careers/how-we-hire/ (HTTP 200, 2026-12-16)
- "The number of assessments will depend on the role you apply for, and in some cases, they must be completed within a certain timeframe. The two common types of assessments are work style assessments and work sample simulations."
- This page says "number" only, not "type and number". That does not conflict.

## Checked for contradiction

https://atoz.amazon/en-us/faq/assessment also names writing exercises, a HackerRank coding assessment, the SDE II OA (coding, system design, work style survey) and HireVue video interviews. These are other kinds, which the word "common" allows for. They do not contradict the claim. The FAQ links its "Workstyle Assessment page" to the same assessments page.

Limit: the claim is about Amazon in general. Neither page describes the Support Engineer II OA itself, so the claim must not be read as "the SE II OA has only these two parts". Web search budget was used up, so no wider search was run; the two Amazon pages were fetched directly.
