// Behavioral drill data: each employer's own stated values, quoted or closely paraphrased from its pages (read 2026-12-16),
// and original practice prompts tied to them. The prompts are written for practice; none is a known interview question.
// "basis" says how solid each employer's entry is.
window.BEHAVIORAL = {
  employers: {
    capitalone: {
      name: 'Capital One', role: 'Sr. Business Analyst, Global Payment Network (R1007646)',
      basis: 'Values from Capital One\'s careers site. Interview format from its own interview-preparation articles, written mainly for student and early-career candidates.',
      format: 'Capital One says business analyst candidates usually get a mini case, then a virtual Power Day with two or three more cases, a product strategy conversation, and one or two job fit or behavioral interviews ("Tell me about a time"). It names problem solving, influence, and results focus as behavioral themes. It publishes no scoring rubric.',
      values: [
        { name: 'Excellence: Strategically Bold', text: 'Breakout ideas and entrepreneurial thinking, while respecting the strategic plan.' },
        { name: 'Excellence: Intellectually Rigorous', text: 'Exercise judgement, challenge conventional thinking, and make fact-based decisions.' },
        { name: 'Do the right thing: Responsible', text: 'Act ethically and thoughtfully, whatever your role or level.' },
        { name: 'Do the right thing: Vulnerable', text: 'Treats admitting what you do not know as courage, not weakness.' },
        { name: 'Do the right thing: Teamwork Mindset', text: 'Share information, time, and knowledge.' },
        { name: 'Do the right thing: Respectful', text: 'Treat others with respect and dignity.' }
      ],
      src: 'https://www.capitalonecareers.com/how-we-work',
      src2: 'https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101'
    },
    freddiemac: {
      name: 'Freddie Mac', role: 'Credit Risk Data Analyst Professional (JR17693); Quantitative Analytics Professional (JR17762)',
      basis: 'Values, competencies, and the four hiring steps from Freddie Mac\'s careers site. Both postings showed as no longer posted on 2026-12-16; their text was still in the page source.',
      format: 'Four steps: apply, a screen with a Talent Advisor, a series of interviews with the hiring leader and team, then selection, offer, and reference checks. Freddie Mac says to expect technical questions, specific examples from your work, and behavioral questions tied to its values and competencies. It says STAR is not formally used there but can help you structure an answer.',
      values: [
        { name: 'We are mission driven', text: 'Put the health of the housing finance market first in business decisions.' },
        { name: 'We do the right thing', text: 'Lead with integrity.' },
        { name: 'We perform with excellence', text: 'Approach challenges thoughtfully.' },
        { name: 'We are welcoming', text: 'Embrace different perspectives and support each other.' },
        { name: 'Competencies', text: 'Lead, Collaborate, Deliver Results, Focus on Stakeholders, Grow and Develop.' }
      ],
      src: 'https://careers.freddiemac.com/us/en/values-and-competencies',
      src2: 'https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process'
    },
    cisco: {
      name: 'Cisco', role: 'Sales Operations Analyst (2023574), Workspace for Government team',
      basis: 'Hiring steps from Cisco\'s careers site; principles from Cisco\'s purpose reporting hub. The posting names no SQL, Excel, BI, or CRM tool.',
      format: 'Cisco lists six steps: Learn, Search and apply, Connect, Prepare, Interview and assessment, and What\'s next. It says the process varies by role, some roles include a third-party assessment, interviews are by Webex, phone, or in person and never by chat or email, and the process takes about 2 to 3 weeks.',
      values: [
        { name: 'Think Really Big', text: 'Cisco\'s first Guiding Principle.' },
        { name: 'Play to Win', text: 'The second Guiding Principle.' },
        { name: 'Drive Durable Growth', text: 'The third Guiding Principle.' },
        { name: 'From the posting', text: 'Process optimization, program execution, communication and presentation, licensing and order support, SOPs and training.' }
      ],
      src: 'https://www.cisco.com/c/m/en_us/about/purpose/reporting-hub/people/employee-experience.html',
      src2: 'https://careers.cisco.com/global/en/how-we-hire'
    },
    navyfederal: {
      name: 'Navy Federal Credit Union', role: 'Technical Product Analyst (32243); System Analyst (34692)',
      basis: 'Weakest entry. No formal values list was found. The interview details come from search-engine snippets of Navy Federal\'s FAQ page, not a direct read, so treat them as unconfirmed. Job 34692 could not be found on 2026-12-16.',
      format: 'Unconfirmed: required assessments come before the application is complete; the hiring team picks an interview panel; interviews may take several rounds by phone, Microsoft Teams video, or in person, never by text only. Posting 32243 says an assessment may be required.',
      values: [
        { name: 'From the careers site', text: '"We promote collaboration, camaraderie and fun."' },
        { name: 'From the posting', text: '"Make our mission your passion." Duties: user stories and acceptance criteria, reports and dashboards, core banking platforms, agile delivery.' }
      ],
      src: 'https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/working-at-navy-federal',
      src2: 'https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs'
    },
    fairfax: {
      name: 'Fairfax County', role: 'Statistical and Data Specialist II (26-01265), Domestic and Sexual Violence Services',
      basis: 'Hiring steps from the county HR site; posting from governmentjobs.com; values from the countywide strategic plan and the division\'s own strategic plan. The official class specification could not be found.',
      format: 'Applications are screened against minimum, then preferred qualifications. The 10 to 15 closest matches form the Referred List; at least half plus one are interviewed, usually by a panel of three or more. The posting says: panel interview, and may include an exercise. Public-sector panels often follow structured interview practice: the same questions in the same order for every candidate, scored on a common scale.',
      values: [
        { name: 'One Fairfax', text: 'All residents deserve an equitable opportunity to succeed.' },
        { name: 'Effective and efficient government', text: 'Manage resources responsibly, respond to needs, and provide exceptional services.' },
        { name: 'Division values', text: 'Collaboration, Trauma-Informed, Person-centered, Empathy, Accountability, Equity, and Manage with Data.' }
      ],
      src: 'https://www.fairfaxcounty.gov/familyservices/domestic-and-sexual-violence-services/strategic-plan',
      src2: 'https://www.fairfaxcounty.gov/hr/hiring-process-overview'
    }
  },
  // Practice prompts. "emp" lists the employers whose stated values the prompt maps to.
  prompts: [
    { id: 'b01', emp: ['capitalone', 'freddiemac', 'fairfax'], value: 'Intellectually Rigorous; Deliver Results; Manage with Data', q: 'Tell me about a time your analysis changed a decision.' , tip: 'Name the decision, the number that changed it, and what happened after.' },
    { id: 'b02', emp: ['capitalone', 'freddiemac'], value: 'Responsible; We do the right thing', q: 'Tell me about a time you found an error in your own work after you had shared it.', tip: 'Say how fast you raised it and what you changed so it does not happen again.' },
    { id: 'b03', emp: ['capitalone', 'cisco', 'navyfederal'], value: 'Teamwork Mindset; collaboration', q: 'Describe a time you needed data or help from a team that did not report to you.', tip: 'Show how you made it easy for them to help: a clear ask, a deadline, and what was in it for them.' },
    { id: 'b04', emp: ['capitalone'], value: 'Influence (named by Capital One)', q: 'Tell me about a time you convinced someone senior to change course.', tip: 'Lead with the evidence you used, not with how persistent you were.' },
    { id: 'b05', emp: ['freddiemac', 'fairfax'], value: 'Focus on Stakeholders; Person-centered', q: 'Tell me about a time you explained a technical finding to someone without a technical background.', tip: 'Give the one sentence you used and how you checked it was understood.' },
    { id: 'b06', emp: ['cisco', 'navyfederal'], value: 'Process optimization; agile delivery', q: 'Describe a process you made faster or less error-prone.', tip: 'Give the before and after numbers: hours, errors, or turnaround.' },
    { id: 'b07', emp: ['capitalone', 'cisco'], value: 'Strategically Bold; Think Really Big', q: 'Tell me about an idea you proposed that went beyond your assigned task.', tip: 'Include how you tested it small before asking for more.' },
    { id: 'b08', emp: ['freddiemac', 'capitalone'], value: 'Grow and Develop; Vulnerable', q: 'Tell me about a time you had to learn a tool or subject quickly.', tip: 'Say what you did first, how you checked your understanding, and how long it took.' },
    { id: 'b09', emp: ['navyfederal', 'cisco'], value: 'Requirements and delivery', q: 'Tell me about a time requirements changed late in a project.', tip: 'Show how you captured the change, weighed it, and who decided.' },
    { id: 'b10', emp: ['fairfax'], value: 'Accountability; grant reporting', q: 'Describe a time you had to meet a reporting deadline with incomplete or messy data.', tip: 'Say what you cleaned, what you flagged as a limit, and whether the deadline held.' },
    { id: 'b11', emp: ['fairfax', 'freddiemac'], value: 'Equity; We are welcoming', q: 'Tell me about a time you made sure a group was not overlooked in your analysis.', tip: 'Name the group, how you noticed, and what changed in the result.' },
    { id: 'b12', emp: ['capitalone', 'freddiemac', 'cisco', 'navyfederal', 'fairfax'], value: 'Results focus; Deliver Results', q: 'Tell me about the project you are proudest of.', tip: 'Pick one with a measurable result and a part that was clearly yours.' },
    { id: 'b13', emp: ['capitalone', 'freddiemac'], value: 'Respectful; Collaborate', q: 'Tell me about a disagreement with a coworker about how to do the work.', tip: 'Show that you understood their view before you made your case, and how it ended.' },
    { id: 'b14', emp: ['fairfax', 'navyfederal'], value: 'Confidentiality; member trust', q: 'Describe a time you handled sensitive or personal data.', tip: 'Name the rule you followed and one concrete control, such as small cell suppression or access limits.' }
  ]
};
