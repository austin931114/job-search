# Practice for a technician's online test, 2026-12-28

**Result:** the study site has an Online test round for the job Data center technician, with 14 new work situations, 3 new quiz questions and 4 new work style pairs. Open it with `site/plan.html?job=dc-tech&kind=test`.

All items are original practice. None is from an employer's test. The best answers are judgment, supported by the source at each item, and no working technician has tested them.

## Why situations come first

- Amazon names two common kinds of online assessment for all its jobs: work style assessments (10 to 20 minutes) and work sample simulations (20 minutes to one hour). A simulation can ask for a decision, a priority, a value from a chart, or facts from several sources. Source: https://atoz.amazon/en-us/jobs/hiring-process/assessments, read on 2026-12-28.
- No official page describes the assessment for technicians, and no detailed report by a candidate was found. That doesn't mean that technical questions never come. So the hardware basics are in the plan too, after the situations.
- Amazon says that an applicant has to complete the assessment alone.

## What was added

| Part | Items | Topic on the site |
|---|---|---|
| Judge what to do | `dct-j06` to `dct-j15` | Safety, racks and cabling; Daily work; Server hardware |
| Read and decide | `dct-m07` to `dct-m09` | Server hardware; Daily work; Work style surveys, simulations and games |
| Put in order | `dct-r06` | Work style surveys, simulations and games |
| Quick quiz | `dct-cl-21`, `dct-cl-22`, `rk-28` | Switches, VLANs and network boot; Safety, racks and cabling |
| Work styles | `ws-p19` to `ws-p22` | Work Styles practice. Both statements of each pair are respectable |

Two situations take place outside a data center (`dct-r06`, `dct-m09`), because a test can use other parts of a company.

## The order of the plan

No report covers this round, and reports on the technical interviews would put hardware first. So `byTopic` in `site/data/plans.js` lets the topics of the round decide, and each set has up to three short tasks, also the first set. `node check-data.js` complains as soon as reports on this round name questions: then take the round out of `byTopic`.

## What was left out, because the site has it

- Which parts can be changed while the server runs (`hw-10`), cable categories (`rk-16`), heavy devices at the bottom (`rk-02`), and why each power side stays at half load (`pw-06`).
- Eight statements to rate: the 24 on the site cover the same habits.
- Interview questions: each of the 15 technician questions that a new search put first has an answer in the guides already.

## What rests on what

- The order safety, customer impact, procedure and approval, then speed is judgment. Each step has a source at the items, and no single source gives the order.
- "Stop when unsure" and the check by a second person come from training slides of the US energy sector, not from data centers.
- The approval of a change follows one software vendor's description.
- The fall back to 100 Mb/s is described by a maker of network chips. Not every device does this.
