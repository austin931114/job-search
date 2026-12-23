# RevOps guide, pipeline and CRM topics: second claim-by-claim check (2026-12-23)

Scope: the 13 topics funnel, winrate, coverage, forecast, objects, dupes, hygiene, bulk, capacity, territory, routing, bottleneck and sqlops in `site/data/interview/revops-topics-2.js`, and the 43 sources they cite in `site/data/interview/revops-sources.js`. Every page was opened on 2026-12-23.

Short names used below:

- "topics-2" is `site/data/interview/revops-topics-2.js`.
- "sources" is `site/data/interview/revops-sources.js`.
- "count note" is `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md`. Its line numbers are as of 2026-12-23.
- A place such as `winrate.more.1` is the topic id, the field and the item number, counted from 0.

## Method

- Loaded the three revops data files with node's vm module and a context of { window: {} }, and dumped every field of the 13 topics.
- Opened every cited page. curl worked for most sites. developer.salesforce.com and bls.gov refused curl (HTTP 403), help.salesforce.com needs a browser to render, and otexts.com timed out, so those pages were read in the app's built-in browser, and BLS with a web fetch tool. Glassdoor refused (HTTP 403), and I did not work around it.
- Recomputed every number with python3: 36 checks, none off, plus a binomial check for the win rate answer.
- Ran the SQL example, and the four query ideas in the sqlops table, in SQLite 3.51.3 on made-up data.
- Checked the site rules with a node script: answer length, table columns, no [[key]] in a table head, every [[key]] defined, no em or en dashes, every term and see link defined.
- What the sources say is paraphrased below, not quoted. Quotation marks mark the guide's own text.
- Independence: I formed my verdicts before opening any earlier verdict file. Before writing this file I ran one search over the three earlier files that printed only file names (grep -l, 19 phrases), so it showed which file contains a phrase but not what the file says about it. I read those files only after this table and the fixes were written. The comparison is in the last section.

