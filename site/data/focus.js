// The focus of a plan: the specialties and the tools that the start page offers for a job. Each one is a single entry here, and no page
// or script knows any of them by name. To add one, add one entry, then run node check-data.js.
//
//   basics       for each job: the topics that every version of the job needs. No specialty and no tool can move them to the extra sets.
//   specialties  { id, name, jobs, up, own, find, source }
//   tools        the same, and group: tools of one group stand in for each other, such as AWS and Azure
//
//   jobs    the jobs that it fits, each with a number: for a specialty how many of the interview reports that we read name it, for a tool
//           how many of 100 postings of the job ask for it. The start page shows the tools with the highest number first, and says
//           "Few reports for this" for a specialty with topics of its own and fewer than FEW reports.
//   up      the topics that it brings forward, the most important one first. A single question works too: 'coding#java'.
//   own     the topics that the job needs only for it. They go to the extra sets when another specialty, or another tool of the same
//           group, is chosen and this one is not.
//   find    the words that find it in a job posting, as a pattern. Capital letters don't matter.
//   gaps    what a posting asks for and the site has little on. The page says so when the entry is chosen. Most entries have none.
//   source  where the topics come from
//
// The order of the parts and the rules are in site/plan.js (levels). The questions of a topic keep the order of the interview reports.
window.FOCUS = {
  FEW: 5,
  basics: {
    'aws-support': {
      topics: 'method patterns limit os boot process disk load linux-in linux-logs linux-inside linux-net scripts open ip tcp dns tls http lb vpc firewalls net-tools iam reply roleplay angry explain incident postmortem',
      source: 'Amazon jobs 10604682, 10604683, 10604685 and 10604686: the same lines on operating systems, networking and customers in each. research/63 part 2, 25, 26'
    }
  },
  specialties: [
    { id: 'deployment', name: 'Deployment', jobs: { 'aws-support': 5 },
      up: 'pipeline docker release terraform cfn ecs-eks k8s k8s-bad compute lambda-ship iam git network#tg linux#kernel linux#paging sec:psk-virt network#depnet devops#p-why',
      own: 'pipeline docker release terraform cfn ecs-eks k8s k8s-bad git',
      find: '\\bdeployment (?:support|profile|engineer)|\\bdevops\\b|ci/cd|continuous (?:integration|delivery|deployment)',
      source: 'Amazon job 10604686, AWS exam guide DOP-C02. research/63, 19, 23' },
    { id: 'developer', name: 'Developer', jobs: { 'aws-support': 2 },
      up: 'http api api-fault lambda apigw browser messages dynamo signin cognito hosting mobile lambda-ship websec cdn proxy-debug code-read code-puzzle sec:psk-langs coding#java coding#cpp',
      own: 'browser api-fault apigw messages dynamo signin cognito hosting code-read langs mobile proxy-debug',
      find: '\\bdeveloper (?:support|tools|and mobile)|\\bmobile (?:apps?|development|services)|application development|serverless',
      source: 'Amazon jobs 10604685 and 10629571. research/63, 27' },
    { id: 'networking', name: 'Networking', jobs: { 'aws-support': 5 },
      up: 'hybrid vpc firewalls lb net-tools dns-aws endpoints ip tls linux-net web#waf network#ga sec:sup-dep-asg',
      own: 'hybrid endpoints dns-aws',
      find: '\\bnetworking (?:support|profile|engineer)|\\bBGP\\b|\\bVPN\\b|direct connect',
      source: 'Amazon jobs 10604682 and 10634887, AWS exam guide ANS-C01. research/63, 25' },
    { id: 'linux', name: 'Linux', jobs: { 'aws-support': 2 },
      up: 'boot process disk load linux-in linux-inside linux-logs linux-net scripts sec:sup-dep-ssm linux#launch web#web-servers',
      own: '',
      find: '\\blinux (?:support|profile|engineer|administrat)',
      source: 'Amazon job 10625253. research/63, 26' },
    { id: 'databases', name: 'Databases', jobs: { 'aws-support': 3 },
      up: 'db-slow db-locks db-copies db-connect db-choose db-change db-server sql dynamo sec:sup-ch-dw sec:sup-an db#redis db#mongo dataeng#cdc',
      own: 'db-slow db-locks db-change db-server',
      find: '\\bdatabases? (?:support|profile|engineer|administrat)|\\bDBA\\b',
      source: 'Amazon jobs 10629574 and 10629585. research/63, 22' },
    { id: 'bigdata', name: 'Big Data', jobs: { 'aws-support': 7 },
      up: 'stream hadoop sec:sup-ch-dw sec:sup-an dataeng#lakehouse dataeng#answer dataeng#airflow sec:sup-ch-ml sec:sup-ml sec:chg-ml sec:sup-chd-k8s devops#image web#ddb-throttle',
      own: 'stream hadoop warehouse pipes',
      find: '\\bbig data\\b|\\bhadoop\\b|\\bEMR\\b',
      gaps: 'Glue, Athena, Trino',
      source: 'Amazon jobs 10604683 and 10634886, AWS exam guide DEA-C01. research/63' },
    { id: 'security', name: 'Security', jobs: { 'aws-support': 1 },
      up: 'iam signin cognito firewalls websec web#waf web#trail sec:sup-chd-auto sec:chg-iam design#signin design#security devops#rbac access-life vuln',
      own: 'access-life vuln',
      find: '\\bsecurity (?:support|profile|engineer)',
      gaps: 'GuardDuty, Security Hub, Macie, hardware security modules',
      source: 'Amazon job 10636315, AWS exam guide SCS-C03. research/63' },
    { id: 'ai', name: 'AI and machine learning', jobs: { 'aws-support': 0 },
      up: 'sec:sup-ch-ml sec:chg-ml aieng#b-choose sec:sup-ml aieng#r-explain aieng#a-define aieng#b-tokens aieng#b-embed aieng#b-sampling aieng#e-halluc aieng#d-model aieng#b-shots aieng#a-mcp aieng#b-fit aieng#b-measure design#aieval aieng#a-secure aieng#d-cost incident#ai-work sec:psk-aicode',
      own: 'ml-basics ml',
      find: '\\bmachine learning\\b|\\bAI/ML\\b|\\bsagemaker\\b|\\bbedrock\\b',
      source: 'A profile in the application for Amazon job 10624392. AWS exam guide AIF-C01, domains 1 to 3. research/02, 63' }
  ],
  tools: [
    { id: 'python', name: 'Python', group: 'language', jobs: { 'aws-support': 57 }, up: 'scripts python-deep', own: 'coding#pyquick coding#copies coding#decor coding#gen coding#pyclass',
      find: '\\bpython\\b', source: '13 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'bash', name: 'Bash', jobs: { 'aws-support': 39 }, up: 'scripts linux-in', own: '',
      find: '\\bbash\\b|\\bshell script', source: '9 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'java', name: 'Java', group: 'language', jobs: { 'aws-support': 35 }, up: 'coding#java coding#oop coding#threads coding#solid coding#spring coding#deadlock', own: 'coding#java coding#spring',
      find: '\\bjava\\b(?!\\s*script)', source: '8 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'javascript', name: 'JavaScript', group: 'language', jobs: { 'aws-support': 35 }, up: 'web#code-js web#web-cors web#web-render web#web-devtools', own: 'web#code-js',
      find: '\\bjavascript\\b|\\bnode\\.?js\\b', source: '8 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'aws', name: 'AWS', group: 'cloud', jobs: { 'aws-support': 30 }, up: 'aws-core iam vpc compute watch lambda', own: 'aws-core lambda lambda-ship apigw dynamo messages watch compute hosting cognito cdn endpoints dns-aws ecs-eks cfn',
      find: '\\bAWS\\b|amazon web services', source: '7 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'go', name: 'Go', group: 'language', jobs: { 'aws-support': 22 }, up: 'coding#gobasics coding#goroutines', own: 'coding#gobasics coding#goroutines',
      find: '\\bgolang\\b|(?:java|python|rust|ruby|php|scala|c\\+\\+)[,/ ]+(?:or |and )?go\\b|\\bgo[,/ ]+(?:or |and )?(?:java|python|rust|ruby|php|scala|c\\+\\+)', source: '5 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'azure', name: 'Azure', group: 'cloud', jobs: { 'aws-support': 17 }, up: 'azure', own: 'azure',
      find: '\\bazure\\b', source: '4 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'gcp', name: 'Google Cloud', group: 'cloud', jobs: { 'aws-support': 17 }, up: 'gcp', own: 'gcp',
      find: '\\bGCP\\b|google cloud', source: '4 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'postgres', name: 'PostgreSQL', jobs: { 'aws-support': 17 }, up: 'db-slow db#vacuum db-locks db-copies db-connect db#wal db#upgrade', own: '',
      find: '\\bpostgres(?:ql)?\\b', source: '4 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'mysql', name: 'MySQL', jobs: { 'aws-support': 17 }, up: 'db-slow db-locks db-copies db-connect', own: '',
      find: '\\bmysql\\b', source: '4 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'winserver', name: 'Windows Server', jobs: { 'aws-support': 13 }, up: 'sec:sup-ch-ec2 devops#windows devops#iis sec:ginf-patch sec:it-accounts', own: '',
      find: '\\bwindows server\\b|microsoft windows', gaps: 'activation, joining a domain, shared folders', source: '3 of the 23 different texts of Amazon\'s cloud support postings, December 2026. research/63' },
    { id: 'docker', name: 'Docker', jobs: { 'aws-support': 9 }, up: 'docker', own: '',
      find: '\\bdocker\\b', source: '2 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'kubernetes', name: 'Kubernetes', jobs: { 'aws-support': 9 }, up: 'k8s k8s-bad', own: '',
      find: '\\bkubernetes\\b|\\bk8s\\b|\\bEKS\\b', source: '2 of the 23 different texts of Amazon\'s cloud support postings, December 2026' },
    { id: 'terraform', name: 'Terraform', group: 'iac', jobs: { 'aws-support': 0 }, up: 'terraform', own: 'terraform',
      find: '\\bterraform\\b', source: 'No cloud support posting names it. AWS exam guide SOA-C03, domain 3, and reports in research/19' },
    { id: 'cloudformation', name: 'CloudFormation', group: 'iac', jobs: { 'aws-support': 0 }, up: 'cfn', own: 'cfn',
      find: '\\bcloudformation\\b', source: 'No cloud support posting names it. AWS exam guide DOP-C02, domain 1, and reports in research/19' }
  ]
};
