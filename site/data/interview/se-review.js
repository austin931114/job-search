// Solutions and forward deployed interview guide, part 2: the quick review and how to answer.
(function () {
  var G = window.INTERVIEW.se;

  G.ideas = [
    { imp: "more", t: "Ask before you show", d: "In a demo, a case or a design question, start with a question. A recruiter tells of one candidate whose code worked after 30 minutes. The answer was still no, because the task asked for questions first and this person went straight to the code. [[cresta]]" },
    { imp: "more", t: "Rehearse the round you act out", d: "In a survey of 103 pre-sales managers, 81% used a demo exercise. One wrote that it drives the decision more than anything else, and that many people shine in the interview and then do badly in the demo. [[survey]] Eightfold saw the same. [[pslc]] So speak out loud more than you read." },
    { imp: "more", t: "Two jobs, one family", d: "A solutions engineer helps win the customer's technical yes before the sale. A forward deployed engineer builds with the customer, mostly after it. Both are asked about customers. The forward deployed loop adds real coding and a vague problem to break down. [[tally firstround]]" },
    { imp: "more", t: "Get the rounds in writing", d: "Rounds differ between teams at the same company. OpenAI says so on its own page. [[openai]] After the recruiter call, ask for each round's length, who is in it, what to prepare, and whether AI tools are allowed." },
    { imp: "more", t: "Put the answer first", d: "Say the recommendation or the result in the first sentence. Then give the reason. Then stop, and let them ask for detail." },
    { imp: "more", t: "Bring a number", d: "AWS asks for metrics or data in answers. [[aws_hire]] Give each story one number that changed, and say how it was measured. If nobody measured it, say what you would measure now." },
    { imp: "more", t: "Raise your gap yourself", d: "In 34 of 76 candidate reports the answer was no, and 16 of those gave a clear reason. The most common one, 7 of 16, was a specific experience they did not have, such as pre-sales work or hands-on Linux. [[tally]] Find your gap in the posting. Name it early, with the closest thing you have done." },
    { imp: "more", t: "\"I don't know\" has a second half", d: "Say what you know. Say what you think, and how sure you are. Then say who you will ask and when they will hear back. Bluffing is worse than a gap, above all about security. [[kore1]]" },
    { imp: "more", t: "Show that you can take advice", d: "If they offer a practice run before the panel, take it. Eightfold saw it as a warning sign when people said no, and as a good sign when people took hard feedback well. [[pslc]] One hiring scorecard calls this the best single predictor of a good hire. [[scorecard]]" },
    { imp: "more", t: "Say \"I\" for what you did", d: "An interviewer can only credit you with what you did yourself. Say \"I\" for your decisions and \"we\" for the team's. Before each interview, write down three decisions that were yours." },
    { imp: "more", t: "Make it smaller, out loud", d: "Palantir's own advice is to deliver a working idea first and expand it afterwards. [[pal_open]] Say what the first version leaves out, and why that is safe." },
    { imp: "more", t: "The customer is several people", d: "One person uses it, one pays, and one can say no. They want different things. Name each of them, and answer each in their own terms. One hiring guide gives its demo panel three parts to play: a technical evaluator, the person with the budget, and a skeptic. [[quota]]" },
    { imp: "more", t: "Prepare three different \"why\" answers", d: "Why this kind of job, why this company, and why customers instead of a product team. They are three questions, so one answer does not cover them. Candidates at Stripe and Palantir say this was pressed hard. [[c_stripe ac_pal]]" },
    { imp: "more", t: "Behavioral questions are everywhere", d: "A former AWS architect describes a loop where three of five rounds are behavioral. [[raj]] At Palantir they sit inside the technical rounds. [[ac_pal]] Have six real stories ready before the first call." },
    { imp: "more", t: "A pilot needs an end", d: "Keep it to two to four weeks. Agree three or four written tests for success, one named person who judges them, and a date for the decision. [[kore1]] Without those it is a free trial that never ends." },
    { imp: "more", t: "Rules on AI tools differ", d: "Google allows no AI tools in interviews. [[google]] Anthropic allows none in live interviews unless it says so. [[anth_ai]] Datadog bans them live, but runs AI coding interviews for some roles. [[dd_ai]] Sierra expects you to use them in its build round. [[sierra]] Ask every time." },
    { imp: "less", t: "Working beats clever", d: "In a coding round or a take-home, get the simplest version running first. Then improve one thing at a time, so there is always something to show." },
    { imp: "less", t: "Ask what the pay rests on", d: "Many solutions engineer jobs split pay into a base and a variable part. Ask for the split, what the variable part is tied to, and how many people reached it last year. [[psc_pay]]" }
  ];

  G.patternLines = [
    { t: "A story: \"Tell me about a time...\" or \"Why...?\"", d: "Pick one real case. Say what changed in the first sentence, then how you did it." },
    { t: "A vague problem: \"How would you fix...?\"", d: "Say it back in one sentence. Ask who it hurts and what they would count as better. Then plan something small." },
    { t: "A push: \"It's too expensive\", or the demo breaks", d: "Do not answer yet. Ask what is behind it, then answer that." }
  ];

  G.symptoms = [
    { imp: "more", see: "\"Tell me about yourself.\"", check: "Can you be brief, and aim it at this job?", do: "Take 90 seconds. What you do, one result with a number, and why this job is next." },
    { imp: "more", see: "\"Why us?\"", check: "Do you know the product, and will you stay?", do: "Name one thing you tried in the product, and one customer it helps." },
    { imp: "more", see: "\"Demo anything you like.\"", check: "How you run a meeting. PostHog says it cares about how you deal with the customer, not what you demo.", s: "posthog", do: "Pick a product you know well. A day or two before, send the panel a made-up company and a role for each of them." },
    { imp: "more", see: "\"We already use a competitor.\"", check: "Do you stay curious, or do you attack?", do: "Ask what works, what does not, and why they took this meeting." },
    { imp: "more", see: "\"Can it do this?\"", check: "Are you honest, and do you look for the need behind the question?", do: "Say yes, no or partly first. Then ask what they need it for." },
    { imp: "more", see: "\"How would you cut the wait at a clinic?\"", check: "Can you break a vague problem into parts?", do: "Ask which wait they mean, who feels it, and how it is measured today." },
    { imp: "more", see: "\"How would you design this?\"", check: "Can you make decisions and explain what they cost? A list of products is not a design.", s: "exaws", do: "Ask about size, deadline, budget, and what they have today." },
    { imp: "more", see: "\"What was your part in that?\"", check: "Did you do the work?", do: "Name one decision that was yours, and the option you turned down." },
    { imp: "more", see: "\"What would you do differently?\"", check: "Do you learn from your own work?", do: "Name one real choice, what it cost, and what you do now instead." },
    { imp: "more", see: "\"You have never done this job.\"", check: "Do you know your own gap?", do: "Agree. Name the closest thing you have done. Say what you are doing about the rest." },
    { imp: "more", see: "\"What questions do you have for us?\"", check: "Are you already thinking about the work?", do: "Ask about the last deal or project that went badly, and why." },
    { imp: "less", see: "\"Now suppose the data is wrong.\"", check: "Can you change the plan without starting again?", do: "Say what still holds, what changes, and what you would check first." },
    { imp: "less", see: "\"Are you sure?\"", check: "Do you defend, give in, or check?", do: "Say how sure you are, and how you would test it in a minute." },
    { imp: "less", see: "Silence after your answer.", check: "Often nothing. Sometimes, whether you fill the gap with noise.", do: "Stop. Then ask, \"Does that answer it?\"" },
    { imp: "less", see: "\"Just give me a price.\"", check: "Do you know what is yours to answer? Price usually belongs to the account executive.", s: "quotain", do: "Say who gives the price and when. Ask what they are comparing it with." },
    { imp: "less", see: "\"Walk me through this code.\"", check: "How you read, not how fast.", do: "Say what goes in and what comes out before you read the middle." },
    { imp: "less", see: "\"What pay do you expect?\"", check: "Do you fit their range?", do: "Ask for the range first, and for the split between base and variable pay." }
  ];

  G.method = {
    intro: "In these interviews people listen for how you would sound in front of a customer. These steps keep you easy to follow. Use them for a story, a vague problem, a demo question or an objection.",
    steps: [
      { imp: "more", t: "Say it back", d: "One sentence, in your own words. It shows that you listened, and it catches a misunderstanding early." },
      { imp: "more", t: "Ask two or three questions", d: "Only ask what would change your answer. Who is it for? What would they count as better? What do they have today? What cannot change?" },
      { imp: "more", t: "Say your plan", d: "\"I'll cover the user, the first version and the main risk.\" Now they can follow you, or send you somewhere else." },
      { imp: "more", t: "Put the answer first", d: "Say the recommendation or the result, then the reason." },
      { imp: "more", t: "Give one real example", d: "A project you did, a test you ran, or the number you would check." },
      { imp: "more", t: "Say the limit", d: "What you left out, what you are not sure of, and what could go wrong." },
      { imp: "less", t: "Check", d: "\"Does that answer it?\" Or, \"Should I go deeper on the data or on the rollout?\"" }
    ],
    table: { title: "Fit the answer to the round", head: ["Round", "How long to talk", "What to say first"], rows: [
      ["Recruiter call", "1 to 2 minutes", "The result, in words that a person who is not an engineer can write down"],
      ["Hiring manager", "Up to about 3 minutes, then let them ask [[cresta]]", "Your decision, and why"],
      ["Discovery role-play", "One or two sentences, then a question", "A question about their work"],
      ["Demo", "Short parts, with a check after each one", "The result the user wants to see"],
      ["Vague problem", "The whole round, with a check every few minutes", "Who it is for, and the number that should move"],
      ["Design", "The whole round, as a conversation", "Size and limits, then a simple drawing"]
    ] },
    phrases: [
      "\"Let me say that back, to check I have it right.\"",
      "\"Before I answer, who feels this problem the most?\"",
      "\"What would you count as a success in three months?\"",
      "\"I'd start with the smallest version that one team can use.\"",
      "\"There are two ways to do this. I'd pick the first one, because...\"",
      "\"I'm leaving that out for now, because...\"",
      "\"I haven't used that. Here is how I would find out today.\"",
      "\"Is that the part that matters to you, or should I look somewhere else?\""
    ],
    tip: "Record one practice round. Count how long you talk before your first question. In a customer round, ask one within the first minute. A staffing firm that trains interviewers looks for exactly that. [[kore1]]"
  };
})();
