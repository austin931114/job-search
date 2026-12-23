# Applied: behavioral prompts and story gaps (2026-12-23)

What was changed on the site and in the story bank from `coverage-behavioral.md` (sections 7 and 8), with four smaller inputs: `coverage-pm-controls.md` (gap G4 and the rows marked Flag), `coverage-pm-implementation.md` (ranked gaps 2, 4, 17 and 18, written here as G2, G4, G17, G18) and `coverage-supply.md` (gap 10, written here as G10).

Files changed: `site/data/behavioral.js`, `site/behavioral.html`, `career-data/interview-prep/story-bank.md`. No model answer describes an event in the owner's life: every model uses placeholders in brackets.

## Change log

One line per change: file | item id | what changed | gap id | kind.

### New clusters

- behavioral.js | cluster `conflict` | added: "A conflict with a coworker or another team" (all-b07 and pm-s13; no cluster fitted a conflict with another team) | coverage-behavioral:G3 | added cluster
- behavioral.js | cluster `lead-team` | added: "Leading people, and someone who struggled" (all-b08, pm-s15, pm-s16) | coverage-behavioral:G5 | added cluster
- behavioral.js | cluster `strengths` | added: "Your strengths, and how others judge your work" (all-b11, pm-s18, pm-s19) | coverage-behavioral:G9 | added cluster
- behavioral.js | cluster `ethics` | added: "Doing the right thing when it costs you" (all-b12) | coverage-behavioral:G10 | added cluster
- behavioral.js | cluster `ai-use` | added: "AI tools in your own work" (all-b13) | coverage-behavioral:G11 | added cluster

### New prompts (each with tip, look, avoid, model, why and follow)

