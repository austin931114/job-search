# BI tools and spreadsheets: what changed from January 2025 to December 2026, and a check of the study site

Written 2026-12-23. Scope: Power BI and Microsoft Fabric, Tableau, Looker and Data Studio, Excel, Google Sheets, and Microsoft 365 Copilot pricing. Part B checks the site files under `site/data/` and research notes 11 and 32. No site or repo file was edited.

How to read the sources: "fetched" means I read the page itself on 2026-12-23. "Snippet" means I saw only a search-result summary of the page, because the site refused automated readers (tableau.com, the powerbi.microsoft.com blog) or the fetch was rate-limited (techcommunity.microsoft.com, the Google Workspace blog). "Secondary" means a news or vendor site, not the maker. The shared web-search budget ran out near the end, so a few items are listed as not confirmed.

## Changes 2025-2026

### Power BI and Microsoft Fabric

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Power BI Pro went from $10 to $14 per user per month, and Premium Per User (PPU) from $20 to $24. First price rise in about 10 years. Customers buying through Microsoft 365 E5 kept their price for now. | Effective 2025-04-01 (announced Nov 2024) | https://community.fabric.microsoft.com/t5/Power-BI-Updates-Blog/Important-update-to-Microsoft-Power-BI-pricing/ba-p/5174341 (official blog copy, snippet); https://theregister.com/2025/04/02/microsoft_power_bi_hikes/ (secondary) | More important |
| Power BI Premium per capacity (P1 to P5) is retiring. Microsoft no longer sells new P SKUs, and each one retires at the end of its current agreement. After it ends: 30 days of normal access, throttled from day 31, all operations rejected from day 91. Mapping is P1 = F64, P2 = F128, up to P5 = F1024. PPU is not affected. | New P SKU sales to new customers ended 2024-07-01; retirement runs through each customer's renewal (FAQ updated 2026-11-23) | https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq (fetched); 2024-07-01 date from https://powerbi.microsoft.com/blog/important-update-coming-to-power-bi-premium-licensing (snippet) | More important |
| On Fabric capacity, free viewers need F64 or larger. On F2 to F32, every viewer still needs a Pro or PPU license. Authors always need Pro or PPU. | Current rule (FAQ updated 2026-11-23) | https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq (fetched) | More important |
| Copilot in Power BI now needs a paid Fabric capacity of F2 or larger, or Premium P1 or larger. It used to need F64. Trial capacity and a Pro or PPU license alone are not enough. | Lowered to F2 in April 2025 (the Fabric blog gives April 30) | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction (fetched, updated 2026-12-16); https://blog.fabric.microsoft.com/en-us/blog/copilot-and-ai-capabilities-now-accessible-to-all-paid-skus-in-microsoft-fabric (snippet) | More important |
| Standalone Copilot (full-screen, from the left menu) arrived in preview, was switched on by default for tenants with Copilot from 2025-09-05, and is now retiring by the end of January 2027, together with app-scoped Copilot. Copilot inside a report stays and is generally available. | Preview May 2025; default on 2025-09-05; retirement announced Nov 2026 | https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new (fetched, Nov 2026); https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive (fetched) | More important |
| The "Prepped for AI" model setting was renamed "Approved for Copilot". Copilot prompts can now be 10,000 characters (was 500). The Fabric Copilot capacity setting is on by default from 2026-02-08. | Jan 2026; Feb 2026 | https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive (fetched) | Less important |
| Copilot answers the exact same prompt on an unchanged model from a cache for 24 hours. Clear chat does not reset this. | On the page as of 2026-12-16; start date not found | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction (fetched) | Less important |
| Q&A (the older natural-language feature) is deprecated. The December 2025 blog and Message Center post MC1218421 (2026-01-16) said it would go at the end of December 2026. Microsoft's Q&A page now says February 2027. New Q&A visuals cannot be created after retirement, and existing ones stop working. | Announced Dec 2025; page changed to Feb 2027 by 2026-09-10 | https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro (fetched); https://mc.merill.net/message/MC1218421 (Message Center copy, fetched) | More important |
| Direct Lake now has two kinds. Direct Lake on OneLake (generally available in March 2026) can read several Fabric sources and does not fall back to DirectQuery. Direct Lake on SQL reads one source and falls back to DirectQuery for SQL views or SQL-based security. Both need Fabric capacity (F SKUs, or P SKUs while they last). Live editing of Direct Lake models in Desktop became generally available in September 2025. | GA of Direct Lake on OneLake: March 2026 | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (fetched, updated 2026-12-17); archive above | More important for Fabric roles |
| PBIR, the new text-based report format, is becoming the default. The service started a phased default-on rollout in January 2026. Desktop was due to switch in the March 2026 release, but in June 2026 Microsoft said Desktop timing comes after "rollout stability checks". General availability was planned for Q3 2026. I found no GA announcement through the November 2026 update. When PBIR reaches GA it becomes the only supported report format. PBIX files keep opening. | Jan 2026 (service); Desktop not announced as of Nov 2026 | https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive (fetched, Jan and June 2026 entries); https://powerbi.microsoft.com/en-us/blog/pbir-will-become-the-default-power-bi-report-format-get-ready-for-the-transition/ (snippet) | Less important (More for BI developers) |
| Power BI Projects (PBIP) became generally available. TMDL view in Desktop became generally available in September 2025, and TMDL view on the web arrived in 2026. | PBIP GA Sep 2026; TMDL view GA Sep 2025 | Archive above (fetched) | Less important (More for BI developers) |
| DAX user-defined functions: preview in September 2025, up to 256 parameters from March 2026, generally available in June 2026. | Sep 2025 preview; Jun 2026 GA | Archive above (fetched) | Less important (More for Power BI developers) |
| Visual calculations (calculations written on the visual itself) and custom totals became generally available. | May 2026 | Archive above (fetched) | Less important |
| Desktop defaults changed: new card visual GA (Nov 2025) and its default callouts went from 5 to 10 (Feb 2026); button slicer GA (Oct 2025); modern visual defaults GA, with new reports starting on the Fluent 2 theme (Aug 2026); date slicers default to a date picker (Nov 2026). | Nov 2025 to Nov 2026 | Archive above; what's new page (fetched) | Less important |
| Power BI datamarts were retired. Microsoft's upgrade guide says cleanup from workspaces started 2025-10-01; the blog said they would not be accessible from the first week of November 2025. The path is a Fabric warehouse. | Oct to Nov 2025 (sources differ) | https://learn.microsoft.com/fabric/data-warehouse/datamart-upgrade-to-warehouse (snippet) | Less important |
| Fabric warehouses, lakehouses and similar items stopped creating "default semantic models" for new items from 2025-09-05, and existing ones were turned into ordinary semantic models by 2025-11-30. | Sep to Nov 2025 | https://learn.microsoft.com/en-us/fabric/data-warehouse/semantic-models (snippet); https://blog.fabric.microsoft.com/en-us/blog/sunsetting-default-semantic-models-microsoft-fabric/ (snippet) | Less important |
| Semantic views (preview): define tables, relationships and shared metrics once; publishing creates a read-only Direct Lake on OneLake model. | Nov 2026 | https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new (fetched) | Less important |
| SQL Server 2025 has no new SSRS. On-premises reporting is consolidated under Power BI Report Server. | Announced July 2025 | https://learn.microsoft.com/en-us/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports (fetched, updated 2026-12-11) | Less important |
| Other retirements: the legacy "import Excel or CSV" models in the Power BI service stopped refreshing 2026-07-31 and loading 2026-08-31; scorecard hierarchies removed 2026-04-15; R and Python visuals stopped showing in "embed for your customers" and Publish to web in May 2026; 32-bit Desktop deprecated Aug 2025; Desktop needs a CPU with AVX since March 2025. | 2025 to 2026 | Archive above (fetched) | Less important |
| PL-300 (Power BI Data Analyst) has a skills list dated 2026-04-20. The weights did not change: prepare 25 to 30%, model 25 to 30%, visualize and analyze 25 to 30%, manage and secure 15 to 20%. Passing is 700. The list now includes Copilot tasks (narrative visual, new report page, summarize the model), "Choose between DirectLake, DirectQuery, and Import", visual calculations and calculation groups. Q&A is not on it. The certification name is unchanged. | 2026-04-20 | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300 (fetched, updated 2026-11-30) | More important |
| DP-600 (Fabric Analytics Engineer Associate) has a skills list dated 2026-10-19: maintain 25 to 30%, prepare data 45 to 50%, semantic models 25 to 30%. It includes PBIP, deployment pipelines, and choosing between Direct Lake on OneLake and Direct Lake on SQL. DP-700 (Fabric Data Engineer Associate) also updated on 2026-10-19, with three areas at 30 to 35% each. Both pass at 700 and renew yearly with a free online test. | 2026-10-19 | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600 and https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700 (both fetched) | Less important (More if the posting names Fabric) |

