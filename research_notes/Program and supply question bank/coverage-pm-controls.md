# Coverage check: study site against reported questions for program, project, TPM, controls, scheduler, Procore and data center roles (2026-12-23)

Status: complete (2026-12-23).

## How this check was done

- Inputs, all in this folder: `pm-tpm-questions.md` (106 dated rows, plus undated and older items), `controls-dc-questions.md` (C01 to C98 candidate rows, R01 to R37 recruiter and vendor rows, O01 to O16 older rows), `depth-standards-and-postings.md` (depth levels 1 to 5), `00-site-inventory-before.md`.
- Site files read: `site/data/guide/pm.js`, `guide/dc-capacity.js`, `guide/dc-tech.js`, the design guide (`site/data/interview/design-*.js`), `behavioral.js`, `subjects.js`, and the quiz, term and exercise files under `site/data/q/`, `site/data/t/` and `site/data/scen/`. Before any row was scored Missing, the whole `site/data` folder was searched for its key words.
- Scores:
  - **Covered**: the site answers at the depth asked, including the reported follow-ups.
  - **Shallow**: the topic is on the site, but not at that depth, or the follow-ups are not answered.
  - **Missing**: nothing on the site answers it.
- Behavioral questions (marked "(B)" after the question) are scored against the prompts in `behavioral.js`. A prompt with look-for and avoid guidance of the same type counts as Covered. When the only matching prompt belongs to another role (not pm, dc-capacity or all), the row is still Covered, and the note says "Flag", because the cheap fix is to tag that prompt for pm.
- TPM system design questions are scored against the design guide (`interview.html?guide=design`), and the row names the topics that answer it. The design guide is written for solutions and forward deployed rounds. It teaches the method and the building blocks (structure, clarify, numbers, queue, cache, batch, app, recovery and more), but it has no worked classic product prompts. So a product prompt is Shallow when the method and blocks apply but no worked example exists, and Covered only when a topic answers the prompt itself.
- How site items are named: a guide section id with the block heading in parentheses, such as `pm-planning (Worked example: critical path)`; a design guide topic as `design: golive`; a subject as its id with "subject" after it; an exercise, quiz or prompt by its id (`pm-j02`, `cs-01`, `pm-s04`).
- Role and source codes in the tables:
  - Roles: TPM; PM for program and project manager; Impl for implementation project manager.
  - Sources: CR is a candidate report (Glassdoor, Medium or Blind, mostly seen through search summaries). VC is a candidate experience posted on a vendor site. VL is a vendor question list. PB is a practitioner blog.

## 1. pm-tpm-questions.md, dated rows (counted)

### Part A: technical, functional and case questions

| id | Short question | Topic | Role, source | Best site item | Score | What is missing |
|---|---|---|---|---|---|---|
| 1 | Plan a program to repair a city's roads | Program sense | TPM, VL | pm-planning (From charter to schedule; Work breakdown structure); pm-w04; pm-p07 | Shallow | No worked program-sense case that starts from a vague brief: goals, phases, metrics, risks, first steps |
| 2 | A framework for heavy requirement changes that keeps quality | Scope and change | TPM, VL | pm-risk (Change control); pm-stakeholders (Saying no or negotiating scope); pm-r02 | Covered | The quality guard (acceptance criteria, test gates) is only implied |
| 3 | A backend that records a listen after 30 seconds | System design | TPM, VL | design: structure, numbers, queue, idempotency, batch | Shallow | Method only; no worked event-counting example (one count per user and track, late events) |
| 4 | Real-time anomaly detection on system metrics | System design | TPM, VL | design: batch, queue; monitoring subject; quiz obs-09 | Shallow | No worked design: baselines, fixed thresholds against learned ones, alert noise |
| 5 | An ad filter that uses predictive models against election interference | System design | TPM, VL | design: aieval, guardrails, batch | Shallow | No classifier pipeline: labels, review queue, cost of a false block, appeals |
| 6 | A streaming pipeline for viewing metrics that loses nothing in spikes | System design | TPM, VL | design: queue, idempotency, retries, pipeline; q/streaming and t/streaming (replication, acks) | Covered | |
| 7 | What makes a design review work, and how often to hold one | Technical process | TPM, VC | pm-delivery (Milestone gates in a hybrid program) | Shallow | No design review item: entry criteria, who attends, the decision record, cadence by phase |
| 8 | Take a product from concept to production, then work with suppliers | Program sense | TPM, VC | design: golive; pm-delivery (Milestone gates in a hybrid program); pm-vendors (The vendor lifecycle) | Shallow | Hardware build stages (prototype, EVT, DVT, PVT, ramp) and supplier readiness are missing |
| 9 | Two vendors offer similar parts with different distribution: pick one | Vendor management | TPM, VC | pm-vendors (Evaluating bids on more than price; Scorecards, late suppliers and single sources); dcc-m01 | Covered | |
| 10 | Impedance formula, power relations, then debug a circuit board | Technical fundamentals | TPM, VC | pm-datacenter (Units that trip people up); dcc-power (Units and the 80% rule) | Shallow | Watts equal volts times amps is there; impedance, Ohm's law and board debugging are missing |
| 11 | Design an airline booking system | System design | TPM, VC | design: datamodel, idempotency, cache, app | Shallow | No seat hold or double-booking example |
| 12 | Design a data pipeline | System design | TPM, VC | design: pipeline | Covered | |
| 13 | An overview of master data management technologies | Technical fundamentals | TPM, VC | none; the phrase appears in passing in dc-capacity and bi-topics-3 | Missing | No MDM item: golden record, match and merge, data stewards, hub styles |
| 14 | Write SQL stored procedures; code a palindrome check | Technical fundamentals | TPM, VC | db guide (stored procedures named); code-puzzle subject | Shallow | Stored procedures are named, not taught; the palindrome is not worked (the two-pointer pattern is) |
| 15 | Your favorite product and how you would improve it | Product sense | TPM, VC | none (one line in t/ba) | Missing | No product sense method: user, pain, goal metric, options, trade-off |
| 16 | Your quality control process | Technical process | PM, VL (borderline date) | dcc-ie (Lean, Six Sigma and control charts); dcc-qmsr; pm-vendors (Submittals, change orders and acceptance) | Shallow | No quality plan for a PM: QA against QC, acceptance criteria, inspections, defect tracking |
| 17 | Design a recommendation news feed | System design | TPM, VL | design: structure, cache, queue, batch | Shallow | No feed example (build the feed when a post is written or when it is read; ranking) |
| 18 | Build an anomaly detection solution | System design | TPM, VL | as row 4 | Shallow | As row 4 |
| 19 | Graph algorithms and live data for an arrival time estimate | System design | TPM, VL | none; "shortest path" appears only for network routing in q/netdeep | Missing | No shortest-path or arrival-time content |
| 20 | Monitor hardware health and trigger a part replacement | System design | TPM, VL | dct-hw (The BMC); dct-diag; design: queue, debug | Shallow | Domain facts exist for dc-tech; no design: telemetry, failure rules, ticket, spares, technician dispatch |
| 21 | A message system with persistence, replication and recovery | System design | TPM, VL | design: queue, retries, recovery; q/streaming and t/streaming (replication factor, acks) | Covered | |
| 22 | Keep data governance from slipping as new sources arrive | Technical fundamentals | TPM, VL | design: security; quality subject; t/modeling (one term) | Shallow | No governance process: owners, a catalog, classification at intake, checks in the pipeline |
| 23 | The technical design of a program you owned, and why | Technical retrospective | TPM, VL | design: ownproject, defense; why-that subject | Covered | |
| 24 | Elevator control for 100 floors; a hospital against a condo | System design | TPM, VL | design: clarify, structure | Shallow | No dispatch logic or priority modes (emergency, peak hours) |
| 25 | A communication model that aligns teams without flooding them | Status and communication | TPM, VL | pm-stakeholders (Communication plan; Status report structure); pm-w01 | Covered | |
| 26 | Build a programmatic ad exchange | System design | TPM, VL | design: numbers, queue, cache | Shallow | No auction flow, latency budget or bid logging |
| 27 | A live streaming platform for audio and video | System design | TPM, VL | design: app, cache; CDN in the network guide | Shallow | No ingest, transcode and delivery example |
| 28 | Design a travel website | System design | TPM, VC | design: app, datamodel, cache | Shallow | No search and booking example with outside inventory |
| 29 | A complex program: stakeholders, team, escalations, priorities | Program walkthrough | TPM, VC | pm-s01; pm-w04; pm-risk (Escalation thresholds) | Covered | |
| 30 | What WhatsApp should ship next; raise adoption in developing markets | Product sense | TPM, CR | none | Missing | No product sense or adoption-metric item |
| 31 | Program sense: roadmaps, budgets, resources, shifting goals | Program sense | TPM, CR | pm-delivery (A release plan across several teams); pm-capex; pm-planning (Resource leveling) | Shallow | No roadmap item: themes, dependencies, re-planning when goals move |
| 32 | Observability for production backends | Technical fundamentals | TPM, VL | monitoring subject (devops guide); q/obs | Covered | It lives in devops and is not linked from the pm path |
| 33 | Capacity planning and leveling with hard deadlines and few hours | Resources and capacity | TPM, VL | pm-planning (Resource leveling); pm-delivery (Velocity and forecasting); pm-j02 | Covered | |
| 34 | Spread critical news across time zones and separate teams | Status and communication | TPM, VL | pm-stakeholders (Communication plan) | Shallow | No practice for working apart: written decisions, overlap hours, handoff notes |
| 35 | Best end-to-end delivery, with team conflict and result | Program walkthrough | TPM, VL | pm-s01; pm-stakeholders (Influence without authority and team conflict) | Covered | |
| 72 | A global software deployment system; then failure, latency, rollback | System design | TPM, CR | design: golive, recovery; release subject (support-deploy) | Covered | The release content sits under support; no link from the pm path |
| 73 | What happens when you type a URL | Technical fundamentals | TPM, CR | open subject (support guide) | Covered | |
| 74 | Design an elevator (product design) | System design | TPM, CR | design: clarify | Shallow | As row 24 |
| 75 | A product has a high return rate: diagnose with metrics | Metrics and data | TPM, CR | bizcase subject; pm-m06 | Covered | |
| 76 | A recommendation system, with trade-offs | System design | TPM, PB | design: batch, cache, aieval | Shallow | No recommendation content: candidates, ranking, cold start |
| 77 | Architecture of a major initiative and how teams were set up | Technical retrospective | TPM, VL | design: ownproject; pm-delivery (A release plan across several teams) | Covered | |
| 78 | An online shopping platform | System design | TPM, VL | design: app, datamodel, idempotency | Shallow | No cart, stock and checkout example |
| 79 | Move users to an API that breaks backward compatibility | Migration | TPM, VL | design: apidesign, migrate | Covered | |
| 80 | Find the break-even, then a timeline with metrics; inputs change mid-case | Business case | TPM, VL | quiz cs-01; bizcase subject; design: numbers | Shallow | Break-even sits in the analyst case set only; no practice redoing numbers aloud when an input changes |
| 81 | An app store, with the database choice and structure | System design | TPM, VL | design: datamodel, basics, app | Shallow | The database choice is taught; the app store itself is not |
| 82 | Track and cut engineering risks before they hit the critical path | Risk | TPM, VL | pm-risk (The risk register; Responses to threats; Escalation thresholds); pm-m04; pm-w03 | Covered | |
| 83 | Estimate a new project with no past records | Estimation | PM, VL (borderline date) | pm-planning (Estimating; Three-point (PERT) estimate) | Shallow | No method for estimates without data: expert judgment, ranges, a spike, points to re-estimate |
| 84 | Your process for closing out a project | Life cycle | PM, VL (borderline date) | pm-risk (Decision log and lessons learned); turnover term in pm-dcbuild | Shallow | No closeout list: acceptance, handover, financial and contract close, release the team, archive |
| 85 | Handle scope creep | Scope and change | PM, VL (borderline date) | pm-stakeholders (Saying no or negotiating scope); pm-risk (Change control); pm-j04 | Covered | |
| 86 | Your experience with end-to-end delivery | Life cycle | PM, CR | pm-delivery (Program, project and life cycle); pm-s01 | Covered | |
| 87 | Experience with budgets, timelines and group projects | Budget and cost | PM, CR | pm-capex (Track the budget every month); pm-cost; pm-s01 | Covered | |
| 88 | The most technically complex project, and why | Technical retrospective | TPM, VC (Amazon) | pm-s01; design: ownproject | Covered | |

