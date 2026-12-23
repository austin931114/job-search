# frontend: notes for the lead (2026-12-23)

Draft: `drafts/frontend.json`. Builder: `drafts/build/build_frontend.py` (it reads the tested files in `drafts/frontend-demo/`, so the code in the JSON is exactly the code that ran).

Validator: OK at first run (5 questions, 7 terms, 1 exercise). After you merged an earlier version into `site/data`, `validate.js` reports only "subject id frontend exists". With that id renamed in a throwaway copy, the current file passes: quick review 663 words, deep dive 1997 words. The draft changed after that first merge: the deep dive was trimmed from 2164 to 1997 words, first-use explanations were added, the exercise area was renamed, and one exercise option now cites a decoder test. Your 18:39 site files already showed most of the later text. Please merge once more from the current file.

## Sources opened (all read 2026-12-23)

- Angular: https://angular.dev/reference/releases, /guide/components, /guide/templates/control-flow, /guide/signals, /guide/zoneless, /guide/di/creating-and-using-services, /guide/http/setup, /guide/http/making-requests, /guide/routing, /guide/routing/define-routes, /guide/forms, /essentials/signal-forms, /tools/cli/setup-local, /tools/cli/build, /tools/cli/serve
- React: https://react.dev/versions, https://react.dev/reference/react-dom/components/form, https://react.dev/learn/creating-a-react-app
- Browser: MDN Using server-sent events, EventSource constructor, Using readable streams, TextDecoderStream, AbortController, AbortSignal, Element.innerHTML; https://html.spec.whatwg.org/multipage/server-sent-events.html
- Node.js and tools: https://nodejs.org/en/about/previous-releases, https://nodejs.org/api/cli.html, https://nodejs.org/api/packages.html, https://docs.npmjs.com/cli/v12/using-npm/scripts (and the v11 page), https://expressjs.com/en/starter/hello-world.html, https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- Postings and cards: jds 101 and 146; report 013 (Navy Federal posting text); cards for Navy Federal (#13), Lumen (#96), Chooch (#146), Canvas Medical (#101), EverHealth (#106); open-apps list for Optum (#47) and Bold Orange (#84).

## What the site already had

- `browser`: cookies, CORS and preflight, SPA versus SSR, developer tools, fetch basics with `res.ok`, and the loading, empty and failed states. Linked, not repeated.
- `langs`: React components, props and state, TypeScript basics, the JavaScript event loop. Linked; only the React 19 form action and the framework advice are new.
- `api` (`aieng#d-live`): the server side of SSE in Python (FastAPI EventSourceResponse, proxy buffering). Left there.
- `websec`: cross-site scripting. Linked from the innerHTML trap.
- Existing terms used in `see`: spa, signal (the Linux one, contrasted), websocket, lock-file.
- No site text on Angular, dependency injection, ReadableStream and getReader, AbortController, npm scripts or package.json.

## What I added

The full section; a tested three-file prototype (Node.js built-ins, an SSE reader, a page with loading, error and Stop states); Angular 22 building blocks; the same page as an Angular service and component; React 19.3 differences; EventSource versus fetch; Node.js tooling; 5 questions; terms server-sent-events, readable-stream, abortcontroller, angular-signal, dependency-injection, npm-scripts, es-module; one debug exercise (a split chunk breaks `JSON.parse`).

## Tests that ran (Node.js 20.20.2, the installed version)

- `frontend-demo/test-client.mjs` against `server.js`: a streamed answer (16 events, then done), a blank question (400 with a JSON error), abort after 3 events (`AbortError`, and the server logged "client left early"), one event split across two chunks (parsed by `sse.js`; a naive `JSON.parse` of the first chunk threw), static routes. Output: `frontend-demo/test-output.txt`.
- `frontend-demo/naive-test.mjs`: the buggy reader from the exercise; real output "SyntaxError: Unterminated string in JSON at position 12".
- A decoder test: "café" split inside the "é" came out whole from `TextDecoderStream` and broken from a new `TextDecoder` per chunk.

## Left out, and why

See `leftOut` in the JSON. In short: CORS and page states (`browser` covers them), React basics (`langs`), Python-side streaming (`api`), a command list (the table and quiz question 5 carry it), and a full React code part (written as `frontend-demo/react/Ask.jsx`, dropped to keep the deep dive under 2000 words).

## Not confirmed

- The page itself was not opened in a browser. The Browser pane needs a launch file inside the repository, which I may not create. The server, the reader and the abort path were tested from Node.js instead.
- The Angular files (`frontend-demo/angular/`) and the React file were written from the docs and not compiled (nothing installed).
- `@Service()` is what the Angular 22 services page shows, as a shorthand for `@Injectable({ providedIn: 'root' })`; I did not find the release that added it, so the text says "the v22 docs show".
- Signal Forms: the docs mark it New; I found no developer preview or stable label, so the text says only that.
- `--env-file-if-exists` is in `package.json`, but no `.env` file was used in the test.
- Lumen (#96): "expects a small build" is the card's inference, marked as such.
- Tiers: data-ai and solutions More rest on postings naming React, Angular or Node.js (no round evidence); support Less, because Canvas asks only to read React and TypeScript code.
