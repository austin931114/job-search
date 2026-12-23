# Fixes applied: revops practice questions, sales operations quiz and term cards (2026-12-23)

Files changed, and no others:

- `site/data/interview/revops-practice.js`: the 43 practice questions of the revops guide.
- `site/data/q/salesops.js`: the 43 quiz questions so-01 to so-43.
- `site/data/t/salesops.js`: the 40 sales operations term cards.

Fixes, in the order they were applied:

1. `revops_questions_check.md`: RD-1 to RD-40.
2. `revops_growth_and_terms_check.md`: RB-11 to RB-15, the cards.
3. `earlier_fixes_check.md`: RF-5, held, because RD-6 and RD-7 replace it.
4. The same wrong wording elsewhere in the three files: the close date example (RC-11 and RC-13 in `revops_pipeline_crm_check.md`), the old address of Google's sender guidelines (RA-22 in `revops_rounds_gtm_check.md`), the win rate and coverage rules, and a search for the words of every Current text that was replaced.

How the work was done:

- A script read every Current and Replacement block straight from the review notes, so no block was retyped.
- A short node script applied the fixes one at a time. Right before each edit it read the file again, and it wrote only when the Current text occurred exactly once. All 45 Current blocks occurred exactly once, and no Replacement was there before.
- The three same-wording changes (SW-1 to SW-3) were made with the Edit tool, after reading the lines again.
- No answer key (field a) changed. No git command that writes was run. The auto-sync hooks of other sessions committed these edits (commits 58228a4 and 3faa439).
- Two links that the fixes add were opened to check that they work. No other web page was opened.

## 1. The fixes

