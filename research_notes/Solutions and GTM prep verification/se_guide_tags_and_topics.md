# SE guide: tag changes and new topics (2026-12-23)

> **Later the same day (2026-12-23):** [research note 45](../../research/45-question-bank-solutions-gtm-2026-12-23.md) scored 417 questions reported from 2024 to 2026 against the site and changed some tags recorded here: `rfp`, `upset`, `fit` and `change` went from Can skip to Less important, and `teach`, `assessment`, `learning` and `aicoding` from Less to More important. Where this file and note 45 differ, use note 45 and the site.

This log covers the solutions engineer interview guide (`site/interview.html?guide=se`). It lists each tag change and the count behind it, each new topic, and each new source.

**Where the counts come from.** Most counts come from two notes in this folder:
- `coverage_se_presales.md`, cited on the site as `tally_se`;
- `coverage_fde_implementation.md`, cited as `tally_fde`.

The older counts come from note 31 (`research/31-solutions-and-forward-deployed-interviews-2026-12-22.md`), cited as `tally`.

**How the tags are explained.** Each topic below now has a `why` field, which the page shows as "Why this tag". That covers every topic whose tag changed, every topic that kept its tag but got new text, and the five new topics. In those topics the old "Why this tag" item inside `more` was removed. Other topics still keep it inside `more`; see section 8.

## 1. Tag changes

| Topic | Old tag, new tag | Count | Where the count is |
|---|---|---|---|
| `pilot`, Planning a proof of concept (se-topics-1.js) | More important, now Less important | Only 2 of the 20 SE loops that print their steps ask about a proof of concept that you ran (Backblaze, Deepgram). The counts of 10 named FDE employers and 24 implementation employers found no such question. Proofs of concept are named in 60% of SE postings and 19% of FDE postings. The text says to treat it as More important for Backblaze and for strategist jobs like Cursor's | coverage_se_presales.md, section 1 and its Recommended tag table; coverage_fde_implementation.md; note 31 |
| `rfp`, Security questionnaires and requests for proposal (se-topics-1.js) | Less important, now Can skip | 0 of 20 SE loops have a round on it. It shows up only as one essay on an application form and as one duty in a posting. 2% and 3% of SE postings name it. Managers rate it 5.8 of 10 | coverage_se_presales.md, Recommended tag; note 31; the Bright Dynamics survey |
| `upset`, The upset customer (se-topics-1.js) | Less important, now Can skip | 0 of 20 SE loops; no implementation or integration report names one. It comes only from forward deployed and customer success sources: 4 of 76 reports, 9 of 54 jobs. The text keeps it for customer success jobs and for the role plays at 3 of 24 implementation employers | coverage_se_presales.md, "Site items" table; coverage_fde_implementation.md, section 3b; note 31 |
| `fit`, What fits into two weeks (se-topics-2.js) | Less important, now Can skip | 1 of 10 named FDE employers (Stripe, from a prep guide). None in the SE, partner, presales or GTM sources | coverage_fde_implementation.md, section 1; coverage_se_presales.md |
| `change`, When they change the problem halfway (se-topics-2.js) | Less important, now Can skip | 3 of 76 reports. 0 of 20 SE loops and 0 of 8 GTM loops | note 31; coverage_se_presales.md, "Site items" table |
| `unfamiliar`, Working in code you did not write (se-topics-2.js) | Less important, now More important | 5 of 10 named FDE employers (Palantir, Scale AI, Honeycomb, Ramp, Anthropic), and at least 6 of 45 FDE reports. 0 of 20 SE loops and 0 of 24 SA reports, so the text says SE candidates can leave it for later | coverage_fde_implementation.md, section 1; note 31; coverage_se_presales.md |
| `impl`, Implementation and onboarding (se-topics-2.js) | Less important, now More important | Engineers, consultants and specialists (24 employers): a case, take-home or work sample at 12, presenting one at 7, a mock customer call at 3. Analysts (8 employers): a SQL test at 6, an Excel test at 4 | coverage_fde_implementation.md, section 3 |

## 2. Tags kept, with new text

