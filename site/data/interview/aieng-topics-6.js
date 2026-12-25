/* Applied AI engineer guide, more questions about agents, written 2026-12-23.
 *
 * Seven questions that candidates reported in 2025 and 2026 and that the guide could not answer yet: LangChain and
 * LangGraph, the words apart (generative AI, workflow, agent, tool, skill, harness), one agent or several, MCP against
 * tool calling, wrong tool calls, a context that is too long, and how to test an agent. The counts and the method are
 * in research/57-more-questions-ai-engineer-2026-12-23.md. Facts come from official documentation and engineering
 * posts, read on 2026-12-23. Every code example was run with python3 -I. Companies and numbers in the examples are
 * made up. */
(function () {
  var G = window.INTERVIEW.aieng;
  var OURS = "Our counts (this site's research)";
  var CAND = "Candidate reports and interview pages, cited for what was asked";
  var DOC = "Provider and framework documentation (read 2026-12-23)";
  var GUIDE = "Engineering guides and security lists";
  var PH = "https://prachub.com/interview-experiences/";
  G.sources = Object.assign(G.sources || {}, {
    bank2: { g: OURS, t: "Our second count: questions from AI engineer interview reports of 2025 and 2026 (read 2026-12-23)", u: "https://github.com/austin931114/job-search/blob/main/research/57-more-questions-ai-engineer-2026-12-23.md" },
    n_millennium: { g: CAND, t: "Millennium AI engineer interview with LangGraph questions (July 2026)", u: PH + "millennium-ai-engineer-interview-with-an-ai-project-deep-dive-and-langgraph-questions-33002" },
    n_tredence: { g: CAND, t: "Tredence senior AI engineer interview on an agent project (July 2026)", u: PH + "tredence-senior-ai-engineer-interview-on-an-agentic-ai-project-5209" },
    n_accenture_ops: { g: CAND, t: "Accenture LLM operations interview with CrewAI questions (December 2025)", u: "https://www.geeksforgeeks.org/interview-experiences/accenture-final-interview-experience-for-llm-operations-engineer-experienced-selected/" },
    n_infosys_gen: { g: CAND, t: "Infosys generative AI engineer interview (January 2026)", u: PH + "infosys-generative-ai-engineer-interview-on-vector-embeddings-and-model-evaluation-15609" },
    n_jpm: { g: CAND, t: "J.P. Morgan software engineer interview, four rounds from system design to RAG (August 2026)", u: PH + "j-p-morgan-software-engineer-ii-interview-experience-four-rounds-from-system-design-to-rag" },
    n_langchain: { g: CAND, t: "LangChain AI engineer interview with a customer case and production questions (October 2026)", u: PH + "music-store-agent-case-and-langgraph-production-questions-36128" },
    n_ant: { g: CAND, t: "Ant Group agent developer interview, in Chinese (April 2026)", u: "https://www.nowcoder.com/discuss/877151327091027968" },
    n_antpage: { g: CAND, t: "Ant Group AI agent interviews, a page with many reports, in Chinese (2025)", u: "https://www.nowcoder.com/enterprise/931/interview?page=1" },
    n_apple: { g: CAND, t: "Apple machine learning engineer interview on agents (August 2026)", u: PH + "apple-machine-learning-engineer-interview-experience-agentic-ai-virtual-onsite-rejected" },
    n_harvey: { g: CAND, t: "Harvey AI agent interview with a small RAG system in a notebook (August 2026)", u: PH + "harvey-ai-agent-interview-experience-three-rounds-and-a-frustrating-empty-office" },
    n_alibaba: { g: CAND, t: "Alibaba (Taobao and Tmall) AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/23798/interview" },
    n_jd: { g: CAND, t: "JD AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/151/interview?page=1" },
    n_infosys_mcp: { g: CAND, t: "Infosys AI engineer interview on RAG, Python and MCP security (September 2026)", u: PH + "infosys-ai-engineer-interview-on-rag-python-and-mcp-security-15608" },
    n_mastercard: { g: CAND, t: "Mastercard AI engineer interview, one candidate (September 2026)", u: "https://leetcode.com/discuss/post/8539984/mastercard-ai-engineer-interview-experie-u5ak/" },
    n_meituan: { g: CAND, t: "Meituan AI application interviews, a page with reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/179/interview?pageSource=5011" },
    n_ey: { g: CAND, t: "EY AI engineer interview with RAG, MCP and vector search latency (July 2026)", u: PH + "ey-ai-engineer-interview-with-rag-mcp-and-vector-search-latency-39555" },
    n_googletools: { g: CAND, t: "Google applied AI engineer interview on agent runtimes, context and tools (October 2026)", u: PH + "agent-runtimes-context-management-and-tool-reliability-36130" },
    n_sierra: { g: CAND, t: "Sierra software engineer interview with a history to cut to a token limit (October 2026)", u: "https://www.aced.io/experiences/sierra-ai-software-engineer-interview-435f27" },
    n_mercor: { g: CAND, t: "Mercor software engineer interview with short LLM questions (September 2026)", u: PH + "mercor-software-engineer-interview-experience-applied-ai-tech-screen-with-an-async-refund-debugging-question-and-rapid-fire-llm-questions" },
    n_pinduoduo: { g: CAND, t: "Pinduoduo AI agent interview, in Chinese (September 2026)", u: "https://juejin.cn/post/7682634449857544219" },
    n_tencent: { g: CAND, t: "Tencent AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/138/interview" },
    k_lgraph: { g: DOC, t: "LangGraph: the graph API (state, nodes, edges, reducers)", u: "https://docs.langchain.com/oss/python/langgraph/graph-api" },
    k_products: { g: DOC, t: "LangChain: frameworks, runtimes and harnesses", u: "https://docs.langchain.com/oss/python/concepts/products" },
    k_crew: { g: DOC, t: "CrewAI: introduction (crews and flows)", u: "https://docs.crewai.com/en/introduction" },
    k_skills: { g: DOC, t: "Claude API: Agent Skills", u: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview" },
    k_deep: { g: DOC, t: "LangChain: Deep Agents overview", u: "https://docs.langchain.com/oss/python/deepagents/overview" },
    k_lcmulti: { g: DOC, t: "LangChain: multi-agent patterns", u: "https://docs.langchain.com/oss/python/langchain/multi-agent" },
    k_mcptools: { g: DOC, t: "Model Context Protocol 2026-07-28: tools", u: "https://modelcontextprotocol.io/specification/2026-07-28/server/tools" },
    k_opus56: { g: DOC, t: "Claude API: migration guide for Claude Opus 5.6 (thinking and tool choice)", u: "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide" },
    k_toolsearch: { g: DOC, t: "Claude API: the tool search tool", u: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool" },
    k_ofunc: { g: DOC, t: "OpenAI API: function calling", u: "https://developers.openai.com/api/docs/guides/function-calling" },
    a_multi: { g: GUIDE, t: "Anthropic: how we built our multi-agent research system (2025)", u: "https://www.anthropic.com/engineering/multi-agent-research-system" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "a-graph", group: "agents", imp: "more",
      title: "LangChain, LangGraph and the parts of a graph",
      why: "19 reports of our second count ask about LangChain, LangGraph or CrewAI [[bank2]]. Millennium asked what the first two are [[n_millennium]], Tredence when to use each [[n_tredence]], and Accenture what CrewAI is made of [[n_accenture_ops]].",
      what: "LangChain gives you ready parts: models, tools and a finished agent loop. LangGraph is the layer below, where you draw the steps yourself as a graph with a shared state. LangChain's agents run on LangGraph.",
      terms: ["ai-agent", "agentic-loop", "workflow-or-agent", "tool-use"],
      see: "aieng#t-a-design",
      table: { head: ["Word", "What it is", "Example"], rows: [
        ["State", "The shared data of one run", "Messages, notes, a counter"],
        ["Node", "A function: reads the state, does one step, returns what changed", "\"search\", \"write\""],
        ["Edge", "What runs next: fixed, or decided by a function", "Two notes? Write. Otherwise search again"],
        ["Reducer", "How a new value joins the old one. Without it, the new value replaces the old", "Add the note to the list"],
        ["Checkpoint", "The state, saved after each step", "Continue after a crash, or wait for a person's yes"]
      ] },
      more: [
        "LangChain sorts the tools into three kinds. Frameworks give you parts (LangChain, CrewAI, OpenAI Agents SDK, LlamaIndex). Runtimes keep long runs alive (LangGraph, Temporal). Harnesses are finished agents that you configure (Claude Agent SDK, Deep Agents) [[k_products]].",
        "In LangGraph, nodes that run at the same time share one step, called a super-step. That is where reducers matter: two nodes add to the same list in one step [[k_lgraph]].",
        "CrewAI thinks in roles. A crew is a team of agents with tasks, and a flow is the fixed process around it, with events and state [[k_crew]].",
        "Old tutorials use `create_react_agent`. Since version 1.0 (October 2025), the function is LangChain's `create_agent`, and it runs on LangGraph [[lc_agents lg_overview]]. You give it a model, a prompt, tools and middleware. A tool is a Python function marked `@tool`, and its docstring tells the model what it does. Middleware is code that runs around each model or tool call. It can limit the calls, summarize older turns, or ask a person before the actions you choose (`HumanInTheLoopMiddleware`) [[lc_agents]].",
        "**Compile first.** You compile a LangGraph graph before you run it. Compiling checks the structure, for example that there is a starting point and that every edge leads to a node that exists. It is also where you attach the checkpointer [[k_lgraph]].",
        "**Have one agent of your own ready:** what it did, why you used a framework or a plain loop, and how you traced and tested it. One candidate's interviews at LangChain itself were about debugging, tracing and testing, more than about the inside of a framework [[lc_fde]]."
      ],
      ex: { label: "The idea of a graph without the library: state, nodes, a deciding edge, a reducer (tested with python3 -I)", code: "END = \"end\"\n\ndef run(nodes, edges, reducers, state, start, max_steps=10):\n    name = start\n    for _ in range(max_steps):\n        for key, new in nodes[name](state).items():          # a node returns only what it changed\n            join = reducers.get(key)\n            state[key] = join(state[key], new) if join else new     # no reducer: overwrite\n        go = edges[name]\n        name = go(state) if callable(go) else go             # a fixed edge, or a function that decides\n        if name == END:\n            return state\n    raise RuntimeError(\"step limit reached\")\n\nPAGES = [\"Refunds take 5 days.\", \"Gift cards are not refunded.\"]\n\ndef search(s):\n    return {\"notes\": [PAGES[s[\"round\"] ] ], \"round\": s[\"round\"] + 1}\n\ndef write(s):\n    return {\"answer\": \" \".join(s[\"notes\"])}\n\nnodes = {\"search\": search, \"write\": write}\nedges = {\"search\": lambda s: \"write\" if len(s[\"notes\"]) >= 2 else \"search\", \"write\": END}\nstart = {\"notes\": [], \"round\": 0}\n\nprint(run(nodes, edges, {\"notes\": lambda old, new: old + new}, dict(start), \"search\")[\"answer\"])\n# Refunds take 5 days. Gift cards are not refunded.\ntry:\n    run(nodes, edges, {}, dict(start), \"search\")             # without the reducer, each note overwrites the last\nexcept IndexError:\n    print(\"never two notes, so it searched past the last page\")", note: "This shows what LangGraph does for you, and it is not LangGraph code. The second run has no reducer: each note replaces the one before, the edge never sees two notes, and the search runs past the last page." },
      breaks: [
        "**Naming the library without the need.** For one model call and two tools, a plain loop is shorter and easier to debug.",
        "**\"LangGraph is the new LangChain.\"** They are two layers. LangChain's ready agent runs on LangGraph.",
        "**Forgetting the reducer.** If two parallel nodes write to the same field, the run stops with an error. If they run one after the other, the later value replaces the earlier one, and nobody tells you."
      ],
      checks: [
        "Draw the graph of an agent you know: nodes, edges, state.",
        "Say in one sentence what you would lose without the framework.",
        "Kill a run in the middle and continue it from the checkpoint."
      ],
      q: "What is the difference between LangChain and LangGraph, and when do you use which?",
      a: "They are two layers. LangChain gives me ready parts: one way to call many models, tools, connections to data, and a finished agent loop. LangGraph is the layer below. There I draw the steps myself, as a graph. LangChain's own agent runs on it.\n\nA graph has a state, nodes and edges. The state is the shared data of the run, like the messages and a counter. A node is a normal function. It reads the state, does one step, and returns what changed. An edge says what comes next. It can be fixed, or a function can decide, for example \"not enough notes, so search again\".\n\nOne detail matters: the reducer. Normally a new value replaces the old one. A reducer adds it, for example to a list. You need that when two nodes run at the same time.\n\nWhen do I use which? For a simple agent with a few tools, LangChain's ready loop, or even my own loop. I take LangGraph when some steps must be fixed, when a person has to approve something in the middle, or when a long run must survive a crash.",
      short: "They are two layers. LangChain gives ready parts: models, tools and a finished agent loop. LangGraph is below it: I draw the steps as a graph with a shared state, nodes that do one step, and edges that decide what comes next. A simple agent runs fine on LangChain or on my own loop. I take LangGraph for fixed steps, a person's approval in the middle, or runs that must survive a crash.",
      points: [
        "**Two layers.** LangChain has the ready parts, and its agent runs on LangGraph.",
        "**State, nodes, edges.** Shared data, functions that do one step, and the rule for what comes next.",
        "**Reducer.** It says how a new value joins the old one, for example by adding to a list.",
        "**Checkpoints.** The state is saved, so a run can pause for a person or continue after a crash.",
        "**Not always.** For one model call and two tools, a plain loop is easier to debug."
      ],
      basis: "know",
      next: [
        { q: "How does a conditional edge work?", a: "It's a function that gets the state and returns the name of the next node. For example, if there are fewer than two notes, go back to search, otherwise go to write. I always add a counter to the state, so a loop has an end." },
        { q: "How do you pause for a person's approval?", a: "The graph stops before the risky step and saves its state. The person sees what is about to happen, says yes or no, and the run continues with the answer. That can be hours later, because the state is in a database and not in memory. In LangGraph, `interrupt()` stops the run and `Command(resume=...)` hands the answer back. The node then starts again from its first line, so what stands before the pause must be safe to repeat [[lg_interrupts]]." },
        { q: "And CrewAI?", a: "CrewAI starts from roles: a researcher, a writer, a reviewer, each with a goal and tasks. That's quick for a prototype. For production, I care more about control over each step, the logs and the limits. So I'd check if its flows give me that, or I'd use a graph." },
        { q: "Would you build your own framework?", a: "Not a framework. But I'd write the loop myself if the agent is small, because it's maybe fifty lines and I can see everything. I'd use a library when I need saved state, pauses and parallel steps. Those parts are hard to get right." },
        { q: "How do LangChain, LangGraph and LangSmith fit together?", a: "LangChain gives the ready-made agent. LangGraph is the layer under it for state and control flow, and it also works without LangChain [[lg_overview]]. LangSmith is the tool for tracing and evaluation: it records every model call and tool call of a run, and it scores runs, on saved examples before you ship (offline) or on real traffic (online) [[ls_eval]]." },
        { q: "What stops a LangChain agent from looping forever?", a: "A step limit. The default of 9,999 steps is far higher than most tasks need, so I set a lower one, or use `ModelCallLimitMiddleware`. [[lc_agents]]" },
        { q: "A customer wants to leave LangSmith for another tracing tool. What do you say?", a: "I ask why first: cost, a rule, or a tool they already run. Then I list what has to move, such as traces, test sets and graders, and what they would lose." }
      ],
      s: "bank2 n_millennium n_tredence n_accenture_ops k_products k_lgraph k_crew lg_overview"
    },

    {
      id: "a-kinds", group: "agents", imp: "more",
      title: "Generative AI, agent, workflow, tool, skill, harness: the words apart",
      why: "18 reports of our second count ask for a difference between two of these words [[bank2]]: agentic against generative AI at Infosys [[n_infosys_gen]], a skill against an agent at J.P. Morgan [[n_jpm]], deep agents and the harness at LangChain [[n_langchain]].",
      what: "Generative AI makes something from a prompt. An agent uses such a model to reach a goal: it picks the next step, uses tools, looks at the result, and goes on. The other words are parts of that.",
      terms: ["ai-agent", "workflow-or-agent", "tool-use", "agentic-loop", "foundation-model"],
      see: "aieng#t-a-design",
      table: { head: ["Word", "In one sentence", "In a support team"], rows: [
        ["Generative AI", "A model makes text, images or code", "Draft a reply to this mail"],
        ["Workflow", "The steps are fixed in code, and a model does some of them", "Sort the mail, look up the order, draft a reply"],
        ["Agent", "The model chooses the next step until the goal is reached", "\"Solve this ticket\""],
        ["Tool", "A function that the model may ask for", "Find an order, start a refund"],
        ["Skill", "Instructions and files that are loaded when the task needs them", "How we write refund letters"],
        ["Harness", "The program around the model: loop, tools, memory, limits, rights", "What stops the agent after 20 steps"]
      ] },
      more: [
        "Anthropic draws the line like this: in a workflow, the paths are written in code. In an agent, the model directs its own steps and tools. Their advice is to take the simplest thing that works [[a_agents]].",
        "A skill is a folder. The agent always sees only its name and a short description, about 100 tokens. It reads the instructions when the task fits, and further files only when it needs them [[k_skills]]. So fifty skills cost little, but fifty long instructions in the prompt would cost a lot.",
        "A deep agent is an agent made for long work. It writes a plan, keeps notes in files, and gives parts of the work to helpers [[k_deep]]."
      ],
      breaks: [
        "**\"Agentic is just better AI.\"** It's a different job. An agent acts, so its mistakes have effects: a wrong refund, not only a wrong sentence.",
        "**Calling everything an agent.** If the steps are always the same, it's a workflow. Saying so shows judgment.",
        "**Definitions without an example.** Take one case and walk it through all the words."
      ],
      checks: [
        "Explain all six words with one example from your own work.",
        "Name one task where you would refuse to build an agent.",
        "Say what the harness does when the model is wrong."
      ],
      q: "What is the difference between generative AI and agentic AI?",
      a: "Generative AI makes something. I give it a prompt, and I get a text, an image or code. Then it stops, and a person decides what to do with it.\n\nAgentic AI uses such a model to reach a goal. It decides the next step, calls a tool, looks at the result, and decides again. So for a customer mail, generative AI writes a draft. An agent looks up the order, checks the refund rule, starts the refund if it's allowed, and then writes the reply.\n\nThat changes the risk. A bad draft is a bad sentence. A bad action is money sent to the wrong person. So an agent needs things that a chatbot doesn't: a list of allowed tools, a limit on steps, a person's yes for risky actions, and a log.\n\nBetween the two is the workflow. The steps are fixed in code, and a model does some of them. I like that for tasks that always go the same way, because it's cheaper and easier to test. I only use an agent when I can't write down the steps in advance.",
      short: "Generative AI makes something from a prompt, like a draft, and then stops. Agentic AI uses such a model to reach a goal: it picks a step, calls a tool, looks at the result and goes on. Because it acts, it needs allowed tools, a step limit, approval for risky actions and a log. If the steps are always the same, I build a fixed workflow, because it's cheaper and easier to test.",
      points: [
        "**Generative AI makes.** A prompt goes in, a text or image comes out, and a person decides what to do.",
        "**An agent acts.** It chooses the next step and uses tools until the goal is reached.",
        "**A workflow is in between.** Fixed steps in code, and a model does some of them.",
        "**The risk changes.** A wrong action costs more than a wrong sentence, so an agent needs limits, approval and a log.",
        "**Simplest first.** Use an agent only when you can't write down the steps."
      ],
      basis: "know",
      next: [
        { q: "What is the difference between a skill and an agent?", a: "The agent does the work. A skill is knowledge for the agent: a folder with instructions and maybe scripts, for example how we write a contract summary. The agent loads it when the task fits. So one agent can have many skills, and a skill does nothing alone." },
        { q: "And between a skill and a tool?", a: "A tool is a function with inputs and a result, like \"find order\". A skill tells the agent how to do a job, and may say which tools to use in which order. If something must always happen exactly the same way, I put it into code, so into a tool." },
        { q: "What is a harness?", a: "Everything around the model: the loop, the tools, the memory, the limits and the rights. The same model can do much better in a good harness. When an agent fails, I look there first: was the tool result readable, was the context full, was the error passed back?" },
        { q: "Would you build a travel booking as an agent?", a: "Only a part of it. Searching and comparing is open, so an agent fits. Paying is fixed and risky, so that's code, with a clear yes from the user. I'd also set a limit on steps and cost, and a way to a person." }
      ],
      s: "bank2 n_infosys_gen n_jpm n_langchain a_agents k_skills k_deep"
    },

    {
      id: "a-multi", group: "agents", imp: "more",
      title: "One agent or several, and how they work together",
      why: "17 reports of our second count ask about several agents [[bank2]]: when at Apple [[n_apple]] and Ant Group [[n_ant]], and whose answer wins in a conflict at JD [[n_jd]]. At Harvey, the lesson was the opposite: a design with many agents where one was enough [[n_harvey]].",
      what: "Start with one agent and good tools. Several agents pay when parts of the work are independent, or when one context can't hold everything. They cost many more tokens, and the hard part is what they pass to each other.",
      terms: ["ai-agent", "agentic-loop", "context-window", "workflow-or-agent"],
      see: "aieng#t-a-design",
      table: { head: ["Pattern", "How it works", "Good for"], rows: [
        ["A lead with helpers", "The lead gives out tasks, helpers send back short results", "Research, several sources at the same time"],
        ["Handoff", "One agent passes the whole conversation to another", "Support that goes from sales to billing"],
        ["Router", "One step sorts the request, then one agent does it", "Clear groups of requests"],
        ["Maker and checker", "One writes, another checks against a list", "Code, contracts, anything with a clear test"],
        ["One agent with skills", "One conversation, knowledge loaded when needed", "Most cases. Try this first"]
      ] },
      more: [
        "Anthropic measured both sides. A lead with helpers beat a single agent by 90.2% on their own research test. But such systems used about 15 times the tokens of a chat, a single agent about 4 times. They call it a poor fit when all agents need the same context, or when the parts depend on each other, as in most coding [[a_multi]].",
        "Their first versions started 50 helpers for a simple question, or two helpers did the same work. The cure was a clear task for each: the goal, the form of the result, the tools and sources, and where the task ends [[a_multi]].",
        "LangChain's docs say it too: one agent with the right tools and prompt can often reach similar results [[k_lcmulti]].",
        "Where to split? By context, not by team. If two parts need the same facts, keep them together. An Alibaba candidate split by business area and team, and that was turned down [[n_alibaba]]."
      ],
      ex: { label: "A lead with three helpers, one fails, and the answer says what is missing (tested with python3 -I)", code: "import asyncio\n\nasync def worker(task):                            # a subagent: its own context, one task, a short result back\n    await asyncio.sleep(0.01)                      # stands for its model and tool calls\n    if task == \"prices\":\n        raise TimeoutError(\"price service did not answer\")\n    return {\"task\": task, \"finding\": f\"notes on {task}\", \"source\": f\"{task}.md\"}\n\nasync def lead(tasks, at_once=3, seconds=5):\n    slots = asyncio.Semaphore(at_once)             # at most this many workers at a time\n    async def one(task):\n        async with slots, asyncio.timeout(seconds):\n            return await worker(task)\n    done = await asyncio.gather(*(one(t) for t in tasks), return_exceptions=True)\n    good = [r for r in done if not isinstance(r, Exception)]\n    missing = [t for t, r in zip(tasks, done) if isinstance(r, Exception)]\n    return good, missing                           # only the lead writes the answer\n\ngood, missing = asyncio.run(lead([\"features\", \"prices\", \"support\"]))\nprint([r[\"source\"] for r in good], \"missing:\", missing)\n# ['features.md', 'support.md'] missing: ['prices']", note: "The helpers are fake. Each one gets one task and sends back a short result with its source. The semaphore limits how many run at the same time, and each has 5 seconds. A failed helper becomes an entry in `missing`, so the final text can say \"no prices found\"." },
      breaks: [
        "**Many agents because it sounds advanced.** Say first why one agent is not enough. If you can't, use one.",
        "**Helpers that write to the same place.** Two of them change the same file or record. Let helpers read, and let one place write.",
        "**Passing on the whole conversation.** Send the task and get back a short result with its source. Otherwise you pay for everything twice."
      ],
      checks: [
        "Run the same 20 tasks with one agent and with several. Compare quality, time and tokens.",
        "Let one helper fail on purpose. Does the final answer say what is missing?",
        "Read what each helper was asked to do. Could two of them do the same work?"
      ],
      q: "When would you use several agents instead of one, and how do they work together?",
      a: "I start with one agent. It has the whole context, it's cheaper, and it's much easier to debug.\n\nI split when I have a reason. One reason is independent work: research on five competitors can run five times at once. Another is context: if one part reads 50 pages, a helper can read them and send back ten lines. A third is rights, so the part that reads mail can't also send money.\n\nMy usual form is a lead with helpers. The lead makes the plan and gives each helper a clear task: the goal, the sources, the form of the answer, and where to stop. Helpers don't talk to each other. They send back a short result with the source, and only the lead writes the final answer or changes data.\n\nIf two results don't agree, the lead compares the sources, and a fixed rule decides, for example the order system beats a mail. If that's not possible, it shows both to a person.\n\nAnd I check that it pays. Several agents can use many times more tokens, so I run the same tasks with one agent and compare.",
      short: "I start with one agent: it has the whole context, and it's cheaper and easier to debug. I split for a reason: independent work that can run at the same time, a part that would fill the context, or separate rights. Then a lead gives each helper a clear task, gets back a short result with its source, and only the lead writes. It can cost many times more tokens, so I compare both.",
      points: [
        "**One agent first.** It has the whole context, and it's cheaper and easier to debug.",
        "**Split for a reason.** Independent work, too much to read, or separate rights.",
        "**A clear task for each helper.** Goal, sources, form of the answer, and where to stop.",
        "**One writer.** Helpers read and report, and the lead changes data.",
        "**Conflicts need a rule.** Say which source wins, or show both to a person."
      ],
      basis: "know",
      next: [
        { q: "How do the agents share information?", a: "Through the lead, or through a shared store. A helper writes its long result to a file and sends back the path and a short summary. That keeps the lead's context small, and nothing gets lost in retelling. For fixed fields, like a status, I use a schema." },
        { q: "Two agents change the same record at the same time. What happens?", a: "The last one wins, and the other change is lost. So I avoid it: one owner per record, and the others send a request. If both must write, I use a version number. The update only works if the version is still the one I read. Otherwise the agent reads again and decides again." },
        { q: "Step three of the plan fails. Do you start again?", a: "No. I keep what is done and look at the failed step. If it was a timeout, I repeat that step. If the plan was wrong, the lead plans again from there, with the error in its context. For that, each step saves its result, and steps that change something must be safe to repeat." },
        { q: "Research, analysis, summary: is that three agents?", a: "Not automatically. That's a chain with a fixed order, so it can be three steps in one workflow. I'd use helpers only for the research part, because several searches can run at the same time." }
      ],
      s: "bank2 n_apple n_ant n_jd n_harvey n_alibaba a_multi k_lcmulti"
    },

    {
      id: "a-mcp", group: "agents", imp: "more",
      title: "MCP, and how it differs from tool calling",
      why: "22 reports of our second count name MCP [[bank2]]. Mastercard wanted the roles of host, client and server [[n_mastercard]], Infosys the security [[n_infosys_mcp]], and Meituan asked whether one app with two fixed tools needs MCP at all [[n_meituan]].",
      what: "Tool calling is how a model asks for a function. MCP (Model Context Protocol) is a standard for where the functions come from: a server offers tools, and any app that speaks MCP can use them. You can have the first without the second.",
      terms: ["mcp", "tool-use", "json-rpc", "tool-annotation", "indirect-prompt-injection"],
      see: "aieng#t-a-design",
      table: { head: ["", "Tool calling", "MCP"], rows: [
        ["Between whom", "Your app and the model", "Your app and a server with tools"],
        ["What it settles", "How the model asks, and how the result goes back", "How to list tools, call them, and read data"],
        ["Who runs the function", "Your app", "The MCP server"],
        ["When you need it", "Always, if the model uses tools", "Several apps share the tools, or somebody else offers them"],
        ["The risk", "Wrong tool or wrong input", "The same, plus a server that you may not trust"]
      ] },
      more: [
        "Three roles. The host is the app, for example an editor or a chat program. It makes one client for each server. The server offers tools (actions), resources (data to read) and prompts (ready texts) [[mcp_arch]].",
        "What really happens: the client asks the server `tools/list`. The app puts names, descriptions and input schemas into the request to the model. The model answers with a tool call. The client sends `tools/call` to the server and gives the result back to the model. The messages are JSON-RPC, over standard input and output on one machine or over HTTP [[k_mcptools mcp_arch]].",
        "Since the version of July 2026, MCP keeps no session: every request carries the protocol version and what the client can do, so any copy of the server can answer it [[mcp_2026]]. Old tutorials still start with an `initialize` step.",
        { title: "Security, the part that Infosys asked for", items: [
          "A server must accept only tokens that were issued for it. Passing a user's token on to another API is called token passthrough, and it is forbidden [[mcp_sec]].",
          "Give each token as few rights as possible.",
          "Names and descriptions of tools come from the server. Treat them as text from a stranger, unless you trust the server [[k_mcptools]].",
          "A person should be able to say no to a call [[k_mcptools]].",
          "A tool result can hold instructions. Check the rights before each action, and not only the text.",
          "MCP does not check rights for you. It describes how to sign in to a server, but that part is optional [[mcp_auth]]. The server must still check who may do what."
        ] }
      ],
      breaks: [
        "**\"MCP replaces function calling.\"** The model still makes a normal tool call. MCP is behind it, between the app and the tools.",
        "**MCP for two fixed tools in one app.** That's an extra server without a gain. Call the functions directly.",
        "**Trusting a server because it speaks MCP.** The standard says how to talk. It doesn't say that the server is honest. It is code with access to your data, so check who wrote it."
      ],
      checks: [
        "Draw one question on its way: user, app, model, client, server, and back.",
        "Count the tokens of all tool descriptions. Every server adds some to each request.",
        "List what each server could do in the worst case, with the token it holds."
      ],
      q: "What is MCP, and how is it different from function calling?",
      a: "Function calling is between my app and the model. I send a list of functions with their inputs. The model answers \"call find_order with this number\". My app runs it and sends back the result.\n\nMCP is about where these functions come from. It's an open standard. A server offers tools, for example for a ticket system. Any app that speaks MCP can ask the server for its tools and use them. So we write the connection once, and not once per app.\n\nThey work together. The app gets the list from the MCP server and gives it to the model as normal functions. The model doesn't even know that MCP is there.\n\nI use it when several apps need the same tools, or when another team or company runs them. For one app with two functions, I'd skip it. It would only add a server.\n\nThe main thing I watch is security. Each server gets its own token with few rights. I check the rights again before each action. And I treat tool descriptions and results from a foreign server as untrusted text.",
      short: "Function calling is how the model asks my app to run a function. MCP is a standard for where the functions come from: a server offers tools, and any app that speaks MCP can use them. The app gets the list and passes it to the model as normal functions. I use MCP when several apps share tools or somebody else runs them. For two fixed functions in one app, I'd skip it.",
      points: [
        "**Function calling.** The model asks, and your app runs the function.",
        "**MCP.** A standard between the app and a server that offers tools, data and prompts.",
        "**Together.** The app lists the server's tools and hands them to the model as normal functions.",
        "**When.** Several apps share the tools, or somebody else runs them.",
        "**Security.** Own token per server, few rights, and no trust in foreign descriptions or results."
      ],
      basis: "know",
      next: [
        { q: "What are host, client and server?", a: "The host is the app that the user sees, like an editor. Inside it, there's one client for each server, and it holds that connection. The server offers the tools. So an editor with GitHub and a database connected is one host, two clients and two servers." },
        { q: "Two servers both offer a tool called \"search\". What do you do?", a: "I put the server's name in front, so \"crm_search\" and \"wiki_search\", and I make the descriptions say what each one is for. The model picks by name and description, so two equal names lead to wrong calls." },
        { q: "Does MCP make sure that the right tool is picked?", a: "No. MCP only delivers the tools. The model still chooses, and it can still refund the wrong order. So the checks stay in my code: the inputs, the rights of this user, and a person's yes for a refund." },
        { q: "You connect ten servers and answers get worse. Why?", a: "Every tool description sits in the context, and the model has more ways to be wrong. I'd remove what nobody uses, give each agent only its tools, or load tools on demand with a tool search." }
      ],
      s: "bank2 n_mastercard n_infosys_mcp n_meituan mcp_arch mcp_2026 mcp_sec k_mcptools"
    },

    {
      id: "a-pick", group: "agents", imp: "more",
      title: "The wrong tool, or the right tool with wrong inputs",
      why: "EY asked how you make sure that an agent uses the right database or tool [[n_ey]], Google how you make tools reliable [[n_googletools]], and Ant Group what to do when a call fails and the model invents the result [[n_antpage]]. 12 reports of our second count ask this [[bank2]].",
      what: "The model picks a tool by its name and description, and fills in the inputs from the conversation. So most fixes are in the tools: clear names, fewer tools, checked inputs, and errors that say what to do next.",
      terms: ["tool-use", "input-schema", "tool-allowlist", "agent-tracing"],
      see: "design#t-guardrails",
      table: { head: ["What you see", "Likely cause", "What to do"], rows: [
        ["Two tools are mixed up", "Their descriptions sound alike", "Say in each one when to use it, and when not. Or make one tool of them"],
        ["No tool is called", "The model believes that it knows the answer", "Say in the prompt which facts must come from a tool"],
        ["An input is made up", "The user never said it", "Mark it as required, and tell the model to ask"],
        ["\"Done!\", but nothing happened", "The error was hidden or unclear", "Send errors back as errors, and check the real state before you say \"done\""],
        ["It got worse with more tools", "Too many choices", "Only the tools for this task, or a tool search"]
      ] },
      more: [
        "How many tools are too many? OpenAI suggests fewer than 20 functions at the start of a turn, as a soft limit [[k_ofunc]]. Anthropic's docs say that the choice gets worse beyond 30 to 50 tools. With its tool search, the model sees a few tools and looks up the rest: a setup with several servers takes about 55,000 tokens of descriptions, and tool search cuts more than 85% of that [[k_toolsearch]].",
        "Anthropic's advice for tools: join steps that always go together, put the service into the name (`asana_search`, `jira_search`), and return names that mean something instead of long ids [[a_tools]].",
        "Strict mode makes sure that the inputs have the right form. It can't know whether the order number is the right one [[o_struct]].",
        "MCP makes the same difference: an input error goes back as a normal result marked as an error, with a text the model can use to try again [[k_mcptools]].",
        "Forcing a tool call depends on the model. The API has a setting for it [[c_define]], but Claude Opus 5.6 answers it with an error 400. There, ask for the tool in the prompt, and use strict mode for the form of the inputs [[k_opus56]]."
      ],
      ex: { label: "Check a tool call before it runs, and answer with an error that helps (tested with python3 -I)", code: "import difflib\n\nTOOLS = {                                          # name: (inputs and their types, needs a person's yes)\n    \"orders_find\": ({\"email\": str}, False),\n    \"orders_refund\": ({\"order_id\": str, \"amount\": float}, True),\n}\n\ndef check(name, args, approved=False):             # returns an error the model can use, or None\n    if name not in TOOLS:\n        near = difflib.get_close_matches(name, TOOLS, n=1)\n        return f\"No tool '{name}'.\" + (f\" Did you mean '{near[0]}'?\" if near else f\" Tools: {', '.join(TOOLS)}.\")\n    wants, needs_yes = TOOLS[name]\n    if missing := [a for a in wants if a not in args]:\n        return f\"Missing input: {', '.join(missing)}. Ask the user, do not guess.\"\n    for a, value in args.items():\n        if a not in wants:\n            return f\"Unknown input '{a}'. Allowed: {', '.join(wants)}.\"\n        if not isinstance(value, wants[a]):\n            return f\"'{a}' must be {wants[a].__name__}, got {type(value).__name__}.\"\n    if needs_yes and not approved:\n        return \"This needs a person's approval. Nothing was changed.\"\n    return None\n\nprint(check(\"order_find\", {\"email\": \"a@example.com\"}))       # No tool 'order_find'. Did you mean 'orders_find'?\nprint(check(\"orders_refund\", {\"order_id\": \"A7\"}))            # Missing input: amount. Ask the user, do not guess.\nprint(check(\"orders_refund\", {\"order_id\": \"A7\", \"amount\": \"30\"}))   # 'amount' must be float, got str.\nprint(check(\"orders_refund\", {\"order_id\": \"A7\", \"amount\": 30.0}))   # This needs a person's approval. Nothing was changed.\nprint(check(\"orders_find\", {\"email\": \"a@example.com\"}))      # None, so it may run", note: "Made-up tools. Every error says what to do next, because the model reads it and tries again. The refund is stopped in code, not by a sentence in the prompt." },
      breaks: [
        "**Only changing the prompt.** \"Please pick the right tool\" does little. Change the names, the descriptions and the number of tools.",
        "**An error like \"400 bad request\".** The model can't do anything with it, so it guesses or gives up. Say what was wrong and what to try.",
        "**Believing the last sentence.** The agent says that the order is placed. Look into the order system before the user reads it."
      ],
      checks: [
        "Write 30 tasks with the tool that should be called, and measure how often it is.",
        "Read the calls of one day: wrong tool, wrong input, missing call. Which group is the largest?",
        "Make each tool fail once in a test, and read what the agent tells the user."
      ],
      q: "Your agent sometimes picks the wrong tool or sends wrong inputs. How do you fix that?",
      a: "First I look at real runs and sort the errors: wrong tool, wrong input, or no call at all. The fix is different for each.\n\nIf it's the wrong tool, I look at the names, descriptions and input fields, because that's all the model sees. Two tools that sound alike get a clear line: use this one for orders, not for invoices. Often I can join two tools or remove some. With fewer tools, the choice gets easier.\n\nIf the inputs are wrong, I use a strict schema and check the values in code. If the user never gave the order number, the tool says \"missing, ask the user\", so the model doesn't guess. A good error message is a big help here, because the model reads it and tries again.\n\nFor risky tools, I don't rely on the model at all. Code checks the rights, and a person approves.\n\nAnd before the agent says \"done\", it checks the real state. Then I keep a set of about 30 tasks with the right tool for each, and run it after every change to a tool.",
      short: "I sort real errors first: wrong tool, wrong input, or no call. For the wrong tool, I fix names and descriptions, and I give the agent fewer tools. For wrong inputs, a strict schema and a check in code, with an error that says what to do next, like \"missing, ask the user\". Risky tools need a check of rights and a person's yes. And before it says \"done\", it looks at the real state.",
      points: [
        "**Sort the errors.** Wrong tool, wrong input and a missing call need different fixes.",
        "**Names, descriptions and input fields.** They are all that the model sees, so say when to use each tool and when not.",
        "**Fewer tools.** Join steps that belong together, and give each task only its tools.",
        "**Errors that help.** Say what is missing and what to do, and the model corrects itself.",
        "**Check the state.** Look into the system before the agent says \"done\"."
      ],
      basis: "know",
      next: [
        { q: "How does the model know which tool to use?", a: "Your app sends the names, descriptions and input schemas with the request. The model compares them with the task and writes a call, so a name and some JSON. It doesn't run anything. Your code does that and sends back the result." },
        { q: "The tool call failed, and the agent told the user that it worked. How do you stop that?", a: "I make sure the failure arrives as an error, with a clear text, and not as an empty result. For actions like an order, the message to the user comes from the real state: code reads the order and fills in the number. If there's no order, the agent can't claim one." },
        { q: "How do you measure tool calls?", a: "Two numbers. In tests: for how many tasks did it call the right tool with the right inputs? In real use: how many calls came back with an error, per tool? If one tool has most of the errors, I fix that tool first." },
        { q: "Can you force the model to use a tool?", a: "Some models let you force a tool. The large new Claude models refuse that setting, and Haiku 5.5 accepts it [[c_define]]. A better way is the prompt, plus a check: an answer about an order without a call to the order system is not sent. And if a step must always happen, I put it into code and don't ask the model." }
      ],
      s: "bank2 n_ey n_googletools n_antpage k_ofunc k_toolsearch a_tools o_struct k_mcptools c_define k_opus56"
    },

    {
      id: "a-context", group: "agents", imp: "more",
      title: "The context is full: what to keep, cut and load again",
      why: "Sierra had it as code: above 20,000 tokens, drop old messages until less than 15,000 are left [[n_sierra]]. Mercor asked what to do when the limit is exceeded [[n_mercor]], Pinduoduo how to choose between a window, a summary and a search [[n_pinduoduo]], and a report on JD's page has a tool that returns 500K into a window of 200K [[n_jd]]. 15 reports of our second count ask this [[bank2]].",
      what: "Everything the model reads has to fit into one window: instructions, tools, messages, results and the answer. Context engineering means choosing what goes in. Before you are at the limit, quality already drops.",
      terms: ["context-window", "llm-token", "prompt-caching", "agentic-loop"],
      see: "design#t-llmwork",
      table: { head: ["Way", "What you win", "What you lose"], rows: [
        ["Clear old tool results", "A lot of space, at almost no risk", "The details, unless you can load them again"],
        ["Keep the last n turns", "Simple and free", "What was said early, often the task itself"],
        ["Summary of the older turns", "The thread stays", "Exact words. A rule can be lost or turned around"],
        ["Store and search", "Nothing is lost", "The search must find it at the right moment"],
        ["A helper with its own context", "The main context stays small", "More tokens in total, and only a short result comes back"]
      ] },
      more: [
        "Bigger is not the whole answer. Anthropic describes that a model uses its context less well as it grows (\"context rot\"), so the aim is the smallest set of tokens that does the job [[a_ctx]]. And in a well-known test, models found facts best at the start and the end of a long text, and worst in the middle [[lost]].",
        "What happens at the limit with Claude: if the input alone is too long, you get an error 400, \"prompt is too long\". If the limit is reached while it writes, the answer stops with the reason `model_context_window_exceeded`. Prompt caching makes the repeated part cheaper, but it doesn't make it smaller [[c_ctx]]. A full window of 1 million tokens costs 2 dollars per call with Claude Sonnet 5.6, at the list price without caching [[c_pricing]].",
        "A summary can turn a rule around. Ant Group asked about \"do not change the production settings\" that became \"change the production settings\" [[n_antpage]]. So keep rules, limits and decisions word for word, outside the summary. And check them in code before the action. Some providers can write the summary for you. In the Claude API, that's called compaction [[c_compact]].",
        "Context poisoning means that something false gets into the context, for example a wrong tool result or a planted instruction, and every later step builds on it. Keep the source with each fact, let checked facts replace old ones, and start fresh with a clean summary when a run goes wrong."
      ],
      ex: { label: "Trim a long history without losing the rules, and shorten a huge tool result (tested with python3 -I)", code: "def turns(messages):                               # a turn starts when the user writes, and holds all that follows\n    out = []\n    for m in messages:\n        if m[\"role\"] == \"user\" or not out:\n            out.append([])\n        out[-1].append(m)\n    return out\n\ndef trim(messages, count, high=20_000, low=15_000):\n    size = lambda ts: sum(count(m) for t in ts for m in t)\n    rest = turns(messages)\n    if size(rest) <= high:\n        return messages\n    pinned = [ [m for m in t if m.get(\"pin\")] for t in rest]        # rules and decisions that must survive\n    dropped = 0\n    while len(rest) - dropped > 1 and size(pinned[:dropped]) + size(rest[dropped:]) >= low:\n        dropped += 1                               # whole turns, so a tool result never loses its call\n    return [m for t in pinned[:dropped] + rest[dropped:] for m in t]\n\ndef shorten(text, limit, store):                   # one tool result that is too big\n    if len(text) <= limit:\n        return text\n    key = f\"result-{len(store) + 1}\"\n    store[key] = text                              # the full text stays outside the prompt\n    return text[:limit] + f\"... [{len(text):,} characters. Read more with read_result('{key}', start)]\"\n\nchat = [{\"role\": \"user\", \"tokens\": 100, \"text\": \"Never touch production\", \"pin\": True},\n        {\"role\": \"assistant\", \"tokens\": 9000}, {\"role\": \"tool\", \"tokens\": 8000},\n        {\"role\": \"user\", \"tokens\": 100}, {\"role\": \"assistant\", \"tokens\": 5000},\n        {\"role\": \"user\", \"tokens\": 100}, {\"role\": \"assistant\", \"tokens\": 2000}]\nnew = trim(chat, lambda m: m[\"tokens\"])\nprint(sum(m[\"tokens\"] for m in chat), \"->\", sum(m[\"tokens\"] for m in new), \"|\", new[0][\"text\"])\n# 24300 -> 7300 | Never touch production\nstore = {}\nprint(shorten(\"x\" * 500_000, 5, store), \"|\", len(store[\"result-1\"]))\n# xxxxx... [500,000 characters. Read more with read_result('result-1', start)] | 500000", note: "Made-up numbers. Whole turns are dropped, so a tool result never stays without its call, and the last turn always stays. The pinned rule survives. The big result is stored, and the model gets the start of it with a way to read more." },
      breaks: [
        "**\"I'd use a model with a bigger window.\"** It costs more per call, and the model still overlooks things. Say first what doesn't need to be there.",
        "**Cutting in the middle of a tool call.** A result without its call leads to an error at most providers. Drop whole turns.",
        "**Dropping the first message.** It often holds the task. Pin the task and the rules."
      ],
      checks: [
        "Log the tokens per part: instructions, tools, history, results. The largest part is often the tool results.",
        "Ask in turn 40 for something that was said in turn 2.",
        "After a summary, compare numbers, names and rules with the original."
      ],
      q: "The conversation gets too long for the context window. What do you do?",
      a: "First I look at what fills it. In agents, it's usually old tool results, not the messages. I can clear those and keep a short note, because the agent can call the tool again. That's the cheapest step.\n\nThen I decide what must stay word for word: the task, the rules, and decisions like \"don't touch production\". Those are pinned and never go into a summary.\n\nThe last few turns stay as they are. For the older ones, I write a summary with a fixed form: goal, decisions, open points, numbers. If users come back to old details, I store the full text and search it when it's needed.\n\nFor one huge result, say a log file, I don't put it in at all. I save it and give the model the first part and a way to read more, or a tool that filters it.\n\nI do this early, at maybe 70% of the window, because quality drops before the limit. And I test it: after the summary, does the agent still know the order number from the second message?",
      short: "I look at what fills it, and in agents it's mostly old tool results. I clear those first. The task, rules and decisions are pinned word for word. The last turns stay, and older ones become a summary with fixed fields. Huge results are stored outside, and the model reads only the part it needs. I start at about 70%, because quality drops before the limit, and I test that early facts survive.",
      points: [
        "**Look first.** Old tool results usually fill the window, and they are the safest part to clear.",
        "**Pin the rules.** Task, limits and decisions stay word for word, outside any summary.",
        "**Recent turns stay, old ones shrink.** The summary has fixed fields: goal, decisions, open points, numbers.",
        "**Store big results outside.** Give the model the start and a way to read more.",
        "**Act early.** Quality drops before the limit, so start at about 70%."
      ],
      basis: "know",
      next: [
        { q: "Window, summary or search: how do you choose?", a: "By what people come back to. In a short support chat, the last ten turns are enough. In long work with one goal, a summary keeps the thread. If exact old details matter, like in a project over weeks, I store everything and search. Often I combine them: pinned facts, a summary, and the last turns." },
        { q: "A tool returns 500,000 tokens, and the window holds 200,000. What now?", a: "It should never return that much. I change the tool: filters, pages, and only the fields that are needed. If I can't change it, my code saves the result and cuts it into parts. Then a small model goes through the parts and pulls out what the task needs." },
        { q: "How do you notice that a summary lost something?", a: "I compare hard facts by code: numbers, names, ids and rules from the old turns must be in the summary or in the pinned part. And I have test conversations with a question about an early detail. If that fails, I change the form of the summary." },
        { q: "Why not just pay for a million tokens?", a: "Because every call reads all of it again. At 2 dollars per million, that's 2 dollars per call without caching. It's also slower, and the model overlooks more. I use the big window for a few hard tasks, not as the normal case." }
      ],
      s: "bank2 n_sierra n_mercor n_pinduoduo n_jd n_antpage a_ctx lost c_ctx c_compact c_pricing"
    },

    {
      id: "e-agent", group: "evals", imp: "more",
      title: "Testing an agent: the result, the path, and more than one run",
      why: "Tencent asked whether you score the way or only the final output, and how much the runs differ [[n_tencent]]. Ant Group asked what shows that an agent is ready for production [[n_antpage]]. 7 reports of our second count ask how to test an agent or its tool calls [[bank2]].",
      what: "For a chatbot, you score the answer. For an agent, you look into the system afterwards: is the refund really there? Then you look at the path: the tools, the steps, the cost. And you run each task several times, because the same agent can succeed once and fail once.",
      terms: ["eval-set", "llm-as-judge", "agent-tracing", "golden-case"],
      see: "design#t-aieval",
      table: { head: ["What you check", "How", "Example"], rows: [
        ["The result", "Code looks at the real state", "Order A7 is refunded, once"],
        ["Forbidden actions", "Code reads the list of calls", "It never called \"delete\""],
        ["The path", "Code counts", "At most 6 calls, no call repeated three times"],
        ["Tone and clarity", "A second model with a short list, checked against people", "Polite, says what happens next"],
        ["How stable it is", "Run each task three to five times", "4 of 5 runs succeed"],
        ["Cost and time", "From the trace", "Cents and seconds per solved task"]
      ] },
      more: [
        "Anthropic separates the transcript (what the agent said and did) from the outcome (the state at the end). \"Your flight is booked\" counts only if the booking is in the database [[a_evals]].",
        "Two numbers for repeated runs. pass@k: at least one of k runs works. pass^k: all k runs work. If one run succeeds 75 times out of 100, three runs in a row all work only 42 times out of 100. For customers, the second number counts [[a_evals]].",
        "Two kinds of test sets: hard tasks, which start with a low score and show progress, and tasks that already work, which should stay near 100% [[a_evals]].",
        "Don't demand one exact path. A good agent can find another way that is also right. Check the result, the forbidden actions and the cost, and check the order of steps only where it matters.",
        "Frameworks call the path a trajectory: all messages and tool calls, in order. LangChain's `agentevals` compares it with an example step by step, or lets a second model judge it [[ls_traj]]."
      ],
      ex: { label: "Score three runs by result, tools and steps, and the odds for three runs (tested with python3 -I)", code: "def grade(case, run):                              # run: what the agent did, and the database afterwards\n    names = [name for name, _ in run[\"calls\"] ]\n    return {\n        \"outcome\": all(run[\"db\"].get(k) == v for k, v in case[\"want\"].items()),    # the state, not the words\n        \"tools\": set(case[\"must_call\"]) <= set(names) and not set(case[\"never\"]) & set(names),\n        \"steps\": len(names) <= case[\"max_steps\"],\n    }\n\ncase = {\"want\": {\"order A7\": \"refunded\"}, \"must_call\": [\"orders_find\", \"orders_refund\"], \"never\": [\"orders_delete\"], \"max_steps\": 6}\nruns = [\n    {\"calls\": [(\"orders_find\", \"A7\"), (\"orders_refund\", \"A7\")], \"db\": {\"order A7\": \"refunded\"}},\n    {\"calls\": [(\"orders_find\", \"A7\")], \"db\": {\"order A7\": \"paid\"}},                 # it said \"done\", nothing happened\n    {\"calls\": [(\"orders_find\", \"A7\")] * 7 + [(\"orders_refund\", \"A7\")], \"db\": {\"order A7\": \"refunded\"}},\n]\nfor r in runs:\n    print(grade(case, r))\n# {'outcome': True, 'tools': True, 'steps': True}\n# {'outcome': False, 'tools': False, 'steps': True}\n# {'outcome': True, 'tools': True, 'steps': False}\n\np = 0.75                                           # one run succeeds three times out of four\nprint(round(1 - (1 - p) ** 3, 2), round(p ** 3, 2))    # 0.98 at least one of three works, 0.42 all three work", note: "Made-up runs. The second one is the dangerous kind: the agent said \"done\", but the order is still open. A score on the text alone would have missed it. The third one worked, but it took 8 calls." },
      breaks: [
        "**Scoring only the final message.** \"I have refunded your order\" reads well, even if nothing happened.",
        "**One run per task.** Agents vary. A single green run says little, so repeat it.",
        "**Testing against live systems.** Use a copy with fixed data, so each run starts from the same state and no real customer gets a refund."
      ],
      checks: [
        "Start with 20 to 30 tasks from real failures.",
        "Read ten whole runs by hand every week.",
        "Block a release when a task that always worked now fails."
      ],
      q: "How do you evaluate an agent, compared with a normal chatbot?",
      a: "With a chatbot, I score the answer. With an agent, the answer can sound perfect while nothing happened. So I check the result first: after the run, is the refund in the order system, once, with the right amount? That's a check in code.\n\nThen the path. Did it use the right tools? Did it do anything forbidden? How many steps and tokens did it need? I don't demand one exact path, because there can be several good ones.\n\nTone and clarity I give to a second model with a short list, and I compare it with people on a sample.\n\nI run each task three to five times. If it works in 75% of the runs, then three customers in a row are happy only 42% of the time. That's the number that matters for a real service.\n\nThe tasks come from real cases, mostly failures. They run in a test system with fixed data. When a run fails, I look for the first wrong step: was it the plan, the tool, or the model reading a result wrong? In production, I watch solved cases, handovers to people, cost per solved case, and errors per tool.",
      short: "A chatbot's answer can be scored as text. An agent can sound right while nothing happened, so I check the real state first: is the refund in the system, once? Then the path: right tools, nothing forbidden, steps and cost. A second model judges the tone. I run each task three to five times, because one success proves little. The tasks come from real failures and run in a test system.",
      points: [
        "**The state, not the sentence.** Code looks into the system: is the refund there, once?",
        "**The path.** Right tools, nothing forbidden, and a reasonable number of steps.",
        "**Several runs per task.** 75% per run means only 42% for three in a row.",
        "**A judge for the tone.** A second model with a short list, compared with people first.",
        "**Tasks from real failures.** They run in a test system with fixed data, before every release."
      ],
      basis: "know",
      next: [
        { q: "A run failed. Was it the plan, the tool or the model?", a: "I open the trace and look for the first step that went wrong. If the plan was missing something, it's planning. If the call was right but the result was an error, it's the tool. If the result was right but the agent read it wrong, it's the model or the context. Then I count which group is the largest." },
        { q: "How many test tasks do you need?", a: "I start with 20 to 30, because early changes have big effects and I'll see them. Every failure from real use becomes a new task. To prove a small gain, I need hundreds, or more runs per task." },
        { q: "How do you know that it's ready for production?", a: "I agree on the bar before the test: for example, 95% of the common tasks solved, no forbidden action at all, and a known cost per case. Then it starts with a small share of users, with a person who approves risky steps. If the numbers hold, the share grows." },
        { q: "Is a shorter path always better?", a: "No. Three calls can mean that it skipped a check. I compare paths only among runs with the right result. There, fewer calls mean less cost and time." }
      ],
      s: "bank2 n_tencent n_antpage a_evals"
    }
  ]);
})();