### Part B: situational questions, and behavioral questions that test a program skill

| id | Short question | Topic | Role, source | Best site item | Score | What is missing |
|---|---|---|---|---|---|---|
| 36 | A big bug the day before release | Launch decision | PM, VL (borderline date) | design: golive (the go-back number); pm-p04; pm-r03 | Covered | |
| 37 | Conflicting mandates: find the real priority | Stakeholders | TPM, VL | pm-stakeholders (RACI and decision roles; Running a meeting that decides); pm-j02 | Covered | |
| 38 | Raised a team's maturity with agile, reporting or a protocol (B) | Agile and process | TPM, VL | pm-s08; pm-delivery | Covered | |
| 39 | Took over a critical workstream with no owner (B) | Ownership | TPM, VL | pm-s12 | Covered | |
| 40 | Switched between programs and changed your technical depth (B) | Ownership | TPM, VL | none | Missing | No prompt on switching context or changing depth |
| 41 | An underperforming teammate | People problems | TPM, VC | pm-stakeholders (Influence without authority and team conflict) | Shallow | Covers conflict between teams; nothing on one person who underperforms when you are not their manager |
| 42 | Prioritize competing priorities | Prioritization | TPM, VC | pm-j02; dcc-b15; MoSCoW in t/ba and q/ba | Shallow | No PM method (impact, urgency, critical path, cost of delay); the methods sit in the BA files |
| 43 | Not enough data to decide | Ambiguity | TPM, VC | pm-s10; sup-b10 | Covered | |
| 44 | Work across time zones and keep the schedule | Status and communication | TPM, VC | pm-stakeholders (Communication plan) | Shallow | As row 34 |
| 45 | Your team faced a similar problem before | Lessons learned | TPM, VC | pm-risk (Decision log and lessons learned) | Covered | |
| 46 | Technical judgment that changed a project's direction (B) | Technical retrospective | TPM, VC | pm-s05; dcc-b11; design: ownproject | Covered | |
| 47 | Saying no to stakeholders | Stakeholders | TPM, VC | pm-stakeholders (Saying no or negotiating scope); pm-w02 | Covered | |
| 48 | A time data failed you (B) | Metrics and data | TPM, VC | dcc-b04; dcc-b09; pm-s05 | Covered | Flag: the closest prompts are dc-capacity ones |
| 49 | Changed strategy when stakeholders disagreed (B) | Scope and change | TPM, VC | pm-s11; pm-s04 | Covered | |
| 50 | A difficult stakeholder (B) | Stakeholders | TPM, VC | p05 (solutions); pm-s03 | Covered | Flag: the difficult-person prompt is a solutions one |
| 51 | A conflict with engineers (B) | Conflict | TPM, VC | pm-j06; ana-b13; pm-stakeholders (team conflict) | Covered | |
| 52 | How you use AI in your own life (B) | AI use | TPM, VC | ai-tools subject; sup-b07 | Covered | Flag: not on the pm path |
| 53 | Business pushes a new requirement while engineering keeps hitting the same bugs | Prioritization | TPM, VL | pm-j04; sup-b05 | Shallow | No item weighing new work against repeat defects or tech debt |
| 54 | Deliverables change sharply after launch: keep speed and morale | Scope and change | TPM, VL | pm-risk (Change control); pm-delivery (Velocity and forecasting) | Shallow | Re-planning after launch and team morale are not covered |
| 55 | Put numbers on future threats; act on early data to save a launch | Risk | TPM, VL | pm-risk (Scoring); pm-s07 | Shallow | Scoring is probability times impact only; no expected cost, schedule range or leading indicators |
| 56 | A technical failure you diagnosed with engineering (B) | Technical retrospective | TPM, VL | pm-r03; incident guide; design: debug | Covered | |
| 57 | Owned a project you were not first responsible for (B) | Ownership | TPM, VL | pm-s12; pm-r01; pm-hiring (Say it in 60 seconds) | Covered | |
| 58 | A large feature set with half the headcount and rigid stakeholders | Resources and capacity | TPM, VL | pm-j02; pm-stakeholders (Saying no or negotiating scope); pm-planning (Shortening the schedule) | Covered | |
| 59 | A major decision you made without consulting anyone (B) | Ambiguity | TPM, VL | none | Missing | No prompt on deciding alone: when it is right, and how you told people after |
| 60 | The hardest technical program, and decisions you made yourself (B) | Technical retrospective | TPM, VL | pm-s01; design: ownproject | Covered | |
| 61 | A new business request against a stream of repeat bugs | Prioritization | TPM, VL | as row 53 | Shallow | As row 53 |
| 62 | The most complex project you led (B) | Program walkthrough | TPM, VC | pm-s01 | Covered | |
| 63 | Working on a cross-functional team (B) | Stakeholders | TPM, VC | pm-s03; dcc-b06 | Covered | |
| 64 | Negotiated a win-win (B) | Stakeholders | TPM, VL | dcc-b18; dcc-negotiate | Covered | Flag: a dc-capacity prompt only |
| 65 | A process change you drove from the ground up (B) | Agile and process | TPM, VL | pm-s08 | Covered | |
| 66 | Two departments deadlocked over who owns a deliverable | Conflict | TPM, VL | pm-stakeholders (RACI and decision roles; team conflict); pm-p06 | Covered | |
| 67 | A high-visibility project missed its targets (B) | Failure | TPM, VL | pm-s09; pm-s02 | Covered | Flag: the prompts are about a mistake or a slip, not a missed program goal |
| 68 | Keep expectations realistic when priorities change | Scope and change | TPM, VL | pm-stakeholders (Saying no or negotiating scope); pm-risk (Change control) | Covered | |
| 69 | Raised standards on a hardware sync under a tight deadline (B) | Team performance | TPM, VL | dcc-b10; cb-08 | Covered | Flag: no pm raise-the-bar prompt |
| 70 | A major setback and how you overcame it (B) | Failure | PM, VL (borderline date) | pm-s02; pm-s09 | Covered | |
| 71 | How you handle difficult situations | Conflict | PM, CR | pm-s02; pm-j01 to pm-j08 | Covered | |
| 89 | Prioritize tasks in a complex project | Prioritization | TPM, VL | pm-planning (Worked example: critical path); pm-j02 | Shallow | As row 42 |
| 90 | Rescue a project a quarter behind, with no alignment and half the outside capacity gone | Delay and recovery | TPM, VL | pm-delay (Recover the time); pm-r01; pm-j01; pm-planning (Shortening the schedule) | Covered | |
| 91 | Limit the slip when the team will miss a date | Delay and recovery | TPM, VL | pm-delay (Recover the time; Report it); pm-s02 | Covered | |
| 92 | Forced to prioritize several projects (B) | Prioritization | TPM, VL | dcc-b15 | Covered | Flag: the urgent-requests prompt exists only for dc-capacity |
| 93 | A team member hurts morale and delays the project | People problems | TPM, VL | pm-stakeholders (team conflict) | Shallow | As row 41 |
| 94 | A shipped program disappoints the client | Customer expectations | TPM, VL | p05; sup-b17; onboarding subject (sol-cs) | Covered | Flag: other roles' prompts |
| 95 | A project missed its KPIs: what went wrong (B) | Failure | TPM, VL | pm-s09; pm-s02 | Covered | Flag: as row 67 |
| 96 | Data behind a key program decision (B) | Metrics and data | TPM, VL | pm-s05 | Covered | |
| 97 | Coworkers or staff who resist change | Change management | PM, CR | pm-s08 (one look-for line on adoption) | Shallow | Nothing on why people resist and what to do: involve them early, pilot, lower their cost |
| 98 | Build trust with someone who doubts your expertise | Stakeholders | PM, CR | pm-s03 | Shallow | No item on earning credibility: listen first, small proof, admit what you do not know |
| 99 | How you handle conflict | Conflict | PM or TPM, CR | pm-stakeholders (team conflict); ana-b13; pm-j06 | Covered | |
| 100 | How you handled a difficult situation | Conflict | PM, CR | pm-s02; pm-j01 to pm-j08 | Covered | |
| 101 | A difficult customer and how you resolved it (B) | Customer expectations | Impl, CR | p05; sup-b17 | Covered | Flag: other roles' prompts |
| 102 | Problems you solved, and why those solutions | Technical retrospective | PM, CR | pm-s01; why-that subject | Covered | |
| 103 | How you use AI at work, and how you manage a team (B) | AI use | PM, CR | ai-tools subject | Shallow | The AI half is covered; the management-style half is missing |
| 104 | A time you failed; about three follow-ups per answer (B) | Failure | TPM, CR | pm-s09; sef-p05 | Covered | Flag: no follow-up ladder for a 20-minute deep dive |
| 105 | A time you disagreed with leadership (B) | Conflict | TPM, VC (Amazon) | pm-s04; dcc-b13 | Covered | |
| 106 | A time you influenced a technical decision (B) | Stakeholders | TPM, VC (Amazon) | pm-s03; pm-s04 | Covered | |