Each of these stays Less important and got a `why`:
- **`algo`, When the coding round is a puzzle.** The FDE facts stay. Added: 0 of 20 SE loops, 0 of 24 SA reports, 0 of 8 GTM loops, and no implementation or integration report. Also GrowthBook, whose posting promises no algorithm puzzles. The text says to skip it outside FDE jobs.
- **`assessment`, Online tests.**
  - `what` now names personality tests.
  - The `why` adds three things: the 3 of 10 FDE employers with a timed coding test (ElevenLabs, Palantir, Salesforce); 0 of 20 SE loops; and Veeva, which requires a personality test in all 22 of its presales consultant postings that print steps.
  - Table: a Veeva personality row (about 30 minutes, within 3 days, before any interview, from the Site Solutions posting), plus ElevenLabs (60 minutes on CodeSignal) and Salesforce (HackerRank, one report) in the timed code row. Also a Shopify row: an online assessment, then a craft assessment, neither described in the posting.
- **`strategist`, Deployment strategist and deployment manager.**
  - The `why` explains the tag: Mistral prints its steps; Palantir prints none for strategists, only a timeline for students and new graduates.
  - Table: the one Palantir row became three:
    - Palantir's printed steps for students and new graduates (from se_guide_part2_facts.md);
    - what strategists report, including the recent take-home build in Foundry with a short video;
    - Palantir's partner firms, which run their own interviews. The two partner-firm reports, both for engineering titles, had live coding or a coding project in Foundry.
  - `more`: "Foundry deployment strategist" is a title some partner firms use, while Palantir's own postings say deployment strategist. Unit8's US posting asked for skill with Foundry and AIP.
  - Pay: Palantir in Chicago pays deployment strategists $110,000 to $170,000 and FDSEs $135,000 to $200,000, both with possible stock; Unit8 paid $130,000 to $180,000 before the posting was removed in October 2026.
  - New check: build a small Foundry demo and record a short video for Palantir; have a small Foundry project for partner firms.
- **`learning`, Learning something new in front of them.** It is a round mainly at Palantir (1 of 10 FDE employers). GTM engineer hiring measures it too: Clay's hiring guide, and a Clay posting that expects your skill with Clay to grow during the interviews.
- **`teach`, Teach me something in three minutes.** No SE loop has it as a round of its own (0 of 20), but it comes up as a question. Move it up for enablement jobs, where it is in 4 of 12 sources.
- **`evals`, Testing an AI feature.** The old facts, plus 0 of 20 SE loops. The text says to skip it for SE jobs unless the employer sells AI.
- **`trial`, The trial day.** 3 of 8 GTM engineer loops have a work trial: HUD 5 days, Weave 3 to 5 paid days, Reason (listed before as Folsom AI) 1 to 3 paid days in person. None of the 10 named FDE employers has one. 2 of 24 implementation employers have a paid day or a day of shadowing.

Other text added:
- **`screen`, The technical talk without code** (stays More important).
  - New break: the wrong balance between technical depth and selling. With a missing experience, it is one of the two reasons for a no that come up most in the presales count. It cites the two Google customer engineer threads (2019, 2020).
  - New check: say a point once for an engineer and once for an executive, then switch.
- **`aicoding`, Coding with an AI assistant.** New `more` item, marked Less important: recorded interviews and AI notetakers.
  - Talkdesk's form asks for consent to record and transcribe with BrightHire, and says that saying no does not affect the candidacy.
  - Lumana forbids real-time AI help, transcription or answer prompts without its prior permission.
- **`leaveout`, What you can leave out.** The personality row now says that just under 20% of managers use these tests, but that a test an employer requires is not optional. It names Veeva, Shopify's online assessment, AWS's work style test and Google's general cognitive ability interview for customer engineers.
- **`impl`, in addition to the tag.**
  - New terms: `pivot`, `xlookup`. New see link: `bi#t-sql`.
  - `more`: a count table by title (analysts of 8, engineers and consultants of 24), plus what employers print. Ashby prints a take-home, then a 30-minute deep dive, with a 60-minute mock call in 2 of its 4 postings. Agave prints a 30-minute mock onboarding call, and MeridianLink a possible exercise for the job.
  - Also in `more`: a note that postings name mapping data, going live and troubleshooting, but no report tests them. The private take-home description is kept, still without a name or link.
  - Two new checks: a timed SQL and Excel test for analyst titles, and a case presented in 10 minutes for engineer titles.
