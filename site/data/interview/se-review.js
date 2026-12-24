// Solutions and forward deployed interview guide, part 2: the quick review and how to answer.
(function () {
  var G = window.INTERVIEW.se;

  G.ideas = [
    { same: "se#coding", imp: "more", t: "Ask before you show", d: "Start a demo, a case or a design with a question. One candidate had working code after 30 minutes and still got a no, because the task called for questions first. [[cresta]]" },
    { same: "se#demo", imp: "more", t: "Rehearse the round you act out", d: "In a survey published in 2023, about 71% of 103 pre-sales managers call a demo exercise a strong or a good sign. [[survey]] At Eightfold, people who had interviewed flawlessly often failed it. [[pslc]] So speak out loud more than you read." },
    { same: "se#loopfde", imp: "more", t: "Two jobs, one family", d: "A solutions engineer wins the customer's technical yes before the sale. A forward deployed engineer builds with the customer, mostly after it, so those interviews often add code and a vague problem. [[tally firstround]]" },
    { same: "sol-loop", imp: "more", t: "Get the rounds in writing", d: "Rounds differ between teams at one company, as OpenAI says itself. [[openai]] Ask for the length, the people, what to prepare, and the rule on AI tools." },
    { same: "se#manager", imp: "more", t: "Put the answer first", d: "Say the recommendation or the result in the first sentence. Then the reason. Then stop, and let them ask." },
    { same: "se#stories", imp: "more", t: "Bring a number", d: "AWS asks for metrics or data in answers. [[aws_hire]] Give each story one number, and say how it was measured." },
    { same: "hire#intro", imp: "more", t: "Raise your gap yourself", d: "When people say why they got a no, a missing experience comes first: 6 of 16. [[tally]] Find your gap in the posting. Name it early, with the closest thing you have done." },
    { same: "se#sa", imp: "more", t: "\"I don't know\" has a second half", d: "What you know, what you think and how sure you are, who you will ask, and when they will hear back. Bluffing is worse than a gap. [[kore1]]" },
    { same: "se#junior", imp: "more", t: "Show that you can take advice", d: "Take every practice run they offer. At Eightfold, saying no is a warning sign. [[pslc]] One hiring scorecard calls this the best single predictor of a good hire. [[scorecard]]" },
    { same: "se#manager", imp: "more", t: "Say \"I\" for what you did", d: "They can only credit you with what you did yourself. Before each interview, write down three decisions that were yours." },
    { same: "se#decomp", imp: "more", t: "Make it smaller, out loud", d: "Palantir's advice is a working idea first, and more afterwards. [[pal_open]] Say what the first version leaves out, and why that is safe." },
    { same: "se#demo", imp: "more", t: "The customer is several people", d: "One judges how it works, one pays, and one doubts. Some demo panels play these parts. [[quota]] Answer each in their own terms." },
    { same: "hire#manager", imp: "more", t: "Prepare three different \"why\" answers", d: "Why this kind of job, why this company, and why customers. One answer does not cover all three. Stripe and Palantir press hard on it. [[c_stripe c_palwhy]]" },
    { same: "se#stories", imp: "more", t: "Behavioral questions are everywhere", d: "A former AWS architect counts three of five rounds as behavioral. [[aws_hire26]] At Palantir they sit inside the technical rounds. [[ac_pal]] Have six real stories ready." },
    { same: "se#pilot", imp: "less", t: "A pilot needs an end", d: "Two to four weeks, three or four written tests, one named judge, and a date for the decision. [[kore1]] Without them it is a free trial that never ends." },
    { same: "sol-loop", imp: "more", t: "Rules on AI tools differ", d: "Google's hiring page allows none, but in May 2026 Google confirmed to Business Insider a test in which some software engineer candidates use Gemini in one round. [[google google_pilot]] Anthropic allows none live or at home, unless it says so. [[anth_ai]] Snowflake allows none in coding interviews, take-homes or written answers. [[snow_ai]] Sierra wants its software engineers to use them. [[sierra]] Ask every time." },
    { same: "se#leader", imp: "more", t: "Somebody senior will want to meet you", d: "34 of 54 jobs that print their steps name a founder or a leader, sometimes for the first call. [[tally]] Bring one opinion about their product and one good question." },
    { same: "se#coding", imp: "less", t: "Working beats clever", d: "In code or a take-home, get the simplest version running first. Then improve one thing at a time." },
    { same: "hire#expect", imp: "less", t: "Ask what the pay rests on", d: "Ask for the split between base and variable pay, and how the team did against its targets this year and last. [[psc_pay]]" }
  ];

  G.patternLines = [
    { t: "A story: \"Tell me about a time...\" or \"Why...?\"", d: "Pick one real case. Say what changed in the first sentence, then how you did it." },
    { t: "A vague problem: \"How would you fix...?\"", d: "Say it back in one sentence. Ask who it hurts and what they would count as better. Then plan something small." },
    { t: "A push: \"It's too expensive\", or the demo breaks", d: "Do not answer yet. Ask what is behind it, then answer that." }
  ];

  G.symptoms = [
    { same: "hire#intro", imp: "more", see: "\"Tell me about yourself.\"", check: "Can you be brief, and aim it at this job?", do: "90 seconds: what you do, one result, why this job." },
    { same: "hire#manager", imp: "more", see: "\"Why us?\"", check: "Do you know the product, and will you stay?", do: "One thing you tried, and one customer it helps." },
    { at: "discovery", imp: "more", see: "\"Demo anything you like.\"", check: "How you deal with a customer. PostHog says that it does not care what you demo.", s: "posthog", do: "Pick a product you know well. Send the panel a made-up company, and a role for each person." },
    { same: "se#objections", imp: "more", see: "\"We already use a competitor.\"", check: "Do you stay curious, or do you attack?", do: "Ask what works, what doesn't, and why they came." },
    { same: "se#demo", imp: "more", see: "\"Can it do this?\"", check: "Are you honest? Do you look for the need behind it?", do: "Yes, no or partly first. Then ask what it is for." },
    { same: "se#decomp", imp: "more", see: "\"How would you cut the wait at a clinic?\"", check: "Can you break a vague problem into parts?", do: "Ask which wait, who feels it, how it is measured." },
    { same: "design#structure", imp: "more", see: "\"How would you design this?\"", check: "Can you choose, and say what it costs? A list of products is not a design.", s: "exaws", do: "Ask about size, deadline, budget, and what they have today." },
    { same: "se#stories", imp: "more", see: "\"What was your part in that?\"", check: "Did you do the work?", do: "One decision of yours, and the option you dropped." },
    { same: "se#stories", imp: "more", see: "\"What would you do differently?\"", check: "Do you learn from your own work?", do: "One choice, what it cost, and what you do now." },
    { same: "se#junior", imp: "more", see: "\"You have never done this job.\"", check: "Do you know your own gap?", do: "Agree. Name the closest thing you have done." },
    { same: "hire#ask", imp: "more", see: "\"What questions do you have for us?\"", check: "Are you already thinking about the work?", do: "Ask which deal or project went badly, and why." },
    { same: "se#change", imp: "less", see: "\"Now suppose the data is wrong.\"", check: "Can you change the plan without starting again?", do: "Say what still holds, and what you'd check first." },
    { same: "network#limit", imp: "less", see: "\"Are you sure?\"", check: "Do you defend, give in, or check?", do: "Say how sure you are, and how you would test it." },
    { same: "se#demo", imp: "less", see: "\"Didn't your last release fix that?\"", check: "Do you bluff about something you never heard of?", s: "kore1", do: "Say that you don't know it, and when you'll have checked." },
    { at: "rounds-solutions", imp: "less", see: "Silence after your answer.", check: "Often nothing. Sometimes, whether you fill the gap with noise.", do: "Stop. Then ask, \"Does that answer it?\"" },
    { same: "se#objections", imp: "less", see: "\"Just give me a price.\"", check: "Whose question is it? Usually the account executive's.", s: "quotain", do: "Say who gives the price and when. Ask what they are comparing it with." },
    { at: "code-read", imp: "less", see: "\"Walk me through this code.\"", check: "How you read, not how fast.", do: "Say what goes in and out first, then the middle." },
    { same: "hire#expect", imp: "less", see: "\"What pay do you expect?\"", check: "Do you fit their range?", do: "Ask for the range, and for the split of base and variable pay." }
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
    tip: "Record one practice round. Count how long you talk before your first question. In a customer round, ask one within the first minute. A staffing firm that tells companies how to interview looks for exactly that. [[kore1]]"
  };
})();
