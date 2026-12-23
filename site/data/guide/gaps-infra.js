// Study guide sections for infrastructure and operations topics that the interview cards of 2026-12-23 found missing from the site
// (the "Missing from the site" lists in career-data/interview-prep/ and the three indexes there). Written 2026-12-23; sources, tags and
// what was left out are in research/49-gaps-infra-2026-12-23.md. Every section is data blocks with the same parts in the same order,
// named by each block's part: short, points, who, followups, trap (one block per trap), then deep (what it is, why the job needs it,
// how it works, a worked example, common mistakes, then more parts with their own tier). Sources are the sources list.
// Tags follow the owner's rule of 2026-12-23: More important when a round of an open application tests it or, with thin evidence,
// when an open posting names it; Less important otherwise; Can skip only with evidence. imp and the "who" block give the tag per role.
window.GUIDE = (window.GUIDE || []).concat([
  {
   "id": "ginf-frontend",
   "title": "Frontend basics for an AI engineer: a streamed answer, Angular, React and Node.js",
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "topics": [
    "web",
    "webbase",
    "llm"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#frontend",
   "sub": "How a single-page app sends a question to your backend and shows the AI answer as it streams, the Angular 22 pieces next to React, and the Node.js tools around them, for AI engineer, FDE and software interviews whose postings name React, Angular or Node.js.",
   "when": "About 16 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**You need a small web page in front of your AI feature. How do you build it, and how does the answer get from the model to the screen?** I keep the model key on a small backend and give the page one endpoint, such as `POST /api/ask`. The page sends the question with `fetch`, reads the reply body as a stream, and adds each piece of text as it arrives. It shows a loading state, an error state and a Stop button that aborts the request. In Angular I keep that state in signals inside a component and put the API call in an injected service; in React I use `useState`."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "A single-page app (SPA) is one HTML page whose JavaScript draws each screen and calls a JSON API with `fetch`. Serve the page and the API from one origin, or proxy `/api` in development, and CORS never comes up.",
      "Use `fetch` and read `res.body` as a stream when you must POST a JSON body or send an auth header. `EventSource` opens only a GET to a URL, and its only option is `withCredentials`, but it parses events and reconnects by itself.",
      "A network chunk is not a message. Keep a text buffer and cut out each server-sent event at the blank line that ends it, or an event split across two chunks breaks `JSON.parse`.",
      "Angular 22 is a full framework: standalone components, signals for state, services with dependency injection, a router, HttpClient and the `ng` CLI. React 19.3 is a UI library; routing and data loading come from a framework such as Next.js or React Router.",
      "Node.js: `npm run dev` runs a script from `package.json`, `\"type\": \"module\"` makes `.js` files ES modules, and `node --env-file=.env` loads settings into `process.env` on the server, where the model key belongs."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Data and AI: More important, Navy Federal asks for front-end work with React or Angular and Node.js; Lumen builds prototypes across frontend, backend and API; Optum and EverHealth name React (postings). Solutions engineer: More important, Chooch FDE posting: the frontend is React, Vite and TypeScript on generated TypeScript API types. Cloud support: Less important, Canvas Medical asks support to read React and TypeScript code with AI help; building a UI goes deeper than that."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Why not call the model API straight from the browser?** Anything the browser downloads can be read, so the key would leak. The backend keeps the key in an environment variable, limits the input size, and stops the model when the user leaves.",
      "**When is `EventSource` the better choice?** For a GET feed with no body and no custom headers, such as live job status. It parses events and reconnects on its own, and a `retry:` line in the stream sets the delay.",
      "**How does the Stop button work?** Pass `controller.signal` from an `AbortController` to `fetch`. `controller.abort()` makes the pending read reject with a `DOMException` named `AbortError`, and the server sees the connection close.",
      "**What makes a zoneless Angular view update?** A change to a signal that the template reads, a template event handler running, and a few other notifications. Zoneless is the default since Angular 21, so keep UI state in signals.",
      "**`ng serve` on port 4200 gets CORS errors from the API on port 3000. Fix?** Add `src/proxy.conf.json` that sends `/api/**` to `http://localhost:3000`, set it as `proxyConfig` on the serve target, and restart `ng serve`. The browser then sees one origin.",
      "**Does TypeScript check the JSON your API returns?** No. Types are removed when the code compiles, and a type assertion does no check at run time. Validate data at the boundary, or generate types from the API contract and still handle errors."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll parse each value from `reader.read()` as JSON.** Chunks follow the network, not your messages. Buffer the text, split on the blank line that ends an event, and parse only complete events."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll show the answer with `innerHTML` so its formatting comes through.** Model output is untrusted text, and MDN calls `innerHTML` probably the most common path for cross-site scripting. Use `textContent`, or a sanitizer if you must render markup."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**`EventSource` can POST the question.** Its constructor takes a URL and one option, `withCredentials`. For a POST with a body, use `fetch` and read the stream."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Calling `http.get(...)` in Angular sends the request.** HttpClient returns a cold Observable: no request goes out until something subscribes."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "A frontend is the code that runs in the user's browser. Most AI prototypes use a single-page app (SPA): one HTML page whose JavaScript draws each screen and talks to a backend in JSON. For an AI feature the backend does the one thing the page cannot do safely: hold the model key and call the model. The page sends the question and reads the answer as a stream, so words appear as the model writes them. Angular and React are the two frameworks the open postings name; Node.js runs the backend and the build tools."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Navy Federal's Associate AI Engineer posting asks for front-end and back-end work with React, Angular and Node.js, Django or Flask; its panel mixes technical and behavioral questions (card). Lumen's Software Engineer II, AI Native builds prototypes across frontend, backend and API, and its card expects a small build (inferred). Optum names React, Angular and Node.js, EverHealth small React UIs, and Chooch React, Vite and TypeScript. Canvas Medical has support read React and TypeScript code."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "The browser loads one HTML page and its script. The form's submit handler calls `event.preventDefault()`, so the page does not reload.",
      "The handler calls `fetch('/api/ask', { method: 'POST', ... })` with a JSON body and an `AbortController` signal, and shows a loading state.",
      "The backend checks the input, reads the model key from `process.env`, and calls the model's streaming API.",
      "It answers with `Content-Type: text/event-stream` and writes each piece as a server-sent event: a `data:` line, then a blank line. A named `event: done` marks the end.",
      "The page checks `res.ok` first. An error status comes with a JSON error, not a stream, so the page shows the message and stops.",
      "It reads `res.body` through a `TextDecoderStream`, buffers the text, cuts out each complete event at the blank line, and appends it with `textContent`.",
      "Stop calls `controller.abort()`: the read rejects with `AbortError`, the page shows Stopped, and the backend sees the connection close and stops calling the model."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, the smallest UI for an AI feature, tested on 2026-12-23",
     "tier": "more",
     "p": "Three files and no packages: `server.js` (the built-in `node:http`), `sse.js` (the stream reader) and `index.html`, served from one origin, so no CORS setup is needed. A fake model yields one word every 100 ms; a real one would use the key from `process.env`. A test script on Node.js 20.20.2 called the server the way the page does: a question streamed 16 events and then `done`; a blank question got `400` with a JSON error; aborting after 3 events raised `AbortError`, and the server logged `client left early`; an event split across two chunks still parsed. The page was not opened in a browser."
    },
    {
     "part": "deep",
     "code": "// ===== server.js =====\n// server.js: a tiny backend for an AI feature. Node.js built-ins only.\n// package.json has \"type\": \"module\", so this file is an ES module.\nimport { createServer } from \"node:http\";\nimport { readFile } from \"node:fs/promises\";\n\nconst PORT = Number(process.env.PORT ?? 3000);\n// A real app reads its model key here, on the server: process.env.MODEL_API_KEY.\n// The key never goes to the browser.\nconst FILES = { \"/\": [\"index.html\", \"text/html\"], \"/sse.js\": [\"sse.js\", \"text/javascript\"] };\n\nasync function* fakeModel(question) { // stands in for a provider's streaming API\n  for (const word of `You asked \"${question}\" and here is the answer, one word at a time.`.split(\" \")) {\n    await new Promise((resolve) => setTimeout(resolve, 100));\n    yield word + \" \";\n  }\n}\n\nasync function readJson(req) {\n  let body = \"\";\n  for await (const chunk of req) {\n    body += chunk;\n    if (body.length > 10_000) throw new Error(\"body too big\");\n  }\n  return JSON.parse(body);\n}\n\ncreateServer(async (req, res) => {\n  const file = FILES[req.url];\n  if (req.method === \"GET\" && file) {\n    res.writeHead(200, { \"Content-Type\": `${file[1]}; charset=utf-8` });\n    return res.end(await readFile(new URL(file[0], import.meta.url)));\n  }\n  if (req.method !== \"POST\" || req.url !== \"/api/ask\") return res.writeHead(404).end();\n  const question = await readJson(req).then((b) => String(b.question ?? \"\").trim(), () => \"\");\n  if (!question || question.length > 2000) {\n    res.writeHead(400, { \"Content-Type\": \"application/json\" });\n    return res.end(JSON.stringify({ error: \"Send a question of 1 to 2000 characters.\" }));\n  }\n  res.writeHead(200, { \"Content-Type\": \"text/event-stream\", \"Cache-Control\": \"no-cache\" });\n  let gone = false;\n  res.on(\"close\", () => { gone = true; }); // the page stopped reading\n  for await (const text of fakeModel(question)) {\n    if (gone) break; // stop paying for tokens nobody will read\n    res.write(`data: ${JSON.stringify({ text })}\\n\\n`);\n  }\n  if (!gone) res.end(\"event: done\\ndata: {}\\n\\n\");\n  console.error(gone ? \"client left early\" : \"answer sent\");\n}).listen(PORT, () => console.error(`listening on http://localhost:${PORT}`));\n\n// ===== sse.js =====\n// sse.js: turn a fetch() response body into events, one at a time.\n// Handles only what our own server sends: \"event:\" and one \"data:\" line per event.\nexport async function* readEvents(body) {\n  const reader = body.pipeThrough(new TextDecoderStream()).getReader();\n  let buffer = \"\";\n  while (true) {\n    const { done, value } = await reader.read();\n    if (done) return;\n    buffer += value; // a chunk can hold half an event, or several\n    let end;\n    while ((end = buffer.indexOf(\"\\n\\n\")) !== -1) { // a blank line ends an event\n      const block = buffer.slice(0, end);\n      buffer = buffer.slice(end + 2);\n      const event = { type: \"message\", data: \"\" };\n      for (const line of block.split(\"\\n\")) {\n        if (line.startsWith(\"event:\")) event.type = line.slice(6).trim();\n        if (line.startsWith(\"data:\")) event.data += line.slice(5).trim();\n      }\n      yield event;\n    }\n  }\n}\n\n<!-- ===== index.html ===== -->\n<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<title>Ask the assistant</title>\n<form id=\"ask\">\n  <textarea name=\"question\" required maxlength=\"2000\"></textarea>\n  <button id=\"send\">Ask</button>\n  <button type=\"button\" id=\"stop\" disabled>Stop</button>\n</form>\n<p id=\"status\" role=\"status\"></p>\n<div id=\"answer\"></div>\n<script type=\"module\">\n  import { readEvents } from \"./sse.js\";\n  const [form, send, stop, status, answer] =\n    [\"#ask\", \"#send\", \"#stop\", \"#status\", \"#answer\"].map((s) => document.querySelector(s));\n  let controller;\n  const setBusy = (busy, text) => { send.disabled = busy; stop.disabled = !busy; status.textContent = text; };\n  stop.addEventListener(\"click\", () => controller?.abort());\n\n  form.addEventListener(\"submit\", async (event) => {\n    event.preventDefault(); // stay on the page: no full reload\n    controller = new AbortController();\n    answer.textContent = \"\";\n    setBusy(true, \"Thinking...\");\n    try {\n      const res = await fetch(\"/api/ask\", {\n        method: \"POST\",\n        headers: { \"Content-Type\": \"application/json\" },\n        body: JSON.stringify({ question: new FormData(form).get(\"question\") }),\n        signal: controller.signal,\n      });\n      if (!res.ok) {\n        const body = await res.json().catch(() => ({}));\n        throw new Error(body.error ?? `HTTP ${res.status}`);\n      }\n      for await (const ev of readEvents(res.body)) {\n        if (ev.type === \"done\") break;\n        answer.textContent += JSON.parse(ev.data).text; // textContent, never innerHTML\n      }\n      setBusy(false, \"\");\n    } catch (err) {\n      setBusy(false, err.name === \"AbortError\" ? \"Stopped.\" : `Could not answer: ${err.message}`);\n    }\n  });\n</script>\n</html>"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Putting the model key in frontend code. Anything the browser downloads can be read.",
      "Parsing each network chunk as a whole message: it works on localhost and fails behind a proxy.",
      "No error or empty state: a `400` or `500` leaves a spinner that never stops.",
      "Ignoring Stop on the server, so the model keeps generating, and billing, after the user leaves.",
      "Opening an `EventSource` in every tab over HTTP/1.1: browsers allow only 6 open per browser and domain, so the seventh tab hangs.",
      "In a zoneless Angular app, changing a plain field after an `await` and expecting the view to follow. Use a signal."
     ]
    },
    {
     "part": "deep",
     "h": "Angular 22 building blocks",
     "tier": "more",
     "table": {
      "head": [
       "Piece",
       "What it is and how it looks"
      ],
      "rows": [
       [
        "Standalone component",
        "A class with `@Component`: a `selector`, a `template` (or `templateUrl`) and styles. Standalone is the default since v19: a component lists the others it uses in `imports`."
       ],
       [
        "Template and binding",
        "HTML plus `{{ value }}` to show data, `[disabled]=\"busy()\"` to set a property, `(click)=\"send()\"` to handle an event, and `@if` and `@for` for control flow. `@for` takes a `track` expression that names a unique property of each item."
       ],
       [
        "Signal",
        "A value that tells Angular when it changes: `count = signal(0)`, read with `count()`, change with `set` or `update`; `computed()` derives a read-only one. Zoneless is the default since v21, and a changed signal that a template reads triggers an update."
       ],
       [
        "Service and dependency injection",
        "A class for shared logic such as API calls. Angular creates it and hands it to whoever asks with `inject(AskService)`. The v22 docs show `@Service()`, a shorthand for `@Injectable({ providedIn: 'root' })`, which older code uses."
       ],
       [
        "Router",
        "A `Routes` array maps paths to components, such as `{path: 'admin', component: AdminPage}`, given to `provideRouter(routes)` in the app config. `user/:id` captures a parameter; a final `**` route catches the rest."
       ],
       [
        "HttpClient",
        "Angular's HTTP service, injectable by default since v21 and built on `fetch` by default. It returns Observables of the response body, and no request goes out until you subscribe."
       ],
       [
        "Forms",
        "Reactive forms for central forms, template-driven forms for simple ones, and the newer Signal Forms (`form()` from `@angular/forms/signals`, bound with `[formField]`), marked New in the v22 docs."
       ],
       [
        "CLI",
        "`ng new my-app`, `ng serve --open` (at http://localhost:4200/), `ng generate service ask`, and `ng build`, which writes to `dist/` under the project name."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "The same page in Angular: a service and a component (written from the v22 docs, not compiled here)",
     "tier": "more",
     "code": "// ask.service.ts: the API call lives in a service.\nimport { Service } from '@angular/core';\nimport { readEvents } from './sse'; // the same reader as sse.js\n\n@Service() // v22 shorthand for @Injectable({ providedIn: 'root' })\nexport class AskService {\n  async *ask(question: string, signal: AbortSignal) {\n    const res = await fetch('/api/ask', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ question }),\n      signal,\n    });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    yield* readEvents(res.body!);\n  }\n}\n\n// ask.ts: a standalone component; its state lives in signals.\nimport { Component, inject, signal } from '@angular/core';\nimport { AskService } from './ask.service';\n\n@Component({\n  selector: 'app-ask',\n  template: `\n    <textarea #q maxlength=\"2000\"></textarea>\n    <button (click)=\"send(q.value)\" [disabled]=\"busy()\">Ask</button>\n    <button (click)=\"stop()\" [disabled]=\"!busy()\">Stop</button>\n    @if (error()) { <p role=\"alert\">{{ error() }}</p> }\n    <p>{{ answer() }}</p>\n  `,\n})\nexport class Ask {\n  private api = inject(AskService);\n  answer = signal('');\n  error = signal('');\n  busy = signal(false);\n  private controller?: AbortController;\n\n  async send(question: string) {\n    this.controller = new AbortController();\n    this.answer.set('');\n    this.error.set('');\n    this.busy.set(true);\n    try {\n      for await (const ev of this.api.ask(question, this.controller.signal)) {\n        if (ev.type === 'done') break;\n        this.answer.update((a) => a + JSON.parse(ev.data).text);\n      }\n    } catch (e) {\n      if ((e as Error).name !== 'AbortError') this.error.set((e as Error).message);\n    } finally {\n      this.busy.set(false);\n    }\n  }\n\n  stop() {\n    this.controller?.abort();\n  }\n}"
    },
    {
     "part": "deep",
     "h": "React 19.3 for contrast",
     "tier": "less",
     "p": "React 19.3 (released 2026-09-09) is the latest version as of December 2026. The subject Languages in the posting that you do not use yet covers components, props and state, so here is only what differs from Angular. React has no router, HTTP client or dependency injection of its own; react.dev recommends starting with a framework (Next.js App Router, React Router v7 with Vite, or Expo for native apps), or from scratch with a build tool such as Vite. In the page above, state moves to `useState`; the `fetch` and stream loop stay. For forms, pass a function to the form's `action` prop: React calls it with a `FormData` of the named inputs and resets uncontrolled fields when it succeeds, and `useFormStatus` gives a button inside the form a `pending` flag. A React version of the component is in the draft folder (not compiled)."
    },
    {
     "part": "deep",
     "h": "EventSource or fetch with a stream",
     "tier": "more",
     "table": {
      "head": [
       "Question",
       "EventSource",
       "fetch and res.body"
      ],
      "rows": [
       [
        "Method and body",
        "GET to a URL only, no body",
        "Any method and body, such as a JSON question"
       ],
       [
        "Headers",
        "None you can set; the only option is `withCredentials`",
        "Any, such as `Authorization`"
       ],
       [
        "Parsing",
        "Built in: `onmessage` and named events",
        "Yours: decode, buffer, split on blank lines"
       ],
       [
        "Reconnects",
        "Automatic; a `retry:` line sets the delay in ms",
        "Yours to write, if you need it"
       ],
       [
        "Stopping",
        "`close()`",
        "`AbortController`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Node.js beyond the event loop",
     "tier": "more",
     "ul": [
      "Versions: nodejs.org lists 26 (the newest), 24 and 22 as LTS in December 2026. From Node.js 27 on, every major version becomes LTS after six months as Current. Run an LTS line in production.",
      "Scripts: `npm run dev` runs the `dev` entry of `scripts` in `package.json`; `npm start` and `npm test` run theirs. `pre` and `post` scripts run around the script with the matching name, and npm puts `node_modules/.bin` on the PATH, so project tools such as `ng` run by name. `node --run dev` is faster but skips `pre` and `post` scripts on purpose.",
      "ES modules: `\"type\": \"module\"` in `package.json` makes `.js` files ES modules (`import`, `export`, top-level `await`); `.mjs` files are always ES modules and `.cjs` files always CommonJS (the older `require` format). Without a type field, Node.js tries CommonJS first and retries as ESM when it finds `import`, which costs time, so set the field.",
      "Settings: `node --env-file=.env server.js` loads the file into `process.env`, and the flag is no longer experimental since 24.10 and 22.21. A variable already set in the environment wins over the file, a missing file is an error, and `--env-file-if-exists` skips a missing file. Keep `.env` out of git.",
      "`node --watch server.js` restarts when the entry file or anything it imports changes; watch mode is stable since 22.0 and 20.13.",
      "A small backend: the built-in `node:http`, as in the example, or Express 5, which adds routing and middleware: `app.get('/', (req, res) => { res.send('Hello World!'); })`, then `app.listen(3000)`."
     ]
    },
    {
     "part": "deep",
     "h": "Commands",
     "tier": "less",
     "code": "npm install -g @angular/cli\nng new my-app && cd my-app\nng serve --open        # http://localhost:4200/\nng build               # output under dist/ and the project name\n\n# src/proxy.conf.json: during ng serve, send /api to the Node.js backend\n{ \"/api/**\": { \"target\": \"http://localhost:3000\", \"secure\": false } }\n# then set \"proxyConfig\": \"src/proxy.conf.json\" on the serve target in angular.json"
    }
   ],
   "sources": [
    {
     "title": "Angular versioning and releases",
     "url": "https://angular.dev/reference/releases",
     "why": "Angular 22 released 2026-06-03 and supported to 2028-06; 12-month majors from v22. Read 2026-12-23."
    },
    {
     "title": "Angular: Anatomy of components",
     "url": "https://angular.dev/guide/components",
     "why": "Standalone by default since 19.0.0, imports, selector and template. Read 2026-12-23."
    },
    {
     "title": "Angular: Signals",
     "url": "https://angular.dev/guide/signals",
     "why": "signal, set, update, computed and effect. Read 2026-12-23."
    },
    {
     "title": "Angular without ZoneJS (Zoneless)",
     "url": "https://angular.dev/guide/zoneless",
     "why": "Zoneless is the default in v21 and later; what triggers change detection. Read 2026-12-23."
    },
    {
     "title": "Angular: Creating and using services",
     "url": "https://angular.dev/guide/di/creating-and-using-services",
     "why": "@Service() as shorthand for @Injectable providedIn root, inject(), ng generate service. Read 2026-12-23."
    },
    {
     "title": "Angular: Making HTTP requests",
     "url": "https://angular.dev/guide/http/making-requests",
     "why": "HttpClient returns cold Observables; available by default since v21 and fetch by default (setup page). Read 2026-12-23."
    },
    {
     "title": "Angular: Serving Angular apps for development",
     "url": "https://angular.dev/tools/cli/serve",
     "why": "Proxy file for /api/** and the proxyConfig option; restart after changes. Read 2026-12-23."
    },
    {
     "title": "React: the form component",
     "url": "https://react.dev/reference/react-dom/components/form",
     "why": "Function passed to action gets FormData, resets uncontrolled fields; useFormStatus pending. Versions page: 19.3.0 on 2026-09-09. Read 2026-12-23."
    },
    {
     "title": "MDN: Using server-sent events",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events",
     "why": "Event stream format, text/event-stream, reconnects, the limit of 6 connections over HTTP/1.1. EventSource constructor page: only withCredentials. Read 2026-12-23."
    },
    {
     "title": "MDN: AbortSignal",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal",
     "why": "Aborted fetch rejects with an AbortError DOMException; TimeoutError for AbortSignal.timeout. Read 2026-12-23."
    },
    {
     "title": "Node.js v26 command-line options",
     "url": "https://nodejs.org/api/cli.html",
     "why": "--env-file, --env-file-if-exists, --watch and --run, with their history. Packages page: the type field. Read 2026-12-23."
    },
    {
     "title": "npm Docs: scripts (npm 12)",
     "url": "https://docs.npmjs.com/cli/v12/using-npm/scripts",
     "why": "npm run, pre and post scripts, node_modules/.bin on the PATH. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-otel",
   "title": "OpenTelemetry by hand, sampling, and observability tools by name",
   "roles": [
    "solutions",
    "devops",
    "support",
    "data-ai"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "less",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#otel",
   "sub": "Adding spans to Python code, keeping the traces that matter with head and tail sampling, and the parts of Datadog, Honeycomb and Dynatrace an interviewer names, for FDE, SRE and support rounds.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**How would you add tracing to a Python service, and how would you keep the traces that matter without paying to store all of them?** I set up the OpenTelemetry SDK once at startup: a TracerProvider with a `service.name`, a batch span processor and an OTLP exporter. Library instrumentation makes the HTTP and database spans, and I add spans around the business steps, with prefixed attributes and failures recorded. For cost, I keep every trace at the head and sample at the tail, in a Collector or in Refinery: every error and slow trace, a share of the rest, and the sample rate recorded so counts stay right."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "A span is one timed step with a name, a kind, attributes, events and a status. All spans of a request share a trace ID; the `traceparent` header carries it and the parent span's ID to the next service.",
      "Zero-code instrumentation (`opentelemetry-instrument`) patches common libraries and shows the edges of the app. Manual spans add what only your code knows, such as the order ID or the step that failed. You can use both at once.",
      "Use the stable HTTP names (`http.request.method`, `http.response.status_code`, `http.route`) and prefix your own attributes with your company or app. As of December 2026, Python instrumentations send the old names unless `OTEL_SEMCONV_STABILITY_OPT_IN` is set.",
      "Head sampling decides when a trace starts, before anyone knows it will fail. Tail sampling waits for the whole trace, so it can keep every error and slow trace, but all spans of a trace must reach the same node.",
      "If you keep 1 in N, the backend must know N. Honeycomb weighs each event by its `SampleRate`; Refinery's dynamic samplers set it, and with head sampling in the SDK you set it as a resource attribute."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Honeycomb FDE: the posting asks for hands-on observability work, a working grasp of tracing, SLOs and sampling, and instrumenting real apps; its bonus list names OpenTelemetry, Honeycomb and Refinery. DevOps: Less important, No open devops posting names OpenTelemetry or sampling. The Datadog part is More important: TherapyNotes uses Datadog for monitoring and observability. Cloud support: Less important, No open support posting names tracing. The Datadog part is More important: Nash asks you to watch Datadog dashboards, alerts and logs. Data and AI: Less important, Appian (software engineer) asks for observability work (metrics, logs, alerts, SLOs) with Prometheus and Grafana, not OpenTelemetry."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Traces stop at service B, which starts its own. Why?** The call carried no `traceparent` header, so B had no parent to join. Use an instrumented HTTP client, or inject the context into the headers yourself.",
      "**What does the Python SDK sample by default?** Everything: `parentbased_always_on` samples every new trace, and children follow their parent, which is what a tail sampler needs.",
      "**When is a span an error?** When its operation failed. A 5xx makes a server span an error; a 4xx leaves the server span unset but should make the client's span an error.",
      "**Why is tail sampling harder to run?** The Collector holds each trace in memory until it decides (`decision_wait`, 30 seconds by default), and all spans of a trace must reach one instance, so big setups put the load balancing exporter in front.",
      "**What does a dynamic sampler do?** It keys on fields such as route and status code, samples busy keys hard and rare keys lightly, and starts new keys at rate 1, so rare failures are kept.",
      "**How do you find the checkout service's 500s in Datadog logs?** `service:checkout status:error @http.status_code:500`. Reserved attributes such as `service` take no `@`, others do, and a range like `[500 TO 599]` needs a facet."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll keep 10 percent in the SDK; the tail sampler will still keep every error.** The tail sees only what the head kept, so about 90 percent of the errors are gone first. A head sampler in front only protects the pipeline from volume."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll call my attribute `http.order_id`, next to the HTTP fields.** A future standard name inside `http.` could clash with it. Use a reverse domain, such as `com.example.order_id`, or your app's name, such as `checkout.order_id`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A 404 means my API failed, so its server span is an error.** The conventions leave a server span unset on 4xx; the client's span is the error. Marking 404s as errors burns your SLO for the callers' mistakes."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Sampling ruins dashboards, because counts come out low.** Not if the backend knows the rate: with `SampleRate` on each event, Honeycomb scales COUNT, SUM, averages and percentiles back up. Only COUNT_DISTINCT is not corrected."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Zero-code instrumentation is enough; manual spans are for apps you can't patch.** The reverse: zero-code is the quick start, and the choice when you can't change the code. Manual spans add business steps and IDs; OpenTelemetry calls them an essential complement."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "OpenTelemetry (OTel) is the open standard for producing traces, metrics and logs. In Python you install the API, the SDK and an exporter, set up one TracerProvider at startup, and create spans with a tracer. The SDK batches finished spans, and the exporter sends them over OTLP (the OpenTelemetry protocol) to a Collector or straight to a backend such as Honeycomb, Datadog or Dynatrace. Sampling decides which traces you keep: head sampling in the SDK when a trace starts, or tail sampling after it ends, in a Collector or in Honeycomb's Refinery. \"Monitoring, targets and alerts\" already explains what a trace is and why tail sampling keeps errors; this is the hands-on layer under it, plus the three tools by name."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "The Honeycomb Forward Deployed Engineer posting asks for hands-on experience with observability tooling, a working understanding of distributed tracing, SLOs and sampling, and experience instrumenting real applications in a language such as Python; its bonus list names OpenTelemetry, Honeycomb and Refinery. Its exercise is a timed coding task or a pull request review with a debrief by two engineers, and the card expects missing spans and attributes to come up there. Nash (support) asks you to watch Datadog dashboards, alerts and logs, and TherapyNotes (devops) uses Datadog for monitoring. Dynatrace appears only in a Navy Federal posting that has closed, so its part is Less important."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Install `opentelemetry-api`, `opentelemetry-sdk` and an exporter such as `opentelemetry-exporter-otlp-proto-http`. As of December 2026 the SDK is at 1.46.2 (December 17, 2026) and needs Python 3.10 or newer.",
      "At startup, create a Resource with `service.name`, a TracerProvider that uses it, and a BatchSpanProcessor wrapping the exporter, then register it with `trace.set_tracer_provider`, once per process.",
      "Get a tracer with `trace.get_tracer(__name__)` and wrap each business step in `with tracer.start_as_current_span(\"name\") as span:`. The new span becomes the current one, so spans started inside it, by you or by instrumented libraries, become its children.",
      "Describe the work: `set_attribute` for facts you will filter or group by, `add_event` for a moment inside the span, and the status when it fails. An exception that escapes the `with` block is recorded and sets the status to Error by default.",
      "Choose the kind: SERVER for a request you receive, CLIENT for a call you make, INTERNAL (the default) for a local step, PRODUCER and CONSUMER for queued work.",
      "Let instrumentation libraries cover the framework and its clients; they also pass the context between services. Where a call is not instrumented, inject the context into the outgoing headers and extract it on the other side.",
      "Pick the head sampler. The default `parentbased_always_on` keeps every trace. `TraceIdRatioBased` keeps a share chosen from the trace ID; wrapped in `ParentBased`, children follow the root's decision, so a trace is never half kept.",
      "For tail sampling, send everything to a Collector with the `tail_sampling` processor, or to Refinery, and write policies: keep errors, keep slow traces, keep a share of the rest. Give it memory for the traces it holds, and route all spans of a trace to one instance.",
      "Check the result: one trace across every service, attributes you can group by, and counts that match real traffic."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, instrument a card charge, then keep every failure",
     "tier": "more",
     "p": "A Python checkout service calls a payment provider. Support says some charges fail, but nobody can tell which orders. You add a span named `charge_card` with the order ID, the amount and the provider as attributes. An exception now marks the span as an error and records it, and a declined charge, which raises no exception, sets the status by hand. The service exports to a local Collector on port 4318, which forwards every span to Refinery, and the SDK keeps its default sampler, so every trace arrives. Refinery's rules keep every trace with a 5xx status, every trace slower than 2 seconds, and sample the rest dynamically by route and status, aiming at 1 in 20. A query for error spans grouped by `checkout.payment_provider` then shows that the failures come from one provider, each with its order ID, while ordinary traffic costs about a twentieth of what it did."
    },
    {
     "part": "deep",
     "code": "# checkout/telemetry.py: run once at startup\nfrom opentelemetry import trace\nfrom opentelemetry.sdk.resources import SERVICE_NAME, Resource\nfrom opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.export import BatchSpanProcessor\nfrom opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter\nfrom opentelemetry.trace import Status, StatusCode\n\nresource = Resource.create(attributes={SERVICE_NAME: \"checkout\"})\ntracer_provider = TracerProvider(resource=resource)\ntracer_provider.add_span_processor(\n    BatchSpanProcessor(OTLPSpanExporter(endpoint=\"http://localhost:4318/v1/traces\"))\n)\ntrace.set_tracer_provider(tracer_provider)\ntracer = trace.get_tracer(__name__)\n\n# checkout/charge.py\ndef charge_card(order):\n    with tracer.start_as_current_span(\"charge_card\") as span:\n        span.set_attribute(\"checkout.order_id\", order.id)\n        span.set_attribute(\"checkout.amount_cents\", order.amount_cents)\n        span.set_attribute(\"checkout.payment_provider\", order.provider)\n        result = payments.charge(order)  # an exception here is recorded, status Error\n        if not result.approved:          # a decline is no exception: say so yourself\n            span.set_attribute(\"checkout.decline_code\", result.decline_code)\n            span.set_status(Status(StatusCode.ERROR))\n        else:\n            span.add_event(\"charge approved\", {\"checkout.charge_id\": result.id})\n        return result\n\n# refinery rules.yaml: the Collector on port 4318 forwards every span to Refinery\nRulesVersion: 2\nSamplers:\n  __default__:\n    RulesBasedSampler:\n      Rules:\n        - Name: keep server errors\n          Conditions:\n            - Fields:\n                - http.response.status_code\n                - http.status_code\n              Operator: '>='\n              Value: 500\n              Datatype: int\n          SampleRate: 1\n        - Name: keep slow traces\n          Conditions:\n            - Field: duration_ms\n              Operator: '>='\n              Value: 2000\n              Datatype: float\n          SampleRate: 1\n        - Name: everything else\n          Sampler:\n            EMADynamicSampler:\n              GoalSampleRate: 20\n              AdjustmentInterval: 60s\n              FieldList:\n                - http.route\n                - http.response.status_code"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Catching an exception, calling `record_exception`, and raising it again inside `start_as_current_span`: the context manager already records an escaping exception, so the span shows it twice.",
      "Using the URL path as a span name or group-by field (`/orders/81723`): every ID makes a new value. The conventions say not to default to the path; use the route template in the name and in `http.route`.",
      "Leaving out `service.name`, so every service reports as `unknown_service` and traces from different services can't be told apart.",
      "Head sampling at 10 percent in front of a tail sampler, then wondering why rare errors are missing.",
      "Running several Collector instances with tail sampling behind a plain round-robin load balancer: each one sees part of a trace and decides alone.",
      "Putting a catch-all sampling rule above the keep-errors rule in Refinery: the first match wins, so errors get sampled too."
     ]
    },
    {
     "part": "deep",
     "h": "Which open posting names which tool",
     "tier": "more",
     "table": {
      "head": [
       "Tool",
       "Named by (open applications)",
       "Tag"
      ],
      "rows": [
       [
        "Honeycomb, Refinery, OpenTelemetry",
        "Honeycomb FDE: tracing, SLOs, sampling, instrumentation",
        "More important (solutions)"
       ],
       [
        "Datadog",
        "Nash (support): dashboards, alerts, logs; TherapyNotes (devops); Spreedly uses it with Sentry (card)",
        "More important (support, devops)"
       ],
       [
        "Grafana, Prometheus",
        "Alarm.com, Vultr FDE, Appian, Databento",
        "Covered in Monitoring, targets and alerts"
       ],
       [
        "Dynatrace",
        "Only Navy Federal Platform Engineer, which has closed",
        "Less important"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Zero-code first: let the libraries make the edge spans",
     "tier": "more",
     "code": "pip install opentelemetry-distro opentelemetry-exporter-otlp\nopentelemetry-bootstrap -a install      # finds your libraries, installs their instrumentation\nOTEL_SERVICE_NAME=checkout \\\nOTEL_TRACES_EXPORTER=console,otlp \\\nOTEL_METRICS_EXPORTER=console \\\nOTEL_EXPORTER_OTLP_TRACES_ENDPOINT=0.0.0.0:4317 \\\nopentelemetry-instrument python myapp.py"
    },
    {
     "part": "deep",
     "h": "Context propagation by hand",
     "tier": "more",
     "code": "from opentelemetry import trace\nfrom opentelemetry.trace.propagation.tracecontext import TraceContextTextMapPropagator\n\n# Service A, before calling B with a client that has no instrumentation\nheaders = {}\nTraceContextTextMapPropagator().inject(headers)   # adds traceparent for the current span\n# send headers with the request\n\n# Service B, when the request arrives\ncarrier = {key.lower(): value for key, value in request_headers.items()}\nctx = TraceContextTextMapPropagator().extract(carrier=carrier)\nwith tracer.start_as_current_span(\"POST /charges\", context=ctx, kind=trace.SpanKind.SERVER):\n    ...\n\n# What travels between them (W3C Trace Context):\n# traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\n#              version, trace ID (32 hex), parent span ID (16 hex), flags (01 = sampled)"
    },
    {
     "part": "deep",
     "h": "Semantic conventions: the names to use",
     "tier": "more",
     "table": {
      "head": [
       "Old name",
       "Stable name",
       "Note"
      ],
      "rows": [
       [
        "`http.method`",
        "`http.request.method`",
        "Unknown methods become `_OTHER`"
       ],
       [
        "`http.status_code`",
        "`http.response.status_code`",
        "4xx: server span unset, client span Error; 5xx: Error"
       ],
       [
        "`http.url`",
        "`url.full`",
        "Client spans"
       ],
       [
        "`net.peer.name`",
        "`server.address`",
        "Client spans"
       ],
       [
        "(span name)",
        "`{method} {target}`",
        "Server target is `http.route`, such as `GET /orders/:id`; never the raw path"
       ],
       [
        "`OTEL_SEMCONV_STABILITY_OPT_IN`",
        "`http` or `http/dup`",
        "Python: `http` sends only the stable names, `http/dup` both; unset keeps the old ones"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Head sampling in the SDK",
     "tier": "more",
     "code": "# In code\nfrom opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.sampling import ParentBased, TraceIdRatioBased\ntracer_provider = TracerProvider(resource=resource, sampler=ParentBased(root=TraceIdRatioBased(0.1)))\n\n# Or with environment variables (the default is parentbased_always_on)\nOTEL_TRACES_SAMPLER=parentbased_traceidratio\nOTEL_TRACES_SAMPLER_ARG=0.1\nOTEL_RESOURCE_ATTRIBUTES=\"SampleRate=10\"   # Honeycomb: N for a ratio of 1/N, a positive integer"
    },
    {
     "part": "deep",
     "h": "Tail sampling in the Collector, for any backend",
     "tier": "more",
     "code": "# OpenTelemetry Collector (contrib), tail sampling processor, stability beta\nprocessors:\n  tail_sampling:\n    decision_wait: 10s     # wait for late spans before deciding (default 30s)\n    num_traces: 100        # traces held in memory (default 50000)\n    policies:\n      - name: keep-errors\n        type: status_code\n        status_code: {status_codes: [ERROR]}\n      - name: slow-traces\n        type: latency\n        latency: {threshold_ms: 5000}\n      - name: sample-10-percent\n        type: probabilistic\n        probabilistic: {sampling_percentage: 10}\n# A trace is kept when a policy votes to sample it and none votes to drop it.\n# Every span of a trace must reach the same Collector instance:\n# with several, put a layer with the load balancing exporter in front."
    },
    {
     "part": "deep",
     "h": "Refinery: what to say about Honeycomb's sampler",
     "tier": "more",
     "ul": [
      "It is a tail-based sampling proxy that decides per trace. Its samplers: deterministic, rules-based, dynamic and throughput-based. As of December 2026 the newest release is 3.5.1 (November 23, 2026).",
      "Rules are read in order and the first match wins; the last rule usually has no conditions. If no rule matches, the sample rate is 1, so the trace is kept.",
      "A rule can keep (`SampleRate: 1`), drop (`Drop: true`) or hand the trace to another sampler. `Scope: span` makes all conditions match on one span; the default, `trace`, looks across the trace.",
      "Dynamic samplers key on fields you list. Pick a few with few values (route, method, status code); Honeycomb warns against fields like `k8s.pod.id`. The EMA dynamic sampler suits most cases.",
      "The throughput sampler aims at a number of events a second per Refinery node; `UseClusterSize` makes it a total for the cluster."
     ]
    },
    {
     "part": "deep",
     "h": "Honeycomb's product: datasets, queries, BubbleUp, SLOs",
     "tier": "more",
     "ul": [
      "Structure: teams contain environments, and environments contain datasets. A dataset holds related events from one service or source, and is often named after `service.name`.",
      "Queries: SELECT (COUNT, SUM, AVG, P99, HEATMAP of a field), WHERE, GROUP BY, ORDER BY, LIMIT and HAVING. `root.` and `any.` prefixes filter on the root span or any span of the trace.",
      "BubbleUp: draw a box around outliers on a heatmap, such as the slowest requests. Each field gets a chart, with the selection in yellow and the rest (the baseline) in blue, so the field that sets them apart stands out.",
      "SLOs: the SLI is a calculated field that returns true (good), false (bad) or null (doesn't count) for each event. Burn alerts fire on Exhaustion Time (budget gone within N hours) or Budget Rate (a drop of X within a window).",
      "Triggers alert on a query result, checked over a duration at a frequency you set, to PagerDuty, Slack, Microsoft Teams, webhooks or email. Boards collect queries, SLOs and text for one goal."
     ]
    },
    {
     "part": "deep",
     "h": "Datadog: dashboards and log search",
     "tier": "more",
     "ul": [
      "More important for Nash and TherapyNotes. The Agent and log collection are in \"Monitoring, targets and alerts\".",
      "Search: `service:checkout status:error` uses reserved attributes (`host`, `source`, `status`, `service`, `trace_id`, `message`) without `@`. Other attributes take `@`: `@http.status_code:[500 TO 599]`, `@http.response_time:>100`. A space means AND, `OR` is written in capitals, and `-` excludes a term. `*:timeout` searches every attribute.",
      "Facets: tags and attributes you mark for filtering and grouping. Numeric comparisons and ranges need a facet. A new facet fills only for logs that arrive after you create it.",
      "Pipelines parse incoming logs with processors, such as the Grok parser and the status and date remappers. Integration pipelines can't be edited; clone them.",
      "Dashboards hold widgets (timeseries, query value, top list, table). Template variables such as `$service` filter or group the widgets, so one board serves every service.",
      "OpenTelemetry into Datadog: the Agent accepts OTLP, or a Collector uses the Datadog exporter. `service.name`, `deployment.environment.name` and `service.version` become the `service`, `env` and `version` tags."
     ]
    },
    {
     "part": "deep",
     "h": "Dynatrace: OneAgent, traces, problems and DQL",
     "tier": "less",
     "p": "Less important: only a closed posting named it. OneAgent is one agent per host; it finds the processes running there and instruments them without code changes. Dynatrace also takes OpenTelemetry spans and suggests using both. Smartscape holds what depends on what (hosts, processes, services), and Dynatrace groups events with the same root cause into one problem. As of December 2026 its AI is sold as Dynatrace Intelligence, launched January 28, 2026. Logs and spans live in its Grail store and are read with DQL, a pipe of commands that starts with `fetch`; the two queries below come from its docs."
    },
    {
     "part": "deep",
     "h": "Two DQL queries from Dynatrace's docs",
     "tier": "less",
     "code": "fetch logs\n| filter dt.entity.process_group==\"PROCESS_GROUP-802F3A32CECA0EA9\"\n| parse content, \"LD 'HTTP_STATUS ' INT:httpstatus\"\n| filter httpstatus >= 400\n| summarize count(), by:{httpstatus}\n\nfetch spans\n| filter request.is_root_span == true\n| filter request.is_failed == true\n| fields trace.id, span.id, start_time, response_time = duration, endpoint.name\n| limit 100"
    }
   ],
   "sources": [
    {
     "title": "OpenTelemetry: Python instrumentation",
     "url": "https://opentelemetry.io/docs/languages/python/instrumentation/",
     "why": "TracerProvider, spans, attributes, events, status, exceptions, and the OTEL_SEMCONV_STABILITY_OPT_IN values for Python. Read 2026-12-23."
    },
    {
     "title": "OpenTelemetry: Python exporters",
     "url": "https://opentelemetry.io/docs/languages/python/exporters/",
     "why": "OTLP exporter packages and imports, Resource with SERVICE_NAME. Read 2026-12-23."
    },
    {
     "title": "OpenTelemetry: Python context propagation",
     "url": "https://opentelemetry.io/docs/languages/python/propagation/",
     "why": "TraceContextTextMapPropagator inject and extract; instrumented frameworks propagate for you. Read 2026-12-23."
    },
    {
     "title": "opentelemetry.sdk.trace.sampling",
     "url": "https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html",
     "why": "TraceIdRatioBased, ParentBased with root, sampler environment values and the parentbased_always_on default. Read 2026-12-23."
    },
    {
     "title": "opentelemetry.trace package",
     "url": "https://opentelemetry-python.readthedocs.io/en/latest/api/trace.html",
     "why": "start_as_current_span defaults record_exception and set_status_on_exception, and the span kinds. Read 2026-12-23."
    },
    {
     "title": "Semantic conventions for HTTP spans",
     "url": "https://opentelemetry.io/docs/specs/semconv/http/http-spans/",
     "why": "Stable HTTP attributes, span names, and span status for 4xx and 5xx. Read 2026-12-23."
    },
    {
     "title": "Semantic conventions: attribute naming",
     "url": "https://opentelemetry.io/docs/specs/semconv/general/naming/",
     "why": "Prefixes for company and application attributes. Read 2026-12-23."
    },
    {
     "title": "W3C Trace Context (Recommendation, 23 November 2021)",
     "url": "https://www.w3.org/TR/trace-context/",
     "why": "The traceparent header fields and the sampled flag. Read 2026-12-23."
    },
    {
     "title": "Tail sampling processor README",
     "url": "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md",
     "why": "Policies, decision_wait and num_traces defaults, the same-instance rule, beta stability. Read 2026-12-23."
    },
    {
     "title": "Honeycomb: Refinery sampling methods",
     "url": "https://docs.honeycomb.io/manage-data-volume/sample/honeycomb-refinery/sampling-methods/",
     "why": "Dynamic, rules-based and throughput samplers, rule order, field choice. Read 2026-12-23."
    },
    {
     "title": "Honeycomb: sampled data in Honeycomb",
     "url": "https://docs.honeycomb.io/manage-data-volume/sample/sampled-data-in-honeycomb/",
     "why": "SampleRate weighting, which aggregates are corrected, Refinery sets it for dynamic samplers. Read 2026-12-23."
    },
    {
     "title": "Datadog: log search syntax",
     "url": "https://docs.datadoghq.com/logs/explorer/search_syntax/",
     "why": "Reserved attributes, @ attributes, operators, ranges and facets. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-proxy",
   "title": "Proxy and SDK debugging on web and mobile",
   "roles": [
    "support",
    "analyst",
    "solutions"
   ],
   "topics": [
    "web",
    "webbase",
    "websec"
   ],
   "imp": {
    "support": "more",
    "analyst": "more",
    "solutions": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#proxy",
   "sub": "Seeing and changing what a browser, a phone app or a payment form really sends: Charles with SSL proxying, Chrome DevTools beyond the Network panel, payment iframes and hosted fields, and gateway transcripts, for support and QA analyst rounds.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**An app or a page behaves differently on a customer's phone than on your laptop. How do you see what it really sends, and how do you test a fix without a new build?** I put a debugging proxy such as Charles between the device and the internet. The phone's Wi-Fi points at the proxy, I install and fully trust the proxy's root certificate, and I turn on SSL proxying only for the hosts I need. Then I compare the failing request with a working one and test my idea with a breakpoint, a Rewrite rule or Map Local before anyone changes code. In a browser, DevTools does the same with overrides and breakpoints."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "An HTTPS debugging proxy is a man in the middle: it makes a certificate for each site on the fly and signs it with its own root. The device must trust that root, or it warns and refuses.",
      "On an iPhone, installing the certificate is not enough: turn on full trust in Settings, General, About, Certificate Trust Settings. Android apps that target 7.0 or later trust only system certificates, so you need a debug build that trusts user ones.",
      "Certificate pinning makes an app accept only its own server's keys, so it refuses the proxy even on a device that trusts it. Ask for a test build without pinning, or leave that host out of SSL proxying.",
      "A hosted card field is an iframe from the payment provider's origin. The merchant's page and logs never see the card number; you debug it through the provider's events, the iframe's console and its network calls.",
      "A gateway transcript is the exchange between the payment platform and the gateway, scrubbed of card data. It tells a decline by the card's bank apart from a setup problem such as wrong credentials or a missing field."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, OpenX asks you to reproduce issues with browser tools and proxy tools such as Charles and to edit JavaScript and the DOM; Confiant and Spreedly name DevTools, SDK and API debugging. Analyst: More important, Testlio asks you to inspect traffic and API calls with Charles Proxy, Postman and browser dev tools; the card expects its hiring manager round to test it. Solutions engineer: Less important, No open solutions posting names proxies or hosted fields; they come up when a customer's checkout or SDK call fails."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Charles shows the phone talking to the ad host, but you can't read the bodies. What's missing?** The host isn't on the SSL Proxying list, so Charles just forwards its encrypted traffic. Add it, or a wildcard, and reload.",
      "**The iPhone trusts Charles, but one app still fails through it while Safari works. Why?** Probably certificate pinning in that app. Ask for a test build without pinning, or take that host off SSL proxying so the app works while you watch the rest.",
      "**How do you test what the app does when the network is slow or the server answers badly?** Throttle bandwidth and latency in Charles, serve a saved response with Map Local, or hold the real response at a breakpoint and edit it.",
      "**In Chrome, how do you run code inside an ad's iframe?** Pick that frame in the Console's JavaScript context drop-down, which starts at `top`, the main page. Then `document` means the frame's own page.",
      "**How do you find the script that hides an ad slot?** In Elements, right-click the node, choose Break on, then node removal or attribute modifications. DevTools pauses on the line that makes the change.",
      "**A card form works in test but shows no fields in production. Where do you look first?** The Console. A Content Security Policy whose `frame-src` doesn't allow the provider blocks its iframes; Spreedly asks you to allow `https://*.spreedly.com/`."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll turn on SSL proxying for every host with `*` and leave it on.** A wildcard works, but then you decrypt sign-ins and banking that have nothing to do with the bug, and pinned apps fail. List only the hosts you need."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The certificate is installed on the iPhone, so it's trusted.** Apple says a certificate installed with a profile isn't trusted for SSL until you turn on full trust in Certificate Trust Settings."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**To see the card number, I'll check the merchant's server logs.** With hosted fields the number goes from the provider's iframe straight to the provider, and the merchant gets a token. Keeping card data off the merchant's systems is the whole point."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The app ignores my proxy, so I'll reinstall the certificate.** If the device trusts the root and only one app fails, suspect pinning or, on Android, a release build that trusts only system certificates. A new certificate changes neither."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A declined charge means our integration is broken.** Declines are normal answers from the card's bank and differ by card. A setup fault fails every card the same way on that gateway; read the transcript before you escalate."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "A debugging proxy sits between a device and the internet and shows every request and response that pass through it. Charles is the one OpenX and Testlio name; Proxyman, Fiddler and mitmproxy do the same job. For HTTPS it acts as a man in the middle: it makes a certificate for each site and signs it with its own root certificate, which you install and trust on the device. Then you can read traffic, pause it and change it. In a browser, Chrome DevTools covers much of the same ground without a proxy. Payment pages add one layer: the card fields live in an iframe from the payment provider, so you debug through the provider's events, and on the server side through the gateway transcript."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "OpenX Support Engineer II asks you to reproduce issues with browser developer tools, proxy tools such as Charles and log analysis, and to read, debug and edit JavaScript, including DOM manipulation, across web, mobile, video and CTV. Testlio (Data Quality Analyst) asks you to inspect network traffic and API calls with Charles Proxy, Postman and browser dev tools, to confirm that events, parameters and payloads fire as specified; the card expects its hiring manager round to test exactly that. Confiant names DevTools and HAR analysis and, as a nice to have, in-app SDK ad debugging. Spreedly wants SDK and API troubleshooting in web environments, and a troubleshooting expert for its Checkout SDK."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Start Charles on the computer and note the computer's IP address and the Charles port, usually 8888. Put the phone on the same Wi-Fi network.",
      "On the iPhone, open Settings, Wi-Fi, tap the network, set HTTP Proxy to Manual, and enter the computer's IP as Server and the Charles port as Port, with Authentication off. Charles asks whether to allow the new device; allow it.",
      "In Safari on the phone, open `chls.pro/ssl` and install the certificate, then turn on full trust in Settings, General, About, Certificate Trust Settings. Each Charles installation makes its own root, so a certificate from another computer won't work.",
      "On Android, a user certificate helps only apps that trust user certificates. Apps that target Android 7.0 or later need a debug build whose network security config trusts `user` certificates under `debug-overrides`.",
      "In Charles, add only the hosts you need, such as the ad or analytics host, to the SSL Proxying list. Other HTTPS traffic passes through unread.",
      "Reproduce the problem, filter the session to that host, and read the request: URL, query string, headers and body. Save the session, so you can compare it with a working run.",
      "Test your idea without a new build. A breakpoint holds a request or response so you can edit it, then Execute, Abort or Cancel. Rewrite changes headers, query parameters, URLs and bodies by rule; Map Local answers with a local file; throttling sets bandwidth and latency.",
      "When you finish, set the phone's proxy back to Off and turn off trust for the Charles root, so the phone stops accepting certificates that Charles signs."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, an ad that fills on the website but never in the QA app",
     "tier": "more",
     "p": "A publisher reports that a banner never shows in the QA build of its iPhone app, while the same ad unit fills on its website. You point the QA iPhone at Charles, trust the Charles root, and add the ad server's host to SSL Proxying. In the session, the SDK's ad request goes out and the server answers `204 No Content` every time. You capture the same request from the App Store build on a second iPhone: it gets `200` and an ad. The bodies differ in one field: the QA build sends the app ID `com.example.news.debug`, which the ad server has no setup for. To prove it, you set a breakpoint on the QA request, change the ID to `com.example.news`, and press Execute: the answer is `200` with an ad. Your write-up names the cause and the two ways out: set the QA app ID up as a test app, or test with the release ID. No SDK bug, and no code change on your side."
    },
    {
     "part": "deep",
     "code": "Charles session, host ads.example.com (SSL Proxying on)\n\nQA build, iPhone, app 5.2.0-qa\nPOST /v1/ad   204 No Content   0 B\n  {\"app\":{\"bundle\":\"com.example.news.debug\"},\"imp\":[{\"id\":\"1\",\"banner\":{\"w\":320,\"h\":50}}]}\n\nApp Store build, iPhone, app 5.2.0\nPOST /v1/ad   200 OK           2.1 KB\n  {\"app\":{\"bundle\":\"com.example.news\"},\"imp\":[{\"id\":\"1\",\"banner\":{\"w\":320,\"h\":50}}]}\n\nBreakpoint on the QA request: bundle changed to com.example.news, then Execute\nPOST /v1/ad   200 OK           2.1 KB"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Turning on SSL proxying for every host and leaving it on, then wondering why sign-ins and pinned apps break.",
      "Installing the certificate on the iPhone without turning on full trust, so every HTTPS request through Charles fails.",
      "Testing an Android release build through Charles and concluding the app sends nothing, when it simply refuses user certificates.",
      "Leaving the phone's proxy pointed at the laptop after the session: once Charles closes, the phone's web traffic on that Wi-Fi has nowhere to go.",
      "Calling a DevTools edit a fix. Changes in Elements live in your open page, and overrides only in your browser; the site is unchanged for everyone else.",
      "Asking a customer for a card number to debug a hosted field. It is never needed, and it puts card data in your tickets."
     ]
    },
    {
     "part": "deep",
     "h": "Android: the debug build's network security config",
     "tier": "more",
     "code": "<!-- res/xml/network_security_config.xml, from Charles's SSL certificates page -->\n<network-security-config>\n  <debug-overrides>\n    <trust-anchors>\n      <!-- Trust user added CAs while debuggable only -->\n      <certificates src=\"user\" />\n    </trust-anchors>\n  </debug-overrides>\n</network-security-config>\n\n<!-- AndroidManifest.xml -->\n<application android:networkSecurityConfig=\"@xml/network_security_config\" ... >"
    },
    {
     "part": "deep",
     "h": "Why Android needs a debug build, and what pinning does",
     "tier": "more",
     "p": "Android's documentation says apps that target Android 7.0 (API level 24) or higher trust only the system's certificates by default; only apps that target 6.0 or lower also trust certificates the user added. `debug-overrides` applies only when the app is debuggable, and app stores don't accept debuggable apps, so the extra trust can't reach real users. Certificate pinning lists the public keys a host may use, and a chain without one of them is refused, so a pinned app rejects Charles. Pins in the network security config are skipped for chains that use a `debug-overrides` trust anchor. Pinning built into the app's own code is another matter: mitmproxy's docs say such apps won't accept its certificates unless they are modified. Ask the developers for a build without it, or leave that host out of SSL proxying."
    },
    {
     "part": "deep",
     "h": "Chrome DevTools beyond the Network panel",
     "tier": "more",
     "table": {
      "head": [
       "Tool",
       "What it does",
       "Use it when"
      ],
      "rows": [
       [
        "Console, JavaScript context drop-down",
        "Runs your code in the frame you pick; the default, `top`, is the main page",
        "Reading or changing an ad's or a payment iframe's page"
       ],
       [
        "Elements: edit text and attributes, Edit as HTML, `$0`",
        "Changes the page you have open; `$0` in the Console is the node you selected",
        "Trying a markup fix, reading an ad tag"
       ],
       [
        "DOM change breakpoints (Break on)",
        "Pause on the code that changes a node's children or attributes, or removes it",
        "Finding the script that hides a slot or rewrites a link"
       ],
       [
        "XHR/fetch and event listener breakpoints",
        "Pause when a request URL contains a string, or on code that runs after an event such as `click`",
        "Finding which code sends a tracking call, or what a button really does"
       ],
       [
        "Local overrides",
        "Serve your saved copy of a file or its headers, kept across reloads; a purple dot marks it in Network",
        "Testing a fixed script or a new header without a deploy"
       ],
       [
        "Network: Group by frame, Initiator, Request conditions",
        "Group each iframe's requests, show the call stack behind a request, block requests",
        "Finding which frame or script made a call, or what breaks without it"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Payment iframes and hosted fields",
     "tier": "more",
     "p": "A hosted field is an input inside an iframe that the payment provider serves from its own origin (scheme, host and port). The same-origin policy gives the merchant's page only very limited access to a cross-origin frame, so its scripts can't read the card number and its logs never hold it. The two sides talk with `postMessage`: MDN says a sender should name the exact target origin, not `*`, and a receiver should check `event.origin`. PCI SSC's FAQ 1438 says that for SAQ A, all elements of the payment page must come only and directly from a PCI DSS validated provider, and every field that captures card data must sit inside the iframe. The provider returns a token, and the merchant's server charges with the token. The keys involved are in the topic \"API key, HMAC key and client key\"."
    },
    {
     "part": "deep",
     "h": "Debugging a Spreedly card form",
     "tier": "more",
     "ul": [
      "Spreedly's iFrame puts only the card number and CVV in its own iframes; your page supplies the labels and other fields, and passes the environment key and the two element IDs to `Spreedly.init`.",
      "Keep the Pay button off until the `ready` event, which fires when the iframes are set up.",
      "Listen for `errors`: each error has an attribute, a key and a message. Examples: `errors.invalid_referrer` (the submission did not come from the Spreedly frame), `errors.environment_key_parameter_required` (no environment key passed to `init`), `errors.account_inactive` (a real card sent to a test account).",
      "`paymentMethod` hands you the token and the payment method's details; `validation` reports the state of the fields; `consoleError` reports a console error with its message, URL, line and column.",
      "Fields that never appear usually mean a blocked frame: Spreedly asks you to allow `https://*.spreedly.com/` in your Content Security Policy.",
      "With Enhanced Security on, every client-side tokenization needs a nonce, a timestamp, a certificate token and a signature from your server.",
      "As of December 2026, the legacy iFrame (version 1.140 and older) and non-secure tokenization have been deprecated since October 31, 2026, with end of life on December 31, 2028. Spreedly recommends its Checkout SDK, with Hosted Fields or Express, on web, iOS, Android and React Native; on the web you listen for the `tokenGenerated` event."
     ]
    },
    {
     "part": "deep",
     "h": "Content Security Policy and frames",
     "tier": "more",
     "p": "A Content Security Policy (CSP) is a response header that tells the browser what the page may load; anything else is blocked and reported in the Console. `frame-src` lists where the page may load iframes from. If it is missing, the browser uses `child-src`, then `default-src`. `frame-ancestors` is the reverse: it lists which pages may embed this one. It works only as a header, not in a `meta` tag, and `frame-ancestors 'none'` acts like `X-Frame-Options: deny`. So when a payment or ad iframe stays blank on one site only, read that site's CSP header first."
    },
    {
     "part": "deep",
     "h": "Reading a gateway transcript (Spreedly)",
     "tier": "more",
     "ul": [
      "What it is: the exchange between Spreedly and the gateway or other receiver, scrubbed of sensitive information so you can send it to the gateway's support. Get it with `GET /v1/transactions/{transaction_token}/transcript`. Spreedly keeps it 90 days, and its format isn't meant for machines, so read it rather than parse it.",
      "Start with the transaction: `succeeded`, `state`, `message`, and the gateway's `response` with its own `success`, `message` and `error_code`.",
      "A decline: the gateway answered and said no. For some gateways Spreedly normalizes the reason in `failure_reason`, such as `do_not_honor` or `incorrect_cvv`, with the raw values beside it. Other cards on the same setup still go through.",
      "A setup or integration error: every card fails the same way on that gateway, often right after a change. The transcript shows the gateway rejecting the merchant or the request, not the card: credentials, the merchant account, or a field the gateway needs. Spreedly says production problems are almost always about required credentials.",
      "A timeout: a `408` sets the state to `gateway_processing_result_unknown`. Money may have moved, so check with the gateway before any retry."
     ]
    },
    {
     "part": "deep",
     "h": "Other debugging proxies, one line each",
     "tier": "less",
     "table": {
      "head": [
       "Tool",
       "What it is",
       "Note"
      ],
      "rows": [
       [
        "Proxyman",
        "A debugging proxy for desktop and mobile",
        "Runs on macOS, iOS, Android, Windows and Linux"
       ],
       [
        "Fiddler Everywhere",
        "Captures, inspects and changes HTTP and HTTPS traffic",
        "Windows, macOS and Linux; Fiddler Classic remains for eligible non-commercial use"
       ],
       [
        "mitmproxy",
        "A free, open source interactive HTTPS proxy, with mitmweb as its browser interface and mitmdump for scripts",
        "Install its certificate from `mitm.it`; put pinned hosts in `ignore_hosts`"
       ]
      ]
     }
    }
   ],
   "sources": [
    {
     "title": "Charles: SSL Proxying",
     "url": "https://www.charlesproxy.com/documentation/proxying/ssl-proxying/",
     "why": "How Charles signs certificates with its own root, and that you list the hosts to decrypt. Read 2026-12-23."
    },
    {
     "title": "Charles: SSL Certificates",
     "url": "https://www.charlesproxy.com/documentation/using-charles/ssl-certificates/",
     "why": "chls.pro/ssl, iOS full trust, the per-installation root, and the Android network security config. Read 2026-12-23."
    },
    {
     "title": "Charles: using Charles from an iPhone",
     "url": "https://www.charlesproxy.com/documentation/faqs/using-charles-from-an-iphone/",
     "why": "Wi-Fi proxy settings, port usually 8888, the allow prompt. Read 2026-12-23."
    },
    {
     "title": "Charles: Breakpoints",
     "url": "https://www.charlesproxy.com/documentation/proxying/breakpoints/",
     "why": "Editing a request or response, and Execute, Abort and Cancel. Map Local, Rewrite and Throttling pages read the same day. Read 2026-12-23."
    },
    {
     "title": "Apple: trust manually installed certificate profiles in iOS, iPadOS and visionOS",
     "url": "https://support.apple.com/en-us/102390",
     "why": "Full trust under Certificate Trust Settings. Read 2026-12-23."
    },
    {
     "title": "Android: network security configuration",
     "url": "https://developer.android.com/privacy-and-security/security-config",
     "why": "Default trust by API level, debug-overrides, pinning and pin skipping for debug anchors. Read 2026-12-23."
    },
    {
     "title": "Chrome DevTools: pause your code with breakpoints",
     "url": "https://developer.chrome.com/docs/devtools/javascript/breakpoints",
     "why": "DOM change, XHR/fetch and event listener breakpoints. Console context, DOM editing, overrides and Network reference pages read the same day. Read 2026-12-23."
    },
    {
     "title": "MDN: Window.postMessage()",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage",
     "why": "Target origin and checking event.origin. Read 2026-12-23."
    },
    {
     "title": "MDN: CSP frame-src",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src",
     "why": "Where a page may load iframes from, and the fallback order. Read 2026-12-23."
    },
    {
     "title": "PCI SSC FAQ 1438: payment page for SAQ A merchants using iframe",
     "url": "https://www.pcisecuritystandards.org/faqs/1438/",
     "why": "All payment page elements from a validated provider; card fields inside the iframe (September 2016). Read 2026-12-23."
    },
    {
     "title": "Spreedly: iFrame events",
     "url": "https://developer.spreedly.com/docs/iframe-events",
     "why": "Events, error keys, and the legacy iFrame deprecation dates. Read 2026-12-23."
    },
    {
     "title": "Spreedly: transaction transcript",
     "url": "https://developer.spreedly.com/docs/transcript-transactions",
     "why": "What a transcript is, scrubbing, 90-day retention, not machine parseable (page updated 2026-06-12). Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-cloudcost",
   "title": "Cloud and storage cost: allocation, showback and chargeback, shared clusters, and commitments",
   "roles": [
    "analyst",
    "devops",
    "solutions",
    "data-ai"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#cloudcost",
   "sub": "How to split a cloud bill and explain it: tags and their coverage, a shared Kubernetes cluster, Savings Plans and Reserved Instances, month-end accruals, anomaly alerts, a driver-based forecast, and storage egress. For FinOps analyst, DevOps and storage solutions interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**How would you allocate our cloud bill to products and teams, including a shared Kubernetes cluster and our Savings Plans?** I allocate on amortized cost, so a prepaid commitment lands in the months it covers. Tags and account rules assign most of the bill to an owner, and I report the untagged share as a number and work it down. A shared cluster is split per pod by the larger of request and use, with idle capacity shown or spread by a written rule. Showback reports the result; chargeback also books it. Then I track commitment coverage and utilization, anomalies, and a driver-based forecast."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "The invoice is cash basis: an All Upfront Savings Plan is billed in full in the month you buy it. The amortized view spreads the fee over the hours of the term, so allocate on amortized cost and reconcile to the invoice.",
      "Tag coverage is a number: untagged cost divided by total cost. The FinOps Foundation calls under 10 percent untagged a first goal. A tag added today does not tag yesterday's usage, so old gaps need account rules.",
      "A shared cluster is split hour by hour: each pod pays for the larger of the CPU and memory it reserved and used. Idle capacity is spread or shown on its own line.",
      "Commitments go on the steady base. Coverage is the share of eligible usage the plans cover; utilization is the share of the commitment used. An hour's unused commitment is lost."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Analyst: More important, Acquia Cloud Financial Analyst: the posting is this topic (allocation, commitments, anomaly detection, accruals, a driver-based forecast, cost to serve, CloudZero and Cost Explorer), and the card expects the hiring manager and a case to test it. DevOps: More important, Inovalon Cloud Operations Engineer: the posting names cost efficiency, and the card's technical round expects a question on lowering the AWS bill without hurting reliability. Solutions engineer: More important, Backblaze Solutions Engineer: Backblaze sells B2 on predictable pricing and free egress, at a fraction of what AWS or Google charge, so the storage and egress part is what its rounds will use. The allocation parts are deeper detail for this role. Data and AI: Less important, Twilio names inference cost optimization and Bold Orange and Boomi name Snowflake cost; none names allocation, showback or commitments."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Showback or chargeback?** Same numbers. Showback reports cost to the owners; chargeback also moves it in the books. The FinOps Foundation says neither is more mature, and chargeback depends on the accounting policy.",
      "**Which Savings Plan fits EKS worker nodes?** A Compute Savings Plan, which follows EC2 usage across family, size and Region and also covers Fargate and Lambda, for up to 66 percent off. An EC2 Instance Savings Plan gives up to 72 percent but fixes one family in one Region.",
      "**How do you close the month before the invoice comes?** Accrue from the daily cost data by owner, then true up when the invoice is issued. Invoices usually arrive 3 to 12 days after month end.",
      "**An anomaly alert fires. Then what?** Read its ranked root causes (service, account, Region, usage type), find the owner, ask what changed, then fix it or mark it expected and update the forecast.",
      "**How would you forecast next year?** Unit cost times volume: cost per customer or per transaction times the growth plan, plus roadmap items such as a new Region or an AI feature, minus savings already planned.",
      "**How do you cut the bill without hurting reliability?** Remove waste first, such as idle resources and oversized requests, then commit to the steady base. Keep the redundancy the service level needs, and watch error rates after each change."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**We will tag everything now, so last quarter gets fixed.** Tags count from the time a resource gets them. A backfill can apply a key's activation to up to 12 past months, but costs from before the tag stay untagged."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Buy a Savings Plan for all of today's usage to get the biggest discount.** Commitments are hourly and unused hours are lost. Commit to the steady floor, in steps, and check utilization after each purchase."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Split the cluster by pod requests.** Requests alone let a pod that bursts above its request ride free. AWS and the OpenCost specification both charge the larger of request and use."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Cost Categories split charges will show up in our CUR export.** Split charge results appear only on the cost categories page, not in Cost Explorer or the Cost and Usage Report, so repeat the split in your own model."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Cost allocation turns one cloud bill into costs per product, team or customer. The inputs are the provider's line items (on AWS, the Cost and Usage Report, delivered through Data Exports as CUR 2.0 or in the FOCUS format), tags and the account structure, and usage data from shared platforms such as Kubernetes. The outputs are a showback report, chargeback entries in the books, unit costs such as cost per customer, and a forecast. FinOps (cloud financial operations) is the practice around this; the FinOps Foundation's framework lists allocation, anomaly management, forecasting and rate optimization (paying less per unit through commitments) among its capabilities."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Acquia's Cloud Financial Analyst posting lists allocation, commitments, anomaly detection and optimization; month-end accruals for AWS, GCP and Snowflake; allocating usage-based costs on the first business day of the month; a forecast from usage, customer growth and roadmap drivers; Reserved Instance and Savings Plan reporting; cost to serve by customer; and CloudZero and AWS Cost Explorer by name. Its card expects the hiring manager to probe accruals, allocation and forecasts, and a case such as a cost rise or a shared cluster. Inovalon names cost efficiency. Backblaze sells storage on price and free egress against AWS."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Get the line items: a CUR 2.0 export (or FOCUS 1.2 with AWS columns) to S3, queried with SQL. Cost Explorer is fine for views, but allocation needs line items.",
      "Pick the cost view: amortized (or net amortized, after discounts) for allocation; the invoice's cash view only to reconcile to the bill.",
      "Assign direct costs with activated cost allocation tags, then with Cost Categories rules for accounts that belong to one owner.",
      "Measure what is left: untagged cost over total cost, every month, with the largest untagged services and accounts named.",
      "Split shared platforms: for EKS and ECS, turn on split cost allocation data, which adds pod or task rows to the CUR priced from the instance's amortized cost. For other shared costs, choose a proportional, fixed or even split and write the rule down.",
      "Publish showback to every owner, and chargeback entries where finance wants them.",
      "Close the month: accrue from the daily data, then true up when the invoice is issued.",
      "Run the loop each month: anomalies, commitment coverage and utilization, unit costs, and the forecast."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, november's $100,000 bill, split across three products and a shared EKS cluster",
     "tier": "more",
     "p": "November 2026, amortized view, $100,000 in all. Tagged directly to a product: Search $28,000, Billing $18,000, Mobile $12,000. The shared EKS cluster: $30,000. Untagged: $12,000. Tag coverage is 88 percent by cost, so 12 percent is untagged, above the FinOps first goal of under 10 percent. The cluster figure includes $7,200 for a 1-year All Upfront Compute Savings Plan bought in September for $87,600, a commitment of $10 an hour for the 8,760 hours of a 365-day year. September's invoice carried all $87,600 and November's carries none of it; the amortized view gives November its 720 hours, $7,200. Split cost allocation data divides the cluster: the search namespace $12,000, billing $6,000, mobile $2,000, shared platform tools such as monitoring and ingress $3,000, and unused node capacity $7,000. The written rule spreads that $10,000 of platform and idle cost by each product's share of the cluster's workload cost: 60, 30 and 10 percent. The untagged $12,000 stays on its own line, with owners to chase, instead of hiding inside every team's total. Unit cost: Billing has 400 paying customers, so its cloud cost to serve is $27,000 / 400 = $67.50 per customer a month, or 22.5 percent of a $300 plan."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Allocating on the invoice view, so the month a commitment is bought looks terrible and the other months look cheap.",
      "Spreading untagged cost silently into every team, which hides the tagging problem.",
      "Splitting a cluster by requests only, or by node count, so bursting pods ride free.",
      "Reporting Savings Plan utilization without coverage: a plan can be fully used while most eligible usage still pays on-demand rates."
     ]
    },
    {
     "part": "deep",
     "h": "The showback table from the example",
     "tier": "more",
     "table": {
      "head": [
       "Owner",
       "Direct and cluster",
       "Shared and idle",
       "Total"
      ],
      "rows": [
       [
        "Search",
        "$40,000",
        "$6,000",
        "$46,000"
       ],
       [
        "Billing",
        "$24,000",
        "$3,000",
        "$27,000"
       ],
       [
        "Mobile",
        "$14,000",
        "$1,000",
        "$15,000"
       ],
       [
        "Unallocated (untagged)",
        "$12,000",
        "none",
        "$12,000"
       ],
       [
        "Total",
        "$90,000",
        "$10,000",
        "$100,000"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Tags: coverage and how to raise it",
     "tier": "more",
     "ul": [
      "Measure by spend, not by resource count: the FinOps KPI is untagged cost divided by total cost, times 100.",
      "User-defined tag keys must be activated in the management account (or a standalone account). A new key can take up to 24 hours to appear, and keys are case sensitive, so `Product` and `product` are two keys.",
      "A backfill applies a key's activation to the current month and up to 12 earlier months, one request at a time, at most once every 24 hours. It does not add tags to past usage.",
      "Where tags cannot reach, Cost Categories rules can match by account, service, charge type or tag, with Is absent for a missing tag and a default value. A category applies from the start of the current month.",
      "Make the engineers who build resources own the tags: put required tags in the templates and review the largest untagged lines in the monthly cost review."
     ]
    },
    {
     "part": "deep",
     "h": "Shared clusters: requests, use and idle",
     "tier": "more",
     "p": "AWS split cost allocation data works per hour. Each pod or task gets the larger of the CPU and memory it reserved and used, with CPU and memory weighted 9 to 1 (from Fargate's prices), and pays its share of the instance's amortized cost. Capacity no pod used becomes unused cost, given to the pods in proportion but kept apart from their split cost, so you can spread it or show it. It covers EKS, ECS and AWS PCS, GPUs on EKS included; turn it on in Cost Management preferences and include it in the CUR export. The OpenCost specification uses the same rule, max(request, usage), defines idle as cluster asset cost minus workload cost, and spreads shared costs evenly, proportionally or by a custom metric such as bytes of egress. CloudZero counts an instance as fully used when its pods used or requested 75 percent or more of it on average; the rest goes to an Idle bucket."
    },
    {
     "part": "deep",
     "h": "Commitments: Savings Plans and Reserved Instances",
     "tier": "more",
     "table": {
      "head": [
       "Type",
       "Discount up to",
       "What it covers",
       "Term"
      ],
      "rows": [
       [
        "Compute Savings Plan",
        "66%",
        "EC2 of any family, size, Region, OS or tenancy, plus Fargate and Lambda",
        "1 or 3 years"
       ],
       [
        "EC2 Instance Savings Plan",
        "72%",
        "One instance family in one Region",
        "1 or 3 years"
       ],
       [
        "Database Savings Plan",
        "35%",
        "Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, OpenSearch and others",
        "1 year, no upfront (as of December 2026)"
       ],
       [
        "Standard Reserved Instance",
        "Larger than Convertible",
        "One instance setup; can be modified and sold on the RI Marketplace, not exchanged",
        "1 or 3 years"
       ],
       [
        "Convertible Reserved Instance",
        "Smaller",
        "Can be exchanged for another family, type, platform, scope or tenancy; cannot be sold",
        "1 or 3 years"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Commitments: how much to buy",
     "tier": "more",
     "ul": [
      "Coverage = on-demand equivalent of covered usage / (that + eligible usage billed on demand). AWS's example: 9 of 10 identical instances covered is 90 percent.",
      "Utilization = used commitment / total commitment x 100. Each hour's commitment can be used only in that hour.",
      "Order of use: Reserved Instances first, then EC2 Instance Savings Plans, then Compute Savings Plans; the owner account first, then other accounts if sharing is on.",
      "Commit to the steady floor of usage, in purchases spread over the year, and prefer commitments that break even within 9 months (FinOps Foundation). Start from AWS's recommendations, which use past usage and the plans you already own.",
      "Savings Plans do not apply to Spot or to usage Reserved Instances already cover, cannot be cancelled, and their terms cannot change after purchase.",
      "Effective savings rate = 1 - (actual spend with discounts / the same usage at on-demand rates): coverage and discount depth in one number."
     ]
    },
    {
     "part": "deep",
     "h": "Month-end accruals",
     "tier": "more",
     "p": "AWS invoices monthly and issues the invoice when the period closes; until then the bill shows Pending with estimated charges. Billing data is cash basis, so one-time fees such as an All Upfront Reserved Instance are charged at once. The FinOps Foundation says invoices arrive 3 to 12 days after month end in most cases, so the close uses estimates that are later reconciled with journal entries. A routine that fits a first-business-day allocation: take month-to-date amortized cost by owner from the CUR, book it as the accrual, and when the invoice is issued compare by service and account and book the difference. Track the percent variance of estimates against actuals; it is one of the FinOps KPIs."
    },
    {
     "part": "deep",
     "h": "Anomalies: what to do with an alert",
     "tier": "more",
     "ul": [
      "AWS Cost Anomaly Detection runs machine learning on net unblended cost about three times a day and can take up to 24 hours to detect an anomaly. A new service needs 10 days of history.",
      "Each anomaly lists root causes ranked by dollar impact: service, account, Region and usage type. Start there.",
      "Find the owner through the account, tags or cost category, and ask what changed: a release, a test left running, more traffic, a new customer.",
      "Fix it (stop, scale down, roll back), or mark it expected and change the forecast and the budget.",
      "Record the cause and the cost avoided. The FinOps KPIs are time to detect, notify and resolve, and cost avoided.",
      "AWS Budgets is the other alarm: actual and forecasted alerts, updated up to three times a day, with optional budget actions such as applying an IAM policy."
     ]
    },
    {
     "part": "deep",
     "h": "A forecast from drivers, and unit cost",
     "tier": "more",
     "p": "Cost Explorer forecasts up to 18 months from history alone. The FinOps Foundation's most mature forecasting combines rolling, trend-based and driver-based methods. A driver-based forecast multiplies unit cost by volume: cost per thousand searches times the search volume the sales plan implies, plus roadmap items such as a new Region or an AI feature, minus commitments and savings already planned. Forecast accuracy is (forecast - actual) / forecast, and each company sets its own acceptable variance. Unit cost is spend divided by a business metric: CloudZero computes it from a metric you send as a telemetry stream, and the FinOps Foundation lists cost per tenant, cost per transaction and cost to serve, moving from direct costs to fully loaded costs as a practice matures."
    },
    {
     "part": "deep",
     "h": "Storage and egress: B2 against S3",
     "tier": "more",
     "p": "A storage bill has three parts: data stored, requests, and data transfer out to the internet (egress). Take 20 TB stored and 50 TB downloaded in a month. Backblaze B2 charges $6.95 per TB a month, so $139, and downloads are free up to three times the average data stored, so all 50 TB are free. S3 Standard in US East (N. Virginia) costs $0.023 per GB-month for the first 50 TB, so $460, and internet transfer out costs $0.09 per GB for the first 10 TB and $0.085 for the next 40 TB after 100 GB free each month (AWS tiers count 1 TB as 1,024 GB): about $4,290. That is about $4,750 against $139, before requests (prices as of December 2026). Compare whole paths: transfer from S3 to CloudFront is free, but CloudFront then charges for its own transfer out after 1 TB a month free; B2 egress is free through partners such as Cloudflare and Fastly. AWS waives transfer-out charges for customers who move their data off AWS, on request through Support. Cloud, data centers and chips works out a B2 bill on its own."
    },
    {
     "part": "deep",
     "h": "Tools by name",
     "tier": "less",
     "table": {
      "head": [
       "Tool",
       "What it gives you",
       "Watch for"
      ],
      "rows": [
       [
        "AWS Cost Explorer",
        "Views by service, account and tag; 13 months of history; an 18-month forecast",
        "Refreshes at least once every 24 hours; the API costs $0.01 per paginated request"
       ],
       [
        "Data Exports: CUR 2.0 and FOCUS 1.2",
        "Line items delivered to S3, with the columns you choose",
        "The source of record for allocation models"
       ],
       [
        "Cost Categories",
        "Rules that map accounts, tags and services to owners, and split charges",
        "Splits show only on the categories page"
       ],
       [
        "CloudZero",
        "Named in the Acquia posting: allocation written in CostFormation, unit costs from telemetry",
        "Its default Real Cost is discounted amortized cost without unused commitments, tax and support"
       ],
       [
        "OpenCost and IBM Kubecost",
        "Kubernetes cost by namespace, workload and label; OpenCost is a CNCF incubating project, Kubecost is now an IBM product",
        "Ask how each treats requests, use, idle and shared cost"
       ],
       [
        "FOCUS 1.5",
        "The FinOps Foundation's common billing data format, ratified on December 3, 2026, adding AI model billing and an allocated service column",
        "AWS exports FOCUS 1.2 as of December 2026"
       ]
      ]
     }
    }
   ],
   "sources": [
    {
     "title": "AWS Cost Explorer: advanced options (cost types such as unblended, amortized and net amortized)",
     "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html",
     "why": "Cost views; upfront fees as a spike unless amortized. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: understanding your bill",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html",
     "why": "Cash basis billing, Pending and Issued invoices, an upfront plan billed in the month bought. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: activating user-defined cost allocation tags",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html",
     "why": "Management account activation, 24 hours, case-sensitive keys. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: managing cost categories",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html",
     "why": "Rule types, Is absent, default value, effective from the start of the month. Read 2026-12-23."
    },
    {
     "title": "AWS Data Exports: understanding split cost allocation data",
     "url": "https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html",
     "why": "EKS, ECS and PCS pod costs from amortized instance cost; how to turn it on. Read 2026-12-23."
    },
    {
     "title": "Savings Plans types",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html",
     "why": "Compute, EC2 Instance, Database and SageMaker AI plans and their discounts. Read 2026-12-23."
    },
    {
     "title": "How Savings Plans apply to your AWS usage",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html",
     "why": "Order of application, sharing, hourly commitment not carried over. Read 2026-12-23."
    },
    {
     "title": "FinOps Foundation KPI: percentage of costs associated with untagged cloud resources",
     "url": "https://www.finops.org/wg/percentage-of-costs-associated-with-untagged-csp-cloud-resources/",
     "why": "Untagged cost KPI and the under 10 percent first goal (page updated 2026-03-17). Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Invoicing and Chargeback",
     "url": "https://www.finops.org/framework/capabilities/invoicing-chargeback/",
     "why": "Showback and chargeback, invoice timing of 3 to 12 days, estimates and journal entries. Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Rate Optimization",
     "url": "https://www.finops.org/framework/capabilities/rate-optimization/",
     "why": "Commitment utilization, 9-month break-even, effective savings rate. Read 2026-12-23."
    },
    {
     "title": "OpenCost specification",
     "url": "https://www.opencost.io/docs/specification",
     "why": "max(request, usage), idle cost, ways to spread shared cost. Read 2026-12-23."
    },
    {
     "title": "Backblaze B2 cloud storage pricing",
     "url": "https://www.backblaze.com/cloud-storage/pricing",
     "why": "$6.95 per TB a month, egress free up to three times data stored, CDN partners. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-objstore",
   "title": "Object storage outside AWS: S3-compatible services and MinIO",
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "topics": [
    "aws-core",
    "web"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#objstore",
   "sub": "How to point the AWS SDK and CLI at Backblaze B2 and other S3-compatible stores, what breaks, how to test it fast, and when a team runs MinIO on premises, for the Backblaze solutions and FreeWheel data interviews.",
   "when": "About 14 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**A customer wants to move from Amazon S3 to Backblaze B2, or keep data on premises in MinIO. How do they point their code at it, and what might break?** An S3-compatible service speaks the Amazon S3 API at its own address, so the same SDK and CLI work once you change the endpoint URL, the keys and usually the region. What breaks is what the service leaves out, such as object tagging on Backblaze B2, and headers newer than the service, such as the checksums AWS SDKs send by default since early 2025. MinIO offers the same API on a company's own servers."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Point the client.** Set the endpoint (`endpoint_url` in boto3, `--endpoint-url` in the CLI, or `AWS_ENDPOINT_URL_S3`), use the service's own keys, and set the region its endpoint names. A B2 endpoint looks like `https://s3.us-west-004.backblazeb2.com`, region `us-west-004`.",
      "**Keys differ.** In B2 the application key ID goes where the access key ID goes, and the application key where the secret goes. The master application key does not work with the S3 API, and a key limited to one bucket also needs `listAllBucketNames` to work with SDKs and integrations.",
      "**Partial APIs.** B2 does not support object tagging, IAM roles, website hosting or browser POST uploads, and its ACLs are only private or public-read per bucket. Its S3 lifecycle rules, added in December 2025, cannot change storage class.",
      "**Newer headers.** Since boto3 1.36.0 (January 2025), AWS SDKs add a CRC checksum to uploads and check downloads by default. A store that does not understand them rejects the request; `request_checksum_calculation` and `response_checksum_validation` set to `when_required` turn the optional ones off.",
      "**Money and place.** Compare egress (download) and request charges, not only the price per terabyte: Amazon S3 bills data sent out to the internet, and Cloudflare R2 bills no egress. MinIO runs the same API on your own servers, for data that must stay on site."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Backblaze Solutions Engineer: the posting sells B2 as S3-compatible object storage and asks for experience with object storage or the S3 API. Data and AI: More important, FreeWheel Data Engineer 2: the posting lists choosing storage on premises (minIO) or in the cloud (AWS S3) by data sensitivity and access needs. Cloud support: Less important, Fits cloud support, but no open support posting names S3-compatible storage; Amazon S3 itself is in S3, Amplify and email from an app."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**How do you test a new S3-compatible store in ten minutes?** Run the calls the app makes, in order: list buckets, put, head, get, a large multipart copy, a presigned URL, delete. Then each extra it relies on, such as lifecycle, Object Lock, CORS or tagging, and read every error body.",
      "**Path-style or virtual-hosted-style?** Virtual-hosted puts the bucket in the host name, path-style in the path. B2 accepts both. Choose path style for a store whose DNS does not resolve bucket names as host names, or for bucket names with dots, which a wildcard TLS certificate does not match.",
      "**Does B2 support Object Lock through the S3 API?** Yes: compliance and governance modes, retention periods, legal hold and default bucket retention. For an existing bucket, send `x-amz-bucket-object-lock-token` with value 1 on Put Object Lock Configuration.",
      "**Why does a delete leave data behind on B2?** B2 buckets are versioned by default, so a delete by name removes only the newest version and older versions stay. A lifecycle rule with noncurrent version expiration cleans them up.",
      "**What does an error from an S3-compatible store look like?** Like one from S3: an HTTP 4xx status and an XML body whose `Code` and `Message` say what failed, such as `NoSuchBucket`. In boto3 it arrives as a `ClientError`; read `e.response['Error']['Code']`."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**S3-compatible means every S3 feature works.** It means the common calls work. Each vendor lists what it leaves out: B2 does not support object tagging or website configuration, and Cloudflare R2 does not implement the bucket policy calls."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Use the master key; it can do everything.** B2's master application key does not work with the S3 API at all. Create an application key, limited to the bucket and prefix the app needs."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Uploads broke after the SDK upgrade, so pin the old version forever.** The new SDK sends default checksums. Set `when_required` for that store, or upgrade the store, and keep getting SDK security fixes."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Download the latest MinIO binary and run it; it stays patched.** As of December 2026 MinIO no longer provides prebuilt community binaries, the old ones get no updates, and the repository is archived. Build it from source, as the README shows, or move to AIStor."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Object storage keeps files as objects in buckets and serves them over HTTP. Many services besides Amazon S3 accept the S3 API at their own address: Backblaze B2, Cloudflare R2, Wasabi, Google Cloud Storage through its XML API, Ceph's Object Gateway, and MinIO, which a company runs itself. AWS SDKs and the CLI work with them because each request is an HTTP request signed with Signature Version 4 (SigV4: a signature over the request made from the secret key, the date, the region and the service name), and the SDKs let you replace the endpoint."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "The Backblaze Solutions Engineer posting sells B2 as S3-compatible object storage with predictable pricing, free egress and no lock-in, and asks for experience with object storage or the S3 API. Its card expects the principal solutions architect round to ask, by inference from the posting, what multipart uploads, presigned URLs, lifecycle rules and egress mean for a customer moving off AWS S3. The FreeWheel Data Engineer 2 posting lists choosing storage on premises (minIO, Teradata) or in the cloud (AWS S3, Redshift) by data sensitivity and access needs. Support roles meet Amazon S3 itself in S3, Amplify and email from an app; this section is the part outside AWS."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**Find the endpoint and region.** A B2 bucket shows its endpoint, such as `s3.us-west-004.backblazeb2.com`, where `us-west-004` is the region; a B2 account lives in one region. R2 uses `https://ACCOUNT_ID.r2.cloudflarestorage.com` with region `auto`, Wasabi has one service URL per region, and Google Cloud Storage uses `https://storage.googleapis.com` with HMAC keys.",
      "**Make a key.** In B2, create an application key, not the master key, limited to a bucket, a file name prefix, read or write, and an expiry if you like. The key ID goes where the AWS access key ID goes, and the key where the secret goes. B2 shows the key only once.",
      "**Set the endpoint in one place.** For one command, pass `--endpoint-url`. For every S3 call of a profile, put `endpoint_url` under a `services` section of the AWS config file, or set `AWS_ENDPOINT_URL_S3`; boto3 reads these from version 1.28.0. In code, pass `endpoint_url` to `boto3.client`, which wins over the config file.",
      "**Choose the addressing style if needed.** Virtual-hosted style puts the bucket in the host name, path style in the path. boto3's default, `auto`, tries virtual and falls back to path if necessary; set `addressing_style` to `path` for a store whose DNS does not resolve bucket names as host names.",
      "**Run a smoke test.** List buckets; put, head, get and delete a small object; copy a file larger than the CLI's `multipart_threshold` to test multipart upload; make a presigned URL. Then test each extra the app relies on: lifecycle rules, Object Lock, CORS, versioning, tagging.",
      "**Read the error body.** A refused call returns an HTTP 4xx status and an XML body with `Code` and `Message`. boto3 raises `ClientError`, with the code in `e.response['Error']['Code']` and the status in `e.response['ResponseMetadata']['HTTPStatusCode']`.",
      "**Turn off what the store lacks.** If uploads fail on a checksum header, set `request_checksum_calculation` and `response_checksum_validation` to `when_required` (config file, the environment variables `AWS_REQUEST_CHECKSUM_CALCULATION` and `AWS_RESPONSE_CHECKSUM_VALIDATION`, or botocore `Config`). If a feature is missing, change the app."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, boto3 and the AWS CLI pointed at Backblaze B2",
     "tier": "more",
     "p": "A customer moves a nightly export from Amazon S3 to B2. They create an application key limited to the bucket `nightly-export` and note its endpoint, `https://s3.us-west-004.backblazeb2.com`. The CLI check is one line: `aws s3 ls` with a profile that holds the B2 key and the endpoint. In Python they pass `endpoint_url`, the region from the endpoint, and the key from environment variables. The first run fails on one call only. The old code tags each upload with `Tagging='team=data'`, which boto3 sends as the `x-amz-tagging` header, and Backblaze documents that B2 rejects that header on Put Object and Copy Object, because it does not support object tagging. boto3 raises `ClientError` carrying B2's status, code and message; every other call works. The fix is in the app: drop the tag and put the label in the key prefix, `team=data/2026-12-23.csv`, which a lifecycle rule can also match. The script also pins the checksum settings to `when_required`. As of December 2026, Backblaze's SDK guides (updated July 2025) carry no checksum warning and its API reference (December 2025) documents the checksum headers, but no Backblaze page found says when that support arrived; the setting is a safe fallback until a test with the customer's own SDK version passes without it."
    },
    {
     "part": "deep",
     "code": "# AWS CLI: a named profile that holds the B2 application key\naws configure --profile b2\n#   AWS Access Key ID:     the B2 keyID\n#   AWS Secret Access Key: the B2 applicationKey\naws s3 ls --profile b2 --endpoint-url https://s3.us-west-004.backblazeb2.com\n\n# ~/.aws/config: the endpoint once, for S3 calls of this profile only\n[profile b2]\nservices = b2-s3\nrequest_checksum_calculation = when_required\nresponse_checksum_validation = when_required\n[services b2-s3]\ns3 =\n  endpoint_url = https://s3.us-west-004.backblazeb2.com\n\n# Python: boto3 1.36.0 or later, the release with the checksum settings\nimport os\nimport boto3\nfrom botocore.config import Config\nfrom botocore.exceptions import ClientError\n\ns3 = boto3.client(\n    \"s3\",\n    endpoint_url=\"https://s3.us-west-004.backblazeb2.com\",\n    region_name=\"us-west-004\",\n    aws_access_key_id=os.environ[\"B2_KEY_ID\"],\n    aws_secret_access_key=os.environ[\"B2_APP_KEY\"],\n    config=Config(\n        request_checksum_calculation=\"when_required\",\n        response_checksum_validation=\"when_required\",\n    ),\n)\ntry:\n    s3.put_object(Bucket=\"nightly-export\", Key=\"2026-12-23.csv\",\n                  Body=b\"id,total\\n1,20\\n\", Tagging=\"team=data\")\nexcept ClientError as e:\n    print(e.response[\"ResponseMetadata\"][\"HTTPStatusCode\"],\n          e.response[\"Error\"][\"Code\"], e.response[\"Error\"][\"Message\"])\n\n# The fix: no tag header; the label goes into the key prefix\ns3.put_object(Bucket=\"nightly-export\", Key=\"team=data/2026-12-23.csv\",\n              Body=b\"id,total\\n1,20\\n\")"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Testing with a different SDK than the customer's. Defaults differ by SDK and version, such as the checksum algorithm, so test with their version and settings.",
      "Reading only the HTTP status. The XML `Code` and `Message` say whether the key, the signature or a missing feature is the problem.",
      "Copying lifecycle rules from AWS as they are. B2 answers storage class transitions, fixed dates, tag or size filters and disabled rules with 400 Bad Request and the code `NotSupported`; rewrite them as rules by days and prefix.",
      "Pricing only the storage. A data set downloaded many times a month can cost more in egress than in storage on a service that bills egress.",
      "Planning MinIO with low parity to save space. MinIO's AIStor docs say production needs parity EC:3 or higher."
     ]
    },
    {
     "part": "deep",
     "h": "Amazon S3 against Backblaze B2",
     "tier": "more",
     "table": {
      "head": [
       "Area",
       "Amazon S3",
       "Backblaze B2 (S3-compatible API)"
      ],
      "rows": [
       [
        "Address",
        "`s3.REGION.amazonaws.com`",
        "`s3.REGION.backblazeb2.com`, HTTPS only; one region per account"
       ],
       [
        "Keys",
        "IAM users and roles",
        "Application keys; no IAM roles; the master key is refused"
       ],
       [
        "Signing",
        "SigV4",
        "SigV4 only; v2 signatures are not supported"
       ],
       [
        "Access control",
        "Bucket policies, ACLs, IAM",
        "Bucket ACL private or public-read only; objects inherit it, and another object ACL gets 403"
       ],
       [
        "Versioning",
        "Off until you turn it on",
        "On by default; a delete by name removes only the newest version"
       ],
       [
        "Lifecycle",
        "Expiry and storage class transitions",
        "Since December 2025: expiry by days, noncurrent versions, unfinished uploads; no transitions or dates"
       ],
       [
        "Tagging, website",
        "Supported",
        "Not supported; `x-amz-tagging` is rejected on Put and Copy Object"
       ],
       [
        "Encryption",
        "SSE-S3 by default; SSE-KMS, DSSE-KMS; SSE-C, off on new buckets since April 2026",
        "SSE-B2 and SSE-C; no SSE-KMS"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "The default checksum change, as of December 2026",
     "tier": "more",
     "ul": [
      "AWS turned on CRC-based checksums by default in its SDKs and the CLI: each upload carries a checksum that Amazon S3 checks before it stores the object, and downloads are checked against the stored one. SDK versions from before December 2024 do not do this.",
      "boto3 1.36.0 made it the default for Python (announced January 16, 2025). The default algorithm is CRC32 for boto3 and most SDKs, and CRC64NVME for AWS CLI v2. The announcement warned that new defaults may arrive before third-party S3 services support them.",
      "The switch: `request_checksum_calculation` and `response_checksum_validation` in the config file, or `AWS_REQUEST_CHECKSUM_CALCULATION` and `AWS_RESPONSE_CHECKSUM_VALIDATION`. The default is `WHEN_SUPPORTED`; `WHEN_REQUIRED` adds a checksum only when the operation requires one.",
      "Backblaze B2: the SDK guides, updated July 2025, carry no checksum caveat, and the Put Lifecycle Configuration reference of December 2025 documents `x-amz-sdk-checksum-algorithm` with CRC32, CRC32C, SHA1, SHA256 and CRC64NVME. No Backblaze page found says when support arrived, so test with the customer's SDK version.",
      "Cloudflare R2 lists CRC64NVME only as a full-object checksum and marks the checksum headers of some bucket calls as not implemented (page of November 2026)."
     ]
    },
    {
     "part": "deep",
     "h": "A ten-minute smoke test with the AWS CLI",
     "tier": "more",
     "code": "E=https://s3.us-west-004.backblazeb2.com\naws s3api list-buckets --profile b2 --endpoint-url \"$E\"\naws s3 cp ./small.txt s3://nightly-export/smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3api head-object --bucket nightly-export --key smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3 cp ./big.bin s3://nightly-export/smoke/big.bin --profile b2 --endpoint-url \"$E\"\naws s3 cp s3://nightly-export/smoke/small.txt ./back.txt --profile b2 --endpoint-url \"$E\"\naws s3 presign s3://nightly-export/smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3api get-bucket-versioning --bucket nightly-export --profile b2 --endpoint-url \"$E\"\n# B2 buckets are versioned: this removes the newest versions, older ones stay\naws s3 rm s3://nightly-export/smoke/ --recursive --profile b2 --endpoint-url \"$E\""
    },
    {
     "part": "deep",
     "h": "Other S3-compatible services in one line",
     "tier": "less",
     "table": {
      "head": [
       "Service",
       "Where it runs",
       "From its own docs"
      ],
      "rows": [
       [
        "Cloudflare R2",
        "Cloudflare",
        "Endpoint `https://ACCOUNT_ID.r2.cloudflarestorage.com`, region `auto`; no egress charges; no tagging, bucket policy or website calls"
       ],
       [
        "Wasabi",
        "Wasabi's regions",
        "Says it is 100% bit-compatible with S3; one service URL per region, which must match the bucket's region"
       ],
       [
        "Google Cloud Storage",
        "Google Cloud",
        "Its XML API works with some S3 tools: endpoint `https://storage.googleapis.com` and HMAC keys"
       ],
       [
        "Ceph Object Gateway",
        "Your own servers",
        "An API compatible with the basic data access model of S3"
       ],
       [
        "MinIO",
        "Your own servers",
        "S3 API compatible, GNU AGPL v3; community repository archived in April 2026"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "MinIO on premises, as of December 2026",
     "tier": "more",
     "p": "MinIO is an S3-compatible object store that a company runs on its own servers, under the GNU AGPL v3 license. It groups drives into erasure sets of 2 to 16 drives and splits each object into data and parity shards with Reed-Solomon erasure coding, so lost shards can be rebuilt from the rest, like RAID spread over many servers. With 16 drives at EC:4, the default in MinIO's table, each object becomes 12 data and 4 parity shards: 4 drives can fail and reads still work, and 75% of the raw space is usable. MinIO's current docs, written for AIStor, say production needs parity EC:3 or higher. The 2025 and 2026 changes matter for any plan: the README says the community edition is distributed as source code only and the old prebuilt binaries get no updates, and the GitHub repository was archived on April 25, 2026, with a note that it is no longer maintained. It points to AIStor Free, a standalone edition under a free license, and AIStor Enterprise, the distributed edition with commercial support. A team that picks the community edition today builds it from source and gets no more fixes from MinIO; the other path is AIStor. FreeWheel's posting puts minIO next to Teradata as the on-premises choice for sensitive data."
    },
    {
     "part": "deep",
     "h": "Egress and request charges, in principle",
     "tier": "less",
     "p": "Amazon S3 bills storage, requests and data retrievals, and data transfer, including data sent out to the internet beyond a free 100 GB a month across AWS services. Cloudflare R2 bills storage and two classes of operations, and nothing for egress. Cloud cost: allocation, commitments and egress works out a B2 against S3 egress bill, and Cloud, data centers and chips a whole B2 bill. For a customer, model the whole month: terabytes stored, requests, and terabytes downloaded, because a data set read many times can cost more in egress than in storage."
    }
   ],
   "sources": [
    {
     "title": "Backblaze: Introduction to the S3-Compatible API",
     "url": "https://www.backblaze.com/apidocs/introduction-to-the-s3-compatible-api",
     "why": "Endpoint form, one region per account, master key refused, differences from S3, error format (updated December 11, 2025). Read 2026-12-23."
    },
    {
     "title": "Backblaze: S3-Compatible API",
     "url": "https://www.backblaze.com/docs/cloud-storage-s3-compatible-api",
     "why": "Unsupported features, ACLs, the rejected x-amz-tagging header (updated December 10, 2025). Read 2026-12-23."
    },
    {
     "title": "Backblaze: Call the S3-Compatible API",
     "url": "https://www.backblaze.com/docs/cloud-storage-call-the-s3-compatible-api",
     "why": "HTTPS only, both URL styles, v4 signatures only. Read 2026-12-23."
    },
    {
     "title": "Backblaze: Use the AWS CLI with Backblaze B2",
     "url": "https://www.backblaze.com/docs/cloud-storage-use-the-aws-cli-with-backblaze-b2",
     "why": "CLI profile, services section and endpoint, presigned URLs (updated July 15, 2026). Read 2026-12-23."
    },
    {
     "title": "Backblaze: S3 Put Lifecycle Configuration",
     "url": "https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration",
     "why": "Supported and refused lifecycle features, and the checksum header it documents (updated December 11, 2025). Read 2026-12-23."
    },
    {
     "title": "AWS SDKs and Tools: Data Integrity Protections for Amazon S3",
     "url": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html",
     "why": "Default checksums, settings and default algorithm per SDK. Read 2026-12-23."
    },
    {
     "title": "boto3: Announcement, S3 default integrity change",
     "url": "https://github.com/boto/boto3/issues/4392",
     "why": "boto3 1.36.0 made checksums the default; the warning about third-party services (January 16, 2025). Read 2026-12-23."
    },
    {
     "title": "AWS SDKs and Tools: Service-specific endpoints",
     "url": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-ss-endpoints.html",
     "why": "endpoint_url, AWS_ENDPOINT_URL_S3 and the services section. Read 2026-12-23."
    },
    {
     "title": "Amazon S3: Virtual hosting of general purpose buckets",
     "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html",
     "why": "Path style and virtual-hosted style; wildcard certificates and dots. Read 2026-12-23."
    },
    {
     "title": "MinIO repository and README",
     "url": "https://github.com/minio/minio",
     "why": "S3 compatible, AGPL v3, source-only distribution, archived April 25, 2026, AIStor editions. Read 2026-12-23."
    },
    {
     "title": "MinIO AIStor: Erasure coding",
     "url": "https://docs.min.io/aistor/operations/core-concepts/erasure-coding/",
     "why": "Erasure sets of 2 to 16 drives, data and parity shards, the parity table, EC:3 or higher in production. Read 2026-12-23."
    },
    {
     "title": "Cloudflare R2: S3 API compatibility",
     "url": "https://developers.cloudflare.com/r2/api/s3/api/",
     "why": "Region auto, endpoint form, unimplemented calls, checksum support (modified November 10, 2026). Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-distsql",
   "title": "Distributed SQL internals: shards, Raft, distributed plans and clocks",
   "roles": [
    "support",
    "data-ai"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#distsql",
   "sub": "How YugabyteDB and SingleStore split a table over many servers, keep the copies in step, plan a query across nodes and depend on clocks, for the Yugabyte and SingleStore support engineer interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**How does a distributed SQL database store a table, keep the copies in step, and run a query across servers?** A distributed SQL database splits each table into pieces, called tablets in YugabyteDB and partitions in SingleStore, by hashing or ordering a key, and spreads them over servers. YugabyteDB keeps the copies of each tablet in step with Raft: a write counts once a majority has stored it. A query is fast when it touches one piece, and slow when a join must move rows between servers. Clocks matter, because every read must know which writes came first."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Sharding.** Hash sharding spreads rows evenly, but a range query must ask every tablet. Range sharding keeps rows in key order, so a key that only grows, such as a timestamp, sends every new write to the last tablet.",
      "**Raft per tablet.** The copies of a tablet form a Raft group with one leader. A write is applied once a majority has stored it, so 3 copies survive 1 lost server or zone, and 5 copies survive 2.",
      "**Distributed plans.** A join on the shard keys of both tables runs locally on each server. Any other join moves rows first; a SingleStore plan shows it as `Repartition` (hash the rows again and send them to other servers) or `Broadcast` (send a whole table to every server).",
      "**Clocks.** YugabyteDB orders writes with hybrid logical clocks and assumes no two servers differ by more than `max_clock_skew_usec`, 500 ms by default. It shuts down a server whose skew is larger, and a read near that window can fail with `Restart read required`.",
      "**Across regions.** One cluster stretched over regions copies synchronously: nothing committed is lost, but every write waits for a far majority. xCluster copies between two clusters asynchronously: writes stay fast, but changes not yet copied are lost in a disaster."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, Yugabyte Technical Support Engineer: the posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing. SingleStore Support Engineer: the posting asks you to dig into database internals and diagnose SQL query behavior. Both cards expect technical troubleshooting rounds. Data and AI: Less important, Fits data engineering and design rounds, but no open data or AI posting names a distributed SQL database; FreeWheel names MySQL and PostgreSQL."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**One zone fails in a 3-zone YugabyteDB cluster with replication factor 3. What happens?** Tablets that had their leader there elect a new one from the two copies left, still a majority of 3; Yugabyte gives a recovery time of about 3 seconds. Work goes on, but one more failure would stop writes.",
      "**Why can't every read go to the nearest copy?** Only the leader is sure to hold every committed write. Follower reads are allowed in read-only transactions that accept data up to `yb_follower_read_staleness_ms` old, 30 seconds by default.",
      "**How do you find the slow step in a SingleStore query?** `EXPLAIN` shows the plan; `PROFILE` runs the query and `SHOW PROFILE` adds actual rows, time and network traffic to each operator. Look at `Repartition` and `Broadcast`, and at estimates far from the actual rows.",
      "**How do you check a SingleStore table for skew?** Read `INFORMATION_SCHEMA.TABLE_STATISTICS`, one row per partition, and compare the row counts. SingleStore says skew under 10% should not hurt much. The fix is a better shard key, which means a new table and a reload.",
      "**Which YugabyteDB tool shows where each tablet's leader is?** `yb-admin list_tablets` prints each tablet with its leader's address. It lists 10 tablets unless you give a number, where 0 means all, and `include_followers` adds the other copies."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Use replication factor 4 for more safety than 3.** Raft needs a majority. With 4 copies, 3 must agree, so it still survives only 1 failure, like 3 copies. Use 5 copies to survive 2."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Raise `max_clock_skew_usec` when you see `Restart read required`.** A bigger value widens the window of writes whose order is unclear, so more reads land in it. Fix time sync with chrony, and let the app retry the transaction."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The join is slow, so add an index on the join column.** In a distributed plan the cost is often the rows moving between servers. A shard key that matches the join, or a reference table, removes the move; an index only speeds the work on each server."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**xCluster gives zero data loss, like a stretched cluster.** xCluster is asynchronous, so a disaster loses the changes not yet copied, usually under a second of lag. Only a stretched cluster waits for other regions before it answers."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Distributed SQL is a SQL database whose tables are split into pieces stored on many servers, with several copies of each piece, while clients still see one database. YugabyteDB has two query layers: YSQL, which reuses a fork of the PostgreSQL query layer (based on PostgreSQL 15 since v2025.1), and YCQL, which has its roots in the Cassandra Query Language. Both store rows in DocDB, a document store built on RocksDB. YB-Master servers keep the catalog (which tables and tablets exist) and run background tasks; YB-TServers hold the tablets and serve reads and writes. SingleStore splits the work between aggregators, which take queries, plan them and combine the results, and leaf nodes, which store the partitions and do most of the work."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Two open support applications test this directly. The Yugabyte Technical Support Engineer posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing, and asks you to trace replication issues to the root cause; its card expects one or two troubleshooting rounds with logs, SQL and replication. The SingleStore Support Engineer posting asks you to dig into database internals and diagnose SQL query behavior, and its card reports technical rounds on databases, Linux, performance and distributed systems. A data engineer meets the same ideas in design rounds, but no open data posting names a distributed SQL database."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**A key picks the piece.** YugabyteDB hashes the hash columns of the primary key into a 2-byte space (0x0000 to 0xFFFF), so a hash-sharded table has at most 64K tablets; a range-sharded table keeps key order and starts with one tablet. SingleStore hashes the shard key to pick a partition.",
      "**Pieces split as they grow.** YugabyteDB splits tablets on its own: over 128 MiB while a table has few tablets per server, over 10 GiB up to 24 per server, and over 100 GiB after that. You can also presplit or run `yb-admin split_tablet`.",
      "**Copies form a Raft group.** A tablet has one copy (a peer) per replication factor, and the peers form a Raft group (Raft: servers agree on one ordered log of changes, and a majority decides). One peer leads; the others follow.",
      "**A write needs a majority.** The leader appends the write to its log and sends it to the followers; once a majority has stored it, the write is applied and the client gets its answer. Heartbeats go out every 500 ms; after 6 missed ones (3 seconds) a follower calls an election.",
      "**Leases keep reads honest.** A leader lease (2 seconds by default) is a period in which only one leader may serve. A new leader waits until any old lease has run out, so an old leader cut off by the network cannot answer with stale data.",
      "**Time orders the versions.** Each server keeps a hybrid logical clock (HLC: physical time plus a counter, passed along on every message), and every row version carries its hybrid timestamp. A read at time T cannot tell whether a write stamped between T and T plus the maximum skew came first.",
      "**Transactions across tablets.** A transaction writes provisional records (invisible drafts, kept in a separate store called IntentsDB) to every tablet it touches, and a transaction status tablet records pending, committed or aborted. At commit the drafts become normal rows with the commit time.",
      "**Plans span servers.** A filter on the whole shard key goes to one tablet or partition. A join on columns that are not the shard keys of both tables first moves rows over the network, and that move is usually the slow step."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a slow join in SingleStore, read from its plan",
     "tier": "more",
     "p": "Take the sample tables from SingleStore's query plan docs: `t`, a small rowstore table with primary key `id`, and `ct`, a columnstore table with shard key `a`. Read `t` as customers and `ct` as orders, where `a` is the order and `b` the customer who placed it. The report joins them on the customer, `t.id = ct.b`. Read the plan from the bottom: SingleStore scans `ct`, then `Repartition ... shard_key:[b_2]` hashes every order again on the customer column and sends it to the leaf that holds that customer, because orders are stored by order. Then each leaf joins, and `Gather` brings the results to the aggregator. When the join column is not `t`'s key either (`t.b = ct.b`), the optimizer broadcasts the small `t` to every leaf instead. Fixes, cheapest first. One: profile the query; if `est_rows` and `actual_rows` are far apart, run `ANALYZE TABLE` and profile again. In SingleStore's own PROFILE example, fresh statistics turned a nested loop join over a broadcast into a hash join. Two: if customers is small and rarely changes, make it a reference table, so every leaf already holds every customer. Three: if both tables are large and the join runs all day, shard orders by customer (`SHARD KEY(b)`), so the join runs locally, like the documented self-join on `a` that shows a `MergeJoin` with no data movement. A shard key cannot be changed in place, so this means a new table and a reload, and lookups by order id no longer go to one partition."
    },
    {
     "part": "deep",
     "code": "-- SingleStore's own sample tables (query plan docs)\nCREATE ROWSTORE TABLE t(id INT PRIMARY KEY, a INT, b INT, KEY(a));\nCREATE TABLE ct(a INT, b INT, SORT KEY(a), SHARD KEY(a));\n\n-- 1. Join on t's key and a column of ct that is not ct's shard key\nEXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1\n\n-- 2. No shard key in the join: the small side goes to every leaf\nEXPLAIN SELECT * FROM t, ct WHERE t.b = ct.b;   (part)\nHashJoin [r1.b = ct.b]\n|---Broadcast [t.id, t.a, t.b] AS r1 est_rows:1\n\n-- 3. Shard key on both sides: local, no data movement\nEXPLAIN SELECT * FROM ct t1, ct t2 WHERE t1.a = t2.a;   (part)\nMergeJoin condition:[t2.a = t1.a]\n\n-- Fixes, cheapest first\nANALYZE TABLE ct;\nPROFILE SELECT * FROM t,ct WHERE t.id = ct.b;\nSHOW PROFILE;\nCREATE REFERENCE TABLE customers_ref(id INT PRIMARY KEY, a INT, b INT);\nCREATE TABLE ct_by_customer(a INT, b INT, SORT KEY(a), SHARD KEY(b));\nINSERT INTO ct_by_customer SELECT a, b FROM ct;"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Taking the primary key as the shard key out of habit. Pick the column the large joins and filters use, with many distinct values, so the rows spread evenly.",
      "Reading a distributed plan from the top. The top operator runs last; start at the bottom scans and find the first `Repartition` or `Broadcast`.",
      "Trusting the estimates. When `est_rows` and `actual_rows` differ a lot, run `ANALYZE TABLE` before you redesign anything.",
      "Treating clock sync as someone else's job. In YugabyteDB a drifting clock shuts the server down and causes read restarts; check `chronyc tracking` on every server.",
      "Calling xCluster zero data loss. It is asynchronous, so the data you can lose is the replication lag."
     ]
    },
    {
     "part": "deep",
     "h": "What survives, by replication factor (YugabyteDB)",
     "tier": "more",
     "table": {
      "head": [
       "Copies (RF)",
       "Must agree",
       "Failures survived",
       "Note"
      ],
      "rows": [
       [
        "3",
        "2",
        "1 server, zone or region",
        "The usual choice"
       ],
       [
        "4",
        "3",
        "1",
        "No safer than 3"
       ],
       [
        "5",
        "3",
        "2",
        "Needs 5 fault domains (servers, zones or regions)"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Clocks, skew and the read restart error",
     "tier": "more",
     "p": "YugabyteDB expects every pair of servers to differ by at most `max_clock_skew_usec`, 500 ms by default, and shuts down a YB-TServer or YB-Master that detects more. Its docs prefer chrony pointed at the cloud provider's own time service, and support ClockBound (a service that reports a bound on the clock's error) on AWS and Google Cloud; check with `chronyc tracking` and `chronyc sources`. The skew also sets a window of doubt: a row committed after a read's time T, but before T plus the skew, may or may not be earlier. When a read meets one, YSQL raises `ERROR:  Query error: Restart read required`. YugabyteDB retries it for you for Read Committed statements, the first statement of a Repeatable Read transaction, and single statements, while no output has gone to the client yet (`ysql_output_buffer_size`). Later statements in a Repeatable Read transaction return the error, so the app must roll back and retry. The docs also offer `SERIALIZABLE READ ONLY DEFERRABLE` for long background reads, and `yb_read_after_commit_visibility` set to `deferred`, which waits out the skew window."
    },
    {
     "part": "deep",
     "h": "Across regions: stretched cluster, xCluster and read replicas",
     "tier": "more",
     "table": {
      "head": [
       "Setup",
       "A write waits for",
       "Risk",
       "Use"
      ],
      "rows": [
       [
        "One cluster stretched over 3 regions",
        "A majority of copies, across regions",
        "Slower writes; nothing committed is lost",
        "Data that must survive a lost region"
       ],
       [
        "xCluster, one direction",
        "The local cluster only",
        "The lag, typically under a second, is lost",
        "A standby for disaster recovery"
       ],
       [
        "xCluster, both directions",
        "The local cluster only",
        "The same loss; conflicting writes: last writer wins",
        "Two active sites"
       ],
       [
        "Read replicas",
        "Nothing: they do not vote in Raft",
        "Reads may lag; writes go on to the main cluster",
        "Fast reads far away"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "More YugabyteDB words",
     "tier": "less",
     "ul": [
      "**Follower reads:** `SET yb_read_from_followers = true` inside a read-only transaction reads the nearest copy, at most `yb_follower_read_staleness_ms` (30 seconds) old.",
      "**xCluster modes:** transactional mode (YSQL only) gives consistent reads on the target but no writes there; non-transactional mode allows writes on the target, with reads that may be inconsistent.",
      "**Row-level geo-partitioning** pins rows to a region by a column, such as the country, through table partitions placed with tablespaces, for low latency and data residency rules such as GDPR."
     ]
    },
    {
     "part": "deep",
     "h": "SingleStore's parts",
     "tier": "more",
     "table": {
      "head": [
       "Part",
       "What it does",
       "Detail"
      ],
      "rows": [
       [
        "Master aggregator",
        "Runs all DDL, watches the cluster, runs failover",
        "Exactly one per cluster"
       ],
       [
        "Child aggregators",
        "Take queries, plan them, combine the results",
        "Zero or more"
       ],
       [
        "Leaf nodes",
        "Store the data and do most of the work",
        "A typical ratio is 5 leaves per aggregator"
       ],
       [
        "Partitions",
        "Slices of a database, several on each leaf",
        "`PARTITIONS=X` per database, or leaves times `default_partitions_per_leaf`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "SingleStore table kinds",
     "tier": "less",
     "ul": [
      "**Columnstore**, also called Universal Storage, is the default table type. It lives on disk and suits scans and sums over many rows.",
      "**Rowstore** lives in memory and suits many small updates and deletes, as in an order system.",
      "**Reference tables** (`CREATE REFERENCE TABLE`) are copied in full to every node. Writes to them are slow, so keep them to small tables that rarely change, at most a few million rows, each with a primary key.",
      "**Keyless sharding** (`SHARD KEY()`, the default when a table has neither a primary key nor a shard key) spreads rows at random: even, but no query can target one partition and no join is local."
     ]
    },
    {
     "part": "deep",
     "h": "High availability in SingleStore",
     "tier": "less",
     "p": "SingleStore puts leaves into at most two availability groups. With `redundancy_level` 2 in the `paired` mode, each leaf has a partner in the other group that keeps replicas of its partitions; when a leaf fails, those replicas become the primaries. With redundancy 1 a failed leaf's partitions stay offline until it comes back."
    },
    {
     "part": "deep",
     "h": "Where to look in a live case",
     "tier": "more",
     "table": {
      "head": [
       "Question",
       "YugabyteDB",
       "SingleStore"
      ],
      "rows": [
       [
        "Is the cluster healthy?",
        "The YB-Master web page on port 7000; `yb-admin list_all_masters` shows ALIVE or DEAD",
        "`SHOW LEAVES` on the master aggregator"
       ],
       [
        "Where are the rows, and who leads?",
        "`yb-admin list_tablets ysql.DBNAME TABLE 0`",
        "`INFORMATION_SCHEMA.TABLE_STATISTICS`, one row per partition"
       ],
       [
        "Why is this query slow?",
        "`EXPLAIN (ANALYZE, DIST)`: storage read requests and rows scanned",
        "`PROFILE`, then `SHOW PROFILE`: actual rows, time, network traffic"
       ],
       [
        "What ran recently?",
        "`yugabyted collect_logs` gathers the logs for the ticket",
        "`MV_ACTIVITIES` on an aggregator; join `MV_QUERIES` for the text"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "YSQL joins: the batched nested loop",
     "tier": "less",
     "p": "In YSQL a plain nested loop join reads the inner table once for every outer row, and in a distributed database each read is a network round trip. The YB Batched Nested Loop Join sends many outer keys in one request; `yb_bnl_batch_size` sets how many and defaults to 1024. `EXPLAIN (ANALYZE, DIST)` prints lines such as `Storage Table Read Requests` and `Storage Rows Scanned`, so you can count the round trips a plan makes."
    },
    {
     "part": "deep",
     "h": "Versions, as of December 2026",
     "tier": "less",
     "p": "YugabyteDB's newest series is v2026.1, a short-term support (STS) release of June 29, 2026; the newest long-term support (LTS) series is v2025.2, of December 11, 2025. SingleStore's newest self-managed version is 10, which added `MV_MEMORY_USAGE` to show the largest memory users, useful for the posting's memory questions."
    }
   ],
   "sources": [
    {
     "title": "YugabyteDB: Hash and range sharding",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/",
     "why": "Hash space 0x0000 to 0xFFFF, at most 64K tablets, drawbacks of each kind. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Synchronous replication using Raft",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
     "why": "Tablet peers form a Raft group, majority writes, RF and fault tolerance, 3 second RTO for a zone. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Single-row transactions",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/single-row-transactions/",
     "why": "Leader leases, and why they need no synchronized clocks. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: yb-tserver configuration reference",
     "url": "https://docs.yugabyte.com/stable/reference/configuration/yb-tserver/",
     "why": "Defaults: max_clock_skew_usec 500000, heartbeat 500 ms, 6 missed heartbeats, lease 2000 ms. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: System configuration",
     "url": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
     "why": "A server shuts down when skew passes the maximum; chrony and ClockBound. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Read restart error",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/",
     "why": "The error text, the ambiguity window, when it is retried for you, and the remedies. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: xCluster replication",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
     "why": "Asynchronous copies between clusters, modes, lag, last writer wins. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Query plan operations",
     "url": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
     "why": "Gather, Repartition, Broadcast, the join types and the sample plans used here. Read 2026-12-23."
    },
    {
     "title": "SingleStore: PROFILE",
     "url": "https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile",
     "why": "SHOW PROFILE metrics and the example where ANALYZE TABLE fixed the plan. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Shard keys",
     "url": "https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys",
     "why": "Shard key rules, local joins, keyless sharding and reference tables (page modified September 16, 2025). Read 2026-12-23."
    },
    {
     "title": "SingleStore: Detecting and resolving data skew",
     "url": "https://docs.singlestore.com/cloud/create-a-database/detecting-and-resolving-data-skew",
     "why": "TABLE_STATISTICS per partition, the 10% guide and the fix by a new table. Read 2026-12-23."
    },
    {
     "title": "In Search of an Understandable Consensus Algorithm (Raft paper, extended version)",
     "url": "https://raft.github.io/raft.pdf",
     "why": "Terms, elections by majority, commit once a majority has an entry, leases rely on bounded clock skew. Read 2026-12-23."
    }
   ]
  }
 ]);
