# Voter 2: Amazon work sample simulations (checked 2026-12-16)

Claim: the page says work sample simulations are virtual tasks tied to a specific role and usually take 20 minutes to one hour. They may ask for decisions based on the Leadership Principles, reading a chart, answering a customer question, choosing how to resolve an issue, multitasking, or finding information across several sources.

Source fetched with curl: https://atoz.amazon/en-us/jobs/hiring-process/assessments (HTTP 200, canonical URL, title "Assessments"). The text sits in the page's embedded JSON, so a plain page-to-text reader shows only headings. The old URL amazon.jobs/content/en/how-we-hire/assessments 301-redirects here.

Page text under the heading WORK SAMPLE SIMULATIONS:
- "These assessments ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete."
- "They may ask you to make decisions based on our Leadership Principles, complete activities critical to success at Amazon, and demonstrate your problem-solving, prioritization, and interpersonal abilities."
- "Depending on the role you're applying for, the assessment may ask you to interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources."

Same page: work style assessments "typically take 10 to 20 minutes to complete".

Cross-check: https://aws.amazon.com/careers/how-we-hire/ gives the same task examples (without "multitask") and says "These typically take 20-60 minutes to complete." No conflict.

Verdict: correct. Not refuted. Small nuance: the page ties the chart, customer question and similar tasks to "the role you're applying for"; the claim keeps this as "may".

Side note for the file: the support "Online assessment" entry in employers-A.json says the Work Simulation takes "about 20 minutes" and the Work Styles Survey "about 10 minutes". The page gives ranges (20 minutes to one hour; 10 to 20 minutes), so those figures read as the low end of Amazon's ranges, not Amazon's stated length.