### Undated and older pm-tpm items (scored, not counted in the roll-ups)

One row per item in the "Undated or older" lists of `pm-tpm-questions.md`, sections 1 and 2. They are scored the same way but kept out of every count below.

| Item | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| U01 | Google TPM: design Street View with 1,000 cars | System design | design: structure, numbers, batch | Shallow | Method only |
| U02 | Google TPM: doctors upload X-rays and get ML results | System design | design: aieval, guardrails, security | Shallow | No worked medical-image flow |
| U03 | Google TPM: build metrics for a project and measure success | Metrics and data | pm-cost (Choosing KPIs) | Covered | |
| U04 | Google TPM: plan the rollout of an ML feature | Launch | design: golive, aieval | Covered | |
| U05 | Google TPM: an ambiguous problem trading scale, cost and reliability | System design | design: structure, numbers, pushback | Covered | |
| U06 | Google TPM: walk through a program's life cycle | Life cycle | pm-delivery (Program, project and life cycle) | Covered | |
| U07 | Google TPM: explain a technical topic to an executive | Status and communication | pm-stakeholders (Writing for executives); dcc-b22 | Covered | |
| U08 | Google TPM: upgrade software across a fleet of machines | System design | release subject; design: golive | Covered | |
| U09 | Meta TPM: replace faulty parts in a data center | System design | as row 20 | Shallow | As row 20 |
| U10 | Meta TPM: your product's architecture, then its analytics | Technical retrospective | design: ownproject | Covered | |
| U11 | Meta TPM: design Instagram | System design | design: app, cache, datamodel | Shallow | No photo upload and feed example |
| U12 | Meta TPM: requirements change mid-design | Scope and change | pm-risk (Change control) | Covered | |
| U13 | Microsoft TPM: scale security work without more people; a threat model exercise | Security | design: security | Missing | No threat modeling anywhere |
| U14 | Microsoft TPM: IaaS, PaaS and SaaS | Technical fundamentals | none (IaaS has no hit; SaaS appears only in other contexts) | Missing | No cloud service model item |
| U15 | Microsoft TPM: design a kitchen | System design | design: clarify | Shallow | Method only |
| U16 | Microsoft PM: an elevator, then where three idle cars should wait | System design | design: clarify | Shallow | As row 24 |
| U17 | Capital One TPM: security risks and a threat analysis framework | Security | design: security | Missing | As U13 |
| U18 | Capital One TPM: infrastructure for an online university | System design | design: app, signin | Shallow | Method only |
| U19 | Capital One TPM: the payments industry and the employer's place in it | Domain | analyst and support-interviews guides (card networks) | Shallow | Not on the pm path |
| U20 | Capital One TPM: design a metrics dashboard | Metrics and data | bi guide | Shallow | Not on the pm path |
| U21 | Accenture PM: MS Project best practices | Tools | none (named once in behavioral.js employer notes) | Missing | No MS Project item |
| U22 | JPMorgan PM: the agile development process | Agile and process | pm-delivery (Scrum events; Kanban basics) | Covered | |
| U23 | JPMorgan PM: a project fell behind, what you did | Delay and recovery | pm-delay (Recover the time) | Covered | |
| U24 | Implementation: have you worked on data migration | Migration | design: migrate; t/deploy term | Shallow | Mapping and cleansing not taught |
| U25 | Implementation: projects that did not turn out well | Failure | pm-s09 | Covered | |
| U26 | Implementation: your first 30, 60 and 90 days | Onboarding to a job | hire-topics-1 (90-day questions to ask); se-topics-2 | Shallow | No 30-60-90 plan for a PM |
| U27 | Implementation lists: your end-to-end method for a B2B SaaS rollout | Implementation | onboarding subject (sol-cs) | Covered | |
| U28 | Implementation lists: you inherited a troubled implementation | Ownership | pm-r01 | Covered | |
| U29 | Implementation lists: the CRM integration fails in UAT a week before go-live | Launch | sol-j07; ana-j03; design: crm | Covered | |
| U30 | Implementation lists: change requests mid-sprint threaten go-live | Scope and change | pm-j04 | Covered | |
| U31 | Implementation lists: a hard go-live date or exit criteria | Launch | design: golive; sef-j04 | Covered | |
| U32 | Implementation lists: data migration takes twice as long against a hard date | Migration | design: migrate | Shallow | No re-plan for a slow migration (trial loads, cut scope, phased cutover) |
| U33 | Implementation lists: map, cleanse, validate and cut over data | Migration | design: migrate, reconcile | Shallow | Mapping and cleansing steps missing |
| U34 | Implementation lists: agree outcomes, timeline and SOW up front | Vendor management | pm-vendors (What a statement of work contains) | Covered | |
| U35 | PM pages: manage scope creep | Scope and change | pm-stakeholders (Saying no or negotiating scope) | Covered | |
| U36 | PM pages: a project behind schedule | Delay and recovery | pm-delay | Covered | |
| U37 | PM pages: a project not on time, budget or scope (B) | Failure | pm-s02 | Covered | |
| U38 | Older: Microsoft TPM 30, 60 and 90 day ramp plan | Onboarding to a job | as U26 | Shallow | As U26 |
| U39 | Older: Microsoft TPM, how you organize your work and your team | Leadership | none | Missing | No leadership or management style item |
| U40 | Older: Microsoft TPM, design a product feature | Product sense | none | Missing | As row 15 |
| U41 | Older: Microsoft and Meta TPM technical deep dive or retrospective | Technical retrospective | design: ownproject | Covered | |
| U42 | Google TPM: joined at 25 percent done with 75 percent of resources spent | Budget and cost | pm-cost (Formulas; Other EAC forms and TCPI) | Covered | |
| U43 | Google TPM: found an inefficiency midway (B) | Agile and process | pm-s08 | Covered | |
| U44 | Google TPM: a project lacked key information (B) | Ambiguity | pm-s10 | Covered | |
| U45 | Google TPM: a release that hurt another team (B) | Failure | pm-s09; pm-r03 | Covered | |
| U46 | Google TPM: run a remote project without meeting the team | Status and communication | pm-stakeholders (Communication plan) | Shallow | As row 34 |
| U47 | Google TPM: a project missed the client's expectations (B) | Customer expectations | p05 | Covered | Flag: solutions prompt |
| U48 | Meta TPM: restructure a program after many changes | Ownership | pm-r01 | Covered | |
| U49 | Meta TPM: forced to prioritize several projects (B) | Prioritization | dcc-b15 | Covered | Flag: dc-capacity prompt |
| U50 | Microsoft TPM: a calculated risk when speed mattered (B) | Risk | pm-p03; pm-s07 | Covered | |
| U51 | Microsoft TPM: an end-to-end program you managed (B) | Program walkthrough | pm-s01 | Covered | |
| U52 | Capital One TPM: a big delay comes up | Delay and recovery | pm-delay | Covered | |
| U53 | Capital One TPM: how you managed technical risks | Risk | pm-risk | Covered | |
| U54 | Capital One TPM: running several cross-functional teams at once | Resources and capacity | pm-delivery (A release plan across several teams) | Covered | |
| U55 | Verizon: a tough situation with stakeholders (B) | Stakeholders | pm-s03 | Covered | |
| U56 | Verizon: a difficult co-worker (B) | Conflict | ana-b13; cc-03 | Covered | Flag: other roles' prompts |
| U57 | Verizon, older: went over a budget and what you learned (B) | Budget and cost | dcc-b09; pm-capex | Covered | |
| U58 | Verizon, older: timelines with constrained resources | Resources and capacity | pm-j02 | Covered | |
| U59 | Verizon, older: two teams struggling to deliver a feature | Stakeholders | pm-j02; pm-s03 | Covered | |
| U60 | JPMorgan: a team member who is not engaged | People problems | pm-stakeholders (team conflict) | Shallow | As row 41 |
| U61 | JPMorgan: difficult team members | People problems | as U60 | Shallow | As row 41 |
| U62 | SAIC: conflict between the design team and contractors | Conflict | pm-stakeholders (team conflict); pm-changes (From event to change order) | Covered | |
| U63 | Booz Allen, older: project demands against client expectations | Stakeholders | pm-stakeholders (Saying no or negotiating scope) | Covered | |
| U64 | Meta PM: about to miss a deadline (B) | Delay and recovery | pm-s02 | Covered | |
| U65 | Meta PM: pushback from a team | Stakeholders | pm-s03; pm-j06 | Covered | |

