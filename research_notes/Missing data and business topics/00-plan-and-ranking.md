# Missing data and business topics: plan and ranking (2026-12-23)

Working notes of the session "gaps-data-biz". The record of what was added is `research/50-gaps-data-biz-2026-12-23.md`. Each writer's notes are in the numbered files of this folder.

## Where the topics come from

The employer cards of 2026-12-23 end with a list "Missing from the site". Three indexes in `career-data/interview-prep/` collect the gaps that came up for more than one employer:

- `index-acquia-to-ellkay.md`, "Missing topics": items 2 (work tracking and no-code tools by name), 5 (iPaaS and managed ELT), 8 (feature engineering; corrected on 2026-12-23, only Capital One's bagging, random forests and XGBoost are left), 12 (Snowflake beyond SQL, data delivered by share), 17 (BI tools other than Power BI, Tableau and Looker) and 18 (running a live training session).
- `index-elevenlabs-to-oddball.md`: items 5 (sales and marketing systems from the builder's side), 7 (moving data off a legacy system), 10 (HR and benefits data), 12 (designing training and measuring adoption) and 14 (renewals and upsell across a book of accounts).
- `index-onebrief-to-vcluster.md`: enterprise integration platforms, CRM setup and administration, analytics event tracking, attribution, project tools, prioritization and intake, customer training sessions, time-to-event analysis, buying signals, and owning a book of accounts.

## Ranking: how many open applications need each topic

Counted from the cards, against the tracker `career-data/data/applications.md` on 2026-12-23 (every employer below has status Applied; a closed posting would not count). Ties are broken by the best tracker score. The tracker row number is in brackets.

| Rank | Topic | Open applications | Which |
|---|---|---|---|
| 1 | Integration platforms (iPaaS, managed ELT, system flows) | 8 | Boomi [159], Deepgram [158], Cordance customer support [174], Cordance onboarding [195], Torc [83], RFA [149], Salesforce FDE [17], RainFocus [203] |
| 2 | Work tracking, project tools, intake and prioritization | 8 | Alarm.com [69], ELLKAY [63], American Forests [88], Cordance onboarding [195], Vultr TPM [26], Tevora [95], Quest Analytics [200], Navy Federal [54] |
| 3 | CRM and sales systems from the builder's side | 6 | Lattice [178], Maven [172], Leidos [53], Shift5 [175], Roo [201], UserGems [141] |
| 4 | Running a training session, adoption | 6 | Beam [139], Cordance customer support [174], OVHcloud [28], Evolv [137], iManage [167], Solen [134] |
| 5 | Renewals and a book of accounts | 4 | Lone Wolf [176], Maven [172], Penn Foster [179], UserGems [141] |
| 6 | Moving data off a legacy system | 3 | Machinify [128], EverHealth [106], Oddball [130] |
| 7 | Analytics event tracking | 3 | Onebrief [78], RVO Health [50], Testlio [166] |
| 8 | Attribution | 3 | RVO Health [50], UserGems [141], Roo [201] |
| 9 | Snowflake beyond SQL, data shares | 2 | Bold Orange [84], Dune [59] |
| 10 | Buying signals | 2 | UserGems [141], Telnyx [156] |
| 11 | Other BI tools (Domo, Hex) | 2 | Acquia [148], Coinbase [51] |
| 12 | HR and benefits data | 2 | Hilton [68], Maven [172] |
| 13 | Time-to-event analysis | 2 | Recidiviz [35], Roo [201] |
| 14 | Tree models (bagging, random forests, XGBoost) | 1 | Capital One [42] (the Dataiku part is now covered by `sol-dsml`) |

The site files list the sections in this order.

## Job families of the cards (study sheet named in each card)

- implementation: Beam, Cordance onboarding, Evolv, iManage, Lone Wolf, Machinify, Maven, Oddball, Penn Foster, Solen, Torc, UserGems
- fde: OVHcloud, Salesforce, Telnyx
- solutions: Dataiku, Dune
- gtm: Lattice
- support: Cordance customer support, RainFocus, Vultr FDE
- devops: RFA
- pm: Alarm.com, Navy Federal, Quest Analytics, Tevora, Vultr TPM
- bizops: ELLKAY, Leidos, Roo, Shift5
- data-analyst: Acquia, Hilton, Recidiviz, RVO Health, Testlio
- data-sci: Capital One
- data-eng: American Forests, Bold Orange, Boomi, EverHealth
- ai-eng: Deepgram
- analytics-eng: Coinbase, Onebrief

Roles follow from the families: implementation, fde, solutions and gtm to `solutions`; support to `support`; devops to `devops`; pm to `pm`; bizops, data-analyst and data-sci to `analyst`; data-eng and ai-eng to `data-ai`; analytics-eng to `bi-ae`.

## Subjects

| Topic key | Quiz topic | Subject | Group |
|---|---|---|---|
| ipaas | ipaas | ipaas (new) | System and solution design, after "Connect two systems" |
| worktools | pmtools | pm-tools (new) | Projects and programs |
| intake | intake | pm-intake (new) | Projects and programs |
| crm | crmadmin | crm-admin (new) | Business knowledge, after "CRM data" |
| signals | salesops | gtm-build (existing) | Business knowledge |
| attrib | attribution | attribution (new) | Business knowledge |
| events | events | events (new) | Data and analytics, after "Data quality" |
| training | training | training (new) | Working with customers, after "Explain it in plain words" |
| renewals | renewals | renewals (new) | Working with customers, after the technical account manager subject |
| tte | timetoevent | time-to-event (new) | Data and analytics, after "Statistics and experiments" |
| hrdata | hrdata | hr-data (new) | Business knowledge |
| bitools | bitools | bi-other (new) | Data and analytics, after "Tableau and Looker" |
| snowflake | snowflake | snowflake-more (new) | Data and analytics, after "Warehouses: speed and cost" |
| legacy | legacymove | legacy-move (new) | Data and analytics |
| trees | dsml | ml (existing) | AI systems |

## How the work was split

Eight writers ran in parallel, one per group of topics, with one shared brief (kept outside the repository). Each wrote a draft part, checked by a script for shape and writing rules, and its own notes file here. A merge script turned the parts into the four site files, so every section has the same parts in the same order.

## Sibling sessions checked

- gaps-health-risk (research/51) takes healthcare claims, fraud, audits and privacy laws. It leaves eligibility files, benefits enrollment data and COBOL or mainframe files to this work.
- gaps-industries (research/52) takes the industry subjects (`ind-*`), shipping data and trade risk.
- No file name, id or subject clashes with either.

## State at the end of 2026-12-23

5 of the 14 topics are on the site: integration platforms, customer training, renewals and a book of accounts, time to event, and tree models. The other 9 have no draft, because 7 of the 8 writers stopped at the account's weekly usage limit at about 18:00 (resets 2026-12-30, 1 PM Eastern). `research/50-gaps-data-biz-2026-12-23.md` has the record, and the notes for the finished topics are in the files 01, 05, 06 and 08 of this folder.
