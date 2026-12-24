# Developer interview reports from Glassdoor and Blind (collected 2026-12-23)

Data: `forums.jsonl` in this folder. 60 reports, 179 question entries, none in the known list. 48 are from 2026, 9 from 2025, 3 from 2024. Country: 28 US, 15 India, 13 unknown, 4 elsewhere. None from the eight big employers. 9 rows come from pages that were read (Blind), 51 from search results only (Glassdoor).

Read these limits first:
- **Glassdoor rows are weaker than the word "snippet" suggests.** The search tool returns links plus a small model's summary, not the raw snippet. The link for a fact was matched by employer and job title, so a few rows may point to a sibling page of the same employer. Check a row against its page before quoting it.
- **Some dates are page or label dates, not review dates:** Capital One full stack, Vanguard, Jack Henry, Kforce, TEKsystems, Synoverge. Treat their month or year as approximate.
- A few Blind dates had no year on the page. Blind omits the year for recent posts, so 2026 is inferred.
- Counts below are reports that mention a point. The sample was found by searching for these topics (decorators, hooks, SQL), so it is biased toward them. It is not a frequency survey.

## Which knowledge questions are asked again and again?

### Takeaway
For Python: decorators (9 reports), generators (6), threads and the GIL (GIL 4, multithreading 7). For JavaScript and React: hooks (5) and closures (4). For backend in general: object-oriented basics (8), SQL (11, joins 5) and async (5).

### Cited Findings
- Millennium asked Python depth, not puzzles: GIL, multithreading against multiprocessing, generators, decorators, async/await — [Glassdoor](https://www.glassdoor.com/Interview/Millennium-Interview-Questions-E850344_P2.htm)
- A Django first round of about 30 questions covered decorators, GIL, N+1, select_related against prefetch_related, atomic transactions, abstract against proxy models — [Glassdoor](https://www.glassdoor.com/Interview/Beinex-Interview-Questions-E4931034.htm)
- Full stack in Python and React: FastAPI authentication with Depends, hook differences, event loop output, SQL joins — [Glassdoor](https://www.glassdoor.com/Interview/UST-Python-Full-Stack-Developer-Interview-Questions-EI_IE155577.0,3_KO4,31.htm)
- React round: useEffect, custom hooks, useLayoutEffect, useContext re-renders, plus closures and Node internals — [Glassdoor](https://www.glassdoor.com/Interview/Zenkoders-Interview-Questions-E8603733.htm)
- Phone round of Java trivia: methods on Runnable, HashMap tree threshold, dictate code and SQL aloud — [Blind](https://www.teamblind.com/post/bizarre-jpmorganchase-interview-experience-84w658a6)

### Inferences
- Ordinary employers ask short definition questions first (what is a decorator, class against object, inner against outer join), then one follow-up about use.

### Gaps
- Mutable default arguments: seen only in older or undated reports (Akuna Capital, Collectly), so no row. Promises got one mention. HTTP methods and status codes (3), Git (1), Docker (0) and testing (2) were rarely named.

## Which rounds did each candidate have?

### Takeaway
Most reports name one or two rounds: a knowledge round (36 rows) or live coding (16). Code review (2), design (3), LLD (3), debugging (3) and take-home (2) are uncommon.

### Cited Findings
- State Farm: HireVue plus a coding challenge, recruiter call, hiring manager — [Glassdoor](https://www.glassdoor.com/Interview/State-Farm-Full-Stack-Developer-Interview-Questions-EI_IE2990.0,10_KO11,31.htm)
- Jack Henry: manager, take-home, Node and TypeScript round on it, team — [Glassdoor](https://www.glassdoor.com/Interview/Jack-Henry-and-Associates-Senior-Software-Developer-Interview-Questions-EI_IE1543.0,25_KO26,51.htm)
- Capital One senior lead: case with code review, design, behavior, coding — [Blind](https://www.teamblind.com/post/capital-one-senior-lead-software-engineer-interview-power-day-experience-ojk3afdm)

### Gaps
- Round lengths and whether AI was allowed are almost never stated.

## Which object-oriented or class design tasks and principles came up?

### Takeaway
Tasks are small and practical: an API client class, a polynomial class, a three-level trie class, model and manager classes, a UML design. Principles asked: the four OOP principles, SOLID (once), class against object. No named design pattern appeared in a recorded question.

### Cited Findings
- Design a client class for various API endpoints — [Glassdoor](https://www.glassdoor.com/Interview/Millennium-Interview-Questions-E850344_P2.htm)
- Build a polynomial class in Python — [Glassdoor](https://www.glassdoor.com/Interview/Freddie-Mac-Software-Engineer-Interview-Questions-EI_IE1585.0,11_KO12,29.htm)
- Four OOP principles, SQL, Agile, Git and a UML question — [Glassdoor](https://www.glassdoor.com/Interview/Fidelity-Investments-LEAP-Program-Software-Engineer-Interview-Questions-EI_IE2786.0,20_KO21,51.htm)
- Hooks, SOLID and a custom middleware — [Glassdoor](https://www.glassdoor.com/Interview/Synechron-Software-Developer-Interview-Questions-EI_IE259545.0,9_KO10,28.htm)

### Gaps
- Parking lot and library design showed up only in undated or older reports, so they have no row.

## How hard was the live coding?

### Takeaway
Mostly easy to medium: valid parentheses (2), two-sum, a linked list problem, merge intervals, a string problem. Practical tasks are common (JWT middleware, FastAPI auth, ORM queries, second highest salary).

### Cited Findings
- JWT middleware, merge intervals, second highest salary, then a Node app with a heavy endpoint — [Glassdoor](https://www.glassdoor.com/Interview/INTEGRTR-Interview-Questions-E3144038.htm)
- Python coding task that extracts and processes dataset fields — [Glassdoor](https://www.glassdoor.com/Interview/Comcast-Software-Engineer-I-Interview-Questions-EI_IE1280.0,7_KO8,27.htm)

## What decided the result?

### Takeaway
Very few reports say. Only 4 rejections and 1 pending result have a stated or suspected cause.

### Cited Findings
- Ran out of time on the third part of the coding task — [Blind](https://www.teamblind.com/post/capital-one-senior-lead-software-engineer-interview-power-day-experience-ojk3afdm)
- Code passed all tests; the writer suspects missed validation and no time for a follow-up — [Blind](https://www.teamblind.com/post/doordash-code-craft-phone-screen-lspvx7o1)
- Positive technical feedback, then told the pool was too competitive — [Blind](https://www.teamblind.com/post/10-years-of-software-engineering-experience-and-apparently-i-still-need-to-know-everything-r2iiv1r8)
- Offered a lower level for limited banking knowledge — [Blind](https://www.teamblind.com/post/jp-morgan-interview-experience-sydney-pfo26khw)

### Gaps
- No interviewer's own account of pass or fail criteria was found.

## Sites that refused
- Reddit: the search tool rejects reddit.com as not accessible to its user agent. No Reddit reports, and no page tried afterwards.
- AmbitionBox: one page (`/profiles/python-developer/interview-questions`) returned 403, so no more pages were opened. Searches gave no dated reports, so no rows.
- Indeed: one company page (`/cmp/Capital-One/interviews`) returned 403. Searches showed mostly generic advice pages, so no rows.
- Glassdoor: not opened, per the rules. Search results only.
- Blind: pages opened normally. Most Blind posts ask about an upcoming interview and report nothing, which is why only 9 rows come from it.
