# Sales, RevOps and GTM practice and quiz questions: second review (2026-12-23)

Scope: every question, answer key, option, option note, explanation, model answer, tag and source link in two files:

- `site/data/interview/revops-practice.js`: the 43 practice questions of the guide `window.INTERVIEW.revops` (P1 to P43 below, in file order: 13 easy, 21 medium, 9 hard). They have no source links and no [[key]] references.
- `site/data/q/salesops.js`: the 43 quiz questions so-01 to so-43.

How the check was done:

- Both files were loaded with node's vm module in a context of `{ window: {} }` (guide files in the order revops-sources, revops-review, revops-topics-1, revops-topics-2, revops-practice). Neither file has an em or en dash or a [[key]].
- A Python script recomputed every number in the stems, keys, options, option notes, explanations and model answers: 79 checks, all match, including the numbers in the wrong options and their notes. The Wilson intervals were computed too (19 of 20: 76.4% to 99.1%; 10 of 10: 72.2% to 100%).
- SQL ran in sqlite3 3.54.0 on made-up rows: the SOQL-style count per owner, win rate on decided deals against all deals (52.2 against 41.4), count and value win rates, reply rate, and survivor counting after merges (raw ids 7, one-step MasterRecordId map 4, chains followed 3, the right answer).
- Every cited link was opened on 2026-12-23. help.salesforce.com pages serve only a script page to plain fetches, so they were read in the app's browser pane. developer.salesforce.com answered HTTP 403 to every automated read, so it is marked Cannot verify (row L-DEV) and the same facts were read in Salesforce's own PDF editions of those guides (version 68.0, Winter '27).
- Interview counts come only from the two count notes, `research_notes/Solutions and GTM prep verification/coverage_sales_revops.md` and `research_notes/Solutions and GTM prep verification/coverage_se_presales.md`. The earlier verdict files in that folder were opened only after the verdicts below were written (section 4).
- Verdicts on tags: Wrong means the count note's tag table names this exact topic with another tag; Partly right means a borderline case or a clash with the tag of the same item elsewhere.

## 1. Verification table

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| P1 | revops-practice.js, P1 (easy), a | "12 / (12 + 11) = 52.2%. The 6 open deals are left out, because they are not decided yet." | Correct | Script: 12 / 23 = 0.522. HubSpot gives win rate as "Deals won ÷ (deals won + deals lost) × 100". | https://blog.hubspot.com/sales/how-to-measure-your-sales-process | 2026-12-23 |
| P2 | revops-practice.js, P2 (easy), a | "What one row means (a company, a location or a person), and what counts as a customer: ever signed, or active today." | Correct | Reasoning, no outside fact. It fits the data quality duties the count note quotes from the Clipboard posting (merges, deduplication, account mapping). | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P3 | revops-practice.js, P3 (easy), a | "Running a change in a mode that only lists what it would change, without writing anything." | Correct | Standard meaning of a dry run; nothing to source. | None (definition) | 2026-12-23 |
| P4 | revops-practice.js, P4 (easy), a | "An upsert on it can find the record again, so a nightly job updates records instead of creating copies." | Correct | Bulk API 2.0 guide (Winter '27): "Bulk API 2.0 uses the external ID field to determine whether a record is used to update an existing record or create a record." | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_asynch.pdf | 2026-12-23 |
| P5 | revops-practice.js, P5 (easy), a | "A lead is a person who is not qualified yet and belongs to no account. A contact is a person at an account. Converting a lead creates or matches the account and the contact." | Correct | Apex Developer Guide: convertLead "converts a lead into an account and contact, as well as (optionally) an opportunity". The Trailhead lead unit shows picking an existing account and contact instead of new ones. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf and https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning | 2026-12-23 |
| P6 | revops-practice.js, P6 (easy), a | "Pipeline, Best Case, Commit, Closed, or Omitted for lost deals. Each sales stage maps to one category." | Correct | Help, stage to category mapping: Closed Lost maps to "Omitted (not included in forecasts)". Trailhead: "Each opportunity stage aligns to a forecast category". (Most Likely is an optional extra category.) | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 and https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| P7 | revops-practice.js, P7 (easy), a | "Partial Copy and Full sandboxes hold data. Developer sandboxes copy only the setup, so they are no good for rehearsing a change to records." | Correct | Help, sandbox types: Developer and Developer Pro copy only configuration (metadata); Partial Copy adds a sample of data; Full copies all data. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| P8 | revops-practice.js, P8 (easy), a | "New leads go to the sellers in turn: A, B, C, then A again. ... it comes after matching a lead to an account that already has an owner." | Correct | LeanData: round robin is for leads "where no territory or account ownership applies"; "Match to Account" comes earlier in the flow. | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| P9 | revops-practice.js, P9 (easy), a | "Adding facts to a record from outside sources, such as company size, industry or a work email." | Correct | Standard meaning. The count note quotes enrichment among the Clipboard analyst duties. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P10 | revops-practice.js, P10 (easy), a | "The estimated probability of winning a pursuit, used at a government contractor to weigh the pipeline and to decide whether to bid." | Correct | Shipley's color team page writes "probability of winning (Pwin)"; the count note lists PWin assessments in 2 of 8 growth operations postings. | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| T-P10 | revops-practice.js, P10, imp | `imp: "less"` | Partly right | Count note section 4: "Capture words: gate review, Win Plan, capture plan, PWin, bid or no bid" More important (4 of 8; PWin alone 2 of 8). See RD-13. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P11 | revops-practice.js, P11 (easy), a | "A decision meeting in the life of a pursuit: go on to the next stage, or stop spending money on it." | Correct | Shipley: "decision gates determine whether to advance an opportunity to the next phase or end pursuit". | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| T-P11 | revops-practice.js, P11, imp | `imp: "less"` | Wrong | Same count note row, More important; basis "Leidos coordinates Sector Gate Reviews". See RD-14. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P12 | revops-practice.js, P12 (easy), a | "SPF, DKIM and DMARC. ... Google also asks for one-click unsubscribe." | Correct | Gmail sender guidelines: senders of more than 5,000 messages a day must "Set up SPF and DKIM" and DMARC ("Your DMARC enforcement policy can be set to none"), and "Marketing messages and subscribed messages must support one-click unsubscribe". | https://support.google.com/mail/answer/81126 | 2026-12-23 |
| P13 | revops-practice.js, P13 (easy), a | "On-target earnings: what a seller earns in a year at 100% of quota, base plus variable pay." | Correct | Varicent: "OTE includes both base salary and 100% commission attainment." HubSpot: "Base salary + variable pay". | https://www.varicent.com/blog/sales-comp-terms | 2026-12-23 |
| P14 | revops-practice.js, P14 (medium), a | "By count: 4 / 5 = 80%. By value: $200K / $1.2M = 16.7%." | Correct | Script: 0.800 and 200,000 / 1,200,000 = 0.167. | None (arithmetic) | 2026-12-23 |
| P15 | revops-practice.js, P15 (medium), a | "Discovery to Proposal: 80 / 200 = 40%. Proposal to won: 30 / 80 = 37.5%. Discovery to won: 30 / 200 = 15%, which is 40% times 37.5%." | Correct | Script: 0.400, 0.375, 0.150, and 0.400 x 0.375 = 0.150. HubSpot: "Deals entering next stage ÷ deals entering this stage × 100". | https://blog.hubspot.com/sales/how-to-measure-your-sales-process | 2026-12-23 |
| P16 | revops-practice.js, P16 (medium), a | "Coverage is 1,050,000 / 300,000 = 3.5x. At 25% they need about 1 / 0.25 = 4x, or $1.2M, so they are about $150K short" | Correct | Script: 3.5; 4 x 300,000 = 1,200,000; 1,200,000 - 1,050,000 = 150,000. HubSpot: "The coverage you need comes from your win rate: 1 ÷ win rate." | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| P17 | revops-practice.js, P17 (medium), a | "150 x $1,000 x 0.25 / 30 = $1,250 a day." | Correct | Script: 1,250. Salesforce: "(Opportunities x Deal Value x Win Rate) / Length of Sales Cycle = Sales Velocity", with the same example (the page prints the rate as "0.25%", a typo for 25%). | https://www.salesforce.com/blog/sales/sales-velocity/ | 2026-12-23 |
| P18 | revops-practice.js, P18 (medium), a | "Actual minus forecast: minus $300K. As a share of the actual it is minus 17.6%. With the forecast as the base it would be minus 15.0%" | Correct | Script: -300,000 / 1,700,000 = -0.176 and -300,000 / 2,000,000 = -0.150. fpp3 section 5.8: the error is actual minus forecast, and "The percentage error is given by p_t = 100 e_t/y_t". | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| P19 | revops-practice.js, P19 (medium), a | "$700K, because a cumulative Commit adds Closed. A single-category rollup would show $300K." | Correct | Trailhead: "The Commit category includes committed opportunities, plus any closed opportunities". | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| P20 | revops-practice.js, P20 (medium), a | "$75K + $45K + $20K = $140K, against $350K unweighted." | Correct | Script: 75,000 + 45,000 + 20,000 = 140,000; sum 350,000. HubSpot: "Weighted amount: the Amount multiplied by the Deal probability." | https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool | 2026-12-23 |
| P21 | revops-practice.js, P21 (medium), a | "9.6M / (960K x 0.8) = 12.5, so 13" | Correct | Script: 12.5, rounded up to 13. | None (arithmetic) | 2026-12-23 |
| P22 | revops-practice.js, P22 (medium), a | "Weight divided by the sum of weights, 2.5: 40%, 40% and 20%." | Correct | Script: 1 / 2.5 = 0.4 and 0.5 / 2.5 = 0.2. RevenueHero: "a ramping rep gets 10%" in its weighted routing example. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| P23 | revops-practice.js, P23 (medium), a | "Salesforce merges a main record with up to two others, so 3 merges. HubSpot merges two at a time (as of December 2026), so 6." | Correct | Apex Developer Guide: "You can pass a main record and up to two additional sObject records to a single merge method." HubSpot: "you can merge two records of the same object into one record". 7 copies: Salesforce removes up to 2 per merge (3 merges), HubSpot 1 (6 merges). | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf and https://knowledge.hubspot.com/records/merge-records | 2026-12-23 |
| T-P23 | revops-practice.js, P23, imp | `imp: "less"` | Partly right | Count note section 4: "Salesforce product trivia, such as limits" Can skip; section 5: "Tag the Salesforce merge limit question Can skip". See RD-15. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P24 | revops-practice.js, P24 (medium), a | "Several records share that External ID, so the upsert wrote nothing." | Correct | REST API guide: 300 is "The value returned when an external ID exists in more than one record", and then "the record isn’t created or updated". | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf | 2026-12-23 |
| P25 | revops-practice.js, P25 (medium), a | "Through the API the save is blocked, because there is nobody to see the alert. The script gets an error, unless the call sends the duplicate rule header that allows the save." | Correct | Help, Things to Know About Duplicate Rules: when "Records are added or edited using Salesforce APIs", "no alert is shown and users can’t save records". REST guide: allowSave true lets the duplicate be saved when an alert is enabled. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 and https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf | 2026-12-23 |
| P26 | revops-practice.js, P26 (medium), a | "Nothing: they stay with the old owners. An owner change through the API moves only the record itself" | Correct | Object Reference, OwnerId: "Updating this field via the API changes only the owner of that record. The change of ownership does not cascade to associated records". | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| P27 | revops-practice.js, P27 (medium), a | "Salesforce's standard rule never matches on the website alone; it needs a phone or a street address with it." | Correct | Help, standard account matching rule: the equation includes "(Website AND Phone) OR (Website AND Billing Street)" and no clause on Website alone. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| P28 | revops-practice.js, P28 (medium), a | "Both rows are created, because a rule that blocks or alerts compares records saved at the same time only with records already in Salesforce, not with each other." | Partly right | Help, "Timing of Saves": "Suppose that multiple records are saved simultaneously ... The records aren’t compared with each other." That holds only when both rows are saved together; a row in a later batch is compared with the first. See RD-1. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| P29 | revops-practice.js, P29 (medium), a | "No. Required on the layout works only on the screen. A field required on every save applies to the API and imports too." | Correct | Help: a universally required field "must have a value whenever a record is saved within Salesforce, the Lightning Platform API"; "Making a field required on a page layout or through field-level security ensures that users must enter a value." Apex guide: layout-level required values are checked only for saves from a standard edit page. | https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5 | 2026-12-23 |
| P30 | revops-practice.js, P30 (medium), a | "Whether the definition changed (deals entered later), whether the mix changed (fewer large deals), and how many deals it rests on." | Correct | Reasoning, no outside fact. | None (reasoning) | 2026-12-23 |
| P31 | revops-practice.js, P31 (medium), a | "The same kind of cases split at random, one measure decided before you look, enough cases to tell a real change from luck, and cases the prompt was not written on." | Correct | Reasoning. It matches the Kin posting: "A/B tests of models, prompts, or workflows, with clean test and control environments and actionable readouts". | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| P32 | revops-practice.js, P32 (medium), a | "40 / 800 delivered = 5%. Counted on emails sent it would be 4%." | Correct | Script: 0.050 and 0.040. HubSpot counts reply rate out of the recipients who received the email. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance | 2026-12-23 |
| P33d | revops-practice.js, P33 (medium), a | "An indefinite-delivery, indefinite-quantity contract sets limits, and the government then places orders under it." | Correct | FAR 16.504(a): "An indefinite-quantity contract provides for an indefinite quantity, within stated limits, of supplies or services during a fixed period. The Government places orders for individual requirements." | https://www.acquisition.gov/far/16.504 | 2026-12-23 |
| P33 | revops-practice.js, P33 (medium), a | "The money comes with the task orders" | Partly right | FAR 16.504 speaks of a "task or delivery order". FAR 16.501-1: a delivery-order contract is "a contract for supplies", a task-order contract "a contract for services". See RD-2. | https://www.acquisition.gov/far/16.504 and https://www.acquisition.gov/far/16.501-1 | 2026-12-23 |
| P34 | revops-practice.js, P34 (medium), a | "Pink checks compliance and how well the proposal carries out the win strategy, Red predicts how the proposal will be scored and how to improve it, and Gold checks that the changes are in before the decision to submit." | Correct | Shipley: Pink "to verify compliance and execution of your win strategy"; Red "to predict how your proposal will be scored and make improvements to it"; Gold "to confirm your proposal incorporates necessary changes from Red and Green Teams and is ready for the Proposal Submittal Decision". | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| P35 | revops-practice.js, P35 (hard), a | "You need 12M / 800K = 15 full-year sellers. The 10 bring 10, so 5 are missing. A January hire counts as about 0.5 this year, so about 10 hires" | Correct | Script: 15; 5 / 0.5 = 10. Bridge Group 2026 (June 22, 2026): average ramp 6.2 months, close to the stem's 6. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| P36 | revops-practice.js, P36 (hard), a | "$400K + $300K x 0.85 + $200K x 0.40 = $400K + $255K + $80K = $735K." | Correct | Script: 735,000. The amounts must be single-category ones (a cumulative Commit could not be below Closed), so adding them is right. | None (arithmetic) | 2026-12-23 |
| P37 | revops-practice.js, P37 (hard), a | "The mean of the absolute percentage errors: (17.6 + 5.0) / 2 = 11.3%." | Correct | Script: 11.3. fpp3: MAPE is the mean of the absolute percentage errors. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| P38 | revops-practice.js, P38 (hard), a | "By count: 4 / 10 = 40%. By value: $32M / ($32M + $40M) = 44.4%." | Correct | Script: 0.400 and 32 / 72 = 0.444. | None (arithmetic) | 2026-12-23 |
| T-P38 | revops-practice.js, P38, imp | `imp: "less"` | Wrong | Count note section 4: pipeline review metrics (win rate among them) More important for Leidos, 6 of 8; section 2 lists "win rate by count and by value" among the likely Leidos topics. See RD-16. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| P39 | revops-practice.js, P39 (hard), a | "Rep A, because matching to the account comes before rotation." | Correct | LeanData: "Match to Account" comes before routing, and round robin is for leads "where no territory or account ownership applies". | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| P40 | revops-practice.js, P40 (hard), a | "Build a map from each merged-away ID to its survivor from MasterRecordId, which needs a query that includes deleted records." | Partly right | Object Reference: MasterRecordId "contains the ID of the record that was kept"; REST guide: QueryAll "returns records that are soft deleted due to a merge or delete"; Apex guide: the Recycle Bin keeps deleted records "for 15 days". The answer misses chained merges and the 15-day window. sqlite3 test: one-step map 4 survivors, chain followed 3 (right). See RD-3. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| P41 | revops-practice.js, P41 (hard), a | "Ten cases is too few to say much. Label more, keep a set the prompt never saw, report the score with the number of cases" | Correct | Google ML crash course: judge a model on a test set kept apart, and test sets "wear out" with reuse. Script: the Wilson 95% interval for 10 of 10 is 72.2% to 100%. | https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets | 2026-12-23 |
| P42 | revops-practice.js, P42 (hard), a | "Stop and say so. The rule probably also catches existing accounts." | Correct | Reasoning, no outside fact. | None (reasoning) | 2026-12-23 |
| P43 | revops-practice.js, P43 (hard), a | "Check every total against the CRM, and awards against Finance." | Correct | Reasoning. The count note lists awards reconciliation with Finance in 2 of 8 growth operations postings. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| T-OKP | revops-practice.js, imp of the other 39 practice items | (today 20 more, 22 less and 1 skip in all; these are the 39 not listed above) | Correct | Each fits its row in the count note tag table: data quality, SQL, AI checks, cases and safe automation More important; forecasting, capacity, routing, metric definitions, color teams and federal data Less important; commission (OTE) Can skip. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-01 | salesops.js, so-01, key and e | "Each stage maps to a forecast category, such as Pipeline, Best Case, Commit, or Closed ... an owner can override the category on a deal they own." | Correct | Trailhead: "Each opportunity stage aligns to a forecast category". Help: "If the stage of an opportunity changes, the probability and forecast category also change"; "Users can edit the Forecast Category field on opportunities that they own, overriding the default stage-to-category mapping." | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce and https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 | 2026-12-23 |
| so-01w | salesops.js, so-01, w[0] | "The owner decides whose forecast a deal rolls into, not its category." | Partly right | "not its category" clashes with the help page above and with this question's own explanation. See RD-4. | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 | 2026-12-23 |
| so-02 | salesops.js, so-02, key and e | "$300,000 + $400,000 = $700,000. Cumulative Best Case would be $900,000." | Correct | Trailhead: Commit "includes committed opportunities, plus any closed opportunities"; cumulative Best Case adds Best Case, Most Likely, Commit and Closed. Script: 700,000 and 900,000; every option note matches its number. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| so-03 | salesops.js, so-03, key and e | "Nothing. Adjustments change only the forecast amount" | Correct | Trailhead: "Adjustments apply to the forecast amounts only, and don’t change the underlying opportunity data." | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| so-04 | salesops.js, so-04, key and e | "75% attainment, 3.5x coverage ... Coverage = open pipeline / remaining quota = $1,050,000 / $300,000 = 3.5x." | Correct | Script: 0.75 and 3.5. HubSpot: "Pipeline coverage is your open pipeline divided by your revenue target for the period". | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| so-04w | salesops.js, so-04, w[3] | "These do not follow from the numbers." | Partly right | Script: 1,050,000 / 1,200,000 = 0.875, so 87.5% does follow (pipeline over full quota, shown rounded as 0.9x in option 0); 1.0x matches no ratio here. See RD-5. | None (script) | 2026-12-23 |
| so-05 | salesops.js, so-05, key and e | "The annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a period" | Correct | Cisco Q4 FY2022 release: ARR is the "annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a reporting period", net of rebates and other adjustments; it reports ARR ($22.9 billion), RPO ($31.5 billion) and product orders separately. | https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx | 2026-12-23 |
| so-05b | salesops.js, so-05, e | "Cisco's release for the first quarter of fiscal 2027 (November 12, 2026) no longer reports ARR." | Correct | The Q1 FY2027 release (dated November 12, 2026; quarter ended October 24, 2026) contains neither "ARR" nor "Annualized Recurring Revenue". | https://www.sec.gov/Archives/edgar/data/858877/000085887726000170/exhibit991pressrelease-q1f.htm | 2026-12-23 |
| so-06 | salesops.js, so-06, key and e | "Orders are counted when signed; revenue is recognized when the product is delivered or the service is performed, so a growing backlog delays revenue" | Correct | Cisco Q4 FY2022: "Total revenue was flat at $13.1 billion"; "record full year product orders and backlog"; the release names supply constraints. | https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx | 2026-12-23 |
| so-07 | salesops.js, so-07, key and e | "17.6% below forecast, measured against actual ... Forecasting texts define percentage error as 100 x (actual - forecast) / actual" | Correct | Script: 300,000 / 1,700,000 = 0.176 and / 2,000,000 = 0.150. fpp3: "p_t = 100 e_t/y_t" with e = actual minus forecast. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| so-08 | salesops.js, so-08, key and e | "Use the domain to link locations to their parent, not to merge them ... Salesforce's standard account matching rule counts Website only together with Phone or Billing Street." | Correct | Help: "(Website AND Phone) OR (Website AND Billing Street)" are the only Website clauses. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| so-09 | salesops.js, so-09, stem, key and e | "Name similarity is 0.96, above your 0.92 threshold. ... Do not merge: a fuzzy name match should not override strong fields that disagree" | Correct | Trailhead: matching rules compare fields exactly or fuzzily (Jaro-Winkler, Edit Distance) and score the match. Script on the two names: Jaro-Winkler 0.937, difflib 0.964, Levenshtein distance 3, so 0.96 is a fair premise. The veto advice is judgment, not from the page. | https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2 | 2026-12-23 |
| so-10 | salesops.js, so-10, key and e | "A, with the phone number copied over from B ... In a Salesforce merge, related records move to the main (master) record, and its values win, even blank ones." | Correct | Apex guide: merge "reparents any related records"; "Field values on the main record, including null and empty field values, always supersede". Help (Lightning merge): select the principal record, "Then, select any other field values that you want to keep". | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf and https://help.salesforce.com/s/articleView?id=sales.account_merge_lex.htm&type=5 | 2026-12-23 |
| so-11 | salesops.js, so-11, key and e | "A Salesforce merge takes one master record and up to two more, so up to 3 records." | Correct | Apex guide: "You can merge up to three records of the same sObject type." Help: "Select up to three account records to merge." | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf | 2026-12-23 |
| so-12 | salesops.js, so-12, key and e | "An Account and a Contact, and optionally an Opportunity ... It can also attach to an existing Account instead of creating a duplicate one." | Correct | Apex guide: convertLead "converts a lead into an account and contact, as well as (optionally) an opportunity". Apex Reference, setDoNotCreateOpportunity: "opportunities are created by default". | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf and https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_reference_guide.pdf | 2026-12-23 |
| so-13 | salesops.js, so-13, key and e | "Give it to Rep A: account and parent matching runs before round robin ... A common routing order" | Correct | LeanData: the flow runs Capture, Validate and Enrich, Match to Account, Qualify, Route and Assign; round robin is for leads "where no territory or account ownership applies", with fallback logic. The six-step order in e is a synthesis, and it says "A common". | https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| so-14 | salesops.js, so-14, key and e | "Weighted round robin, or caps based on capacity" | Correct | RevenueHero: weights instead of equal splits; "a ramping rep gets 10%" in its example. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| T-so-14 | salesops.js, so-14, imp | `"analyst": "more"` | Wrong | Count note section 4: "Territory design and lead routing" Less important (0 of 21). See RD-17. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-15 | salesops.js, so-15, key and e | "Use a Partial Copy or Full sandbox, because Developer sandboxes copy only the setup, not the records. ... changing OwnerId through the API changes only that record" | Correct | Help on sandbox types (as P7); Object Reference on OwnerId (as P26). | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 and https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| so-16 | salesops.js, so-16, key and e | "Updates the record whose External ID matches, and inserts a new one when none matches" | Correct | Bulk API 2.0 guide (as P4). | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_asynch.pdf | 2026-12-23 |
| T-so-16 | salesops.js, so-16, imp | `"analyst": "less"` | Partly right | Twins P4 and so-22 are tagged more; count note section 5 asks for items on jobs that can run twice without harm. See RD-18. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-17 | salesops.js, so-17, key and e | "52.2% (12 of 23) ... Win rate = won / (won + lost)." | Correct | Script: 0.522. HubSpot: "Deals won ÷ (deals won + deals lost) × 100". | https://blog.hubspot.com/sales/how-to-measure-your-sales-process | 2026-12-23 |
| so-17s | salesops.js, so-17, s and e | "https://www.salesforce.com/sales/win-rate/" | Partly right | The cited page (June 29, 2026) gives "Win Rate = (Won Opportunities / Total Opportunities) x 100" and never says to leave open deals out (in its example all 200 deals were won, lost or dropped). Read as printed, it gives 12 / 29 = 41.4%, option 0, so a reader who follows the link can defend the wrong option. See RD-6 and RD-7. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| so-18 | salesops.js, so-18, key and e | "A, and flag B to whoever owns worker supply before selling more there ... B wins easily but fills fewer than half its shifts, and 3 of 5 customers left." | Correct | Script on the exhibit: 12 / 23 = 52%, 5 / 6 = 83%, 44% fill is under half, 3 of 5 churned. The link covers churn and retention metrics in general; the answer rests on the exhibit. | https://stripe.com/resources/more/essential-saas-metrics | 2026-12-23 |
| so-19 | salesops.js, so-19, key | "Map each id to its surviving record, then count distinct survivors" | Correct | sqlite3 test on made-up data (8 activity rows, 3 real accounts, one chained merge): raw ids 7; one-step map 4; chains followed 3, the right count. Dropping rows that point to merged-away ids also gives 3 here, but only because each survivor has a row of its own, and it keeps 3 of the 8 activity rows. | None (sqlite3 test) | 2026-12-23 |
| so-19a | salesops.js, so-19, e | "In the practice data the true count was 50." | Cannot verify | The question neither shows nor links that data, and no data set with these counts was found in site/data or labs. See RD-8. | None | 2026-12-23 |
| so-19b | salesops.js, so-19, e | "In Salesforce, each merged-away record keeps the survivor's ID in MasterRecordId." | Partly right | Right for one merge (Object Reference: "the ID of the record that was kept"; Apex guide: "its MasterRecordId field is set to the ID of the winning record"). If that record is merged away later, the chain must be followed. See RD-8. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| so-20 | salesops.js, so-20, key and e | "In Salesforce every account record has an owner (OwnerId)." | Correct | Object Reference: OwnerId "is implicitly set to the current user when inserting an object"; the User object has an IsActive field to filter on. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| T-so-20 | salesops.js, so-20, imp | `"analyst": "less"` | Wrong | Count note section 4: "Data quality: duplicates, merges, account mapping, missing owners" More important. See RD-19. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-21 | salesops.js, so-21, key and e | "SELECT OwnerId, COUNT(Id) FROM Account GROUP BY OwnerId ... SOQL (Salesforce Object Query Language) looks like SQL but has no SELECT * and no JOIN keyword." | Correct | SOQL guide: GROUP BY with COUNT (example "GROUP BY LeadSource"); "COUNT() and COUNT(Id) in SOQL are similar to COUNT(*) in SQL"; SOQL cannot "perform arbitrary join operations, use wildcards in field lists". The same query ran in sqlite3 on made-up rows. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_soql_sosl.pdf | 2026-12-23 |
| so-22 | salesops.js, so-22, key and e | "returns HTTP 300 listing the matches when more than one does. In that case nothing is created or updated, and no Salesforce API picks one of the matches for you." | Correct | REST guide: for 300 "The response body contains the list of matching records"; matched more than once, "the record isn’t created or updated". The last clause is not printed as such; the REST and Bulk guides describe only an error. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf | 2026-12-23 |
| so-23 | salesops.js, so-23, key and e | "The duplicate rule header has three options, allowSave, includeRecordDetails and runAsCurrentUser, and all default to false. ... the error returns the matching record's ID" | Correct | REST guide (API 52.0 and later): "The default value for all fields is false"; includeRecordDetails false: "return the duplicate record ID, but not the fields". | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf | 2026-12-23 |
| T-so-23 | salesops.js, so-23, imp | `"analyst": "less"` | Partly right | Practice twin P25 is tagged more; duplicates are More important in the count note. See RD-20. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-24 | salesops.js, so-24, key, e and w[3] | "CMS defines the CCN as a 6-character text field. ... (and 09E020 can even be read as 9 times 10 to the 20th) ... so the CCN usually stays the same" | Correct | CMS nursing home data dictionary (November 2026): CCN "Text (6)", "always has 6 characters, and these can be letters or numbers", and a note that Excel removes leading zeros from CSV files. Python float("09E020") = 9e+20. 42 CFR 489.18(c): on a change of ownership "the existing provider agreement will automatically be assigned to the new owner". | https://data.cms.gov/provider-data/sites/default/files/data_dictionaries/nursing_home/NH_Data_Dictionary.pdf and https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-489/subpart-A/section-489.18 | 2026-12-23 |
| so-25 | salesops.js, so-25, key and e | "for 19 of 20, a 95% range (Wilson interval) runs from about 76% to 99%." | Correct | Script: Wilson 95% for 19 of 20 = 76.4% to 99.1%. Google ML crash course on keeping a separate test set. | https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets | 2026-12-23 |
| so-26 | salesops.js, so-26, key and e | "30 of the 200 that entered Discovery were won, so 15%." | Correct | Script: 30 / 200 = 0.15 = 0.40 x 0.375; every option note matches its number. | None (arithmetic) | 2026-12-23 |
| so-26s | salesops.js, so-26, s | "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage" | Correct | The page: "Win rate changes depending on where you start counting. If half your deals never get past a first call, your win rate from deal creation is half your win rate from discovery." That is this question's point, counted from one starting stage. It gives no formula for stage conversion; HubSpot's sales process page has one, if a second link is wanted. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| so-27 | salesops.js, so-27, key and e | "By value: won dollars divided by won plus lost dollars, $200,000 / $1,200,000 = 16.7%." | Correct | Script: 0.167; 20% (1 / 5) and 4% (50,000 / 1,200,000) match their notes. | None (arithmetic) | 2026-12-23 |
| so-27s | salesops.js, so-27, s | "https://www.salesforce.com/sales/win-rate/" | Partly right | The page divides by all opportunities and counts deals, not dollars. See RD-9. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| so-28 | salesops.js, so-28, key and e | "150 x $1,000 x 0.25 / 30 = $1,250 a day." | Correct | Salesforce velocity formula and the same example. | https://www.salesforce.com/blog/sales/sales-velocity/ | 2026-12-23 |
| so-29 | salesops.js, so-29, key and e | "$75,000 + $45,000 + $20,000 = $140,000. The unweighted total is $350,000." | Correct | HubSpot: "Weighted amount: the Amount multiplied by the Deal probability." Script: $175,000 and $46,667 match their notes. | https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool | 2026-12-23 |
| so-30 | salesops.js, so-30, key and e | "9.6M / (960K x 0.8) = 12.5." | Correct | Script: 12.5. Bridge Group 2026: "$960K Median AE quota", the stem's quota. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| so-31 | salesops.js, so-31, key and e | "$400,000 + $300,000 x 0.85 + $200,000 x 0.40 = $735,000." | Correct | Script: 735,000, and 900,000, 655,000 and 335,000 match their notes. The link backs the category names; the weighting is arithmetic on the stem's rates. | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| so-32 | salesops.js, so-32, key and e | "records saved at the same time are compared only with records already in Salesforce, not with each other, so both are created." | Correct | Help, "Timing of Saves" (quoted under P28), on the cited page. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| so-32q | salesops.js, so-32, q | "A load file has the same new facility on two rows. An active Salesforce duplicate rule blocks duplicates." | Partly right | The stem does not say the rows are saved together; in different batches option 1 is right, as the note on option 1 itself says. See RD-10. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| so-33 | salesops.js, so-33, key and e | "In an Apex merge, field values on the main record win, even blank ones." | Correct | Apex guide: "Field values on the main record, including null and empty field values, always supersede"; "To preserve a field value from a duplicate record, manually set this field value on the main record before performing the merge." | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf | 2026-12-23 |
| so-34 | salesops.js, so-34, key and e | "Required on the page layout works only on the screen." | Correct | Help on universally required fields (as P29). | https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5 | 2026-12-23 |
| so-34w | salesops.js, so-34, w[0] | "Only a universally required field would make them fail." | Partly right | Apex guide, order of execution, step 5: "runs any custom validation rules" on every save, so a validation rule would also make the inserts fail. See RD-11. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf | 2026-12-23 |
| so-35 | salesops.js, so-35, key and e | "An OwnerId change through the API changes only that record." | Correct | Object Reference (as P26). | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| so-36 | salesops.js, so-36, key and e | "Delivered = 1,000 - 200 = 800, so 40 / 800 = 5%." | Correct | HubSpot: "Reply rate: percentage of recipients who replied to your email out of the number who were received it" (sic). Script: 4%, 20% and 25% match their notes. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance | 2026-12-23 |
| so-37 | salesops.js, so-37, key and e | "Kin's posting asks for A/B tests of prompts with clean test and control environments." | Correct | Kin posting (listed and remote today): "A/B tests of models, prompts, or workflows, with clean test and control environments and actionable readouts". | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| so-38 | salesops.js, so-38, key and e | "By count: 4 / 10 = 40%. By value: $32M / ($32M + $40M) = 44.4%." | Correct | Script: 0.400 and 0.444; 80% (32 / 40) and 67% (4 / 6) match their notes. | None (arithmetic) | 2026-12-23 |
| so-38s | salesops.js, so-38, s | "https://www.salesforce.com/sales/win-rate/" | Partly right | As so-27s. See RD-12. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| T-so-38 | salesops.js, so-38, imp | `"analyst": "less"` | Wrong | As T-P38. See RD-12. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| so-39 | salesops.js, so-39, key and e | "The ceiling is a limit. The money comes only as the government places orders under it ... the government then places task or delivery orders under it" | Correct | FAR 16.504(a), quoted under P33d; the section speaks of a "task or delivery order". | https://www.acquisition.gov/far/16.504 | 2026-12-23 |
| so-40 | salesops.js, so-40, key, e and w | "decision gates decide whether a pursuit goes on to its next phase, while color team reviews such as Red strengthen the proposal between the gates" | Correct | Shipley: "While decision gates determine whether to advance an opportunity to the next phase or end pursuit, color teams strengthen capture planning and proposal development efforts between gates." The next paragraph: "Color team reviews are often more tactical than strategic." The page lists a Green Team "to review and approve pricing", as w[2] says. | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| so-41 | salesops.js, so-41, key, e and w | "Agencies post contract opportunities on SAM.gov. ... FPDS.gov now sends you to SAM.gov, where that award data lives." | Correct | SAM.gov: "Contract opportunities are procurement notices from federal contracting offices." SAM.gov/fpds: "All contract award data that was previously available in FPDS.gov is now available in SAM.gov. Users attempting to access FPDS.gov will be redirected to SAM.gov." www.fpds.gov answers 301 to sam.gov. | https://sam.gov/opportunities and https://sam.gov/fpds | 2026-12-23 |
| so-42 | salesops.js, so-42, key, e and w | "Google asks senders to stay below 0.3%, and advises below 0.1%. ... 10% is more than 30 times the limit." | Correct | Gmail sender guidelines: the rules for all senders say "Keep spam rates reported in Postmaster Tools below 0.3%" (0.30% in the rules for more than 5,000 a day), and the monitoring section advises "below 0.10% and avoid ever reaching a spam rate of 0.30% or higher". Script: 3% / 0.3% = 10 and 10% / 0.3% = 33.3. One-click unsubscribe is required for marketing and subscribed messages. | https://support.google.com/mail/answer/81126 | 2026-12-23 |
| T-so-42 | salesops.js, so-42, imp | `"analyst": "less"` | Partly right | roles has analyst and solutions, imp only analyst. See RD-21. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md | 2026-12-23 |
| so-43 | salesops.js, so-43, key, e and w | "In 8 printed GTM engineer loops, 7 have a take-home, a timed task or a work trial, 6 include a founder or CEO, and none has a mock discovery call or a product demo." | Correct | GTM count note, section 6: take-home or timed use case 4 (Bluejay, lemlist, Lumana, Secfix) plus work trial 3 (HUD, Weave, Reason) = 7 of 8; founder or CEO 6 of 8 plus a VP at Lumana; mock discovery call or product demo 0. The s link opens the GitHub copy of that file. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md | 2026-12-23 |
| T-NOTAG | salesops.js, so-01 to so-07, so-26 to so-37, so-43 | (no imp field on 20 questions) | Partly right | AGENTS.md: tag each study item More important, Less important or Can skip. check-data.js allows a missing imp, so the site shows these with no tag. See RD-10 and RD-22 to RD-40. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| T-OKQ | salesops.js, imp of so-08 to so-13, so-15, so-17 to so-19, so-21, so-22, so-24, so-25, so-39 to so-41 | (the 17 tags not listed above) | Correct | Each fits the count note: data quality, safe bulk changes, analysis and AI checks More important; lead conversion, SOQL, IDIQ, color teams and federal data Less important; the merge limit (so-11) Can skip. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md | 2026-12-23 |
| L-DEV | s links of so-10, so-11, so-12, so-16, so-19, so-20, so-21, so-22, so-23, so-33, so-35 | 8 distinct developer.salesforce.com pages | Cannot verify | All 8 answered HTTP 403 to curl and to WebFetch, so the site refuses automated reads; this was not worked around. The facts were checked instead in Salesforce's own PDF editions of the same guides (version 68.0, Winter '27, updated October 9 to November 6, 2026), so the claims are verified, but not what each linked page shows today. | Apex merge, convertLead, Bulk upsert walkthrough, Account object, frequently occurring fields, SOQL GROUP BY, REST upsert, duplicate rule header pages | 2026-12-23 |
| L-REDIR | s links of so-41 and so-42 | https://sam.gov/content/opportunities and https://support.google.com/a/answer/81126 | Correct | Both redirect to the right page: sam.gov/opportunities and support.google.com/mail/answer/81126. | https://sam.gov/opportunities and https://support.google.com/mail/answer/81126 | 2026-12-23 |

## 2. Fixes needed

Each "Current" block is copied from the file and occurs exactly once in it (checked with a script on 2026-12-23). The blocks do not overlap, so they can be applied in any order. All 40 were applied to scratch copies: both files still load, every quiz question then has a tag for each of its roles, and `node check-data.js` on a scratch copy of the repository prints the same 45 lines before and after (none of them about these two files). After applying them in the repository, run `node tools/subject-picks.js` and then `node check-data.js`, as AGENTS.md asks.

RD-1 to RD-12 change text or links; RD-10 and RD-12 also set a tag. RD-13 to RD-40 change or add tags only. No answer key changes.

### RD-1 (P28, Partly right): site/data/interview/revops-practice.js, P28 (medium), a

Why: Salesforce Help, Things to Know About Duplicate Rules, "Timing of Saves": only records "saved simultaneously" are left uncompared with each other. A row saved in a later batch is compared with the first row, which by then is a record already in Salesforce.

Current:

```text
a: "Both rows are created, because a rule that blocks or alerts compares records saved at the same time only with records already in Salesforce, not with each other. A rule set to report still lists the pair. Dedupe the file before you load it." },
```

Replacement:

```text
a: "If both rows are saved together in one batch, both are created, because a rule that blocks or alerts compares records saved at the same time only with records already in Salesforce, not with each other. If the rows go in different batches, the rule catches the second one, because the first is already saved. A rule set to report still lists the pair. Dedupe the file before you load it." },
```

### RD-2 (P33, Partly right): site/data/interview/revops-practice.js, P33 (medium), a

Why: FAR 16.504 speaks of a "task or delivery order", and FAR 16.501-1 defines a delivery-order contract as "a contract for supplies" and a task-order contract as "a contract for services". So "task orders" alone leaves out IDIQ contracts for supplies. Quiz so-39 already says "task or delivery orders".

Current:

```text
The money comes with the task orders, so ask whether the company counts the ceiling or the expected orders.
```

Replacement:

```text
The money comes with the task or delivery orders, so ask whether the company counts the ceiling or the expected orders.
```

### RD-3 (P40, Partly right): site/data/interview/revops-practice.js, P40 (hard), a

Why: Object Reference (Winter '27 PDF): MasterRecordId holds "the ID of the record that was kept". REST API guide: QueryAll "returns records that are soft deleted due to a merge or delete". Apex Developer Guide: deleted records go to the Recycle Bin "for 15 days, after which they are permanently deleted". sqlite3 test on made-up data with one chained merge: a one-step map gives 4 survivors, following the chain gives the right 3.

Current:

```text
a: "Build a map from each merged-away ID to its survivor from MasterRecordId, which needs a query that includes deleted records. Map every row to its survivor, then count distinct survivors." },
```

Replacement:

```text
a: "Build a map from each merged-away ID to its survivor from MasterRecordId, which needs a query that includes deleted records, such as queryAll. Merged-away records stay in the Recycle Bin for up to 15 days, so build the map soon after the job, or save it when you merge. If a survivor was itself merged away later, follow its MasterRecordId too, until you reach a record that still exists. Map every row to its survivor, then count distinct survivors." },
```

### RD-4 (so-01w, Partly right): site/data/q/salesops.js, so-01, w[0] (the note on option 0, "The opportunity owner's role")

Why: Salesforce Help, stage to category mapping: "Users can edit the Forecast Category field on opportunities that they own, overriding the default stage-to-category mapping." The old note says the owner does not decide the category, which clashes with that page and with this question's own explanation.

Current:

```text
"The owner decides whose forecast a deal rolls into, not its category.",
```

Replacement:

```text
"The owner's role does not link a stage to a category. The stage's mapping does, though the owner can override the category on a deal they own.",
```

### RD-5 (so-04w, Partly right): site/data/q/salesops.js, so-04, w[3] (the note on option 3, "87.5% attainment, 1.0x coverage")

Why: Script: 1,050,000 / 1,200,000 = 0.875, so 87.5% does follow from the numbers (option 0 shows the same ratio rounded, as 0.9x). Pipeline divided by the remaining quota is 3.5, and no other ratio of these numbers is 1.0 except the trivial (closed + remaining) / quota.

Current:

```text
"These do not follow from the numbers."
```

Replacement:

```text
"87.5% is the open pipeline divided by the full quota ($1,050,000 / $1,200,000), not attainment, and 1.0x is not the pipeline divided by either quota figure."
```

### RD-6 (so-17s, Partly right): site/data/q/salesops.js, so-17, e

Why: The cited Salesforce page gives "Win Rate = (Won Opportunities / Total Opportunities) x 100", which on these numbers is option 0. HubSpot's sales process page gives "Deals won ÷ (deals won + deals lost) × 100". Apply together with the next fix, which changes the link.

Current:

```text
"e": "Win rate = won / (won + lost). Open deals have no outcome yet, so leave them out: 12 / 23 = 52.2%. Always show the count beside the rate, because 5 of 6 and 50 of 60 are not equally reliable.",
```

Replacement:

```text
"e": "Win rate = won / (won + lost), the formula on the linked HubSpot page. Open deals have no outcome yet, so leave them out: 12 / 23 = 52.2%. Some pages, such as Salesforce's, divide by all opportunities, which here gives 12 / 29 = 41.4%, so say which base you use. Always show the count beside the rate, because 5 of 6 and 50 of 60 are not equally reliable.",
```

### RD-7 (so-17s, Partly right): site/data/q/salesops.js, so-17, s

Why: The new page prints the won / (won + lost) formula that the key uses (page updated 12/16/26).

Current:

```text
"s": "https://www.salesforce.com/sales/win-rate/",
    "from": [
      "sales-ops-takehome:so-17"
```

Replacement:

```text
"s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "sales-ops-takehome:so-17"
```

### RD-8 (so-19a, Cannot verify; so-19b, Partly right): site/data/q/salesops.js, so-19, e

Why: The sentence "In the practice data the true count was 50" points to practice data that the question neither shows nor links, and no such data set was found in site/data or labs, so the sentence is dropped. The added sentence is the chain rule from P40 (same sources).

Current:

```text
"e": "Join each row to a survivor map (merged id to survivor id) and count distinct survivors. Dropping rows loses real activity, and keeping raw ids double counts facilities. In the practice data the true count was 50. In Salesforce, each merged-away record keeps the survivor's ID in MasterRecordId.",
```

Replacement:

```text
"e": "Join each row to a survivor map (merged id to survivor id) and count distinct survivors. Dropping rows loses real activity, and keeping raw ids double counts facilities. In Salesforce, each merged-away record keeps the ID of the record that was kept in MasterRecordId. If that record was itself merged away later, follow its MasterRecordId too, until you reach a record that still exists.",
```

### RD-9 (so-27s, Partly right): site/data/q/salesops.js, so-27, s

Why: The Salesforce page divides by all opportunities and counts deals only. The new page at least uses won / (won + lost), the base this explanation uses. No primary page with a win rate by value was found; it is a plain extension of the count formula.

Current:

```text
"s": "https://www.salesforce.com/sales/win-rate/",
    "from": [
      "revops-2026-12-23:so-27"
```

Replacement:

```text
"s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "revops-2026-12-23:so-27"
```

### RD-10 (so-32q, Partly right; T-NOTAG, Partly right): site/data/q/salesops.js, so-32, q (and a tag, since so-32 has none)

Why: Without the batch, a careful reader can defend option 1: the question's own note on option 1 says the second row is blocked if the first was saved before it, which is what happens when the rows go in different batches. Tag: data quality and duplicates are More important in the count note (section 4), and the practice twin P28 is tagged more.

Current:

```text
    "q": "A load file has the same new facility on two rows. An active Salesforce duplicate rule blocks duplicates. What happens when you load it?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A load file has the same new facility on two rows, and both rows are saved together in one batch. An active Salesforce duplicate rule blocks duplicates. What happens when you load it?",
```

### RD-11 (so-34w, Partly right): site/data/q/salesops.js, so-34, w[0] (the note on option 0, "The inserts fail")

Why: Apex Developer Guide (Winter '27 PDF), Triggers and Order of Execution: step 5 "runs any custom validation rules" on every save, API saves included, while "Required values at the layout level" are checked only "For requests from a standard UI edit page".

Current:

```text
"Only a universally required field would make them fail.",
```

Replacement:

```text
"Only a rule that runs on every save, such as a universally required field or a validation rule on the field, would make them fail.",
```

### RD-12 (so-38s, Partly right; T-so-38, Wrong): site/data/q/salesops.js, so-38, s and imp (they sit together at the end of the question)

Why: Link: as so-27. Tag: count note section 4, Growth Operations: pipeline review metrics (win rate among them) are More important, 6 of 8 postings; section 2 lists "win rate by count and by value" among the likely Leidos topics, and section 5 asks for quiz items on it.

Current:

```text
"s": "https://www.salesforce.com/sales/win-rate/",
    "from": [
      "revops-2026-12-23:so-38"
    ],
    "imp": {
      "analyst": "less"
    }
```

Replacement:

```text
"s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "revops-2026-12-23:so-38"
    ],
    "imp": {
      "analyst": "more"
    }
```

### RD-13 (T-P10, Partly right): site/data/interview/revops-practice.js, P10 (easy), imp

Why: Count note section 4, Growth Operations: "Capture words: gate review, Win Plan, capture plan, PWin, bid or no bid" are More important (4 of 8 postings for gates and Win Plan, 2 of 8 for PWin). A judgment call, since PWin alone has the count of color teams (2 of 8, Less important).

Current:

```text
{ level: "easy", imp: "less", q: "What is PWin?",
```

Replacement:

```text
{ level: "easy", imp: "more", q: "What is PWin?",
```

### RD-14 (T-P11, Wrong): site/data/interview/revops-practice.js, P11 (easy), imp

Why: Same row of the count note, More important, with the basis "Leidos coordinates Sector Gate Reviews". Section 2 lists "what a gate review and a color team are for" among the likely Leidos topics.

Current:

```text
{ level: "easy", imp: "less", q: "What is a gate review?",
```

Replacement:

```text
{ level: "easy", imp: "more", q: "What is a gate review?",
```

### RD-15 (T-P23, Partly right): site/data/interview/revops-practice.js, P23 (medium), imp

Why: Count note section 4: "Salesforce product trivia, such as limits" is Can skip (0 of 21); section 5: "Tag the Salesforce merge limit question Can skip". Quiz so-11, the same limit, is already tagged skip.

Current:

```text
{ level: "medium", imp: "less", q: "One facility exists 7 times in Salesforce. How many merges does it take? And in HubSpot?",
```

Replacement:

```text
{ level: "medium", imp: "skip", q: "One facility exists 7 times in Salesforce. How many merges does it take? And in HubSpot?",
```

### RD-16 (T-P38, Wrong): site/data/interview/revops-practice.js, P38 (hard), imp

Why: As T-so-38. The commercial twin P14 is already tagged more.

Current:

```text
{ level: "hard", imp: "less", q: "10 bids were decided: 4 won, worth $20M, $5M, $5M and $2M, and 6 lost, worth $40M in total. Give the win rate by count and by value.",
```

Replacement:

```text
{ level: "hard", imp: "more", q: "10 bids were decided: 4 won, worth $20M, $5M, $5M and $2M, and 6 lost, worth $40M in total. Give the win rate by count and by value.",
```

### RD-17 (T-so-14, Wrong): site/data/q/salesops.js, so-14, imp

Why: Count note section 4: "Territory design and lead routing" Less important (0 of 21). The practice twin P22 (weights 1, 1 and 0.5) is tagged less.

Current:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A new rep is ramping and should get about half the new accounts a full rep gets. Which routing method fits?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "A new rep is ramping and should get about half the new accounts a full rep gets. Which routing method fits?",
```

### RD-18 (T-so-16, Partly right): site/data/q/salesops.js, so-16, imp

Why: Practice P4 ("What is an External ID for?") and so-22 are tagged more, and section 5 of the count note asks for quiz items on "jobs that can run twice without harm", which is what an upsert on an External ID gives.

Current:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "What does an upsert on an External ID field do when loading records into Salesforce?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "What does an upsert on an External ID field do when loading records into Salesforce?",
```

### RD-19 (T-so-20, Wrong): site/data/q/salesops.js, so-20, imp

Why: Count note section 4: "Data quality: duplicates, merges, account mapping, missing owners" More important.

Current:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "A sales leader asks for \"Salesforce accounts with no owner\". What should you look for?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A sales leader asks for \"Salesforce accounts with no owner\". What should you look for?",
```

### RD-20 (T-so-23, Partly right): site/data/q/salesops.js, so-23, imp

Why: Data quality (duplicates) is More important in the count note, and the practice twin P25 on the same rule and header is tagged more.

Current:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "Your script creates Accounts through the REST API. One create fails because it trips a duplicate rule set to alert, and the error lists the ID of an existing Account. A teammate suggests sending Sforce-Duplicate-Rule-Header with allowSave=true on every call. What do you do instead?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "Your script creates Accounts through the REST API. One create fails because it trips a duplicate rule set to alert, and the error lists the ID of an existing Account. A teammate suggests sending Sforce-Duplicate-Rule-Header with allowSave=true on every call. What do you do instead?",
```

### RD-21 (T-so-42, Partly right): site/data/q/salesops.js, so-42, imp (at the end of the question)

Why: roles lists analyst and solutions, but imp names only analyst, so the question has no tag for the solutions role. GTM count note: deliverability shows up in 3 of 20 GTM postings, and the suggested topic "data quality and deliverability limits" is Less important.

Current:

```text
      "revops-2026-12-23:so-42"
    ],
    "imp": {
      "analyst": "less"
    }
```

Replacement:

```text
      "revops-2026-12-23:so-42"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    }
```

### RD-22 (T-NOTAG, Partly right): site/data/q/salesops.js, so-01, no imp field (insert it before q)

Why: Missing tag. Forecasting (categories, coverage, accuracy) is Less important, 1 of 21; the practice twin P6 is tagged less.

Current:

```text
    "q": "In Salesforce forecasting, what links an opportunity's stage to the forecast?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "In Salesforce forecasting, what links an opportunity's stage to the forecast?",
```

### RD-23 (T-NOTAG, Partly right): site/data/q/salesops.js, so-02, no imp field (insert it before q)

Why: Missing tag. Forecasting, Less important; the practice twin P19 is tagged less.

Current:

```text
    "q": "A forecast uses cumulative rollups. What is the Commit forecast for the quarter?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "A forecast uses cumulative rollups. What is the Commit forecast for the quarter?",
```

### RD-24 (T-NOTAG, Partly right): site/data/q/salesops.js, so-03, no imp field (insert it before q)

Why: Missing tag. Forecasting, Less important.

Current:

```text
    "q": "A sales manager raises a rep's Commit forecast by $50,000 with a forecast adjustment. What happens to the rep's opportunity records?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "A sales manager raises a rep's Commit forecast by $50,000 with a forecast adjustment. What happens to the rep's opportunity records?",
```

### RD-25 (T-NOTAG, Partly right): site/data/q/salesops.js, so-04, no imp field (insert it before q)

Why: Missing tag. Coverage sits in the forecasting row, Less important; the practice twin P16 is tagged less.

Current:

```text
    "q": "A rep has a $1,200,000 annual quota and has closed $900,000 with one quarter left. Her open pipeline for that quarter is $1,050,000. What are her quota attainment so far and her pipeline coverage of the remaining quota?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "A rep has a $1,200,000 annual quota and has closed $900,000 with one quarter left. Her open pipeline for that quarter is $1,050,000. What are her quota attainment so far and her pipeline coverage of the remaining quota?",
```

### RD-26 (T-NOTAG, Partly right): site/data/q/salesops.js, so-05, no imp field (insert it before q)

Why: Missing tag. Section 5 of the count note: tag the Cisco-only facts (its ARR definition and RPO figure) Less important.

Current:

```text
    "q": "How did Cisco define Annualized Recurring Revenue (ARR) in its fiscal 2022 earnings release?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "How did Cisco define Annualized Recurring Revenue (ARR) in its fiscal 2022 earnings release?",
```

### RD-27 (T-NOTAG, Partly right): site/data/q/salesops.js, so-06, no imp field (insert it before q)

Why: Missing tag. "Metric definitions: bookings, ARR, win rate, conversion" are Less important, and the example is Cisco-only (section 5 of the count note tags the Cisco-only facts Less important).

Current:

```text
    "q": "Cisco's fiscal 2022 release reported record product orders and backlog while quarterly revenue was flat year over year. How can both be true?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "Cisco's fiscal 2022 release reported record product orders and backlog while quarterly revenue was flat year over year. How can both be true?",
```

### RD-28 (T-NOTAG, Partly right): site/data/q/salesops.js, so-07, no imp field (insert it before q)

Why: Missing tag. Forecast accuracy, Less important; the practice twin P18 is tagged less.

Current:

```text
    "q": "Last quarter a team forecast $2,000,000 and closed $1,700,000. What was the forecast error as a share of the actual result?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "Last quarter a team forecast $2,000,000 and closed $1,700,000. What was the forecast error as a share of the actual result?",
```

### RD-29 (T-NOTAG, Partly right): site/data/q/salesops.js, so-26, no imp field (insert it before q)

Why: Missing tag. "Analyze a sales or go-to-market data set and recommend one thing" is More important (5 of 21, "The most common kind of case content"); section 5 asks for funnel quiz items; the practice twin P15 is tagged more.

Current:

```text
    "q": "Follow one group of deals through the funnel. What share of the deals that entered Discovery were won?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "Follow one group of deals through the funnel. What share of the deals that entered Discovery were won?",
```

### RD-30 (T-NOTAG, Partly right): site/data/q/salesops.js, so-27, no imp field (insert it before q)

Why: Missing tag. Pipeline review metrics with win rate are More important for the Leidos job (6 of 8 postings); the practice twin P14 is tagged more.

Current:

```text
    "q": "A team won 4 deals of $50,000 each and lost 1 deal of $1,000,000. What is the win rate by value?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A team won 4 deals of $50,000 each and lost 1 deal of $1,000,000. What is the win rate by value?",
```

### RD-31 (T-NOTAG, Partly right): site/data/q/salesops.js, so-28, no imp field (insert it before q)

Why: Missing tag. Metric definitions, Less important; the practice twin P17 is tagged less.

Current:

```text
    "q": "There are 150 qualified deals, the average deal is $1,000, the win rate is 25% and the sales cycle is 30 days. What is the sales velocity?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "There are 150 qualified deals, the average deal is $1,000, the win rate is 25% and the sales cycle is 30 days. What is the sales velocity?",
```

### RD-32 (T-NOTAG, Partly right): site/data/q/salesops.js, so-29, no imp field (insert it before q)

Why: Missing tag. Forecasting, Less important; the practice twin P20 is tagged less.

Current:

```text
    "q": "What is the weighted pipeline of these three open deals?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "What is the weighted pipeline of these three open deals?",
```

### RD-33 (T-NOTAG, Partly right): site/data/q/salesops.js, so-30, no imp field (insert it before q)

Why: Missing tag. "Capacity, headcount or quota model" Less important (2 of 21); the practice twin P21 is tagged less.

Current:

```text
    "q": "Next year's target is $9.6 million. The quota is $960,000, and sellers reach 80% of quota on average. How many fully ramped sellers does the plan need?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "Next year's target is $9.6 million. The quota is $960,000, and sellers reach 80% of quota on average. How many fully ramped sellers does the plan need?",
```

### RD-34 (T-NOTAG, Partly right): site/data/q/salesops.js, so-31, no imp field (insert it before q)

Why: Missing tag. Forecasting, Less important; the practice twin P36 is tagged less.

Current:

```text
    "q": "In past quarters, 85% of Commit and 40% of Best Case closed. What forecast do those rates give?",
```

Replacement:

```text
    "imp": {
      "analyst": "less"
    },
    "q": "In past quarters, 85% of Commit and 40% of Best Case closed. What forecast do those rates give?",
```

### RD-35 (T-NOTAG, Partly right): site/data/q/salesops.js, so-33, no imp field (insert it before q)

Why: Missing tag. Data quality, merges, More important; so-10 on the same merge rule is tagged more.

Current:

```text
    "q": "A script merges two Salesforce accounts with the Apex merge statement. The main record has an empty phone field, and the other record has the right phone. What does the merged account show?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A script merges two Salesforce accounts with the Apex merge statement. The main record has an empty phone field, and the other record has the right phone. What does the merged account show?",
```

### RD-36 (T-NOTAG, Partly right): site/data/q/salesops.js, so-34, no imp field (insert it before q)

Why: Missing tag. Data quality from integrations, More important; the practice twin P29 is tagged more.

Current:

```text
    "q": "A field is marked required on the page layout only. A nightly integration inserts records without it. What happens?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A field is marked required on the page layout only. A nightly integration inserts records without it. What happens?",
```

### RD-37 (T-NOTAG, Partly right): site/data/q/salesops.js, so-35, no imp field (insert it before q)

Why: Missing tag. Bulk owner changes and missing owners, More important; the practice twin P26 is tagged more.

Current:

```text
    "q": "A script changes OwnerId on 5,000 accounts through the API. What happens to the accounts' contacts and open opportunities?",
```

Replacement:

```text
    "imp": {
      "analyst": "more"
    },
    "q": "A script changes OwnerId on 5,000 accounts through the API. What happens to the accounts' contacts and open opportunities?",
```

### RD-38 (T-NOTAG, Partly right): site/data/q/salesops.js, so-36, no imp field (insert it before q)

Why: Missing tag. Metric definitions, Less important; the practice twin P32 is tagged less. For GTM roles, deliverability and email metrics are Less important in the GTM count note.

Current:

```text
    "q": "A campaign sent 1,000 emails. 200 bounced and 40 people replied. What is the reply rate on delivered email?",
```

Replacement:

```text
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "A campaign sent 1,000 emails. 200 bounced and 40 people replied. What is the reply rate on delivered email?",
```

### RD-39 (T-NOTAG, Partly right): site/data/q/salesops.js, so-37, no imp field (insert it before q)

Why: Missing tag. Analyst: "Use AI and check its output: specs, prompts, QA, evals, A/B tests of prompts" is More important ("Central in all three postings"); the practice twin P31 is tagged more. Solutions: the GTM count note tags evals Less important for the SE family (0 of 20 SE loops).

Current:

```text
    "q": "You want to know whether a new prompt sorts sales notes better than the old one. Which test is fair?",
```

Replacement:

```text
    "imp": {
      "analyst": "more",
      "solutions": "less"
    },
    "q": "You want to know whether a new prompt sorts sales notes better than the old one. Which test is fair?",
```

### RD-40 (T-NOTAG, Partly right): site/data/q/salesops.js, so-43, no imp field (insert it before q)

Why: Missing tag. Interviews do not ask about the shape of the loop itself. The GTM count note tags "GTM take-home, timed use case or work trial" More important (7 of 8 printed GTM loops) and "Mock discovery call for a GTM engineer" Can skip (0 of 8). A quiz fact on which round to expect sits between the two, so Less important fits.

Current:

```text
    "q": "Which round is least likely in a GTM engineer interview, going by loops that startups print?",
```

Replacement:

```text
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "Which round is least likely in a GTM engineer interview, going by loops that startups print?",
```

## 3. Counts

- Questions checked: 86 (43 practice questions, 43 quiz questions). Every one has at least one row.
- Rows: 113. By verdict: Correct 89, Partly right 17, Wrong 5, Outdated 0, Cannot verify 2.
- Answer keys found wrong: 0 of 43 quiz keys. No model answer has a wrong number (79 script checks, all match).
- Fixes needed: 40 (12 on text or links, of which 2 also set a tag; 28 on tags only: 9 changed or completed, 19 added where a question had none).
- Links checked: 33 distinct s links in the quiz (the practice file has none). 25 opened and were read today (the help.salesforce.com pages in the app's browser pane, and the Kin posting, which its page draws by script, through Ashby's public posting API); 8 (all on developer.salesforce.com) refused automated reads with HTTP 403 and are Cannot verify; 0 dead; 2 redirect to the right page; 1 page (salesforce.com/sales/win-rate), cited 3 times (so-17, so-27, so-38), opens but does not back the claim it is cited for.
- Other sources opened to check claims: 6 Salesforce PDF guides (Apex Developer Guide, Apex Reference, REST API, Bulk API, Object Reference, SOQL and SOSL), 3 more Salesforce Help pages (stage to category mapping, merge in Lightning Experience, validation rule considerations), HubSpot's sales process page and merge page, Gmail Postmaster Tools help, Varicent, Cisco's Q1 FY2027 release on sec.gov, SAM.gov/fpds, FAR 16.501-1 on acquisition.gov, 42 CFR 489.18 on ecfr.gov, and the Trailhead units on lead conversion and validation rules.

## 4. Comparison with the earlier verdict files

Opened only after the verdicts above were written: `revops_guide_verification.md` (R rows), `revops_facts_and_salesops_check.md` (G rows) and `fixes_applied_revops_guide.md` (Q and C rows), all in the verification folder.

- Agreed, and already fixed in the files: the arithmetic slips in the old option notes of so-27, so-28, so-29, so-30, so-31 and so-36 (every number now checks), the FPDS wording in so-41, the merge stem of so-33 (now "with the Apex merge statement"), the source of so-36, the explanation of so-32 (now limited to rules that block or alert), and the notes of so-19, so-40, so-42 and so-43.
- Agreed: "the true count was 50" in so-19 cannot be verified (G-37), and so-23 is right (G-43).
- Disagree on the win rate link: G-31, R-65, Q-2 and Q-22 take salesforce.com/sales/win-rate as backing won / (won + lost). The page prints "Win Rate = (Won Opportunities / Total Opportunities) x 100" and never says to leave open deals out; G-31 reads that from its example, in which every deal reached an outcome. so-17 has 6 open deals, so the page does not settle it, and so-17, so-27 and so-38 stay Partly right on their link.
- Disagree on so-01 w[0]: G-3 passed "The owner decides whose forecast a deal rolls into, not its category." The fix that followed added to the explanation that an owner can override the category, so the two now pull against each other: the note says the owner does not set the category, and the explanation says the owner can override it.
- New here, not raised before: the chained merge and the 15-day window for MasterRecordId (P40 and so-19; R-78 and G-34 marked the one-step map Correct), the batch condition in P28 and so-32, "task orders" in P33, the 87.5% note in so-04, the "only a universally required field" note in so-34, and every tag finding. None of the three files checked the practice or quiz tags against the tag table of the count note. The fact bank's inferences do say that duplicate rules ignore duplicates within one batch, the condition behind the P28 and so-32 fixes, but no row applied it to the wording of those two items.
- Changed here after comparing: a first draft of this note marked the so-26 link Partly right, saying the coverage page has nothing on funnel conversion. Q-1 and C-17 point to its passage on where you start counting win rate. On rereading, that passage backs the item, so the row is Correct and its fix was dropped.
- Access differs: the earlier notes read developer.salesforce.com pages directly. Today those pages answered HTTP 403 to automated reads, so this note used the PDF editions of the same guides and marks the links Cannot verify (L-DEV).

