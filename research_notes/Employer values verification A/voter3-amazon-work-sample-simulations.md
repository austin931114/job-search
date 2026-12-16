# Voter 3: Amazon work sample simulations (checked 2026-12-16)

Claim: the page says work sample simulations are virtual tasks tied to a specific role and usually take 20 minutes to one hour. They may ask for decisions based on the Leadership Principles, reading a chart, answering a customer question, choosing how to resolve an issue, multitasking, or finding information across several sources.

Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments
- Fetched with curl on 2026-12-16 (HTTP 200, server date Wed 16 Dec 2026, page title "Assessments", canonical link is this same URL). No "last updated" date appears anywhere in the page.
- The page is gzip-encoded, and the text sits in the page's embedded JSON under the accordion item "About assessments". A reader that does not decompress the page, or that only reads the visible HTML, finds none of the text.
- Amazon's old official URLs (https://www.amazon.jobs/content/en/how-we-hire/assessments and the same without www) return 301 to this page, so it is Amazon's current official assessments page.

Page text under the heading WORK SAMPLE SIMULATIONS:
- "These assessments ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete."
- "They may ask you to make decisions based on our Leadership Principles, complete activities critical to success at Amazon, and demonstrate your problem-solving, prioritization, and interpersonal abilities."
- "Depending on the role you're applying for, the assessment may ask you to interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources."

Point by point:
- "virtual tasks tied to a specific role": matches "virtual tasks related to a specific position".
- "usually take 20 minutes to one hour": matches "typically take 20 minutes to one hour".
- Decisions based on the Leadership Principles: matches.
- Chart, customer question, resolving an issue, multitasking, information from several sources: all five are on the page. "Reading a chart" shortens "interpret data from a chart".

Cross-check (second Amazon primary page): https://aws.amazon.com/careers/how-we-hire/ says "For some roles, you may be asked to interpret data from a chart, answer a customer question, choose how to resolve an issue, or find the right information from multiple sources. These typically take 20-60 minutes to complete." Same range, same tasks except multitasking. No conflict.
The main page https://atoz.amazon/en-us/jobs/hiring-process gives no time figures, so it does not conflict either.

Web search could not be run (this turn's shared search budget was used up). No contradicting source was found among the primary pages fetched directly.

Verdict: correct. Not refuted.
Small nuance: the page puts the chart, customer question and similar tasks under "Depending on the role you're applying for". The claim folds them into one sentence with the Leadership Principles decisions but keeps "may", so this is a light paraphrase, not an overreach.

Note for the file: the support "Online assessment" entry in employers-A.json says the Work Simulation takes "about 20 minutes" and the Work Styles Survey "about 10 minutes". Amazon's page gives ranges (20 minutes to one hour, and 10 to 20 minutes), so those figures are the low ends of Amazon's ranges, not what Amazon states.
