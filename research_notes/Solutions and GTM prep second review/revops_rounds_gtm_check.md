# Second review: the revops guide, rounds and GTM engineering parts

Checked on 2026-12-23 by a second, independent reviewer. Scope: `site/data/interview/revops-topics-1.js`, topic groups `rounds` (loop, kinds, walkthrough, ownership, aiwork) and `gtm` (gtmloop, enrich, gtmmeasure), every field; `site/data/interview/revops-review.js`, the 19 ideas and the method; and every source these parts cite in `site/data/interview/revops-sources.js`. None of the 8 topics has a `deep` field.

How it was checked: every cited page was opened today with curl, the Ashby posting API, the YC page data or the built-in browser (read only). Where a site refused automated reads, the claim is marked Cannot verify and the block was not worked around; for Salesforce, the same text was read in Salesforce's own PDF guides. Counts were rerun with a script from the three count notes. Every number in the texts was recomputed with python3. Every proposed Current text was confirmed by a script to occur exactly once in its file, and all 23 site fixes were applied to a copy of `site/`: `check-data.js` gave the same output before and after, every `[[key]]` exists, every model answer stays between 75 and 225 words, tables keep their widths, and no dash characters were added. No repository file was changed except this notes file.

## Answers to the key questions

- **Do the cited pages say what the guide says?** Mostly yes. Clipboard's five steps, Kin's steps, Leidos's AI wording, and the steps of all 8 GTM postings match. The exceptions: the Live build row describes only Bluejay (GL-5), the founder count should say founder or CEO (I-25), the Leidos posting does not back PWin, the Win Plan or color teams (I-30), and two recruiter-guide points are paraphrased too loosely (WT-6, AI-5).
- **Do the counts match the notes, and the notes their sources?** Every count in scope matches its note: 16, 9, 7, 3, 4, 2 and 1 of 21; 7, 6, 4, 3, 3 and 2 of 8; 18, 17, 16 and 14 of 20. The script recount of the 21 rows matches the note. Two places use a count under the wrong label (LP-4, LP-5). The note's own record contradicts its 4 of 4 Leidos panels (it supports 3 of 4), a quote in the note is not on the cited page, and its commission sources are general Excel practice pages (N-2 to N-4).
- **Does each tag follow from its counts?** Yes for all 8 topics and 18 of the 19 ideas. Idea 18 is tagged less, but the note tags the capture words More important and the guide's own capture topic is more (I-29).
- **Email facts.** The 0.3% and 0.1% limits, the 5,000 a day threshold, SPF, DKIM, DMARC and one-click unsubscribe are stated as Google states them. The spam rate's base is not: Google counts only mail delivered to engaged recipients' inboxes, and only DKIM-authenticated mail to Gmail (GM-3). Google's sender guidelines moved to a new address (L-23).
- **AI facts.** Clipboard, Kin, Leidos and Lumana are stated as the employers state them. "Our sample" names the wrong set of postings in two places (I-18, AI-1, AI-3).
- **Out of date as of 2026-12-23?** All postings are still listed. Two links redirect to new addresses (L-20, L-23). Nothing else is out of date.
- **Numbers.** Every number recomputes: 12 / 23 = 52.2%; 1 / 0.25 = 4x; 1 / 3 = 33.3%; minus $300K is minus 17.6% of $1.7M; 23 to 28 of 30 minutes; 105 of 120 minutes. One model answer says "three" and then asks five things (LP-14).

## 1. Verification table

