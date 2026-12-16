# Adversarial check (voter 3 of 3): work style assessment, AWS "How we hire" page

Checked 2026-12-16.

Claim under review: "The online assessment includes a work style assessment, built on Amazon's culture and Leadership Principles, that typically takes 10-20 minutes."

Cited source: https://aws.amazon.com/careers/how-we-hire/ (primary). Supporting quote: "typically take 10-20 minutes to complete".

## What I fetched (curl, 2026-12-16)

1. https://aws.amazon.com/careers/how-we-hire/ : HTTP 200. Response header `last-modified: Tue, 15 Dec 2026 02:22:29 GMT`, so the page is current.
2. https://www.amazon.jobs/assessments : ends on https://atoz.amazon/en-us/jobs/hiring-process/assessments (HTTP 200). Text read from the JSON in the page.
3. https://atoz.amazon/en-us/faq/assessment (HTTP 200).
4. https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/software-development-engineer-ii and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii (HTTP 200), to see how timing varies by role.

Web search was not available in this run (the shared search limit was used up), so no candidate reports or prep sites were checked. This check rests on Amazon's own pages.

## Text on the cited page (verbatim)

"The number of assessments will depend on the role you apply for, and in some cases, they must be completed within a certain timeframe. The two common types of assessments are work style assessments and work sample simulations."

"Work style assessment These questions are centered around Amazon's peculiar culture and Leadership Principles. For example, we may ask you to choose which statement represents your work style: "I like for things to be clearly structured," or "I look forward to the opportunity to learn new things." These assessments typically take 10-20 minutes to complete."

## Other Amazon pages (verbatim)

- atoz assessments page: "These assessments are centered around our peculiar culture and Leadership Principles, and they typically take 10 to 20 minutes to complete." Also: "The type and number of assessments will depend on the role you apply for".
- FAQ: "The Workstyle Assessment is an Amazon-custom assessment derived from our Leadership Principles."
- SDE II OA page: "Your work style Approximately 10 minutes" and "Work Styles (untimed, estimated 10 minutes)".
- SDE II interview prep page: "an 8-minute multiple choice Work Style Survey related to our Leadership Principles".

## Checklist

1. Quote support. The timing and the basis match the page almost word for word ("centered around" versus "built on"). Supported.
2. Contradicting evidence. None found on Amazon's pages. Role pages give shorter estimates for SDE II (about 10 minutes, and 8 minutes on one page), which "typically" covers. The repo records the owner's own invitation as "Work Styles Survey, about 10 minutes" (`site/roles/support.js` line 362, `research/06-repo-overview.md` line 118), which sits at the low end of the range and does not conflict.
3. Source quality. Primary (Amazon's own careers pages, two of them agreeing). Enough for a modest process claim.
4. Outdated. No. Both pages were live on 2026-12-16 with this text.
5. Marketing or speculation. No. It is the employer's own process description.

## Qualifier (does not refute)

"The online assessment includes a work style assessment" is broader than the page. Amazon says work style assessments are one of two "common types" and that the type and number depend on the role. The page does not say that the Support Engineer II assessment includes one. For this role that part rests on the owner's invitation as recorded in the repo, not on the cited page. Safer wording for the site: "Amazon says work style assessments, one of its two common assessment types, are centered on its culture and Leadership Principles and typically take 10 to 20 minutes. Your invitation lists a Work Styles Survey of about 10 minutes."

## Verdict

Not refuted. Correct, with the small wording qualifier above.
