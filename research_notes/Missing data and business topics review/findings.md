# Review of the data, analytics and business systems topics, 2026-12-23

What was reviewed: the 24 sections in `site/data/guide/gaps-data-biz.js`, the 114 quiz questions, 112 term cards and 19 exercises in the files of the same name under `q`, `t` and `scen`, and `research/50-gaps-data-biz-2026-12-23.md`.

How: six checkers each took a part and opened the sources. A second reader opened the source of each proposed correction and decided apply, change or keep. For the corrections that the second reader added, the source was opened once more before the edit. Reasons are paraphrased.

## Counts

| Part | Subject | Checked | Wrong | Outdated | Unsupported | Not confirmed at first |
|---|---|---|---|---|---|---|
| 1 | Integration platforms and work tracking tools | 195 | 14 | 0 | 4 | 8 |
| 2 | Intake and CRM | 187 | 9 | 12 | 0 | 8 |
| 3 | Gong, government CRMs, training and renewals | 195 | 6 | 14 | 8 | 7 |
| 4 | Legacy moves, event tracking and attribution | 270 | 9 | 2 | 5 | 2 |
| 5 | Snowflake, buying signals and BI tools | 180 | 6 | 8 | 1 | 4 |
| 6 | HR and benefits data, time to event and tree models | 190 | 15 | 2 | 2 | 6 |
| All | | 1,217 | 59 | 38 | 20 | 35 |

The confirmed list had 230 items (one fact can need several edits): 225 applied, 5 kept. 28 more edits were made while applying them, and 7 sources were added, so 253 text edits in all. The part counts of claims are the checkers' own, and part 4's is approximate.

## Fixes, one line each

The verdict "cue" means that a quiz option's length gave the answer away. "Rule" means a length or format limit, or a term card that opened on unrelated words.

### Part 1: Integration platforms and work tracking tools

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-worktools | blocks[1].ul[4] | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools | blocks[5].trap | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools | blocks[40].ol[0] | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools | blocks[50].ul[3] | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools-03 | e | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| manually-scheduled | short | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| manually-scheduled | more | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| manually-scheduled | test | wrong | Microsoft says linking places a manually scheduled task once, when the link is made, and the task does not move later when its predecessor changes. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools | blocks[37].p | wrong | Smartsheet blocks only actions that change the sheet (move, copy, lock or unlock a row, approval request) when a cross-sheet formula is the trigger. | https://help.smartsheet.com/articles/2476606-formulas-reference-data-from-other-sheets |
| gdb-worktools | blocks[50].ul[8] | wrong | Smartsheet blocks only actions that change the sheet (move, copy, lock or unlock a row, approval request) when a cross-sheet formula is the trigger. | https://help.smartsheet.com/articles/2476606-formulas-reference-data-from-other-sheets |
| gdb-worktools | sources[32].why | wrong | Smartsheet blocks only actions that change the sheet (move, copy, lock or unlock a row, approval request) when a cross-sheet formula is the trigger. | https://help.smartsheet.com/articles/2476606-formulas-reference-data-from-other-sheets |
| gdb-worktools | blocks[28].p | wrong | The pricing page lists automation actions and integration actions as two separate caps of 250 and 25,000. | https://support.monday.com/hc/en-us/articles/360002826680 |
| gdb-worktools | blocks[45].p | arithmetic | Recomputed: the security review still ends on day 18 and keeps 1 day of float, so a 1-day slip there does not move launch. | recomputed with a Python script |
| gdb-worktools | blocks[23].p | unsupported | The pricing page gives 5 included requests per user per month and sells extra ones, so it is not a hard cap. | https://asana.com/pricing |
| linked-record | match[0] | rule | The fraud review section in guide/gaps-health-risk.js uses "linked records" for applications that share a detail, so this Airtable card could open there. | text search of site/data and site/gloss.js |
| gdb-ipaas-flows | blocks[15].p | unsupported | The section teaches the 5-minute cycle, and Adobe's figure for that default is 7,200 calls a day; about 1,000 is the reduced setting. | https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28190 |
| gdb-ipaas-flows | blocks[24].p | wrong | The pricing page gives 12 weeks for the WebAlliance plans and 1 week for the separate invoice portal. | https://www.aldrichsolutions.com/pricing |
| gdb-ipaas-x1 | scenario | wrong | Ashby's first retry comes at least 10 seconds after a failure and the next about 30 seconds later, so one slow answer does not give a 4-minute gap. | https://developers.ashbyhq.com/docs/retries.md |
| gdb-ipaas-07 | e | unsupported | Adobe says to check the duplicate settings, look for matching leads and work with the Salesforce admin; it does not say to merge or to change the rule. | https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29297 |
| gdb-ipaas-11 | o[3] | cue | The right option is the longest: 74 characters against 53 for the next longest. | computed from the option lengths in the packet |
| gdb-ipaas-03 | o[3] | cue | The right option is the longest: 68 characters against 54 for the next longest. | computed from the option lengths in the packet |
| gdb-ipaas-06 | o[0] | cue | The right option is the longest: 72 characters against 57 for the next longest. | computed from the option lengths in the packet |
| gdb-ipaas-04 | o[1] | cue | The right option is the longest: 71 characters against 59 for the next longest. | https://docs.workato.com/en/on-prem.html |
| gdb-ipaas-10 | o[0] | cue | The right option is the longest: 64 characters against 55 for the next longest. | computed from the option lengths in the packet |
| gdb-ipaas-09 | o[2] | cue | The right option is the longest: 65 characters against 58 for the next longest. | computed from the option lengths in the packet |
| gdb-ipaas-flows | blocks[18].table.rows[3][2] | wrong | Pave connects Carta by manual upload of two Carta reports, not by a live sync, and its HRIS page does not state a limit of one. | https://support.pave.com/articles/connect-carta-fYfL4fi0i8.md |
| gdb-ipaas-flows | blocks[18].table.rows[3][3] | wrong | Pave does take manual HR data: ADP has a CSV upload for market data customers, and Data Upload can override HRIS values in a pay cycle. | https://support.pave.com/articles/configure-data-upload-6v8L8apyde.md |
| gdb-ipaas-flows | sources[14].why | wrong | The page lists the fields and the connection methods, and says neither "one cap table" nor "no manual uploads". | https://support.pave.com/articles/hris-integrations-AFbgKlxVH5.md |
| gdb-ipaas-flows | blocks[23].p | unsupported | The comparison table marks anonymous payments, dunning emails and the payment import as included on Enterprise and not available on Core and Professional. | https://www.aldrichsolutions.com/pricing |
| gdb-ipaas-flows | blocks[24].p | wrong | The comparison table marks Punchout Integration as included on Professional and Enterprise, and not available on Core. | https://www.aldrichsolutions.com/pricing |
| gdb-ipaas-flows | sources[19].why | wrong | Same table as the correction in blocks[24]. | https://www.aldrichsolutions.com/pricing |
| gdb-ipaas-flows | sources[5].why | outdated | The source note should match the corrected sentence in blocks[15]. | https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28190 |
| gdb-worktools | sources[37].why | wrong | This page does say Project never changes the dates, but Microsoft's linking and scheduling pages say a new link places the task once. | https://support.microsoft.com/en-us/project/link-tasks-in-a-project |
| gdb-worktools | blocks[36].p | unsupported | Smartsheet's baselines help page lists Pro, Business and Enterprise, while its pricing table marks baselines as not included on Pro. | https://www.smartsheet.com/pricing |
| gdb-ipaas-02 | o[0] | cue | The right option is the longest: 59 characters against 57. | computed from the option lengths in the packet |
| gdb-worktools-02 | o[1] | cue | The right option is the longest: 88 characters against 85. | computed from the option lengths in the packet |
| gdb-worktools-05 | o[2] | cue | The right option is the longest: 73 characters against 69. | computed from the option lengths in the packet |
| gdb-worktools-06 | o[1] | cue | The right option is the longest: 81 characters against 76. | computed from the option lengths in the packet |

