// Term cards, primary topic Working with customers: the words of support interviews and support teams (guide: interview.html?guide=support).
// Written for this site on 2026-12-22. Fields as in support.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "triage",
    "term": "Triage",
    "topic": "customers",
    "match": [
      "triage"
    ],
    "short": "Sorting new cases quickly: how bad, for how many people, who should take it, and what comes first.",
    "more": "The word means sorting. Nothing is repaired during triage. You only decide the order.",
    "ex": "Ten new tickets in the morning. One shop can't take payments, two are the same bug, four are questions, and three belong to the billing team.",
    "vs": "Troubleshooting looks for the cause of one problem. Triage decides which problem you look at first.",
    "test": "In a queue exercise, read everything before you answer anything, and say what you sort by.",
    "see": [
      "case-severity",
      "blast-radius",
      "workaround"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:triage"
    ]
  },
  {
    "id": "workaround",
    "term": "Workaround",
    "topic": "customers",
    "match": [
      "workaround",
      "workarounds"
    ],
    "short": "A way to keep working although the problem is still there.",
    "more": "It buys time. Say that it's temporary, what it costs, and who is working on the fix. Take it out again when the fix is there.",
    "ex": "The export button fails. Until it's repaired, support creates the file by hand, and the customer's deadline is safe.",
    "vs": "A fix removes the cause. After a workaround, the cause is still there.",
    "test": "In a live round, offer a way to help the users now, before you know the cause. Some teams score this step by itself.",
    "see": [
      "known-issue",
      "time-to-resolution"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:workaround"
    ]
  },
  {
    "id": "repro-steps",
    "term": "Reproduction steps",
    "full": "Often called a repro",
    "topic": "customers",
    "match": [
      "reproduction steps",
      "steps to reproduce"
    ],
    "short": "The shortest list of steps that makes the problem happen again, on another machine too.",
    "more": "Good steps name the version, the kind of account, the exact input, what you expected, and what happened instead. One command that shows the fault is best of all.",
    "ex": "1. Log in as a user with read access. 2. Open a report with more than 1,000 rows. 3. Click Export. Expected: a file. What happens: error 500 after 30 seconds.",
    "vs": "A description tells what the customer felt. Steps let an engineer see it.",
    "test": "\"I couldn't reproduce it\" isn't an end. Say what you tried, and ask what is different on the customer's side.",
    "see": [
      "known-issue",
      "har",
      "request-id"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:repro-steps"
    ]
  },
  {
    "id": "known-issue",
    "term": "Known issue",
    "topic": "customers",
    "match": [
      "known issue",
      "known issues"
    ],
    "short": "A problem that is already written down, with a workaround if there is one. The cause may still be open.",
    "more": "Look for it before you start to search. Connect your case to it, so that the product team sees how many customers it hits.",
    "ex": "Three customers report the same error after version 8.2. It's on the list: repaired in 8.2.1, workaround below. Each answer takes five minutes.",
    "vs": "A new bug has to be reproduced and reported first.",
    "test": "In a case exercise, say that you'd look at the status page, the known issues and the latest changes before you dig.",
    "see": [
      "workaround",
      "repro-steps",
      "runbook"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:known-issue"
    ]
  },
  {
    "id": "blast-radius",
    "term": "Blast radius",
    "topic": "customers",
    "match": [
      "blast radius"
    ],
    "short": "How much is hit when something goes wrong: one user, one customer, one region, or everyone.",
    "more": "People use it in two ways. During a fault: how far does it reach? Before a change: how much can it break? Small steps keep it small.",
    "ex": "A new rule is switched on for 5 customers first. It has a mistake, and 5 customers notice, not 5,000.",
    "vs": "Severity is the whole damage, and the number of people usually counts in it. The blast radius is only how far the fault reaches.",
    "test": "\"Who else has it?\" is the question about the blast radius. Ask it in the first minute.",
    "see": [
      "triage",
      "case-severity"
    ],
    "topics": [
      "customers",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "support-rounds:blast-radius"
    ]
  },
  {
    "id": "first-meaningful-response",
    "term": "First meaningful response",
    "full": "Time to first meaningful response, TTFMR",
    "topic": "customers",
    "match": [
      "first meaningful response"
    ],
    "short": "The first reply that moves a case forward: a step to try, a question that is really needed, or an offer to look at it together.",
    "more": "An automatic \"we got your request\" doesn't count. A team that only measures the first reply can look fast and help nobody.",
    "ex": "A customer writes at 9:00. At 9:05 an engineer answers: \"I'm looking into it.\" At 9:40 the same engineer asks for the time and the ID of one failed request. The first response took 5 minutes, and the first meaningful one took 40.",
    "vs": "First response time counts the first reply from a person, even if it says nothing useful. Time to resolution runs until the problem is solved.",
    "test": "In a writing exercise, ask yourself: what can the customer do after reading this that they couldn't do before?",
    "see": [
      "first-response-target",
      "time-to-resolution"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:first-meaningful-response"
    ]
  },
  {
    "id": "time-to-resolution",
    "term": "Time to resolution",
    "full": "TTR, or MTTR for the average",
    "topic": "customers",
    "match": [
      "time to resolution",
      "MTTR"
    ],
    "short": "How long it takes from the customer's first message until the problem is solved.",
    "more": "MTTR is the average over many cases. Be careful with the R: some teams mean resolve, others repair, restore or respond.",
    "ex": "Reported on Monday at 10:00, a workaround at 11:00, the fix on Thursday. The customer could work again after an hour, and the time to resolution is three days.",
    "vs": "The first response time only says when somebody answered.",
    "test": "If they ask how you'd measure good support, name it, and say why it isn't enough: hard cases take long, and closing a case too early looks fast.",
    "see": [
      "first-meaningful-response",
      "csat",
      "workaround"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:time-to-resolution"
    ]
  },
  {
    "id": "csat",
    "term": "CSAT",
    "full": "Customer satisfaction score",
    "topic": "customers",
    "match": [
      "CSAT",
      "customer satisfaction score"
    ],
    "short": "What customers answer when they are asked how happy they were with the help, often on a scale from 1 to 5.",
    "more": "It is usually given as the share of good answers. Only some people answer, so read their comments as well as the number.",
    "ex": "Of 40 answers, 34 are a 4 or a 5. That is a CSAT of 85%.",
    "vs": "NPS asks whether people would recommend the company. That is about much more than one case.",
    "test": "If they ask how you know that you did well, name it together with something that doesn't depend on mood, such as cases that had to be opened again.",
    "see": [
      "time-to-resolution"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:csat"
    ]
  },
  {
    "id": "swarming",
    "term": "Swarming",
    "topic": "customers",
    "match": [
      "swarming"
    ],
    "short": "Several people look at a hard case together from the start, instead of passing it up from level to level.",
    "more": "One person stays responsible and talks to the customer. The others help in the same conversation, and everyone learns from it.",
    "ex": "A case about failed logins comes in. The engineer who has it asks in the team's channel, and two colleagues join: one knows the login service, one had a similar case last week.",
    "vs": "In a team with levels, level 1 hands the case to level 2, and the customer often has to tell the story again.",
    "test": "If the recruiter says that the team swarms, expect questions about how you ask for help, and how you give it.",
    "see": [
      "escalation",
      "follow-the-sun"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:swarming"
    ]
  },
  {
    "id": "follow-the-sun",
    "term": "Follow the sun",
    "topic": "customers",
    "match": [
      "follow the sun",
      "follow-the-sun"
    ],
    "short": "Teams in different time zones take over from each other, so that a case is worked on around the clock.",
    "more": "The weak point is the handover. What isn't written down is lost at the end of each shift.",
    "ex": "An outage starts at 16:00 in New York. At 18:00 the team in Sydney takes over. The note says what has been ruled out, what comes next, and that the customer expects a message at 19:00 Virginia time.",
    "vs": "On call, one person can be woken up at night. With follow the sun, somebody is at work anyway.",
    "test": "Ask about it: which hours would be mine, and what does a handover look like here?",
    "see": [
      "on-call",
      "swarming"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:follow-the-sun"
    ]
  },
  {
    "id": "on-call",
    "term": "On call",
    "topic": "customers",
    "match": [
      "on-call"
    ],
    "short": "Being the person who is contacted at night or on weekends when something urgent breaks.",
    "more": "Good teams take turns, write down what to do for the usual alarms, and give time off after a bad night.",
    "ex": "One week in six, your phone rings when a customer opens a case with the highest urgency.",
    "vs": "A shift is work at fixed hours. On call, you are free until the phone rings.",
    "test": "Ask how often, how many calls there are on a normal night, and what happens the next morning. Decide your own limit before the interview.",
    "see": [
      "follow-the-sun",
      "runbook"
    ],
    "topics": [
      "customers",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "support-rounds:on-call"
    ]
  },
  {
    "id": "work-sample",
    "term": "Work sample",
    "full": "Also: take-home exercise, skills test",
    "topic": "customers",
    "match": [
      "work sample",
      "take-home exercise"
    ],
    "short": "A small piece of the real work, done as part of the interview: answer a ticket, repair a server, explain a page.",
    "more": "Ask how long it should take, what you may use, and how it is judged. Real work for real customers should be paid.",
    "ex": "You get four made-up tickets and two days. They look at whether the answers are right, clear and kind.",
    "vs": "A quiz tests what you know. A work sample shows how you work.",
    "test": "Write down what you assumed, and what you'd do with more time.",
    "see": [
      "role-play",
      "panel-interview"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:work-sample"
    ]
  },
  {
    "id": "role-play",
    "term": "Role play",
    "full": "Also: mock call",
    "topic": "customers",
    "match": [
      "role play",
      "role-play",
      "mock call"
    ],
    "short": "The interviewer plays a customer, and you answer as if it were real.",
    "more": "Stay in the role until they stop it. What counts is how you listen, what you ask, and whether the customer knows at the end what happens next.",
    "ex": "\"Our invoices have the wrong logo since yesterday, and we send them tonight!\" You answer in the first person, as the support engineer.",
    "vs": "In a behavioral question you tell what you did in the past. In a role play you do it now.",
    "test": "Say the problem back, ask two or three questions, say what you'll do, and give a time.",
    "see": [
      "work-sample",
      "triage"
    ],
    "topics": [
      "customers",
      "birounds"
    ],
    "roles": [
      "support",
      "bi-ae"
    ],
    "from": [
      "support-rounds:role-play"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "panel-interview",
    "term": "Panel interview",
    "topic": "customers",
    "match": [
      "panel interview"
    ],
    "short": "Several interviewers at once, or several interviews on one day, each with its own topic.",
    "more": "People use the word for both. Ask which one is meant, who will be there, and how long it takes.",
    "ex": "45 minutes with a support engineer, a manager and someone from the product team. Each has one question about the same case.",
    "vs": "Amazon's loop is several interviews one after the other.",
    "test": "Write down the names at the start. Look at the person who asked, then include the others.",
    "see": [
      "role-play",
      "work-sample"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "support-rounds:panel-interview"
    ]
  },
  {
    "id": "interview-loop",
    "term": "Interview loop",
    "topic": "customers",
    "match": [
      "interview loop",
      "loop interview"
    ],
    "short": "Amazon's final round: four to six interviews of 45 to 60 minutes each, on one or two days.",
    "more": "One of the interviewers is a Bar Raiser from outside the hiring team. Amazon aims to give an answer within five business days after the loop. Each interviewer can ask for stories about the Leadership Principles, in technical interviews too.",
    "ex": "For a support job, two interviews may be technical and two about how you worked in the past.",
    "vs": "A panel interview is several interviewers at once. A loop is several interviews, one after the other.",
    "test": "Ask the recruiter how many interviews there are, which ones are technical, and whether there is an exercise.",
    "see": [
      "bar-raiser",
      "star-method",
      "panel-interview"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-rounds:interview-loop"
    ]
  },
  {
    "id": "star-method",
    "term": "STAR method",
    "full": "Situation, Task, Action, Result",
    "topic": "customers",
    "match": [
      "STAR method",
      "STAR format"
    ],
    "short": "The order of a story in a behavioral interview: the situation, your task, what you did, and the result, with a number.",
    "more": "Amazon calls it the cornerstone of its behavioral interviews, and says an answer typically lasts 2 to 3 minutes. Spend most of the time on what you did, say \"I\" for your own part, and end with the result and what you learned.",
    "ex": "Our nightly load failed twice in March (situation). I owned the fix (task). I added a check on the input file and an alert (action). It hasn't failed since (result).",
    "vs": "At GitLab, STAR is also a Support Ticket Attention Request, a way to raise attention on one slow ticket.",
    "test": "Time one story: 2 to 3 minutes, with at least half of it on the action.",
    "see": [
      "interview-loop",
      "bar-raiser"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-rounds:star-method"
    ]
  },
  {
    "id": "work-style-assessment",
    "term": "Work style assessment",
    "topic": "customers",
    "match": [
      "work style assessment",
      "work styles survey"
    ],
    "short": "An online survey in Amazon's assessments about how you prefer to work, built on the Leadership Principles. It takes about 10 to 20 minutes.",
    "more": "AWS's hiring page gives no scoring for it. Answer as you really work, and don't spend long on one item.",
    "ex": "It can arrive in the same email as a work sample simulation, with one deadline for both.",
    "vs": "A work sample simulation asks you to do tasks from the job. The work style assessment asks how you prefer to work.",
    "test": "There is nothing to learn for it. Take it rested, and answer honestly.",
    "see": [
      "work-sample-simulation",
      "interview-loop"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-rounds:work-style-assessment"
    ]
  },
  {
    "id": "work-sample-simulation",
    "term": "Work sample simulation",
    "topic": "customers",
    "match": [
      "work sample simulation",
      "work simulation"
    ],
    "short": "An online test in Amazon's assessments with virtual tasks like those in the job. It takes about 20 to 60 minutes.",
    "more": "AWS says the tasks can ask you to make decisions based on the Leadership Principles. For a support job, practice judging customer cases: which comes first, and which reply to send.",
    "ex": "A practice task of this kind: three customers write at once, and you choose the order and the best first reply.",
    "vs": "The work style assessment asks how you like to work. This one asks you to do the work.",
    "test": "Read every instruction and every attachment before you answer. The fact that decides a case is often in a log line or a second message.",
    "see": [
      "work-style-assessment",
      "triage",
      "case-severity"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-rounds:work-sample-simulation"
    ]
  },
  {
    "id": "star-r",
    "term": "STAR(R)",
    "topic": "customers",
    "match": [
      "STAR(R)",
      "STARR"
    ],
    "short": "STAR with one more step at the end: Reflection, meaning what you learned and what you've done differently since.",
    "more": "Microsoft's careers page asks candidates to answer in STAR(R) order: Situation, Task, Action, Result and Reflection. The extra step is short, one or two sentences, but it's what many follow-up questions ask for.",
    "ex": "\"...and the release went out a day late. Since then I test the rollback on a copy before every change. Last month that caught a broken script before anyone saw it.\"",
    "vs": "STAR ends at the result. STAR(R) ends at the lesson, with proof that you use it.",
    "test": "Say one habit and one later time you used it. \"I learned a lot\" isn't a reflection.",
    "s": "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html",
    "see": [
      "star-method",
      "growth-mindset"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "sup-bank-2026-12-23:star-r"
    ]
  },
  {
    "id": "growth-mindset",
    "term": "Growth mindset",
    "topic": "customers",
    "match": [
      "growth mindset"
    ],
    "short": "The belief that skills grow with effort and feedback. Microsoft names it among the traits it looks for in candidates.",
    "more": "Microsoft's careers page describes people with a growth mindset as true learners who pick up new skills fast. In an interview it shows in stories about mistakes, feedback and learning something new, told with what you changed afterwards.",
    "ex": "\"I didn't know Kubernetes when the job started. I rebuilt our test setup in a small cluster at home over two weekends, and asked a colleague to review it.\"",
    "vs": "Saying that you love learning is a claim. A growth mindset story names what you learned, how, and what it let you do.",
    "test": "Have one story where you were wrong or weak at something, and what you did about it.",
    "s": "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html",
    "see": [
      "star-r"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "sup-bank-2026-12-23:growth-mindset"
    ]
  },
  {
    "id": "presentation-round",
    "term": "Presentation round",
    "topic": "customers",
    "match": [
      "presentation round",
      "mock QBR",
      "mock onboarding"
    ],
    "short": "A round where you present to a panel, often playing a customer: a mock business review, an onboarding meeting, a success plan or a demo.",
    "more": "Common in technical account manager and customer success loops. Elastic lists a panel presentation of 45 to 90 minutes with role plays and demos. MongoDB has used a mock onboarding meeting with slides supplied and a prep call. The questions afterwards often count as much as the talk.",
    "ex": "You get a short brief about a made-up customer, prepare 20 minutes of slides, and the panel interrupts as their leadership team would.",
    "vs": "A role play is a live conversation with no slides. A presentation round has slides and a fixed time, then questions.",
    "test": "Ask the recruiter who the audience is, how long it runs, and whether there's a prep call.",
    "s": "https://www.elastic.co/careers/how-we-hire",
    "see": [
      "role-play",
      "ebr"
    ],
    "topics": [
      "customers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "sup-bank-2026-12-23:presentation-round"
    ]
  }
]);
