# Voter 1: Amazon online assessment types (checked 2026-12-16)

Claim: Amazon's official Assessments page names two common online assessment types, work style assessments and work sample simulations. The type and number depend on the role, and some must be done within a set time. WebFetch saw only the accordion headings.

Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments. This is on Amazon's own .amazon domain, and the page data comes from Amazon's jobs CMS (its og:url is on cms-renderer.services.amazon.jobs). These old URLs all end at this page after redirects: www.amazon.jobs/assessments, amazon.jobs/en-gb/landing_pages/assessments, www.amazon.jobs/en/landing_pages/assessments, www.amazon.jobs/content/en/how-we-hire/assessments.

What I saw:
- WebFetch: no assessment types at all, only the accordion titles About assessments, Tips, The formalities and After assessments. This matches the claim's note.
- curl with decompression (HTTP 200; the raw reply is gzip, so a plain curl looks empty): the accordion text sits in the server-side page data block (jobs-cms-next-data, isFallback false), so it is live page content.
  - The About assessments block opens by saying Amazon uses online assessments.
  - The next paragraph says the type and number of assessments depend on the role, and that in some cases they must be finished within a certain time frame.
  - Next sentence: "The two common types of assessments are work style assessments and work sample simulations."
- The formalities block adds that some assessments must be finished by a set date with no extensions, and that many are timed. So "within a set time" holds whether it means a deadline or a time limit.
- A second Amazon page has the same sentence in its plain HTML: https://aws.amazon.com/careers/how-we-hire/ (checked with curl). It says only the number of assessments depends on the role and does not mention type. That is not a conflict.
- Web search: no primary source disputes it. Prep sites add role-specific tests, such as coding tests for engineers. The page says two common types, not the only two, and the claim keeps the word common.

Verdict: correct. Not refuted. Confidence high.
