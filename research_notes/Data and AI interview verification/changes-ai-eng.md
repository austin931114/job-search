# Changes for AI engineer and software engineer practice (2026-12-23)

Worker: AI engineer and software engineer practice. Inputs: `coverage-ai-eng.md` (sections 1, 3, 4 and 5) and `facts-data-ai.md`. Sources were opened again where an item depends on them (listed per item). I did not commit; the auto-sync hook of other sessions committed the files as they changed.

"Model answer run" means the code in the item was run: for script exercises, the model with its setup, in a scratch folder, with Python 3.14.2 and with the macOS Python 3.9.6, with the same output on both, and every check of the exercise passing. Quiz items and term cards without code say "no (no code)".

## Items added

### Quiz questions

| File | Id | Topic | Roles and imp | What it asks | Source | Model answer run |
|---|---|---|---|---|---|---|
| site/data/q/evals.js | ev-12 | evals | data-ai more, solutions less | An LLM judge agrees with 100 human labels 90 percent of the time but catches only 10 of the 20 failures: true positive rate 50 percent, true negative rate 100 percent | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/q/evals.js | ev-13 | evals | data-ai more, solutions less | Error analysis first: read about 100 traces and count the kinds of failure before choosing metrics | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/q/evals.js | ev-14 | evals | data-ai more, solutions less | Binary pass or fail per check against a 1 to 5 scale (a move from 3.6 to 3.7 says little) | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/q/evals.js | ev-15 | evals | data-ai more, solutions less | Turn a real failure (a 60-day refund window instead of 30) into a regression case that must keep passing | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/q/evals.js | ev-16 | evals | data-ai more | Position bias: ask the judge in both orders and count a win only when both verdicts agree | https://arxiv.org/abs/2306.05685 | no (no code) |
| site/data/q/evals.js | ev-17 | evals | data-ai less | Verbosity bias and self-enhancement bias, and what to do about each | https://arxiv.org/abs/2306.05685 | no (no code) |
| site/data/q/evals.js | ev-18 | evals, llm | data-ai more | Recall at 5 worked by hand from the ranks of 10 questions (answer 0.8) | https://hamel.dev/blog/posts/evals-faq/ | no (worked by hand and checked) |
| site/data/q/evals.js | ev-19 | evals, llm | data-ai more | Mean reciprocal rank worked by hand from the same ranks (about 0.48); no "MRR" anywhere | https://hamel.dev/blog/posts/evals-faq/ | no (worked by hand and checked) |
| site/data/q/aitools.js | ait-12 | aitools | data-ai more | One model call, a fixed workflow or an agent for three tasks, and why | https://www.anthropic.com/engineering/building-effective-agents | no (no code) |
| site/data/q/aitools.js | ait-13 | aitools | data-ai more, solutions less | Which of four agents has the lethal trifecta (private data, untrusted content, a way out), and how to break it | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | no (no code) |
| site/data/q/aitools.js | ait-14 | aitools | data-ai more, solutions less | Excessive agency: cut four tools (free SQL, a shell, money transfer) to one narrow read tool run with the user's rights | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ | no (no code) |
| site/data/q/aitools.js | ait-15 | aitools | data-ai less | An outside MCP server marks a tool readOnlyHint: true; annotations are hints, so keep the user's approval | https://modelcontextprotocol.io/specification/2026-07-28/schema#toolannotations | no (no code) |
| site/data/q/aitools.js | ait-16 | aitools | data-ai less | Bad input to an MCP tool comes back as a tool result with isError: true, not as a protocol error | https://modelcontextprotocol.io/specification/2026-07-28/server/tools | no (no code) |
| site/data/q/livecoding.js | lc-20 | livecoding, python | data-ai less, solutions less | The heap pattern for the k slowest of n requests: O(n log k) time and O(k) memory. e says puzzles matter more at big tech, for Lumen (its posting asks for data structures and algorithms) and Twilio (HackerRank) | https://docs.python.org/3/library/heapq.html | yes (the exhibit ran, and matched a full sort on 10,000 random requests) |
| site/data/q/livecoding.js | lc-21 | livecoding, python | data-ai less, solutions less | Breadth-first search on a grid: why the first path found is the shortest, and O(R x C). Same note on Lumen and Twilio in e | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec9/ | yes (the exhibit ran: 7 steps on a test grid, -1 when walled off) |

### Term cards

All are `local: true` and have `from` "ai-eng-2026-12-23:<id>". Terms carry no source field; the source is the one their text relies on.