File names are shortened: `review.js` is `site/data/interview/revops-review.js`, `topics-1.js` is `site/data/interview/revops-topics-1.js`, and `sources.js` is `site/data/interview/revops-sources.js`. "Count note" means `coverage_sales_revops.md` (cited as `count`) or `coverage_se_presales.md` (cited as `gtmcount`), both in `research_notes/Solutions and GTM prep verification/`. "Advice" means the text gives guidance and makes no claim a source has to back.

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| I-1 | review.js, idea 1 | 16 of 21 process descriptions include a case, 9 of them as a take-home | Correct | The count note gives a case in 16 of 21 and a take-home in 9 of 21. A script recount of its rows S1 to S21 gives the same. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| I-2 | review.js, idea 1 | A timed SQL or Excel test shows up in only 1 of 21 | Correct | One row, S11: LinkedIn, an SQL and Excel test with a one-hour window cut to 45 minutes (a search summary of Glassdoor). | same as I-1 | 2026-12-23 |
| I-3 | review.js, idea 1, tag | more | Correct | 16 of 21 is most, and the note tags the case More important. | same as I-1 | 2026-12-23 |
| I-4 | review.js, idea 2 | An analysis is a file and a question; a build is a small working system on a fictional company, often with AI tools, as at Clipboard | Correct | Clipboard's step 2 is a take-home of about 2 hours on a fictional company with a mock website and a CRM, with AI tools encouraged. "Often" rests on one sales operations example, but the GTM take-homes are builds with AI too (Bluejay names an AI-powered personalization pipeline). | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| I-5 | review.js, idea 3, and its tag | Clipboard's walkthrough is 30 minutes: demo, decisions, a small live change (more) | Correct | Step 3 of the posting says this. The note tags the live change More important: rare in reports, but a published Clipboard step. | same as I-4 | 2026-12-23 |
| I-6 | review.js, idea 4 | Rarely one right answer; show your work, trade-offs, assumptions and questions; people, not AI, read every case | Correct | Clipboard's hiring blog (5 February 2026) says all of this, including that real people at Clipboard, not AI, evaluate every case submission. | https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard | 2026-12-23 |
| I-7 | review.js, ideas 5 and 12 | What one row means; start the presentation with the answer | Correct | Advice. | none | 2026-12-23 |
| I-8 | review.js, idea 6 | Won divided by won plus lost [[sf_winrate]] | Partly right | Salesforce defines win rate as won opportunities divided by total qualified opportunities in the period (its example: 50 of 200 = 25%, the other 150 lost or dropped out). It never says to leave open deals out. HubSpot's coverage page, already a source of this guide, computes it from won and lost only (8 won and 24 lost is 25%), from the same stage as the pipeline. | https://www.salesforce.com/sales/win-rate/ ; https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| I-9 | review.js, idea 6 | 12 won, 11 lost and 6 open is 12 / 23 = 52.2% | Correct | 12 / 23 = 0.5217. With the 6 open deals in the base it would be 12 / 29 = 41.4%. | script | 2026-12-23 |
| I-10 | review.js, idea 6, tag | more | Correct | The note tags metric definitions Less important for sales operations, but pipeline metrics, win rate included, More important for growth operations (6 of 8 postings). The guide's winrate topic is also more. | same as I-1 | 2026-12-23 |
| I-11 | review.js, idea 7 | Open pipeline divided by what is left of the target | Partly right | HubSpot defines coverage as open pipeline divided by the revenue target for the period, usually a quarter, and the coverage you need as 1 divided by the win rate. Dividing by the part still open is a sound mid-quarter practice, but it is not the cited definition. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| I-12 | review.js, idea 7 | At a 25% win rate you need about 4x | Correct | 1 / 0.25 = 4, from HubSpot's 1 divided by the win rate. | same as I-11 | 2026-12-23 |
| I-13 | review.js, idea 7 | The famous 3x fits a win rate of about 33% | Partly right | The math is right (1 / 3 = 33.3%), but the cited page has no 3x rule. Its own example is 3.3x coverage ($6.5M open against a $2M target). | same as I-11 | 2026-12-23 |
| I-14 | review.js, idea 7, tag | less | Correct | The note tags forecasting and coverage Less important (1 of 21). | same as I-1 | 2026-12-23 |
| I-15 | review.js, idea 8, and its tag | Salesforce's standard rule never matches on the website alone (more) | Correct | Salesforce's own Spring '20 duplicate management PDF gives the standard account matching equation. Website appears only together with phone or with billing street. The live help page needs JavaScript and was not read (see L-17). A web search copy (Fullcast) shows the same equation. The note tags data quality More important. | https://resources.docs.salesforce.com/224/latest/en-us/sfdc/pdf/salesforce_data_quality_duplicate_prevention.pdf | 2026-12-23 |
| I-16 | review.js, idea 9 | An upsert on an External ID updates instead of creating copies, and returns 300 and writes nothing when several records match | Correct | REST API Developer Guide, version 68.0, Winter '27 (PDF updated 9 October 2026): if the external ID matches more than one record, it reports a 300 error and neither creates nor updates. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf | 2026-12-23 |
| I-17 | review.js, idea 10 | An owner change by API moves only that record | Correct | Object Reference, version 68.0 (PDF updated 6 November 2026): changing OwnerId through the API changes only that record, and does not cascade to related records as a transfer in the user interface does. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| I-18 | review.js, idea 11 | All 3 postings in our sample make AI part of the job | Partly right | The 3 postings with AI duties are Clipboard, Kin and Leidos, the three the note read in full. The 21-description sample also holds 3 postings, but those are Clipboard, Kin and Brevo, and Brevo's listing could not be read (HTTP 429). "Our sample" points to the wrong set. | same as I-1 | 2026-12-23 |
| I-19 | review.js, idea 11, advice and tag | Spec, known-answer tests, a review list, accuracy with its count (more) | Correct | Advice, in line with Clipboard's duties (write specs and prompts, supervise agents, check output before it touches production data). The note tags AI work More important (3 of 3 postings). | same as I-4 | 2026-12-23 |
| I-20 | review.js, idea 13, and its tag | Forecast $2.0M, actual $1.7M: minus $300K, or minus 17.6% of the actual (less) | Correct | FPP3, section 5.8 (now in the toolbox chapter): error = actual minus forecast; percentage error = 100 x error / actual. 1.7 minus 2.0 = minus 0.3; 0.3 / 1.7 = 17.6%. The note tags forecasting Less important. | https://otexts.com/fpp3/toolbox.html#sec-accuracy | 2026-12-23 |
| I-21 | review.js, idea 14 | A 2026 survey of 158 companies; 48% of account executives reached quota; ramp took 6.2 months | Correct | The Bridge Group, published 22 June 2026: survey responses from 158 B2B companies; 48% of reps at quota (down from 51% in 2024); average ramp time 6.2 months. The report is about account executives. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| I-22 | review.js, idea 14, formula and tag | Sellers needed = target / (quota x attainment) (less) | Correct | Standard capacity arithmetic, no source needed. The note tags capacity Less important (2 of 21). | same as I-1 | 2026-12-23 |
| I-23 | review.js, idea 15, and its tag | Route in a fixed order: account owner, territory, a rotation among available sellers, a watched queue (less) | Correct | LeanData: match the lead to an account first, then route by territory ownership, then fall back to a round robin pool if the account is unowned, with a time-based SLA. It also names fallback logic, so every lead has somewhere to go, and rep availability. The watched queue is the guide's form of that fallback. The note tags routing Less important (0 of 21). | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| I-24 | review.js, idea 16 | 7 of 8 printed loops have a take-home, a timed task or a multi-day trial | Correct | Take-home or timed task at Bluejay, lemlist, Lumana and Secfix; a trial at HUD, Weave and Reason; neither at Harper. | the 8 posting URLs in L-6 to L-12 | 2026-12-23 |
| I-25 | review.js, idea 16 | 6 of 8 include a founder | Wrong | A founder is in 5 of 8 loops; a founder or the CEO is in 6 of 8, which is what the note counts. Founders: Harper, Reason and Secfix, and the CEOs of Bluejay and Weave, whom their YC pages list as Founder/CEO. lemlist's step is with its CEO, and lemlist's own company page names a different person as Founder and President, so that CEO is not a founder (secondary sources say the CEO joined in 2023). | https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76 ; https://www.lemlist.com/ai-info ; https://www.ycombinator.com/companies/bluejay ; https://www.ycombinator.com/companies/weave-3 | 2026-12-23 |
| I-26 | review.js, idea 16, rest and tag | None has a mock discovery call (more) | Correct | No step in the 8 postings is a discovery call or a product demo. The note tags GTM build skills and the founder round More important. | the 8 posting URLs | 2026-12-23 |
| I-27 | review.js, idea 17 | Google asks bulk senders for SPF, DKIM and DMARC, one-click unsubscribe and a low spam rate; frequent spam reports lower the domain's reputation, so more of the company's mail can land in spam | Correct | Gmail's sender guidelines list these for senders of 5,000 or more messages a day (one-click unsubscribe for marketing and subscribed messages). They say frequent spam reports make future messages from the domain more likely to be marked as spam, and lower the domain's reputation over time. | https://support.google.com/mail/answer/81126 | 2026-12-23 |
| I-28 | review.js, idea 17, tag | less | Correct | Deliverability is named in 3 of 20 GTM postings in the note. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md | 2026-12-23 |
| I-29 | review.js, idea 18, tag | less | Partly right | The note tags the capture words More important for growth operations (gates and the Win Plan in 4 of 8 postings, PWin in 2 of 8), and the guide's own capture topic is tagged more. Only the color teams in the same list are tagged less, in their own topic. | same as I-1 | 2026-12-23 |
| I-30 | review.js, idea 18 | Gate review, PWin, bid or no bid, the Win Plan and color teams [[leidos_job count]] | Partly right | The Leidos posting backs only the gate reviews. It does not mention PWin, bid or no bid, the Win Plan or color teams. The capture analyst posting already in the sources (capture_job, G6 in the note) names gate review materials, PWin assessments and color team reviews. The note gives the Win Plan from G2 and G5. Bid or no bid has no posting source; it is the gate decision, as the capture topic explains. | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| I-31 | review.js, idea 18 | The Leidos reports describe behavioral panels and no take-home | Partly right | The note's own record of the four reports (L1 to L4): all four are behavioral or resume questions, but only three mention a panel (L2 is described only as straightforward and behavioral). None mentions a take-home. The reports themselves are on Glassdoor, which returns 403. | same as I-1 | 2026-12-23 |
| I-32 | review.js, idea 19, count and tag | It shows up in 0 of 21 descriptions (skip) | Correct | No row of the 21 names commission math; the note tags it Can skip. | same as I-1 | 2026-12-23 |
| I-33 | review.js, idea 19 | Only in tests for commission analysts | Partly right | The note's two sources are general Excel practice pages: JobTestPrep's free Excel assessment practice (one tiered commission IF formula question) and GoSkills Excel Challenge 36 (commission lookups and a what-if analysis to fit a commission budget, January 2024). Neither is a test for commission analysts. | https://www.jobtestprep.co.uk/free-excel-test ; https://www.goskills.com/excel/resources/excel-challenge-36 | 2026-12-23 |
| M-1 | review.js, method intro, steps, phrases and tip | Order and care with data; six steps (5 more, 1 less); eight phrases; record one practice case | Correct | Advice. | none | 2026-12-23 |
| M-2 | review.js, method table, rows Recruiter call, Case presentation and Manager | 1 to 2 minutes; 10 to 15 minutes, then questions; 2 to 3 minutes per story | Correct | Advice. The only length source in the note is for consulting written cases (StrategyCase: 15 to 20 minutes of presenting), not for sales operations, so there is no conflict. | same as I-1 | 2026-12-23 |
| M-3 | review.js, method table, row Walkthrough with a live change | 30 minutes at Clipboard [[clip_job]] | Correct | Step 3 of the posting. | same as I-4 | 2026-12-23 |
| M-4 | review.js, method table, row Panel at a government contractor | Short stories, for two to four people [[count]] | Partly right | The note's record: L1 had interviewers in pairs (four in all, across two panels), L4 a panel of three or more, L3 a panel of unstated size, L2 no panel. Two or more is what the record supports. | same as I-1 | 2026-12-23 |
| M-5 | review.js, method table, row GTM founder call | 15 to 60 minutes [[gtmcount]] | Correct | Founder or CEO steps run 15 minutes (Bluejay, Harper), 25 (Reason), and 30 and 60 (Weave); lemlist and Secfix give no length. | the 8 posting URLs | 2026-12-23 |
| LP-1 | topics-1.js, loop, what | Built around a case; a timed test is rare; growth operations at a government contractor uses panels that ask about past work | Correct | Case 16 of 21, timed test 1 of 21. The Leidos reports describe panels in 3 of 4, with resume questions. | same as I-1 | 2026-12-23 |
| LP-2 | topics-1.js, loop, table, row A case on business data | 16 of 21 descriptions, 9 of them as a take-home | Correct | As I-1. | same as I-1 | 2026-12-23 |
| LP-3 | topics-1.js, loop, table, row Walkthrough or presentation | 7 of 21 | Correct | S1, S3, S4, S8, S9, S17, S20; the recount matches. | same as I-1 | 2026-12-23 |
| LP-4 | topics-1.js, loop, table, row Hiring manager | 30 minutes at Clipboard [[clip_job]], in the How often column | Partly right | The length is right (step 4 is a 30-minute manager interview), but the column asks how often. The note gives 3 of 21 (S1, S2, S3). | same as I-1 ; same as I-4 | 2026-12-23 |
| LP-5 | topics-1.js, loop, table, row Panel or senior leader | A panel in 4 of 21, a senior leader in 2 of 21 | Partly right | The note's 4 of 21 is a panel or onsite with several interviewers: two panels (S8, S9) and two onsites (S4, a virtual onsite; S19, four case interviews onsite). The senior leader count of 2 (S1, S8) is right. | same as I-1 | 2026-12-23 |
| LP-6 | topics-1.js, loop, table, row Timed SQL or Excel test | 1 of 21, at LinkedIn | Correct | S11. The Glassdoor page behind it cannot be read (L-27). | same as I-1 | 2026-12-23 |
| LP-7 | topics-1.js, loop, why | The count is small and most come from search summaries of review sites | Correct | 19 of the 21 rows are summaries (S3 to S20); only S1, S2 and S21 were read directly. | same as I-1 | 2026-12-23 |
| LP-8 | topics-1.js, loop, more, item 1 | Clipboard's steps: application review, a take-home of about 2 hours within 48 hours, a 30-minute walkthrough with a live change, 30 minutes with the manager, sometimes an executive, then references | Correct | The posting (published 2026-08-20, still listed today, $75K to $110K) prints these five numbered steps in this order. | same as I-4 | 2026-12-23 |
| LP-9 | topics-1.js, loop, more, item 2 | Kin names interviews with recruiters, hiring managers and team members, and a skills assessment if applicable | Correct | The posting (published 2026-12-18, applications until 11 January 2027) says so, with no detail on the assessment. | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| LP-10 | topics-1.js, loop, more, item 3 | Leidos reports describe panels of two to four people with questions about your resume; none mentions a take-home | Partly right | The note's record: panels in 3 of 4 (pairs in L1, three or more in L4), resume questions in 2 of 4 (L3, L4), behavioral questions in L1 to L3, and no take-home. The Glassdoor pages return 403. | same as I-1 ; https://www.glassdoor.com/Interview/Leidos-Interview-E730545-RVW74547314.htm | 2026-12-23 |
| LP-11 | topics-1.js, loop, more, item 4 | People, not AI, review every case; ownership, clarity and judgment; rarely one right answer | Correct | As I-6. | same as I-6 | 2026-12-23 |
| LP-12 | topics-1.js, loop, breaks | The manager round is a published step of its own at Clipboard | Correct | Step 4. | same as I-4 | 2026-12-23 |
| LP-13 | topics-1.js, loop, checks and next | Questions for the recruiter; read the posting; practice a case | Correct | Advice. | none | 2026-12-23 |
| LP-14 | topics-1.js, loop, model answer | Yes, three. | Wrong | The answer announces three questions, then asks three about the case and two more (the manager round with the senior leader, and the first three months). It has 133 words, inside 75 to 225. | none | 2026-12-23 |
| LP-15 | topics-1.js, loop, tag, terms, see and s | more; take-home, work-sample, live-change; se#t-recruiter, bi#t-takehome; clip_job count | Correct | A case in 16 of 21. `check-data.js` finds no problem with the terms and links, and both s keys exist. | repository | 2026-12-23 |
| KD-1 | topics-1.js, kinds, what | Most take-homes are an analysis; some are a build | Correct | The note's take-home section: the common take-home is a business data set and a question; Clipboard's build is the exception. | same as I-1 | 2026-12-23 |
| KD-2 | topics-1.js, kinds, table, row What you get, the build | A fictional company: a mock website, a CRM, and a task | Correct | Step 2 of the posting. | same as I-4 | 2026-12-23 |
| KD-3 | topics-1.js, kinds, table, rows What you hand in and Where it goes wrong | What to hand in and the usual faults | Correct | Advice. | none | 2026-12-23 |
| KD-4 | topics-1.js, kinds, table, row What they grade | Structure, thought process and a data mindset [[b_linkedin]], a clear thesis [[count]]; ownership, clarity and judgment [[clip_hire]], care with data and checking AI work [[clip_job]] | Partly right | Only Clipboard's hiring page says what it looks for in a case: ownership, clarity and sound judgment. The analysis column comes from advice in a 2021 Blind thread about a LinkedIn case and from a prep guide, not from graders. Care with data and checking AI work are the posting's requirements for the person, not a rubric for the take-home. | https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn ; same as I-6 ; same as I-4 | 2026-12-23 |
| KD-5 | topics-1.js, kinds, why | A take-home in 9 of 21 and a case in 16; Clipboard's build is the second of five published steps, before the walkthrough | Correct | Recount; the posting's five numbered steps. | same as I-1 ; same as I-4 | 2026-12-23 |
| KD-6 | topics-1.js, kinds, more, item 1 | Clipboard about 2 hours within 48 hours; one report about 6 hours; another 8 to 12 hours for thorough work | Correct | The posting; the note's S19 (about 6 hours) and S5 (8 to 12 hours for thorough work), both from Glassdoor search summaries. | same as I-1 | 2026-12-23 |
| KD-7 | topics-1.js, kinds, more, item 2 | The vendor's planted problems: a possible duplicate, a missing lead status, an owner change without a note, a routing case with no rule, an activity date before the created date, one approved exception | Partly right | The Opus sample (published 2026-09-14) has 11 records. Defects: C-105 (an SQL lead with a blank status), C-107 (an MQL with no company), C-108 (an owner change with no handoff note). Review items: C-102 and C-103 (a possible duplicate), C-106 (a customer whose open status the policy does not cover), C-109 (an out-of-region route with no rule), C-111 (activity before the created date). Approved exception: C-110. The list leaves out C-107 and C-106. | https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| KD-8 | topics-1.js, kinds, more, item 3 | No employer publishes a score sheet; the vendor rates four things Strong, Adequate or Weak, to guide a discussion | Correct | The note found no employer rubric. Opus's rubric has four criteria (defect versus decision, policy precision, test and recovery, plain communication a sales VP could act on) and says not to use it as a numeric pass or fail score. | same as KD-7 | 2026-12-23 |
| KD-9 | topics-1.js, kinds, breaks, checks and next | Faults, checks and follow-up questions | Correct | Advice. | none | 2026-12-23 |
| KD-10 | topics-1.js, kinds, model answer | Fifteen minutes, a data check, an hour, a last half hour, in two hours | Correct | 15 + 60 + 30 = 105 of 120 minutes, leaving 15 for the data check. 151 words. | script | 2026-12-23 |
| KD-11 | topics-1.js, kinds, tag, terms, see and s | more | Correct | A take-home in 9 of 21, More important in the note; `check-data.js` finds no problem with the links. | repository | 2026-12-23 |
| WT-1 | topics-1.js, walkthrough, what | At Clipboard it is 30 minutes: demo, decisions, a small live change | Correct | Step 3. | same as I-4 | 2026-12-23 |
| WT-2 | topics-1.js, walkthrough, table | 5 to 8, 8 to 10 and 10 minutes, then questions | Correct | 23 to 28 of 30 minutes. The why says these minutes are a suggestion and that Clipboard publishes no plan for the call, which is true. | script ; same as I-4 | 2026-12-23 |
| WT-3 | topics-1.js, walkthrough, why | A walkthrough in 7 of 21; the live change is printed only by Clipboard | Correct | The live change is in 1 of 21 (S1). | same as I-1 | 2026-12-23 |
| WT-4 | topics-1.js, walkthrough, more, items 1 and 2 | Build so a change is quick; show a before and after | Correct | Advice. | none | 2026-12-23 |
| WT-5 | topics-1.js, walkthrough, more, item 3, first sentence | A guide from a GTM recruiter suggests asking which parts you wrote, which tools you used, and why | Correct | GTM Engineer Search (published 2026-08-17, updated 2026-08-27) advises a follow-up session on authorship, tool use and design choices after a take-home. | https://gtmengineersearch.com/gtm-engineer-case-study-interview/ | 2026-12-23 |
| WT-6 | topics-1.js, walkthrough, more, item 3, last sentence | In live exercises an interviewer may change a fact halfway to see how you adapt | Partly right | The page has one exercise in which the candidate presents an outbound plan prepared beforehand, and the interviewer stops them at some point to change one fact. What it looks for is whether they can let go of part of a rehearsed plan. It is not given as a rule for live exercises, and it does not say halfway. | same as WT-5 | 2026-12-23 |
| WT-7 | topics-1.js, walkthrough, breaks, checks, next and model answer | Faults, checks, follow-ups; the Texas routing answer (9 accounts, 900 as the warning case) | Correct | Advice; the numbers are made-up examples. 159 words. | none | 2026-12-23 |
| WT-8 | topics-1.js, walkthrough, tag, terms, see and s | more | Correct | A published Clipboard step; the note tags the walkthrough and the live change More important; links valid. | same as I-1 | 2026-12-23 |
| OW-1 | topics-1.js, ownership, what | Clipboard's 30-minute round looks at communication, ownership, judgment, and how you work when the task is unclear | Correct | Step 4. | same as I-4 | 2026-12-23 |
| OW-2 | topics-1.js, ownership, why | The last line of defense quote; Kin's value of acting like an owner; a manager round in 3 of 21 | Correct | Both postings say so; the note gives 3 of 21 (S1 to S3). | same as I-4 ; same as LP-9 ; same as I-1 | 2026-12-23 |
| OW-3 | topics-1.js, ownership, more, item 1 | Evidence of building, attention to detail, an AI-native way of working that knows where AI fails and how to check it | Correct | The posting's requirements. | same as I-4 | 2026-12-23 |
| OW-4 | topics-1.js, ownership, more, item 2 | The guide topic Behavioral questions | Correct | A topic with that title exists (se#t-stories, in `se-topics-1.js`). | repository | 2026-12-23 |
| OW-5 | topics-1.js, ownership, table, breaks, checks, next, frame answer and own | Stories to prepare; faults; checks | Correct | Advice. The frame answer has 146 words. | none | 2026-12-23 |
| OW-6 | topics-1.js, ownership, tag, terms, see and s | more | Correct | The note tags the manager round More important (3 of 21, Clipboard step 4, Kin's values); links valid. | same as I-1 | 2026-12-23 |
| AI-1 | topics-1.js, aiwork, what, first sentence | All three postings in our sample make AI part of the job | Partly right | As I-18: the three are the postings read in full (Clipboard, Kin, Leidos), not the three postings in the sample of 21. | same as I-1 | 2026-12-23 |
| AI-2 | topics-1.js, aiwork, what, rest | Clipboard: specs, prompts, supervising agents, checking output; Kin: QA of AI agents and A/B tests of models, prompts or workflows; Leidos: ChatGPT and Claude among the required skills | Correct | All three postings say so; Leidos lists ChatGPT and Claude under its basic qualifications. | same as I-4 ; same as LP-9 ; same as I-30 | 2026-12-23 |
| AI-3 | topics-1.js, aiwork, why | AI work is in 3 of 3 of the postings we read, and in none of the 18 candidate reports, which are mostly older | Partly right | 3 of 3 is right for Clipboard, Kin and Leidos. But the 18 candidate reports are the 21 minus that sample's own 3 postings (Clipboard, Kin, Brevo), so the sentence mixes two sets. "Mostly older" is right: every dated report is from June 2026 or earlier, and 6 are undated. | same as I-1 | 2026-12-23 |
| AI-4 | topics-1.js, aiwork, more, item 1, first part | Separate what the source says from what the model added; a guide rewards this | Correct | One exercise on the page asks for a fit score from a website, and looks for whether the candidate keeps what the website showed apart from what the model filled in. | same as WT-5 | 2026-12-23 |
| AI-5 | topics-1.js, aiwork, more, item 1, second part | It marks down accuracy claims without labeled data | Partly right | In another exercise the weak answer computes accuracy against labels written after reading the output, and the strong answer labels a held-back slice before tuning. The fault named is labels made too late, not a lack of labels. | same as WT-5 | 2026-12-23 |
| AI-6 | topics-1.js, aiwork, more, items 2 and 3 | Clean test and control environments; approved AI tools and responsible AI adoption | Correct | Kin's and Leidos's postings. | same as LP-9 ; same as I-30 | 2026-12-23 |
| AI-7 | topics-1.js, aiwork, table, breaks, checks, next and model answer | Steps for checking AI work | Correct | Advice. 162 words. | none | 2026-12-23 |
| AI-8 | topics-1.js, aiwork, tag, terms, see and s | more | Correct | 3 of 3 postings; More important in the note; links valid. | same as I-1 | 2026-12-23 |
| GL-1 | topics-1.js, gtmloop, what | What a GTM engineer does; interviews often led by a founder; none of 8 printed loops has a mock discovery call or a product demo | Correct | The 8 postings; the note. | same as I-28 | 2026-12-23 |
| GL-2 | topics-1.js, gtmloop, table, row Founder or CEO | 6, and a VP at a seventh; 15 to 60 minutes, often first: why you, why this company, mission and pace | Correct | Bluejay CEO, Weave CEO, Harper founder, Reason founders, Secfix co-founder, lemlist CEO; Lumana's VP of GTM Engineering. Bluejay's 15-minute CEO call asks why you will succeed and invites you to ask why you should join; Harper's 15-minute founder call is about mission and pace. First at Bluejay, Harper and Reason. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer ; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer | 2026-12-23 |
| GL-3 | topics-1.js, gtmloop, table, row Take-home or timed task | 4; from a few hours to about 8 to 10 hours, within 48 hours to 7 days | Correct | Bluejay (a few hours, paid, a bounded prompt), lemlist (a 48-hour use case), Lumana (3 business days), Secfix (about 8 to 10 hours, 7 days to submit). | L-6, L-10, L-11, L-12 | 2026-12-23 |
| GL-4 | topics-1.js, gtmloop, table, row Work trial | 3; 1 to 5 days with the team, paid at two | Correct | HUD 5 days (pay not stated), Weave 3 to 5 days paid, Reason 1 to 3 days in person in San Francisco, paid. | L-7, L-8, L-9 | 2026-12-23 |
| GL-5 | topics-1.js, gtmloop, table, row Live build | 3; a live session on a systems problem, thinking out loud [[bluejay_job]] | Partly right | The count of 3 is right, but the description fits only Bluejay. Reason's 45-minute live sprint is on an X launch sequence, a video concept and an SEO angle. Secfix's step is a 90-minute interview that includes live coding. | L-6, L-9, L-11 | 2026-12-23 |
| GL-6 | topics-1.js, gtmloop, table, row Debrief of the take-home | 2 say so; at Bluejay it shares a 30-minute round with a live problem | Correct | Bluejay round 3 (a review of the take-home, then a live jam on another systems problem); lemlist's 48-hour use case with a debrief. | L-6, L-12 | 2026-12-23 |
| GL-7a | topics-1.js, gtmloop, why | 7 of the 8 printed loops have a take-home, a timed task or a multi-day trial; the sample is small and from startups | Correct | As I-24. Five of the 8 are Y Combinator startups; the other three (lemlist, Lumana, Secfix) are young software companies, so "comes from startups" is fair. | same as I-28 | 2026-12-23 |
| GL-7b | topics-1.js, gtmloop, why | 6 of 8 include a founder | Wrong | As I-25: a founder in 5 of 8, a founder or the CEO in 6 of 8. | same as I-25 | 2026-12-23 |
| GL-8 | topics-1.js, gtmloop, more, item 1, Adaption | Clay enrichment across providers, SQL with Python or TypeScript, APIs and webhooks, daily building with an AI coding tool, work measured in meetings booked, pipeline and hours saved | Correct | Adaption's posting (published 2026-12-21): deep Clay fluency (or similar tools) with waterfall enrichment across several providers; SQL plus Python or TypeScript, APIs, webhooks and Supabase or Postgres; building with Claude Code, agents and MCP servers every day; work measured in meetings booked, pipeline created and hours saved. | https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3 | 2026-12-23 |
| GL-9 | topics-1.js, gtmloop, more, item 1, Clay | At Clay the title is also a customer-facing technical seller, and then the solutions engineer rounds apply | Partly right | The first half is right: Clay's posting for the manager of its customer-facing GTMEs names discovery methods, demo structures and qualification criteria. But Clay prints no interview steps, and the note only infers, under Inferences, that the solutions engineer material applies too. "The rounds apply" states that inference as a fact. | https://jobs.ashbyhq.com/claylabs/0bfc4016-f5b2-4957-a305-ec5dd96d4fa4 | 2026-12-23 |
| GL-10 | topics-1.js, gtmloop, more, item 2 | Clay's four sample take-homes and its red flags | Correct | Clay's guide (14 April 2026). Its third red flag also names targeting fatigue, which the site leaves out without changing the meaning. | https://www.clay.com/blog/how-to-hire-a-gtm-engineer | 2026-12-23 |
| GL-11 | topics-1.js, gtmloop, more, item 3 | Lumana forbids real-time AI help in interviews without permission; a recruiter's guide says to assume AI use in take-homes, say whether it is allowed, and ask for a short account of the tools | Correct | Lumana's AI interview policy in its posting; GTM Engineer Search's AI policy page (15 August 2026, updated 27 August). | https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c ; https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/ | 2026-12-23 |
| GL-12 | topics-1.js, gtmloop, breaks, checks, next and frame answer | Faults, practice tasks, follow-ups, an automation story | Correct | Advice. The frame answer has 120 words. | none | 2026-12-23 |
| GL-13 | topics-1.js, gtmloop, tag, terms, see and s | more | Correct | 7 of 8 loops are built around a build; links valid. | same as I-28 | 2026-12-23 |
| EN-1 | topics-1.js, enrich, what, table, more, breaks, checks, next and model answer | Definitions of enrichment, signals, scoring and routing; advice | Correct | General definitions, in line with Adaption's waterfall enrichment and LeanData's routing order. The model answer has 153 words. | same as GL-8 ; same as I-23 | 2026-12-23 |
| EN-2 | topics-1.js, enrich, why | Of 20 employers, 18 name enrichment, 17 APIs, 16 signals and 14 scoring or routing | Correct | The note's count line: enrichment 18, APIs or webhooks 17, intent or signals 16, lead scoring or routing 14 (SQL is also 16). | same as I-28 | 2026-12-23 |
| EN-3 | coverage_se_presales.md, the 20 postings behind EN-2 | The underlying count | Cannot verify | The note does not list the 20 employers and no data file holds them, so the count cannot be rerun. A spot check of 7 Ashby GTM postings (Adaption, Lumana, Secfix, lemlist and three at Clay) is consistent with high rates of enrichment and signals. | same as I-28 | 2026-12-23 |
| EN-4 | topics-1.js, enrich, why, Adaption; tag, terms, see and s | Enrichment across several providers; more | Correct | As GL-8; 18 of 20; links valid. | same as GL-8 | 2026-12-23 |
| GM-1 | topics-1.js, gtmmeasure, what | Meetings booked, pipeline created, hours saved; Google warns that frequent spam reports make future email more likely to be marked as spam, including the company's other messages | Correct | Adaption's three measures. Gmail's guidelines say frequent spam reports make future messages from the domain more likely to be marked as spam, and, for affiliates, that other messages from the sender might be marked as spam. | same as GL-8 ; same as I-27 | 2026-12-23 |
| GM-2 | topics-1.js, gtmmeasure, table, rows Meetings booked, Pipeline created, Reply rate and Hours saved | How to count each | Correct | Advice. | none | 2026-12-23 |
| GM-3 | topics-1.js, gtmmeasure, table, row Spam rate, definition | Spam reports divided by email delivered to the inbox | Partly right | Postmaster Tools defines the spam rate as the share of messages delivered to engaged recipients' inboxes that they then mark as spam. It shows the rate only for DKIM-authenticated mail to Gmail, and warns that the rate can look low when Gmail already sends much of the mail to spam. | https://support.google.com/mail/answer/14668346 | 2026-12-23 |
| GM-4 | topics-1.js, gtmmeasure, table, row Spam rate, limits | Google asks senders to stay below 0.3%, and advises below 0.1% | Correct | All senders: keep it under 0.3%. Recommended: under 0.10%, and never reach 0.30%. | same as I-27 | 2026-12-23 |
| GM-5 | topics-1.js, gtmmeasure, why | Adaption's measures; Clay's red flag on deliverability or data quality; a career site names not tying the work to revenue as a common reason for a no | Correct | All three pages say so. GTME Pulse (March 2026) calls it the most common reason, so "a common reason" is true and slightly understated. | same as GL-8 ; same as GL-10 ; https://gtmepulse.com/insights/interview-questions-2026/ | 2026-12-23 |
| GM-6 | topics-1.js, gtmmeasure, more, item 2 | Bulk senders (5,000 or more messages a day to Gmail): SPF, DKIM and DMARC, one-click unsubscribe, a low spam rate | Correct | The page's heading says 5,000 or more messages per day; its text says more than 5,000. One-click unsubscribe applies to marketing and subscribed messages. | same as I-27 | 2026-12-23 |
| GM-7 | topics-1.js, gtmmeasure, more item 1, breaks, checks, next and model answer | Control groups; counting delivered, not sent; the reply rate drop from 6% to 3% | Correct | Advice. The answer's logic holds: counting sent instead of delivered lowers the rate, and a drop everywhere at once points to delivery. The recruiter guide's own exercise on a halved reply rate traces it to SPF and DKIM. 142 words. | same as WT-5 | 2026-12-23 |
| GM-8 | topics-1.js, gtmmeasure, tag, terms, see and s | more | Correct | The reasons are qualitative (Adaption, Clay, GTME Pulse). For the record: experiments are named in 10 of 20 GTM postings and deliverability in 3 of 20, and idea 17 already tags the email part less. Links valid. | same as I-28 | 2026-12-23 |
| L-1 | sources.js, clip_job | Clipboard: Sales Operations Analyst posting, with its interview steps | Correct | Opens; Ashby lists it (published 2026-08-20). | same as I-4 | 2026-12-23 |
| L-2 | sources.js, clip_hire | Clipboard blog: how we hire at Clipboard (February 2026) | Correct | Opens; published 2026-02-05. The older address /blog/our-philosophy-on-hiring redirects here. | same as I-6 | 2026-12-23 |
| L-3 | sources.js, kin_job | Kin Insurance: Revenue Operations Analyst, AI Agents posting | Correct | Opens; published 2026-12-18. | same as LP-9 | 2026-12-23 |
| L-4 | sources.js, leidos_job | Leidos: Growth Operations Analyst posting | Correct | Opens; R-00199234, Remote, United States, posted 16 December 2026, $89,700 to $162,150, no clearance. | same as I-30 | 2026-12-23 |
| L-5 | sources.js, adaption_job | Adaption: GTM engineer posting | Correct | Opens; listed. | same as GL-8 | 2026-12-23 |
| L-6 | sources.js, bluejay_job | Bluejay: GTM Engineer posting, with its interview steps | Correct | Opens; posted about 6 months ago, still listed. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer | 2026-12-23 |
| L-7 | sources.js, hud_job | HUD: GTM Engineer posting, with its interview steps | Correct | Opens; about 8 months old; its steps are two technical interviews and a 5-day work trial. | https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | 2026-12-23 |
| L-8 | sources.js, weave_job | Weave: Founding GTM Engineer posting, with its interview steps | Correct | Opens; about 11 months old. | https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer | 2026-12-23 |
| L-9 | sources.js, folsom_job | Reason, listed before as Folsom AI | Correct | Opens; about 1 month old. YC's Folsom AI company page and job page redirect to Reason. | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| L-10 | sources.js, lumana_job | Lumana: GTM Engineer posting, with its interview steps and its rule on AI | Correct | Opens; published 2026-11-30; Caesarea office. | same as GL-11 | 2026-12-23 |
| L-11 | sources.js, secfix_job | Secfix: GTM Engineer posting for recent graduates in India | Correct | Opens; published 2026-11-06; title GTM Engineer (Fresh grad, India). | https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf | 2026-12-23 |
| L-12 | sources.js, lemlist_job | lemlist: GTM Engineer posting, with its interview steps | Correct | Opens; published 2026-11-09. Its full title is GTM engineer, Growth and PLG, which the source title shortens. | same as I-25 | 2026-12-23 |
| L-13 | sources.js, clay_hire | Clay: how to hire a GTM engineer, advice to employers (April 2026) | Correct | Opens; dated 14 April 2026. | same as GL-10 | 2026-12-23 |
| L-14 | sources.js, opus_ws | Opus, a hiring vendor: a RevOps CRM change-control work sample | Correct | Opens; published 2026-09-14, modified 2026-09-16. | same as KD-7 | 2026-12-23 |
| L-15 | sources.js, sf_winrate | Salesforce: what a win rate is | Correct | Opens; byline 29 June 2026, modified 2026-09-21. What it backs: see I-8. | same as I-8 | 2026-12-23 |
| L-16 | sources.js, hs_coverage | HubSpot for Startups: what pipeline coverage is | Correct | Opens. | same as I-11 | 2026-12-23 |
| L-17 | sources.js, sf_stdmatch | Salesforce Help: the standard account matching rule | Cannot verify | For curl and WebFetch the page is a JavaScript shell with no text. The browser pane had no free tab, and the two Salesforce Help tabs open in it belong to other sessions and show another article. The rule was read in Salesforce's own Spring '20 PDF instead (I-15). | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| L-18 | sources.js, sf_upsert | Salesforce REST API: upsert records by External ID | Cannot verify | developer.salesforce.com returns 403 to every automated read, its home page and a made-up address included, so the link cannot be tested this way. The content was read in the official PDF (I-16). Other pages of the same docs site load normally in the browser pane. | https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html | 2026-12-23 |
| L-19 | sources.js, sf_owner | Salesforce Object Reference: frequently occurring fields, with OwnerId | Cannot verify | As L-18. The spelling fequently in the address is Salesforce's own; its classic address has the same spelling. The content was read in the official PDF (I-17). | https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html | 2026-12-23 |
| L-20 | sources.js, fpp | https://otexts.com/fpp3/accuracy.html | Outdated | The address now redirects to the toolbox chapter (toolbox.html#sec-accuracy). The section, 5.8 Evaluating point forecast accuracy, and its definitions are unchanged. | https://otexts.com/fpp3/toolbox.html#sec-accuracy | 2026-12-23 |
| L-21 | sources.js, bridge | The Bridge Group: 2026 AE models, motions and metrics, a survey of 158 companies | Correct | Opens. | same as I-21 | 2026-12-23 |
| L-22 | sources.js, leandata | LeanData, a routing vendor: lead routing software guide | Correct | Opens; published 2026-04-20, modified 2026-07-27. | same as I-23 | 2026-12-23 |
| L-23 | sources.js, gmail_rules | https://support.google.com/a/answer/81126 | Outdated | The address answers with a permanent redirect (301) to the Gmail Help address. The page is now titled Email sender guidelines. | https://support.google.com/mail/answer/81126 | 2026-12-23 |
| L-24 | sources.js, gmail_pm | Google: Postmaster Tools dashboards, with how the spam rate is counted | Correct | Opens. | same as GM-3 | 2026-12-23 |
| L-25 | sources.js, count | Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings | Correct | GitHub answers 200, and the public copy is identical to the local note today. | same as I-1 | 2026-12-23 |
| L-26 | sources.js, gtmcount | Our count: 8 printed GTM engineer loops and 20 employers' postings | Correct | As L-25. | same as I-28 | 2026-12-23 |
| L-27 | sources.js, g_linkedin | Glassdoor: LinkedIn Sales Operations Analyst interviews | Cannot verify | Glassdoor returns 403 to automated reads; not worked around. | https://www.glassdoor.com/Interview/LinkedIn-Sales-Operations-Analyst-Interview-Questions-EI_IE34865.0,8_KO9,33.htm | 2026-12-23 |
| L-28 | sources.js, g_leidos | Glassdoor: a Leidos interview review | Cannot verify | As L-27. | https://www.glassdoor.com/Interview/Leidos-Interview-E730545-RVW74547314.htm | 2026-12-23 |
| L-29 | sources.js, b_linkedin | Blind: a LinkedIn sales strategy and operations case interview (2021) | Correct | Opens; a September 2021 thread. The advice is in a reply from a user tagged LinkedIn. It is a candidate report, not a grading source. | same as KD-4 | 2026-12-23 |
| L-30 | sources.js, gtmsearch | GTM Engineer Search, a recruiter: the GTM engineer case study interview (August 2026) | Correct | Opens. | same as WT-5 | 2026-12-23 |
| L-31 | sources.js, gtmsearch_ai | GTM Engineer Search, a recruiter: AI policy for GTM engineer interviews (August 2026) | Correct | Opens. | https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/ | 2026-12-23 |
| L-32 | sources.js, gtmepulse | GTME Pulse, a career site: GTM engineer interview questions (March 2026) | Correct | Opens; dated March 2026. | same as GM-5 | 2026-12-23 |
| L-33 | sources.js, capture_job (not cited in scope; RA-20 adds it to idea 18) | A capture analyst posting in Leesburg | Correct | Opens on ClearanceJobs, posted about 3 weeks ago. It names capture briefings, gate review materials, PWin assessments, color team reviews and Shipley. | the capture_job address in sources.js | 2026-12-23 |
| N-1 | coverage_sales_revops.md, the 21 rows and the sales operations count table | Every n in the table | Correct | A script recount of S1 to S21 matches every stated n (16, 9, 7, 5, 4, 3, 2, 1, 1). The other apparent differences are in parentheses or in job duties only. | same as I-1 | 2026-12-23 |
| N-2 | coverage_sales_revops.md, Leidos panel lines (takeaway, Growth Operations table, tag table) | Behavioral panels in 4 of 4 reports; panels of two to four people | Partly right | The note's own L1 to L4 record a panel in 3 of 4 (L2 has none), with interviewers in pairs (L1) and three or more people (L4). All four have behavioral or resume questions. | same as I-1 | 2026-12-23 |
| N-3 | coverage_sales_revops.md, row A small live change | A practitioner guide says interviewers change a fact mid-session, quoted as to see how the candidate adapts | Partly right | Those words are not on the GTM Engineer Search page today; the page has no form of the word adapt. What it says is as WT-6. | same as WT-5 | 2026-12-23 |
| N-4 | coverage_sales_revops.md, rows Commission calculation (count table and tag table) | Found only in tests for commission analysts | Partly right | As I-33. | same as I-33 | 2026-12-23 |
| N-5 | coverage_se_presales.md, section 6, row Founder, CEO or executive call | 15 to 60 minutes, usually first | Partly right | First in at least 3 of 6 (Bluejay, Harper, Reason). Weave's first step is a 15-minute intro call with an unnamed person; at Secfix and lemlist the founder or CEO comes later. The site's "often first" is right. | the 8 posting URLs | 2026-12-23 |
| N-6 | coverage_se_presales.md, section 6, the 8 loops | 7 of 8 with a take-home, timed task or trial; 6 of 8 founder or CEO; 4 take-homes, 3 trials, 3 live, 2 debriefs, 0 mock discovery | Correct | All match the 8 postings read today. | the 8 posting URLs | 2026-12-23 |
| N-7 | coverage_sales_revops.md, row S3 (Brevo) | A 30-minute call, a manager interview, a take-home and a debrief | Cannot verify | The listing site returned HTTP 429 on three tries, the last today. | https://revopsroles.com/jobs/b41643c6-d7e7-4dd2-bd73-35ff83d04955 | 2026-12-23 |

## 2. Fixes needed

Each Current text below was copied from its file by a script, which also confirmed that it occurs exactly once in that file. RA-1 to RA-23 change the site. RA-24 to RA-30 change the count notes, which the AGENTS.md rule says must stay in step with the site ("A corrected fact can stand in several places").

### RA-1 (LP-4, Partly right): site/data/interview/revops-topics-1.js, topic loop, table, row "Hiring manager", column "How often"

Current:

```text
["Hiring manager", "30 minutes at Clipboard [[clip_job]]",
```

Replacement:

```text
["Hiring manager", "3 of 21, and 30 minutes at Clipboard [[count clip_job]]",
```

### RA-2 (LP-5, Partly right): site/data/interview/revops-topics-1.js, topic loop, table, row "Panel or senior leader"

Current:

```text
"A panel in 4 of 21, a senior leader in 2 of 21 [[count]]"
```

Replacement:

```text
"A panel or onsite in 4 of 21, a senior leader in 2 of 21 [[count]]"
```

### RA-3 (LP-10, Partly right): site/data/interview/revops-topics-1.js, topic loop, more, item 3 (Leidos)

Current:

```text
"**Leidos** reports, all for other jobs, describe panels of two to four people with questions about your resume. None mentions a take-home. [[count g_leidos]]"
```

Replacement:

```text
"**Leidos** reports, all for other jobs, describe behavioral and resume questions. Three of the four describe panels: interviewers in pairs in one report, three or more people in another. None mentions a take-home. [[count g_leidos]]"
```

### RA-4 (LP-14, Wrong): site/data/interview/revops-topics-1.js, topic loop, model answer (a), first words

Current:

```text
a: "Yes, three. First, what is the case like?
```

Replacement:

```text
a: "Yes, a few. First, what is the case like?
```

### RA-5 (KD-4, Partly right): site/data/interview/revops-topics-1.js, topic kinds, table, row "What they grade"

Current:

```text
["What they grade", "Structure, thought process and a data mindset [[b_linkedin]], and a clear thesis backed by the data [[count]]", "Ownership, clarity and judgment [[clip_hire]], plus care with data and how you checked the AI's work [[clip_job]]"]
```

Replacement:

```text
["What they look for", "Structure, thought process and a data mindset, in advice on Blind for a LinkedIn case [[b_linkedin]], and a clear thesis backed by the data, in a prep guide [[count]]", "Ownership, clarity and sound judgment, which Clipboard looks for in every case [[clip_hire]], and care with data and with checking AI work, which its posting asks for [[clip_job]]"]
```

### RA-6 (KD-7, Partly right): site/data/interview/revops-topics-1.js, topic kinds, more, item 2 (the published practice task)

Current:

```text
a possible duplicate, a missing lead status, an owner change without a note,
```

Replacement:

```text
a possible duplicate, a missing lead status, a lead with no company, a customer whose open status the policy does not cover, an owner change without a note,
```

### RA-7 (WT-6, Partly right): site/data/interview/revops-topics-1.js, topic walkthrough, more, item 3, last sentence

Current:

```text
It also says that in live exercises an interviewer may change a fact halfway to see how you adapt. [[gtmsearch]]
```

Replacement:

```text
It also suggests an exercise in which you present a plan you prepared, and the interviewer stops you to change one fact, to see whether you can let go of part of the plan. [[gtmsearch]]
```

### RA-8 (AI-1, Partly right): site/data/interview/revops-topics-1.js, topic aiwork, what, first sentence

Current:

```text
what: "All three postings in our sample make AI part of the job.
```

Replacement:

```text
what: "All three postings we read in full make AI part of the job.
```

### RA-9 (AI-3, Partly right): site/data/interview/revops-topics-1.js, topic aiwork, why

Current:

```text
AI work is in 3 of 3 of the postings we read, and in none of the 18 candidate reports in our count,
```

Replacement:

```text
AI work is in all 3 of the postings we read in full (Clipboard, Kin and Leidos), and in none of the 18 candidate reports in our count,
```

### RA-10 (AI-5, Partly right): site/data/interview/revops-topics-1.js, topic aiwork, more, item 1

Current:

```text
and marks down accuracy claims without labeled data. [[gtmsearch]]
```

Replacement:

```text
and in another exercise marks down accuracy measured against labels written after reading the output. [[gtmsearch]]
```

### RA-11 (GL-5, Partly right): site/data/interview/revops-topics-1.js, topic gtmloop, table, row "Live build"

Current:

```text
["Live build", "3", "A live session on a systems problem, thinking out loud [[bluejay_job]]"]
```

Replacement:

```text
["Live build", "3", "Live work while you think out loud: a systems problem at Bluejay, a 45-minute launch and video sprint at Reason, live coding in a 90-minute interview at Secfix [[bluejay_job folsom_job secfix_job]]"]
```

### RA-12 (GL-7b, Wrong): site/data/interview/revops-topics-1.js, topic gtmloop, why

Current:

```text
and 6 of 8 include a founder. [[gtmcount]] The sample is small
```

Replacement:

```text
and 6 of 8 include a founder or the CEO. [[gtmcount]] The sample is small
```

### RA-13 (GL-9, Partly right): site/data/interview/revops-topics-1.js, topic gtmloop, more, item 1, last sentence

Current:

```text
At Clay, the title is also used for a customer-facing technical seller, and then the solutions engineer rounds apply. [[gtmcount]]
```

Replacement:

```text
At Clay, the title is also used for a customer-facing technical seller, and the posting for that team's manager names discovery methods, demo structures and qualification, so for that job prepare the solutions engineer material too. [[gtmcount]]
```

### RA-14 (GM-3, Partly right): site/data/interview/revops-topics-1.js, topic gtmmeasure, table, row "Spam rate"

Current:

```text
"Spam reports divided by email delivered to the inbox. Google asks senders to stay below 0.3%, and advises below 0.1% [[gmail_rules gmail_pm]]"
```

Replacement:

```text
"The share of mail delivered to engaged recipients' inboxes that they mark as spam, as Postmaster Tools counts it for DKIM-authenticated mail to Gmail. Google asks senders to stay below 0.3%, and advises below 0.1% [[gmail_rules gmail_pm]]"
```

### RA-15 (M-4, Partly right): site/data/interview/revops-review.js, method table, row "Panel at a government contractor"

Current:

```text
"Short stories, for two to four people [[count]]"
```

Replacement:

```text
"Short stories, for a panel of two or more people [[count]]"
```

### RA-16 (I-8, Partly right): site/data/interview/revops-review.js, idea 6, d

Current:

```text
d: "Won divided by won plus lost. Say whether you count deals or dollars, and from which stage. 12 won, 11 lost and 6 open is 12 / 23 = 52.2%. [[sf_winrate]]"
```

Replacement:

```text
d: "Won divided by won plus lost, counted from the same stage as your pipeline, as HubSpot does it. [[hs_coverage]] Say whether you count deals or dollars. 12 won, 11 lost and 6 open is 12 / 23 = 52.2%. Salesforce's page divides won deals by all qualified opportunities in the period instead. If the 6 open deals were in that base, the rate would be 12 / 29 = 41.4%, so say which base you use. [[sf_winrate]]"
```

### RA-17 (I-11 and I-13, Partly right): site/data/interview/revops-review.js, idea 7, d

Current:

```text
d: "Open pipeline divided by what is left of the target. At a 25% win rate you need about 4x. The famous 3x fits a win rate of about 33%. [[hs_coverage]]"
```

Replacement:

```text
d: "Open pipeline divided by the target for the period, usually a quarter, as HubSpot defines it. The coverage you need is 1 divided by the win rate: at a 25% win rate, about 4x. [[hs_coverage]] By the same math, a 3x rule of thumb fits only a win rate of about 33%. Once the quarter is under way, compare the open pipeline with what is left of the target."
```

### RA-18 (I-18, Partly right): site/data/interview/revops-review.js, idea 11, d, first sentence

Current:

```text
d: "All 3 postings in our sample make AI part of the job.
```

Replacement:

```text
d: "All 3 postings we read in full (Clipboard, Kin and Leidos) make AI part of the job.
```

### RA-19 (I-25, Wrong): site/data/interview/revops-review.js, idea 16, d

Current:

```text
and 6 of 8 include a founder. None has a mock discovery call. [[gtmcount]]
```

Replacement:

```text
and 6 of 8 include a founder or the CEO. None has a mock discovery call. [[gtmcount]]
```

### RA-20 (I-29, I-30 and I-31, Partly right): site/data/interview/revops-review.js, idea 18, the whole entry (imp and d)

Current:

```text
{ imp: "less", t: "At a government contractor, know the capture words", d: "Gate review, PWin, bid or no bid, the Win Plan and color teams. The Leidos reports we found, all for other jobs, describe behavioral panels and no take-home. [[leidos_job count]]" }
```

Replacement:

```text
{ imp: "more", t: "At a government contractor, know the capture words", d: "Gate review, PWin, bid or no bid, the Win Plan and color teams. [[leidos_job capture_job count]] The Leidos reports we found, all for other jobs, describe behavioral and resume questions, mostly in panels, and no take-home. [[count]]" }
```

### RA-21 (I-33, Partly right): site/data/interview/revops-review.js, idea 19, d, first sentence

Current:

```text
d: "It shows up in 0 of 21 descriptions, only in tests for commission analysts.
```

Replacement:

```text
d: "It shows up in 0 of 21 descriptions, and we found it only as an exercise in general Excel practice tests.
```

### RA-22 (L-23, Outdated): site/data/interview/revops-sources.js, source gmail_rules, u

Current:

```text
u: "https://support.google.com/a/answer/81126" }
```

Replacement:

```text
u: "https://support.google.com/mail/answer/81126" }
```

### RA-23 (L-20, Outdated): site/data/interview/revops-sources.js, source fpp, u

Current:

```text
u: "https://otexts.com/fpp3/accuracy.html" }
```

Replacement:

```text
u: "https://otexts.com/fpp3/toolbox.html#sec-accuracy" }
```

### RA-24 (N-2, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, section on Growth Operations, takeaway paragraph

Current:

```text
Leidos interviews look like behavioral panels (4 of 4 reports), with a case in 1 of 4 and no take-home found.
```

Replacement:

```text
Leidos interviews look like behavioral and resume questions (4 of 4 reports), mostly in panels (3 of 4), with a case in 1 of 4 and no take-home found.
```

### RA-25 (N-2, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, table "Tested or expected items, Growth Operations", panel row

Current:

```text
| Behavioral and resume questions in a panel | 4 of 4 Leidos reports | Panels of two to four people; about 45 minutes in one report | Specific examples | L1 to L4 |
```

Replacement:

```text
| Behavioral and resume questions, mostly in a panel | 4 of 4 Leidos reports; a panel in 3 of 4 (L1, L3, L4) | Interviewers in pairs (L1); three or more people (L4); about 45 minutes in one report | Specific examples | L1 to L4 |
```

### RA-26 (N-2, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, Recommended tag, Growth Operations, panel row

Current:

```text
| Behavioral panel with resume questions | More important | 4 of 4 Leidos reports | |
```

Replacement:

```text
| Behavioral panel with resume questions | More important | 4 of 4 Leidos reports (a panel in 3 of 4) | |
```

### RA-27 (N-3, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, table "Tested items, Sales Ops and RevOps", row "A small live change"

Current:

```text
A practitioner guide says interviewers change a fact mid-session "to see how the candidate adapts" (practitioner opinion)
```

Replacement:

```text
A recruiter's guide suggests an exercise in which the interviewer stops a prepared presentation and changes one fact, to see whether the candidate can let go of part of the plan (recruiter's guide, read 2026-12-23)
```

### RA-28 (N-4, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, table "Tested items, Sales Ops and RevOps", row "Commission calculation"

Current:

```text
Found only in tests for commission analysts:
```

Replacement:

```text
Found only as exercises in general Excel practice tests:
```

### RA-29 (N-4, Partly right): research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, Recommended tag, Sales Ops and RevOps, row "Commission calculation"

Current:

```text
| Commission calculation | Can skip | 0 of 21 | Only in commission analyst tests |
```

Replacement:

```text
| Commission calculation | Can skip | 0 of 21 | Only in general Excel practice tests |
```

### RA-30 (N-5, Partly right): research_notes/Solutions and GTM prep verification/coverage_se_presales.md, section 6, GTM table, row "Founder, CEO or executive call"

Current:

```text
| 15 to 60 minutes, usually first |
```

Replacement:

```text
| 15 to 60 minutes, first in at least 3 of 6 (Bluejay, Harper, Reason) |
```
### Rows that are not Correct but need no text change

These rows are Cannot verify because the source blocks automated reads. In each case the claim matches the count note or Salesforce's official PDF, so no change is proposed.

- EN-3: the 20 GTM postings behind 18, 17, 16 and 14 of 20 are not listed anywhere, so the count cannot be rerun.
- L-17: the Salesforce Help page is a JavaScript shell; the rule was read in Salesforce's Spring '20 PDF.
- L-18 and L-19: developer.salesforce.com returns 403 to every automated read; the text was read in the version 68.0 PDFs.
- L-27 and L-28: Glassdoor returns 403.
- N-7: the Brevo listing (S3, not cited in the guide) returned 429.

### Related places outside this scope

These hold the same facts but were not checked row by row. They may need the same change.

- `revops-topics-2.js`, topic winrate: it gives won divided by won plus lost, leaving open deals out, and cites [[sf_winrate]]. This is the same problem as I-8: cite [[hs_coverage]] for that formula, or say that Salesforce divides by all qualified opportunities.
- `revops-topics-2.js`, topic coverage: it gives open pipeline divided by the part of the target still open, and the table row Open pipeline / (target minus closed so far), citing [[hs_coverage sf_velocity]]. This is the same problem as I-11: HubSpot divides by the target for the period. The table's arithmetic is right ($1,050,000 / $300,000 = 3.5x).
- `site/data/q/salesops.js` has the old gmail_rules address. It, `site/data/guide/pm.js`, `site/data/guide/dc-capacity.js` and `site/data/q/cost.js` have the old FPP address. Both addresses still redirect, so nothing is broken.
- The capture topic in `revops-topics-2.js` already cites [[capture_job]] and is tagged more. RA-20 brings idea 18 in line with it.

## 3. Counts

- Rows checked: 152. Every claim, number, tag reason and link in scope has a row; rows group claims that share one source.
- Rows per verdict: Correct 115; Partly right 25; Wrong 3; Outdated 2; Cannot verify 7.
- Fixes needed: 30. 23 are in the site files: 20 text changes, 1 tag change together with its text (RA-20), and 2 addresses. 7 are in the count notes. All 23 site fixes were applied together to a copy of `site/`. `check-data.js` gave the same output before and after, with no unknown `[[key]]`, no model answer outside 75 to 225 words (loop's answer goes from 133 to 134 words), no table wider than 4 columns, and no dash characters.
- Links checked: 33 source links in `revops-sources.js` (the 32 cited in scope, plus capture_job, which RA-20 adds to idea 18).
  - Opened, with the right title: 26. What each one backs is in its claim rows; sf_winrate backs idea 6 only in part (I-8).
  - Moved, but still redirecting to the same content: 2 (fpp, gmail_rules).
  - Failed or blocked: 5. sf_stdmatch needs JavaScript; sf_upsert and sf_owner get 403 from developer.salesforce.com; g_linkedin and g_leidos get 403 from Glassdoor.
- Supporting pages opened to check claims: 19, of which 1 failed (the Brevo listing, 429).
  - 5 YC company pages (Bluejay, Weave, Harper, HUD, Reason), and the Folsom AI company and job addresses, which redirect to Reason.
  - 2 Clay postings; lemlist's company page and careers page.
  - 3 Salesforce PDFs (Spring '20 duplicate management, REST API v68.0, Object Reference v68.0).
  - JobTestPrep's and GoSkills' commission exercises; the Brevo listing.
  - The public GitHub copies of both count notes, which are identical to the local ones.

## 4. Comparison with the earlier verdicts

I read these only after the verdicts above were written: `revops_guide_verification.md`, `fixes_applied_revops_guide.md` and `revops_facts_and_salesops_check.md` in `research_notes/Solutions and GTM prep verification/`. Where they overlap, I also read `revops_pipeline_crm_check.md` and `revops_growth_and_terms_check.md` in this folder.

Where we agree: the counts (R-1, R-24's 7 of 8, R-32), Clipboard's and Kin's steps (R-2, R-7), the AI duties in the three postings (R-19's facts), the Google limits and bulk rules (R-34), GTME Pulse (R-36), FPP, Bridge and LeanData. The earlier fixes behind the current text of R-9, R-20, R-25, R-26, R-28, R-29 and R-35 were real improvements.

Where I disagree:

1. Idea 6, win rate (R-65 Correct; I-8 Partly right). The earlier fact bank (PM-1) itself says Salesforce divides by total qualified opportunities, but idea 6 still cites Salesforce for won divided by won plus lost. The sibling check `revops_pipeline_crm_check.md` (V-09) independently finds the same problem in the winrate topic.
2. Idea 7, coverage (R-64 Correct; I-11 and I-13 Partly right). PM-2 itself says HubSpot divides by the target for the period and gives no 3x rule, but the idea still cites HubSpot for both the remaining-target version and the famous 3x. The sibling V-17 independently finds the same in the coverage topic.
3. Founders (R-24 Correct; I-25 and GL-7b Wrong). lemlist's own company page shows that the CEO in its loop is not its founder, so a founder is in 5 of 8 loops. The earlier fix to the question so-43 already says founder or CEO; idea 16 and the gtmloop why do not yet.
4. Live build row (R-27 Correct; GL-5 Partly right). The earlier row checked Bluejay only. The note's own table describes Reason's live step as a launch sprint and Secfix's as live coding.
5. Opus list (R-12 Correct; KD-7 Partly right). Two planted items, C-107 and C-106, are missing.
6. The changed fact (R-15 Correct; WT-6 Partly right) and labels written after the output (R-21 Correct; AI-5 Partly right). Both are paraphrased more loosely than the page.
7. Leidos panels (R-6 Cannot verify, R-96 Correct; LP-10, I-31 and M-4 Partly right). This needs no Glassdoor page: the note's own L1 to L4 show a panel in 3 of 4, so its 4 of 4 is an internal error.
8. Idea 18 (R-96 Correct; I-29 and I-30 Partly right). The tag less goes against the note's More important and the capture topic's more, and leidos_job backs only the gate reviews.
9. Idea 19 (R-58 Correct; I-33 Partly right). The two sources are general Excel practice pages, not tests for commission analysts.
10. "In our sample" (R-19 Correct; I-18, AI-1 and AI-3 Partly right). The earlier rows do not discuss which set of three postings the words point to.
11. Spam rate (R-35 Partly right, fixed to delivered to the inbox; GM-3 still Partly right). The base is engaged recipients' inboxes, and DKIM-authenticated mail only. The sibling terms check (C-20) rates the card version Correct.
12. Clay (R-29 Partly right, fixed by adding [[gtmcount]]; GL-9 still Partly right). "The rounds apply" is still an inference stated as a fact.
13. Loop table (R-1 and R-2 Correct; LP-4 and LP-5 Partly right). The Hiring manager row gives a length in the How often column, and the note's 4 of 21 is a panel or onsite.
14. Links. The earlier note listed the gmail_rules redirect as harmless. I mark it Outdated, with an optional address fix, because the page moved permanently (L-23). The FPP redirect (L-20) is not in the earlier note.
15. The loop model answer's "Yes, three" (LP-14) has no row in the earlier files.
