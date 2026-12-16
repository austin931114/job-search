// Study guide section: how the target employers hire program managers. Facts from the employers' own pages,
// checked on 2026-12-16. See research/10-program-manager-hiring.md.
(window.GUIDE = window.GUIDE || []).push(
{ id: 'hiring', topic: 'hiring', title: 'How these employers hire program managers', sub: 'What each employer says about its stages and how it scores answers, so you know what to practice.',
  summary: [
    'Amazon and Google publish the most. Both score structured answers against a fixed standard, and both ask for real examples in the STAR form.',
    'Amazon program manager phone screens are about half behavioral and half functional. Amazon TPMs get a writing assessment 2 days before a loop of five 55-minute interviews.',
    'Google scores every candidate on clear rubrics with role-related, open-ended questions. Its current pages no longer name the attributes that older guides and prep sites list.',
    'Micron, DataBank and Eaton publish little about their stages. Prepare the posting\'s skills and their stated values, and treat stage lists from prep sites as reports only.'
  ],
  blocks: [
    { h: 'Structured interviews, in one paragraph', p: 'Google\'s research guide on structured interviewing describes the method: every candidate for a job gets the same vetted questions, and interviewers score answers against a rubric written in advance, from poor to outstanding. Verizon describes the same method in its own hiring pages. This is why vague answers score low: a rubric rewards specific actions, decisions and results.' },
    { h: 'Two kinds of question', table: { head: ['Kind', 'Form', 'What it tests', 'How to answer'], rows: [
      ['Behavioral', '"Tell me about a time..."', 'What you did in the past', 'STAR: short situation and task, long action with "I", result with a number'],
      ['Hypothetical or situational', '"Imagine if..." or "What would you do if..."', 'How you think through a new problem', 'Ask clarifying questions, state assumptions, structure the problem, then decide'],
      ['Knowledge or functional', '"How would you plan...", "What is..."', 'Role-related knowledge', 'Use correct terms, give numbers, explain trade-offs'] ] } },
    { h: 'What each employer publishes', table: { head: ['Employer', 'Stages published', 'Scoring or values'], rows: [
      ['Amazon', 'Yes, per role (phone screen, writing assessment for TPMs, loop)', '16 Leadership Principles; 2 or 3 behavioral questions per interviewer'],
      ['Google', 'Yes (assessments, recruiter calls, project work for some roles, panel, decision)', 'Clear rubrics; role-related open-ended questions; no AI tools in interviews'],
      ['GitLab', 'Yes, 7 stages in the candidate handbook', 'Three operating principles since November 2026; CREDIT kept as heritage'],
      ['Twilio', 'Yes, 6 steps; 45 to 60 minutes each', 'Five Twilio Magic values; "bring them to life with real stories"'],
      ['Verizon', 'Yes, general (assessments for some roles, structured interviews)', 'Trust, Care, Excellence; behavioral, situational and knowledge questions'],
      ['Micron', 'No experienced-hire page', 'Six values: People, Innovation, Tenacity, Collaboration, Customer Focus, Speed'],
      ['Eaton', 'No stage list; STAR per its interview tips', 'Six leadership attributes'],
      ['DataBank', 'No page found', 'Four cultural cornerstones'] ] } },
    { h: 'Amazon program manager loops', ul: [
      'Program manager: a 60-minute phone screen, about half Leadership Principles and half functional. The loop covers program management, stakeholder management and a writing exercise.',
      'Technical program manager: a 60-minute technical phone screen with a senior leader, a writing assessment sent 2 days before the loop, then five 55-minute interviews, with at least one system design question. Competencies: program management, stakeholder and partner management, technical depth.',
      'Amazon asks for "I", not "we", and for metrics. It recommends STAR but does not require it.' ] },
    { trap: 'Do not prepare for Google\'s "four attributes" or "Googleyness" from prep sites as if they were official. Google\'s current hiring pages do not use those words. Prepare for what the pages do say: structured rubrics, role-related open-ended questions, how you handle ambiguity, how you work with people, and your leadership style.' },
    { trap: 'GitLab\'s CREDIT values page now redirects to its operating principles. Lead with Speed with Quality, Ownership Mindset and Customer Outcomes. Mention CREDIT only as the earlier framework.' },
    { tip: 'Write one story per competency in the behavioral page, then tag each story with the values it shows for each employer. Six to eight true stories cover most behavioral questions at every employer here.' }
  ],
  check: [
    { q: 'How long before an Amazon TPM loop does the writing assessment arrive?', a: '2 days before the loop.' },
    { q: 'What three kinds of interview question does Verizon say it uses?', a: 'Behavioral, situational and knowledge questions, the same set for every candidate.' },
    { q: 'What are GitLab\'s three operating principles?', a: 'Speed with Quality, Ownership Mindset and Customer Outcomes.' }
  ],
  sources: [
    { title: 'Amazon: Technical Program Manager interview prep', url: 'https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager', why: 'Stages, writing assessment, loop length, competencies' },
    { title: 'Amazon: Program Manager interview prep', url: 'https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager', why: 'Phone screen split and loop competencies' },
    { title: 'Google: Our hiring process', url: 'https://www.google.com/about/careers/applications/how-we-hire/', why: 'Stages, rubrics, open-ended questions, 6 to 8 weeks' },
    { title: 'Google re:Work: structured interviewing guide', url: 'https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices', why: 'How structured interviews and rubrics work' },
    { title: 'GitLab: candidate handbook', url: 'https://handbook.gitlab.com/handbook/hiring/candidate-faq/', why: 'Seven hiring stages and references' },
    { title: 'Twilio: candidate resources', url: 'https://www.twilio.com/en-us/careers/candidate-resources', why: 'Six hiring steps and interview length' },
    { title: 'Verizon: interviewing', url: 'https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/', why: 'Structured behavioral interviews and question types' },
    { title: 'Eaton: interview tips', url: 'https://www.eaton.com/us/en-us/company/careers/hiring-process/interview-tips.html', why: 'STAR method' }
  ] }
);
