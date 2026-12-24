// Applied AI engineer interview guide, part 3c: LLM system design, and the LLM basics asked in screens.
// Row ids such as AI-016 are the rows of research_notes/Data AI interview question bank/ai-llm.md.
// Model names, prices and API rules were read on the providers' pages on 2026-12-23. The code examples were
// run the same day with python3 -I, on the made-up data shown.
(function () {
  var G = window.INTERVIEW.aieng;
  G.topics = (G.topics || []).concat([
    // ------------------------------------------------------------ LLM system design
    {
      id: "d-stream", group: "design", imp: "more",
      title: "A streaming chatbot that switches models at a rate limit",
      why: "Asked as a 45-minute design round at Distyl (stream the answers, and switch to another model when the token rate limit is hit), and as a large-scale streaming feature at OpenAI (AI-016, AI-059) [[distyl_sr]] [[openai_app]]. BJAK's finance agent posting asks for fallback flows [[depth]]. Only 2 rows in our count, but it tests rate limits, retries and streaming in one question, and our coverage check found no design for it on this site [[cov]]. Designing a model playground, credited to OpenAI in a prep guide (AI-096), reuses the same streaming path [[aced_ai]].",
      what: "Streaming sends the answer to the user piece by piece as the model writes it. A fallback switches to a second model when the first one is rate limited or overloaded. The hard part is when to switch: before the first token it is easy, in the middle it is not.",
      terms: ["tpm-quota", "token-bucket", "retry-after", "exponential-backoff", "model-routing"],
      see: "design#t-ratelimits design#t-retries",
      table: { head: ["Signal", "What it means", "What the app does"], rows: [
        ["429 with a `retry-after` header", "Over a rate limit: requests, input tokens or output tokens per minute", "If the wait is short, wait and retry. Otherwise send the request to the fallback model before streaming starts [[c_rl]]."],
        ["429 whose `error.details.error_code` is `enforced_spend_limit_reached`, on Claude", "The monthly spend limit was reached. This reply has no `retry-after` header.", "Retries fail until access resumes, so fall back to another provider or tell the user [[c_rl]]."],
        ["429 whose error code is `ramp_limit_exceeded`, on Claude", "Traffic to one model rose too fast, even under the rate limit", "Wait the `retry-after` time, then raise traffic by at most one step a minute. Moving all traffic to the fallback model at once can cause this [[c_rl]]."],
        ["529 on Claude, 503 on OpenAI", "The provider is overloaded", "Retry with backoff, then fall back [[c_errors]] [[o_rl]]."],
        ["An error event in the middle of a stream", "The stream broke after some text was sent", "Keep the partial text and mark it incomplete. Continue or resend, but never switch models silently in mid-sentence. With structured outputs or strict tools, always resend [[c_stream]]."]
      ] },
      more: [
        "Claude measures rate limits in requests, input tokens and output tokens per minute for each model class, with a token bucket that refills all the time instead of resetting each minute [[c_rl]].",
        "The fallback is your code. Claude's server-side fallback covers refusals only, and a rate limit, an overload or a server error comes back as usual, with no fallback [[c_fallback]].",
        "Stay under the limit in the first place: count tokens per minute for the whole fleet, queue requests at peaks, cache the fixed part of the prompt (on Claude, cache reads do not count toward the input token limit), and set `max_tokens` to what you need [[c_rl]].",
        "Claude's streaming docs: an error can arrive as an event in the middle of the stream, such as `overloaded_error`. To recover, keep the partial response, and on Claude 4.6 and later models ask the model to continue from it. A stream with structured outputs or strict tools is the exception: throw the partial output away and send the request again. Tool use and thinking blocks cannot be partly recovered [[c_stream]]."
      ],
      breaks: [
        "Retrying forever on 429 while the user waits.",
        "Switching models in the middle of a streamed answer, so the second model's text does not match the first.",
        "A fallback model that was never run on the test set. It fails at the worst moment.",
        "Moving all traffic to the fallback model in one second, which can hit its ramp limit [[c_rl]].",
        "Each server counting its own tokens, so the fleet together goes over the shared limit."
      ],
      checks: [
        "Load test past the limit and watch what users see: the wait, the fallback rate and the errors.",
        "Run the test set on the fallback model too, and record its pass rate.",
        "Chart 429s per minute next to tokens per minute."
      ],
      q: "Design a chatbot that streams its answers and switches to another model when it hits the token rate limit.",
      a: "I would put a gateway between the app and the model providers. Every request goes through it, so it can count tokens per minute for the whole fleet, not per server.\n\nThe request path: the user sends a message, and the gateway estimates its tokens and checks the budget. If the main model has room, it opens a streaming call and forwards each piece to the browser over server-sent events. If the main model returns 429 before the first token, the gateway reads the retry-after header. A wait of a second or two is fine. If it is longer, the gateway sends the same request to the fallback model, which we have run on the same test set. Overload errors get a short backoff and then the same fallback.\n\nIf the stream breaks after text has gone out, I do not switch models silently. I keep the partial answer, mark it incomplete, and either ask the same model to continue or let the user retry.\n\nTo avoid the limit, I cache the long system prompt, cap the output tokens, and queue requests at peaks. I watch the fallback rate and the p95 time to first token.",
      short: "A gateway sits between the app and the providers and counts tokens per minute for the whole fleet. It streams the answer to the browser over server-sent events. On a 429 before the first token, it waits if retry-after is a second or two, and otherwise sends the request to a tested fallback model. If the stream breaks mid-answer, I keep the partial text and never switch models silently.",
      points: ["**Gateway.** Every request passes one gateway that counts tokens per minute for the fleet, not per server.", "**Stream it.** Forward each piece of the answer to the browser over server-sent events.", "**Fall back early.** On a 429 before the first token, wait if retry-after is short, otherwise use the fallback model.", "**Tested fallback.** Run the fallback model on the same test set before you rely on it.", "**Broken stream.** Keep the partial text, mark it incomplete, and continue or retry, never switching models mid-sentence."],
      basis: "sample",
      next: [
        { q: "Why switch only before the first token?", a: "Once text is on screen, a second model would continue another model's sentence, in another style and maybe with other facts. Before the first token, the user cannot tell." },
        { q: "How do you count tokens before the call?", a: "Estimate from the text, or use the provider's token counting endpoint, then correct your count from the usage numbers that come back with the reply [[c_ctx]]." },
        { q: "Do OpenAI and Claude limit you the same way?", a: "Mostly. Both limit requests and tokens per minute and return 429. OpenAI also has daily limits, and may send retry-after on both 429 and 503 [[o_rl]]. Read each provider's page, because the details differ." },
        { q: "How would you design a model playground, where people try prompts on different models?", a: "Use the same streaming path, plus a settings panel built from what each model accepts, since current Claude models take no temperature on the newest API version and only the default on the older one [[c_sampling]]. Add versioned saved prompts, share links, side-by-side runs on two models, and each run's tokens and cost. Keep API keys on the server, scoped per project, with per-user rate limits. A button shows the settings as an API call." }
      ],
      s: "c_rl c_errors c_fallback c_stream o_rl c_sampling distyl_sr aced_ai"
    },
    {
      id: "d-lb", group: "design", imp: "less",
      title: "Streamed answers behind a proxy and a load balancer",
      why: "A follow-up inside the two streaming design rows, Distyl's chatbot and OpenAI's streaming feature (AI-016, AI-059) [[distyl_sr]] [[openai_app]]. Tagged Less important for that reason, but the failure is common in practice: the stream works on a laptop and breaks behind the company's proxy.",
      what: "A streamed answer is one long HTTP response that sends small pieces for many seconds. Proxies and load balancers built for short responses can hold the pieces back, or close a connection that looks idle.",
      terms: ["alb-idle-timeout", "latency-and-throughput"],
      table: { head: ["Layer", "What breaks", "Fix"], rows: [
        ["A proxy such as nginx", "It buffers the reply, so the user sees nothing, then everything at once", "Turn `proxy_buffering` off for the stream route, or have the app send `X-Accel-Buffering: no` [[nginx]]"],
        ["The proxy's read timeout", "nginx closes the connection if the app sends nothing for 60 seconds, its default", "Send a small keep-alive comment, or raise the timeout for this route [[nginx]] [[mdn_sse]]"],
        ["A load balancer", "An AWS ALB closes a connection that is idle past its idle timeout, 60 seconds by default", "Send at least a byte before the timeout, and keep the app's own timeout longer than the balancer's [[alb]]"],
        ["The browser", "Without HTTP/2, a browser allows only 6 open event streams per site, shared by all tabs", "Serve over HTTP/2, or share one stream per tab [[mdn_sse]]"]
      ] },
      more: [
        "Server-sent events (SSE) are plain text. Each message is lines such as `data: ...`, ended by a blank line, and a line that starts with a colon is a comment that can keep the connection alive [[mdn_sse]].",
        "Model providers' own streams send `ping` events for the same reason [[c_stream]].",
        "Size the servers by open streams, not by requests per second. A 20-second answer holds a connection open for 20 seconds."
      ],
      breaks: [
        "Testing streaming only on localhost, with no proxy in front.",
        "A health check that passes while every stream is stuck in a buffer.",
        "Scaling on CPU when the real limit is open connections."
      ],
      checks: [
        "Run `curl -N` (no buffering) through the real proxy and load balancer, and watch the pieces arrive.",
        "Hold a stream open with a long pause, and see which layer closes it, and when.",
        "Chart open connections per server during a load test."
      ],
      q: "The chatbot streams fine on your laptop, but in production users see nothing for ten seconds and then the whole answer at once. What is wrong?",
      a: "That pattern, nothing and then everything, almost always means something in the path is buffering the response. The model and the app are streaming, but a proxy collects the whole reply before it passes it on.\n\nI would test from the inside out with curl in no-buffer mode: first against the app server directly, then through the reverse proxy, then through the load balancer. Where the pieces stop arriving one by one is the layer to fix. With nginx, I would turn off proxy buffering for the streaming route, or have the app send the X-Accel-Buffering no header.\n\nWhile I am there, I would check the timeouts. nginx closes a proxied connection when the app sends nothing for 60 seconds by default, and an AWS load balancer closes idle connections after its idle timeout, also 60 seconds by default. A long tool call can cause that, so the server sends a small keep-alive comment every 15 seconds or so. Last, I would size the servers by open streams, because each answer holds a connection open.",
      short: "Nothing, then everything, almost always means something in the path is buffering the response. I test from the inside out with curl in no-buffer mode: the app server, then the reverse proxy, then the load balancer. Where the pieces stop arriving one by one is the layer to fix. With nginx, I turn off proxy buffering for the stream route, or have the app send X-Accel-Buffering: no.",
      points: ["**Buffering.** Nothing and then everything almost always means a layer, such as a proxy, collects the whole reply first.", "**Inside out with curl.** Test the app, then the proxy, then the load balancer, and find where pieces stop arriving.", "**Fix nginx.** Turn off proxy buffering for the stream route, or send `X-Accel-Buffering: no` from the app.", "**60-second timeouts.** nginx and an AWS load balancer close idle connections after 60 seconds by default, so send keep-alives.", "**Size by streams.** Each answer holds a connection open, so size servers by open streams."],
      basis: "know",
      next: [
        { q: "Why not use WebSockets?", a: "WebSockets work too, and suit two-way traffic such as voice. For text that flows one way, SSE is plain HTTP, simpler to pass through proxies, and the browser reconnects on its own [[mdn_sse]]." },
        { q: "How do you resume a stream after the connection drops?", a: "Give each message an `id`; the browser keeps the last one it saw and reconnects after the `retry` time [[mdn_sse]]. Keep the answer on the server, so the client can fetch what it missed." }
      ],
      s: "nginx alb mdn_sse c_stream"
    },
    {
      id: "d-store", group: "design", imp: "more",
      title: "Saving chat messages, and compacting a long context",
      why: "Asked as live coding at Sierra (write compaction logic for a chatbot's history) and inside the Distyl streaming design (when to save the messages) (AI-011, AI-016) [[sierra_ai]] [[distyl_sr]]. Only 2 rows in our count, but tagged More important because the compaction task is a coding round you can practice.",
      what: "Save each message when it happens, not at the end of the chat. Compaction replaces the older turns with a short summary when the history gets long, and keeps the latest turns word for word.",
      terms: ["context-window", "llm-token"],
      table: { head: ["When", "Save what", "Why"], rows: [
        ["The user sends a message", "The user's message, with the status sent", "So it is not lost if the model call fails"],
        ["The answer finishes", "The full answer, its token counts, the model and version, and the status complete", "One write per answer, not one per token"],
        ["The stream breaks", "The partial answer, with the status incomplete", "The user sees what arrived and can retry"],
        ["The history passes the budget", "A summary of the older turns, and which turns it covers", "Cost and quality stay steady on long chats"]
      ] },
      ex: {
        label: "Compaction: summarize the older turns past a budget, keep the last ones (tested with python3 -I)",
        code: "def count(msg):                          # a rough token count (words), for the test only\n    return len(msg['content'].split())\n\ndef compact(history, budget, keep_last, summarize):\n    \"\"\"Return (summary, turns). The summary goes into the system prompt.\"\"\"\n    if sum(map(count, history)) <= budget:\n        return '', history\n    old, recent = history[:-keep_last], history[-keep_last:]\n    return 'Earlier in this chat: ' + summarize(old), recent\n\nhistory = [{'role': r, 'content': c} for r, c in [\n    ('user', 'My order 5512 arrived broken'), ('assistant', 'Sorry about that. Which item is broken?'),\n    ('user', 'The lamp base is cracked'), ('assistant', 'I can send a new base or refund 40 dollars'),\n    ('user', 'Send a new base please'), ('assistant', 'Done. It ships Monday')]]\nfake_summary = lambda old: 'order 5512, cracked lamp base, customer chose a replacement'\n\nsummary, turns = compact(history, budget=30, keep_last=2, summarize=fake_summary)\nprint(sum(map(count, history)), [m['role'] for m in turns])   # 36 ['user', 'assistant']\nprint(summary)        # Earlier in this chat: order 5512, cracked lamp base, customer chose a replacement\nprint(compact(history, budget=100, keep_last=2, summarize=fake_summary)[1] is history)   # True",
        note: "The summarizer is faked so the logic can be tested without a model. In real use it is a model call told to keep ids, amounts and decisions. The summary goes into the system prompt, labeled, so the model does not think the user wrote it."
      },
      more: [
        "Claude's compaction feature (in beta) replaces older turns with a summary written on the server, at a token threshold or on demand. You can also write your own summarizer, which lets you keep the most recent turns word for word [[c_compact]].",
        "Anthropic's context guide: the art is choosing what to keep, because a detail that looked unimportant can matter later. Clearing old tool results is the lightest kind of compaction [[a_ctx]].",
        "Everything counts against the context window: the system prompt, the messages, the tool definitions and results, and the output [[c_ctx]]."
      ],
      breaks: [
        "Writing to the database for every streamed token.",
        "Summarizing so hard that the order number or the customer's choice is lost.",
        "Putting the summary in as a user message, so the model thinks the user said it.",
        "Compacting the stored record too. Keep the full history in the database, and compact only the copy sent to the model."
      ],
      checks: [
        "Unit test the compactor with a fake summarizer, as in the example.",
        "On 20 real long chats, check that the key facts (ids, amounts, choices) appear in the summary.",
        "Compare the test set score on long conversations with and without compaction."
      ],
      q: "Write a function that keeps a chatbot's history under a token budget.",
      a: "I would first ask how tokens are counted, and what must never be lost, such as order numbers. Then the function takes the history, a token budget, how many recent turns to keep word for word, and a summarize function.\n\nIf the whole history is under the budget, it returns it unchanged. If not, it splits the history into the older turns and the last few, sends the older turns to the summarizer, and returns the summary plus the recent turns. The summary goes into the system prompt, labeled as a summary of earlier turns, so the model does not think the user wrote it. I keep an even number of recent turns, so they start with a user message.\n\nFor the summarizer prompt, I would ask it to keep ids, amounts, decisions and anything the user asked for, and to drop small talk. I test it with a fake summarizer first, so the logic is tested without a model, then check on 20 real long chats that the key facts survive. The full history stays in the database. Only the copy sent to the model is compacted.",
      short: "The function takes the history, a token budget, how many recent turns to keep word for word, and a summarize function. Under the budget it returns the history unchanged; over it, it summarizes the older turns and returns the summary plus the recent turns. The summary goes into the system prompt, labeled, and keeps ids, amounts and decisions. I test it with a fake summarizer first.",
      points: ["**Ask first.** How tokens are counted, and what must never be lost, such as order numbers.", "**The split.** Over budget, summarize the older turns and keep the last few word for word.", "**Summary placement.** Put it in the system prompt, labeled, so the model does not think the user wrote it.", "**What to keep.** Ask the summarizer to keep ids, amounts, decisions and anything the user asked for, and drop small talk.", "**Test and store.** Test with a fake summarizer, and compact only the copy sent to the model, never the stored history."],
      basis: "know",
      next: [
        { q: "Why not just drop the oldest messages?", a: "It is cheap and fine for small talk, but you lose facts the user gave early, such as the order number. A summary keeps them in a few tokens." },
        { q: "When does the summarizer run?", a: "When the history passes a set share of the budget, in the background after an answer is sent, so the user never waits for it." },
        { q: "How would you test that compaction does not hurt quality?", a: "Run the test set on long conversations with and without compaction, check the facts that must survive, and track tokens per turn [[c_compact]]." }
      ],
      s: "c_compact a_ctx c_ctx sierra_ai"
    },
    {
      id: "d-live", group: "design", imp: "more",
      title: "Make a streaming endpoint, cancel on disconnect, and track job states",
      why: "Elicit's own hiring post describes a 60-minute coding round in which the interviewer plays product manager and the candidate changes a small web app. Its example topics: add metadata to an endpoint, turn a synchronous REST endpoint into a streaming one, cancel async work when the user closes the tab, and choose a data structure for pending, active and completed work (AI-114) [[elicit]]. Only 1 row in our count, but tagged More important: the employer published it, the same post says its technical rounds check async programming and defensive coding most, and the same parts sit under every streaming chat feature.",
      what: "Four small changes, each testing one skill: an API change that keeps old clients working, a streamed response, stopping work that nobody waits for any more, and a job record with explicit states and allowed moves.",
      terms: ["long-running-operation", "latency-and-throughput"],
      see: "design#t-apidesign",
      table: { head: ["Change", "What to do", "Watch out for"], rows: [
        ["Add metadata to an endpoint", "Add fields instead of renaming them, and give each a type: an ISO 8601 time as a string, token counts as integers, a fixed list of values for a status", "Breaking a front end that reads the old field names"],
        ["Make it stream", "Return `text/event-stream`, send each piece as a `data:` line as soon as it arrives, and end with a done event [[mdn_sse]]", "A proxy that holds the stream back: see the topic Streamed answers behind a proxy and a load balancer"],
        ["Cancel when the user leaves", "Watch the connection next to the stream, and when it closes, cancel the task that runs the model call", "A model call that keeps running, and billing, after the tab is closed"],
        ["Job states", "queued, running, done, failed, cancelled, with a table of the moves allowed between them", "A late cancel that overwrites done, or a job finished twice"]
      ] },
      ex: {
        label: "A streaming endpoint that stops the model call when the user leaves, with job states (Python standard library only, tested with python3 -I)",
        code: "import asyncio, json\n\nMOVES = {\"queued\": {\"running\", \"cancelled\"},              # which state may follow which\n         \"running\": {\"done\", \"failed\", \"cancelled\"},\n         \"done\": set(), \"failed\": set(), \"cancelled\": set()}\njobs, made = {}, {}                                       # job id -> state, job id -> words made\n\ndef move(job, state):\n    if state not in MOVES[jobs[job]]:\n        raise ValueError(f\"{job}: {jobs[job]} to {state} is not allowed\")\n    jobs[job] = state\n\nasync def fake_model(job):                                # stands in for a streaming model call\n    for word in \"Refunds take 5 to 7 business days.\".split():\n        await asyncio.sleep(0.05)\n        made[job] = made.get(job, 0) + 1\n        yield word\n\nasync def answer(job, writer):\n    move(job, \"running\")\n    async for word in fake_model(job):\n        writer.write(f\"data: {json.dumps({'job': job, 'text': word})}\\n\\n\".encode())\n        await writer.drain()\n    writer.write(b\"event: done\\ndata: {}\\n\\n\")\n    await writer.drain()\n    move(job, \"done\")\n\nasync def handle(reader, writer):                         # one request, one event stream\n    await reader.readuntil(b\"\\r\\n\\r\\n\")\n    job = f\"job-{len(jobs) + 1}\"\n    jobs[job] = \"queued\"\n    writer.write(b\"HTTP/1.1 200 OK\\r\\nContent-Type: text/event-stream\\r\\n\"\n                 b\"Cache-Control: no-cache\\r\\n\\r\\n\")\n    work = asyncio.create_task(answer(job, writer))\n    gone = asyncio.create_task(reader.read(1))            # gives b\"\" when the client hangs up\n    await asyncio.wait({work, gone}, return_when=asyncio.FIRST_COMPLETED)\n    if not work.done():                                   # the user left first\n        work.cancel()                                     # stops the model call at its next await\n        await asyncio.gather(work, return_exceptions=True)\n        move(job, \"cancelled\")\n    elif work.exception():\n        move(job, \"failed\")\n    gone.cancel()\n    writer.close()\n\nasync def user(port, leave_after=None):                   # a browser tab, in miniature\n    reader, writer = await asyncio.open_connection(\"127.0.0.1\", port)\n    writer.write(b\"GET /ask HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n\")\n    await reader.readuntil(b\"\\r\\n\\r\\n\")\n    words = []\n    while leave_after is None or len(words) < leave_after:\n        line = await reader.readline()\n        if line in (b\"\", b\"event: done\\n\"):\n            break\n        if line.startswith(b\"data: \"):\n            words.append(json.loads(line[6:])[\"text\"])\n    writer.close()\n    return words\n\nasync def main():\n    server = await asyncio.start_server(handle, \"127.0.0.1\", 0)\n    port = server.sockets[0].getsockname()[1]\n    print(await user(port, leave_after=2))                # ['Refunds', 'take']\n    print(await user(port))                               # all 7 words\n    await asyncio.sleep(0.3)\n    print(jobs)                                           # {'job-1': 'cancelled', 'job-2': 'done'}\n    print(made[\"job-1\"] < 7, made[\"job-2\"])               # True 7\n    try:\n        move(\"job-2\", \"running\")\n    except ValueError as e:\n        print(e)                                          # job-2: done to running is not allowed\n    server.close()\n\nasyncio.run(main())",
        note: "The fake model writes one word every 50 ms. The first user leaves after two words, so the job ends cancelled and the model stops early. The second user reads to the end. asyncio's own server stands in for a web framework, so nothing has to be installed."
      },
      more: [
        "Expect one change request after another: the interviewer plays product manager, and the post lists several example changes [[elicit]]. Say what you will change, keep the old behavior working, and run the tests after each step.",
        "FastAPI 0.135.0 and later stream server-sent events from a path function that yields items, with `response_class=EventSourceResponse`. It sends a keep-alive comment every 15 seconds and the `X-Accel-Buffering: no` header on its own [[fa_sse]]. For work that runs beside the stream, Starlette's docs suggest `await request.is_disconnected()` [[st_req]]. (Checked against the docs, not run.)",
        "Python's docs: `Task.cancel()` only asks a task to stop. The task gets a `CancelledError` at its next `await`, and code that catches it should re-raise it once its clean-up is done [[py_asyncio]]."
      ],
      breaks: [
        "Streaming to the browser while the model call runs on after the tab is closed, so you pay for tokens nobody reads.",
        "Catching `CancelledError` and carrying on, so the task never stops [[py_asyncio]].",
        "Job states as free strings with no checks, so a late cancel overwrites done.",
        "Renaming a field that the front end already reads."
      ],
      checks: [
        "Test with a client that leaves after two events: the job must end cancelled and the model must stop early, as in the example.",
        "Test a full run, which must end done, and a move that is not allowed, which must raise an error.",
        "Run the stream through the real proxy with `curl -N` before you call it done."
      ],
      q: "The interviewer, acting as product manager, says: this endpoint waits 15 seconds, then returns the whole answer. Make it stream, and stop the work when the user closes the tab.",
      a: "First I would ask two things: does anything else call this endpoint, and should a closed tab really stop the work, or should the answer be saved for later? Then I would change it in small steps and run the tests after each one.\n\nStep one is the stream. The endpoint returns text/event-stream and sends each piece of the model's answer as a data line the moment it arrives, then a done event. If there is a proxy in front, I check that it does not buffer the response.\n\nStep two is cancellation. Next to the stream, I watch the connection. When the client hangs up, I cancel the task that runs the model call, so it stops at its next await and we stop paying for tokens nobody will read. The clean-up goes in a finally block.\n\nStep three is job states. Each request gets a job record with an explicit state, queued, running, done, failed or cancelled, and a table of the moves allowed between them. A cancel that arrives after done is then an error, not a silent overwrite.",
      short: "First I ask whether anything else calls the endpoint, and whether a closed tab should stop the work or save the answer. Then, in small steps with tests: return text/event-stream and send each piece as a data line, then a done event. When the client hangs up, I cancel the task running the model call, so we stop paying for unread tokens. Each job gets explicit states and a table of allowed moves.",
      points: ["**Ask two things.** Does anything else call this endpoint, and should a closed tab stop the work or save the answer?", "**Stream it.** Return `text/event-stream`, send each piece as a `data:` line as it arrives, then a done event.", "**Cancel on hang-up.** Watch the connection, and cancel the model call's task so it stops at its next await.", "**Job states.** Queued, running, done, failed and cancelled, with a table of allowed moves, so a late cancel raises an error.", "**Small steps.** Change one thing at a time, run the tests after each, and check the proxy does not buffer."],
      basis: "know",
      next: [
        { q: "How does the server notice that the user left?", a: "The connection closes, so a read on it returns nothing, or the next write fails. In the example, a second task waits on a read and wins the race when the client hangs up. In Starlette and FastAPI you can also ask `await request.is_disconnected()` [[st_req]]." },
        { q: "Why a table of allowed moves instead of a plain status string?", a: "A bug then shows up as an error at the moment it happens, such as a job moved from done back to running. The table also documents the states, and the same check can guard the database update." },
        { q: "Now the product manager wants the answer to keep going after the tab closes, so users can come back to it. What changes?", a: "The work moves to a background job that saves its text as it goes. The stream only reads that saved text, so closing the tab no longer cancels anything, and a cancel button sends an explicit cancel. A reopened tab fetches what is saved and streams the rest." }
      ],
      s: "elicit fa_sse st_req py_asyncio mdn_sse"
    },
    {
      id: "d-docs", group: "design", imp: "less",
      title: "Document Q and A at scale, with large uploads",
      why: "Asked as a file uploader for large multimodal uploads (credited to xAI), a pipeline for mixed document types (credited to Databricks), an asynchronous generation service at OpenAI, and the RAG design tagged Harvey (AI-101, AI-097, AI-060, AI-084) [[aced_ai]] [[openai_app]] [[ph_harvey]]. Tagged Less important: 4 rows, each with a different twist.",
      what: "Large uploads go straight to object storage, are processed in the background as a job, and report their progress. Questions can start on the parts already processed.",
      terms: ["long-running-operation", "message-batches"],
      see: "design#t-batch",
      table: { head: ["Step", "Design"], rows: [
        ["Upload", "The browser gets a signed URL and uploads straight to object storage in parts, so the app servers never hold the file."],
        ["Accept", "Return a job id at once. The client checks the job or listens for progress."],
        ["Process", "A queue feeds workers that parse each page, run OCR on scans, and index chunks with their page numbers."],
        ["Answer", "Search only the user's own documents. For one short document, send the whole document instead of chunks."],
        ["Limits", "Claude accepts up to 600 images or PDF pages per request on 1M-token models, and 100 on 200K-token models [[c_ctx]]."]
      ] },
      more: [
        "Work that can wait, such as summarizing every uploaded contract overnight, can go to a batch API. Claude batches cost half the normal price, most finish within an hour, and results stay available for 29 days [[c_batch]] [[c_models]].",
        "A long job needs an id, a status, progress, and a way to cancel it."
      ],
      breaks: [
        "Uploading through the app server, so one big file ties up a worker.",
        "Parsing inside the request, so the user waits minutes and the request times out.",
        "No limit on file size or pages per user."
      ],
      checks: [
        "Upload the largest allowed file on a slow connection and watch memory on the app servers.",
        "Stop a worker in the middle of a file and check that the job resumes or fails cleanly.",
        "Ask about page 1 while page 300 is still processing."
      ],
      q: "Design the upload path for an AI chat app where users attach 200-page PDFs and images.",
      a: "I would keep the big files off the app servers. When the user picks a file, the app asks the server for a signed upload URL and uploads straight to object storage, in parts, so a dropped connection can resume. The server records the document with the status uploaded and returns a job id right away.\n\nA queue then feeds background workers. Each worker parses the file page by page, runs OCR on scanned pages and images, splits the text into chunks that keep their page numbers, and indexes them under the user's id. The status moves to processing, with a page count, and the chat shows the progress. Questions can start on the pages already indexed.\n\nFor a short document, I may skip chunking and send the whole file to the model, since current models accept many pages per request. Limits matter: a maximum file size and page count per user, a timeout per page, and a place where failed files wait for a retry or a person. Overnight work on many files goes to the batch API at half price.",
      short: "The browser gets a signed URL and uploads straight to object storage in parts, so the app servers never hold the file. The server returns a job id at once, and a queue feeds workers that parse each page, run OCR on scans, and index chunks with page numbers under the user's id. The chat shows progress, and questions can start on pages already indexed. Per-user limits cap file size and page count.",
      points: ["**Straight to storage.** A signed URL lets the browser upload in parts to object storage, off the app servers.", "**Job id at once.** Record the document as uploaded and return a job id right away.", "**Background workers.** A queue feeds workers that parse page by page, run OCR, and index chunks with page numbers.", "**Progress and early questions.** Show pages done, and answer questions on the pages already indexed.", "**Limits and failures.** Cap file size and pages per user, time out each page, and park failed files for a retry."],
      basis: "sample",
      next: [
        { q: "How do you show progress?", a: "The job record holds pages done and pages total. The client checks it every few seconds, or listens on a stream." },
        { q: "What about harmful or broken files?", a: "Scan uploads before parsing, check the file type from its content and not its name, and parse in a sandbox with limits on memory and time." },
        { q: "The job is video generation on GPUs. What changes?", a: "GPU workers take jobs from a queue with priorities, and a quota per user keeps one user from filling it. Each job gets a cost estimate in GPU seconds before it is accepted, and long jobs save checkpoints. A failed worker's job is retried under the same job id, so it does not run twice. The result goes to object storage, and the user gets a signed link that expires, by checking the job or through a webhook." }
      ],
      s: "c_ctx c_batch c_models aced_ai openai_app"
    },
    {
      id: "d-cost", group: "design", imp: "more",
      title: "Cost and latency: time to first token, caching, batching, a smaller model, and checks under load",
      why: "Asked at Infosys (cut token latency and keep hallucination checks working under high concurrency) and Handshake (explain a latency against accuracy model choice), in a claims agent at a token budget credited to Scale AI, and in batching tasks in PromptLayer's guide for interviewers and credited to Anthropic (AI-065, AI-008, AI-091, AI-115, AI-089, AI-090) [[infosys_rag]] [[handshake]] [[aced_ai]] [[promptlayer]]. 14 rows in our count, and Lendistry's posting names model-tier routing, caching and token budgeting [[bank]] [[depth]].",
      what: "Cost is tokens times price. Latency is mostly the time to the first token plus the time to write the rest. Measure both for every request, at p50 and p95, then pull the levers that help most.",
      terms: ["prompt-caching", "model-routing", "message-batches", "latency-and-throughput", "tpm-quota"],
      see: "design#t-modelcost design#t-cache",
      ex: {
        label: "What caching saves, and what running checks side by side saves (tested with python3 -I)",
        code: "# Made-up traffic. Claude Sonnet 5.6 list prices, per million tokens, read 2026-12-23:\n# input $2, 5-minute cache write $2.50, cache hit $0.10, output $10.\nIN, WRITE, HIT, OUT, M = 2.00, 2.50, 0.10, 10.00, 1_000_000\nrequests, fixed, per_user, answer = 50_000, 6_000, 1_000, 300      # tokens per request\n\nno_cache = requests * (fixed + per_user) / M * IN + requests * answer / M * OUT\nwrites = 24 * 60 // 5                     # worst case: the cache is rewritten every 5 minutes\ncached = (requests * fixed / M * HIT + requests * per_user / M * IN\n          + requests * answer / M * OUT + writes * fixed / M * WRITE)\nprint(round(no_cache, 2), round(cached, 2))   # 850.0 284.32  (dollars a day)\n\n# Time to first token, in milliseconds (made up): checks in a row, then in parallel\nauth, retrieve, input_check, model_first_token = 50, 250, 300, 700\nprint(auth + retrieve + input_check + model_first_token)        # 1300\nprint(auth + max(retrieve, input_check) + model_first_token)    # 1050",
        note: "Made-up traffic with real list prices. Caching the 6,000 fixed tokens cuts the daily bill from $850 to about $284, even if the cache is rewritten every 5 minutes. Running the input check at the same time as retrieval cuts 250 ms from the time to first token."
      },
      more: [
        "Prices on 2026-12-23, per million tokens, from Claude's pricing page: Sonnet 5.6 input $2, cache hits $0.10, output $10. Haiku 5.5 input $0.10 and output $0.50 for prompts up to 100,000 tokens. Batch requests cost half [[c_pricing]] [[c_models]].",
        "OpenAI's latency guide lists seven principles: process tokens faster, generate fewer tokens, use fewer input tokens, make fewer requests, parallelize, make users wait less, and don't default to an LLM [[o_latency]].",
        "Checks under load: a check that reads the output before it is shown must buffer enough text to judge it, and a check before an action such as a refund must finish first [[o_latency]]. Run input checks in parallel with retrieval, on a small fast model.",
        "Claude's latency page: choose the fastest model that does the job, stream the answer, and keep `max_tokens` to what you need, because it cuts the reply off at that limit [[c_latency]]."
      ],
      breaks: [
        "Quoting prices from memory. They change every few months.",
        "Measuring only the average latency. Users feel the p95.",
        "A prompt whose first lines change per user, so the cache never hits. The fixed part must come first.",
        "Dropping the safety check under load to save time."
      ],
      checks: [
        "Log input tokens, cached tokens, output tokens, the model and the time to first token for every request.",
        "Report cost per resolved task, not per call.",
        "Load test at twice the peak and watch the p95 and the 429 rate."
      ],
      q: "Your assistant is too slow and too expensive at peak. How do you fix it without losing the safety checks?",
      a: "I would measure before I change anything: for every request, the input tokens, how many were cached, the output tokens, the model, the time to first token and the total time, at p50 and p95. That shows where the time and money go.\n\nThen the levers, cheapest first. Put the long fixed part of the prompt, the instructions and tool definitions, at the start and cache it. Cached input costs a small fraction, and on Claude it does not count toward the input token rate limit. Cap the output, because shorter answers are faster and cheaper. Send easy requests to a smaller, faster model and keep the big one for hard requests, checked on the test set. Move anything that can wait, such as nightly summaries, to the batch API at half price.\n\nI keep the safety checks but make them cheaper: a small model for the input check, run at the same time as retrieval instead of before it. A check before an action, such as a refund, still has to finish first. Under load I queue requests, but I never skip a check.",
      short: "I measure first: tokens, cached tokens, the model, time to first token and total time, at p50 and p95. Then the levers, cheapest first: cache the long fixed part of the prompt, cap the output, send easy requests to a smaller model, and batch work that can wait. The safety checks stay but get cheaper: a small model runs the input check alongside retrieval. Under load I queue requests, never skip checks.",
      points: ["**Measure first.** Log tokens, cached tokens, model, time to first token and total time per request, at p50 and p95.", "**Cache the fixed part.** Put instructions and tool definitions first and cache them; cached input does not count toward Claude's input token rate limit.", "**Smaller and later.** Cap the output, route easy requests to a smaller model, and move work that can wait to the batch API.", "**Cheaper checks.** Run the input check on a small model at the same time as retrieval, not before it.", "**Never skip.** A check before an action such as a refund still finishes first, and under load requests queue."],
      basis: "know",
      next: [
        { q: "What is time to first token, and why does it matter more than total time?", a: "The time until the first piece of the answer appears. With streaming, users judge speed by it, so a 1-second first token and a 6-second answer feel faster than a 4-second wait for all of it [[o_latency]]." },
        { q: "Why is p95 better than the average?", a: "The average hides the slow requests. p95 is the time that 95 of 100 requests beat, so it shows what the unlucky users get." },
        { q: "How would you batch requests for one GPU that you run yourself?", a: "Collect requests for a few milliseconds or until the batch is full, run them together, and return each result to its waiting caller. Tune the wait against latency. This is a model-team question more than a product one." },
        { q: "How do you measure efficiency on GPUs you run yourself?", a: "For speed, time to first token and the time between tokens; for throughput, output tokens per second for the whole system [[nv_bench]]. Compare both with the cost per successful task. Raise the number of requests in flight until total tokens per second stops growing: past that point, extra requests mostly wait in a queue and each one takes longer [[nv_bench]]." }
      ],
      s: "c_pricing c_models o_latency c_latency c_rl infosys_rag nv_bench"
    },
    {
      id: "d-monitor", group: "design", imp: "more",
      title: "Monitoring an AI feature in production",
      why: "Asked at Sierra (which production metrics and dashboards for the agent you built) and EPAM (evaluation and observability in production AI systems) (AI-010, AI-080) [[sierra_ml]] [[epam]]. Lendistry's posting names cost and latency monitoring, and Kin's names agent health dashboards [[depth]]. Only 2 rows in our count, but tagged More important because it is the usual last question of a design round.",
      what: "Watch four kinds of numbers: health (errors, latency, rate limits), quality (task success, hand-offs, a judge's score on samples), cost (tokens and cost per task) and safety. Keep a trace of every request, so a bad answer can be replayed.",
      terms: ["agent-tracing", "trace", "continuous-evaluation", "guardrail-metric", "structured-log"],
      see: "design#t-production",
      table: { head: ["Kind", "Numbers", "Alert when"], rows: [
        ["Health", "Error rate, 429s, p95 time to first token, tool error rate", "They pass a set limit for several minutes"],
        ["Quality", "Task success, hand-offs, thumbs down, a judge's score on a daily sample", "A drop against last week's level"],
        ["Cost", "Tokens and cost per task, cache hit rate", "Cost per task jumps, or the cache hit rate falls"],
        ["Safety", "Refusals, hits on the injection screen, personal data found in logs", "Any personal data in logs, or a spike in screen hits"]
      ] },
      more: [
        "Anthropic's evals guide: production monitoring shows real behavior, but only after users are affected. Combine it with automated evals, A/B tests, user feedback, and reading a sample of transcripts every week [[a_evals]].",
        "A trace per request holds the prompt version, the model, the retrieved chunk ids, every tool call with its input and result, and the tokens and times. Mask personal data before it is stored."
      ],
      breaks: [
        "Health metrics only. The system can be fast and wrong.",
        "No record of which prompt version gave an answer.",
        "Never reading real conversations."
      ],
      checks: [
        "Pick one bad answer from yesterday and replay it from the trace alone.",
        "Check that every dashboard number can be split by prompt version and model.",
        "Read 20 random conversations every week."
      ],
      q: "Your support agent has launched. What would you put on its dashboard?",
      a: "Four rows of numbers. The first is health: the error rate, rate-limit errors from the provider, p95 time to first token and total time, and the error rate of each tool. Those page someone when they break.\n\nThe second is quality, which is harder, because live chats have no stored right answer. I would track the share of chats resolved without a person, hand-offs, repeat contacts within a week, and thumbs down. Every day a sample of conversations is scored by our judge, which we checked against people, and the score is compared with last week's.\n\nThe third is cost: tokens and cost per resolved chat, and the cache hit rate, because a prompt change can quietly break caching and double the bill. The fourth is safety: refusals, hits on the injection screen, and any personal data found in the logs.\n\nUnder the dashboard sits a trace of every request, with personal data masked. Every number can be split by prompt version and model, so after a release I can see at once what changed. And someone reads twenty real conversations a week.",
      short: "Four rows. Health is errors, rate-limit errors, p95 time to first token and tool errors, and quality is the share of chats resolved without a person, hand-offs, thumbs down and a daily judge score. Cost is cost per resolved chat and the cache hit rate, and safety is refusals, injection screen hits and personal data in logs. Under it sits a masked trace of every request, and every number splits by prompt version and model.",
      points: ["**Health.** Errors, rate-limit errors, p95 time to first token and tool error rates, which page someone when they break.", "**Quality.** Share of chats resolved without a person, hand-offs, repeat contacts, thumbs down, and a daily judge score against last week.", "**Cost.** Tokens and cost per resolved chat, and the cache hit rate, since a prompt change can break caching.", "**Safety.** Refusals, hits on the injection screen, and any personal data found in the logs.", "**Traces and reading.** A masked trace per request, numbers split by prompt version and model, and 20 chats read weekly."],
      basis: "know",
      next: [
        { q: "How do you notice drift?", a: "Compare the kinds of questions people ask this week with last month's, and the daily judge score with its usual range. A new kind of question usually shows up first as more hand-offs." },
        { q: "What would you alert on at night?", a: "Only health numbers that block users: errors, rate limits and latency past the limit. Quality and cost changes go into a daily report." }
      ],
      s: "a_evals sierra_ml epam"
    },
    {
      id: "d-recsys", group: "design", imp: "less",
      title: "A recommendation system that uses AI: candidates, ranking, and how to test it",
      why: "Asked once, at Point72, as an AI system design round: design a scalable recommendation system that uses AI. The candidate wrote afterwards that they should have covered how to evaluate it and the scaling trade-offs (AI-032) [[point72]]. Tagged Less important: 1 row in our count. If it comes up, those two parts are the ones to cover.",
      what: "Large recommenders work in stages. Candidate generation cuts a huge catalog to a few hundred items, a scoring model ranks those, and re-ranking applies rules such as variety and freshness [[g_recs]]. AI comes in through embeddings of users and items, the ranking model, and sometimes an LLM that cleans up item text or explains a pick.",
      terms: ["embedding", "hnsw", "recall-at-k", "ab-test", "data-leakage"],
      see: "design#t-mlsystem",
      table: { head: ["Stage", "What it does", "How you check it"], rows: [
        ["Candidate generation", "Cuts millions of items to a few hundred, fast: nearest neighbors on embeddings, plus simple sources such as bestsellers", "Recall at k: are the items the user later bought among the candidates?"],
        ["Scoring", "A more precise model ranks the candidates and picks about 10 to show [[g_recs]]", "NDCG at k on a later week of data"],
        ["Re-ranking", "Rules: remove hidden and out-of-stock items, add variety and fresh items [[g_recs]]", "Variety, and how much of the catalog ever gets shown"],
        ["Online", "Real users see the new version", "An A/B test on purchases or revenue, with guardrails"]
      ] },
      ex: {
        label: "NDCG at 3 for one shown list (tested with python3 -I)",
        code: "import math\n\ndef dcg(gains):                                   # position 1 counts in full, later ones less\n    return sum(g / math.log2(i + 2) for i, g in enumerate(gains))\n\ndef ndcg_at_k(shown, relevance, k):\n    gains = [relevance.get(item, 0) for item in shown[:k]]\n    ideal = sorted(relevance.values(), reverse=True)[:k]\n    return dcg(gains) / dcg(ideal)\n\nrelevance = {\"kettle\": 3, \"mug\": 2, \"teapot\": 1}  # 3 = bought, 2 = added to cart, 1 = clicked\nprint(round(ndcg_at_k([\"kettle\", \"lamp\", \"mug\"], relevance, 3), 3))     # 0.84: 4.0 of a best 4.762\nprint(round(ndcg_at_k([\"kettle\", \"mug\", \"teapot\"], relevance, 3), 3))   # 1.0",
        note: "Made-up relevance: 3 for bought, 2 for added to the cart, 1 for clicked. The shown list put a lamp the user ignored in second place, so it scores 4.0 out of a best 4.762, an NDCG of 0.84."
      },
      more: [
        "Content-based filtering recommends items like the ones the user liked. Collaborative filtering uses people who behave alike. Both put users and items in one embedding space [[g_recs_cand]].",
        "YouTube's 2016 paper is the classic example of the split: a deep candidate generation model, then a separate deep ranking model [[yt_recs]].",
        "NDCG adds up the relevance of the shown items with a discount that grows with the position, then divides by the score of a perfect order, so it runs from 0 to 1 [[sk_ndcg]].",
        "Split by time for offline tests: train on past weeks, test on the week after. A random split lets the model learn from the future, which is a kind of data leakage."
      ],
      breaks: [
        "Scoring the whole catalog with the heavy model on every page view.",
        "Testing on a random split, so the model has already seen the future.",
        "Optimizing clicks alone, which rewards eye-catching items over ones people buy.",
        "No plan for new products and new users."
      ],
      checks: [
        "Recall at k for the candidates and NDCG at k for the ranking, on the week after the training data.",
        "A p95 latency budget for each stage, measured under load.",
        "An A/B test with guardrails, such as returns and complaints."
      ],
      q: "Design a scalable recommendation system that uses AI, for an online store with 5 million products.",
      a: "I would build it in stages, because no model can score 5 million products on every page view.\n\nThe first stage finds a few hundred candidates fast. I would embed every product from its title, description and images, so that even a product added today has a vector, and embed each user from what they viewed and bought. An approximate nearest neighbor index returns the closest products, and simple sources add more, such as bestsellers in the category and items often bought together.\n\nThe second stage ranks those candidates with a model that predicts a purchase from features of the user, the product and the moment, such as price and time of day. The third stage applies rules: nothing the user hid, nothing out of stock, and some variety.\n\nTo test it offline, I train on past weeks and test on the week after, with recall at 100 for the candidates and NDCG at 10 for the ranking. Online, an A/B test on revenue per visitor, with returns as a guardrail. To scale, embeddings are computed in batch, candidates are cached per user, and each stage has a latency budget.",
      short: "I build it in stages, because no model can score 5 million products on every page view. Embeddings and a nearest neighbor index find a few hundred candidates, a model ranks them by the chance of a purchase, and rules remove hidden and out-of-stock items and add variety. I test on the week after the training data, with recall at 100 and NDCG at 10, then A/B test revenue per visitor.",
      points: ["**Stages.** No model can score 5 million products per page view, so split the work into stages.", "**Candidates.** Embed products and users, then a nearest neighbor index, plus bestsellers and items bought together, gives a few hundred.", "**Rank, then rules.** A model predicts a purchase from user, product and moment features, then rules add variety and drop hidden items.", "**Test by time.** Train on past weeks, test on the week after, with recall at 100 and NDCG at 10.", "**Online and scale.** A/B test revenue per visitor with returns as a guardrail, batch the embeddings, and cache candidates per user."],
      basis: "know",
      next: [
        { q: "How do you handle a brand-new user or product?", a: "That is the cold-start problem: a collaborative model has no vector for an item it never saw in training [[g_recs_cf]]. New products get a vector from their text and images. New users start with popular items in the category they came in through, and get personal results after a few clicks." },
        { q: "Where would an LLM help, and where not?", a: "It helps to clean up product text before embedding, to explain a pick, or to read a free-text request such as a gift for a 10-year-old. It is too slow and costly to score millions of products per page view, so the ranking model stays an ordinary ML model." },
        { q: "What would you watch after launch?", a: "The online metric and its guardrail metrics, the latency of each stage, the share of the catalog that ever gets shown, and how the model does on items added since the last training run." }
      ],
      s: "g_recs g_recs_cand g_recs_cf yt_recs sk_ndcg point72"
    },
    // ------------------------------------------------------------ LLM basics
    {
      id: "b-tokens", group: "basics", imp: "more",
      title: "Tokens and context windows",
      why: "Tokens come up in cost and latency questions (Infosys, and a claims agent at a token budget) and in the Sierra compaction task (AI-065, AI-091, AI-011) [[infosys_rag]] [[aced_ai]] [[sierra_ai]], and in the LLM fundamentals part of our bank [[bank]]. A screen question to answer in two sentences.",
      what: "A token is a piece of text that the model reads and writes, often part of a word. The context window is the most tokens one request can hold: the instructions, the messages, any documents and tool results, and the answer.",
      terms: ["llm-token", "context-window"],
      table: { head: ["Fact", "On 2026-12-23"], rows: [
        ["Context window of the current Claude models (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5)", "1 million tokens, with up to 128,000 output tokens per request [[c_models]]"],
        ["How much text 1 million tokens is", "About 555,000 words on the tokenizer used since Claude Opus 4.7. Older models fit about 750,000 words [[c_models]]."],
        ["What counts", "The system prompt, all messages, tool definitions and results, and the output, thinking included [[c_ctx]]"],
        ["Price", "Input and output are priced per million tokens, and output costs more [[c_pricing]]"]
      ] },
      more: [
        "Bigger is not free. Claude's docs say accuracy and recall fall as the token count grows, which they call context rot [[c_ctx]], and a 2023 study found that models use the middle of a long input worst [[lost]].",
        "Count before you send: the provider's token counting endpoint gives a close estimate for a request, and the usage numbers in the reply give the real count [[c_ctx]].",
        "Models use different tokenizers, so the same text can be a different number of tokens on another model, as the change at Claude Opus 4.7 shows [[c_models]]."
      ],
      breaks: [
        "Saying one token is one word.",
        "Filling the window because it fits. Quality and cost both suffer.",
        "Forgetting that the answer counts too, so a long prompt leaves no room for it."
      ],
      checks: [
        "Count the tokens of a real request and split them: system prompt, history, documents, tools, output.",
        "Test answer quality with 10 and with 100 retrieved chunks on the same questions."
      ],
      q: "What is a token, and what is a context window?",
      a: "A token is the unit a model reads and writes. It is often a piece of a word: a common word may be one token, a long or rare word several, and spaces and punctuation count too. Models are priced and limited in tokens, and output tokens cost more than input tokens.\n\nThe context window is the most tokens a single request can hold, and everything counts: the system prompt, the conversation so far, retrieved documents, tool definitions and tool results, and the answer the model writes. When I checked the Claude docs in December 2026, the current models had a one million token window, but those numbers change, so I would check before quoting one.\n\nA big window does not mean I should fill it. Accuracy drops as the context grows, models use the middle of long inputs worst, and every token costs money and time. So I still retrieve the few passages that matter, and compact long chats.",
      short: "A token is the unit a model reads and writes, often a piece of a word, and models are priced and limited in tokens, with output costing more. The context window is the most tokens one request can hold, and everything counts: the system prompt, the chat so far, documents, tools and the answer. A big window is not a reason to fill it, because accuracy drops as context grows.",
      points: ["**Token.** The unit a model reads and writes, often part of a word, with spaces and punctuation counted too.", "**Priced in tokens.** Models are priced and limited in tokens, and output tokens cost more than input.", "**Context window.** The most tokens one request holds: system prompt, history, documents, tool definitions and results, and the answer.", "**Check the numbers.** Claude's current models had a one million token window in December 2026, but numbers change.", "**Do not fill it.** Accuracy drops on long contexts and the middle is used worst, so retrieve what matters and compact long chats."],
      basis: "know",
      next: [
        { q: "Why do output tokens cost more?", a: "The model reads the whole input in one pass, but writes the output one token at a time, each step a separate run of the model [[specdec]]. Each output token takes more work." },
        { q: "How many tokens is a page of text?", a: "It depends on the tokenizer. Anthropic's 2024 retrieval post counted about 400 tokens a page (200,000 tokens for about 500 pages) [[a_retr]], and the newer tokenizer gives more tokens for the same words [[c_models]]. Count with the provider's tool instead of guessing." }
      ],
      s: "c_models c_ctx c_pricing lost"
    },
    {
      id: "b-sampling", group: "basics", imp: "more",
      title: "Temperature, top-p, top-k, greedy and beam search",
      why: "Asked at Tridiagonal (how temperature changes the output), as greedy and beam decoding in a question tagged Cresta, and as making output more creative, credited to Google and Apple (AI-073, AI-087, AI-108). A Turing report on top-k and top-p is undated and left out of our count (AI-074) [[tridiagonal]] [[ph_llm]] [[aced_pm]]. Tagged More important as a common screen question, with a twist: current Claude models no longer let you change these settings [[c_sampling]].",
      what: "At each step the model gives a probability to every possible next token. Greedy decoding takes the most likely one. Sampling picks at random by those probabilities. Temperature sharpens or flattens them, and top-p or top-k cut off the unlikely tail first.",
      terms: ["temperature", "top-p"],
      table: { head: ["Setting", "What it does", "Use it for"], rows: [
        ["Greedy", "Always takes the most likely token", "Short, fixed outputs. It can repeat itself on long text [[hf_gen]]."],
        ["Beam search", "Keeps several candidate sequences and picks the most likely whole one", "Tasks tied closely to the input, such as describing an image or speech recognition [[hf_gen]]"],
        ["Temperature", "Below 1 makes likely tokens more likely. Above 1 flattens the odds.", "Low for extraction, higher for brainstorming"],
        ["Top-p", "Samples only from the smallest set of tokens whose probabilities add up to p", "Cutting off odd, unlikely tokens"],
        ["Top-k", "Samples only from the k most likely tokens", "The same, with a fixed count"]
      ] },
      ex: {
        label: "Greedy and beam search on a made-up model (tested with python3 -I)",
        code: "import math\n\ndef next_probs(seq):                              # a made-up model: probabilities of the next token\n    table = {(): {\"A\": 0.5, \"B\": 0.4, \"<end>\": 0.1},\n             (\"A\",): {\"x\": 0.4, \"y\": 0.3, \"<end>\": 0.3},\n             (\"B\",): {\"z\": 0.9, \"<end>\": 0.1}}\n    return table.get(tuple(seq), {\"<end>\": 1.0})\n\ndef greedy(max_len=5):\n    seq = []\n    while len(seq) < max_len and (not seq or seq[-1] != \"<end>\"):\n        probs = next_probs(seq)\n        seq.append(max(probs, key=probs.get))     # always the single most likely token\n    return seq\n\ndef beam(width=2, max_len=5, alpha=1.0):\n    beams, done = [([], 0.0)], []                 # (tokens, sum of log probabilities)\n    while beams:\n        grown = [(seq + [t], lp + math.log(p))\n                 for seq, lp in beams for t, p in next_probs(seq).items()]\n        grown.sort(key=lambda b: b[1], reverse=True)\n        beams = []\n        for seq, lp in grown[:width]:             # keep only the best `width`\n            (done if seq[-1] == \"<end>\" or len(seq) == max_len else beams).append((seq, lp))\n    # divide by length ** alpha, so that short answers do not win only for being short\n    return max(done, key=lambda b: b[1] / len(b[0]) ** alpha)\n\nprint(greedy())                                   # ['A', 'x', '<end>']  p = 0.5 * 0.4 = 0.20\nseq, lp = beam()\nprint(seq, round(math.exp(lp), 2))                # ['B', 'z', '<end>'] 0.36",
        note: "Greedy takes A first, because 0.5 beats 0.4, and ends with a sequence of probability 0.20. Beam search with width 2 keeps B alive and finds B z, probability 0.36. Dividing the summed log probability by the length stops short answers from winning just for being short. A prep site credits Cresta with asking for this design [[ph_llm]]."
      },
      more: [
        "Check the provider before you set them. On 2026-12-23, Claude's API version 2026-10-21 accepts no temperature, top_p or top_k on any model. On the older version 2023-06-01, Claude 4.7 and later models accept only temperature 1 and top_p 0.99, and sending temperature and top_p together returns an error on every model [[c_sampling]].",
        "Hugging Face's generation docs list greedy search as the default in its library, and note that greedy breaks down on longer text because it starts to repeat itself [[hf_gen]].",
        "For more creative output today, change the prompt (ask for several distinct options, give a style, show a varied example) more than the sampling settings."
      ],
      breaks: [
        "\"Temperature 0 makes it correct.\" It makes it repeatable, not right.",
        "Setting temperature and top_p together on an API that rejects it.",
        "Saying top-k and top-p are the same thing."
      ],
      checks: [
        "Read the provider's parameter page for the exact model before you set anything.",
        "Where the model allows it, run the same prompt 10 times at two settings and count the distinct answers."
      ],
      q: "How does temperature affect a model's output, and how would you set it?",
      a: "At each step the model gives every possible next token a probability. Temperature reshapes those odds before one is picked. A low temperature makes the most likely tokens even more likely, so answers become more repeatable and plain. A high one flattens the odds, so less likely words get picked more often, which gives more variety and more mistakes. Top-p and top-k cut off the unlikely tail first: top-k keeps a fixed number of tokens, and top-p keeps the smallest set whose probabilities add up to p.\n\nI would set it by task: low for extraction and classification, higher for brainstorming. But I would check the provider first, because the rules have changed. When I checked Claude's docs in December 2026, the newest API version did not accept these settings at all, and newer models on the older version accepted only fixed values. On those models I get variety or consistency through the prompt: ask for several options, or show examples of the exact format.",
      short: "Temperature reshapes the next-token odds before one is picked. Low makes the likely tokens even likelier, so answers are more repeatable and plain; high flattens the odds, giving more variety and more mistakes. I would set it low for extraction and classification and higher for brainstorming, but check the provider first: in December 2026, Claude's newest API version took no temperature at all, so there I get variety or consistency from the prompt.",
      points: ["**Reshapes the odds.** Temperature changes the next-token probabilities before one is picked.", "**Low against high.** Low gives more repeatable, plainer answers; high gives more variety and more mistakes.", "**Top-p and top-k.** Both cut the unlikely tail: top-k keeps a fixed count, top-p the smallest set adding up to p.", "**Set by task.** Low for extraction and classification, higher for brainstorming.", "**Check the provider.** Claude's newest API version took none of these in December 2026, so get variety or consistency from the prompt."],
      basis: "know",
      next: [
        { q: "What is the difference between greedy decoding and beam search?", a: "Greedy takes the single most likely token at each step. Beam search keeps several partial answers and picks the one with the highest overall probability, which suits tasks tied closely to the input, such as describing an image or speech recognition [[hf_gen]]." },
        { q: "How would you make output more creative?", a: "Ask for several distinct options, give a style or a persona, show a varied example, and raise the temperature a little where the model allows it. Then judge the results on a small test set." }
      ],
      s: "c_sampling hf_gen tridiagonal ph_llm"
    },
    {
      id: "b-embed", group: "basics", imp: "more",
      title: "Embeddings and vector search",
      why: "Asked as a Ramp notebook task (embed receipts and transactions and match them), at Cisco (an inverted index against a vector store), at Fidelity (chunking), and in an OpenAI nearest-neighbor coding task (AI-025, AI-020, AI-072, AI-058) [[ramp]] [[cisco]] [[fidelity]] [[openai_app]]. 3 of the 7 AI engineer postings name vector databases or embeddings [[depth]].",
      what: "An embedding is a list of numbers that a model computes for a text or an image, placed so that similar meanings sit close together. Vector search finds the stored embeddings closest to the query's, usually by cosine similarity.",
      terms: ["embedding", "vector-database", "semantic-search", "hnsw", "exhaustive-knn"],
      see: "design#t-rag",
      table: { head: ["Fact", "Detail"], rows: [
        ["Size", "OpenAI's text-embedding-3-small gives 1,536 numbers by default and text-embedding-3-large 3,072, and a dimensions setting can shorten them [[o_embed]]"],
        ["Input limit", "8,192 tokens per input for those OpenAI models [[o_embed]]"],
        ["Closeness", "Cosine similarity, which compares the direction of two vectors [[o_embed]]"],
        ["Providers", "Anthropic offers no embedding model of its own, and its docs point to Voyage AI [[c_embed]]"],
        ["Search at scale", "Approximate nearest neighbor indexes such as HNSW, a layered graph, avoid comparing every vector [[hnsw]]"]
      ] },
      more: [
        "Pick a model by testing. The MTEB benchmark covers 8 task types and 58 datasets and found no single model best at all of them [[mteb]].",
        "The stored embeddings and the query must come from the same model. Changing the model means embedding everything again.",
        "For matching records, such as receipts to card transactions, combine embedding similarity with hard rules: the amount within a few cents, and the date within a few days."
      ],
      breaks: [
        "Mixing embeddings from two models in one index.",
        "Matching on embeddings alone when an exact field, such as an amount or an id, is available.",
        "Saying vector search is exact. Approximate indexes trade a little recall for speed."
      ],
      checks: [
        "Check the approximate index's recall against an exact search on a sample.",
        "For a few queries, look at the 20 nearest neighbors by eye."
      ],
      q: "What is an embedding, and how would you use embeddings to match receipts to card transactions?",
      a: "An embedding is a list of numbers that a model computes for a piece of text, so that texts with similar meaning get vectors that point in similar directions. You compare two with cosine similarity. That lets you search by meaning: a receipt line that reads \"Blue Door Coffee\" and a card line that reads \"BLUEDOOR CAFE 0441\" end up close together, which keyword matching would miss.\n\nFor receipts and card transactions, I would not rely on embeddings alone. First, hard filters narrow the candidates: the amount within a few cents and the date within a few days. Then, among those candidates, I embed the merchant text on both sides and rank by cosine similarity. I take the best match if its score clears a threshold that I set on a labeled sample, and send the rest to a person or to a model that reads both and decides.\n\nI would measure it on a few hundred labeled pairs: the share matched correctly, the share matched wrongly and the share left for review, and tune the threshold to the trade-off the business wants.",
      short: "An embedding is a list of numbers a model computes for text, so similar meanings point in similar directions, which cosine similarity compares. For receipts, I would not use embeddings alone. Hard filters come first: the amount within a few cents and the date within a few days. Then I rank the candidates by the similarity of the merchant text, and take the best one only above a threshold set on a labeled sample.",
      points: ["**What it is.** A list of numbers for a text, where similar meanings point in similar directions.", "**Cosine similarity.** Compare two embeddings by direction, so \"Blue Door Coffee\" lands near \"BLUEDOOR CAFE 0441\".", "**Hard filters first.** Narrow candidates by amount within a few cents and date within a few days.", "**Threshold, then review.** Take the best match above a threshold, and send the rest to a person or a model.", "**Measure it.** On a few hundred labeled pairs, count right, wrong and sent to review, and tune the threshold."],
      basis: "sample",
      next: [
        { q: "How do you search millions of embeddings fast?", a: "With an approximate nearest neighbor index such as HNSW, a layered graph that jumps toward close vectors instead of comparing every one [[hnsw]]. Check its recall against an exact search on a sample." },
        { q: "Write one-nearest-neighbor with vectors.", a: "Normalize all vectors to length 1, multiply the matrix of stored vectors by the query to get every cosine similarity at once, and take the largest. That one multiply is also a single linear layer, which is the neural network view of it." }
      ],
      s: "o_embed c_embed mteb hnsw ramp"
    },
    {
      id: "b-transformer", group: "basics", imp: "more",
      title: "Transformers and self-attention, and how they differ from RNNs and LSTMs",
      why: "Asked as \"what is a transformer?\" at Databricks, as transformer math at Autodesk, as transformers against LSTMs and RNNs at Techolution, and inside a Point72 project deep dive (AI-024, AI-046, AI-075, AI-035). Coding self-attention came up at Infosys and in questions tagged Anthropic and Meta (AI-064, AI-085, AI-086) [[databricks]] [[autodesk]] [[techolution]] [[point72]] [[infosys_rag]] [[ph_llm]]. 10 rows in our count.",
      what: "A transformer reads all the tokens of its input at once. In each layer, self-attention lets every token look at the other tokens and mix in what is relevant to it. An RNN or an LSTM reads one token at a time and carries a running memory, which is slow to train and fades over long distances.",
      terms: ["foundation-model", "llm-token"],
      table: { head: ["", "RNN and LSTM", "Transformer"], rows: [
        ["How it reads", "One token at a time, each step waiting for the one before", "All tokens at once in training"],
        ["Links over long distances", "Information passes through many steps and fades. LSTM gates help but do not remove that.", "Any token can attend to any other in one step"],
        ["Training", "Hard to run in parallel within a sequence [[attention]]", "Runs in parallel, so it scales to huge amounts of text"],
        ["Cost", "Grows in line with the length", "Attention grows with the square of the length [[attention]]"]
      ] },
      ex: {
        label: "Self-attention in plain Python, with an optional causal mask (tested with python3 -I)",
        code: "from math import exp, sqrt\n\ndef softmax(xs):\n    m = max(xs)\n    e = [exp(x - m) for x in xs]\n    return [v / sum(e) for v in e]\n\ndef attention(Q, K, V, causal=False):\n    d, out = len(K[0]), []\n    for i, q in enumerate(Q):\n        scores = [sum(a * b for a, b in zip(q, k)) / sqrt(d) for k in K]   # compare, then scale\n        if causal:                                    # a token may not look at later tokens\n            scores = [s if j <= i else float('-inf') for j, s in enumerate(scores)]\n        w = softmax(scores)                           # weights that add up to 1\n        out.append([sum(w[j] * V[j][c] for j in range(len(V))) for c in range(len(V[0]))])\n    return out\n\nQ = K = [[1, 0], [0, 1], [1, 1]]                      # three tokens, two numbers each\nV = [[1, 0], [0, 1], [2, 2]]\nprint([[round(x, 3) for x in row] for row in attention(Q, K, V)])\n# [[1.203, 1.0], [1.0, 1.203], [1.255, 1.255]]\nprint([[round(x, 3) for x in row] for row in attention(Q, K, V, causal=True)])\n# [[1.0, 0.0], [0.33, 0.67], [1.255, 1.255]]",
        note: "Three made-up tokens. With the causal mask, the first token can see only itself, so its output is its own value, [1.0, 0.0]. The second token sees two tokens and weights them 0.33 and 0.67."
      },
      more: [
        "The formula from the 2017 paper: attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V. Each token's query is compared with every token's key, the scores become weights, and the output is a weighted mix of the values [[attention]].",
        "Why divide by sqrt(d_k): with long vectors the dot products get large, which pushes softmax into regions with tiny gradients [[attention]].",
        "Multi-head attention runs several of these side by side with their own learned projections, so each head can attend to a different kind of relation [[attention]].",
        "A model that generates text uses a causal mask, so a token can look only at earlier tokens, as in the example [[attention]]."
      ],
      breaks: [
        "Saying a transformer \"understands\" text. Say what it computes.",
        "Forgetting the causal mask in a decoder, so the model sees the future during training.",
        "Saying attention cost grows in line with the length. It grows with the square, which is why long contexts are expensive."
      ],
      checks: [
        "Work self-attention on 3 tokens by hand, and check that each row of weights adds up to 1.",
        "Say the four steps out loud: scores, scale, softmax, weighted sum."
      ],
      q: "What is a transformer, and why did it replace RNNs and LSTMs?",
      a: "A transformer is a neural network built from repeated layers of self-attention and small feed-forward networks. Self-attention is the key part. Each token makes a query, a key and a value. The query is compared with every token's key, the scores are scaled and turned into weights with softmax, and the token's new value is a weighted mix of all the values. So each word can pull in whatever context it needs, from anywhere in the input, in one step.\n\nRNNs and LSTMs read one token at a time and pass a running memory forward. That has two problems. Training is slow, because each step waits for the one before, so it cannot run in parallel within a sequence. And information from far back fades as it passes through many steps. LSTM gates help, but do not remove that.\n\nTransformers train in parallel on huge amounts of text, and any two tokens are one step apart. The price is that attention cost grows with the square of the input length, which is why long contexts are expensive.",
      short: "A transformer stacks self-attention and feed-forward layers. In self-attention, each token's query is compared with every token's key, softmax turns the scores into weights, and those weights mix the values. RNNs and LSTMs read one token at a time, so training cannot run in parallel within a sequence, and far-back information fades. Transformers train in parallel and link any two tokens in one step, but attention cost grows with the square of the length.",
      points: ["**Self-attention.** Each token's query is compared with every key, and softmax turns the scaled scores into weights on the values.", "**Context in one step.** Each word can pull in context from anywhere in the input, in one step.", "**RNN problems.** One token at a time means training cannot run in parallel within a sequence, and information from far back fades.", "**LSTM gates.** Gates help with fading memory but do not remove the problem.", "**The price.** Attention cost grows with the square of the input length, so long contexts are expensive."],
      basis: "know",
      next: [
        { q: "Why divide by the square root of the key size?", a: "With long vectors the dot products get big, which pushes softmax toward one winner and gives tiny gradients. Dividing by sqrt(d_k) keeps them in a useful range [[attention]]." },
        { q: "What is multi-head attention?", a: "Several attention calculations side by side, each with its own learned projections, so each head can focus on a different kind of relation. Their outputs are joined and projected back [[attention]]." },
        { q: "How would you make attention cheaper for long inputs?", a: "Share keys and values across query heads, as grouped-query attention does [[gqa]], or let each token attend only within a window. At inference, a KV cache avoids recomputing past tokens: see the topic The KV cache, and why generation is slow." }
      ],
      s: "attention gqa databricks techolution"
    },
    {
      id: "b-kv", group: "basics", imp: "less",
      title: "The KV cache, and why generation is slow",
      why: "Asked as debugging a small transformer and then adding a KV cache (tagged OpenAI), with speculative decoding and inference questions at an LLM core team (Capital One), and as batching questions credited to Anthropic (AI-088, AI-053, AI-089, AI-090) [[ph_llm]] [[capone]] [[aced_ai]]. Tagged Less important: these come from model teams and inference roles, not from the product AI engineer reports.",
      what: "A model writes one token at a time, and each new token needs attention over all earlier tokens. The KV cache keeps the keys and values of the earlier tokens, so each step computes them only for the new token instead of for the whole sequence again.",
      terms: ["latency-and-throughput", "prompt-caching"],
      table: { head: ["Idea", "What it does"], rows: [
        ["KV cache", "Stores the keys and values of past tokens. Each step gets cheaper, but the cache uses a lot of memory per request [[vllm]]."],
        ["Paged attention (vLLM)", "Stores the cache in blocks, like an operating system's memory pages, so less memory is wasted and more requests fit in a batch: 2 to 4 times the throughput in its paper [[vllm]]."],
        ["Grouped-query attention", "Several query heads share one set of keys and values, which shrinks the cache [[gqa]]."],
        ["Speculative decoding", "A small model drafts several tokens and the big model checks them in parallel, without changing the output distribution [[specdec]]."],
        ["Prompt caching in an API", "The provider reuses the work on a repeated prompt prefix across requests [[c_cache]]."]
      ] },
      more: [
        "Writing K tokens takes K runs of the model, one after another, which is why output is slow and costs more than input [[specdec]].",
        "Prompt caching in an API is the same idea at the provider's side: the processed prefix of a prompt is kept and reused [[c_cache]]."
      ],
      breaks: [
        "Saying the KV cache stores answers. It stores intermediate keys and values for one sequence.",
        "Forgetting its memory cost. Long contexts and big batches fill GPU memory with cache."
      ],
      checks: [
        "In a small model, time 200 generated tokens with and without the cache.",
        "Explain why the first token is slower than the rest: the whole prompt is processed first."
      ],
      q: "What is a KV cache, and why does it make generation faster?",
      a: "A model writes text one token at a time. To write each new token, its attention layers compare the new token with every earlier token, using each earlier token's key and value vectors. Without a cache, every step would recompute those keys and values for the whole sequence so far, so the work grows with every token.\n\nThe KV cache stores the keys and values of every earlier token, layer by layer. Each new step then computes the key and value for just the new token, adds them to the cache, and attends over the stored ones. That turns repeated work into a lookup.\n\nThe cost is memory. The cache grows with the context length and with the number of requests in a batch, and on a GPU it often limits how many users you can serve at once. That is why serving systems such as vLLM manage the cache in pages, and why some models share keys and values across attention heads to make it smaller.",
      short: "A model writes one token at a time, and each new token attends to the keys and values of every earlier token. Without a cache, each step recomputes them for the whole sequence. The KV cache stores them layer by layer, so each step computes only the new token's key and value. The cost is memory, which grows with context length and batch size and often limits users per GPU.",
      points: ["**Token by token.** Each new token attends over the keys and values of all earlier tokens.", "**Without a cache.** Every step recomputes keys and values for the whole sequence, so the work grows with every token.", "**With the cache.** Stored keys and values mean each step computes only the new token's, turning repeated work into a lookup.", "**Memory cost.** The cache grows with context length and batch size, and often limits users per GPU.", "**Managing memory.** vLLM stores the cache in pages, and some models share keys and values across heads."],
      basis: "know",
      next: [
        { q: "Why is the first token slower than the rest?", a: "The model must first process the whole prompt to fill the cache. After that, each token costs one small step. That first phase is why long prompts raise the time to first token." },
        { q: "What is speculative decoding?", a: "A small, fast model drafts a few tokens, and the big model checks them all in one pass and keeps the ones it agrees with. The output follows the big model's distribution, only faster [[specdec]]." }
      ],
      s: "vllm gqa specdec c_cache ph_llm"
    },
    {
      id: "b-choose", group: "basics", imp: "more",
      title: "Fine-tuning, RAG or prompting: which one, and when",
      why: "Asked as RAG against fine-tuning against prompting (credited to Perplexity and Google DeepMind, for product managers), fine-tuning against synthetic data (Apple), a strategy for a fine-tuning product (OpenAI), and fine-tuning inside a Point72 deep dive (AI-105, AI-106, AI-109, AI-094, AI-035) [[aced_pm]] [[aced_ai]] [[point72]]. 6 rows in our count, and only 1 of the 7 AI engineer postings asks for fine-tuning [[bank]] [[depth]].",
      what: "Prompting changes the instructions. RAG gives the model facts at question time. Fine-tuning changes the model's weights with examples. Start with prompting, add RAG for facts that change or must be cited, and fine-tune only for a behavior that prompts cannot get, with a test set to prove it.",
      terms: ["fine-tuning", "rag", "foundation-model"],
      see: "design#t-rag",
      table: { head: ["Need", "First choice", "Why"], rows: [
        ["A format, a tone or a rule", "A prompt with examples", "Cheap, quick to change, easy to test"],
        ["Company facts that change or must be cited", "RAG", "Update a document and the answers change, and every answer can show its source"],
        ["A narrow task done millions of times, cheaper or faster", "Fine-tuning a smaller model, where the provider offers it", "It builds the behavior in, but needs clean labeled data and a test set"]
      ] },
      more: [
        "The ground has moved. OpenAI's self-serve fine-tuning API and dashboard shut down on 2026-12-15. Existing fine-tuned models keep working until their base models shut down, and OpenAI suggests few-shot prompting with your saved training data instead [[o_optim]].",
        "OpenAI's own order: build evals, then improve the prompt, which may be all you need [[o_optim]]. Claude's prompting overview says the same: have success criteria and a way to test them before you start [[c_promptov]].",
        "LoRA, a common way to fine-tune big models cheaply, freezes the model and trains small extra matrices. Its paper cut the trained parameters by 10,000 times against full fine-tuning of GPT-3 [[lora]].",
        "Check what your cloud offers today before you plan a fine-tune. Offers change."
      ],
      breaks: [
        "Fine-tuning to teach facts that change every month.",
        "Fine-tuning before there is a test set to show it helped.",
        "Treating RAG and fine-tuning as either-or. Many systems use a prompt, RAG and sometimes a tuned model together."
      ],
      checks: [
        "Run the same test set on prompt only, prompt plus RAG, and the tuned model, and compare score and cost per task.",
        "Check whether the provider still offers fine-tuning for the model you want."
      ],
      q: "When would you use RAG, fine-tuning or just prompting?",
      a: "I treat them as steps, cheapest first, each one proven on the same test set.\n\nPrompting comes first. Clear instructions, a few good examples and a fixed output format solve most format, tone and rule problems, and a prompt change takes minutes to ship and to roll back.\n\nRAG comes in when the model needs facts it does not have: company policies, product data, anything that changes or must be cited. Updating a document updates the answers, and each answer can show its source. Fine-tuning does not give you that.\n\nFine-tuning is for behavior, not facts: a narrow task at huge volume, where a smaller tuned model could match a big one at lower cost and latency. It needs clean labeled examples and a test set to prove the gain. I would also check what the provider still offers. When I checked in December 2026, OpenAI had just shut down self-serve fine-tuning and pointed users to few-shot prompting, so my honest view is that RAG plus good prompts covers most products.",
      short: "I treat them as steps, cheapest first, each proven on the same test set. Prompting fixes most format, tone and rule problems, and ships in minutes. RAG comes in for facts that change or must be cited. Fine-tuning is for behavior, not facts: a narrow task at huge volume, where a smaller tuned model could match a big one more cheaply.",
      points: ["**Cheapest first.** Treat them as steps, each proven on the same test set.", "**Prompting.** Instructions, examples and a fixed format solve most format, tone and rule problems, and roll back in minutes.", "**RAG for facts.** Use it for facts that change or must be cited, because updating a document updates the answers.", "**Fine-tuning for behavior.** A narrow, high-volume task where a smaller tuned model could match a big one, with labeled data.", "**Check the offer.** OpenAI shut down self-serve fine-tuning in December 2026, and my view is that RAG plus good prompts covers most products."],
      basis: "know",
      next: [
        { q: "What is LoRA, in one breath?", a: "A cheap way to fine-tune: freeze the weights and learn each change as the product of two small matrices, so you train and store far fewer numbers [[lora]]." },
        { q: "Fine-tuning or synthetic data?", a: "Synthetic data is a way to get examples, for a fine-tune or for a test set. Check a sample by hand, and never test on data made the same way as the training data, or the score misleads you." },
        { q: "How would you prove a fine-tune was worth it?", a: "The same test set and graders: compare the tuned model with the best prompt-only and RAG versions on score, cost per task and latency. Keep it only if it wins by enough to pay for the upkeep." },
        { q: "A provider asks you for a strategy for its fine-tuning product. Where do you start?", a: "Start from what changed: OpenAI shut down self-serve fine-tuning on 2026-12-15 and now points customers to few-shot prompting [[o_optim]], so a strategy must show where tuning still wins. Aim at narrow, high-volume tasks where a small tuned model matches a large prompted one more cheaply. Prove it with an eval: the tuned model against the best prompt, on the customer's own test set. Then cover the rules for customer data, and price on the saving." }
      ],
      s: "o_optim c_promptov lora aced_pm aced_ai"
    },
    {
      id: "b-lab", group: "basics", imp: "less",
      title: "Model-lab topics: RLHF, DPO, GRPO, LoRA math, RoPE, quantization and speculative decoding",
      why: "Asked at an LLM core team (Capital One: LoRA from first principles, quantization, speculative decoding, attention math) and in ML breadth rounds at Amazon (RoPE, GRPO) and Microsoft (RLHF methods) (AI-051, AI-052, AI-053, AI-054, AI-056, AI-057, AI-041) [[capone]] [[amazon]] [[msft]]. That is 3 of the 26 reports in our bank, all at model teams or ML breadth rounds. Tagged Less important and not Can skip, because a chosen ML profile can go deep: know one plain sentence each, and the math only for a model team.",
      what: "These are ways models are trained, adapted and served. Product AI engineer interviews rarely ask the math, but one sentence on each shows that you know where it fits.",
      terms: ["fine-tuning"],
      table: { head: ["Term", "One sentence", "Where it fits"], rows: [
        ["RLHF", "Train a reward model on people's rankings of answers, then tune the model with reinforcement learning to score well on it, as InstructGPT did [[instructgpt]]", "Training"],
        ["DPO", "Skip the separate reward model and the reinforcement learning, and tune directly on pairs of a preferred and a rejected answer [[dpo]]", "Training"],
        ["GRPO", "A reinforcement learning method from DeepSeekMath that drops the separate value model and uses a group of answers to the same question as the baseline [[grpo]]", "Training"],
        ["LoRA", "Freeze the weights and train a small low-rank change for each layer [[lora]]", "Adapting"],
        ["RoPE", "Encode each token's position by rotating its query and key vectors, so attention sees the relative distance [[rope]]", "The architecture"],
        ["Quantization", "Store weights in fewer bits, such as 8 or 4 instead of 16, so the model needs less memory, at some cost in accuracy [[hf_quant]]", "Serving"],
        ["Speculative decoding", "A small model drafts tokens and the big model checks them in one pass, without changing the output distribution [[specdec]]", "Serving"]
      ] },
      more: [
        "Quantization in numbers, from the Hugging Face docs: an 8-billion-parameter model needs about 16 GB for its weights at 16 bits, about 8 GB at 8 bits, and about 4 to 5 GB at 4 bits, and fewer bits cost some accuracy [[hf_quant]].",
        "LoRA's formula: a frozen weight matrix W0 of size d by k gets a change B times A, with B of size d by r and A of size r by k, and r much smaller than d and k. Only A and B are trained [[lora]]."
      ],
      breaks: [
        "Spending study time on this math before the agent, RAG and eval topics.",
        "Bluffing. Say \"I know the idea, not the derivation\", and give the one sentence."
      ],
      checks: [
        "Say each one in one sentence out loud, then say where it fits: training, adapting, the architecture or serving."
      ],
      q: "Have you heard of GRPO, or DPO? How do they relate to RLHF?",
      a: "Yes, at the level of the idea. RLHF is the classic recipe: people rank several answers, a reward model learns to predict their rankings, and then reinforcement learning tunes the language model to get high rewards while staying close to where it started. InstructGPT is the well-known example.\n\nDPO, direct preference optimization, removes two moving parts. It skips the separate reward model and the reinforcement learning loop, and tunes the model directly on pairs of a preferred and a rejected answer, which is simpler to run.\n\nGRPO comes from the DeepSeekMath paper. It is a reinforcement learning method that drops the separate value model. Instead, it samples a group of answers to the same question and scores each one against the group's average reward. That saves memory, and the paper used it to improve math reasoning.\n\nIf I have not trained models this way myself, I would say so plainly. In product work I adapt models with prompts, retrieval and evals, and I would be honest about that boundary.",
      short: "Yes, at the level of the idea: RLHF trains a reward model on people's rankings, then tunes the model with reinforcement learning to score well. DPO skips the reward model and the reinforcement learning, tuning directly on pairs of preferred and rejected answers. GRPO, a reinforcement learning method from DeepSeekMath, drops the value model and scores each answer against its group's average reward. If I have not trained models this way, I say so.",
      points: ["**RLHF.** People rank answers, a reward model learns the rankings, then reinforcement learning tunes the model, as in InstructGPT.", "**DPO.** No separate reward model or reinforcement learning loop; it tunes on preferred and rejected answer pairs.", "**GRPO.** A reinforcement learning method from DeepSeekMath: no value model, and each answer is scored against its group's average reward.", "**Where it fits.** These are training methods; product work adapts models with prompts, retrieval and evals.", "**Be honest.** Say \"I know the idea, not the derivation\" if you have not trained models this way."],
      basis: "bridge",
      next: [
        { q: "Explain LoRA from first principles.", a: "A weight matrix W0 of size d by k is frozen. The change is learned as B times A, with B of size d by r and A of size r by k, and r small. You train about r(d + k) numbers instead of d times k [[lora]]." },
        { q: "Why does quantization make inference cheaper?", a: "Fewer bits per weight means less memory, so the model fits on fewer or smaller GPUs: about 8 GB instead of 16 GB for an 8-billion-parameter model at 8 bits [[hf_quant]]. The cost is some loss of accuracy, which you measure on your own test set." }
      ],
      s: "instructgpt dpo grpo lora rope specdec capone amazon"
    }
  ]);
})();
