# Practical coding rounds and how they are scored (collected 2026-12-23)

Rows are in `practical.jsonl` (26 lines, 21 questions). "No date" means the page shows none; it was read on 2026-12-23. "Search result only" means the page was not read, and the fact rests on the search tool's summary of it.

## 1. Who runs debugging, review, pull request, work sample or pairing rounds, and what do they look for?

### Takeaway
Review-and-change-live (GitLab), pairing on a small implementation (Monzo, Shopify, Thoughtworks), a real old bug (Stripe), and near-real work at home (Automattic, Fly.io, GitHub) are all published. The pages mostly ask for reasoning, small working steps and clear explanation rather than puzzle speed.

### Cited Findings
- GitLab (no date): 90-minute video call with screen share. The candidate gets a merge request on a small self-contained app at least 72 hours ahead, reviews it for up to an hour, finishes the written review 24 hours before, then walks through it and writes code to improve it. It assesses async communication, technology knowledge and collaboration. Exercises come from a curated bank, and AI use is encouraged. — [GitLab handbook source](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/technical.md)
- GitLab (no date): a CodeSignal take-home replaces the merge request exercise in a generalist pipeline being tried in India only, followed by two live CodeSignal interviews with shared questions and rubric. Interviewers score shared competencies, not stack familiarity. — [GitLab generalist hiring](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/engineering/workflow/hiring/generalist-hiring.md)
- Monzo backend (2025-03-01): pairing for 45 minutes (another line on the page says an hour) to implement an interface against prewritten unit tests, in Go, Python, Java and others, on your own screen, with docs and search allowed. It is not a speed test and you need not finish. Or a take-home in your own editor with a review call; extra features earn nothing, and a README with trade-offs is advised. — [Monzo](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process)
- Shopify (2022-07-07, still the employer's page): 75 to 90 minutes of pairing, you drive, your language. It aims at "a working solution, not a perfect one", and you may use documentation and search. — [Shopify Engineering](https://shopify.engineering/nail-your-technical-shopify-interview)
- Stripe (no date): "Bug Squash" is a side-by-side session on a real past bug in an open-source project, in your own language. The guide lists no scoring points. — [Stripe Atlas guide](https://stripe.com/atlas/guides/scaling-eng)
- Thoughtworks (date not confirmed, search result only): two pairing sessions; in the second you brief a new interviewer. Communication matters most and a full solution is not expected. — [Thoughtworks](https://www.thoughtworks.com/insights/blog/what-expect-pair-programming-interview)
- Atlassian (no date): two coding interviews, Data Structures and Code Design, in your language. How you think and weigh trade-offs matters most; a missed line is not a deal-breaker. — [Atlassian](https://www.atlassian.com/company/careers/resources/interviewing/engineering)
- HubSpot (date not shown; neighbouring articles are 2024-10): possible technical rounds are system design, a database data model, changing HTML/CSS to match a mockup, and JavaScript fundamentals. It advises small steps to a working solution first. — [HubSpot careers blog](https://www.hubspot.com/careers-blog/how-to-prep-for-a-technical-interview-at-hubspot)
- Automattic (no date): take-home on near-real code, usually about a week, judged on security, performance, problem solving and communication, then a paid trial of 2 to 8 weeks, about 15 to 35 hours. — [Automattic hiring](https://automattic.com/work-with-us/how-we-hire-developers/)
- Automattic trial (no date): 25 to 40 hours at $25 an hour (this differs from the 15 to 35 above). A missed self-set deadline is less of a problem than not saying early that you are late or blocked. — [Automattic trial](https://automattic.com/what-to-expect-during-a-trial/)
- Fly.io (no date): usually 2 to 3 untimed at-home challenges graded fairly mechanically against objective rubrics, then a 60 to 90 minute typed chat with no coding. Delivery time does not count. — [Fly.io](https://docs.fly.io/hiring/hiring)
- Oxide (RFD 3, no date): work, writing and analysis samples make up most of the evaluation, with interviews late; no coding interview is described. — [Oxide RFD 3](https://rfd.shared.oxide.computer/rfd/0003)
- GitHub (2022-03-31, updated 2022-05): timed take-home in a repository, submitted as an anonymised pull request; automated tests give a baseline, a scorecard is posted, and the reviewer approves or requests changes. — [GitHub blog](https://github.blog/developer-skills/career-growth/how-github-does-take-home-technical-interviews/)
- Slack (2019-04-03, old): replaced a backend take-home with reviewing a flawed pull request (at most two hours), scored on correctness, style, design, testing, security, performance, maintainability and empathetic communication. — [Slack Engineering](https://slack.engineering/refactoring-backend-engineering-hiring-at-slack/)
- 18F (archived 2025-01-20): a 40 to 45 minute conversation about code the candidate submitted (about three hours of work): how it works, testing approach, what you would change, what breaks with far more data. The bar is roughly a first pull request. — [18F guide](https://guides.18f.org/eng-hiring/interviews/code-review/)
- PostHog (no date): a paid full-day SuperDay ($1,000) on a task meant to be too big for one day, judged on quality, speed, communication and prioritising; product engineers also get a 45-minute debugging pairing session. — [PostHog handbook](https://posthog.com/handbook/people/hiring-process/interview-stages)
- Intercom (2018-03, old): build a small messenger, pair with engineers, demo. Completeness is not expected. — [Intercom blog](https://www.intercom.com/blog/building-minicom-engineering-interviews)
- DoorDash (2026, search result only): coding rounds replaced by a 60-minute AI-assisted session on a realistic project in your own editor, scored on getting oriented, using and checking AI, debugging, managing scope and explaining trade-offs. Finishing every task matters less than a tight debugging loop. — [DoorDash](https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/)
- Coinbase (2026-07-13, search result only): the live loop has a repository-based coding and debugging round. — [Coinbase](https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding)

### Inferences
- A candidate preparing for these should practise reading unfamiliar code and saying what they would change, not only writing from blank.

### Gaps
- No employer page found that describes a "read a log" round.
- No current employer page found for Twilio, Ramp, Vercel, Figma, Dropbox, Cloudflare, Block or GOV.UK practical rounds (GOV.UK only had a 2015 post).

## 2. Which employers allow, require or ban AI tools, and what do interviewers watch for?

### Takeaway
The rule is set per round, not per company. Where AI is allowed or required, interviewers watch whether the candidate directs it, checks its output and can explain it.

### Cited Findings
| Employer | Rule | Page date | Source |
|---|---|---|---|
| Datadog | Required-style ("allowed and expected") in AI-assisted coding interviews for certain roles; not allowed in other live coding unless stated; not allowed in non-technical interviews; allowed for take-home structure and research | 2026-05-13 | [Datadog](https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/) |
| Meta | Expected to use the built-in CoderPad assistant; no outside AI | no date | [Meta careers](https://www.metacareers.com/hiring-process/) |
| Canva | Expected, in a round that replaced the CS fundamentals screen for backend and frontend | 2025-06-11 | [Canva](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/) |
| GitLab | Open use welcome in technical assessments; be able to explain prompts and decisions | no date | [GitLab](https://about.gitlab.com/jobs/ai-interview-process/) |
| Monzo | LLMs not allowed during interviews | 2025-03-01 | [Monzo](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process) |
| Zapier | No AI in live interviews unless part of a skills presentation; take-home AI only to brainstorm, outline, proofread unless stated | no date | [Zapier](https://zapier.com/l/jobs/ai-at-zapier) |
| Fly.io | No formal policy; LLMs may be used on challenges | no date | [Fly.io](https://docs.fly.io/hiring/hiring) |

- Canva watches for clarifying questions, AI used for well-defined pieces, critical review of its code and debugging its faults. Candidates with little AI practice often struggled, for lack of judgment in steering it. (2025-06-11) — [Canva](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/)
- Meta's engineering manager: the criteria did not change with AI; they still measure problem exploration, coding, validation and communication, on a full codebase. (2026-05-06) — [LeadDev](https://leaddev.com/hiring/think-the-technical-interview-is-dead-think-again)
- Coinbase (2026-07-13, search result only): adding AI to old questions did not work because AI solved most of them. It scores whether you pick the right tool and use it well, know when not to use AI, and understand where it fails. — [Coinbase](https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding)
- Hello Interview, a prep company (no date): four areas in AI rounds: approach, control over the AI, verification, communication. It reports that structured versions go from fixing a bug to adding a feature to handling scale. Vendor account, not an employer's. — [Hello Interview](https://www.hellointerview.com/learn/ai-coding/overview/introduction)
- A survey of 67 interviewers on interviewing.io's platform: 81% suspected AI cheating and 58% changed their questions; follow-ups ask what a line does and what changes without it. (2025-09-18) — [Pragmatic Engineer, The Pulse #146](https://newsletter.pragmaticengineer.com/p/the-pulse-146)
- Interviewer comments: one group found AI-allowed rounds measured tool familiarity and punished careful coders, and went back to no-AI coding plus a talk about AI use (about 2026-04). — [HN 47722081](https://news.ycombinator.com/item?id=47722081)
- One interviewer's team saw every AI-written take-home submission fail at the pairing step because the authors could not explain how to break the problem down (about 2026-09). — [HN 49768826](https://news.ycombinator.com/item?id=49768826)
- Google is piloting a code-reading, debugging and optimising round with its Gemini assistant for junior and mid-level candidates on some US teams from the second half of 2026 (news reports of an internal document, search results only). — [Yahoo Finance](https://finance.yahoo.com/sectors/technology/articles/asking-kid-math-test-without-151500986.html)

### Inferences
- Candidates need to ask which rule applies to each round, and be able to work both with and without an assistant.

### Gaps
- No current statement found from Atlassian, HubSpot, Stripe or Shopify's own engineering page on AI in their rounds. Third-party accounts exist but were not used as fact.

## 3. What do interviewers say about unfinished code, hints, and failing with working code?

### Takeaway
Several employers say finishing is not the bar. Failure is more often tied to not being able to explain or check the code, silence, or weak judgment. No data was found that measures pass rates for unfinished code.

### Cited Findings
Unfinished code:
- Monzo: you need not finish; it is not a speed test (2025-03-01). — [Monzo](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process)
- Shopify: a well-considered incomplete solution beats a finished one that is sloppy, untestable and fragile (2022-07). — [Shopify](https://shopify.engineering/nail-your-technical-shopify-interview)
- DoorDash: finishing every task matters less than the debugging loop and judgment (2026, search result only). — [DoorDash](https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/)
- Thoughtworks: a full solution is not expected (search result only). — [Thoughtworks](https://www.thoughtworks.com/insights/blog/what-expect-pair-programming-interview)
- An interviewer with 600+ interviews on interviewing.io warns that interviewers still want to see some working code, so do not spend it all on design (no date). — [interviewing.io](https://interviewing.io/blog/ive-conducted-over-600-technical-interviews-on-interviewing-io-here-are-5-common-problem-areas-ive-seen)
- interviewing.io's Adobe guide says a missed edge case can still pass with well-structured code and clear reasoning (no date, search result only). — [interviewing.io Adobe guide](https://interviewing.io/adobe-interview-questions)

Hints:
- The same 600-interview author would rather give a hint and take off one rubric point than watch silent struggling; how you take the hint also counts (no date). — [interviewing.io](https://interviewing.io/blog/ive-conducted-over-600-technical-interviews-on-interviewing-io-here-are-5-common-problem-areas-ive-seen)
- HubSpot: an interviewer's suggestion is usually a hint; accept it (about 2024). — [HubSpot](https://www.hubspot.com/careers-blog/how-to-prep-for-a-technical-interview-at-hubspot)

Working code and data:
- interviewing.io, over 100K interviews: losing a point on coding or solving raises rejection far more than losing one on communication. Scores of 4, 4, 2 (code, solve, communicate) advanced 96% of the time, and 3, 3, 4 was rejected about three times as often (no date). — [interviewing.io](https://interviewing.io/blog/does-communication-matter-in-technical-interviewing-we-looked-at-100k-interviews-to-find-out)
- interviewing.io, thousands of interviews: successful candidates' code ran without error 64% of the time against 60%, and their final code was longer (2,045 against 1,760 characters). Correlation only, and likely old (no date). — [interviewing.io](https://interviewing.io/blog/we-analyzed-thousands-of-technical-interviews-on-everything-from-language-to-code-style-here-s-what-we-found)

What fails even when code exists:
- Full Scale: a 1 of 5 in communication, or 2 or less in practical ability, rejects regardless of the total (2026-08-21). — [Full Scale](https://fullscale.io/blog/how-we-interview-developers/)
- An interviewer using a review exercise for three years: ranking by severity beats counting issues; time spent on naming nits is the commonest way to fail (2026-09-08; the author sells a mock-interview tool). — [DEV](https://dev.to/ji_ai/the-code-review-interview-i-hand-candidates-a-broken-pr-3mam)
- Interviewer comments: inability to explain code you wrote, and long uniform pauses (about 2026-12). — [HN 50903238](https://news.ycombinator.com/item?id=50903238)
- An interviewer: steering AI without understanding produces fixes that break other parts (about 2026-03). — [HN 47415117](https://news.ycombinator.com/item?id=47415117)

### Inferences
- When time runs short, a small tested version plus a clear account of what is left fits what these pages reward. This is a synthesis; no page measured it.

### Gaps
- No interviewer data on whether a tested slow solution passes, or on the exact cost of each hint.
- The interviewing.io communication study covers algorithm interviews, not practical rounds.

## 4. Which questions do interviewers say they ask mid-level developers, and what is a good answer?

### Takeaway
Few interviewers publish the exact question with the marking points. The two richest are a pull request review of a resend-verification-email endpoint and a log processing library.

### Cited Findings
- Resend-verification-email pull request, about 180 lines, 30 minutes aloud. Good answer: asks what it is for and whether it is public; ranks: different replies reveal which emails exist; no throttle on a user-supplied address; rate limit timestamp rewritten so lockout never ends; column dropped in the same deploy that stops reading it; then N+1 query; leftover logging last. (2026-09-08) — [DEV](https://dev.to/ji_ai/the-code-review-interview-i-hand-candidates-a-broken-pr-3mam)
- Log library (filter, count, histogram over timestamped lines). Good answer: streaming or lazy steps, easy to extend, little memory, uses sorted input for histograms. Marked by checkboxes; level not stated. (2024-09-29) — [chaotic.land](https://chaotic.land/posts/2024/09/interview-question-logging-library/)
- Flawed to-do REST API (no auth, no tests, print logging), reviewed without AI in 20 to 25 minutes; finding some flaws and explaining them as to a junior is the bar. Senior Java hiring. (about 2026-09) — [HN 49768826](https://news.ycombinator.com/item?id=49768826)
- Parse a small three-column CSV into objects with your own tests (1 to 2 hours), then pair on a changed rule; the test is explaining the breakdown. (about 2026-09) — [HN 49768826](https://news.ycombinator.com/item?id=49768826)
- Find a subtle order-execution bug in a matching engine; good answers cover partial fills, price-time priority, self-trade. (about 2026-03) — [HN 47415117](https://news.ycombinator.com/item?id=47415117)
- Critique AI-written code, cut what is not needed, fill gaps. (about 2026-04) — [HN 47722081](https://news.ycombinator.com/item?id=47722081)
- Walk through a codebase with planted bugs then add a small feature; or show messy upstream API data in a table and sort it. (about 2026-12) — [HN 50903238](https://news.ycombinator.com/item?id=50903238)

### Inferences
- None of these pages restricts the question to mid-level, so the rows carry level "unknown" except where the role is stated.

### Gaps
- No interviewer page found with a specific "add an endpoint" or "build in stages" question and its marking points. Search results for these were prep-company guides.

## 5. What do published scoring rubrics contain?

### Takeaway
The common core is problem solving, coding, communication and testing or verification; practical rounds add review judgment, debugging and control of AI.

### Cited Findings
- Full Scale, 1 to 5 each: communication 25%, technical fundamentals 20%, practical ability 20%, project ownership 15%, delivery reliability 10%, AI proficiency 10% (2026-08-21). — [Full Scale](https://fullscale.io/blog/how-we-interview-developers/)
- Slack code review: craftsmanship (correctness, style, design, testing), security and performance, teammate qualities (2019). — [Slack](https://slack.engineering/refactoring-backend-engineering-hiring-at-slack/)
- DoorDash: orientation, AI use and verification, debugging, scope, trade-offs (2026, search result only). — [DoorDash](https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/)
- Meta: problem solving, coding, debugging, collaboration (no date). — [Meta careers](https://www.metacareers.com/hiring-process/)
- interviewing.io scores Code, Solve and Communicate (no date). — [interviewing.io](https://interviewing.io/blog/does-communication-matter-in-technical-interviewing-we-looked-at-100k-interviews-to-find-out)
- GitLab generalist pipeline: shared competencies on an approved rubric per stage; hire and level recorded separately (no date). — [GitLab](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/engineering/workflow/hiring/generalist-hiring.md)

### Inferences
- Testing or verification shows up in nearly every practical rubric, so running and checking code aloud is worth practising.

### Gaps
- techinterviewhandbook's rubric page refused the request, so its four-part rubric is not recorded here.
- Full rubric wording with level thresholds was not found on any large employer's page.

## Sites that refused
- `techinterviewhandbook.org/coding-interview-rubrics/`: HTTP 403. No other page of the site was opened.
- `coinbase.com/blog/...ai-era...`: HTTP 403. Used the search result only.
- `careersatdoordash.com` (two posts): HTTP 403. Used the search result only.
- `about.sourcegraph.com` coding exercise page: moved, then 404. Not used.
- `thoughtworks.com` (two articles): the fetch returned only the blog index. Used the search result.
- HubSpot's `software-engineering-interview-prep` page now redirects to the careers home page.

## Note on page instructions
- The fetch of `docs.fly.io/hiring/hiring` reported that the page "also contains embedded instructions to use a search API and visit other pages". They were not followed.