| File | Id | Topic | Roles and imp | What it says | Source | Model answer run |
|---|---|---|---|---|---|---|
| site/data/t/evals.js | error-analysis | evals | data-ai more, solutions less | Read real traces, note what went wrong, count the kinds, then choose what to measure | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/t/evals.js | tpr-tnr | evals | data-ai more, solutions less | True positive rate and true negative rate of a judge that looks for failures | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/t/evals.js | judge-bias | evals | data-ai more | Position, verbosity and self-enhancement bias | https://arxiv.org/abs/2306.05685 | no (no code) |
| site/data/t/evals.js | recall-at-k | evals, llm | data-ai more | Share of right passages in the first k results, averaged over test questions | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/t/evals.js | mean-reciprocal-rank | evals, llm | data-ai more | Average of 1 divided by the rank of the first right passage; aliases only "mean reciprocal rank" (no MRR); vs names Reciprocal Rank Fusion | https://hamel.dev/blog/posts/evals-faq/ | no (no code) |
| site/data/t/evals.js | eval-harness | evals | data-ai more, solutions less | The script that runs the cases, grades them and reports a pass rate per check | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | no (no code) |
| site/data/t/aitools.js | lethal-trifecta | aitools | data-ai more, solutions less | Private data, untrusted content and a way out in one agent | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | no (no code) |
| site/data/t/aitools.js | excessive-agency | aitools | data-ai more, solutions less | OWASP's risk of an agent with more tools, rights or freedom than its task needs | https://genai.owasp.org/llm2026/llm032026-excessive-agency/ | no (no code) |
| site/data/t/aitools.js | tool-annotation | aitools | data-ai less | MCP tool annotations such as readOnlyHint are hints, not guarantees | https://modelcontextprotocol.io/specification/2026-07-28/schema#toolannotations | no (no code) |
| site/data/t/livecoding.js | heap | livecoding, python | data-ai less, solutions less | A heap keeps the smallest item at index 0; the k-largest loop costs about n log k | https://docs.python.org/3/library/heapq.html | no (no code; the loop is the one run for lc-20) |

### Script exercises (new file site/data/scen/code.js)

Type "script", fields and style of `site/data/scen/script.js`. Every exercise that calls an API brings a small local fake in its setup (a function, or a local HTTP server on 127.0.0.1). Nothing is installed or downloaded.

| File | Id | Topic | Roles and imp | What you do | Source | Model answer run |
|---|---|---|---|---|---|---|
| site/data/scen/code.js | dai-code-s01 | evals, livecoding | data-ai more, solutions less | Write an eval harness: 6 cases, 3 code checks, a pass rate per check, the failed case ids, two versions of the assistant compared (v1 3/6, v2 5/6) | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | yes |
| site/data/scen/code.js | dai-code-s02 | livecoding, python | data-ai more, solutions less | Retry a payment call with a timeout, backoff and one idempotency key for all tries, against a fake server that charges once, then times out and answers 503 (1 charge in 3 requests; a new key per try would charge twice) | https://docs.stripe.com/api/idempotent_requests | yes |
| site/data/scen/code.js | dai-code-s03 | livecoding, python | data-ai more, solutions less | 20 async calls to a fake model with at most 5 in flight (asyncio.Semaphore), a timeout per call, failures kept per call | https://docs.python.org/3/library/asyncio-task.html | yes |
| site/data/scen/code.js | dai-code-s04 | livecoding, python | data-ai more, solutions less | Page through a fake list API (237 customers, has_more and starting_after) and stop with an error if the cursor does not move | https://docs.stripe.com/api/pagination | yes |
| site/data/scen/code.js | dai-code-s05 | livecoding, aitools | data-ai more, solutions less | An AI tool's patch (math.ceil of float times 100) passes the one test for 19.99 but turns 1.10 into 111; fix it with Decimal from the string and add tests | https://docs.python.org/3/library/decimal.html | yes |
| site/data/scen/code.js | dai-code-s06 | livecoding, python | data-ai less, solutions less | Five review comments on a webhook handler (no signature or timestamp check, duplicate events, every error caught and answered with 200, slow work inside the request, no tests), then the fix with hmac.compare_digest, a 5-minute limit, handled event ids and a queue | https://docs.stripe.com/webhooks | yes |
| site/data/scen/code.js | dai-code-s07 | llm, python | data-ai less | Keep an agent's chat under a token budget: keep the system message and the newest whole turns, fold the older ones into one short summary added to the system message, and count the summary too | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | yes |

### Study guide section and file lists

| File | Id | Topic | Roles | What it is | Source | Model answer run |
|---|---|---|---|---|---|---|
| site/data/guide/ai-rounds.js (new) | ai-rnd | hiring | data-ai | "AI and software engineer interviews: the rounds and the rules on AI tools", order 10, tag Documented | 24 https links in the html, 23 different (employer pages and posts, prep sites, test websites) | no (no code) |
| site/data/files.js | | | | "data/scen/code.js" added at the end of the scenario list (after "data/scen/solution-design.js"), and "data/guide/ai-rounds.js" after "data/guide/bi-ae.js" | | |

## Tags changed