| Fix ID | File and place | Result | Note |
|---|---|---|---|
| RD-1 | revops-practice.js, P28 (medium), a | applied | Adds the batch condition: rows saved together in one batch are both created, and in different batches the rule catches the second row. 44 words before, 71 after. |
| RD-2 | revops-practice.js, P33 (medium), a | applied | "task orders" became "task or delivery orders", as quiz so-39 and the idiq card already say. |
| RD-3 | revops-practice.js, P40 (hard), a | applied | Adds queryAll, the 15 days in the Recycle Bin, and following a survivor that was merged away later. 30 words before, 79 after. |
| RD-4 | q/salesops.js, so-01, w[0] | applied | The note no longer says the owner does not decide the category, so it agrees with the explanation. |
| RD-5 | q/salesops.js, so-04, w[3] | applied | The note now explains where 87.5% comes from ($1,050,000 / $1,200,000) and why 1.0x is wrong. |
| RD-6 | q/salesops.js, so-17, e | applied | Names the HubSpot formula, won / (won + lost), and says Salesforce's page divides by all opportunities (12 / 29 = 41.4%). Applied just before RD-7, which adds the HubSpot link it names. |
| RD-7 | q/salesops.js, so-17, s | applied | New link https://blog.hubspot.com/sales/how-to-measure-your-sales-process. Opened on 2026-12-23: HTTP 200, and the page prints deals won divided by (deals won plus deals lost), times 100. |
| RD-8 | q/salesops.js, so-19, e | applied | Drops "In the practice data the true count was 50" and adds the rule for chained merges. |
| RD-9 | q/salesops.js, so-27, s | applied | The Salesforce win rate page became the HubSpot page. |
| RD-10 | q/salesops.js, so-32, q, and a new imp | applied | The stem now says both rows are saved together in one batch. New tag: analyst more. |
| RD-11 | q/salesops.js, so-34, w[0] | applied | The note now names a validation rule beside a universally required field. |
| RD-12 | q/salesops.js, so-38, s and imp | applied | The HubSpot link, and analyst less became more. |
| RD-13 | revops-practice.js, P10 (easy), imp | applied | less became more. |
| RD-14 | revops-practice.js, P11 (easy), imp | applied | less became more. |
| RD-15 | revops-practice.js, P23 (medium), imp | applied | less became skip. |
| RD-16 | revops-practice.js, P38 (hard), imp | applied | less became more. |
| RD-17 | q/salesops.js, so-14, imp | applied | analyst more became less. |
| RD-18 | q/salesops.js, so-16, imp | applied | analyst less became more. |
| RD-19 | q/salesops.js, so-20, imp | applied | analyst less became more. |
| RD-20 | q/salesops.js, so-23, imp | applied | analyst less became more. |
| RD-21 | q/salesops.js, so-42, imp | applied | Adds solutions less; analyst stays less. |
| RD-22 | q/salesops.js, so-01, new imp before q | applied | analyst less. |
| RD-23 | q/salesops.js, so-02, new imp before q | applied | analyst less. |
| RD-24 | q/salesops.js, so-03, new imp before q | applied | analyst less. |
| RD-25 | q/salesops.js, so-04, new imp before q | applied | analyst less. |
| RD-26 | q/salesops.js, so-05, new imp before q | applied | analyst less. |
| RD-27 | q/salesops.js, so-06, new imp before q | applied | analyst less. |
| RD-28 | q/salesops.js, so-07, new imp before q | applied | analyst less. |
| RD-29 | q/salesops.js, so-26, new imp before q | applied | analyst more. |
| RD-30 | q/salesops.js, so-27, new imp before q | applied | analyst more. |
| RD-31 | q/salesops.js, so-28, new imp before q | applied | analyst less. |
| RD-32 | q/salesops.js, so-29, new imp before q | applied | analyst less. |
| RD-33 | q/salesops.js, so-30, new imp before q | applied | analyst less. |
| RD-34 | q/salesops.js, so-31, new imp before q | applied | analyst less. |
| RD-35 | q/salesops.js, so-33, new imp before q | applied | analyst more. |
| RD-36 | q/salesops.js, so-34, new imp before q | applied | analyst more. |
| RD-37 | q/salesops.js, so-35, new imp before q | applied | analyst more. |
| RD-38 | q/salesops.js, so-36, new imp before q | applied | analyst less, solutions less. |
| RD-39 | q/salesops.js, so-37, new imp before q | applied | analyst more, solutions less. |
| RD-40 | q/salesops.js, so-43, new imp before q | applied | analyst less, solutions less. |
| RB-11 | t/salesops.js, card pipeline-coverage, short | applied | Coverage is now open pipeline divided by the revenue target for the period, with the part still left to close named as what some teams use partway through. |
| RB-12 | t/salesops.js, card matching-rule, test | applied | Duplicate rules also act when a user views a record that has duplicates; duplicate jobs scan existing records. |
| RB-13 | t/salesops.js, card fill-rate, test | applied | The unsourced churn claim became advice to ask what counts as filled and what the base is. |
| RB-14 | t/salesops.js, card capture-plan, short | applied | Adds "the solution" to what a capture plan covers. |
| RB-15 | t/salesops.js, card sam-gov, short | applied | Adds that contract award data is searched on SAM.gov since FPDS moved into it. |
| RF-5 | q/salesops.js, so-17, s | held | held: replaced by RD-6 and RD-7. RD-7 changed the same line to the HubSpot page, so RF-5's Current text no longer occurs. The Trailhead link was not added. |
| SW-1 | t/salesops.js, card validation-rule, ex (line 800) | adapted | Step 4a, the intent of RC-11 and RC-13 applied to the card. Old: `"ex": "A close date before the created date stops the save.",` New: `"ex": "A billing country that is not a valid two-letter code stops the save.",` Same fields, 10 words before, 13 after. |
| SW-2 | q/salesops.js, so-42, s | adapted | Step 4b, the address change of RA-22 applied to the quiz. Old: `"s": "https://support.google.com/a/answer/81126",` New: `"s": "https://support.google.com/mail/answer/81126",` Opened on 2026-12-23: HTTP 200, page title "Email sender guidelines - Gmail Help". This was the only copy of the old address in the three files. |
| SW-3 | q/salesops.js, so-18, e, first sentence | adapted | Step 4d, a copy of the claim RB-13 removed ("leads to churn"). Old: `"e": "Winning a customer you cannot serve leads to churn. B wins easily but fills fewer than half its shifts, and 3 of 5 customers left.` New: `"e": "In this data, low fill and churn go together: B wins easily but fills fewer than half its shifts, and 3 of 5 customers left.` The rest of the explanation, the options, the notes and the key are unchanged. See conflict 5. |

## 2. Conflicts settled

