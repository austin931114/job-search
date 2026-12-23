# Fixes from the question bank, round 2, editor F1 (se-topics-2.js, the solutions exercises and one prompt)

Written 2026-12-23. A short second round of fixes for eight rows of the question bank. The places are four topics of `site/data/interview/se-topics-2.js` (`sfdc`, `coding`, `learning`, `decomp`), new `qb5_` keys in `site/data/interview/se-sources.js`, five exercises added at the end of `site/data/scen/solution-rounds.js`, and one prompt added after `sef-p14` in `site/data/behavioral.js`. Row IDs are those of the question files in this folder. Every platform or API fact was checked on an official page, opened with a fetch on 2026-12-23. All code was run before it went in: Python with `python3 -I`, JavaScript with node v20.20.2, from a scratch folder, with nothing installed. No spoken answer (`a`) was changed.

## 1. Changes, by row

| Row | Item | What was added | Sources |
|---|---|---|---|
| PD-38 | se#t-sfdc | `what` now names page components and Flow. Table rows "Flow" (a record-triggered flow before the save for a fast field update, or after it for related records and actions; Apex triggers for a busy object with complex logic or large volumes) and "Lightning Web Components" (HTML, JavaScript and CSS on web standards; Lightning Data Service for single records with a cache that all components share; Apex for several records in one transaction). Check 1 now names the units on record-triggered flows and on Lightning web components and Salesforce data. Break: a flow and an Apex trigger as two entry points on one object. 3 rows: how a component gets and saves data; when it calls Apex (`@AuraEnabled`, cacheable for `@wire`, no data changes in a cacheable method, imperative calls to save, `refreshApex`); Flow or an Apex trigger | qb5_sf_lwc, qb5_sf_lds, qb5_sf_lwcapex, qb5_sf_flow, qb5_sf_rta |
| PD-39 | se#t-sfdc | Table row "Profiles and permission sets" (object permissions, field-level security, one profile and several permission sets and permission set groups). More item "Two layers of access": object and field permissions against record sharing; an org-wide default never gives more than the object permission; Salesforce recommends permission sets; Apex in user mode by default from API version 67.0. Break: a field hidden only on the page layout. 2 rows: the record opens but one field is missing; a component that calls Apex shows a field that the user should not see | qb5_sf_obj, qb5_sf_fls, qb5_sf_rec, qb5_sf_umode |
| FD-13 | behavioral `sef-p15` | New prompt, role `solutions`, cluster `diff-style`: "Which habit in a coworker makes work hardest for you, and how do you work with someone who has it?" A tip, 4 things to look for, 2 to avoid (a trait that points at a group of people; running the person down), why tagged Less important, 2 follow-ups. The wording is our own | src: the Palantir report of February 2025 behind FD-13 |
| FD-33 | exercise `sef-s21` | "Rainwater in the dips of a field": an original story, 5 examples, a hint, 5 checks, a model with the slow way (`trapped_slow`) and two pointers (`trapped`, one pass, constant memory), the result, an explanation with the peak method and the grid follow-up (a heap of border squares), and why it is Less important (Palantir, Scale AI and Decagon ask classic problems; a Palantir report asked for the grid version). The scenario says O(n) time and O(1) extra memory, which also puts it in the subject code-puzzle | basis original; bank row FD-33 |
| FD-34 | se#t-coding | 3 rows after "Which classes would you make, and why?": draw the class diagram first (a box with name, fields and methods; a line with how many, such as one Game has two to six Players); is-a against has-a, with the sentence test; why composition is usually the safer default. `see` adds coding#t-classes | qb5_uml, qb5_isa, qb5_gamma, qb2_pal_class |
| FD-53 | se#t-learning | More item "A research paper round" (Less important unless a loop names it; read in passes). The paper row is improved (a first pass of about ten minutes), and 5 rows follow it: the claim, the baseline (explained), the ablation (explained), the weak spots (leakage, one run without error bars), and a test on the customer's own cases, which names Testing an AI feature (`see` adds se#t-evals). New exercise `sef-l02`, "A research paper in fifteen minutes": a short paper that we made up (no real paper's text), 5 questions, 8 checks, 3 rubric items and a model answer of 249 words | qb5_keshav, qb5_glossary, qb5_skl_leak, qb2_scale_paper; exercise src: Keshav |
| FD-65, FD-81 | exercise `sef-s22`; se#t-coding | Exercise "Orders on a page: loading, error, empty, then a filter": plain JavaScript; the state logic in two pure functions, `next(state, event)` and `view(state)`, tested with node's own `assert`; Part 2 adds a filter by customer name. 9 checks, one of which fails when data goes into the page as HTML. Tagged Less important, and More important when the posting names React or front-end work (in the explanation). In se#t-coding: more item "Front-end tasks" with the same tag, naming the exercise; row "Is setState synchronous?" (a request that React queues; the new value on the next render; batching, also in timers and promises since React 18; the updater function). `see` adds web#t-code-js | qb5_react_state, qb5_react_class, qb5_react18, qb5_mis_react, qb5_mis_react2, c_stripe; exercise src: MDN, Using the Fetch API |
| PX-75 | exercises `sef-d13`, `sef-d14`; se#t-decomp | "When AI tools do what your product did" (contract templates that a free chatbot now replaces) and "A subway line too full to board" (morning crowding on one line). Same format as `sef-d07` to `sef-d12`, original wording, tagged Less important. In se#t-decomp, "Shapes in recent reports" adds city problems and a business whose main product AI has replaced, and "Practice each shape" names both exercises as Less important | ac_palds; exercise src: Palantir's page on open-ended questions |

