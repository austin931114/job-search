# Attribution and analytics event tracking: working notes (2026-12-23)

Notes for the session gaps-data-biz, by the writer of these two topics. The drafts were handed to the coordinator as part files (`attrib.json` and `events.json`); the coordinator merges them into the site. Both passed the coordinator's checker with "No problems found." on 2026-12-23.

## What was written

### Attribution

- Subject: `attribution` (new, group `biz`, "Attribution: who gets credit for pipeline and revenue"). Quiz topic: `attribution`.
- Section `gdb-attrib`, "Attribution: crediting pipeline and revenue across channels, tools and teams": analyst More important, solutions More important. 18 sources.
- Questions: `gdb-attrib-01` to `gdb-attrib-06`.
- Terms: `attribution-model`, `data-driven-attribution`, `sourced-pipeline`, `campaign-influence`, `incrementality-test`, `conversion-window`, `utm-parameters`.
- Exercise: `gdb-attrib-x1` (sql): credit per channel under first touch, last touch and linear.

### Analytics event tracking

- Subject: `events` (new, group `data`, after `quality`, "Analytics event tracking: the tracking plan and proving each event fires"). Quiz topic: `events`.
- Section `gdb-events`, "Analytics event tracking: tracking plans, the four tools, and proving each event fires": analyst More important, bi-ae More important. 27 sources.
- Questions: `gdb-events-01` to `gdb-events-05`.
- Terms: `tracking-plan`, `tag-manager`, `server-side-tracking`, `debugview`, `segment-protocols`, `evar`, `ga4-key-event`, `anonymous-id`, `consent-mode`.
- Exercise: `gdb-events-x1` (sql): events missing a required property, or sent twice by one user within 1 second.

## Why the tags

