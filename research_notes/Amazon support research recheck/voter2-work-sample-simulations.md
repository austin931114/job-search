# Adversarial check (voter 2 of 3): work sample simulations, timing and task types

Checked 2026-12-16.

Claim under review: "Work sample simulations are virtual tasks tied to the position and typically take 20 minutes to one hour. Depending on the role, they may ask the candidate to interpret chart data, answer a customer question, choose how to resolve an issue, multitask, or find information across several sources."

Cited source: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## What I fetched

1. The cited page with curl (HTTP 200, gzip). The text sits in the page's embedded JSON, inside the "About assessments" expander. A summarizing fetch (WebFetch) saw only the headings, so it cannot be used to read this page.
2. https://www.amazon.jobs/assessments, https://www.amazon.jobs/content/en/how-we-hire/assessments and https://www.amazon.jobs/en/landing_pages/assessments all end on the cited atoz.amazon page, so it is Amazon's current assessments page.
3. The en-gb copy of the page: same wording.
4. https://aws.amazon.com/careers/how-we-hire/ (HTTP 200), a second Amazon page.
5. https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/software-development-engineer-ii (HTTP 200), to look for exceptions.
6. Web search was not available (the shared search limit was used up), so I could not look for third-party reports.

## Text on the cited page (verbatim)

- "These assessments ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete."
- "They may ask you to make decisions based on our Leadership Principles, complete activities critical to success at Amazon, and demonstrate your problem-solving, prioritization, and interpersonal abilities. Depending on the role you're applying for, the assessment may ask you to interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources."
- Same page, Tips: "things like timing, deadlines, and assessment types can vary depending on the team."

## Other Amazon pages

- AWS How we hire: "You'll be asked to complete virtual tasks related to the position you're applying for. ... For some roles, you may be asked to interpret data from a chart, answer a customer question, choose how to resolve an issue, or find the right information from multiple sources. These typically take 20-60 minutes to complete." Same facts, but it leaves out "multitask".
- SDE II online assessment page: its System Design work simulation is "untimed, estimated 15 minutes". That is below the 20 minute floor, but the cited page says "typically" and says timing varies by team, so it is an exception, not a contradiction.

## Verdict

Correct. Both sentences match the cited page closely, with all five task types, "multitask" included. The supporting quote covers only the first sentence, but the second is on the same page. The page was live on 2026-12-16. Limit: the text is general to all Amazon roles and says nothing specific about the Support Engineer II simulation.
