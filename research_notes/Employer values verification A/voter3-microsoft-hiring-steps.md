# Voter 3: Microsoft How We Hire, hiring steps

Checked 2026-12-16.

Claim checked: "Microsoft lists its hiring steps in this order: explore open jobs, submit application, application review (which may include a brief screening conversation before interviews), interview, offer, pre-onboard, hired. The page names no separate assessment or decision stage."

Cited source: https://careers.microsoft.com/i/us/en/how-we-hire

Supporting quote: "After your interviews, your recruiter will share the timeline for next steps"

## What the source says

- The cited URL answers with an HTTP 302 redirect to https://careers.microsoft.com/v2/global/en/hiring-tips.html. The page title is "How we hire | Microsoft Careers", and its Last-Modified date is Wed, 16 Dec 2026 07:48:17 GMT. It is an official Microsoft page and it is readable. I read it with curl and again with WebFetch, and both reads agree.
- Under the heading "The recruiting lifecycle at Microsoft", the page lists seven steps in this order: Explore open jobs, Submit application, Application review, Interview, Offer, Pre-onboard, Hired.
- Application review: "In some cases, after reviewing resumes, the team might schedule a brief screening conversation to help decide who to invite for interviews."
- Interview: "After your interviews, your recruiter will share the timeline for next steps." The supporting quote matches word for word.
- Interview also says: "For some roles, you may be asked to:" then "Write code", "Share a creative portfolio" and "Provide work samples in other formats".
- The word "decision" does not appear anywhere on the page.
- The same page has a section called "Candidate Code of Conduct". It says: "Candidates are expected to represent themselves honestly at every stage of the recruitment process, from resumes and applications to assessments, interviews, and pre-onboarding." It also says: "During assessments and interviews, candidates should demonstrate their own skills without outside assistance unless explicitly permitted."

## Verdict

- First sentence: correct and current. The seven steps and their order are right, and so is the optional screening conversation inside application review.
- Second sentence ("The page names no separate assessment or decision stage"): only half right.
  - Right: the seven-step list has no decision step and no assessment step, and the word "decision" never appears.
  - Wrong: the page does name assessments. Its Code of Conduct lists "assessments" as a stage of the recruitment process, separately from interviews, and sets a rule for them (no outside help unless allowed).
- Vote: refuted as worded, medium confidence. The step list is right, and the error is in the second sentence's wording. Read plainly, that sentence would tell the owner Microsoft has no assessments, and the page says otherwise.
- Safer wording: "Microsoft's How We Hire page lists seven steps: explore open jobs, submit application, application review (sometimes with a brief screening conversation), interview, offer, pre-onboard, hired. The list has no separate assessment or decision step. But the page's Candidate Code of Conduct says the process can include assessments, and the interview step says some roles are asked to write code, share a portfolio or provide work samples."

## Not outdated

- A web.archive.org copy from 2026-12-05 has the same seven headings as today's page.
- A copy from April 2025 also has the same seven steps. Its Code of Conduct named "coding assessments, assignments" even more plainly than today's text does. So Microsoft has mentioned assessments on this page for at least a year and a half, without ever giving them a step of their own.

## Related official Microsoft pages, read the same day

- Interview tips (https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html): "some roles may include coding exercises, a portfolio review, or presenting other work samples." Also: "Your recruiter will follow up with you about the outcome of your interviews as soon as a hiring decision is made." It has no list of steps.
- Early in profession hiring tips (https://careers.microsoft.com/v2/global/en/hiring-tips/student-interviewing): "You'll have an initial interview and, if selected, a second final interview." The student track is described differently from the main page.
- Technical interviews (https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing): "You'll be using a third-party coding tool where you can run and compile your code." Coding happens inside the interview. This page names no separate online assessment step.

## Side note on employers-A.json

- The Microsoft "Hiring process" entry and the "What the employer says" entry both cite https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips. That page has no list of steps. It also does not mention 2 to 4 conversations, screening, application review, offer, pre-onboarding or the "outside assistance" rule.
- Those facts are on the How We Hire page (https://careers.microsoft.com/v2/global/en/hiring-tips.html). So the facts are right, but they are unsupported by the cited source. The fix is to add the How We Hire URL.
- STAR(R) with Reflection is on the interview tips page, so that part of the citation is fine.

## Limits

- The web search budget for this run was used up, so I ran no third-party search.
- All evidence comes from Microsoft's own pages, fetched on 2026-12-16. I also used two web.archive.org copies, only to check that the page has not changed recently.
