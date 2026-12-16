# Adversarial check (voter 1 of 3): work sample simulations, length and task types

Checked 2026-12-16.

Claim under review: "Work sample simulations are virtual tasks tied to the position and typically take 20 minutes to one hour. Depending on the role, they may ask the candidate to interpret chart data, answer a customer question, choose how to resolve an issue, multitask, or find information across several sources."

Cited source: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## What I fetched

1. The cited atoz.amazon page with curl (HTTP 200). The server sends it gzip-compressed and the text sits in the JSON embedded in the HTML, so a summarizing fetch sees only the headings. I decompressed it and read the JSON text.
2. https://www.amazon.jobs/content/en/how-we-hire/assessments, which redirects to the same atoz.amazon page.
3. https://aws.amazon.com/careers/how-we-hire/ (HTTP 200), a second Amazon-owned page.
4. https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/software-development-engineer-ii (HTTP 200), to look for a conflicting length.
5. https://atoz.amazon/en-us/faq/assessment (HTTP 200). No simulation length on it.

## Text on the cited page (verbatim, under the heading WORK SAMPLE SIMULATIONS)

- "These assessments ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete."
- "They may ask you to make decisions based on our Leadership Principles, complete activities critical to success at Amazon, and demonstrate your problem-solving, prioritization, and interpersonal abilities. Depending on the role you're applying for, the assessment may ask you to interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources."

## Text on the AWS page (verbatim)

- "You'll be asked to complete virtual tasks related to the position you're applying for." ... "For some roles, you may be asked to interpret data from a chart, answer a customer question, choose how to resolve an issue, or find the right information from multiple sources. These typically take 20-60 minutes to complete."
- This page leaves out "multitask", but the cited atoz page includes it.

## Things that might qualify the claim (none refute it)

- The SDE II assessment page gives its System Design work simulation as "Approximately 15 minutes" ("untimed, estimated 15 minutes"). That is below the typical range, but the claim says "typically", not "always".
- The page is generic to all Amazon roles. It does not describe the Support Engineer II simulation in particular, and the claim does not say it does.
- The claim leaves out the sentence about Leadership Principles and problem-solving, prioritization and interpersonal abilities. That is an omission, not an error.
- Web search was not available in this run (the shared search limit was used up), so the check rests on direct fetches of Amazon's own pages. Third-party reports could not overrule Amazon's own description in any case.

## Verdict

Correct. Both sentences are a close paraphrase of the live Amazon page, the AWS careers page gives the same 20 to 60 minute range, and the page was live on 2026-12-16.
