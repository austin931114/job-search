# Adversarial check (voter 3 of 3): work sample simulations, length and task types

Checked 2026-12-16.

Claim under review: "Work sample simulations are virtual tasks tied to the position and typically take 20 minutes to one hour. Depending on the role, they may ask the candidate to interpret chart data, answer a customer question, choose how to resolve an issue, multitask, or find information across several sources."

Cited source: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## What I fetched (all direct, all HTTP 200 on 2026-12-16)

1. The cited atoz.amazon page (curl, gzip). The text sits in the JSON embedded in the HTML.
2. https://www.amazon.jobs/assessments, which redirects to the same atoz.amazon page (same bytes).
3. https://atoz.amazon/en-gb/jobs/hiring-process/assessments, the UK copy. Same wording.
4. https://aws.amazon.com/careers/how-we-hire/, a second Amazon-owned page.
5. https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/software-development-engineer-ii, to look for a conflicting length.
6. https://atoz.amazon/en-us/faq/assessment. No simulation length on it.
7. Amazon's Field Manager Assessment guide PDF (created 2026-03-24), a different role, read with pdftotext: https://cdn.cms.amazon.jobs/8f/38/ad63f702450c9c6d93ab31b63a36/fma-candidate-prep-materials-external.pdf

Web search was not available in this run (the shared search limit was used up). The check rests on direct fetches of Amazon's own pages, which are the only sources that could overrule this claim anyway.

## Text on the cited page (verbatim, under the heading WORK SAMPLE SIMULATIONS)

- "These assessments ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete."
- "Depending on the role you're applying for, the assessment may ask you to interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources."

Both sentences of the claim are a close paraphrase. The supporting quote given with the claim covers only the first sentence, but the page itself carries the second one word for word.

## Second Amazon page (verbatim)

AWS How we hire: "For some roles, you may be asked to interpret data from a chart, answer a customer question, choose how to resolve an issue, or find the right information from multiple sources. These typically take 20-60 minutes to complete." Same range. It leaves out "multitask"; the cited page includes it.

## Things that qualify the claim (none refute it)

- The same cited page warns: "Before starting your assessment, carefully read any information provided, since things like timing, deadlines, and assessment types can vary depending on the team." The claim keeps "typically", so it does not overstate the range.
- Amazon's SDE II page gives its System Design work simulation as "untimed, estimated 15 minutes", below the typical range. A different role, and "typically" allows it.
- The Field Manager guide (different role) has a metrics section with "a 60-minute time limit" and other sections of about 2 to 10 minutes. Again, variation that "typically" allows.
- The page is generic to all Amazon roles. It says nothing about the Support Engineer II simulation in particular, so the site should not present 20 to 60 minutes as the length of the SE II simulation.

## Verdict

Correct. Not refuted. The claim matches the live Amazon page, the UK copy and the amazon.jobs redirect carry the same text, and the AWS careers page gives the same 20 to 60 minute range.
