// Quiz questions on infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Original practice questions written from the source in s. Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options),
// a (right option indexes), e (explanation), w (why each option is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
   "id": "ginf-frontend-01",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "q": "A page must send the user's question as a POST with a JSON body and an `Authorization` header, and show the AI answer while it streams. Which client code fits?",
   "o": [
    "`new EventSource('/api/ask?q=' + question)`, with the token added to the URL too",
    "`new EventSource('/api/ask', { headers: { Authorization: token } })`",
    "`fetch('/api/ask', { method: 'POST', headers, body })`, then read `res.body` with a reader and append each event",
    "`fetch('/api/ask', ...)`, then `await res.json()` and show the result"
   ],
   "a": [
    2
   ],
   "e": "Only `fetch` can POST a body with custom headers and still read the reply as it arrives, through `res.body`. `EventSource` opens a GET to a URL, and the only option its constructor takes is `withCredentials`.",
   "w": [
    "`EventSource` cannot POST, and a token in a URL ends up in logs and browser history.",
    "The constructor has no `headers` option; its only option is `withCredentials`.",
    "",
    "`res.json()` waits for the whole body, so nothing shows until the answer is finished."
   ],
   "s": "https://developer.mozilla.org/en-US/docs/Web/API/EventSource/EventSource",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-01"
   ]
  },
  {
   "id": "ginf-frontend-02",
   "t": "web",
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "q": "In an Angular 22 component, `ngOnInit()` runs `this.http.get('/api/history');` but the browser's Network tab shows no request at all. What is the most likely reason?",
   "o": [
    "HttpClient was never provided, so the call failed silently",
    "Nothing subscribes to the Observable, and HttpClient sends no request until something does",
    "Zoneless change detection blocks HTTP calls made in `ngOnInit`",
    "The fetch backend cannot send GET requests, so `withXhr()` is needed"
   ],
   "a": [
    1
   ],
   "e": "HttpClient produces cold Observables: no request happens until the Observable is subscribed, for example with `.subscribe(...)` or the `async` pipe. Since Angular 21, HttpClient can be injected by default, and it uses `fetch`.",
   "w": [
    "Since Angular 21 HttpClient is available for injection by default, and a missing provider throws an error rather than failing silently.",
    "",
    "Zoneless change detection decides when views update; it does not block requests.",
    "The default fetch backend sends any method; `withXhr()` only switches to XMLHttpRequest."
   ],
   "s": "https://angular.dev/guide/http/making-requests",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-02"
   ]
  },
  {
   "id": "ginf-frontend-03",
   "t": "web",
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "q": "An Angular 22 app uses the default zoneless change detection. A component appends streamed text to a plain field, `this.answer += text`, inside an `async` loop that a button click starts. The text shows up only when the user clicks again. What fixes it?",
   "o": [
    "Wrap each update in `setTimeout`",
    "Show the text with `innerHTML` instead of `{{ answer }}`",
    "Call `fetch` again after each chunk",
    "Make `answer` a signal and call `this.answer.update(a => a + text)`"
   ],
   "a": [
    3
   ],
   "e": "In a zoneless app Angular checks the view after notifications such as a change to a signal that the template reads, or a template event handler running. A plain field changed later, after an `await`, sends no notification; a signal does.",
   "w": [
    "A timer is not one of the notifications that start change detection in a zoneless app.",
    "`innerHTML` does not change when Angular checks the view, and it opens a path for cross-site scripting.",
    "Another request does not tell Angular that a field changed.",
    ""
   ],
   "s": "https://angular.dev/guide/zoneless",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-03"
   ]
  },
  {
   "id": "ginf-frontend-04",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "q": "Your Node.js 24 backend reads `process.env.MODEL_API_KEY`. The key is in a `.env` file next to `server.js`, yet the value is `undefined` when you start the server with `node server.js`. Why?",
   "o": [
    "Node.js reads `.env` only when you start it with `--env-file=.env` (or `--env-file-if-exists`), or when your code loads the file",
    "`process.env` works only in CommonJS files",
    "Environment variable names must be lowercase",
    "Node.js reads `.env` only in production mode"
   ],
   "a": [
    0
   ],
   "e": "`--env-file` loads variables from a file into `process.env`; since Node.js 24.10 and 22.21 the flag is no longer experimental. Without it, Node.js does not read the file. A variable already set in the environment wins over the file.",
   "w": [
    "",
    "`process.env` exists in ES modules and CommonJS alike.",
    "Names are case-sensitive on Linux and macOS, and uppercase names work.",
    "Node.js has no production mode that loads `.env`."
   ],
   "s": "https://nodejs.org/api/cli.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-04"
   ]
  },
  {
   "id": "ginf-frontend-05",
   "t": "web",
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "q": "During development the Angular app runs with `ng serve` at `http://localhost:4200`, and the Node.js API at `http://localhost:3000`. Calls to the API fail with a CORS error in the console. What is the simplest fix for development?",
   "o": [
    "Turn off CORS checks in your browser",
    "Put the model key in the Angular app, so it can call the model directly",
    "Add `src/proxy.conf.json` that forwards `/api/**` to `http://localhost:3000`, set it as `proxyConfig` for `ng serve`, and call `/api/ask` with a relative URL",
    "Start the API on port 4200 as well, while `ng serve` is running"
   ],
   "a": [
    2
   ],
   "e": "The Angular CLI dev server can proxy requests: a proxy file maps `/api/**` to the backend, `proxyConfig` points the serve target at it, and `ng serve` must restart to pick up changes. The browser then talks to one origin, so CORS never applies.",
   "w": [
    "That hides the problem on your machine only, and it weakens the browser's protection.",
    "That sends the key to every user's browser.",
    "",
    "Two programs cannot listen on the same port at once."
   ],
   "s": "https://angular.dev/tools/cli/serve",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-05"
   ]
  },
  {
   "id": "ginf-otel-01",
   "t": "obs",
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "q": "Your API marks its server spans as Error whenever a client asks for an order that does not exist and gets a 404. The error-rate SLO is burning. What do the OpenTelemetry HTTP conventions say?",
   "o": [
    "Mark 4xx server spans as Error, because the request did not succeed",
    "Leave the server span's status unset for a 4xx; the calling client's span should be the error",
    "Mark 4xx server spans as Ok, so they count as good events",
    "Drop 4xx spans in the Collector, because they are the clients' mistakes"
   ],
   "a": [
    1
   ],
   "e": "The HTTP span conventions say a server span's status MUST stay unset for 4xx codes, and a client span SHOULD be set to Error. A 5xx makes the span an error. So a missing order counts against the caller, not against your service's error rate, and an instrumentation that marks 404s as errors makes the SLO burn for other people's mistakes.",
   "w": [
    "That counts the client's mistake as your failure, which is exactly what the rule avoids.",
    "",
    "OpenTelemetry says it is rarely necessary to set Ok; unset already means no error was recorded.",
    "Dropping them hides real traffic and skews counts; the status rule is enough."
   ],
   "s": "https://opentelemetry.io/docs/specs/semconv/http/http-spans/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-01"
   ]
  },
  {
   "id": "ginf-otel-02",
   "t": "obs",
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "q": "A team sets the variables below in every service, then adds a Collector whose tail sampling policy keeps every trace with an error. Most failed checkouts still have no trace. Why?",
   "x": "OTEL_TRACES_SAMPLER=parentbased_traceidratio\nOTEL_TRACES_SAMPLER_ARG=0.1",
   "o": [
    "The policy needs a longer `decision_wait` to see the errors",
    "The Collector cannot read span status from OTLP data",
    "The SDK keeps about 1 trace in 10, chosen when each trace starts, so most failed ones never reach the Collector",
    "`parentbased_traceidratio` samples by status, so errors need an argument of 1.0"
   ],
   "a": [
    2
   ],
   "e": "Head sampling decides when a trace starts, from its trace ID, before anyone knows it will fail. With a ratio of 0.1 the SDKs export about one trace in ten, and the tail sampler can only keep the errors among those. Leave the SDK at its default, `parentbased_always_on`, and let the tail decide.",
   "w": [
    "`decision_wait` is how long the Collector waits for a trace's spans; it cannot bring back traces that were never sent.",
    "Span status is part of OTLP data, and the `status_code` policy reads it.",
    "",
    "The ratio sampler looks only at the trace ID and knows nothing about errors."
   ],
   "s": "https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-02"
   ]
  },
  {
   "id": "ginf-otel-03",
   "t": "obs",
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A customer keeps 1 trace in 4 in the OpenTelemetry SDK (`OTEL_TRACES_SAMPLER_ARG=0.25`) and sends them to Honeycomb. Their request count there is about a quarter of the load balancer's. What fixes the count?",
   "o": [
    "Add the resource attribute `SampleRate=4`, so Honeycomb weighs each event as 4",
    "Divide every COUNT by 4 in a calculated field",
    "Use COUNT_DISTINCT of `trace.trace_id`, which corrects for sampling",
    "Raise the dataset's retention, so Honeycomb keeps every event"
   ],
   "a": [
    0
   ],
   "e": "Honeycomb weighs sampled data by its sample rate. For a `TraceIdRatioBased` sampler of 1/N, its Python guide says to create a resource attribute `SampleRate` with the value N, a positive integer, for example `OTEL_RESOURCE_ATTRIBUTES=\"SampleRate=4\"`. Then counts, sums and percentiles are scaled back up.",
   "w": [
    "",
    "Dividing makes the count smaller still; it has to be multiplied by 4, which Honeycomb does once it knows the rate.",
    "Honeycomb says COUNT_DISTINCT does not compensate for the sample rate.",
    "Retention is how long data is kept; the dropped traces were never sent."
   ],
   "s": "https://docs.honeycomb.io/send-data/python/opentelemetry-sdk/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-03"
   ]
  },
  {
   "id": "ginf-otel-04",
   "t": "obs",
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "q": "A board groups spans by `http.response.status_code`. Spans from one team, who set that attribute by hand, fill it. Spans from the Python services, which use the Flask instrumentation, have only `http.status_code`. What explains it?",
   "o": [
    "Flask spans don't record status codes, so add them by hand",
    "The backend renames attributes per dataset",
    "`http.status_code` is the stable name, and the other team is wrong",
    "Python instrumentations keep the older names unless `OTEL_SEMCONV_STABILITY_OPT_IN` is set, for example to `http/dup`"
   ],
   "a": [
    3
   ],
   "e": "As of December 2026, the OpenTelemetry Python docs say that when the variable is unset, instrumentations keep emitting the previous experimental conventions. `http` switches to the stable names and stops the old ones; `http/dup` sends both, which helps while boards and alerts move to the new names.",
   "w": [
    "The status code is there, under the older name `http.status_code`.",
    "The backend stores the names it receives; the two services send different names.",
    "The stable name is `http.response.status_code`; `http.status_code` is the old one.",
    ""
   ],
   "s": "https://opentelemetry.io/docs/languages/python/instrumentation/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-04"
   ]
  },
  {
   "id": "ginf-otel-05",
   "t": "obs",
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "q": "An alert says errors are up. In Datadog's Log Explorer you want the checkout service's error logs whose attribute `http.status_code` is 503. Which query fits?",
   "o": [
    "`@service:checkout @status:error http.status_code:503`",
    "`service=checkout AND status=error AND http.status_code=503`",
    "`service:checkout status:error @http.status_code:503`",
    "`checkout error 503`, because free text searches every attribute"
   ],
   "a": [
    2
   ],
   "e": "In Datadog's search syntax, reserved attributes such as `service` and `status` are written without `@`, other attributes take an `@` prefix, and a space means AND. Free text searches the message and a few fields, not every attribute; `*:503` would search all attributes.",
   "w": [
    "It has the prefixes backwards: reserved attributes take no `@`, and other attributes need one.",
    "The syntax is `key:value` with a colon, not `=`.",
    "",
    "Free text looks at the message and some fields, so a 503 held only in an attribute can be missed."
   ],
   "s": "https://docs.datadoghq.com/logs/explorer/search_syntax/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-05"
   ]
  },
  {
   "id": "ginf-otel-06",
   "t": "sre",
   "topics": [
    "sre",
    "obs"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "solutions": "more"
   },
   "q": "An SRE runs three Collector instances behind a round-robin load balancer, each with the same tail sampling policy that keeps traces with errors. Kept error traces often lack spans from some services. What is the fix?",
   "o": [
    "Raise `num_traces`, so each instance holds more traces",
    "Put a first layer of Collectors with the load balancing exporter, which sends all spans of a trace to the same tail sampling instance",
    "Change the policy from `status_code` to `probabilistic`",
    "Lower `decision_wait`, so each instance decides before spans move on"
   ],
   "a": [
    1
   ],
   "e": "The tail sampling processor needs every span of a trace on the same Collector instance. Round robin spreads one trace over three instances, and each decides on its own fragment. The processor's README suggests two layers: the load balancing exporter in front, which routes by trace ID, and the tail samplers behind it.",
   "w": [
    "More room helps when traces are evicted for lack of memory; it does not bring the missing spans to the right instance.",
    "",
    "A probabilistic policy also decides per instance, and it would stop keeping every error.",
    "A shorter wait makes it more likely that late spans miss the decision."
   ],
   "s": "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-06"
   ]
  },
  {
   "id": "ginf-proxy-01",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "more"
   },
   "q": "A tester set the iPhone's Wi-Fi proxy to Charles and installed the Charles certificate from `chls.pro/ssl`. Now every HTTPS page in Safari shows a certificate warning, and the app's calls fail. What step is missing?",
   "o": [
    "Turn on full trust for the Charles root in Settings, General, About, Certificate Trust Settings",
    "Change the proxy port from 8888 to 443, so HTTPS goes through",
    "Turn off SSL proxying in Charles, because iOS can't use it",
    "Install the certificate again from another computer's Charles"
   ],
   "a": [
    0
   ],
   "e": "Apple says a certificate installed with a profile isn't trusted for SSL until you turn on full trust under Certificate Trust Settings. Charles's steps for iOS end with the same switch.",
   "w": [
    "",
    "The port is where Charles listens, and HTTPS already goes through it; changing it does nothing for trust.",
    "SSL proxying works on iOS once the root is trusted; turning it off only hides the bodies.",
    "Each Charles installation makes its own root, so another computer's certificate wouldn't match this Charles."
   ],
   "s": "https://support.apple.com/en-us/102390",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-01"
   ]
  },
  {
   "id": "ginf-proxy-02",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "more"
   },
   "q": "Your team's Android app shows decrypted HTTPS in Charles when you run the debug build. The release build on the same phone fails every call to the same API host while Charles is on. Nothing else changed. Why?",
   "o": [
    "The release build's host is missing from the SSL Proxying list",
    "`debug-overrides` apply only when the app is debuggable, so the release build trusts only system certificates and refuses the Charles root",
    "Release builds can't use a Wi-Fi proxy",
    "The Charles root expired between the two runs"
   ],
   "a": [
    1
   ],
   "e": "Android's network security config ignores `debug-overrides` when `android:debuggable` is false. Apps that target Android 7.0 (API level 24) or higher trust only the pre-installed system certificates by default, so the release build rejects the certificate Charles signed.",
   "w": [
    "The list is about hosts, not builds, and both builds call the same host.",
    "",
    "Both builds use the phone's proxy setting; the release build reaches Charles and then rejects its certificate.",
    "The debug build trusts the same root at the same time, so the root is fine."
   ],
   "s": "https://developer.android.com/privacy-and-security/security-config",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-02"
   ]
  },
  {
   "id": "ginf-proxy-03",
   "t": "webbase",
   "topics": [
    "webbase",
    "web"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "less"
   },
   "q": "A creative runs in a cross-origin iframe on a publisher's page. In Chrome's Console, `document.title` returns the publisher's title, not the creative's. How do you run code inside the creative's frame?",
   "o": [
    "Type `window.parent.document` in the Console",
    "Read `iframe.contentWindow.document` from the main page",
    "Pick the iframe in the Console's JavaScript context drop-down, which starts at `top`",
    "Turn on Preserve log, so the Console keeps the frame's messages"
   ],
   "a": [
    2
   ],
   "e": "Chrome's Console runs code in the context chosen in its JavaScript context drop-down, which is `top`, the main document, by default. Choosing the ad's browsing context lets you inspect and change its DOM. From the main page itself, the same-origin policy gives only very limited access to a cross-origin frame.",
   "w": [
    "`window.parent` points up from a frame; in the main page it is the main page itself.",
    "The same-origin policy blocks reading a cross-origin frame's document from the parent.",
    "",
    "Preserve log keeps messages across page loads; it does not change where your code runs."
   ],
   "s": "https://developer.chrome.com/docs/devtools/console/reference",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-03"
   ]
  },
  {
   "id": "ginf-proxy-04",
   "t": "websec",
   "topics": [
    "websec",
    "webbase"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "q": "After a security review, a merchant's checkout sends the header below. The Spreedly script loads, but the card number and CVV fields are blank boxes, and the Console reports a CSP violation. What fixes it?",
   "x": "Content-Security-Policy: script-src 'self' https://*.spreedly.com/; frame-src 'self'",
   "o": [
    "Add `frame-ancestors https://*.spreedly.com/` to the checkout page",
    "Remove `'self'` from `script-src`",
    "Ask Spreedly to send `X-Frame-Options: deny` on its frames",
    "Add `https://*.spreedly.com/` to `frame-src`, so the page may load Spreedly's iframes"
   ],
   "a": [
    3
   ],
   "e": "`frame-src` lists the sources a page may load iframes from, and an iframe from anywhere else is blocked. The header allows Spreedly's script but only the page's own origin for frames. Spreedly asks merchants to include `https://*.spreedly.com/` as a valid domain for its iFrame.",
   "w": [
    "`frame-ancestors` says who may embed the checkout page, not what the page may embed.",
    "The script already loads; removing `'self'` would block the merchant's own scripts.",
    "That header would forbid framing Spreedly's pages at all.",
    ""
   ],
   "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-04"
   ]
  },
  {
   "id": "ginf-proxy-05",
   "t": "api",
   "topics": [
    "api",
    "web"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "q": "A merchant says every payment through one gateway has failed since 9:00, for every card, right after they rotated that gateway's API credentials. Another gateway in the same Spreedly account works. What do you check first?",
   "o": [
    "Ask buyers to try another card, because issuers are declining",
    "One failed transaction's transcript: a gateway reply about authentication or the merchant account points to the new credentials",
    "Retry each failed payment on the same gateway until it goes through",
    "Spreedly's rate limit, because many calls failed at once"
   ],
   "a": [
    1
   ],
   "e": "Spreedly's troubleshooting guide says production issues are almost always about required credentials, and that the best way to debug is the transcript of what Spreedly exchanged with the gateway. It is scrubbed of sensitive data, so you can attach it for the gateway's support. Every card failing on one gateway right after a credential change is a setup error, not a decline.",
   "w": [
    "Declines differ by card and bank; here every card fails on one gateway only, right after a change.",
    "",
    "A setup error fails the same way on every retry.",
    "Nothing points to a rate limit; the failures began with the credential change, on one gateway."
   ],
   "s": "https://developer.spreedly.com/docs/troubleshooting",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-05"
   ]
  },
  {
   "id": "ginf-proxy-06",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "analyst",
    "support"
   ],
   "imp": {
    "analyst": "more",
    "support": "more"
   },
   "q": "Testers say the app's video ads time out only on slow cellular networks. You are in the office on fast Wi-Fi, with the phone already going through Charles. How do you reproduce it?",
   "o": [
    "Map Local the ad response to a saved file",
    "Set a breakpoint on every ad request and wait before pressing Execute",
    "Turn on throttling with a low bandwidth and a high latency",
    "Add a Rewrite rule that puts a `Retry-After` header on the responses"
   ],
   "a": [
    2
   ],
   "e": "Charles can set the bandwidth to any number of bytes a second and the latency to any number of milliseconds, so fast Wi-Fi behaves like a weak network for everything that passes through it.",
   "w": [
    "Map Local answers from a local file, so the delay goes away instead of growing.",
    "A breakpoint holds requests one at a time by hand; it doesn't make the whole connection slow.",
    "",
    "Rewrite changes content, not speed, and the player may ignore that header."
   ],
   "s": "https://www.charlesproxy.com/documentation/proxying/throttling/",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-06"
   ]
  },
  {
   "id": "ginf-cloudcost-01",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "q": "Finance set up a Cost Categories split charge rule that spreads the shared networking account across three teams in proportion to their spend. The split looks right on the cost categories page, but your CUR 2.0 query and Cost Explorer still show the networking account unsplit. Why?",
   "o": [
    "The rule needs 24 hours to process, and then the CUR will show the split",
    "Split charge results appear only on the cost categories page; they do not change Cost Explorer or the CUR, so the split must be repeated in your own model",
    "Split charges work only on tags, and the networking account has no tags",
    "The CUR does not hold amortized cost, and split charges need it"
   ],
   "a": [
    1
   ],
   "e": "AWS says split charge results appear on the cost categories details page and do not appear in, or change, the Cost and Usage Report or Cost Explorer. For showback built on the CUR, apply the same proportional rule in your own SQL or tool.",
   "w": [
    "Waiting does not help: the split never reaches the CUR or Cost Explorer.",
    "",
    "Split charges work on cost category values, and categories can be defined by account, not only by tag.",
    "The CUR has the Savings Plan and reservation columns that amortized cost is built from; the cost type is not why the split is missing."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-01"
   ]
  },
  {
   "id": "ginf-cloudcost-02",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "q": "On November 16 the platform team added the tag `product` to every resource and activated the key. Finance wants all of November allocated by product, so you request a cost allocation tag backfill from November 1. What will November show?",
   "o": [
    "Every November cost allocated by product, because the backfill copies the new tags onto earlier usage",
    "Nothing new, because a backfill only covers months before the current one",
    "An error, because a key can be backfilled only 24 hours after activation",
    "Usage from November 16 on allocated by product; usage from November 1 to 15 still untagged, so it needs an account rule or a documented split"
   ],
   "a": [
    3
   ],
   "e": "A backfill applies the tag key's current activation status to past months, from the first day of the current month or of up to 12 earlier months. It does not add tags to past usage: costs from before a resource had the tag stay untagged.",
   "w": [
    "The backfill changes activation status, not the tags on past usage.",
    "A backfill can start on the first day of the current month.",
    "There is no such wait; the limit is one backfill request at a time, at most once every 24 hours.",
    ""
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-02"
   ]
  },
  {
   "id": "ginf-cloudcost-03",
   "t": "saas",
   "topics": [
    "saas",
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "q": "In Cost Explorer's default view, the platform account shows $87,600 on September 3 for a 1-year All Upfront Savings Plan and almost nothing for it afterwards. Product managers ask why their September cost tripled. Which cost view should the monthly showback use?",
   "o": [
    "Amortized cost, which spreads upfront and recurring commitment fees across the term",
    "Unblended cost, because it matches the invoice line by line",
    "Blended cost, which averages rates across the organization",
    "Net unblended cost, which subtracts discounts"
   ],
   "a": [
    0
   ],
   "e": "Billing data is cash basis, so AWS charges a one-year All Upfront Savings Plan in full in the month you buy it. The amortized view spreads it over the term, so each month carries the hours it covers: $87,600 / 8,760 hours = $10 an hour, about $7,200 in a 30-day month.",
   "w": [
    "",
    "Unblended keeps the whole fee in September, which is the complaint.",
    "Blended cost averages rates across the accounts of an organization; it is not the view that spreads an upfront fee.",
    "Net unblended is cost after discounts; it still shows the fee when it was charged."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-03"
   ]
  },
  {
   "id": "ginf-cloudcost-04",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "q": "Last month's Compute Savings Plan reports show utilization of 100 percent and coverage of 40 percent. Compute usage has been steady for six months, and no migration is planned. What does this tell you?",
   "o": [
    "The plan is too big, and unused commitment is wasted",
    "Coverage under 50 percent means the plan is not being applied, so open a support case",
    "The plan is fully used, but 60 percent of eligible usage still pays on-demand rates, so a further commitment on the steady base may save money",
    "Nothing: utilization is the only number that matters"
   ],
   "a": [
    2
   ],
   "e": "Utilization is the share of the commitment used. Coverage is the on-demand equivalent of covered usage divided by all eligible usage, covered or billed on demand. Full use with low coverage on steady usage is the case for buying more, in steps.",
   "w": [
    "At 100 percent utilization no commitment is wasted.",
    "Low coverage means there is more eligible usage than commitment, not a fault.",
    "",
    "Coverage shows how much eligible usage still pays on-demand rates, so both numbers matter."
   ],
   "s": "https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-cr-metrics.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-04"
   ]
  },
  {
   "id": "ginf-cloudcost-05",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "q": "This Cost Anomaly Detection alert arrives on Thursday morning. What is the best first step?",
   "x": "Anomaly: about $1,850 a day above normal since Tuesday\nRoot cause 1: service EC2 - Other, account data-pipeline-prod, Region us-east-1, usage type NatGateway-Bytes",
   "o": [
    "Buy a Compute Savings Plan to cover the new spend",
    "Ask the owner of data-pipeline-prod what changed on Tuesday, such as a job that now sends its traffic through a NAT gateway",
    "Raise the monitor's threshold so the alert stops",
    "Wait for the month's invoice to confirm the cost"
   ],
   "a": [
    1
   ],
   "e": "Each anomaly lists root causes ranked by dollar impact, by service, account, Region and usage type. Cost Explorer puts NAT gateways under EC2 - Other, and NatGateway-Bytes is data the gateway processed, so find the account's owner and Tuesday's change, then fix it or mark it expected.",
   "w": [
    "A Compute Savings Plan applies to EC2 instance, Fargate and Lambda usage, not to NAT gateway data, and the cause is still unknown.",
    "",
    "A higher threshold hides a real $1,850 a day.",
    "Waiting costs about $1,850 for every day the cause keeps running."
   ],
   "s": "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-05"
   ]
  },
  {
   "id": "ginf-cloudcost-06",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "q": "On a shared EKS node, pod A requests 1 vCPU and uses 0.1, and pod B requests 1 vCPU and uses 1.9. With split cost allocation data, how much vCPU is each pod charged for in that hour?",
   "o": [
    "A 0.1 and B 1.9, by use only",
    "A 1 and B 1, by requests only",
    "A 1 and B 1.9, the larger of request and use",
    "Half the node each, split evenly"
   ],
   "a": [
    2
   ],
   "e": "AWS allocates each pod the maximum of its reserved and used CPU and memory, hour by hour, and prices that from the instance's amortized cost. The OpenCost specification uses the same rule, max(request, usage).",
   "w": [
    "By use alone, pod A pays almost nothing while its request blocks capacity others cannot use.",
    "By requests alone, pod B's use above its request rides free.",
    "",
    "An even split ignores what each pod reserved and used."
   ],
   "s": "https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-06"
   ]
  },
  {
   "id": "ginf-objstore-01",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "web"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "less",
    "support": "less"
   },
   "q": "A customer points boto3 at Backblaze B2 for the first time. Every call fails with an authorization error, while the same code still works on Amazon S3. They copied the keys of the B2 account's master application key. What do you tell them?",
   "o": [
    "Switch to path-style addressing, because B2 refuses the bucket in the host name.",
    "Sign with Signature Version 2, because B2 does not accept SigV4.",
    "Create an application key in B2 and use its key ID and key, because the master application key does not work with the S3-compatible API.",
    "Set the region to `us-east-1`, because B2 accepts no other region."
   ],
   "a": [
    2
   ],
   "e": "Backblaze: the master application key is not supported in the S3-compatible API; create an application key, whose key ID is the access key ID and whose key is the secret. Limit it to the bucket the app needs.",
   "w": [
    "B2 accepts the bucket both in the host name and in the path.",
    "It is the other way round: B2 supports only v4 signatures.",
    "",
    "Backblaze's own guides set the region from the endpoint, such as `us-west-004`."
   ],
   "s": "https://www.backblaze.com/docs/cloud-storage-s3-compatible-app-keys",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-01"
   ]
  },
  {
   "id": "ginf-objstore-02",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "python"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "q": "After a routine upgrade of boto3 from a 1.35 release to a 1.36 release, uploads from a data pipeline to an older S3-compatible store in the company's data center fail with a 400 error that names a checksum header. Uploads to Amazon S3 from the same code still work. What is the best fix?",
   "o": [
    "Set `request_checksum_calculation` and `response_checksum_validation` to `when_required` for that store's profile, and plan the store's upgrade.",
    "Pin boto3 at the 1.35 release for good, so the pipeline never sends new headers.",
    "Turn on path-style addressing for the store.",
    "Switch the client to Signature Version 2."
   ],
   "a": [
    0
   ],
   "e": "boto3 1.36.0 made checksums on uploads and checks on downloads the default. AWS documents `WHEN_REQUIRED` as the way to add a checksum only when the operation requires one, and the boto3 announcement warned that third-party services may lag behind new defaults.",
   "w": [
    "",
    "Pinning works today but freezes security fixes; the setting keeps the new SDK and turns off only the optional checksums.",
    "Addressing style decides where the bucket name goes, not which headers are sent.",
    "boto3 lists Signature Version 2 for S3 as deprecated, and the error names a checksum header, not the signature."
   ],
   "s": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-02"
   ]
  },
  {
   "id": "ginf-objstore-03",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "less",
    "support": "less"
   },
   "q": "A media customer stores 100 TB, and its viewers download about 300 TB a month. They compare storage providers only by the price per terabyte stored. What do you point out first?",
   "o": [
    "Storage price is the whole bill for object storage; requests and downloads are free everywhere.",
    "They should move to MinIO, which costs nothing.",
    "They should choose the provider with the most regions.",
    "Many services bill downloads (egress) and requests separately, and here downloads are three times the data stored, so compare the whole monthly bill."
   ],
   "a": [
    3
   ],
   "e": "Amazon S3 bills storage, requests and data sent out to the internet, and Cloudflare R2 bills nothing for egress. With 300 TB going out a month, egress can decide the choice; Cloud cost: allocation, commitments and egress works out a B2 against S3 bill.",
   "w": [
    "Amazon S3 bills requests and data out to the internet as well as storage.",
    "MinIO moves the cost to your own servers, drives, power and staff, and it is not free to run.",
    "The number of regions does not change this bill; the download volume does.",
    ""
   ],
   "s": "https://aws.amazon.com/s3/pricing/",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-03"
   ]
  },
  {
   "id": "ginf-objstore-04",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "storage"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "q": "In December 2026 a team plans MinIO on premises for sensitive data. Their draft says: 16 drives, parity EC:2 for more space, and the latest prebuilt binary from the old release page. What is the biggest problem?",
   "o": [
    "MinIO cannot put 16 drives in one erasure set.",
    "Both choices: MinIO's AIStor docs require parity EC:3 or higher in production, and the community edition is now source only, with the old prebuilt binaries no longer updated.",
    "MinIO does not speak the S3 API, so their tools will not work.",
    "Erasure coding needs exactly half of the drives as parity."
   ],
   "a": [
    1
   ],
   "e": "MinIO's erasure coding docs, now written for AIStor, say production deployments must use EC:3 or higher. The README says the community edition is distributed as source code only and the legacy binaries will not receive updates; the repository was archived on April 25, 2026.",
   "w": [
    "Erasure sets hold 2 to 16 drives by default, so 16 is fine.",
    "",
    "MinIO is S3 API compatible.",
    "Parity can be set anywhere from 0 to half of the erasure set."
   ],
   "s": "https://docs.min.io/aistor/operations/core-concepts/erasure-coding/",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-04"
   ]
  },
  {
   "id": "ginf-objstore-05",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "web"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "q": "A customer's backup tool uses virtual-hosted-style URLs, and its bucket names have dots, such as `logs.example.com`. HTTPS calls fail with a certificate error. What fixes it with the least work?",
   "o": [
    "Rename every bucket to remove the dots.",
    "Turn off certificate checks in the tool.",
    "Switch the tool to path-style addressing, so the bucket goes in the path and the host name matches the certificate.",
    "Sign the requests with Signature Version 4A."
   ],
   "a": [
    2
   ],
   "e": "A wildcard TLS certificate matches only bucket names without dots in a virtual-hosted host name. Path style keeps one fixed host name, such as `s3.us-west-004.backblazeb2.com`, and puts the bucket in the path; boto3 calls the setting `addressing_style`.",
   "w": [
    "It works, but it means copying all the data to new buckets; path style fixes it in the configuration.",
    "Turning off certificate checks opens the traffic to interception.",
    "",
    "SigV4A changes how requests are signed, not which host name the certificate must match."
   ],
   "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-05"
   ]
  },
  {
   "id": "ginf-distsql-01",
   "t": "databases",
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "q": "A YugabyteDB cluster has replication factor 3, with one copy of every tablet in each of 3 zones. One zone goes dark. What happens to the tablets whose leader was in that zone?",
   "o": [
    "They stop taking writes until the zone comes back, because every tablet has lost a copy.",
    "The two copies left elect a new leader about 3 seconds after the heartbeats stop, and reads and writes go on.",
    "The followers keep taking writes without a leader and merge them when the zone returns.",
    "Each tablet switches to asynchronous copying, so a write needs only one copy until the zone returns."
   ],
   "a": [
    1
   ],
   "e": "Two copies of three are still a majority, so Raft elects a new leader. A follower calls an election after 6 missed heartbeats of 500 ms, and Yugabyte gives 3 seconds as the recovery time for a zone outage. One more failure now would leave no majority.",
   "w": [
    "Two copies of three are a majority, so Raft keeps going.",
    "",
    "Raft never takes writes without a leader; a write needs the leader and a majority.",
    "Raft has no asynchronous mode; every write needs a majority of the copies."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-01"
   ]
  },
  {
   "id": "ginf-distsql-02",
   "t": "databases",
   "topics": [
    "databases",
    "linux"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "q": "In a 3-server YugabyteDB cluster, one YB-TServer shuts itself down a few minutes after every restart. The other two are fine. That server was built by hand last week, outside the usual image. What do you check first?",
   "o": [
    "Free disk space on the server's data drive.",
    "Move the tablet leaders off it with `yb-admin master_leader_stepdown`.",
    "Its time sync, with `chronyc tracking`, because YugabyteDB shuts down a server whose clock skew passes `max_clock_skew_usec`.",
    "Raise `max_clock_skew_usec` on all servers so this one stays up."
   ],
   "a": [
    2
   ],
   "e": "YugabyteDB shuts down a YB-TServer or YB-Master when it detects clock skew larger than `max_clock_skew_usec` (500 ms by default). A server built outside the image may lack the chrony setup the others have. Fix its time source, then restart it.",
   "w": [
    "A disk check is fine later, but one hand-built server that fails on a timer points to its clock first.",
    "That command moves the YB-Master leader, not tablet leaders, and it does not fix the clock.",
    "",
    "A larger value hides the drift and widens the window of uncertain reads for every query; fix the clock instead."
   ],
   "s": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-02"
   ]
  },
  {
   "id": "ginf-distsql-03",
   "t": "databases",
   "topics": [
    "databases",
    "sql"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "q": "A SingleStore customer says a join of two tables is slow. Here is the plan; read it from the bottom up. What does it tell you?",
   "x": "EXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1",
   "o": [
    "The rows of `ct` are hashed again on `b` and sent to other leaves, because `ct` is stored by `a`; sharding `ct` on `b`, or a small reference table on the other side, would make the join local.",
    "`t` has no index on `id`, so every leaf scans all of `t`; add an index on `t.id`.",
    "The aggregator sorts the whole result; drop the sort to speed it up.",
    "`ct` is a rowstore table in memory, and it must be written to disk before the join."
   ],
   "a": [
    0
   ],
   "e": "`Repartition ... AS r0 shard_key:[b_2]` means SingleStore redistributes `ct` so it is hash-partitioned on the join column. That happens because the shard key of `ct` is `a`. Tables joined on their shard keys join locally, with no data movement.",
   "w": [
    "",
    "`IndexSeek db1.t, PRIMARY KEY (id)` shows the lookup already uses the primary key.",
    "There is no sort in the plan: no `ORDER BY` and no `GatherMerge`. `Repartition` moves rows; it does not sort them.",
    "`ColumnStoreScan` shows that `ct` is a columnstore table."
   ],
   "s": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-03"
   ]
  },
  {
   "id": "ginf-distsql-04",
   "t": "databases",
   "topics": [
    "databases",
    "sql"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "q": "An `orders` table in YugabyteDB YSQL takes heavy inserts all day. Most queries ask for one customer's orders from the last week. Which primary key fits best?",
   "o": [
    "`PRIMARY KEY (created_at ASC)`",
    "`PRIMARY KEY (order_id HASH)`",
    "`PRIMARY KEY (created_at HASH)`",
    "`PRIMARY KEY (customer_id HASH, created_at DESC)`"
   ],
   "a": [
    3
   ],
   "e": "Hashing on the customer spreads the inserts over all tablets, and rows that share a customer are stored in order of `created_at`, so one customer's week is one short ordered read. YSQL hashes the HASH columns and keeps rows with the same hash columns in the order of the range column.",
   "w": [
    "Range sharding on a time that only grows sends every new insert to the last tablet, a hot spot.",
    "Writes spread well, but nothing in the key finds one customer's week, so the query asks every tablet.",
    "Hashing a time spreads the writes, but a time range then needs every tablet, because hash sharding makes range queries inefficient.",
    ""
   ],
   "s": "https://docs.yugabyte.com/stable/api/ysql/the-sql-language/statements/ddl_create_table/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-04"
   ]
  },
  {
   "id": "ginf-distsql-05",
   "t": "databases",
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "q": "A bank runs YugabyteDB and must not lose a committed payment if a whole region fails. It accepts slower writes. Which setup fits?",
   "o": [
    "Two clusters with xCluster replication in one direction.",
    "One cluster stretched over three regions, with replication factor 3 and one copy in each region.",
    "One cluster in one region, with read replicas in a second region.",
    "Two clusters with xCluster replication in both directions."
   ],
   "a": [
    1
   ],
   "e": "In a stretched cluster every write waits for a majority of copies across regions, so a lost region loses nothing committed; the price is a round trip to another region on every write. xCluster is asynchronous and loses the changes not yet copied.",
   "w": [
    "xCluster is asynchronous; its lag, typically under a second, is lost in a disaster.",
    "",
    "Read replicas copy asynchronously and do not vote in Raft; they speed up far reads but do not protect writes.",
    "Both directions are still asynchronous, and conflicting writes are settled by last writer wins."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-05"
   ]
  }
 ]);