### Tableau

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Tableau Next, an agent-based analytics product built on the Salesforce platform, became generally available, sold with the Tableau+ SKU. Its parts: Tableau Semantics (semantic layer, GA), Concierge (questions in plain language) and Data Pro (AI data prep), planned GA June 2025, and Inspector (watches data for changes), planned later in 2025. | 2025-04-15 | https://www.salesforce.com/news/press-releases/2025/04/15/tableau-next-announcement/ (fetched) | Less important (More at Salesforce shops) |
| Tableau Agent is the name of the built-in AI assistant in Tableau Cloud, Server, Next and Public. The TC25 keynote said Tableau Agent in Tableau Public would reach GA in Q4 2025. | May 2025 | https://www.tableau.com/blog/top-10-announcements-keynote-tc25 (snippet) | Less important |
| Tableau Studio (release 2026.3) is the Tableau Desktop experience rebuilt around Tableau Agent: a new start page, Studio Skills, vibe-coded extensions and a Canvas Mode. It needs Desktop 2026.3.1 or later, a Tableau+, Cloud+ or Server+ license and Creator rights. Tableau calls it "the new Tableau Desktop", but classic Desktop has not been retired. | Rolling out from 2026-11-17 | https://help.tableau.com/current/pro/desktop/en-us/tableau-studio.htm (fetched); https://www.tableau.com/2026-3-november-features (snippet) | Less important |
| List prices per user per month, billed yearly: Standard edition Creator $75, Explorer $42, Viewer $15; Enterprise edition Creator $115, Explorer $70, Viewer $35; Tableau+ by quote only. A capacity-based "Viewer blocks" option for Tableau Cloud was announced. | Prices current Dec 2026; Viewer blocks announced 2026-09-30 | https://www.tableau.com/pricing/cloud and https://www.tableau.com/blog/tableau-agentic-analytics-pricing-updates (snippets only) | Less important |
| Tableau certifications moved into Salesforce certification. Desktop Specialist maps to "Salesforce Certified Tableau Desktop Foundations" and Certified Data Analyst to "Salesforce Certified Tableau Data Analyst". Exams moved to percentage scoring. | 2025-07-21 | https://tableau.com/tableau-certification-faq (snippet) | Less important |
| Tableau help pages now redirect: help.tableau.com links return a 302 to docs.salesforce.com/tableau/... They still work. | Observed 2026-12-23 | https://docs.salesforce.com/tableau/current/en-us/online/dm_vconn_overview.md (fetched after the redirect) | Less important |