- **`lead` in se-sources.js.** It now names associate SEs, partner solutions architects, integration engineers, delivery consultants and product enablement engineers.

## 3. New topics

All five are in group `similar` in se-topics-2.js, placed after `strategist`.

| id and title | Tag | Evidence | Subject |
|---|---|---|---|
| `junior`, Associate or junior solutions engineer | Less important | 0 of 5 junior employers print steps. Reports exist for 2 employers (Talkdesk, Salesforce), and both had a recruiter, a hiring manager, a panel demo or case, and a current SE to help prepare. 0 of 2 had a coding or design round. Part of the Salesforce reports is from 2017 and 2018. Talkdesk's own hiring page gives the general order (coverage_se_presales.md, section 2) | `rounds-solutions` |
| `partner`, Partner solutions architect | Less important (More important when you apply for the title) | 2 of 24 partner employers print steps (Databricks in 1 of its 4 partner postings, Glean one step). Shopify prints its steps on its own site. 0 of these partner sources has a mock discovery call or a buyer demo. AWS is about 80% behavioral, but that rests on one 2022 reply (coverage_se_presales.md, section 4). Shopify facts come only from Shopify's own posting; there is no Shopify content from candidates and no mention of its NDA | `rounds-similar` |
| `integration`, Integration engineer | More important | A build against an API at 5 of 7 integration employers (Blend, Heidi Health, Stripe, InsideTrack, Unqork), plus 4 reports with no employer named. Recruiter 3 of 7, presentation 2 of 7, API sign-in basics 1, online test 1. SQL, Excel, mock call and trial day 0 of 7 (coverage_fde_implementation.md, section 3c) | `rounds-similar` |
| `delivery`, Delivery consultant | More important | 9 ProServe reports with a link, of which only 2 are from 2024 to 2026: Leadership Principles 7 of 9, a phone screen on cloud basics 6 of 9, a loop of 4 or 5 interviews 4 of 9, some coding 4 of 9 (3 say no LeetCode), online tests 2 of 9. AWS prints the work style and work sample tests. At software companies, 3 of 4 similar jobs have a case you present (coverage_fde_implementation.md, section 5). Nothing about the owner's practice results is in it | `rounds-similar` |
| `enablement`, Product enablement engineer | More important | No report for the two enablement postings looked at. In 12 sources for similar jobs: a teaching session in 4, building an AI or low-code flow and explaining it in 4, planning the training in 2, a technical test in 1, walking through your own build in 1. Copilot Studio is named by one posting and tested by no report (coverage_fde_implementation.md, section 4) | `rounds-similar` |

Each new topic has a model answer of 75 to 225 words:
- junior: 191 words, `sample`;
- partner: 168 words, `sample`;
- integration: 203 words, `know`;
- delivery: 194 words, `sample`;
- enablement: 176 words, `sample`.

The companies, numbers and stories in the model answers are made up for practice.

## 4. New sources (31, in se-sources.js)

Every one is cited at least once.

**Employer pages and postings (group OWN):**
- `amz_loop`: Amazon, the interview loop.
- `amz_lp`: Amazon, the Leadership Principles.
- `aws_rec`: AWS recruiters, 10 ways to excel in an in-person interview.
- `honeycomb`: Honeycomb, talk slides on its hiring, with a work sample in older code (2021).
- `talkdesk_job`: Talkdesk associate solutions engineer posting, with the BrightHire consent question.
- `lumana`: Lumana GTM engineer posting, with its rule on AI in interviews.
- `aws_psa`: AWS senior public sector partner solutions architect posting.
- `aws_proml`: AWS AI/ML consultant posting in Professional Services.
- `pal_fdse_pay`: Palantir FDSE posting with its pay, Chicago.
- `pal_ds_pay`: Palantir deployment strategist posting with its pay, Chicago.
- `unit8`: Unit8 deployment strategist posting for Foundry work, United States, removed in October 2026.
- `clay_job`: Clay posting that expects your skill with Clay to grow during the interviews.
- `ovh`: OVHcloud US product enablement engineer posting.
- `veeva`: Veeva Site Solutions solution consultant posting, with the required personality test.
- `shopify_psa`: Shopify partner solutions architect posting.
- `dbx_partner`: Databricks senior partner solutions architect posting.
- `ashby_impl`: Ashby implementation consultant posting, a copy on a job board.
- `ashby_spec`: Ashby implementation specialist posting, a copy on a job board.
- `hud`, `weave`, `folsom` (the employer now posts as Reason): GTM engineer postings on the Y Combinator job board that print their steps.

