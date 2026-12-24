// Applied AI engineer interview guide, part 3d: AI product sense, and the AI business analyst and enablement topics.
// Row ids such as AI-047 are the rows of research_notes/Data AI interview question bank/ai-llm.md. Our bank has almost
// no question-level reports for AI business analyst and enablement titles, so those tags rest on the postings counted in
// job-postings-depth.md. Every company and number in an example is made up and was checked by hand.
(function () {
  var G = window.INTERVIEW.aieng;
  G.topics = (G.topics || []).concat([
    {
      id: "ps-nollm", group: "product", imp: "more",
      title: "When not to use an LLM, and how to prove it",
      why: "An Autodesk principal engineer asked a candidate to justify an LLM where if-else rules could map requests to an API call (AI-047) [[autodesk]]. BJAK's finance agent posting asks for judgment on AI against rules or human review, and 3 of the 7 AI engineer postings ask for it [[depth]]. Only 1 row in our count, but tagged More important because every other design answer depends on this judgment.",
      what: "Use plain code when the answer is already known or the rule is simple. Use an LLM when the input is messy language that rules cannot cover. Prove the choice by running both on the same test set and comparing accuracy, cost and speed.",
      terms: ["workflow-or-agent", "text-to-sql"],
      see: "design#t-agents",
      table: { head: ["Use rules or code when", "Use an LLM when"], rows: [
        ["The input is a form, a code or a fixed menu", "The input is free text in many forms"],
        ["A wrong answer is costly and the rule is clear, as in tax, refunds or access", "Some errors are acceptable, or a person checks"],
        ["You need the same output every time and an audit trail", "You need language: summarize, draft, or sort messy text"],
        ["The answer must come in a few milliseconds", "A second or more is fine"]
      ] },
      more: [
        "OpenAI's latency guide ends its list with \"don't default to an LLM\": use application code when you already know the answer [[o_latency]].",
        "Google's Rules of Machine Learning, rule 1: do not be afraid to launch without machine learning, because a simple heuristic can get about half of the gain [[rulesml]].",
        "A common middle path: the LLM turns free text into a structured request, and code does the rest, after checking the structure."
      ],
      breaks: [
        "Defending the LLM with \"it is more flexible\" and no numbers.",
        "Replacing a working rule with an LLM call that is slower, costlier and less predictable.",
        "Refusing an LLM even where rules would need hundreds of special cases."
      ],
      checks: [
        "Build the rule-based baseline first and score it on the test set.",
        "Compare accuracy, cost per request and p95 latency for both.",
        "Count the cases that the rules cannot handle. That is the LLM's job."
      ],
      q: "Your text-to-SQL feature uses an LLM. Couldn't simple if-else rules have mapped the requests to an API call?",
      a: "Maybe, and I would want to know that with numbers. I would start by looking at real requests. If most of them are a handful of fixed shapes, such as sales for a region and a month, rules or a simple form would be cheaper, faster and fully predictable, and I would use them.\n\nThe LLM earns its place when the requests vary more than rules can cover: different wordings, follow-up questions, filters in any order, and names of tables that people do not know. Then the honest test is a bake-off. I take a few hundred real requests with the right query or API call for each, run the rule-based version and the LLM version, and compare the share correct, the cost per request and the p95 latency.\n\nOften the answer is both. Rules handle the common shapes instantly, and the LLM only turns the rest into a structured request that code checks before running. Then I would show the numbers: how many requests each path handled, and how often each was right.",
      short: "Maybe, and I would settle it with numbers. If most real requests are a few fixed shapes, rules are cheaper, faster and fully predictable, so I would use them; the LLM earns its place when wording, follow-ups and filters vary too much. I would run both on a few hundred real requests and compare the share correct, the cost and the p95 latency. Often the answer is both.",
      points: ["**Numbers decide.** Settle rules against the LLM with data, not with \"it is more flexible\".", "**Rules for fixed shapes.** If most requests are a handful of shapes, rules are cheaper, faster and fully predictable.", "**LLM for variety.** It earns its place with varied wordings, follow-ups, filters in any order, and unknown table names.", "**Bake-off.** Run both on a few hundred real requests and compare share correct, cost per request and p95 latency.", "**Often both.** Rules take the common shapes, and the LLM turns the rest into a structured request that code checks."],
      basis: "know",
      next: [
        { q: "How do you keep a text-to-SQL feature safe?", a: "Run the queries as a read-only user, allow only certain tables, add a row limit and a timeout, check the SQL before it runs, and show the query to the user." },
        { q: "What if the business wants AI because it sounds good?", a: "Give the cost and the accuracy of each option, from the bake-off, and let them decide on that. Offer the LLM where it clearly wins." }
      ],
      s: "o_latency rulesml autodesk"
    },
    {
      id: "ps-metrics", group: "product", imp: "more",
      title: "Success metrics for an AI feature, and fixing one that users call useless",
      why: "Asked as how to define success metrics for an AI feature (credited to Perplexity), how to fix a tutor feature that users call useless and how to fix confident wrong answers (credited to Google DeepMind and Google), and how to measure an LLM project's efficiency and quality (NVIDIA) (AI-103, AI-112, AI-107, AI-110) [[aced_ai]] [[aced_pm]]. 9 rows in our count are product sense, most of them for product manager titles [[bank]], and 3 of the 5 AI business postings ask for measuring value [[depth]]. Opinion questions come up in the same rounds: Autodesk asked for a candidate's overall vision for AI (AI-045) [[autodesk]], and a prep guide credits Anthropic with asking which generative AI skills will matter next year (AI-104) [[aced_ai]].",
      what: "Pick one success metric that shows the user's job got done, a few guardrail metrics that must not get worse, and the quality and cost numbers under them. When users call a feature useless, find out who and why before you change the model.",
      terms: ["guardrail-metric", "ab-test", "error-analysis"],
      see: "se#t-value",
      table: { head: ["Layer", "Example for an AI writing assistant (made up)"], rows: [
        ["The user's goal", "A first draft that is sent with few edits"],
        ["Success metric", "Share of drafts sent with less than 20% of the text changed"],
        ["Guardrails", "Complaints, factual errors found in review, time to first token"],
        ["Quality and cost underneath", "The test set pass rate, and the cost per accepted draft"]
      ] },
      more: [
        "Adoption counts too, but it is not success. Microsoft's Copilot usage report separates enabled users (who have a license) from active users (who tried a feature), and divides them for an active users rate [[m365_usage]].",
        "A metric can rise for a bad reason, such as chats that end faster because users gave up. Read samples next to the numbers."
      ],
      breaks: [
        "Using thumbs up as the main metric.",
        "Measuring usage and calling it value.",
        "Fixing \"useless\" with a bigger model before reading what users tried to do."
      ],
      checks: [
        "Write the metric so that anyone could compute it from the logs.",
        "Split it by kind of user and by task. An average can hide a group that never succeeds.",
        "Read 30 sessions that users rated badly."
      ],
      q: "Users call your AI feature useless. How do you find out why, and how would you show that it got better?",
      a: "First I would find out who says it and what they were trying to do. I would read thirty or so sessions that ended badly, and split the usage by kind of user and kind of task. Usually \"useless\" is a few specific problems: the feature does the wrong job, it is wrong too often on one kind of question, it is too slow, or people do not know what to ask it.\n\nThen I would define success as the user's job done, not as usage. For a drafting feature, that might be the share of drafts sent with few edits. Next to it go guardrail numbers that must not get worse, such as errors found in review, complaints and response time, and under it the test set pass rate and the cost per successful task.\n\nI fix the biggest problem first, check it on the test set, and then run an A/B test on the success metric. If one group still fails, I would rather narrow the feature to what it does well than widen it.",
      short: "I read about thirty sessions that ended badly and split usage by kind of user and task, because \"useless\" is usually a few specific problems. Then I define success as the user's job done, such as the share of drafts sent with few edits, not as usage, with guardrails like errors and response time. I fix the biggest problem, check it on the test set, and A/B test the success metric.",
      points: ["**Who and why.** Read about thirty bad sessions, and split usage by kind of user and kind of task.", "**Specific problems.** Wrong job, wrong too often on one question type, too slow, or users unsure what to ask.", "**Job done, not usage.** Measure the user's goal, such as the share of drafts sent with few edits.", "**Guardrails and cost.** Errors found in review, complaints and response time must not worsen; track pass rate and cost per successful task.", "**Prove the fix.** Fix the biggest problem, check it on the test set, then A/B test the success metric."],
      basis: "know",
      next: [
        { q: "What is your vision for AI in this product?", a: "Give one view and tie it to their product. For example: models are moving from answering questions to doing work inside the tools people already use, under a person's control, so the hard part becomes checking that work. Then name one job in their product where that saves users time, how you would prove it, and what you would not automate." },
        { q: "How do you measure whether an LLM project is efficient?", a: "Cost and time per successful task, not per call, next to quality on the test set. A cheaper model that fails more often can cost more per success." },
        { q: "Which generative AI skills will matter most next year?", a: "Name three and say why: building evals, because every change needs proof; designing agents and tools with clear limits, because models now take actions; and controlling cost and speed, because usage grows fast. A fourth is the habits of distributed systems, such as timeouts, retries and fallbacks, because model calls are slow and often fail [[elicit]]." }
      ],
      s: "m365_usage aced_pm aced_ai autodesk elicit"
    },
    {
      id: "ps-prompt", group: "product", imp: "more",
      title: "Writing a prompt as a skill: structure, examples, output format and testing",
      why: "A prompt-writing task was part of ServiceNow's campus online test, Tredence asked for a detailed prompt for a complex case written live (AI-050, AI-062), and making output more creative is credited to Google and Apple (AI-108) [[servicenow]] [[tredence]] [[aced_pm]]. 4 of the 5 AI business postings ask for prompting, and NICE asks for writing and improving prompts that shape agent behavior [[depth]].",
      what: "A good prompt gives the role, the task, the context it needs, the rules, the output format and a few examples, in a clear order. It is written for a test set, not for one example, and it is changed only when the test set shows the change helps.",
      terms: ["system-prompt", "structured-outputs", "genai-prompt"],
      table: { head: ["Part", "What to write"], rows: [
        ["Role and goal", "Who the model acts as, and what a good result is"],
        ["Context", "The facts it needs, with long documents near the top [[c_prompt]]"],
        ["Rules", "What it must and must not do, and what to do when unsure"],
        ["Output format", "The exact format, ideally a JSON Schema that the API enforces [[o_struct]]"],
        ["Examples", "3 to 5 varied examples, each wrapped in tags such as `<example>` [[c_prompt]]"]
      ] },
      ex: {
        label: "A prompt skeleton for sorting support emails (made-up company)",
        code: [
          "You sort customer emails for the claims team at Northfield Home Insurance.",
          "",
          "<rules>",
          "- Choose exactly one category: new_claim, claim_status, billing, complaint, other.",
          "- If an email asks about two things, choose the one that needs action first.",
          "- If you are not sure, choose other and say why in \"note\".",
          "- Never promise a payment or a date.",
          "</rules>",
          "",
          "<examples>",
          "<example>",
          "Email: \"A tree fell on my garage last night. What do I do?\"",
          "Answer: {\"category\": \"new_claim\", \"urgent\": true, \"note\": \"\"}",
          "</example>",
          "<example>",
          "Email: \"Why did my premium go up by $40 this month?\"",
          "Answer: {\"category\": \"billing\", \"urgent\": false, \"note\": \"\"}",
          "</example>",
          "</examples>",
          "",
          "Return only JSON with the keys category, urgent and note.",
          "",
          "<email>",
          "{email_text}",
          "</email>"
        ].join("\n"),
        note: "A real version would have 3 to 5 examples, including an angry email and one about two topics, and would be scored on about 30 labeled emails before and after every change."
      },
      more: [
        "Claude's docs: be clear and direct, as if briefing a brilliant new employee with no context, and use examples that are relevant, varied and wrapped in tags. They suggest 3 to 5 examples for best results [[c_prompt]].",
        "Before you write a prompt, have success criteria, a way to test them, and a first draft. Some problems, such as latency or cost, are easier to fix by choosing another model [[c_promptov]].",
        "In a live prompt-writing round, ask whether they want the plan or the prompt first. If they say \"write it now\", give the plan in one sentence and start typing, in this order: role, rules, output format, examples, then the slot for the input.",
        "When the prompt itself is graded, spelling and format count. Read it once before you hand it over, and check that tag names and JSON keys are spelled the same everywhere, because a misspelled key breaks the code that reads the answer."
      ],
      breaks: [
        "A wall of text with the rules buried in the middle.",
        "Examples that are all alike, so the model copies their surface.",
        "\"Return JSON\" with no schema, and then parsing chatty output.",
        "Fixing one failing example with a rule that breaks five others."
      ],
      checks: [
        "Run the prompt on 20 to 50 test cases before and after each change.",
        "Ask a colleague to follow the prompt by hand. If they are confused, the model will be too [[c_prompt]].",
        "Parse every output against the schema in a test."
      ],
      q: "Write a prompt, live, for a model that sorts customer emails. Talk me through it.",
      a: "I would start with the goal and the output, because those decide everything else. The model sorts emails for a claims team into five categories and returns JSON with the category, an urgent flag and a short note. I would write that format first, and if the API supports structured outputs, enforce it with a schema.\n\nThen the rules: exactly one category, which one wins when an email asks about two things, what to do when unsure, which is to choose other and say why, and what it must never do, such as promise a payment. Clear rules for the edge cases matter more than clever wording.\n\nThen three to five examples, chosen to be different: a new claim, a billing question, an angry complaint, an email about two topics. I wrap them in tags so the model can tell them apart from the instructions. The email itself goes at the end, in its own tags.\n\nLast, I say how I would test it: thirty real emails with the right labels, accuracy per category, and no prompt change unless that number improves.",
      short: "I start with the goal and the output: five categories, and JSON with the category, an urgent flag and a note, enforced by a schema if the API allows. Then the rules: exactly one category, which one wins when an email has two topics, choose \"other\" when unsure, and never promise a payment. Then three to five varied examples in tags, and the email last. I test on thirty labeled emails.",
      points: ["**Goal and output first.** Five categories, JSON with category, urgent flag and note, enforced by a schema where possible.", "**Edge-case rules.** One category, which one wins for two topics, \"other\" when unsure, and never promise a payment.", "**Varied examples.** Three to five different examples, such as an angry complaint and a two-topic email, wrapped in tags.", "**Email last.** Put the email at the end, in its own tags.", "**Test it.** Thirty labeled real emails, accuracy per category, and no change unless that number improves."],
      basis: "know",
      next: [
        { q: "The prompt works on your examples but fails on real emails. Why?", a: "The examples are too alike or too clean. Add real, messy cases to the test set and to the examples, and check each category's accuracy, not the average." },
        { q: "How do you get the model to say it is unsure?", a: "Give it a way out in the format, such as a category for unclear cases with a note, and include an example of an unclear email." },
        { q: "Would you ask for reasoning before the answer?", a: "For hard judgments it can help. Put the reasoning in a separate field so code can ignore it, and test whether it helps enough to pay for the extra tokens." },
        { q: "The interviewer cuts in: \"Don't explain, just write it.\" What do you do?", a: "Say the plan in one sentence and start typing the skeleton, talking only when you make a choice they may question. Leave two minutes at the end to read it once for spelling, and for names that must match, such as the JSON keys. One reported interviewer marked spelling mistakes down [[tredence]]." }
      ],
      s: "c_prompt c_promptov o_struct servicenow tredence"
    },
    {
      id: "ps-intake", group: "product", imp: "more",
      title: "Use case intake and prioritization (AI business analyst and enablement)",
      why: "Our bank has almost no question-level reports for AI business analyst and enablement titles, so this tag rests on the postings: 3 of 5 ask for discovery, requirements and workshops (QTS, ELLKAY, NICE), and all 5 ask for building, configuring or testing agents [[depth]]. Tagged More important because discovery is the core skill those postings name, but it is not checked against interview reports.",
      what: "Intake is how ideas for AI use cases come in and get sorted. You ask every idea the same questions, score value against effort and risk, and pick a few to pilot, each with a baseline and a success measure.",
      table: { head: ["Question for each idea", "Why it matters"], rows: [
        ["What task, who does it, how often, and how long it takes now", "It is the baseline for value, such as hours saved a week"],
        ["What data it touches, and how sensitive it is", "It decides the risk review and which tools are allowed"],
        ["What a wrong answer costs, and who checks the output", "It decides how much a person stays in the loop"],
        ["Whether an existing tool can do it (an assistant, a low-code agent, a form)", "It avoids building what you can configure"]
      ] },
      more: [
        "Score each idea on value (hours or money), effort (whether the data is ready, whether a tool exists, how much integration it needs) and risk (data sensitivity, the cost of a wrong answer). Do high value, low effort, low risk first.",
        "A made-up example: 40 people each spend 2 hours a week on meeting notes. If an assistant halves that, the team saves 40 hours a week, about 2,000 hours over 50 working weeks. At a loaded cost of $60 an hour, that is $120,000 a year, before license and support costs.",
        "Low-code tools change the effort side. Microsoft Copilot Studio is a low-code tool for building agents and workflows that connect to company data and are published to the channels people already use [[copilot_studio]]."
      ],
      breaks: [
        "Starting with the most exciting idea instead of the most valuable one.",
        "No baseline, so nobody can prove the pilot saved anything.",
        "Leaving the data and risk questions until after the build."
      ],
      checks: [
        "Every idea has a baseline number before it is approved.",
        "Every pilot has an end date, a success measure, and a decision at the end."
      ],
      q: "Fifty teams want AI tools. How would you decide which use cases to do first?",
      a: "I would set up one intake form, so every idea answers the same questions: what task, who does it, how often and how long it takes today, what data it touches, what a wrong answer would cost, and who would check the output. That gives me a baseline and a risk level for each idea.\n\nThen I would score them on three things: value, such as hours saved a month; effort, such as whether the data is ready and whether an existing assistant or a low-code agent can already do it; and risk, from the data's sensitivity and the cost of mistakes. High value, low effort and low risk go first. High-risk ideas wait for a proper review, whatever their value.\n\nI would pick three or four for pilots, each with a small group, an end date and one success measure tied to the baseline, such as time per task. At the end of each pilot, we decide to scale it, change it or stop it. I would share the scores openly, so teams whose ideas wait know why.",
      short: "One intake form asks every idea the same questions: the task, who does it, how often and how long, what data it touches, and what a wrong answer costs. I score each on value, effort and risk, and do high value, low effort, low risk first, while high-risk ideas wait for review. Three or four pilots each get an end date and one success measure tied to the baseline.",
      points: ["**One intake form.** Task, who, how often, how long, data touched, cost of a wrong answer, and who checks output.", "**Score three things.** Value in hours saved, effort including whether an existing tool can do it, and risk from data and mistakes.", "**Order.** High value, low effort and low risk go first; high-risk ideas wait for a proper review.", "**Pilots with an end.** Three or four pilots, each with a small group, an end date and a measure tied to the baseline.", "**Decide and share.** At the end, scale, change or stop each pilot, and share the scores openly."],
      basis: "frame",
      next: [
        { q: "How do you turn time saved into money?", a: "Hours saved times a loaded hourly cost, minus license, build and support costs. Say it is an estimate, and check it after the pilot against the real numbers." },
        { q: "A team insists its idea is urgent. What do you do?", a: "Run it through the same questions quickly. If it really is high value and low risk, it moves up. If not, show them the score and what would change it." }
      ],
      s: "depth copilot_studio"
    },
    {
      id: "ps-rollout", group: "product", imp: "more",
      title: "Rolling out an enterprise assistant: adoption, training and return on investment",
      why: "From the postings, not from interview reports: QTS asks for scaling Microsoft 365 Copilot, prompt coaching and adoption measures, Leidos for responsible AI adoption, and ELLKAY for time saved, throughput and cost avoided [[depth]]. Our bank has no question-level report for these titles. That is a limit of the search, not proof that interviews skip it, so the postings set the tag: More important for AI business and enablement interviews.",
      what: "A rollout moves from a pilot group to everyone in waves, with training, a champion in each team, and numbers for adoption and value. Licenses that nobody uses are the most common waste.",
      terms: ["use-case-adoption"],
      table: { head: ["Stage", "What you measure"], rows: [
        ["Pilot, one or two teams", "Time per task against the baseline, errors, and what people use it for"],
        ["Waves, team by team", "Enabled users against active users, and the active rate [[m365_usage]]"],
        ["Steady state", "Value per active user, cost per license, and support tickets"]
      ] },
      more: [
        "Microsoft's Copilot usage report gives enabled users, active users and the active users rate over the last 7, 28, 90 or 180 days, usually within 48 hours [[m365_usage]].",
        "Adoption needs teaching: short sessions built on each team's own tasks, a page of good prompts for their work, and a champion they can ask.",
        "A made-up return on investment: 500 licenses at $30 a month cost $180,000 a year. If 300 people are active and each saves 1 hour a week for 50 weeks at $60 an hour, that is 15,000 hours, or $900,000. If only 100 are active, the saving is $300,000, so the active rate drives the case."
      ],
      breaks: [
        "Buying licenses for everyone on day one.",
        "Counting active users as value.",
        "One generic training session, with no examples from the team's own work."
      ],
      checks: [
        "Track the active rate per team each month, and move unused licenses.",
        "Measure the baseline task again after three months."
      ],
      q: "How would you roll out an AI assistant to a 2,000-person company and show that it was worth it?",
      a: "I would not start with everyone. I would begin with a pilot of two or three teams whose tasks suit it, measure time per task before and during, and collect what people actually use it for. That gives me real examples and a first number for time saved.\n\nThen I would roll out in waves, team by team. Each wave gets a short training session built on that team's own tasks, a page of good prompts for their work, and a champion inside the team. The data rules come first: which data the assistant may reach, and what people must not paste into it.\n\nFor the numbers, I keep adoption apart from value. Adoption is enabled users against active users, and the active rate per team, which the admin reports usually give. Value is time saved per active user against the baseline, turned into money and compared with the license cost. If a team's active rate stays low after training, I move its licenses to a team that wants them. I report both numbers every month.",
      short: "I start with a pilot of two or three teams and measure time per task before and during. Then I roll out in waves, each with training on the team's own tasks, a page of good prompts and a champion, after setting the data rules. I keep adoption, which is enabled against active users, apart from value, which is time saved per active user against license cost, and move unused licenses.",
      points: ["**Pilot first.** Two or three suitable teams, with time per task measured before and during.", "**Waves with support.** Team by team, with training on their own tasks, a page of good prompts and a champion.", "**Data rules first.** Say which data the assistant may reach, and what people must not paste into it.", "**Adoption apart from value.** Enabled against active users is adoption; time saved per active user, in money, against license cost is value.", "**Act monthly.** Move licenses from teams whose active rate stays low after training, and report both numbers monthly."],
      basis: "frame",
      next: [
        { q: "Adoption is stuck at 30%. What do you do?", a: "Ask some of the people who stopped, in short interviews, then fix the top reason: no clear use in their job, poor answers on their data, or not knowing how to ask. Then train on their own tasks." },
        { q: "How do you stop people pasting company data into public AI tools?", a: "Give them an approved tool that is easy to use, block or warn on the unapproved ones, and say plainly which data may go where. In Microsoft tools, data policies can block risky connectors [[pp_dlp]]." }
      ],
      s: "m365_usage pp_dlp depth"
    },
    {
      id: "ps-govern", group: "product", imp: "more",
      title: "Governance and data risk: who may use what, and what must be reviewed",
      why: "Asked as how to balance speed against safety and when to delay a launch (credited to OpenAI, for a product manager), as designing an AI system that screens resumes (credited to Microsoft), and in Handshake's question on keeping personal data from an outside provider (AI-113, AI-111, AI-007) [[aced_pm]] [[handshake]]. An Altimetrik question on governance in the product lifecycle is undated and left out of our count (AI-081) [[bank]]. 4 of the 7 AI engineer postings and 3 of the 5 AI business postings ask for governance, privacy or human oversight [[depth]].",
      what: "AI governance is the set of rules for which AI tools and data may be used, which uses need a review, who is accountable, and how the results are checked over time. It works best as a few clear gates in the normal product process, not as a separate committee for everything.",
      terms: ["model-risk", "human-approval", "audit-log"],
      table: { head: ["Gate", "Question", "Example of a control"], rows: [
        ["Data", "What data may this tool see?", "Data classes (public, internal, confidential, personal) mapped to approved tools, and Power Platform data policies that block connectors [[pp_dlp]]"],
        ["Use", "Is this a high-risk use, such as hiring, credit or health?", "A review before launch, with a bias test and a person in the loop"],
        ["Launch", "Does it pass its test set and its bars?", "A launch checklist with named owners"],
        ["Running", "Is it still working?", "Monitoring, an audit log, and a review every quarter"]
      ] },
      more: [
        "NIST's AI Risk Management Framework 1.0 (January 2023) arranges the work in four functions, govern, map, measure and manage, with govern running through the other three [[nist_rmf]]. NIST released a draft update on 2026-12-09 under a new name, the Super Intelligence Risk Management Framework (SI RMF 2.0), with comments due by 2027-02-08 [[nist_page]], and a generative AI profile, AI 600-1, in July 2024 [[nist_genai]].",
        "Hiring tools carry legal rules. New York City's Local Law 144 bars using an automated employment decision tool unless it had a bias audit within a year, a summary of the audit is posted, and notices are given [[nyc_aedt]]. US federal guidelines have long treated a selection rate below four-fifths (80%) of the highest group's rate as evidence of adverse impact [[cfr1607]]. On 2026-12-08 the EEOC voted to rescind those selection standards, the four-fifths rule among them. The change takes effect 30 days after it appears in the Federal Register, so check its status before you quote the rule [[eeoc_ugesp]].",
        "A made-up check of the four-fifths rule: 30 of 100 applicants in group A pass a screen, and 18 of 100 in group B. B's rate is 18% against 30%, a ratio of 0.6, which is below 0.8, so the screen needs a review.",
        "OWASP's sensitive information disclosure entry asks for least-privilege access to data, and for cleaning sensitive data out before it is used for training [[owasp02]]."
      ],
      breaks: [
        "A policy document that nobody reads, with no gate in the real process.",
        "Reviewing every use the same way, so low-risk ideas wait for months.",
        "Launching a hiring or credit tool with no bias test.",
        "No owner after launch."
      ],
      checks: [
        "Keep one list that maps each AI use to a risk level and its gates.",
        "For a hiring tool, compute pass rates by group and the four-fifths ratio before launch and every quarter.",
        "Check that every AI feature in production has an owner, an audit log and a last review date."
      ],
      q: "An executive wants to launch an AI resume screener next week. How do you handle the risk, and would you ever delay the launch?",
      a: "I would treat it as high risk, because it affects who gets a job, and hiring has legal rules. Before launch I would want four things.\n\nFirst, a fairness test: run the screener on past applicants, compute the pass rate for each group, and compare them. US guidelines have long treated a rate below four-fifths of the top group's as a sign of adverse impact, though the EEOC voted in December 2026 to drop that rule, and some cities, such as New York, require a bias audit and notices before such a tool is used. Second, a person in the loop: the tool ranks or flags, but a recruiter makes every rejection. Third, data rules: only the fields needed, no protected traits, and a provider whose retention terms legal has approved. Fourth, an owner, an audit log of every recommendation, and a review each quarter.\n\nYes, I would delay the launch if the fairness test fails or the legal review is not done, and I would say so plainly, with the numbers. I would offer a smaller first step, such as using it only to sort applications while people decide, until the review is finished.",
      short: "I treat it as high risk, because it affects who gets a job, and hiring has legal rules. Before launch I want a fairness test of pass rates by group on past applicants, a recruiter making every rejection, data rules with no protected traits, and an owner with an audit log. Yes, I would delay if the fairness test fails or legal review is not done, and offer a smaller first step meanwhile.",
      points: ["**High risk.** It affects who gets a job, and hiring has legal rules.", "**Fairness test.** Compare pass rates by group on past applicants; the EEOC voted in December 2026 to drop the four-fifths rule.", "**Person decides.** The tool ranks or flags, but a recruiter makes every rejection.", "**Data and ownership.** Only needed fields, no protected traits, approved retention terms, an owner, an audit log and quarterly reviews.", "**Delay if needed.** Delay if the fairness test fails or legal review is unfinished, and offer a smaller first step."],
      basis: "know",
      next: [
        { q: "Where do governance checks fit in the product process?", a: "As a few gates in the normal flow: a data check at intake, a risk review for high-risk uses before the build, a launch checklist, and a review after launch. NIST's govern, map, measure and manage functions are a common frame [[nist_rmf]]." },
        { q: "How do you keep low-risk ideas from waiting on reviews?", a: "Sort uses by risk at intake. Low-risk uses with approved tools and no sensitive data get a light, fast path, and only high-risk uses get the full review." },
        { q: "How do you balance speed against safety?", a: "Agree the launch bars in advance, so the decision is about numbers, not pressure. If a bar is not met, ship a smaller version with more human checks, rather than nothing or everything." }
      ],
      s: "nist_rmf nist_page nist_genai nyc_aedt cfr1607 eeoc_ugesp owasp02 pp_dlp aced_pm"
    }
  ]);
})();