1. RF-5 against RD-6 and RD-7 (all three change the link of so-17). Settled as the instructions say: RD-6 and RD-7 applied, and RF-5 held as "held: replaced by RD-6 and RD-7".
2. RD-6 names "the linked HubSpot page", which exists only after RD-7. Both were applied in the same run, RD-6 first, as listed. The HubSpot page opens and prints the formula that RD-6 and the key use.
3. RD-21 and SW-2 both change so-42, but in different places (the imp block and the s line), so they do not overlap. Both are in.
4. RD-1 fixes in P28 the claim that rows saved at the same time are compared only with records already in Salesforce. The explanation of so-32 makes the same claim. RD-10 settled that question by putting the batch into the stem, and the review marks the so-32 explanation Correct, so the explanation was left as it is. The so-32 note on option 1 already says the second row is blocked if the first was saved before it.
5. SW-3 against the review row so-18 in `revops_questions_check.md`. That row marks the key and the explanation of so-18 Correct and says "the answer rests on the exhibit". Row C-11 in `revops_growth_and_terms_check.md` found no source that low fill leads to churn, which is why RB-13 replaced the card's sentence. The so-18 sentence "Winning a customer you cannot serve leads to churn." states that same link as a general rule. The smallest change that keeps both reviews true ties the sentence to the exhibit (segment A: 88% fill, 0 of 12 churned; segment B: 44% fill, 3 of 5 churned), so the answer still rests on the exhibit. If the owner prefers the old sentence, the exact old text is in row SW-3.
6. The rule that a model answer stays between 75 and 225 words. `revops-practice.js` holds no model answers; the guide's model answers are in `revops-topics-1.js` and `revops-topics-2.js`. Its practice answers have no length limit in `check-data.js`, and they run from 10 to 79 words after the fixes. No fix touched a model answer.
7. RB-11 and the example on the same card, "$9.6 million of pipeline against a $2.4 million gap is 4x coverage." The gap is the part of the quota still left to close, which is the version that the new short text names for partway through a period, and row C-02 found the example right. The example was left as it is.

No fix contradicted its own notes or a site rule, so nothing else was held.

## 3. The same wording elsewhere

### Fixed

- SW-1, SW-2 and SW-3 in the table above.

### Found, no change needed

The words of every replaced Current text were searched in all three files after the last edit.

- "saved at the same time" and "not with each other": P28 a (now fixed by RD-1) and so-32 e (see conflict 4).
- "two rows": the stem of P28 does not name a batch, but its answer now covers both cases. The so-32 stem now names one batch.
- "MasterRecordId" and "merged-away": P40 (RD-3) and so-19 (RD-8). so-19 now has the chain rule that RD-8 wrote, but not the 15 days or queryAll that RD-3 added to P40. Those are the reviewer's own two texts, so they were left as written.
- "universally required": the so-34 explanation says to make the field universally required to require a value on every save. That is advice, not the claim that only such a field makes a save fail, so it stays. The required-field card and P29 make no "only" claim either.
- "remaining quota": so-04 asks for the coverage of the remaining quota, and its explanation gives both versions of coverage, so it agrees with the coverage rule.
- "contract opportunities": the so-41 explanation already says the award data from FPDS is now in SAM.gov.
- "task order": no copy left. The idiq card and so-39 already say "task or delivery orders".
- No copy is left in the three files of "whose forecast", "do not follow", "true count", "survivor's ID", "old duplicates", "Low fill after", "the team and the price strategy", "close date before", "salesforce.com/sales/win-rate" or "support.google.com/a/".

### Win rate and coverage wording (step 4c)

Every place in the three files that gives a win rate or a coverage figure was read against the two rules. All agree after the fixes, so none needed a change beyond the fixes above.

- P1: 12 / (12 + 11), and it says the 6 open deals are left out. It states its base.
- P14, P38, so-27 and so-38: every deal is decided, and the rate is won over won plus lost, by count and by value.
- P30: it asks whether the definition changed first.
- so-17: after RD-6 and RD-7 it uses won / (won + lost), links HubSpot's formula, and says Salesforce's page divides by all opportunities (41.4% here). The note on option 0 ("That counts open deals as losses.") was left as the reviewers left it.
- so-18: the exhibit shows "52% (12 of 23)", won over won plus lost.
- Card win-rate: "Won deals divided by deals that closed, won or lost." It states its base, and its test asks which rate you use and over what period.
- P17, so-28 and the sales-velocity card: the win rate is given as an input, so no base is stated or needed.
- P16: "Coverage is 1,050,000 / 300,000 = 3.5x." The stem gives only the quota left, which is the version used partway through a period, so it agrees.
- so-04: see the list above.
- Card pipeline-coverage: after RB-11 it gives the target for the period first and the part still left to close as the version used partway through. See conflict 7 for its example.
- Card stage-conversion and so-26: counted on the same group of deals.

### Outside the three files (not edited, for whoever owns them)

- `research/36-solutions-gtm-verification-2026-12-23.md`, line 100 (row G-32): cites the Salesforce win rate page for so-17. RF-13 in `earlier_fixes_check.md` was to change that row only if RF-5 were applied. RF-5 was held, but RD-7 changed the same link to the HubSpot page, so the row now names a link that so-17 no longer uses.
- `research/36-solutions-gtm-verification-2026-12-23.md`, line 127: cites the old address https://support.google.com/a/answer/81126.
- `site/data/interview/revops-sources.js`, line 48: the guide's source sf_winrate still points to the Salesforce win rate page. RC-1 keeps it and adds that Salesforce divides by all qualified opportunities. That file belongs to the other fixer.
- The guide already has the billing country example (`revops-topics-2.js`, line 263) and the new Gmail address (`revops-sources.js`, line 81), so the card and the quiz now match it.

