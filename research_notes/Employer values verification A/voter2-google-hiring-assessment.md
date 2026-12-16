# Voter 2: Google Hiring Assessment (How we hire page)

Claim: Before interviews, a candidate may be asked to take the Google Hiring Assessment, which measures workstyle skills. Some roles add a role-related assessment, such as a coding exercise.

Source: https://www.google.com/about/careers/applications/how-we-hire/ (checked 2026-12-16, server date 17:45 GMT)

Checks:
- The cited URL returns HTTP 200. Page title "Our hiring process - Google Careers", lang en-US. The canonical link is the same URL, and the old address https://careers.google.com/how-we-hire/ returns 301 to it.
- WebFetch reported no assessment text, because the page body is delivered inside the page's data block (AF_initDataCallback ds:0) and drawn by script. Reading the raw HTML with curl shows the full step list, so the source is readable.
- The step list, in order: Assessments, Recruiter conversations, Project work, Interviews, then Decision and offer. It sits under an intro that says the process may differ slightly by role or team, typically takes about 6 to 8 weeks, and includes some of the steps below.
- The Assessments paragraph contains the supplied supporting quote word for word: before moving into interviews you may be asked to take the Google Hiring Assessment, designed to measure workstyle skills. Its second sentence covers the claim's second sentence: "You might also be asked to complete additional role-related assessments, like a coding exercise" (followed by "if applicable for the role").
- Wording: "which measures" is a light paraphrase of "designed to measure"; "Some roles add" is a fair reading of "might also" plus "if applicable for the role". Neither changes the meaning.
- Other Google pages: the Interview tips page (https://www.google.com/about/careers/applications/interview-tips/) and the Google Careers Help articles listed at https://support.google.com/googlecareers (including "Manage my application and candidate data") do not mention any assessment, so nothing on Google's own pages contradicts the claim.
- Currency: the text is on the live page today, so it is not outdated.
- Web search: not run, because the shared search budget was used up. No archive or proxy was used in its place.

Verdict: correct (not refuted). Context worth keeping beside it: the page frames every step as possible rather than certain, and a separate "Project work" step (case study, writing or code samples) may also come before interviews for some roles.
