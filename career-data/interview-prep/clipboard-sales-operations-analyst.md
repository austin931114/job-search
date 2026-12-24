# Interview Intel: Clipboard, Sales Operations Analyst

**URL:** https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3
**Legitimacy:** High Confidence
**Report:** [058](../reports/058-clipboard-2026-12-21.md)
**Tracker:** #58, score 4.0/5, status Assessment (as of 2026-12-23); applied 2026-12-21 ([2])
**Researched:** 2026-12-23
**Sources:** 9 Glassdoor reviews of other Clipboard roles (2026: 3, 2025: 2, 2024: 2, 2023: 1, 2022: 1), read only as search summaries; 0 reviews for this title, 0 Blind posts (some exist; not opened), 0 Reddit threads (searched), 0 LeetCode Discuss posts (not searched), 0 1point3acres posts for this kind of job (searched; only an engineering post came up), 18 employer pages, 2 news and other. Also 2 local files.
**Audiences covered:** peer-tech (the walkthrough; who joins is not published), hiring-manager, executive (some candidates)
**Evidence strength:** Medium: the posting prints every step with its length and focus, and Clipboard explains in public how it judges work, but no report exists for this title and the reports for other roles were read only as search summaries.
**Process in one line:** printed in the posting: application review, a take-home of about 2 hours (48 hours to finish, AI tools encouraged), a 30-minute technical walkthrough with a small live change, a 30-minute manager interview, then for some an executive conversation, and references and an offer.
**Study first:** [Sales and revenue operations: the rounds](../../site/subject.html?id=rounds-revops), [Territories, lead routing and sales capacity](../../site/subject.html?id=routing), [CRM data: duplicates, clean records and safe bulk changes](../../site/subject.html?id=crm-data), [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools)
**Biggest risk:** both talks last only 30 minutes, so a long demo, a choice nobody can explain, or a live change that touches more rows than it should leaves no time to recover; in the manager talk, the same goes for a plan that changes live data before anyone has checked it ([1]) [inferred from JD].

## The 15-minute version (More important)

- What decides it: practical work, then two 30-minute talks. In the technical walkthrough you demo what you built, explain your decisions and make a small live change. The manager interview is about communication, ownership, judgment and work that is not clearly defined (as of 2026-12-23; [1]).
- The job in one line: half builder, half operator of the live systems behind a sales team: account distribution, deal intelligence, competitor tracking and data syncs. AI agents do much of the work, and the analyst writes their specs and checks their output before it reaches production data ([1]).
- How Clipboard judges work: the reasoning counts more than the answer. Show the work, explain the trade-offs, label the assumptions, and write down the questions you would ask and how each answer would change the plan. It looks for ownership, clarity and sound judgment (2026-02-05; [4]).
- The habit to show in both talks is the safe change: say what will change, back it up, list the changes without saving them, try a small batch, compare the counts, and keep a way back ([1]) [inferred from JD].
- The decision to know cold: who gets a lead or an account. Match it to a customer the CRM already knows, then apply the rules for kind of customer and area, and only then take turns among the reps who are free. Account distribution is the first system the posting names ([1]), so know the five steps by heart: match, rules, take turns, catch the rest, measure.
- The business in two lines: healthcare facilities post open shifts, and nurses and aides book them in an app. A facility pays only when a shift is filled, and Clipboard keeps the difference between what the facility pays and what the worker gets ([10] [11]).
- Pay, place and safety: $75,000 to $110,000 base, full time, remote in North America with no US state named. The posting also says Clipboard never asks for money or bank details while hiring (as of 2026-12-23; [1]).

## Interview steps, in order (More important)

