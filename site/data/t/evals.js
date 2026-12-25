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
      "ai-agent"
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
  },
  {
    "id": "error-analysis",
    "term": "Error analysis",
    "full": "",
    "topic": "evals",
    "local": true,
    "match": [
      "error analysis"
    ],
    "short": "Reading real traces of your AI system, writing down what went wrong in each, and counting the kinds of failure, before you decide what to measure.",
    "more": "A trace is the full record of one run: the input, every step and the answer. Hamel Husain's evals FAQ calls error analysis the most important activity in evals, and suggests about 100 varied traces to start. The biggest kinds of failure get checks first.",
    "ex": "Of 100 support chats, 14 give an old refund window and 9 hand over to a person too late. Those two kinds get checks first.",
    "vs": "A ready-made score, such as helpfulness, measures something general. Error analysis finds the failures that your product really has.",
    "test": "Before you name a metric in an interview, say how you would find the failures first.",
    "see": [
      "eval-set",
      "grader",
      "llm-as-judge"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "from": [
      "ai-eng-2026-12-23:error-analysis"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    }
  },
  {
    "id": "tpr-tnr",
    "term": "True positive rate and true negative rate",
    "full": "of a judge that looks for failures",
    "topic": "evals",
    "local": true,
    "match": [
      "true positive rate",
      "true negative rate"
    ],
    "short": "For a judge that looks for failures: the share of real failures that it catches, and the share of good answers that it lets pass.",
    "more": "Measure both against answers that people labeled. When few answers fail, plain agreement looks high even if the judge misses many failures. Tune the judge on one part of the labels, and check it once on another part that you kept aside.",
    "ex": "20 failures, 10 caught: a true positive rate of 50 percent. 80 good answers, 80 passed: a true negative rate of 100 percent. Agreement is still 90 percent.",
    "vs": "Agreement counts all answers together. These two rates count the failures and the good answers apart.",
    "test": "When someone gives you a judge's agreement, ask how many of the failures it catches.",
    "see": [
      "llm-as-judge",
      "grader",
      "error-analysis"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "from": [
      "ai-eng-2026-12-23:tpr-tnr"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    }
  },
  {
    "id": "judge-bias",
    "term": "Judge bias",
    "full": "position, verbosity and self-enhancement bias",
    "topic": "evals",
    "local": true,
    "match": [
      "position bias",
      "verbosity bias",
      "self-enhancement bias"
    ],
    "short": "Ways in which an LLM judge leans for reasons other than quality: where an answer stands, how long it is, or whether its own model wrote it.",
    "more": "Zheng and others described all three in 2023. For position bias, ask in both orders and count a win only when both verdicts agree. For length, reward correct and complete answers in the rubric, not long ones. For all three, check the judge against answers that people labeled.",
    "ex": "The judge picks answer A when A comes first, and answer B when B comes first.",
    "vs": "The random mistakes of a judge tend to cancel out over many answers. A bias doesn't: it always leans the same way.",
    "test": "Name the three biases, and say how you would find position bias in your own judge.",
    "see": [
      "llm-as-judge",
      "tpr-tnr",
      "rubric"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "ai-eng-2026-12-23:judge-bias"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "recall-at-k",
    "term": "Recall at k",
    "full": "for a search that feeds a model",
    "topic": "evals",
    "local": true,
    "match": [
      "recall at k",
      "recall at 5",
      "recall@k",
      "recall@5"
    ],
    "short": "Of the passages that answer a question, the share that your search puts in its first k results. You average it over your test questions.",
    "more": "Build a set of your own questions, each paired with the passages that answer it. With one right passage per question, a question scores 1 if its passage is in the top k and 0 if it isn't. Pick k to match the number of passages that you send to the model.",
    "ex": "For 8 of 10 questions, the right passage is in the first 5 results: recall at 5 is 0.8.",
    "vs": "Mean reciprocal rank also asks how high the right passage came. Recall at k only asks whether it is in the top k.",
    "test": "Work it out by hand from a list of ranks, and count a question whose passage was never found as 0.",
    "see": [
      "mean-reciprocal-rank",
      "rrf"
    ],
    "topics": [
      "evals",
      "llm"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "ai-eng-2026-12-23:recall-at-k"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "mean-reciprocal-rank",
    "term": "Mean reciprocal rank",
    "full": "",
    "topic": "evals",
    "local": true,
    "match": [
      "mean reciprocal rank"
    ],
    "short": "The average, over your test questions, of 1 divided by the rank of the first passage that answers each question. A question with no right passage in the results scores 0.",
    "more": "Rank 1 gives 1, rank 2 gives 0.5 and rank 4 gives 0.25. It rewards a right passage near the top, which matters when only the first few passages go to the model.",
    "ex": "Ranks 1, 4 and not found: (1 + 0.25 + 0) / 3, about 0.42.",
    "vs": "Reciprocal Rank Fusion has a similar name, but it merges the result lists of two searches into one list.",
    "test": "Divide by all the questions, also the ones whose passage was never found.",
    "see": [
      "recall-at-k",
      "rrf"
    ],
    "topics": [
      "evals",
      "llm"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "ai-eng-2026-12-23:mean-reciprocal-rank"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "eval-harness",
    "term": "Eval harness",
    "full": "the script that runs your evals",
    "topic": "evals",
    "local": true,
    "match": [
      "eval harness",
      "evaluation harness"
    ],
    "short": "A script that sends each test case through your AI system, grades every answer and reports the pass rate of each check.",
    "more": "Grade with code first, such as a phrase that must appear or a field that must be valid, and use an LLM judge only where meaning matters. Print the failures, not only the rates, so that you can read them. Run it on every change, and compare two versions on the same cases.",
    "ex": "30 cases, 3 checks each. Version A: 24 of 30 cite a source. Version B: 29 of 30.",
    "vs": "The eval set is the list of cases. The harness is the program that runs them and counts.",
    "test": "Write a small one in an interview: cases, a model function, checks, and a pass rate for each check.",
    "see": [
      "eval-set",
      "grader",
      "regression-set"
    ],
    "topics": [
      "evals"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "from": [
      "ai-eng-2026-12-23:eval-harness"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    }
  }
]);
