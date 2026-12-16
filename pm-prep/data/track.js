// The program manager track: topics in study-guide order, the study plan, and what each employer's hiring
// process is known to contain. Facts and sources come from research/10-program-manager-hiring.md.
window.TRACK = {
  id: 'pm',
  name: 'Program and project manager',
  lead: 'Practice for interviews for program manager, technical program manager and project manager roles: Google TPM I and II (colocation infrastructure), Micron, GitLab, Twilio, Verizon, DataBank, Eaton, and Amazon infrastructure program manager roles. All questions and scenarios are original. None are an employer\'s.',
  planIntro: 'Work down the list and stop when you run out of time. For each topic: skim its terms (about 5 minutes), take its quiz from memory first, then read the guide only for what you missed. Times assume about a minute per question. Before a specific interview, read that employer\'s card below and re-order your time to its study focus.',

  // tier: more = every target employer tests it, or it is the core of the Reston roles. less = some employers. skip = optional.
  topics: [
    { id: 'planning', name: 'Scope, schedule and critical path', tier: 'more', minutes: 30, order: 1,
      why: 'Every posting asks for it. Google\'s TPM postings ask for "project plans that identify resource needs and critical path", and GitLab\'s job family lists scope, schedule, WBS and RACI. PMI\'s associate exam expects critical path at calculation level.' },
    { id: 'risk', name: 'Risk, issues and change control', tier: 'more', minutes: 25, order: 2,
      why: 'Google\'s TPM description starts with "identify risks". Amazon names obstacle identification and escalation handling. PMI\'s 2026 PMP outline names the risk register and when a risk becomes an issue.' },
    { id: 'stakeholders', name: 'Stakeholders, communication and status reporting', tier: 'more', minutes: 25, order: 3,
      why: 'Amazon lists stakeholder management and influence without authority as named competencies, and gives a writing assessment. Google asks TPMs to explain analyses to executives.' },
    { id: 'datacenter', name: 'Data center and colocation basics', tier: 'more', minutes: 35, order: 4,
      why: 'A minimum qualification for both Google TPM roles in Reston: "rack, space, power and cooling". Also the core of Amazon\'s infrastructure program manager roles and of Eaton and DataBank. This is your largest knowledge gap, so it gets the most time.' },
    { id: 'vendors', name: 'Vendors, contracts and procurement', tier: 'less', minutes: 25, order: 5,
      why: 'Google TPM II reviews vendor proposals, costs and submittals and drafts statements of work. Verizon\'s posting names vendor management and supply planning. PMI\'s outline covers contract types and vendor performance.' },
    { id: 'cost', name: 'Budget, earned value and KPIs', tier: 'less', minutes: 25, order: 6,
      why: 'GitLab publishes KPIs for this role (utilization, revenue, forecast accuracy within 5%). Micron\'s role is built on readiness KPIs and Power BI. Earned value is on PMI\'s associate outline at calculation level, but no posting names it.' },
    { id: 'delivery', name: 'Agile, Scrum and hybrid delivery', tier: 'less', minutes: 25, order: 7,
      why: 'GitLab asks for a delivery method that mixes agile and traditional practice. About 60% of PMP exam items are agile or hybrid. Infrastructure builds are mostly predictive, so it matters less for Google and Amazon.' },
    { id: 'fab', name: 'Semiconductor fab basics', tier: 'less', minutes: 20, order: 8,
      why: 'Only for Micron in Manassas: new product and tool readiness KPIs. Learn the vocabulary (tool qualification, cycle time, yield) so you can follow the hiring manager.' }
  ],
  extraGuide: [
    { id: 'hiring', name: 'How these employers hire', tier: 'more', minutes: 10 }
  ],

  steps: [
    { key: 'hiring', tier: 'more', order: 0, minutes: 10, name: 'Read how these employers hire',
      why: 'Know the stages and the scoring before you study: Amazon gives a writing assessment and five 55-minute interviews; Google scores every answer on a shared rubric.',
      links: [['Read', 'guide.html#hiring'], ['Employer cards', '#stages']] },
    { key: 'stories', tier: 'more', order: 5, minutes: 60, name: 'Behavioral stories',
      why: 'Half of an Amazon program manager phone screen is behavioral, and every employer here asks "Tell me about a time". Write 6 to 8 true stories from your own work, with a number in each result.',
      links: [['Story builder', 'behavioral.html']] },
    { key: 'scen', tier: 'more', order: 6, minutes: 35, name: 'Scenarios: judgment, reading, ordering', simTypes: ['judge', 'mc', 'rank'],
      why: 'Google tests problem solving with "Imagine if..." questions. These items practice the same moves: protect the critical path, surface bad news early, read a schedule or a capacity report.',
      links: [['Practice, 17 items', 'scenarios.html?types=judge,mc,rank']] },
    { key: 'redo', tier: 'more', order: 9, minutes: 15, name: 'Before an interview: redo your misses',
      why: 'Do this the evening before, then sleep. A short self-test after a gap helps what you relearned stay.',
      links: [['Missed questions', 'quiz.html?topics=all&mode=missed&count=all&start=1'], ['Checklist', '#checklist']] },
    { key: 'write', tier: 'less', order: 20, minutes: 40, name: 'Written answers: status report, reply, risk entry, project walk-through', simTypes: ['write'],
      why: 'Amazon sends a writing assessment before the loop, and GitLab works mostly in writing. Write each one, then compare with the model answer.',
      links: [['Practice, 4 items', 'scenarios.html?types=write']] },
    { key: 'pairs', tier: 'less', order: 21, minutes: 10, name: 'Two ways to act: employer values',
      why: 'Learn how each employer\'s values read in practice before you map your stories to them.',
      links: [['Drill', 'behavioral.html']] }
  ],

  scenarioTypes: { judge: 'Most and least effective response', mc: 'Read and decide', rank: 'Put in order', write: 'Written answer' },
  scenarioTiers: { judge: 'more', mc: 'more', rank: 'more', write: 'less' },
  scenarioLead: 'Original program scenarios: judgment calls, reading a schedule, a risk register or a capacity report, ordering steps, and written status reports and replies. They are not any employer\'s interview content.',
  scenarioRules: [
    'Surface bad news early, with the facts, the impact and the options. A late warning costs more than a revised one.',
    'Protect the critical path first. Look for recovery before you declare a slip.',
    'Make trade-offs visible and recommend one option. Take decisions above your authority to the person who owns them.',
    'Status follows a stated rule, not a mood. A color that disagrees with the facts destroys trust in every later report.',
    'Change goes through change control: log, assess, decide, re-baseline, communicate.',
    'Safety and security outrank the schedule.'
  ],
  scenarioNote: 'No employer publishes how it scores exercises like these. Rules 1 to 5 follow PMI\'s exam outlines and the US government schedule and cost guides cited in the study guide; rule 6 is standard site practice. Use the reasons to learn the pattern, not to memorize answers.',

  // How each employer says it evaluates behavior. Shown above its values on the behavioral page.
  evaluation: {
    'Amazon': 'Behavioral questions follow the Leadership Principles. Each loop interviewer asks two or three. Amazon recommends the STAR structure, "I" rather than "we", and metrics.',
    'Google': 'Every candidate is assessed with clear rubrics, and the questions are role-related and open-ended. Google recommends STAR (its "A" is "Activity") and allows no AI tools during interviews.',
    'Twilio': 'Twilio tells candidates to bring its values to life with real stories. Each interview takes 45 to 60 minutes.',
    'GitLab': 'GitLab replaced its CREDIT values with three operating principles in November 2026. Know both: lead with the new three, and recognize CREDIT if an interviewer mentions it.',
    'Verizon': 'Verizon uses structured behavioral interviews: the same questions for every candidate, of three kinds: behavioral, situational and knowledge.',
    'Eaton': 'Eaton\'s interview tips say interviews ask for real examples in the STAR form, and the Result should include what you learned.',
    'Micron': 'Micron\'s university page says to expect "Tell me about a time" questions and, for some roles, technical assessments. No page covers experienced hires.',
    'DataBank': 'No DataBank page describes its interviews. Prepare stories for its four cultural cornerstones.'
  },

  employers: [
    { name: 'Google: Technical Program Manager I and II, Colocation Infrastructure (Reston)', roles: 'TPM I: 1 year of program management plus data center or colocation experience (rack, space, power, cooling). TPM II: 2 years; statements of work, drawing sets, vendor proposals and submittals.',
      stages: [
        { name: 'Assessments', basis: 'official', what: 'Possibly the Google Hiring Assessment (workstyle skills) and a role-related assessment.' },
        { name: 'Recruiter conversations', basis: 'official', what: 'One or two short calls.' },
        { name: 'Project work, for some roles', basis: 'official', what: 'For example a case study or a writing sample.' },
        { name: 'Interview panel', basis: 'official', what: 'Video or in person. Structured, rubric-scored, role-related open-ended questions. No brain teasers, no AI tools.' },
        { name: 'Decision and offer', basis: 'official', what: 'Google says the whole process takes about 6 to 8 weeks.' },
        { name: 'TPM-specific rounds', basis: 'reported', what: 'Prep sites describe a recruiter screen, a hiring manager screen and 5 or 6 one-hour interviews. Google has no TPM page.' }
      ],
      focus: 'Data center and colocation basics first, then scope, schedule and critical path, then vendors. Practice "Imagine if..." problems out loud.',
      sources: ['https://www.google.com/about/careers/applications/how-we-hire/', 'https://www.google.com/about/careers/applications/interview-tips/', 'https://www.google.com/about/careers/applications/jobs/results/139145311015576262-technical-program-manager-i', 'https://www.google.com/about/careers/applications/jobs/results/138419014865953478-technical-program-manager-ii'] },
    { name: 'Amazon: program manager and technical program manager roles', roles: 'For example Technical Infrastructure Program Manager I (data center power utilization).',
      stages: [
        { name: 'Phone screen, 60 minutes', basis: 'official', what: 'For program managers, about half Leadership Principles and half functional. For TPMs, with a senior leader, and a second screen is possible.' },
        { name: 'Writing assessment', basis: 'official', what: 'For TPMs, sent 2 days before the loop.' },
        { name: 'Interview loop', basis: 'official', what: 'TPM: five 55-minute interviews, with at least one system design question. Each interviewer asks 2 or 3 Leadership Principle questions.' },
        { name: 'Outcome', basis: 'official', what: 'Within 5 business days for TPMs.' }
      ],
      focus: 'Behavioral stories mapped to the Leadership Principles, with "I" and numbers. The status report written answer. Data center basics for infrastructure roles.',
      sources: ['https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager', 'https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager', 'https://atoz.amazon/en-us/discover/leadership-principles'] },
    { name: 'Micron: Program Manager, Manassas (JR114945)', roles: 'New product introduction and tool install and qualification (NPI/TIQ). Phase gates Plan, Learn, Setup, Pilot, Qualify. KPIs: cycle time, readiness, risk. Tools: Microsoft Project, Power BI, JIRA, Tableau, SQL, Python. $105,560 to $139,000.',
      stages: [
        { name: 'Behavioral and technical questions', basis: 'official', what: 'Micron\'s university page only: "Tell me about a time" questions and role-based technical assessments.' },
        { name: 'On-site interview', basis: 'official', what: 'Micron\'s candidate page covers on-site logistics, with no stage list.' },
        { name: 'Experienced-hire stages', basis: 'unknown', what: 'No Micron page found.' }
      ],
      focus: 'Fab basics, KPIs and dashboards (your SQL and Power BI work counts here), scope, schedule and cost control, supplier management.',
      sources: ['https://careers.micron.com/careers/job/44973445', 'https://www.micron.com/about/careers/university-recruiting', 'https://www.micron.com/about/company'] },
    { name: 'GitLab: Professional Services Program Manager', roles: 'Multi-workstream customer engagements; hybrid agile and traditional delivery; RACI, WBS, success criteria, escalation paths. KPIs: 70% or more billable utilization for engineers, 100% of quarterly revenue target, forecast within 5%.',
      stages: [
        { name: 'Application', basis: 'official' },
        { name: 'Screening call, 30 to 40 minutes', basis: 'official', what: 'With a recruiter.' },
        { name: 'Assessment', basis: 'official', what: 'Only for certain roles. Not known for this one.' },
        { name: 'Technical interview', basis: 'official', what: 'Only for certain roles.' },
        { name: 'Team interviews', basis: 'official', what: 'Behavioral, panel or technical.' },
        { name: 'References and TMRG connection', basis: 'official', what: 'Three references, at least one a past manager.' },
        { name: 'Offer and background screening', basis: 'official' }
      ],
      focus: 'Cost and KPIs, agile and hybrid delivery, stakeholders and written status. GitLab works mostly in writing.',
      sources: ['https://handbook.gitlab.com/handbook/hiring/candidate-faq/', 'https://handbook.gitlab.com/job-families/sales/professional-services-program-manager/', 'https://handbook.gitlab.com/handbook/company/operating-principles/'] },
    { name: 'Twilio: Partner Program Manager', roles: 'Operations-heavy, 2 to 4 years: partner support queues, deal registration, onboarding SLAs, data hygiene. Tools: Zendesk, Jira, Salesforce, Airtable. Applications accepted until about 30 December 2026.',
      stages: [
        { name: 'Application review', basis: 'official' },
        { name: 'Recruiter interview', basis: 'official' },
        { name: 'Hiring manager interview', basis: 'official' },
        { name: 'Meet with Twilions', basis: 'official', what: '3 to 5 team members, possibly over several days. Each interview 45 to 60 minutes.' },
        { name: 'Presentation or technical assessment', basis: 'official' },
        { name: 'Offer', basis: 'official', what: 'Twilio says AI helps screening, but people make every hiring decision.' }
      ],
      focus: 'Stakeholders and communication, process improvement stories, KPIs and SLAs. Map stories to the five Twilio Magic values.',
      sources: ['https://www.twilio.com/en-us/careers/candidate-resources', 'https://job-boards.greenhouse.io/twilio/jobs/8370335', 'https://www.twilio.com/en-us/company/values'] },
    { name: 'Verizon: Program Manager, AI Connect Control Tower (R-1104797)', roles: 'Vendor management, supply planning and material allocation, Engineering Work Orders and outside-plant network applications, Google Workspace. Ashburn among 5 sites. $78,000 to $150,000.',
      stages: [
        { name: 'Application', basis: 'official' },
        { name: 'Assessments, some roles', basis: 'official' },
        { name: 'Structured interviews', basis: 'official', what: 'Phone, video or in person. The same questions for every candidate: behavioral, situational and knowledge.' },
        { name: 'Pre-employment checklist and onboarding', basis: 'official' }
      ],
      focus: 'Vendors and contracts, risk and change control, budget and KPIs. Read up on outside-plant work orders at a basic level.',
      sources: ['https://mycareer.verizon.com/life-at-verizon/how-we-hire/', 'https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/', 'https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1'] },
    { name: 'DataBank: Service Delivery Project Manager (remote)', roles: 'Customer liaison for managed services and cloud installations; delivery plans, early risk flags, escalations. CAPM or PMP preferred.',
      stages: [
        { name: 'Any stage', basis: 'unknown', what: 'No DataBank page on its hiring process was found.' }
      ],
      focus: 'Stakeholders and status, risk, delivery planning, colocation basics.',
      sources: ['https://apply.jobappnetwork.com/clients/14459/posting/11105790/en', 'https://www.databank.com/about/culture/'] },
    { name: 'Eaton: Area Projects Operations Lead (75675)', roles: 'Project administration for data center (MTDC and hyperscale) projects: revenue forecasts, SAP purchase records against SOWs, vendor invoices, material risks. Tools: SAP, Procore, CxAlloy. $97,000 to $143,000.',
      stages: [
        { name: 'Video and in-person interviews', basis: 'official', what: 'The posting says roles "may require" both.' },
        { name: 'STAR behavioral questions', basis: 'official', what: 'From Eaton\'s interview tips page.' },
        { name: 'Stage list', basis: 'unknown', what: 'No Eaton stage-by-stage page found.' }
      ],
      focus: 'Vendors and procurement (SOW, purchase orders, invoices), cost and forecasting, data center power basics.',
      sources: ['https://www.eaton.com/us/en-us/company/careers/hiring-process/interview-tips.html', 'https://eaton.eightfold.ai/careers/job/687239741004'] }
  ],
  checklist: [
    'Read the posting again and list its 3 to 5 must-have skills. Pick one story or one example for each.',
    'Read the employer card above and that employer\'s values on the behavioral page.',
    'For Google and Amazon infrastructure roles, re-read the data center guide section and redo its quiz misses.',
    'Prepare a 2-minute walk-through of one project you led: goal, your role, plan, one problem, a measured result.',
    'Prepare 2 or 3 questions for the interviewer about how the team plans, reports status and makes decisions.',
    'Say "I" for what you did. Give numbers. If you do not know an answer, say so and say how you would find out.',
    'Close chat and AI tools during any real assessment or interview. The work must be yours alone.'
  ]
};
