# Voter 2: Microsoft "2 to 4 conversations" claim (checked 2026-12-16)

Claim: Microsoft says most interviews consist of 2 to 4 conversations, each up to about an hour, with potential teammates and cross-functional colleagues, held by phone, on Microsoft Teams or in person.

Source cited: https://careers.microsoft.com/i/us/en/how-we-hire

Checks:
- curl: the cited URL returns HTTP 302 to https://careers.microsoft.com/v2/global/en/hiring-tips.html (title "How we hire | Microsoft Careers", server date Wed, 16 Dec 2026 17:39 GMT). The text is in the server-rendered HTML, in the "Interview" step of "The recruiting lifecycle at Microsoft".
- Page text, word for word:
  - "Most interviews include 2-4 conversations with potential teammates and cross-functional colleagues, each lasting up to an hour."
  - "Interviews may take place over the phone, on Microsoft Teams, or in person."
  - Lead-in: "If you advance in the process, next steps vary based on the role you're applying for."
- WebFetch of the cited URL returned the same sentences.
- Wording differences, not material: the page says "include" (claim: "consist of"), "up to an hour" is a cap (claim adds "about"), and "may take place".

Other Microsoft pages that qualify it but do not contradict what the hiring page says:
- Same page, "Virtual interviews" link card: "We'll set you up for success throughout our entirely virtual interview process." So the site is not fully consistent about in-person interviews.
- https://careers.microsoft.com/v2/global/en/hiring-tips/virtual-interviewing: "All interviews are held via Microsoft Teams and/or in the case of some technical interviews, via a different 3rd party virtual platform."
- https://careers.microsoft.com/v2/global/en/hiring-tips/student-interviewing (early career): "You'll have an initial interview and, if selected, a second final interview." and "All our interviews are virtual."
- https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing: "given the short 45-minute interview round" (fits "up to an hour").

Source problem in employers-A.json: the Microsoft "What the employer says" and "Hiring process" notes cite only https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips. That page has none of these phrases (0 matches for "conversations", "hour", "phone", "in person", "Structured interviews"). The 2 to 4 conversations line, the stages and "Structured interviews and consistent framework" are all on https://careers.microsoft.com/v2/global/en/hiring-tips.html. Add that URL as the source.

Web search: not run (search budget used up).

Verdict: correct (not refuted). Cite the final URL, not the redirecting one.