### Looker and Data Studio

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Looker Studio is called Data Studio again. Looker Studio Pro is now Data Studio Pro. The free product continues, existing reports moved over with no action, and Google positions Looker as the governed enterprise BI platform and Data Studio as personal and ad hoc reporting. | 2026-04-10 | https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio (fetched) | More important (postings and resumes still say Looker Studio) |
| Conversational Analytics in Looker (ask questions in plain language, grounded in the LookML semantic layer, up to five Explores at once) became generally available. Release notes tie it to Looker 25.18 or later with the Gemini in Looker setting on. Its API became GA in June 2026, and data agents on dashboards became GA on 2026-10-08. | Blog 2025-11-13 | https://cloud.google.com/blog/products/business-intelligence/looker-conversational-analytics-now-ga (fetched); https://docs.cloud.google.com/looker/docs/release-notes (fetched, partial); https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/release-notes (snippet) | Less important (More for Looker roles) |
| Late-2026 Looker items: the Looker-managed MCP server is GA (2026-10-26); the Looker extension for VS Code is GA (2026-09-10); the legacy Spectacles-based continuous integration service ended 2026-11-30; Gemini use above an instance's token allocation is billed from 2027-02-01; seeing generated SQL needs the `see_sql` permission (2026-12-14); versions before 26.24 are unsupported except 26.18 ESR (2026-12-16). | Sep to Dec 2026 | https://docs.cloud.google.com/looker/docs/release-notes (fetched) | Less important |
| Naming: release notes still use "Looker (Google Cloud core)" (hosted by Google) and "Looker (original)". I found no rename. Docs now live on docs.cloud.google.com. | Current | https://docs.cloud.google.com/looker/docs/release-notes (fetched) | Less important |

