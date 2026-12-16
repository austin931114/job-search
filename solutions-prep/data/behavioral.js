// Behavioral drill data. Value names come from each employer's own page (src). The one-line notes,
// behaviors, prompts, and notes are original. None is an employer's interview question.
window.BEHAVIORAL = {
  can: [
    '<b>It can</b> help you learn each employer\'s stated values, match your own stories to them, and check that each story has a clear action and a measured result.',
    '<b>It cannot</b> tell you how an employer scores answers. Only GitLab publishes how its interviewers score: a four-point scorecard (Strong Yes, Yes, No, Strong No) against the role\'s competencies and values alignment, with STAR-structured answers expected.',
    '<b>Use real stories.</b> Write each story from your own work. Do not borrow one, and do not inflate a number you cannot defend in a follow-up question.',
    '<b>One story, several prompts.</b> Five or six strong stories usually cover every prompt here. The story builder saves your drafts in this browser only.'
  ],

  employers: [
    { key: 'gitlab', name: 'GitLab', role: 'Customer Success Engineer', tag: 'employer',
      src: 'https://handbook.gitlab.com/handbook/company/operating-principles/',
      how: 'Interviewers ask "tell me about a time" questions, expect Situation, Task, Action, Result, and rate values alignment on a four-point scorecard. The handbook says CREDIT values were set aside in late 2026 in favor of these three operating principles, which rest on a baseline called Culture of Excellence.',
      values: [
        { k: 'speed', name: 'Speed with Quality', line: 'Move fast and keep the quality bar high at the same time.' },
        { k: 'own', name: 'Ownership Mindset', line: 'The people closest to the work decide and own the result. It is never someone else\'s problem.' },
        { k: 'cust', name: 'Customer Outcomes', line: 'Success is what changes for the customer, not activity on your side.' }
      ] },
    { key: 'sumo', name: 'Sumo Logic', role: 'PreSales Solutions Engineer', tag: 'employer',
      src: 'https://www.sumologic.com/company/careers',
      how: 'Sumo Logic publishes no interview stages or scoring method.',
      values: [
        { k: 'win', name: 'Win Together', line: 'Individual results add up to a team win; align and include other views.' },
        { k: 'own', name: 'Own It', line: 'Stand by your actions and their outcomes.' },
        { k: 'hungry', name: 'Stay Hungry', line: 'Self-motivated, keep improving in small steps, solve problems under uncertainty.' },
        { k: 'cust', name: 'Be Customer Champions', line: 'Deliver value to the customer in every interaction.' }
      ] },
    { key: 'outreach', name: 'Outreach', role: 'Forward Deployed Engineer, Onboarding Services', tag: 'employer',
      src: 'https://www.outreach.ai/company/values',
      how: 'Outreach publishes no interview stages or scoring method. The posting asks candidates to embody these three values and measures the role on on-time go-live, budget and margin, utilization, customer sign-off, and AI agent adoption at handoff.',
      values: [
        { k: 'advisor', name: 'Trusted advisors', line: 'Customer first; earn trust through expertise, clear communication, and learning.' },
        { k: 'team', name: 'Win as one team', line: 'Break down silos, support colleagues, welcome other views.' },
        { k: 'own', name: 'Take ownership', line: 'Act with intention, urgency, and accountability.' }
      ] },
    { key: 'affirm', name: 'Affirm', role: 'Client Success Support Specialist II', tag: 'employer',
      src: 'https://www.affirm.com/careers',
      how: 'Affirm publishes no interview stages or scoring method. Its careers page says humans make all hiring decisions.',
      values: [
        { k: 'people', name: 'People come first', line: 'Consider the effect on people\'s lives before your own interests.' },
        { k: 'fine', name: 'No fine print', line: 'Be fully transparent and honest with customers and colleagues.' },
        { k: 'onus', name: 'It\'s on us', line: 'Take full accountability; never pass the buck.' },
        { k: 'simple', name: 'Simpler is better', line: 'Make complex things simple and clear.' },
        { k: 'push', name: 'Push the envelope', line: 'Innovate, take smart risks, and raise the bar.' }
      ] },
    { key: 'dataiku', name: 'Dataiku', role: 'Sales Engineer (East)', tag: 'employer',
      src: 'https://www.dataiku.com/careers/',
      how: 'Dataiku publishes no interview stages or scoring method. The open posting is titled Sales Engineer (East); no Sales Engineer II title was found.',
      values: [
        { k: 'div', name: 'Diversity of people & perspective', line: 'Mix people and perspectives to shape data and AI.' },
        { k: 'open', name: 'Tolerance & open-mindedness', line: 'Welcome differences and new ideas.' },
        { k: 'team', name: 'Accountable camaraderie', line: 'Think, act, and celebrate as a team, and hold each other to account.' },
        { k: 'balance', name: 'Work-life balance', line: 'Count progress, not hours.' },
        { k: 'learn', name: 'Dedicated to learning', line: 'Grow yourself by helping others grow.' },
        { k: 'long', name: 'Conscious long-term responsibility', line: 'Maximize your positive effect on the world.' }
      ] },
    { key: 'ramp', name: 'Ramp', role: 'Technical Consultant, NetSuite', tag: 'employer',
      src: 'https://ramp.com/about-us',
      how: 'Ramp publishes no interview stages or scoring method. Its careers page says it only hires builders.',
      values: [
        { k: 'grow', name: 'Grow without fear', line: 'Meet new challenges as the company grows, without fear.' },
        { k: 'cust', name: 'We win when customers win', line: 'Ramp succeeds when its customers succeed.' },
        { k: 'amp', name: 'Amp it up', line: 'Speed matters.' },
        { k: 'team', name: 'We\'re one team', line: 'To go far, go together.' },
        { k: 'all', name: 'Ramp is built for everyone', line: 'Help every kind of business be more successful.' },
        { k: 'own', name: 'Take ownership', line: 'Act as an owner of the company and its results.' }
      ] },
    { key: 'rescale', name: 'Rescale', role: 'Customer Success Engineer', tag: 'employer',
      src: 'https://rescale.com/company/about/',
      how: 'Rescale publishes its stages: human resume review, recruiter call, a 45-minute hiring manager interview, then team interviews that may include an assessment. It publishes no scoring method.',
      values: [
        { k: 'growth', name: 'Growth Mindset Gets to Great', line: 'Persist and keep learning until the work is great.' },
        { k: 'run', name: 'Run Fast, Own The Outcome', line: 'Move with speed and keep your promises.' },
        { k: 'iter', name: 'Iterate to Innovate', line: 'Deliver early and improve through feedback.' },
        { k: 'team', name: 'Team Over Self', line: 'How the team reaches a goal matters as much as the goal.' }
      ] },
    { key: 'schneider', name: 'Schneider Electric', role: 'EOEM Strategic Account Specialist', tag: 'reported',
      src: 'https://careers.se.com/',
      how: 'Not confirmed on a page opened by the research: the careers site refused automated reads. Value names come from search-index text of the careers page. The one-line notes below are plain readings of each name, not Schneider\'s wording. Open the careers page in a browser to read the real definitions.',
      values: [
        { k: 'incl', name: 'Inclusion', line: 'Every voice is heard.' },
        { k: 'mastery', name: 'Mastery', line: 'Rely on expertise and know-how.' },
        { k: 'purpose', name: 'Purpose', line: 'Not read on a Schneider page.' },
        { k: 'action', name: 'Action', line: 'Act with accountability and speed, with the customer in mind.' },
        { k: 'cur', name: 'Curiosity', line: 'Curiosity sparks new ideas.' },
        { k: 'team', name: 'Teamwork', line: 'Not read on a Schneider page.' }
      ] }
  ],

  // Part 1: which value does this behavior show most directly? `also` lists values that also fit.
  match: [
    { employer: 'gitlab', t: 'You stop reporting how many training sessions you ran and start reporting how many teams now ship through the pipeline you set up.', a: 'cust', why: 'The principle measures success by what changes for the customer, not by activity on your side.' },
    { employer: 'gitlab', t: 'A customer\'s question falls between support and professional services. You take it, find the answer, and close the loop yourself.', a: 'own', why: 'Ownership Mindset: it is never someone else\'s problem.' },
    { employer: 'gitlab', t: 'You ship a small first version of a customer\'s migration runbook in two days, with tests, rather than a complete one in three weeks.', a: 'speed', why: 'Speed with Quality: move fast without lowering the quality bar.' },
    { employer: 'gitlab', t: 'Before a cadence call, you check whether last month\'s agreed outcome actually happened in the customer\'s data.', a: 'cust', also: ['own'], why: 'Checking the customer\'s result, not your plan, is the Customer Outcomes habit. It also shows ownership of your commitment.' },
    { employer: 'gitlab', t: 'You make a reversible configuration decision for a customer workshop yourself, as the person closest to the work, and tell your manager afterward.', a: 'own', why: 'The principle says the people closest to the work make the decisions about it and own the result.' },
    { employer: 'sumo', t: 'You share your proof of value template and lessons with the other solutions engineers after a hard win.', a: 'win', why: 'Win Together: individual results for a collective win.' },
    { employer: 'sumo', t: 'A prospect\'s security team asks for a detection you have never built. You learn it over the weekend and show it on Monday.', a: 'hungry', also: ['cust'], why: 'Stay Hungry: self-motivated, solution-oriented under uncertainty. It also serves the customer.' },
    { employer: 'sumo', t: 'Your demo misconfiguration caused a wrong number on the prospect\'s dashboard. You tell them, fix it, and explain what changed.', a: 'own', why: 'Own It: stand by your actions and their outcomes.' },
    { employer: 'sumo', t: 'After the deal closes, you join the first onboarding call so the customer does not have to explain their environment again.', a: 'cust', why: 'Be Customer Champions: value in every interaction and a seamless experience.' },
    { employer: 'outreach', t: 'You tell a customer that the sequence design they want will hurt their email deliverability, explain why, and propose a safer one.', a: 'advisor', why: 'Trusted advisors: customer first, building trust through expertise and clear communication.' },
    { employer: 'outreach', t: 'You pull in the support team\'s CRM expert early when a sync error blocks go-live, instead of working alone for two days.', a: 'team', why: 'Win as one team: break down silos and support one another.' },
    { employer: 'outreach', t: 'A go-live slips because of a task you owned. You reset the plan with the customer that day and deliver the new date.', a: 'own', why: 'Take ownership: act with intention, urgency, and accountability.' },
    { employer: 'outreach', t: 'You spend an evening learning how a new AI agent feature works so you can configure it correctly for a customer next week.', a: 'advisor', also: ['own'], why: 'The Trusted advisors value names continuous learning. Owning your growth also fits Take ownership.' },
    { employer: 'affirm', t: 'A merchant asks why a fee appears on a report. You explain exactly how it is calculated, including the part they will not like.', a: 'fine', why: 'No fine print: complete transparency and honesty with customers.' },
    { employer: 'affirm', t: 'A refund failed because of a step you gave the merchant wrong. You say so, give the right step, and check the refund lands.', a: 'onus', why: 'It\'s on us: full accountability, no passing the buck.' },
    { employer: 'affirm', t: 'You rewrite a 12-step merchant setup guide into 5 steps with screenshots, and setup tickets fall.', a: 'simple', why: 'Simpler is better: make complex things simple and clear.' },
    { employer: 'affirm', t: 'You notice an end customer was charged twice and push to fix it before the merchant even asks.', a: 'people', also: ['onus'], why: 'People come first: consider the impact on people\'s lives first. Fixing it unasked also shows accountability.' },
    { employer: 'affirm', t: 'You propose and test a new macro that drafts first replies for the five most common merchant tickets.', a: 'push', why: 'Push the envelope: innovate, take smart risks, raise the bar.' },
    { employer: 'dataiku', t: 'After a proof of value, you write up what you learned and run a 30-minute session for the other sales engineers.', a: 'learn', why: 'Dedicated to learning: grow yourself by helping others grow.' },
    { employer: 'dataiku', t: 'A prospect\'s analysts want a visual tool and its data scientists want code. You design the demo so both groups see their own way of working.', a: 'open', also: ['div'], why: 'Tolerance and open-mindedness: welcome different ways of working. It also respects diverse perspectives.' },
    { employer: 'dataiku', t: 'You miss a commitment to your account executive, say so in the team channel, and agree a new date with them.', a: 'team', why: 'Accountable camaraderie: act as a team and hold yourself to account.' },
    { employer: 'ramp', t: 'You finish a customer\'s NetSuite mapping a week early so their controller can test it before month-end close.', a: 'amp', also: ['cust'], why: 'Amp it up: speed matters. It also helps the customer win.' },
    { employer: 'ramp', t: 'You measure your implementations by how many days the customer\'s close got shorter, not by how many you finished.', a: 'cust', why: 'We win when customers win: success is the customer\'s success.' },
    { employer: 'ramp', t: 'A sync error comes from a gap in the integration, not the customer. You file it with engineering, with steps to reproduce, and follow it to the fix.', a: 'own', why: 'Take ownership: treat the company\'s problem as yours.' },
    { employer: 'rescale', t: 'You give a customer a first simulation workflow in 3 days and improve it each week from their feedback, instead of waiting a month for a perfect one.', a: 'iter', why: 'Iterate to Innovate: deliver early and improve through feedback.' },
    { employer: 'rescale', t: 'You promised a benchmark by Friday. You deliver it on Friday, with what it does not yet cover listed.', a: 'run', why: 'Run Fast, Own The Outcome: speed and keeping your promises.' },
    { employer: 'rescale', t: 'You hand a large customer to a colleague with better domain knowledge, and coach them on the account history.', a: 'team', why: 'Team Over Self: how the team succeeds matters as much as who gets credit.' }
  ],

  // Part 2: story prompts. `values` are employer:valueKey pairs the story can show.
  prompts: [
    { id: 'p01', comp: 'Customer outcome', q: 'Tell me about a time your work changed a measurable result for a customer or internal user.',
      values: ['gitlab:cust', 'sumo:cust', 'outreach:advisor', 'affirm:people', 'ramp:cust'],
      look: ['A before and after number the customer cares about', 'Why that result mattered to their business', 'What you did that made the difference'],
      trap: 'Describing your activity (meetings held, features built) instead of what changed for the customer.' },
    { id: 'p02', comp: 'Ownership', q: 'Tell me about a problem that was not your job that you took on anyway.',
      values: ['gitlab:own', 'sumo:own', 'outreach:own', 'affirm:onus', 'ramp:own'],
      look: ['Why nobody else owned it', 'The steps you took and who you pulled in', 'How you closed the loop'],
      trap: 'A story where you only raised the issue and someone else fixed it.' },
    { id: 'p03', comp: 'A mistake', q: 'Tell me about a mistake you made with a customer or stakeholder, and what you did next.',
      values: ['sumo:own', 'affirm:onus', 'affirm:fine', 'outreach:own'],
      look: ['A real mistake that was yours', 'How fast you told the people affected', 'What you changed so it does not repeat'],
      trap: 'A fake mistake such as "I work too hard", or blaming someone else.' },
    { id: 'p04', comp: 'Explaining the technical', q: 'Tell me about a time you explained a complex technical topic to a non-technical audience.',
      values: ['affirm:simple', 'outreach:advisor', 'sumo:cust'],
      look: ['Who the audience was and what they needed to decide', 'How you simplified without being wrong', 'How you checked they understood'],
      trap: 'Explaining the topic again in the interview with jargon.' },
    { id: 'p05', comp: 'Difficult customer', q: 'Tell me about a time a customer or stakeholder was frustrated with you or your team.',
      values: ['affirm:people', 'outreach:advisor', 'gitlab:cust'],
      look: ['What caused the frustration, in their view', 'How you listened before you answered', 'The outcome and the state of the relationship afterward'],
      trap: 'Making the customer the villain of the story.' },
    { id: 'p06', comp: 'Saying no', q: 'Tell me about a time you had to tell someone that what they wanted was not possible or not a good idea.',
      values: ['affirm:fine', 'outreach:advisor', 'gitlab:cust'],
      look: ['Why you said no, with evidence', 'The alternative you offered', 'How the person reacted and what happened next'],
      trap: 'A story where you avoided saying no and the problem grew.' },
    { id: 'p07', comp: 'Speed and quality', q: 'Tell me about a time you had to deliver fast without cutting corners.',
      values: ['gitlab:speed', 'sumo:hungry', 'outreach:own', 'ramp:amp', 'rescale:run'],
      look: ['The deadline and why it mattered', 'What you cut and what you protected', 'How you checked quality'],
      trap: 'A story where speed won and quality quietly lost.' },
    { id: 'p08', comp: 'Learning fast', q: 'Tell me about a time you had to learn a new tool or domain quickly to help someone.',
      values: ['sumo:hungry', 'outreach:advisor', 'affirm:push', 'dataiku:learn', 'rescale:growth'],
      look: ['How little you knew at the start', 'How you learned: sources, people, practice', 'The result you delivered with it'],
      trap: 'Listing courses instead of showing what you built or solved.' },
    { id: 'p09', comp: 'Teamwork across functions', q: 'Tell me about a time you worked with another team to solve a customer problem.',
      values: ['sumo:win', 'outreach:team', 'gitlab:own', 'dataiku:team', 'rescale:team'],
      look: ['Why one team could not solve it alone', 'How you aligned on who does what', 'The shared result'],
      trap: 'Saying "we" for every action, so the interviewer cannot tell what you did.' },
    { id: 'p10', comp: 'Improving a process', q: 'Tell me about a time you made a process simpler or faster for others.',
      values: ['affirm:simple', 'affirm:push', 'gitlab:speed', 'rescale:iter'],
      look: ['The before state with a number', 'What you changed and why', 'The after state with a number'],
      trap: 'A change you proposed but did not see through.' },
    { id: 'p11', comp: 'Influence without authority', q: 'Tell me about a time you persuaded someone senior to change a decision.',
      values: ['outreach:advisor', 'gitlab:own', 'affirm:fine'],
      look: ['Their original position and why it made sense to them', 'The evidence you brought', 'The decision and what you would do differently'],
      trap: 'A story that ends with "and they agreed" but no evidence of why.' },
    { id: 'p12', comp: 'Why this role', q: 'Why do you want to move from data and AI engineering into a customer-facing technical role?',
      values: ['gitlab:cust', 'sumo:cust', 'outreach:advisor', 'affirm:people'],
      look: ['A real moment when helping a user mattered to you', 'The skills that carry over: SQL, APIs, debugging, explaining results', 'What you will need to learn, said plainly'],
      trap: 'Sounding like you are leaving engineering because it was hard, or like you see the role as easier.' }
  ],

  rubric: [
    'Is the situation short, and does the action take most of the time?',
    'Could an interviewer tell exactly what you did, not what the team did?',
    'Is the result measured, and could you defend the number if asked how you got it?',
    'Does the story show the value you meant it to show, without naming the value?',
    'Would the story still be true if your manager at the time heard it?'
  ]
};
