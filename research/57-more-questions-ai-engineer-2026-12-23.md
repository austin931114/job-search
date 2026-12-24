# More questions for AI engineer interviews

Date: 2026-12-23. Bank: `rq-ai-engineer` (it goes to `research_notes/Asked questions by job/`). The questions behind it: [`research_notes/AI engineer interview questions/questions.csv`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/AI%20engineer%20interview%20questions/questions.csv).

The question of this note: what do interviewers ask for AI engineer, applied AI engineer, LLM engineer, agent engineer and forward deployed AI engineer jobs, and which of these questions could the study site not answer?

## In short

- **521 reports** that the older question tables don't have, 433 of them from 2026 and the rest from 2025. A report is one page and its year. They name 176 different questions.
- **The past project is the center of the interview.** 230 reports ask for one, more than for any other question. The follow-ups go down until the candidate can't explain a choice or a number.
- **RAG and agents come next.** Explaining RAG (64), designing an agent (41), vector search (34), designing a RAG system (26).
- **Coding has two forms.** 161 reports have a classic puzzle, and 115 have a practical task: fix a service, build in stages, write a small RAG pipeline, clean a CSV file, or build an app with an AI assistant.
- **The site had no answer for 48 of the questions.** 36 new answers are written. 12 were left to the developer session. It has written answers for 11 of them and for some of the classic designs.

## The questions with 10 or more reports

"2026" counts the reports of that year. The place is the part of the site with the answer.