### Excel

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Agent Mode in Excel (Copilot builds and edits a workbook in steps) became GA in Excel for the web, then on Windows, then Mac, for Microsoft 365 Copilot license holders and Microsoft 365 Personal, Family and Premium subscribers. EU availability and local (not cloud) files followed in February 2026. | Web 2025-12-09; Windows Jan 2026 | https://techcommunity.microsoft.com/blog/excelblog/agent-mode-in-excel-is-now-generally-available-on-excel-for-web/4476092 and https://techcommunity.microsoft.com/blog/excelblog/whats-new-in-excel-january-2026/4474246 (snippets; fetch rate-limited) | More important |
| The COPILOT() worksheet function was only ever a preview (Beta from August 2025, Frontier and Insider programs) and was removed. Microsoft now points to the Copilot pane. | Removed 2026-09-14 | https://support.microsoft.com/en-us/excel/copilot-function (fetched) | More important (do not say you use it) |
| Python in Excel: GA for Enterprise and Business users on Windows, Excel for the web (March 2025) and Mac (May 2025, version 16.96). Family, Personal and Education users have it only in preview. Not available on iPad, iPhone or Android. Standard compute is included; more premium compute needs a paid add-on. | Web Mar 2025; Mac May 2025 | https://support.microsoft.com/en-us/excel/python/python-in-excel-availability (fetched) | More important |
| PivotTable Auto Refresh (a PivotTable updates itself when data in the same workbook changes) is still only for Microsoft 365 Insiders. It reached the Beta Channel in July 2025. | Beta Jul 2025; still Insider-only on 2026-12-23 | https://support.microsoft.com/en-us/excel/refresh-pivottable-data (fetched); https://techcommunity.microsoft.com/blog/microsoft365insiderblog/keep-data-updated-with-pivottable-auto-refresh-in-excel/4436409 (snippet) | More important |
| GROUPBY and PIVOTBY (a formula version of a PivotTable) and PERCENTOF reached the Microsoft 365 Current Channel. | 2024-09-25 (just before the window, still new to most interviewers) | https://techcommunity.microsoft.com/blog/excelblog/new-aggregation-functions-groupby-and-pivotby/3965765 (snippet) | More important |
| REGEXTEST, REGEXEXTRACT and REGEXREPLACE (pattern matching, PCRE2 style) are in Microsoft 365 on Windows, Mac and the web. TRIMRANGE and trim references (`A:.A`, which drops empty rows at the end of a range) are Microsoft 365 only. TRANSLATE and DETECTLANGUAGE are online-service functions. Exact GA dates not confirmed. | 2024 to 2025 rollouts | https://support.microsoft.com/en-us/excel/functions/trimrange-function (fetched); https://support.microsoft.com/en-us/excel/regexreplace-function (snippet); https://support.microsoft.com/en-US/excel/functions/detectlanguage-function (snippet) | Less important |
| XLOOKUP is in Microsoft 365, Excel for the web, Excel 2021 and 2024, and the mobile apps, but "is not available in Excel 2016 and Excel 2019". Default match is exact; search starts at the first item. | Unchanged | https://support.microsoft.com/en-us/excel/functions/xlookup-function (fetched) | More important |
| Excel 2024 (one-time purchase, and LTSC 2024) adds dynamic arrays in charts, 14 text and array functions, IMAGE, LAMBDA and blocking internet XLL add-ins. Its list does not include GROUPBY, PIVOTBY, REGEX functions, TRIMRANGE, checkboxes, Python or Copilot, which stay in Microsoft 365. Note: some function pages list "Excel 2021" and "Excel 2024" under Applies To even where that is wrong, so trust the What's new page. | Office 2024 released in late 2024 | https://support.microsoft.com/en-us/excel/what-s-new-in-excel-2024-for-windows-and-mac (fetched); https://support.microsoft.com/en-US/excel/functions/pivotby-function (fetched) | Less important |
| VBA still runs in desktop Excel. VBScript, a separate Windows component, is deprecated and will become an optional feature before removal, so old macros that call VBScript objects need checking. | VBScript deprecation announced Oct 2023, still pending Dec 2026 | https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features (fetched, updated 2026-12-14) | Less important |