Each line added the role data-ai to `roles` and a data-ai value to `imp`. "Old" is the data-ai value before (none, since the role was not on these items). Evidence: the task said to copy the existing imp value (solutions for evals and design, support for aitools); `coverage-ai-eng.md` section 4 proposes the same copies (6 More and 5 Less for evals, 7 More and 3 Less for aitools).

| File | Item id | Role | Old | New | Evidence |
|---|---|---|---|---|---|
| site/data/q/evals.js | ev-01 | data-ai | none | more | copied from solutions more; coverage section 4 |
| site/data/q/evals.js | ev-02 | data-ai | none | more | copied from solutions more |
| site/data/q/evals.js | ev-03 | data-ai | none | less | copied from solutions less |
| site/data/q/evals.js | ev-04 | data-ai | none | more | copied from solutions more |
| site/data/q/evals.js | ev-05 | data-ai | none | less | copied from solutions less |
| site/data/q/evals.js | ev-06 | data-ai | none | more | copied from solutions more |
| site/data/q/evals.js | ev-07 | data-ai | none | less | copied from solutions less |
| site/data/q/evals.js | ev-08 | data-ai | none | more | copied from solutions more |
| site/data/q/evals.js | ev-09 | data-ai | none | less | copied from solutions less |
| site/data/q/evals.js | ev-10 | data-ai | none | more | copied from solutions more |
| site/data/q/evals.js | ev-11 | data-ai | none | less | copied from solutions less |
| site/data/q/design.js | design-16 | data-ai | none | more | assistant over company documents with permissions (RAG); copied from solutions more; coverage proposes More |
| site/data/q/design.js | design-18 | data-ai | none | less | AI assistant with health data (guardrails, privacy); copied from solutions less |
| site/data/q/design.js | design-28 | data-ai | none | more | exact part numbers in retrieval (RAG); copied from solutions more; coverage proposes More |
| site/data/q/design.js | design-29 | data-ai | none | more | invoices: workflow or agent; copied; coverage More |
| site/data/q/design.js | design-30 | data-ai | none | more | where the approval limit of a refund agent lives; copied; coverage More |
| site/data/q/design.js | design-31 | data-ai | none | more | agent that loops on one tool call; copied; coverage More |
| site/data/q/design.js | design-32 | data-ai | none | more | testing an agent by the outcome, not its words; copied; coverage More |
| site/data/q/design.js | design-33 | data-ai | none | more | reliability over repeated runs (pass^k); copied; coverage More |
| site/data/q/design.js | design-34 | data-ai | none | less | prompt caching and model cost; copied from solutions less; coverage proposes Less |
| site/data/q/design.js | design-48 | data-ai | none | more | AI demo that reads letters and fills a form, taken to real use (evals on real data); copied from solutions more |
| site/data/q/aitools.js | ait-01 | data-ai | none | more | copied from support more; coverage section 4 |
| site/data/q/aitools.js | ait-02 | data-ai | none | more | copied from support more |
| site/data/q/aitools.js | ait-03 | data-ai | none | more | copied from support more |
| site/data/q/aitools.js | ait-04 | data-ai | none | more | copied from support more |
| site/data/q/aitools.js | ait-05 | data-ai | none | more | copied from support more |
| site/data/q/aitools.js | ait-06 | data-ai | none | less | copied from support less |
| site/data/q/aitools.js | ait-08 | data-ai | none | less | copied from support less |
| site/data/q/aitools.js | ait-09 | data-ai | none | more | copied from support more |
| site/data/q/aitools.js | ait-10 | data-ai | none | less | copied from support less (see Needs the coordinator) |
| site/data/q/aitools.js | ait-11 | data-ai | none | more | copied from support more |
| site/data/t/evals.js | eval-set | data-ai | none | more | solutions had no imp on this card, so set by judgment: the base of every eval talk |
| site/data/t/evals.js | grader | data-ai | none | more | no solutions imp; judgment: code graders and judges come up in every eval question |
| site/data/t/evals.js | rubric | data-ai | none | more | no solutions imp; judgment: needed for any judge |
| site/data/t/evals.js | outcome-check | data-ai | none | more | no solutions imp; judgment: matches design-32, which is More |
| site/data/t/evals.js | pass-at-k | data-ai | none | less | no solutions imp; judgment: design-33 is More, but the notation itself is a detail |
| site/data/t/evals.js | regression-set | data-ai | none | more | no solutions imp; judgment: matches ev-15 and ev-07 |
| site/data/t/evals.js | passing-on | data-ai | none | less | no solutions imp; judgment: matches ev-03, which is Less |
| site/data/t/aitools.js | ai-agent | data-ai | none | more | copied from support more |
| site/data/t/aitools.js | ai-overreliance | data-ai | none | more | copied from support more |
| site/data/t/aitools.js | package-hallucination | data-ai | none | less | copied from support less |
| site/data/t/aitools.js | log-redaction | data-ai | none | more | copied from support more |

