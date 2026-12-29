// The study sheets: which interview is coming up, and what to study for it, in order. Used by index.html and prepare.html.
//   kinds   sheets that most jobs share. A round with kind: 'recruiter' takes that sheet, puts its own items in front
//           and may replace the name, the time or the text.
//   groups  the job families as the start page shows them.
//   jobs    one entry per job family:
//     match   which job titles belong here (a pattern, tried from the top of the list down)
//     needs   words of which a posting of this job has at least two, for a title that fits another job too (a pattern, site/posting.js)
//     also    a few titles to show
//     role    the role profile that the quiz, the terms and the stories use (roles/*.js)
//     near    the jobs next to it, whose questions fill a long plan when this one has too few of its own. work: what a person in this job
//             takes on, for the question "Which of the support cases would I take on first?". Both can be missing.
//     sure    where the order comes from, and how far to trust it
//     rounds  name, time, what (what to expect), then the subjects of data/subjects.js in order: more, less and skip.
//             An item is a subject id, or [id, why it is here]. also: rounds that the same interview may include.
//             review: interview guides whose one-page review to read right before the call. ask: what to ask the recruiter.
// The numbers come from the notes in research/. Change them there first.
window.PATHS = {
  kinds: {
    recruiter: {
      name: 'Recruiter call', time: 'about 30 minutes',
      what: 'A first talk about you, your reason for this job, your pay range and the next steps. Use it to find out which rounds come next, because that decides what to study.',
      more: [
        'recruiter',
        ['why', 'Why this kind of job after a different one, a lower salary, and "overqualified": two of the ten answers to practice out loud first.'],
        'hire-leaving',
        'hire-auth',
        'hire-pay',
        ['hire-agency', 'If the call is from a staffing agency: your rate on W2 and on corp-to-corp, worked out before the call, and what a right to represent allows.']
      ], less: ['project', 'ai-tools', 'questions', ['interview-day', 'If the next round is at their office, or a video call that starts with an ID check.'], ['worktools', 'If the posting names a tool you have not used: 45 of the 170 saved postings name one.'], ['oa-start', 'If the next step is an online test: ask which test it is and what its rules are.']],
      ask: ['Which rounds come next, how long is each one, and who will I talk to? Is one of them in person?', 'Is there a coding round, a case or a task to do at home? Which kind?', 'Which topics should I prepare? Is there a document for it?', 'May I use AI tools, and in which rounds?']
    },
    manager: {
      name: 'Hiring manager', time: '30 to 60 minutes',
      what: 'A talk about your past work, your reason for this job, and how you would work with this team.',
      more: [
        'why',
        'project',
        'stories',
        'people-lead',
        'questions'
      ], less: ['limit', 'ai-tools', 'hire-pay', ['ind-how', 'Then open the subject for the industry of the employer.']]
    },
    takehome: {
      name: 'Take-home task', time: 'a few hours, then a talk about it',
      what: 'You work alone, and then you explain and defend what you made. Ask for the time limit and the rules on AI tools before you start.',
      more: ['takehome'], less: ['ai-tools', ['oa-ai', 'How to note allowed AI use in the README.'], 'practice']
    },
    final: {
      name: 'Final round: you, your stories, senior people', time: '30 to 60 minutes each',
      what: 'Questions about how you worked in the past, why you want this job, and often a talk with somebody senior.',
      more: ['stories', 'people-lead', 'why', 'questions', ['hire-offer', 'The offer call can come within days of this round. Practice the one ask for more pay before it does.']], less: [['interview-day', 'If this round is at their office: what to ask before, what to pack, and how to practice without notes.'], 'leader', 'project', 'limit', 'hire-checks', 'ind-how']
    }
  },

  groups: [
    { name: 'Support and operations', jobs: ['aws-support', 'it-gov', 'support', 'devops', 'dc-tech', 'dc-ops'] },
    { name: 'Customers and solutions', jobs: ['solutions', 'fde', 'implementation', 'gtm'] },
    { name: 'Data, AI and software', jobs: ['analytics-eng', 'data-analyst', 'data-eng', 'data-sci', 'ml-eng', 'ai-eng', 'swe'] },
    { name: 'Business and projects', jobs: ['bizops', 'controls', 'pm', 'procure', 'logistics', 'ie', 'dc-capacity'] },
    { name: 'Any job: first calls, agencies and offers', jobs: ['calls'] }
  ],

  jobs: [
    // ------------------------------------------------------------ support and operations
    { id: 'aws-support', name: 'Cloud support engineer', short: 'Cloud support', role: 'support',
      match: 'cloud support|aws support|support engineer i{1,3}\\b|support engineer.*(aws|azure|cloud)|(aws|azure|cloud).*support engineer|network (engineer|operations|administrator|technician|support)',
      needs: '\\baws\\b|amazon web services|\\bazure\\b|google cloud|\\bgcp\\b|cloud support',
      also: ['AWS Support Engineer', 'Cloud Support Engineer', 'Cloud Support Associate', 'Azure Support Engineer'],
      about: 'You help the customers of a cloud provider when something is broken, by ticket, chat and phone.',
      work: 'the support cases',
      sure: 'Counted in 20 interview reports, 24 postings for cloud support and 13 detailed postings from the United States. No full report of a Support Engineer II interview in the United States could be found. (Research notes 25 and 28)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', ['rounds-support', 'So that you know what the recruiter is talking about.']], ask: ['How many interviews are there, which ones are technical, and is one of them in person?', 'Does the area that I chose decide the topics?', 'Is there a document to prepare with?', 'Is there a coding task, a log file or a live exercise?', 'May I use notes or AI tools?'] },
        { id: 'test', name: 'Online test', what: 'Some of these jobs start with one. A part of it can follow the areas that you chose when you applied, and those questions can go deep.',
          more: [
            'tests',
            'open',
            'boot',
            'process',
            'disk',
            'load',
            'method'
          ], less: ['aws-core', 'db-connect', ['stream', 'If you chose Big Data.'], 'hadoop', ['warehouse', 'If you chose Analytics.'], ['ml', 'If you chose AI and machine learning.'], 'ml-basics', ['oa-self', 'AWS lists a work style survey and a work sample simulation among its tests.']] },
        { id: 'tech', name: 'Technical interview: networks and fault finding', short: 'Technical: networks', time: '45 to 60 minutes',
          what: 'Most likely one call with an engineer first, and two technical interviews in the final round. Expect many short questions on basics, and a few cases in which something is broken. The questions get harder until you stop. That is the plan, and not a bad sign.',
          more: [['patterns', 'Three patterns cover most of the cases.'], ['method', 'They listen for the check, and for your reason.'], ['tcp', 'Named in 13 of 20 reports.'], ['dns', 'Named in 12 of 20 reports.'], ['ip', 'The layers in 10 of 20 reports, DHCP in 7, subnets in 5.'], ['http', 'Named in 8 of 20 reports.'], ['open', '7 of 20 reports ask for the way from the address to the page.'], ['tls', 'Named in 7 of 20 reports.'], ['net-tools', 'Named in 7 of 20 reports.'], ['firewalls', 'No report names them, but many faults in a VPC come from here.'], ['vpc', 'Routing in 5 of 20 reports, NAT in 4.'], ['limit', 'Ten people say that the questions went on until they had no answer left.']],
          less: ['lb', ['hybrid', 'VPN in 3 of 20 reports, BGP in 1.'], 'cdn', 'dns-aws', 'endpoints', ['azure', 'If the job is Azure support: how to create a VM, and how to get in when Remote Desktop fails.']],
          also: ['linux', 'deploy', 'webmobile'], review: ['network'] },
        { id: 'linux', name: 'Technical interview: Linux and logs', short: 'Technical: Linux', time: 'often a part of the technical interviews',
          what: 'Linux or Windows administration is in 8 of 13 detailed postings, and scripts, tools or automation in 7. Reading a log comes up more often than writing a program.',
          more: [
            'boot',
            'load',
            'disk',
            'process',
            'linux-logs',
            ['scripts', 'Some people got a log file to work through.'],
            'linux-net',
            'linux-in'
          ], less: ['os', ['linux-inside', 'If they go deeper: signals, open files, vmstat and strace.'], 'code-read', 'docker'], also: ['tech'], review: ['linux'] },
        { id: 'deploy', name: 'Your own area: Deployment', short: 'Area: Deployment', time: '45 to 60 minutes',
          what: 'People were asked about the areas that they had named or rated high. For Deployment that means releases, pipelines, infrastructure as code, containers and the permissions behind them.',
          more: [
            'release',
            'terraform',
            'cfn',
            'pipeline',
            'ecs-eks',
            'docker',
            'lambda',
            'lambda-ship',
            'iam',
            'compute',
            'lb'
          ], less: ['k8s', 'k8s-bad', 'git', 'endpoints', 'monitoring', 'why-that', 'aws-core', ['patch', 'Systems Manager Patch Manager: baselines, NoReboot and pending-restart compliance.']], also: ['tech', 'linux'], review: ['devops'] },
        { id: 'webmobile', name: 'Your own area: Web and mobile development', short: 'Area: Web and mobile', time: '45 to 60 minutes',
          what: 'People were asked about the areas that they had named or rated high. For web and mobile that means a call that fails somewhere between the browser, the edge, the API, the function and the database.',
          more: ['api-fault', 'http', 'browser', 'apigw', 'lambda', 'cdn', 'signin', 'cognito', 'hosting', 'mobile', 'api', ['proxy-debug', 'OpenX asks you to reproduce issues with browser tools and Charles, and to edit JavaScript and the DOM.']], less: ['messages', 'dynamo', 'iam', 'watch', 'websec', 'db-connect', 'lb', 'aws-core', 'lambda-ship'], also: ['tech', 'linux'], review: ['web'] },
        { id: 'customer', name: 'A customer case, a ticket or a role play', short: 'Customer case', time: 'a part of an interview, or a written task',
          what: 'Writing is in 10 of 13 detailed postings, and critical events or escalations in 9. You may get a written case, or an interviewer who plays the customer.',
          more: [
            'roleplay',
            'incident',
            'reply',
            'explain',
            'angry',
            'risk',
            'survive'
          ], less: ['postmortem', 'ready'], review: ['incident', 'support'] },
        { id: 'values', name: 'Leadership Principles', time: 'about half of the final round',
          what: 'Expect two to four of these questions in every interview, and a follow-up question on every number. One person who was hired had been told to prepare 12 to 16 stories. The same story twice costs points.',
          more: ['lp', ['stories', 'Start with the principle that you have no story for. For many people it is "Have Backbone; Disagree and Commit".'], 'people-lead', 'why', ['ai-tools', 'All 48 open postings asked for AI in daily work. Have one true story ready.'], 'project', 'questions', ['hire-offer', 'The offer call can come within days of the final round. Practice the one ask for more pay before it does.']], less: [['interview-day', 'Amazon holds this round by video or at an office. Find out which one it is.'], 'leader', 'hire-checks', 'tests'],
          links: [['Amazon prompts and your stories', 'behavioral.html?employer=amazon']], review: ['support'] }
      ] },

    { id: 'it-gov', name: 'IT technician or IT analyst, as at a county', short: 'IT technician or analyst', role: 'support',
      match: '\\bIT (technician|specialist|analyst)|desktop support|service desk|computer support|help ?desk|\\bIT support (technician|specialist)|information technology (technician|specialist|analyst)|end user support',
      also: ['IT Technician', 'IT Analyst', 'Desktop Support Technician', 'IT Specialist'],
      about: 'You support the staff of one organization: their accounts, PCs, printers and devices, or one business system such as an HR and payroll system.',
      near: 'support aws-support', work: 'the tickets',
      sure: 'From the hiring pages of Fairfax and Prince William counties, four county postings, and two candidate reviews read only as search summaries. No report gives the questions of these jobs. (Research notes 15 and 35)',
      rounds: [
        { id: 'apply', name: 'Application and supplemental questions', short: 'Application', time: 'before any call', what: 'HR scores the application and the supplemental answers, and credits an answer only when the work history backs it. Fairfax refers 10 to 15 applicants and interviews at least half plus one of them.', more: [
          ['oa-gov', 'How the supplemental answers are credited, and why "see resume" ends an application.'],
          'hire-auth',
          'hire-pay',
          'hire-agency'
        ] },
        { id: 'panel', name: 'Panel interview', short: 'Panel', time: 'about an hour', what: 'Usually a panel of three or more. The counties do not publish their questions or how they score, so prepare as for a structured interview, where every answer is scored. Two Prince William County reviews describe a panel of three, each asking about five questions, in about an hour.',
          more: [
            'it-desk',
            ['method', 'Fault finding out loud is the most asked IT topic: 12 of the 47 IT questions in the 2026 bank.'],
            'stories',
            'people-lead',
            'roleplay',
            'why',
            'hire-leaving',
            'recruiter',
            ['angry', 'Upset or difficult users: 4 of the 47 IT questions in the 2026 bank, and 2 more ask about your customer service.'],
            ['reply', 'Which ticket comes first: read "Several tickets at once". 3 of the 47 IT questions in the 2026 bank ask it, and a 2026 list drawn from 134 IT support interviews repeats it more than any other question.'],
            ['it-analyst', 'More important if the job runs one business system, such as Oracle HCM.'],
            ['access-life', 'Sardine posting: offboarding to revoke access and reclaim licenses; a walk-through is likely.'],
            ['patch', 'Sardine asks you to investigate failed updates and bring Macs back into compliance in Jamf.'],
            'questions'
          ], less: [['interview-day', 'If the panel meets at an office: what to ask before, what to pack, and how to practice without notes.'], 'open', 'dns', 'tcp', 'http', 'ip', 'explain', 'os', 'sql', ['project', 'Read the topic "Your resume, line by line": 6 of the 47 IT questions in the 2026 bank are about your resume.'], ['ind-gov', 'County money, the shutdowns and the April 26, 2027 web accessibility deadline.'], 'hire-offer'] },
        { id: 'test', name: 'Exercise, typing or skills test', short: 'Test', what: 'Possible, not certain. Fairfax may add an exercise, a written test or a performance test. Prince William gives a typing test only to people invited to interview.', more: ['it-desk', ['oa-gov', 'The county exercise and the typing test.']], less: ['tests'] }
      ] },

    { id: 'support', name: 'Support engineer at a software company', short: 'Software support', role: 'support',
      match: '^(?!.*program support).*support (engineer|specialist|analyst)|technical support|product support|customer (support|service|incident)|help ?desk|\\bIT (support|technician|analyst|specialist)|systems? admin|customer reliability|data support|(client|customer) care',
      also: ['Technical Support Engineer', 'Product Support Engineer', 'Customer Reliability Engineer', 'IT Support'],
      about: 'You help the customers of one product. You read logs, rebuild the fault, and write the answer.',
      work: 'the customer problems',
      sure: 'Counted in 15 reports that can be read in full. Most are from India, from 2020 to 2024, and 9 of them from people who came straight from college. They show what the rounds are made of, and not how hard they are. (Research note 29)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-support'] },
        { id: 'test', name: 'Multiple-choice test', what: '9 of 15 people had one first. The questions are about basics.', more: [
          'tests',
          'open',
          'boot',
          'process',
          'disk',
          'load',
          'sql'
        ], less: ['os', 'db-choose', 'sql-more', ['oa-self', 'If the invitation names a test of work situations, or of how you work with an AI assistant.']] },
        { id: 'tech', name: 'Technical interview', time: '45 to 90 minutes', what: 'Networks came up in 11 of 15 reports, Linux or operating systems in 10, a broken system to talk through in 8, and databases or SQL in 6. The questions are about basics, and they get deeper.',
          more: [
            'patterns',
            'method',
            ['open', '11 of 15 reports.'],
            ['boot', 'Linux came up in 10 of 15 reports.'],
            'dns',
            'tcp',
            'http',
            'api',
            ['load', 'A slow server is a common case.'],
            'disk',
            ['sql', 'Databases or SQL in 6 of 15 reports.'],
            'limit',
            ['proxy-debug', 'Confiant: DevTools and in-app SDK ad debugging; Spreedly: SDK and API debugging on the web.'],
            ['django', 'Canvas Medical has support read Django code to find likely causes.'],
            ['vuln', 'Chainguard and CircleCI: two scanners\' counts, and is my image affected, are likely tickets.'],
            ['otel', 'Nash watches Datadog dashboards and logs, and CircleCI lists tracing and monitoring tools as a plus.']
          ], less: ['tls', 'process', 'api-fault', 'browser', 'signin', 'db-connect', 'db-slow', 'ip', 'code-read', 'docker', 'k8s-bad', ['db-products', 'More important if the employer makes the database, such as Redis, MongoDB, Yugabyte or SingleStore: their technical rounds ask about replication, query plans and distributed systems.'], ['monitoring', 'More important if the employer makes a monitoring product, such as Datadog, New Relic or Splunk: their rounds ask about their own product.'], ['ipaas', 'RainFocus and Cordance support Marketo and Salesforce syncs and a web store tied to an ERP; questions are inferred.'], ['ci', 'Contexts, runners and caches come up when a support interview asks how CI works.'], ['access-life', 'Canvas Medical posting: staff provisioning and permission changes, inside its product.'], ['k8s-self', 'Self-hosted installs and support bundles come up at CircleCI and Yugabyte.'], ['windows', 'Fits Windows server support; no open support posting names PowerShell administration.'], ['sec-frameworks', 'For a payments company such as Spreedly: what PCI DSS puts in scope when a product stores card tokens.'], ['gpu', 'Vultr FDE card studies this sheet; its peer round is likely to walk GPU faults: Xids, link flaps, a slow node.'], ['last-mile', 'First, for a delivery platform such as Nash: API, webhook, dispatch and courier issues.'], ['ind-market', 'First, for a market data company such as Databento: a symbol that returns nothing, or the wrong schema.'], ['ind-ctv', 'First, for a video ad platform such as OpenX: VAST, OpenRTB and CTV integrations.'], 'os'], also: ['live'], review: ['network', 'linux'] },
        { id: 'live', name: 'Repair a broken system, live', short: 'Live repair', time: 'up to 90 minutes', what: 'You share a screen with a system that has a fault in it. GitLab does this for 90 minutes and lets you use a search engine. They score the search: which check, why, and what it ruled out.',
          more: ['method', 'linux-logs', 'load', 'disk', 'process', 'linux-net', 'scripts', 'net-tools', 'practice', ['ci', 'CircleCI plans a hands-on troubleshooting exercise: a failed job, its config and its machine.'], ['k8s-self', 'CircleCI practical exercise: find why a Kubernetes install fails, from a support bundle (card, inferred).']], less: ['boot', 'lb', 'db-connect', 'docker', 'k8s-bad', 'git'], review: ['linux'] },
        { id: 'customer', name: 'Role play or ticket exercise', short: 'Role play or tickets', time: '30 to 60 minutes, or a few days at home', what: 'In 4 of 15 reports the interviewer played the customer. GitLab and Cockroach Labs use written exercises, such as replies to customers.',
          more: [
            'roleplay',
            'reply',
            ['explain', 'Cordance requires live or remote customer training in Teams or Zoom and may test it with a mini training.'],
            'angry'
          ], less: ['incident', 'takehome', 'api', ['hc-exchange', 'More important for Canvas Medical: its ticket exercise may be a patient record that never arrived or a claim the clearinghouse rejected before the payer saw it.'], ['last-mile', 'First, for a delivery platform: tickets about quotes, dispatch, courier events, webhooks and proof of delivery.'], ['ind-market', 'First, for a market data company: API onboarding, billing and a written escalation.']], review: ['support'] },
        { id: 'code', name: 'A small coding task', short: 'Small coding task', what: '4 of 15 people had one. Two say outright that there was none, so ask.', more: ['scripts', 'code-data', 'code-read'], less: ['sql', 'code-puzzle', 'code-build'] },
        { id: 'manager', kind: 'manager', what: '14 of 15 reports had a round about the person, or a part of one. 9 people were asked why they want this role or support, and 10 about their own projects.', more: ['why', 'project', ['hire-offer', 'This is often the last round, and the offer call can come within days. Practice the one ask for more pay before it does.']], less: ['practice', ['ind-saas', 'Most of these employers sell software as a service.']], review: ['support'] }
      ] },

    { id: 'devops', name: 'DevOps, SRE or platform engineer', short: 'DevOps and SRE', role: 'devops',
      match: 'devops|\\bsre\\b|site reliability|reliability engineer|platform engineer|infrastructure engineer|cloud (operations|systems|engineer|infrastructure)|build and release|release engineer|^(?!.*\\bgtm\\b).*systems engineer|observability',
      also: ['Site Reliability Engineer', 'Platform Engineer', 'Cloud Operations Engineer', 'Infrastructure Engineer'],
      about: 'You build and run the systems that other teams release their software on.',
      work: 'the incidents and pipeline problems',
      sure: 'Counted in 12 reports by people with experience, and in 721 postings. Most of the reports are about very large companies. (Research notes 23 and 30)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-devops'] },
        { id: 'live', name: 'Linux, networks and a broken system', short: 'Linux and fault finding', what: 'Linux came up in 8 of 12 reports, a broken system in 7, and networks in 4. You say your next check, and the interviewer tells you what it shows.',
          more: [
            'method',
            'patterns',
            'boot',
            'load',
            'disk',
            'process',
            ['linux-inside', 'SRE and production engineer screens ask these internals.'],
            'linux-net',
            'lb',
            'dns',
            ['tcp', 'TCP comes up in 5 SRE questions in the 2026 bank, from Meta, Apple, Bloomberg and Media.net.']
          ], less: ['linux-logs', 'os', 'tls', 'net-tools', 'limit', ['open', 'Google and Apple SRE reports follow a request from the address bar down to DNS and sockets.']], review: ['linux', 'network'] },
        { id: 'tools', name: 'Kubernetes, pipelines and Terraform', short: 'Tools', what: 'Of 721 postings, 68% name Terraform, 66% Kubernetes and 63% pipelines. In the reports, containers came up in 4 of 12. Interviewers want reasons: why this tool, what broke, and what you would do differently.',
          more: ['k8s-bad', 'k8s', 'docker', 'pipeline', 'terraform', 'release', 'why-that', ['azure', 'Named in 39% of Northern Virginia DevOps postings and in 6 of the 10 saved ones.'], ['vpc', 'Subnets, routes, NAT and public addresses on AWS: 5 DevOps questions in the 2026 bank, with the deepest chain of follow-ups in it.'], ['ci', 'Alarm.com names Bamboo, Jenkins or GitHub Actions, and .NET on Windows build machines.'], ['access-life', 'Verisign SRE: onboarding, access provisioning and access lifecycle for the AI platform.'], ['k8s-self', 'Alarm.com runs RKE2 and AKS; Verisign runs its own clusters; Appian builds on Crossplane.'], ['vuln', 'TherapyNotes names vulnerability remediation; scanning and VEX sit in the pipeline.'], ['windows', 'TherapyNotes, Alarm.com and Inovalon name Windows Server or PowerShell.']], less: ['ecs-eks', 'cfn', 'git', 'endpoints', 'iam', 'compute', ['gcp', 'If the posting names Google Cloud.'], ['hybrid', 'VPC peering: 2 DevOps questions in the 2026 bank.'], ['ipaas', 'RFA\'s card lists Rewst, Logic Apps and Microsoft Graph, but no RFA interview reports exist.'], ['gpu', 'Verisign runs an on-premises AI platform on Kubernetes; GPU scheduling and quotas fit, but no posting names them.'], ['patch', 'TherapyNotes follow-ups: images built with Packer against patching in place, rolling order.']], review: ['devops'] },
        { id: 'run', name: 'Monitoring and incidents', time: 'often a part of another round', what: 'Monitoring, targets or incidents came up in 5 of 12 reports, and 76% of the postings name monitoring.', more: ['monitoring', 'incident', 'postmortem', 'ready', ['cloud-cost', 'Inovalon names cost efficiency; anomaly and budget alerts are part of running AWS.'], ['patch', 'TherapyNotes and Verisign: patching and maintenance under change management, without an outage.']], less: ['survive', 'risk', 'watch', 'db-connect', 'db-copies', ['otel', 'No devops posting names OpenTelemetry; the Datadog part is More important for TherapyNotes.'], ['sec-frameworks', 'More important for TherapyNotes: its manager or panel round may ask how you know backups work and how you patch, and what evidence a HITRUST or HIPAA audit wants.']], review: ['incident'] },
        { id: 'code', name: 'Coding round', what: 'All 12 people with experience had some coding. 7 had an algorithm puzzle, and 4 describe a practical script, such as reading a log or building a small tool. Ask which kind it is.', more: [
          'scripts',
          'code-puzzle',
          'code-data',
          ['windows', 'TherapyNotes timed test has two coding problems; Alarm.com names PowerShell.']
        ], less: ['code-read', 'ai-tools', 'code-ai', 'git'] },
        { id: 'design', name: 'Design round', what: '7 of 12 had one. Examples: the platform for an app that exists already, or a system that survives failures, with releases, rollbacks and monitoring.', more: [
          'design-how',
          'design-infra',
          'design-cloud',
          'design-defend',
          'survive',
          'release'
        ], less: ['design-blocks', 'design-live', 'k8s', 'monitoring', 'compute'], review: ['design'] },
        { id: 'final', kind: 'final', name: 'Behavior, or the hiring manager', what: '11 of 12 had a round like this. One of them names it as the reason for the no.', more: ['stories', 'people-lead', 'project', 'why-that'], less: [['audit-controls', 'For a public company such as Verisign: what SOX change management asks of platform work.']] }
      ] },

    { id: 'dc-tech', name: 'Data center technician', short: 'Data center technician', role: 'dc-tech',
      match: 'data ?cent(er|re) ((customer )?operations |infrastructure )?tech(nician)?s?\\b|\\bdco tech|^(?!.*\\b(hvac|controls?|es|facilities)\\b).*\\binstall(ation|er)? tech|infra ?delivery tech|service delivery tech|break.?fix|hardware technician|server technician|field (service )?technician',
      also: ['Server Break-Fix Technician', 'Data Center Operations Technician', 'Installation Technician', 'Service Delivery Technician'],
      about: 'You replace server parts, find hardware faults, and lay cables, safely and by the procedure.',
      near: 'dc-ops support', work: 'the hardware and network faults',
      sure: 'Counted in 70 candidate reports, nearly all read only as search summaries (Amazon, Microsoft, Google, Digital Realty, Equinix and others), and in 22 postings of 8 employers. No employer publishes its questions. (Research notes 15, 35, 66, 74 and 90)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'], ask: ['Is this job about the servers, or about power and cooling? Some employers use the title for both.', 'Is there a practical test with real hardware?', 'Which shifts does the team work, and how often at night or on weekends?', 'Which rounds come next, and how long is each one?'] },
        { id: 'test', name: 'Online test', what: 'Amazon names two common kinds of online assessment for all its jobs: work situations (20 minutes to an hour) and work styles (10 to 20 minutes). It doesn\'t say which one technicians get, and no detailed report was found. So this plan has the situations first and the hardware basics second. (Research note 88)',
          more: [['oa-self', 'The two kinds that Amazon names. Answer the work styles as you really are.'], ['hw-safety', 'When to stop, and whom to tell.'], ['dc-work', 'Handover, requests, and drives with customer data.'], 'hw'], less: ['oa-start', 'dc-net', 'ip', 'lp', 'dc-power'] },
        { id: 'tech', name: 'Interview: hardware and how you work', short: 'Technical', time: '45 to 60 minutes', what: 'Reports ask most often about the parts of a server, the fault in a server that is down, fiber and links, Linux commands, and RAID. At Amazon, nearly every interview also asks for true stories. Amazon runs a first round of about an hour and then 3 or 4 interviews of 45 to 60 minutes, each on one area.',
          more: [
            'hw',
            ['hw-safety', 'Reports ask about fiber as often as about a server that is down: the types, cleaning, and a dark link.'],
            ['stories', 'Have one about a customer, one about a cause that you found, and one about following a procedure.'],
            ['dc-net', 'No report by a technician asks about VLANs, but Amazon\'s posting prefers people who know the first two network layers.'],
            'people-lead'
          ], less: ['dc-power', ['dc-work', 'Three reports name a part of it: racks that go out of service, shifts, and work alone or in a team. Of 22 postings, 19 name shifts or being on call, 8 stock and shipping, and 4 cross-connects.'], 'ip', 'tcp', 'dns', 'disk', 'dc-plant', ['boot', 'Reports ask more about the Linux commands that show a fault. They are under Server hardware.'], 'os', 'net-tools', 'reply', 'ind-dc', ['gpu', 'Vultr FDE\'s card sends its prep to this sheet, and its posting names GPU faults: Xids, ECC errors and link flaps.']] },
        { id: 'final', kind: 'final', less: ['hw-safety'] }
      ] },

    { id: 'dc-ops', name: 'Data center operations (power and cooling)', short: 'Data center operations', role: 'dc-tech',
      match: 'critical (facilit|environment|operations|systems? (technician|engineer|operator))|(facilit(y|ies)( operations)?|engineering (and |& )?operations) (technician|engineer|manager|supervisor|operator|specialist|lead)|data ?cent(er|re) operations (engineer|manager|supervisor|lead)|(manager|supervisor),? (of )?(engineering operations|facilities)|chief engineer|\\bsite engineer|^(senior |sr\\.? )?lead engineer$|(operating|building|stationary) engineer|data ?cent(er|re) planning|^(?!.*project controls).*controls (technician|engineer)|(generator|chiller|hvac|\\bups) (service )?(technician|engineer|mechanic)|data ?cent(er|re) operator',
      also: ['Critical Facilities Technician', 'Engineering Operations Technician', 'Critical Environment Technician', 'Data Center Chief Engineer'],
      about: 'You run the power, the cooling and the fire systems of a data center, by written procedures and often in shifts.',
      near: 'dc-tech dc-capacity support', work: 'the alarms and the maintenance work',
      sure: 'Counted in 32 candidate reports, read only as search summaries (Amazon, Microsoft, Meta, QTS, T5, Keppel and others), and in 59 postings, most of them in Virginia. No employer publishes its questions. (Research notes 66 and 74)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'], ask: ['Which systems does the team maintain itself, and what do contractors do?', 'Which shifts does the team work, and how often at night or on weekends?', 'Which rounds come next, and who is in them?'] },
        { id: 'tech', name: 'Interview: power, cooling and safety', short: 'Technical', time: 'about an hour each', what: 'Reports ask most often about cooling: the refrigeration cycle and the chilled water plant (16 of 30). Then come the UPS, the way of the power to the rack, the generator, and safety. They also give cases: an outage, a hot spot, a transfer switch that does not switch. One report from Meta names four rounds of an hour, one of them on mechanical and one on electrical systems. One from Microsoft names three.',
          more: [
            ['dc-plant', '16 of 30 reports ask about cooling, 9 about the UPS, 6 about the generator and 2 about breakers. 41 of 59 postings name preventive maintenance, and 26 name alarms.'],
            ['dc-power', '8 of 30 reports ask for the way of the power, from the utility to the rack.'],
            ['hw-safety', 'Reports ask about lockout/tagout, live work and a contractor without protection. 35 of 59 postings name fire systems.'],
            ['stories', 'Have one about an outage or a fault that you found, and one about work that you stopped because it was not safe.']
          ], less: ['people-lead', ['dc-data', '45 of 59 postings name a system that watches the building: BMS, EPMS, SCADA or DCIM.'], ['reply', 'For the handover at the end of a shift.'], 'vendors', ['dc-build', 'If the job takes over a new hall: the five levels of commissioning.'], 'ind-dc'] },
        { id: 'final', kind: 'final', less: ['hw-safety'] }
      ] },

    // ------------------------------------------------------------ customers and solutions
    { id: 'solutions', name: 'Solutions engineer', short: 'Solutions', role: 'solutions',
      match: 'solutions? (engineer|architect|consultant|specialist)|sales engineer|pre-?sales|customer engineer|partner (engineer|solutions)|solutions engineering',
      also: ['Sales Engineer', 'Solutions Architect', 'Pre-Sales Engineer', 'Customer Engineer'],
      about: 'You work with salespeople: find out what the customer needs, show the product, and win the technical side of the deal.',
      work: 'the customer problems',
      sure: 'Counted in 22 jobs that print their steps, 24 reports by solutions architects and 552 postings, and checked again in 20 printed loops. In December 2026, 417 questions reported from 2024 to 2026 for this family were scored against this site, 120 of them for solutions, presales, partner and delivery titles. (Research notes 31, 33, 36 and 45)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-solutions'], less: [['rounds-similar', 'For a partner solutions architect title, start with the topic "Partner solutions architect".'], ['reply', 'Some forms ask for written answers before any call: 4 of 7 forms that were read did. Write short, true stories for them.'], ['tests', 'More important when the posting names a test: Shopify\'s posting has a Life Story talk and then an online assessment, and AWS and Epic test early too. 12 of 417 questions in the 2026 bank are about tests.']] },
        { id: 'manager', kind: 'manager', what: 'In a survey published in 2023, 95% of 103 managers who hire for this job use this talk. They gave motivation 9.3 of 10 points, and hard skills 6.1.', more: ['why', 'project'], less: ['discovery', 'objections', ['ind-saas', 'Most solutions jobs here are at software companies.'], ['fin-records', 'More important for NICE: its hiring manager may ask about off-channel communications and the buyer\'s rules: SEC Rule 17a-4, FINRA Rule 3110 and CFTC Rule 1.35.'], ['ind-commerce', 'For a commerce platform such as Shopify: its push into AI shopping assistants helps a why-us answer.']] },
        { id: 'demo', name: 'Demo, presentation or role play', short: 'Demo or role play', time: '30 to 90 minutes', what: '15 of 22 jobs have a demo or a presentation, and 4 a talk with somebody who plays the customer. At GitLab: 10 to 15 minutes of introductions and discovery, 20 to 30 of demo, then a discussion.',
          more: [
            'discovery',
            'objections',
            ['explain', 'Explaining a technical idea to a buyer without a technical job is asked in 10 of 417 questions in the 2026 bank, and inside most demos.']
          ], less: ['pilot', 'roleplay', 'leader', ['warehouse', 'Dune\'s exercise may be a mock call with a bank about a stale or incomplete datashare; the format is not reported.'], ['fin-records', 'More important for NICE: its demo shows capture, archive, a supervisor\'s review, search and export, and a legal hold.'], ['ind-voice', 'First, for contact center or voice AI software, such as Talkdesk: demos run on IVR, queues, routing, handle time and first contact resolution.']], skip: ['products'], review: ['se'] },
        { id: 'design', name: 'Case or whiteboard', what: '6 of 22 jobs have a design round, and 6 a case. The task can be an integration, an AI system, a cloud app, a broad problem or a fault to find. Ask the recruiter which one it is. Google customer engineers report design questions most often: an app for many users, a store online, and an architecture you built.',
          more: [
            'design-how',
            'design-connect',
            'design-defend',
            'design-blocks',
            'rag',
            'agents',
            ['design-cloud', 'Cloud design and migration are in 11 of 417 questions in the 2026 bank, most of them at Google, AWS and data platforms.'],
            ['pipes', 'Warehouses, lakes and pipelines are in 12 of 417 questions in the 2026 bank, 5 of them for solutions engineers at data companies.']
          ], less: ['design-access', 'design-live', 'vague', 'aieval', 'ai-live', ['cloud-cost', 'Backblaze: a storage design may need a cost line per TB stored and per GB sent out.'], ['objstore', 'Moving a customer off Amazon S3: endpoints, keys, egress; no round is known to test it in design.'], ['ind-commerce', 'First, for a commerce platform: a partner integration on the Admin API, webhooks and Functions.'], ['ind-tax', 'First, for a commerce platform such as Shopify: an international order from checkout to remitted tax and duties.']], review: ['design'] },
        { id: 'tech', name: 'Technical talk with an engineer', short: 'Technical talk', time: '30 to 60 minutes', what: 'You explain how systems talk to each other, mostly without code. Postings name AI models or agents (49%), a cloud (41%) and Kubernetes (23%). SQL counts mostly at companies that sell databases or data platforms.',
          more: [
            'rounds-solutions',
            'api',
            'signin',
            'http',
            ['cloud-cost', 'Backblaze sells B2 on price and free egress against AWS: know the egress math.'],
            ['objstore', 'Backblaze SE: the posting asks for object storage or S3 API experience; B2 is S3-compatible.'],
            ['gpu', 'Backblaze architect round: where storage sits in an AI pipeline, checkpoints included (card, inferred).'],
            ['warehouse', 'Dune\'s likely practical exercise includes onboarding a bank to a BigQuery datashare or debugging a missing-data complaint.']
          ], less: ['rag', 'aws-core', 'docker', 'k8s', 'sql', 'websec', 'open', 'limit', ['gcp', 'Google Cloud is named in 20 of the 170 saved postings, mostly in a list with AWS and Azure.'], ['ml', "Dataiku's posting names model training and scikit-learn, and its visual ML offers forests and XGBoost; no round is reported to ask."], 'ml-basics', 'ml-live', ['proxy-debug', 'No solutions posting names it; it helps when a customer\'s card form or SDK call fails.'], ['ind-voice', 'First, for call recording or contact center platforms, such as NICE: postings name SIP, SIPREC and Teams recording.'], ['ind-commerce', 'First, for a commerce platform such as Shopify: its APIs, webhooks and platform limits.'], ['ind-crypto', 'First, for an onchain data company such as Dune: transactions, logs, tokens and DEXs.']], review: ['design'] },
        { id: 'takehome', kind: 'takehome', what: '6 of 22 jobs have one. You explain it afterwards. One employer adds a mock call with a customer.', more: [
          'takehome',
          'design-defend',
          'discovery'
        ], less: ['design-live', 'code-data', 'reply', ['excel', 'For analyst titles such as Solutions Engineering Analyst, the take-home can be data in Excel or SQL.']] },
        { id: 'code', name: 'Live coding or SQL', what: 'Less common than for forward deployed jobs: 3 of 22 jobs print it. In the 2026 question bank, 6 of 69 solutions and presales questions are code or SQL: a data frame task at Databricks, a terminal test with Linux at Datadog, a written SQL test at Snowflake, and live pandas at Arize AI.', more: ['code-data', 'code-build', 'sql', 'code-ai'], less: ['ai-tools', 'api', ['code-puzzle', 'Not safe to skip: a 2026 TikTok review (a search summary) describes two LeetCode-style rounds for a solutions engineer. Ask the recruiter.'], ['code-read', 'No report says solutions loops leave it out, and forward deployed and applied AI loops at Palantir, Scale AI and Mistral test it in 8 questions of the 2026 bank.'], 'sql-more', ['ind-crypto', 'First, for an onchain data company such as Dune: a DuneSQL query on DEX trades or stablecoins.']] },
        { id: 'final', kind: 'final', what: '10 of 22 jobs name a founder or another senior leader, 6 a round on values, and 6 a reference check.', more: ['leader', 'stories', 'people-lead'], less: ['risk'] }
      ] },

    { id: 'fde', name: 'Forward deployed engineer', short: 'Forward deployed', role: 'solutions',
      match: 'forward deployed|\\bfde\\b|deployment (strategist|engineer|specialist)|ai (deployment|enablement|solutions)|enablement engineer|field engineer',
      also: ['Deployment Strategist', 'Forward Deployed Software Engineer', 'AI Deployment Engineer'],
      about: 'You sit with a customer, turn a vague problem into software, and make it work in their systems. At some employers, such as Vultr, the title is a 24/7 support shift job instead, so read the posting.',
      work: 'the customer deployments',
      sure: 'Counted in 25 jobs that print their steps, 45 and 55 reports (two counts), 274 postings, and 10 named employers. In December 2026, 94 forward deployed and deployment strategist questions reported from 2024 to 2026, at 13 employers, were scored against this site. (Research notes 31, 33, 36 and 45)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-fde', ['project', 'Your own project is asked about in 18 of 417 questions in the 2026 bank, often in the first call.']], less: ['leader'] },
        { id: 'code', name: 'Practical coding', time: 'up to 90 minutes', what: 'In 14 of 45 reports there is live code or debugging, and 4 of those 14 describe a classic puzzle. The usual tasks: read a messy file, call an API, repair code that somebody else wrote. In the 2026 question bank, 9 of 94 forward deployed questions are practical coding, 5 are about code you did not write, and 3 are classic problems.',
          more: ['code-data', 'code-build', 'code-read', 'api', 'ai-tools', 'code-ai', ['tests', 'An automated online coding test comes up at 3 of 10 named employers. At ElevenLabs, according to a prep site, it comes right after the recruiter call.'], ['code-puzzle', 'Palantir, Scale AI and Decagon ask classic problems, and at Palantir and ElevenLabs a timed online test can come right after the recruiter call. If LeetCode is your weak spot, start here early.'], ['sql', 'Palantir\'s learning round can use a made-up language like SQL, and a 2025 Databricks forward deployed loop asked SQL.'], ['otel', 'Honeycomb: its exercise or pull request review is where missing spans and attributes come up.'], ['frontend', 'Chooch: React, Vite and TypeScript on a typed API contract.'], ['django', 'Chooch: Django, DRF, migrations, Celery schedules and a typed OpenAPI contract.'], ['mcp-build', 'Telnyx names MCP servers; its practical step may be live coding or a take-home.']], less: ['scripts', 'git', 'browser', ['docker', 'Mistral AI (a 2026 report) has a live deployment round: set up Docker, Helm and its command-line tool before the call, then deploy small apps while you share your screen. An AI tool writes much of the code, and you explain what it generated.'], ['k8s', 'Helm, the package tool for Kubernetes, is in the same Mistral AI round.'], 'sql-more'], review: ['se'] },
        { id: 'case', name: 'Case: a broad customer problem', short: 'Case', time: '45 minutes to 2 hours', what: '14 of 25 jobs have a case, or an exercise close to the job. You ask, choose a small first version, and say how you would measure it.', more: [
          'vague',
          'discovery',
          'design-how',
          'design-defend',
          ['explain', 'Includes the topic "Learning something new in front of them": Palantir\'s learning round, where you learn a new tool and explain it, is in 4 reports in the 2026 bank.'],
          ['vuln', 'ArmorCode names ASPM, CSPM and remediation SLAs; a customer drowning in findings is a likely case.']
        ], less: ['bizcase', 'reconcile', 'design-connect', ['angry', 'Scope, saying no with options, and feedback to the product team.'], ['ind-voice', 'First, for a voice AI employer such as ElevenLabs: the case is solved with voice agents, so turn-taking, latency and handover shape the design.']], review: ['se', 'design'] },
        { id: 'design', name: 'Design round', what: 'AI systems lead the list: 18 of 56 reports and exercises are about one. Questions about your choices come next, with 14.',
          more: [
            'rag',
            'agents',
            'design-defend',
            'design-how',
            'aieval',
            'design-live',
            'design-connect',
            ['otel', 'Honeycomb names tracing, SLOs and sampling; be ready to say when tail sampling pays off.'],
            ['vuln', 'ArmorCode: design an integration that merges scanner findings and opens Jira or ServiceNow tickets.'],
            ['gtm-build', 'Telnyx\'s design round is expected to ask for a developer signal engine: sources, scoring, routing and proof.']
          ], less: ['aicost', 'design-blocks', 'design-access', 'design-cloud', 'pipes', 'model', ['ml', 'More important for applied AI titles: Databricks and Mistral AI asked how a transformer works, what the KV cache is, and how latency trades against requests per second (4 questions in the 2026 bank).'], 'ml-basics', 'ml-live', ['ipaas', 'Salesforce owns MuleSoft and Informatica; its FDE rounds probe the platform, and data loading questions are inferred.'], 'ai-live', ['ind-voice', 'First, for a voice and messaging platform such as Telnyx: agents run on its own voice, numbers and messaging APIs.']], review: ['design'] },
        { id: 'takehome', kind: 'takehome', what: '12 of 45 reports had one, and 6 of 25 jobs print it. You explain it afterwards.', more: ['takehome', 'design-defend', 'design-live'], less: ['code-data', 'aieval', 'discovery'] },
        { id: 'enable', name: 'Teaching session or low-code build, for enablement titles', short: 'Enablement', time: 'a short lesson (15 minutes in one report), or a take-home build', what: 'Enablement titles land on this sheet. In 12 sources about them, 4 have a teaching session and 4 an AI or low-code flow that you build and explain.',
          more: [
            ['rounds-similar', 'Start with the topic "Product enablement engineer".'],
            ['explain', 'OVHcloud\'s enablement round may be a teaching session; its posting asks for webinars, videos, battle cards and adoption tracking.'],
            'project',
            'discovery',
            'ai-tools'
          ], less: ['agents'] },
        { id: 'trial', name: 'Trial day', time: 'half a day or more', what: '8 of 25 jobs have one: you work with the team on something real or close to it.', more: ['takehome', 'vague', 'code-data', 'code-build', 'ai-tools'], less: ['explain', 'questions', 'git', 'code-ai'] },
        { id: 'final', kind: 'final', name: 'Senior leader and values', what: '18 of 25 jobs name a founder or another senior leader. Sometimes it is the first call, so prepare it early.', more: ['leader', 'why', 'stories', 'people-lead', 'project'], less: ['tam-account', 'ind-saas'] }
      ] },

    { id: 'implementation', name: 'Implementation, technical account and customer success', short: 'Implementation and customer success', role: 'solutions',
      match: '^(?!.*\\bplanner\\b).*implementation|onboarding|integrations? (engineer|specialist|analyst)|technical account manager|\\btam\\b|customer success|client success|delivery consultant|professional services|account manager|application engineer|migration|\\bconsult(ant|ing)',
      also: ['Implementation Engineer', 'Technical Account Manager', 'Customer Success Engineer', 'Integration Engineer', 'Delivery Consultant'],
      about: 'You bring a customer from the contract to daily use, and keep it working.',
      work: 'the customer accounts',
      sure: 'Counted per employer, mostly from search snippets of review sites: 24 employers for implementation engineers, 8 for implementation analysts, 7 for integration engineers, and 9 reports on AWS Professional Services. Also 7 customer success jobs that print their steps, and 28 postings. In December 2026, 75 implementation, integration and enablement questions and 51 partner and delivery questions, reported from 2024 to 2026, were scored against this site. (Research notes 31, 33, 36 and 45)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-similar'], less: [['oa-speed', 'Keeper: one March 2025 report describes an adjective list and a timed test of about 50 questions right after the HR screen.'], ['sec-frameworks', 'More important for Exiger: its phone screen tests industry knowledge, such as what FedRAMP means for who may reach the data.'], ['trade-risk', 'First, for a supplier risk company such as Exiger: phone screens ask about the industry.']] },
        { id: 'tech', name: 'Technical interview', what: 'Of 28 postings for implementation, 71% name APIs or integrations, 57% troubleshooting, 50% going live, and 39% SQL or data models. In the 2026 question bank, 10 of 75 implementation, integration and enablement questions are about APIs, keys, webhooks or data formats (REST against SOAP, status codes, versioning, API keys against HMAC keys), 4 are SQL, and 4 are about scope and going live. No dated report has a troubleshooting case. For a technical account manager at a cloud provider, use the sheets of cloud support too.',
          more: ['api', 'design-connect', ['signin', 'Authentication against authorization, and the kinds of API keys, were asked at Blend and Adyen.'], ['ipaas', "Torc's integration engineer and Cordance's onboarding role connect HR, ERP and CRM systems; retries and platforms are likely questions."], ['access-life', 'Torc Robotics card: joiner, mover and leaver flows from Workday into identity.'], ['windows', 'Zero Networks: AD, PowerShell, Windows Firewall; Keeper, AWS name PowerShell.'], ['legacy-move', "Oddball's technical interview covers data files and mapping off legacy claims systems; Machinify's hiring manager round probes migration discovery and requirements."]], less: ['method', 'design-live', ['pm-implement', 'Test plans, UAT, go or no-go and hypercare, from the project manager side.'], 'sql', 'patterns', 'api-fault', 'http', 'reconcile', 'db-change', 'limit', ['monitoring', 'For observability companies such as Honeycomb and Observe.'], ['health', 'If the customer is in healthcare: 24 of the 170 saved postings name it, 6 of them implementation jobs.'], ['crm-admin', 'UserGems asks for a year of Salesforce; expect questions on the records and views a CSM uses.'], ['hc-payment', 'More important for Oddball and Machinify: Oddball\'s integration interview may turn to Medicare claim files and the Common Working File checks, and Machinify\'s discovery calls use DRG and APC audits, COB and subrogation.'], ['ind-voice', 'First, for contact center AI such as NICE: postings name CCaaS, ACD and IVR integrations and conversation design.'], ['ind-retail', 'First, for retail software such as ECRS: UPCs, case packs and cleaning a supplier item file.'], ['ind-commerce', 'First, for a product feed company such as Productsup: debug a rejected Google Shopping feed.'], ['ind-xslt', 'First, for a product feed company such as Productsup: its posting asks for XSLT, or for the aptitude to pick it up quickly.'], ['ind-tax', "First, for a commerce platform's partner team, such as Shopify's: tax, duty and merchant of record integrations."]], review: ['design'] },
        { id: 'customer', name: 'Customer case, mock call or presentation', short: 'Customer case', what: 'A case study or take-home is the main item, at 12 of 24 implementation employers, and 7 of 24 have you present a case, a topic you choose or a demo. A mock customer call appears at 3 of 24, and 5 of 7 customer success jobs have a demo or a presentation.',
          more: [
            ['tam-account', 'For technical account manager titles: 3 of 5 processes that employers publish have a presentation. UserGems reports a mock account review; Penn Foster, Lone Wolf and Maven postings score renewals, contacts and whitespace.'],
            ['explain', 'Beam, Evolv, iManage and Solen want CSMs who train end users; a case or presentation may ask for a training plan.'],
            'discovery',
            ['angry', 'Feedback to the product team is named in 27 of the 170 saved postings, 18 of them implementation jobs, and consulting in 34, 11 of them implementation jobs. Question lists for implementation roles ask about scope creep.'],
            ['hr-data', 'Maven\'s interviews probe quarterly client reporting, where enrollment, engagement and eligibility files decide every number.'],
            ['crm-admin', 'UserGems\' mock account review uses renewal views; Maven\'s hiring manager asks how to judge a HubSpot campaign beyond opens.'],
            ['attribution', 'UserGems\'s mock account review: sourced pipeline, return on cost, and credit for deals other tools touched.'],
            ['gtm-build', 'UserGems\' mock account review: which job-change and website signals produced meetings and pipeline for the customer.']
          ], less: [['roleplay', 'A mock customer call is at only 3 of 24 implementation employers, but where it appears it is a whole round of 30 to 60 minutes.'], 'project', 'vague', 'plan', 'pm-people', 'reply', 'products', 'metrics', ['pm-tools', 'Cordance names Asana, Jira and Monday.com in its posting; no round is known to test them.'], ['hc-plans', 'More important for Solera Health: its hiring manager may ask for a client outcomes report for a self-funded employer and how you keep member data safe. Also useful for Maven Clinic, which sells through benefits brokers.'], ['ind-voice', 'First, for contact center AI: design workshops cover an AI agent and its handover to a person.'], ['ind-human', 'First, for human services software such as Beam: a caseworker\'s deadlines and records, and who signs off on a new tool.']], review: ['se'] },
        { id: 'takehome', kind: 'takehome', more: [
          'takehome',
          'tam-account'
        ], less: ['reply', 'reconcile', ['explain', 'Beam\'s hands-on exercise is probably an adoption plan, with training as one lever [inferred].'], ['legacy-move', 'Machinify may set a work sample; mapping legacy fields or turning conflicting sources into requirements is likely, not reported.'], ['hr-data', 'Some Maven loops add a take-home case; a quarterly enrollment report for one employer is a likely shape.'], ['ind-grants', 'First, for public sector software such as Beam: a value case needs a baseline and a measure chosen before launch.'], ['ind-commerce', 'First, for a product feed company: map a messy product file to Merchant Center attributes.'], ['ind-xslt', 'First, for a product feed company such as Productsup: a small file to transform is a likely exercise.']] },
        { id: 'build', name: 'API build, for integration engineers', short: 'API build', time: 'often a take-home', what: '5 of 7 integration engineer employers have you build against an API, often as a take-home: read the docs, call it, handle errors, and explain your choices.',
          more: [['rounds-similar', 'Start with the topic "Integration engineer".'], 'api', 'code-data', 'code-build', 'design-connect', 'api-fault'], less: ['signin', 'takehome', 'scripts', 'ai-tools', 'code-ai', ['code-puzzle', 'Some implementation loops are full software engineer loops: Tennr asked algorithm problems and a rate limiter design, and Govini used a HackerRank test.'], ['ipaas', 'Build rounds use code; knowing what a platform would do instead helps explain your design choices.']], review: ['design'] },
        { id: 'test', name: 'SQL and Excel test, for implementation analysts', short: 'SQL and Excel test', time: '15 to 60 minutes', what: 'For implementation analysts, timed tests are most of the evidence: SQL at 6 of 8 employers and Excel at 4 of 8. In the 2026 question bank, both dated reports for implementation analysts are Excel tests: pivot tables, text and date formulas, conditional formatting and lookups.',
          more: ['sql', 'excel', 'tests'], less: ['reconcile', 'quality', 'sql-more', ['ind-retail', 'First, for retail software: an Excel exercise is likely a supplier item file with UPCs, packs and prices.'], ['oa-self', 'If the invitation names a test of work situations, or of how you work with an AI assistant.']] },
        { id: 'aws', name: 'AWS Professional Services: Leadership Principles and cloud basics', short: 'AWS Professional Services', time: 'about 1 hour each',
          what: 'For delivery consultants at AWS Professional Services, 7 of 9 reports describe Leadership Principle questions and 6 of 9 a phone screen, which in 4 of them mixed technical questions with the principles. AWS also prints work style and work sample tests.',
          more: [
            ['rounds-similar', 'Start with the topic "Delivery consultant".'],
            ['stories', 'Prepare true stories for the Leadership Principles, each with your own part and a number.'],
            'people-lead',
            'aws-core',
            'open',
            'tests'
          ], less: ['why', 'project', 'compute', 'docker', ['oa-self', 'AWS lists a work style survey and a work sample simulation among its tests.'], ['code-puzzle', 'A 2025 report describes a medium LeetCode-style problem in the associate phone screen, and a ProServe loop summary names two coding rounds and two behavioral ones.'], ['ml', 'More important for the AI and ML delivery consultant title: a 2025 senior GenAI and ML loop had ML system design, ML coding and data science questions.'], 'ml-basics', 'ml-live'],
          links: [['Amazon prompts and your stories', 'behavioral.html?employer=amazon']] },
        { id: 'final', kind: 'final', what: '6 of 7 customer success jobs name a founder or another senior leader.', more: ['leader', 'stories', 'people-lead'], less: [['ind-saas', 'Most implementation jobs here are at software companies.'], ['ind-sec', 'For a security or identity employer.']] }
      ] },

    { id: 'gtm', name: 'GTM engineer', short: 'GTM engineer', role: 'solutions',
      match: 'gtm engineer|go-to-market engineer|\\bgtme\\b|gtm (systems|automation|data) engineer',
      also: ['Founding GTM Engineer', 'Go-to-Market Engineer', 'GTM Systems Engineer'],
      about: 'You build the systems that find possible customers, add facts about them, rank them and reach them, often with Clay, APIs and AI. At Clay the same title is also a customer-facing technical seller: for that job, use the solutions engineer sheet as well.',
      near: 'bizops fde', work: 'the workflows to build',
      sure: 'Counted in 8 startup postings that print their steps, and in 30 GTM engineer postings read on 2026-12-23. None of the 8 prints a mock discovery call or a product demo, but a 2026 Clay review (a search summary) describes a mock discovery call after the case. In December 2026, 51 GTM and operations questions reported from 2024 to 2026 were scored against this site; 9 of them are about the take-home or build. No loop from a large company was found. (Research notes 36 and 45)',
      rounds: [
        { id: 'founder', name: 'Founder or executive call', short: 'Founder call', time: '15 to 60 minutes', what: '6 of 8 printed loops have a call with a founder, the CEO or another executive, and in at least 3 of them it is the first call. One more has a vice president. It is about fit with the mission and the pace of a startup.',
          more: [
            'why',
            'project',
            'leader',
            'recruiter',
            'hire-leaving',
            'hire-pay',
            'hire-auth',
            'hire-agency',
            'questions'
          ], less: [['worktools', 'Clay experience is asked about by name, also at companies other than Clay (two reports in 2026).']] },
        { id: 'takehome', kind: 'takehome', name: 'Take-home or timed use case', what: '4 of 8 printed loops have a take-home or a timed use case, from a few hours to about 10, and 2 say a walkthrough with the team follows. Practice a small build: enrich a list of accounts, score and route it, draft the outreach, and say how you would measure meetings and pipeline.',
          more: ['gtm-build', 'takehome', 'ai-tools', ['crm-admin', "Lattice's likely take-home builds a forecast risk report from an export of opportunities; know the Salesforce objects and fields."]], less: ['crm-data', 'api', 'scripts', ['discovery', 'A 2026 Clay review (a search summary) describes a mock discovery call after the case, where you play the seller.']], review: ['revops'] },
        { id: 'live', name: 'Live build or technical talk', short: 'Live build', time: '30 to 90 minutes', what: '3 of 8 printed loops have a live exercise: live coding, a live session on a systems problem, or a live sprint. 3 have a technical talk, one of them with the CTO. Think out loud and say the trade-offs.',
          more: ['api', 'code-data', 'gtm-build', ['mcp-build', 'Adaption builds with MCP servers daily; a live build is likely (inferred, card).']], less: ['sql', 'scripts', 'routing', 'crm-data', ['crm-admin', "Lattice's posting asks for Salesforce plus APIs, SQL and Python; a live build may read Salesforce or Gong data."], 'code-build', ['ind-voice', 'First, for a voice API company such as Telnyx: SIP, phone numbers and 10DLC come up in a practical step.']], review: ['revops'] },
        { id: 'trial', name: 'Work trial', time: '1 to 5 days', what: '3 of 8 printed loops have a work trial with the team, and 2 of the 3 say it is paid. Ask what you will work on, and whether it is paid.',
          more: ['takehome', 'gtm-build', 'ai-tools'], less: ['questions'] },
        { id: 'final', kind: 'final', what: '4 of 8 printed loops have a team meeting, a panel or a fit talk, and 2 ask for references.', more: ['stories', 'people-lead', 'why', 'hire-offer'], less: ['leader'] }
      ] },

    // ------------------------------------------------------------ data, AI and software
    { id: 'analytics-eng', name: 'Analytics engineer or BI engineer', short: 'Analytics and BI', role: 'bi-ae',
      match: 'analytics engineer|business intelligence|\\bbi\\b|power bi|tableau|looker|dashboard|reporting (analyst|engineer|developer)|data visuali[sz]ation',
      also: ['BI Engineer', 'BI Developer', 'Power BI Developer', 'Data Analytics Engineer'],
      about: 'You turn raw data into tables and reports that people can trust.',
      work: 'the data models and reports',
      sure: 'Counted in 46 postings, ten published grading guides for take-homes, 26 candidate reports and the printed steps of 11 employers. (Research notes 32 and 37)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-data'] },
        { id: 'test', name: 'Timed test or performance task', short: 'Timed test', time: '60 to 90 minutes', what: '3 of 26 candidate reports start with a timed online test, and Carrot prints a 60 minute performance task. Ask which tool it runs in, and whether you may use the docs or an AI helper: the employer decides.',
          more: ['sql', 'sql-more', 'tests'], less: [['oa-code', 'If the test runs on HackerRank or CodeSignal.'], ['oa-speed', 'In 2024 Coinbase described a test of about 30 minutes on cognitive ability and culture fit. Its stages vary by role, and it names no vendor.'], 'code-data', 'reconcile', 'excel'] },
        { id: 'project', name: 'Talk about one or two of your projects', short: 'Project talk', time: '45 to 60 minutes', what: 'Two employers print a round like this. After SQL, much of the process is talking.', more: ['project', 'dash', 'stories', 'people-lead'], less: ['explain', 'limit', 'questions'], review: ['bi'] },
        { id: 'sql', name: 'Live SQL', what: '43 of 46 postings name SQL. Say first what one row means, and check the total at the end.', more: ['sql', 'sql-more', 'reconcile', 'model', ['code-data', 'For analytics engineer titles: Python is in 81% of their postings, and 7 of 26 reports name a Python task. Less important for BI titles (48%).']], less: ['db-slow', 'warehouse', ['code-read', 'Amazon\'s prep for BI engineers names finding the errors in code, and BaubleBar\'s posting asks you to reason about results you did not expect.'], 'excel', ['quality', 'The event check exercise fits Onebrief\'s technical step, which likely covers SQL and data quality.'], 'model-worked', ['ind-retail', 'First, for a consumer brand such as BaubleBar: Shopify, Klaviyo and retailer data each have their own grain.']], review: ['coding', 'bi'] },
        { id: 'tools', name: 'The tools in the posting', short: 'Tools', what: 'dbt is in 16 of 21 postings for analytics engineers and in 4 of 25 for BI. Power BI is in 18 of 25 for BI and in 7 of 21 for analytics engineers. Read only the tools that your posting names.',
          more: [
            ['dbt', 'For analytics engineers.'],
            ['powerbi', 'For BI. Woolpert names deployment pipelines and prefers CI/CD for Power BI with Azure DevOps.'],
            'model',
            ['quality', 'Onebrief lists closing instrumentation gaps as a duty, and a track record of catching duplicates and schema drift.']
          ], less: [['looker', 'Tableau and Looker, if the posting names one. Carrot names Domo, BaubleBar Sigma and Coinbase Hex among their BI tools; no round is known to test them.'], 'metrics', 'warehouse', ['ai-tools', 'More important if the posting asks for SQL written with an AI helper that you check, as Onebrief does.'], 'git', 'pipes', 'model-worked'], review: ['bi', 'dataeng'] },
        { id: 'case', name: 'Business case or stakeholder role play', short: 'Business case', time: '30 to 60 minutes', what: 'One candidate says that the final business case was the round they failed, and not SQL.', more: ['bizcase', 'metrics', 'reconcile'], less: ['dash', 'stats', 'stats-basics', 'roleplay', 'explain', ['hc-plans', 'More important for Carrot: its cross-functional panel may ask how you report health data to employers safely, with small counts hidden.'], ['ind-fedbuy', 'First, for a company that sells to the government, such as Onebrief: why two reports show different ARR.']], review: ['bi'] },
        { id: 'takehome', kind: 'takehome', time: '1 to 6 hours', what: 'Of ten published grading guides, all ten score how you explain the work, nine the data model or what one row means, and eight tests or checks of the data. The costliest mistake is a number that looks fine and is wrong.', more: ['takehome', 'takehome-data', 'reconcile', 'quality', 'model'], less: ['dash', 'dbt', 'metrics'] },
        { id: 'final', kind: 'final', less: ['explain', ['leader', 'Explaining to leaders: row BI-090 asked a BI developer to present a dashboard to senior leaders.'], ['pm-people', 'For the topic Pushing back: urgent requests, conflicting dashboards, and Excel habits, which is More important: row BI-091 asked a BI developer to move a team from Excel to Power BI. The other parts are about programs and about requests to a shared team.'], ['ind-retail', 'First, for a consumer brand: why Klaviyo revenue differs from Shopify net sales.']] }
      ] },

    { id: 'data-analyst', name: 'Data analyst', short: 'Data analyst', role: 'analyst',
      match: '^(?!.*data ?cent)(.*\\b(data|product|marketing|risk|credit|fraud|insights?|quantitative|financial|finance|budget(ing)?|workforce)\\b.*(analyst|analytics)|.*analyst.*(data|analytics|risk|insights)|.*statistic|.*data (quality|governance)|.*financial planning|.*fp&a)',
      also: ['Product Analyst', 'Risk Analyst', 'Reporting Analyst', 'Insights Analyst'],
      about: 'You answer business questions with data, and explain the answer to people who decide.',
      work: 'the questions you get from the business',
      sure: 'From the process pages of Capital One, Recidiviz, Navy Federal, Fairfax County and Freddie Mac, about 30 candidate accounts read as search extracts (1 to 9 for each employer), and the postings applied to. The counts are small. (Research notes 11 and 37)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-analyst'] },
        { id: 'test', review: ['coding'], name: 'SQL, Excel or data test', short: 'Test', what: 'Capital One candidates describe a timed online test: 1 SQL task and 14 questions on data files in 70 minutes. CodeSignal lets you explore the files in Excel or Python, but the coding answer goes in its own editor. Navy Federal names any test in the posting. Recidiviz codes live in SQL and pandas. Check for rows that count twice.',
          more: [
            'sql',
            'sql-more',
            ['tests', 'Practice the kind that the posting or the recruiter names.'],
            'excel',
            ['code-data', 'Recidiviz and Affirm ask for Python with pandas.'],
            ['db-change', 'PointClickCare: every Database Analyst report found has a SQL test, and the job centers on data fixes.']
          ], less: ['reconcile', ['oa-code', 'If the test runs on HackerRank or CodeSignal, where SQL output must match exactly.'], ['oa-self', 'If the invitation names a test of work situations, or of how you work with an AI assistant.'], ['stats-basics', 'The SQL exercise suits a timed test, but no data analyst test is known to ask about follow-up windows.'], ['hr-data', 'Hilton requires Excel and names SQL, but no candidate has reported a timed test there.'], ['hc-plans', 'More important for PointClickCare: its SQL test is written from database diagrams, so know what a resident, a stay, a census day and an MDS assessment are.']] },
        { id: 'tech', name: 'Numbers and tools', what: 'How you check a number, build a report and read a test.', more: [
          'reconcile',
          'dash',
          'stats',
          ['stats-basics', 'Recidiviz\'s technical stage is live SQL and pandas, and its card\'s practice exercise is a 12-month return rate.'],
          'powerbi',
          ['cloud-cost', 'Acquia FinOps analyst: allocation, commitments, accruals and Cost Explorer are the job.'],
          ['proxy-debug', 'Testlio names Charles Proxy, Postman and browser dev tools to confirm events and payloads.'],
          ['quality', 'Testlio\'s hiring manager and stakeholder rounds and RVO Health\'s team round: specs, proving events fire, gaps and duplicates.'],
          ['looker', 'Acquia\'s hiring manager is likely to probe Domo, which its posting names for the cloud cost dashboards.']
        ], less: ['metrics', 'model', 'ai-tools', ['pm-agile', 'For product and technology analyst titles: user stories and acceptance criteria.'], ['windows', 'PointClickCare lists Bash or PowerShell as a plus.'], ['db-change', 'Fix scripts and how changes reach production can come up when an interview asks about tools.'], ['privacy-laws', 'More important for RVO Health: its team interview may ask what tracking you would request on a health site, which the consumer health privacy laws limit.'], ['ind-ctv', 'First, for testing video apps on TVs, such as Testlio: the same event check on a Roku or a Chromecast.']], review: ['analytics', 'bi'] },
        { id: 'case', name: 'Business case', time: '30 to 60 minutes', what: 'Capital One gives a short case first and two more in the last round, and candidates say the cases weigh the most. Affirm gave a case in 4 of 9 accounts. Say your plan, do the arithmetic out loud, and end with a recommendation.', more: [
          'bizcase',
          'metrics',
          'stats',
          ['stats-basics', 'Recidiviz judges careful impact claims; states launched at different times need the staggered rollout comparison.'],
          ['cloud-cost', 'Acquia: expect a cost case, such as a bill that rose or a shared cluster to split.'],
          ['hr-data', 'Hilton\'s case gives a small HR data set to analyze and present; recruiting and headcount definitions decide it.']
        ], less: [['credit', 'For lenders and fintech risk teams.'], 'explain', ['health', 'If the employer is in healthcare: 24 of the 170 saved postings name it, 2 of them data analyst jobs.'], ['ind-ad', 'Only if the employer sells ads: 4 of the 170 saved postings name ad tech.'], ['ind-fin', 'For a bank, lender, payments or insurance employer.'], ['payments', 'For a Capital One case: know who does what in a card purchase. One 2025 account had a card authorization case.'], ['attribution', 'RVO Health\'s card lists marketing attribution as missing; its metrics case may touch channels, but no round names it.'], ['hc-plans', 'More important for RVO Health (Optum Perks): its rounds may ask how a discount card earns per fill and why savings per user moved.'], ['id-fraud', 'More important for SentiLink and Affirm: their hiring managers may ask how to tell a synthetic identity from a thin credit file, and first-party fraud from credit loss.'], ['ind-fedbuy', 'First, for a company that sells to the government, such as Onebrief: why two reports show different ARR.']], review: ['analytics', 'bi'] },
        { id: 'panel', name: 'Public sector: structured panel and written exercise', short: 'Public sector panel', time: '30 to 60 minutes', what: 'Fairfax County usually interviews with a panel of three or more people, and Virginia\'s state agencies must ask every applicant the same questions. Some hiring adds a written test or a data exercise. Some candidates got the questions a few minutes before the start.',
          more: ['gov', 'stories', 'people-lead', 'explain'], less: [['reply', 'For a timed writing exercise: the same skill of a clear answer that needs no second one.'], 'excel', 'reconcile', 'ind-gov', ['ind-human', 'First, for a county human services job, such as Loudoun County\'s.'], ['ind-grants', 'First, for a county or nonprofit job that names program evaluation, such as Loudoun County\'s: logic models, CQI and outcome evaluation.']] },
        { id: 'takehome', kind: 'takehome', more: ['takehome', 'reconcile', 'dash', ['explain', 'You present it: Capital One discusses the data challenge in its last round, and Affirm asked for slides.']], less: ['quality', 'stats', 'stats-basics', ['hr-data', 'One Hilton analytics report, from 2023, was a take-home case on a small data set.'], ['fraud-score', 'More important for SentiLink and Affirm: SentiLink\'s take-home may ask for precision and recall in the riskiest basis points, and Affirm sets tiered cutoffs on fraud scores.'], 'takehome-data'] },
        { id: 'final', kind: 'final', more: ['stories', 'people-lead', 'why', 'questions', ['leader', 'Explaining to leaders: 8 of the 13 saved analyst postings ask you to present findings to leaders or people without a technical job, and rows BI-090, BI-124, BI-125 and BI-149 ask it.']],
          less: [['pm-people', 'For the topic Pushing back: urgent requests, conflicting dashboards, and Excel habits, which is More important: 3 of the 13 saved analyst postings ask you to manage multiple priorities, and rows BI-120 and BI-144 ask it. The other parts are about programs and about requests to a shared team.']] }
      ] },

    { id: 'data-eng', name: 'Data engineer', short: 'Data engineer', role: 'data-ai',
      match: 'data engineer|\\betl\\b|data platform|data infrastructure|data warehouse|snowflake|databricks|big data|data (systems|architect|integration)|database (engineer|specialist|developer|admin)',
      also: ['Associate Data Engineer', 'Snowflake Data Engineer', 'Data Platform Engineer', 'ETL Developer'],
      about: 'You move data from where it starts to where it is used, on time and complete.',
      work: 'the data pipelines',
      sure: 'Thin: the 8 analytics and data engineer postings applied to, 11 data engineer reports read mostly as summaries, and the printed steps of Amazon and Coinbase. Research note 46 adds 74 reported data engineering questions and 87 SQL questions from 2024 to 2026 (mostly prep sites and search extracts), and two interview guides that hold their follow-ups: Data engineering, and SQL and Python rounds. (Research notes 13, 37 and 46)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter' },
        { id: 'test', name: 'Online test', what: '3 of 11 reports start with a HackerRank or CodeSignal test of SQL and Python. The employer decides whether its AI helper is on, so ask.', more: ['sql', 'sql-more', 'code-data', 'tests', 'oa-code'], less: ['code-puzzle'] },
        { id: 'sqlpy', review: ['coding'], name: 'SQL and Python, live', what: 'Live SQL came up in 6 of 11 reports, and Python in 6. One report from 2026 describes four SQL questions and two in Python, from easy to medium. Some teams that work like software teams ask algorithm puzzles.',
          more: ['sql', 'sql-more', 'code-data', ['code-read', '6 of the 8 postings applied to name debugging, and Coinbase has candidates debug a code base live.'], ['reconcile', 'Two numbers that should agree: a common data engineer SQL task.'], ['dc-data', 'Vantage: SQL on interval meter data; expect gaps, daylight saving days and peaks.']], less: ['db-slow', 'code-puzzle', ['langs', 'Java is named in 5 of the 7 saved data engineer postings.'], ['hc-payment', 'More important for Evio\'s software engineer job: its SQL and Python round may ask for pharmacy claims with reversals netted by date of service.'], 'code-build'] },
        { id: 'tech', name: 'Pipelines, models and tools', short: 'Pipelines and tools', what: 'A load that runs twice, rows that arrive late, a table that is too slow or too expensive. Read the tools that the posting names.',
          more: [
            'pipes',
            'model',
            'model-worked',
            'quality',
            ['warehouse', 'Snowflake is in 6 of the 8 postings applied to. Bold Orange\'s posting names Cortex Search, Cortex AI Functions, retrieval quality checks and Streamlit in Snowflake apps; its card expects a GenAI round.'],
            ['dbt', 'If the posting names it: 6 of the 8 postings applied to do.'],
            ['ipaas', 'Boomi\'s data engineer interview checks the named tools: Rivery, now Boomi Data Integration, plus Boomi, Airflow and loading Snowflake.'],
            ['objstore', 'FreeWheel DE2 names choosing on-premises minIO or AWS S3 by data sensitivity.'],
            ['dc-data', 'Vantage: BMS and Ignition meter data into PostgreSQL and SQL Server for power bills.'],
            ['pm-tools', 'American Forests asks for Airtable base design, linked records and automations, and its hiring manager round is expected to ask for a base.'],
            ['db-change', 'Vantage names Liquibase, Azure DevOps and approved schema changes through CI/CD.'],
            ['mcp-build', 'EverHealth names MCP servers that expose data to AI agents.']
          ], less: [['stream', 'More important if the posting names Kafka, Spark or streaming: 3 of the 8 do.'], 'hadoop', 'reconcile', 'db-choose', 'dynamo', 'azure', 'pipeline', 'terraform', ['gcp', 'Google Cloud is named in 20 of the 170 saved postings, mostly in a list with AWS and Azure.'], ['frontend', 'EverHealth and Bold Orange postings name small React UIs next to the data work.'], ['legacy-move', 'EverHealth\'s pipeline questions may push on reruns, duplicates and reconciliation of a migrated load.'], ['looker', 'Bold Orange names Sigma and ThoughtSpot among five BI tools; no round is known to test them.']], review: ['dataeng', 'bi'] },
        { id: 'design', name: 'Design a data system', short: 'Design', what: 'You draw the way of the data from the source to the report, and say what happens when a part fails. One candidate showed slides for about 25 minutes, and then had 20 minutes of questions.', more: [
          'design-how',
          'pipes',
          'stream',
          'design-defend',
          ['legacy-move', 'EverHealth\'s likely technical question is designing the load of a new practice\'s old EHR export, with duplicates and imports that cannot be undone.']
        ], less: ['model', 'model-worked', ['warehouse', 'A RAG design on Snowflake may come up at Bold Orange, with Cortex Search as the retrieval step and a golden set to test it.'], 'design-blocks', 'survive', 'quality', ['db-products', 'Sharding and cross-region copies come up in design; no open data posting names distributed SQL.'], ['objstore', 'Where data lives, on premises or in the cloud, by sensitivity, as FreeWheel\'s posting describes.'], ['hc-exchange', 'More important for EverHealth: its pipeline design round centers on loading a new practice\'s export, and C-CDA documents are one of the file types practices send.'], ['ind-grants', 'First, for a grant-funded nonprofit such as American Forests: agreements, deliverables and allocations split across funders.']], review: ['dataeng', 'design'] },
        { id: 'takehome', kind: 'takehome', more: ['takehome', 'takehome-data', 'quality', 'model', 'model-worked', ['pipes', 'Guides for data engineer take-homes check first that a rerun does no harm.'], ['code-data', 'These take-homes are Python and SQL builds.']], less: [['legacy-move', 'DrChrono engineers report take-homes without details; cleaning and loading a messy EHR export is a plausible task.'], ['warehouse', 'Bold Orange publishes no take-home; a small Cortex or Streamlit build is possible but not reported.']] },
        { id: 'final', kind: 'final', less: [['ind-ad', 'Only if the employer sells ads.'], ['ind-ctv', "Only if the employer sells video ads, as Comcast's FreeWheel does."]] }
      ] },

    { id: 'data-sci', name: 'Data scientist', short: 'Data scientist', role: 'analyst',
      match: 'data scien|machine learning scientist|research scientist|decision scien|applied scien',
      also: ['Associate Data Scientist', 'Applied Scientist'],
      about: 'You use statistics and models to answer questions and to predict.',
      work: 'the problems to model',
      sure: 'Thin: research note 46 collected 128 reported statistics, A/B test and case questions from 2024 to 2026, 63 of them for data scientist titles and 48 from Capital One, mostly from prep sites. The interview guide Statistics, tests and cases holds their follow-ups. Ask the recruiter for the topics. (Research note 46)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter' },
        { id: 'stats', name: 'Statistics and machine learning', what: 'Experiments, p-values, overfitting, precision and recall, and how you split data. Explain each one in plain words first.', more: ['stats', 'stats-basics', 'ml', 'ml-basics'], less: ['ml-live', 'ml-train', 'ml-rank', 'aieval', 'ai-live', 'explain', 'rag', 'reconcile', ['fraud-score', 'More important for Socure: its statistics round has asked a candidate to explain AUC simply, and its client work reads score band tables, KS, Gini and retro studies.']], review: ['analytics', 'bi'] },
        { id: 'code', review: ['coding'], name: 'SQL and Python', what: 'Queries on a few tables, and a small task on a messy file.', more: ['sql', 'sql-more', 'code-data'], less: ['code-puzzle', 'code-read', 'model'] },
        { id: 'case', name: 'Case: a metric, a test or a model', short: 'Case', what: 'A number moved, or somebody wants a model. Split the question into parts before you name a method.', more: [
          'bizcase',
          'metrics',
          'stats',
          'stats-basics'
        ], less: ['dash', 'vague', ['credit', 'More important for Capital One and other card lenders: all 5 card portfolio cases in research note 46 (rows ST-025 and ST-121 to ST-124) come from Capital One data scientist rounds.'], 'design-defend', ['ind-fin', 'For a bank, lender, payments or insurance employer.']], review: ['analytics', 'bi'] },
        { id: 'takehome', kind: 'takehome', less: ['stats', 'stats-basics', 'explain', 'quality', 'takehome-data'] },
        { id: 'final', kind: 'final' }
      ] },

    { id: 'ml-eng', name: 'Machine learning engineer', short: 'ML engineer', role: 'data-ai',
      match: '^((?!\\bai\\b).)*\\b(ml|machine learning)\\W+engineer\\b|^(?!.*\\b(ai|artificial intelligence)\\b)(?=.*(\\bengineer\\b|technical staff)).*(\\bml\\b|machine learning|deep learning|computer vision)|\\bml ?ops\\b|\\bmle\\b',
      also: ['ML Engineer', 'MLOps Engineer', 'Software Engineer, Machine Learning', 'Computer Vision Engineer'],
      about: 'You train models, put them into production, and keep them right.',
      near: 'ai-eng data-sci',
      work: 'the models in production',
      sure: 'From 110 interview reports from 2024 to 2026, 61 of them read for this job, and the titles of 279 postings. Most of the reports are from one website and about large companies: LinkedIn has 10, Amazon and Meta have 5 each. A small company, or a team for pictures or self-driving cars, may ask other things. Ask the recruiter for the rounds. (Research note 78)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter' },
        { id: 'test', name: 'Online test', what: '11 of 110 reports name one: mostly a timed coding test, and in three of them an aptitude test too. Ask what kind it is, and whether AI tools are allowed.', more: ['oa-code', 'code-puzzle', 'tests'], less: ['code-data', 'oa-start', ['oa-speed', 'If the test has numbers, shapes or word problems.']] },
        { id: 'project', name: 'Deep dive into your own project', short: 'Project deep dive', what: '49 of 110 reports ask about a project of yours, often in the first call and again in the last round. Say what the model was for, which data it had, why you chose it, how you tested it, and what you would change.', more: ['project', 'design-defend'], less: ['stories', 'explain'] },
        { id: 'ml', name: 'Machine learning in depth', short: 'ML knowledge', what: '58 of 110 reports. Bias and variance come first, then how a transformer works, the loss and its gradient, and which number to measure. Explain each one in plain words, and then with the formula.', more: ['ml-basics', ['ml-train', 'The loss and its gradient in 10 of 110 reports, normalization and activations in 9.'], ['ml', 'How a transformer works in 15 of 110 reports, and the KV cache in 7.']], less: ['stats-basics', 'stats', ['rag', 'For a team that builds with language models: embeddings, search and RAG.'], 'aieval'], review: ['aieng'] },
        { id: 'code', review: ['coding'], name: 'Coding', what: '67 of 110 reports. Mostly puzzles, such as a graph or a tree. In 18 reports you write a model by hand, train one on a small table, or find the bug in training code. In 9 you work with an AI assistant.', more: ['code-puzzle', ['ml-basics', 'K-means or logistic regression without a library, and a first model from a raw table.'], 'code-data', 'code-build', ['code-ai', 'A round with an AI assistant in 9 of 110 reports.']], less: ['ml-train', 'code-read', 'python-deep', 'sql'] },
        { id: 'design', name: 'Design an ML system', short: 'Design', what: '55 of 110 reports, and 29 of these are about recommendations, a feed, ads or search. Begin with the goal and its number. Then come the data, the model, how it goes live, and how you notice that it gets worse.', more: ['ml-rank', 'ml-live', 'design-how', 'design-defend'], less: [['rag', 'An assistant or an agent was the design task in 13 of 110 reports.'], 'agents', 'aieval', 'stream', 'quality'], review: ['design', 'aieng'] },
        { id: 'takehome', kind: 'takehome', what: 'Rare: 4 of 110 reports. Two asked for an assistant that answers from documents, and two were about research papers.', less: ['code-data', 'ml-basics', 'rag'] },
        { id: 'final', kind: 'final', more: ['stories', 'people-lead', 'project'], less: ['ml-rank'] }
      ] },

    { id: 'ai-eng', name: 'AI engineer', short: 'AI engineer', role: 'data-ai',
      match: '\\b(ai|ml|llm|genai)\\b.*(engineer|developer|scientist)|machine learning engineer|generative ai|agentic|prompt engineer|engineer.{0,12}\\b(ai|ml)\\b|people engineer',
      also: ['Applied AI Engineer', 'AI/ML Engineer', 'AI Software Engineer', 'LLM Engineer'],
      about: 'You build products on top of AI models: assistants, agents and the tests that show that they work.',
      work: 'the AI features in progress',
      sure: 'From 30 AI engineer reports from 2025 and 2026 (most are rewritten reposts, read through summaries), the postings and process pages of 11 target employers, and employers\' rules on AI tools, plus the design counts of research note 33. Research note 46 adds 116 reported AI engineer questions from 2024 to 2026 and the interview guide Applied AI engineering, which holds their follow-ups. (Research notes 13, 33, 37 and 46)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-ai'] },
        { id: 'test', name: 'Online test or practical task', short: 'Online test', what: '6 of 30 reports start with an online test. BJAK prints "online assessment or practical task", Navy Federal sends a test link only when the posting says a test is needed, and Lumen uses a Vervoe test for some roles, due within 3 days of applying. Ask what kind it is, and whether AI tools are allowed.',
          more: ['tests', 'oa-code', 'code-data', 'code-build'], less: [['code-puzzle', 'More important if the test is timed puzzles, as Lumen\'s posting with data structures and algorithms suggests.'], 'sql', ['oa-speed', 'More important for Sovos: its application names Criteria, and an April 2026 applicant describes a timed aptitude and personality test that can\'t be paused (a candidate report).'], ['oa-video', 'Sovos follows its test with a recorded video interview, and Lumen\'s Vervoe test mixes video answers with written and code tasks.'], ['oa-start', 'More important for BJAK: its candidates describe a proctored test with a phone as a second camera on the keyboard and monitor (candidate reports), and the topic "A phone as a second camera" explains the setup.'], ['hr-data', "Deepgram's People AI role may set a practical task on people data; its card only guesses at it."]] },
        { id: 'project', name: 'Deep dive into your own project', short: 'Project deep dive', time: '45 to 60 minutes', what: 'The most common round: 17 of 30 reports. Expect "why this design", "how did you know it worked" and "what broke". vCluster prints a 45 minute deep dive with the hiring manager.',
          more: ['project', 'design-defend', ['aieval', 'They ask how you knew that it worked.']], less: ['stories', 'people-lead', 'explain', 'limit', 'ai-live'] },
        { id: 'tech', name: 'AI systems in depth', short: 'AI systems', what: 'How an assistant finds the right passage, when an agent is worth it, how you test it, and what it costs. Agents came up in 14 of 30 reports, RAG in 7 and evals in 6.',
          more: ['rag', 'agents', 'aieval', 'ai-live', 'ai-tools', ['access-life', 'vCluster People Engineer: automate the lifecycle from offer to offboarding.'], ['mcp-build', 'Sovos and vCluster postings ask you to build MCP servers or connections.']], less: [['aicost', 'More important for BJAK, whose postings name latency and cost.'], ['ml', 'Classic ML came up in 7 of 30 reports, none at AI startups. More important for Optum and Twilio\'s ML platform.'], 'ml-basics', 'ml-train', 'ml-live', 'ml-rank', 'design-live', 'api', ['discovery', 'For customer-facing AI titles, such as NICE\'s AI Interactions Engineer.'], ['pm-agile', 'Micron asks for user stories with clear acceptance criteria.'], ['ai-biz', 'For AI enablement and AI business titles: use cases, value and rules. The postings ask for it; candidate reports are almost none.'], ['ipaas', 'Deepgram\'s People AI role names Ashby, BambooHR, Lattice, Pave, Carta and Workato; its exercise may handle a webhook (inferred).'], ['hc-payment', 'More important for Evio\'s AI engineer job: its technical round may ask for an endpoint that returns the drug price in effect on a date, with its source.'], ['ind-voice', 'First, for conversational AI in contact centers, such as NICE: NLU, LLM conversation design and CCaaS integrations.']], review: ['aieng', 'design'] },
        { id: 'code', review: ['coding'], name: 'Coding', what: 'Mostly Python and practical: 10 of 30 reports had a practical task, 8 a puzzle (3 of them at big tech) and 4 a debugging task. Ask if it is a practical task or a puzzle, and if you may use an AI tool.',
          more: ['code-data', 'code-build', 'code-read', 'api', ['ai-tools', 'Ask first: Twilio bans AI help in live interviews and asks you to disclose AI that significantly shaped your work, Navy Federal asks you to avoid AI tools or outside help in interviews, while Canva, Coinbase and the pilots at Meta and Google build it in.'], 'code-ai', ['frontend', 'Navy Federal names React, Angular and Node.js; Lumen builds full-stack prototypes.'], ['django', 'Navy Federal names Django or Flask for back-end services.']], less: [['code-puzzle', '8 of 30 reports, 3 of them at big tech. More important before an online test (BJAK, Lumen, Twilio).'], 'api-fault', 'sql', 'git', 'scripts', ['langs', 'JavaScript or TypeScript is named in 6 of the 11 saved AI engineer postings.']] },
        { id: 'design', name: 'Design an AI system', short: 'Design', what: '13 of 30 reports had an AI design round, and 9 of those 13 were about agents. In the design rounds of research note 33, AI systems lead the list: 18 of 56 reports and exercises.', more: [
          'design-how',
          'rag',
          ['agents', 'Agents in 9 of the 13 AI design rounds.'],
          'aieval',
          'ai-live',
          'design-defend',
          'design-live',
          ['aicost', 'LLM system design came up in 9 of 26 AI candidate reports in research note 46, RAG in 8: a chatbot that streams and switches models at a rate limit, where to store the chats, and the cost.']
        ], less: ['design-access', ['design-blocks', 'Learn retries and duplicates as the answer to "what if it fails?".'], 'pipes', ['id-fraud', 'More important for BJAK: its technical interview may ask you to design an onboarding or KYC review agent, with sanctions screening and a person who approves.'], ['privacy-laws', 'More important for vCluster Labs: its panel may ask you to design an HR answer bot that never leaks pay or leave, for staff in several countries. Also useful for Deepgram.'], ['ind-tax', 'First, for a tax compliance company such as Sovos: find where and why an e-invoice stopped.']], review: ['aieng', 'design'] },
        { id: 'takehome', kind: 'takehome', what: '6 of 30 reports had a take-home, 5 of them at AI startups. Two of the six were agent builds.', more: ['takehome', 'aieval', 'design-live', 'agents', ['frontend', 'Lumen asks for working prototypes across frontend, backend and API.'], ['mcp-build', 'vCluster\'s Challenge is a work sample, and its posting asks for MCP servers.']], less: ['rag', 'code-data', 'code-build', 'takehome-data'] },
        { id: 'final', kind: 'final', more: ['stories', 'people-lead', 'ai-tools', ['project', 'A project deep dive came up in 17 of 30 reports.']] }
      ] },

    { id: 'swe', name: 'Software engineer', short: 'Software engineer', role: 'data-ai',
      match: 'software (engineer|developer)|back.?end|front.?end|full.?stack|python developer|web developer|automation engineer|programmer',
      also: ['Backend Engineer', 'Full-Stack Engineer', 'Python Developer'],
      about: 'You write and run the software itself.',
      work: 'the projects in progress',
      sure: 'From 30 mid-level software engineer reports, most from late 2026 and read through summaries. Only 3 are for Twilio, 1 for Lumen and none for Appian. The sheet puts together the parts that fit. If the job matters to you, plan extra practice on puzzles. (Research note 37)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-ai'] },
        { id: 'test', name: 'Online test', what: '13 of 30 reports start with one: HackerRank in 4 and CodeSignal in 2. Twilio may use HackerRank and says that an assessment should be done on your own. Lumen asks for a Vervoe test within 3 days of applying, for some roles.', more: ['tests', 'oa-code', 'code-puzzle'], less: ['code-data', 'sql', ['oa-code-other', 'If the invitation names Karat, Codility, CoderPad or TestGorilla.'], ['oa-video', 'Lumen\'s Vervoe test, for some roles, mixes video answers with written and code tasks.'], 'scripts'] },
        { id: 'code', review: ['coding'], name: 'Coding', what: 'Practical coding came up in 17 of 30 reports and a puzzle in 14, at medium level where a level is given. Say your plan before you type, test with a small example, and name the cost of your solution.', more: ['python-deep', ['code-puzzle', '14 of 30 reports, medium level. Hard alone in none.'], 'code-data', 'code-build', 'code-read', ['windows', 'RFA names PowerShell; card: remoting, error handling, safe reruns, logging.'], 'code-ai'], less: ['git', ['ai-tools', 'Allowed in 12 of 30 reports, all from May 2026 on. Twilio bans AI help in live interviews and asks you to disclose AI that significantly shaped your work.'], ['api', 'API work in 3 of 30 reports. Twilio\'s messaging L2 asks for production REST APIs.'], 'sql', 'sql-more', 'scripts'] },
        { id: 'existing', name: 'Debug or review code that exists', short: 'Existing code', what: '9 of 30 reports had you debug code that somebody else wrote, and 3 a code review. Read the error from the right end, find the smallest failing case, and say what you would test.', more: ['code-read'], less: ['git', 'ai-tools', 'api-fault'] },
        { id: 'design', name: 'System design', what: '11 of 30 reports had one, mostly a single app that has to grow, or a plain service such as a login.', more: [
          'design-read',
          'design-backend',
          'design-how',
          'design-cloud',
          'design-blocks',
          'design-defend',
          ['vuln', 'RFA asks you to review known vulnerability findings and automate fixes across client systems.'],
          ['gpu', 'Twilio names serving self-hosted LLMs on GPUs with vLLM or TGI; sharing and quotas shape that design.'],
          ['patch', 'RFA: push a fix to 500 machines with a pilot group, rings, rollback and client approvals.']
        ], less: ['design-access', 'design-connect', 'db-choose', 'survive', 'api', ['mcp-build', 'RFA asks for familiarity with MCP concepts, not building a server.']], review: ['design'] },
        { id: 'web', name: 'Web, databases and operations', short: 'Web and databases', what: 'How the parts below the code work: HTTP, the browser, queries and locks, containers and releases.', more: ['http', 'api', 'browser', 'db-slow', 'db-locks', ['k8s-self', 'Appian names Crossplane compositions and Kubernetes controllers; expected in the technical talk (card).']], less: ['signin', 'websec', 'docker', 'pipeline', 'open', 'os', 'monitoring', ['tcp', 'More important for Appian\'s Customer Networking job, which asks you to read a packet capture.'], 'net-tools', ['otel', 'Appian asks for observability work; spans and sampling are the layer under it.'], ['frontend', 'Fits the web round; no open software engineer posting names frontend work.'], ['django', 'Fits the web round; no open software engineer posting names Django.']], review: ['web', 'db'] },
        { id: 'takehome', kind: 'takehome', what: 'Rare at this level: 1 of 30 reports.', less: ['code-data', 'design-live'] },
        { id: 'final', kind: 'final' }
      ] },

    // ------------------------------------------------------------ business and projects
    { id: 'bizops', name: 'Business, sales or revenue operations', short: 'Business operations', role: 'analyst',
      match: '(business|sales|revenue|commercial|growth|gtm|go-to-market|marketing) (operations|ops|systems|process|technology)|business development operations|\\bbd operations|(sales|revenue|business|commercial) strategy (and|&) operations|capture analyst|\\brevops\\b|\\bgtm\\b|business analyst|business process|salesforce|\\bcrm\\b|\\berp\\b|sales compensation|growth engineer|ai business|applications? analyst|technology analyst|quotation|incentive|\\bhris\\b|revenue (specialist|analyst)|(product|people)( ai)? operations',
      also: ['Sales Operations Analyst', 'Revenue Operations Analyst', 'Growth Operations Analyst', 'Business Operations Analyst', 'Business Analyst'],
      about: 'You keep the numbers, the tools and the processes of a sales or business team in order.',
      work: 'the reports and process problems',
      sure: 'Counted in 21 process descriptions: a case in 16, a take-home in 9, a walkthrough or presentation in 7, and a timed SQL or Excel test in 1. Most come from summaries of review sites. Clipboard prints its steps. For growth operations at a government contractor: 8 postings, and 4 Leidos reports for other jobs: 2 from 2017 and 2018, and 2 with no date. In the 2026 question bank (51 GTM and operations questions from 2024 to 2026), Excel came up more often than SQL: a live Excel test at Figment, Excel functions at Signifyd, and formulas and pivot tables at Salesforce. (Research notes 11, 36 and 45)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-revops'], less: ['rounds-analyst'] },
        { id: 'takehome', kind: 'takehome', name: 'Take-home: an analysis or a build', short: 'Take-home', what: 'In 9 of 21 descriptions. An analysis is a file of deals or accounts and a question. A build is a small working system on a fictional company: at Clipboard about 2 hours within 48 hours, with AI tools encouraged. Look for the same account twice, empty fields and totals that do not match, and say what you assumed.',
          more: ['takehome', 'ops-case', 'crm-data', 'reconcile', 'quality', 'ai-tools', 'salesops', ['excel', 'Excel is tested more often than SQL in the 2026 question bank: live tests, functions, formulas and pivot tables.']], less: ['sql', 'explain', ['crm-admin', "Shift5's likely case asks how to track a federal opportunity from capture to award in the CRM."]], review: ['revops'] },
        { id: 'walkthrough', name: 'Walkthrough of your work, with a live change', short: 'Walkthrough', time: 'about 30 minutes', what: 'In 7 of 21 descriptions you present or walk through your work. At Clipboard you demo what you built, explain your decisions, and make a small live change to your system.',
          more: ['rounds-revops', 'crm-data', 'takehome'], less: ['ai-tools', 'project', 'explain'], review: ['revops'] },
        { id: 'tech', name: 'Interview: data, CRM and process', short: 'Technical', what: 'How a sales pipeline works, how you find and repair bad data, and how you would automate one step. Clipboard calls SQL and Python strong pluses, and basic SQL is on the list of what Kin wants you to bring.',
          more: [
            'salesops',
            'crm-data',
            'sql',
            'excel',
            'reconcile',
            ['pm-agile', 'For business analyst titles: user stories, acceptance criteria and process maps.'],
            ['pm-tools', 'ELLKAY wants advanced Asana, and its manager round is expected to ask how you would automate project intake in Asana.'],
            ['pm-people', 'ELLKAY asks you to automate project intake and keep a prioritized backlog of automation ideas; its manager round is expected to ask how.'],
            ['mcp-build', 'Deepgram asks for hands-on building with tool calling, webhooks or MCP.'],
            ['crm-admin', 'Shift5 and Roo hiring managers are expected to ask how to build or move the CRM: stages, required fields, access.'],
            ['attribution', 'Roo\'s hiring manager is likely to probe double counting across the business units that share a placement.']
          ], less: ['routing', 'metrics', 'dash', 'design-connect', 'powerbi', 'quality', ['ai-biz', 'For AI business analyst titles: use cases, value and rules. The postings ask for it; candidate reports are almost none.'], ['access-life', 'Deepgram: onboarding across people systems; only the identity part is here.'], 'sql-more'], review: ['revops', 'bi'] },
        { id: 'case', name: 'Business case', what: 'A case is in 16 of 21 descriptions. A number moved or a team wants to grow: find where the deals get lost, and end with one recommendation and the number behind it.',
          more: [
            'ops-case',
            'bizcase',
            'salesops',
            'metrics',
            'explain',
            ['stats-basics', 'Roo\'s case study and review call: young cohorts, time to placement, and win rate with deals still open.'],
            ['attribution', 'Roo\'s case study and review: placement revenue shared by business units, and tests with the holdout fixed before launch.']
          ], less: [['pm-agile', 'More important for business analyst titles: a Leidos business analyst report names Agile and Scrum questions.'], 'routing', 'stats', 'dash', ['ind-health', 'For a health plan, provider or health data employer.'], ['ind-fedbuy', 'First, for a federal contractor such as Shift5: track an opportunity from capture to award through a contract vehicle.']], review: ['revops'] },
        { id: 'manager', kind: 'manager', what: 'At Clipboard: 30 minutes on communication, ownership, judgment, and how you work when the task is unclear.', more: ['rounds-revops'],
          less: [['pm-people', 'For business analyst titles, the topic Pushing back: urgent requests, conflicting dashboards, and Excel habits is More important: row BI-120 (2 interviews) asks how you rank requests when every stakeholder says theirs is urgent. The other parts are about programs and about requests to a shared team.'], ['ind-voice', 'First, for an employer that runs AI phone agents, such as Kin Insurance: call scoring, transfers and handle time.']] },
        { id: 'panel', name: 'Panel at a government contractor', short: 'Panel', time: 'about 45 minutes', what: 'Of the 4 Leidos reports we found, all for other jobs, 3 describe a panel with behavioral questions or questions on your resume, and the fourth calls the interview straightforward and behavioral. One, for a business analyst, adds a group case and a basic Excel question. None has a take-home. For a growth or capture job, also know the pipeline numbers and the capture words.',
          more: ['stories', 'people-lead', 'growth-ops', 'project', ['crm-admin', "Leidos's panel probes its WinIT CRM: data quality, adoption, reporting and integration."]], less: ['salesops', 'crm-data', 'ai-tools', 'ind-gov', ['ind-fedbuy', 'First, for a federal contractor: the vehicle, order and option words behind federal business development.']], review: ['revops'] },
        { id: 'final', kind: 'final', more: ['stories', 'people-lead', 'why', 'questions', ['leader', 'For business analyst titles: rows BI-124 and BI-125 (2 interviews each) ask for a recommendation on one slide for a board and a decision a CEO can make, and a Navy Federal business analyst posting asks for executive summaries for senior stakeholders.']] }
      ] },

    { id: 'controls', name: 'Project controls and scheduling', short: 'Project controls', role: 'pm',
      match: 'project controls|^(?!.*\\b(production|master)\\b).*scheduler|\\b(integrated|construction|project)\\b.*scheduler|planning engineer|cost engineer|estimator|procore|primavera|\\bp6\\b',
      also: ['Project Controls Engineer', 'Project Scheduler', 'Scheduler', 'Procore Administrator'],
      about: 'You keep the schedule, the costs and the records of a construction or engineering job up to date, and show early where they are heading.',
      near: 'pm dc-capacity implementation', work: 'the schedule and cost problems',
      sure: 'From candidate reports: P6 experience in 5, earned value in 5, critical path and float in 4 (medium). Updates, baselines, delays, change orders and Procore rest on 0 to 2 reports, postings and practitioner guides (weak). P6 practical tests come only from a recruiter guide, a blog and test vendors (weak). (Research note 38)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why'] },
        { id: 'tech', name: 'Technical interview: schedule and cost', short: 'Technical', time: '45 to 60 minutes',
          what: 'Expect questions on your P6 work, critical path and float, how you update a schedule, and earned value. For a Procore job, expect permissions and project setup instead.',
          more: [
            ['p6', 'P6 experience is in 5 candidate reports.'],
            ['plan', 'Critical path and float are in 4 reports.'],
            ['pm-budget', 'Earned value is in 5 reports. Forecasts, billing and the month-end close are in 11 reports from candidates and recruiter guides.'],
            'changes',
            ['procore', 'First, if the job is Procore administrator.']
          ],
          less: ['pm-risk', 'excel', ['dc-build', 'First, if the contractor builds data centers.']], skip: ['pm-agile', 'ie'] },
        { id: 'test', name: 'Practical test: P6 or Excel', short: 'Practical test', time: 'often 90 to 120 minutes',
          what: 'Some employers set a timed task: build and update a small P6 schedule, or work through an Excel file. Candidates describe a critical path network drawn by hand, a timed computer test of about 1.5 hours, a live Excel or cost sheet task, and a spoken case. A hands-on P6 test is known only from a recruiter guide and from test vendors. Ask the recruiter which tool and how long.',
          more: ['plan', 'p6', 'excel'], less: ['changes', 'tests'] },
        { id: 'manager', kind: 'manager', more: ['stories', 'people-lead', 'pm-people'], less: ['ind-build'] },
        { id: 'final', kind: 'final' }
      ] },

    { id: 'pm', name: 'Program or project manager', short: 'Program manager', role: 'pm',
      match: 'program (manager|coordinator|associate|support|and operations|analyst)|project (manager|engineer|lead|coordinator|operation|planner)|\\btpm\\b|\\bpmo\\b|epmo|scrum|delivery manager|operations? lead|product (analyst|manager|owner)|capital projects|construction (manager|project|program|coordinator)|(deployment|implementation) planner',
      also: ['Technical Program Manager', 'Project Manager', 'Program Manager', 'IT Project Manager'],
      about: 'You bring work of many people to an end date, and say early when it will not hold.',
      near: 'controls implementation', work: 'the projects',
      sure: 'From the hiring pages of Amazon, Google, Verizon and Eaton, and from candidate reports: behavioral questions in more than 25 (strong); methods, the life cycle or program against project in 6, and a project that slipped in 6 (medium); Leadership Principles in 5 at Amazon (strong, with Amazon\'s own pages). Most knowledge topics rest on 0 to 2 reports and on postings (weak). (Research notes 10 and 38)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-pm'], less: [['tests', 'Some employers start with a recorded video screen or an online test.'], 'oa-video', ['sec-frameworks', 'More important for Tevora: know what CMMC Level 2 covers, and know PCI DSS and SOC 2 for the hiring manager.']] },
        { id: 'skills', name: 'Phone or panel interview', time: 'up to 60 minutes', what: 'At Amazon the phone interview for program managers takes 60 minutes: about half on the Leadership Principles, and half on the job. Google says it asks every candidate for a job the same questions and scores the answers on the same rubric. At Amazon, each interviewer in the loop is given different skills to judge, based on the Leadership Principles.', more: [
          'plan',
          'pm-risk',
          ['pm-people', 'Quest\'s and Vultr\'s manager and panel rounds are expected to ask how you prioritize and run intake for a shared team.'],
          'stories',
          'people-lead',
          ['pm-tools', 'Alarm.com\'s hiring manager probes Jira and Confluence across a program; Tevora\'s is expected to ask how strong you are in MS Project.']
        ], less: [['pm-budget', 'First, if the job is about budgets or capital projects.'], 'pm-agile', 'vendors', 'incident', 'excel', ['pm-implement', 'First, if the job is an IT or implementation project manager.'], ['pm-capital', 'First, if the job is on the owner\'s side of capital projects.'], ['changes', 'First, if the job is a construction or capital projects manager: change orders and cost reports.'], ['tam-account', 'First, if the job is an implementation or onboarding project manager.'], ['access-life', 'Alarm.com Corporate IT PM: audited environments; the card names access reviews.'], ['audit-controls', 'More important for Alarm.com: its panel or final round may ask how change control works in a company audited for SOX and SOC 2.'], ['ind-crypto', 'First, for a crypto custodian: the client impact of an asset change.']] },
        { id: 'tech', name: 'Technical part', what: 'Amazon asks technical program managers at least one design question. The data center jobs at Google ask for racks, space, power and cooling.', more: [
          'dc-power',
          'design-how',
          ['pm-sysdesign', 'For TPM jobs: a product design prompt is in 16 reports from Google, Meta, Microsoft and others.'],
          ['program-sense', 'For TPM jobs: Google and Meta program sense rounds.'],
          ['dc-data', 'Vultr TPM prefers data center design process know-how: SD, DD, CD and reviews.'],
          ['gpu', 'Vultr TPM: a GPU cluster BOM and its longest lead times are the likely question (card, inferred).']
        ], less: ['dc-capacity', ['design-defend', 'For Amazon TPM loops; other jobs can skip it.'], ['survive', 'For Amazon TPM loops; other jobs can skip it.'], ['dc-build', 'First, if the job is a data center build program.'], ['pm-techbasics', 'First, for a Google or Meta TPM job whose posting names circuits, data management or security.'], ['pm-budget', 'For cost and capital projects jobs.'], ['p6', 'First, if the posting names Primavera P6 or construction scheduling.'], ['plan', 'First, if the job runs a construction or data center build schedule.'], ['pm-tools', 'A technical part may ask you to plan a build; Vultr\'s delivery program postings name Smartsheet and Jira Plans; no round tests them.'], ['hc-plans', 'More important for Quest Analytics: its assessment or case round may ask what you know about network adequacy and provider directory data.'], ['audit-controls', 'For Coinbase custody operations: what a SOC 1 Type II report on a custodian covers, and what it leaves out.']], skip: ['ie'] },
        { id: 'write', name: 'Writing task', time: 'at home, or a part of a round', what: 'Amazon puts a writing task 2 days before the interview loop, for program managers and technical program managers alike. Its examples: your most innovative project, or a time you made things simpler for customers. Interviewers may ask about it in the loop.', more: ['pm-people', 'risk', 'stories', 'people-lead'], less: ['reply', 'pm-risk', ['ind-crypto', 'First, for a crypto custodian such as Coinbase: a launch readiness plan, or a client notice for a delisting.']] },
        { id: 'final', kind: 'final', less: ['pm-people'] }
      ] },

    // ------------------------------------------------------------ buying, logistics, industrial engineering, capacity (role dc-capacity)
    { id: 'procure', name: 'Procurement and buying', short: 'Procurement', role: 'dc-capacity',
      match: 'procure|buyer|purchas|sourcing|contracts? administrat|subcontract|supply chain (risk )?(specialist|analyst|coordinator|manager|associate)|(category|commodity) manage(r|ment)',
      also: ['Procurement Buyer', 'Procurement Agent', 'Site Procurement Manager', 'Supply Chain Specialist', 'Commodity Manager'],
      about: 'You find suppliers, compare their bids, agree the terms, and see that each order arrives as agreed.',
      near: 'logistics ie dc-capacity pm bizops', work: 'the purchases and suppliers',
      sure: 'From five buying postings, and from about 60 candidate reports and report summaries across this family, most for similar titles at other employers: an Excel test or hands-on Excel task in about 11 reports (medium); a negotiation in 1 report and in one report site\'s list of common buyer questions (medium); MRP and the shortage report in 4 reports for buyers at manufacturers (weak); the bid cycle in three postings for construction buying, with few reports (weak). Microsoft and Agilent publish their stages. (Research note 14; supply family check, 2026-12-23)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'], less: [['tests', 'Three candidate reports at Bechtel describe a recorded video round first. No employer page says so, so ask.'], 'oa-video'] },
        { id: 'tech', name: 'Interviews with the buying team', short: 'Team interviews', time: 'up to an hour each',
          what: 'Microsoft names two to four talks of up to an hour. Agilent names a recruiter call, then at least one interview with behavioral questions. Expect the buying cycle, a supplier that let you down, and a negotiation.',
          more: [
            ['vendors', 'One large report site lists a difficult negotiation as the most common buyer question. Construction bids come first if the job buys for construction projects, and supplier controls if the employer makes medical devices or lab products.'],
            ['spend', 'Six reports name it: four ask about savings, and two about a strategy for what you buy.']
          ],
          less: [['dc-supply', 'MRP first, if the job buys parts for a factory.'], 'excel', ['sc-case', 'If a supply chain panel gives you a case to talk through.'], ['ind-dc', 'If the employer builds or supplies data centers.'], ['trade-risk', 'First, if the posting names EAR, ITAR or OFAC, as TTM Technologies does, or supplier risk: it also covers the suppliers of your suppliers.']],
          skip: [['dc-power', 'Buyers of power equipment need only the names of the gear.']] },
        { id: 'test', name: 'Excel test or hands-on task', short: 'Excel test',
          what: 'About 11 candidate reports, mostly for analyst and buyer titles, describe an Excel test or an Excel task during the interview: the most reported technical item in this family. No employer here publishes one, so ask the recruiter.',
          more: ['excel'], less: ['reconcile', 'tests'] },
        { id: 'final', kind: 'final', less: ['vendors'] }
      ] },

    { id: 'logistics', name: 'Logistics and supply planning', short: 'Logistics', role: 'dc-capacity',
      match: 'logistic|warehous|inventory|freight|transportation|supply (chain )?(planner|planning)|supply management analyst|^(?!.*portfolio).*demand plann|materials? (planner|planning|coordinator|manager|specialist)|production (planner|planning|control|scheduler)|\\bspares\\b|\\bin-?stock\\b|commodity specialist|^(?!.*\\b(integrated|construction|project)\\b).*master scheduler',
      also: ['Logistics Analyst', 'Logistics Planning Specialist', 'Supply Planner', 'Inventory Analyst', 'Material Planner', 'Instock Manager'],
      about: 'You plan and track how goods move and where stock sits, and find out what it costs.',
      near: 'procure ie dc-capacity pm bizops', work: 'the supply and shipping problems',
      sure: 'From the logistics postings of Legrand and Nebius and from candidate reports for similar titles at other employers: an Excel test or a data set to analyze in several reports (medium); freight cost and carrier topics in one posting with few reports (weak); the rolling delivery forecast in one posting with no reports (weak). Nebius publishes interview steps for its engineers only. (Research note 14; supply family check, 2026-12-23)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'] },
        { id: 'tech', name: 'Interviews with the team', short: 'Team interviews', time: 'up to an hour each',
          what: 'For an analyst, expect freight cost and carrier performance. For a planner, expect demand and supply tracking, a weekly forecast and its gaps. Both get asked about Excel and the systems you used. Some reports at other employers describe a data case or a freight savings case with a short presentation.',
          more: [
            ['dc-supply', 'MRP too, if the job plans parts for a factory.'],
            ['demand', 'First, for a demand planner.'],
            ['sc-case', 'Some reports describe a data case or a freight savings case with a short presentation.'],
            ['gpu', 'Nebius names exposure to GPU infrastructure; know what a GPU cluster build is made of.'],
            ['ship-data', 'First, for a logistics analyst or a supply planner: freight costs, the delivery forecast, and TMS records, tracking and freight audit data, which Legrand and Nebius name.']
          ],
          less: ['vendors', ['spend', 'For its question on savings: some reports describe a freight savings case.'], 'reconcile', ['dc-capacity', 'If the job plans data center capacity.'], ['ind-dc', 'If the employer builds or supplies data centers.'], ['trade-risk', 'First, for hardware shipped across borders, such as GPU servers at Nebius: export licenses, customs and sanctions screening.']],
          skip: ['dc-power'] },
        { id: 'test', name: 'Excel test or a data set', short: 'Excel test',
          what: 'Several candidate reports for logistics and supply chain analysts describe an Excel test, an Excel task during the interview, or a data set to analyze and present. No employer here publishes one, so ask the recruiter.',
          more: ['excel'], less: ['reconcile', 'sql', 'tests'] },
        { id: 'final', kind: 'final' }
      ] },

    { id: 'ie', name: 'Industrial engineering', short: 'Industrial engineer', role: 'dc-capacity',
      match: 'industrial engineer|manufacturing engineer|supplier quality|continuous improvement|\\blean\\b',
      also: ['Industrial Engineer', 'Manufacturing Engineer', 'Continuous Improvement Engineer'],
      about: 'You find what limits a production line, such as a busy tool or a long queue, and change the line so that more good parts come out.',
      near: 'logistics procure dc-capacity pm bizops', work: 'the process problems',
      sure: 'From one fab scheduling posting at Micron and a few candidate reports, most of them at chip makers: capacity planning and bottlenecks in 2 reports, lean and process improvement in 3, SPC in 1, and an online assessment at Micron in 2 (all weak). Micron\'s page for students and new graduates names behavioral questions and, depending on the role, technical assessments. (Supply family check, 2026-12-23) A talk about your own work: a presentation is 15% of the steps that 13 interviews for industrial engineers at Micron name, and 14% at Intel in 468 for process engineers. An industrial engineer at Intel (Phoenix, September 2025) names none. (Glassdoor, seen as search summaries. Research note 67)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'] },
        { id: 'test', name: 'Online assessment', short: 'Online test',
          what: 'Two candidate reports at Micron name an online assessment: for an industrial engineer, on analytical skills, lean principles and process improvement; for other engineers, on core engineering fundamentals. Ask the recruiter what it covers.',
          more: ['tests', 'ie'], less: ['excel', 'sql'] },
        { id: 'tech', name: 'Technical interviews', short: 'Technical',
          what: 'Expect how you would find a bottleneck, plan capacity, check your data and improve a process, often as what-would-you-do questions. A fab scheduling posting names throughput, cycle time, utilization, dispatching, queue time and SQL. Chip makers may want slides on your own work.',
          more: [
            ['ie', 'In "Semiconductor fab basics", read these parts first: Tool qualification and single-path operations, Cycle time and x-factor, Effect of a second qualified tool, and Equipment states (SEMI E10). The posting names cycle time, equipment utilization and dispatching.'],
            'sql'
          ], less: ['excel', ['pm-budget', 'Only its part on utilization and waiting.'], ['sc-case', 'If the panel gives a warehouse or capacity case.']],
          skip: ['dc-power'] },
        { id: 'project', name: 'A talk about your own work', short: 'Own work', time: '15 minutes to an hour, with questions after it',
          what: 'Some chip makers ask engineers for slides about their own work. Most reports are from process engineers, but industrial and manufacturing engineers at Micron name one too. Ask if there is one, how long it is, and who listens. Study the topic "Walk me through your project".',
          more: ['project'] },
        { id: 'manager', kind: 'manager', less: [['ind-dc', 'For a chip maker: memory demand and prices in 2026.']] },
        { id: 'final', kind: 'final' }
      ] },

    { id: 'dc-capacity', name: 'Data center capacity', short: 'DC capacity', role: 'dc-capacity',
      match: 'capacity|\\bofci\\b|colocation|portfolio demand planning',
      also: ['Data Center Capacity Analyst', 'Capacity Planner', 'Colocation Capacity Manager'],
      about: 'You make sure that space, power and cooling are there before somebody needs them.',
      near: 'pm procure ie bizops', work: 'the capacity questions',
      sure: 'From the CoreSite and Hines postings: space and power inventory, drawings, dashboards and rack-level capacity. No capacity analyst report was found and no employer here publishes a test, so the order is weak. Microsoft and Google publish how they interview. (Research note 14; supply family check, 2026-12-23)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why', 'rounds-dc'] },
        { id: 'tech', name: 'Interviews with the team', short: 'Team interviews', time: 'up to an hour each',
          what: 'No capacity analyst report was found. At CoreSite, reports for other roles describe a recruiter screen, a hiring manager call and sometimes an on-site day with several departments. Expect inventory accuracy, capacity forecasts, power at the level of the capacity stack, drawings and dashboards, and competing requests from sales and engineering.',
          more: ['dc-capacity', 'dc-power'], less: ['dc-supply', 'vendors', 'spend', 'sql', ['dc-build', 'First, if the job supports a data center build.'], 'ind-dc', ['dc-data', 'Power data behind capacity reports; CoreSite names inventory software, not meters.'], ['gpu', 'GPU servers set the power per cabinet; the Vultr TPM card adds this sheet, but no capacity posting names GPUs.']] },
        { id: 'case', name: 'A case with numbers', short: 'Case',
          what: 'No employer on our list publishes one. The exercises are what the job does: a circuit, sellable power, a run-out date, and PUE in dollars.',
          more: ['dc-capacity', 'excel', 'dc-power'], less: ['pm-budget', 'reconcile'] },
        { id: 'final', kind: 'final' }
      ] },

    { id: 'calls', name: 'First calls and final steps, for any job', short: 'First calls and offers', role: 'support',
      match: 'recruiter (call|screen)|phone screen|hr screen|staffing agency|agency call|contract.to.hire|\\bc2c\\b|corp.to.corp|\\bw-?2 contract|1099 contract|job offer|offer call|negotiat|reference check|background check|mandarin interview|bilingual interview',
      also: ['Recruiter screen', 'Staffing agency call', 'Contract-to-hire', 'Job offer'],
      about: 'The first calls and the last steps of any hiring process: the recruiter and hiring manager screens, staffing agencies and contracts, pay, the offer and its checks, and interviews in Mandarin.',
      near: 'support implementation',
      sure: 'From the guide "Recruiter calls, staffing agencies, pay and offers": laws and government pages, employer and agency pages, surveys of 1,000 to 1,500 hiring managers, and career guides. No survey counts how often each question comes up, so the order is a judgment from those sources. (Research note 42)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', name: 'Recruiter screen',
          more: [
            'recruiter',
            'hire-leaving',
            'hire-auth',
            'hire-pay',
            'why'
          ], review: ['hire'] },
        { id: 'manager', kind: 'manager', more: [
          'why',
          'project',
          'questions'
        ], review: ['hire'] },
        { id: 'agency', name: 'A call with a staffing agency', short: 'Staffing agency', time: 'often a short call',
          what: 'A recruiter at an agency calls about a contract or contract-to-hire job. They want your rate and its tax type, your start date, interview times and your consent to submit you. Ask who the client is before you give a rate.',
          more: [
            'hire-agency',
            'hire-rtr',
            'recruiter',
            'hire-auth'
          ], less: ['hire-pay', 'hire-leaving'], review: ['hire'] },
        { id: 'offer', name: 'The offer call and the negotiation', short: 'Offer and negotiation', time: 'a few short calls over a few days',
          what: 'Usually a call first, then the written offer. Thank them, ask for it in writing, ask for time to decide, and ask once for one number with a reason.',
          more: ['hire-offer', 'hire-checks'], less: ['hire-pay'], review: ['hire'] },
        { id: 'checks', name: 'Background check, references and Form I-9', short: 'Checks and Form I-9', time: 'from a few days to a few weeks after you accept',
          what: 'Most offers depend on a background check, references and Form I-9. You give written permission for the check, choose your Form I-9 documents, and warn your references before they get a call.',
          more: ['hire-checks'], less: ['hire-auth'], review: ['hire'] },
        { id: 'after', name: 'After any round: thank-you notes and follow-up', short: 'After a round', time: 'a few minutes, the same day',
          what: 'A short thank-you note the same day, then one follow-up when the date they gave passes. Ask in every round when you will hear back.',
          more: [
            'questions'
          ], review: ['hire'] },
        { id: 'mandarin', name: 'A Mandarin check, or an interview at a Taiwanese or Chinese firm', short: 'Mandarin interview', time: 'often a few minutes inside another round',
          what: 'Most checks are informal: someone switches to Mandarin for a few minutes. Large Taiwanese firms list Mandarin as a plus, not as a requirement.',
          more: [
            'hire-mandarin',
            'recruiter'
          ], less: ['hire-auth'], review: ['hire'] }
      ] }
  ]
};