## 1. Verification table

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| V-01 | topics-2 funnel.what | "The conversion rate of a stage is the share of deals that enter it and later reach the next one." | Correct | No source cited. Standard definition, and it matches the cohort rule in funnel.more.0. | none | 2026-12-23 |
| V-02 | topics-2 funnel.table | "80 of 200 reached Proposal: 40%"; "30 of 80 were won: 37.5%"; "30 of 200 = 15%, which is 40% times 37.5%" | Correct | Recomputed: 0.40, 0.375, 0.15, and 0.40 x 0.375 = 0.15. | none (arithmetic) | 2026-12-23 |
| V-03 | topics-2 funnel.why | "A case on go-to-market data is the most common kind of case content: 5 of 21 descriptions ask you to analyze sales or go-to-market data and recommend, for example by finding a bottleneck or saying where sales should focus. [[count]]" | Correct | Count note line 60: analyze a sales or go-to-market data set and recommend, 5 of 21, typical form find bottlenecks, find insights, say where sales should focus. Line 311 calls it the most common kind of case content. No other content row on lines 56 to 70 is above 5, except the case itself (16) and its formats. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-04 | topics-2 funnel.more.1 | "The win rate you plan with depends on where you start counting. ... pair each rate with pipeline counted from the same stage. [[hs_coverage]]" | Correct | HubSpot says the win rate depends on the stage where you start counting, and that you must pair it with pipeline counted from the same stage. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-05 | topics-2 funnel.what (last sentence), funnel.why (last sentence), funnel.more.0, funnel.breaks, funnel.checks, funnel.next | "The funnel is the usual first cut."; "Count by cohort."; "Can a deal skip a stage?" | Correct | No source cited. Standard analysis practice. | none | 2026-12-23 |
| V-06 | topics-2 funnel.a, funnel.s | Sample answer; s: "hs_coverage" | Correct | hs_coverage backs the two points that need a source: count from the same stage, and deals that can't close in time. Revenue as wins times average deal size is arithmetic. Optional: add sf_velocity, which names the same levers. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-07 | topics-2 funnel.imp | More important | Correct | Count note line 311 tags analyze-and-recommend More important (5 of 21), and the funnel is the first cut of that case. Caveat: line 324 tags metric definitions, conversion included, Less important ("rarely asked alone"). | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-08 | topics-2 funnel.terms, funnel.see | stage-conversion, sales-pipeline, customer-cohort; bi#t-case | Correct | All three terms exist in `site/data/t/`, and bi#t-case exists in the bi guide. | none (script) | 2026-12-23 |
| V-09 | topics-2 winrate.what | "**Win rate** is the share of decided deals that were won: won divided by won plus lost. Leave open deals out ... [[sf_winrate]]" | Partly right | Salesforce's win rate page (dated June 29, 2026) defines win rate as the share of qualified opportunities in a period that close as won, and its formula divides won deals by total opportunities. It never says to leave open deals out; in its example all 200 opportunities are already won, lost or dropped. The guide's rule is sound practice, but the cited page counts another way. Fix RC-1. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| V-10 | topics-2 winrate.table, winrate.checks.0 | "12 / 23 = 52.2%"; "4 / 5 = 80%"; "$200K / $1.2M = 16.7%" | Correct | Recomputed: 0.5217, 0.80, 0.1667. | none (arithmetic) | 2026-12-23 |
| V-11 | topics-2 winrate.why | "Win rate sits inside most cases, and it is the number behind pipeline coverage and capacity plans." | Correct | Count note line 324 gives "inside most cases" for metric definitions. That is the note's judgment, not a count. Coverage needed is 1 divided by the win rate (HubSpot). | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-12 | topics-2 winrate.why | "Pipeline reviews, with numbers such as bookings, awards and win rate, are named in 6 of 8 growth operations postings. [[count]]" | Correct | Count note line 187: pipeline reporting and pipeline reviews (submissions, awards, bookings, win rate, forecast against plan), 6 of 8 postings. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-13 | topics-2 winrate.why | "Salesforce calls 20% to 30% a good baseline for qualified opportunities, but gives no source, so use it as a rule of thumb only. [[sf_winrate]]" | Correct | The page's FAQ gives 20% to 30% as a typical baseline for qualified opportunities, says it varies a lot by industry and deal type, and cites nothing for it. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| V-14 | topics-2 winrate.more, winrate.breaks, winrate.checks.1 and 2, winrate.next | "Decide what counts as a loss."; "Measure it on deals that reached the same stage."; "Compared with what?" | Correct | No source cited. Standard practice; more.1 matches HubSpot's point on the starting stage. | none | 2026-12-23 |
| V-15 | topics-2 winrate.a, winrate.s | "Thirty percent of 20 decided deals could easily be luck."; s: "sf_winrate" | Correct | If the true win rate is 20%, the chance of 6 or more wins in 20 deals is 0.196 (binomial, recomputed), so luck is plausible. The Salesforce page warns that reps who open opportunities at different points distort the rate, and that strict qualification raises it, which backs the answer's first check. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| V-16 | topics-2 winrate.imp | More important | Correct | Count note line 334: pipeline review metrics, win rate among them, More important for growth operations (6 of 8 postings). Caveat: line 324 tags metric definitions Less important. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-17 | topics-2 coverage.what | "**Pipeline coverage** is open pipeline divided by the part of the target that is still open. ... [[hs_coverage sf_velocity]]" | Partly right | HubSpot (modified 2026-10-19) divides open pipeline by the revenue target for the period, and its calculator compares $6.5M open with the whole $2M target (3.3x). Dividing by the part still open is a valid variant partway through a period, but it is not what the cited page says. Fix RC-2. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-18 | topics-2 coverage.what, coverage.table row 2 | "The coverage you need is about one divided by the win rate."; "Win rate 25%: about 4x" | Correct | HubSpot gives the coverage you need as 1 divided by the win rate. 1 / 0.25 = 4. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-19 | topics-2 coverage.table row 1 | "Open pipeline / (target minus closed so far)"; "$1,050,000 open, $300,000 left to close: 3.5x" | Partly right | The arithmetic is right (3.5). The formula is the variant for partway through a period, not HubSpot's, as in V-17. Fix RC-3. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-20 | topics-2 coverage.table row 3, coverage.more.2 | "(Qualified deals x average deal x win rate) / cycle length in days"; "150 x $1,000 x 25% / 30 days = $1,250 a day [[sf_velocity]]"; "Velocity has four levers" | Correct | Salesforce's sales velocity post (March 12, 2024, modified 2026-10-01) gives (opportunities x deal value x win rate) / length of sales cycle, counts opportunities as qualified leads, and works 150 x $1,000 x 0.25 / 30 = $1,250 a day. The page prints the rate as 0.25%, a typo: its arithmetic uses 25%. Four inputs, so four levers. | https://www.salesforce.com/blog/sales/sales-velocity/ | 2026-12-23 |
| V-21 | topics-2 coverage.why, coverage.imp | "A forecast is the main task in only 1 of 21 descriptions, [[count]]"; Less important | Correct | Count note line 62 (a forecast, 1 of 21) and line 318 (forecasting: categories, coverage, accuracy, Less important, 1 of 21). | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-22 | topics-2 coverage.more.0 | "**Coverage is a floor, not a forecast.** It can't tell you whether deals close on time. ... count only pipeline that can close in time. [[hs_coverage]]" | Correct | HubSpot calls coverage a floor, says it can't tell you whether deals close on time, and says to leave out deals created too late in the quarter to close within the usual cycle. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-23 | topics-2 coverage.more.1 | "**"3x" is a rule of thumb** that fits a win rate of about 33%. HubSpot's page gives no fixed rule. [[hs_coverage]]" | Correct | 1 / 3 = 33.3%. The page has no fixed multiple; it derives the coverage you need from your own win rate. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-24 | topics-2 coverage.breaks, coverage.checks | Mixed starting stages; next quarter's close dates; "Treating 3x as a law." | Correct | Each follows from the HubSpot page. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-25 | topics-2 coverage.a, coverage.s | "we need about four times the gap, so roughly $8 million"; s: "hs_coverage sf_velocity" | Correct | Recomputed: 4 x $2M = $8M. HubSpot backs the answer's checks on the starting stage, timing and stale deals. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| V-26 | topics-2 forecast.what | "In Salesforce each sales stage maps to a **forecast category**: Pipeline, Best Case, Commit, Closed, or Omitted for lost deals. [[sf_map]]" | Correct | Salesforce Help lists those categories and maps Closed Lost to Omitted, which forecasts leave out. | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 | 2026-12-23 |
| V-27 | topics-2 forecast.what | "Totals can count each category alone, or **cumulatively**, adding every category closer to closing. [[th_forecast]]" | Correct | Trailhead describes single category rollups and cumulative rollups. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| V-28 | topics-2 forecast.what | "**Forecast error** is the actual minus the forecast. [[fpp]]" | Correct | FPP section 5.8 defines the forecast error as the observed value minus the forecast. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| V-29 | topics-2 forecast.table, forecast.checks.0 | "Commit = $300K + $400K = $700K"; "Best Case = $900K"; "Open pipeline = $1.0M, without Closed [[th_forecast]]" | Correct | Trailhead: cumulative Commit is Commit plus Closed; Best Case adds Best Case, Most Likely, Commit and Closed; open pipeline adds Pipeline, Best Case, Most Likely and Commit, without Closed. Recomputed: 700, 900, 1,000. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| V-30 | topics-2 forecast.why, forecast.imp | "Only 1 of 21 descriptions has a forecast as the case, [[count]] so this is Less important. Growth operations at Leidos includes forecasts in its pipeline reviews. [[leidos_job]]" | Correct | Count note lines 62 and 318. The Leidos posting lists forecasts among the things its monthly and annual pipeline reviews analyze. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| V-31 | topics-2 forecast.more.0 | "HubSpot shows it as amount times deal probability. ... weigh $140K, against $350K unweighted. [[hs_forecast]]" | Correct | HubSpot (updated September 9, 2026): the weighted amount is the amount multiplied by the deal probability. Recomputed: 75 + 45 + 20 = 140; 100 + 50 + 200 = 350. | https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool | 2026-12-23 |
| V-32 | topics-2 forecast.more.1 | "Closed plus each category times its past close rate: $400K + $300K x 85% + $200K x 40% = $735K." | Partly right | The sum is right (400 + 255 + 80 = 735), but the example leaves out the $500K Pipeline category from the table, while the text says each category. No source cited. Fix RC-4. | none (arithmetic) | 2026-12-23 |
| V-33 | topics-2 forecast.more.2 | "**A manager's adjustment** changes the forecast only, never the deals. [[th_forecast]]" | Correct | Trailhead says adjustments apply to the forecast amounts only and don't change the opportunity data underneath. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| V-34 | topics-2 forecast.more.3, forecast.checks.1 | "Forecast $2.0M, actual $1.7M: the error is minus $300K, or minus 17.6% of the actual. With the forecast as the base it would be minus 15.0% ... [[fpp]]" | Correct | FPP: the percentage error is 100 times the error divided by the actual. Recomputed: minus 0.3, minus 17.65%, minus 15.0%. The forecast-based version is not an FPP measure, and the text says to state the base. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| V-35 | topics-2 forecast.more.4 | "Salesforce now calls the feature Salesforce Forecasting. Older material says Collaborative Forecasts, so know both names. [[sf_map]]" | Partly right | The claim is right, but the cited page never mentions Collaborative Forecasts, and its own title says Pipeline Forecasts. Salesforce Help's overview page is titled Salesforce Forecasting and says the feature is also called Collaborative Forecasts in some places. Fix RC-5, with a new source in RC-6. | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5; https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&type=5 | 2026-12-23 |
| V-36 | topics-2 forecast.breaks, forecast.next | "Adding Commit and Best Case as if both will close."; "Comparing a cumulative total with a single-category one."; mixing error bases | Correct | Follow from Trailhead's rollup rules and FPP's error definition. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce; https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| V-37 | topics-2 forecast.a, forecast.s | Forecast from deals and from history, weights from past close rates, measure the error; s: "th_forecast fpp" | Correct | Trailhead backs categories and rollups; FPP backs forecasting from history and measuring the error. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce; https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| V-38 | topics-2 objects.what | "Converting a qualified lead creates or matches an account and a contact, and also an opportunity unless the seller says not to. [[sf_convert sf_leadconvert]]" | Correct | The LeadConvert class turns a lead into an account and contact (or a person account) and, optionally, an opportunity. setAccountId and setContactId name an existing account and contact; setDoNotCreateOpportunity is false by default, so an opportunity is created unless it is set. Trailhead says to pick the existing account when the lead works for one. | https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html; https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning | 2026-12-23 |
| V-39 | topics-2 objects.table, objects.more.0, objects.breaks, objects.checks | What one row means; chains with no parent; job changers; a deal counted once per contact | Correct | No source cited. Standard CRM practice. | none | 2026-12-23 |
| V-40 | topics-2 objects.why | "Salesforce is named in 2 of 3 postings we read, and Clipboard lists its data model as a nice-to-have, but only 1 of the 18 candidate reports in our count describes an interview built around a CRM. [[count clip_job]]" | Correct | Count note line 85 (Salesforce, 2 of 3 priority postings: Clipboard and Leidos; line 78 sets N as Clipboard, Kin and Leidos). Line 65: Salesforce or other CRM, 2 of 21, S10 (Kempower, CRM-heavy) and S1 (Clipboard's posting), so 1 of the 18 reports S4 to S21. Clipboard's Nice to Have names Salesforce work, including data model design. Note: these 3 postings are not the "3 of them postings" in the count source's title (S1 to S3: Clipboard, Kin, Brevo). The number is right. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| V-41 | topics-2 objects.more.1 | "A lead from a company that's already in the CRM should be converted into that account ... The seller can also skip creating an opportunity ... [[sf_leadconvert]]" | Correct | setAccountId is for converting into an existing account; setDoNotCreateOpportunity skips the opportunity. | https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html | 2026-12-23 |
| V-42 | topics-2 objects.more.2 | "Median time with the current employer was 4.1 years in January 2026 ... [[bls_tenure]]" | Correct | BLS Economics Daily (November 23, 2026): median tenure with the current employer was 4.1 years in January 2026. This is the latest release. | https://www.bls.gov/opub/ted/2026/median-tenure-with-current-employer-was-4-1-years-in-january-2026.htm | 2026-12-23 |
| V-43 | topics-2 objects.a, objects.s | Count accounts with an active won deal; parents and locations; s: "sf_convert" | Correct | Trailhead's lead, account and contact model backs the choice of object; the rest is the answer's own logic. | https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning | 2026-12-23 |
| V-44 | topics-2 objects.imp | Less important | Correct | Count note line 317: Salesforce data model, Less important, 1 of 21 reports, 2 of 3 postings. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-45 | topics-2 dupes.what | "A wrong merge is worse than a missed one, because it mixes two real customers and is hard to undo." | Correct | No source cited. HubSpot says a merge can't be undone, which backs "hard to undo". | https://knowledge.hubspot.com/records/merge-records | 2026-12-23 |
| V-46 | topics-2 dupes.table row 1 | "Finds possible duplicates, by exact or fuzzy comparison of fields"; "Does nothing until a duplicate rule uses it [[th_dupes]]" | Partly right | Trailhead says an active matching rule does nothing until you pair it with a duplicate rule, and covers exact and fuzzy methods. Salesforce Help adds that a matching rule can also be used by a duplicate job, so a duplicate rule is not the only user. Fix RC-7. | https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2; https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| V-47 | topics-2 dupes.table row 2 | "Blocks the save, or allows it with an alert, and can report it"; "Through the API, an alert rule blocks the save [[sf_duprules]]" | Correct | Help lists saves through Salesforce APIs and the data import tools among the cases where no alert is shown and the record can't be saved. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| V-48 | topics-2 dupes.table row 3 | "Salesforce merge"; "A main record plus up to two others"; "The main record's values win, even blank ones [[sf_merge]]" | Partly right | The Apex Developer Guide (Winter '27) merges up to three records, and the main record's field values, null and empty ones included, always win. That is true for Apex. On the merge screen in Lightning Experience you pick up to three records, then the principal record, then any other field values to keep, so blanks don't win there. Fix RC-8, with a new source in RC-10. | https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html; https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&type=5 | 2026-12-23 |
| V-49 | topics-2 dupes.table row 4 | "Matches contacts by email and companies by domain; merges two at a time"; "Merges can't be undone [[hs_dedupe hs_merge]]" | Correct | HubSpot dedupes contacts by email address and companies by domain name. Its merge page (updated September 5, 2026) merges two records and says a merge can't be undone. | https://knowledge.hubspot.com/records/deduplication-of-records; https://knowledge.hubspot.com/records/merge-records | 2026-12-23 |
| V-50 | topics-2 dupes.why, dupes.imp | "Clipboard's posting names merges, deduplication, account mapping and enrichment as duties. [[clip_job]] No description in our count names cleanup as the task (0 of 21), but ... one hiring vendor's practice task plants a possible duplicate among its problems. [[count opus_ws]]"; More important | Correct | The Clipboard posting lists those four duties. Count note line 66 (0 of 21 as the task) and line 310 (data quality, More important). Opus's work sample plants a possible duplicate among its problems, and the guide calls Opus a vendor. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| V-51 | topics-2 dupes.more.0 | "Salesforce's standard rule never matches on the website alone. [[sf_stdmatch]]" | Correct | The standard account matching rule pairs Website only with Phone or with Billing Street; every other clause starts with the account name. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| V-52 | topics-2 dupes.more.1 | "A rule set to block or alert compares records saved together only with records already saved, not with each other, so both copies get in. A rule set to report still lists them. [[sf_duprules]]" | Correct | Help, under Timing of Saves: records saved at the same time are not compared with each other under block or alert, only with records already saved; the Report option still puts them in duplicate record sets. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| V-53 | topics-2 dupes.more.2 | "In Salesforce, a merged-away record keeps the ID of the survivor in MasterRecordId. [[sf_account]]" | Correct | Object Reference, Account: when a record was deleted by a merge, MasterRecordId holds the ID of the record that was kept. | https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html | 2026-12-23 |
| V-54 | topics-2 dupes.more.3 | "One Salesforce merge handles three records, so seven copies of one company take three merges. [[sf_merge]]" | Correct | Up to three records per merge, in Apex and on the merge screen. 7 records go to 5, then 3, then 1: three merges. Note: count note line 328 tags product limits Can skip; this bullet sits in a More important topic. | https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html | 2026-12-23 |
| V-55 | topics-2 dupes.breaks.2 | "Copying a value to the wrong record before a merge, because the main record's blanks win." | Partly right | True for an Apex merge (V-48). On the merge screen you pick the values, so blanks don't win there. Fix RC-9. | https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html; https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&type=5 | 2026-12-23 |
| V-56 | topics-2 dupes.breaks.0 and 1, dupes.checks, dupes.next | Name alone; the newer record as survivor; a review list; test on pairs whose answer you know | Correct | No source cited. Standard practice. | none | 2026-12-23 |
| V-57 | topics-2 dupes.a, dupes.s | Measure, sort, choose a survivor, merge in batches with a map; s: "sf_stdmatch sf_merge sf_duprules" | Correct | The three pages back matching, merging and the rule that stops new duplicates. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5; https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html; https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| V-58 | topics-2 hygiene.what, hygiene.more.2, hygiene.breaks, hygiene.checks, hygiene.next, hygiene.table row 3 | "Clean data is cheaper to keep than to fix."; fewer fields; "Deal left open for months" | Correct | No source cited. Standard practice. breaks.1 follows from validation rules applying to API saves. | none | 2026-12-23 |
| V-59 | topics-2 hygiene.table row 1, hygiene.more.0 | "A field required on every save, not only on the screen [[sf_required]]"; "A field made required only on the page layout still lets imports and integrations save without it." | Correct | Help: a universally required field must have a value whenever a record is saved, through the API too; required on a page layout applies only to that layout. | https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5 | 2026-12-23 |
| V-60 | topics-2 hygiene.table row 2 | "Impossible value"; "A validation rule, such as a close date before the created date [[th_validation]]" | Partly right | Trailhead explains validation rules but has no close date example. Its examples include an account number that must be numeric and a billing country that must be a valid two-letter code. A close date before the created date is not impossible: a deal entered after it was won, or a historical import, has one. Opus's practice task makes the same point about an activity date before a created date. Fix RC-11. | https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules; https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| V-61 | topics-2 hygiene.table row 4 | "No owner, or an owner who left"; "An assignment rule or a queue"; "Accounts whose owner is inactive or missing" | Partly right | Salesforce Help: assignment rules exist for leads, which go to users or queues, and for cases. They don't assign account owners, while this row's check is about accounts. Fix RC-12. | https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&type=5 | 2026-12-23 |
| V-62 | topics-2 hygiene.why, hygiene.imp | "Clipboard wants someone who guards data quality before changes reach production. [[clip_job]] Leidos asks its analyst to improve CRM data quality and user adoption. [[leidos_job]] CRM data quality is named in 5 of 8 growth operations postings. [[count]]"; More important | Correct | Clipboard: the last line of defense before changes affect production systems and large datasets. Leidos: the Sector WinIT CRM focal point, improving data quality, user adoption and reporting. Count note line 188 (5 of 8), line 335 (More important) and line 310 (data quality, More important). | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-63 | topics-2 hygiene.more.1 | "When its formula is true, the save stops with your message. Example: a close date before the created date. [[th_validation]]" | Partly right | Trailhead: when the formula returns True the data is invalid and the user sees the error message, so the first sentence is right. The example is the same problem as V-60. Fix RC-13. | https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules | 2026-12-23 |
| V-64 | topics-2 hygiene.a, hygiene.s | Owners update stale deals; weekly report; care with a blocking validation rule; test in a sandbox; s: "sf_required th_validation" | Correct | th_validation backs the validation rule point. sf_required is not used by the answer, which does no harm. | https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules | 2026-12-23 |
| V-65 | topics-2 bulk.what, bulk.table rows 2 to 5, bulk.more.3, bulk.breaks, bulk.checks, bulk.next | Backup, dry run, small batch, recount, a rerun that gives the same result; "Keep IDs as text." | Correct | No source cited. Standard practice; the Opus work sample asks for the same steps (V-68). | none | 2026-12-23 |
| V-66 | topics-2 bulk.table row 1 | "Run it in a Partial Copy or Full sandbox, which hold a copy of the data. A Developer sandbox copies only the setup [[sf_sandbox]]" | Partly right | Help: Developer and Developer Pro sandboxes copy the setup (metadata) only; a Partial Copy copies the setup plus a sample of data chosen by a sandbox template; a Full sandbox copies all the data. A Partial Copy holds a sample, not a copy of the data. Fix RC-14. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| V-67 | topics-2 bulk.why | "Clipboard's posting asks for someone "comfortable being the last line of defense before changes affect production systems and large datasets", and names data sync pipelines among the systems the analyst owns. [[clip_job]]" | Correct | The quote matches the posting word for word, and the posting lists data sync pipelines among the production systems to own. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| V-68 | topics-2 bulk.why | "One hiring vendor's published practice task asks for a dry-run change list, a test plan, a staged rollout and recovery limits. [[opus_ws]]" | Correct | Opus (September 14, 2026, updated September 15) asks for a dry-run change ledger, a test plan, a staged rollout proposal and recovery limits. The guide labels it a vendor. | https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| V-69 | topics-2 bulk.more.0 | "**Upsert on an External ID** creates a record when none matches, updates it when exactly one matches, and returns status 300 and writes nothing when several match. [[sf_upsert]]" | Correct | REST API upsert: no match creates a record, one match updates it, and several matches return HTTP 300 with nothing created or updated. | https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html | 2026-12-23 |
| V-70 | topics-2 bulk.more.1 | "Through the API, a rule set to alert blocks the save, unless the call says to allow it. [[sf_duprules sf_dupheader]]" | Correct | Help as in V-47. The REST duplicate rule header (API 52.0 and later) has allowSave, false by default; set to true, the save goes through despite an alert. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5; https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html | 2026-12-23 |
| V-71 | topics-2 bulk.more.2, bulk.a | "**Moving owners by API moves only the record.**"; "because changing the account alone doesn't" [[sf_owner]] | Correct | Object Reference, OwnerId: changing it through the API changes only that record's owner; it does not cascade to related records the way a transfer in the user interface does. | https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html | 2026-12-23 |
| V-72 | topics-2 bulk.more.4 | "Salesforce suggests Bulk API 2.0 above 2,000 records, and sending only the fields that change. [[sf_ldv]]" | Correct | The large data volumes guide calls any data operation over 2,000 records a good candidate for Bulk API 2.0 and recommends delta-only loads. | https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-api-loading-data.html | 2026-12-23 |
| V-73 | topics-2 bulk.a, bulk.s | Ask the rule; dry run with counts; backup; "a sandbox that holds a copy of the data"; small batch; s: "sf_owner sf_upsert sf_sandbox" | Correct | A Full sandbox holds a copy of the data, so the answer's wording is right. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| V-74 | topics-2 bulk.imp | More important | Correct | The count note has no row for bulk changes as such; line 310 (data quality, More important) and line 315 (automations, More important for Clipboard), with Clipboard's last-line-of-defense duty, support it. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-75 | topics-2 capacity.what, capacity.more.0, capacity.table row 2 | "**Benchmarks from the Bridge Group's 2026 survey** of 158 companies: 48% of account executives reached quota, ramp took 6.2 months on average, and the median quota was $960K. [[bridge]]" | Correct | The Bridge Group's 2026 AE report (June 22, 2026, 10th edition, 158 B2B companies, surveyed in the first half of 2026): 48% of reps at quota (51% in 2024), average ramp 6.2 months, median quota $960K. Latest edition. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| V-76 | topics-2 capacity.table row 4, capacity.checks.0 | "$9.6M / ($960K x 80%) = 12.5 fully ramped sellers"; "counts as about 0.5 for the year"; attainment of 60% | Correct | Recomputed: 12.5; 6 of 12 months is 0.5; at 60%, 16.7 sellers. | none (arithmetic) | 2026-12-23 |
| V-77 | topics-2 capacity.why, capacity.imp | "Capacity, headcount or resource allocation is the case in 2 of 21 descriptions. [[count]]"; Less important | Correct | Count note line 61 (2 of 21, S14 and S16) and line 319 (Less important). | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-78 | topics-2 capacity.more.1 | "Top-down starts from the company's financial goal ... Bottom-up starts with managers and sellers ... Most companies mix the two. Salesforce's rule of thumb is a quota that at least half the team can reach. [[sf_quota]]" | Correct | Salesforce's quota page (modified 2026-11-17) describes top-down from the company's financial goals, bottom-up from managers and reps passed up to leaders, says most companies mix the two, and advises a quota at least half of the sellers can hit. | https://www.salesforce.com/sales/sales-quotas/ | 2026-12-23 |
| V-79 | topics-2 capacity.more.2 | "**Over-assignment** means the sellers' quotas add up to more than the team's target, as a cushion. Example: quotas of $11M under a $10M target is 10% over-assigned. [[forrester_quota]]" | Partly right | Forrester (May 19, 2020) defines over-assignment as quotas set above the company's sales goal, as the guide does, and 11 / 10 is 10% over. It gives no cushion purpose: it lists over-assignment as one of three reasons quota loses touch with real sales success, fine only if the commission rate allows for it, which it says most companies don't do. Fix RC-15. | https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/ | 2026-12-23 |
| V-80 | topics-2 capacity.breaks | Day-one full seller; everyone at 100%; hiring in the last quarter | Correct | Follow from Bridge's ramp and attainment figures. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| V-81 | topics-2 capacity.a, capacity.s | "$12 million needs 15 fully ramped sellers"; "they add only about two and a half"; "We'd need about ten"; s: "bridge sf_quota" | Correct | Recomputed: $1M x 80% = $800K, 12 / 0.8 = 15, 5 x 0.5 = 2.5, and 10 hires x 0.5 = 5 closes the gap. Six months of ramp matches Bridge's 6.2. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics; https://www.salesforce.com/sales/sales-quotas/ | 2026-12-23 |
| V-82 | topics-2 territory.what | "A **territory** is a set of accounts, defined by rules such as region, industry or company size, plus the sellers who work them. Good territories are balanced ..." | Correct | Help, Sales Territories Concepts: territories organize groups of accounts, leads and the users who work with them, and are filled by assignment rules. Balance is standard practice. | https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5 | 2026-12-23 |
| V-83 | topics-2 territory.what | "In Salesforce the feature is now called Sales Territories, formerly Enterprise Territory Management. [[sf_terr]]" | Partly right | The claim is right: Trailhead names Salesforce Sales Territories, formerly known as Enterprise Territory Management. The cited Help page uses only the new name; it links an Enterprise Territory Management Implementation Guide but never says formerly. Fix RC-16. | https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5; https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals | 2026-12-23 |
| V-84 | topics-2 territory.table row 1 | "Billing state in CA, OR or WA goes to West [[th_terr]]" | Partly right | The Trailhead unit's examples are a US territory split into East and West and then into states such as California, and accounts in a given ZIP code, revenue band and industry going to one territory. It has no CA, OR or WA rule. The example itself is fine. Fix RC-17. | https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals | 2026-12-23 |
| V-85 | topics-2 territory.table rows 2 to 4, territory.more.2, territory.breaks, territory.checks | Size, industry, named accounts; rules of engagement; moving accounts mid-deal | Correct | No source cited. Standard practice. breaks.0 matches Trailhead's caution about moving accounts with late-stage opportunities. | https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals | 2026-12-23 |
| V-86 | topics-2 territory.why, territory.imp | "Territory design is the case in none of the 21 descriptions, [[count]] but Clipboard's analysts own an account distribution system, [[clip_job]]"; Less important | Correct | Count note line 67 (0 of 21) and line 320 (Less important; Clipboard owns an account distribution system). The posting names account distribution. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| V-87 | topics-2 territory.more.0 | "In Salesforce a territory model can be planned while the current one stays active, and only one model is active at a time. [[sf_terr]]" | Correct | Help: you can have only one active territory model at a time, and keep several models in planning or archived state. | https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5 | 2026-12-23 |
| V-88 | topics-2 territory.more.1 | "In the Bridge Group's 2026 survey, 48% of account executives reached quota. [[bridge]] So if only 3 of 20 sellers (15%) reach it ..." | Correct | Bridge as in V-75. Recomputed: 3 / 20 = 15%. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| V-89 | topics-2 territory.a, territory.s | Potential, results, workload; move accounts with no open deals; s: "th_terr sf_terr" | Correct | Trailhead backs going back to the data and taking care with accounts that have late-stage deals. | https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals | 2026-12-23 |
| V-90 | topics-2 routing.what | "The usual order: first match it to an existing account and its owner, then apply territory rules, and only then rotate ... Speed matters, because leads go cold fast. [[leandata hbr_leads]]" | Correct | LeanData (a vendor, April 20, 2026) matches a lead to its account, then applies territory rules, with round robin as the fallback. HBR (March 2011) found most companies answer online leads far too slowly. | https://www.leandata.com/blog/lead-routing-software-guide/; https://hbr.org/2011/03/the-short-life-of-online-sales-leads | 2026-12-23 |
| V-91 | topics-2 routing.table row 1 | "The owner of the company or its parent gets it [[leandata]]" | Correct | LeanData's account-based routing sends a matched lead to the account owner, and it says good lead-to-account matching must handle subsidiaries, which covers a lead from a company whose parent is the account. It doesn't name the parent's owner outright. | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| V-92 | topics-2 routing.table row 2 | "By region, size or industry, in a numbered list [[sf_assign]]" | Correct | Help: each assignment rule has ordered rule entries, and only one rule of each type is in effect at a time. | https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&type=5 | 2026-12-23 |
| V-93 | topics-2 routing.table row 3, routing.more.0 | "The next seller in turn [[hs_rotate]]"; "HubSpot can rotate records to owners in a workflow, with load balanced, round robin or random spreading, and can skip sellers who are set to away. [[hs_rotate]]" | Correct | HubSpot (updated December 15, 2026) lists those three ways to spread records and says users set to Away are not assigned records. | https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows | 2026-12-23 |
| V-94 | topics-2 routing.table row 4 | "A ramping seller gets a smaller share, such as 10% to 15% of the team's leads at first, raised as they ramp [[revhero]]" | Correct | RevenueHero (a vendor, August 19, 2026) suggests starting new hires at perhaps 10 to 15% of the team's lead flow and raising it as they ramp. The source title names it a routing vendor. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| V-95 | topics-2 routing.more.1, routing.checks.1 | "**Weighted shares** are weight divided by the sum of weights: weights 1, 1 and 0.5 give 40%, 40% and 20%. [[revhero]]" | Partly right | The arithmetic is right: 1 / 2.5 = 40% and 0.5 / 2.5 = 20%. The RevenueHero page gives no weight-over-sum formula. Fix RC-19. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| V-96 | topics-2 routing.more.2 | "Research in Harvard Business Review found that most companies answer online leads too slowly. [[hbr_leads]] A routing vendor says a reply within five minutes greatly improves the chance of reaching the person, compared with 30 minutes or more. [[leandata]]" | Correct | HBR as in V-90; one of its three authors then led a sales software company, InsideSales.com. LeanData says a reply within five minutes greatly raises the chance of connecting compared with 30 minutes or more. The vendor claim is labeled as a vendor's. | https://hbr.org/2011/03/the-short-life-of-online-sales-leads; https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| V-97 | topics-2 routing.why, routing.imp | "Routing is the case in none of the 21 descriptions, [[count]] but Clipboard names account distribution among the systems its analysts own. [[clip_job]]"; Less important | Correct | Count note lines 67 and 320; the posting names account distribution. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| V-98 | topics-2 routing.breaks, routing.checks.0, routing.next, routing.a, routing.s | Round robin before matching; vacations; "check that the parent account is set"; four steps; s: "leandata hs_rotate" | Correct | LeanData's order and HubSpot's Away rule back them. next.0's advice on the parent account is the guide's own and cites nothing. | https://www.leandata.com/blog/lead-routing-software-guide/; https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows | 2026-12-23 |
| V-99 | topics-2 bottleneck.what | "Most cases end the same way ... recommend one thing. Clipboard says there is rarely one right answer, and asks you to show your work, explain trade-offs, state your assumptions and note the questions you would ask. [[clip_hire]]" | Correct | Count note line 56: a case typically ends in a recommendation. Clipboard's hiring post (5 February 2026) says there is rarely a single right answer and asks candidates to show their work, explain trade-offs, call out assumptions and write down the questions they would ask. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md; https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard | 2026-12-23 |
| V-100 | topics-2 bottleneck.table, bottleneck.more, bottleneck.breaks, bottleneck.checks, bottleneck.next | Five steps; "Start with the answer."; data traps | Correct | No source cited. Consistent with count note line 60 (a clear thesis backed by the data). | none | 2026-12-23 |
| V-101 | topics-2 bottleneck.why | "A case of some kind is in 16 of 21 descriptions, and 5 of 21 ask you to analyze go-to-market data and recommend. [[count]]" | Correct | Count note lines 56 and 60. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-102 | topics-2 bottleneck.why | "Rippling's case asked for bottlenecks in go-to-market data. [[count g_rippling]]" | Cannot verify | Glassdoor returned HTTP 403, and I did not work around it. Count note line 29 (S4) records it as a candidate report, and line 22 says such rows rest on a search tool's summary of a page that could not be opened. The guide states it as fact, without that label. Fix RC-20. | https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW104214580.htm; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-103 | topics-2 bottleneck.why | "Advice from a sales strategy case: focus on structure, thought process and data mindset. [[b_linkedin]]" | Partly right | The Blind thread (September 2021) asks how to prepare for LinkedIn's sales strategy and operations case study interview, and a reply gives that advice. It is a forum reply about preparing, not advice from the case, and the text doesn't say it is a candidate forum. Fix RC-21. | https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn | 2026-12-23 |
| V-104 | topics-2 bottleneck.a, bottleneck.s, bottleneck.imp | Check the data, split, recommend, state risks; s: "b_linkedin clip_hire"; More important | Correct | Both sources back the approach; count note line 311 tags it More important. | https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-105 | topics-2 sqlops.what, sqlops.more.1, sqlops.breaks, sqlops.checks | "The hard part is not the syntax. It is deciding what one row means, and not counting a deal twice."; survivor map | Correct | No source cited. Standard practice. | none | 2026-12-23 |
| V-106 | topics-2 sqlops.table rows 1 to 3 | Conditional sums; "Group by a cleaned-up key, such as lower-case name plus ZIP, and keep groups with more than one row"; "Number the history rows per deal, newest first, and keep row 1" | Correct | Ran each idea in SQLite 3.51.3 on made-up data; each returned the expected rows. | none (tested) | 2026-12-23 |
| V-107 | topics-2 sqlops.table row 4 | "Accounts with no owner"; "Left join accounts to active users and keep the ones with no match" | Partly right | The method is right and tested, but it returns accounts whose owner is missing or inactive, so the label is too narrow. For practice: the condition on active users must sit in the ON clause; in WHERE, the query returns nothing. Fix RC-22. | none (tested) | 2026-12-23 |
| V-108 | topics-2 sqlops.ex | The win rate query with SUM(CASE ...), "1.0 *" and NULLIF; "NULLIF stops a division by zero in a segment with no decided deals. 1.0 makes the division a decimal." | Correct | Runs in SQLite 3.51.3. A segment with no decided deals returns NULL; without 1.0 the rates come out as 0 by integer division, as the note says. | none (tested) | 2026-12-23 |
| V-109 | topics-2 sqlops.why | "SQL is named in 2 of 3 postings: a strong plus at Clipboard and required at Kin. [[clip_job kin_job]]" | Partly right | Clipboard: SQL and Python experience are strong pluses. Kin's list of what you'll bring has basic SQL and familiarity with Looker or Databricks-style reporting, or the ability to pick them up quickly; SQL proficiency with joins and aggregation is a bonus. Whether the pick-up option covers SQL is unclear, so "required" claims more than the posting says. The count note (lines 84 and 312) says required too. Fix RC-23. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| V-110 | topics-2 sqlops.why | "An older Clipboard posting asked for joins, CTEs and window functions. [[count]] Only 1 of 21 descriptions has a timed SQL or Excel test" | Correct | Count note line 87: Clipboard's earlier Canada posting (removed 2026-03-27, read on Built In) asked for strong SQL with joins, CTEs and window functions. Line 64: a timed SQL or Excel test, 1 of 21. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-111 | topics-2 sqlops.more.0 | "**SOQL** is Salesforce's own query language. It has no JOIN: a query starts from one object and reaches related records through their relationships. [[sf_soql]] Clipboard names it as a nice-to-have. [[clip_job]]" | Correct | Salesforce: relationship queries are like SQL joins, but you can't write arbitrary SQL joins. Clipboard's Nice to Have names SOQL. There is no SOQL code in the 13 topics to run. | https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| V-112 | topics-2 sqlops.a, sqlops.s, sqlops.imp | Clean key, group with ZIP or phone, join back, a looser list, counts; s: "clip_job"; More important | Correct | The logic is tested in V-106. Clipboard names deduplication as a duty. Count note line 312 tags SQL More important. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| V-113 | topics-2, all 13 topics | Site rules | Correct | Answers run 139 to 165 words; tables have at most 3 columns and the same number of cells in every row; no [[key]] in a table head; every [[key]] is defined in sources; no em or en dashes. | none (script) | 2026-12-23 |
| V-114 | topics-2, all 13 topics, terms and see | Every term and see link | Correct | Every term exists in `site/data/t/`. Every see target exists: bi#t-case, bi#t-reconcile, bi#t-sql, design#t-crm, design#t-idempotency, design#t-sync, db#t-window. | none (script) | 2026-12-23 |
| V-115 | topics-2, all 13 topics, basis | basis: "sample" | Correct | `site/interview.js` shows such answers as sample answers, with the s keys as "Sources:" under them. | none | 2026-12-23 |
| L-01 | sources b_linkedin | "Blind: a LinkedIn sales strategy and operations case interview (2021)" | Correct | Opens (HTTP 200). The thread is titled LinkedIn Sales Strategy and Operations Case study interview, from September 2021. | https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn | 2026-12-23 |
| L-02 | sources bls_tenure | "BLS: median tenure with the current employer was 4.1 years in January 2026" | Correct | Opens with a web fetch tool (curl got HTTP 403). The title matches the release. | https://www.bls.gov/opub/ted/2026/median-tenure-with-current-employer-was-4-1-years-in-january-2026.htm | 2026-12-23 |
| L-03 | sources bridge | "The Bridge Group: 2026 AE models, motions and metrics, a survey of 158 companies" | Correct | Opens; the 2026 report on AE models, motions and metrics, 158 companies. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| L-04 | sources clip_hire | "Clipboard blog: how we hire at Clipboard (February 2026)" | Correct | Opens; How We Hire at Clipboard, 5 February 2026. | https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard | 2026-12-23 |
| L-05 | sources clip_job | "Clipboard: Sales Operations Analyst posting, with its interview steps" | Correct | Opens; the posting is listed and includes the interview steps. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| L-06 | sources count | "Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings (research note, 2026-12-23)" | Correct | GitHub returns HTTP 200, and the title matches the note: 21 descriptions with S1 to S3 as postings, and G1 to G8. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md | 2026-12-23 |
| L-07 | sources forrester_quota | "Forrester blog: sales success is not about hitting quota (May 2020)" | Correct | Opens; same title, May 19, 2020. | https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/ | 2026-12-23 |
| L-08 | sources fpp | "Hyndman and Athanasopoulos, Forecasting: Principles and Practice, 5.8 forecast accuracy" | Correct | Opens in a browser (curl timed out) and redirects to toolbox.html#sec-accuracy, section 5.8, Evaluating point forecast accuracy. Optional: update the URL to the new address. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| L-09 | sources g_rippling | "Glassdoor: a Rippling revenue strategy and operations interview (June 2026)" | Cannot verify | HTTP 403. The title matches count note line 29 (S4, June 2026). Fix RC-20 labels the claim that cites it. | https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW104214580.htm | 2026-12-23 |
| L-10 | sources hbr_leads | "Harvard Business Review: the short life of online sales leads (2011)" | Correct | Opens; same title, March 2011. | https://hbr.org/2011/03/the-short-life-of-online-sales-leads | 2026-12-23 |
| L-11 | sources hs_coverage | "HubSpot for Startups: what pipeline coverage is" | Correct | Opens; a HubSpot for Startups page on pipeline coverage, modified 2026-10-19. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| L-12 | sources hs_dedupe | "HubSpot: deduplication of records" | Correct | Opens; same subject. | https://knowledge.hubspot.com/records/deduplication-of-records | 2026-12-23 |
| L-13 | sources hs_forecast | "HubSpot: set up the forecast tool" | Correct | Opens; same subject, updated September 9, 2026. | https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool | 2026-12-23 |
| L-14 | sources hs_merge | "HubSpot: merge records" | Correct | Opens; same subject. | https://knowledge.hubspot.com/records/merge-records | 2026-12-23 |
| L-15 | sources hs_rotate | "HubSpot: assign and rotate record owners with workflows" | Correct | Opens; same subject. | https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows | 2026-12-23 |
| L-16 | sources kin_job | "Kin Insurance: Revenue Operations Analyst, AI Agents posting" | Correct | Opens; the posting is listed. | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| L-17 | sources leandata | "LeanData, a routing vendor: lead routing software guide" | Correct | Opens; LeanData's guide to lead routing software. The title names the vendor. The group is DOCS rather than PREP (recruiters, prep sites and vendors); either fits. | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| L-18 | sources leidos_job | "Leidos: Growth Operations Analyst posting" | Correct | Opens; same posting. | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| L-19 | sources opus_ws | "Opus, a hiring vendor: a RevOps CRM change-control work sample" | Correct | Opens; same subject. | https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| L-20 | sources revhero | "RevenueHero, a routing vendor: weighted lead routing" | Correct | Opens; same subject. Group DOCS, as in L-17. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| L-21 | sources sf_account | "Salesforce Object Reference: Account, with MasterRecordId" | Correct | Opens in a browser (curl got HTTP 403); the Account object with MasterRecordId. | https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html | 2026-12-23 |
| L-22 | sources sf_assign | "Salesforce Help: guidelines for assignment rules" | Correct | Opens; Guidelines for Assignment Rules. | https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&type=5 | 2026-12-23 |
| L-23 | sources sf_convert | "Trailhead: create and convert leads" | Correct | Opens; the unit Create and Convert Leads as Potential Customers. | https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning | 2026-12-23 |
| L-24 | sources sf_dupheader | "Salesforce REST API: the duplicate rule header" | Correct | Opens in a browser (curl got HTTP 403). | https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html | 2026-12-23 |
| L-25 | sources sf_duprules | "Salesforce Help: duplicate rules" | Correct | Opens; the page is now titled Things to Know About Duplicate Rules, and the short title still fits. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| L-26 | sources sf_ldv | "Salesforce: loading large amounts of data through the API" | Correct | Opens in a browser (curl got HTTP 403). | https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-api-loading-data.html | 2026-12-23 |
| L-27 | sources sf_leadconvert | "Salesforce Apex Reference: the LeadConvert class" | Correct | Opens in a browser; LeadConvert Class. | https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html | 2026-12-23 |
| L-28 | sources sf_map | "Salesforce Help: stage to forecast category mappings" | Correct | Opens; Manage Opportunity Stage to Forecast Category Mappings for Pipeline Forecasts. | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 | 2026-12-23 |
| L-29 | sources sf_merge | "Salesforce Apex Developer Guide: merging records" | Correct | Opens in a browser; Merging Records, Winter '27, API 68.0. | https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html | 2026-12-23 |
| L-30 | sources sf_owner | "Salesforce Object Reference: frequently occurring fields, with OwnerId" | Correct | Opens in a browser (curl got HTTP 403). | https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html | 2026-12-23 |
| L-31 | sources sf_quota | "Salesforce: what a sales quota is" | Correct | Opens; modified 2026-11-17. | https://www.salesforce.com/sales/sales-quotas/ | 2026-12-23 |
| L-32 | sources sf_required | "Salesforce Help: fields required on every save" | Correct | Opens; the page on universally required fields. | https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5 | 2026-12-23 |
| L-33 | sources sf_sandbox | "Salesforce Help: sandbox types and templates" | Correct | Opens; same subject. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| L-34 | sources sf_soql | "Salesforce: SOQL relationship queries" | Correct | Opens in a browser (curl got HTTP 403). | https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html | 2026-12-23 |
| L-35 | sources sf_stdmatch | "Salesforce Help: the standard account matching rule" | Correct | Opens; same subject. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| L-36 | sources sf_terr | "Salesforce Help: Sales Territories, formerly Enterprise Territory Management" | Partly right | Opens on two loads, about 10 seconds each, with the full article (an earlier load in this session showed a not-found page). The page is titled Sales Territories Concepts and never says formerly. The source title copies the text of Trailhead's link to this page, not the page's own title. Fix RC-18. | https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5 | 2026-12-23 |
| L-37 | sources sf_upsert | "Salesforce REST API: upsert records by External ID" | Correct | Opens in a browser (curl got HTTP 403). | https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html | 2026-12-23 |
| L-38 | sources sf_velocity | "Salesforce blog: sales velocity" | Correct | Opens; same subject. | https://www.salesforce.com/blog/sales/sales-velocity/ | 2026-12-23 |
| L-39 | sources sf_winrate | "Salesforce: what a win rate is" | Correct | Opens; same subject. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| L-40 | sources th_dupes | "Trailhead: resolve and prevent duplicate data" | Correct | Opens; the unit Resolve and Prevent Duplicate Data in Salesforce. | https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2 | 2026-12-23 |
| L-41 | sources th_forecast | "Trailhead: configure forecasting in Salesforce" | Correct | Opens; the unit Configure Forecasting in Salesforce. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| L-42 | sources th_terr | "Trailhead: manage territories" | Correct | Opens; the unit Manage Territories and Crush Your Sales Goals. | https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals | 2026-12-23 |
| L-43 | sources th_validation | "Trailhead: create validation rules" | Correct | Opens; the unit Create Validation Rules. | https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules | 2026-12-23 |
| L-44 | proposed source sf_forecasting (RC-6) | Salesforce Help overview of Salesforce Forecasting | Correct | Opens; titled Salesforce Forecasting, and says the feature is also called Collaborative Forecasts in some places. | https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&type=5 | 2026-12-23 |
| L-45 | proposed source sf_mergeui (RC-10) | Salesforce Help: merge duplicate accounts in Lightning Experience | Correct | Opens; select up to three accounts, choose the principal record, then choose the other field values to keep. | https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&type=5 | 2026-12-23 |

## 2. Fixes needed

Each "Current" block is copied from the file named in its heading and occurs exactly once in that file (checked with a script on 2026-12-23). In topics-2 the texts sit inside double-quoted JavaScript strings, so none of the replacements uses a double quote.

### RC-1 (V-09, Partly right): topics-2, winrate.what

Current:

```text
**Win rate** is the share of decided deals that were won: won divided by won plus lost. Leave open deals out, and say whether you count deals or dollars. The two can tell very different stories. [[sf_winrate]]
```

Replacement:

```text
**Win rate** is the share of decided deals that were won: won divided by won plus lost. Leave open deals out, and say whether you count deals or dollars. The two can tell very different stories. Salesforce's own page divides won deals by all qualified opportunities in a period, so ask which way a company counts. [[sf_winrate]]
```

### RC-2 (V-17, Partly right): topics-2, coverage.what

Current:

```text
**Pipeline coverage** is open pipeline divided by the part of the target that is still open. The coverage you need is about one divided by the win rate. **Sales velocity** says how much revenue the pipeline produces per day. [[hs_coverage sf_velocity]]
```

Replacement:

```text
**Pipeline coverage** is open pipeline divided by the revenue target for the period. Partway through the period you can divide by the part of the target that is still open instead, so say which one you use. The coverage you need is about one divided by the win rate. **Sales velocity** says how much revenue the pipeline produces per day. [[hs_coverage sf_velocity]]
```

### RC-3 (V-19, Partly right): topics-2, coverage.table, row "Coverage", column "Formula"

Current:

```text
Open pipeline / (target minus closed so far)
```

Replacement:

```text
Open pipeline / (target minus closed so far). At the start of the period, that is the whole target
```

### RC-4 (V-32, Partly right): topics-2, forecast.more.1

Current:

```text
**Weight by your own history.** Closed plus each category times its past close rate: $400K + $300K x 85% + $200K x 40% = $735K. The rates must come from your own data.
```

Replacement:

```text
**Weight by your own history.** Closed plus each open category times its past close rate. Say Commit has closed 85% of the time, Best Case 40%, and Pipeline too rarely to count: $400K + $300K x 85% + $200K x 40% = $735K. The rates must come from your own data.
```

### RC-5 (V-35, Partly right): topics-2, forecast.more.4

Needs the source added in RC-6.

Current:

```text
**Names changed.** Salesforce now calls the feature Salesforce Forecasting. Older material says Collaborative Forecasts, so know both names. [[sf_map]]
```

Replacement:

```text
**Names changed.** Salesforce Help calls the feature Salesforce Forecasting and says some places still call it Collaborative Forecasts. Some Help pages say Pipeline Forecasts, so know all three names. [[sf_forecasting sf_map]]
```

### RC-6 (V-35, Partly right): sources, new line after the sf_map line

Adds the key sf_forecasting, which is not used yet. The new line goes right after the sf_map line, in the group of forecast sources.

Current:

```text
      sf_map: { g: DOCS, t: "Salesforce Help: stage to forecast category mappings", u: SF + "sales.faq_forecasts_category_mapping.htm&type=5" },
```

Replacement:

```text
      sf_map: { g: DOCS, t: "Salesforce Help: stage to forecast category mappings", u: SF + "sales.faq_forecasts_category_mapping.htm&type=5" },
      sf_forecasting: { g: DOCS, t: "Salesforce Help: Salesforce Forecasting, also called Collaborative Forecasts", u: SF + "sales.forecasts3_intro.htm&type=5" },
```

### RC-7 (V-46, Partly right): topics-2, dupes.table, row "Salesforce matching rule", column "Limit to know"

Current:

```text
Does nothing until a duplicate rule uses it [[th_dupes]]
```

Replacement:

```text
Does nothing until a duplicate rule or a duplicate job uses it [[th_dupes sf_duprules]]
```

Duplicate jobs exist only in Performance and Unlimited Editions (Salesforce Help, Find Duplicates Across Your Org Using Duplicate Jobs in Lightning Experience, opened 2026-12-23). That page is not a source of the guide, so the replacement leaves the editions out.

### RC-8 (V-48, Partly right): topics-2, dupes.table, row "Salesforce merge", column "Limit to know"

Needs the source added in RC-10.

Current:

```text
The main record's values win, even blank ones [[sf_merge]]
```

Replacement:

```text
In Apex, the main record's values win, even blank ones [[sf_merge]]. On the merge screen you choose the values to keep [[sf_mergeui]]
```

### RC-9 (V-55, Partly right): topics-2, dupes.breaks.2

Current:

```text
Copying a value to the wrong record before a merge, because the main record's blanks win.
```

Replacement:

```text
Copying a value to the wrong record before an Apex merge, because the main record's blanks win.
```

### RC-10 (V-48, Partly right): sources, new line after the sf_merge line

Adds the key sf_mergeui, which is not used yet.

Current:

```text
      sf_merge: { g: DOCS, t: "Salesforce Apex Developer Guide: merging records", u: "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html" },
```

Replacement:

```text
      sf_merge: { g: DOCS, t: "Salesforce Apex Developer Guide: merging records", u: "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html" },
      sf_mergeui: { g: DOCS, t: "Salesforce Help: merge duplicate accounts in Lightning Experience", u: SF + "sales.account_merge_lex.htm&type=5" },
```

### RC-11 (V-60, Partly right): topics-2, hygiene.table, row "Impossible value", column "Stop it at entry"

Current:

```text
A validation rule, such as a close date before the created date [[th_validation]]
```

Replacement:

```text
A validation rule, such as one that stops a billing country that is not a valid two-letter code [[th_validation]]
```

If the owner prefers a sales example, "an open deal whose close date is before its created date" also works, but it is the guide's own example, so drop [[th_validation]] from it.

### RC-12 (V-61, Partly right): topics-2, hygiene.table, row "No owner, or an owner who left", column "Stop it at entry"

Current:

```text
An assignment rule or a queue
```

Replacement:

```text
For leads, an assignment rule that sends each one to a user or a queue [[sf_assign]]
```

### RC-13 (V-63, Partly right): topics-2, hygiene.more.1

Current:

```text
**A validation rule describes the bad data.** When its formula is true, the save stops with your message. Example: a close date before the created date. [[th_validation]]
```

Replacement:

```text
**A validation rule describes the bad data.** When its formula is true, the save stops with your message. Example: a billing country that is not a valid two-letter code. [[th_validation]] Be careful with a rule such as close date before created date: a deal entered after it was won has exactly that, and is fine.
```

### RC-14 (V-66, Partly right): topics-2, bulk.table, row "Rehearse", column "What you do"

Current:

```text
Run it in a Partial Copy or Full sandbox, which hold a copy of the data. A Developer sandbox copies only the setup [[sf_sandbox]]
```

Replacement:

```text
Run it in a Full sandbox, which copies all the data, or a Partial Copy sandbox, which copies a sample of it. A Developer sandbox copies only the setup [[sf_sandbox]]
```

### RC-15 (V-79, Partly right): topics-2, capacity.more.2

Current:

```text
**Over-assignment** means the sellers' quotas add up to more than the team's target, as a cushion. Example: quotas of $11M under a $10M target is 10% over-assigned. [[forrester_quota]]
```

Replacement:

```text
**Over-assignment** means the sellers' quotas add up to more than the team's target. Example: quotas of $11M under a $10M target is 10% over-assigned. Forrester warns that it is fine only if the commission rate allows for it, and that most companies don't do that. [[forrester_quota]]
```

### RC-16 (V-83, Partly right): topics-2, territory.what

Current:

```text
In Salesforce the feature is now called Sales Territories, formerly Enterprise Territory Management. [[sf_terr]]
```

Replacement:

```text
In Salesforce the feature is now called Sales Territories, formerly Enterprise Territory Management. [[th_terr sf_terr]]
```

### RC-17 (V-84, Partly right): topics-2, territory.table, row "Region", column "Example rule"

Current:

```text
Billing state in CA, OR or WA goes to West [[th_terr]]
```

Replacement:

```text
Billing state in CA, OR or WA goes to West
```

To keep a citation in the row, use the unit's own example instead: "Accounts in a given ZIP code go to one territory [[th_terr]]".

### RC-18 (L-36, Partly right): sources, the sf_terr line

The link works; only the title changes.

Current:

```text
      sf_terr: { g: DOCS, t: "Salesforce Help: Sales Territories, formerly Enterprise Territory Management", u: SF + "sales.tm2_territory_mgmt_overview.htm&type=5" },
```

Replacement:

```text
      sf_terr: { g: DOCS, t: "Salesforce Help: Sales Territories Concepts", u: SF + "sales.tm2_territory_mgmt_overview.htm&type=5" },
```

### RC-19 (V-95, Partly right): topics-2, routing.more.1

Current:

```text
**Weighted shares** are weight divided by the sum of weights: weights 1, 1 and 0.5 give 40%, 40% and 20%. [[revhero]]
```

Replacement:

```text
**Weighted shares** are weight divided by the sum of weights: weights 1, 1 and 0.5 give 40%, 40% and 20%.
```

### RC-20 (V-102, Cannot verify): topics-2, bottleneck.why

Current:

```text
Rippling's case asked for bottlenecks in go-to-market data. [[count g_rippling]]
```

Replacement:

```text
A candidate's report, which we read only as a Glassdoor search summary, says Rippling's case asked for bottlenecks in go-to-market data. [[count g_rippling]]
```

### RC-21 (V-103, Partly right): topics-2, bottleneck.why

Current:

```text
Advice from a sales strategy case: focus on structure, thought process and data mindset. [[b_linkedin]]
```

Replacement:

```text
A reply on Blind about preparing for LinkedIn's sales strategy and operations case advises structure, thought process and data mindset. [[b_linkedin]]
```

### RC-22 (V-107, Partly right): topics-2, sqlops.table, row 4, column "Question"

Current:

```text
Accounts with no owner
```

Replacement:

```text
Accounts with no active owner
```

### RC-23 (V-109, Partly right): topics-2, sqlops.why

Current:

```text
SQL is named in 2 of 3 postings: a strong plus at Clipboard and required at Kin. [[clip_job kin_job]]
```

Replacement:

```text
SQL is named in 2 of 3 postings: a strong plus at Clipboard, and basic SQL is on Kin's list of what you'll bring. [[clip_job kin_job]]
```

### Checks on the replacements

- No replacement touches a model answer, so every answer stays between 139 and 165 words.
- Every [[key]] in a replacement exists in sources, or is added by RC-6 (sf_forecasting) or RC-10 (sf_mergeui).
- The changed table cells stay in the same rows and columns, so every table keeps at most 3 columns and the same number of cells in every row. No [[key]] goes into a table head.
- No replacement has an em dash, an en dash or a double quote.

## 3. Counts

- Rows checked: 160. That is 115 claim rows (V-01 to V-115) and 45 link rows (L-01 to L-45).
- Rows per verdict: Correct 138, Partly right 20, Wrong 0, Outdated 0, Cannot verify 2.
- Fixes needed: 23 fix blocks (RC-1 to RC-23) for the 22 rows that are not Correct. L-09 shares RC-20 with V-102. RC-6 and RC-10 add the two source lines that RC-5 and RC-8 need.
- Links checked: 45. That is the 43 sources the 13 topics cite, plus the 2 pages proposed as new sources.
- Links that failed: 1, g_rippling (Glassdoor, HTTP 403). Not failures, but worth knowing:
  - curl got HTTP 403 from developer.salesforce.com (8 pages) and from bls.gov, and timed out on otexts.com. All of them opened in a browser or with a web fetch tool.
  - fpp redirects to a new address.
  - sf_terr showed a not-found page once, and then the full article on two later loads.
- Numbers recomputed: 36 checks plus one binomial check, none off.
- SQL: the example query and the table's 4 query ideas ran in SQLite 3.51.3 and returned what the text says.
- Site rules after all 23 fixes: I applied every fix to copies of the two files and reloaded them. All 45 keys cited by the 13 topics resolve, the answers still run 139 to 165 words, every table keeps at most 3 columns with equal rows, and there is no [[key]] in a table head and no dash.

## Notes outside the fixes

### The same wording in other files (outside this check's scope)

A corrected fact can stand in several places. These lines carry the same wording and may need the same change:

- `site/data/interview/revops-review.js` line 11: "Won divided by won plus lost ... [[sf_winrate]]" (RC-1).
- `site/data/interview/revops-review.js` line 12: "Open pipeline divided by what is left of the target ... [[hs_coverage]]" (RC-2).
- `site/data/interview/revops-topics-1.js` line 382: "Won divided by decided (won plus lost)" (RC-1, no citation there).
- `site/data/t/salesops.js` line 800: the validation rule term's example, "A close date before the created date stops the save." (RC-11 and RC-13).
- `research/36-solutions-gtm-verification-2026-12-23.md` line 192 repeats "required at Kin" (RC-23), and the count note says "required" on lines 84 and 312.
- `site/data/q/salesops.js` line 1075 already says "In an Apex merge", which matches RC-8.

### Other observations

- Tag tension in the count note: line 324 tags metric definitions (bookings, ARR, win rate, conversion) Less important, while the funnel and winrate topics are More important. Each tag has a More important row behind it (lines 311 and 334), so I marked both Correct.
- Count note line 328 tags Salesforce product limits Can skip, and dupes.more.3 (the merge limit) sits in a More important topic. The site tags whole topics, so I made no fix.
- leandata and revhero are in the DOCS group, though both are vendors. Their titles say so, and the speed claim in routing.more.2 is labeled as a vendor's. Moving them to PREP is optional.
- fpp's URL now redirects to https://otexts.com/fpp3/toolbox.html#sec-accuracy. The old URL still works.
- The Salesforce win rate page and the velocity page both describe the win rate as won over all qualified opportunities. Interviewers who learned it from Salesforce material may count that way, which RC-1 now mentions.
- On the forecasting names: a third-party Salesforce news site (Salesforce Ben, on the Spring '25 release) reports that Collaborative Forecasting was renamed Pipeline Forecasting in Spring '25. Salesforce Help now titles the feature Salesforce Forecasting and still uses Pipeline Forecasts on some pages. That is why RC-5 names all three. I did not find Salesforce's own release note for the rename.

## Comparison with the earlier verdict files (read after the sections above were written)

I read the rows on these 13 topics in `revops_guide_verification.md`, and the matching entries in both parts of `revops_facts_and_salesops_check.md`. Both files are in `research_notes/Solutions and GTM prep verification/`. I did not read `fixes_applied_revops_guide.md`. The earlier check covered an older version of the text. Most of its findings on these 13 topics have since been fixed, and I found them fixed: R-63, R-70, R-73, R-74, R-76, R-77, R-81 (in part), R-84, R-87, R-89, R-91 and R-94.

Where I disagree with an earlier verdict:

- R-65 marked the win rate definition Correct on sf_winrate. The Salesforce page divides won deals by all qualified opportunities in a period, so I have it Partly right (V-09, RC-1).
- R-66 marked coverage as open pipeline divided by the target minus closed Correct on hs_coverage. HubSpot divides by the whole target for the period (V-17, V-19). The earlier fact bank's PM-2 itself gives both versions, which is what RC-2 restores.
- R-75 marked two claims Correct that I have Partly right:
  - "A matching rule does nothing without a duplicate rule": Help says a duplicate job can also use one (V-46). Fact bank DH-7 and G-60 mention duplicate jobs too.
  - "The main record's values win, even blank ones": that is true in Apex, but on the merge screen you choose the values (V-48). The earlier fix G-22 for `site/data/q/salesops.js` already says so.
- R-79 marked the validation rule claims Correct. Fact bank DH-12 gives the example "CloseDate < DATEVALUE(CreatedDate)" under the Trailhead source, but the Trailhead unit has no such example, and the rule would block deals entered after they were won (V-60, V-63).
- R-86 marked the territory claims Correct. Two parts are only Partly right:
  - The CA, OR or WA rule appears in fact bank TQ-2 as that file's own example, listed under the Trailhead unit, which has no such rule (V-84).
  - "Formerly Enterprise Territory Management" is on Trailhead, not on the cited Help page (V-83, L-36).
- R-90 and fact bank LR-4 tie the formula weight divided by the sum of weights to RevenueHero. The page has no such formula; the arithmetic is right (V-95).
- R-93 marked "required at Kin" Correct. Kin lists basic SQL with the option to pick it up quickly, so I have it Partly right (V-109).
- R-85 marked over-assignment Correct, but the text it checked had no "as a cushion". The current text adds that purpose, and Forrester warns against over-assignment instead (V-79).
- Fact bank FM-10 says the pages it read never use the name Collaborative Forecasts. Salesforce Help's Salesforce Forecasting overview does (L-44), so RC-5 and RC-6 can cite a primary source for the old name.

Where I agree: R-92 (the Rippling line is Cannot verify) and R-88 (the routing order). On R-88: I first marked the "or its parent" cell Partly right. Then I re-read LeanData's paragraph on lead-to-account matching, which says good matching handles subsidiaries, and changed V-91 to Correct.
