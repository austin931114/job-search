# Card template: employer interview cards

The layout of a file in `career-data/interview-prep/`. `tools/card-digest.js` reads it by its headings and copies the parts that the site shows. Where `AGENTS.md` says something else, `AGENTS.md` wins.

Every card uses this layout, in this order, with these tags. One card should take about 15 minutes to study: about 10 minutes for the parts tagged More important, the rest skimmed. Aim for 120 to 220 lines per card.

## Rules for every card

- Plain, literal English. No em dashes and no en dashes. Write ranges with "to" ("3 to 5 weeks", "$80,000 to $100,000"). In the title, separate company and role with a comma.
- Tag every section, and any item inside that differs from its section, with exactly one of: More important, Less important, Can skip. No day-by-day plans.
- Every fact gets an "as of" date and a source number, like "(as of 2026-11; [4])". Use the date the source gives; for a fact about the present state, use the date you read it ("as of 2026-12-23").
- A claim that rests only on candidate reports (Glassdoor, Blind, Reddit, LeetCode Discuss, Indeed, YouTube, personal blogs) ends with "[candidate reports only]", with the count when you have it: "[candidate reports only, 3 of 5]".
- A point you infer from the job posting, with no source, ends with "[inferred from JD]". Never present an inferred question as a reported one.
- Prefer 2025 and 2026 sources. Use an older source only for a fact that has not changed, and say so: "[2023 source, fact unchanged]".
- Never include leaked or confidential test questions. Describe an online test by platform, length, number and kind of tasks, and topic, never by the wording of a question. Never link to a repo or post that holds another candidate's take-home submission.
- Keep out recruiter names, recruiter emails, scheduling links and the owner's personal details. Do not repeat the salary the owner gave on a form: write "give the same number you gave on the form (see the tracker note)".
- Never invent a rating, a count or a statistic. If Glassdoor or another site blocks reading, count only the reports you actually read, and say how you read them ("read as search summaries").
- Quote at most one short phrase (under 15 words) from any one source; summarize the rest in your own words.
- The repository is public. Write nothing that is not the owner's to publish.

Added 2026-12-23 by the owner:

- A lack of reports is not evidence that a topic is not tested. (An earlier study in this repository made that mistake.) Tag a topic or round Can skip only when there is evidence that the round does not test it, such as the employer saying so, or several detailed reports for this role that describe the round and never touch the topic. When the evidence is thin either way, tag by the job description: More important if the posting names the topic, otherwise Less important, and write "no reports either way".
- Search for the questions candidates actually report, not only topic names, and record how deep the follow-up questions went. Paraphrase each reported question, cite it, and flag it [candidate reports only] where that applies. For an online test, give topics and depth only, never the wording of a question.
- Include Mandarin sources: 1point3acres (一亩三分地) and other Chinese-language interview posts (Zhihu, Xiaohongshu), searched with the employer's name, the role, and terms such as 面经, 店面, VO and OA. Read only what is visible without signing in. Also look for the employer's own interview prep pages (candidate guides, "how we hire" pages, interview tips PDFs).

## Layout