| | Question | Reports | 2026 | Answer |
|---|---|---|---|---|
| 1 | Walk me through an AI project that you built. | 230 | 190 | New: `aieng#ps-project` |
| 2 | A LeetCode-style puzzle, live | 89 | 74 | `se#algo` |
| 3 | Tell me about a conflict, a failure, or a time under pressure | 74 | 65 | `se#stories` |
| 4 | Explain how RAG works, step by step. | 64 | 55 | `aieng#r-explain` |
| 5 | An online test before the interviews | 63 | 50 | `se#assessment` |
| 6 | Tell me about yourself | 57 | 48 | `hire#intro` |
| 7 | Why this company, and why this role? | 44 | 32 | `se#why` |
| 8 | Design an agent that answers customers, looks up orders and handles returns. | 41 | 37 | `aieng#a-design` |
| 9 | Take-home: build a small agent or a RAG app, and explain it afterwards. | 37 | 30 | `se#takehome` |
| 10 | Explain how a transformer works. | 35 | 26 | `aieng#b-transformer` |
| 11 | How does vector search work, and what does an index like HNSW change? | 34 | 30 | New: `aieng#r-index` |
| 12 | Python in depth: lists and tuples, decorators, generators, threads, processes and asyncio, the GIL. | 26 | 20 | New: the developer session |
| 13 | Design a RAG system for a company with documents and business data. | 26 | 22 | `aieng#r-design` |
| 14 | Pay, start date, and why you want to leave | 26 | 20 | `hire#screen` |
| 15 | How do you reduce hallucinations? | 25 | 23 | `aieng#e-halluc` |
| 16 | What is the difference between supervised and unsupervised learning? | 25 | 19 | `sup-ml` |
| 17 | How do you split documents into chunks, and how do you choose the size? | 24 | 20 | New: `aieng#r-chunk` |
| 18 | When is an agent the right choice, and when are fixed steps better? | 23 | 22 | `aieng#a-define` |
| 19 | Build this small app with an AI assistant while we watch. | 23 | 21 | `coding#airound` |
| 20 | How does a language model work? | 23 | 18 | `design#llmwork` |
| 21 | What is MCP, and how is it different from function calling? | 22 | 19 | New: `aieng#a-mcp` |
| 22 | Here is a small service with failing tests. Find the bugs and fix them. | 22 | 19 | `coding#debugrepo` |
| 23 | What are embeddings, and how do you choose an embedding model? | 21 | 16 | `aieng#b-embed` |
| 24 | What is the difference between LangChain and LangGraph, and when do you use which? | 19 | 17 | New: `aieng#a-graph` |
| 25 | How do you give an agent short-term and long-term memory? | 19 | 15 | `aieng#a-state` |
| 26 | What are the four ideas of object-oriented programming? Explain the SOLID principles. | 18 | 15 | New: the developer session |
| 27 | What is the difference between generative AI and agentic AI? | 18 | 16 | New: `aieng#a-kinds` |
| 28 | Present a system that you built, and defend your choices. | 18 | 8 | `se#present` |
| 29 | Design a classic system: file storage, a scheduler, a ride service or a leaderboard. | 17 | 14 | Partly new: the developer session |
| 30 | Would you use an agent framework or write the loop yourself? | 17 | 13 | `aieng#a-frame` |
| 31 | When would you use several agents instead of one, and how do they work together? | 17 | 15 | New: `aieng#a-multi` |
| 32 | Write a small RAG pipeline in Python. | 17 | 12 | New: `aieng#r-code` |
| 33 | Your agent is stuck in a loop. How do you handle it? | 16 | 16 | `aieng#a-fail` |
| 34 | What is the difference between a bi-encoder and a cross-encoder, and when do you rerank? | 16 | 14 | New: `aieng#r-rerank` |
| 35 | How do you use AI tools in your daily work? | 16 | 16 | `psk-aicode` |
| 36 | A small dynamic programming task, such as the longest common subsequence. | 15 | 13 | New: the developer session |
| 37 | The conversation gets too long for the context window. What do you do? | 15 | 13 | New: `aieng#a-context` |
| 38 | What is the difference between zero-shot, few-shot and chain-of-thought prompting? | 15 | 13 | New: `aieng#b-shots` |
| 39 | How do you choose an LLM for a project? | 15 | 13 | New: `aieng#d-model` |
| 40 | Your prototype works in the demo. What do you do before it goes to production? | 15 | 14 | New: `aieng#d-prod` |
| 41 | How do you keep up with AI, when it changes every week? | 15 | 12 | New: `aieng#ps-news` |
| 42 | Which metrics do you use for a RAG system, and what does each one tell you? | 15 | 13 | New: `aieng#r-metrics` |
| 43 | Write a SQL query | 15 | 12 | `bi#sql` |
| 44 | What is LoRA, and how would you fine-tune a model with it? | 14 | 13 | New: `aieng#b-tune` |
| 45 | How do you cut the cost of an LLM feature without users noticing? | 14 | 12 | `aieng#d-cost` |
| 46 | Where could AI help in our business? | 14 | 10 | `aieng#ps-intake` |
| 47 | Search a grid or a graph | 14 | 12 | `coding#bfs` |
| 48 | What is the KV cache, and how does it speed up a model? | 13 | 11 | `aieng#b-kv` |
| 49 | What is the difference between RLHF, DPO and PPO? | 13 | 10 | `aieng#b-lab` |
| 50 | Your RAG system gives a fluent but wrong answer. What do you check? | 13 | 13 | `aieng#r-debug` |
| 51 | Review this code | 13 | 12 | `coding#review` |
| 52 | Check whether the brackets in a string are balanced. | 12 | 10 | New: the developer session |
| 53 | Build a small agent without a framework. How does the loop work? | 12 | 10 | `aieng#a-loop` |
| 54 | Your agent sometimes picks the wrong tool or sends wrong inputs. How do you fix that? | 12 | 11 | New: `aieng#a-pick` |
| 55 | Build an in-memory store in four levels. Each level adds a requirement. | 12 | 7 | `coding#stages` |
| 56 | How do you protect an agent against prompt injection? | 11 | 7 | `aieng#a-secure` |
| 57 | What is the bias-variance trade-off, and what do you do about overfitting? | 11 | 8 | New: `aieng#b-fit` |
| 58 | A step needs JSON from an LLM, and sometimes the output breaks the schema. What do you do? | 11 | 10 | New: `aieng#d-json` |
| 59 | You run an open model on your own servers. What do you need, and what goes wrong? | 11 | 11 | New: `aieng#d-own` |
| 60 | Which kinds of RAG do you know, and how do you choose between them? | 11 | 9 | New: `aieng#r-types` |
| 61 | Count or find something with a hash map | 11 | 8 | `coding#hashmap` |
| 62 | A small practical function, without a trick | 11 | 10 | `coding#plain` |
| 63 | What is the difference between accuracy, precision and recall? | 10 | 10 | New: `aieng#b-measure` |
| 64 | How does a neural network learn? Explain backpropagation. | 10 | 8 | New: `aieng#b-nn` |
| 65 | What do temperature, top-p and top-k do, and how do you set them? | 10 | 9 | `aieng#b-sampling` |
| 66 | Write the prompt for a customer support bot, with the edge cases. | 10 | 9 | `aieng#ps-prompt` |
| 67 | How do you set up guardrails for an AI feature? | 10 | 8 | `design#guardrails` |

## What each round asks

| Round | Reports | What comes up most |
|---|---|---|
| Recruiter call | 92 | Tell me about yourself (31), why us (21), one project in short (20), pay and start date (14) |
| Technical talk | 338 | RAG (60), your project (50), vector search (33), transformers (29), Python (24), machine learning basics (22), hallucinations, MCP and how an LLM works (21 each) |
| Coding | 262 | Puzzles (85), fixing a small service (17), a task with an AI assistant (17), a small RAG pipeline (13), dynamic programming (13), a grid or graph search (12) |
| Talk about a project | 158 | Your project (125), your take-home or a talk with slides (8 each), how you measured it (4) |
| System design | 149 | An agent (31), a RAG system (22), a classic design such as a link shortener (16) |
| Behavioral | 119 | Stories (60), your project (24), why us (15) |
| Online test | 76 | Mostly timed coding. Only the format is noted here, never a task |
| Hiring manager | 63 | Your project (30), why us and tell me about yourself (6 each) |
| Take-home | 38 | A small agent, a RAG app or a data task, and a talk about it afterwards |

