# Card template (employer interview cards, 2026-12-23)

One card per employer and role, saved as `career-data/interview-prep/{company-slug}-{role-slug}.md`
(the path `career-ops/modes/interview-prep.md` uses). The header lines follow that mode's Output section.
The card is studied in about 15 minutes: More important parts first, short lines, no padding.

House rules: plain English, no em dashes or en dashes (use a hyphen, a comma or "to"). Every fact has a source
number and an "as of" date. A claim that rests only on candidate reports carries `[candidate reports only]`.
A question or step guessed from the posting carries `[inferred from JD]`. Do not copy online test problems,
and do not link posts or repos that hold other candidates' take-home submissions. Keep recruiter and
interviewer names, emails and personal details of the owner (address, citizenship, pay answers) out of the card.

```markdown
# Interview Intel: {Company}, {Role}

**URL:** {posting URL from the tracker}
**Legitimacy:** {tier from the evaluation report's Block G, or "unknown"}
**Report:** [{NNN}](../reports/{report file}.md)
**Tracker:** row {#}, score {x.x}/5, status {status}, applied {date}
**Researched:** 2026-12-23
**Sources:** {N} Glassdoor, {N} Blind, {N} Reddit, {N} LeetCode Discuss, {N} other candidate posts, {N} employer pages, {N} news
**Audiences covered:** {recruiter-screen, hiring-manager, peer-tech, panel-mixed}
**How sure:** {High / Medium / Low}, one line on why (for example "no candidate reports for this role; steps come from the posting")

## Read this first (More important)
Three to five lines: what the process will most likely be, the one thing to prepare above all, and the biggest risk.

## 1. Steps in order (More important)
| # | Step | What happens | Length | Platform or format | Source, as of |
|---|------|--------------|--------|--------------------|---------------|
Typical number of rounds: {n}. Time from application to offer: {range} ({source}, as of {date}).

## 2. What each round tests (More important)
### {Round name}
- Tests: ...
- Reported or likely questions: paraphrased, each with a source number or `[inferred from JD]`
- Prepare: site links (see section 6) and one line of advice

## 3. Values and the behavioral round (More important)
- Stated values: names as the employer writes them, source, as of
- What the behavioral round looks for: ...
- Stories to bring: two or three story titles from `career-data/interview-prep/story-bank.md` that fit, or "no story fits: build one about {topic}"

## 4. Company facts (Less important)
- What it sells and to whom: ...
- Customers: ...
- Recent news 2025 to 2026: dated bullets (funding, layoffs, launches, acquisitions, leadership)
- The team this role sits in: ...

## 5. Questions to ask them (More important)
Five numbered questions that only a prepared candidate would ask, each tied to a fact above.

## 6. Study on the site (More important)
- More important: [Subject name](../../site/subject.html?id={id}), ...
- Less important: ...
- Can skip: ...
- Missing on the site: topics this job needs that no subject covers (one line each)

## 7. Risks and how to answer (Less important)
Gaps from the evaluation report, with a one or two line answer for each. Location, travel, hours or pay points to confirm.

## Sources
1. {Title}, {publisher or site}, {URL}, published or updated {date}, read 2026-12-23. {employer page / candidate report / news}
```
