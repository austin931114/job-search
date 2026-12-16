# Voter 1: Microsoft hiring steps (How we hire page)

Checked 2026-12-16.

Claim: Microsoft lists its hiring steps in this order: explore open jobs, submit application, application review (which may include a brief screening conversation before interviews), interview, offer, pre-onboard, hired. The page names no separate assessment or decision stage.

Verdict: correct (not refuted). Confidence high.

## What I read

- The cited address, https://careers.microsoft.com/i/us/en/how-we-hire, returns HTTP 302 to https://careers.microsoft.com/v2/global/en/hiring-tips.html. That page is titled "How we hire | Microsoft Careers"; its canonical link is /global/en/hiring-tips.html. The server's Last-Modified header said 16 Dec 2026 07:48 GMT. A US version (/v2/us/en/hiring-tips.html) returns the 404 page, so this global page is the only version.
- In the raw HTML, the accordion "The recruiting lifecycle at Microsoft" has exactly seven h3 items, in this order: Explore open jobs, Submit application, Application review, Interview, Offer, Pre-onboard, Hired.
- Application review says: "In some cases, after reviewing resumes, the team might schedule a brief screening conversation to help decide who to invite for interviews."
- Interview says: "Most interviews include 2-4 conversations with potential teammates and cross-functional colleagues, each lasting up to an hour." and "After your interviews, your recruiter will share the timeline for next steps." (the supporting quote is verbatim).
- The word "decision" does not appear anywhere on the page.

## Qualifications the owner should know

- Assessments do exist, even though they are not a separate step. The Interview step says that for some roles you may be asked to write code, share a creative portfolio, or provide work samples in other formats.
- The Candidate Code of Conduct block sits outside the step list, and it mentions assessments twice: honesty is expected "from resumes and applications to assessments, interviews, and pre-onboarding", and "During assessments and interviews, candidates should demonstrate their own skills without outside assistance unless explicitly permitted."
- The separate Interview tips page (https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html) mentions "the assessment process" and says the recruiter follows up "as soon as a hiring decision is made". It still lists no separate decision step.
- The cited link redirects, so the stable address to cite is https://careers.microsoft.com/v2/global/en/hiring-tips.html.

## Limits

- The shared web search budget ran out, so I ran no independent search for contradicting sources. The verdict rests on directly reading Microsoft's own pages (raw HTML through curl, and WebFetch). Both gave the same content.