**Hiring side (HIRE):**
- `clay_hire`: Clay, how to hire a GTM engineer (April 2026).

**Our counts and candidate reports (CAND):**
- `tally_se`: our second count for presales, associate, partner and GTM engineer jobs. The link goes to coverage_se_presales.md on GitHub.
- `tally_fde`: our second count for forward deployed, implementation, integration, enablement and delivery jobs. The link goes to coverage_fde_implementation.md on GitHub.
- `c_gce19`: Google customer engineer, no offer (Blind, 2019).
- `c_gce20`: Google customer engineer, the role-related round (Blind, 2020).
- `c_awspsa`: preparing for an AWS partner solutions architect interview (Blind, 2022).

**Prep sites (PREP):**
- `ac_eleven`: Aced, ElevenLabs FDE guide.
- `ac_palds`: Aced, Palantir deployment strategist guide.
- `sc_sf`: Scaler, Salesforce FDE guide.
- `iga_gce`: IGotAnOffer, Google Cloud interview guide. It refused automated reads (HTTP 403) on 2026-12-23. The fact cited from it, a general cognitive ability interview for customer engineers, is as recorded in coverage_se_presales.md, section 1.

**Checked again on 2026-12-23, on the live pages or the public job board APIs:**
- the Talkdesk consent question;
- Lumana's AI rule;
- Veeva's steps;
- Databricks' steps;
- the pay in Palantir's two postings and their titles;
- Unit8's posting and the date it was removed;
- the AWS partner posting's sentence that "partner teams own the strategy, recruiting, development, and growth" of partners;
- Shopify's printed steps.

## 5. New term card

`partner-solutions-architect` in `site/data/t/seloop.js`. It is a topic `seloop` card, so it shows on `rounds-solutions` through `all: 'seloop'`. It is also listed by hand on `rounds-similar`.

## 6. Subjects changed (site/data/subjects.js)

- `rounds-solutions`: `read` gained `se#junior`.
- `rounds-similar`:
  - `read` is now `se#sa se#partner se#tam se#impl se#integration se#delivery se#enablement`;
  - `name` and `can` name the new titles;
  - `term: 'partner-solutions-architect'` was added.

## 7. Checks

- `node tools/subject-picks.js` wrote picks.js (165 subjects).
- `node check-data.js` reports nothing in the SE guide, the seloop terms or the two changed subjects. It shows the guide with 44 topics and 161 sources.
- It still reports 32 problems in work by others: the new `itsupport` files and `it-*` guide sections, and seven `dcc-*` guide sections that link to subjects that do not exist yet. Those files were left alone.
- The changed files contain no em or en dashes.

## 8. Left for later

- `se-review.js` still has "A pilot needs an end" as More important, while the topic Planning a proof of concept is now Less important. The pilot items in `se-patterns.js` and `se-scenarios.js` also keep their own tags.
- Topics not listed above, such as `screen` and `aicoding`, still keep "Why this tag" inside `more`. Moving them into `why` would be a mechanical change.
- The model answer in `leaveout` reads a little like a plan by time; it could be rewritten as a list of what to skip.
- `paths.js` already sends enablement, integration and delivery titles to the new topics; another helper changed it today. No family links to Partner solutions architect or to Associate or junior solutions engineer by name.

**Done later the same day, after this log was written:**
- "A pilot needs an end" in `se-review.js` is now Less important, like its topic.
- The model answer in `leaveout` is now an order of priority, not a plan by days.
- The solutions engineer sheet in `paths.js` now points partner solutions architect titles at the topic "Partner solutions architect", on the `rounds-similar` item of the recruiter round. Associate titles reach "Associate or junior solutions engineer" through `rounds-solutions`.
- Still open: the pilot items in `se-patterns.js` and `se-scenarios.js`, and moving "Why this tag" out of `more` in the other topics.