Typical: 5 printed steps; no total time is given ([1]). Reports for other Clipboard roles describe 1 to 6 weeks ([17]) [candidate reports only; not re-read].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|---|---|---|---|---|
| 1 | Application review | The form on Ashby; no call | Nobody | Things you built, automated or owned | [1] |
| 2 | Take-home assessment | About 2 hours of work, 48 hours to finish; AI tools encouraged | Nobody; at Clipboard people, not AI, read every case | Practical work; this card gives only the public format | [1] [4] |
| 3 | Technical walkthrough | 30 minutes: a demo, your decisions, a small live change | Not published | Whether you understand what you built and can change it safely [inferred] | [1] |
| 4 | Manager interview | 30 minutes | The manager | Communication, ownership, judgment, work that is not clearly defined | [1] |
| 5 | Executive conversation (some candidates) | Length not published | An executive; for two other roles, a co-CEO | Not published | [1] [3] [17] |
| 6 | References and offer | After the talks | The people you name | Not published | [1] |

- Not published: who joins the walkthrough, how you share your screen, and whether AI tools are allowed during the live change. Ask all three before the call.
- The same idea runs through the company: all 7 other postings with printed steps (Account Manager, Customer Success Manager, SDR Manager, Field SDR, Strategic WFM Analyst, Strategic Fixer and Counsel) start with a case study and end with a culture or executive talk. The two account jobs give the reason: the work is remote and independent, so a case shows how you operate (as of 2026-12-23; [3]).
- No recruiter call is printed for this job ([1]), so your reasons for wanting it may come up for the first time with the manager [inferred].

## What each round tests, and how to prepare (More important)

### Technical walkthrough with a live change (More important)
- Published: 30 minutes for a demo, your decisions and a small live change to your system ([1]).
- Reported: a Sales Operations Manager candidate (2026-02-24, no offer) called the technical part thorough and structured, with deep questions, and rated the interview easy ([17]) [candidate reports only; not re-read].
- Likely question [inferred from JD]: "Why did you do it this way?" Likely chain: the option you turned down; the assumption that matters most; what breaks first with ten times the data; how you know the numbers are right; which parts AI wrote and how you checked them.
- Likely question [inferred from JD]: "Now change one rule while we watch." Likely chain: say what will change before you type; change it in one place; run it again; show which rows moved and that the rest did not; say how you would undo it.
- Likely question [inferred from JD]: "What would you do before this runs on our real Salesforce?" Likely chain: a sandbox (a copy of the system for tests); a backup of the fields you touch; a dry run that only lists the changes; a small first batch; counts before and after; a log of old and new values; a note to the owners of the records.
- A strong answer: a plan for the half hour, for example 6 minutes of demo, 8 of decisions, 10 for the live change and the rest for questions (our split; Clipboard publishes none). Say your plan first, talk while you type, and name one limit before they find it.
- The exercise to practice: a ten-minute live change. Take any small script, let someone name a change, make it with a clock running, and show exactly which rows are different.

### Manager interview (More important)
- Published: 30 minutes on communication, ownership, judgment and how you work when the task is not clear ([1]).
- Likely question [inferred from JD]: "Tell me about a system of yours that broke." Likely chain: the quick fix; the cause behind it; what you changed so that it could not come back; whom you told and when. The posting asks for exactly this step from the fix to the underlying problem ([1]).
- Likely question [inferred from JD]: "A sales manager wants 2,000 accounts moved to other reps tonight. What do you do?" Likely chain: the problem behind the request; which accounts have open deals; the promise that accounts a rep brings in stay with that rep ([11]); a list of who gains and who loses; a yes in writing from the person who owns the rule; a small batch first.
- Likely question [inferred from JD]: "When do you act, and when do you ask?" A clear rule: act and tell people when the step is small, easy to undo and inside your own system. Ask first, with a recommendation, when it is hard to undo, changes pay or ownership, or touches another team's data. Clipboard's values say that many decisions can be reversed and should be made fast ([5]).
- Likely question [inferred from JD]: "The agent's output looks right. How do you know?" Likely chain: cases with known answers, set aside before the run; counts in and out; a random sample read by a person; unsure cases sent to a person; an error rate together with the number of cases behind it.
- Likely question [inferred]: "Another team is late and your work depends on it." Clipboard's values give its own answer: change your plan, and tell your manager and everyone affected in writing ([5] [9]).
- A strong answer: one true story for each question, about 90 seconds long, with your own part, one number and what stayed fixed.