## 2. controls-dc-questions.md (counted rows: C01 to C98 and R01 to R37)

Role codes here: Ctrl for project controls, scheduler, planner and cost roles; Procore; DC for data center construction, facilities, capacity and commissioning roles. Source codes: C rows are candidate reports (reviews or question pages, seen as snippets); R01 to R30 are recruiter guides and R31 to R37 a consultancy's vendor list.

### 2a. Candidate-reported questions (C rows)

| id | Short question | Topic | Role | Best site item | Score | What is missing |
|---|---|---|---|---|---|---|
| C01 | Define the critical path and how it is calculated | Critical path and CPM | Ctrl | pm-planning (Worked example: critical path); quizzes plan-07 to plan-10; pm-m01 | Covered | |
| C02 | Do you value schedule health checks, and why | Schedule health | Ctrl | pm-p6 (Checking a schedule's health) | Covered | |
| C03 | Free float against total float | Float | Ctrl | pm-planning (Worked example: critical path); pm-p6 (Critical path in P6: float or longest path) | Covered | |
| C04 | How you build the critical path in P6 | Critical path and CPM | Ctrl | pm-p6 (Critical path in P6: float or longest path) | Covered | Knowledge only; there is no hands-on P6 file |
| C05 | When you last built a baseline schedule | Baselines | Ctrl | pm-planning (Milestones, baselines and change control); pm-p6 (The parts of a P6 project) | Covered | |
| C06 | What the critical path means | Critical path and CPM | Ctrl | as C01 | Covered | |
| C07 | How you accelerate a schedule | Compression and what-if | Ctrl | pm-planning (Shortening the schedule) | Covered | |
| C08 | Have you used what-if analysis | Compression and what-if | Ctrl | pm-delay (Measure the impact: a time impact analysis, done in a copy) | Covered | |
| C09 | Your P6 workflow and how you work with field teams | P6 use | Ctrl | pm-p6 (A monthly update, step by step) | Covered | Field coordination (look-ahead with superintendents) is thin |
| C10 | P6, past construction work and controls questions | P6 use | Ctrl | pm-p6; pm-changes | Covered | |
| C11 | How familiar you are with P6 and whether you can make it work | P6 use | Ctrl | pm-p6 (Say it in 60 seconds; If the interview has a practical test) | Covered | |
| C12 | Have you had P6 training | P6 use | Ctrl | pm-p6 (Say it in 60 seconds) | Shallow | No note on training routes or how to answer "no formal training" |
| C13 | Experience with Primavera P6 | P6 use | Ctrl | pm-p6 (Say it in 60 seconds) | Covered | |
| C14 | Schedules and Primavera knowledge | P6 use | Ctrl | pm-p6 | Covered | |
| C15 | Engineering, procurement and construction (EPC) sequencing in P6 | P6 use | Ctrl | pm-dcbuild (What drives the schedule); dcc-c08 | Shallow | Data center long-lead logic exists; no EPC phase logic (engineering deliverables feed procurement, then construction) |
| C16 | You cannot get correct update data from others | Update data | Ctrl | pm-p6 (A monthly update, step by step) | Shallow | No method for bad inputs: check against field walks and daily reports, show the gap, escalate |
| C17 | Many PMs want immediate schedule updates | Update data | Ctrl | dcc-b15; pm-stakeholders (Communication plan) | Shallow | No item on a fixed update cycle and triage of urgent requests for a scheduler |
| C18 | A material shortage | Supply constraints | Ctrl | dcc-mrp (Working the shortage report); pm-dcbuild (When equipment is late); pm-j01 | Covered | |
| C19 | Do you build resource-loaded schedules | Resource loading | Ctrl | pm-planning (Resource leveling) | Shallow | No resource or cost loading in P6 (resources, curves, histograms) |
| C20 | Which KPIs drive the schedule, impact, mitigation | Schedule KPIs | Ctrl | pm-p6 (Checking a schedule's health: BEI, CPLI); pm-cost (Choosing KPIs) | Shallow | No scheduler KPI set: float erosion, critical path changes, finish date trend |
| C21 | When and how you change the initial baseline | Baselines | Ctrl | pm-planning (Milestones, baselines and change control); baseline term in t/planning | Shallow | Only "rare, through change control"; no criteria or P6 steps |
| C22 | Sudden changes during the project | Change control | Ctrl | pm-risk (Change control); pm-delay (Measure the impact) | Covered | |
| C23 | When a re-baseline is needed | Baselines | Ctrl | as C21; pm-r02 | Shallow | As C21 |
| C24 | Forecasting approaches | Cost forecasts | Ctrl | pm-cost (Formulas; Other EAC forms and TCPI); dcc-forecast | Covered | |
| C25 | Delay analysis questions | Delay and recovery | Ctrl | pm-delay (Measure the impact: a time impact analysis) | Shallow | Only TIA; no windows, as-planned against as-built, or concurrent delay |
| C26 | Handle a delayed project | Delay and recovery | Ctrl | pm-delay (Recover the time; Report it) | Covered | |
| C27 | A time you missed a deadline (B) | Behavioral | Ctrl | pm-s02; dcc-b02 | Covered | |
| C28 | Your schedule is not tracking: fix it | Delay and recovery | Ctrl | pm-delay (Recover the time) | Covered | |
| C29 | What a three-week look-ahead is | Look-ahead | Ctrl | pm-p6 (The parts of a P6 project, one mention) | Shallow | Named once; not explained (who builds it, how it ties to the master schedule) |
| C30 | A time you improved a process (B) | Behavioral | Ctrl | pm-s08 | Covered | |
| C31 | Technical case studies answered aloud | Practical test | Ctrl | dcc-analysis (Working a scenario out loud) | Covered | |
| C32 | Draw a critical path schedule by hand | Practical test | Ctrl | pm-planning (Worked example: critical path); pm-m01 | Covered | |
| C33 | A CPM quiz of about 20 activities | Practical test | Ctrl | as C32 | Covered | No timed drill at that size |
| C34 | What float and CPM are | Float | Ctrl | as C01 and C03 | Covered | |
| C35 | A time you worked on a team (B) | Behavioral | Ctrl | pm-s03; dcc-b06 | Covered | |
| C36 | A time you made a mistake (B) | Behavioral | Ctrl | pm-s09; dcc-b04 | Covered | |
| C37 | Why this employer | Fit | Ctrl | all-b04 | Covered | |
| C38 | When earned value misleads though the arithmetic is right | Earned value | Ctrl | pm-cost (Measuring EV honestly); quiz cost-04 | Covered | |
| C39 | Earned value concepts and whether you used them | Earned value | Ctrl | pm-cost (The three numbers; Formulas; Worked example: earned value) | Covered | |
| C40 | Which earned value tools you have used | Earned value | Ctrl | none beyond P6 | Shallow | No EV tools (Cobra, P6 earned value fields, EVMS software) |
| C41 | What you know about P6 layouts | P6 use | Ctrl | pm-p6 (The parts of a P6 project) | Shallow | Layouts named; no steps (columns, filters, grouping, Gantt bars) |
| C42 | Which newer tools you know | Tools | Ctrl | pm-procore; DCMA checks named with Acumen and SmartPM | Shallow | No item on newer controls tools and dashboards |
| C43 | P6 scheduling together with EVM | Earned value | Ctrl | pm-p6 and pm-cost, taught apart | Shallow | No cost loading or EV method per activity in P6 |
| C44 | What value EVM adds | Earned value | Ctrl | pm-cost (Say it in 60 seconds) | Covered | |
| C45 | CPI and SPI | Earned value | Ctrl | pm-cost (Formulas); pm-m02 | Covered | |
| C46 | Budgeting and forecasting experience; forecast a budget | Cost forecasts | Ctrl | pm-capex (Track the budget every month); pm-cost | Covered | |
| C47 | Find discrepancies in cash flow projections | Cost forecasts | Ctrl | pm-changes (Cash flow, billing and retainage) | Shallow | S-curve defined; no check of a cash flow against the schedule and commitments |
| C48 | Calculate unbilled amounts (two reports) | Billing | Ctrl | pm-changes (Cash flow, billing and retainage) | Shallow | Under and over billing defined; no calculation (earned revenue by percent complete minus billed to date) |
| C49 | Best way to monitor progress; Excel formulas you use | Progress and Excel | Ctrl | dcc-analysis (Excel functions that come up); pm-cost (Measuring EV honestly) | Covered | |
| C50 | Filter data in Excel live to answer lead-time questions | Practical test | Ctrl | dcc-analysis (A timed Excel test; Excel functions that come up) | Covered | |
| C51 | A timed 1.5-hour assessment before the interview | Practical test | Ctrl | dcc-analysis (A timed Excel test); pm-p6 (If the interview has a practical test) | Shallow | Format notes only; no mock test of that length |
| C52 | How you use P6 as a controls engineer | P6 use | Ctrl | pm-p6 | Covered | |
| C53 | Put change control in place | Change control | Ctrl | pm-risk (Change control); pm-changes (From event to change order) | Covered | |
| C54 | Respond to project changes (billable and non-billable change orders) | Change control | Ctrl | pm-changes (From event to change order; The change log) | Covered | |
| C55 | The client wants to cut specs to save cost | Change control | Ctrl | pm-changes (From event to change order) | Shallow | No value engineering: what the cut saves, what it risks, who approves |
| C56 | A change order far higher than you expected | Change control | Ctrl | pm-changes (From event to change order: check quantities, rates and markups); dcc-negotiate | Covered | |
| C57 | What project controls mean to you | Fit | Ctrl | pm-p6, pm-changes and pm-cost subtitles | Shallow | No 60-second definition tying cost, schedule, change, risk and reporting |
| C58 | Which systems control actual cost on running jobs | Cost systems | Ctrl | pm-procore (The link to accounting) | Shallow | Only the Procore to ERP link; no job cost system or cost code flow |
| C59 | Budget against forecast; how to build a budget | Cost forecasts | Ctrl | pm-capex (Track the budget every month); pm-cost (The cost baseline; Contingency reserve and management reserve) | Shallow | The difference is taught; building a budget from the estimate is not |
| C60 | Get financials ready in time for management | Cost forecasts | Ctrl | pm-capex (Track the budget every month: accruals) | Shallow | No month-end close calendar or cut-off rules |
| C61 | Estimating, cost reports, benchmarking, cash flow, Excel, forecasting, then a cost sheet | Practical test | Ctrl | pm-changes (Worked example: one cost code; The monthly cost report) | Shallow | No benchmarking item and no cost-sheet exercise |
| C62 | A cost estimate with no data to back it | Estimation | Ctrl | pm-planning (Estimating) | Shallow | As pm-tpm row 83 |
| C63 | KPIs, status reporting and teamwork | Status reporting | Ctrl | pm-cost (Choosing KPIs); pm-stakeholders (Status report structure) | Covered | |
| C64 | Systems you used; guiding young engineers (B) | Behavioral | Ctrl | cc-07; ep-06 (teaching) | Covered | Flag: teaching prompts belong to other roles |
| C65 | Travel 70 percent and 10 straight long shifts | Fit | Ctrl | dcc-b24 | Covered | |
| C66 | A time you disagreed with management (B) | Behavioral | Ctrl | pm-s04; dcc-b13 | Covered | |
| C67 | Several deadlines at once, and the outcome (B) | Behavioral | Ctrl | dcc-b15 | Covered | |
| C68 | A time you took over a project (B) | Behavioral | Ctrl | pm-s12; pm-r01 | Covered | |
| C69 | Tell a client progress was overstated and they were overbilled | Billing | Ctrl | pm-changes (Cash flow, billing and retainage); pm-p05 | Covered | |
| C70 | Tell your manager about a delay, with a report | Delay and recovery | Ctrl | pm-delay (Report it) | Covered | |
| C71 | Re-forecast or re-baseline when progress drifts | Baselines | Ctrl | pm-cost (Other EAC forms and TCPI); baseline term | Shallow | No decision rule for re-forecast against re-baseline |
| C72 | What you know about Procore and how you used it | Procore | Procore | pm-procore | Covered | |
| C73 | Procore and ERP accounting, then a mock Procore demo | Procore | Procore | pm-procore (The link to accounting); q/demo (solutions) | Shallow | No Procore demo storyline for a construction team |
| C74 | Experience with PM software such as Procore | Procore | Procore | pm-procore (Say it in 60 seconds) | Covered | |
| C75 | Walk through the electrical chain | DC electrical and mechanical | DC | dcc-power (From the utility to the server); pm-datacenter (The power chain) | Covered | |
| C76 | Project requirements changed (B) | Behavioral | DC | pm-s11 | Covered | |
| C77 | Ready to travel most of the time | Fit | DC | dcc-b24 | Covered | |
| C78 | Controls background, a past project, schedule and vendor management | Stakeholders and vendors | DC | pm-p6; pm-vendors; pm-s06 | Covered | |
| C79 | Why redundancy matters (two reports) | DC electrical and mechanical | DC | dcc-power (Redundancy); pm-datacenter (Redundancy: what each level survives) | Covered | |
| C80 | Run a project from scratch | Running a project | DC | pm-planning (From charter to schedule); pm-w04 | Covered | |
| C81 | What you know about hyperscale data centers | DC industry | DC | dcc-capacity (Lease types and deal sizes); t/capacity | Shallow | One line on size; nothing on hyperscale build programs, standard designs or owner-furnished buying |
| C82 | Your leadership style (B) | Behavioral | DC | none | Missing | No leadership style prompt |
| C83 | Favorite and least favorite projects; your management style (B) | Behavioral | DC | none | Missing | As C82 |
| C84 | What attracted you to this employer | Fit | DC | all-b04; dcc-b25 | Covered | |
| C85 | Juggle priorities; when to bring in stakeholders (B) | Behavioral | DC | dcc-b15; pm-stakeholders (Stakeholder analysis) | Covered | |
| C86 | Stakeholders with competing priorities (B) | Behavioral | DC | pm-s03; pm-j02 | Covered | |
| C87 | Lessons from complex projects on aggressive schedules (B) | Behavioral | DC | pm-s01; pm-risk (Decision log and lessons learned) | Covered | |
| C88 | HVAC and electrical questions from three interviewers | DC electrical and mechanical | DC | dcc-power; dcc-cooling; pm-datacenter | Covered | At basics depth |
| C89 | Verify a design, a procurement problem, judge materials | DC industry | DC | dcc-proc; pm-vendors (Submittals, change orders and acceptance) | Shallow | No design verification (reviews, calculations, mockups) or materials judgment |
| C90 | A key vendor's delivery slipped (B) | Behavioral | DC | pm-s06; dcc-b23; pm-j01 | Covered | |
| C91 | Hot work on an electrical distribution system in an emergency | DC electrical and mechanical | DC | dct-safe (Electrical work: qualified persons, lockout/tagout and arc flash) | Shallow | No energized work permit, justification test or emergency procedure |
| C92 | The refrigeration cycle; working safely with electricity | DC electrical and mechanical | DC | t/cooling (CRAC and DX terms: compressor, condenser); dct-safe | Shallow | The four steps of the cycle are not explained |
| C93 | Energy efficiency indicators and their role | Capacity and energy | DC | dcc-cooling (PUE; WUE and CUE); dcc-c04 | Covered | |
| C94 | Your method for an analytical report | Capacity and energy | DC | dcc-analysis (Working a scenario out loud); pm-stakeholders (Writing for executives); dcc-w02 | Covered | |
| C95 | Dealt with big data to solve a problem (B) | Behavioral | DC | dcc-b11; dcc-b12 | Covered | |
| C96 | Plan capacity with constraints | Capacity and energy | DC | dcc-capacity (The capacity stack; Forecasting a run-out date); dcc-c03; pm-m03 | Covered | |
| C97 | Cooling designs, heat exchangers, Bernoulli's equation | DC electrical and mechanical | DC | dcc-cooling (How heat leaves the hall); t/cooling | Shallow | Heat exchanger is a term only; Bernoulli has no hit |
| C98 | A rack power sizing question | Capacity and energy | DC | dcc-c01; dcc-power (Units and the 80% rule); dct-rack (Power) | Covered | |

### 2b. Recruiter guides and vendor lists (R rows)

| id | Short question | Topic | Role | Best site item | Score | What is missing |
|---|---|---|---|---|---|---|
| R01 | Your largest project and three decisions you owned (B) | Behavioral | DC | pm-s01; design: ownproject | Covered | |
| R02 | Sequence electrical and cooling paths to meet a reliability target | DC electrical and mechanical | DC | dcc-power (Redundancy; Uptime Institute tiers); pm-dcbuild (What drives the schedule) | Shallow | No sequencing logic: which path energizes first, concurrent maintenance during build |
| R03 | Recover a late critical-path delivery; dates, float used, testing protected | Delay and recovery | DC | pm-dcbuild (When equipment is late; Plan the tests as work); dcc-m02; dcc-r02 | Covered | |
| R04 | A tight MEP interface in a data hall resolved before install; BIM, RFI, submittal records | DC design and procurement | DC | RFI and submittal steps in pm-vendors and pm-procore | Shallow | The core is missing: MEP coordination, clash checks, BIM against field measures |
| R05 | When commissioning and operators first reviewed access, test points, controls submittals | Commissioning | DC | pm-dcbuild (Commissioning levels) | Shallow | No early commissioning review in design and submittals |
| R06 | Prequalify mission-critical trades beyond price | Stakeholders and vendors | DC | dcc-proc (The sourcing cycle: prequalify); dcc-bids | Covered | |
| R07 | Owner-furnished equipment: who does each step from receipt to warranty | Supply constraints | DC | dcc-proc (Contract terms on equipment and construction buys: OFCI) | Shallow | OFCI defined; no step-by-step owner (receive, store, set, start up, warranty) |
| R08 | The first 48 hours after a trade fell behind | Delay and recovery | DC | pm-delay (Recover the time; Report it); pm-j01 | Shallow | No first-days script: verify the cause, crew numbers, recovery plan, contract notice |
| R09 | Forecast final cost at 70 percent; EAC method; reconcile all parts; unfinished testing | Cost forecasts | DC | pm-cost (Other EAC forms and TCPI); pm-changes (Worked example: one cost code) | Shallow | No escalation, contingency drawdown or retest allowance in the forecast |
| R10 | How you track changes; explain one variance | Change control | DC | pm-changes (The change log; The monthly cost report) | Covered | |
| R11 | Energization and the integrated systems test; go or no-go; failed test; readiness tracker | Commissioning | DC | pm-dcbuild (Commissioning levels; Plan the tests as work) | Shallow | No go or no-go criteria, failed-test handling or readiness tracker |
| R12 | A logic revision you made | P6 use | Ctrl | pm-planning (Logic links); pm-p6 (Out-of-sequence progress) | Shallow | No item on documenting a logic change (reason, log, effect on the path) |
| R13 | Explain negative float | Float | Ctrl | pm-p6 (Critical path in P6: float or longest path) | Covered | |
| R14 | Explain a recovery plan | Delay and recovery | Ctrl | pm-delay (Recover the time) | Covered | |
| R15 | Retained logic or progress override for out-of-sequence work | P6 use | Ctrl | pm-p6 (Out-of-sequence progress: retained logic or progress override) | Covered | |
| R16 | Defend your completion forecast; actuals against assumptions; turnover drivers | Delay and recovery | Ctrl | pm-p6 (A monthly update, step by step) | Shallow | No item on defending a forecast date |
| R17 | Build and keep a commissioning plan from owner requirements to turnover | Commissioning | DC | pm-dcbuild (Commissioning levels) | Shallow | Levels only; no plan contents (owner's project requirements, basis of design, scripts, issues log) |
| R18 | Turn an approved controls sequence into a functional test procedure | Commissioning | DC | none ("sequence of operations" has no hit) | Missing | Nothing on writing a test procedure from a sequence |
| R19 | In a utility-loss test cooling does not recover: next steps | Commissioning | DC | pm-dcbuild names the test only | Missing | Nothing on diagnosing a failed test (single fault against integration failure) |
| R20 | A deficiency from discovery to verified closure | Commissioning | DC | none (no deficiency or issues log item) | Missing | No deficiency workflow |
| R21 | A contractor disputes a failed test that threatens turnover | Commissioning | DC | pm-changes (dispute avoidance in passing) | Missing | No test dispute item (the criteria in the script, witness records, retest) |
| R22 | Handover in two weeks, testing incomplete, training behind | Commissioning | DC | design: golive (Handover step); pm-dcbuild | Shallow | No turnover readiness check or open-items list at acceptance |
| R23 | When an overrun first showed, and forecast against final cost | Cost forecasts | Ctrl | pm-cost (Other EAC forms and TCPI) | Shallow | No forecast trend tracking or early-warning item |
| R24 | Verified progress and milestone risk in P6 leading to corrective action | P6 use | Ctrl | pm-p6 (A monthly update, step by step); pm-cost (Measuring EV honestly) | Shallow | Assumptions, data gaps and trade-offs behind the report are not covered |
| R25 | A change from early trend through review and approval | Change control | Ctrl | pm-changes (From event to change order; The change log) | Covered | |
| R26 | Exposure assumptions shaping contingency | Cost forecasts | Ctrl | pm-changes (The change log: exposure); pm-cost (Contingency reserve and management reserve) | Shallow | No contingency drawdown logic from exposure |
| R27 | How a P6 delay changed the EAC and contingency | Cost forecasts | Ctrl | pm-delay; pm-cost | Shallow | Time-related costs (general conditions, extended overhead) have no hit |
| R28 | Manage tasks on a project's critical path | Critical path and CPM | DC | pm-planning (Worked example: critical path); pm-p6 | Covered | |
| R29 | Steps when a project falls behind | Delay and recovery | DC | pm-delay (Recover the time) | Covered | |
| R30 | Preferred PM tools and why (Procore, MS Project) | Tools | DC | pm-procore | Shallow | No MS Project item |
| R31 | Your earned value experience, and what you did | Earned value | Ctrl | pm-cost (Say it in 60 seconds) | Covered | |
| R32 | How earned value benefits the organization | Earned value | Ctrl | pm-cost (Say it in 60 seconds) | Covered | |
| R33 | Prepare for an Integrated Baseline Review | Earned value | Ctrl | none | Missing | No IBR item (performance baseline, control accounts, risks, interviews) |
| R34 | An EV example from a control account; read CPI, SPI, VAC | Earned value | Ctrl | pm-cost (Worked example: earned value); quizzes in q/cost (VAC) | Covered | |
| R35 | What makes a high-quality schedule | Schedule health | Ctrl | pm-p6 (Checking a schedule's health: DCMA 14 checks) | Covered | GAO's four schedule characteristics are not named |
| R36 | Helped a team build an effective WBS (B) | Behavioral | Ctrl | pm-planning (Work breakdown structure); pm-s03 | Shallow | No WBS story prompt; the follow-up on getting data from colleagues is not handled |
| R37 | Take over someone else's EV analysis or schedule | Schedule health | Ctrl | pm-r01; pm-p6 (Checking a schedule's health); pm-cost (Measuring EV honestly) | Covered | |

### 2c. Older and undated forum rows (O rows, scored, not counted)

| id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| O01 | Free float against total float | Float | pm-planning (Worked example: critical path) | Covered | |
| O02 | Capacity reviews across time horizons | Capacity and energy | dcc-capacity (Forecasting a run-out date); dcc-forecast | Shallow | No short, mid and long horizon split |
| O03 | ARIMA forecasting models | Capacity and energy | none (no hit) | Missing | No time-series model item |
| O04 | A safety situation in a data center | DC safety | dct-safe; pm-j08; dcc-b19 | Covered | |
| O05 | Your IT, data center, PM and leadership experience (B) | Behavioral | all-b02 | Covered | |
| O06 | Many questions on the site's equipment | DC electrical and mechanical | dcc-power; dct-hw | Covered | At basics depth |
| O07 | An acted-out case: explain and justify each step | Practical test | dcc-analysis (Working a scenario out loud) | Covered | |
| O08 | Power and space, fiber, networking, plus general system design | DC electrical and mechanical | dcc-power; dct-rack (Fiber); network guide; design: structure | Covered | |
| O09 | Global change, floats, constraints, milestones | P6 use | pm-p6 (The parts of a P6 project) | Covered | |
| O10 | Delay analysis; ways to bring a schedule forward | Delay and recovery | pm-delay; pm-planning (Shortening the schedule) | Covered | |
| O11 | Percent complete with a performance factor: actions and finish | Earned value | pm-cost (Formulas; Other EAC forms and TCPI) | Covered | |
| O12 | A WBS exercise | Practical test | pm-planning (Work breakdown structure) | Covered | |
| O13 | Your experience creating schedules | P6 use | pm-p6 | Covered | |
| O14 | A scenario on resolving a work issue | Behavioral | pm-j01 to pm-j08 | Covered | |
| O15 | Your program management experience (B) | Behavioral | pm-s01 | Covered | |
| O16 | Program sense: phases, workstreams, stakeholders, maturity; cooling and fire systems | DC industry | pm-dcbuild; dcc-cooling | Shallow | Fire protection has one passing hit |

## 3. Roll-ups

Counted rows only: the 106 dated pm-tpm rows and the 135 C and R rows. The 65 undated pm-tpm items and the 16 O rows are shown on their own lines and are not in any total.

### 3a. Per input file

| File and rows | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| pm-tpm, dated rows 1 to 106 | 106 | 61 | 39 | 6 |
| pm-tpm without the 6 borderline-date rows (16, 36, 70, 83, 84, 85) | 100 | 58 | 36 | 6 |
| controls-dc, C rows (candidate reports) | 98 | 65 | 31 | 2 |
| controls-dc, R rows (recruiter guides and a vendor list) | 37 | 15 | 17 | 5 |
| controls-dc, C and R together | 135 | 80 | 48 | 7 |
| **Both files, counted** | **241** | **141** | **87** | **13** |
| Not counted: pm-tpm undated and older items | 65 | 42 | 17 | 6 |
| Not counted: controls-dc O rows | 16 | 13 | 2 | 1 |

- The 3 Amazon rows (88, 105, 106) are all Covered.
- Behavioral rows: in pm-tpm, 28 rows (25 Covered, 1 Shallow, 2 Missing); in controls-dc, 18 rows (15 Covered, 1 Shallow, 2 Missing). In 12 counted rows the match is a prompt of another role (marked Flag).
- The 13 Missing rows: pm-tpm 13 (master data management), 15 and 30 (product sense), 19 (shortest path and arrival time), 40 (switching programs and depth), 59 (deciding alone); controls C82 and C83 (leadership and management style), R18 to R21 (commissioning test procedures, failed tests, deficiencies, test disputes), R33 (Integrated Baseline Review).

### 3b. Per role group

| Role group | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| TPM (pm-tpm) | 90 | 51 | 33 | 6 |
| Program and project manager (pm-tpm) | 15 | 9 | 6 | 0 |
| Implementation project manager (pm-tpm, dated) | 1 | 1 | 0 | 0 |
| Project controls and scheduler (C01 to C71, R12 to R16, R23 to R27, R31 to R37) | 88 | 55 | 32 | 1 |
| Procore (C72 to C74) | 3 | 2 | 1 | 0 |
| Data center (C75 to C98, R01 to R11, R17 to R22, R28 to R30) | 44 | 23 | 15 | 6 |

The implementation group has only one dated row. Its 11 undated items (U24 to U34) score 7 Covered and 4 Shallow; all 4 Shallow ones are data migration or the first 90 days.

### 3c. Per source strength

| Source | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| pm-tpm candidate report (Glassdoor, Medium, Blind) | 17 | 11 | 5 | 1 |
| pm-tpm candidate experience on a vendor site | 28 | 17 | 9 | 2 |
| pm-tpm practitioner blog | 1 | 0 | 1 | 0 |
| pm-tpm vendor question list | 60 | 33 | 24 | 3 |
| controls-dc candidate rows (C) | 98 | 65 | 31 | 2 |
| controls-dc recruiter guides (R01 to R30) | 30 | 10 | 16 | 4 |
| controls-dc vendor list (R31 to R37) | 7 | 5 | 1 | 1 |
| **All candidate-sourced rows** | **144** | **93** | **46** | **5** |
| **All vendor and recruiter rows** | **97** | **48** | **41** | **8** |

Candidate-sourced questions are Covered 65 percent of the time; vendor and recruiter questions 49 percent. The recruiter guides drill deeper follow-ups (forecast reconciliation, commissioning, forecast defense), and that is where the site is thinnest.

### 3d. Depth, in the terms of depth-standards-and-postings.md

- The site reaches depth 3 (calculate by hand) for the critical path, float, earned value, PUE and rack power: worked examples plus quizzes.
- P6 stays at depth 2 (explain). No item reaches depth 4 (do it in the tool), which C11, C41, C43, C51 and R24 expect.
- Cost forecasting reaches depth 3 for EAC formulas, but not depth 5 (judge trade-offs) for reconciling commitments, escalation and contingency, which R09, R23, R26 and R27 ask.
- TPM system design gets depth 2 to 3 building blocks but no depth 5 worked prompt with trade-offs.

## 4. Ranked gap list

Ordered by the number of counted reports or rows that ask the topic and score Shallow or Missing, most first. "Vendor only" marks a gap that comes only from vendor lists or recruiter guides, with no candidate report behind it. Each gap names where the fix should go: an existing section to deepen, or a new section with a suggested id (all suggested ids were checked and are unused in `site/data`). Follow-up chains come from section 3 of `pm-tpm-questions.md` and section 5b of `controls-dc-questions.md`; a chain marked "inferred" has no report behind it.

### G1. TPM system design: worked product prompts (More important)
- Reports: 16 dated reports (rows 3, 4, 5, 11, 17, 18, 19, 20, 24, 26, 27, 28, 74, 76, 78, 81). Undated U01, U02, U09, U11, U15, U16, U18 too. 15 Shallow, 1 Missing.
- Roles: TPM at Google, Microsoft, Meta, Netflix, Capital One and Snowflake. Sources: 12 vendor list, 2 candidate experiences on a vendor site, 1 candidate report, 1 practitioner blog.
- Where: a new section `pm-sysdesign` (TPM system design: five worked prompts), built on the design guide's structure, clarify, numbers, queue, idempotency, cache, batch, app and recovery topics. One worked prompt for each cluster:
  - count events once (rows 3, 6);
  - book a scarce item without selling it twice (11, 28, 78);
  - a feed or recommendations (17, 76, U11);
  - alert on unusual metrics or a failing part, then act (4, 18, 20, U09);
  - control logic with priorities, such as elevators (24, 74, U16).
  Add a short note on shortest paths for an arrival-time question (19), tagged Less important.
- Follow-up chain:
  1. Design a global software deployment system.
  2. Then the failure cases.
  3. Then latency.
  4. Then rollbacks (Google, 2025-12; pm-tpm chain 5).
  Elevator version: design the control software, then how a hospital's routing differs from a condo's (chain 10), then where idle cars should wait (chain 11, undated). In Meta retrospectives the follow-ups went into outages, latency and end-to-end debugging (chain 13).

### G2. Cost forecasting, billing and month-end (More important)
- Reports: 7 candidate reports in 6 rows (C47, C48 with two reports, C58, C59, C60, C61) and 4 recruiter rows (R09, R23, R26, R27). 11 in all, all Shallow.
- Roles: project controls manager, cost controller, project controller, data center PM.
- Where: a new section `pm-forecast` (Cost forecasting and month-end), linked from pm-cost and pm-changes, with these blocks:
  - build a budget from the estimate (C59);
  - a bottom-up EAC that reconciles budget, approved and pending changes, commitments, actuals, escalation, contingency and risk (R09);
  - check a cash flow against the schedule and the commitments (C47);
  - a small worked example of the unbilled and over-billed calculation (C48);
  - the month-end close calendar and accrual cut-off (C60);
  - the time-related cost of a delay (R27);
  - contingency drawdown from exposure (R26);
  - forecast trend and early warning (R23);
  - the job cost systems a contractor runs on (C58).
  Add one exercise, suggested id `pm-c01`: build a project cost sheet (C61).
- Follow-up chains:
  - R09 (chain 15): forecast final cost at 70 percent; which EAC method; how it reconciles budget, changes, commitments, actuals, escalation, contingency and risk; how it covers unfinished testing, rework and retests.
  - C61 (chain 11): estimating, cost reporting, benchmarking, cash flow, Excel, forecasting, then build a cost sheet.
  - R24 and R27 (chain 20): how verified progress led to corrective action; the assumptions, data gaps and trade-offs behind the report; how the delay changed the EAC and the contingency.

### G3. Commissioning and turnover (Less important overall; More important for data center PM and commissioning jobs). Vendor only
- Reports: 8 rows (R05, R11, R17 to R22) from 2 recruiter guides, and no candidate report. 4 Shallow, 4 Missing.
- Roles: data center PM, commissioning manager.
- Where: a new section `pm-commissioning`, placed after pm-dcbuild, with these blocks:
  - the commissioning plan, from the owner's project requirements and the basis of design;
  - an early review of access and test points in the design and the submittals;
  - from an approved sequence of operations to a functional test script;
  - startup, pre-functional checks, functional tests and IST, told apart;
  - go or no-go criteria and the readiness tracker;
  - a failed test: one system's fault, or a failure where systems meet;
  - the issues log, from discovery to verified closure;
  - a contractor who disputes a failed test;
  - turnover with open items and training behind.
- Follow-up chains:
  - R11 (chain 16): how you coordinated energization and IST; how you tell startup, pre-functional, functional and IST apart; your go or no-go criteria; how you handled a failed test; what the readiness tracker held.
  - R19 (chain 18): cooling does not recover in a utility-loss test; then how you tell a single system fault from an integration failure.
  - R22 (chain 19): handover in two weeks with testing and training behind; then how you check training readiness; then, if the owner accepts with open work, how you record and track each item.

### G4. Leading people you do not manage (More important)
- Reports: 8 counted rows.
  - From candidate reports: C82 and C83 (QTS), 97 (Leidos), 98 (ServiceNow), 103 (Salesforce).
  - From vendor sites: 41 (Google, a candidate experience), 54 and 93 (vendor lists).
  - Undated: U39, U60, U61.
  - Scores: 2 Missing, 6 Shallow.
- Roles: data center PM, project and program manager, TPM.
- Where:
  - New prompts in `behavioral.js`: `pm-s13` (your leadership or management style), `pm-s14` (a teammate who underperformed or hurt morale), `pm-s15` (people who resisted a change, or doubted your expertise).
  - A new block in pm-stakeholders, after "Influence without authority and team conflict": one person, not a team (underperformance, morale, resistance, trust).
- Follow-up chain: no report gives an order. C83 asks your favorite and least favorite kinds of project and your management style together, in one snippet that shows no order (corrected by the review of 2026-12-23). Inferred, not reported: what you said to the person first; when you brought in their manager; what changed afterward.

### G5. P6 in the tool, and controls tools (More important for scheduler and controls jobs)
- Reports: 6 candidate (C12, C19, C40, C41, C42, C43) and 1 recruiter row (R30). 7 Shallow.
- Roles: scheduler, planner scheduler, project controls analyst, project controller.
- Where: deepen pm-p6 with new blocks: layouts, filters and grouping, step by step; resource and cost loading; earned value inside P6 (a cost-loaded baseline, an EV method per activity); how to answer "have you had P6 training". Add a short Less important block on other tools: MS Project, EV tools, newer controls tools. Then add a hands-on practice file in `labs/`, suggested id `pm-p6-lab`, which would be the first depth 4 item.
- Follow-up chain: P6 layouts, then earned value concepts, then newer tools (Stantec, 2024; chain 4). Older (chain 12): global change, then floats, then constraints, then milestones.

### G6. The update cycle, and defending the forecast (More important for scheduler jobs)
- Reports: 4 candidate (C16, C17, C20, C29) and 3 recruiter rows (R12, R16, R24). 7 Shallow.
- Roles: scheduler, cost controller, project controls.
- Where: a new section `pm-update` (The schedule update cycle), or blocks in pm-p6 after "A monthly update, step by step":
  - getting update data you can trust;
  - one update rhythm for many project managers;
  - building the three-week look-ahead from the master schedule;
  - schedule KPIs: float erosion, critical path changes, the finish date trend, BEI and CPLI;
  - a logic revision log;
  - defending the completion forecast.
- Follow-up chains:
  - R12 to R14 (chain 13): explain a logic revision; then negative float; then a recovery plan.
  - After the P6 test (R15, R16): how you used retained logic or progress override; then defend the completion forecast; then separate actual progress from assumptions; then name the activities that drive turnover.

### G7. Data center construction delivery (More important for data center PM jobs)
- Reports: 3 candidate (C15 EPC sequencing, C81 hyperscale, C89 design check, procurement and materials) and 4 recruiter rows (R02, R04, R07, R08). 7 Shallow.
- Roles: data center PM, scheduler, program architect.
- Where: deepen pm-dcbuild with new blocks:
  - sequencing power and cooling paths for a reliability target;
  - MEP coordination and clashes (BIM, field checks, RFIs);
  - owner-furnished equipment from receipt to warranty;
  - the first days after a trade falls behind;
  - what makes a hyperscale program different;
  - checking a design;
  - EPC sequencing in the schedule.
- Follow-up chains:
  - R04 (chain 17): a tight data hall interface you resolved; then which systems conflicted; then whether field measurements matched the BIM model; then who approved the fix; then which RFI, submittal and change records support it.
  - C89 (chain 8): how you verify that a design is right; then a procurement problem; then judging construction materials.

### G8. Prioritizing competing work (More important)
- Reports: 4 (42 is a candidate experience on a vendor site; 53, 61 and 89 are vendor lists). All Shallow.
- Roles: TPM.
- Where: a new block in pm-stakeholders, "Ranking competing work":
  - weigh impact, urgency, the critical path and cost of delay;
  - set new requests against repeat bugs;
  - point to MoSCoW in t/ba.
  Also give pm a copy of the urgent-requests prompt (today only dcc-b15).
- Follow-up chain: how you juggle several priorities, then when you bring in the right stakeholders (C85, Vantage, the order in one report).

### G9. Technical basics a TPM is asked (Less important; More important for Google and Meta TPM)
- Reports: 3 dated reports in 4 rows (10 and 14 from two Google candidate experiences, 13 from the same Google report as 14, 22 a Meta vendor list). Undated U13, U14 and U17 add security and cloud models. 3 Shallow, 1 Missing.
- Where: a new section `pm-techbasics`. It links the monitoring, open, db and code-puzzle subjects, and adds short items: master data management, data governance, Ohm's law and impedance, stored procedures, IaaS against PaaS against SaaS, and threat modeling.
- Follow-up chain: the impedance formula, then power equals current times voltage, then how you would troubleshoot a circuit board (Google L5, chain 4).

### G10. The program sense round (More important for TPM)
- Reports: 3 (1 vendor list, 8 a candidate experience on a vendor site, 31 a candidate report), plus O16 (older). 3 Shallow.
- Where: a new section `pm-sense`:
  - plan a program from a vague brief: goals, phases, workstreams, metrics, risks;
  - keep a roadmap when goals shift;
  - hardware build stages (EVT, DVT, PVT, ramp) and supplier readiness.
- Follow-up chain: take a product from concept to production and make the rollout succeed, then how you work with suppliers through it (Google L5, chain 1). Older Meta round: phases, workstreams, stakeholders and maturity (O16).

### G11. Baselines and re-baselining (More important for scheduler jobs)
- Reports: 3 candidate (C21, C23, C71). 3 Shallow.
- Where: deepen pm-planning "Milestones, baselines and change control", or pm-p6, with a block "Re-forecast or re-baseline": the triggers, who approves, the P6 steps (copy the project, keep the old baseline, record why), and what it does to reporting.
- Follow-up chain: when you change the initial baseline and how, then how you handle sudden changes (chain 5).

### G12. Facilities technical: refrigeration, energized work, fluids (Less important)
- Reports: 3 candidate (C91 and C92 at CoreSite, C97 at Amazon). 3 Shallow.
- Roles: data center facilities and construction.
- Where:
  - Deepen dcc-cooling "How heat leaves the hall" with the four steps of the refrigeration cycle and what a heat exchanger does.
  - Deepen dct-safe "Electrical work" with energized work permits and when energized work is allowed.
  - Add Bernoulli tagged Can skip.
- Follow-up chain: none reported.

### G13. Product sense (Less important; TPM at Google and Meta only)
- Reports: 2 (15 a candidate experience on a vendor site, 30 a candidate report), plus U40 (older). 2 Missing.
- Where: a new section `pm-product`: user, pain, goal metric, options, trade-off, and how to measure adoption.
- Follow-up chain: what to ship next for one app, then how to raise adoption of a business product in developing markets; the report says more follow-ups came but does not list them (row 30).

### G14. Estimating without past data (Less important)
- Reports: 2 (83 vendor list with a borderline date, C62 candidate). 2 Shallow.
- Where: deepen pm-planning "Estimating" with expert judgment, ranges, a short spike, and points to re-estimate.

### G15. Teams in other time zones (Less important)
- Reports: 2 (34 vendor list, 44 a candidate experience on a vendor site), plus U46. 2 Shallow.
- Where: deepen pm-stakeholders "Communication plan" with written decisions, overlap hours and handoff notes.

### G16. Design reviews and the quality plan (Less important)
- Reports: 2 (7 a candidate experience on a vendor site, 16 a vendor list with a borderline date). 2 Shallow.
- Where: a new block in pm-delivery, after "Milestone gates in a hybrid program", or a new section `pm-quality`. It covers design review entry criteria, attendees, the decision record and cadence, and QA against QC with acceptance criteria and defect tracking.

### G17. Switching programs, and deciding alone (Can skip). Vendor only
- Reports: 2 vendor list rows (40, 59). 2 Missing.
- Where: one prompt each in `behavioral.js` (`pm-s16` and one more).

### G18. Single-report gaps (all Less important)
- C25, delay analysis methods (candidate): add a block to pm-delay on windows analysis, as-planned against as-built, and concurrent delay. Older O10 asks the same.
- C55, value engineering when a client cuts specs (candidate): add a block to pm-changes.
- C73, a mock Procore demo for a construction team (candidate): add a block to pm-procore (More important for a Procore solutions engineer job).
- C51, a timed assessment of about 1.5 hours (candidate): add a full-length mock in dcc-analysis or pm-p6.
- Row 80, a business case whose inputs change mid-case (vendor only): add a pm exercise like cs-01. Follow-up chain (Capital One, chain 12): find the break-even; the interviewer then changes an assumption, and you redo the numbers aloud and rank solutions; then draft a rough timeline with metrics.
- Row 55, putting numbers on risk (vendor only): deepen pm-risk "Scoring" with expected cost and leading indicators.
- Row 84, closing out a project (vendor only, borderline date): add a "Closing a project" block to pm-delivery.
- R33, preparing for an Integrated Baseline Review (vendor only): add a block to pm-cost (More important for EVM analyst jobs).
- R36, a story about helping a team build a WBS (vendor only): add a prompt. The reported follow-up asks how you got colleagues to supply the data.

### Gaps seen only in undated items (not ranked)
- Data migration mapping, cleansing and re-planning (U24, U32, U33): deepen design: migrate, or add an implementation block.
- A 30, 60 and 90 day plan (U26, U38): add one to pm-hiring.
- MS Project (U21; R30 counts above).
- The payments industry (U19) and dashboard design (U20): these exist for other roles; link them from the pm path.

### Cheap fixes: Covered, but only through another role's prompt or page
These 12 counted rows score Covered only through another role's material. Tagging that material for pm, or linking it from the pm path, would put it in front of the owner:
- Rows 50, 94 and 101 use p05 and sup-b17 (a difficult customer or stakeholder).
- Row 52 uses the ai-tools subject and sup-b07.
- Row 92 (and C67, C85 for dc-capacity) uses dcc-b15 (urgent requests).
- Row 64 uses dcc-b18 (negotiation).
- Row 69 uses dcc-b10 (raising the bar).
- Row 48 uses dcc-b04 and dcc-b09 (data or a forecast that failed).
- C64 uses cc-07 and ep-06 (teaching).
- Rows 67, 95 and 104 use pm-s09 and sef-p05. Row 104 also needs a follow-up ladder: that round ran 20 to 25 minutes on one story, with about three follow-ups per answer.

Pages to link from the pm path: the monitoring subject (row 32), the release subject (row 72), the bizcase subject and quiz cs-01 (rows 75, 80), and the open subject (row 73).

## 5. The 15 most asked topics across both files

Counts are distinct dated or candidate reports, taken from the topic roll-ups in the two input files (section 5 of pm-tpm, section 5a of controls-dc). Recruiter and vendor rows from controls-dc are given in brackets. Scores are this check's scores for the rows in that topic.

| Rank | Topic | Reports | Rows scored | Covered | Shallow | Missing |
|---|---|---|---|---|---|---|
| 1 | TPM system design | 19 | 20 | 4 | 15 | 1 |
| 2 | Behavioral questions in controls and data center rounds | 13 (+2) | 18 | 15 | 1 | 2 |
| 3 | Cost forecasts, budgets, cash flow and billing | 12 (+4) | 15 | 4 | 11 | 0 |
| 4 | Stakeholders, influence, trust and vendors | 11 (+2) | 13 | 10 | 3 | 0 |
| 5 | P6 experience, layouts and use | 10 (+2) | 12 | 7 | 5 | 0 |
| 6 | Scope change, change orders and change control | 9 (+2) | 12 | 10 | 2 | 0 |
| 7 | Earned value | 8 (+4) | 10 | 7 | 2 | 1 |
| 8 | Delay, slip and recovery | 7 (+4) | 11 | 9 | 2 | 0 |
| 9 | Data center electrical and mechanical | 7 (+2) | 8 | 3 | 5 | 0 |
| 10 | Practical tests (CPM by hand, Excel, timed test, cost sheet, demo) | 7 (+2) | 9 | 5 | 4 | 0 |
| 11 | Critical path, CPM and float | 6 (+2) | 7 | 7 | 0 | 0 |
| 12 | Technical retrospective (your own program's design) | 6 | 7 | 7 | 0 | 0 |
| 13 | Conflict and difficult situations | 6 | 6 | 6 | 0 | 0 |
| 14 | Prioritization and competing work | 5 | 5 | 1 | 4 | 0 |
| 15 | Technical fundamentals for TPM | 5 | 6 | 2 | 3 | 1 |

Notes:
- Three more topics also have 5 reports: failed projects and missed targets (4 rows, all Covered, 3 of them through other roles' prompts), ambiguity and ownership (3 Covered, 2 Missing), and fit and screening (4 Covered, 1 Shallow).
- Rows by topic:
  - Rank 3 counts C24, C46, C47, C48, C58 to C62, C69, R09, R23, R26, R27 and pm-tpm row 87.
  - Rank 4 counts pm-tpm 37, 47, 50, 63, 64, 98, 106 and controls C17, C78, C85, C86, R06, R07.
  - Rank 6 counts pm-tpm 2, 49, 54, 68, 85 and controls C22, C53 to C56, R10, R25.
  - Rank 8 counts pm-tpm 90, 91 and controls C25, C26, C28, C70, C90, R03, R08, R14, R29.
  - Rank 9 counts C75, C79, C88, C91, C92, C97, R02, R11.
  - Rank 10 counts C31 to C33, C50, C51, C61, C73, R16, R34.
  - Rank 11 counts C01, C03, C04, C06, C34, R13, R28.
- Reading the table: the site is strong where the questions are definitions or worked calculations (critical path, float, earned value, change orders, delay recovery, behavioral stories). It is weak where interviewers push past the definition: the system design follow-ups, cost forecast reconciliation, P6 in the tool, data center delivery and commissioning detail, and prioritization.

## Files

- This file is the only one written. No site file was edited, and git and `tools/git-sync.mjs` were not run.