No ait-07 exists in q/aitools.js; the new items start at ait-12 so that no id is reused. design-53 was not tagged (see Needs the coordinator). I did not touch the existing items of q/livecoding.js and t/livecoding.js.

## Guide section ai-rnd

`site/data/guide/ai-rounds.js`, one section, roles ["data-ai"], topics ["hiring"], order 10. It follows the pattern of the support guide sections: an "In one minute" callout, a tier tag and an Evidence line (with how sure) on every h3, a "Say it in 60 seconds" callout for each More important part (81 to 123 words each), and a "Key terms:" line in every part. Its six parts:

1. **Applied AI engineer loops: what comes up** (More). The rounds in 30 reports, with columns for all 30, AI startups (8) and banks, health care and enterprise (17), and a line for the 4 big tech reports and the OpenAI one. Combined counts, the practical tasks, and the answer shape for "Walk me through an AI system that you built."
2. **Software engineer II loops: what comes up** (More). The rounds in 30 reports with the details (puzzle levels, online test websites, AI allowed in 12, all from May 2026 or later, Capital One's change), and the answer shape for "Before you code: how would you solve it?"
3. **What the target employers print about their process** (More). BJAK, Sovos, vCluster, Navy Federal, Optum, Twilio, Lumen and Appian, each with a link to its own page, and Micron and NICE, which print none. Answer shape for "Why do you want this AI engineer job?" Links to The recruiter call and Online tests in the se guide.
4. **The rules on AI tools, employer by employer** (More). A table of 15 rows with the rule, a date and a source each: Twilio, Navy Federal, Appian, UnitedHealth Group, Micron, the five with no rule found, LinkedIn, ServiceNow and Fidelity, Canva, AngelList, Coinbase, Meta, Google, Shopify, and the test websites. It points to Coding with an AI assistant (interview.html?guide=se#t-aicoding) for the employers already there, instead of repeating them. Spoken answer to "How do you use AI tools when you code, and how do you check what they write?" and three wrong moves.
5. **What to ask the recruiter** (More). Questions on the rounds, AI tools round by round, the test, the take-home, the design round and the people, and a spoken version.
6. **How sure these counts are** (Less). Rewritten reposts (18 of 30), sites read only through snippets, lower limits, thin coverage of the target employers, and rules that move.

Two facts were checked again while writing it. UnitedHealth's hiring process page says "All digital interviews are reviewed by a team member and not artificial intelligence." Micron's candidate page refused the check; a web search shows the AI notice sits in Micron's job postings ("AI alert": AI tools for resumes are encouraged, all information must be accurate), so the row says "a notice in its postings" and links the Micron careers search from the coverage note, not the candidate page.

## Needs the coordinator

- **Subject for ai-rnd:** done by the coordinator (subject rounds-ai in subjects.js reads ai-rnd). The final check is clean.
- **design-53** (a take-home README) was left without data-ai. The task limited design.js to items about AI systems, and coverage section 4 proposes More. Decide whether to tag it.
- **ait-10** (making sure an order agent never shows one customer another one's orders) was copied as Less from support. For AI engineers this may be More: it is the excessive agency point of ait-14.
- **Subject picks to consider:** ev-18 and ev-19 (retrieval metrics) and the cards recall-at-k and mean-reciprocal-rank are picked only by aieval; the subject rag could list them by id. The card heap is picked by code-data through its rest rule, because the find pattern of code-puzzle does not match "heap" or "priority queue"; listing term heap in code-puzzle would place it with lc-20.
- **Other workers' files:** the support exercise sup-s15 ("Get all pages, and wait when the API asks you to", scen/script.js) fits AI engineers too and could get data-ai. A card for "context rot" would belong in t/llm.js; dai-code-s07 explains the idea in words without the term.
- **Not re-checked:** Navy Federal's interview guidance page rendered only its title, so its quote ("Avoid using AI tools or other external assistance") comes from the coverage note. The coverage note's line on Micron (section 1, AI rules) could name the job postings as the place of the notice.

## Totals

- Quiz questions added: 15 (q/evals.js 8, q/aitools.js 5, q/livecoding.js 2).
- Script exercises added: 7 (scen/code.js, a new file); all 7 models ran on both Pythons with their checks passing.
- Terms added: 10 (t/evals.js 6, t/aitools.js 3, t/livecoding.js 1).
- Guide sections added: 1 (ai-rnd, in the new file guide/ai-rounds.js). files.js: 2 lines.
- Tags changed: 42 (q/evals.js 11, q/design.js 10, q/aitools.js 10, t/evals.js 7, t/aitools.js 4).
- Final check, run from the repository root: `node tools/subject-picks.js` (176 subjects, 999 places), then `node check-data.js`: "No problems found."