### Google Sheets and Microsoft 365 Copilot pricing

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Google Sheets gained an AI function: type `=AI("your instruction")` in a cell, optionally pointing at a range, and Gemini fills it. `=Gemini()` also works. It cannot see the whole spreadsheet or other Drive files, and it has usage limits. Rollout to Business and Enterprise Standard and Plus began 2025-07-22; more languages were added in September 2025. | Announced Jun 2025 | https://workspaceupdates.googleblog.com/2025/06/generate-data-with-gemini-in-google-sheets.html and https://support.google.com/docs/answer/15877199 (snippets; fetch rate-limited) | Less important |
| Copilot became part of Microsoft 365 Personal and Family, with the US price up $3 a month. Existing subscribers can switch to "Classic" plans without Copilot. | 2025-01-16 | https://www.microsoft.com/en-us/microsoft-365/blog/2025/01/16/copilot-is-now-included-in-microsoft-365-personal-and-family/ (fetched) | Less important |
| Microsoft 365 business and enterprise list prices rose on 2026-07-01 (announced 2025-12-04). Reported figures: Business Basic $6 to $7, Business Standard $12.50 to $14, Business Premium unchanged. Security Copilot is rolling out to all Microsoft 365 E5 customers. Microsoft 365 Copilot Business is $21 per user per month. | Effective 2026-07-01 | https://www.microsoft.com/en-us/microsoft-365/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update/ (fetched, prices are in an image); dollar figures from https://www.thurrott.com/cloud/microsoft-365/330407/microsoft-365-commercial-is-getting-more-expensive-in-2026 (secondary snippet) and https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/act-now-lock-in-current-pricing-on-microsoft-365-copilot/ba-p/4502628 (snippet) | Less important |

### Not confirmed (gaps)

- Whether Power BI Pro and PPU prices changed again with the 2026-07-01 Microsoft 365 increase. I found no source saying so, but I could not check the price page (it refuses automated readers).
- Whether PBIR reached general availability after the November 2026 update, or when Desktop switches to PBIR by default.
- Tableau Pulse changes in 2025 and 2026, and a primary source for when "Einstein Copilot for Tableau" was renamed Tableau Agent.
- Exact GA dates for the REGEX functions, TRIMRANGE, TRANSLATE and DETECTLANGUAGE, and checkbox cells. Excel monthly changes in 2026 beyond Agent Mode and the COPILOT removal.
- The Microsoft 365 Copilot enterprise price ($30 per user per month since 2023) was not re-checked, and neither were the launch details of Microsoft 365 Premium.
- Gemini in the Sheets side panel, and DP-203 or other retired data exams.

## Site fixes needed

Corrections (the site text is now outdated or incomplete in a way that could cost an answer):

