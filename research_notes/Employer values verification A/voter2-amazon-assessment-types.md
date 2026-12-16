# Voter 2: Amazon Assessments page, two common assessment types

Claim: Amazon's official Assessments page names two common online assessment types (work style assessments and work sample simulations); the type and number depend on the role, and some must be done within a set time.

Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments (checked 2026-12-16, server date 17:37 GMT)

Checks:
- Official page: https://www.amazon.jobs/content/en/how-we-hire/assessments returns 301 to this atoz.amazon page, so it is Amazon's own assessments page.
- curl: the text sits in the page's embedded Next.js data (script id jobs-cms-next-data), accordion "Let's prepare for assessments", item "About assessments". The server-rendered HTML has only the accordion headings. The page data is built per request (getServerSideProps), so it is current.
- WebFetch: saw only the headings (About assessments, Tips, The formalities, After assessments), as the claim says.
- Browser: after opening "About assessments", the page shows: "The two common types of assessments are work style assessments and work sample simulations." The paragraph before it says the type and number depend on the role and some must be finished within a certain time frame. The "The formalities" item adds that some have a due date and many are timed.
- Other Amazon page: https://atoz.amazon/en-us/faq/assessment also lists a writing exercise, a HackerRank coding test, the SDE II online assessment and HireVue video interviews. That fits the word "common" and does not contradict the claim.
- Web search: not run (search budget used up).

Verdict: correct (not refuted).
