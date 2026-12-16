# Voter 1: Amazon work style assessment (checked 2026-12-16)

Claim: the page says work style assessments are built around Amazon's culture and Leadership Principles and usually take 10 to 20 minutes; candidates pick which of two statements best describes them, for example "I like for things to be clearly structured" or "I look forward to the opportunity to learn new things".

Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments (page title "Assessments"; HTTP 200, server date Wed, 16 Dec 2026). The text sits in the page's embedded content data, inside the "About assessments" section, so a plain WebFetch saw only the section headings; curl plus text extraction shows it.

Why this counts as a primary source:
- The old official URL www.amazon.jobs/content/en/how-we-hire/assessments returns 301 to this page.
- IANA lists the .amazon top-level domain manager as Amazon Registry Services, Inc.

Page text found (verbatim):
- "The two common types of assessments are work style assessments and work sample simulations."
- "These assessments are centered around our peculiar culture and Leadership Principles, and they typically take 10 to 20 minutes to complete."
- "We will ask you to choose the extent to which a statement represents your work style. For instance, we may ask you which of the two statements "I like for things to be clearly structured," or "I look forward to the opportunity to learn new things," best describes you."
- Work sample simulations: "typically take 20 minutes to one hour to complete".

Verdict: correct (not refuted). Both example statements and the 10 to 20 minute range appear on the page word for word.

Small caveat: the page's general description is "choose the extent to which a statement represents your work style". It offers the two-statement choice as one example ("For instance, we may ask you"). So "pick which of two statements" is one format the page describes, not the only one.

Side note for the file entry (employers-A.json, support "Online assessment"): it says "Work Styles Survey (about 10 minutes)" and "Work Simulation (about 20 minutes)". This page gives 10 to 20 minutes for work style assessments and 20 minutes to one hour for work sample simulations. Unless another source backs the shorter times, the file's durations are narrower than this page says.

Web search (2026-12-16): prep sites repeat the 10 to 20 minutes and the example statements from Amazon's page. None of them contradict it.
