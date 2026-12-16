# Voter 3: Amazon online assessment types (checked 2026-12-16)

Claim: Amazon's official Assessments page names two common online assessment types, work style assessments and work sample simulations. The type and number depend on the role, and some must be done within a set time. WebFetch saw only the accordion headings; the text is in the page's embedded content.

Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments (Amazon's own page). The old URLs amazon.jobs/content/en/how-we-hire/assessments and www.amazon.jobs/content/en/how-we-hire/assessments both answer 301 and point here, so this is the current official page.

What I saw:
- WebFetch: only the headings "Assessments", "Let's prepare for assessments", "Have questions?" and the accordion titles "About assessments", "Tips", "The formalities", "After assessments". This matches the claim's note.
- curl (HTTP 200): the accordion text is in the script block `jobs-cms-next-data` (server-side page data, canonicalUrl is this page, isFallback false). It is not in the visible HTML. Under "About assessments":
  - "The type and number of assessments will depend on the role you apply for, and in some cases, must be completed within a certain time frame."
  - "The two common types of assessments are work style assessments and work sample simulations."
  - The same block opens "We use online assessments as one way to help us get to know you better".
- "The formalities" adds: some assessments "must be completed by a particular date", and "Many assessments are also timed".
- Second Amazon page with the same sentence, in the visible HTML: https://aws.amazon.com/careers/how-we-hire/ ("The two common types of assessments are work style assessments and work sample simulations."). That page says only "The number of assessments will depend on the role". It does not mention type. This is not a conflict.
- No primary source contradicts it. Prep sites list more test types, such as coding tests for engineers. The page says "two common", not "only two", so that fits.

Verdict: correct. Not refuted.

Side note, not part of this claim: line 119 of employers-A.json says "Work Styles Survey (about 10 minutes)" and "Work Simulation (about 20 minutes)". The page says work style assessments "typically take 10 to 20 minutes" and work sample simulations "typically take 20 minutes to one hour". Those times should be checked separately.
