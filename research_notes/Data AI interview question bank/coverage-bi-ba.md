# How well the study site covers the BI, business analyst and employer case questions

Checked 2026-12-23 against the site data as it stood that day. Nothing in `site/` was changed.

## What was scored, and how

- **Question bank:** `bi-ba-employers.md` in this folder, rows BI-001 to BI-160.
- **Rows scored:** the 105 question rows dated 2024 to 2026. Undated rows and the process rows tagged `employer-round-format` and `gov-panel` are listed at the end as not scored.
- **Site items read:** every quiz question, scenario, term, study guide, interview guide topic, question, scenario and practice item, behavioral prompt and subject in `site/data/`. They were searched by their text, not by their role tags, so an item tagged for another role still counts if it teaches the skill.
- **Covered:** the site asks or explains the same skill with the same twist, at the depth asked, including the follow-ups the row reports. Where a row reports no follow-ups, the usual chain for that topic in the bank's summary was used.
- **Shallow:** the topic is on the site, but not at that depth, or a reported follow-up is not taught.
- **Missing:** no site item teaches the skill.
- **Role tag missing on:** the role tag the best item lacks. The rule: `analyst` for analyst and business analyst titles, `bi-ae` for BI titles. Rows that pool "BI developer or data analyst" need both. `none` means the best item already carries the tag. `n/a` means the row's title is neither (an intern, or not stated).

**How ids are written.** They follow the inventory's prefixes:

| Prefix | What it is |
|---|---|
| Q | quiz question |
| S | scenario |
| T | term |
| G | study guide |
| IT, IQ, IS, IP | interview guide topic, question, scenario and practice item, written `bi#powerbi` |
| B | behavioral prompt from `site/data/behavioral.js` |