```markdown
# Interview Intel: {Company}, {Role}

**URL:** {job posting URL, from the tracker row}
**Legitimacy:** {tier from the evaluation report's Block G, or "unknown"}
**Report:** [{NNN}](../reports/{report file name})
**Tracker:** #{N}, score {X.X}/5, status {Applied} (as of {date})
**Researched:** {date}
**Sources:** {N} Glassdoor reviews, {N} Blind posts, {N} Reddit threads, {N} LeetCode Discuss posts, {N} 1point3acres or other Mandarin posts, {N} other candidate reports, {N} employer pages, {N} news and other ({N} candidate reports in all, {N} of them from 2025 or 2026)
**Audiences covered:** {recruiter-screen, hiring-manager, peer-tech, panel-mixed}
**Evidence strength:** {Strong, Medium or Weak}: {one sentence, for example "the employer publishes its steps; 6 candidate reports from 2025 and 2026, none for this exact title"}

## The 15-minute version (More important)

4 to 6 bullets: what decides this loop, the one test or case to practice, the biggest gap and an honest answer to it, and the one company fact to use in "why us".

## Interview steps, in order (More important)

Typical: {N} rounds after the application; about {X to Y} weeks from application to offer (as of ...; [n]). Flag it if this rests on candidate reports only.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | ... | ... | ... | [2] employer page; [5] [6] candidate reports |
| 2 | Online test | ... | ... | ... | ... |
| 3 | Technical round(s) | ... | ... | ... | ... |
| 4 | Take-home | ... | ... | ... | ... |
| 5 | Panel or final round | ... | ... | ... | ... |

Write "not reported" for a step that no source mentions, and leave out a step the employer does not use. Do not invent steps. Begin the Evidence cell of a step with "none" when neither a candidate nor a page of the employer names it, also when the posting made you think of it: "none; [inferred from JD]; [1]". My plan then shows the step as "Not reported". If no report covers this exact title, say which nearby roles at the same employer the steps come from.

County governments only: give the public hiring steps in order: the application and its supplemental questions, the minimum qualifications screen, how the eligibility (referral) list is made and how long it lasts, any exam or skills test, the structured panel interview (panel size, the same questions for every candidate, benchmark answers), how answers are scored and ranked, veterans' preference if any, the reference, background and other checks, the conditional offer, and the rule for starting pay.

## What each round tests, and how to prepare (More important)

One sub-heading per round in the table, each with its own tag:

### {Round name} ({tag})
- What they probe (cited).
- Questions reported, paraphrased, cited and flagged; or likely questions marked [inferred from JD].
- Follow-up depth: how far the interviewers pushed after the first answer, from the reports (for example "asked what a shuffle is, then how to fix skew, then how to size partitions"), or "not reported".
- What a strong answer shows, in 1 to 3 bullets, tied to the owner's background where it fits (Python, SQL, data pipelines, ML and LLM applications) and to the gaps in the evaluation report.

## Values and the behavioral round ({tag})

- The employer's stated values, by name (as of ...; [n]).
- What the behavioral round looks for, and its style (STAR, values-based, structured panel) (cited).
- 2 to 4 stories to have ready. Name a story by its heading in career-data/interview-prep/story-bank.md when one fits, for example "[Data Accuracy] Lost rows in the Proptimal extraction pipeline"; otherwise describe the kind of story needed. Add no new personal details.

## Company facts ({tag}; tag the first three bullets More important)

- What it sells, and to whom: customers, size, ownership (as of ...; [n]).
- The team this role sits in, and whom it serves (as of ...; [n]).
- Recent news from 2025 and 2026: funding, layoffs, launches, acquisitions, leadership changes, each with its month and source. Say "none found" if a search found none.
- Competitors or market context, only if it helps a "why us" answer (Less important).

## Five questions to ask (More important)

1. ... Each question shows that the owner read something specific; say in brackets which source or fact it builds on.

## Site topics to study for this job (More important)

Study sheet for the job family: [{family name}](../../site/prepare.html?job={job family id})

In order of importance:
- More important: [{subject name}](../../site/subject.html?id={id}) `{id}`: why this job needs it, in a few words.
- Less important: ...
- Can skip: ...

Missing from the site: each topic this job needs that no subject covers, with a one-line reason; or "none".

## Gaps and how to answer them (Less important)

- Each gap from the evaluation report, with a one- or two-sentence honest answer.

## Sources (Can skip)

1. {Publisher or site}, "{page or article title}", {URL}, {published or updated date if known}, read {date}. {employer page | news | candidate report}
```

## Reference lists

- Subject ids: `site/data/subjects.js`. Use only ids listed there. Group headings are not valid ids. Read a subject's `can` line before you choose it.
- Job family sheets for `prepare.html?job=`: aws-support, it-gov, support, devops, dc-tech, dc-ops, solutions, fde, implementation, gtm, analytics-eng, data-analyst, data-eng, data-sci, ml-eng, ai-eng, swe, bizops, controls, pm, procure, logistics, ie, dc-capacity (from site/data/paths.js).