| File | Line and item id | Old text | New text | Source URL | Date of change |
|---|---|---|---|---|---|
| site/data/interview/bi-topics-4.js | Line 190, topic `ai`, deep bullet "Same question, new answer" | "So ask each test question more than once." | "Copilot also answers the exact same prompt from a cache for 24 hours if the model has not changed, and Clear chat does not reset that. So test each question in two or three different wordings, and again after the model refreshes." | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction | On the page as of 2026-12-16 (start date not found) |
| site/data/t/bi.js | Line 385, card `direct-lake`, field `test` | "Know the word if the posting names Fabric. Otherwise you can skip it." | "Know the word for any Power BI role. The PL-300 skills list dated April 20, 2026 asks you to choose between Direct Lake, DirectQuery and Import." | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300 | 2026-04-20 |
| site/data/interview/bi-topics-3.js | Line 82, topic `powerbi` | "8 scheduled refreshes a day on shared capacity and 48 on Premium or Fabric." | "8 scheduled refreshes a day on shared capacity (Pro), and 48 on Premium Per User, Premium or Fabric capacity." | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data | No change in the rule; the site left out PPU (page updated 2026-10-01) |
| site/data/interview/bi-patterns.js | Line 370, item `q-powerbi-4` | "if the model sits on Premium or Fabric capacity, which allows up to 48 scheduled refreshes a day" | "if the model sits on Premium Per User, Premium or Fabric capacity, which allows up to 48 scheduled refreshes a day" | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data | Same as above |
| site/data/interview/bi-topics-3.js | Line 43, topic `powerbi`, storage-mode table, DirectQuery row | "A query can return at most 1 million rows" | "A query can return at most 1 million rows, though Premium and Fabric capacities can raise that limit" | https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about | No change; the page notes the higher limit (updated 2026-12-02) |

Optional additions (the site is right, but a 2025 or 2026 change is worth one line):

- site/data/interview/bi-topics-3.js line 173, topic `service` ("If the posting names Fabric, learn three words"): add "The PL-300 skills list dated April 20, 2026 includes Direct Lake too." Source: PL-300 study guide above.
- site/data/interview/bi-topics-3.js line 171, topic `service` ("Projects in Git"): add "PBIP has been generally available since September 2026. The model is saved as TMDL files and the report in the PBIR format, which Microsoft is making the default (the service rollout resumed in June 2026; the Desktop date was not announced as of December 2026)." Source: https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive
- site/data/interview/bi-topics-4.js line 192, topic `ai`: add "Approved for Copilot was called Prepped for AI until January 2026. Standalone Copilot and app Copilot retire by the end of January 2027; Copilot inside a report stays." Sources: archive above and https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new
- site/data/t/metrics.js line 49, card `semantic-layer`, and site/data/interview/bi-topics-1.js line 391, topic `semantic`: the list of semantic layers could add "Tableau has Tableau Semantics (2025), and Power BI added semantic views in preview in November 2026." Sources: Tableau Next press release and the Power BI what's new page above.
- Looker topic (site/data/interview/bi-topics-3.js line 225, topic `looker`, and the Looker cards in site/data/t/looker.js): add one Less important line: "Looker Studio was renamed Data Studio on April 10, 2026. It is a separate free tool, not Looker." Source: https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio
- Excel material (site/data/q/excel.js, site/data/t/excel.js, site/data/guide/analyst.js `ana-excel`): nothing covers GROUPBY and PIVOTBY, Python in Excel, or Copilot Agent Mode. A Less important item would help, with the version warning that these are Microsoft 365 only and not in Excel 2021 or 2024. Do not teach the COPILOT() function: it was removed on 2026-09-14.
- Links to help.tableau.com (for example in site/data/interview/bi-sources.js lines 220 to 227) now redirect to docs.salesforce.com/tableau. They still work, so this is only worth a note for the next link check.

## Add an as-of date

These claims are correct on 2026-12-23 but cover prices, limits, editions or dates that move. Suggested wording: "(as of December 2026)".

