// Role profile: DevOps, platform and SRE engineer. Added on 2026-12-22 with the containers and pipelines guide.
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "devops",
  "order": 1.5,
  "blurb": "DevOps, platform and site reliability roles: containers, Kubernetes, pipelines, Terraform, monitoring, and live rounds where you repair something.",
  "name": "DevOps, platform and SRE engineer",
  "short": "DevOps",
  "testWord": "interview",
  "title": "DevOps, platform and SRE interview practice",
  "lead": "Practice for DevOps, platform and site reliability interviews: Docker, Kubernetes, delivery pipelines, Terraform, monitoring, and the rounds where you repair something while somebody watches. All questions and scenarios are original and written from public documentation. None are an employer's.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 14 hours 35 minutes, in order of importance",
    "less": "About 3 hours, if you have time"
  },
  "quizTitle": "Technical quiz",
  "quizLead": "Multiple-choice practice for technical screens. Every question is original and written from the source linked beside its answer. None is an employer's question.",
  "topics": [
    {
      "id": "k8s",
      "name": "Kubernetes and Helm",
      "tier": "more",
      "minutes": 60,
      "guide": "sup-dep-eks"
    },
    {
      "id": "docker",
      "name": "Docker",
      "tier": "more",
      "minutes": 35,
      "interview": "devops"
    },
    {
      "id": "pipetools",
      "name": "GitHub Actions, Jenkins and Git",
      "tier": "more",
      "minutes": 40,
      "interview": "devops"
    },
    {
      "id": "iac",
      "name": "Terraform and CloudFormation",
      "tier": "more",
      "minutes": 45,
      "guide": "sup-dep-terraform",
      "guides": [
        "sup-dep-cfn"
      ]
    },
    {
      "id": "sre",
      "name": "Monitoring and SLOs",
      "tier": "more",
      "minutes": 40,
      "interview": "devops"
    },
    {
      "id": "linux",
      "name": "Linux",
      "tier": "more",
      "minutes": 60,
      "interview": "linux"
    },
    {
      "id": "networking",
      "name": "Networking",
      "tier": "more",
      "minutes": 35,
      "interview": "network"
    },
    {
      "id": "scripts",
      "name": "Log files and small scripts",
      "tier": "more",
      "minutes": 50,
      "guide": "sup-scripts"
    },
    {
      "id": "livecoding",
      "name": "Coding with somebody watching",
      "tier": "more",
      "minutes": 40,
      "interview": "se"
    },
    {
      "id": "support",
      "name": "Outages, backups and recovery",
      "tier": "more",
      "minutes": 14,
      "interview": "incident"
    },
    {
      "id": "deploy",
      "name": "Releases and rollbacks",
      "tier": "more",
      "minutes": 30,
      "guide": "sup-dep-basics"
    },
    {
      "id": "containers",
      "name": "ECS, ECR and EKS",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-dep-eks",
      "guides": [
        "sup-dep-ecs",
        "sup-dep-pipeline"
      ]
    },
    {
      "id": "databases",
      "name": "Databases",
      "tier": "less",
      "minutes": 35,
      "interview": "db"
    },
    {
      "id": "osbasics",
      "name": "Operating system basics",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-osbasics"
    },
    {
      "id": "python",
      "name": "Python: what does it print?",
      "tier": "less",
      "minutes": 12,
      "interview": "devops"
    }
  ],
  "related": [
    "netdeep",
    "deployops",
    "deploytrouble",
    "cicd",
    "serverless",
    "obs",
    "devsecops",
    "linuxnet",
    "api",
    "web",
    "cloud",
    "aitools",
    "ops",
    "aws-core"
  ],
  "modules": [
    "interview"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list. The order is by importance, not by day. In each topic, skim the study guide, take its quiz, and tap any underlined word that you don't remember. Every item is tagged More important or Less important, and most quizzes have a button for the More important ones. Times assume about a minute per question.",
  "plan": [
    {
      "key": "quick",
      "tier": "more",
      "minutes": 25,
      "name": "The quick review, and what real interviews were like",
      "why": "Twenty ideas, a table from symptom to first check, and what candidates and interviewers report from Amazon, Datadog, GitLab, Capital One and others. Read it first, and again on the morning of the interview.",
      "links": [
        [
          "Quick review",
          "interview.html?guide=devops"
        ],
        [
          "Real reports",
          "interview.html?guide=devops#t-rounds"
        ]
      ]
    },
    {
      "key": "k8s",
      "tier": "more",
      "minutes": 60,
      "name": "Kubernetes and Helm",
      "why": "66% of 721 DevOps and platform postings from December 2026 name Kubernetes. Learn the four bad Pod states, and why a Service doesn't answer.",
      "links": [
        [
          "Study guide",
          "guide.html#sup-dep-eks"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=k8s&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=k8s&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=k8s&brief=1"
        ],
        [
          "Model answers",
          "interview.html?guide=devops#t-pods"
        ]
      ],
      "topics": [
        "k8s"
      ]
    },
    {
      "key": "docker",
      "tier": "more",
      "minutes": 35,
      "name": "Docker",
      "why": "55% of the postings name containers. Images and layers, exit codes, networks and volumes.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=devops#t-dexit"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=docker&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=docker&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=docker&brief=1"
        ],
        [
          "Model answers",
          "interview.html?guide=devops#t-image"
        ]
      ],
      "topics": [
        "docker"
      ]
    },
    {
      "key": "pipe",
      "tier": "more",
      "minutes": 40,
      "name": "Pipelines: GitHub Actions, Jenkins and Git",
      "why": "63% name CI/CD, and it came up in half of the 134 recorded DevOps interviews that one vendor counted. Know one pipeline well enough to explain every line.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=devops#t-failed"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=pipetools&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=pipetools&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=pipetools&brief=1"
        ],
        [
          "Model answers",
          "interview.html?guide=devops#t-pipe"
        ]
      ],
      "topics": [
        "pipetools"
      ]
    },
    {
      "key": "iac",
      "tier": "more",
      "minutes": 45,
      "name": "Terraform and CloudFormation",
      "why": "68% name a tool for infrastructure as code, and 58% name Terraform. Read a plan, know what the state is for, and know what happens when an apply stops halfway.",
      "links": [
        [
          "Study guide: Terraform",
          "guide.html#sup-dep-terraform"
        ],
        [
          "CloudFormation",
          "guide.html#sup-dep-cfn"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=iac&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=iac&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=iac&brief=1"
        ],
        [
          "Model answers",
          "interview.html?guide=devops#t-state"
        ]
      ],
      "topics": [
        "iac"
      ]
    },
    {
      "key": "sre",
      "tier": "more",
      "minutes": 40,
      "name": "Monitoring, SLOs and alerts",
      "why": "76% name monitoring, more than any other topic. Say what you would measure and why, and don't only list tools. For site reliability roles, define a target with numbers.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=devops#t-alert"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=sre&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=sre&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=sre&brief=1"
        ],
        [
          "Model answers",
          "interview.html?guide=devops#t-signals"
        ]
      ],
      "topics": [
        "sre"
      ]
    },
    {
      "key": "live",
      "tier": "more",
      "minutes": 75,
      "name": "Live rounds, out loud",
      "why": "Candidates at GitLab, Datadog and Cisco ThousandEyes describe a broken system that they had to repair while somebody watched. Run the six live rounds in the guide: say your next check before you open it. Then find the fault in the six short cases.",
      "links": [
        [
          "Live rounds",
          "interview.html?guide=devops#round-1"
        ],
        [
          "Find the fault",
          "scenarios.html?types=debug"
        ],
        [
          "Say the command",
          "interview.html?guide=devops#drill"
        ]
      ],
      "types": [
        "debug"
      ]
    },
    {
      "key": "coding",
      "tier": "more",
      "minutes": 90,
      "name": "The coding round: small scripts",
      "why": "All 12 accounts by experienced candidates had some coding. 4 of them describe a practical script: read a log or a CSV file, or build a small tool. 3 more only say \"scripting\". Do the exercises in the shell first, then the ones in Python, and then the four scripts in the guide.",
      "links": [
        [
          "How it works",
          "interview.html?guide=coding#t-cue"
        ],
        [
          "Study guide",
          "guide.html#sup-scripts"
        ],
        [
          "Exercises",
          "scenarios.html?types=script&topic=scripts"
        ],
        [
          "Four more scripts",
          "interview.html?guide=devops#sc-gap"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=scripts&imp=more&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=scripts&brief=1"
        ]
      ],
      "topics": [
        "scripts"
      ],
      "types": [
        "script"
      ],
      "scenTopic": "scripts"
    },
    {
      "key": "puzzle",
      "tier": "more",
      "minutes": 120,
      "name": "The coding round: puzzles",
      "why": "7 of the 12 accounts had an algorithm puzzle, mostly easy or medium. 9 of the 12 are about Apple, Meta, Google or Bloomberg, so ask the recruiter first. Do this step if they say \"algorithms\", or if they can't tell you. Learn the eight patterns. Then do five of the small programs, 20 minutes each: the payment, the spare parts, the photo studio, the ferry, and what stops when this system stops.",
      "links": [
        [
          "Eight patterns",
          "interview.html?guide=coding#t-cue"
        ],
        [
          "Small programs",
          "scenarios.html?types=script&topic=livecoding"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=livecoding&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=livecoding&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=livecoding&brief=1"
        ]
      ],
      "topics": [
        "livecoding"
      ],
      "types": [
        "script"
      ],
      "scenTopic": "livecoding"
    },
    {
      "key": "write",
      "tier": "more",
      "minutes": 45,
      "name": "Write small files from memory",
      "why": "Candidates at Glean and at Point72 had to write Terraform during the interview. Write a Dockerfile, a Deployment, a workflow and a Terraform file with nothing open. Then compare.",
      "links": [
        [
          "Four files to write",
          "interview.html?guide=devops#wr-docker"
        ],
        [
          "Files to review",
          "interview.html?guide=devops#rv-docker"
        ]
      ]
    },
    {
      "key": "linux",
      "tier": "more",
      "minutes": 60,
      "name": "Linux",
      "why": "8 of 12 accounts and 40% of the postings name Linux, and several of the reported live rounds happen on a Linux machine. Read processes, disk, memory and logs from the command line.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=linux#t-boot"
        ],
        [
          "Quiz: More important only",
          "quiz.html?topics=linux&imp=more&count=all&start=1"
        ],
        [
          "Whole quiz",
          "quiz.html?topics=linux&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=linux&brief=1"
        ],
        [
          "Interview guide",
          "interview.html?guide=linux"
        ]
      ],
      "topics": [
        "linux"
      ]
    },
    {
      "key": "net",
      "tier": "more",
      "minutes": 35,
      "name": "Networking",
      "why": "53% name networking. The path of a request, DNS, refused or timed out, certificates, and what the 4xx and 5xx codes tell you.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=network#t-open"
        ],
        [
          "Quiz",
          "quiz.html?topics=networking&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=networking&brief=1"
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
      "key": "rel",
      "tier": "more",
      "minutes": 30,
      "name": "Releases and rollbacks",
      "why": "Rolling, blue/green or canary, and what a rollback doesn't bring back. It comes up as \"walk me through how you release\".",
      "links": [
        [
          "Study guide",
          "guide.html#sup-dep-basics"
        ],
        [
          "Tools",
          "interview.html?guide=devops#t-image"
        ],
        [
          "Quiz",
          "quiz.html?topics=deploy&count=all&start=1"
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
      "key": "design",
      "tier": "more",
      "minutes": 115,
      "name": "The design round",
      "why": "7 of the 12 accounts had one. Read how to go about it, then do the four long tasks, 20 minutes each, out loud, and score yourself with the list. One candidate at Capital One found the case round the hardest, because there was nothing specific to prepare.",
      "links": [
        [
          "How it works",
          "interview.html?guide=devops#t-design"
        ],
        [
          "A web app that stays up",
          "interview.html?guide=design#t-app"
        ],
        [
          "Design tasks",
          "scenarios.html?types=design"
        ],
        [
          "Quiz: outages, backups and recovery",
          "quiz.html?topics=support&count=all&start=1"
        ],
        [
          "Why that way?",
          "interview.html?guide=devops#p-why"
        ],
        [
          "Order and judge",
          "scenarios.html?types=rank,judge"
        ]
      ],
      "topics": [
        "support"
      ],
      "types": [
        "design",
        "rank",
        "judge"
      ]
    },
    {
      "key": "beh",
      "tier": "more",
      "minutes": 45,
      "name": "Stories from your own work",
      "why": "An outage, a change you made through code, a disagreement, a mistake, and something you automated. One candidate at AWS and one at Bloomberg say that this part cost them the offer, and not the technology.",
      "links": [
        [
          "Practice",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "redo",
      "tier": "more",
      "minutes": 15,
      "name": "Redo your misses",
      "why": "Answer the questions that you got wrong once more.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=docker,k8s,pipetools,iac,sre,linux,networking,scripts,livecoding,deploy,support&mode=missed&count=all&start=1"
        ]
      ]
    },
    {
      "key": "rounds",
      "tier": "less",
      "minutes": 30,
      "name": "You, your resume, and the usual rounds",
      "why": "Why this job, your resume line by line, how other people prepared, and why some weren't hired. Written for support interviews, but most of it is the same here.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=support"
        ]
      ]
    },
    {
      "key": "inc",
      "tier": "less",
      "minutes": 45,
      "name": "Incidents and customer advice",
      "why": "55% of the postings name on-call work or incidents. The guide covers leading an incident, updates for customers, and the review afterwards.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=incident"
        ]
      ]
    },
    {
      "key": "aws",
      "tier": "less",
      "minutes": 30,
      "name": "Containers on AWS: ECS, ECR and EKS",
      "why": "64% of the postings name AWS. Do this step for a company that runs on it.",
      "links": [
        [
          "Study guide: EKS",
          "guide.html#sup-dep-eks"
        ],
        [
          "ECS",
          "guide.html#sup-dep-ecs"
        ],
        [
          "CodePipeline and CodeBuild",
          "guide.html#sup-dep-pipeline"
        ],
        [
          "Quiz",
          "quiz.html?topics=containers&count=all&start=1"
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
      "key": "db",
      "tier": "less",
      "minutes": 35,
      "name": "Databases: connections, slow queries and backups",
      "why": "Databases came up in 5 of the 19 accounts, mostly for people early in their career, and 22% of the postings name SQL. Know what happens when the connections run out, how you find a slow query, and how you get data back.",
      "links": [
        [
          "Study guide",
          "interview.html?guide=db#t-failover"
        ],
        [
          "Quiz",
          "quiz.html?topics=databases&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=databases&brief=1"
        ],
        [
          "Interview guide",
          "interview.html?guide=db"
        ]
      ],
      "topics": [
        "databases"
      ]
    },
    {
      "key": "os",
      "tier": "less",
      "minutes": 40,
      "name": "How an operating system works, and reading Python",
      "why": "Reliability roles at large companies ask about processes, memory and files. The Python questions ask what a few lines print.",
      "links": [
        [
          "Study guide",
          "guide.html#sup-osbasics"
        ],
        [
          "Quiz: operating systems",
          "quiz.html?topics=osbasics&count=all&start=1"
        ],
        [
          "Quiz: Python",
          "quiz.html?topics=python&count=all&start=1"
        ]
      ],
      "topics": [
        "osbasics",
        "python"
      ]
    }
  ],
  "skip": [
    "<b>Learning every option of a tool by heart.</b> Know what it's for, how it fails, and where you look first.",
    "<b>Hard algorithm puzzles,</b> unless the job is at a very large tech company. Most of the reported ones were easy or medium. Ask the recruiter what the coding round looks like, because the reports disagree: some teams have none.",
    "<b>Chef, Puppet and Docker Swarm,</b> unless the posting names them.",
    "<b>A second cloud.</b> Know the one in the posting well."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n  <label class=\"check\"><input type=\"checkbox\"> <span>Read the posting again. Which three tools does it name first? Have one real example for each.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Ask before the round: may I use documentation, a search engine or an AI tool? Without a clear yes, don't.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Have a plain terminal ready, with a large font, and test the screen sharing.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Live round: say it back, name your first check and the reason, then run it. Keep talking.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Technical question: one line first. Then ask if they want the detail.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Something you don't know: say so, and say how you would find out.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Behavioral question: one story, your own part in it, and what changed afterwards.</span></label>\n  <label class=\"check\"><input type=\"checkbox\"> <span>Two questions for them, such as: what happened in your last outage, and what did you change after it?</span></label>\n</div>",
  "background": "<p class=\"muted\">Where the order and the tags come from. All of it was read on 2026-12-22. The full notes are research/23-containers-and-pipelines-2026-12-22.md and research/30-devops-interview-experiences-2026-12-22.md in this repository.</p>\n<div class=\"card\">\n<h3 style=\"margin-top:0\">What the postings name</h3>\n<p>A script counted words in 856 public postings: 721 for DevOps, platform, SRE and infrastructure roles, and 135 for technical support roles.</p>\n<div class=\"tw\"><table>\n<tr><th>Topic</th><th>DevOps and platform</th><th>Support</th></tr>\n<tr><td>Monitoring</td><td>76%</td><td>43%</td></tr>\n<tr><td>Infrastructure as code, any tool</td><td>68%</td><td>11%</td></tr>\n<tr><td>Kubernetes</td><td>66%</td><td>25%</td></tr>\n<tr><td>Python</td><td>66%</td><td>56%</td></tr>\n<tr><td>AWS</td><td>64%</td><td>29%</td></tr>\n<tr><td>CI/CD</td><td>63%</td><td>9%</td></tr>\n<tr><td>Troubleshooting</td><td>61%</td><td>93%</td></tr>\n<tr><td>Terraform</td><td>58%</td><td>9%</td></tr>\n<tr><td>Containers</td><td>55%</td><td>24%</td></tr>\n<tr><td>On-call or incidents</td><td>55%</td><td>52%</td></tr>\n<tr><td>Networking</td><td>53%</td><td>41%</td></tr>\n<tr><td>Linux</td><td>40%</td><td>43%</td></tr>\n<tr><td>Ansible</td><td>23%</td><td>5%</td></tr>\n<tr><td>GitHub Actions</td><td>18%</td><td>2%</td></tr>\n<tr><td>Helm</td><td>15%</td><td>5%</td></tr>\n<tr><td>Jenkins</td><td>14%</td><td>2%</td></tr>\n</table></div>\n</div>\n<div class=\"card\">\n<h3 style=\"margin-top:0\">What employers and candidates say</h3>\n<ul>\n<li>GitLab's support interview has a written task, a 90-minute live session with break-fix and customer cases, and two talks about behavior (<a href=\"https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/\" target=\"_blank\" rel=\"noopener\">GitLab handbook</a>).</li>\n<li>PostHog talks through realistic support cases for 45 minutes, without live coding, and then pays for a full day of work (<a href=\"https://posthog.com/handbook/people/hiring-process/support-hiring\" target=\"_blank\" rel=\"noopener\">PostHog handbook</a>).</li>\n<li>Honeycomb's SRE team replaced coding tasks with the review of a pull request (<a href=\"https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills\" target=\"_blank\" rel=\"noopener\">interview with its manager, July 2026</a>). An SRE at Fabric shows candidates AI-written Terraform with faults in it and asks if it's ready for production (<a href=\"https://rootly.com/humans\" target=\"_blank\" rel=\"noopener\">Rootly's podcast, the episode on getting hired as an SRE, August 2026</a>).</li>\n<li>19 longer accounts by candidates were read and counted. In the 12 from people with experience, all had some coding, 11 a round about behavior or with the manager, 8 Linux, 7 a design task, and 7 a troubleshooting problem. 9 of the 12 are about Apple, Meta, Google or Bloomberg, and 4 hide a part behind a paywall.</li>\n<li>What single candidates report, with the lesson from each, is in the <a href=\"interview.html?guide=devops#t-rounds\">interview guide</a>.</li>\n</ul>\n<p class=\"small muted\">Postings show what a job needs, and not what an interviewer asks. Candidates' reports are single stories. So take the tags as a good guess, and trust your recruiter more.</p>\n</div>",
  "footer": "Unofficial practice written on 2026-12-22. Not affiliated with any employer named here, and it contains no employer's assessment or interview questions. The technical facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Practice in the shape of the real rounds: find the fault in an output, write a small script, design something out loud, put the steps in order, and decide what to do under pressure. Every item is original. None is an employer's question.",
  "scenarioTypes": {
    "debug": "Find the fault",
    "script": "Write a command or a small script",
    "design": "Design prompt",
    "rank": "Put in order",
    "judge": "Most and least effective response"
  },
  "scenarioTiers": {
    "debug": "more",
    "script": "more",
    "design": "more",
    "rank": "less",
    "judge": "less"
  },
  "scenarioHowTitle": "How to use these items",
  "scenarioHow": "<ol>\n<li><b>Find the fault.</b> Read the output first and say what you think. Then choose. Each option shows why it's right or wrong.</li>\n<li><b>Write a script.</b> Write it here or in a terminal. The page checks the parts it can recognize, and shows a model.</li>\n<li><b>Design.</b> Set a timer. Say your answer out loud: the questions you'd ask first, the design, how it fails, and what you leave out. Then tick the list and read the model answer.</li>\n<li><b>Order.</b> Put the steps in order. The score counts the pairs in the right order.</li>\n<li><b>Decide.</b> Choose the best and the worst response.</li>\n</ol>\n<p class=\"muted small\">No employer publishes a scoring sheet for these rounds. The lists here are a study aid.</p>"
});