### Part 2: Intake and CRM

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-crm-hubspot | blocks[0].p | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. The short answer stays at 75 words. | https://developers.hubspot.com/changelog/introducing-date-based-api-versioning |
| gdb-crm-hubspot | blocks[1].ul[2] | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. | https://community.hubspot.com/t/breaking-change-crm-api-write-validation-enforcement-starting-with-the-2026-09-api-version/155819 |
| gdb-crm-hubspot | blocks[3].ul[0] | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. The new answer has 30 words. | https://developers.hubspot.com/changelog/introducing-date-based-api-versioning |
| gdb-crm-hubspot | blocks[5].trap | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. HubSpot's help page says conditional logic does not apply to edits by workflows. | https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties |
| gdb-crm-hubspot | sources[0].title | outdated | The page now has this title (updated 2026-11-24). Also add two sources to this section: the HubSpot developer changelog on API write validation (https://developers.hubspot.com/changelog/crm-api-write-validation-enforcement) and Set up conditional logic for enumeration properties (https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties). | https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines |
| gdb-crm-05 | o[3] | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. The keyed option needs a cause that is still true: HubSpot says workflows skip the rule. | https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties |
| gdb-crm-05 | e | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. | https://community.hubspot.com/t/breaking-change-crm-api-write-validation-enforcement-starting-with-the-2026-09-api-version/155819 |
| conditional-stage-property | more | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. | https://community.hubspot.com/t/breaking-change-crm-api-write-validation-enforcement-starting-with-the-2026-09-api-version/155819 |
| conditional-stage-property | test | outdated | Since API version 2026-09 (shipped 2026-09-08), HubSpot rejects an API write that misses a conditionally required property; before that the API ignored these rules. | https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties |
| gdb-crm-12 | o[0] | wrong | A record-triggered flow can have a scheduled path that runs a set time before or after a date field on the record, so it can also act 120 days before an end date. As written, this option also works, so the question has two right answers. | https://trailhead.salesforce.com/content/learn/modules/record-triggered-flows/get-started-with-triggered-flows |
| gdb-crm-12 | w[0] | wrong | A record-triggered flow can have a scheduled path that runs a set time before or after a date field on the record, so it can also act 120 days before an end date. | https://trailhead.salesforce.com/content/learn/modules/record-triggered-flows/get-started-with-triggered-flows |
| gdb-crm-12 | e | wrong | A record-triggered flow can have a scheduled path that runs a set time before or after a date field on the record, so it can also act 120 days before an end date. | https://help.salesforce.com/s/articleView?id=005315440&language=en_US&type=1 |
| gdb-crm-renewal | blocks[3].ul[1] | wrong | A record-triggered flow can have a scheduled path that runs a set time before or after a date field on the record, so it can also act 120 days before an end date. The new answer has 30 words. | https://help.salesforce.com/s/articleView?id=005315440&language=en_US&type=1 |
| gdb-crm-09 | q | wrong | HubSpot counts Apple's Mail Privacy Protection as bot activity and filters it out by default, so with default settings more Apple Mail users would not lift HubSpot's open rate. The keyed answer is right only when the filter is off. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-crm-09 | o[3] | cue | The right option is the longest, by 26 percent, and the extra clause explains itself. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-crm-09 | e | wrong | HubSpot counts Apple's Mail Privacy Protection as bot activity and filters it out by default, so with default settings more Apple Mail users would not lift HubSpot's open rate. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-crm-11 | w[1] | wrong | HubSpot filters suspected machine opens by default, and its page says opens can also go missing through privacy screening or unloaded images. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance |
| open-rate | more | wrong | HubSpot counts Apple's Mail Privacy Protection as bot activity and filters it out by default, so with default settings more Apple Mail users would not lift HubSpot's open rate. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-crm-email | blocks[1].ul[0] | wrong | HubSpot's click-through rate is out of people who opened, not out of delivered emails. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance |
| gdb-crm-move | blocks[10].table.rows[1] | arithmetic | The next paragraph says 4 open deals were loaded as Closed Won. Then the new CRM holds 312 - 4 = 308 open deals and 640 + 4 = 644 closed won deals, not 312 and 640. In old and new, ' / ' separates the cells of the row. | computation |
| gdb-crm-move | blocks[10].table.rows[3] | arithmetic | The next paragraph says 4 open deals were loaded as Closed Won. Then the new CRM holds 312 - 4 = 308 open deals and 640 + 4 = 644 closed won deals, not 312 and 640. In old and new, ' / ' separates the cells of the row. | computation |
| gdb-crm-move | blocks[3].ul[2] | arithmetic | If open deals are loaded as closed, only the total count matches; the count of open deals does not. | computation |
| gdb-crm-03 | e | outdated | Salesforce's help article of 2026-06-06, Permissions in Profiles Retirement Cancelled, replaces the 2023 post. | https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1 |
| permission-set | more | outdated | Salesforce's help article of 2026-06-06, Permissions in Profiles Retirement Cancelled, replaces the 2023 post. | https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1 |
| gdb-crm | sources[4].url | outdated | Salesforce's help article of 2026-06-06, Permissions in Profiles Retirement Cancelled, replaces the 2023 post. Change the title to match, and change s in gdb-crm-03 too. | https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1 |
| gdb-crm-16 | o[0] | cue | The right option has 51 characters and the next longest 39 (31 percent longer). | computation |
| gdb-crm-22 | o[3] | cue | The right option has 62 characters and the next longest 41 (51 percent longer). | computation |
| permission-set | local (new field) | rule | The spelling permission set also stands in site/data/interview/aieng-topics-2.js about a RAG answer cache key, where it would open this Salesforce card. The cost: with local set, the card also stays closed in interview/se-topics-2.js unless its topic is added. | site/data/interview/aieng-topics-2.js and site/gloss.js |
| report-type | local (new field) | rule | The spelling report type also stands in site/data/guide/gaps-health-risk.js about PCI DSS reports (ROC or SAQ), where it would open this Salesforce card. The cost: the card also stays closed in interview/revops-topics-1.js unless its topic is added. | site/data/guide/gaps-health-risk.js and site/gloss.js |
| gdb-crm-renewal | blocks[3].ul[2] | rule | The follow-up answer has 37 words and the limit is 30; the pointer already stands under What other subjects add. | computation |
| gdb-crm-move | blocks[3].ul[3] | rule | The follow-up answer has 39 words and the limit is 30; the pointer already stands under What other subjects add. | computation |
| gdb-crm-09 | o[1] | wrong | The question now says bot filtering is off, so this option would contradict it. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance |
| gdb-crm-09 | w[1] | wrong | It explains the new option o[1]. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance |
| gdb-crm-email | blocks[3].ul[0] | wrong | With HubSpot's default filter on, HubSpot leaves Apple's privacy opens out, so the first check is whether the filter is off. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-crm-email | blocks[8].table.rows[1][2] | wrong | The column says what the number misses. HubSpot says opens go unregistered when images do not load, and machine opens are filtered by default. | https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance |
| gdb-crm | sources[8].url | unsupported | The Trailhead unit calls both tools disabled, which contradicts the section. Salesforce's article says active ones continue to run, without support or bug fixes, and names the Migrate to Flow tool. | https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1 |
| gdb-crm | sources[8].title | unsupported | It goes with the new address. | https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1 |
| gdb-crm | sources[8].why | unsupported | The old note contradicts the section, which says old rules still run. | https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1 |
| gdb-crm-02 | s | unsupported | The explanation says old rules still run without fixes; this article says so and the Trailhead unit does not. | https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1 |
| gdb-crm | sources[4].title | outdated | It goes with the new address. | https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1 |
| gdb-crm-03 | s | outdated | The new explanation rests on the 2026 article. | https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1 |
| gdb-crm-renewal | sources[2].title | outdated | The page has a new title. | https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines |
| gdb-crm-hubspot | sources (new entry) | unsupported | The new claims need their source in the section. The value is a JSON object to append to sources. | https://developers.hubspot.com/changelog/crm-api-write-validation-enforcement |
| gdb-crm-hubspot | sources (new entry 2) | unsupported | The new claims need their source in the section. The value is a JSON object to append to sources. | https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties |
| gdb-crm-renewal | blocks[9].ol[1] | wrong | A test for exactly 120 days misses contracts after one failed night, and contracts signed with less time left. A schedule-triggered flow processes every record that matches its criteria that night. | https://trailhead.salesforce.com/content/learn/modules/autolaunched-scheduled-flows/schedule-a-flow |
| gdb-crm-renewal | blocks[3].ul[1] | wrong | Same reason as the step in the deep dive. | https://trailhead.salesforce.com/content/learn/modules/autolaunched-scheduled-flows/schedule-a-flow |
| hubspot-segment | vs | wrong | Trailhead shows how to send a list email from a contact or lead list view. | https://trailhead.salesforce.com/content/learn/modules/constituent-email-management-npsp/send-email-to-small-constituent-groups |
| gdb-intake-03 | o[0] | cue | The right option was the longest, 86 characters against 74. | computation |
| gdb-intake-05 | o[1] | cue | The right option was the longest, 77 characters against 61. | computation |
| gdb-crm-20 | o[2] | cue | The right option was the longest, 52 characters against 41. | computation |
| gdb-intake-02 | o[3] | cue | The right option was the longest, by 2 characters. | computation |

### Part 3: Gong, government CRMs, training and renewals

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-crm-gong | blocks[1].ul[0] | outdated | The cited page was last updated in June 2024; Gong's current page (updated 2026-12-22) matches on phone too, uses the account's website domain, and no longer picks the deal by closest activity. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | blocks[3].ul[0] | outdated | By default Gong now takes the open deals whose owner was on the call, or all of them if no owner was, and an admin can set filters and tie breakers. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | blocks[8].ol[0] | outdated | Gong identifies contacts by email address or phone number, in any connected CRM. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | blocks[8].ol[2] | outdated | The domain step now compares the email domain with the account's website, and the current page has no virtual contacts or leads. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | blocks[8].ol[3] | outdated | The current default uses the deal owner's presence, and can link a call to more than one deal. | https://help.gong.io/docs/configure-deal-association |
| gdb-crm-gong | check[0].a | outdated | Same change as the matching steps: the last step matches the account's website domain, not another contact's email domain. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | sources[2].title | outdated | The cited page was last updated on 2024-06-05 and describes the older matching rules. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | sources[2].url | outdated | Points the source at the page with the current rules. | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-gong | blocks[3].ul[1] | wrong | The calls endpoints filter by a call's start time (fromDateTime, toDateTime); they have no filter for changed calls. | https://help.gong.io/apidocs/retrieve-detailed-call-data-by-various-filters |
| gdb-crm-gong | blocks[14].ul[2] | wrong | The API can filter calls by start time, not by change. | https://help.gong.io/apidocs/retrieve-detailed-call-data-by-various-filters |
| gdb-crm-gong | blocks[1].ul[2] | wrong | Gong counts OAuth integrations against the same company limit, so another vendor's app can use up the quota. | https://help.gong.io/apidocs/gong-api-overview |
| gdb-crm-gong | blocks[1].ul[1] | outdated | The extensive calls endpoint now returns Gong AI's brief, outline and key points, and AI can fill in scorecards, so a builder may not need to summarize transcripts. | https://help.gong.io/apidocs/gong-api-overview |
| gdb-crm-gong | blocks[1].ul[4] | unsupported | Company rules are not enough: Gong tells customers to follow the consent laws of their own and the customer's location, which differ by state. | https://help.gong.io/docs/about-recording-consent |
| gdb-crm-gong | blocks[6].p | outdated | Gong's site and help center now describe the product as Revenue AI. | https://help.gong.io/docs/what-the-gong-api-provides |
| gdb-crm-gong | blocks[2].p | unsupported | The posting puts familiarity with Gong under preferred qualifications, not requirements. | https://boards-api.greenhouse.io/v1/boards/lattice/jobs/8979936002 |
| hard-bounce | ex | unsupported | gmial.com is a registered domain whose server accepted a mail-port connection on 2026-12-23, so a hard bounce is not certain; HubSpot does list unknown user as a hard bounce reason. | https://dns.google/resolve?name=gmial.com&type=A |
| gdb-crm-gov | blocks[3].ul[2] | rule | The answer has 33 words; the limit is 30. The deep dive already links to that subject. | word count computed from the packet |
| mail-privacy-protection | vs | outdated | HubSpot now treats Apple's privacy opens as bot activity and filters them by default, so its filtered open rate should not jump as in the example. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| mail-privacy-protection | ex | outdated | With HubSpot's default bot filtering, these opens are left out of the open rate. | https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics |
| gdb-training | blocks[2].p | unsupported | OVHcloud's group FAQ lists the assessment only if relevant to the role, and the US posting gives no steps. | https://careers.ovhcloud.com/en/faq/ |
| gdb-training | blocks[2].p | wrong | The posting's own data gives datePosted 2026-12-15. | https://solen-software-group.breezy.hr/p/3e0823d67f0b-customer-success-representative |
| gdb-training | blocks[23].p | outdated | Kirkpatrick Partners says it expanded the model in 2026 with the performance environment and made it usable beyond training. | https://www.kirkpatrickpartners.com/the-kirkpatrick-model/ |
| gdb-training | blocks[24].table.rows[0][2] | outdated | Kirkpatrick Partners calls waiting for an end survey a downfall and recommends pulse checks along the way. | https://www.kirkpatrickpartners.com/the-kirkpatrick-model/ |
| gdb-renewals | blocks[2].p | unsupported | The card's 2025 report, for another role, says only who met the candidate and when; what they probe is inferred from the posting. | career-data/interview-prep/lone-wolf-customer-success-manager-mls-associations.md |
| gdb-renewals | blocks[2].p | unsupported | The card reports no questions for this round and marks what it probes as inferred from the posting. | career-data/interview-prep/maven-clinic-client-success-operations-manager.md |
| gdb-renewals | blocks[11].p | unsupported | Both cards mark this as inferred, not reported. | career-data/interview-prep/maven-clinic-client-success-operations-manager.md |
| gdb-renewals | blocks[20].p | unsupported | The posting asks for mutual action plans with customers to drive success; it does not tie them to a signature. | https://boards-api.greenhouse.io/v1/boards/usergems/jobs/5353624004 |
| gdb-renewals | blocks[31].p | wrong | The other two come from a head of partnerships and a head of talent. | https://www.mavenclinic.com/for-employers |
| gdb-renewals | sources[4].why | wrong | Only two of the four testimonials come from benefits leaders. | https://www.mavenclinic.com/for-employers |
| mutual-action-plan | ex | arithmetic | May 2, May 16, May 23 and June 20, 2027 are all Sundays; the new dates are Tuesdays. | computed with Python's datetime |
| gdb-renewals-x2 | options[0].t | cue | The best option has 256 characters and the next longest has 91, so its length gives it away. | character count computed from the packet |
| gdb-renewals-x2 | options[0].why | cue | Keeps the lead advice after the option is shortened. | follows from the change to options[0].t |
| gdb-training | blocks[14].table.rows[0][1] | wrong | Organizers can turn on attendee chat in events of up to 20,000 people, and the default policy allows it. | https://learn.microsoft.com/en-us/microsoftteams/manage-event-chat |
| gdb-training-04 | e | wrong | Organizers can turn on attendee chat in a town hall; the missing breakout rooms are the stronger reason. | https://learn.microsoft.com/en-us/microsoftteams/meetings-events-feature-comparison |
| gdb-training | sources[1].why | wrong | The chat part is contradicted by Microsoft Learn's page on event chat. | https://learn.microsoft.com/en-us/microsoftteams/manage-event-chat |
| gdb-crm-gong | blocks[0].p | outdated | Gong identifies contacts by email address or phone number. | https://help.gong.io/docs/default-crm-entity-association |

### Part 4: Legacy moves, event tracking and attribution

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-events-01 | w[2] | wrong | GA4 removes purchase events that repeat a transaction_id, and Amplitude ignores a repeated insert_id from the same device for 7 days, so tools do not keep every event. | https://support.google.com/analytics/answer/12313109 |
| gdb-events | blocks[27].p | unsupported | The case study gives the case error as something that might happen, in its description of the challenge, not as a defect that Testlio found. | https://www.testlio.com/customers/big-6-media-data-quality-testing |
| gdb-events | blocks[17].p | outdated | Google's page now says the Measurement Protocol is finished and stays in service, and recommends the Data Manager API for server-to-server integrations. | https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference |
| gdb-events | blocks[16].table.rows[0][2] | wrong | Google's own example has app events from offline users arriving the next day, so an offline phone delays events and does not by itself lose them. | https://support.google.com/analytics/answer/11198161 |
| segment-protocols | vs | wrong | Segment says blocking of events with invalid properties works only for cloud-mode and storage destinations, not for device-mode ones. | https://www.twilio.com/docs/segment/protocols/enforce/schema-configuration |
| consent-mode | test | wrong | The rule is Google's EU user consent policy; consent mode v2 is the updated API that added ad_user_data and ad_personalization. | https://support.google.com/tagmanager/answer/13695607 |
| ga4-key-event | vs | outdated | Google now creates the conversion in both products and shows it in the Advertising section of Google Analytics, so it no longer exists only in Google Ads. | https://support.google.com/analytics/answer/9267568 |
| gdb-events | blocks[25].p | unsupported | Amplitude's page ties branches to Premium plans and merge requests to projects set up for team reviews. | https://amplitude.com/docs/data/work-with-branches |
| gdb-events | blocks[22].p | wrong | The limits page allows 300 characters for page_title, 420 for page_referrer and 1,000 for page_location. | https://support.google.com/analytics/answer/9267744 |
| gdb-events | sources[8].title | unsupported | The CI page does not describe the exit code; the Ampli CLI page says the command returns the number of untracked events and fails. Change the address below at the same time. | https://amplitude.com/docs/sdks/ampli/ampli-cli |
| gdb-events | sources[8].url | unsupported | This is the address that goes with the source title change above; it is the page that supports the exit code claim. | https://amplitude.com/docs/sdks/ampli/ampli-cli |
| gdb-events-01 | o[0] | cue | The right option has 90 characters and the next longest has 65, which is 38 percent longer. | computed from the packet |
| gdb-events-05 | o[1] | cue | The right option has 92 characters and the next longest has 62, which is 48 percent longer. | computed from the packet |
| gdb-legacy | blocks[21].p | wrong | The limitations list says the table needs a primary key or a unique index. | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html |
| gdb-attrib | blocks[34].p | arithmetic | The exact sum is 1.63447; dividing by 1.635 gives $36,697 for the last touch, not the $36,709 in the table. | computed with Python: 2**(-d/7) for d = 29, 21, 8 and 0 |
| gdb-attrib | blocks[17].p | wrong | Only the first activity has to come before the opportunity, and the article calls Sourced and Assisted conservative, not Suspected. | https://help.usergems.com/article/usergems-attribution |
| gdb-legacy-03 | o[2] | cue | The right option has 100 characters and the next longest has 86, so its length gives it away. | computed from the packet |
| gdb-events-02 | o[1] | cue | The right option has 94 characters and the next longest has 76, so its length gives it away. | computed from the packet |
| gdb-events-04 | o[3] | cue | The right option has 87 characters and the next longest has 71, so its length gives it away. | computed from the packet |
| gdb-attrib-03 | o[1] | cue | The right option has 99 characters and the next longest has 79, so its length gives it away. | computed from the packet |
| gdb-attrib-05 | o[2] | cue | The right option has 96 characters and the next longest has 78, so its length gives it away. | computed from the packet |
| gdb-attrib-06 | o[1] | cue | The right option has 88 characters and the next longest has 74, so its length gives it away. | computed from the packet |

### Part 5: Snowflake, buying signals and BI tools

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-snowflake | blocks[34].p | wrong | Dune's docs say S3 Export does not carry Dune's curated data; Dune's own data in object storage is read through its Iceberg catalog. | https://dune.com/docs/datashare/datashare-s3 |
| gdb-snowflake | blocks[13].p | wrong | Dune's S3 Export delivers only a customer's own tables, so Dune's data does not arrive that way. | https://dune.com/docs/datashare/datashare-faqs |
| gdb-snowflake | blocks[34].p | wrong | Dune's changelog lists datashare status in the app under November 2026. | https://dune.com/docs/changelog.md |
| gdb-snowflake | sources[37].why | wrong | Dune's changelog lists datashare status in the app under November 2026. | https://dune.com/docs/changelog.md |
| gdb-snowflake-01 | w[3] | wrong | Snowflake calls ANY_REGION the lowest-cost setting, and its price table effective 2026-12-18 lists on-demand AI credits at $2.00 global and $2.20 regional. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/pricing |
| gdb-snowflake | blocks[10].table.rows[0][2] | wrong | AI_FILTER and AI_AGG, both named in this row, became generally available on 2026-01-22. | https://docs.snowflake.com/en/release-notes/2026/other/2026-01-22-ai-agg-ai-summarize-agg-ga |
| gdb-snowflake | blocks[15].table.rows[5][3] | unsupported | Snowflake's release note gives the exact general availability date for AI_EXTRACT, 2025-10-16. | https://docs.snowflake.com/en/release-notes/2025/other/2025-10-16-ai-extract |
| gdb-snowflake | blocks[25].p | outdated | Snowflake added AUTO_SUSPEND on 2026-05-11, with a minimum of 1,800 seconds, to stop serving compute on idle services. | https://docs.snowflake.com/en/sql-reference/sql/create-cortex-search |
| gdb-snowflake | blocks[45].ul[7] | outdated | AUTO_SUSPEND (preview since 2026-05-11) suspends serving on an idle service. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-costs |
| cortex-search | vs | outdated | AUTO_SUSPEND (preview since 2026-05-11) suspends serving on an idle service. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-costs |
| gdb-snowflake | blocks[18].p | outdated | Since 2026-05-13 either the blanket privilege or a per-function privilege lets a role call a function. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-privileges-and-access |
| gdb-snowflake | blocks[5].trap | outdated | Since 2026-09-29 identical AI_COMPLETE text calls in one query can come from a cache and are not billed. | https://docs.snowflake.com/en/release-notes/2026/other/2026-09-29-cortex-response-caching |
| gdb-bitools | blocks[3].ul[4] | outdated | The December 2026 docs say Spotter chooses among search tokens for simple questions, AgentQL for complex ones, and Python for statistics. | https://docs.thoughtspot.com/cloud/26.9.0.cl/agentql |
| gdb-bitools | blocks[20].p | outdated | The December 2026 docs say Spotter chooses among search tokens for simple questions, AgentQL for complex ones, and Python for statistics. | https://www.thoughtspot.com/blog/agentql-sql-shaped-intent |
| spotter | more | outdated | The December 2026 docs describe AgentQL as a separate path for complex questions. | https://www.thoughtspot.com/blog/agentql-sql-shaped-intent |
| gdb-snowflake-x1 | options[2].t | cue | The right option has 214 characters and the next longest has 145, 48 percent more. | computed from the packet |
| gdb-snowflake-01 | o[0] | cue | The right option is the longest one. | computed from the packet |
| gdb-snowflake-02 | o[1] | cue | The right option is the longest one. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/query-cortex-search-service |
| gdb-snowflake-03 | o[2] | cue | The right option is the longest one. | computed from the packet |
| gdb-snowflake-04 | o[1] | cue | The right option is the longest one. | https://docs.snowflake.com/en/collaboration/provider-listings-auto-fulfillment |
| gdb-snowflake-05 | o[1] | cue | The right option is the longest one. | https://docs.snowflake.com/en/sql-reference/functions/current_account |
| gdb-snowflake-06 | o[2] | cue | The right option is the longest one. | computed from the packet |
| gdb-signals-05 | o[1] | cue | The right option is the longest one. | https://martech.org/next-wave-abm-blended-approach-part-1/ |
| gdb-signals-08 | o[1] | cue | The right option is the longest one. | computed from the packet |
| gdb-signals-10 | o[3] | cue | The right option is the longest one. | https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng |
| gdb-snowflake | blocks[46].ul[0] | rule | This follow-up answer has 31 words, and the limit is 30. | https://docs.snowflake.com/en/user-guide/data-sharing-intro |
| gdb-snowflake | blocks[46].ul[1] | rule | This follow-up answer has 34 words, and the limit is 30. | https://docs.snowflake.com/en/user-guide/security-mfa-rollout |
| gdb-signals | blocks[18].ul[0] | rule | This follow-up answer has 38 words, and the limit is 30. | computed from the packet |
| gdb-signals-dev | blocks[15].ul[0] | rule | This follow-up answer has 42 words, and the limit is 30. | computed from the packet |
| gdb-bitools | blocks[28].ul[0] | rule | This follow-up answer has 33 words, and the limit is 30. | https://www.sec.gov/Archives/edgar/data/0000876167/000155278126000497/e26389_ex99-1.htm |
| gdb-snowflake | blocks[15].table.rows[1][3] | outdated | The function page now says only the token window limits the number of labels, and more than 20 may reduce accuracy. The 500 figure comes from a June 2025 release note. | https://docs.snowflake.com/en/sql-reference/functions/ai_classify |
| gdb-snowflake | blocks[42].p | wrong | The table lists AI_CLASSIFY, AI_FILTER and AI_AGG with one rate each; only AI_COMPLETE and the embedding functions are priced by model. | https://www.snowflake.com/legal-files/CreditConsumptionTable.pdf |
| gdb-snowflake | blocks[44].p | wrong | 1,010 million tokens x 1.62 = 1,636.2 AI credits, and x $2.00 = $3,272. The real rate is published, so the example can use it. | https://www.snowflake.com/legal-files/CreditConsumptionTable.pdf |
| gdb-snowflake | blocks[20].p | wrong | Table 6(a) gives one rate each for AI_CLASSIFY (1.62), AI_FILTER (1.62) and AI_AGG (1.85), and a rate per model for AI_COMPLETE. AI features bill in AI credits, not the credits a warehouse uses. | https://www.snowflake.com/legal-files/CreditConsumptionTable.pdf |
| gdb-snowflake | blocks[1].ul[1] | wrong | AI_CLASSIFY, AI_FILTER and AI_AGG have one rate each; AI_COMPLETE is priced by model. | https://www.snowflake.com/legal-files/CreditConsumptionTable.pdf |
| gdb-snowflake | blocks[20].p | unsupported | The view's reference page links AI_FUNCTIONS to Cortex AI Functions and AI_SERVICES to Cortex Analyst, while the cost guide and an April 2026 release note still use AI_SERVICES. | https://docs.snowflake.com/en/sql-reference/account-usage/metering_daily_history |
| gdb-snowflake | blocks[21].p | outdated | The routing setting now changes the price of an AI credit, which the section never says. | https://docs.snowflake.com/en/user-guide/snowflake-cortex/pricing |
| gdb-snowflake | blocks[1].ul[3] | outdated | Restricted caller's rights became generally available for container-runtime apps on 2026-06-01, so owner's rights are the default and not the only choice. | https://docs.snowflake.com/en/release-notes/2026/other/2026-06-01-streamlit-restricted-callers-rights-ga |
| gdb-snowflake | blocks[2].p | wrong | The posting names the four targets, but Dune's docs say S3 Export does not carry Dune's own tables. | https://dune.com/docs/datashare/datashare-s3 |
| gdb-snowflake-06 | q | wrong | A shift in time zone also moves the edges of a 7-day window, so 7-day totals would differ by the rows near those edges. Only the total over all rows stays equal. | computed from the packet |
| gdb-signals | blocks[16].p | wrong | The Stanford Encyclopedia defines the paradox as an association that emerges, disappears or reverses in the subgroups. A smaller gap is a plain mix effect. | https://plato.stanford.edu/entries/paradox-simpson/ |
| gdb-signals | sources[8].why | wrong | The entry speaks of an association that emerges, disappears or reverses, not one that shrinks. | https://plato.stanford.edu/entries/paradox-simpson/ |
| gdb-signals-x1 | model | unsupported | 28% against 20% on 200 accounts each gives z = 1.87, and the 95% interval runs from about -0.3 to 16.3 points. | computed from the packet |
| gdb-bitools-05 | e | outdated | Spotter now uses AgentQL for complex questions, so the statement holds only for simple ones. | https://docs.thoughtspot.com/cloud/26.12.0.cl/agentql |
| gdb-bitools-05 | s | unsupported | The cited overview page does not describe search tokens or SQL; the AgentQL page describes both paths. | https://docs.thoughtspot.com/cloud/26.12.0.cl/agentql |

### Part 6: HR and benefits data, time to event and tree models

| Item | Place | Verdict | Why it changed | Source |
|---|---|---|---|---|
| gdb-tte | blocks[3].ul[4] | wrong | With only these three states, all have launched by 2025, so nothing is left to compare the 2025 group with; the did guide drops the last period in that case, so the 2025 group's effect can't be estimated. | https://bcallaway11.github.io/did/reference/att_gt.html |
| gdb-hrdata-benefits | blocks[22].ul[1] | wrong | HIPAA's transaction rules bind health plans, clearinghouses and providers; HHS says plan sponsors are not covered entities, so an employer is not required to send an 834. | https://www.law.cornell.edu/cfr/text/45/162.925 |
| gdb-hrdata-benefits | blocks[1].ul[0] | wrong | Maven's FAQ tells the employer to take leavers off the file on their last day; Maven does not remove them itself. | https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf |
| gdb-hrdata-benefits | blocks[8].p | wrong | Maven's FAQ tells the employer to take leavers off the file on their last day; Maven does not remove them itself. | https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf |
| gdb-hrdata-benefits | check[0].a | wrong | Maven's FAQ tells the employer to take leavers off the file on their last day; Maven does not remove them itself. | https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf |
| eligibility-file | more | wrong | Maven's FAQ tells the employer to take leavers off the file on their last day; Maven does not remove them itself. | https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf |
| gdb-hrdata-benefits | blocks[12].ol[2] | unsupported | Maven's FAQ says employees and their partners are eligible as standard while the file has one row per employee, so partners counted as enrolled would inflate a rate over employees. | https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf |
| gdb-hrdata | blocks[1].ul[1] | wrong | Oracle's Time to Hire ends on the latest date an application entered the HR Processed state, while only the applicant version ends at the move into the HR phase. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| gdb-hrdata | blocks[14].table.rows[1][2] | wrong | Oracle's Time to Hire ends on the latest date an application entered the HR Processed state, while only the applicant version ends at the move into the HR phase. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| gdb-hrdata | blocks[14].table.rows[1][3] | wrong | Oracle's Time to Hire ends on the latest date an application entered the HR Processed state, while only the applicant version ends at the move into the HR phase. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| gdb-hrdata | check[2].a | wrong | Oracle's Time to Hire ends on the latest date an application entered the HR Processed state, while only the applicant version ends at the move into the HR phase. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| time-to-hire | more | wrong | Oracle's Time to Hire ends on the latest date an application entered the HR Processed state, while only the applicant version ends at the move into the HR phase. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| gdb-hrdata | blocks[14].table.rows[3][2] | wrong | Oracle measures this to the last ETL run date, not to today. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| time-to-fill | vs | wrong | Oracle's plain time to hire starts at the requisition opening, so it does not measure the candidate's wait, and the time-to-hire card says so. | https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html |
| gdb-hrdata-benefits | blocks[17].p | wrong | Only applicable large employers, with 50 or more full-time employees including equivalents, use Form 1095-C. | https://www.irs.gov/pub/irs-drop/n-25-15.pdf |
| gdb-hrdata-benefits | blocks[17].p | wrong | The instructions set the later of the two dates (February 1, 2027 for 2026 forms), not a flat 30 days. | https://www.irs.gov/pub/irs-drop/n-25-15.pdf |
| gdb-hrdata-benefits | blocks[2].p | rule | A capital letter follows a semicolon in the middle of a sentence. | packet data-biz-6.json |
| gdb-tte | blocks[19].p | unsupported | HubSpot defines it only as the time between the two dates, and open deals have a close date too, so nothing on the page limits it to closed deals. | https://knowledge.hubspot.com/properties/hubspots-default-deal-properties |
| gdb-trees | blocks[13].p | outdated | The current DSS 15 page says CatBoost has an early stopping mechanism too. | https://doc.dataiku.com/dss/latest/machine-learning/algorithms/in-memory-python.html |
| gdb-trees | sources[25].why | outdated | The same DSS 15 page describes early stopping for CatBoost. | https://doc.dataiku.com/dss/latest/machine-learning/algorithms/in-memory-python.html |
| gdb-tte-02 | o[2] | cue | The right option has 65 characters and the next longest 45, 44 percent more. | computed: option lengths in data-biz-6.json |
| gdb-tte-03 | o[3] | cue | The right option is the only one with a word in it, 11 characters against 5, so its form gives it away. | computed: option lengths in data-biz-6.json |
| gdb-tte-04 | o[0] | cue | The right option has 82 characters and the next longest 61, 34 percent more. | computed: option lengths in data-biz-6.json |
| gdb-tte-01 | o[1] | cue | The right option is the longest, 71 characters against 64. | computed: option lengths in data-biz-6.json |
| gdb-tte-06 | o[1] | cue | The right option is the longest, 48 characters against 42. | computed: option lengths in data-biz-6.json |
| gdb-trees-01 | o[1] | cue | The right option is the longest, 143 characters against 141. | computed: option lengths in data-biz-6.json |
| gdb-trees-04 | o[3] | cue | The right option is the longest, 138 characters against 125. | computed: option lengths in data-biz-6.json |
| gdb-trees-05 | o[1] | cue | The right option is the longest, 109 characters against 108. | computed: option lengths in data-biz-6.json |
| gdb-trees | blocks[18].p | wrong | XGBoost 3.0.0 was uploaded to PyPI on 2025-03-15, and its GitHub release is dated March 15. | https://pypi.org/pypi/xgboost/3.0.0/json |
| gdb-hrdata-benefits | sources[7].why | wrong | The source note repeats the flat 30 days that the text correction removes. | https://www.irs.gov/instructions/i109495c |
| gdb-hrdata | sources[10].title | unsupported | The cited EEOC page now says only that the 2024 collection is closed; the booklet itself holds both facts. | https://www.seyfarth.com/a/web/5p8SE85PZxuSHPYsL444XG/2024eeo1component1instructionbookletrevised.pdf |
| gdb-hrdata | sources[10].url | unsupported | The cited EEOC page now says only that the 2024 collection is closed; the booklet itself holds both facts. | https://www.seyfarth.com/a/web/5p8SE85PZxuSHPYsL444XG/2024eeo1component1instructionbookletrevised.pdf |
| gdb-hrdata | sources[10].why | unsupported | The cited EEOC page now says only that the 2024 collection is closed; the booklet itself holds both facts. | https://www.seyfarth.com/a/web/5p8SE85PZxuSHPYsL444XG/2024eeo1component1instructionbookletrevised.pdf |

### Also fixed while applying the list

| Item | What changed | Source |
|---|---|---|
| gdb-crm-18 (4 texts and the link) and gdb-crm-19 (2 texts) | Gong's current matching rule; the API pulls calls by start time, not by change | https://help.gong.io/docs/default-crm-entity-association ; https://help.gong.io/apidocs/retrieve-detailed-call-data-by-various-filters |
| gong (term card, 2 texts) | Product name and matching rule | https://help.gong.io/docs/default-crm-entity-association |
| gdb-crm-12 | "within 120 days", as in the section | the section's own logic |
| gdb-crm-hubspot, step 5 | The report catches deals moved by a workflow, an import or an older integration | https://developers.hubspot.com/changelog/crm-api-write-validation-enforcement |
| gdb-events, consent paragraph | Consent mode v2 added two of the four signals | https://support.google.com/tagmanager/answer/13695607 |
| gdb-crm-01 (2 texts) | A page layout requirement does not cover saves through the API, such as Data Loader imports | https://help.salesforce.com/s/articleView?id=000384974&language=en_US&type=1 |
| gdb-ipaas-09 and the trap in gdb-ipaas-flows | The reason "because a termination changes equity" was cut: Carta's page gives no reason | https://support.carta.com/kb/guide/en/how-to-review-hris-updates-to-stakeholder-information-on-carta-2LR96HKOHq/Steps/3724564 |
| gdb-renewals, MLS paragraph | Names the edition read: NAR's 2024 handbook | https://www.nar.realtor/sites/default/files/documents/handbook-on-mls-policy-2024-06-28.pdf |
| gdb-training, gdb-tte (2 texts), gdb-hrdata | Say that the claim comes from candidate reports or search results | the employer cards |
| gdb-legacy-02, 04 and 05, gdb-events-03, gdb-attrib-02 (2 options) and 04 | The right option was the longest | option lengths, computed |
| 7 sources added | Snowflake's rate table and pricing page, ThoughtSpot AgentQL, Pave with Carta, Gong recording consent, 45 CFR 162.925, Smartsheet cross-sheet references | the pages themselves |

### Kept as they were

- gdb-worktools, blocks[34].p: Smartsheet's pages disagree: the help article lists Business and Enterprise, but the pricing table marks dependencies as included on Pro too, so the added plan limit is not supported.
- gdb-events, blocks[35].ul[0]: The text was right: Google compares the number of BigQuery rows with the GA4 event count one to one, and the 'multiple rows' note describes how nested parameters are displayed.
- gdb-attrib, blocks[29].p: The sentence covers both lift types, and Google defines iROAS as value divided by total spend for the user-based one, so 'the cost' is right for both.
- incrementality-test, more: Google's overview divides by total spend and its geography page by incremental cost, so the plain 'cost' is not wrong.
- gdb-attrib-04, e: The areas without ads spent nothing, so cost and incremental cost are the same $60,000 and the text is right.

## Confirmed with one more source

- **Page layout requirements and the API:** Salesforce Help says a page layout requirement does not apply to updates through the API (article of 2026-11-09).
- **Data Import Wizard:** Salesforce's Data Loader guide suggests the wizard for under 50,000 records and fewer than 50 fields.
- **API allowance:** Salesforce's limits guide gives Enterprise Edition 100,000 calls a day plus 1,000 per Salesforce license, so 115,000 for 15 licenses. It also gives the 2,000 record guidance for Bulk API 2.0.
- **TechnoMile Growth CRM:** a customer's press release of 2025-03-25 names it.

## Still not confirmed

- **Candidate reports** at Boomi, Capital One, Hilton, Roo and UserGems: the texts call them candidate reports. The originals were not opened.
- **What the employer cards expect in a round:** these are inferences, and the texts mark them as inferred.
- **HubSpot imports and stage rules:** no HubSpot page says whether an import follows them. The text tells the reader to check imported deals.
- **Snowflake's service type for AI functions:** two of its pages disagree. The text names both and says to check both.
- **Gong and open deals with no close date:** two of its pages disagree. The text does not use the point.
- **Pardot's rename in April 2022:** the text says the date comes from trade press.
- **HubSpot's Days to close for an open deal:** the text says to filter to closed deals first.
- **Smartsheet baselines on Pro:** the help page and the pricing table disagree. The text says so.
- **NAR's 2026 handbook:** its text did not show to an automated reader. The text names the 2024 edition.
- **UserGems's threshold for "Suspected":** two of its pages differ. The text says so.

## Code that was not run

The checkers ran the SQL and Python solutions of the exercises. These pieces need software that is not installed here, so they were only compared with the documentation:

- gdb-worktools and gdb-worktools-01: Jira queries.
- gdb-crm: the Salesforce validation formula.
- gdb-legacy: the COBOL copybook with a variable-length table. Its record lengths were recomputed.
- gdb-events and the tag manager card: the browser's dataLayer line.
- gdb-snowflake: the Snowflake SQL and Streamlit code.
- gdb-trees and the cards for XGBoost, random forest and SHAP values: the Python code that needs xgboost, scikit-learn or shap.

## Changes other files need

- `career-data/interview-prep/dune-solutions-engineer.md`, line 51: Dune's own tables go to Snowflake, BigQuery or Databricks, or are read through an Iceberg catalog. The S3 export holds only a customer's own tables. Source: https://dune.com/docs/datashare/datashare-s3
- The changes listed in `research/50-gaps-data-biz-2026-12-23.md`, "Changes that existing texts need", are still open unless their owners made them.
- The writer's working notes in `research_notes/Missing data and business topics/` keep the older facts. Where they differ, this file and the site are right.

Optional additions, not errors: Bending Spoons completed its purchase of Airtable on 2026-09-04; the Data Import Wizard does not load opportunities; HubSpot association labels need Professional or Enterprise.
