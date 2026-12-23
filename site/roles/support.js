// Role profile: Cloud support engineer (interviews and online assessment). Carried over from aws-support-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "support",
  "order": 1,
  "blurb": "Amazon Support Engineer II, AWS Support Engineering: technical interview and online assessment practice.",
  "name": "Cloud support engineer (interviews and online assessment)",
  "short": "Cloud support",
  "title": "AWS support practice",
  "lead": "Practice for the Support Engineer II role (AWS Support Engineering): the technical interviews first (Deployment, then what comes up in every area, then Web and mobile), then the online assessment. The questions and scenarios here are practice written from public documentation.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "Steps 1 to 14 are for the Deployment interview: about 10 hours 50 minutes. Each step's quiz has a More important only button when time is short. Steps 15 to 24 come up in every area: about 11 hours 25 minutes. Steps 25 to 28 are for Web and mobile: about 4 hours 50 minutes. The rest were for the online assessment: about 2 hours 55 minutes",
    "less": "About 6 hours 50 minutes, if you have time. The first three are for the technical interviews, the others for the online assessment"
  },
  "quizTitle": "Technical quiz",
  "quizLead": "Practice for technical interviews and the technical part of the online assessment. These are original questions written from AWS documentation, Apache documentation and other standard references. They are not Amazon's questions. Questions in the newer topics are tagged More important, Less important or Can skip.",
  "quizName": "Technical quiz",
  "scenarioName": "Work simulation",
  "modules": [
    "workstyles",
    "interview"
  ],
  "topics": [
    {
      "id": "deploy",
      "name": "Deployment basics and the three core questions",
      "tier": "more",
      "minutes": 155,
      "guide": "sup-dep",
      "guides": [
        "sup-dep-map",
        "sup-dep-core",
        "sup-dep-lp",
        "sup-dep-incident",
        "sup-dep-basics",
        "sup-dep-tools",
        "sup-dep-compare",
        "sup-chd-release",
        "sup-chd-config"
      ]
    },
    {
      "id": "iac",
      "name": "Terraform, CloudFormation and CDK",
      "tier": "more",
      "minutes": 70,
      "guide": "sup-dep-terraform",
      "guides": [
        "sup-dep-cfn",
        "sup-chd-terraform",
        "sup-chd-cfn",
        "sup-chd-cfn2"
      ]
    },
    {
      "id": "cicd",
      "name": "CodePipeline, CodeBuild, CodeDeploy and Beanstalk",
      "tier": "more",
      "minutes": 45,
      "guide": "sup-dep-pipeline",
      "guides": [
        "sup-dep-codedeploy",
        "sup-dep-beanstalk",
        "sup-chd-pipeline"
      ]
    },
    {
      "id": "containers",
      "name": "ECS, ECR and EKS",
      "tier": "more",
      "minutes": 45,
      "guide": "sup-dep-ecs",
      "guides": [
        "sup-dep-eks",
        "sup-chd-ecs",
        "sup-chd-eks"
      ]
    },
    {
      "id": "docker",
      "name": "Docker",
      "tier": "more",
      "minutes": 25,
      "guide": "dev-docker",
      "guides": [
        "sup-chd-docker"
      ]
    },
    {
      "id": "k8s",
      "name": "Kubernetes and Helm",
      "tier": "more",
      "minutes": 35,
      "guide": "dev-k8s",
      "guides": [
        "sup-chd-k8s"
      ]
    },
    {
      "id": "serverless",
      "name": "Lambda and API Gateway",
      "tier": "more",
      "minutes": 20,
      "guide": "sup-dep-lambda",
      "guides": [
        "sup-ch-lambda",
        "sup-ch-apigw",
        "sup-ch-messages",
        "sup-ch-dynamo"
      ]
    },
    {
      "id": "deployops",
      "name": "IAM, CloudTrail, Systems Manager, Auto Scaling and load balancers",
      "tier": "more",
      "minutes": 60,
      "guide": "sup-dep-iam",
      "guides": [
        "sup-dep-ssm",
        "sup-dep-asg",
        "sup-dep-elb",
        "sup-chd-auto"
      ]
    },
    {
      "id": "deploytrouble",
      "name": "Deployment troubleshooting practice",
      "tier": "more",
      "minutes": 165,
      "guide": "sup-dep-scenarios",
      "guides": [
        "sup-dep-patterns",
        "sup-dep-practice"
      ]
    },
    {
      "id": "support",
      "name": "Incidents, reviews and customer advice",
      "tier": "more",
      "minutes": 25,
      "guide": "sup-sup",
      "interview": "incident"
    },
    {
      "id": "netdeep",
      "name": "Networking in depth",
      "tier": "more",
      "minutes": 55,
      "guide": "sup-netfirst",
      "guides": [
        "sup-netdeep",
        "sup-ch-route",
        "sup-ch-hybrid",
        "sup-ch-aws-path"
      ]
    },
    {
      "id": "scripts",
      "name": "Log files and small scripts",
      "tier": "more",
      "minutes": 50,
      "guide": "sup-scripts"
    },
    {
      "id": "customers",
      "name": "Working with customers",
      "tier": "more",
      "minutes": 20,
      "interview": "support"
    },
    {
      "id": "osbasics",
      "name": "Operating system basics",
      "tier": "more",
      "minutes": 45,
      "guide": "sup-osbasics"
    },
    {
      "id": "itsupport",
      "name": "Windows, Active Directory and the IT service desk",
      "tier": "less",
      "minutes": 150,
      "guide": "it-accounts",
      "guides": [
        "it-hire",
        "it-pc",
        "it-m365",
        "it-tickets",
        "it-apps"
      ]
    },
    {
      "id": "databases",
      "name": "Databases",
      "tier": "more",
      "minutes": 90,
      "guide": "sup-db",
      "guides": [
        "sup-ch-db"
      ],
      "interview": "db"
    },
    {
      "id": "aitools",
      "name": "AI tools at work",
      "tier": "more",
      "minutes": 30,
      "guide": "sup-aitools"
    },
    {
      "id": "web",
      "name": "Web and mobile apps on AWS",
      "tier": "more",
      "minutes": 40,
      "guides": [
        "sup-ch-apifault",
        "sup-ch-iam-app",
        "sup-ch-code"
      ],
      "interview": "web"
    },
    {
      "id": "webbase",
      "name": "Web basics: HTTP, browsers, certificates and DNS",
      "tier": "more",
      "minutes": 135,
      "guide": "sup-web",
      "guides": [
        "sup-web-browser",
        "sup-web-path",
        "sup-web-cases",
        "sup-ch-web-basics"
      ]
    },
    {
      "id": "api",
      "name": "APIs, webhooks and sign-in",
      "tier": "more",
      "minutes": 80,
      "guide": "sup-api",
      "guides": [
        "sup-auth",
        "sup-ch-signin"
      ]
    },
    {
      "id": "spark",
      "name": "Spark",
      "tier": "more",
      "minutes": 60,
      "guide": "sup-spark",
      "guides": [
        "sup-ch-spark"
      ]
    },
    {
      "id": "hadoop",
      "name": "Hadoop, YARN, Hive and HBase",
      "tier": "more",
      "minutes": 30,
      "guide": "sup-hadoop",
      "guides": [
        "sup-ch-hadoop"
      ]
    },
    {
      "id": "networking",
      "name": "Networking",
      "tier": "more",
      "minutes": 35,
      "guide": "sup-net"
    },
    {
      "id": "linux",
      "name": "Linux",
      "tier": "more",
      "minutes": 45,
      "guide": "sup-linux",
      "guides": [
        "sup-ch-ec2"
      ]
    },
    {
      "id": "bigdata",
      "name": "Big data",
      "tier": "more",
      "minutes": 20,
      "guide": "sup-bd"
    },
    {
      "id": "websec",
      "name": "Attacks and protection",
      "tier": "less",
      "minutes": 35,
      "guide": "sup-websec",
      "guides": [
        "sup-labs"
      ]
    },
    {
      "id": "analytics",
      "name": "Analytics",
      "tier": "less",
      "minutes": 40,
      "guide": "sup-an",
      "guides": [
        "sup-ch-dw"
      ]
    },
    {
      "id": "aiml",
      "name": "AI and machine learning",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-ml",
      "guides": [
        "sup-ch-ml"
      ]
    },
    {
      "id": "aws-core",
      "name": "AWS core",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-core"
    },
    {
      "id": "pipetools",
      "name": "GitHub Actions, Jenkins and Git",
      "tier": "less",
      "minutes": 20,
      "guide": "dev-pipe"
    },
    {
      "id": "sre",
      "name": "Monitoring and SLOs",
      "tier": "less",
      "minutes": 20,
      "guide": "dev-sre"
    }
  ],
  "related": [
    "sql",
    "cloud",
    "streaming",
    "llm",
    "obs",
    "linuxnet",
    "ops",
    "python"
  ],
  "planTitle": "Priority list",
  "planIntro": "Steps 1 to 14 prepare the Deployment technical interview, most important first. Steps 15 to 24 prepare what comes up in every area: incidents, networking, Linux, logs, customers, questions about you, operating systems, databases and AI tools. Steps 25 to 28 prepare the Web and mobile interview. The steps after them were written for the online assessment. Work down the list: the order is by importance, not by day. For each topic, read or skim the guide, take its quiz, and tap any underlined word you do not remember. In the newer topics, every question, term and guide part is tagged More important, Less important or Can skip. Times assume about a minute per question.",
  "plan": [
    {
      "key": "dep-quick",
      "tier": "more",
      "minutes": 25,
      "name": "Deployment: the quick review, and what the interviews cover",
      "why": "Start here. The 15 ideas to know, what to check first for each symptom, and what Amazon confirms about the interviews. Then what the two job postings ask for, what candidates report, and where each part is on this site.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep"
        ],
        [
          "What the interviews cover",
          "guide.html#sup-dep-map"
        ]
      ],
      "topics": [
        "deploy"
      ]
    },
    {
      "key": "dep-core",
      "tier": "more",
      "minutes": 25,
      "name": "The three core questions",
      "why": "The three patterns you will meet again: partial failure, intermittent failure, and works here but fails there. Say each answer out loud.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-core"
        ],
        [
          "Pattern practice",
          "guide.html#sup-dep-patterns"
        ]
      ],
      "topics": [
        "deploy"
      ]
    },
    {
      "key": "dep-lp",
      "tier": "more",
      "minutes": 50,
      "name": "Leadership Principle stories, and a release that causes an incident",
      "why": "Any round can include principle questions, and Have Backbone; Disagree and Commit was your weakest. Fill in the bracketed details from memory, then tell each story out loud in about two minutes. Then the release side of an incident: the job posting asks you to lead incidents and talk about risk with senior people.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-lp"
        ],
        [
          "A release causes an incident",
          "guide.html#sup-dep-incident"
        ],
        [
          "Practice",
          "behavioral.html"
        ]
      ]
    },
    {
      "key": "dep-basics",
      "tier": "more",
      "minutes": 60,
      "name": "Deployment basics, tools and comparisons",
      "why": "CI/CD, deployment strategies, how Amazon deploys its own services, rollback safety, infrastructure as code, git revert and the container stop signal, Ansible, Chef and Puppet, and the pairs people confuse. Then the quiz.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-basics"
        ],
        [
          "Git, Docker and Ansible",
          "guide.html#sup-dep-tools"
        ],
        [
          "Comparisons",
          "guide.html#sup-dep-compare"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=deploy&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=deploy&brief=1"
        ]
      ],
      "topics": [
        "deploy"
      ]
    },
    {
      "key": "dep-iac",
      "tier": "more",
      "minutes": 70,
      "name": "Terraform, CloudFormation and CDK",
      "why": "Core question 1 is about Terraform. Know state, locks, import and drift, and how CloudFormation's rollback differs. Then CloudFormation signals and StackSets, two more ways a deployment stops halfway.",
      "links": [
        [
          "Terraform",
          "guide.html#sup-dep-terraform"
        ],
        [
          "CloudFormation",
          "guide.html#sup-dep-cfn"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=iac&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=iac&brief=1"
        ]
      ],
      "topics": [
        "iac"
      ]
    },
    {
      "key": "dep-cicd",
      "tier": "more",
      "minutes": 45,
      "name": "CodePipeline, CodeBuild, CodeDeploy and Beanstalk",
      "why": "How AWS's own pipeline tools fail, and where each one records the error.",
      "links": [
        [
          "Pipelines",
          "guide.html#sup-dep-pipeline"
        ],
        [
          "CodeDeploy",
          "guide.html#sup-dep-codedeploy"
        ],
        [
          "Beanstalk",
          "guide.html#sup-dep-beanstalk"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=cicd&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=cicd&brief=1"
        ]
      ],
      "topics": [
        "cicd"
      ]
    },
    {
      "key": "dep-containers",
      "tier": "more",
      "minutes": 45,
      "name": "ECS, ECR and EKS",
      "why": "Tasks that stop at start, image pulls, rollouts, pod roles, and EKS upgrades and node group updates. Your Kubernetes and registry work fits here.",
      "links": [
        [
          "ECS and ECR",
          "guide.html#sup-dep-ecs"
        ],
        [
          "EKS",
          "guide.html#sup-dep-eks"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=containers&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=containers&brief=1"
        ]
      ],
      "topics": [
        "containers"
      ]
    },
    {
      "key": "dep-docker",
      "tier": "more",
      "minutes": 60,
      "name": "Docker and Kubernetes",
      "why": "Amazon's posting for a Cloud Support Engineer in the Deployment area (Mexico City) lists work with container orchestration, and it names Docker and Jenkins. Learn what an exit code says, the four bad Pod states, and why a Service doesn't answer. Then run the live rounds in the interview guide out loud.",
      "links": [
        [
          "Docker",
          "guide.html#dev-docker"
        ],
        [
          "Kubernetes",
          "guide.html#dev-k8s"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=docker,k8s&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=docker,k8s&count=all&start=1"
        ],
        [
          "Interview guide",
          "interview.html?guide=devops"
        ],
        [
          "Live rounds",
          "interview.html?guide=devops#round-1"
        ]
      ],
      "topics": [
        "docker",
        "k8s"
      ]
    },
    {
      "key": "dep-serverless",
      "tier": "more",
      "minutes": 20,
      "name": "Lambda and API Gateway",
      "why": "Versions and aliases, intermittent failures, and the meaning of 403, 429, 502 and 504.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-lambda"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=serverless&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=serverless&brief=1"
        ]
      ],
      "topics": [
        "serverless"
      ]
    },
    {
      "key": "dep-ops",
      "tier": "more",
      "minutes": 60,
      "name": "IAM, CloudTrail, Systems Manager, Auto Scaling and load balancers",
      "why": "Permission failures in deployments, who changed what, secrets, groups that keep replacing instances, and what 502, 503 and 504 from a load balancer mean.",
      "links": [
        [
          "IAM and CloudTrail",
          "guide.html#sup-dep-iam"
        ],
        [
          "Systems Manager",
          "guide.html#sup-dep-ssm"
        ],
        [
          "Auto Scaling",
          "guide.html#sup-dep-asg"
        ],
        [
          "Load balancers",
          "guide.html#sup-dep-elb"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=deployops&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=deployops&brief=1"
        ]
      ],
      "topics": [
        "deployops"
      ]
    },
    {
      "key": "dep-scen",
      "tier": "more",
      "minutes": 75,
      "name": "Customer scenarios, out loud",
      "why": "For each one, say your checks in order before you open it. This is the core of a support interview.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-scenarios"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=deploytrouble&imp=more&count=all&start=1"
        ]
      ],
      "topics": [
        "deploytrouble"
      ]
    },
    {
      "key": "dep-patterns",
      "tier": "more",
      "minutes": 45,
      "name": "Pattern practice",
      "why": "32 questions in the three patterns, with spoken answers.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-patterns"
        ]
      ]
    },
    {
      "key": "dep-practice",
      "tier": "more",
      "minutes": 55,
      "name": "69 practice questions",
      "why": "Easy to hard. Answer out loud, then open the answer.",
      "links": [
        [
          "Guide",
          "guide.html#sup-dep-practice"
        ]
      ]
    },
    {
      "key": "dep-redo",
      "tier": "more",
      "minutes": 15,
      "name": "Redo your Deployment misses",
      "why": "Do this last, a few hours after your other quizzes. Answer from memory first.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=deploy,iac,cicd,containers,docker,k8s,serverless,deployops,deploytrouble&mode=missed&count=all&start=1"
        ]
      ],
      "topics": [
        "deploy",
        "iac",
        "cicd",
        "containers",
        "serverless",
        "deployops",
        "deploytrouble",
        "docker",
        "k8s"
      ],
      "missed": true
    },
    {
      "key": "incident",
      "tier": "more",
      "minutes": 60,
      "name": "Incidents and customer advice",
      "why": "Amazon's posting asks for leading a team through an incident, reviews afterwards, talks with senior people about risk, and recovery exercises. This fits every area you may be interviewed for. Read part 1, answer the 8 role plays out loud, then take the quiz.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=incident"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=support&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=support&brief=1"
        ],
        [
          "Severity table",
          "guide.html#sup-sup"
        ]
      ],
      "topics": [
        "support"
      ]
    },
    {
      "key": "netdeep",
      "tier": "more",
      "minutes": 85,
      "name": "Networking for the technical interview",
      "why": "Networking comes up in both interview areas, because most \"my app is down\" cases are network problems. Open Start here first: it lists what interviews ask most, and the answers to practice out loud first. Then take the quiz.",
      "links": [
        [
          "Start here",
          "guide.html#sup-netfirst"
        ],
        [
          "Interview guide",
          "interview.html?guide=network"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=netdeep&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=netdeep&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=netdeep&brief=1"
        ],
        [
          "Guide",
          "guide.html#sup-netdeep"
        ]
      ],
      "topics": [
        "netdeep"
      ]
    },
    {
      "key": "linux",
      "tier": "more",
      "minutes": 100,
      "name": "Linux for the technical interview",
      "why": "Linux is under both interview areas, because the customer's app runs on a Linux server or in a container. Open the interview guide first: read the quick review, and the table of what candidates report. Then say the fast round out loud and do the five simulations. The quiz comes last.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=linux"
        ],
        [
          "Fast round",
          "interview.html?guide=linux#drill"
        ],
        [
          "Simulations",
          "interview.html?guide=linux#sim-502"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=linux&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=linux&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=linux&brief=1"
        ],
        [
          "Guide",
          "guide.html#sup-linux"
        ]
      ],
      "topics": [
        "linux"
      ]
    },
    {
      "key": "scripts",
      "tier": "more",
      "minutes": 50,
      "name": "Read a log",
      "why": "More than half of the 47 employers counted for this page name logs in their support postings, and a log is where most cases are solved. Count errors, follow one request through several logs, and mind the time zone. Keep a terminal open.",
      "links": [
        [
          "Guide",
          "guide.html#sup-scripts"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=scripts&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=scripts&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=scripts&brief=1"
        ]
      ],
      "topics": [
        "scripts"
      ]
    },
    {
      "key": "script-ex",
      "tier": "more",
      "minutes": 60,
      "name": "Write the command: 16 exercises",
      "why": "Reports for the job title \"Support Engineer\" name log files and shell scripts. Some of them come from teams that run Amazon's own systems, and three people who applied as Cloud Support Engineer had no coding. Do the nine exercises in the shell first. The seven in Python are extra.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=script"
        ],
        [
          "Guide",
          "guide.html#sup-scripts"
        ]
      ],
      "types": [
        "script"
      ]
    },
    {
      "key": "customers",
      "tier": "more",
      "minutes": 90,
      "name": "The rounds, and working with customers",
      "why": "In 4 of 15 accounts from other employers, the interviewer played the customer, and Amazon's posting asks for customer-facing work. Read how the rounds run, take the quiz, and then write two of the replies with a timer.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=support"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=customers&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=customers&count=all&start=1"
        ],
        [
          "Decide",
          "scenarios.html?types=judge,rank&topic=customers"
        ],
        [
          "Write a reply",
          "scenarios.html?types=write&topic=customers"
        ],
        [
          "Terms",
          "terms.html?topic=customers&brief=1"
        ]
      ],
      "topics": [
        "customers"
      ],
      "types": [
        "judge",
        "rank",
        "write"
      ],
      "scenTopic": "customers"
    },
    {
      "key": "about-you",
      "tier": "more",
      "minutes": 75,
      "name": "You, your projects, and five live cases, out loud",
      "why": "14 of 15 accounts of support interviews have a part about the person, and 10 have questions about the person's own resume or projects. Answer the ten questions out loud, in your own words. Then do the simulations: say your next step, and only then open it. In one of them the log says nothing.",
      "links": [
        [
          "Ten questions about you",
          "interview.html?guide=support#p-why"
        ],
        [
          "Your resume, line by line",
          "interview.html?guide=support#t-y-resume"
        ],
        [
          "Five simulations",
          "interview.html?guide=support#g-live-cases"
        ],
        [
          "Explain it simply",
          "interview.html?guide=support#p-plain"
        ],
        [
          "How others prepared",
          "interview.html?guide=support#t-g-how"
        ]
      ]
    },
    {
      "key": "osbasics",
      "tier": "more",
      "minutes": 45,
      "name": "Operating system basics",
      "why": "Processes, memory, waiting and deadlocks: the ideas behind the Linux commands. Operating systems or Linux came up in 10 of 15 accounts from other employers, and in older accounts of AWS support as a whole round.",
      "links": [
        [
          "Guide",
          "guide.html#sup-osbasics"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=osbasics&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=osbasics&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=osbasics&brief=1"
        ]
      ],
      "topics": [
        "osbasics"
      ]
    },
    {
      "key": "itdesk",
      "tier": "less",
      "minutes": 150,
      "name": "County IT jobs: accounts, PCs, tickets and the panel",
      "why": "For IT Technician and IT Analyst jobs at counties: Active Directory came up in 8 sources and a panel with set questions in 7.",
      "links": [
        [
          "Guide",
          "guide.html#it-hire"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=itsupport&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=itsupport&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=itsupport&brief=1"
        ]
      ],
      "topics": [
        "itsupport"
      ]
    },
    {
      "key": "db",
      "tier": "more",
      "minutes": 90,
      "name": "Databases and SQL",
      "why": "More than half of the AWS interview reports found so far name databases, mostly the basics. Start with the quick review, the drill and the quiz: about 45 minutes. For a job that works with databases, add the six live cases, out loud, and the topics tagged More important.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=db"
        ],
        [
          "Drill: say it first",
          "interview.html?guide=db#drill"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=databases&imp=more&count=all&start=1"
        ],
        [
          "Exercises, with SQL",
          "scenarios.html?topic=databases"
        ],
        [
          "Terms",
          "terms.html?topic=databases&brief=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=databases&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-db"
        ]
      ],
      "topics": [
        "databases"
      ]
    },
    {
      "key": "aitools",
      "tier": "more",
      "minutes": 30,
      "name": "AI tools at work",
      "why": "Your posting lists \"building with AI and AI agents in daily engineering work\" as a basic qualification. No account says how they ask about it. Prepare one true story: what you built, how you checked it, and what you don't let it do.",
      "links": [
        [
          "Guide",
          "guide.html#sup-aitools"
        ],
        [
          "Quiz",
          "quiz.html?topics=aitools&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=aitools&brief=1"
        ],
        [
          "Prompts for your story",
          "behavioral.html"
        ]
      ],
      "topics": [
        "aitools"
      ]
    },
    {
      "key": "web",
      "tier": "more",
      "minutes": 75,
      "name": "Web and mobile apps on AWS",
      "why": "Amazon's posting for developer and mobile support asks for HTTP, troubleshooting API calls and serverless services. Read part 1 of the guide, then the three patterns and the scenarios with Only More important switched on. Each topic ends with what they ask next. Eight small programs each have one bug to find, and one topic lists what changed at AWS lately, because older material still has the old numbers. The quiz has outputs to read, such as logs and tokens.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=web"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=web&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=web&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=web&brief=1"
        ]
      ],
      "topics": [
        "web"
      ]
    },
    {
      "key": "webbase",
      "tier": "more",
      "minutes": 75,
      "name": "Web basics, part 1: requests and the browser",
      "why": "The basics under every web case: who answered, what the status code says, and why a page works for you and not for the customer. Status codes, headers, cookies, caching and CORS, with curl and the browser's own tools.",
      "links": [
        [
          "Requests",
          "guide.html#sup-web"
        ],
        [
          "The browser",
          "guide.html#sup-web-browser"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=webbase&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=webbase&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=webbase&brief=1"
        ]
      ],
      "topics": [
        "webbase"
      ]
    },
    {
      "key": "webpath",
      "tier": "more",
      "minutes": 60,
      "name": "Web basics, part 2: certificates, DNS and 30 cases",
      "why": "What can fail between the browser and the app. Then 30 short cases in the two patterns \"works here, fails there\" and \"only sometimes\". Say your first check out loud before you open each one.",
      "links": [
        [
          "On the way",
          "guide.html#sup-web-path"
        ],
        [
          "30 cases",
          "guide.html#sup-web-cases"
        ],
        [
          "Read and decide",
          "scenarios.html?types=mc&topic=webbase"
        ]
      ],
      "types": [
        "mc"
      ],
      "scenTopic": "webbase"
    },
    {
      "key": "api",
      "tier": "more",
      "minutes": 80,
      "name": "APIs, webhooks and sign-in",
      "why": "More than half of the 47 employers name APIs in their support postings. Pages, rate limits, retries and webhooks first. Then sign-in: 401 or 403, OAuth, OpenID Connect and SAML.",
      "links": [
        [
          "APIs",
          "guide.html#sup-api"
        ],
        [
          "Sign-in",
          "guide.html#sup-auth"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=api&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=api&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=api&brief=1"
        ]
      ],
      "topics": [
        "api"
      ]
    },
    {
      "key": "spark",
      "tier": "more",
      "minutes": 60,
      "name": "Spark: how a job runs and why it fails",
      "why": "Interview reports for the big data profile name Spark internals: driver and executors, shuffles, skew and memory. Read the guide first, because the parts build on each other. Then do the More important questions.",
      "links": [
        [
          "Guide",
          "guide.html#sup-spark"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=spark&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=spark&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=spark&brief=1"
        ]
      ],
      "topics": [
        "spark"
      ]
    },
    {
      "key": "hadoop",
      "tier": "more",
      "minutes": 30,
      "name": "Hadoop: HDFS, YARN, Hive and HBase",
      "why": "Amazon's Big Data posting asks for Hive and data lakes, and interview reports name HDFS, YARN and Hive. Know what each part does and how it fails.",
      "links": [
        [
          "Guide",
          "guide.html#sup-hadoop"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=hadoop&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=hadoop&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=hadoop&brief=1"
        ]
      ],
      "topics": [
        "hadoop"
      ]
    },
    {
      "key": "net",
      "tier": "more",
      "minutes": 35,
      "name": "Networking basics",
      "why": "Every AWS Cloud Support Engineer posting lists it first, and candidates report networking questions. If you know these well, take only the quiz.",
      "links": [
        [
          "Terms",
          "terms.html?topic=networking&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=networking&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-net"
        ],
        [
          "Interview guide",
          "interview.html?guide=network"
        ]
      ],
      "topics": [
        "networking"
      ]
    },
    {
      "key": "lp",
      "tier": "more",
      "minutes": 15,
      "name": "Leadership Principles",
      "why": "Amazon uses them in interviews and in the assessment. Read them once. Then prepare one real example for each, and practice saying it out loud. A principle that is easy to miss: Have Backbone; Disagree and Commit.",
      "links": [
        [
          "Read",
          "guide.html#sup-lp"
        ],
        [
          "Practice",
          "behavioral.html"
        ]
      ]
    },
    {
      "key": "bd",
      "tier": "more",
      "minutes": 20,
      "name": "Big data overview: EMR, Spark, HDFS and Hive",
      "why": "The short version of the Spark and Hadoop topics, plus how Amazon EMR runs them. Use it as a warm-up before those two, or as a check after them.",
      "links": [
        [
          "Terms",
          "terms.html?topic=bigdata&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=bigdata&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-bd"
        ]
      ],
      "topics": [
        "bigdata"
      ]
    },
    {
      "key": "redo",
      "tier": "more",
      "minutes": 15,
      "name": "Redo your misses",
      "why": "Do this last, a few hours or a day after your other quizzes. Answer from memory first.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=support,scripts,customers,osbasics,itsupport,aitools,web,webbase,api,websec,spark,netdeep,hadoop,networking,linux,bigdata,databases,analytics,aiml,aws-core&mode=missed&count=all&start=1"
        ]
      ],
      "topics": [
        "support",
        "scripts",
        "customers",
        "osbasics",
        "itsupport",
        "aitools",
        "web",
        "webbase",
        "api",
        "websec",
        "spark",
        "netdeep",
        "hadoop",
        "networking",
        "linux",
        "bigdata",
        "databases",
        "analytics",
        "aiml",
        "aws-core"
      ],
      "missed": true
    },
    {
      "key": "dep-pipes",
      "tier": "less",
      "minutes": 40,
      "name": "Pipelines and monitoring outside AWS",
      "why": "GitHub Actions, Jenkins and Git, and how a team sets a target and an alert. Do it if the posting or the recruiter names these tools.",
      "links": [
        [
          "Pipelines",
          "guide.html#dev-pipe"
        ],
        [
          "Monitoring",
          "guide.html#dev-sre"
        ],
        [
          "Quiz",
          "quiz.html?topics=pipetools,sre&count=all&start=1"
        ],
        [
          "Interview guide",
          "interview.html?guide=devops#t-pipe"
        ]
      ],
      "topics": [
        "pipetools",
        "sre"
      ]
    },
    {
      "key": "labs",
      "tier": "less",
      "minutes": 120,
      "name": "Practice on your own computer",
      "why": "Four exercises with real output, about 30 minutes each: ten tasks in a set of logs, a web server that misbehaves on purpose, bad certificates, and a small app that you present and defend in five minutes.",
      "links": [
        [
          "Guide",
          "guide.html#sup-labs"
        ],
        [
          "Present a design",
          "scenarios.html?types=design"
        ]
      ],
      "types": [
        "design"
      ]
    },
    {
      "key": "websec",
      "tier": "less",
      "minutes": 35,
      "name": "Attacks and protection",
      "why": "Rarely a question of its own, and often the next question: how do you tell an attack from a busy day, what stops it, and what do you do when a key has leaked?",
      "links": [
        [
          "Guide",
          "guide.html#sup-websec"
        ],
        [
          "Quiz",
          "quiz.html?topics=websec&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=websec&brief=1"
        ]
      ],
      "topics": [
        "websec"
      ]
    },
    {
      "key": "sim",
      "tier": "less",
      "minutes": 65,
      "name": "Work simulation",
      "why": "Written for the online assessment. The diagnosis items are also good practice for \"a customer says...\" questions in an interview.",
      "links": [
        [
          "Read",
          "guide.html#sup-sup"
        ],
        [
          "Practice",
          "scenarios.html?types=judge,mc,rank"
        ]
      ],
      "types": [
        "judge",
        "mc",
        "rank"
      ]
    },
    {
      "key": "an",
      "tier": "less",
      "minutes": 40,
      "name": "Analytics",
      "why": "One of your three profiles. Amazon publishes no topic list for it, so the topics here are a best guess.",
      "links": [
        [
          "Terms",
          "terms.html?topic=analytics&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=analytics&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-an"
        ]
      ],
      "topics": [
        "analytics"
      ]
    },
    {
      "key": "ml",
      "tier": "less",
      "minutes": 30,
      "name": "AI and machine learning",
      "why": "One of your three profiles. Its topics here are also a best guess.",
      "links": [
        [
          "Terms",
          "terms.html?topic=aiml&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=aiml&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-ml"
        ]
      ],
      "topics": [
        "aiml"
      ]
    },
    {
      "key": "core",
      "tier": "less",
      "minutes": 30,
      "name": "AWS core",
      "why": "VPC, IAM, S3, EC2, and load balancers. Useful background, but the test reports found name networking and Linux, not these.",
      "links": [
        [
          "Terms",
          "terms.html?topic=aws-core&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=aws-core&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-core"
        ]
      ],
      "topics": [
        "aws-core"
      ]
    },
    {
      "key": "write",
      "tier": "less",
      "minutes": 40,
      "name": "Written customer replies",
      "why": "A written part of the assessment, and useful for explaining a technical answer to a customer in plain words.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=write"
        ]
      ],
      "types": [
        "write"
      ]
    },
    {
      "key": "ws",
      "tier": "less",
      "minutes": 10,
      "name": "Work styles drill",
      "why": "Only for the online assessment, to see the format. Amazon asks you to answer as yourself, so there is nothing to memorize.",
      "links": [
        [
          "Practice",
          "workstyles.html"
        ]
      ],
      "workstyles": true
    }
  ],
  "skip": [
    "<b>Videos and reading</b> in the study guide. Open one only when a quiz answer surprises you.",
    "<b>Official AWS practice sets.</b> Certification questions that need a sign-up. No source links them to this test.",
    "<b>Items tagged Can skip</b> in Spark, Hadoop and networking in depth. They are there so that you know what you can leave out. The Deployment topics have none: if time runs short there, leave the items tagged Less important.",
    "<b>The background</b> at the bottom of this page: why the list is in this order, and where the facts come from."
  ],
  "checklistTitle": "Online assessment checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reply to the recruiter's 6 questions first, if not done.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Use a laptop on a stable connection, with a quiet 90 minutes free.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Close chat tools and AI tools. The work must be yours alone.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Choose the profiles decided in advance: AI &amp; Machine Learning, Analytics, Big Data.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Technical questions: remove the options that are clearly wrong, answer, and move on.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Work simulation: prefer the response that owns the problem, asks for the missing fact, and gives a next step and a time.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Work styles: answer as you really work, at a steady pace, without changing answers to look perfect.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Pause only between modules, if you need a break.</span></label>\n  </div>",
  "background": "<p class=\"muted\">Why the list is in this order, and where the facts come from.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What the online assessment contains</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Module</th><th>Length</th><th>What is known</th><th>Source</th></tr>\n      <tr><td>Work Simulation</td><td>About 20 minutes</td><td>Tasks tied to the job: answer a customer question, choose how to resolve an issue, read a chart, find information in several sources</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n      <tr><td>Work Styles Survey</td><td>About 10 minutes</td><td>Built on the Leadership Principles. Pick which of two statements describes you, or rate how well a statement fits</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n      <tr><td>Technical Competency Test</td><td>35 to 45 minutes</td><td>You choose up to 3 role profiles. Candidates report multiple choice questions, with networking and Linux in every profile</td><td><span class=\"tag src-amazon\">Amazon</span> <span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td>Feedback survey</td><td>Optional</td><td>Not scored</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n    </table></div>\n    <ul>\n      <li>The assessment is untimed and takes 60 to 75 minutes. You may pause and resume.</li>\n      <li>Amazon's rule: \"All assessments must be completed solely by the applicant.\" Use no other person and no AI tool during the real assessment.</li>\n      <li>Amazon publishes no question count, scoring method, or pass mark. Candidates report that a fail ends the process.</li>\n      <li>Planned profiles: <b>AI &amp; Machine Learning, Analytics, Big Data</b>. Big Data replaced Databases on 2026-12-15: your resume shows Spark work at two jobs and no database administration. Do not choose \"Support Requiring Government Security Clearance\".</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">Why this order</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Rule</th><th>Evidence</th><th>In the list</th></tr>\n      <tr><td><b>Depth on Spark, networking and Hadoop first.</b></td><td>Interview reports name Spark internals, HDFS, YARN and Hive, and every posting asks for networking. Technical interviews go deeper than single facts, and the older topics here cover these areas only briefly. The order is a judgment</td><td>Spark, Hadoop, and Networking for the technical interview</td></tr>\n      <tr><td><b>Networking and Linux before the other profiles.</b></td><td>Every current AWS Cloud Support Engineer posting lists operating system troubleshooting and networking (HTTP, TCP/IP, DNS, routing) first. Candidates describe the technical test as \"networking and bash scripts\" (Blind, 2021). No source describes the questions for each profile</td><td>Networking and Linux for the technical interview, Networking basics</td></tr>\n      <tr><td><b>Then the Leadership Principles and the simulation.</b></td><td>Amazon builds the work styles survey on the principles, and says the work simulation may ask you to decide by them. Amazon also says no advance preparation is required, so the list gives them one read and one practice round</td><td>Leadership Principles, Work simulation</td></tr>\n      <tr><td><b>Big data before Analytics and AI and ML.</b></td><td>Amazon's Big Data posting asks for Spark, Hive, and data lakes, and interview reports name Spark internals, HDFS, and YARN. The Analytics and AI and ML topics in these pages are a best guess, and your work covers many of their concepts. Databases left your profiles on 2026-12-15, so it moved to the Less important group</td><td>Big data overview, then Analytics, and AI and machine learning</td></tr>\n      <tr><td><b>Test yourself. Do not reread.</b></td><td>A meta-analysis of 118 articles found that practice testing beats rereading by about half a standard deviation (g = 0.51). <a href=\"https://pubmed.ncbi.nlm.nih.gov/25150680/\" target=\"_blank\" rel=\"noopener\">Rowland 2014</a> and Adesope, Trevisan, and Sundararajan 2017 (Review of Educational Research 87(3), DOI 10.3102/0034654316689306)</td><td>Each topic ends in its quiz</td></tr>\n      <tr><td><b>Recall first, then look at the options.</b></td><td>Studies disagree on whether recall practice or multiple-choice practice helps more. Answering from memory and then checking the options is safe under both views. <a href=\"https://pubmed.ncbi.nlm.nih.gov/24059563/\" target=\"_blank\" rel=\"noopener\">Smith and Karpicke 2014</a></td><td>The \"Recall first\" option in the quiz, on by default</td></tr>\n      <tr><td><b>Redo your misses after a gap.</b></td><td>For a test about a week away, the best review gap tested was 1 day, and the gain for multiple-choice recognition is small. A gap of a few hours before a test the next day is an extrapolation, not a tested result. <a href=\"https://pubmed.ncbi.nlm.nih.gov/19076480/\" target=\"_blank\" rel=\"noopener\">Cepeda et al. 2008</a></td><td>Redo your misses</td></tr>\n      <tr><td><b>Practice the day before, not only right before.</b></td><td>Practice tests taken 1 to 6 days before the final test showed a larger effect than those taken less than 1 day before (g = 0.82 against 0.56, a comparison across studies). Adesope et al. 2017</td><td>Quizzes first. Before the test, only your misses</td></tr>\n      <tr><td><b>Spend most of the time on the technical test.</b></td><td>It is the only module with knowledge you can study. Amazon says the other modules need no advance preparation. The share is a judgment, not a measured result</td><td>Most of the list's time</td></tr>\n    </table></div>\n    <p><b>What Amazon says:</b> \"For all other roles, no advance preparation is required to complete the assessment(s). Just be yourself and do your best.\" Amazon publishes no topic list for support engineering roles and no retake rule on its assessments page or its assessment FAQ. <a href=\"https://atoz.amazon/en-us/jobs/hiring-process/assessments\" target=\"_blank\" rel=\"noopener\">Assessments page</a>, <a href=\"https://atoz.amazon/en-us/faq/assessment\" target=\"_blank\" rel=\"noopener\">assessment FAQ</a></p>\n    <p class=\"muted small\">Not verified by the research: studies on how situational judgment tests and work style surveys are scored, and whether coaching changes scores. The advice for those two modules rests on Amazon's own pages and on inference.</p>\n  </div>\n\n  <div class=\"card\" id=\"practice\">\n    <h3 style=\"margin-top:0\">Official free practice material</h3>\n    <p>Each set has 20 questions written by AWS, with feedback and recommended reading on every question. They copy the style of AWS certification exams. No source says they match the hiring test. They need a free AWS Builder ID.</p>\n    <ul>\n      <li><a href=\"https://skillbuilder.aws/learn/2JS5H1Z9KP/official-practice-question-set-aws-certified-data-engineer--associate-deac01--english/VX268Y5VBA\" target=\"_blank\" rel=\"noopener\">Data Engineer Associate practice question set</a> (analytics and databases)</li>\n      <li><a href=\"https://skillbuilder.aws/learn/FCCHUGZKPJ/official-practice-question-set-aws-certified-machine-learning--associate-mlac02--english/6HKC8HDE5C\" target=\"_blank\" rel=\"noopener\">Machine Learning Engineer Associate practice question set</a></li>\n      <li><a href=\"https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX\" target=\"_blank\" rel=\"noopener\">AI Practitioner practice question set</a></li>\n      <li><a href=\"https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG\" target=\"_blank\" rel=\"noopener\">CloudOps Engineer Associate practice question set</a> (operations and troubleshooting)</li>\n      <li><a href=\"https://atoz.amazon/en-us/jobs/hiring-process/assessments\" target=\"_blank\" rel=\"noopener\">Amazon's page about its assessments</a></li>\n      <li><a href=\"https://www.aboutamazon.com/about-us/leadership-principles\" target=\"_blank\" rel=\"noopener\">Amazon's Leadership Principles</a></li>\n    </ul>\n    <h3>Topic maps from AWS</h3>\n    <p>Amazon publishes no syllabus for this test. These AWS certification exam guides are the closest first-party topic lists. No AWS page links them to the hiring test.</p>\n    <ul>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html\" target=\"_blank\" rel=\"noopener\">Data Engineer Associate (DEA-C01) exam guide</a> for Analytics. Its troubleshooting skills are in <a href=\"https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain3.html\" target=\"_blank\" rel=\"noopener\">Domain 3, Data Operations and Support</a>.</li>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html\" target=\"_blank\" rel=\"noopener\">Machine Learning Engineer Associate (MLA-C02) exam guide</a> for AI and Machine Learning. It covers SageMaker AI and Bedrock, including RAG, knowledge bases, guardrails, and agents.</li>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html\" target=\"_blank\" rel=\"noopener\">CloudOps Engineer Associate (SOA-C03) exam guide</a> for operations and database operations. AWS lists Cloud Support Engineer as a candidate role for it.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How to get feedback</h3>\n    <ul>\n      <li><b>In the page.</b> Every quiz answer shows why, a diagram when one fits, and links to the study guide section and the source. Every simulation choice shows a reason. The work styles drill shows a consistency report.</li>\n      <li><b>From Claude.</b> Each page has a \"Copy for Claude\" button. It copies your results, or your written reply with the criteria. Paste it into a Claude session and ask for feedback, more questions on your weak topics, or an explanation of any answer.</li>\n      <li><b>Progress</b> is saved in this browser only, so each device keeps its own. Nothing is sent anywhere.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written for one candidate on 2026-12-15. It is not affiliated with Amazon or AWS and contains no Amazon assessment content. The technical facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Work simulation practice",
  "scenarioLead": "Original scenarios for a cloud support role. These are not Amazon's questions. Amazon says its work simulation uses tasks such as answering a customer question, choosing how to resolve an issue, reading a chart, and finding information from several sources. The commands, scripts and designs to present are for the technical interviews.",
  "scenarioTypes": {
    "judge": "Most and least effective response",
    "mc": "Diagnosis, charts, and sources",
    "rank": "Put in order",
    "write": "Written reply",
    "script": "Write a command or a small script",
    "design": "Present and defend a design",
    "sql": "Write the SQL"
  },
  "scenarioTiers": {
    "judge": "less",
    "mc": "more",
    "rank": "less",
    "write": "less",
    "script": "more",
    "design": "less",
    "sql": "more"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioHow": "<p>Each choice shows a reason after you submit. The reasons follow five working rules. Rule 2 and the no-blame part of rule 4 come from the AWS Well-Architected guidance on incidents. The others are common support practice and my reading of the Leadership Principles (Customer Obsession, Ownership, Earn Trust, Dive Deep):</p>\n<ol>\n<li>Own the case. Say who is working on it and when the next update comes.</li>\n<li>Restore service first. Analyze causes after recovery.</li>\n<li>Ask scoped questions: when it started, what changed, which resources, what share of users.</li>\n<li>State facts with evidence. Do not guess, blame, or promise what you cannot control.</li>\n<li>Protect the customer's security. Never use or ask for passwords or secret keys.</li>\n</ol>\n<p class=\"muted small\">Amazon does not publish how it scores the real simulation. It says the simulation may ask you to make decisions based on the Leadership Principles and to show problem-solving, prioritization, and interpersonal abilities. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "hideTierTags": false,
  "old": {
    "dir": "aws-support-prep",
    "key": "awsSupportPrep.v1",
    "prefix": "sup"
  }
});
