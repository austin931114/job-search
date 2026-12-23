# Work tracking tools, and prioritization and intake: working notes (2026-12-23)

Notes for the session gaps-data-biz, written by the writer of these two topics. The drafts are `parts/worktools.json` and `parts/intake.json` in the session's scratch folder; both pass the part checker. Every source was read on 2026-12-23. Postings were read in the saved copies in `career-data/jds/`. All numbers in the worked examples are made up and were checked in python3 in the scratch folder.

## Work tracking tools by name

- Subject: `pm-tools` (new, group pm, after `p6`), "Work tracking tools by name: Jira, Asana, Airtable, Smartsheet, MS Project". Quiz topic: `pmtools`.
- Section `gdb-worktools`: pm More important, analyst More important, data-ai More important, solutions Less important.
- Deep parts and their tags: the overview of items, fields, views, automations and reports (More); Jira across a program with Confluence (More); Asana (More); Monday.com (Less); Airtable (More); Smartsheet (Less); MS Project (More); the worked example of one program in MS Project and in Jira (More); an Airtable base for grants and tree planting (More); mistakes (More).
- Questions: `gdb-worktools-01` (pm More, solutions Less), `gdb-worktools-02` (pm Less), `gdb-worktools-03` (pm More), `gdb-worktools-04` (pm More), `gdb-worktools-05` (data-ai More), `gdb-worktools-06` (analyst More, solutions Less).
- Terms: `jira-plans`, `linked-record`, `airtable-rollup` (lookup and rollup fields), `manually-scheduled`, `summary-task`, `asana-ai-studio`.
- Exercise: `gdb-worktools-x1` (multiple choice: a 2-day slip on a task with 1 day of float moves launch by 1 day).

### Why the tags

- Alarm.com, Program Manager, Corporate IT (pm, applied 2026-12-22): the posting requires Jira and Confluence, and the card expects the hiring manager round to probe them. So the Jira part is More for pm.
- Tevora, Project Manager (pm, applied 2026-12-22): the posting asks for MS Project, and the card tags the MS Project parts More. So the MS Project part is More.
- ELLKAY, EPMO AI Business Analyst (bizops, so analyst; applied 2026-12-22): the posting asks for advanced Asana (rules, custom fields, portfolios, reporting, AI Studio, AI Teammates) and intake automation with exceptions flagged for review. The card's one thing to practice is an intake workflow on paper. So the Asana part is More for analyst.
- American Forests, Data Systems Administrator (data-eng, so data-ai; applied 2026-12-22): the posting asks for Airtable base design, linked records, formulas, views, interfaces and automations, and the card expects a base design question in the hiring manager round. So the Airtable part is More for data-ai.
- Cordance, Onboarding Specialist (implementation, so solutions; applied 2026-12-23): the posting names Asana, Jira and Monday.com, but no round is known to test them. So solutions is Less, and the Monday.com part is Less.
- Vultr, Technical Program Manager, Data Center Architecture (pm, applied 2026-12-18) and Navy Federal, Project Manager (pm): Smartsheet and Jira Plans appear only in postings (Vultr's postings for delivery program managers, and Navy Federal's project manager posting). The one Navy Federal panel report (2024) was behavioral. So the Smartsheet part is Less, and question 02 on Jira Plans is Less.

## Prioritization and intake

- Subject: `pm-intake` (new, group pm, after `pm-people`), "Prioritization and intake: RICE, one front door and a capacity budget". Quiz topic: `intake`.
- Section `gdb-intake`: pm More important, analyst More important, data-ai Less important. Every deep part is More.
- Questions: `gdb-intake-01` to `gdb-intake-03` and `gdb-intake-06` (pm More, analyst More), `gdb-intake-04` (pm More), `gdb-intake-05` (pm More, analyst More, data-ai Less).
- Terms: `rice`, `wsjf`, `service-level-expectation`. The `wsjf` card will also underline WSJF in the existing text of `pm-people`, where no card existed.
- Exercises: `gdb-intake-x1` (calc: four RICE scores, and the effect of raising one confidence from 50% to 100%), `gdb-intake-x2` (judge: two build teams want the same electrical architect in the same week).

### Why the tags

- Quest Analytics, Product Operations Manager (pm, applied 2026-12-23): the posting asks to facilitate product planning, portfolio reviews and prioritization discussions. The card expects the hiring manager round to ask about quarterly planning with a scoring method, and the panel to ask what to do when two product managers both say they come first. RICE was the card's missing item.
- Vultr (pm, applied 2026-12-18): the posting asks to own the intake of design requests, keep a prioritized design queue, and assign a pooled team of architects by capacity and specialization. The card expects the hiring manager and peer rounds to test it.
- ELLKAY (analyst): the posting asks to automate project intake and keep a prioritized backlog of automation opportunities, and the hiring manager round is More in its card.
- American Forests (data-ai): the posting asks to answer requests for new fields, views and reports, but no round is known to test intake itself, so Less.

