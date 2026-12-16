# Voter 3: AWS "How we hire", work sample simulation 20 to 60 minutes, and the timeframe sentence

Checked 2026-12-16.

Claim under review:

> The online assessment includes a work sample simulation of virtual, role-related tasks that typically takes 20-60 minutes. Some assessments must be completed within a set timeframe, depending on the role.

Cited source: https://aws.amazon.com/careers/how-we-hire/ (supporting quote: "typically take 20-60 minutes to complete")

Verdict: correct, with one wording caveat. Not refuted.

## What I fetched (all direct, all HTTP 200 on 2026-12-16)

1. The cited AWS page, with curl. Response header last-modified 15 Dec 2026; og:updated_time 2026-12-14. The page still carries the pandemic sentence about virtual interviews, so parts of it are old, but the assessment section matches Amazon's current page (item 2).
2. https://www.amazon.jobs/assessments, which redirects to https://atoz.amazon/en-us/jobs/hiring-process/assessments (Amazon's current assessments page). Text read from the JSON embedded in the HTML.
3. Amazon's role-specific online assessment pages linked from https://atoz.amazon/en-us/jobs/hiring-process: SDE II, university SDE, university Applied Science, university Field Manager. None is for a support role.

Web search was not available in this run (the shared search budget was used up). The check rests on direct reads of Amazon's own pages, which are the only sources that could overrule this claim.

## Text on the cited AWS page (verbatim)

- "Depending on the position, you may be asked to take an assessment during the application process or we'll send it after you've applied. The number of assessments will depend on the role you apply for, and in some cases, they must be completed within a certain timeframe. The two common types of assessments are work style assessments and work sample simulations."
- "Work sample simulation You'll be asked to complete virtual tasks related to the position you're applying for. ... For some roles, you may be asked to interpret data from a chart, answer a customer question, choose how to resolve an issue, or find the right information from multiple sources. These typically take 20-60 minutes to complete."

Both sentences of the claim are close paraphrases. The supporting quote is on the page and refers to work sample simulations.

## Amazon's current assessments page agrees (verbatim)

- "The type and number of assessments will depend on the role you apply for, and in some cases, must be completed within a certain time frame."
- Work sample simulations "typically take 20 minutes to one hour to complete."
- "Review instructions carefully, as some assessments must be completed by a particular date. If an assessment deadline is missed, we're unable to grant extensions. Many assessments are also timed, so be sure to set aside an appropriate amount of time."
- "things like timing, deadlines, and assessment types can vary depending on the team."

So the range is current, and "some assessments must be completed within a set timeframe" holds whether it means a deadline date or a time limit.

## Caveats (none refutes the claim)

- "The online assessment includes a work sample simulation" is firmer than the page, which calls work sample simulations one of "two common types" and says the number of assessments depends on the role. Amazon's university Applied Science OA page says that OA "consists of a coding assessment and a work styles assessment", so not every Amazon OA lists a simulation. For Support Engineer II, the repo's site records the owner's invitation as including a Work Simulation of about 20 minutes; I could not see the invitation itself.
- "Typically" matters. Amazon's SDE II page gives its System Design work simulation as "untimed, estimated 15 minutes", below the range. The study site should present 20 to 60 minutes as Amazon's general range, not as the length of the Support Engineer II simulation, which the invitation gives as about 20 minutes.
- In the AWS sentence, "depend on the role" attaches to the number of assessments and "in some cases" to the timeframe. The claim's "depending on the role" is a small reattachment, supported in substance by the atoz line that timing and deadlines "can vary depending on the team".
