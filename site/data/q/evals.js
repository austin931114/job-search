// Quiz questions, primary topic Testing AI assistants. Original practice questions written from the source in s.
// Fields: see demo.js. None is an employer's interview question.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ev-01",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "A team wants to test its new support assistant. It plans to write 500 test cases first, and that will take two months. What do you suggest?",
    "o": [
      "Do it as planned. With fewer than 500 cases, the result means nothing, and nobody in the company will believe it",
      "Start this week with 20 to 50 real questions, first the ones that went wrong, and add more as you go",
      "Leave the tests out, and let the first customers report what is wrong",
      "Let a model invent 500 cases tonight, and start with those tomorrow"
    ],
    "a": [
      1
    ],
    "e": "Anthropic's guide says that 20 to 50 simple tasks from real failures are a great start. Early changes have large effects, so even a small set shows them. Later, when the improvements get smaller, the set has to grow.",
    "w": [
      "A small set can't show small differences. But early on, the differences are large.",
      "",
      "Then customers find the mistakes, and nobody knows if a fix broke something else.",
      "Invented cases alone miss the odd things that real people write. Start with real ones. A model can write variants of them later, and a person checks those."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-01"
    ]
  },
  {
    "id": "ev-02",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "An agent does its task right in 75% of its runs. A customer runs it three times a day. On how many days does everything go right?",
    "o": [
      "On about 75% of the days",
      "On about 98% of the days",
      "On about 42% of the days",
      "On about 25% of the days"
    ],
    "a": [
      2
    ],
    "e": "All three runs must be right: 0.75 x 0.75 x 0.75 is about 42%. This is called pass^k. The other number, 98%, is the chance that at least one of three runs is right, and it is called pass@k. For a customer who relies on every answer, the first one counts.",
    "w": [
      "This is the number for one run. The day has three.",
      "This is the chance that at least one of the three runs is right.",
      "",
      "This is the chance that one single run goes wrong."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-02"
    ]
  },
  {
    "id": "ev-03",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "q": "A phone assistant should pass difficult calls on to a person. The team tests it with 60 calls that must be passed on, and it gets 58 right. In real use, it passes on nearly every call. What was wrong with the test?",
    "o": [
      "It had no calls that the assistant should have handled alone",
      "It had only 60 calls, and for a result like this it needed at least 600",
      "58 of 60 was too low, and they should have waited until all 60 were right",
      "Real customers are harder to understand than the calls in a test"
    ],
    "a": [
      0
    ],
    "e": "If you test only one side, the assistant gets better at only one side. The easiest way to win this test is to pass on every call. So put both kinds in: calls that must go to a person, and calls that must not.",
    "w": [
      "",
      "With 600 of the same kind, the result would look just as good.",
      "Even 60 of 60 would not have shown the problem.",
      "Perhaps. But this test could not see it, because one half was missing."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-03"
    ]
  },
  {
    "id": "ev-04",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "The assistant of a gym writes: \"I've paused your membership until March.\" What do you check to decide if this test case passed?",
    "o": [
      "If the sentence is friendly, clear and without mistakes",
      "If the assistant called the right tool, in the right order",
      "If the same sentence comes back when you run it again",
      "If the membership in the system is now paused until March"
    ],
    "a": [
      3
    ],
    "e": "What counts is the state of the system at the end, not what the assistant says about it. Anthropic's guide calls this the outcome. The text and the steps are worth a look as well, but after that.",
    "w": [
      "A friendly sentence about a pause that never happened is the worst case.",
      "It can call the right tool with the wrong month.",
      "Two different sentences can both be right.",
      ""
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-04"
    ]
  },
  {
    "id": "ev-05",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "q": "A second model grades the answers of your assistant, and says that 95% are good. Customers complain every day. What do you do first?",
    "o": [
      "Take a larger model as the judge, because a larger one makes fewer mistakes",
      "Let two people who know the work grade 50 of the same answers, and compare",
      "Raise the goal from 95% to 99%, so that the team works harder",
      "Trust the number, because a few customers always complain, whatever a company does"
    ],
    "a": [
      1
    ],
    "e": "A model that grades has to be checked against people who know the work. Where the two disagree, the instructions for the judge are often too loose. Make them clearer, and compare again. Read some of the complaints as well: perhaps your test has no cases like them.",
    "w": [
      "It may be just as wrong in another way. First you need something to compare it with.",
      "",
      "A higher goal on a wrong scale is still on a wrong scale.",
      "When the customers and the number disagree, check the number first."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-05"
    ]
  },
  {
    "id": "ev-06",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "On a test with 60 questions, the old version gets 50 right and the new one gets 52. The team wants to announce the improvement. What do you say?",
    "o": [
      "\"Two more right answers are an improvement. Let's announce it today, and test again later.\"",
      "\"Let's run the new version a few more times, until it gets clearly more than 52 of the questions right.\"",
      "\"Two more could be luck. Let's read the questions where they differ, and add more.\"",
      "\"A test with 60 questions can never show a difference.\""
    ],
    "a": [
      2
    ],
    "e": "The two versions may differ on only a few questions, and a few can fall either way by chance. Read those first: did the new one break something that worked? Anthropic's guide says that small sets are enough while the effects are large, and that small effects need larger sets.",
    "w": [
      "The next run may show the opposite, and then you have to take it back.",
      "That only picks the luckiest run.",
      "",
      "It can show a large one, such as 35 against 52."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-06"
    ]
  },
  {
    "id": "ev-07",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "q": "You keep 80 cases that have always worked. After a change, 77 of them pass. New questions get better answers than before. What do you do now?",
    "o": [
      "Run the three again, read the ones that still fail, and decide before you release the change",
      "Release it, because 96% is a very good result for an assistant like this one",
      "Take the three cases out of the set, because they are old and the new answers are better",
      "Release it on Friday evening, when only a few people use it"
    ],
    "a": [
      0
    ],
    "e": "This is a regression set. It asks one question: does everything that worked still work? So it should stay close to 100%. Run the three a few times more, because one miss can be chance. If they keep failing, something broke. Perhaps it is harmless. But somebody has to read them and decide.",
    "w": [
      "",
      "For hard, new questions it would be. For cases that always worked, it is a warning.",
      "Then the set shows only what you would like to see.",
      "The mistake stays the same, and fewer people are there to repair it."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-07"
    ]
  },
  {
    "id": "ev-08",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "An assistant passes a question on to a person when it is not sure enough. The customer says: \"At most 2% of the answers that it gives alone may be wrong. Within that, it should answer as many as possible.\" Which setting do you suggest?",
    "x": "Passes on     Answers alone     Wrong\nif below      (of 1,000)        among those\n\n0.5           800               40\n0.7           600                5\n0.9           300                1",
    "o": [
      "0.5, because it answers the most questions alone, and that is what they asked for",
      "0.7, because 5 of 600 is less than 1%, and it still answers 600",
      "0.9, because it makes the fewest mistakes, and that is what the customer wants",
      "None of them, because all three are above 2%"
    ],
    "a": [
      1
    ],
    "e": "0.5 has 40 wrong of 800, and that is 5%. 0.7 has 5 of 600. The true rate is then probably between 0.4% and 1.9%, so it keeps the limit with a little room. With 12 wrong of 600 you would be exactly at 2%, and the true rate could be 3.5%. 0.9 makes fewer mistakes, but then people must answer 700 questions. Also ask what a wrong answer costs. The limit should come from there.",
    "w": [
      "40 of 800 is 5%, more than twice the limit.",
      "",
      "It keeps the limit, but it answers only half as many as 0.7.",
      "0.7 and 0.9 are both below 1%."
    ],
    "s": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
    "from": [
      "se-fde:ev-08"
    ]
  },
  {
    "id": "ev-09",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "q": "One of your 40 test cases fails with every version, whatever you change. What do you check first?",
    "o": [
      "If a larger and more expensive model can solve it, and what that would cost",
      "If you can take it out without anybody noticing",
      "If the instructions for the assistant are long and detailed enough",
      "If the case itself is right: the question, the expected answer, and the check that compares them"
    ],
    "a": [
      3
    ],
    "e": "When a case never passes, the case itself is often broken: the question is unclear, the expected answer is out of date, or the check is too strict. Anthropic's guide has a good test for this. Would two people who know the work reach the same verdict? Could they pass it themselves?",
    "w": [
      "Perhaps. But a broken case stays broken with every model.",
      "Then you may lose a case that shows a real gap.",
      "You would change the assistant before you know if the test is right.",
      ""
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-09"
    ]
  },
  {
    "id": "ev-10",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "A customer asks: \"How do you know that your assistant is good enough for us?\" Which answer is strongest?",
    "o": [
      "\"It uses the newest model, and this model leads most of the public rankings.\"",
      "\"Our whole team tried it for a week, with all kinds of questions, and everybody was surprised how good it felt.\"",
      "\"We took 50 of your real questions. It gets 44 right and passes 4 on to a person. Here are the 2 it got wrong.\"",
      "\"It can't make things up, because it answers only from your own documents.\""
    ],
    "a": [
      2
    ],
    "e": "Their questions, a number, and the mistakes on the table. OpenAI's guide warns against \"it seems like it's working\" as a way to test. A ranking tells you how a model does on other people's questions.",
    "w": [
      "Rankings use general tasks, and not this customer's questions.",
      "Nobody can repeat a feeling next month, after a change.",
      "",
      "It can still misread a document, or use an old one. Never promise this."
    ],
    "s": "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
    "from": [
      "se-fde:ev-10"
    ]
  },
  {
    "id": "ev-11",
    "t": "evals",
    "topics": [
      "evals"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "q": "The new version gets 2 more of 100 questions right. Each answer costs three times as much, and takes 9 seconds and not 3. What do you do?",
    "o": [
      "Take it, because two more right answers are worth any price, and nobody minds six seconds more",
      "Test with more questions. Then show all three numbers, and ask the customer what matters",
      "Keep the old one, because cheaper and faster is always better",
      "Take it, and talk about the price with the customer as soon as the first bill has arrived"
    ],
    "a": [
      1
    ],
    "e": "First, 2 more of 100 can be luck. Test with more questions before anybody pays three times as much. If the gain is real, right answers, time and cost belong in one table. For a legal question, two more right answers of 100 may be worth it. On the phone, nine seconds of silence are too long. If only some questions need the better version, send only those there. Anthropic's guide lists speed and cost per task next to the error rate, as things that a fixed set of test cases can track.",
    "w": [
      "Not if the customer hangs up before the answer comes.",
      "",
      "Sometimes one wrong answer costs more than a thousand slow ones.",
      "Tell them before. A surprise on the bill costs more trust than a slow answer."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "se-fde:ev-11"
    ]
  }
]);