## Sources and what each supports

### Jira and Confluence (Atlassian)

- [What are plans in Jira Premium?](https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-roadmaps/): plans come only with Premium and Enterprise; they pull work from boards, spaces and filters; levels above epic; dependencies, also outside the plan; capacity; changes stay in the plan until saved. (The older URL for "advanced planning" returns 404.)
- [Limits on plan size](https://support.atlassian.com/jira-software-cloud/docs/limits-on-plan-size-in-advanced-roadmaps/): 10,000 work items and 200 spaces per plan.
- [Configure dependencies for your plan](https://support.atlassian.com/jira-software-cloud/docs/configure-dependencies-in-jira-for-advanced-roadmaps/): by default every link type counts as a blocks dependency; an admin picks the types; the setting covers every plan.
- [Create or remove dependencies on your timeline](https://support.atlassian.com/jira-software-cloud/docs/create-or-remove-dependencies-on-your-timeline/): a space's timeline shows only Blocks links between items of one space.
- [Use dashboard gadgets](https://support.atlassian.com/jira-cloud-administration/docs/use-dashboard-gadgets/): Filter Results and Two Dimensional Filter Statistics gadgets built on filters. Read as a search summary; the page did not render.
- [Work, your way](https://www.atlassian.com/blog/jira/work-your-way), Atlassian blog, 2024-11-13: issues renamed to work items in Jira Cloud.
- [Atlassian Cloud changes, Nov 3 to Nov 10, 2025](https://confluence.atlassian.com/cloud/blog/2025/11/atlassian-cloud-changes-nov-3-to-nov-10-2025): "work" as the collective term, and plan updates. The projects to spaces rollout dates (from 2025-09-01 on Free and Standard, from 2025-10-20 on Premium and Enterprise, finished by 2025-11-10; JQL keeps `project`) come from search summaries of Atlassian's community announcement, whose page showed only its title.
- [Jira Work Management is now part of Jira](https://community.atlassian.com/forums/Jira-articles/Jira-Work-Management-is-now-part-of-Jira/ba-p/2683620): Atlassian's announcement of 2024-05-01.
- [Ascend to the cloud](https://www.atlassian.com/blog/company-news/atlassian-ascend), Atlassian blog, 2025-09-08: Data Center end of sale for new customers on 2026-03-30, last purchases by existing customers on 2028-03-30, end of life on 2029-03-28, when licenses expire and products turn read-only. The licensing pages themselves did not render past their menus.
- [Rovo in Jira](https://www.atlassian.com/software/jira/ai): Rovo on Standard, Premium and Enterprise; full features on Premium and Enterprise; breaking work into tasks and drafting status updates.
- [Confluence decision template](https://www.atlassian.com/software/confluence/templates/decision): DACI roles, options with pros and cons, outcome.
- [Insert the decision report macro](https://support.atlassian.com/confluence-cloud/docs/insert-the-decision-report-macro/): decisions from pages in one or more spaces, filtered by label.
- [Insert the Jira work items macro](https://support.atlassian.com/confluence-cloud/docs/insert-the-jira-issues-macro/): a live list or count from a JQL search, typed as /jira.
- [View and understand the control chart](https://support.atlassian.com/jira-software-cloud/docs/view-and-understand-the-control-chart/): cycle time and lead time as Jira measures them; company-managed spaces only.
- [Create service level agreements](https://support.atlassian.com/jira-service-management-cloud/docs/create-service-level-agreements-slas/): SLA goals with start, pause and stop conditions and calendars. Read as a search summary; the page did not render.

### Asana

- [Rules are now Automations](https://forum.asana.com/t/rules-are-now-automations-meet-the-new-automation-builder/1155613), Asana forum product announcement, 2026-09-21: the rename, the new builder, existing rules keep running.
- [Asana developers: Rules](https://developers.asana.com/reference/rules): rules are now called automations; the API keeps the old name.
- [Asana pricing](https://asana.com/pricing): plans, and which plan has custom fields, portfolios, dashboards, AI Studio tiers and AI Teammates with request caps.
- [Custom fields](https://asana.com/features/project-management/custom-fields), [Portfolios](https://asana.com/features/goals-reporting/portfolios), [Reporting dashboards](https://asana.com/features/goals-reporting/reporting-dashboards), [AI Studio](https://asana.com/product/ai/ai-studio): field types and the library; portfolios of projects and portfolios on Advanced and up; dashboards by plan; AI steps for intake, routing, completeness and duplicates, turned on by an admin. Asana's help center pages render no text to a fetch, so these product pages were used.
- The "check if" conditions with an "otherwise" branch come from search summaries of Asana forum posts.

### Monday.com

- [Get started with monday automations](https://support.monday.com/hc/en-us/articles/360001222900-Get-started-with-monday-automations), [The Connect Boards column](https://support.monday.com/hc/en-us/articles/360000635139-The-Connect-Boards-Column), [The Mirror column](https://support.monday.com/hc/en-us/articles/360001733859-The-Mirror-Column), [The Dashboards](https://support.monday.com/hc/en-us/articles/360002187819-The-Dashboards): read as search summaries, because the support site refuses fetches (HTTP 403).
- [monday.com pricing](https://monday.com/pricing): automation actions per month by plan (250 on Standard, 25,000 on Pro).

### Airtable

- [Airtable plans](https://support.airtable.com/docs/airtable-plans): records per base and automation runs by plan.
- [Getting started with automations](https://support.airtable.com/docs/getting-started-with-airtable-automations): triggers, actions, how runs are counted, run limits per workspace.
- [Linking records](https://support.airtable.com/docs/linking-records-in-airtable), [Rollup field overview](https://support.airtable.com/articles/7497685062-rollup-field-overview), [Choosing how to model your data](https://support.airtable.com/articles/6341452677-choosing-how-to-model-your-data-in-airtable), [Getting started with Airtable sync](https://support.airtable.com/articles/2849803278-getting-started-with-airtable-sync): links on both sides, lookups and rollups with conditions, growth as records, a table for a combination with its own numbers, interfaces per audience, one-way and two-way sync and their plan limits.

### Smartsheet

- [Activate dependencies in Gantt view](https://help.smartsheet.com/articles/765727-enabling-dependencies-using-predecessors): required columns, predecessors by row number, the four link types, lag in working days, parent rows, critical path.
- [Set baselines on a sheet](https://help.smartsheet.com/articles/2482093-baselines): Pro, Business and Enterprise; owners and admins; Baseline Start, Baseline Finish and Variance; one baseline per project sheet.
- [Automate processes with workflows](https://help.smartsheet.com/articles/2479061-automate-processes-end-to-end-with-visual-workflows): trigger, condition and action blocks; changes from cross-sheet formulas do not trigger. Read as a search summary.
- [Report on data from multiple sheets](https://help.smartsheet.com/articles/2482077-report-on-data-from-multiple-sheets): reports edit the source sheets; Pro allows one source sheet.
- [Blackstone and Vista Equity Partners complete acquisition of Smartsheet](https://www.vistaequitypartners.com/news/blackstone-and-vista-equity-partners-complete-acquisition-of-smartsheet/), 2025-01-22: taken private for about 8.4 billion dollars; no longer on the NYSE.

### MS Project and Planner (Microsoft)

- [Predecessors task field](https://support.microsoft.com/en-us/office/predecessors-task-field-5a5ea9c2-14e6-4be7-9a3d-d8b6cba10cab): ID, link type and lag, such as 14FS+3d; an ID alone is finish to start; negative numbers are leads.
- [Add lead or lag time to a task](https://support.microsoft.com/en-us/project/add-lead-or-lag-time-to-a-task): lag and lead in days or as a percentage.
- [Task Mode task field](https://support.microsoft.com/en-us/project/task-mode-task-field): new tasks are manually scheduled by default; Project never moves them.
- [How Project schedules tasks behind the scenes](https://support.microsoft.com/en-us/project/how-project-schedules-tasks-behind-the-scenes): summary task dates come from subtasks; what manual tasks ignore.
- [Microsoft Lifecycle: Project Online](https://learn.microsoft.com/en-us/lifecycle/products/project-online) and [Project Online is retiring](https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558) (2025-09-05): retired on 2026-09-30, end of sale on 2025-10-01; Project desktop and Project Server Subscription Edition are not affected.
- [Retiring Project for the web](https://techcommunity.microsoft.com/blog/plannerblog/transitioning-to-microsoft-planner-and-retiring-microsoft-project-for-the-web/4410149) (2025-05-02): Project for the web retired in August 2025; its plans open in Planner.
- [Frequently asked questions about Microsoft Planner](https://support.microsoft.com/en-US/Planner/frequently-asked-questions-about-microsoft-planner): Project Online retired on 2026-09-30; the Planner and Project Plan 3 license includes Project desktop.

### Prioritization and intake

- [RICE: simple prioritization for product managers](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/), Intercom, 2018-01-05: the four factors, the impact and confidence scales, effort in person-months, the formula, and that lower scores may go first for dependencies or must-have work.
- [WSJF](https://framework.scaledagile.com/wsjf), Scaled Agile Framework: cost of delay divided by job duration, the parts of cost of delay, continuous reprioritization. Only the public summary; the full article needs a login.
- [The Kanban Guide](https://kanbanguides.org/english/), May 2025 (version 2025.5): WIP, throughput, work item age and cycle time; the service level expectation as a forecast from past cycle times, with a probability.
- [Dealing with Interrupts](https://sre.google/sre-book/dealing-with-interrupts/), Google SRE book: one person on ticket duty so others can work on projects; quietly working the queue hides the load; the cost of switching tasks.
- [Eliminating Toil](https://sre.google/sre-book/eliminating-toil/), Google SRE book: the goal of keeping operational work below 50% of each engineer's time.

### Postings (saved copies)

- [Alarm.com](https://job-boards.greenhouse.io/alarmcom/jobs/8967031002), [Tevora](https://jobs.lever.co/tevora/da5652da-afe8-4e3e-8a96-690a31dfe134), [ELLKAY](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=5154a6eb-14d1-4663-b31c-c91a4fc4a51a&ccId=19000101_000001&lang=en_US&jobId=9201884565329_123), [American Forests](https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45), [Cordance](https://job-boards.greenhouse.io/cordance/jobs/5513675008), [Vultr](https://jobs.ashbyhq.com/Vultr/d1b05cb1-b44e-4995-baa5-347a2f236ba5), [Quest Analytics](https://jobs.lever.co/questanalytics/2e79439f-d92b-4977-aaad-76c1844df445).

## The coordinator's checks of 2025 to 2026 changes

All three were confirmed in primary sources and are in the work tools part:

1. Microsoft retired Project Online on 2026-09-30 (end of sale 2025-10-01) and retired Project for the web in August 2025, moving its plans into Planner. As of December 2026, the Project desktop app and Project Server Subscription Edition continue.
2. Atlassian ended Data Center sales to new customers on 2026-03-30; existing customers can buy until 2028-03-30; Data Center reaches end of life on 2029-03-28. Jira Work Management became part of Jira (announced 2024-05-01).
3. Blackstone and Vista Equity Partners completed the purchase of Smartsheet on 2025-01-22, taking it private.

Old names given in the text: Advanced Roadmaps (now Jira Plans), issues (now work items), projects (now spaces in Jira Cloud), Asana rules (now automations), Project for the web (now Planner).

## What I could not confirm

- The exact typed form of a Smartsheet predecessor with a link type and a lag. Smartsheet's help names the types in words, so the text shows no typed example.
- The plan that includes Monday.com's dependency column, Airtable's permission levels, Asana task dependencies, and Airtable's records per base on Enterprise Scale.
- The default SLA goals in Jira Service Management, and the limit of triggers and actions in one Asana automation (only search summaries).
- Whether Rovo is offered on Data Center. The text says only that some Cloud-only features may be missing there.
- The Jira dashboard gadget names come from a search summary of Atlassian's page.

## Left out, and why

- UiPath (Alarm.com's posting): a robotic process automation tool, not a work tracker; no subject covers RPA yet.
- A ready-made sync between Airtable and Unanet or Raiser's Edge (American Forests): no primary source found; the base example points to `design-connect`.
- MS Project's critical path view, slack, baselines and status date: already in `p6`, so linked, not repeated. WSJF's worked example stays in `pm-people`; MoSCoW and Kanban stay in `pm-agile`.
- Kano, ICE and weighted scoring matrices; ITIL request fulfillment terms; OKRs and PMBOK terms: no posting or round in these cards needs them.
- Menu paths and plan prices, except where a limit changes a design (records per base, automation runs, synced tables).

## Practices that are common advice, not from a standard

The fixed triage day, the split of capacity between planned work, requests and urgent work, the fields on the intake form, the first-answer target, and saying "not now" with a date. The text labels them as common advice. The Google SRE book backs the idea of planning a share of time for operational work and putting one person on ticket duty; the Kanban Guide backs work item age and the service level expectation.

## Wording kept off the glossary

The site underlines term spellings in any text, so some everyday words would open the wrong card. The drafts avoid: "interrupt" (a Linux CPU card), "a record" (the DNS A record card), "TPM" (a tokens-per-minute card), "hand-off" (a pre-sales to post-sales card), "tool calls" and "tool uses" (an LLM card), "throughput" (a system design card), "spare capacity" (a data center card), and "control chart" in lowercase (a statistics card; the text writes Jira's "Control Chart" report). The same words in other writers' parts would hit the same cards.

## A change an existing text needs

- `worktools`, section `psk-tools` (Jira and Confluence): it says issues are now called work items, but not that Jira Cloud renamed projects to spaces between September and November 2025, with JQL still accepting `project`. Add one sentence. Sources: Atlassian's support pages, which now say spaces, and the November 2025 cloud changes post listed under Jira and Confluence.
