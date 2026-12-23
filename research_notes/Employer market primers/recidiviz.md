# Market primer notes: Recidiviz (software and data for corrections agencies)

Slug `recidiviz`, section `mkt-recidiviz`, order 90, role analyst. Draft: `scratchpad/primers/recidiviz.json` (validator: no problems, no warnings; blocks about 918 words by the validator's count, which includes headings and table headers).

Job: Impact Analytics Data Analyst, tracker #35, Applied 2026-12-18, remote US, fixed $97,000. Card: `career-data/interview-prep/recidiviz-impact-analytics-data-analyst.md`.

## Posting check

- Read https://job-boards.greenhouse.io/recidiviz/jobs/4713473006 through Greenhouse's public API on 2026-12-23 (boards-api.greenhouse.io, job 4713473006): it answered 200 with the full text, first published 2026-10-26, so the posting looked open. The text matches the card: the impact analytics team, the research and impact tracking leads, the growth and fundraising team, the aggregated metrics framework and Looker, fixed pay.
- The posting says Recidiviz "works with (and earns revenue from) over 20 state partners" and "touches over 46% of the country's incarcerated population". It links the 2025 Year in Review PDF, used here.

## What I read (all on 2026-12-23)

Recidiviz's own pages and files:
1. Greenhouse posting, as in the posting check.
2. Recidiviz, 2025 Year in Review, https://files.recidiviz.org/recidiviz25.pdf (PDF made 2026-02-11, 27 pages of images; pages 2 to 9 read). Used: 19 states on the platform, 252,000 people "accelerated out" to date, 46% of the US prison and supervision populations covered, $1.5 billion savings for states (its own estimate), 44% of expenses covered by government revenue; by month: Michigan usage reports and email reminders (monthly active use up 18%, February), Tasks tool for 900+ staff in Texas (March), New York as the newest partner state (April), texts to people on supervision when eligible for lower supervision (May), Iowa early discharge redesign (July: 3,000+ granted early discharge, 22% more than under the old policy, Iowa probation population down 4%), Pennsylvania Medical Assistance ID flags (September), Colorado earned time (November: nearly 80% eligible, 57% earned little or no credit).
3. Recidiviz, "The Same Side of the Table: Why Recidiviz is a Nonprofit", https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit, 2026-07-09. Used: "earned revenue from agency partners and bolstered by philanthropy"; unrestricted gifts let it build before agency contracts pay; the market argument (50 state systems with different laws, fragmented demand, hard for for-profit firms to fund strong engineering). Also says twenty states and 115 staff, 70% engineers, data scientists and product people (as of 2026-07-09).
4. Recidiviz, llms.txt, https://www.recidiviz.org/llms.txt. Used: the Corrections Platform "can replace or supplement a legacy offender management system (OMS)", module by module; modules include Intake, Dynamic Classification, and Sentencing & Time Comp; it unifies siloed data into a standardized layer; 19+ state partners.
5. Recidiviz, About, https://www.recidiviz.org/about: "19 state departments of corrections", almost 1 in 2 people in US prisons and on community supervision; no date shown.
6. Recidiviz, "2026, A Year of Milestones", https://www.recidiviz.org/updates/2026-a-year-of-milestones, 2026-12-17. Used only for what the site does not already say: the tablet app grew from two states (18,500 people) to seven states and New York City, with more than 100,000 people logged in. The site already cites this post for 350,000+ people, 1.2 million hours, the Bureau of Prisons, New York City, Colorado and the case note tool, so the primer does not repeat those.
7. GitHub, Recidiviz `pulse-data`, folder `recidiviz/task_eligibility/criteria/general`, https://github.com/Recidiviz/pulse-data/tree/main/recidiviz/task_eligibility/criteria/general, read with the GitHub API. File names show the dates states use (parole eligibility date, projected parole release date, full term completion date, half of the full term) and supervision criteria (at least 6 months, 15 months or 2 years on supervision, no violation report within 2 years, fines and fees balance of 0 or under $500, past the early discharge date). Read two files in full: `supervision_past_early_discharge_date.py` (a span view with start and end dates per person) and `has_fines_fees_balance_of_0.py` (its notes say clients move in and out of eligibility as invoices are issued and paid).

Money:
8. ProPublica Nonprofit Explorer API, https://projects.propublica.org/nonprofits/api/v2/organizations/852039256.json (Recidiviz Inc, EIN 85-2039256, Oakland, 501(c)(3), ruling 2021-03). Form 990 figures (tax years end in December):

| Tax year | Revenue | Gifts and grants | Program service revenue | Investment income | Expenses | Net assets at year end |
|---|---|---|---|---|---|---|
| 2024 | $24,087,441 | $16,576,962 | $5,295,509 | $2,214,617 | $15,045,727 | $65,183,442 |
| 2023 | $38,664,640 | $36,243,750 | $1,945,333 | $474,272 | $12,211,117 | $56,141,728 |
| 2022 | $29,689,525 | $28,476,228 | $1,209,075 | $3,681 | $9,487,283 | $29,688,205 |
| 2021 | $9,508,963 | $9,507,917 | $0 | $1,046 | $23,000 | $9,485,963 |

   The organization record (IRS master file data, ProPublica source dated 2026-12-18) gives tax period 2025-12 with revenue of $41,478,701 and assets of $89,430,515; the split for 2025 is not in this source yet.
   - A second "Recidiviz Inc" (EIN 82-5181074, Provo, Utah, ruling 2019-03) filed Form 990-PF returns for 2018 to 2021 (revenue $1.87 million in 2019, $9.90 million in 2020). It looks like an earlier entity, but I did not confirm how the two relate, so the primer uses only the Oakland EIN.
   - The ProPublica web page and the PDF of the return were blocked to automated reading (403 and a browser check), so I used the API, which carries the same IRS data. I did not try to get past the check.

Size of the system:
9. Bureau of Justice Statistics (BJS), Prisoners in 2023, Statistical Tables (NCJ 310197, September 2025), https://bjs.ojp.gov/document/p23st.pdf. Used: 1,254,200 people in state or federal prisons at yearend 2023; 472,300 admissions and 453,200 releases in 2023 (exact: 472,278 and 453,242); new court commitments 74% of admissions; Table 8: 350,628 new court commitments and 111,385 conditional supervision violation admissions in all, 314,602 and 105,190 for states; Table 9: about 70% of releases conditional (317,490), 106,603 unconditional. Terms and definitions page: new court commitments include probation violators; conditional supervision violations cover people returned from parole and other post-prison supervision; jurisdiction versus custody. Table 8 notes: Florida does not report prison admissions for technical violations; Virginia's 2023 admissions are based on fiscal year counts.
   - The BJS page for Prisoners in 2024 (https://bjs.ojp.gov/library/publications/prisoners-2024-statistical-tables, and the PDF path p24st.pdf) showed only a sign-in page, so 2023 is the newest prison year found.
10. BJS, Probation and Parole in the United States, 2024 (NCJ 311290, April 2026), page https://bjs.ojp.gov/library/publications/probation-and-parole-united-states-2024 and PDF https://bjs.ojp.gov/document/ppus24.pdf. Used: parole population 663,800 at yearend 2024; parole entries 314,700 and exits 329,800 in 2024; probation entries 1,558,300 and exits 1,552,600; among exits of known type, probation 57.9% completed and 17.9% incarcerated, parole 61.6% completed and 29.4% returned to incarceration; exit type unknown for 38.9% of probation exits and 25.2% of parole exits; all parole exits: 46.2% completion, 22.0% returned. Not used, because the site already has them: 3,681,900 on probation or parole and 3,030,500 on probation.
11. Council of State Governments (CSG) Justice Center, Supervision Violations and Their Impact on Incarceration, https://projects.csgjusticecenter.org/supervision-violations-impact-on-incarceration/ (2023 data; no publication date shown). Used: nearly 200,000 admissions to state prison for probation or parole violations, over 110,000 of them technical; 1 in 5 people in state prison on a given day there for a violation; about $10 billion a year, over $3 billion for technical violations. The older version, Confined and Costly, https://csgjusticecenter.org/publications/confined-costly/ (2019-06-18, 2017 data: 45% of state prison admissions from violations, nearly a quarter technical, about 280,000 people on a given day, $9.3 billion), gave the examples of technical violations (missed appointments, failed drug tests).
12. BJS, Time Served in State Prison, 2018, https://bjs.ojp.gov/library/publications/time-served-state-prison-2018 (2021-03-30): average 2.7 years, median 1.3 years, 44% of the maximum sentence. Read but cut from the primer for length.

Others in the space:
13. Equivant, home page, https://www.equivant.com/: corrections software (classification and custody management) and supervision software (case plans, workloads), plus pretrial and drug testing. The page does not name COMPAS, so the primer does not either.
14. CSG Justice Center, Justice Counts, https://justicecounts.csgjusticecenter.org/: a Bureau of Justice Assistance initiative led by the CSG Justice Center, "19 partner organizations". Recidiviz is not named on that page, so the primer does not link the two.

Press (not in the primer's sources):
15. KTTC, from Iowa Capital Dispatch, https://www.kttc.com/2026/12/14/iowas-prison-system-is-using-ai-try-reduce-recidivism/ (KTTC 2026-12-14; Iowa Capital Dispatch 2026-12-11): Iowa paid Recidiviz $680,000 between October 2025 and July 2026, from US Department of Justice grants, to "clean, centralize and standardize data" from nine prisons and other offices. It confirms the card. Cut from the primer to keep the sources at ten; it is the best public example of what a state pays and where the money comes from.

## Facts used, with dates

- About 20 state partners: 19 on the about page and in the 2025 review, "over 20" in the posting, twenty in the 2026-07-09 post (all read 2026-12-23).
- Partners beyond states: the Federal Bureau of Prisons and New York City's jails (2026-12-17 post).
- Money: government revenue covered 44% of costs (2025 review); Form 990 for 2024 as in the table; program service revenue $1.2 million (2022) to $1.9 million (2023) to $5.3 million (2024); 2025 revenue about $41.5 million, split not yet public.
- 2025 to 2026 changes: New York (2025-04), Iowa early discharge (2025-07), tablet app two states to seven plus New York City (2026-12).
- System size and flows: BJS 2023 prisons and 2024 probation and parole figures, as listed; CSG 2023 violation admissions.
- Data definitions: BJS terms (new court commitment, conditional release, unconditional release, conditional release violator, jurisdiction, custody); Recidiviz criteria for eligibility.

## Could not confirm

- What agencies pay per contract, or how prices are set: no public price list or contract was found. The Iowa figure is a press report.
- Whether program service revenue on the Form 990 is all agency contract money. It is where contract payments for services are usually reported, but some agency money may arrive as grants and sit in gifts and grants.
- The 2025 revenue split, and how the 2025 total of about $41.5 million compares with its 44% figure (the 44% is of expenses, which the master file does not give).
- How the Provo, Utah entity (EIN 82-5181074) relates to the Oakland one.
- Which offender management system vendors the partner states use. Recidiviz's public pages do not name them, and I did not search state procurement records.
- The newest prison year: BJS's Prisoners in 2024 page asked for a sign-in.
- Web search was used up for this session before this employer, so every source here was opened directly from a known address (the posting's links, BJS and CSG pages, Recidiviz's site and repository, ProPublica's API).

## Left out, and why

- Causal inference for staggered rollouts, counterfactual impact estimates, time-to-event analysis and bias in risk tools: methods items that another session covers (listed under `covers.not_covered`).
- Facts the site already has: probation and parole definitions and the 3.68 million and 3.03 million counts (topic "Public sector rules: checks, records, access and security"); First Step Act time credits and the Bureau of Prisons' 150,000+ people (same topic); recidivism rates from the 34-state study (practice question); 350,000+ people helped and 1.2 million hours (topic "Public sector money: taxes, budgets and contracts"); Colorado's 16,000+ earlier release dates, the case note tool in seven agencies and 100+ staff (topic "Public sector in 2025 and 2026: shutdowns, cuts, new rules"); AI rules (no AI to classify people).
- Time served (2.7 years, 44% of the maximum) and the Iowa payment: cut for length and the ten-source limit.
- Staff below the CEO and founders: not named. The 2025 review names others; they are left out.

## Differences from the card

- State count: the card says 19 (about page) against "over 20" (posting) and advises "about 20". The 2026-07-09 post also says twenty, and the 2025 review says 19. The primer says "about 20".
- Staff: the card says the team page shows about 109 people and the milestones post says past 100; the 2026-07-09 post says 115. Not used in the primer.
- The card's Iowa facts ($680,000, October 2025 to July 2026, Justice Department grants, nine prisons) match the KTTC article.
- The card's "$1.5 billion saved" matches the 2025 review's "Savings for states" figure, which is Recidiviz's own estimate.
- Nothing on the card looked wrong.