## 4. Tags after the fixes (step 5)

### Quiz questions in q/salesops.js

| Quiz | Roles | imp |
|---|---|---|
| so-01 | analyst | analyst: less |
| so-02 | analyst | analyst: less |
| so-03 | analyst | analyst: less |
| so-04 | analyst | analyst: less |
| so-05 | analyst | analyst: less |
| so-06 | analyst | analyst: less |
| so-07 | analyst | analyst: less |
| so-08 | analyst | analyst: more |
| so-09 | analyst | analyst: more |
| so-10 | analyst | analyst: more |
| so-11 | analyst | analyst: skip |
| so-12 | analyst | analyst: less |
| so-13 | analyst | analyst: more |
| so-14 | analyst | analyst: less |
| so-15 | analyst | analyst: more |
| so-16 | analyst | analyst: more |
| so-17 | analyst | analyst: more |
| so-18 | analyst | analyst: more |
| so-19 | analyst | analyst: more |
| so-20 | analyst | analyst: more |
| so-21 | analyst | analyst: less |
| so-22 | analyst | analyst: more |
| so-23 | analyst | analyst: more |
| so-24 | analyst | analyst: more |
| so-25 | analyst | analyst: more |
| so-26 | analyst | analyst: more |
| so-27 | analyst | analyst: more |
| so-28 | analyst | analyst: less |
| so-29 | analyst | analyst: less |
| so-30 | analyst | analyst: less |
| so-31 | analyst | analyst: less |
| so-32 | analyst | analyst: more |
| so-33 | analyst | analyst: more |
| so-34 | analyst | analyst: more |
| so-35 | analyst | analyst: more |
| so-36 | analyst, solutions | analyst: less, solutions: less |
| so-37 | analyst, solutions | analyst: more, solutions: less |
| so-38 | analyst | analyst: more |
| so-39 | analyst | analyst: less |
| so-40 | analyst | analyst: less |
| so-41 | analyst | analyst: less |
| so-42 | analyst, solutions | analyst: less, solutions: less |
| so-43 | analyst, solutions | analyst: less, solutions: less |

Totals: all 43 questions have a tag for each of their roles. Analyst: 22 more, 20 less, 1 skip. Solutions (4 questions): 4 less.

### Practice questions in revops-practice.js