## Scores, row by row

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| BI-001 | new:biz-case | G ana-case, S ana-c01, S ana-r01 | Covered | Nothing at this depth. | none |
| BI-002 | new:biz-case | G ana-case (profit tree), S ana-c01, S ana-w01, B ana-b05 | Covered | Nothing at this depth. | none |
| BI-010 | new:biz-case | Q ana-cs-04, G ana-pay, Q pay-02 | Covered | The content is there, but G ana-pay is tagged Can skip, although a 2025 Capital One Power Day case asked it (see the list of tags to revisit). | none |
| BI-027 | new:metrics | Q ana-cs-05, G ana-case (health metrics) | Covered | Nothing at this depth. | none |
| BI-029 | new:metrics | Q ana-met-01, Q ana-met-02, Q ae-case-03 | Shallow | No item defines engagement metrics: daily and monthly active users, DAU/MAU as stickiness, feature adoption rate, actions per active user. | none |
| BI-030 | new:metrics | Q ae-case-03, IQ bi#q-case-2, Q ana-st-06 | Covered | Nothing at this depth (main number, explaining numbers, guardrail). | none |
| BI-031 | analysis-framing | Q ana-cs-01, Q ana-cs-02, Q ae-case-04, S ana-r01, IS bi#s-fell | Covered | Nothing at this depth. | none |
| BI-043 | bi-tableau | G ana-bi (tool table), IT bi#tableau, IT bi#walkthrough | Shallow | No item prepares the tool background answer with scale: sources, rows, users, refresh schedule, one thing built. | none |
| BI-044 | new:data-quality | G ana-excel (cleaning), Q ae-ex-02, IT bi#quality, T power-query | Covered | Nothing at this depth. | n/a |
| BI-045 | new:sql | Q ae-sql-07, Q dai-sql-08, Q dai-sql-09, SQL quiz | Covered | Nothing at this depth. | none |
| BI-058 | stakeholder-pushback | B ana-b13 | Covered | Nothing at this depth. | n/a |
| BI-065 | bi-chart-critique | S ae-des-03, IT bi#dashboard, Q ae-dash-01 to 09, G ae-dash | Covered | Nothing at this depth. | none |
| BI-066 | bi-powerbi-model | Q bi-01, Q bi-02, IT bi#powerbi, G ana-bi | Shallow | The star schema is there. Promote Headers (Use First Row as Headers) in Power Query, and checking types after it, are not. | none |
| BI-069 | bi-powerbi-model | IT bi#powerbi, IT bi#service (Power Query), T power-query, Q ae-ex-02, Q ana-ex-06 | Covered | Nothing at this depth. | none |
| BI-070 | bi-powerbi-dax | Q bi-03, Q bi-04, Q bi-08, IT bi#powerbi | Covered | Nothing at this depth. | none |
| BI-071 | bi-powerbi-model | G ana-bi (Power BI and Tableau table), IT bi#tableau | Shallow | No comparison of modeling limits: Tableau's relationships and joins against Power BI's star with one active path, or how each handles mixed grain. | none |
| BI-072 | bi-rls-governance | Q ae-bi-04, IT bi#powerbi (USERPRINCIPALNAME rule), T rls, IS bi#s-sees | Shallow | Static and dynamic RLS are not contrasted. There is no user to region mapping table, and no testing with View as. | analyst |
| BI-073 | bi-rls-governance | IT bi#semantic, IT bi#service (endorsement), T metric-definition | Covered | Nothing at this depth. | analyst |
| BI-074 | new:powerbi-perf | Q ae-bi-05, IS bi#s-slow, IT bi#powerbi (variables, size) | Covered | Nothing at this depth. | analyst |
| BI-075 | bi-powerbi-dax | T filter-context, T row-context, Q ae-bi-02, Q bi-04, IT bi#powerbi | Shallow | No worked case showing a calculated column returning the grand total on every row, and how context transition changes a percent of total. | analyst |
| BI-076 | bi-powerbi-dax | Q bi-03, Q ae-bi-01, IP bi#p11 | Covered | Nothing at this depth. | none |
| BI-077 | new:powerbi-service | IT bi#service (standard and personal), T pbi-gateway | Shallow | No setup steps: install, register, recovery key, connections and credentials, mapping a model to the connection, clusters. | analyst |
| BI-078 | bi-powerbi-model | Q ae-bi-08, T query-folding, IT bi#service (View Native Query) | Covered | Nothing at this depth. | analyst |
| BI-079 | bi-powerbi-model | T bridge-table, Q mod-13, IT bi#powerbi (both-way filter trap) | Shallow | No Power BI many-to-many relationship: limited relationship, no blank row, ambiguous paths, two-way filters, when a bridge is better. | analyst |
| BI-080 | bi-powerbi-model | Q bi-02, IT bi#powerbi (one-to-many) | Shallow | The four cardinality types with examples are missing, and so is the SQL equivalent (a left join from the many side). | none |
| BI-081 | bi-powerbi-dax | Q bi-04, IP bi#p29, S ae-dbg-04, S ae-cal-04 | Covered | Nothing at this depth. | analyst |
| BI-082 | bi-powerbi-dax | none found | Missing | Calculation groups are not taught, although PL-300 lists "Create calculation groups". | n/a |
| BI-083 | bi-powerbi-dax | Q bi-03 (measure), Q ana-ex-04 (PivotTable) | Missing | No item compares a DAX measure in the Data Model with a PivotTable calculated field. | n/a |
| BI-084 | bi-powerbi-dax | IT bi#powerbi (YoY with SAMEPERIODLASTYEAR) | Shallow | YoY is there. Month to date (TOTALMTD or DATESMTD) and comparing a partial month are not. | analyst |
| BI-085 | bi-powerbi-dax | Q ae-bi-10 (Tableau top N), SQL window function items | Shallow | No DAX top N per group (RANKX or TOPN), no ties, and no warning that the visual Top N filter ranks the whole visual. | analyst |
| BI-086 | bi-powerbi-model | Q bi-05, IT bi#powerbi | Covered | Nothing at this depth. | none |
| BI-087 | bi-powerbi-model | Q bi-01, IT bi#powerbi, data/model subject | Shallow | Grain is taught in general. The multi-shipment case is not: line by shipment, order-level amounts that must not repeat, counting distinct orders. | none |
| BI-088 | bi-dashboard-design | G ana-bi (dashboard design), IT bi#dashboard, S ae-des-03, B ae-p03 | Covered | Nothing at this depth. | none |
| BI-089 | bi-dashboard-design | G ana-bi, IT bi#dashboard, Q ae-dash-04, Q ae-dash-05 | Covered | Nothing at this depth. | none |
| BI-090 | stakeholder-explain | S ana-w01, B ana-b05, IT bi#walkthrough | Shallow | No item on presenting a dashboard to senior leaders: lead with the decision, keep to a few minutes, handle a challenged number in the room. | none |
| BI-091 | stakeholder-pushback | B ana-b04, Q ae-ex-02, IT bi#service | Shallow | No case for moving from Excel to Power BI (one refreshed source, RLS, no emailed copies) weighed against its costs, with a pilot. | none |
| BI-092 | bi-numbers-disagree | S ae-rec-01 to 10, IT bi#reconcile, IS bi#s-late, T variance-bridge, IT bi#quality | Covered | Nothing at this depth. | analyst |
| BI-093 | bi-numbers-disagree | IS bi#s-36, Q ae-sql-07, Q dai-sql-09, IP bi#p38 | Covered | Nothing at this depth. | none |
| BI-094 | bi-numbers-disagree | IS bi#s-three, S ana-j01, S ae-rec-01 to 10 | Covered | Nothing at this depth. | none |
| BI-095 | bi-numbers-disagree | IS bi#s-gap, S ana-j01, S ae-rec-01 to 10 | Covered | Nothing at this depth. | none |
| BI-096 | bi-rls-governance | Q ae-bi-04, IS bi#s-sees, IT bi#powerbi (RLS only for Viewers) | Covered | Nothing at this depth. | analyst |
| BI-097 | bi-rls-governance | IT bi#powerbi (rule on a dimension is faster) | Shallow | Thousands of users are not addressed: one dynamic role with a mapping table, security groups, the cost of two-way filters and heavy rules, testing at scale. | analyst |
| BI-098 | bi-powerbi-dax | Q ae-bi-02, S ae-dbg-04, IP bi#p27, Q ae-bi-06 | Covered | Nothing at this depth. | analyst |
| BI-099 | new:powerbi-perf | Q ae-bi-07, Q ae-bi-11, IQ bi#q-powerbi-4, IT bi#powerbi (storage table) | Shallow | Direct Lake and DirectQuery are there. Composite models are only "a mix is possible", and Direct Lake falling back to DirectQuery is not explained. | analyst |
| BI-100 | new:powerbi-perf | IT bi#powerbi (one line on RangeStart and RangeEnd) | Shallow | Missing: the policy settings, the need for folding, and refreshing one partition (XMLA endpoint or enhanced refresh, on capacity only). | analyst |
| BI-101 | bi-powerbi-model | IT bi#semantic, IT bi#powerbi (clean up upstream), G dbt | Covered | Nothing at this depth. | analyst |
| BI-102 | bi-tableau | IT bi#service (migration steps) | Shallow | No mapping of Tableau parameters, blends, LODs and table calculations to Power BI, and no honest "a visual Power BI lacks" answer. | analyst |
| BI-103 | excel | Q ex-01, G ana-excel | Shallow | Exact and approximate match are there. The column index (counted from the left edge of the range, and broken when a column is inserted) is not explained. | none |
| BI-104 | excel | T pivot, Q ex-07, Q ana-ex-04, G ana-excel | Shallow | The four areas (rows, columns, values, filters) are not explained, nor why a numbers column shows Count instead of Sum. | none |
| BI-105 | excel | Q ex-01, Q ex-02, Q ana-ex-01, G ana-excel | Covered | Nothing at this depth. | none |
| BI-106 | excel | G ana-excel (INDEX MATCH in any version), Q ex-05 | Shallow | Version support is there. Speed is not: binary search on sorted data with XLOOKUP's search_mode or MATCH type 1. | none |
| BI-107 | excel | Q ae-ex-01, IT bi#service (COUNTIF duplicates) | Shallow | No item on whether the first copy counts (a whole-range COUNTIF against a growing range), and none on leaving blanks out. | none |
| BI-108 | excel | G ana-excel (check yourself), S ana-j01, G dcc-analysis (grand total check) | Shallow | Totals against the source are taught. Show Formulas, Trace Precedents, Edit Links, hidden rows and ranges that stop short are not. | analyst |
| BI-109 | excel | none found (Q ana-ex-02 is a SUMIFS, not a lookup) | Missing | Not taught: a two-criteria lookup with no helper column, such as XLOOKUP(1, (A=x)*(B=y), C), and its handling of no match and of duplicates. | n/a |
| BI-110 | excel | Q ana-ex-05 (COUNT and COUNTA), T sumifs, G dcc-analysis (COUNTIFS) | Shallow | No item sets COUNT, COUNTIF and COUNTIFS side by side with one example each. | analyst |
| BI-111 | excel | Q ex-06 (LEN and TRIM), G ana-excel | Covered | Covered at the depth asked. Adding non-breaking spaces, CHAR(160), which TRIM leaves in, would close the usual trap. | none |
| BI-112 | excel | Q ana-ex-05, T numbers-stored-as-text, G dcc-analysis (dates as text) | Shallow | For analysts it covers numbers stored as text only. Dates stored as text appear only in a dc-capacity guide: ISNUMBER, DATEVALUE, grouping failing. | analyst |
| BI-113 | excel | Q ana-ex-06, Q ae-ex-02, IT bi#service (Excel task table) | Shallow | No refresh order: the query first, then the PivotTable, and why Refresh All can misfire when background refresh is on. | none |
| BI-114 | ba-user-stories | Q ana-ba-01, Q ana-ba-02, S ana-j03, G ana-ba | Shallow | Clarifying and acceptance criteria are there. Splitting a large story is not. | none |
| BI-115 | ba-user-stories | T user-story, Q ana-ba-01, Q ana-ba-02, G ana-ba | Covered | Nothing at this depth. | none |
| BI-116 | ba-user-stories | Q ana-ba-01 (pick the testable criterion), G ana-ba (Given When Then) | Shallow | No exercise where you write criteria yourself for a rule: happy path, the block, the boundary, the message. | none |
| BI-117 | ba-user-stories | none found | Missing | Not taught: splitting an epic into stories that each deliver value, which means vertical slices, not layers. | n/a |
| BI-118 | ba-requirements | S ana-j03, S ae-des-07, IS bi#s-best, G ana-ba | Shallow | The clarifying items are about dashboard requests and are bi-ae only. Nothing covers ambiguous requirements: focused questions, examples, the agreed meaning written back. | analyst |
| BI-119 | ba-requirements | G ana-ba (traceability), Q ana-ba-06, Q ana-ba-05 | Missing | Only the later steps are taught. Gathering a BRD (interviews, workshops, scope, approval), its common mistakes and the handover are not. | n/a |
| BI-120 | stakeholder-pushback | Q ana-ba-07, G ana-ba (MoSCoW), Q deliv-02, Q stake-09 | Shallow | MoSCoW and "take it to the Product Owner" are there. Cost of delay and WSJF are not. | none |
| BI-121 | agile-jira | none found | Missing | Not taught: the business analyst in SAFe, supporting the Product Owner, and preparing for PI Planning. | n/a |
| BI-122 | stakeholder-pushback | S ana-j03, Q stake-09, G pm-stakeholders | Shallow | No item on late sign-off against a fixed date: the options with dates, proceeding at risk on written assumptions, who decides. | analyst |
| BI-123 | agile-jira | G ana-ba (Scrum basics), Q ana-dl-01 to 03, G pm-delivery | Shallow | The events are there. The business analyst's part in each event is not. | analyst |
| BI-124 | stakeholder-explain | G pm-stakeholders (bottom line first), S ana-w01 | Shallow | No one-slide recommendation: the decision asked for, the number behind it, the main risk and the cost. | analyst |
| BI-125 | stakeholder-explain | talk/leader (reads se#leader), S ana-w01 | Shallow | The leader talk is written for solutions roles. No analyst item turns findings into revenue, cost, risk and options for a CEO. | analyst |
| BI-126 | ai-ba-usecase | Q ana-ba-08, Q ait-02, Q ait-03, Q ait-08, G psk-aicode, IT bi#ai, T customer-pilot | Covered | Nothing at this depth (privacy, human review, measured results, pilots). | analyst |
| BI-127 | ba-process-mapping | Q ana-ba-03, Q ana-ba-04, T as-is-to-be | Covered | Nothing at this depth. | none |
| BI-128 | ba-process-mapping | Q ana-ba-04, B ana-b06, S ana-m02 | Shallow | No method for finding the inefficiency (time per step, waiting, rework, the bottleneck), and no pilot of a change compared before and after. | none |
| BI-129 | bi-numbers-disagree | IS bi#s-three, Q ae-met-02, S ae-des-02, T metric-definition | Covered | Nothing at this depth. | analyst |
| BI-130 | stakeholder-pushback | IS bi#s-best, S ae-des-02, IQ bi#q-walkthrough-3, B ana-b13 | Shallow | No item on a KPI the data cannot support: offer a proxy with its limits, name the data needed, agree in writing. | analyst |
| BI-131 | new:data-quality | IT bi#quality, S ae-des-02, T metric-definition, S ana-j01 | Covered | Nothing at this depth. | analyst |
| BI-132 | ba-requirements | Q ana-ba-05, Q ana-ba-06, T user-acceptance-test, S ana-j03 | Shallow | Who tests and sign-off are there. Running UAT is not: entry and exit criteria, scripts from the acceptance criteria, defect triage. | none |
| BI-133 | analysis-framing | Q ana-cs-02, Q ae-case-04, Q ae-case-01, IS bi#s-fell | Covered | Nothing at this depth. | none |
| BI-134 | analysis-framing | G ana-case (profit tree), T mix-shift, G pm-stakeholders | Shallow | No plan that grows revenue while protecting margin (price, mix, discounts, cost to serve), and no short summary for a chief revenue officer. | analyst |
| BI-135 | new:data-quality | S ana-j01, Q ae-sql-07, Q dai-sql-09, IS bi#s-36, IP bi#p40 | Covered | Nothing at this depth. | none |
| BI-136 | new:data-quality | IT bi#quality, data/quality subject, Q ana-ex-05 | Covered | Nothing at this depth. | analyst |
| BI-137 | new:data-quality | IP bi#p40, IS bi#s-green, B ana-b02 | Shallow | No prompt asks for a story where business knowledge (a contract or accounting rule) caught an error the checks passed. | analyst |
| BI-138 | bi-dashboard-design | S ana-j02, G ana-bi, IT bi#dashboard, T dashboard-context | Covered | Nothing at this depth. | none |
| BI-139 | project-deep-dive | IT bi#walkthrough, B ae-p03, S ana-j02, talk/project | Covered | Nothing at this depth. | analyst |
| BI-140 | bi-dashboard-design | IT bi#dashboard, T drill-down, T pivot | Shallow | No Excel build: PivotCharts on one model, slicers and a timeline, conditional formatting for anomalies, drill by double-click, raw data kept apart. | analyst |
| BI-141 | bi-tableau | IT bi#tableau, Q bi-07, Q ae-bi-10 | Shallow | No YoY formula in Tableau (LOOKUP or Percent Difference), and no warning that a year filter blanks it. | analyst |
| BI-142 | bi-numbers-disagree | S ana-j01, IT bi#reconcile, S ae-rec-01 to 10 | Covered | Nothing at this depth. | none |
| BI-143 | stakeholder-pushback | IS bi#s-gap, IP bi#p39, IQ bi#q-walkthrough-3, B ana-b13 | Covered | Nothing at this depth. | analyst |
| BI-144 | stakeholder-pushback | S ae-des-07, IS bi#s-best, G pm-stakeholders | Shallow | No item on two stakeholders who want conflicting things from one dashboard: find each decision, keep one definition, take the conflict to the owner. | analyst |
| BI-145 | analysis-framing | S ana-r01, S ae-des-07, IS bi#s-best, IT bi#quality | Covered | Nothing at this depth. | analyst |
| BI-146 | analysis-framing | Q ae-case-01, T mix-shift, G ana-case (segments, weighted rates) | Covered | Nothing at this depth. | none |
| BI-147 | bi-numbers-disagree | S ae-rec-01 to 10, IT bi#reconcile, T variance-bridge, Q so-10 | Covered | Nothing at this depth. | analyst |
| BI-148 | bi-dashboard-design | Q ae-bi-02, IP bi#p27, Q ae-bi-06, IP bi#p29 | Shallow | Totals that mislead are there. Filters that disagree (synced slicers, edited interactions, hidden visual filters) are not. | analyst |
| BI-149 | stakeholder-explain | S ana-w01, B ana-b05, IT bi#walkthrough | Shallow | No storyline for leaders: one message per slide as a sentence, situation, finding, so what, ask, and the data's limit said once. | none |
| BI-150 | new:metrics | G ana-bi (headline number with target), T metric-definition, T kpi, IP bi#p13 | Covered | Nothing at this depth. | none |
| BI-151 | agile-jira | G pm-delivery (predictive, adaptive, hybrid), Q deliv-01 | Covered | Nothing at this depth. | analyst |
| BI-152 | agile-jira | Q ana-ba-07, G ana-ba (MoSCoW), Q deliv-02 | Covered | Nothing at this depth. | none |
| BI-153 | ba-user-stories | T user-story, Q ana-ba-01, Q ana-ba-02, G ana-ba | Covered | Nothing at this depth. | none |
| BI-154 | agile-jira | Q deliv-05, Q deliv-02, S ana-j03, Q stake-09 | Covered | Nothing at this depth (Sprint Goal kept, Product Owner decides, trade-off shown). | analyst |
| BI-155 | ba-user-stories | Q ana-ba-01, G ana-ba | Covered | Nothing at this depth. | none |
| BI-156 | ba-user-stories | Q ana-ba-02 (INVEST), T definition-of-done, Q ana-dl-02 | Shallow | INVEST gives part of the answer. A Definition of Ready (and how it differs from the Definition of Done) is not taught. | none |
| BI-157 | ba-user-stories | Q ana-ba-01, G ana-ba | Shallow | Same gap as BI-116: no write-it-yourself story with criteria for an eligibility rule. | none |
| BI-158 | agile-jira | none found (the word "epic" appears nowhere on the site) | Missing | Not taught: Jira's hierarchy (epic, story, task, bug, subtask), features against stories, levels above epic. | n/a |
| BI-159 | agile-jira | T velocity, G pm-delivery (velocity) | Missing | Not taught: Jira boards, work types, workflows and priority rules. The velocity follow-up exists, for pm only. | n/a |
| BI-160 | ba-user-stories | none found | Missing | Not taught: user story against use case. | n/a |

## Counts

### Overall (105 rows)

| Score | Rows | Share |
|---|---|---|
| Covered | 50 | 48% |
| Shallow | 46 | 44% |
| Missing | 9 | 9% |

In 43 rows the best item lacks the row's role tag, and in all 43 the missing tag is `analyst`. The causes: deep Power BI items are tagged bi-ae only, Agile items pm only, and AI-at-work items support and data-ai only. No row lacked `bi-ae`. 51 rows need no change, and 11 are `n/a`.

### By topic tag

| Topic tag | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| excel | 11 | 2 | 8 | 1 |
| bi-powerbi-model | 9 | 4 | 5 | 0 |
| bi-powerbi-dax | 9 | 4 | 3 | 2 |
| ba-user-stories | 9 | 3 | 4 | 2 |
| stakeholder-pushback | 7 | 2 | 5 | 0 |
| bi-numbers-disagree | 7 | 7 | 0 | 0 |
| agile-jira | 7 | 3 | 1 | 3 |
| analysis-framing | 5 | 4 | 1 | 0 |
| new:data-quality | 5 | 4 | 1 | 0 |
| bi-dashboard-design | 5 | 3 | 2 | 0 |
| new:metrics | 4 | 3 | 1 | 0 |
| bi-rls-governance | 4 | 2 | 2 | 0 |
| stakeholder-explain | 4 | 0 | 4 | 0 |
| new:biz-case | 3 | 3 | 0 | 0 |
| bi-tableau | 3 | 0 | 3 | 0 |
| ba-requirements | 3 | 0 | 2 | 1 |
| new:powerbi-perf | 3 | 1 | 2 | 0 |
| ba-process-mapping | 2 | 1 | 1 | 0 |
| new:sql | 1 | 1 | 0 | 0 |
| bi-chart-critique | 1 | 1 | 0 | 0 |
| new:powerbi-service | 1 | 0 | 1 | 0 |
| ai-ba-usecase | 1 | 1 | 0 | 0 |
| project-deep-dive | 1 | 1 | 0 | 0 |
| **Total** | **105** | **50** | **46** | **9** |

## Gaps, ranked

Ranked by the number of Missing plus Shallow rows. Ties are broken by Missing rows first, then by how many interviews the bank counts for the topic. Each gap gives:

- a chain to practice: the opening question and two or three deeper follow-ups, each with a short correct answer;
- where the fix belongs: the item to deepen, or the file for a new item;
- the subject it fits.

Subject ids come from the inventory's SUB lines. `pm/pm-agile` and `pm/pm-people` are not in those lines, but they exist in `site/data/subjects.js` (the pm list, `pm-agile` at line 357). They are the only subjects that fit the business analyst and Agile rows.

### 1. excel: 9 rows (8 Shallow, 1 Missing)

Rows: BI-103, 104, 106, 107, 108, 109, 110, 112, 113.

**Opening:** Look up each order's price by product ID and region, without a helper column.

- **Answer:** `=XLOOKUP(1, (ProdID=A2)*(Region=B2), Price, "Not found")`. Each comparison gives TRUE or FALSE, and multiplying them leaves 1 only where both match. In Excel versions without XLOOKUP, use `=INDEX(Price, MATCH(1, (ProdID=A2)*(Region=B2), 0))`.
- **Follow-up 1:** What if no row matches, or two do?
  - **Answer:** the fourth argument covers no match. With two matches, XLOOKUP silently returns the first. Count the matches with `COUNTIFS(ProdID, A2, Region, B2)` and flag any count other than 1, or use `FILTER` to see them all.
- **Follow-up 2:** Flag duplicate IDs. Does the first copy count as a duplicate?
  - **Answer:** `=COUNTIF($A$2:$A$500, A2)>1` flags every copy, the first included. `=COUNTIF($A$2:A2, A2)>1` flags only the second and later copies, because the range grows row by row. Wrap it in `IF(A2="", "", ...)` so blanks are not counted.
- **Follow-up 3:** The PivotTable will not group the dates by month. Why, and what do you check before you trust the summary?
  - **Answer:** at least one value in the field is text, not a date. Find them with `=ISNUMBER(A2)`, or compare COUNT with COUNTA on the column. Convert them with DATEVALUE, Text to Columns or a type change in Power Query, refresh, then check the PivotTable's grand total against the source.

**Smaller points to add, one line each:**

- **VLOOKUP's column index** counts from the left edge of the lookup range, not the sheet. Inserting a column inside the range silently shifts the result. XLOOKUP and INDEX MATCH name the return range, so they do not break.
- **PivotTable areas:**
  - Rows group down the side, and Columns group across.
  - Values are summarized.
  - Filters filter the whole table.
  - A numbers field that holds any blank or text cell is summarized as Count instead of Sum.
- **Speed:** on a large sorted list, binary search (`XLOOKUP` with search_mode 2, or `MATCH` with type 1) is far faster than an exact scan. XLOOKUP exists only in Microsoft 365 and Excel 2021 or later.
- **COUNT, COUNTIF and COUNTIFS:**
  - COUNT counts numbers, and COUNTA counts cells that are not blank.
  - COUNTIF takes one condition, and COUNTIFS takes several, all of which must hold.
- **Before you share a workbook:**
  - Show Formulas (Ctrl+`), Trace Precedents and Error Checking.
  - Edit Links, which Microsoft 365 calls Workbook Links, for links to other files.
  - Unhide all rows and columns, and confirm each SUM reaches the last row.
  - Compare the totals with the source.
- **Refresh order:** refresh the query first, then the PivotTable. Refresh All does both, but with background refresh on, the PivotTable can refresh before the query has finished. Turn background refresh off in the query's properties.

**Where:**

- New analyst questions in `site/data/q/excel.js`: a two-criteria lookup, duplicates with the first copy, PivotTable areas and Count, dates stored as text, and refresh order.
- Deepen G `ana-excel` in `site/data/guide/analyst.js`: add a two-criteria row and a binary search row to the lookup table, and a "Before you share" box.
- Add the column index to Q `ex-01`'s explanation.

**Subject:** `data/excel`.

### 2. ba-user-stories: 6 rows (4 Shallow, 2 Missing)

Rows: BI-114, 116, 117, 156, 157, 160.

**Opening:** Split a "customer places an order" epic into stories that each deliver value.

- **Answer:** cut vertical slices, each one usable from end to end:
  - order one item with a saved card;
  - add several items;
  - pay with a new card;
  - apply a promo code;
  - choose a delivery date.

  Split by workflow step, business rule, data variation, or the happy path first and exceptions later. Do not split by layer (screen, API, database), because a layer alone delivers nothing.
- **Follow-up 1:** Write acceptance criteria for a funds transfer that the balance rule blocks.
  - **Answer:** "Given a balance of $100 and no overdraft, when the customer sends $150, then no money moves, the balance stays $100, and the message shows the available balance." Add the boundary: sending exactly $100 succeeds. Ask the Product Owner about pending holds.
- **Follow-up 2:** What must be true before a story is ready to start?
  - **Answer:** a Definition of Ready the team agreed on:
    - a named user and value;
    - acceptance criteria you can test;
    - small enough for one Sprint;
    - dependencies and data access known;
    - estimated by the team.

    The 2020 Scrum Guide only says that items which can be Done within one Sprint are ready for selection. A written Definition of Ready is a team practice, unlike the Definition of Done, which the guide requires.
- **Follow-up 3:** How does a user story differ from a use case?
  - **Answer:** a story is a short placeholder for a conversation about one need, plus its acceptance criteria. A use case describes the whole interaction between an actor and the system, with its main flow and its alternate and exception flows, usually written in more detail up front. Many teams use a use case to find the stories, then build story by story.

**Where:**

- New questions in `site/data/q/ba.js`: splitting an epic, Definition of Ready, story against use case.
- A new write-it-yourself analyst scenario in `site/data/scen/write.js` (next to S `ana-w01`): criteria for a blocked transfer or an eligibility check.
- A "Splitting a story" section in G `ana-ba` (`site/data/guide/analyst.js`).

**Subject:** `pm/pm-agile`.

### 3. bi-powerbi-dax: 5 rows (3 Shallow, 2 Missing)

Rows: BI-075, 082, 083, 084, 085.

**Opening:** What are calculation groups, and when do you use one?

- **Answer:** a calculation group is a set of calculation items that rewrite whatever measure sits in the visual, through `SELECTEDMEASURE()`. One group with Current, MTD, YTD, Prior year and YoY % serves Sales, Margin and Units, instead of 15 separate measures. You build one in Power BI Desktop's model view or in Tabular Editor. PL-300's skills list includes it.
- **Follow-up 1:** Write a month to date measure, and compare it with last year.
  - **Answer:** `Sales MTD = TOTALMTD([Sales], 'Date'[Date])`, or `CALCULATE([Sales], DATESMTD('Date'[Date]))`. For last year, `CALCULATE([Sales MTD], SAMEPERIODLASTYEAR('Date'[Date]))`. Make the date filter end at the last day with data, or last year's figure covers the whole month while this year's covers part of it.
- **Follow-up 2:** Show the top five customers by profit in each region.
  - **Answer:**
    - Rank inside the region with `RANKX(ALLSELECTED(Customer[Name]), [Profit])`. It removes only the customer filter, so the region filter stays.
    - Filter the visual to rank 5 or better.
    - The visual's own Top N filter ranks across the whole visual, not within each region.
    - Ties share a rank, so a top five can show six rows.
- **Follow-up 3:** For a finance KPI, a DAX measure or a PivotTable calculated field?
  - **Answer:**
    - A calculated field works on the sums of the fields. That is fine for a margin ratio, but it cannot do a distinct count or time intelligence, and it lives in one PivotTable's cache.
    - A DAX measure in the Data Model can do both, and every PivotTable and report on that model shares it.
    - PivotTables built on the Data Model do not offer calculated fields at all.

**Row and filter context (BI-075), worked:**

- A calculated column `= SUM(Sales[Amount])` shows the grand total on every row. A column has a row context but no filter.
- `= CALCULATE(SUM(Sales[Amount]))` turns the row into a filter (context transition) and shows that row's amount.
- A percent of total measure is `DIVIDE([Sales], CALCULATE([Sales], ALL(Product)))`.

**Where:**

- New questions in `site/data/q/bi.js`, tagged analyst and bi-ae: calculation groups, MTD against the same days last year, top N per group, a measure against a calculated field.
- Deepen IT `bi#powerbi` in `site/data/interview/bi-topics-3.js`: an MTD line next to the YoY block, and a line on calculation groups.

**Subject:** `data/powerbi`.

### 4. bi-powerbi-model: 5 rows (5 Shallow)

Rows: BI-066, 071, 079, 080, 087.

**Opening:** Which relationship cardinalities does Power BI have? Give an example of each.

- **Answer:**
  - **One-to-many:** Customer to Sales, the usual case. Many-to-one is the same link seen from the other side.
  - **One-to-one:** Employee to Employee details. It often means the two tables should be merged.
  - **Many-to-many:** a budget by category against a product table with many products per category.
- **Follow-up 1:** Which SQL join matches a one-to-many relationship?
  - **Answer:** a left outer join from the many side (the fact) to the one side (the dimension). Fact rows with no matching key still count. Power BI shows them under a blank member that it adds to the dimension.
- **Follow-up 2:** What goes wrong with many-to-many, and how do you handle it?
  - **Answer:** a many-to-many relationship is a limited relationship. No blank row is added, so unmatched rows drop out. Filters often have to run both ways, which creates ambiguous paths and slower queries. Better: a bridge table with unique keys, or bring both tables to a shared grain, such as a category dimension.
- **Follow-up 3:** Orders ship in several parts. What grain do you pick?
  - **Answer:** one row per order line per shipment. Order-level amounts, such as a shipping fee or an order discount, are either split across lines by a stated rule or kept in an order-level fact, so they do not repeat on every shipment row. Count orders with DISTINCTCOUNT of the order ID.

**Smaller points:**

- **Promote headers:** in Power Query, use Use First Row as Headers (`Table.PromoteHeaders`), then check the types the next step sets, and remove header rows repeated by appended files.
- **Power BI against Tableau modeling:**
  - Tableau's relationships (since 2020.2) keep each table at its own grain, while its joins flatten tables into one.
  - Power BI uses a star schema with a filter direction and one active path between two tables.

**Where:**

- Deepen IT `bi#powerbi` (`site/data/interview/bi-topics-3.js`) with a cardinality table and the blank row.
- A new question in `site/data/q/bi.js` (analyst and bi-ae) on many-to-many.
- A grain scenario in `site/data/scen/bi-ae.js`.

**Subject:** `data/powerbi`; `data/model` for the grain.

### 5. stakeholder-pushback: 5 rows (5 Shallow)

Rows: BI-091, 120, 122, 130, 144.

**Opening:** Every stakeholder says their request is urgent. How do you prioritize?

- **Answer:**
  1. Put every request on one list.
  2. Ask each person what decision or deadline sits behind theirs.
  3. Rank by value and cost of delay against effort.
  4. The person who owns the priorities, the Product Owner or the sponsor, makes the call, and you write down the trade-off.
- **Follow-up 1:** What are cost of delay and WSJF?
  - **Answer:** cost of delay is the value lost for each week an item waits: revenue, risk, or a missed deadline. WSJF (Weighted Shortest Job First, from SAFe) divides cost of delay by job size, so small urgent work goes first.
- **Follow-up 2:** Two stakeholders want conflicting things from one dashboard.
  - **Answer:** find the decision each one makes. Often one page with one agreed definition and two filtered views serves both. If the definitions themselves conflict, put both numbers side by side in front of the metric's owner and let them decide. Never ship two numbers under one name.
- **Follow-up 3:** The data cannot support the revenue KPI they asked for, or sign-off is late and the date has not moved.
  - **Answer:**
    - For the KPI, say so early with the evidence. Offer the nearest measure you can support (booked instead of recognized revenue, say) with its limits, name the data that would be needed and its cost, and get the choice agreed in writing.
    - For late sign-off, lay out dated options: proceed at risk on written assumptions, cut scope, or move the date. Ask the sponsor to choose by a set day.

**Where:**

- Add cost of delay and WSJF next to MoSCoW in G `ana-ba` (`site/data/guide/analyst.js`).
- Add the analyst tag to Q `stake-09` and to the escalation part of G `pm-stakeholders`, or write analyst versions.
- New analyst scenarios in `site/data/scen/judge.js`, next to S `ana-j03`: conflicting dashboard requests, and a KPI the data cannot support.

**Subject:** `pm/pm-people`; `data/metrics` for the KPI part.

### 6. agile-jira: 4 rows (1 Shallow, 3 Missing)

Rows: BI-121, 123, 158, 159.

**Opening:** How do you organize requirements in Jira?

- **Answer:** Jira's levels are epic, then the standard work items (story, task, bug), then subtask. Jira Cloud now calls issues "work items" and issue types "work types".
  - An epic holds a goal too big for one sprint.
  - Stories are slices users can see.
  - Tasks are technical work, and bugs are defects.

  Extra levels can go only above epic, and only on Premium or Enterprise. So teams that want features between epics and stories usually rename the epic level to Feature and add a level above it.
- **Follow-up 1:** Set up Jira for a new team.
  - **Answer:**
    - A Scrum board for sprints, or a Kanban board for steady flow.
    - Only the work types the team will use.
    - A short workflow (To Do, In Progress, In Review, Done) with one column per status.
    - A priority field with a rule for who sets it.
    - The Definition of Done as the gate to Done.
- **Follow-up 2:** How do velocity and capacity decide what goes into a sprint?
  - **Answer:** velocity is the average of points finished in the last three or more sprints. Adjust it for this sprint's capacity (holidays, on-call) and pull that much from the top of the ordered backlog. It plans the team's own work. It is not a target, and not a way to compare teams.
- **Follow-up 3:** What does a business analyst do in SAFe, and in each Scrum event?
  - **Answer:** in SAFe, the analyst supports the Product Owner and does not replace them. They write and refine features and stories with acceptance criteria, and bring features that are ready, with dependencies known, to PI Planning. PI Planning is the event, usually two days, where all teams in the release train plan the next Planning Interval (PI), typically 8 to 12 weeks. SAFe called it a Program Increment before SAFe 6.0. In Scrum:

    | Event or activity | The analyst's part |
    |---|---|
    | Refinement (an ongoing activity, not an event, in the 2020 Scrum Guide) | Writes and splits stories, adds acceptance criteria |
    | Sprint Planning | Answers questions on the criteria |
    | Daily Scrum | Clears blockers |
    | Sprint Review | Shows the work against the criteria and records feedback |
    | Retrospective | Takes part as a team member |

**Where:**

- New analyst questions in `site/data/q/delivery.js`: Jira levels, velocity with capacity, the analyst's part in each event, SAFe and PI Planning.
- Add the analyst tag to Q `deliv-05` and T `velocity`, or link the Scrum events and velocity parts of G `pm-delivery` (`site/data/guide/pm.js`) from G `ana-ba`.

**Subject:** `pm/pm-agile`.

### 7. stakeholder-explain: 4 rows (4 Shallow)

Rows: BI-090, 124, 125, 149.

**Opening:** Put your recommendation on one slide for the board.

- **Answer:** the title states the decision you ask for. Under it:
  - one number that supports it, against its target or last year;
  - the main risk, and what you will do about it;
  - the cost.

  Everything else goes in the appendix.
- **Follow-up 1:** The CEO decides, not the CIO. What changes?
  - **Answer:** drop the system detail. Speak in revenue, cost, risk and time. Give two or three options, your recommendation, and what you need from them.
- **Follow-up 2:** Turn messy data into a story for leadership.
  - **Answer:** one message per slide, written as a sentence in the title, in the order situation, finding, so what, ask. Say what the data cannot tell, once and plainly.
- **Follow-up 3:** A leader challenges a number in the room.
  - **Answer:** give its definition and source in one sentence. If that does not settle it, say when you will have the answer, then follow up in writing. Do not guess.

**Where:**

- A new analyst scenario in `site/data/scen/write.js` (next to S `ana-w01`): "one slide for the board".
- An analyst version of the leader talk, now only in the solutions guide `se#leader`, in G `ana-case` or G `ana-bi` (`site/data/guide/analyst.js`).

**Subject:** `talk/leader`.

### 8. ba-requirements: 3 rows (2 Shallow, 1 Missing)

Rows: BI-118, 119, 132.

**Opening:** How do you gather the requirements for a business requirements document (BRD)?

- **Answer:**
  1. List the stakeholders first.
  2. Run interviews and workshops, watch the work being done, and read the current documents.
  3. Write the scope, in and out, then the business requirements, the rules, the assumptions and the acceptance criteria.
  4. Get the sponsor's sign-off.
- **Follow-up 1:** What mistakes are common?
  - **Answer:**
    - writing solutions instead of needs;
    - no out-of-scope list;
    - leaving out the people who do the work;
    - requirements nobody can test;
    - no change process after sign-off.
- **Follow-up 2:** A requirement is ambiguous. What do you do?
  - **Answer:** ask focused questions with an example ("Does an active customer include one who only logged in?"). Write the agreed meaning back, and get a yes in writing.
- **Follow-up 3:** How do you run UAT?
  - **Answer:**
    - Entry criteria first: a stable build and test data.
    - Scripts built from the acceptance criteria and from real cases, run by the business users.
    - Defects logged with a severity and triaged every day.
    - Exit criteria agreed in advance, and sign-off by the business owner.

**Where:**

- A "Gathering requirements and the BRD" section in G `ana-ba` (`site/data/guide/analyst.js`).
- New questions in `site/data/q/ba.js` on scope and on ambiguity.
- Add entry and exit criteria to Q `ana-ba-05`'s explanation.

**Subject:** `pm/pm-agile`.

### 9. bi-tableau: 3 rows (3 Shallow)

Rows: BI-043, 102, 141.

**Opening:** In Tableau, write the year-over-year growth calculation.

- **Answer:** with YEAR of the order date in the view, `(SUM([Sales]) - LOOKUP(SUM([Sales]), -1)) / ABS(LOOKUP(SUM([Sales]), -1))`, computed along the years. The quick table calculation Percent Difference From (previous) gives the same result.
- **Follow-up 1:** Why is the first year blank, and why does a filter to 2026 blank everything?
  - **Answer:** LOOKUP has no earlier row for the first year. A normal filter on year runs before table calculations, so it removes 2025 before the calculation can read it. Hide the earlier years, or filter with a table calculation, which runs later.
- **Follow-up 2:** Move a Tableau report with several sources and parameters to Power BI.
  - **Answer:** map each piece:

    | Tableau | Power BI |
    |---|---|
    | Blended sources | One model with relationships |
    | Parameters | Field parameters, what-if parameters, or slicers on a disconnected table |
    | LOD expressions | CALCULATE with ALLEXCEPT or similar |
    | Table calculations | DAX measures or visual calculations |

    Then check the totals against the Tableau numbers before you switch users over.
- **Follow-up 3:** Name a Tableau visual Power BI lacks.
  - **Answer:** be honest, then give the workaround. A chart built from freely layered marks and dual axes may need a certified AppSource visual such as Deneb, or a simpler chart.

**Tool background (BI-043):** one sentence per tool with scale: sources, rows, users, refresh schedule, and one thing you built.

**Where:**

- A YoY block in IT `bi#tableau` (`site/data/interview/bi-topics-3.js`).
- A mapping table in IT `bi#service`'s migration steps.
- A new Tableau question in `site/data/q/bi.js`, tagged analyst and bi-ae like Q `bi-07`.

**Subject:** `data/looker`.

### 10. bi-rls-governance: 2 rows (2 Shallow)

Rows: BI-072, 097.

**Opening:** Set up dynamic row level security.

- **Answer:**
  - Keep a mapping table of users and their regions (UserEmail, RegionID).
  - Make one role, with a rule on the Region dimension: `[RegionID] IN CALCULATETABLE(VALUES(UserRegion[RegionID]), UserRegion[UserEmail] = USERPRINCIPALNAME())`.
  - The relationship carries the filter to the facts. Putting the rule on the dimension avoids a two-way relationship.
- **Follow-up 1:** Static against dynamic?
  - **Answer:** static means one role per value with a fixed rule (`[Region] = "East"`), and members added to each role. It suits a few values. Dynamic means one role that reads the signed-in user and the mapping table, so a new user needs only a new row.
- **Follow-up 2:** Thousands of users. What does it cost?
  - **Answer:**
    - Use one dynamic role with a mapping table, not thousands of roles, and assign a security group to it.
    - The rule runs with every query, so keep it on a small dimension, avoid two-way filters and heavy DAX in it, and measure with Performance Analyzer while viewing as the role.
- **Follow-up 3:** How do you test it?
  - **Answer:** use View as in Desktop, and Test as role in the service. Remember that workspace Admins, Members and Contributors are not filtered.

**Where:**

- Deepen the RLS notes in IT `bi#powerbi` (`site/data/interview/bi-topics-3.js`).
- A new question in `site/data/q/bi.js`, tagged analyst and bi-ae, next to Q `ae-bi-04`.

**Subject:** `data/powerbi`.

### 11. new:powerbi-perf: 2 rows (2 Shallow)

Rows: BI-099, 100.

**Opening:** Set up incremental refresh on a five-year sales table.

- **Answer:**
  1. Create the Date/Time parameters `RangeStart` and `RangeEnd`.
  2. Filter the date column with them in Power Query, so the filter folds to the source.
  3. Set the policy: keep five years, refresh the last 10 days, and optionally detect data changes.
  4. Publish. The first refresh in the service builds the partitions.

  It works on Pro, Premium per user and capacity.
- **Follow-up 1:** One partition failed, or old data was corrected. Can you refresh only that partition?
  - **Answer:** on Premium, Premium per user or Fabric capacity, yes. Process that partition through the XMLA endpoint (SQL Server Management Studio or Tabular Editor), or call the enhanced refresh REST API with a list of objects. Pro has no partition-level refresh.
- **Follow-up 2:** Direct Lake against DirectQuery?
  - **Answer:** DirectQuery sends each visual's query to the source. Direct Lake loads columns from Delta tables in OneLake into the same in-memory engine as Import, so it is usually much faster, and it needs a Fabric capacity. Direct Lake on SQL endpoints falls back to DirectQuery for SQL views or SQL-level security. Direct Lake on OneLake does not fall back.
- **Follow-up 3:** When do you use a composite model?
  - **Answer:** when tables need different storage modes. Examples:
    - a large DirectQuery fact with small dimensions in Dual;
    - an Import aggregation table over a DirectQuery fact;
    - your own table added to a published semantic model.

    Relationships across sources are limited, and slower.

**Where:**

- Deepen the incremental refresh line and the storage table in IT `bi#powerbi` (`site/data/interview/bi-topics-3.js`).
- New questions in `site/data/q/bi.js`: partition refresh, and composite models.

**Subject:** `data/powerbi`.

### 12. bi-dashboard-design: 2 rows (2 Shallow)

Rows: BI-140, 148.

**Opening:** Build an executive Excel dashboard with drill-down that flags anomalies.

- **Answer:**
  - One sheet of PivotTables and PivotCharts built on one table or Data Model, with slicers and a timeline connected to all of them.
  - A variance column with conditional formatting to flag anything past a stated limit, such as 10% off target.
  - Drill-down by double-clicking a value.
  - Raw data and calculations kept on separate, protected sheets, never typed over.
- **Follow-up 1:** In Power BI, the totals shift when someone uses two slicers. Why?
  - **Answer:** look for one of these:
    - slicers on different pages that are not synced;
    - a visual whose interaction with a slicer was turned off (Edit interactions);
    - a hidden visual-level filter.

    Show the active filters on the page so readers can see them.
- **Follow-up 2:** How do you keep the underlying model intact?
  - **Answer:** users touch only the slicers. Numbers come from measures or PivotTables over a refreshed source, never from pasted values.

**Where:**

- An Excel dashboard section in G `ana-excel` (`site/data/guide/analyst.js`).
- A slicer interaction question in `site/data/q/bi.js`, tagged analyst and bi-ae.

**Subject:** `data/dash`; `data/excel` for the Excel build.

### 13. One row each

**new:metrics (BI-029).**
- **Opening:** which numbers show product engagement?
- **Answer:** users active per day and per month for a stated action, DAU/MAU as stickiness, the share of active users who use a feature, and retention by cohort.
- **Follow-up:** daily active users rose, so is engagement up?
- **Answer:** not if new sign-ups drove the rise. Check cohort retention and actions per active user.
- **Where:** a new analyst question in `site/data/q/metrics.js`, next to Q `ana-met-02`. Subject `data/metrics`.

**analysis-framing (BI-134).**
- **Opening:** grow revenue while keeping gross margin.
- **Answer:** split revenue into volume, price and mix. Grow where margin is above average: shift the mix toward high-margin products, raise prices where buyers are least sensitive, tighten discounts, and watch the cost to serve.
- **Follow-up:** summarize it for the chief revenue officer.
- **Answer:** one sentence with the lever, the size of the gain, and the main risk.
- **Where:** a new analyst case in `site/data/scen/case.js`, next to S `ana-c01`. Subject `data/bizcase`.

**new:data-quality (BI-137).**
- **Prompt:** a time business knowledge caught an error that validation rules missed.
- **Answer:** a true story where a contract or accounting rule (for example, billing starts on the service date, not the signing date) showed a wrong number that passed the not-null and unique tests. Then say what check you added.
- **Where:** a new analyst prompt in `site/data/behavioral.js`. Subject `talk/stories`.

**new:powerbi-service (BI-077).**
- **Opening:** set up a gateway to on-premises data.
- **Answer:**
  1. Install the standard mode gateway on an always-on server near the data.
  2. Sign in, name it and keep the recovery key.
  3. In the service, add a connection with its credentials.
  4. Map the semantic model to that connection in its settings.
  5. Add a second gateway to the cluster so it can fail over.

  Personal mode serves one person and Import only.
- **Where:** deepen IT `bi#service` (`site/data/interview/bi-topics-3.js`). Subject `data/powerbi`.

**ba-process-mapping (BI-128).**
- **Opening:** how do you find inefficiencies in a process?
- **Answer:** measure the time each step takes and the waiting between steps, and count the handoffs and rework. Find the bottleneck and change one thing there.
- **Follow-up:** how do you know the change worked?
- **Answer:** pilot it on part of the work, and compare the same measure before and after, or against the part that did not change.
- **Where:** a new question in `site/data/q/ba.js`. Subject `pm/pm-agile`.

## Site items that are wrong or outdated

1. **Calendar-based time intelligence is in preview.**
   - **Item:** IT `bi#powerbi`, deep notes (`site/data/interview/bi-topics-3.js`).
   - **What it says:** "Microsoft now recommends the newer calendar-based kind, which mostly does not need the mark."
   - **Why it is wrong:** Microsoft does recommend it, but the feature was still marked preview when checked.
   - **Fix:** add "(preview as of December 2026)".
   - **Source:** https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-time-intelligence (updated 2026-10-07).

2. **A tag to revisit, not a wrong fact.**
   - **Item:** G `ana-pay` (payment networks, card authorization), tagged Can skip.
   - **Why:** BI-010 reports a 2025 Capital One Power Day case on card authorization that the candidate found hard without payments experience. Consider Less important for Capital One analyst prep.
   - **Source:** the BI-010 row in `bi-ba-employers.md`.

No other item that names a Power BI, Fabric, Tableau or Excel feature, limit or license was found wrong. These were checked on 2026-12-23 and pass:

| Claim on the site | Source |
|---|---|
| DirectQuery returns at most 1 million rows, and the service stops a query after 4 minutes | https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about (updated 2026-12-02) |
| 8 scheduled refreshes a day on shared capacity and 48 on Premium or Fabric; a refresh must finish in 2 hours on shared and 5 hours on Premium | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data (updated 2026-10-01) |
| The schedule turns off after four failures in a row (Q `ae-bi-09`) | the site's own check of 2026-12-23 against Microsoft's scheduled refresh page |
| PL-300 weights since April 20, 2026 (25 to 30, 25 to 30, 25 to 30, 15 to 20) and a pass mark of 700 | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300; its skills list also names calculation groups, visual calculations, and choosing between Direct Lake, DirectQuery and Import |
| One app shows different content to up to 25 audience groups | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps, which also says standalone and app-scoped Copilot are retiring and that org apps are the newer Fabric item |
| Deployment pipelines have 2 to 10 stages, with 3 by default | https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines (updated 2026-12-09) |
| Direct Lake needs a Fabric capacity (Q `ae-bi-11`, T `direct-lake`, the storage table) | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (updated 2026-12-17) |
| Power BI Q&A goes away in February 2027 (IT `bi#ai` in `bi-topics-4.js`) | https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro (updated 2026-09-10) |
| Virtual connections and data policies need Data Management (G `ana-bi`) | Tableau's virtual connections overview: "Virtual connections and data policies are licensed through Data Management." |
| Since 2024.2, Tableau's incremental refresh can re-extract a recent period (IT `bi#tableau`) | https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm; a Salesforce known issue notes that in 2024.2.x the period refreshes only when its unit is years |

**Not fully verified:**

- G `ana-excel` says PivotTable Auto Refresh is "only in the Insider program as of December 2026". Searches found Beta and Insider notes and no general release, which fits the claim, but no Microsoft page states the current channel status.
- The four-failure rule was not re-read by this check; it rests on the site's own source.
- Sources for the new facts proposed in the gap list:
  - Jira's levels (custom levels above epic need Premium or Enterprise; the "work items" and "work types" wording): Atlassian's knowledge base, https://confluence.atlassian.com/jirakb/create-a-custom-work-type-hierarchy-in-jira-cloud-1387599403.html, plus community threads. No dated announcement of the rename was found.
  - Direct Lake fallback: the Direct Lake page above.
  - All the others are standard documented behavior, and were not looked up again for this file.

## Rows not scored

- **Undated (35):** BI-003 to 009, BI-011 to 022, BI-028, BI-033 to 039, BI-047, BI-050 to 054, BI-067, BI-068.
- **Process rows, `employer-round-format` (12):** BI-023, 024, 025, 026, 032, 040, 041, 042, 046, 048, 049, 055.
- **Process rows, `gov-panel` (8):** BI-056, 057, 059, 060, 061, 062, 063, 064.

Together with the 105 scored rows, that accounts for all 160.

## 5. After the new guides (2026-12-23)

### What was checked

- **New since the first pass:**
  - The interview guide `analytics` (roles analyst and data-ai): its ba group (ba-story, ba-epic, ba-jira, ba-scrum, ba-uat), its rounds group (rd-capone, rd-gov, rd-takehome), its cases group (c-breakeven, c-card, c-income, c-cannibal and the rest), the product topics (pr-success, pr-north, pr-case, pr-drop) and its practice items.
  - The interview guide `aieng` (roles data-ai and analyst): ps-intake, ps-nollm, ps-govern, ps-rollout, ps-prompt and ps-metrics.
  - Two more new guides in the updated inventory, `coding` and `dataeng`, were searched as well, because they can answer modeling rows.
- **Method:** every row scored Shallow or Missing was scored again with the same strict rules, after reading each candidate topic in full (q, a, next, more and deep).
- **Covered rows:** no item id was removed between the two inventories, so every row that was Covered stays Covered.
- **Unchanged:** Excel and Power BI items. All but one of the rows still open in those areas are unchanged; BI-087 closed through the dataeng guide.

### Rows whose score changed (17)

| Q-ID | Before | After | Items that answer it now |
|---|---|---|---|
| BI-029 | Shallow | Covered | IT analytics#pr-north (why not daily active users, secondary metrics per active user, cohort check), IT analytics#pr-success (reach, adoption, repeat use in week 4) |
| BI-087 | Shallow | Covered | IT dataeng#supply (one row per order line per shipment, and the trap of summing ordered units after the join, tested) |
| BI-114 | Shallow | Covered | IT analytics#ba-epic (thin slices; a vague request turned into a story and confirmed), IT analytics#ba-story |
| BI-116 | Shallow | Covered | IT analytics#ba-story (the blocked transfer: happy path, block, boundary, pending debit) |
| BI-117 | Missing | Covered | IT analytics#ba-epic (the place-an-order epic in six slices; why not by layer) |
| BI-118 | Shallow | Covered | IT analytics#ba-uat (next: a real example, criteria with numbers, written confirmation), IT analytics#ba-epic (next) |
| BI-119 | Missing | Shallow | IT analytics#ba-jira (what a BRD holds, common mistakes, sign-off, walking the team through it). Still missing: how you gather it (interviews, workshops, observing the work). |
| BI-121 | Missing | Covered | IT analytics#ba-scrum (next: the analyst in SAFe, PI Planning every 8 to 12 weeks, preparing features) |
| BI-123 | Shallow | Covered | IT analytics#ba-scrum (a table of each event and the analyst's part) |
| BI-132 | Shallow | Covered | IT analytics#ba-uat (entry and exit criteria, scripts from the criteria, defect severity and priority, change requests) |
| BI-134 | Shallow | Covered | IT analytics#c-income (which line to grow first by gross profit), IT analytics#c-cannibal (a discount on a thin margin needs 4 times the volume), IT analytics#rd-takehome (answer first), T mix-shift |
| BI-149 | Shallow | Covered | IT analytics#rd-takehome (answer first, rows removed and one total checked, limits, one slide per part) |
| BI-156 | Shallow | Covered | IT analytics#ba-story (Definition of Ready against Definition of Done), IP analytics#p43 |
| BI-157 | Shallow | Covered | IT analytics#ba-story (next: a story and criteria for checking insurance before a visit) |
| BI-158 | Missing | Covered | IT analytics#ba-jira (epic, story, task, bug, subtask; levels above epic on Premium and Enterprise), IP analytics#p12 |
| BI-159 | Missing | Shallow | IT analytics#ba-jira (next: board columns, one work type per kind of item, one priority rule). Still missing: setting up a workflow, and using capacity with velocity to choose sprint work. G pm-delivery covers velocity only, for pm. |
| BI-160 | Missing | Covered | IT analytics#ba-epic (a table comparing a user story and a use case) |

**Read again, unchanged:**

- **BI-079:** IT dataeng#bridge now covers bridge tables and double counting in the warehouse. The Power BI side is still missing: the many-to-many relationship setting, the missing blank row, two-way filters.
- **BI-120:** IT aieng#ps-intake now teaches scoring by value, effort and risk, and what to say to a team that insists its idea is urgent. Cost of delay is still missing.
- **BI-122:** IT analytics#ba-uat now gives the options pattern for an open defect before go-live. Late client sign-off itself is still not addressed.
- **BI-124:** IT analytics#rd-takehome gives "answer first" for a five-minute talk, but not a one-slide board recommendation with the main risk.
- **BI-128:** the A/B and difference-in-differences topics cover comparing results, but there is still no method for finding where a process loses time.
- **BI-090 and BI-125:** they stay Shallow.

The Capital One rows (BI-001, 002, 010) were already Covered. They now also have analyst-tagged IT analytics#c-breakeven, IT analytics#c-card and IT analytics#rd-capone.

**Role tags that changed:**

| Rows | Before | After | Why |
|---|---|---|---|
| BI-118, 123, 126, 134, 145, 154 | analyst | none | Their best items are now in the analyst-tagged analytics or aieng guides |
| BI-087 | none | analyst | Its best item, IT dataeng#supply, is tagged data-ai and bi-ae |
| The six rows that were Missing and are no longer (117, 119, 121, 158, 159, 160) | n/a | none | They now have analyst-tagged items |

After: 38 rows lack the analyst tag (43 before), 62 need no change (51 before), and 5 are n/a (11 before).

### Counts after

| Score | Before | After |
|---|---|---|
| Covered | 50 (48%) | 65 (62%) |
| Shallow | 46 (44%) | 37 (35%) |
| Missing | 9 (9%) | 3 (3%) |

The three rows still Missing are BI-082 (calculation groups), BI-083 (DAX measure against a PivotTable calculated field) and BI-109 (two-criteria lookup).

| Topic tag | Rows | Covered | Shallow | Missing | Change |
|---|---|---|---|---|---|
| excel | 11 | 2 | 8 | 1 | none |
| bi-powerbi-model | 9 | 5 | 4 | 0 | BI-087 Covered |
| bi-powerbi-dax | 9 | 4 | 3 | 2 | none |
| ba-user-stories | 9 | 9 | 0 | 0 | all 6 open rows Covered |
| stakeholder-pushback | 7 | 2 | 5 | 0 | none |
| bi-numbers-disagree | 7 | 7 | 0 | 0 | none |
| agile-jira | 7 | 6 | 1 | 0 | 3 Missing and 1 Shallow resolved |
| analysis-framing | 5 | 5 | 0 | 0 | BI-134 Covered |
| new:data-quality | 5 | 4 | 1 | 0 | none |
| bi-dashboard-design | 5 | 3 | 2 | 0 | none |
| new:metrics | 4 | 4 | 0 | 0 | BI-029 Covered |
| bi-rls-governance | 4 | 2 | 2 | 0 | none |
| stakeholder-explain | 4 | 1 | 3 | 0 | BI-149 Covered |
| new:biz-case | 3 | 3 | 0 | 0 | none |
| bi-tableau | 3 | 0 | 3 | 0 | none |
| ba-requirements | 3 | 2 | 1 | 0 | BI-118 and 132 Covered, BI-119 Missing to Shallow |
| new:powerbi-perf | 3 | 1 | 2 | 0 | none |
| ba-process-mapping | 2 | 1 | 1 | 0 | none |
| new:sql | 1 | 1 | 0 | 0 | none |
| bi-chart-critique | 1 | 1 | 0 | 0 | none |
| new:powerbi-service | 1 | 0 | 1 | 0 | none |
| ai-ba-usecase | 1 | 1 | 0 | 0 | none (role tag now none) |
| project-deep-dive | 1 | 1 | 0 | 0 | none |
| **Total** | **105** | **65** | **37** | **3** | |

### Gaps that remain, ranked

Ranked by Missing plus Shallow rows, with ties broken by Missing rows. The chains, answers and target files in the gap list above still apply to every gap named here.

| Rank | Topic tag | Open rows | Rows | What closes it |
|---|---|---|---|---|
| 1 | excel | 9 (8 Shallow, 1 Missing) | BI-103, 104, 106, 107, 108, 109, 110, 112, 113 | Excel items |
| 2 | bi-powerbi-dax | 5 (3 Shallow, 2 Missing) | BI-075, 082, 083, 084, 085 | Power BI items. BI-083 also needs an Excel PivotTable item |
| 3 | stakeholder-pushback | 5 Shallow | BI-091, 120, 122, 130, 144 | Stakeholder items: cost of delay, late sign-off, a KPI the data cannot support, conflicting dashboard requests, the case for moving from Excel to Power BI |
| 4 | bi-powerbi-model | 4 Shallow | BI-066, 071, 079, 080 | Power BI items |
| 5 | bi-tableau | 3 Shallow | BI-043, 102, 141 | Tableau items in IT bi#tableau, plus the Tableau to Power BI mapping in IT bi#service |
| 6 | stakeholder-explain | 3 Shallow | BI-090, 124, 125 | Stakeholder items: present a dashboard to leaders, one slide for a board, a CEO's decision |
| 7 | bi-rls-governance | 2 Shallow | BI-072, 097 | Power BI items |
| 8 | new:powerbi-perf | 2 Shallow | BI-099, 100 | Power BI items |
| 9 | bi-dashboard-design | 2 Shallow | BI-140, 148 | BI-140 needs an Excel item, BI-148 a Power BI item |
| 10 | new:powerbi-service | 1 Shallow | BI-077 | Power BI item: gateway setup |
| 11 | new:data-quality | 1 Shallow | BI-137 | A behavioral prompt in `site/data/behavioral.js` |
| 12 | ba-requirements | 1 Shallow | BI-119 | Add gathering techniques to IT analytics#ba-jira |
| 13 | agile-jira | 1 Shallow | BI-159 | Add a workflow line and capacity with velocity to IT analytics#ba-jira |
| 14 | ba-process-mapping | 1 Shallow | BI-128 | Add a method for finding inefficiencies to the analytics ba group |

**By kind of item needed:**

- **Excel items:** 11 rows: the 9 excel rows, BI-140 and BI-083.
- **Power BI items:** 15 rows: bi-powerbi-dax 5, bi-powerbi-model 4, bi-rls-governance 2, new:powerbi-perf 2, BI-077 and BI-148. BI-083 is counted under both Excel and Power BI.
- **Stakeholder items:** 8 rows, plus BI-137, which needs a story prompt.
- **Tableau:** 3 rows.
- **Business analyst additions:** 3 small additions to the new analytics topics (BI-119, 128, 159).

**Earlier gap entries now closed:**

- Closed in full: section 2 (ba-user-stories), the BI-029 part of section 13 (new:metrics) and its BI-134 part (analysis-framing).
- Closed except BI-159: section 6 (agile-jira).
- Closed except BI-119: section 8 (ba-requirements).

## 6. Final, after the second pass (2026-12-23)

### What was checked

The 40 rows that section 5 left not Covered (37 Shallow, 3 Missing) were scored again against the site files as they stood after the second pass. Nothing in `site/` was changed by this check.

- **Read in full for this pass:**
  - quiz items `dai-ex-01` to `dai-ex-12` at the end of `site/data/q/excel.js`;
  - quiz items `dai-bi-01` to `dai-bi-16` at the end of `site/data/q/bi.js`;
  - the follow-ups (next) of the bi guide topics powerbi, service, tableau and dashboard in `site/data/interview/bi-topics-3.js`;
  - the analytics guide topics ba-push, ba-notready, ba-leaders and ba-process, and the gathering and workflow parts now in ba-jira, plus the velocity and capacity follow-up in ba-scrum.
- **Rules:** the same as before. A row is Covered only if every follow-up it reports is answered.
- **Role tags:** the new dai-ex and dai-bi items carry both analyst and bi-ae. The analytics guide carries analyst and data-ai, so the pooled rows it answers (BI-090, BI-091) now lack `bi-ae`.

### Counts

| Score | First pass | Section 5 | Final | After the review (section 7) |
|---|---|---|---|---|
| Covered | 50 (48%) | 65 (62%) | 102 (97%) | 105 (100%) |
| Shallow | 46 (44%) | 37 (35%) | 3 (3%) | 0 |
| Missing | 9 (9%) | 3 (3%) | 0 | 0 |

**Role tags, final:**

| Tag status | Rows |
|---|---|
| Best item lacks `analyst` | 16 (38 in section 5): BI-073, 074, 078, 081, 087, 092, 096, 098, 101, 129, 131, 136, 139, 143, 147, 151 |
| Best item lacks `bi-ae` | 2: BI-090 and BI-091 |
| n/a | 2 |
| No change needed | 85 |

### The 40 rows section 5 left not Covered

| ID | Section 5 | Final | Item |
|---|---|---|---|
| BI-043 | Shallow | Covered | IT bi#tableau (next: "Do you work mainly in Tableau or Power BI?", with scale) |
| BI-066 | Shallow | Covered | Q dai-bi-05 (remove top rows, then promote headers, then check types), Q bi-01, Q bi-02 |
| BI-071 | Shallow | Covered | IT bi#tableau (next: Power BI or Tableau for modeling), Q dai-bi-16 |
| BI-072 | Shallow | Covered | IT bi#powerbi (next: fixed or dynamic RLS), Q dai-bi-08 (mapping table, security group, Test as role) |
| BI-075 | Shallow | Covered | Q dai-bi-01 (a column showing the grand total, and context transition), IT bi#powerbi (next: percent of total with REMOVEFILTERS) |
| BI-077 | Shallow | Covered | IT bi#service (next: gateway setup; personal or standard), Q dai-bi-12 (names must match) |
| BI-079 | Shallow | Covered | Q dai-bi-06 (many-to-many at a higher grain, limited relationship, the fix), IT bi#powerbi (next: two-way filters), IT dataeng#bridge |
| BI-080 | Shallow | Covered | Q dai-bi-07 (cardinality types, LEFT OUTER JOIN from the many side, the blank row) |
| BI-082 | Missing | Covered | Q dai-bi-02 (calculation groups and SELECTEDMEASURE) |
| BI-083 | Missing | Covered | Q dai-ex-12 (a calculated field works on sums), IT bi#powerbi (next: measure or calculated field) |
| BI-084 | Shallow | Covered | IT bi#powerbi (next: TOTALMTD and DATESMTD), Q dai-bi-03 (a partial month against last year) |
| BI-085 | Shallow | Covered | Q dai-bi-04 (RANKX within the region, ties, blanks and negative profits) |
| BI-090 | Shallow | Covered | IT analytics#ba-leaders (presenting a dashboard to leaders, three levels) |
| BI-091 | Shallow | Covered | IT analytics#ba-push (moving a report from Excel to Power BI, three levels) |
| BI-097 | Shallow | Covered | Q dai-bi-09 (one dynamic role, dimension filter, security group, measuring the cost) |
| BI-099 | Shallow | Covered | Q dai-bi-10 (Direct Lake fallback), IT bi#service (next: composite model), Q ae-bi-07 |
| BI-100 | Shallow | Covered | Q dai-bi-11 (partition refresh through XMLA or the enhanced refresh API, folding), IT bi#service (next) |
| BI-102 | Shallow | Shallow, then Covered in the review (section 7) | Q dai-bi-15 (Tableau parameter to field parameter, migration steps), IT bi#service (migration), IT bi#tableau (next: a Tableau visual Power BI lacks, the box plot) |
| BI-103 | Shallow | Covered | Q dai-ex-01 (the column index, and why an inserted column breaks it), Q ex-01 |
| BI-104 | Shallow | Covered | Q dai-ex-02 (the four areas), Q dai-ex-03 (Count instead of Sum) |
| BI-106 | Shallow | Covered | Q dai-ex-04 (binary search with search_mode 2, version support) |
| BI-107 | Shallow | Shallow, then Covered in the review (section 7) | Q dai-ex-05 (a growing range flags only the extra copies), Q dai-ex-13 (blank IDs left empty, extra copies and blanks counted) |
| BI-108 | Shallow | Covered | Q dai-ex-06 (Trace Precedents, hidden rows, SUM ranges, totals against the source, Workbook Links) |
| BI-109 | Missing | Covered | Q dai-ex-07 (FILTER with two multiplied tests, a duplicate shown, "Not found") |
| BI-110 | Shallow | Covered | Q dai-ex-08 (COUNT, COUNTIF and COUNTIFS on one table) |
| BI-112 | Shallow | Covered | Q dai-ex-09 (ISNUMBER, COUNT against COUNTA, DATEVALUE, refresh and recheck) |
| BI-113 | Shallow | Covered | Q dai-ex-10 (refresh the query, then the PivotTable; background refresh) |
| BI-119 | Shallow | Covered | IT analytics#ba-jira (gathering: interviews, workshops, observation, documents; confirming with the owner) |
| BI-120 | Shallow | Covered | IT analytics#ba-push (one list, cost of delay, WSJF, the owner decides in writing) |
| BI-122 | Shallow | Covered | IT analytics#ba-notready (late sign-off: dated options, start at risk on written assumptions) |
| BI-124 | Shallow | Covered | IT analytics#ba-leaders (one slide for a board: decision, number, main risk, cost) |
| BI-125 | Shallow | Covered | IT analytics#ba-leaders (the CEO decides, not the CIO) |
| BI-128 | Shallow | Covered | IT analytics#ba-process (work against wait per step, rework, one change compared with a group without it) |
| BI-130 | Shallow | Covered | IT analytics#ba-notready (a KPI the data cannot support: evidence, a proxy, what the exact one takes, agreed in writing) |
| BI-137 | Shallow | Covered | IT analytics#ba-notready (next and the story frame: the rule, the number that passed every check, the check added) |
| BI-140 | Shallow | Shallow, then Covered in the review (section 7) | Q dai-ex-11 (slicer Report Connections, timeline, drill by double-click), Q dai-ex-14 (a variance column and a formula rule against a stated limit), IT bi#dashboard (next: an executive dashboard in Excel, now with the anomaly flag) |
| BI-141 | Shallow | Covered | Q dai-bi-14 (the LOOKUP formula), IT bi#tableau (next: YoY, and why a year filter blanks it) |
| BI-144 | Shallow | Covered | IT analytics#ba-push (conflicting asks for one dashboard, three levels) |
| BI-148 | Shallow | Covered | Q dai-bi-13 (Edit interactions), IT bi#dashboard (next: two slicers that disagree, Sync slicers, and since the review in section 7, hidden visual filters) |
| BI-159 | Shallow | Covered | IT analytics#ba-jira (board, work types, a workflow of statuses and transitions, a priority rule), IT analytics#ba-scrum (next: velocity times capacity) |

### Rows still not Covered

None since the review in section 7. The second pass left these three Shallow:

| ID | What was still missing |
|---|---|
| BI-102 | The reported follow-up "a Tableau visual that Power BI lacks" has no answer anywhere. The migration itself is covered. |
| BI-107 | The reported follow-up on blank IDs is not addressed. Both items on duplicates, Q dai-ex-05 and the COUNTIF row in IT bi#service, say nothing about how a blank ID should be treated. |
| BI-140 | No Excel item flags anomalies, such as conditional formatting or a variance column against a stated limit, although the question asks for it. The build, slicers, drill-down and keeping the model intact are covered. |

### Topic tags, final

These counts include the review in section 7.

| Topic tag | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| excel | 11 | 11 | 0 | 0 |
| bi-powerbi-model | 9 | 9 | 0 | 0 |
| bi-powerbi-dax | 9 | 9 | 0 | 0 |
| ba-user-stories | 9 | 9 | 0 | 0 |
| stakeholder-pushback | 7 | 7 | 0 | 0 |
| bi-numbers-disagree | 7 | 7 | 0 | 0 |
| agile-jira | 7 | 7 | 0 | 0 |
| analysis-framing | 5 | 5 | 0 | 0 |
| new:data-quality | 5 | 5 | 0 | 0 |
| bi-dashboard-design | 5 | 5 | 0 | 0 |
| new:metrics | 4 | 4 | 0 | 0 |
| bi-rls-governance | 4 | 4 | 0 | 0 |
| stakeholder-explain | 4 | 4 | 0 | 0 |
| new:biz-case | 3 | 3 | 0 | 0 |
| bi-tableau | 3 | 3 | 0 | 0 |
| ba-requirements | 3 | 3 | 0 | 0 |
| new:powerbi-perf | 3 | 3 | 0 | 0 |
| ba-process-mapping | 2 | 2 | 0 | 0 |
| new:sql | 1 | 1 | 0 | 0 |
| bi-chart-critique | 1 | 1 | 0 | 0 |
| new:powerbi-service | 1 | 1 | 0 | 0 |
| ai-ba-usecase | 1 | 1 | 0 | 0 |
| project-deep-dive | 1 | 1 | 0 | 0 |
| **Total** | **105** | **105** | **0** | **0** |

### Facts checked in this pass

**One wording error:**

- **Item:** Q dai-ex-11 says to open "Report Connections (PivotTable Connections in newer versions)".
- **What Microsoft's slicer page says:** on Windows and Mac the button is Report Connections, on the Slicer tab (the Design tab in Excel 2016 and older). PivotTable Connections is a section of Slicer Settings in Excel for the web.
- **Fix:** replace the parenthesis with "(in Excel for the web: Slicer Settings, then PivotTable Connections)".
- **Source:** https://support.microsoft.com/en-us/office/use-slicers-to-filter-data-249f966b-a9d5-4b0f-b31a-12651785d29d

The calendar-based time intelligence line flagged in the first pass now says "still in preview in December 2026", so that item is fixed.

**Checked and correct:**

| Claim on the site | Source |
|---|---|
| "Microsoft calls dynamic RLS the most common approach" (Q dai-bi-08, IT bi#powerbi) | Microsoft's RLS article at learn.microsoft.com/fabric/security/service-admin-row-level-security |
| One role per user, filters on dimension tables, security groups mapped to roles, Performance Analyzer with View as, testing unexpected values (Q dai-bi-09) | https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance (updated 2026-12-16) |
| Field parameters are created with Modeling, New parameter, Fields, and can't use implicit measures (Q dai-bi-15); the page no longer marks the feature preview | https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters (updated 2026-11-20) |
| Power Query does not always detect headers in text files; Promote headers is on Home, Transform; duplicate names get a dot and a number (Q dai-bi-05) | https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers |
| Tableau relationships can link several fact tables since 2024.2 (Q dai-bi-16, IT bi#tableau) | https://tableau.com/blog/when-how-use-multi-fact-relationships-tableau and Tableau's help on multi-fact relationship models |
| A slicer connects only to PivotTables that share a data source (Q dai-ex-11) | Microsoft's slicer page above |
| Refresh limits (ba-push: 8 a day on Pro), Direct Lake fallback (Q dai-bi-10), and partition refresh through XMLA or the enhanced refresh API (Q dai-bi-11) | The Microsoft pages already cited above |
| The worked numbers in ba-push ($102,000 against $124,000), ba-process (40 of 4,800 working minutes; a 3.5-day difference in differences), Q dai-bi-03 (9,900 against 9,000 is 10%) and Q dai-bi-14 (minus 10%) | Recomputed by this check |

## 7. Review of the BI and Excel items (2026-12-23)

A review checked the Excel quiz items `dai-ex-01` to `dai-ex-12`, the Power BI and Tableau items `dai-bi-01` to `dai-bi-16`, and the 14 follow-ups and 16 sources this session added to the BI guide. It read the Microsoft, Tableau and Snowflake pages on 2026-12-23 and tested the formulas in LibreOffice Calc. It sampled 16 Covered rows: BI-077, BI-082, BI-083, BI-084, BI-099, BI-100, BI-103, BI-104, BI-106, BI-108, BI-109, BI-110, BI-112, BI-113, BI-141 and BI-148. All 16 hold at the depth the bank asks. BI-148 gained one line.

### Rows closed or deepened

| ID | What was added | Source |
|---|---|---|
| BI-102 | IT bi#tableau, next "Which Tableau visual does Power BI lack?": the box plot. Tableau's Show Me builds one. Power BI has no built-in box plot as of December 2026, so you add a custom visual from AppSource or draw it with a Python or R visual. | https://help.tableau.com/current/pro/desktop/en-us/buildexamples_boxplot.htm and https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview |
| BI-107 | Q dai-ex-13: `=IF(A2="", "", COUNTIF($A$2:A2, A2)>1)` leaves blank IDs empty, and COUNTBLANK counts them, so they can be reported as missing IDs | https://support.microsoft.com/en-us/office/countifs-function-dda3dc6e-f74e-4aee-88bc-aa8c2a866842 (an empty criteria cell counts as 0) |
| BI-140 | Q dai-ex-14: a variance column and the formula rule `=ABS($D2)>10%`, against a limit agreed in advance. The follow-up "Build an executive dashboard in Excel" in IT bi#dashboard now names it. | https://support.microsoft.com/en-us/office/use-formulas-to-apply-conditional-formatting-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f |
| BI-148 (already Covered) | The follow-up "Two slicers make the totals disagree" now says to check each visual's own filters in the Filters pane: a hidden filter still applies. | https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter |

### Facts fixed

| Item | Was | Now | Source |
|---|---|---|---|
| Q dai-ex-07 | Older versions need a helper column | Excel 2019 and older can also use INDEX with MATCH on the two multiplied tests, entered with Ctrl+Shift+Enter | https://support.microsoft.com/en-us/office/guidelines-and-examples-of-array-formulas-7d94a64e-3ff3-4686-9372-ecfd5caa57c7 |
| Q dai-ex-09 | The Error Checking button converts text dates | It offers that for text dates with a two-digit year; DATEVALUE in a helper column fixes the others | https://support.microsoft.com/en-us/office/convert-dates-stored-as-text-to-dates-8df7663e-98e6-4295-96e4-32a67ec0a680 |
| Q dai-bi-10 | Direct Lake needs a Fabric capacity (an F SKU) | An F SKU, or an older Premium (P) capacity until its subscription ends | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview and https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview |
| Q dai-bi-11 and the bi#service follow-up on one old partition | Partition refresh on Premium, Premium Per User or Embedded | Adds a Fabric capacity, which has the XMLA endpoint too | https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-connect-tools |
| Source pbi-storage | Old page title | "Table storage mode in Power BI semantic models" | The page itself |

The tags of all 30 items match the rows behind them. The Snowflake line in IT bi#speed (a new standard warehouse is Gen2 by default in most regions) is correct: https://docs.snowflake.com/en/user-guide/warehouses-gen2
