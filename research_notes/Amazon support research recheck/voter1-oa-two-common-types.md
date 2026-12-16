# Adversarial check (voter 1 of 3): "two common types" of online assessment

Checked 2026-12-16.

Claim under review: "Amazon names two common types of online assessment: work style assessments and work sample simulations. The type and number depend on the role, and some must be completed within a set time frame."

Cited source: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## What I fetched

1. The cited atoz.amazon page with curl (HTTP 200). The page renders with JavaScript, so the text was read from the JSON embedded in the HTML. A summarizing fetch of the same page saw only the headings, so do not rely on that kind of fetch for this page.
2. https://www.amazon.jobs/content/en/how-we-hire/assessments and https://www.amazon.jobs/en/landing_pages/assessments both redirect to the atoz.amazon page, so this is Amazon's current careers page for assessments.
3. https://aws.amazon.com/careers/how-we-hire/ (HTTP 200), a second Amazon-owned page.
4. https://atoz.amazon/en-us/faq/assessment (HTTP 200), to look for anything that conflicts.

## Text on the cited page (verbatim)

- "We use online assessments as one way to help us get to know you better, and we design them to measure key characteristics required for success in a role."
- "The type and number of assessments will depend on the role you apply for, and in some cases, must be completed within a certain time frame."
- "The two common types of assessments are work style assessments and work sample simulations."
- Further down: "some assessments must be completed by a particular date. If an assessment deadline is missed, we’re unable to grant extensions. Many assessments are also timed"

## Text on the AWS page (verbatim)

- "The number of assessments will depend on the role you apply for, and in some cases, they must be completed within a certain timeframe. The two common types of assessments are work style assessments and work sample simulations."

## Things that might qualify the claim (none refute it)

- The FAQ also names other assessments: a writing exercise (not timed), a HackerRank coding assessment for SDE roles, the SDE II online assessment (coding, system design, Workstyle Survey) and HireVue video interviews in some EMEA roles. The claim says "common", not "only", so these do not contradict it.
- The page is general. It says nothing about the Support Engineer II assessment in particular and does not mention technical sections. The claim does not say it does.
- "Time frame" on the page can mean a deadline or a time limit. The claim keeps the page's own wording, so it does not overstate either.
- Web search was not available in this run (the shared search limit was used up), so the check rests on direct fetches of Amazon's own pages.

## Verdict

Correct. Both sentences match the cited Amazon page almost word for word, the AWS careers page says the same, and the page was live on 2026-12-16.