| Practice | Level | imp | Question |
|---|---|---|---|
| P1 | easy | more | 12 deals were won, 11 were lost, and 6 are still open. What is the win rate? |
| P2 | easy | more | Before you count "customers" in a file, what do you ask? |
| P3 | easy | more | What is a dry run? |
| P4 | easy | more | What is an External ID for? |
| P5 | easy | less | What is the difference between a lead and a contact in Salesforce? |
| P6 | easy | less | What is a forecast category? |
| P7 | easy | less | What is a sandbox, and which kinds hold a copy of the data? |
| P8 | easy | less | What does round robin mean in lead routing? |
| P9 | easy | more | What is enrichment? |
| P10 | easy | more | What is PWin? |
| P11 | easy | more | What is a gate review? |
| P12 | easy | less | Which three email checks must a bulk sender set up for Gmail? |
| P13 | easy | skip | What is OTE? |
| P14 | medium | more | 4 small deals of $50K each were won and 1 deal of $1M was lost. What is the win rate by count, and by value? |
| P15 | medium | more | 200 deals entered Discovery, 80 reached Proposal, and 30 of those were won. Give the conversion of each step, and from Discovery to won. |
| P16 | medium | less | A seller has $300,000 of quota left and $1,050,000 of open pipeline. Their win rate is 25%. Is the coverage enough? |
| P17 | medium | less | 150 qualified deals, an average deal of $1,000, a win rate of 25% and a 30-day cycle. What is the sales velocity? |
| P18 | medium | less | The forecast was $2.0M and the actual was $1.7M. What is the error? |
| P19 | medium | less | Closed is $400K and Commit is $300K. What does a cumulative rollup show for Commit? |
| P20 | medium | less | Three deals: $100K at 75%, $50K at 90% and $200K at 10%. What is the weighted pipeline? |
| P21 | medium | less | The target is $9.6M, the quota is $960K, and sellers reach 80% of quota on average. How many fully ramped sellers do you need? |
| P22 | medium | less | Three sellers get leads with weights 1, 1 and 0.5. What share does each get? |
| P23 | medium | skip | One facility exists 7 times in Salesforce. How many merges does it take? And in HubSpot? |
| P24 | medium | more | Your nightly upsert on an External ID returns status 300 for one record. What does it mean? |
| P25 | medium | more | A duplicate rule is set to allow the save with an alert. Your API script inserts a record that matches. What happens? |
| P26 | medium | more | Your script changes the owner of 5,000 accounts through the API. What happens to their contacts and open deals? |
| P27 | medium | more | Two accounts have the same website. Are they duplicates? |
| P28 | medium | more | Your load file has the same new facility on two rows. A duplicate rule is active. What happens? |
| P29 | medium | more | A field is required on the page layout. Does an integration have to fill it? |
| P30 | medium | more | The win rate rose from 20% to 30%. Name three things to check before you call it good news. |
| P31 | medium | more | You want to compare a new prompt with the old one. What makes the test fair? |
| P32 | medium | less | 1,000 emails were sent, 200 bounced, and 40 people replied. What is the reply rate? |
| P33 | medium | less | What is an IDIQ contract, and why can its award bring little money at first? |
| P34 | medium | less | What do the Pink, Red and Gold teams check? |
| P35 | hard | less | Target $12M, quota $1M, sellers reach 80% on average, 10 ramped sellers today. New sellers sell little for 6 months. How many must you hire in January? |
| P36 | hard | less | Closed $400K, Commit $300K and Best Case $200K. In past quarters 85% of Commit and 40% of Best Case closed. What is your forecast? |
| P37 | hard | less | Two quarters had forecast errors of 17.6% and 5.0% of the actual, ignoring the sign. What is the MAPE? |
| P38 | hard | more | 10 bids were decided: 4 won, worth $20M, $5M, $5M and $2M, and 6 lost, worth $40M in total. Give the win rate by count and by value. |
| P39 | hard | more | A new location of a chain comes in. Rotation says Rep B, but Rep A owns the chain's other five locations. Who gets it? |
| P40 | hard | more | After a merge job, activity rows still point to the merged-away account IDs. How do you count active customers? |
| P41 | hard | more | An AI step got 10 of 10 labeled sales notes right, and the team calls it 100% accurate. What do you say? |
| P42 | hard | more | In the walkthrough you change a routing rule live. You expected about 10 accounts to move, but the dry run says 900. What now? |
| P43 | hard | more | Leaders want a weekly pipeline update drafted by an AI tool. What must happen before it goes out? |

Totals: 23 more, 18 less, 2 skip (before the fixes: 20 more, 22 less, 1 skip).

## 5. Checks, before and after

- `node check-data.js`, run from the repository root.
  - Before the first edit: 81 problems.
  - After the last edit: 56 problems.
  - No line names any of the three files, before or after.
  - The lines that changed come from other sessions' work: 25 fewer "source qb2_... is not used" lines for the se guide; a new note for a guide named oa; 216 subjects instead of 208; and 44 more questions and 19 more terms. The new note "19 terms have a topic with no guide section" is about those 19 new terms: all 19 have the topic oatests, and none is a sales operations card.
  - The revops line is the same before and after: 27 topics, 27 model answers, 0 scenarios, 43 practice questions, 69 sources.
- Each changed file was loaded with node's vm module in a context of `{ window: {} }`. The practice file was loaded after the guide files it extends (revops-sources, revops-review, revops-topics-1, revops-topics-2).
  - `q/salesops.js` loads 43 questions. Every a indexes an option, w has one entry per option, the right options have empty notes, every wrong option has a note, and every question has a tag for each of its roles.
  - `t/salesops.js` loads 40 cards, with no repeated id.
  - `revops-practice.js` loads 43 practice questions, each with a level, an imp of more, less or skip, a q and an a.
  - None of the three files has an em dash, an en dash or a [[key]].
- `node /private/tmp/claude-501/s/096910243036/scratchpad/render.js revops`. Before: "hits: 0", length 267176. After: "hits: 0", length 267593.
- Links opened: the two new links, as listed under RD-7 and SW-2. Both answer HTTP 200.
- Not run, as asked: `tools/subject-picks.js` and `serve.js`.

## 6. Counts per result

| Result | RD, RB and RF fixes (46) | Same-wording changes (3) | All (49) |
|---|---|---|---|
| applied | 45 | 0 | 45 |
| adapted | 0 | 3 | 3 |
| already done | 0 | 0 | 0 |
| held | 1 (RF-5) | 0 | 1 |
| other fixer | 0 | 0 | 0 |
