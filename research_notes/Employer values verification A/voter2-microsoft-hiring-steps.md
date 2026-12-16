# Voter 2: Microsoft hiring steps (How we hire page)

Claim: Microsoft lists its hiring steps in this order: explore open jobs, submit application, application review (which may include a brief screening conversation before interviews), interview, offer, pre-onboard, hired. The page names no separate assessment or decision stage.

Source: https://careers.microsoft.com/i/us/en/how-we-hire (checked 2026-12-16, server date 17:40 GMT)

Checks:
- The cited URL returns HTTP 302 to https://careers.microsoft.com/v2/global/en/hiring-tips.html. That page's title is "How we hire | Microsoft Careers" and its Last-Modified header is 16 Dec 2026 07:48 GMT. The text is in the server HTML, so curl and WebFetch both read all of it.
- The accordion list labelled "The recruiting lifecycle at Microsoft" has seven items in this order: Explore open jobs, Submit application, Application review, Interview, Offer, Pre-onboard, Hired. This matches the claim.
- Application review says: "In some cases, after reviewing resumes, the team might schedule a brief screening conversation to help decide who to invite for interviews." This matches.
- The supporting quote is word for word in the Interview item: "After your interviews, your recruiter will share the timeline for next steps."
- No item in the list is called assessment, test or decision.
- Caveat: the same page's Candidate Code of Conduct uses "assessments" for part of the process: "at every stage of the recruitment process, from resumes and applications to assessments, interviews, and pre-onboarding", and "During assessments and interviews, candidates should demonstrate their own skills without outside assistance unless explicitly permitted." The Interview item also says some roles may be asked to write code, share a creative portfolio or provide work samples. So "no separate assessment stage" is true of the step list, not of every word on the page.
- Currency: Wayback captures of hiring-tips.html from 2026-09-07 and 2026-12-05 have the same headings and the same key sentences, so the page has not changed in at least three months.
- Another Microsoft page: the Interview tips page (https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html) mentions "the hiring decision" and "Throughout the assessment process", but as after-interview advice, not as a listed stage. It does not contradict the claim.
- Web search: not run, because the shared search budget was used up.

Verdict: correct (not refuted). Suggested wording for the second sentence: "The step list has no separate assessment or decision step, though the page's Candidate Code of Conduct mentions assessments, and some roles may ask for code, a portfolio or work samples."

Side note, outside this claim: employers-A.json cites the Interview tips page for the Microsoft stage list, the "2 to 4 conversations" line and the "own skills" rule. Those sentences are on the How we hire page (hiring-tips.html). The Interview tips page has none of them.
