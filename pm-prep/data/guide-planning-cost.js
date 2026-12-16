// Study guide sections for planning (scope, schedule, critical path) and cost (earned value, reserves, KPIs, supply math). Original text; sources are listed in each section.
(window.GUIDE = window.GUIDE || []).push(
{ id: 'planning', topic: 'planning', title: 'Scope, schedule and critical path',
  sub: 'From an approved charter to a WBS, a logic network, the critical path and the ways to shorten it.',
  summary: [
    'The charter authorizes the project; the WBS breaks the approved scope into deliverables, and work outside the WBS is not part of the project.',
    'The critical path is the longest path through the network. Its activities have zero total float, so each day of delay on them moves the finish by a day.',
    'Shortening the project means shortening the critical path: crashing adds resources and cost, fast-tracking overlaps work and adds risk.',
    'The baseline changes only through change control. Otherwise scope creeps in unseen and variance disappears.'
  ],
  blocks: [
    { h: 'From charter to schedule', p: 'A **charter** formally authorizes the project. It states goals, high-level scope, governance roles, who decides escalations, and high-level budget and milestones, and the sponsor approves it. Planning then breaks that scope into a **work breakdown structure (WBS)**, turns the lowest WBS elements into activities, links them with logic, estimates durations and assigns resources. The approved result is the **baseline**, and progress is measured against it.' },
    { h: 'Work breakdown structure', ul: [
      'A WBS is a product-oriented family tree of deliverables, not an organization chart. Level 2 of a data hall might be power and cooling, network fabric, racks installed, commissioning and project management.',
      'It covers the total work, including contractor and partner work. Work not in the WBS is not part of the project.',
      'A **work package** is the lowest level, where work is planned and progress is measured. A WBS dictionary describes each element.',
      'Far-term work can sit in **planning packages**. Converting them to work packages as the work becomes clear is **rolling wave planning**. GAO advises planning each wave up to a major milestone, such as a design review.'
    ] },
    { h: 'Logic links', table: { head: ['Link', 'Rule', 'Typical use'], rows: [
      ['Finish-to-start (FS)', 'Successor cannot start until predecessor finishes', 'Most links in a detailed schedule'],
      ['Start-to-start (SS)', 'Successor cannot start until predecessor starts', 'Overlapping work'],
      ['Finish-to-finish (FF)', 'Successor cannot finish until predecessor finishes', 'Overlapping work; pair it with an SS or FS link so the start is driven'],
      ['Start-to-finish (SF)', 'Successor cannot finish until predecessor starts', 'Rare; GAO calls it counterintuitive and discourages it']
    ] } },
    { h: 'Lags, leads and external work', p: 'A **lag** is waiting time on a link. It has no effort or resources and cannot be updated with progress. A **lead** is a negative lag. Dependencies can be internal (inside your schedule) or external (another team, a vendor, a customer). Model a vendor lead time as its own activity linked to your work, so you can status it and apply risk to it. A lag or a date-constrained milestone in its place hides the risk.' },
    { h: 'Worked example: critical path', code: 'Network (all links finish-to-start, durations in days)\n\nA(3) --+--> B(4) --+--> E(6) ---------------+\n       |           |                        +--> G(2)\n       |           +--> D(2) --+            |\n       |                       +--> F(3) ---+\n       +--> C(5) --------------+\n\nA Site survey   B Power design   C Cage build   D Cooling design\nE Power install F Rack install   G Commissioning\n\nForward pass: ES = latest EF of predecessors, EF = ES + duration\nBackward pass: LF = earliest LS of successors, LS = LF - duration\nTotal float = LS - ES\n\nAct  Dur  ES  EF  LS  LF  Float\nA     3    0   3   0   3    0\nB     4    3   7   3   7    0\nC     5    3   8   5  10    2\nD     2    7   9   8  10    1\nE     6    7  13   7  13    0\nF     3    9  12  10  13    1\nG     2   13  15  13  15    0\n\nPaths: A-B-E-G = 15 (critical)  A-B-D-F-G = 14  A-C-F-G = 13' },
    { p: 'Read the result: the project takes 15 days and A, B, E and G have zero float. If C slips 4 days, its 2 days of float absorb half and the finish moves to day 17. If D slips 1 day, nothing moves. **Free float** is the part of total float that does not delay the next activity: C can slip 1 day before F moves (F starts at day 9, C ends at day 8).' },
    { trap: 'Picking the path with the most activities, or the one with the longest single task, as the critical path. Add up each path. Here the 5-activity path is 14 days and the 4-activity path is 15.' },
    { h: 'Shortening the schedule', table: { head: ['Technique', 'What you do', 'Side effect'], rows: [
      ['Crashing', 'Add resources to finish critical activities faster', 'Costs more; quality can drop with rushed or less experienced labor'],
      ['Fast-tracking', 'Overlap work planned in sequence, for example FS becomes SS', 'Resources can be overloaded; rework risk rises'],
      ['Split long activities', 'Break one long task into parts that run in parallel', 'Resources can be overloaded'],
      ['Review lags and constraints', 'Remove lags or dates that are not justified', 'Not realistic if the original lag was real']
    ] } },
    { trap: 'Crashing a task with float, or forgetting the next-longest path. In the example, cutting E from 6 to 4 days saves only 1 day, because A-B-D-F-G (14 days) becomes critical. Cutting B by 2 days shortens both long paths and gets the project to day 13.' },
    { h: 'Resource leveling', p: 'Leveling moves activities or assignments so demand fits the resources you have. If one crew must do C (days 3 to 8) and D (days 7 to 9), delay D to start at day 8: it uses D\'s 1 day of float and the finish holds at day 15. Delaying C to day 9 instead pushes the finish to day 19.' },
    { h: 'Estimating', table: { head: ['Method', 'How it works', 'When it fits'], rows: [
      ['Analogous', 'Actual cost or time of a similar past item, adjusted for differences', 'Early, few data, rough estimate or cross-check'],
      ['Parametric', 'Statistical relationship between cost or time and drivers such as racks or MW', 'Enough comparable history; budget estimates'],
      ['Three-point (PERT)', '`(O + 4M + P) / 6` from optimistic, most likely and pessimistic values', 'Uncertain or new work'],
      ['Engineering build-up', 'Sum of detailed estimates for each work element', 'Detailed design known; slow but easy to audit']
    ] } },
    { h: 'Milestones, baselines and change control', p: 'A **milestone** has zero duration and uses no resources; it marks an event such as power energized. The **baseline** is the approved schedule. Change it only for new or reduced scope or for formal replanning, through a documented change control process. When teams quietly move baseline dates to match their forecast, variance vanishes and performance is hidden. Added work that skips change control is **scope creep**.' },
    { h: 'RACI', p: 'A RACI chart shows who is **Responsible** (does the work), **Accountable** (owns the result), **Consulted** (opinion sought) and **Informed** (kept up to date) for each task, deliverable or decision. Each row has exactly one A. Two A on a go/no-go decision is a common cause of stalled cutovers.' },
    { tip: 'In an interview, draw the network, write ES, EF, LS and LF on each box, and say the float out loud. Interviewers test the method more than the arithmetic.' }
  ],
  check: [
    { q: 'In the worked example, D slips 2 days. When does the project finish?', a: 'Day 16. D has 1 day of total float, so the finish moves 1 day; A-B-D-F-G becomes 3 + 4 + 4 + 3 + 2 = 16 days and is now critical.' },
    { q: 'Why should a 6-week vendor delivery not be modeled as a lag?', a: 'A lag has no effort and cannot be statused, so a late shipment stays invisible. A delivery activity can be tracked and have risk applied.' },
    { q: 'What is the PERT expected duration for O = 2, M = 5 and P = 14 days?', a: '(2 + 20 + 14) / 6 = 36 / 6 = 6 days.' }
  ],
  sources: [
    { title: 'GAO Schedule Assessment Guide (GAO-16-89G)', url: 'https://www.gao.gov/assets/gao-16-89g.pdf', why: 'Logic links, lags, forward and backward pass, float, rolling wave, leveling, crashing and fast-tracking, baselines' },
    { title: 'NASA Work Breakdown Structure Handbook', url: 'https://www.nasa.gov/wp-content/uploads/2023/08/nasa-work-breakdown-structure-handbook.pdf', why: 'Product-oriented WBS, total scope, work and planning packages' },
    { title: 'WaTech S1: Project Charter', url: 'https://watech.wa.gov/node/2925', why: 'What a charter authorizes and contains' },
    { title: 'GAO Cost Estimating and Assessment Guide (GAO-20-195G)', url: 'https://www.gao.gov/assets/gao-20-195g.pdf', why: 'Analogy, parametric and engineering build-up estimates compared' },
    { title: 'MIT ESD.36 Lecture 9: Probabilistic scheduling', url: 'https://ocw.mit.edu/courses/esd-36-system-project-management-fall-2012/e1b8131f4ee9e0a7d98d8616a26bdcbb_MITESD_36F12_Lec09.pdf', why: 'PERT three-point estimates and the expected time formula' },
    { title: 'Cornell IT: RACI and RASCI definitions', url: 'https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions', why: 'RACI roles and the one-A rule' },
    { title: 'Google Project Management Certificate: Project Initiation', url: 'https://www.coursera.org/learn/project-initiation-google', why: 'Course outline covering scope, scope creep, charters and RACI' }
  ] },

{ id: 'cost', topic: 'cost', title: 'Budget, earned value and KPIs',
  sub: 'Earned value math, forecasts at completion, reserves, KPI design, utilization and basic supply planning math.',
  summary: [
    'Earned value compares three numbers: PV (budget for work scheduled), EV (budget for work done) and AC (cost of work done).',
    'SV = EV - PV and CV = EV - AC, and negative is unfavorable. SPI = EV / PV and CPI = EV / AC are the same comparisons as ratios.',
    'EAC = BAC / CPI assumes the remaining work runs at today\'s cost efficiency. Cumulative CPI tends to give a best case; CPI x SPI gives a higher EAC.',
    'A good KPI leads rather than lags, cannot be shifted by the people it measures, and suits the scale of the data. Utilization near 100% means long queues.'
  ],
  blocks: [
    { h: 'The three numbers', p: '**Planned value (PV)** is the budget for the work scheduled by the status date. **Earned value (EV)** is the budget for the work actually completed. **Actual cost (AC)** is what that work cost. Government guides also use BCWS, BCWP and ACWP for the same three. A task earns its full budget when it is complete, whatever it cost, so EV can be compared with both PV and AC.' },
    { h: 'Formulas', table: { head: ['Measure', 'Formula', 'Reading'], rows: [
      ['Schedule variance (SV)', 'EV - PV', 'Negative: less work done than planned (in dollars, not days)'],
      ['Cost variance (CV)', 'EV - AC', 'Negative: work done cost more than its budget'],
      ['SPI', 'EV / PV', 'Below 1.0: behind plan; returns to 1.0 at completion'],
      ['CPI', 'EV / AC', 'Below 1.0: over budget for the work done'],
      ['EAC (general)', 'AC + (BAC - EV) / index', 'Index can be CPI, SPI, CPI x SPI or 1'],
      ['EAC with CPI', 'BAC / CPI', 'Same as the general form with index = CPI'],
      ['ETC', 'EAC - AC', 'Forecast cost of the remaining work'],
      ['VAC', 'BAC - EAC', 'Negative: expected overrun at completion'],
      ['TCPI', '(BAC - EV) / (EAC - AC)', 'Efficiency needed on remaining work to hit the target']
    ] } },
    { h: 'Worked example: earned value', code: 'BAC = $500,000   Status at month 4\nPV  = $200,000   EV = $180,000   AC = $225,000\n\nSV  = 180,000 - 200,000 = -$20,000   (behind plan)\nCV  = 180,000 - 225,000 = -$45,000   (over budget)\nSPI = 180,000 / 200,000 = 0.90\nCPI = 180,000 / 225,000 = 0.80\n\nEAC = 500,000 / 0.80              = $625,000\nETC = 625,000 - 225,000           = $400,000\nVAC = 500,000 - 625,000           = -$125,000\n\nEAC with CPI x SPI (0.72):\n    225,000 + 320,000 / 0.72      = about $669,444' },
    { p: 'Use `BAC / CPI` when the cause of the cost variance is expected to continue, for example a lower productivity rate. GAO notes that once a program is about 20% complete, cumulative CPI rarely changes by more than 10% and tends to get worse, so an EAC from cumulative CPI is usually a best case. Give a range, such as CPI-based to CPI x SPI-based, and say which assumption each one makes.' },
    { trap: 'Reading SPI = 1.0 at the end as "on time". When all work is done, EV equals PV, so SPI returns to 1.0 even for a late project. SV is in dollars. Check the dates and the critical path for real schedule slip.' },
    { h: 'Measuring EV honestly', table: { head: ['Method', 'How EV is earned', 'Fits'], rows: [
      ['Fixed formula (0/100, 50/50)', 'Set share at start, the rest at finish', 'Short work packages, receipt of material'],
      ['Weighted milestones', 'Value assigned to each observable milestone', 'Longer packages with tangible interim results'],
      ['Percent complete', 'Estimate of work done', 'Only with objective, countable evidence'],
      ['Physical measurement', 'Units done, such as cable laid or racks installed', 'Repetitive physical work']
    ] } },
    { h: 'Reserves and the cost baseline', p: 'The **performance measurement baseline (PMB)** is the time-phased budget that performance is measured against: control account budgets plus undistributed budget. **Management reserve** sits outside the PMB. In GAO guidance it covers unanticipated in-scope effort; once allocated, it becomes part of the PMB for that work. It cannot be used to offset existing cost variances. PMB plus reserves gives the total allocated budget. The word **contingency** means different things in different guides: GAO uses it for funds held at or above the government program office for unknown unknowns, and the DOJ guide uses contingency reserve for the reserve the department holds. Ask which definitions your employer uses.' },
    { trap: 'Moving reserve into an overrun account to bring its CV back to zero before a review. That hides real performance. Report the variance and its cause; reserve funds unplanned work ahead, not past overruns.' },
    { h: 'Choosing KPIs', ul: [
      '**Leading** indicators measure the preventive work that drives results, such as readiness checks done two weeks ahead. **Lagging** indicators count what already happened, such as missed cutovers.',
      'Check who controls each input. GAO found VA wait times were unreliable partly because some schedulers changed the desired date based on open slots, which shortened reported waits. Start clocks from timestamps the measured team cannot change, and audit samples.',
      'Match the measure to the data. Percentage errors such as MAPE are undefined at zero and extreme near zero, so low-volume parts dominate. Scaled errors such as MASE compare accuracy across parts of different volume; MAE cannot, because it is in units.',
      'Watch utilization targets. In a simple M/M/1 queue, time in system is 1 / (mu - lambda), so pushing utilization toward 100% makes waits grow without bound.'
    ] },
    { h: 'Utilization and waiting', code: 'Service rate mu = 10 per day, M/M/1, W = 1 / (mu - lambda)\n\nArrivals  Utilization  Avg time in system\n  5.0        50%         0.2 days\n  8.0        80%         0.5 days\n  9.0        90%         1.0 days\n  9.5        95%         2.0 days\n  9.9        99%        10.0 days' },
    { h: 'Supply planning math', code: 'Reorder point (ROP) = expected lead-time demand + safety stock\nSafety stock        = z x std dev of lead-time demand\n\nDemand 40 units/day, lead time 10 days (fixed)\nStd dev of lead-time demand = 30 units, 95% cycle service (z = 1.65)\n\nExpected lead-time demand = 40 x 10   = 400 units\nSafety stock              = 1.65 x 30 = 49.5, round up to 50\nROP                       = 400 + 50  = 450 units\n\nRamp check: 1,200 servers must be installed by week 12.\nInstalls can run in weeks 5 to 12 = 8 weeks.\nRequired rate = 1,200 / 8 = 150 servers per week.\nWith a 4-week supplier lead time, the order for week 12\ninstalls must be placed by week 8.' },
    { tip: 'Safety stock covers variable lead times as well as variable demand. A longer but reliable lead time can need less safety stock than a shorter, erratic one.' }
  ],
  check: [
    { q: 'PV = $100,000, EV = $90,000, AC = $120,000. Is the project ahead or behind, and over or under budget?', a: 'SV = -$10,000, so behind plan; CV = -$30,000, so over budget. SPI = 0.90 and CPI = 0.75.' },
    { q: 'Why can management reserve not be used to clear an existing cost variance?', a: 'Reserve funds unplanned in-scope work ahead. Using it to cancel a past variance hides real performance, and GAO says it cannot be used that way.' },
    { q: 'Arrivals are 8 per day and the service rate is 10 per day in an M/M/1 queue. What is the average time in system?', a: '1 / (10 - 8) = 0.5 days, at 80% utilization.' }
  ],
  sources: [
    { title: 'GAO Cost Estimating and Assessment Guide (GAO-20-195G)', url: 'https://www.gao.gov/assets/gao-20-195g.pdf', why: 'EVM terms, indexes, EAC methods, EV measurement methods, management reserve' },
    { title: 'DOJ IT Investment Baseline Management Guide', url: 'https://www.justice.gov/media/736701/dl', why: 'PMB definition, contingency reserve and management reserve, total allocated budget, TCPI' },
    { title: 'OSHA: Using leading indicators', url: 'https://www.osha.gov/leading-indicators', why: 'Leading versus lagging indicators' },
    { title: 'GAO-13-130: VA outpatient wait times', url: 'https://www.gao.gov/products/gao-13-130', why: 'How an input the measured staff control made a wait-time measure unreliable' },
    { title: 'Forecasting: Principles and Practice (3rd ed.), Evaluating point forecast accuracy', url: 'https://otexts.com/fpp3/accuracy.html', why: 'MAE, MAPE, the problems with percentage errors, scaled errors' },
    { title: 'MIT 2.854: M/M/1 queue notes', url: 'https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf', why: 'Utilization and time in system' },
    { title: 'University of Iowa: Reorder point lecture slides', url: 'https://user.engineering.uiowa.edu/~dbricker/Lecture_Slides/Reorder_Point.pdf', why: 'Reorder point, safety stock, service level, lead-time variability' }
  ] }
);