One page can report several rounds, so the rows add up to more than all reports.

## Follow-up chains, and where candidates get stuck

- **"We used RAG."** How big are the chunks? Why that size? How did you measure it? What did you do when the search missed the right text? An interviewer writes that a candidate who only collected keywords gets vague by the second question. Chinese reports go the same way: chunks, hybrid search, reranking and top-k, how it was checked, and how low recall was fixed.
- **"Accuracy went up by 18%."** Which metric? Compared with what? On which data? Which of the changes did it?
- **"I chose this model" or "this framework."** What did you reject? Which number changed your mind? What happens when the model is replaced next quarter?
- **"I fine-tuned it."** Why not a better prompt? Why not RAG? How does it stop made-up answers?
- **"I built an agent."** Why an agent and not fixed steps? How does it stop? What happens when a tool fails and the agent says it worked? Which action can't be undone?
- **"It's too expensive."** Estimate the cost of one request, then halve it. How do you know that the quality didn't drop?

What interviewers call strong: a fixed test set, a metric, a limit that stops a release, a known 95th percentile of the response time and a known cost per call, and one thing that went wrong. What they call weak: "it looked good in testing", a longer context window or a better model as the first idea, and several agents where one would do.

## Machine learning basics: still asked, and not

- Still asked: transformers and attention (35), supervised and unsupervised learning (25), the KV cache (13), RLHF and DPO (13), fine-tuning with LoRA (14), overfitting (11), precision and recall (10), neural networks (10), k-means and logistic regression (7).
- Rare: trees and boosting (7), PCA (2).
- Not in one report of this count: support vector machines, naive Bayes, hidden Markov models, GANs. That isn't a proof that nobody asks them.

## Answers from 2024 and 2025 that are wrong now

