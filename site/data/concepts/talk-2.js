// The cheat sheet: The interview itself (part 2). The fields are explained at the top of site/data/concepts.js.
window.CONCEPTS.add('talk', {
  topics: {
    'rounds-support': 'rd-sup-path rd-sup-broken rd-sup-loop rd-sup-questions rd-sup-format',
    'rounds-devops': 'rd-do-coding rd-do-kinds rd-do-repair',
    'rounds-solutions': 'solutions-engineer rd-sol-order mock-discovery mock-demo rd-sol-tech rd-sol-junior rd-sol-skip',
    'rounds-fde': 'forward-deployed-engineer rd-fde-order rd-fde-motive deployment-strategist rd-fde-balance rd-fde-pilot',
    'rounds-similar': 'rd-sim-sa partner-solutions-architect rd-sim-impl rd-sim-integration rd-sim-delivery rd-sim-enable rd-sim-o2c',
    'rounds-data': 'rd-data-loop rd-data-live rd-data-timed stakeholder-round take-home-debrief rd-data-ai rd-data-prep',
    'rounds-pm': 'rd-pm-structured rd-pm-amazon rd-pm-case rd-pm-plan',
    'rounds-analyst': 'rd-an-stages rd-an-gov rd-an-case rd-an-critique',
    'rounds-ai': 'rd-ai-rule project-walkthrough rd-ai-coding rd-ai-penalty',
    'rounds-revops': 'rd-rev-loop rd-rev-analysis rd-rev-walk live-change rd-rev-manager rd-rev-skip',
    'rounds-dc': 'rd-dc-tech rd-dc-story rd-dc-system'
  },
  lines: {
    'rd-sup-path': 'GitLab: written take-home first; PostHog: a paid day of work',
    'rd-sup-broken': 'Broken on purpose: go from the outside in, expect a second fault',
    'rd-sup-loop': 'Reported: one phone interview, then about four, technical and principles',
    'rd-sup-questions': 'Most are troubleshooting out loud, going deeper until you stop',
    'rd-sup-format': 'Which parts, how long, who, and what you may use',
    'rd-do-coding': 'Outside Google, Meta, Apple and Bloomberg, most in our bank are scripts',
    'rd-do-kinds': 'Repair, explain, review, write',
    'rd-do-repair': 'Talk, look first, change one thing at a time',
    'solutions-engineer': 'Technical person in a sale, proves that the product fits',
    'rd-sol-order': 'Databricks: recruiter, hiring manager, design, live coding, presentation',
    'mock-discovery': 'Interviewer plays a customer; you find out what they need',
    'mock-demo': 'Interviewers play the customer and interrupt on purpose',
    'rd-sol-tech': 'About an hour: explain systems, compare, find faults out loud',
    'rd-sol-junior': 'Lighter on technical depth, but the panel demo stays',
    'rd-sol-skip': 'Hard puzzles unless named, long service lists, sales methods by heart',
    'forward-deployed-engineer': 'Works inside one customer\'s team and systems, and builds there',
    'rd-fde-order': 'First calls, then often code, a vague problem, design, take-home',
    'rd-fde-motive': 'Builds one product for many users, from a roadmap',
    'deployment-strategist': 'Owns the problem, people and plan at the customer',
    'rd-fde-balance': 'Code on messy data, a vague problem, and a story',
    'rd-fde-pilot': 'Before, after, cost, and what else could explain it',
    'rd-sim-sa': 'Test, wide phone round, then four to six interviews',
    'partner-solutions-architect': 'Helps partners build on the product and sell to customers',
    'rd-sim-impl': 'Takes a customer from the signed contract to daily use',
    'rd-sim-integration': 'Connects the product to the customer\'s systems through their APIs',
    'rd-sim-delivery': 'Delivers paid customer projects under a statement of work',
    'rd-sim-enable': 'Teaches sales and support teams how the product works',
    'rd-sim-o2c': 'From the customer\'s order to money in the bank',
    'rd-data-loop': 'SQL test, data modeling, take-home, past project, business case, behavioral',
    'rd-data-live': 'Someone watches: restate, plan out loud, build in steps',
    'rd-data-timed': 'Online with a clock and no interviewer; easy questions first',
    'stakeholder-round': 'Copies a meeting with someone who needs numbers from you',
    'take-home-debrief': 'Explain your work and answer questions; some ask for changes',
    'rd-data-ai': 'No single rule across employers; it can differ by round',
    'rd-data-prep': 'SQL first: five easy or medium questions in 40 minutes',
    'rd-pm-structured': 'Written scale, from poor to outstanding, for scoring everyone\'s answers',
    'rd-pm-amazon': 'Phone screen, writing assessment, then a loop of five interviews',
    'rd-pm-case': 'Recommendation, three facts, risks with owners, then the first steps',
    'rd-pm-plan': '30: status, real dates; 60: forecast; 90: result in numbers',
    'rd-an-stages': 'Technical part, how long, who is there, the AI rule',
    'rd-an-gov': 'US federal jobs: each applicant should get the same questions and benchmarks',
    'rd-an-case': 'Plan before the math, then a recommendation and main risk',
    'rd-an-critique': 'Explain and critique a model; reported by candidates only',
    'rd-ai-rule': 'Set per round, not per company, in 2026',
    'project-walkthrough': 'One past project; they ask why at each step',
    'rd-ai-coding': 'Practical task in an editor, or an algorithm problem',
    'rd-ai-penalty': 'At Twilio and Datadog, it can end the application',
    'rd-rev-loop': 'Data on a sales team, a question, defending your answer',
    'rd-rev-analysis': 'File of deals, a business question, a few hours',
    'rd-rev-walk': 'Call where you show the work and defend it',
    'live-change': 'Small change to your take-home work while the interviewer watches',
    'rd-rev-manager': 'How you behave when nobody tells you what to do',
    'rd-rev-skip': 'Look important, but rarely come up in the interviews we read',
    'rd-dc-tech': 'Candidates report behavioral questions about as often as troubleshooting ones',
    'rd-dc-story': 'One real event in about 2 minutes, not a habit',
    'rd-dc-system': 'Not evidence; the orders you created and invoices you matched are'
  },
  cards: {
    // support
    'rd-sup-path': { name: 'Support rounds at GitLab and PostHog', what: 'support#r-path.deep:2', how: 'support#r-path.deep:1', ex: 'support#r-path.deep:3', vs: '-', texts: 'support#r-path' },
    'rd-sup-broken': { name: 'Broken system round', what: 'support#r-broken.what:1', how: 'support#r-broken.checks:1 support#r-broken.checks:3', ex: 'support#r-broken.deep:7', vs: '-', texts: 'support#r-broken' },
    'rd-sup-loop': { name: 'AWS support loop', what: 'support#r-path.deep:7/1', how: 'support#r-path.deep:7/3-4', ex: 'support#r-path.deep:7/2', vs: '-' },
    'rd-sup-questions': { name: 'AWS support technical questions', what: 'sup-dep-map.short:4', how: 'sup-dep-map.next:2/2-3', ex: '-', vs: '-', texts: 'sup-dep-map' },
    'rd-sup-format': { name: 'Round list from the recruiter (support)', what: 'support#r-path.checks:1', how: 'support#r-path.checks:2 support#r-path.checks:3', ex: '-', vs: '-' },

    // devops
    'rd-do-coding': { name: 'DevOps coding tasks', what: 'devops#rounds.deep:5/2', how: 'devops#rounds.deep:5/3-4', ex: 'devops#rounds.deep:5/5', vs: '-', texts: 'devops#rounds' },
    'rd-do-kinds': { name: 'Recurring kinds of DevOps tasks', what: 'devops#rounds.breaks:2/3', how: 'devops#rounds.deep:1/2-4', ex: '-', vs: '-' },
    'rd-do-repair': { name: 'Habits in a repair round', what: 'devops#rounds.next:3/1', how: 'devops#rounds.next:3/2', ex: 'devops#rounds.next:2/2', vs: '-' },

    // solutions
    'solutions-engineer': { what: '1-2', how: '1', ex: '1-3', vs: 'account-executive.vs:1-2', not: 'an account executive' },
    'rd-sol-order': { name: 'Solutions engineer round order', what: 'sol-loop.deep:13', how: 'sol-loop.deep:7 sol-loop.deep:8 sol-loop.deep:9', ex: 'sol-loop.deep:14', vs: '-', texts: 'sol-loop' },
    'mock-discovery': { how: '1-2', ex: '1-2', vs: '1-2', not: 'a mock demo' },
    'mock-demo': { how: '1-3', ex: '1-2', vs: '1-2', not: 'a real demo' },
    'rd-sol-tech': { name: 'Technical talk without code', what: 'se#screen.what:1-3', how: 'se#screen.more:2/2-3', ex: 'se#screen.short:1-2', vs: '-', texts: 'se#screen', also: 'coachability' },
    'rd-sol-junior': { name: 'Associate solutions engineer rounds', what: 'se#junior.what:1 se#junior.what:3', how: 'se#junior.more:1/2-3', ex: 'se#junior.checks:2', vs: '-', texts: 'se#junior' },
    'rd-sol-skip': { name: 'Low-value study for solutions rounds', what: 'se#leaveout.points:2', how: 'se#leaveout.points:3', ex: '-', vs: '-', texts: 'se#leaveout' },

    // forward deployed
    'forward-deployed-engineer': { how: '1-2', ex: '1', vs: '1-2', not: 'a solutions engineer' },
    'rd-fde-order': { name: 'Forward deployed rounds', what: 'se#loopfde.what:2-3', how: 'se#loopfde.more:2', ex: 'se#loopfde.next:4/2', vs: '-', texts: 'se#loopfde' },
    'rd-fde-motive': { name: 'Product engineer', what: 'se#loopfde.short:1', how: 'se#loopfde.more:4/2', ex: '-', vs: 'se#loopfde.short:2', not: 'a forward deployed engineer' },
    'deployment-strategist': { how: '1-2', ex: '1', vs: '1-2', not: 'a forward deployed engineer' },
    'rd-fde-balance': { name: 'Weekly practice for forward deployed rounds', what: 'se#loopfde.checks:1', how: 'se#loopfde.breaks:2/2-3 se#loopfde.breaks:3/2', ex: 'se#loopfde.deep:3', vs: '-' },
    'rd-fde-pilot': { name: 'Pilot result story (strategist)', what: 'se#strategist.checks:1', how: 'se#strategist.points:1-2', ex: 'se#strategist.points:3', vs: '-', texts: 'se#strategist' },

    // related jobs
    'rd-sim-sa': { name: 'AWS solutions architect rounds', what: 'se#sa.checks:2/1', how: 'se#sa.what:3 se#sa.checks:2/2-3', ex: 'se#sa.deep:2', vs: '-', texts: 'se#sa' },
    'partner-solutions-architect': { how: '1', ex: '1-2', vs: '1-2', not: 'a solutions engineer', texts: 'se#partner' },
    'rd-sim-impl': { name: 'Implementation engineer', what: 'se#impl.what:1', how: 'se#impl.more:3/2-3', ex: 'se#impl.checks:2', vs: 'se#impl.what:3', not: 'forward deployed work', texts: 'se#impl' },
    'rd-sim-integration': { name: 'Integration engineer', what: 'se#integration.what:1-3', how: 'se#integration.points:1-3', ex: 'se#integration.checks:1', vs: '-', texts: 'se#integration' },
    'rd-sim-delivery': { name: 'Delivery consultant', what: 'se#delivery.what:1', how: 'se#delivery.what:2', ex: 'se#delivery.more:4/1-2', vs: '-', texts: 'se#delivery' },
    'rd-sim-enable': { name: 'Product enablement engineer', what: 'se#enablement.what:1', how: 'se#enablement.more:1/1-2', ex: 'se#enablement.checks:1', vs: '-', texts: 'se#enablement' },
    'rd-sim-o2c': { name: 'Order to cash', what: 'se#o2c.what:1', how: 'se#o2c.points:1-4', ex: 'se#o2c.breaks:4/2', vs: 'se#o2c.more:4', not: 'procure to pay', texts: 'se#o2c' },

    // analytics and BI
    'rd-data-loop': { name: 'Kinds of analytics rounds', what: 'bi#live.deep:13/3', how: 'bi#live.deep:13/2 bi#live.deep:13/4', ex: 'bi#live.deep:14/2', vs: '-' },
    'rd-data-live': { name: 'Live query round', what: 'bi#live.checks:1', how: 'bi#live.points:1-3', ex: 'bi#live.checks:2', vs: '-', texts: 'bi#live' },
    'rd-data-timed': { name: 'Timed test for analytics', what: 'bi#live.checks:3', how: 'bi#live.deep:4/3', ex: 'bi#live.deep:4/2', vs: '-' },
    'stakeholder-round': { how: '1', ex: '1', vs: '1-2', not: 'a case round', texts: 'bi#p-people' },
    'take-home-debrief': { name: 'Take-home debrief', how: '1', ex: '1-2', vs: '1-2', not: 'the take-home' },
    'rd-data-ai': { name: 'AI rules in data interviews', what: 'bi#live.checks:6', how: 'bi#live.more:3/1-2', ex: '-', vs: '-' },
    'rd-data-prep': { name: 'Preparation order for data rounds', what: 'ae-how.points:1', how: 'ae-how.points:2-3 ae-how.deep:5', ex: '-', vs: '-', texts: 'ae-how' },

    // program manager
    'rd-pm-structured': { name: 'Scoring rubric', what: 'pm-hiring.deep:18 pm-hiring.deep:17', how: 'pm-hiring.trap:2/3', ex: 'pm-hiring.deep:19 pm-hiring.deep:20', vs: '-', texts: 'pm-hiring' },
    'rd-pm-amazon': { name: 'Amazon program manager loop', what: 'pm-hiring.deep:12/1', how: 'pm-hiring.deep:12/2', ex: 'pm-hiring.deep:13/1', vs: '-' },
    'rd-pm-case': { name: 'Case answer order (program manager)', what: 'pm-hiring.deep:4', how: 'pm-hiring.deep:2', ex: 'pm-hiring.deep:5/1', vs: '-' },
    'rd-pm-plan': { name: '30, 60 and 90 day plan (program manager)', what: 'pm-hiring.next:1', how: 'pm-hiring.trap:1/2-3', ex: '-', vs: '-' },

    // analyst
    'rd-an-stages': { name: 'Details to get about an analyst round', what: 'ana-hiring.points:1', how: 'ana-hiring.points:2-4', ex: '-', vs: '-', texts: 'ana-hiring' },
    'rd-an-gov': { name: 'Government panel interview', what: 'analytics#rd-gov.what:1', how: 'analytics#rd-gov.what:2 analytics#rd-gov.more:1/4', ex: 'analytics#rd-gov.what:3', vs: '-', texts: 'analytics#rd-gov' },
    'rd-an-case': { name: 'Capital One case round', what: 'analytics#rd-capone.what:1', how: 'analytics#rd-capone.points:1-2', ex: '-', vs: '-', texts: 'analytics#rd-capone' },
    'rd-an-critique': { name: 'Capital One statistics round', what: 'analytics#rd-capone.what:3', how: 'analytics#rd-capone.points:3-4', ex: 'analytics#rd-capone.more:2/1', vs: '-' },

    // AI and software
    'rd-ai-rule': { name: 'AI rule of each round', what: 'oa#airules.what:2', how: 'oa#airules.what:1', ex: 'oa#airules.more:6/2-3', vs: '-', texts: 'ai-rnd' },
    'project-walkthrough': { how: '1', ex: '1', vs: '1-2', not: 'a behavioral question' },
    'rd-ai-coding': { name: 'Forms of an AI or software coding round', what: 'ai-rnd.points:2', how: 'ai-rnd.next:2', ex: '-', vs: '-' },
    'rd-ai-penalty': { name: 'Penalty for unapproved AI use', what: 'ai-rnd.trap:1/3', how: 'oa#airules.breaks:5/2', ex: 'oa#airules.next:3/2', vs: '-' },

    // sales and revenue operations
    'rd-rev-loop': { name: 'RevOps case rounds', what: 'revops#loop.what:1', how: 'revops#loop.what:2', ex: 'revops#loop.more:1/1-3', vs: '-', texts: 'revops#loop' },
    'rd-rev-analysis': { name: 'Analysis take-home', what: 'revops#kinds.what:1', how: 'revops#kinds.points:1-3', ex: '-', vs: 'revops#kinds.what:2', not: 'a build take-home', texts: 'revops#kinds' },
    'rd-rev-walk': { name: 'Take-home walkthrough call', what: 'revops#walkthrough.what:1', how: 'revops#walkthrough.what:2', ex: 'revops#walkthrough.more:2/2-3', vs: '-', texts: 'revops#walkthrough' },
    'live-change': { name: 'Live change', how: 'revops#walkthrough.more:1/2 revops#walkthrough.points:3', ex: '1-2', vs: '-' },
    'rd-rev-manager': { name: 'Ownership and judgment round', what: 'revops#ownership.what:1', how: 'revops#ownership.what:2-3', ex: '-', vs: '-', texts: 'revops#ownership' },
    'rd-rev-skip': { name: 'Rarely asked RevOps topics', what: 'revops#leaveout.what:1', how: 'revops#leaveout.what:2', ex: 'revops#leaveout.checks:2', vs: '-', texts: 'revops#leaveout' },

    // data center
    'rd-dc-tech': { only: 'dc-tech', name: 'Data center technician interviews', what: 'dct-hire.trap:1/2', how: 'dct-hire.trap:2/2', ex: '-', vs: '-', texts: 'dct-hire dct-nohands dct-unsure' },
    'rd-dc-story': { only: 'procure logistics ie dc-capacity controls pm', name: 'Planner interview story', what: 'dcc-interview.points:2', how: 'dcc-interview.points:3-4', ex: 'dcc-interview.points:5', vs: '-', texts: 'dcc-interview' },
    'rd-dc-system': { only: 'procure logistics ie dc-capacity controls pm', name: 'Self-rating on a system', what: 'dcc-interview.trap:2/1-2', how: 'dcc-interview.trap:2/3', ex: 'dcc-interview.next:4/2', vs: '-' }
  },
  titles: { 'bi#p-people': 'Four steps with a stakeholder' },
  short: 'tcp dns raid dhcp',
  drop: 'bi#live.deep:9/2 dct-hire.next:4',
  forms: { LRU: ['least recently used', 'lru-cache.short:1'], STAR: ['Situation, Task, Action, Result', 'star-method.short:1'] },
  rows: {
    facts: {
      support: [
        ['15', 'rd-sup-path', 'support#r-path.table:4'],
        ['60', 'rd-sup-path', 'support#r-path.table:1'],
        ['60', 'rd-sup-path', 'support#r-path.table:3'],
        ['60', 'rd-sup-path', 'support#r-path.table:5'],
        ['60', 'rd-sup-path', 'support#r-path.table:6'],
        ['full', 'rd-sup-path', 'support#r-path.table:2']
      ],
      devops: [
        ['60', 'rd-do-kinds', 'devops#rounds.table:8'],
        ['full', 'rd-do-repair', 'devops#rounds.table:5']
      ],
      fde: [
        ['15', 'rd-fde-order', 'A case or a vague problem', '14 of 25 jobs that print their steps', 'se#loopfde.table:1 se#loopfde.more:1/2'],
        ['60', 'rd-fde-order', 'Live or timed coding', '5 of 25 jobs that print their steps', 'se#loopfde.table:2 se#loopfde.more:1/2'],
        ['full', 'rd-fde-order', 'Take-home project', '6 of 25 jobs that print their steps', 'se#loopfde.table:4 se#loopfde.more:1/2']
      ],
      revops: [
        ['15', 'rd-rev-loop', 'revops#loop.table:1'],
        ['60', 'rd-rev-walk', 'Demo in a 30-minute walkthrough', '5 to 8 minutes', 'revops#walkthrough.table:1 revops#loop.more:1/5'],
        ['60', 'rd-rev-walk', 'Live change in a 30-minute walkthrough', '10 minutes', 'revops#walkthrough.table:3 revops#loop.more:1/5']
      ],
      datacenter: [
        ['60', 'rd-dc-tech', 'Technician: troubleshooting, then', 'Behavioral questions, Linux basics and server parts, then RAID, DNS and DHCP, fiber, and power and cooling', 'dct-hire.next:4 dct-hire.trap:1/2']
      ],
      lengths: [
        ['15', 'rd-sol-order', 'Solutions demo round', '60 to 90 minutes at GitLab', 'sol-loop.deep:9'],
        ['60', 'rd-sol-order', 'Solutions hiring manager round', 'an hour at GitLab and Databricks', 'sol-loop.deep:8 sol-loop.deep:9'],
        ['15', 'rd-sup-loop', 'AWS support phone interview, as people report it', '45 to 60 minutes', 'support#r-path.deep:7/1'],
        ['15', 'rd-pm-amazon', 'Amazon program manager loop', 'five 55-minute interviews', 'pm-hiring.deep:12'],
        ['60', 'rd-dc-tech', 'Data center technician postings', '25 lb to 50 lb; 12-hour or night shifts', 'dct-hire.trap:2/2'],
        ['full', 'rd-sim-delivery', 'AWS delivery consultant loop', '4 or 5 interviews of about an hour', 'se#delivery.table:3 se#delivery.what:2']
      ]
    },
    commands: [],
    pairs: [
      ['15', 'forward-deployed-engineer', 'Solutions engineer and forward deployed engineer', 'forward-deployed-engineer.vs:1-2'],
      ['15', 'solutions-engineer', 'Solutions engineer and account executive', 'account-executive.vs:1-2'],
      ['15', 'mock-discovery', 'Mock demo and mock discovery', 'mock-discovery.vs:1-2'],
      ['60', 'deployment-strategist', 'Forward deployed engineer and strategist', 'deployment-strategist.vs:1-2'],
      ['60', 'take-home-debrief', 'Take-home and debrief', 'take-home-debrief.vs:1-2'],
      ['60', 'rd-rev-analysis', 'Analysis and build take-home', 'Analysis: a file of deals or accounts and a business question. Build: a small working system on a fictional company.', 'revops#kinds.what:1-2'],
      ['60', 'rd-fde-motive', 'Product engineer and forward deployed engineer', 'A product engineer builds one product for many users. A forward deployed engineer solves one customer\'s problem inside their data and systems.', 'se#loopfde.short:1-2'],
      ['full', 'stakeholder-round', 'Case round and stakeholder round', 'stakeholder-round.vs:1-2'],
      ['full', 'partner-solutions-architect', 'Solutions engineer and partner architect', 'partner-solutions-architect.vs:1-2']
    ]
  }
});