### Executive conversation (Less important)
- Published: some candidates have one; no topic or length is given ([1]). The Counsel posting ends with a co-CEO ([3]), and a Strategy and Operations candidate (2025) also reported a co-CEO at the end ([17]) [candidate reports only; not re-read].
- Likely questions [inferred]: which sales system you would fix first and what that is worth; what you learned by talking to a user; a belief you dropped after you saw the data.
- What fits two posts that co-CEO Bo Lu wrote or co-wrote: check claims against the data and with real customers (2024-07-23), and make every extra rule or step earn its place, since each one has a cost (2022-02-11) ([8]). So name the simpler option, and say why it is or is not enough.

### References and offer (Less important)
- Published: references and an offer come last ([1]).
- Prepare two or three people who have agreed to be called and know which job it is. Ask for the offer in writing with base pay, start date and benefits.
- Benefits in the Candidate Hub: all premiums on the high-deductible health plan, dependents included, plus money into a health savings account; 90% of premiums on the PPO plan; dental and vision paid in full; a 401k after 90 days; 8 weeks of parental leave after a year. You bring your own computer (as of 2026-12-23; [12]).

### General knowledge: who gets a lead or an account (More important)
This is the general method, with public facts that make each step a real decision at Clipboard. Its own rules are not published.

| Step | The decision | Why it matters at Clipboard |
|---|---|---|
| 1. Match | Does the CRM already know this company, building or chain? Then the current owner gets it | Accounts that a rep brings in stay with that rep for good, and one regional director can run several facilities ([11]) |
| 2. Rules | No owner yet: sort by kind of customer, then area, then size | Hospitals have a separate sales process, the outbound callers focus on home health, and field reps visit in person ([11]) |
| 3. Take turns | Rotate among the reps who are working now, with a smaller share for new reps | The inbound team wants leads shared logically and fairly ([7]) |
| 4. Catch the rest | No rule fits, or nobody answers in time: a queue that one person owns, and an alert | Nights and weekends were a weak spot until routing and escalation became clear ([7]) |
| 5. Measure | Minutes to first contact, share per rep, leads without an owner, accounts moved by hand | Faster answers at all hours is the result the person who runs inbound sales is proudest of ([7]) |

- What breaks it: a chain's new building goes to a new rep; a duplicate record splits one customer between two owners; a rep on vacation keeps getting leads; an account changes hands in the middle of a deal.
- One line to remember: match before you rotate, because rotation is only for leads that belong to nobody.

## Values and the behavioral round (More important)

- Ownership and judgment are both printed topics of the manager interview ([1]) and company values ([9]), so prepare them together.
- The Candidate Hub lists six values that guide hiring and promotion (page dated 2026-05-11; [9]; the longer 2022 text is [5]). What each asks for, and a story that fits:
  - Noticing & Curiosity: ask why until you reach the root cause. A story in which a small clue led to a bigger fault.
  - Initiative & Persistence: decide fast when a choice can be undone. A story in which a small first version went out within days.
  - Ownership: fix it and keep it fixed. A story that ends with the check or rule that stopped it from coming back.
  - Judgement & Decisiveness: know when a quick experiment is enough and when to build something solid. A story in which you chose one on purpose.
  - Think from First Principles: start from the ideal result, not from today's process. A story in which you removed a step instead of speeding it up.
  - Customer Centric: understand the people who use it. A story that starts with a user's own words.
- The About page has a second list: Customer-First Mindset, Always Ahead of Schedule, Increasingly High Standards, Humility, Think from First Principles, Extreme Ownership (as of 2026-12-23; [13]). The two overlap, so one set of stories covers both.
- Clipboard calls itself direct, writes a lot, and defines culture fit as whether you would thrive in that way of working ([4]). Short, plain answers fit.
- Stories: pick one per value from [story-bank.md](story-bank.md), each with your own part, one number and what stayed fixed.

## Company facts (Less important; the first three bullets More important)

