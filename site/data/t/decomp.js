// Term cards, primary topic Vague problems, broken down. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "decomposition",
    "term": "Decomposition interview",
    "full": "",
    "topic": "decomp",
    "match": [
      "decomposition",
      "decomposition interview",
      "decomposition interviews",
      "decomp"
    ],
    "short": "A round with one vague problem from a customer. You break it into parts, and choose what to build first.",
    "more": "It is typical for forward deployed jobs, and Palantir made it known. There is no single right answer. They watch if you ask before you solve, if you choose, and if you end with something that could start on Monday.",
    "ex": "\"The lines at our lifts are too long. Fix it.\"",
    "vs": "A design round starts with a system to build. This one starts before anybody knows what to build.",
    "test": "Say it back, choose one person and one number, draw today's steps, and name a first version.",
    "see": [
      "problem-statement",
      "first-version",
      "riskiest-assumption"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:decomposition"
    ]
  },
  {
    "id": "problem-statement",
    "term": "Problem statement",
    "full": "",
    "topic": "decomp",
    "match": [
      "problem statement",
      "problem statements"
    ],
    "short": "One sentence that says who has which problem, and what it costs them. It contains no solution.",
    "more": "Customers often bring a solution, such as \"we need an app\". The UK government's service manual tells teams to turn it into a problem first, and to agree on what is not part of it.",
    "ex": "\"The Friday shift sends 30 families home with nothing, because the big delivery comes too late.\"",
    "vs": "\"We need a dashboard\" is a wish. A problem statement would still be true if nobody ever built a dashboard.",
    "test": "After the first questions, say your sentence out loud, and ask: \"Did I get that right?\"",
    "see": [
      "decomposition",
      "identify-pain"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:problem-statement"
    ]
  },
  {
    "id": "work-and-waiting-time",
    "term": "Work time and waiting time",
    "full": "",
    "topic": "decomp",
    "local": true,
    "match": [
      "waiting time",
      "waiting times",
      "work time"
    ],
    "short": "Work time is when somebody does something. Waiting time is when the case just lies there.",
    "more": "In most office processes, the waiting is far longer than the work. So a tool that makes the work faster changes little. Write both numbers next to each step.",
    "ex": "A repair takes 40 minutes of work, after six days of waiting for a part.",
    "vs": "A faster worker shortens the work. A shelf with spare parts shortens the waiting.",
    "test": "Ask: \"Of the three weeks, how much is work, and how much is waiting?\"",
    "see": [
      "bottleneck"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:work-and-waiting-time"
    ]
  },
  {
    "id": "bottleneck",
    "term": "Bottleneck",
    "full": "",
    "topic": "decomp",
    "local": true,
    "match": [
      "bottleneck",
      "bottlenecks"
    ],
    "short": "The step that holds up everything else.",
    "more": "A change anywhere else hardly helps, because the cases still pile up in front of this step. After you fix it, another step becomes the slowest one, so measure again.",
    "ex": "Five people pack 100 boxes an hour. The one printer makes 40 labels an hour, so boxes without a label pile up.",
    "vs": "The longest step is not always the bottleneck. Look for the place where work piles up.",
    "test": "Draw the steps, and point to the pile.",
    "see": [
      "work-and-waiting-time"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:bottleneck"
    ]
  },
  {
    "id": "starting-value",
    "term": "Baseline",
    "full": "value before the change",
    "topic": "decomp",
    "local": true,
    "match": [
      "baseline",
      "baselines",
      "starting value"
    ],
    "short": "The number before you change anything.",
    "more": "Without it, nobody can say later if things got better. If nobody has it, count by hand for a week. A sheet of paper is enough.",
    "ex": "\"On the last four Saturdays, guests waited 24 minutes on average.\"",
    "vs": "A target is where you want to be. The baseline is where you are today.",
    "test": "Ask for it early: \"What is the number today, and who knows it?\"",
    "see": [
      "success-criteria",
      "comparison-group"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:starting-value"
    ]
  },
  {
    "id": "first-version",
    "term": "First version",
    "full": "also called a minimum viable product or MVP",
    "topic": "decomp",
    "match": [
      "first version",
      "first versions",
      "minimum viable product",
      "MVP"
    ],
    "short": "The smallest thing that helps one real person, and that shows if your idea is right.",
    "more": "It may be a list, a message or a shared file. It runs with real data, and somebody uses it for real work. Palantir's advice is to deliver a working idea first and to expand it afterwards.",
    "ex": "Before any app: 50 messages, written by hand, to see if people answer at all.",
    "vs": "A mock-up shows how it could look. A first version does the job for a few people.",
    "test": "End the vague problem round with one that could be ready in two weeks.",
    "see": [
      "riskiest-assumption",
      "scope-creep"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:first-version"
    ]
  },
  {
    "id": "riskiest-assumption",
    "term": "Riskiest assumption",
    "full": "",
    "topic": "decomp",
    "match": [
      "riskiest assumption",
      "riskiest assumptions",
      "risky assumption"
    ],
    "short": "The thing that you are least sure of, and that would break the plan if it is wrong.",
    "more": "Test it first, and as cheaply as you can. The UK government's service manual tells teams to do the minimum that they need to test their riskiest assumptions.",
    "ex": "\"Students will answer a text message.\" If they don't, the whole plan does nothing.",
    "vs": "A risk is something bad that may happen. An assumption is something that you already treat as true.",
    "test": "Say it openly: \"I'm assuming that the mornings are the problem. I'd check that first.\"",
    "see": [
      "first-version",
      "decomposition"
    ],
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:riskiest-assumption"
    ]
  },
  {
    "id": "comparison-group",
    "term": "Comparison group",
    "full": "also called a control group",
    "topic": "decomp",
    "local": true,
    "match": [
      "comparison group",
      "comparison groups",
      "control group"
    ],
    "short": "A similar group where nothing changes, so that you can see what would have happened anyway.",
    "more": "A simple before and after can't tell your change from the weather, the season or a holiday. Even two similar shops that wait for a month are better than nothing.",
    "ex": "Three lifts get new signs. Three similar lifts in another valley don't. You count at all six, before and after.",
    "vs": "A before and after compares two times. A comparison group compares two places at the same time.",
    "test": "When you name a number, add how you would know that your change moved it.",
    "see": [
      "starting-value"
    ],
    "topics": [
      "decomp",
      "stats"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "se-fde:comparison-group"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "trade-off",
    "term": "Trade-off",
    "full": "",
    "topic": "decomp",
    "local": true,
    "match": [
      "trade-off",
      "trade-offs",
      "tradeoff",
      "tradeoffs"
    ],
    "short": "You get more of one good thing, and pay with another.",
    "more": "There is hardly ever a best solution, only one that fits this customer. So name two ways, say what each one costs, choose one, and say what would change your mind.",
    "ex": "Text messages start next week, but can't show free lessons. An app can, but takes months.",
    "vs": "A disadvantage is just bad. In a trade-off, you choose it because you get something for it.",
    "test": "Practice one sentence: \"I'd take this one, because here speed matters more than looks.\"",
    "see": [
      "first-version"
    ],
    "topics": [
      "decomp",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "se-fde:trade-off"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);