- site/data/interview/bi-topics-3.js line 81, topic `powerbi`: shared capacity holds models up to 1 GB, about 10 times compression (page updated 2026-12-16).
- site/data/interview/bi-topics-3.js line 82, topic `powerbi`: 8 and 48 refreshes a day, 2-hour and 5-hour limits (page updated 2026-10-01).
- site/data/interview/bi-patterns.js line 370, item `q-powerbi-4`: the same refresh counts.
- site/data/interview/bi-topics-3.js line 43, topic `powerbi`: DirectQuery 1 million rows and the 4-minute query timeout (page updated 2026-12-02).
- site/data/interview/bi-topics-3.js line 45, topic `powerbi`; site/data/t/bi.js line 384, card `direct-lake`; site/data/q/bi.js line 524, item `ae-bi-07`: "needs Fabric capacity". Correct; P SKUs also count until each one retires.
- site/data/interview/bi-topics-3.js line 80, topic `powerbi`: "Microsoft now recommends the newer calendar-based kind". Correct, but Microsoft still labels calendar-based time intelligence a preview (page updated 2026-12-16). Add "(still in preview in December 2026)".
- site/data/interview/bi-topics-3.js line 86, topic `powerbi`: PL-300 weights. Already dated "since April 20, 2026"; add "checked December 2026".
- site/data/interview/bi-topics-3.js line 168, topic `service`: four failed refreshes switch the schedule off. The quiz copy in site/data/q/bi.js line 587 (`ae-bi-09`) is already dated; this one is not. I did not re-read that page.
- site/data/interview/bi-topics-3.js line 174, topic `service`: SQL Server 2025 puts on-premises reporting under Power BI Report Server (page updated 2026-12-11).
- site/data/interview/bi-topics-3.js line 175, topic `service`: vendor test lengths (10 minutes; 40 questions in 50 minutes). Vendor pages change without notice. Not re-checked.
- site/data/interview/bi-topics-3.js line 333, topic `dashboard`: Power BI's usage report covers the last 30 days. Correct (page updated 2026-11-20). The quiz copy in site/data/q/dashboards.js line 262 (`ae-dash-08`) is already dated.
- site/data/interview/bi-topics-4.js line 192, topic `ai`: Q&A goes away in February 2027. Correct per the Q&A page updated 2026-09-10; add that date, because Microsoft has moved it once.
- site/data/t/bi.js line 199, card `rls`, and site/data/guide/analyst.js line 74, section `ana-bi`: Tableau data policies "need Data Management". Correct; add "(Data Management comes with the Enterprise edition and with Tableau+, Cloud+ and Server+, as of December 2026)". Edition list from the Tableau "About Data Management" help page (snippet): https://help.tableau.com/current/online/en-us/dm_overview.htm
- Already dated, no action: site/data/q/excel.js line 454 (`ana-ex-04`), site/data/t/analysis.js lines 105 and 132 (`pivot`), site/data/guide/analyst.js line 56 (`ana-excel`, two places): PivotTable Auto Refresh is Insider-only. I confirmed this on the Microsoft support page on 2026-12-23.

## What changed in 2025 and 2026, by subject

### Power BI (site topics `powerbi`, `service`, `dashboard`, terms in t/bi.js)