- behavioral.js | all-b05 | added "Your background is in data and AI engineering. Why do you want this kind of job?"; roles analyst, bi-ae, data-ai, dc-capacity, dc-tech, devops, pm (support and solutions have p12, as the note says); cluster why; More important; 3 follow-ups | coverage-behavioral:G1 | added prompt
- behavioral.js | all-b06 | added "Walk me through the most complex project or program you led, end to end."; all 9 roles; cluster proudest; More important; tip carries the scope warning (chain 30) and the draw-it probe (chain 2); 3 follow-ups (chains 17, 23, 14) | coverage-behavioral:G2 | added prompt
- behavioral.js | all-b07 | added "Tell me about a conflict with a coworker or another team. How did it end?"; all 9 roles; cluster conflict; More important; 3 follow-ups (chains 7, 3, 12) | coverage-behavioral:G3 | added prompt
- behavioral.js | all-b08 | added "Tell me about leading a team. Describe a time someone on it was struggling, and what you did."; all roles except dc-tech; cluster lead-team; More important; tip covers "What is your leadership style?"; 3 follow-ups (chain 6, chain 28, rows 91 and 179) | coverage-behavioral:G5 | added prompt
- behavioral.js | all-b09 | added "How would you describe the way you work with others, and the kind of team you do your best work in?"; all 9 roles; cluster diff-style; More important; tip covers splitting tasks in a group interview (Q63); 3 follow-ups (chain 3, chain 1, row 4) | coverage-behavioral:G7 | added prompt
- behavioral.js | all-b10 | added "Tell me about a time two important projects needed you at once, and you could not do both."; all 9 roles; cluster urgent; More important; 3 follow-ups (row 96, chain 24, chain 15) | coverage-behavioral:G8 | added prompt
- behavioral.js | all-b11 | added "What are your strengths, and why should we hire you?"; all 9 roles; cluster strengths; Less important; points to the weakness prompt; 2 follow-ups (rows 6 and 181) | coverage-behavioral:G9 | added prompt
- behavioral.js | all-b12 | added "Here is a situation where doing the right thing could cost you or the company. What do you do?"; all 9 roles; cluster ethics; Less important; the four reported cases (rows 8, 29, 109, 171) are in the tip; 3 follow-ups (chain 29, chain 27, row 172's "have you been in one") | coverage-behavioral:G10 | added prompt
- behavioral.js | all-b13 | added "How do you use AI in your work, and how do you know it helped?"; all 9 roles; cluster ai-use; Less important; names the subject AI tools, in the interview and at work; 3 follow-ups (row 28, chain 26, row 26) | coverage-behavioral:G11 | added prompt
- behavioral.js | all-b14 | added "Tell me about a time you explained the same problem to engineers and to leaders."; all 9 roles; cluster explain; Less important; 3 follow-ups (chain 10, `pm-tpm-questions.md` row 40, how each group reacted) | coverage-behavioral:G16 | added prompt
- behavioral.js | all-b15 | added "Tell me about a time you had to give someone negative feedback."; all 9 roles; cluster feedback; Less important; 3 follow-ups (chain 9, chain 31, receiving feedback) | coverage-behavioral:G17 | added prompt
- behavioral.js | pm-s13 | added "Two senior leaders disagree, and your program needs a decision from them. What do you do?"; role pm; cluster conflict; Less important; 3 follow-ups (chain 18, what if they still cannot agree, have you been in one) | coverage-behavioral:G17 | added prompt
- behavioral.js | pm-s14 | added "Tell me about a project that went over its budget or its scope. What did you do?"; roles pm and dc-capacity (one prompt instead of pm-s14 plus dcc-b26); cluster bad-news; Less important; 3 follow-ups (chain 15, chain 23, own part) | coverage-behavioral:G17 | added prompt
- behavioral.js | pm-s15 | added "How would you describe your leadership style, when most of the people on your program do not report to you?"; role pm; cluster lead-team; More important; 3 follow-ups (C83's order, then two inferred) | coverage-pm-controls:G4 | added prompt
- behavioral.js | pm-s16 | added "Tell me about someone on your project, who did not report to you, whose work fell behind or who hurt the team's morale. What did you do?"; role pm; cluster lead-team; More important; 3 follow-ups, all inferred (the note says no report gives an order, and the tip says so) | coverage-pm-controls:G4 | added prompt
- behavioral.js | pm-s17 | added "Tell me about a time people resisted a change you led, or doubted that you knew enough. How did you earn their trust?"; roles pm and solutions; cluster influence; More important; 3 follow-ups | coverage-pm-controls:G4; coverage-pm-implementation:G4 (P34, user resistance, for the implementation family, which uses role solutions) | added prompt
- behavioral.js | pm-s18 | added "How would your teammates describe you?"; roles pm and solutions; cluster strengths; More important; tip also covers the written fit essay (P12); 3 follow-ups from the note's rank 2 chain (inferred there) | coverage-pm-implementation:G2 | added prompt
- behavioral.js | pm-s19 | added "How was your performance measured in your last role, and how much work did you own at once?"; roles pm and solutions; cluster strengths; More important; coaches an honest answer when you owned no revenue (P41); 3 follow-ups (P41, UB20, a missed measure) | coverage-pm-implementation:G2 | added prompt
- behavioral.js | pm-s20 | added "How do you manage an onshore team and an offshore team at the same time?"; role pm; cluster handover; Less important; method marked as our advice; 2 follow-ups | coverage-pm-implementation:G17 (P09) | added prompt
- behavioral.js | pm-s21 | added "What experience do you have with government contracts?"; role pm; cluster career-change; Less important (More important for federal contractor jobs); coaches an honest answer for someone without that experience; 3 follow-ups | coverage-pm-implementation:G18 (P13) | added prompt

The ids pm-s13 to pm-s15 that `coverage-pm-controls.md` suggested for its G4 were already used by coverage-behavioral G17, so its three prompts are pm-s15 to pm-s17. Its G17 suggestion of a pm-s16 on switching programs (Can skip) was not applied.

### Existing prompts deepened (a "follow" field added; nothing else changed unless stated)

- behavioral.js | all-b02 | follow: personal goals; managerial or technical track | coverage-behavioral:G17 | deepened prompt
- behavioral.js | all-b04 | follow: why change if you are happy (chain 8); culture memo, mission and values (chains 8 and 4); the next interviewer asks again (row 120) | coverage-behavioral:G1 | deepened prompt
- behavioral.js | pm-s02 | follow: the general "how do you manage it"; why 90 rather than 95 (chain 15); your role in the slip (chain 9) | coverage-behavioral:G13 | deepened prompt
- behavioral.js | dcc-b02 | follow: why that number; your role in the miss | coverage-behavioral:G13 | deepened prompt
- behavioral.js | pm-s03 | follow: what if that still does not work; and if not either (chain 16); outcome and what you would change | coverage-behavioral:G15 | deepened prompt
- behavioral.js | dcc-b14 | follow: the same ladder (chain 16); what you would do differently | coverage-behavioral:G15 | deepened prompt
- behavioral.js | pm-s05 | follow: decision processes and why (chain 22); a decision made without consulting anyone (`pm-tpm-questions.md` row 59); what would have shown you were wrong | coverage-behavioral:G12 | deepened prompt
- behavioral.js | sup-b10 | follow: as pm-s05, with "would you decide the same way now" | coverage-behavioral:G12 | deepened prompt
- behavioral.js | dcc-b11 | follow: as pm-s05, with "what would you do differently" | coverage-behavioral:G12 | deepened prompt
- behavioral.js | pm-s08 | follow: challenges, stakeholders and dependencies; why controversial and what earlier attempts missed; outcome and what you would change (chain 5) | coverage-behavioral:G6 | deepened prompt
- behavioral.js | dcc-b21 | follow: who had to agree and who resisted; outcome; a change that was needed but not worth the effort (row 137) | coverage-behavioral:G6 | deepened prompt
- behavioral.js | pm-s09 | follow: what exactly happened and your role, with the cost (chain 9); what you learned (chain 32); someone who failed you (chain 12). Also a new tip: prepare one failure story for about 20 minutes of questions (`pm-tpm-questions.md` chain 6) | coverage-behavioral:G4; coverage-pm-controls:Flag (row 104) | deepened prompt
- behavioral.js | dcc-b04 | follow: the same three, with the cost in its own terms | coverage-behavioral:G4 | deepened prompt
- behavioral.js | ana-b02 | follow: the same three | coverage-behavioral:G4 | deepened prompt
- behavioral.js | p03 | follow: the same three | coverage-behavioral:G4 | deepened prompt
- behavioral.js | cc-02 | follow: the same three | coverage-behavioral:G4 | deepened prompt
- behavioral.js | dct-b02 | follow: the same three | coverage-behavioral:G4 | deepened prompt
- behavioral.js | sef-p05 | follow: the same three | coverage-behavioral:G4 | deepened prompt
- behavioral.js | pm-s12 | follow: how you handled the ambiguity; a last-minute blocker (chain 21); the result and what you would do differently | coverage-behavioral:G14 | deepened prompt
- behavioral.js | dcc-b01 | follow: ambiguity; a last-minute blocker (chain 21) | coverage-behavioral:G14 | deepened prompt
- behavioral.js | p08 | follow: the best advice you have received (row 131); how long it took | coverage-behavioral:G17 | deepened prompt
- behavioral.js | dcc-b16 | follow: why speed mattered and what you learned; how it connects to the mission and values (chain 4); a decision before all the facts | coverage-behavioral:G17 | deepened prompt
- behavioral.js | p05 | follow: how you resolved it and what you learned (chain 31); saying no to a stakeholder (row 41); a demanding customer while your teams push back (row 105). Not asked for by section 7; added so that the prompt for the ninth most frequent type prepares its follow-ups too | top-10 check | deepened prompt

### Role reach

- behavioral.js | p05 | roles + pm, dc-capacity | coverage-behavioral:G18; coverage-pm-controls:Flag (rows 50, 94, 101) | role reach
- behavioral.js | dcc-b16 | roles + pm | coverage-behavioral:G18 and G17 | role reach
- behavioral.js | sef-p04 | roles + pm, dc-capacity | coverage-behavioral:G18 | role reach
- behavioral.js | sup-b10 | roles + pm, dc-capacity | coverage-behavioral:G18 | role reach
- behavioral.js | dcc-b10 | roles + pm | coverage-behavioral:G18; coverage-pm-controls:Flag (row 69) | role reach
- behavioral.js | sup-b11 | roles + pm, dc-capacity | coverage-behavioral:G18 | role reach
- behavioral.js | pm-s10 | roles + dc-capacity | coverage-behavioral:G18 | role reach
- behavioral.js | dcc-b22 | roles + pm | coverage-behavioral:G18 | role reach
- behavioral.js | dcc-b18 | roles + pm | coverage-behavioral:G18; coverage-pm-controls:Flag (row 64) | role reach
- behavioral.js | p08 | roles + pm | coverage-behavioral:G17 | role reach
- behavioral.js | sup-b17 | roles + pm | coverage-pm-controls:Flag (rows 50, 94, 101) | role reach
- behavioral.js | dcc-b15 | roles + pm (pm readers see the shared wording; its two variants are unchanged) | coverage-pm-controls:Flag (row 92; also its G8) | role reach
- behavioral.js | dcc-b04 | roles + pm | coverage-pm-controls:Flag (row 48) | role reach
- behavioral.js | dcc-b09 | roles + pm | coverage-pm-controls:Flag (row 48) | role reach
- behavioral.js | cc-07 | roles + pm (project controls titles route to role pm in paths.js) | coverage-pm-controls:Flag (C64) | role reach
- behavioral.js | ep-06 | roles + pm | coverage-pm-controls:Flag (C64) | role reach
- behavioral.js | sef-p05 | roles + pm | coverage-pm-controls:Flag (rows 67, 95, 104) | role reach
- behavioral.js | employer amazon | roles + dc-capacity, so the dc-capacity employer picker shows Amazon and its 16 values; values text unchanged | coverage-supply:G10 | role reach
- Not done: sup-b07 for pm (Flag row 52). It asks about an engineering task; the new shared all-b13 now gives pm readers an AI prompt with the same checks.

### Page change

- site/behavioral.html | `followList(p)` and containers `bFollow`, `dFollow` | a closed "Follow-ups to expect (n)" list, drawn only when a prompt has `follow`: under the prompt in the story builder (after the look box), under the listening list in the draft view (dc-tech), and after the answer checks in the story-bank run (data-ai, bi-ae). Each item shows the probe in bold, then what a good answer says. Checked in the browser on the pm, dc-tech, data-ai and dc-capacity (Amazon) pages; no console errors | coverage-behavioral:7 (structural point) | page change

### Story bank

- career-data/interview-prep/story-bank.md | section "## Stories still needed (2026-12-23)" | added 13 kinds of real event, most important first: the 12 of section 8, plus people you did not manage who resisted or doubted you (coverage-pm-controls G4) as item 9; then the three existing stories to deepen, and the facts to have ready (coverage-pm-implementation G2). Each names the question types it answers and the roles that ask it. No story was changed, and no personal detail was added. The section sits just before "## Stories", not at the end: career-ops `story-provenance-check.mjs` reports any text after the last story as malformed ("the readers stop at the heading"), and it did so when the section was at the end. Before "## Stories" the readers ignore it and the check is clean | coverage-behavioral:8; coverage-pm-controls:G4; coverage-pm-implementation:G2 | story gap

## Counts

- Prompts added: 20 (11 shared, all-b05 to all-b15; 9 role prompts, pm-s13 to pm-s21).
- Prompts deepened: 23 (a `follow` field on each; pm-s09 also got a tip).
- Prompts with follow-ups: 43 (the 20 new and the 23 deepened). The file had none before.
- Role reach: 17 prompts and 1 employer.
- Clusters added: 5.
- `node tools/subject-picks.js`: ran, wrote `site/data/picks.js` (196 subjects). Behavioral prompts belong to no subject, so it changed nothing of this work.
- `node check-data.js`: exit 1 with 17 problems, none from this work: `data/interview/devops-topics-5.js` and `data/interview/linux-topics-3.js` are not listed in `data/files.js`, and 15 new interview or guide items (`sup-ch-*`, `linux#sc-gitlab`, `linux#sc-oldver`) belong to no subject. Other sessions are writing those files. No problem names `behavioral.js`, `behavioral.html` or a dash. It counts 161 behavioral prompts: 136 before, 20 from this work, and sup-b18 to sup-b22, which another session added while this work ran.
- `node tests/serve-test.js`: 42 passed, 0 failed.

## The 10 most frequent dated question types, after this work

Covered means: a prompt with guidance that also prepares at least 3 of the 4 follow-up kinds (S own part, R result or number, L lesson, P how others saw it), in its look, tip, model or follow lists. The about-you type (rank 1) is judged as the coverage note judges about-you questions: each part the question asks for, with one result as proof.

| Rank | Question type | Prompt that now answers it (roles) | Kinds prepared | Covered? |
|---|---|---|---|---|
| 1 | Why this company or role | all-b04 (all but dc-tech), now with 3 follow-ups; all-b05 for "why this kind of job" (all but support and solutions, which have p12) | About-you parts with one result; follow-ups for why change, values and the repeated question | Covered |
| 2 | Complex or proudest project, end to end | all-b06 (all 9) | S (role, two decisions), R (KPIs follow-up), L (one thing you would change), P (difficult engineering manager follow-up) | Covered |
| 3 | Conflict with a coworker or team | all-b07 (all 9); pm-s13 for senior leaders (pm) | S (what you said), R (what was agreed, the result), L (what you do differently), P (each side told fairly) | Covered |
| 4 | Mistake or failure | pm-s09 (pm, support, devops), and the same follow-ups on dcc-b04, ana-b02, p03, cc-02, dct-b02, sef-p05 | S and R (what exactly happened, what it cost), L (follow-up), P (how fast you told the people affected) | Covered |
| 5 | Obstacle or hard problem | dcc-b16 (dc-capacity, now pm) with 3 follow-ups; ae-p05 (bi-ae) unchanged | S (first actions), P (how you communicated), L (what you changed; follow-up), R (the effect) | Covered |
| 6 | Leading people | all-b08 (all but dc-tech); pm-s15, pm-s16 for pm | S (your role, the help you gave), R (what changed), L (what you would do differently), P (how the team saw it) | Covered |
| 7 | A change you led, process improvement | pm-s08 (pm, support, devops), dcc-b21 (dc-capacity) | S (what you did differently from earlier attempts), R (measured saving), L (what you would change), P (who had to agree, who resisted) | Covered |
| 8 | Teamwork and collaboration | all-b09 (all 9) | S (habits with real examples, the colleague you helped), L (one thing you changed), P (what each partner role needs, alignment) | Covered |
| 9 | Difficult stakeholder | p05 (solutions, support, now pm and dc-capacity) with 3 follow-ups; dcc-b14 (dc-capacity) | S (how you listened), R (outcome, a number if you have one), L (what you learned), P (the cause in their view) | Covered |
| 10 | Competing priorities | all-b10 (all 9); dcc-b15 now also for pm | S (the rule you used), R (result with a number; "why that number"), L (what you would do differently), P (who you told, who made the call) | Covered |

## Still open

- A sourced study item on prioritization techniques (G8, row 96): not written, because the coverage note asks for sources first. all-b10's follow-up tells the reader to name only methods they have used. The coverage-pm-controls G8 block in pm-stakeholders belongs to another writer.
- Employer values for Meta, Apple, Nvidia, Netflix, Stripe, Intel and Anduril (G17): not added; their values pages must be read first.
- G17's general advice on hypotheticals ("then say whether you have been in one") went into the tips of all-b12 and pm-s13, not into the page's "how to use" list.
- pm-s01 is unchanged; all-b06 now carries the project walkthrough for every role.
- coverage-pm-implementation G2 also suggests a write exercise for a 500-word fit essay (`pm-w05`). Not added here: it belongs in an exercise file, which needs a subject. pm-s18's tip gives the structure meanwhile.
- coverage-supply G10 also suggests an Amazon row in the dc-capacity guide ("What is published"). Not done: guide files were out of scope.
- The Amazon entry has no dc-capacity post or about note, so dc-capacity readers see the posts of the pm, support and dc-tech roles, each marked with its role.

## Second pass: coverage-supply rows still open (2026-12-23)

Input: the rows that `applied-supply.md` left open for the behavioral page (its re-score table: Q17 and Q62; its "Not addressed" list: Q3, Q4, Q46 to Q48, Q53, Q63 to Q65, Q73, U53, U54, and the buyer ethics rows Q78, Q83, U19). Old scores are the ones in `coverage-supply.md`. `behavioral.js` was read fresh before the edit; prompts that other sessions added in the meantime are untouched.

### Change log

One line per change: file | item id | what changed | gap id | kind.

- behavioral.js | sef-p07 | roles + dc-capacity, + pm (advice you did not like at first, and used anyway) | coverage-supply:Q47 | role reach
- behavioral.js | pm-s15 | roles + dc-capacity (your leadership style, when most people do not report to you) | coverage-supply:Q48 | role reach
- behavioral.js | dcc-b15 | follow: how you plan your own work and stay organized; when you bring in stakeholders (C85 in coverage-pm-controls); why that order | coverage-supply:Q73 | deepened prompt
- behavioral.js | all-b02 | third follow-up: a five-minute introduction, and keeping to time when candidates take turns | coverage-supply:Q64 | deepened prompt
- behavioral.js | all-b12 | tip: one sentence names the three reported buyer cases (skip the quotes for a favored supplier, a gift or dinner, an off-site meeting), and one gives the usual rule shape (competitive quotes above a set amount, a written reason for a single source, limits on gifts), with "read the employer's own policy" | coverage-supply:Q78, Q83, U19 | deepened prompt
- behavioral.js | dcc-b26 | added "Tell me about a bottleneck you found in a process or a production line, and how you fixed it."; role dc-capacity; cluster simplify; theme key simple; More important; tip, look, avoid, model with placeholders, why, and 3 follow-ups that match 'Follow-up chain: the bottleneck you found' in the industrial engineering study guide section | coverage-supply:Q62 | added prompt

No prompt was added for a row that an existing prompt already answered. cb-04 was not given dc-capacity for Q47: it asks about feedback on code or a model.

### Re-scores

"This pass" means the change above. "First pass" means a change already logged earlier in this file, which `coverage-supply.md` was written before.

| Row | Question | Old score | New score | Prompt that answers it now (when) |
|---|---|---|---|---|
| Q3 | Why this particular Amazon org | Shallow | Covered | all-b04, with Amazon and its 16 values now in the dc-capacity employer picker (first pass, G10). The Amazon row in the dc-capacity interview guide section is still absent; guide files were out of scope |
| Q4 | A fast decision without enough data | Shallow | Covered | sup-b10 (a decision before you had all the facts, and how you checked it), Amazon, roles pm and dc-capacity, 3 follow-ups (first pass) |
| Q17 | Adapted to a changed task or a tight deadline | Shallow | Covered | sef-p04 (goal changed halfway) and pm-s10 (started before the goal was clear), both with dc-capacity (first pass); dcc-b16 for the deadline. The recorded video advice is in the dc-capacity interview guide section (the supply writer's pass) |
| Q46 | A time you led a project | Shallow | Covered | all-b06 (project end to end, all 9 roles) and all-b08 (leading a team), both with follow-ups (first pass) |
| Q47 | Tough feedback from a stakeholder | Shallow | Covered | sef-p07, now with dc-capacity and pm (this pass); all-b15's follow-up on feedback you received (first pass) |
| Q48 | Your leadership style | Missing | Covered | pm-s15, now with dc-capacity (this pass); all-b08's tip names the same question |
| Q53 | Why Amazon | Shallow | Covered | as Q3 |
| Q62 | A bottleneck you found and fixed | Shallow | Covered | dcc-b26 (this pass), with the study guide's bottleneck method and chain |
| Q63 | Teamwork: how to split many tasks | Shallow | Covered | all-b09's tip: split by strength and by dependency, one owner for each (first pass) |
| Q64 | Five minute self intro, in turns | Shallow | Covered | all-b02's new follow-up (this pass) |
| Q65 | Why should we hire you | Missing | Covered | all-b11 (strengths, and why should we hire you), all 9 roles (first pass) |
| Q73 | How you plan and stay organized | Shallow | Covered | dcc-b15's new follow-ups (this pass) |
| U53 | Motivate a teammate; manage conflict in a project | Shallow | Covered | all-b08 (someone on the team was struggling; all roles but dc-tech) and all-b07 (conflict; all 9 roles), both first pass |
| U54 | Managerial or technical career track | Missing | Covered | all-b02's follow-up on the managerial or technical track (first pass) |
| Q78 | Manager asks you to skip quotes for a favored supplier | Missing | Covered, at the level of method | all-b12's tip and model: one clarifying question, the decision, the rule, who you tell (this pass). No study guide text on purchasing policy |
| Q83 | Supplier offers a gift or dinner | Missing | Covered, at the level of method | as Q78 |
| U19 | Vendor suggests meeting off site | Missing | Covered, at the level of method | as Q78 |

### Counts and checks

- Behavioral prompts: 162 (161 before this pass, plus dcc-b26). Prompts with follow-ups: 45. Prompts for dc-capacity: 49 (46 before). Prompts for pm: 53.
- `node tools/subject-picks.js`: ran; wrote `site/data/picks.js` (208 subjects). Behavioral prompts belong to no subject.
- `node check-data.js`: exit 1 with 43 problems, none from this pass: six data files that other sessions are writing are not listed in `data/files.js` (`data/guide/changes.js`, five `data/interview/dataeng-*.js`), 33 `coding#*` items belong to no subject, and four ids from `coverage-pm-controls` (G5, C25, 55) are each named by two shared items, none of them in `behavioral.js`. No problem names `behavioral.js` or a dash. It counts 162 behavioral prompts.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- `behavioral.js` has no en dash or em dash.

### Still open after the second pass

- A buyer ethics section in the procurement study guide (competitive quote rules, written single-source reasons, gifts and conflicts of interest) would take Q78, Q83 and U19 past the level of method. Guide files were out of scope here.
- An Amazon row in the dc-capacity interview guide section (Q3, Q53), as listed above under G10.
