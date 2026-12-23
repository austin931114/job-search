# Time to event: working notes (2026-12-23)

Notes for the session gaps-data-biz. The writer of this topic stopped at the account's weekly usage limit before it wrote its own notes, so the coordinator wrote this file from the draft part on 2026-12-23. The site files are `site/data/guide/gaps-data-biz.js`, `site/data/q/gaps-data-biz.js`, `site/data/t/gaps-data-biz.js` and `site/data/scen/gaps-data-biz.js`. The coordinator checked every link with a fetch on 2026-12-23 and reran every number and SQL answer.

## Time-to-event analysis

- Subject: `time-to-event` (new, "Time to event: return within a window, and cohorts still in progress"). Quiz topic: `timetoevent`.
- Section `gdb-tte`, "Time to event: return within a window, and cohorts still in progress": analyst More important. 6 sources.
- Questions: `gdb-tte-01` (analyst More important), `gdb-tte-02` (analyst More important), `gdb-tte-03` (analyst More important), `gdb-tte-04` (analyst More important), `gdb-tte-05` (analyst More important), `gdb-tte-06` (analyst More important).
- Terms: `right-censoring`, `kaplan-meier`, `follow-up-window`, `staggered-rollout`.
- Exercises: `gdb-tte-x1` (sql), `gdb-tte-x2` (calc).

### Why the tags: gdb-tte

More important for analyst, from two open applications. Recidiviz, Impact Analytics Data Analyst (applied 2026-12-18): the technical stage is live SQL and pandas, the card's practice exercise is the share of a release year that returned to prison within 12 months, and the posting asks for quasi-experimental rollout analysis. Roo, Revenue Operations Analyst (applied 2026-12-23): every recent business or analytics loop had a case study, and the card's likely prompt is a new cohort with a lower placement rate. Both cards, researched 2026-12-23, list time-to-event analysis as missing.

### Sources

- [NIST/SEMATECH e-Handbook of Statistical Methods: 8.1.3.1, censoring](https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm), read 2026-12-23: What censored data are, and right censoring
- [NIST/SEMATECH e-Handbook of Statistical Methods: 8.2.1.5, the Kaplan-Meier approach](https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm), read 2026-12-23: The product-limit method, how censored units count as at risk, and a worked 20-unit example
- [National Institute of Justice: Recidivism](https://nij.ojp.gov/topics/corrections/recidivism), read 2026-12-23: Recidivism measured by rearrest, reconviction or return to incarceration within a set follow-up period
- [Callaway and Sant'Anna: Getting Started with the did Package](https://bcallaway11.github.io/did/articles/did-basics.html), read 2026-12-23: Groups by first treated period, never treated and not yet treated comparisons, averages by length of exposure, and the negative weights problem
- [HubSpot: HubSpot's default deal properties (updated September 29, 2026)](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties), read 2026-12-23: Create date, close date (set at closed won or lost, end of month for new open deals) and Days to close
- [Recidiviz: Impact Analytics Data Analyst posting](https://job-boards.greenhouse.io/recidiviz/jobs/4713473006), read 2026-12-23: Quasi-experimental rollout analysis, impact models in Python and SQL, and Looker

Question sources: <https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm>, <https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm>, <https://knowledge.hubspot.com/properties/hubspots-default-deal-properties>, <https://bcallaway11.github.io/did/articles/did-basics.html>.

### Study sheets

- data-analyst, round tech: More important. Recidiviz's technical stage is live SQL and pandas, and its card's practice exercise is a 12-month return rate.
- data-analyst, round case: More important. Recidiviz judges careful impact claims; states launched at different times need the staggered rollout comparison.
- data-analyst, round test: Less important. The SQL exercise suits a timed test, but no data analyst test is known to ask about follow-up windows.
- bizops, round case: More important. Roo's case study and review call: young cohorts, time to placement, and win rate with deals still open.

### Card items

- `recidiviz-impact-analytics-data-analyst.md`: Time-to-event analysis (return within a follow-up window, people still being followed). Covered: yes. gdb-tte: the full-window rule, Kaplan-Meier, the SQL exercise gdb-tte-x1 and the calc gdb-tte-x2.
- `recidiviz-impact-analytics-data-analyst.md`: Causal inference for staggered rollouts (event studies, synthetic control). Covered: partly. gdb-tte compares each launch group with not-yet-launched states and lines results up by time since launch; synthetic control and event-study regressions are left out.
- `roo-revenue-operations-analyst.md`: Cohorts too young to read: marking young cohorts or a time-to-placement curve. Covered: yes. gdb-tte: rates at a fixed age, in-progress labels, when to call a cohort, a worked time-to-placement curve, and win rate by created quarter with open deals.

### Left out

- Synthetic control, event-study regressions and Cox proportional hazards models: each needs more than a day of study and no round is known to ask for them; the section teaches the comparisons they rest on.
- Recidiviz's own definition of a return: its public pages, read 2026-12-23, give none, so the section uses the National Institute of Justice wording and links the existing definition question in ind-gov instead of repeating the Bureau of Justice Statistics numbers.
- Competing events (death, deportation, a move to another state) and people with several releases: named only in the Kaplan-Meier assumption and the full-window steps.
- The other Recidiviz card items (criminal justice data basics, impact ranges, bias in risk tools): not part of this task.

### Changes other texts need

- None found.
