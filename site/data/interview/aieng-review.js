// Applied AI engineer interview guide, part 2: what to know first, and how to answer an AI question.
// Counts are ours, from the question bank in research_notes/Data AI interview question bank/ai-llm.md.
(function () {
  var G = window.INTERVIEW.aieng;
  G.ideas = [
    { same: "aieng#a-define", imp: "more", t: "Agents are the most asked topic.",
      d: "27 of the 119 questions in our bank ask how to design, build, limit or debug an agent, and all 7 AI engineer postings we read ask for agents in production [[bank]] [[depth]]. An **agent** is a model that picks its own next step and calls tools in a loop until the task is done." },
    { same: "aieng#a-define", imp: "more", t: "Start an agent answer by asking whether you need an agent at all.",
      d: "Anthropic's guide separates workflows (fixed steps that code decides) from agents (the model decides the steps), and advises the simplest solution that works, which may be no agent [[a_agents]]. Say which steps are fixed before you say which are left to the model." },
    { at: "agents", imp: "more", t: "Code makes the risky decisions, not the prompt.",
      d: "A step limit, a list of allowed tools, checks on each tool's input, and a person's approval before money moves or data is deleted. OWASP calls the failure **excessive agency**: too many tools, too many permissions, or too much freedom [[owasp06]]." },
    { same: "aieng#a-secure", imp: "more", t: "Treat every tool result and every retrieved document as untrusted input.",
      d: "A web page, an email or a PDF can carry instructions meant for the model. That is **indirect prompt injection** [[owasp01]]. Claude's tool docs say the same about tool results [[c_tools]]. Keep secrets and dangerous tools out of reach of any step that reads untrusted text." },
    { same: "aieng#r-debug", imp: "more", t: "RAG has two halves. Find out which half failed before you fix anything.",
      d: "**RAG** (retrieval-augmented generation) first finds passages, then asks the model to answer from them. If the right passage was not in the top results, it is a retrieval problem. If it was there and the answer is still wrong, it is a generation problem. 21 questions in our bank are about RAG [[bank]]." },
    { same: "aieng#r-defend", imp: "more", t: "Vector search alone misses exact codes and names.",
      d: "Keyword search (BM25) finds an exact string such as an error code; embeddings find meaning. Anthropic's test cut failed retrievals by 49% with contextual embeddings plus keyword search, and by 67% with reranking added [[a_retr]]. Foundry IQ (Azure AI Search) merges the two lists with reciprocal rank fusion [[az_rrf]]." },
    { same: "aieng#r-access", imp: "more", t: "Filter by the user's permissions before the model sees a passage.",
      d: "OWASP lists leaks between users who share one vector store as a top risk, and asks for the filter inside the search query, not after it [[owasp08]]. A prompt that says \"do not show HR files\" is not a permission check." },
    { same: "design#aieval", imp: "more", t: "\"How do you know it works?\" needs a test set built from real cases.",
      d: "Anthropic says 20 to 50 simple tasks drawn from real failures is a great start [[a_evals]]. Grade with code where you can, with a model where you must, and with people to check the model [[c_tests]]. 14 questions in our bank ask how to evaluate [[bank]]." },
    { same: "aieng#e-judge", imp: "more", t: "An LLM judge is a model too: check it against people before you trust its scores.",
      d: "Judges favor the first answer shown, longer answers, and their own style [[judge]]. OpenAI's guide says to check a judge's agreement with human labels before you scale it [[o_evals]]. No US candidate report in our bank names LLM as judge, but two of the postings we read do [[depth]]." },
    { at: "aicost", imp: "more", t: "Streaming changes the design.",
      d: "A proxy that buffers the reply, or a load balancer idle timeout, can break a streamed answer [[nginx]] [[alb]]. Checking an answer for safety is harder while it streams [[o_stream]]. Two design reports in our bank ask for streaming [[distyl_sr]] [[openai_app]]." },
    { at: "aicost", imp: "more", t: "Switching models at a rate limit is your own code.",
      d: "Claude's server-side fallback covers refusals only: a rate limit, an overload or a server error comes back as usual, with no fallback [[c_fallback]]. So the switch to a second model sits in your app, before the first token goes out." },
    { same: "aieng#d-cost", imp: "more", t: "Cost and latency: measure first, then cache, route and batch.",
      d: "Measure time to first token and the p95 (the time that 95 of 100 requests beat). Then reuse the long fixed part of the prompt with caching, send easy requests to a smaller model, and move work that can wait to the batch API at half price [[o_latency]] [[c_cache]] [[c_batch]]." },
    { same: "aieng#b-tokens", imp: "more", t: "Know the basics in plain words.",
      d: "Tokens, the context window, temperature, embeddings and what attention does: these were asked at Databricks, Cisco and others, often in the first technical call [[databricks]] [[cisco]]. Say each in two sentences with an example, not with formulas." },
    { same: "aieng#b-lab", imp: "less", t: "The model-lab math is rare outside model labs.",
      d: "LoRA math, quantization, speculative decoding, RoPE and RLHF variants came up in 3 of the 26 interview reports in our bank: an LLM core team at Capital One, and ML breadth rounds at Amazon and Microsoft [[capone]] [[amazon]] [[msft]]. Know one sentence on each, and study the math only for a model team." },
    { same: "aieng#b-sampling", imp: "more", t: "Check today's model facts before you quote one.",
      d: "On 2026-12-23: on the newer Claude API version, temperature, top_p and top_k are not accepted by any model [[c_sampling]]. OpenAI's self-serve fine-tuning shut down on 2026-12-15 [[o_optim]]. Say \"I would check the provider's page\" rather than quote an old number." },
    { same: "aieng#ps-nollm", imp: "more", t: "Be ready to say when an LLM is the wrong tool.",
      d: "An Autodesk interviewer asked a candidate to justify an LLM where simple rules could do [[autodesk]]. OpenAI's latency guide says to use application code when you already know the answer [[o_latency]], and Google's first rule of machine learning says not to be afraid to launch without it [[rulesml]]." },
    { same: "aieng#ps-intake", imp: "more", t: "For AI business roles: use cases, value, adoption and data rules.",
      d: "The AI business analyst and enablement postings ask for low-code agent building (5 of 5), prompting (4 of 5), testing AI output (4 of 5), and measuring value and governance (3 of 5 each) [[depth]]. Our bank has almost no question-level reports for these titles, so those topics are tagged from the postings." },
    { at: "project", imp: "more", t: "Have one AI project ready to walk through, with numbers.",
      d: "Project deep dives came up at Handshake, Distyl and Microsoft [[handshake]] [[distyl_sr]] [[msft]]. Say the problem, the design, how you tested it, one thing that failed, and what it cost per request or per user." }
  ];
  G.method = {
    intro: "Most AI questions are one of four kinds: explain a concept, design a system, debug a failure, or defend your own project. These seven steps work for all four. In a definition question, steps 1 and 2 take one sentence each.",
    steps: [
      { imp: "more", t: "Ask what is at stake.", d: "Who uses the answer, what a wrong answer costs, how fast it must be, and what data it may touch. A wrong refund costs more than a wrong summary, so it gets more checks." },
      { imp: "more", t: "Say the simplest design first.", d: "A single prompt, then fixed steps (a workflow), then RAG, then an agent. Say why you need the next step up before you take it [[a_agents]]." },
      { imp: "more", t: "Draw the flow.", d: "Input, then retrieval or tools, then the model, then the checks, then the output, with the logs at every step. Name the store for each thing you keep." },
      { imp: "more", t: "Put the controls in code.", d: "Permissions before retrieval, a step limit, allowed tools, schema checks on output, and a person's approval for actions that cannot be undone [[owasp06]]." },
      { imp: "more", t: "Say how you would test it.", d: "A test set from real cases, a grader for each check, and the score that blocks a launch [[a_evals]]." },
      { imp: "more", t: "Give cost and speed in numbers.", d: "Tokens per request, cost per task, time to first token and p95, then the levers you would pull first [[o_latency]]." },
      { imp: "less", t: "End with production.", d: "What you watch after launch, how users give feedback, and how you roll back a bad prompt or model change." }
    ],
    table: {
      title: "Which kind of AI question is it?",
      head: ["If they ask", "It is really about", "Start with"],
      rows: [
        ["\"What is RAG?\" or \"Define agentic.\"", "Whether you can explain it plainly", "Two sentences and an example, then stop and let them ask"],
        ["\"Design an assistant for claims or support.\"", "Choices and limits", "Ask what is at stake, then the simplest design"],
        ["\"It gives confident wrong answers.\"", "How you find the cause", "Split retrieval from generation with one check"],
        ["\"Walk me through your RAG project.\"", "Whether you can defend each choice", "The problem, then each choice with the number behind it"],
        ["\"How would you know it works?\"", "Evaluation", "A test set from real cases and the score that blocks a launch"]
      ]
    },
    phrases: [
      "Before I add an agent, can fixed steps do this?",
      "Let me split it: did retrieval find the right passage, or did the model misuse it?",
      "That check belongs in code, not in the prompt.",
      "I would not trust that judge's score until I compare it with about 50 human labels.",
      "Model names and prices change every few months, so I would check the provider's page before I quote one."
    ],
    tip: "Give a number you would measure for each claim: recall at 5, the pass rate on the test set, p95 time to first token, or cost per resolved ticket. A number shows that you have run the thing, and not only read about it."
  };
})();