- More important: Pro now costs $14 and PPU $24 per user per month (since April 1, 2025). Free viewing needs F64 or larger; on smaller F capacities every viewer needs Pro or PPU.
- More important: Premium per capacity (P1 to P5) is being retired; companies move to Fabric F SKUs at renewal (P1 = F64). PPU stays.
- More important: Copilot needs a paid capacity of F2 or more (it needed F64 before April 2025). Copilot inside reports is GA; the standalone and app Copilot retire by the end of January 2027. Q&A is being retired (February 2027 per Microsoft's page), with Copilot as the replacement.
- More important: the PL-300 exam (skills dated April 20, 2026) now tests Copilot tasks, visual calculations, calculation groups and choosing between Direct Lake, DirectQuery and Import. The weights did not change.
- Less important: developer-side changes: PBIP is GA (September 2026), TMDL view is GA (September 2025), DAX user-defined functions are GA (June 2026), visual calculations are GA (May 2026), and PBIR is becoming the default report format.
- Less important: datamarts were retired in late 2025, and new reports start on modern visual defaults (Fluent 2 theme, new card visual, date picker slicers).

### Microsoft Fabric (site term `microsoft-fabric`, Direct Lake items)

- More important: Direct Lake now comes in two kinds. Direct Lake on OneLake (GA March 2026) reads several Fabric sources and does not fall back to DirectQuery; Direct Lake on SQL falls back to DirectQuery for views and SQL security. Both need Fabric capacity.
- Less important: default semantic models on warehouses and lakehouses ended in late 2025; you now create the semantic model yourself.
- Less important: semantic views (preview, November 2026) let you define metrics once and publish a read-only Direct Lake model.
- Less important: DP-600 and DP-700 both got new skills lists on October 19, 2026; DP-600 weights prepare data at 45 to 50%.

### Tableau (site topic `tableau`, terms in t/bi.js)

- Less important: Tableau Next (GA April 2025, sold with Tableau+) is a separate agent-based product on the Salesforce platform, with its own semantic layer, Tableau Semantics.
- Less important: Tableau Agent is the name of the AI assistant across Tableau products. Tableau Studio (rolling out from November 17, 2026) rebuilds Desktop around it for Tableau+, Cloud+ and Server+ customers; classic Desktop continues.
- Less important: list prices are $75 (Standard) and $115 (Enterprise) per Creator per month; Tableau+ is quote only; capacity-based Viewer blocks were announced in September 2026 (prices from a snippet of Tableau's page).
- Less important: certifications moved to Salesforce in July 2025; the entry exam is now "Salesforce Certified Tableau Desktop Foundations".
- Nothing changed in the core behavior the site teaches (order of operations, FIXED, relationships, extracts, user filters).

### Looker (site topic `looker`, terms in t/looker.js)

- More important: Looker Studio is Data Studio again (April 10, 2026), and Looker Studio Pro is Data Studio Pro. It is a separate free reporting tool, not Looker.
- Less important: Conversational Analytics (questions in plain language, grounded in LookML) has been GA since late 2025, and data agents on dashboards since October 2026.
- Less important: a Looker-managed MCP server (GA October 2026) lets AI tools query Looker through the semantic layer; Gemini use above the included allocation is billed from February 1, 2027.
- LookML itself (views, Explores, dimensions, measures, derived tables) did not change in ways that affect the site's items.

### Excel (site topics in q/excel.js, t/excel.js, t/analysis.js, guide sections `ana-excel` and the capacity guide)

- More important: XLOOKUP and dynamic arrays are in Microsoft 365, Excel 2021 and Excel 2024, but not Excel 2016 or 2019. Say which version you used.
- More important: PivotTable Auto Refresh is still Insider-only, so in most offices a PivotTable still needs Refresh (the site already says this, dated).
- More important: Copilot in Excel is GA, and Agent Mode became GA in December 2025 (web) and January 2026 (Windows). The COPILOT() cell function was a preview and was removed on September 14, 2026.
- More important: Python in Excel is GA for business and enterprise users on Windows, the web and Mac; home plans have it only in preview; there is no iPad or phone support.
- Less important: GROUPBY, PIVOTBY and PERCENTOF (late 2024), the REGEX functions, and TRIMRANGE are Microsoft 365 only. Excel 2024 adds IMAGE, LAMBDA and 14 text and array functions, but none of those Microsoft 365-only ones.
- Less important: VBA still works; VBScript is deprecated in Windows, so check old macros that call it.

### Google Sheets and AI tools at work

- Less important: Google Sheets has an `=AI()` function (rolled out from July 2025 to Business and Enterprise Standard and Plus).
- Less important: Copilot is included in Microsoft 365 Personal and Family since January 2025 (US price up $3 a month); business Microsoft 365 prices rose on July 1, 2026, and Copilot Business costs $21 per user per month.

## Counts

- Site claims checked against a current source this session: 26 claim groups across about 40 lines. Power BI 18 (refresh counts and time limits, 1 GB and compression, DirectQuery rows and timeout, Direct Lake in five places, date tables, PL-300, SSRS, PBIP, Copilot repeatability, Approved for Copilot, Q&A date, usage metrics in two places, the license distractor in `ae-bi-07` and nearby), Tableau 2 (Data Management, help links), Looker 1 (LookML items against release notes), Excel 4 (PivotTable Auto Refresh in five places, XLOOKUP defaults and versions, UNIQUE spill, INDEX and MATCH), semantic layer list 1.
- Fixes needed: 5. Two corrections (Copilot cache in `ai` line 190; Direct Lake study advice in `direct-lake` line 385) and three small clarifications (PPU refresh count in two places; DirectQuery row limit).
- Optional additions: 7.
- Correct claims that should get an as-of date: 16 lines in 13 bullets (line 86 is already partly dated). Seven other places already carry a date and need nothing: the five PivotTable Auto Refresh lines, site/data/q/dashboards.js line 262 and site/data/q/bi.js line 587.
- Research notes 11 and 32: no tool versions, prices or editions to correct. They hold posting counts and interview reports only.
- Not re-checked: the four-failures rule on line 168 (the site checked it on 2026-12-23 for the quiz copy), the vendor test lengths on line 175, and the "(preview)" label in the `pbi-ai` source title in bi-sources.js line 264.