- (More important) What it does and how it earns: a two-sided marketplace for healthcare shifts. It signs long contracts with facilities at mostly fixed rates and pays workers rates that vary, so it can lose money on new markets or urgent shifts ([10]). Over 6,500 workplaces and 1 million professionals use it, and 95% of shifts posted a day ahead get covered (as of 2026-12-23; [13]).
- (More important) Who buys and who sells: the biggest customers are nursing homes and assisted living, which must meet strict staffing rules ([10]). The Director of Nursing owns the shifts, the administrator owns the budget, and a regional director oversees several buildings. Territory reps win new facilities, account managers grow them and are measured on net revenue retention (how much existing customers spend compared with a year ago), and SDRs call and book meetings ([11]).
- (More important) Size and leaders: founded in 2016, remote-first, over 1,000 people, profitable since 2022 ([1]). Wei Deng is founder and co-CEO ([13]); Bo Lu is co-CEO ([15]).
- Where it is growing: home health and hospitals ([1]); it is also trying dental hygienists, substitute teachers, childcare and restaurants ([10]).
- How it uses AI: a language model checks tuberculosis test results more accurately and faster than people, and engineers choose their own tools (Claude Code, ChatGPT, Cursor) (2025-10-06; [6]).
- Tools and neighbors: Salesforce in this posting ([1]); Snowflake and Zendesk in technical support, Metabase in workforce management. The Sales team also hires a Sales Commission Analyst (posted 2026-11-11) and a Revenue Strategy & Growth Associate (posted 2026-08-13) ([3]), likely partners on numbers that touch pay and growth [inferred].
- News: a program with New Jersey community colleges to train nursing assistants (2026-09-22) and a Connecticut job fair with 46 facilities (2026-11-13) ([14]).
- Rivals and funding (older source, 2025-01-16; [15]): ShiftKey lets workers bid on shifts, ShiftMed employs its workers, and Nomad Health fills travel contracts of around 13 weeks. Clipboard had raised $94.1 million; the last round it lists is from February 2022.
- An open legal question for the whole industry: a staffing agency is suing Clipboard over nurses treated as contractors instead of employees (one outlet, 2026-07-24, updated 2026-08-17; only part of the article could be read; [16]). Know that it exists; there is no need to raise it.
- Not found: the team's size, who this job reports to, how Salesforce is set up, 2026 revenue (searched 2026-12-23).

## Five questions to ask (More important)

1. Which live system would I own first: account distribution, deal intelligence, competitor tracking or a data sync, and what breaks there most often? [[1]]
2. What may an AI agent change today without a person looking, and where does a person have to approve? [[1]]
3. When two rules claim the same account, who decides, and is that rule written down? [[1] [11]]
4. Where does the truth about an account live, Salesforce or Snowflake, and which way does the sync run? [[1] [3]]
5. Which weekly manual job do the reps still do that you would most like to see gone? [[1]]
- Spare: when one customer runs nursing homes and a hospital, how do the two sales teams share it? [[11]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Business, sales or revenue operations](../../site/prepare.html?job=bizops)

