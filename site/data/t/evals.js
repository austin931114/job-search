// Term cards, primary topic Testing AI assistants. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "eval-set",
    "term": "Eval",
    "full": "a test set for an AI system",
    "topic": "evals",
    "local": true,
    "match": [
      "eval",
      "evals",
      "eval set",
      "test set for the assistant"
    ],
    "short": "A fixed list of tasks with a way to decide if each answer is right. You run it before and after every change.",
    "more": "Anthropic's guide says that 20 to 50 simple tasks from real failures are a great start. Without one, a team finds out from its customers that a change broke something.",
    "ex": "40 real questions from the support inbox, each with the answer that the team wants.",
    "vs": "A demo shows one good answer. An eval shows how often the answers are good.",
    "test": "When you talk about an AI project, name the number of cases and the result.",
    "see": [
      "grader",
      "regression-set",
      "llm-as-judge"
    ],
    "topics": [
      "evals",
      "aidata"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "se-fde:eval-set"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "grader",
    "term": "Grader",
    "full": "",
    "topic": "evals",
    "local": true,
    "match": [
      "grader",
      "graders"
    ],
    "short": "The part of an eval that decides if an answer passes. It can be code, a model or a person.",
    "more": "Use code wherever there is one right result, such as an amount or a status. Use a model with clear rules for tone and completeness. Use people to check the model.",
    "ex": "Code checks if the refund is 25 dollars. A model checks if the reply is polite.",
    "vs": "The assistant writes the answer. The grader marks it.",
    "test": "Say which grader you would take for which part, and why.",
    "see": [
      "eval-set",
      "rubric",
      "llm-as-judge"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "from": [
      "se-fde:grader"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "rubric",
    "term": "Rubric",
    "full": "grading list",
    "topic": "evals",
    "local": true,
    "match": [
      "rubric",
      "rubrics",
      "grading list"
    ],
    "short": "A list of clear points that an answer is graded on.",
    "more": "Two people who know the work should reach the same result with it. If they don't, the points are too vague. The same is true when a model does the grading.",
    "ex": "\"Names the order number. Gives a date. Doesn't promise a refund.\"",
    "vs": "\"Is this a good answer?\" is a feeling. A rubric turns it into yes and no.",
    "test": "Write three points for one task, and try them on five answers.",
    "see": [
      "grader",
      "llm-as-judge"
    ],
    "topics": [
      "evals",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "se-fde:rubric"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "outcome-check",
    "term": "Outcome",
    "full": "the final state after an agent's run",
    "topic": "evals",
    "local": true,
    "match": [
      "outcome check",
      "final state"
    ],
    "short": "What is really true in the system after the assistant has finished.",
    "more": "An assistant can say \"done\" when nothing has happened. So look in the database, the calendar or the inbox, and not only at the text.",
    "ex": "It writes \"I've paused your membership\". The membership is still active.",
    "vs": "The transcript is what it said and did. The outcome is what changed.",
    "test": "For every agent that you describe, say how you would check the outcome.",
    "see": [
      "eval-set",
      "agent"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "from": [
      "se-fde:outcome-check"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "pass-at-k",
    "term": "pass@k and pass^k",
    "full": "",
    "topic": "evals",
    "match": [
      "pass@k",
      "pass^k"
    ],
    "short": "pass@k: the chance that at least one of k tries is right. pass^k: the chance that all k tries are right.",
    "more": "The more tries, the further apart they are. For a tool where one good result is enough, take the first. For customers who rely on every answer, take the second.",
    "ex": "75% for one run. Three runs: 98% that at least one is right, and 42% that all three are.",
    "vs": "The first rewards many tries. The second punishes every miss.",
    "test": "Know why 75% is far too low for something that a customer uses every day.",
    "see": [
      "eval-set"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "from": [
      "se-fde:pass-at-k"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "regression-set",
    "term": "Regression set",
    "full": "",
    "topic": "evals",
    "local": true,
    "match": [
      "regression set",
      "regression sets",
      "regression eval",
      "regression test",
      "regression tests"
    ],
    "short": "Cases that already work. You run them after every change, to see if something broke.",
    "more": "It should stay close to 100%. When a hard case works reliably, move it into this set.",
    "ex": "80 cases have always passed. After the change, 77 pass. Three have to be read before the release.",
    "vs": "A set of hard cases shows how good you can get. A regression set shows if you got worse.",
    "test": "Say that every fixed mistake becomes a new case in this set.",
    "see": [
      "eval-set",
      "unit-test"
    ],
    "topics": [
      "evals",
      "aidata"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "se-fde:regression-set"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "passing-on",
    "term": "Passing on to a person",
    "full": "escalation or hand-off",
    "topic": "evals",
    "local": true,
    "match": [
      "pass on to a person",
      "hand over to a person"
    ],
    "short": "The assistant stops, and gives the case to a person, together with what it knows.",
    "more": "It needs a rule: which topics, which amounts, and how unsure. Test both sides, the cases that must be passed on and the cases that must not.",
    "ex": "Complaints and anything above 100 dollars go to a person, with a summary in two lines.",
    "vs": "A wrong answer costs trust. Passing on costs a few minutes of somebody's time.",
    "test": "For every assistant that you design, say when it stops and who gets the case.",
    "see": [
      "human-approval",
      "guardrail"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "from": [
      "se-fde:passing-on"
    ],
    "imp": {
      "data-ai": "less"
    }
  }
]);