- Attribution, analyst More important: Roo, Revenue Operations Analyst (card 2026-12-23). The posting asks that placement revenue be "attributed correctly across the business units that share it" and asks for tests with "the holdout defined before launch". The card expects the hiring manager to probe double counting across the units [inferred from the posting], and the case study and its review follow. RVO Health, Data Analyst (card 2026-12-18) lists attribution as missing; its technical round probably has a metrics case [inferred].
- Attribution, solutions More important: UserGems, Customer Success Manager (card 2026-12-22). The work sample was a presentation (2024) or a mock account review (2026) in candidate reports, and the card expects the follow-up on crediting pipeline that other tools also touched [inferred]. The posting says the product "proves what drove pipeline".
- Events, analyst More important: Testlio, Data Quality Analyst, Measurement Operations (card 2026-12-23). The posting asks to confirm that "events, parameters, and payloads fire as specified" with Charles Proxy, Postman and browser dev tools, and to find "gaps, duplicates, and anomalies" in session data; the card expects this in the hiring manager and stakeholder rounds [inferred]. RVO Health: the posting says "instrument tracking upstream", and the card expects tracking with engineers in the team round [inferred].
- Events, bi-ae More important: Onebrief, Business Intelligence Analyst (card 2026-12-22). The posting asks to "close instrumentation gaps" and wants a track record of catching duplicates and schema drift; the technical step likely covers SQL and data quality [inferred].
- Deep parts tagged Less important: the attribution part on what each tool offers (no posting names GA4 or HubSpot attribution), and the events part on the four tools (Testlio's posting names them, but no round is known to test them in detail).

## Sources read (all on 2026-12-23)

### Attribution

- [Google Analytics Help: Get started with attribution](https://support.google.com/analytics/answer/10596866): GA4's 3 models (data-driven, paid and organic last click, Google paid channels last click). All models give no credit to direct visits unless the whole path was direct. Data-driven uses machine learning on converting and non-converting paths, compares exposed users with similar users in a holdback group, and gives fractional credit. The reports are Attribution models and Attribution paths.
- [Google Analytics Help: Select attribution settings](https://support.google.com/analytics/answer/10597962): first click, linear, time decay and position-based "no longer available as of November 2023". A change of reporting model applies to past and future data. Lookback windows: 30 days for first_visit and first_open (7 possible), 90 days for other key events (30 or 60 possible), and changes apply going forward.
- [Google Ads Help: About attribution models](https://support.google.com/google-ads/answer/6259715): last click and data-driven remain; data-driven is the default for most conversion actions; the model affects bid strategies such as Target CPA and Target ROAS.
- [Google Ads Help: First click, linear, time decay, and position-based attribution models are going away](https://support.google.com/google-ads/answer/13427716): announced 2023-04-06; no new selections from June 2023; actions still on them switched to data-driven from September 2023.
- [Google Ads Help: About conversion windows](https://support.google.com/google-ads/answer/3123169): click-through default 30 days (up to 90), engaged-view default 3 days, view-through default 1 day (1 to 30); changes apply going forward.
- [Google Ads Help: Set up Conversion Lift based on users](https://support.google.com/google-ads/answer/12005564): a holdback of 1% to 50%; reports incremental conversions and iROAS.
- [Google Ads Help: Understand your Conversion Lift based on geography measurement data](https://support.google.com/google-ads/answer/14102986): regions with and without ads, iROAS as incremental conversion value over incremental cost, a confidence interval.
- [HubSpot Knowledge Base: Understand attribution reporting](https://knowledge.hubspot.com/reports/understand-attribution-reporting) (updated 2026-12-04): the models and their percentages (U-shaped 40% first and 40% lead conversion; W-shaped 30/30/30 plus 10%; full path 22.5% times 4 plus 10%; time decay with a 7-day half-life; J-shaped and inverse J); a model menu and a Compare model button in the report builder; deal create and revenue attribution reports need Marketing Hub Enterprise; up to 100,000 interactions per deal.
- [Salesforce: Campaign Influence Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/campaign_influence_implementation_guide.pdf) (Winter '27, updated 2026-07-22): Primary Campaign Source is the default model; custom models with set percentages; first touch, last touch and even distribution for Account Engagement users only; no new influence records after an opportunity closes; Campaign Influence 1.0 works only in Salesforce Classic.
- [UserGems Help Center: UserGems Attribution](https://help.usergems.com/article/usergems-attribution): Sourced, Assisted and Suspected; "conservative by design"; models "will always disagree"; treat attribution as directional.
- [UserGems Help Center: UserGems Dashboard Homepage: Overview](https://help.usergems.com/article/usergems-dashboard-homepage-overview): influenced pipeline and the pipeline-to-spend ratio, with the example of $400,000 on $40,000.
- [UserGems blog: Marketing Attribution: The UserGems way](https://www.usergems.com/blog/usergems-approach-to-marketing-attribution) (updated 2026-12-17): an optional free-text "how did you hear about us" field, UTM tracking, a quarterly review of closed-won touches, and credit shared across teams on purpose. Its cited statistics were not reused.
- [Meta for Developers: Ads Insights API Metric Availability Updates](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/) (2025-10-16): from 2026-01-12 the API stops returning 7d_view and 28d_view; 1-day, 7-day and 28-day click, 1-day engaged view and 1-day view remain.
- [Adobe Analytics: Attribution Components](https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models): 11 models, including participation, U-shaped 40/20/40, J curve, inverse J, time decay with a 7-day default half-life, and algorithmic.
- [Google Analytics Help: URL builders](https://support.google.com/analytics/answer/10917952): utm_source, utm_medium and utm_campaign; values are case sensitive; missing values show as "(not set)".
- [Google Analytics Help: Conversions vs. key events](https://support.google.com/analytics/answer/13965727): a key event is a GA4 event important to the business; a conversion is the Google Ads action built from it.
- [Privacy Sandbox blog: A new path for Privacy Sandbox on the web](https://privacysandbox.google.com/blog/privacy-sandbox-update) (2024-07-22): Google would introduce a choice in Chrome "instead of deprecating third-party cookies".
- [Google Analytics Help: Verify and update consent settings](https://support.google.com/analytics/answer/14275483): the "early March, 2024" date for EEA users in linked advertising products.

### Event tracking

- Segment docs: [Data Collection Best Practices](https://segment.com/docs/protocols/tracking-plan/best-practices/) (Title Case event names, snake_case properties, object and action, no changing values in names, start with a few core events), [Protocols Overview](https://segment.com/docs/protocols/) (align, validate, enforce, resolve; an add-on for the Business tier), [Protocols Tracking Plan](https://segment.com/docs/protocols/tracking-plan/create/) (types, required properties, allowed values, event versioning), [Customize Schema Controls](https://segment.com/docs/protocols/enforce/schema-configuration/) (blocking; blocked events not forwarded are discarded), [Spec Overview](https://segment.com/docs/connections/spec/) (the 6 calls) and [Spec: Identify](https://segment.com/docs/connections/spec/identify/) (a user id or an anonymous id on every identify call; database ids over emails).
- Amplitude docs: [Create a tracking plan](https://amplitude.com/docs/data/create-tracking-plan), [Planning and instrumentation workflow](https://amplitude.com/docs/data/data-planning-workflow) (branches, merge requests, a new version on merge), [Validate in CI](https://amplitude.com/docs/sdks/ampli/validate-in-ci) (`ampli status` exits 0 only when every planned event is tracked) and [Monitor your data with observe](https://amplitude.com/docs/data/validate-events) (Valid, Invalid, Unexpected, Out of Date).
- Google Analytics Help: [Event naming rules](https://support.google.com/analytics/answer/13316687) (case sensitive; letters, numbers and underscores; reserved names), [Event collection limits](https://support.google.com/analytics/answer/9267744) (40-character names, 25 parameters, 100-character values; data over the limits is not logged), [Recommended events](https://support.google.com/analytics/answer/9267735), [Monitor events in DebugView](https://support.google.com/analytics/answer/7201382) and [BigQuery Export](https://support.google.com/analytics/answer/9358801) (1 million events a day for standard properties; streaming is best effort).
- Google for Developers: [Recommended events reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag) (purchase needs transaction_id), [The data layer](https://developers.google.com/tag-platform/tag-manager/datalayer), [Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4) (adds to the tag, does not replace it), [Consent mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode) (4 signals, basic and advanced mode) and the [Admin API changelog](https://developers.google.com/analytics/devguides/config/admin/v1/changelog) (key event resources from 2024-05-06).
- [Google Ads Help: Updates to consent mode for traffic in the EEA](https://support.google.com/google-ads/answer/13695607): consent must be collected from EEA users and passed to Google; names consent mode v2.
- Adobe: [eVar (dimension)](https://experienceleague.adobe.com/en/docs/analytics/components/dimensions/evar) (eVars persist, props do not, up to 250 against 75) and [Upgrade from Adobe Analytics to Customer Journey Analytics](https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/upgrade-to-cja/cja-upgrade-recommendations) (updated 2026-11-23: a new Web SDK setup is the preferred path, props and eVars are a legacy concept, run both for a while; no end date given).
- Testlio: [Analytics Testing Services](https://testlio.com/analytics-testing/) (event, page, video and ad tracking; Charles Proxy, Segment, Adobe, Amplitude; its own parser) and the [Media Data Quality Testing Case Study](https://testlio.com/customers/big-6-media-data-quality-testing/) (undated: 20+ apps, 12 markets, about 12,000 calls a run, about 150 issues a quarter, the Video_Start against video_start case error).

## The coordinator's five checks of 2025 to 2026 changes

1. GA4 renamed conversions to key events, and removed 4 models: the removal in November 2023 is confirmed (GA4 settings page), leaving data-driven and two last click models. The rename date of March 2024 is not confirmed: no Google page I read gives a month. The Admin API changelog dates key event resources to 2024-05-06, so the text says "in 2024".
2. Third-party cookies in Chrome: confirmed. Google dropped the removal plan on 2024-07-22 (Privacy Sandbox blog). The April 2025 step (no separate prompt) and the October 2025 retirement of most Privacy Sandbox APIs are already in the subject `ind-ad`, so the new texts link to it instead of repeating them.
3. Consent mode v2 for EEA traffic since March 2024: confirmed. "Early March, 2024" is on the GA4 consent page, and the Google Ads page names consent mode v2.
4. Meta's view windows: confirmed, with a date. On 2026-01-12 the Ads Insights API stopped returning the 7-day view and 28-day view windows. The post says the change is consistent with Ads Manager behavior, but I did not confirm Ads Manager's own defaults.
5. Adobe Analytics and Customer Journey Analytics: confirmed. Adobe's upgrade guide (updated 2026-11-23) recommends a new Web SDK setup to move to CJA and calls props and eVars a legacy concept. No end date for Adobe Analytics is announced there.

## What I could not confirm, and conflicts

- The month GA4 renamed conversions to key events (see check 1).
- UserGems gives two thresholds for Suspected: 5 or more activities in its attribution article, 10 or more in its dashboard article. The section says so and tells the reader to ask which one the product uses.
- HubSpot's W-shaped text says the last 10% goes to "all interactions between the first and last". The worked example gives it to the touches that are not milestones, which matches the U-shaped wording on the same page.
- HubSpot's page lists "Revenue Hub" subscriptions next to Marketing Hub. I did not check when that hub name started or what it replaced, so the texts do not use it.
- Segment Typewriter and Amplitude's typed Ampli code: their state in December 2026 was not checked, so they are not described.

## The SQL exercises

Both models ran in sqlite3 3.54.0 (macOS) in the scratch folder on exactly the exhibit rows, and their output was pasted into `result` by the build script.

- `gdb-attrib-x1`: 3 deals and 9 touches. Each model's column adds up to $94,000. Touch 8 comes after its deal was created and is left out; without that filter, email takes the deal's last-touch credit. Integer division would cut email's linear credit to 23333 and lose $1 in total.
- `gdb-events-x1`: 10 events and 3 required properties. The model finds the double send (0.55 seconds apart) and two missing methods (one absent, one empty). A test with `IS NULL` alone finds only the absent one. The case error (`account_created`) needs a third check, an anti-join to the plan's full list of events, which the explanation names.

## Study sheets recommended

- bizops, case: More important (Roo's case study and review).
- bizops, tech: More important (Roo's hiring manager on double counting).
- implementation, customer: More important (UserGems's mock account review).
- data-analyst, case: Less important (RVO Health; attribution is missing, no round names it).
- data-analyst, tech: More important (Testlio's hiring manager and stakeholder rounds; RVO Health's team round).
- analytics-eng, tools: More important (Onebrief's instrumentation duty).
- analytics-eng, sql: Less important (the event check exercise suits Onebrief's technical step).

## Card items

- Roo: attribution across business units: partly (marketplace matching and placement fees not covered).
- UserGems: crediting pipeline when several tools touched a deal: partly (the rest of the account review is in `tam-account` and `renewals`).
- RVO Health: marketing analytics, the attribution part: partly (search traffic and the coupon funnel not covered).
- Onebrief: product event tracking: yes (counting usage on cut-off networks not covered).
- RVO Health: product event tracking: yes.
- Testlio: analytics tagging and event validation: partly (the full sequence of video events is only named).
- Testlio: media analytics platforms: partly (Adobe's media analytics and Nielsen not covered).
- Testlio: Charles Proxy setup and connected TV testing: no (pointer only; the steps stay on the card).

## Left out

- Marketing mix models (such as Google Meridian or Meta Robyn): no card names them, and I did not check their current documentation.
- Meta's Ads Manager defaults, and menu paths in GA4, Salesforce and HubSpot: trivia, or not confirmed.
- RVO Health's coupon and claim funnel: a health marketing topic.
- Charles Proxy and connected TV setup: on the Testlio card already, and better learned by doing.
- Adobe's media analytics and Nielsen, Mixpanel and Heap: named by at most one card, docs not read.

## Changes other texts need

- A merge note, not an error: the new term `tracking-plan` matches the words "tracking plan", which the Vultr TPM card (`site/data/card/vultr-technical-program-manager-dc-architecture.js`) uses for a project intake tracker. Mark the term local to its topic, or accept the underline there.
- No existing text was found wrong.