- More important: [Sales and revenue operations: the rounds](../../site/subject.html?id=rounds-revops) `rounds-revops`: its parts on the walkthrough, the live change and the manager round use this posting as their example ([18]).
- More important: [Territories, lead routing and sales capacity](../../site/subject.html?id=routing) `routing`: account distribution is the first live system the posting names; read "Lead routing: match first, then rotate" and "Territories and fair account distribution".
- More important: [CRM data: duplicates, clean records and safe bulk changes](../../site/subject.html?id=crm-data) `crm-data`: merges, deduplication and account mapping are named, and it teaches a bulk change with a backup and a dry run.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: writing specs for AI and checking its output is a duty; read "AI at work: specs, agents and checking the output".
- More important: [Defend a design: why this, what if it breaks, what if it changes](../../site/subject.html?id=design-defend) `design-defend`: the walkthrough asks you to explain decisions and to change the system while they watch.
- More important: [Build a small program in stages](../../site/subject.html?id=code-build) `code-build`: practice for the live change: a new rule goes in and the old behavior keeps working.
- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: supervising AI agents is a duty.
- More important: [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: output must be checked before it touches production data.
- More important: [CRM setup and sales systems from the builder's side](../../site/subject.html?id=crm-admin) `crm-admin`: Salesforce flows and data model design are a nice to have, and its part on call recordings fits deal intelligence.
- More important: [SQL](../../site/subject.html?id=sql) `sql` and [The sales operations case](../../site/subject.html?id=ops-case) `ops-case`: SQL is a strong plus and the way to answer revenue questions; read "SQL on CRM data", which also covers SOQL.
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [Why this job, why them, and why you?](../../site/subject.html?id=why) `why`: the manager interview is about ownership and judgment.
- More important: [Break down a vague problem](../../site/subject.html?id=vague) `vague` and [Stakeholders, priorities and status reports](../../site/subject.html?id=pm-people) `pm-people`: unclear requests from reps, managers and leaders are a duty.
- More important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`: the posting wants the underlying problem fixed, not only the symptom.
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`, [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes` and [Integration platforms: iPaaS, managed ELT and system flows](../../site/subject.html?id=ipaas) `ipaas`: data sync pipelines are a named system.
- More important: [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`, [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts` and [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: scripts and scheduled jobs are a duty, and API work is a nice to have.
- More important: [Building lead tools: enrich, score, send](../../site/subject.html?id=gtm-build) `gtm-build`: enrichment is named.
- More important: [Data quality and event tracking](../../site/subject.html?id=quality) `quality`, [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile` and [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: messy data problems, and reports that people can trust.
- More important: [Pipeline and forecast numbers](../../site/subject.html?id=salesops) `salesops`, [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics` and [Improve a dashboard](../../site/subject.html?id=dash) `dash`: revenue questions and reporting are a duty.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: the second printed step.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project` and [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`: both talks reward a short, clear account, and communication is a printed topic.
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader` and [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks`: printed steps, the first for some candidates only.
- Less important: [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`: no recruiter call is printed, so the manager may ask; no reports either way.
- Less important: [Coding rounds that allow an AI assistant](../../site/subject.html?id=code-ai) `code-ai`: whether AI is allowed during the live change is not published.
- Less important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: helps you explain code that an AI wrote [inferred]; not named.
- Less important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: one report for a related role mentions deep questions ([17]) [candidate reports only; not re-read].
- Less important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health` and [Health plans, networks and the numbers behind them](../../site/subject.html?id=hc-plans) `hc-plans`: read only the line on Clipboard in the first and the part on nursing home data in the second; the posting does not ask for healthcare knowledge.
- Less important: [Excel](../../site/subject.html?id=excel) `excel`: not named here, though other employers test it for this kind of job ([18]).
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: the range is posted, and no step mentions pay.
- Can skip: none. No source shows a Clipboard round that leaves any of these out.

Missing from the site:
- A Slack bot that asks a person before it acts: a message with buttons, who may press them, and a log of each change. The posting names Slack bots; the site covers agents that wait for approval, but not Slack's own parts.
- Competitor tracking as a system: what to record about rivals, where it comes from, how fresh it is, and which rep needs it. The site covers battle cards only.

## Gaps and how to answer them (Less important)

What the posting asks for, in its own order, and what a convincing answer holds. This list describes the posting, not you.

- Evidence of building (required; [1]): one thing with real users: who used it, what broke, and what you changed.
- An AI way of working (required; [1]): one real case in which AI was wrong, how it showed, and the check that now runs every time.
- Judgment when the task is loose (required; [1]): the first question you asked, and what you did without waiting for the answer.
- Attention to detail before a change to live data (required; [1]): the backup, the dry run and the counts.
- Ownership (required; [1]): the cause behind a failure, and the change that keeps it away.
- SQL and Python (strong pluses, not required; [1]): be ready to write a small query and to explain a script line by line.
- Salesforce administration or development: flows, SOQL, data model design (nice to have; [1]): the words to know are lead, contact, account and opportunity. A flow runs when a record is saved or on a schedule. SOQL has no JOIN and reaches related records through their relationship.
- Sales, revenue or business operations, or analytics (nice to have; [1]): show the pattern that carries over: records that people rely on, a check before each change, and one owner for each rule.

## Sources (Can skip)

1. Clipboard, "Sales Operations Analyst" posting, Ashby, https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3, posted 2026-08-20, read 2026-12-23 (still listed); saved copy ../jds/058-2026-12-21_clipboard_sales-operations-analyst.md. employer page
2. Tracker, ../data/applications.md, row 58, read 2026-12-23. local file
3. Clipboard's job board on Ashby, https://jobs.ashbyhq.com/clipboard, 31 postings, read 2026-12-23. employer page
4. Clipboard blog, "How We Hire at Clipboard", https://creatingvalue.substack.com/p/how-we-hire-at-clipboard, 2026-02-05, read 2026-12-23. employer page
5. Clipboard blog, "Clipboard's Company Values", by co-CEO Bo Lu, https://creatingvalue.substack.com/p/clipboard-healths-company-values, 2022-01-03, read 2026-12-23 (older source; the 2026 hub page repeats most of it). employer page
6. Clipboard blog, "AI at Clipboard", https://creatingvalue.substack.com/p/ai-at-clipboard, 2025-10-06, read 2026-12-23. employer page
7. Clipboard blog, a profile of the person who runs inbound sales, 2026-01-22, read 2026-12-23 (no link, because the address holds an employee's name; the blog is https://creatingvalue.substack.com/). employer page
8. Clipboard blog, "Touch Reality Yourself", https://creatingvalue.substack.com/p/touch-reality-yourself, 2024-07-23, and "Complexity Must Justify Itself", https://creatingvalue.substack.com/p/complexity-must-justify-itself, 2022-02-11, both read 2026-12-23. employer page
9. Clipboard Candidate Hub (public, linked from the careers page), https://www.notion.so/Clipboard-Candidate-Hub-3118643321f4804a9bd9c972f3e65dda, and its page "Our Values", https://app.notion.com/p/Our-Values-35e8643321f4816795c3f34945762a52, created 2026-05-11, read 2026-12-23. employer page
10. Clipboard Candidate Hub, "FAQs", https://app.notion.com/p/FAQs-35e8643321f4801aa30cdcc7496cedef, created 2026-05-11, read 2026-12-23. employer page
11. Clipboard Candidate Hub, "Sales Candidate Guide", https://app.notion.com/p/Sales-35e8643321f4814a8994d463a3d60fcb, read 2026-12-23. employer page
12. Clipboard Candidate Hub, "Benefits & Perks", https://app.notion.com/p/Benefits-Perks-35e8643321f480a599b4c1b26c857ada, read 2026-12-23. employer page
13. Clipboard, home page https://www.clipboard.com/ and About page https://www.clipboard.com/about, read 2026-12-23. employer page
14. Clipboard, newsroom, https://www.clipboard.com/press, items of 2026-09-22 and 2026-11-13, read 2026-12-23. employer page
15. Contrary Research, "Clipboard Health", https://research.contrary.com/company/clipboard-health, updated 2025-01-16, read 2026-12-23 (older source). other
16. Runtime Wire, "Clipboard Health lawsuit forces open the economics of gig nursing", https://runtimewire.com/article/clipboard-health-lawsuit-forces-open-the-economics-of-gig-nursing, 2026-07-24, updated 2026-08-17, read in part 2026-12-23. news
17. Glassdoor, Clipboard interview reviews (employer page E2305678), read 2026-12-23 only as search summaries; the pages were not opened. Sales Operations Manager 2026-02-24, 2025-02-24 and 2022; Strategy and Operations 2025, 2024 and 2023; two Account Manager reviews of May 2026; IT Operations 2024. The summaries came with addresses such as https://www.glassdoor.com/Interview/Clipboard-Interview-E2305678-RVW104239039.htm and https://www.glassdoor.ca/Interview/Clipboard-Interview-E2305678-RVW69021478.htm, without saying which review is which. candidate reports
18. Study site data: `site/data/interview/revops-topics-1.js`, `site/data/interview/revops-topics-2.js` and the sheet `bizops` in `site/data/paths.js`, and a search of the site for Slack bots and competitor tracking, 2026-12-23. local file

Searches with no result (2026-12-23): no candidate report for this title; no Reddit thread; "Clipboard Health 面经" found only an engineering phone screen on 1point3acres; no page says who joins the walkthrough.
