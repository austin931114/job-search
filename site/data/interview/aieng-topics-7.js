/* Applied AI engineer guide, more questions about prompts and about running an AI feature, written 2026-12-23.
 *
 * Ten questions that candidates reported in 2025 and 2026 and that the guide could not answer yet: zero-shot, few-shot
 * and chain of thought, output that breaks the schema, from prototype to production, choosing a model and routing, a
 * model on your own servers, thousands of calls with retries, a semantic cache, batching on a GPU, a voice agent, and
 * "design ChatGPT". The counts and the method are in research/57-more-questions-ai-engineer-2026-12-23.md. Facts come
 * from official documentation and papers, read on 2026-12-23. Every code example was run with python3 -I. Companies
 * and numbers in the examples are made up. */
(function () {
  var G = window.INTERVIEW.aieng;
  var OURS = "Our counts (this site's research)";
  var CAND = "Candidate reports and interview pages, cited for what was asked";
  var DOC = "Provider and framework documentation (read 2026-12-23)";
  var GUIDE = "Engineering guides and security lists";
  var PAPER = "Research papers";
  var PH = "https://prachub.com/interview-experiences/", AX = "https://arxiv.org/abs/";
  G.sources = Object.assign(G.sources || {}, {
    bank2: { g: OURS, t: "Our second count: questions from AI engineer interview reports of 2025 and 2026 (read 2026-12-23)", u: "https://github.com/austin931114/job-search/blob/main/research/57-more-questions-ai-engineer-2026-12-23.md" },
    n_barclays: { g: CAND, t: "Barclays AI engineer interview on prompt examples and basics (March 2026)", u: PH + "barclays-ai-engineer-interview-with-a-discussion-on-prompt-examples-and-ai-fundamentals-33061" },
    n_infosys: { g: CAND, t: "Infosys AI engineer interview on documents, tables, chunking and vector databases (August 2026)", u: PH + "infosys-ai-engineer-interview-with-azure-migration-vector-databases-and-rag-33663" },
    n_uber: { g: CAND, t: "Uber senior software engineer interview with a retry design for an LLM pipeline (October 2026)", u: PH + "uber-senior-software-engineer-interview-experience-ai-llm-onsite-with-an-llm-pipeline-retry-design-question" },
    n_uipath: { g: CAND, t: "UiPath machine learning engineer interview on LLM agents (September 2026)", u: PH + "uipath-machine-learning-engineer-interview-experience-llm-agent-qanda-a-leetcode-837-variant-and-a-coding-reject" },
    n_antpage: { g: CAND, t: "Ant Group AI agent interviews, a page with many reports, in Chinese (2025)", u: "https://www.nowcoder.com/enterprise/931/interview?page=1" },
    n_rivian: { g: CAND, t: "Rivian AI engineer interview, six rounds (May 2026)", u: PH + "rivian-ai-engineer-interview-six-rounds-bfs-transformers-and-rag-design-4112" },
    n_capgemini_scale: { g: CAND, t: "Capgemini AI engineer interviews on transformers and RAG (August 2026)", u: PH + "capgemini-ai-engineer-transformers-and-rag-interviews-10504" },
    n_ericsson: { g: CAND, t: "Ericsson senior AI engineer interview in three stages (February 2026)", u: PH + "ericsson-hungary-senior-ai-engineer-three-stage-interview-8380" },
    n_ey: { g: CAND, t: "EY AI engineer interview with RAG, MCP and vector search latency (July 2026)", u: PH + "ey-ai-engineer-interview-with-rag-mcp-and-vector-search-latency-39555" },
    n_baseten: { g: CAND, t: "Baseten phone screen on routing between two models (November 2026)", u: PH + "baseten-research-scientist-interview-experience-a-45-minute-phone-screen-on-llm-routing-rejected" },
    n_hcl: { g: CAND, t: "HCLTech AI engineer interview (January 2026)", u: PH + "hcltech-ai-engineer-virtual-interview-after-hr-outreach-5256" },
    n_point72: { g: CAND, t: "Point72 NLP engineer interview on inference and several GPUs (October 2026)", u: PH + "point72-nlp-engineer-interview-with-llm-inference-and-multiple-gpu-questions-39111" },
    n_infosys_local: { g: CAND, t: "Infosys AI engineer interview with an aptitude test, RAG and deployment (June 2026)", u: PH + "infosys-ai-engineer-interview-aptitude-test-rag-and-deployment-4737" },
    n_capgemini_llm: { g: CAND, t: "Capgemini AI engineer interview on LLMs, Ollama and quantization (August 2026)", u: PH + "capgemini-ai-engineer-interview-on-llms-and-transformers-7066" },
    n_sierra_retry: { g: CAND, t: "Sierra interview with retries to add in Python (December 2025)", u: "https://www.aced.io/experiences/sierra-ai-interview-67fe22" },
    n_snowflake: { g: CAND, t: "Snowflake AI coding interviews, three reports (September 2026)", u: "https://www.fastprep.io/experience/snowflake-ai-coding-interview-experienced-hires-3-experiences-3obp4h8wxm" },
    n_bytedance: { g: CAND, t: "ByteDance AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/665/interview?page=1" },
    n_qualified: { g: CAND, t: "Qualified Health interview with a design for questions over uploaded documents (September 2026)", u: PH + "qualified-health-software-engineer-interview-experience-an-agent-rag-system-for-200-documents-per-session" },
    n_sable: { g: CAND, t: "Sable AI interview on a voice agent (November 2026)", u: "https://www.aced.io/experiences/sable-ai-software-engineer-interview-e1550d" },
    n_lenovo: { g: CAND, t: "Lenovo AI engineer interview with a speech-to-text question (August 2026)", u: PH + "lenovo-ai-engineer-interviews-on-embeddings-rag-and-agents-10695" },
    n_openai_chat: { g: CAND, t: "OpenAI software engineer interview with a chat product to design (July 2026)", u: PH + "openai-software-engineer-interview-experience-chatgpt-system-design-vector-store-and-a-scheduler-debugging-round-rejected" },
    n_plaid: { g: CAND, t: "Plaid interview with the backend for a chat product (August 2026)", u: PH + "plaid-staff-software-engineer-interview-with-a-system-design-exercise-and-an-ai-assisted-final-30139" },
    n_apple: { g: CAND, t: "Apple machine learning engineer interview on agents (August 2026)", u: PH + "apple-machine-learning-engineer-interview-experience-agentic-ai-virtual-onsite-rejected" },
    n_jd: { g: CAND, t: "JD AI agent interviews, a page with many reports, in Chinese (2026)", u: "https://www.nowcoder.com/enterprise/151/interview?page=1" },
    n_datadog: { g: CAND, t: "Datadog software engineer interview with a review of AI-written batching code (August 2026)", u: PH + "datadog-seniorplus-software-engineer-interview-experience-reviewing-an-ai-assisted-batching-pr" },
    k_oreason: { g: DOC, t: "OpenAI API: reasoning best practices", u: "https://developers.openai.com/api/docs/guides/reasoning-best-practices" },
    p_cot: { g: PAPER, t: "Wei and others: chain-of-thought prompting (2022)", u: AX + "2201.11903" },
    p_zerocot: { g: PAPER, t: "Kojima and others: large language models are zero-shot reasoners (2022)", u: AX + "2205.11916" },
    k_opus56: { g: DOC, t: "Claude API: migration guide for Claude Opus 5.6 (thinking and tool choice)", u: "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide" },
    k_pydjson: { g: DOC, t: "Pydantic: JSON parsing and validation errors", u: "https://docs.pydantic.dev/latest/concepts/json/" },
    k_canary: { g: GUIDE, t: "Google SRE workbook: canarying releases", u: "https://sre.google/workbook/canarying-releases/" },
    c_choose: { g: DOC, t: "Claude API: choosing the right model", u: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    k_vllmopt: { g: DOC, t: "vLLM: optimization and tuning (preemption, batch limits)", u: "https://docs.vllm.ai/en/latest/configuration/optimization.html" },
    k_vllmpar: { g: DOC, t: "vLLM: parallelism and scaling", u: "https://docs.vllm.ai/en/latest/serving/parallelism_scaling.html" },
    k_ollama: { g: DOC, t: "Ollama: frequently asked questions (parallel requests)", u: "https://docs.ollama.com/faq" },
    k_ollamactx: { g: DOC, t: "Ollama: context length", u: "https://docs.ollama.com/context-length" },
    k_sync: { g: DOC, t: "Python documentation: asyncio synchronization (Semaphore)", u: "https://docs.python.org/3/library/asyncio-sync.html" },
    k_awscache: { g: DOC, t: "AWS: best practices for a semantic cache in ElastiCache", u: "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html" },
    k_azcache: { g: DOC, t: "Azure API Management: semantic cache lookup policy", u: "https://learn.microsoft.com/en-us/azure/api-management/azure-openai-semantic-cache-lookup-policy" },
    k_ovoice: { g: DOC, t: "OpenAI API: voice agents", u: "https://developers.openai.com/api/docs/guides/voice-agents" },
    k_ovad: { g: DOC, t: "OpenAI API: voice activity detection", u: "https://developers.openai.com/api/docs/guides/realtime-vad" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "b-shots", group: "basics", imp: "more",
      title: "Prompting: zero-shot, few-shot and chain of thought",
      why: "15 reports of our second count ask for prompting techniques [[bank2]]. Barclays wanted the difference between zero-shot, one-shot and few-shot [[n_barclays]], Infosys the parts of a chain of thought, and what to do when a prompt gives poor results [[n_infosys]].",
      what: "Zero-shot: only the instruction. Few-shot: some solved examples in the prompt. Chain of thought: the model works through the steps before it answers. With the newest models, the last one is mostly built in.",
      terms: ["genai-prompt", "system-prompt", "llm-token", "eval-set"],
      see: "design#t-llmwork",
      table: { head: ["Technique", "What you write", "When"], rows: [
        ["Zero-shot", "The task, the rules, the form of the answer", "Always first. Often enough"],
        ["One-shot or few-shot", "One or three to five solved examples", "The form or the tone is hard to describe, or edge cases go wrong"],
        ["Chain of thought", "\"Work through these steps first\"", "Older or small models. On reasoning models, leave it out"],
        ["Role", "\"You are a support agent for ...\"", "Sets the tone and the limits. It adds no knowledge"],
        ["Splitting", "Two or three prompts, one after the other", "One prompt does too many things"]
      ] },
      more: [
        "Chain of thought became known in 2022. Eight solved examples with their steps made a large model much better at math word problems [[p_cot]]. A second paper showed that the sentence \"Let's think step by step\" alone already helps [[p_zerocot]].",
        "What changed since: reasoning models do this by themselves. OpenAI's guide says that \"think step by step\" is unnecessary there and can even make results worse. It says to try without examples first, and to add examples only if needed [[k_oreason]]. On the large new Claude models, such as Opus 5.6 and Sonnet 5.6, thinking can't be switched off. On Haiku 5.5 it can. You set how much with an effort level [[k_opus56 c_sampling]].",
        "Examples must agree with the rules. If the text says \"one sentence\" and the examples show three, the model follows the examples or mixes both."
      ],
      ex: { label: "A few-shot prompt for sorting support mails (a prompt, not code)", code: "Sort the mail into one group: billing, delivery, account, or none.\nAnswer with the group only.\n\nMail: I was charged twice for order 5512.\nGroup: billing\n\nMail: The parcel says delivered, but nothing is here. I also want my money back.\nGroup: delivery\n\nMail: Great service, thank you!\nGroup: none\n\nMail: {the new mail}\nGroup:", note: "Made-up mails. The third example is the important one: it shows what to do when nothing fits. The examples are short, all have the same form, and they cover different groups." },
      breaks: [
        "**\"I add 'think step by step'.\"** That was good advice in 2022. On reasoning models it does nothing or harm. Say which model you mean.",
        "**Changing the prompt by feeling.** Two tries that look better prove nothing. Keep 20 to 50 test cases and run them after each change.",
        "**Examples that are all alike.** Three easy cases teach nothing. Take an edge case and one where the answer is \"none\"."
      ],
      checks: [
        "Write the same prompt with zero and with three examples, and compare on 20 cases.",
        "Remove one sentence at a time. If nothing changes, leave it out.",
        "Keep prompts in version control, with the test score next to each version."
      ],
      q: "What is the difference between zero-shot, few-shot and chain-of-thought prompting?",
      a: "Zero-shot means that I only describe the task. For example: \"Sort this mail into billing, delivery or other. Answer with one word.\" With today's models, that's often enough, so I start there.\n\nFew-shot means that I add some solved examples, usually three to five. The model copies the pattern. That helps when the form or the tone is hard to describe, or when certain cases go wrong. I choose different examples and always one hard case.\n\nChain of thought means that the model works through the steps before it gives the answer. That helped a lot with older models, for math or logic. Newer reasoning models do it by themselves. There, I don't write \"think step by step\". I set how much effort the model should spend.\n\nWhich one is best? I don't guess. I have a small set of test cases, maybe 30, and compare the versions. More examples also mean more tokens in every call, so they must earn their place.\n\nAnd if one prompt has to do three things, I split it. Two simple prompts are easier to test than one long one.",
      short: "Zero-shot: I only describe the task and the form of the answer. That's where I start. Few-shot: I add three to five solved examples, which helps when the form is hard to describe or edge cases go wrong. Chain of thought: the model works through steps first. Newer reasoning models do that by themselves, so there I set the effort and don't ask for steps. A small test set decides which version wins.",
      points: [
        "**Zero-shot.** Task, rules and form of the answer, without examples. Start here.",
        "**Few-shot.** Three to five solved examples, all different, with one hard case.",
        "**Chain of thought.** Steps before the answer. Useful for older models, built into reasoning models.",
        "**Test, don't guess.** About 30 cases show which version is better.",
        "**Split long prompts.** Two simple prompts are easier to test than one that does three things."
      ],
      basis: "know",
      next: [
        { q: "The model gives a poor summary. What do you change first?", a: "I look at what is wrong with it. Too long, wrong focus, or invented facts? Then I say who reads it, what they need, and how long it should be. I show one good example. If facts are invented, I ask for the sentences it relies on. Then I run my test texts again." },
        { q: "How many examples should you use?", a: "I start with three and stop when the score doesn't rise any more. Different cases matter more than the number. If I need more than ten, I either split the task or think about fine-tuning, because the examples cost tokens in every call." },
        { q: "How do you manage prompts in a team?", a: "Like code. They sit in the repository, each change is reviewed, and the test set runs before it goes live. Every answer is logged with the prompt version and the model, so I can see later which version gave a bad answer." },
        { q: "What does chain of thought cost?", a: "Tokens and time, because the model writes more before the answer. And the steps that you see are not always the real reason for the answer. So I don't use them as proof. I check the result." }
      ],
      s: "bank2 n_barclays n_infosys p_cot p_zerocot k_oreason k_opus56"
    },

    {
      id: "d-json", group: "design", imp: "more",
      title: "Model output that code can use: schema, check, retry",
      why: "Uber had a pipeline where step N needs the JSON of the step before, and the output breaks the schema: design the check and the retry under a tight time limit [[n_uber]]. UiPath asked how you control the format of tool calls [[n_uipath]], Ant Group what to do when the output isn't valid JSON [[n_antpage]]. 11 reports of our second count ask this [[bank2]].",
      what: "Ask for the form with a schema, so the provider enforces it. Then check the content in your own code. If it fails, send the error back once or twice. After that, use a default or a person, but never pass on bad data.",
      terms: ["input-schema", "tool-use", "exponential-backoff"],
      see: "design#t-llmwork",
      table: { head: ["What can go wrong", "Example", "What catches it"], rows: [
        ["Text around the JSON", "\"Sure! Here is the JSON: ...\"", "Structured output, or a parser that takes the first object"],
        ["Wrong type or missing field", "\"30\" in quotes where a number is needed", "Structured output, or a schema check in code"],
        ["Right form, wrong content", "A total that is not the sum of the lines", "Your own rules. No schema sees this"],
        ["Cut off", "The answer hits the length limit", "Look at the stop reason before you parse"],
        ["A refusal", "The model declines, so there is no JSON", "Look for it before you parse"]
      ] },
      more: [
        "With OpenAI's structured outputs, a complete answer follows your schema. You still have to handle refusals, answers that were cut off, and errors of the API. The older JSON mode only promises valid JSON, not your fields [[o_struct]].",
        "Claude has the same as `output_config.format`, and strict tools for tool inputs. The 5.6 models can also stop with `schema_enforcement_failed`. Then throw the answer away and send the request again [[k_opus56]].",
        "In Python, a Pydantic model checks types and rules, and its error says which field was wrong and why. That text is what you send back to the model [[k_pydjson]].",
        "Under a time limit, give the whole step one deadline and not each try. And don't repeat everything: if one of twenty records is bad, ask again only for that one."
      ],
      ex: { label: "Take the JSON out of a chatty answer, check it, and ask again with the error (tested with python3 -I)", code: "import json, time\n\ndef find_json(text):                               # the first complete {...} in a chatty answer\n    start = text.find(\"{\")\n    if start < 0:\n        raise ValueError(\"no JSON object in the answer\")\n    return json.JSONDecoder().raw_decode(text[start:])[0]       # reads one object, ignores what follows\n\ndef check(order):                                  # form first, then sense\n    if not isinstance(order.get(\"id\"), str):\n        raise ValueError(\"'id' must be text\")\n    if type(order.get(\"total\")) not in (int, float):\n        raise ValueError(\"'total' must be a number\")\n    if order[\"total\"] < 0:\n        raise ValueError(\"'total' can't be negative\")\n    return order\n\ndef extract(ask, prompt, tries=3, seconds=10):\n    end, note = time.monotonic() + seconds, \"\"\n    for _ in range(tries):\n        if time.monotonic() > end:\n            break\n        try:\n            return check(find_json(ask(prompt + note)))\n        except ValueError as e:                    # a JSON error is a ValueError too\n            note = f\"\\nYour last answer failed: {e}. Send only the corrected JSON.\"\n    return None                                    # the caller decides: a default, or a person\n\nanswers = iter(['Sure! {\"id\": \"A7\", \"total\": \"30\"}', 'Here it is: {\"id\": \"A7\", \"total\": 30} Anything else?'])\nprompts = []\ndef fake_model(prompt):\n    prompts.append(prompt)\n    return next(answers)\n\nprint(extract(fake_model, \"Read the order.\"))      # {'id': 'A7', 'total': 30}\nprint(prompts[1].splitlines()[1])                  # Your last answer failed: 'total' must be a number. Send only the corrected JSON.", note: "The model is fake: its first answer has the total in quotes, the second is right. In real use, structured output makes the first function unnecessary. The check of the content stays. `None` at the end is on purpose: the next step must see that there is no result." },
      breaks: [
        "**\"I tell it to answer only in JSON.\"** That works most of the time, and the rest breaks your pipeline at night. Use the schema feature of the API.",
        "**Thinking that valid means true.** The schema makes sure that there is a date. It doesn't make sure that it's the right date.",
        "**Retrying without an end.** Two tries, one deadline, and then a clear way out."
      ],
      checks: [
        "Test with five bad answers: text around it, a missing field, a wrong type, half an object, an empty answer.",
        "Count how often the second try is needed. More than a few percent means the prompt or schema is unclear.",
        "Check what the next step does when it gets nothing."
      ],
      q: "A step in your pipeline needs JSON from an LLM, and sometimes the output breaks the schema. What do you do?",
      a: "I work in three layers.\n\nFirst, I let the API enforce the form. The big providers accept a schema, and then the answer has the right fields and types. That removes most of the problem.\n\nSecond, I check the content in code, because a schema can't do that. Is the total the sum of the lines? Is the date in the past? Does this order number exist? I also look at the stop reason first. If the answer was cut off or refused, there's nothing to parse.\n\nThird, the retry. If the check fails, I send the answer back with the exact error: \"total must be a number\". That works better than just asking again. I allow two tries and one deadline for the whole step.\n\nIf it still fails, the step returns \"no result\". Then the pipeline uses a default, or puts the case on a list for a person. It never passes on half a record.\n\nTo save time, I repeat only the part that failed. And I log every failure, because if the same field breaks often, my schema is unclear.",
      short: "Three layers. The API enforces the form with a schema. My code checks the content, because a schema can't know if a total is right. If the check fails, I send the exact error back and allow two tries within one deadline. If it still fails, the step returns \"no result\", and the case goes to a default or a person. Bad data never moves on to the next step.",
      points: [
        "**Let the API enforce the form.** Structured output gives the right fields and types.",
        "**Check the content yourself.** Sums, dates and ids need rules in code.",
        "**Look at the stop reason first.** A cut-off or refused answer has nothing to parse.",
        "**Retry with the error.** Send back what was wrong, at most twice, within one deadline.",
        "**A clear way out.** No result is better than half a record in the next step."
      ],
      basis: "know",
      next: [
        { q: "The JSON is valid, but the content is wrong. How do you notice?", a: "With rules that I can check: sums, ranges, ids that must exist. For text, I ask the model to add the sentence it took the value from, and check that this sentence is really in the document. And I look at a sample by hand every week." },
        { q: "How do you read JSON while it's still streaming?", a: "I show fields only when they are complete. Some libraries can parse half an object, for example Pydantic's parser. I use that for the display. For anything that acts, I wait for the end and check the whole object." },
        { q: "The deadline is three seconds. Is there time for a retry?", a: "Often not. Then I make failure rare: a small schema, a fast model, short output. And I prepare the way out: a default, or an answer without that field. The step can also finish in the background and update the screen later." }
      ],
      s: "bank2 n_uber n_uipath n_antpage o_struct k_opus56 k_pydjson"
    },

    {
      id: "d-prod", group: "design", imp: "more",
      title: "From prototype to production",
      why: "Rivian asked what it takes to turn a proof of concept into production [[n_rivian]], Capgemini how you scale from testing to real use [[n_capgemini_scale]], and Ericsson what makes an LLM application reliable enough [[n_ericsson]]. 15 reports of our second count ask it [[bank2]].",
      what: "A prototype shows that it can work. Production means that it works for strangers, on a bad day, at a known cost, and that you notice when it stops. The largest part of the work is tests, limits, logs and a safe way to change things.",
      terms: ["eval-set", "canary-deployment", "readiness-probe", "rate-limit", "agent-tracing"],
      see: "design#t-guardrails",
      table: { head: ["Area", "In the prototype", "In production"], rows: [
        ["Quality", "\"It looked good in the demo\"", "A test set from real cases that blocks a bad release"],
        ["Errors", "An error on the screen", "Deadlines, a few retries, a second model, a clear message"],
        ["Data", "Everybody sees everything", "Rights per user, personal data masked in logs, a rule for deletion"],
        ["Cost", "Unknown", "A price per request, a limit per user, an alarm"],
        ["Watching", "You try it yourself", "Every request can be traced: prompt version, model, sources, tokens, time"],
        ["Change", "You edit the prompt live", "Versions, a small share of users first, and a way back"]
      ] },
      more: [
        "A canary release means that a small share of the traffic gets the new version for a limited time, and you compare the two [[k_canary]]. For an AI feature, compare quality too, not only errors: a worse prompt returns no error at all.",
        "Fix the exact model version where the provider allows it. Models change and are shut down, so write down the date, and run your test set on the next one early.",
        "The container is the easy part. The model call is slow, so the server mostly waits. Count open requests, not only processor load, and use async code or enough workers."
      ],
      breaks: [
        "**Talking only about Docker and Kubernetes.** That's the same for every service. Say what is special here: answers vary, quality can drop without an error, and each call costs money.",
        "**No first user group.** \"Then we launch\" is a risk. Start with one team that knows it's a test.",
        "**No plan for the bad day.** What does the user see when the model provider is down?"
      ],
      checks: [
        "Switch off the model provider in a test, and look at the screen.",
        "Take one bad answer from last week. Can you see its prompt, sources and model?",
        "Go back to the old prompt version. How many minutes does it take?"
      ],
      q: "Your prototype works in the demo. What do you do before it goes to production?",
      a: "I go through six questions.\n\nHow good is it? I build a test set from real cases, maybe 100, and agree with the business on a bar before we launch. The tests run on every change.\n\nWhat happens when something fails? Every call gets a deadline and a few retries. If the model is down, there's a second one, or a clear message with a way to a person.\n\nWho may see what? Rights are checked in the search and in the tools, not in the prompt. Personal data is masked in the logs.\n\nWhat does it cost? I know the price per request, and each user has a limit.\n\nHow do we notice problems? Each request can be traced: prompt version, model, sources, tokens and time. A bad prompt gives no error, so I also check a sample of answers every day.\n\nHow do we change it safely? Prompts and models have versions. A new one goes to a small share of users first, and we can go back in minutes.\n\nThen I start with one team for two weeks, and only grow if the numbers hold.",
      short: "Six things. A test set from real cases with a bar agreed before launch. Deadlines, retries and a fallback for bad days. Rights checked in the search and tools, not in the prompt. A known price per request, with limits. Traces for each request, plus a daily sample, because a bad prompt gives no error. And versions, with a small share of users first. I start with one team for two weeks.",
      points: [
        "**A bar for quality.** Real cases as a test set, and a target agreed before the launch.",
        "**A plan for failure.** Deadlines, a few retries, a second model, a clear message.",
        "**Rights and data.** Checked in the search and the tools, and masked in the logs.",
        "**Cost and traces.** A price per request, limits per user, and one trace for each answer.",
        "**Safe change.** Versions, a small share of users first, and a way back in minutes."
      ],
      basis: "know",
      next: [
        { q: "How is this different from a normal service?", a: "Three things. The same question can give different answers, so I test with scores and not only with exact matches. Quality can fall without any error, so I sample real answers. And each call costs real money, so limits and alarms belong to the first version." },
        { q: "The load grows ten times. What breaks first?", a: "Usually the rate limit of the model provider, not our servers. So I ask for higher limits early, put work that can wait into a queue, cache repeated parts of the prompt, and send easy requests to a smaller model. After that, I look at the database and the search." },
        { q: "How do you decide that it's ready?", a: "By the bar that we set before. For example: 90% right on the test set, no answer from a document the user may not see, 95 of 100 answers within five seconds, and a cost below ten cents. If one is missed, we fix it or make the first group smaller." },
        { q: "What about CI/CD?", a: "The pipeline runs the normal tests first, with a fake model, so they're fast and free. Then a small set of real model tests, maybe 50 cases, blocks the merge if the score drops. The full set runs at night. Prompts go the same way as code." }
      ],
      s: "bank2 n_rivian n_capgemini_scale n_ericsson k_canary"
    },

    {
      id: "d-model", group: "design", imp: "more",
      title: "Choosing a model, and routing between two",
      why: "EY asked how you choose an LLM [[n_ey]], HCLTech why you chose yours [[n_hcl]], and Baseten had a sum: how much traffic must go to the large model to reach 90%, and what does it cost? [[n_baseten]] 15 reports of our second count ask about model choice [[bank2]].",
      what: "Set the bar first: quality, time, price, and where the data may go. Then test two or three models on your own cases, and take the cheapest one that passes. A router sends easy requests to a small model and hard ones to a large one.",
      terms: ["foundation-model", "eval-set", "llm-token", "prompt-caching"],
      see: "aieng#t-d-cost",
      table: { head: ["Question", "Why it matters", "How to check"], rows: [
        ["Is it good enough at my task?", "Public rankings test other tasks", "Your own 50 to 100 cases"],
        ["Is it fast enough?", "People leave, or a call center waits", "Time to the first word, and to the end, at a busy hour"],
        ["What does one solved task cost?", "A cheap model that needs three tries is not cheap", "Cost of all calls, divided by solved tasks"],
        ["May the data go there?", "Contracts, countries, health data", "Region, storage time, training on your data"],
        ["What does it have to do?", "Long texts, images, tools, a fixed form", "The provider's model page"],
        ["How long will it exist?", "Models are shut down", "The dates on the provider's page"]
      ] },
      more: [
        "Anthropic's guide names two ways. Start with a small, fast model and move up where it fails, or start with a strong one, get the task right, and then try cheaper ones. In both cases the most important step is your own test set. Changing the effort setting can work better than changing the model [[c_choose]].",
        "The sum from Baseten: the small model is right in 80% of the cases at cost 1, the large one in 95% at cost 10. If you send a share p at random to the large one, 0.80 + 0.15p must be 0.90. So p is two thirds, and the cost is 1/3 x 1 + 2/3 x 10 = 7 [[n_baseten]]. A router that sees which questions are hard does better than chance.",
        "A cascade is the other design: the small model answers first, a check looks at the answer, and only failures go to the large one. It saves money when the check is cheap and reliable. Hard questions take longer, because they run twice."
      ],
      ex: { label: "The random router, and a router that knows the hard half (tested with python3 -I)", code: "small, large = {\"right\": 0.80, \"cost\": 1}, {\"right\": 0.95, \"cost\": 10}\ngoal = 0.90\n\np = (goal - small[\"right\"]) / (large[\"right\"] - small[\"right\"])     # share that must go to the large model\nprint(round(p, 3), round((1 - p) * small[\"cost\"] + p * large[\"cost\"], 2))      # 0.667 7.0\n\n# A router that can see which questions are hard: the small model gets the easy half and is right on 97% of it.\neasy, right_easy, right_hard = 0.5, 0.97, 0.90                      # made-up numbers from a test set\nprint(round(easy * right_easy + (1 - easy) * right_hard, 3), easy * 1 + (1 - easy) * 10)     # 0.935 5.5", note: "The first line is the interview sum. The second uses made-up numbers for a router that finds the easy half: the large model still has 95% over all (100% on the easy half and 90% on the hard one), the small one 97% on the easy half. Then you reach 93.5% at cost 5.5: better and cheaper than the random router." },
      breaks: [
        "**\"It's the best model on the ranking.\"** Rankings don't know your task. Name your test cases and the numbers of the second-best option.",
        "**Comparing the price per token.** Models need different numbers of tokens and tries. Compare the cost per solved task.",
        "**Forgetting the data.** For a bank or a hospital, where the data goes is the first question, and not the last."
      ],
      checks: [
        "Run your test set on two other models today. Is your choice still right?",
        "Write down why the second-best model lost.",
        "Test the router alone: how often does it send a hard question to the small model?"
      ],
      q: "How do you choose an LLM for a project?",
      a: "I write down what I need before I look at models. What does it have to do: long texts, images, tools? How fast must it be? What may one task cost? And where may the data go? With health or bank data, that last one can already rule out most options.\n\nThen I take two or three models that fit, and test them on my own cases, maybe 50 to 100 with the right answers. Public rankings only help me to make the short list.\n\nI compare quality, time, and the cost per solved task. A cheap model that needs three tries isn't cheap.\n\nIf a small model passes the bar, I take it. If only the large one passes, I look at the failures. Often a better prompt or more effort fixes them. Or I route: easy requests go to the small model, hard ones to the large one.\n\nAnd I keep the choice open. The model name sits in the settings, all calls go through one place, and the test set is ready. So I can change the model in a day when a better one comes or the old one is shut down.",
      short: "I write down the needs first: the task, the speed, the price per task, and where the data may go. Then I test two or three models on 50 to 100 of my own cases, because rankings don't know my task. I take the cheapest one that passes. If only the large one does, I route easy requests to a small model. All calls go through one place, so I can change the model later.",
      points: [
        "**Needs first.** Task, speed, price, and where the data may go.",
        "**Your own test.** 50 to 100 real cases tell more than any ranking.",
        "**Cost per solved task.** Count retries and long answers, not only the price per token.",
        "**The cheapest that passes.** Or let the app choose: easy requests go to a small model, hard ones to a large one.",
        "**Stay able to switch.** One place for all calls, and a test set that is always ready."
      ],
      basis: "know",
      next: [
        { q: "A small model is right in 80% of cases at cost 1, a large one in 95% at cost 10. You need 90%. How much goes to the large one?", a: "With a random router: 80 plus 15 times p must be 90, so p is two thirds. The cost is one third times 1 plus two thirds times 10, so 7. That's 30% cheaper than using only the large one. A router that knows which questions are hard would need less." },
        { q: "Open model or an API?", a: "I start with an API, because it's running on the first day and the quality is high. I'd look at an open model when the data may not leave our network, when the volume is so high and steady that our own machines pay off, or when we have to tune the model deeply." },
        { q: "The provider releases a new version. Do you switch?", a: "Not blindly. I run the test set on both, and look at the cases that got worse, not only at the average. Then the new one gets a small share of the traffic. Prompts often need small changes too, so I plan a day or two for it." },
        { q: "How does a router decide?", a: "The simplest way is rules: the length, the type of request, the customer. The next step is a small classifier trained on past cases, where I know which model was right. I measure one thing above all: how often a hard question went to the small model." },
        { q: "The customer insists on another model than the one you proposed. What do you do?", a: "I run the same test set on that model and show them the difference in quality, cost and time. If only models in their own cloud are allowed, I pick from what it offers and test the same way. Then they decide with the numbers in front of them." }
      ],
      s: "bank2 n_ey n_hcl n_baseten c_choose"
    },

    {
      id: "d-own", group: "design", imp: "less",
      title: "A model on your own servers: memory, Ollama, vLLM, several GPUs",
      why: "Infosys asked what goes wrong when you run an LLM yourself [[n_infosys_local]], Capgemini about Ollama and quantization [[n_capgemini_llm]], and Point72 how to split a model over several GPUs [[n_point72]]. 11 reports of our second count ask this [[bank2]].",
      what: "First comes the memory: the weights, plus the KV cache for every open chat. Ollama is the quick way to run a model on one machine. vLLM is made to serve many users at the same time.",
      terms: ["ml-inference", "llm-token", "context-window"],
      see: "aieng#t-d-cost",
      table: { head: ["", "Ollama", "vLLM"], rows: [
        ["Made for", "One developer, a demo, a small team", "Many users at once, on GPU servers"],
        ["Strength", "Runs in minutes, also on a laptop", "High throughput: requests share the GPU, and memory is used in blocks [[vllm]]"],
        ["Watch out", "On a small card, a short context by default, and usually one request at a time per model", "Needs planning: memory, batch limits, watching the queue"]
      ] },
      more: [
        "Memory for the weights: the number of parameters times the bytes per number. 8 billion parameters need 16 GB with 16 bits, 8 GB with 8 bits and 4 GB with 4 bits. That is quantization: numbers with fewer bits. You save memory and lose a little quality, so test it on your cases [[hf_quant]].",
        "Then comes the KV cache, which grows with every token of every open chat (see the topic The KV cache, and why generation is slow). It is often the real limit. When vLLM runs out of space for it, it stops some requests and computes them again later, which makes them slow [[k_vllmopt]].",
        "Several GPUs: if the model fits on one, use one, and run more copies for more users. If it doesn't fit, tensor parallelism splits each layer over the GPUs of one machine. Over several machines, pipeline parallelism gives each machine some of the layers [[k_vllmpar]].",
        "Ollama picks the context by the memory of the graphics card: about 4,000 tokens below 24 GB, 32,000 from there, and 256,000 from 48 GB [[k_ollamactx]]. Parallel requests make the memory for the context grow, and most setups start with one request at a time per model [[k_ollama]]."
      ],
      ex: { label: "How much memory? Weights and KV cache (tested with python3 -I)", code: "def gigabytes(b):\n    return round(b / 1e9, 1)\n\nparams = 8e9                                       # a model with 8 billion numbers\nfor name, size in ((\"16 bit\", 2), (\"8 bit\", 1), (\"4 bit\", 0.5)):\n    print(name, gigabytes(params * size), \"GB for the weights\")     # 16.0, 8.0, 4.0\n\nlayers, kv_heads, head_size = 32, 8, 128           # read these from the model's config file\nper_token = 2 * layers * kv_heads * head_size * 2  # a key and a value, in every layer, 2 bytes per number\nprint(per_token, \"bytes per token\")                # 131072 bytes per token\nprint(gigabytes(per_token * 8_000 * 20), \"GB for 20 chats of 8,000 tokens\")   # 21.0 GB for 20 chats of 8,000 tokens", note: "An example of a model with 8 billion parameters, 32 layers and 8 key-value heads of 128 numbers. Read the real values from the model's config file. With 16 bits, the weights need 16 GB, and 20 long chats need another 21 GB. So the chats need more than the model." },
      breaks: [
        "**Counting only the weights.** The KV cache for twenty long chats can be larger than the model.",
        "**Ollama for a hundred users.** It's built for easy local use. Say so, and name a server like vLLM.",
        "**\"Our own model is cheaper.\"** Only if the GPU is busy most of the day. Count the hours when nobody asks, and the people who keep it running."
      ],
      checks: [
        "Work out the memory for your model, your context and your number of users.",
        "Test with as many users at once as you expect, and watch the time to the first word.",
        "Compare the 4-bit version with the full one on your own cases."
      ],
      q: "You have to run an open model on your own servers. What do you need, and what goes wrong?",
      a: "I start with the memory. A model with 8 billion parameters needs about 16 gigabytes with 16-bit numbers. With 4 bits, it's about 4. Then comes the part that people forget: each open chat needs memory for its tokens, the KV cache. Twenty long chats can need more than the model itself.\n\nThen the software. For trying things out, I use Ollama, because it runs in minutes. For real users, I'd take a server like vLLM. It puts many requests together on the GPU and uses the memory well.\n\nIf the model fits on one GPU, I use one, and add copies for more users. If it doesn't fit, I split each layer over the GPUs in one machine.\n\nWhat goes wrong? The context is shorter than people think, so the model forgets the beginning. The memory fills up, and answers get slow. And the smaller version makes mistakes that the full one doesn't make.\n\nSo I test with the real number of users and with my own cases. And I ask if we need this at all. An API is often cheaper, unless the data must stay with us.",
      short: "Memory first: 8 billion parameters need about 16 GB with 16 bits, or 4 GB with 4 bits. Then the KV cache, which grows with every open chat and can need more than the model. Ollama is fine for trying things out, vLLM for many users. If the model fits on one GPU, I add copies. If not, I split it. And I test with the real number of users and compare the cost with an API.",
      points: [
        "**The weights.** Parameters times bytes: 8 billion need 16 GB with 16 bits and 4 GB with 4 bits.",
        "**The KV cache.** It grows with every token of every open chat, and is often the real limit.",
        "**Ollama or vLLM.** One is for quick local use, the other for many users at once.",
        "**Several GPUs.** Copies if the model fits on one, a split if it doesn't.",
        "**Is it worth it?** Only when the data must stay inside, or when the GPU is busy most of the day."
      ],
      basis: "know",
      next: [
        { q: "What is quantization, and what do you lose?", a: "The weights are stored with fewer bits, for example 4 in place of 16. The model needs a quarter of the memory. Quality drops a little, and not evenly: simple chat stays fine, while long reasoning or rare languages can get worse. So I compare both versions on my cases." },
        { q: "How do you split a model over several GPUs?", a: "With tensor parallelism, each GPU computes a part of every layer, and they exchange results all the time. So they should sit in one machine with a fast link. With pipeline parallelism, each GPU has some of the layers and passes its result on. That works over several machines." },
        { q: "It gets slow with 50 users. Where do you look?", a: "At the queue and the KV cache first. If requests wait, or are stopped and computed again, the memory is full. Then I limit the context, allow fewer requests at once, use a smaller version, or add another copy." }
      ],
      s: "bank2 n_infosys_local n_capgemini_llm n_point72 hf_quant k_vllmopt k_vllmpar k_ollama k_ollamactx vllm"
    },

    {
      id: "d-many", group: "design", imp: "more",
      title: "Thousands of model calls: limits, retries and starting again",
      why: "Snowflake wanted a queue with workers, retries and a place for failed jobs [[n_snowflake]], Sierra retries around a failing call [[n_sierra_retry]], EY the idea behind backoff [[n_ey]]. ByteDance asked how 10,000 videos continue after a crash without running twice [[n_bytedance]]. 7 reports of our second count ask this [[bank2]].",
      what: "Run a fixed number of calls at the same time, wait and try again when the server is busy, and save each result at once. Then a crash costs you a few items and not the night.",
      terms: ["rate-limit", "exponential-backoff", "retry-after", "idempotent", "message-batches"],
      see: "aieng#t-d-cost",
      table: { head: ["Error", "Try again?", "Why"], rows: [
        ["429, too many requests", "Yes, after a pause", "The limit frees up. Use the time in the `retry-after` header"],
        ["500, 503, overloaded", "Yes, a few times", "Usually short"],
        ["Timeout", "Yes, if repeating does no harm", "The first call may have worked. A payment needs an idempotency key"],
        ["400, bad request", "No", "The same request fails again. Save it and look at it"],
        ["401 or 403", "No, and stop everything", "The key or the rights are wrong for all items"]
      ] },
      more: [
        "If nobody waits for the result, use the provider's batch service. It costs half and has its own limits. At Claude, one batch takes up to 100,000 requests, most finish within an hour, and it ends after 24 hours (December 2026) [[c_batch]]. Say this first, because it's often the better answer than clever code.",
        "A semaphore is a counter with places. Each call takes a place and gives it back at the end, so never more than n run at the same time [[k_sync]].",
        "Why a random pause? If a hundred calls fail together and all wait exactly two seconds, they come back together and fail again. The random part (jitter) spreads them out.",
        "The SDKs of the providers already retry some errors by themselves [[c_errors]]. Know their setting before you add your own, or three tries turn into nine."
      ],
      ex: { label: "Many calls with a limit, retries, saved results and a list of failures (tested with python3 -I)", code: "import asyncio, random\n\nclass Busy(Exception):                             # stands for a 429 or an overloaded server\n    pass\n\nasync def with_retry(call, item, tries=4, base=0.01):\n    for n in range(tries):\n        try:\n            async with asyncio.timeout(5):\n                return await call(item)\n        except (Busy, TimeoutError):               # only errors that can go away by themselves\n            if n == tries - 1:\n                raise\n            await asyncio.sleep(random.uniform(0, base * 2 ** n))     # wait longer each time, not in step\n\nasync def run_all(items, call, done, at_once=3):   # done: results saved so far, so a restart skips them\n    slots, failed = asyncio.Semaphore(at_once), {}\n    async def one(item):\n        async with slots:\n            try:\n                done[item] = await with_retry(call, item)       # in real use: write to a file or a table here\n            except Exception as e:\n                failed[item] = repr(e)             # one bad item must not stop the rest\n    await asyncio.gather(*(one(i) for i in items if i not in done))\n    return failed\n\nseen, running, most = {}, 0, 0\nasync def fake_model(item):\n    global running, most\n    running += 1; most = max(most, running)\n    await asyncio.sleep(0.001)\n    running -= 1\n    seen[item] = seen.get(item, 0) + 1\n    if item == \"doc4\": raise ValueError(\"empty document\")\n    if item == \"doc2\" and seen[item] < 3: raise Busy()\n    return item.upper()\n\ndone = {\"doc1\": \"DOC1\"}                            # finished before the crash\nfailed = asyncio.run(run_all([f\"doc{i}\" for i in range(1, 8)], fake_model, done))\nprint(len(done), failed, \"tries for doc2:\", seen[\"doc2\"], \"| at most\", most, \"at once | doc1 again:\", \"doc1\" in seen)\n# 6 {'doc4': \"ValueError('empty document')\"} tries for doc2: 3 | at most 3 at once | doc1 again: False", note: "The model is fake: doc2 is busy twice, and doc4 is empty and always fails. doc1 was finished before the \"crash\", so it doesn't run again. In real use, `done` is a table or a file that is written after every item." },
      breaks: [
        "**`gather` over 10,000 calls.** They all start at once, and the provider answers with 429. Use a limit.",
        "**Trying again after every error.** A bad request stays bad. Repeat only what can go away by itself.",
        "**Saving at the end.** One crash at item 9,900 and everything is lost. Save after each item."
      ],
      checks: [
        "Stop the run in the middle and start it again. Are any items done twice?",
        "Let one item always fail. Does the rest finish, and is the item on the list?",
        "Compare the number of calls with the number of items. Many more means hidden retries."
      ],
      q: "You have to run 10,000 documents through an LLM. How do you do it?",
      a: "My first question is when the results are needed. If tomorrow is fine, I use the provider's batch service. It costs half and takes care of the limits.\n\nIf I need them now, I write a worker. It runs a fixed number of calls at the same time, maybe 20, with a semaphore. The right number comes from our rate limit.\n\nWhen the server says \"too many requests\" or is overloaded, the call waits and tries again. The pause doubles each time, with a random part, so the calls don't all come back together. I stop after four or five tries. A bad request I don't repeat, because it would fail again.\n\nEach result is saved at once, with the id of the document. If the program crashes, it starts again and skips what is done. Documents that fail for good go on a list with the reason, and the rest goes on.\n\nBefore the full run, I do 100 documents. I check the quality, and I work out the cost and the time. During the run, I watch three numbers: done, failed, and the money spent.",
      short: "If the results can wait, I use the provider's batch service at half the price. Otherwise a worker runs maybe 20 calls at a time. On \"too many requests\", it waits, doubling the pause with a random part, and stops after a few tries. Bad requests aren't repeated. Each result is saved at once, so a restart skips what is done. Failures go on a list. And I test 100 documents first.",
      points: [
        "**Ask when it's needed.** A batch service costs half if the results can wait.",
        "**A fixed number at a time.** A semaphore keeps you below the rate limit.",
        "**Retry with a growing, random pause.** Only for errors that go away, and only a few times.",
        "**Save after each item.** A restart skips what is done, and failures go on a list.",
        "**Try 100 first.** You see quality, cost and time before you pay for 10,000."
      ],
      basis: "know",
      next: [
        { q: "The program crashed after 6,000. How do you go on?", a: "Each result was saved with the document's id, so I load the ids that are done and run only the rest. At most, the 20 that were running are lost. If a step changes something outside, like sending a mail, I also save \"started\", so I can check those by hand." },
        { q: "How do you find the right number of parallel calls?", a: "From the limit. If we have 1,000 calls per minute and one call takes 6 seconds, 100 at a time would use all of it. I start at half, because tokens per minute are a second limit, and other parts of the product need room. Then I go up until I see the first 429." },
        { q: "Threads or asyncio?", a: "Both work, because the program mostly waits for the network. I take asyncio for many calls, since a waiting task costs almost nothing. If a library can't do async, a pool of 20 threads is fine too." },
        { q: "What is a dead-letter queue?", a: "A place for jobs that failed too often. Without it, a bad job comes back again and again and blocks the others. Somebody looks at it, fixes the cause, and sends the jobs back in. An alarm tells us when it starts to fill." }
      ],
      s: "bank2 n_snowflake n_sierra_retry n_ey n_bytedance c_batch c_errors k_sync"
    },

    {
      id: "d-cache", group: "design", imp: "less",
      title: "Caching answers: the same question, a similar question, the same prompt",
      why: "Qualified Health wanted answers in under 3 seconds over 200 documents per session, and a semantic cache was part of the talk [[n_qualified]]. 2 reports of our second count ask about caching for LLM features [[bank2]].",
      what: "Three different caches. An exact cache returns a stored answer for the same text. A semantic cache does it for a similar question. A prompt cache at the provider makes a repeated beginning of the prompt cheaper, and the model still answers fresh.",
      terms: ["prompt-caching", "cache-key", "embedding"],
      see: "aieng#t-d-cost",
      table: { head: ["Cache", "It hits when", "You save", "The risk"], rows: [
        ["Exact", "The text is the same", "The whole call", "Old answers"],
        ["Semantic", "The meaning is close enough", "The whole call", "A wrong answer that looks right"],
        ["Prompt cache of the provider", "The beginning of the prompt is the same", "Most of the price of that part, and time", "None for the content"]
      ] },
      more: [
        "The limit decides everything. AWS gives this picture for its semantic cache: at a similarity of 0.95 about a quarter of the questions hit, at 0.80 about three quarters, with more wrong hits. It suggests to start between 0.90 and 0.95 and to go lower while you check the answers. For health, law and money, stay strict [[k_awscache]].",
        "Watch the direction of the number. Azure's gateway uses a distance, so there a lower limit is stricter, and it suggests to start at 0.05. Its `vary-by` setting keeps groups of users apart [[k_azcache]].",
        "Prompt caching is the safe start: put the fixed part first (instructions, tools, documents) and the question last. If one character changes in the fixed part, everything after it has to be read again at the full price [[c_cache]]. JD asked exactly that: what happens to the cache if one character of the prompt changes [[n_jd]]?"
      ],
      ex: { label: "A small semantic cache, and how \"not\" slips through (tested with python3 -I)", code: "import math, re\nfrom collections import Counter\n\ndef embed(text):                                   # stand-in for an embedding model: counts words\n    return Counter(re.findall(r\"[a-z']+\", text.lower()))\n\ndef cosine(a, b):\n    dot = sum(a[w] * b[w] for w in a)\n    return dot / math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))\n\nclass Cache:\n    def __init__(self, limit):\n        self.limit, self.rows = limit, []\n    def get(self, group, question):                # group: company, language, rights. Never mix them\n        q = embed(question)\n        hits = [(cosine(q, v), answer) for g, v, answer in self.rows if g == group]\n        best = max(hits, default=(0, None), key=lambda h: h[0])\n        return best[1] if best[0] >= self.limit else None\n    def put(self, group, question, answer):\n        self.rows.append((group, embed(question), answer))\n\nfor limit in (0.95, 0.80):\n    c = Cache(limit)\n    c.put(\"shop-a\", \"How do I cancel my order?\", \"Open Orders and press Cancel.\")\n    print(limit, c.get(\"shop-a\", \"how do i cancel my order\"), \"|\",\n          c.get(\"shop-a\", \"How do I not cancel my order?\"), \"|\", c.get(\"shop-b\", \"How do I cancel my order?\"))\n# 0.95 Open Orders and press Cancel. | None | None\n# 0.8 Open Orders and press Cancel. | Open Orders and press Cancel. | None", note: "Here the similarity only counts words, so that it runs without a model. The question with \"not\" has a similarity of 0.93. At a limit of 0.95 it's a miss, at 0.80 the user gets the opposite of what they asked. Shop B never sees the answers of shop A." },
      breaks: [
        "**One cache for all users.** \"What is my balance?\" is the same text for everybody. Personal answers don't belong in a shared cache.",
        "**No date of expiry.** The price list changes, and the cache goes on with the old one. Clear entries when their source changes.",
        "**A semantic cache as the first step.** Start with prompt caching. It saves money without the risk of a wrong answer."
      ],
      checks: [
        "Take 100 hits and read both questions. Would the same answer be right?",
        "Test pairs that differ in one word: with and without, 2025 and 2026, can and can't.",
        "Measure how often the cache hits. Below 10%, it's hardly worth the trouble."
      ],
      q: "Would you cache the answers of an LLM? How?",
      a: "Yes, but in steps, from safe to risky.\n\nFirst the prompt cache of the provider. I put the fixed part at the beginning, so instructions, tools and long documents, and the question at the end. The repeated part gets much cheaper and faster, and the answer is still written fresh. So there's no risk.\n\nSecond, an exact cache for questions that come again and again with the same text, like buttons with ready questions. The key holds the text, the language, the model, the prompt version, and the group of users. Entries expire, and they are deleted when their source changes.\n\nThird, a semantic cache. It compares embeddings and returns a stored answer if the question is close enough. That can save a lot in support, where people ask the same thing in many ways. But it can be wrong: \"cancel my order\" and \"don't cancel my order\" look alike. So I start with a strict limit, read real hits, and leave out everything personal.\n\nThen I measure: how often does it hit, and how many hits were wrong? If it saves 5% and causes wrong answers, I switch it off.",
      short: "In steps, from safe to risky. First the provider's prompt cache: fixed parts at the beginning, the question at the end. It's cheaper, and the answer stays fresh. Then an exact cache for repeated questions, with an expiry date. Last, a semantic cache for similar questions, with a strict limit, because \"cancel\" and \"don't cancel\" look alike. Nothing personal goes into a shared cache.",
      points: [
        "**Prompt cache first.** Fixed parts at the beginning, cheaper and faster, no risk for the answer.",
        "**Exact cache.** For repeated questions, with language, prompt version and user group in the key.",
        "**Semantic cache.** Finds similar questions, but one small word can turn the meaning around.",
        "**Strict first.** Start at about 0.95 similarity and go lower only while you read real hits.",
        "**Never personal, never forever.** Keep users apart, and delete entries when the source changes."
      ],
      basis: "know",
      next: [
        { q: "How do you set the limit?", a: "With real pairs. I take 200 pairs of questions, and people mark whether the same answer fits. Then I choose the limit where almost no wrong pair gets through. A missed hit costs a cent. A wrong answer can cost a customer." },
        { q: "How do you keep the cache fresh?", a: "Each entry knows the documents it came from. When a document changes, its entries are deleted. On top, everything expires, maybe after an hour for prices and a day for general facts." },
        { q: "The conversation matters. Can you still cache?", a: "Rarely. \"And for Canada?\" means something different each time. I could cache after the rewrite, when it's a full question. The first question of a chat is the best place for a cache, because it has no history." }
      ],
      s: "bank2 n_qualified n_jd k_awscache k_azcache c_cache"
    },

    {
      id: "d-gpu", group: "design", imp: "less",
      title: "Batching requests for a GPU",
      why: "Two reports of our first count ask how to group live requests for a model on a GPU [[bank]], and Datadog had candidates review code that groups 40 requests and crashes under load [[n_datadog]].",
      what: "A GPU can often run eight small requests in little more time than one. So a small service collects the requests for a few milliseconds, runs them together, and gives each caller their own answer.",
      terms: ["ml-inference", "batch-call", "ml-batch-size"],
      see: "aieng#t-d-cost",
      table: { head: ["Way", "How", "Good for"], rows: [
        ["Fixed batches", "Wait until 32 are there", "Work at night, nobody waits"],
        ["Dynamic batches", "Up to 8, or 20 milliseconds, whatever comes first", "Embeddings, classifiers, reranking"],
        ["Continuous batching", "A new request joins as soon as another one is finished, after every token", "LLMs that write long answers. vLLM does this for you"]
      ] },
      more: [
        "Two numbers steer it: the largest batch and the longest wait. More wait means more requests per second and a slower single answer. Start with a few milliseconds.",
        "For LLMs, a fixed batch wastes the GPU, because the short answers wait for the longest one. Continuous batching fixes that: at each step, finished requests leave and waiting ones join [[vllm]].",
        "In a review of such code, look for these: one bad request kills the whole batch, a caller waits forever after an error, the queue has no upper limit, and the model call blocks the event loop."
      ],
      ex: { label: "Collect requests, run them together, give each caller the answer (tested with python3 -I)", code: "import asyncio\n\nclass Batcher:                                     # many requests come in, the GPU gets them in groups\n    def __init__(self, run_batch, most=4, wait=0.02):\n        self.run_batch, self.most, self.wait = run_batch, most, wait\n        self.queue = asyncio.Queue()\n        self.task = asyncio.create_task(self.loop())\n\n    async def ask(self, text):\n        answer = asyncio.get_running_loop().create_future()\n        await self.queue.put((text, answer))\n        return await answer\n\n    async def loop(self):\n        while True:\n            batch = [await self.queue.get()]       # sleep until the first request\n            end = asyncio.get_running_loop().time() + self.wait\n            while len(batch) < self.most:          # then wait a moment for more\n                left = end - asyncio.get_running_loop().time()\n                try:\n                    batch.append(await asyncio.wait_for(self.queue.get(), max(left, 0)))\n                except TimeoutError:\n                    break\n            try:\n                results = await asyncio.to_thread(self.run_batch, [text for text, _ in batch])\n                for (_, answer), r in zip(batch, results):\n                    if not answer.done(): answer.set_result(r)\n            except Exception as e:                 # a failed batch must not leave anybody waiting\n                for _, answer in batch:\n                    if not answer.done(): answer.set_exception(e)\n\nsizes = []\ndef model(texts):                                  # stands for one run on the GPU\n    sizes.append(len(texts))\n    return [t.upper() for t in texts]\n\nasync def main():\n    b = Batcher(model)\n    out = await asyncio.gather(*(b.ask(f\"q{i}\") for i in range(6)))\n    b.task.cancel()\n    return out\n\nprint(asyncio.run(main()), sizes)                  # ['Q0', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5'] [4, 2]", note: "Six requests come at the same time, and at most four fit into a batch, so the model runs twice: with 4 and with 2. The model call runs in a thread, so the event loop can go on collecting. If a batch fails, every caller gets the error." },
      breaks: [
        "**Waiting until the batch is full.** At night there's one user, and they wait forever. There must be a longest wait.",
        "**Losing the order.** Each answer has to go back to the caller who asked. Keep request and answer together.",
        "**No upper limit for the queue.** Under load it grows until the memory is full. Refuse new requests early, with a clear error."
      ],
      checks: [
        "Send one request alone. It must come back after the short wait.",
        "Send one bad request among good ones. What do the others get?",
        "Plot requests per second and the slowest 5% for several batch sizes."
      ],
      q: "Many users call a model on one GPU. How do you batch their requests?",
      a: "A GPU works on many inputs at once, so one request at a time wastes it. I put a small batcher in front.\n\nEach request goes into a queue with a place for its answer. A loop takes the first one, then waits a very short time for more, maybe 20 milliseconds or until eight are there. It runs the model once for all of them and gives each caller their own result.\n\nThe two settings are the largest batch and the longest wait. I start with the wait that the users don't notice, and then make the batch as large as the memory allows.\n\nThe details matter under load. If a batch fails, every caller must get an error, and nobody may wait forever. The queue has an upper limit, and above it, new requests are refused at once. And the model call runs outside the event loop, so new requests can still come in.\n\nThat's right for embeddings or a classifier. For an LLM that writes long answers, I'd use a server like vLLM. It adds new requests after each token, so short answers don't wait for long ones.",
      short: "A GPU does many inputs at once, so I put a batcher in front. Requests go into a queue. A loop takes the first, waits a few milliseconds for more, runs the model once, and gives each caller their own answer. A failed batch returns an error to everybody, and the queue has an upper limit. For LLMs I'd use vLLM, because it lets new requests join after every token.",
      points: [
        "**Why.** A GPU can often run eight small inputs in little more time than one.",
        "**Queue and loop.** Take the first request, wait a few milliseconds for more, and run once.",
        "**Two settings.** The largest batch and the longest wait.",
        "**Under load.** Errors go to every caller, and the queue has an upper limit.",
        "**LLMs are different.** Continuous batching lets requests join and leave after each token."
      ],
      basis: "know",
      next: [
        { q: "What do you lose with larger batches?", a: "Time for the single user, because they wait for others and the run itself takes longer. And memory. So I look at the slowest 5% of the requests, not only at the total per second." },
        { q: "One request in the batch is broken. What happens?", a: "I check inputs before they enter the queue, so most broken ones never get there. If a batch still fails, I can run its requests one by one. Then only the bad one gets an error." }
      ],
      s: "bank n_datadog vllm"
    },

    {
      id: "d-voice", group: "design", imp: "less",
      title: "Design a voice agent",
      why: "Sable AI asked for a voice agent like its own product, and how voice and actions stay in step [[n_sable]]. Lenovo asked how a speech-to-text pipeline handles noise [[n_lenovo]]. 6 reports of our second count are about voice [[bank2]].",
      what: "Speech comes in, a model decides, speech goes out, and all of it within about a second. The hard parts are not the words: who is talking, when are they finished, and what happens when they interrupt.",
      terms: ["voice-activity-detection", "speech-to-speech-model", "websocket", "tool-use"],
      see: "design#t-guardrails",
      table: { head: ["Design", "How it works", "Good for"], rows: [
        ["A chain", "Speech to text, then a text model, then text to speech", "Control: you can read, check and log the text at each step"],
        ["One voice model", "One model hears and speaks, over an open connection", "Natural talk, fast answers, interruptions"],
        ["A mix", "The voice model talks, and hard tasks go to a second model behind it", "Natural talk with difficult tasks"]
      ] },
      more: [
        "OpenAI's guide describes these designs. It suggests the chain when you want to look at or change the text between the steps [[k_ovoice]].",
        "When is the person finished? The simple way is silence: after half a second without speech, the turn ends. A longer silence interrupts people less but feels slow. In a noisy place, raise the level that counts as speech. The newer way lets a model judge from the words whether the sentence is complete [[k_ovad]].",
        "Voice and action in step: say something before a slow tool call (\"One moment, I'm looking that up\"), and say \"it's booked\" only after the system has confirmed it.",
        "Numbers and names are where speech recognition fails. Read them back: \"That was A as in Anna, seven, two. Is that right?\" On a phone, let people type the number."
      ],
      breaks: [
        "**Designing it like a chat with sound.** Three seconds of silence are fine in a chat. On the phone, people say \"hello?\" and start again.",
        "**No plan for interruptions.** When the person speaks, the voice must stop at once, and the model must know which part was heard.",
        "**Long answers.** Nobody listens to five points. Give one or two sentences and ask if they want more."
      ],
      checks: [
        "Measure the time from the end of the question to the first sound, for the slowest 5% of the turns.",
        "Test with noise, accents, and two people talking.",
        "Interrupt it in the middle of a booking. What is the state afterwards?"
      ],
      q: "Design a voice agent that books appointments by phone.",
      a: "I'd first ask how many calls there are, in which languages, and what happens today when nobody answers.\n\nFor the design, I'd start with a chain: speech to text, a text model with tools, then text to speech. All three stream, so the voice can start before the whole answer is ready. I choose the chain because I can read and check the text at each step. If the talk feels slow, I'd test a single voice model.\n\nThe target is about one second from the end of the question to the first sound. If a tool needs longer, the agent says \"one moment, I'm checking the calendar\".\n\nTurn-taking is the hard part. The agent waits for a short silence, and it stops speaking at once when the caller interrupts.\n\nFor the booking, it reads back the day, time and name, and waits for a yes. Code writes the appointment, and only then does the agent say \"it's booked\".\n\nIt says at the start that it's an AI, and a person can take over at any time. I measure booked appointments, handovers, and the slowest answers. And I test with noise and accents before the first real call.",
      short: "A chain that streams: speech to text, a model with tools, text to speech. I can check the text at each step. The target is about one second to the first sound, and before a slow lookup the agent says \"one moment\". It stops when the caller interrupts. It reads back day, time and name, books only after a yes, and says \"it's booked\" only when the system confirms. A person can always take over.",
      points: [
        "**Choose the design.** A chain gives control, and one voice model sounds more natural.",
        "**One second.** Stream every step, and say something before a slow lookup.",
        "**Turn-taking.** Wait for a short silence, and stop at once when the caller speaks.",
        "**Read back and confirm.** Names, dates and numbers are repeated before anything is booked.",
        "**A way to a person.** It says that it's an AI, and hands over with a short summary."
      ],
      basis: "know",
      next: [
        { q: "How do you handle a noisy line?", a: "I raise the level that counts as speech, and remove noise before the recognition. I also give the recognizer the words I expect, like product names. If it's unsure twice, the agent asks for a number on the keypad or passes the call to a person. And I test with real, noisy recordings." },
        { q: "How do voice and actions stay in step?", a: "The action leads. The agent may say what it's about to do, but it reports a result only after the tool has answered. If the caller interrupts during a booking, code finishes or cancels it first, and then the agent says what happened." },
        { q: "What about privacy?", a: "The caller hears at the start that the call is processed and that it's an AI. We store the text and not the sound, if we can, and mask card numbers. Recordings are deleted after a fixed time. The rules differ by country and state, so legal has to look at it." }
      ],
      s: "bank2 n_sable n_lenovo k_ovoice k_ovad"
    },

    {
      id: "d-chat", group: "design", imp: "more",
      title: "Design ChatGPT",
      why: "Apple [[n_apple]], OpenAI [[n_openai_chat]] and Plaid [[n_plaid]] asked it nearly word for word. OpenAI said not to worry about scale, and wanted to know why SSE and not WebSocket, and how a long chat stays quick on the screen [[n_openai_chat]]. 3 reports of our second count ask for a chat product like this [[bank2]].",
      what: "A chat product around a model that already exists. The interesting parts: the answer comes piece by piece, the history grows, the model is slow and expensive, and the user may close the tab.",
      terms: ["context-window", "prompt-caching", "rate-limit", "websocket"],
      see: "design#t-llmwork",
      table: { head: ["Part", "What it does", "The question that follows"], rows: [
        ["Browser", "Shows the pieces, offers a stop button", "How does a chat with 500 messages stay quick?"],
        ["Chat service", "Checks the user, loads the history, builds the prompt", "What do you do when the history is too long?"],
        ["Stream", "Sends pieces to the browser", "Why SSE and not WebSocket?"],
        ["Model gateway", "One place for keys, limits, retries, a second model", "What if the provider is down?"],
        ["Database", "Users, chats, messages", "When do you save the answer?"],
        ["Queue", "Titles, summaries, file reading", "What can wait?"]
      ] },
      more: [
        "Why SSE (server-sent events)? The stream goes only one way, it's normal HTTP, and the browser can connect again by itself [[mdn_sse]]. The next question of the user is simply a new request. WebSocket pays when both sides send all the time, as with voice.",
        "The tables: chats (id, user, title, time) and messages (id, chat, role, text, status, model, tokens, time). The status can be writing, done, stopped or failed, so a lost connection leaves a clear state.",
        "A quick sum helps: 1 million users a day with 10 messages are 10 million answers a day, so about 120 per second. If one answer takes 10 seconds, about 1,200 streams are open on average, and maybe three times as many at the busy hour. That is why open connections, and not the database, set the size.",
        "On the screen: draw only the messages that can be seen, and add new pieces to the last message without drawing the others again."
      ],
      breaks: [
        "**Designing the model.** Unless they ask, the model is a service that you call. Say that in the first minute.",
        "**Forgetting the stop button.** Closing the tab must also stop the model, or you pay for text that nobody reads.",
        "**Sending the whole history each time.** The price grows with every message. Say what you cut, and what you summarize."
      ],
      checks: [
        "Say what is out: training the model, payments, plugins.",
        "Follow one message from the key press to the saved answer.",
        "Name the two most expensive parts."
      ],
      q: "Design ChatGPT.",
      a: "I'd first agree on what's in. The model exists, and we call it. We build the chat: send a message, see the answer appear, find old chats. No images and no payments today.\n\nOne message goes like this. The browser sends it to our chat service. The service checks the user and their limit, saves the message, and loads the history. It builds the prompt and calls the model through a gateway. The pieces come back, and we pass them on at once with server-sent events. At the end, we save the whole answer with its tokens.\n\nI use SSE, because the stream only goes one way and it's normal HTTP. If the user presses stop or closes the tab, we cancel the call to the model.\n\nThe data is simple: users, chats and messages, split by user. Titles and summaries run later, in a queue.\n\nWhat gets hard is the history. When it's long, I keep the last turns and a summary of the rest. The fixed beginning is cached at the provider.\n\nThe model is the slow and expensive part. So there are limits per user, a second model for bad days, and a watch on the first word.",
      short: "The model exists, so we build the chat around it. A message goes to the chat service, which checks the user, saves it, loads the history and calls the model through a gateway. The pieces go to the browser with server-sent events, and the full answer is saved at the end. Stop cancels the model call. Long histories get a summary. The model is slow and expensive, so I add limits and a fallback.",
      points: [
        "**Agree on the edges.** The model exists, and we build the chat around it.",
        "**One message, start to end.** Check, save, load the history, call the model, stream, save.",
        "**SSE.** The stream goes one way over normal HTTP, and stop cancels the model call.",
        "**Simple data.** Users, chats, messages with a status, split by user.",
        "**The history and the price.** Last turns plus a summary, a cached beginning, limits per user."
      ],
      basis: "know",
      next: [
        { q: "Why SSE and not WebSocket?", a: "The answer flows only from us to the browser. SSE is normal HTTP, so it works with our login, proxies and logs, and the browser reconnects by itself. The user's next message is a new request. I'd take WebSocket for voice, or when several people write in one chat." },
        { q: "The connection breaks in the middle of an answer. What does the user see?", a: "The answer goes on at our side and is saved. When the browser comes back, it asks for the message by its id, shows what's there and follows the rest. For that, the service writes the pieces to a short store, like Redis, and not only to the open connection." },
        { q: "How do you search old chats?", a: "First with a normal text search over the user's own messages. That's cheap, and people often remember a word. Search by meaning can come later. In both cases, the user id is part of every query, so nobody sees foreign chats." },
        { q: "How do you keep the cost down?", a: "Shorter prompts first: cut the history and cache the fixed part. Then a small model for easy requests like titles. Then limits per user, with a clear message. I'd watch the cost per active user each day, because a few heavy users usually cause most of it." }
      ],
      s: "bank2 n_apple n_openai_chat n_plaid mdn_sse"
    }
  ]);
})();