## 2. New sources in se-sources.js (20 keys, all cited)

| Key | Page | Supports |
|---|---|---|
| qb5_sf_lwc | Trailhead, Discover Lightning Web Components | Built on web standards; a JavaScript file, an HTML file and optional CSS |
| qb5_sf_lds | Trailhead, Use Lightning Data Service to Work with Data | Preferred way to work with data; a shared cache; base components and wire adapters; LDS functions for single records; Apex for a transaction over several records |
| qb5_sf_lwcapex | Trailhead, Use Apex to Work with Data | `@AuraEnabled`; cacheable for `@wire`; no data changes in a cacheable method; imperative calls to change records; `refreshApex`; LDS updates do not reach data cached by Apex |
| qb5_sf_flow | Trailhead, the unit on getting started with record-triggered flows | Created, updated or deleted; fast field updates before the save; actions and related records after it |
| qb5_sf_rta | Salesforce Architects, record-triggered automation decision guide | Automation density; one entry point for each object; do not mix Flow and Apex triggers on one object; Apex needs skilled developers to test and maintain it, and scales better with large volumes. The page shows no date |
| qb5_sf_obj | Trailhead, Control Access to Objects | One profile for each user; several permission sets and permission set groups; Salesforce recommends permission sets for object permissions |
| qb5_sf_fls | Trailhead, Control Access to Fields | Field-level security controls a field everywhere, page layouts only on detail and edit pages |
| qb5_sf_rec | Trailhead, Control Access to Records | Org-wide defaults never give more access than the object permission |
| qb5_sf_umode | Trailhead, Discover What's New with Platform Sharing and Visibility for Winter '27 | Apex saved at API 67.0 or later runs queries and saves in user mode unless it states system mode; earlier versions default to system mode |
| qb5_react_state | react.dev, useState | The set function updates the state for the next render; batching; updater functions |
| qb5_react_class | react.dev, Component | setState enqueues changes and is a request, not an immediate command |
| qb5_react18 | react.dev blog, React v18.0 (March 2022) | Automatic batching in timeouts, promises and native event handlers |
| qb5_uml | IBM Developer, The class diagram (Donald Bell, October 2023) | A class in three parts; inheritance; multiplicity; aggregation and composition |
| qb5_isa | Microsoft Learn, inheritance in C# | Inheritance is an is-a relationship |
| qb5_gamma | Artima, interview with Erich Gamma (June 2005) | Favor composition over inheritance; inheritance ties the subclass to its parent |
| qb5_keshav | S. Keshav, How to Read a Paper (2007), course copy at Stanford | Three passes; 5 to 10 minutes for the first; up to an hour for the second; axes and error bars |
| qb5_glossary | Google machine learning glossary | Definitions of baseline and ablation |
| qb5_skl_leak | scikit-learn, common pitfalls | Data leakage gives estimates that are too optimistic |
| qb5_mis_react | Taro, Mistral AI applied AI engineer, June 2026 | A chat website in React, and React state (bank row FD-65; see section 5) |
| qb5_mis_react2 | Taro, Mistral AI applied AI engineer, August 2026 | The same (bank row FD-65; see section 5) |

## 3. Code that was run

- `sef-s21`: the model as stored in the file was run with `python3 -I`. The five examples give 7, 8, 1, 0 and 0, and `trapped` agrees with `trapped_slow` on 20,000 random lists. A check that the sentence in the explanation holds (when the left end is lower, a point on the right is higher than everything seen on the left) passed on 20,000 lists. The peak method and the grid follow-up were also written and tested: the grid version agrees with a brute force method on 3,000 random grids.
- `sef-s22`: the model as stored in the file prints "All 6 tests passed." with node. Its browser part was also run in node with a fake page and a fake fetch, in 13 checks: a 500 shows the error and Try again, a lost network shows an error, Try again then loads the rows, the filter ignores case, a filter with no match and an empty list each show their sentence.
- All five exercises pass the checks of `check-data.js`, and each model answer passes its own checks.

## 4. Subject placements

Computed in memory with `load` and `compute` of `tools/subject-picks.js`. `site/data/picks.js` was not written.

| Item | Subject now | Suggestion |
|---|---|---|
| sef-s21 | code-puzzle (its scenario matches the pattern `O\(`) | Keep |
| sef-s22 | code-data (by `rest`) | Keep: se#t-coding, which code-data reads, names it |
| sef-d13, sef-d14 | vague (by `all: decomp`) | Keep |
| sef-l02 | rounds-solutions (by `all: seloop`) | Add it to `ex` of the subject explain, next to sef-l01 |
| sef-p15 | Behavioral prompts take no subject | None |

## 5. Not verified, and open

- The two Mistral reports (`qb5_mis_react`, `qb5_mis_react2`) could not be opened again: the fetch returned HTTP 429 for both on 2026-12-23. Their titles and the setState question rest on bank row FD-65 in `fde_strategist.md`, which does not say which of the two reports had the setState question. So the site says only "in reports from June and August 2026".
- No fact rests on developer.salesforce.com.
- The author's own copy of the Keshav paper did not resolve, and the copy in the ACM library failed with an SSL error. The course copy at Stanford was read instead.
- se#t-algo, which is not in these files, lists the puzzle exercises by title. It could name "Rainwater in the dips of a field" too.
- The longer guide in `private/solutions-fde-guide/` was not changed.
- `node check-data.js` reports one problem, `data/picks.js: out of date`, which goes away with `node tools/subject-picks.js`.