- "Set the temperature to 0 for stable answers." The Claude API version 2026-10-21 takes no temperature, top_p or top_k. Models that take it still don't promise the same answer twice.
- "Force the tool call with `tool_choice`." Claude Opus 5.6 answers `any` and `tool` with an error. Use strict tools or structured outputs.
- "Say: think step by step." OpenAI advises against it for reasoning models.
- "MCP starts with `initialize`." The version of 2026-07-28 has no such step and keeps no state between requests.
- "Use `create_react_agent`." LangChain 1.0 replaced it with `create_agent`.
- "Build it with the Assistants API." OpenAI shut it down on 2026-08-26.
- "Ollama is enough for a team." It handles one request at a time in most setups, and on a graphics card with less than 24 GB its default context is about 4,000 tokens (corrected 2026-12-24: [Ollama](https://docs.ollama.com/context-length) picks the context by the memory of the card, up to 256,000 from 48 GB).

## What was added

Five files for `site/data/interview/`, with 36 questions. Each one has a spoken answer, a 30-second answer, five points, follow-ups, common mistakes and its sources. Every code example was run.

| Question | Reports | Part | File |
|---|---|---|---|
| Walk me through an AI project that you built. | 230 | `aieng#ps-project` | `aieng-topics-5` |
| How does vector search work, and what does an index like HNSW change? | 34 | `aieng#r-index` | `aieng-topics-5` |
| How do you split documents into chunks, and how do you choose the size? | 24 | `aieng#r-chunk` | `aieng-topics-5` |
| What is MCP, and how is it different from function calling? | 22 | `aieng#a-mcp` | `aieng-topics-6` |
| What is the difference between LangChain and LangGraph, and when do you use which? | 19 | `aieng#a-graph` | `aieng-topics-6` |
| What is the difference between generative AI and agentic AI? | 18 | `aieng#a-kinds` | `aieng-topics-6` |
| When would you use several agents instead of one, and how do they work together? | 17 | `aieng#a-multi` | `aieng-topics-6` |
| Write a small RAG pipeline in Python. | 17 | `aieng#r-code` | `aieng-topics-5` |
| What is the difference between a bi-encoder and a cross-encoder, and when do you rerank? | 16 | `aieng#r-rerank` | `aieng-topics-5` |
| The conversation gets too long for the context window. What do you do? | 15 | `aieng#a-context` | `aieng-topics-6` |
| What is the difference between zero-shot, few-shot and chain-of-thought prompting? | 15 | `aieng#b-shots` | `aieng-topics-7` |
| How do you choose an LLM for a project? | 15 | `aieng#d-model` | `aieng-topics-7` |
| Your prototype works in the demo. What do you do before it goes to production? | 15 | `aieng#d-prod` | `aieng-topics-7` |
| How do you keep up with AI, when it changes every week? | 15 | `aieng#ps-news` | `aieng-topics-8` |
| Which metrics do you use for a RAG system, and what does each one tell you? | 15 | `aieng#r-metrics` | `aieng-topics-5` |
| What is LoRA, and how would you fine-tune a model with it? | 14 | `aieng#b-tune` | `aieng-topics-8` |
| Your agent sometimes picks the wrong tool or sends wrong inputs. How do you fix that? | 12 | `aieng#a-pick` | `aieng-topics-6` |
| What is the bias-variance trade-off, and what do you do about overfitting? | 11 | `aieng#b-fit` | `aieng-topics-8` |
| A step needs JSON from an LLM, and sometimes the output breaks the schema. What do you do? | 11 | `aieng#d-json` | `aieng-topics-7` |
| You run an open model on your own servers. What do you need, and what goes wrong? | 11 | `aieng#d-own` | `aieng-topics-7` |
| Which kinds of RAG do you know, and how do you choose between them? | 11 | `aieng#r-types` | `aieng-topics-5` |
| What is the difference between accuracy, precision and recall? | 10 | `aieng#b-measure` | `aieng-topics-8` |
| How does a neural network learn? Explain backpropagation. | 10 | `aieng#b-nn` | `aieng-topics-8` |
| You get a messy CSV file. How do you clean it? | 9 | `aieng#c-clean` | `aieng-topics-8` |
| Write k-means from scratch. How do you make the prediction step fast? | 7 | `aieng#b-scratch` | `aieng-topics-8` |
| You have to run 10,000 documents through an LLM. How do you do it? | 7 | `aieng#d-many` | `aieng-topics-7` |
| How do you evaluate an agent, compared with a normal chatbot? | 7 | `aieng#e-agent` | `aieng-topics-6` |
| What is the difference between BERT and GPT? | 6 | `aieng#b-enc` | `aieng-topics-8` |
| Design a voice agent that books appointments by phone. | 6 | `aieng#d-voice` | `aieng-topics-7` |
| Your documents are PDFs with tables, images and scans. How do you get them ready for RAG? | 6 | `aieng#r-parse` | `aieng-topics-5` |
| A user's question is vague, or it holds several questions at once. How does your search handle it? | 6 | `aieng#r-query` | `aieng-topics-5` |
| Design ChatGPT. | 3 | `aieng#d-chat` | `aieng-topics-7` |
| What is PCA, and when do you use it? | 2 | `aieng#b-pca` | `aieng-topics-8` |
| Would you cache the answers of an LLM? How? | 2 | `aieng#d-cache` | `aieng-topics-7` |
| Design a link shortener. | 2 | `design#shortlink` | `design-topics-7` |
| Many users call a model on one GPU. How do you batch their requests? | 1 | `aieng#d-gpu` | `aieng-topics-7` |

## What couldn't be checked

- **Most reports are second hand.** 365 of the 521 pages are on PracHub, which shortens reports and takes out names. I read these pages through a summarizer. The words of the interviewer are lost, and a report could be wrong.
- **No page behind a login or a block was read.** Reddit, Medium, Zhihu, 1point3acres and most of Glassdoor and LeetCode refused. The few lines from there come from search results.
- **Two weak groups.** Some Chinese pages collect many interviews on one page. They count once per question. One vendor's blog gives questions without a date for each interview.
- **Many lines name only a topic**, such as "RAG" or "MLOps". They count for the general question, so the count of a general question is a little too high.
- **Two reports of one data-center job may come from one person.** One report about a manager job was left out, because it doesn't look like that employer's interview.
- **The order is for all employers together.** PracHub shows large employers and Indian service companies more often than small ones.

## How it was counted

3016 lines from 708 pages were read. Lines from before 2025 (172), without a date (14), about manager jobs (19), or already in the older tables (19) were left out, and so were 44 lines that repeated a report. Each line then went to one or more questions by hand or by a rule, and I read the rules' results again for the noisy questions. 144 lines name no real question. Pages by site: PracHub 365, aced.io 51, Nowcoder 27, Glassdoor 14, Interview Query 7, LinkedIn 5, dev.to 5, LeetCode Discuss 4, Blind 4.

## Sources for the answers

Each new part lists its own sources, 164 addresses in all. Facts come from the documents of Anthropic, OpenAI, Google, AWS, Microsoft, LangChain, the Model Context Protocol, vLLM, Ollama, Hugging Face, scikit-learn, pandas and NumPy, and from the papers behind the methods. The interview reports show what is asked, and never what is true.
