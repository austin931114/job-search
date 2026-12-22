# Fact checks behind `research/24-web-fundamentals-interviews-2026-12-22.md`

Checked on 2026-12-22. In a research run, three separate AI reviewers each tried to disprove a claim by reading its source. A claim was rejected if at least two of them succeeded. Two checks stopped early on a usage limit, so two claims have two votes.

**23 claims held, 2 were rejected.** These are the 25 claims the run picked out of 125. One AI reviewer checked the other facts in the guide against saved copies of the cited pages.

## Rejected as worded

| Claim | What the guide says instead |
|---|---|
| Browsers apply the same-origin policy to script-initiated requests such as fetch() and XMLHttpRequest. When a CORS check fails, the page's JavaScript learns only that an error occurred, and the specific reason appears only in the browser's console. ([source](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)) | The page's JavaScript gets only a generic error. The reason shows in the console, and in Chrome also in the Network panel (since version 88) and the Issues tab (since version 92). "Only in the console" was wrong. |
| In the Chrome DevTools Network panel, the Status column does not always show an HTTP status code. It shows "CORS error" when a request failed because of CORS, "(blocked:origin)" for requests with misconfigured headers (hovering gives a hint about what went wrong), and "(failed)" followed by an error message. ([source](https://developer.chrome.com/docs/devtools/network/reference)) | "CORS error" in the Status column is right. "(blocked:origin)" doesn't mean misconfigured headers, so the guide leaves it out. |

## Held

| Claim | Votes that it holds | Source |
|---|---|---|
| The Cloudflare posting asks for a structured troubleshooting approach: isolating variables, comparing environments, and reading logs, stack traces, and error messages to find root causes. | 3 of 3 | [link](https://job-boards.greenhouse.io/cloudflare/jobs/8329741) |
| Cloudflare's posting for Technical Support Engineer, Developer Platform (a hybrid role in Austin, Texas) lists a strong understanding of HTTP(S), DNS, SSL/TLS, caching, and how requests flow from client to edge to origin. It appears under the heading "Desirable Skills, Knowledge, and Experience", so it is evidence of what the employer wants, not of actual interview questions. | 3 of 3 | [link](https://job-boards.greenhouse.io/cloudflare/jobs/8329741) |
| A listed core duty is fault isolation: using logs, stack traces, and API usage patterns to decide whether an error comes from the customer's code, OpenRouter's own infrastructure, or an upstream provider. This supports practicing 'works here, fails there' and 'fails only sometimes' scenarios. | 3 of 3 | [link](https://builtin.com/job/enterprise-support-engineer-west-coast/11135773) |
| The same Cloudflare posting names curl, dig, openssl, and Git as command-line tools, plus browser developer tools, that candidates should be comfortable using. It does not mention HAR files by name. | 3 of 3 | [link](https://job-boards.greenhouse.io/cloudflare/jobs/8329741) |
| The Cloudflare posting asks for familiarity with REST APIs, JSON, authentication headers, and basic SQL. "Authentication headers" is its only authentication topic: it does not name OAuth, OpenID Connect, SAML, SSO, JWTs, or SCIM. It also does not name CORS, webhooks, rate limits, load balancers, or proxies. | 3 of 3 | [link](https://job-boards.greenhouse.io/cloudflare/jobs/8329741) |
| The role expects the support engineer to confirm bugs by building minimal reproduction scripts in TypeScript, Python, or curl before involving the engineering team. | 3 of 3 | [link](https://builtin.com/job/enterprise-support-engineer-west-coast/11135773) |
| Okta's own example of Developer Support work is a 401 Unauthorized error thrown by code that uses its OIDC Middleware. The engineer helps debug the error and checks the configuration. | 3 of 3 | [link](https://support.okta.com/help/s/article/the-role-of-a-developer-support-engineer-at-okta) |
| Okta's official description of its Developer Support Engineer (DSE) role lists OAuth 2.0 and OpenID Connect support as a core part of the job: debugging authentication flows, understanding grant types, and configuring tokens. This is evidence of job scope only. The page says nothing about interviews, hiring, or required skills. | 3 of 3 | [link](https://support.okta.com/help/s/article/the-role-of-a-developer-support-engineer-at-okta) |
| OpenRouter's Enterprise Support Engineer posting (remote US, late 2026) requires deep familiarity with REST APIs, HTTP status codes, Server-Sent Event streaming, OAuth and Bearer token authentication, and Postman or cURL. This is job posting evidence for rating those topics as More important for support engineering roles. | 3 of 3 | [link](https://builtin.com/job/enterprise-support-engineer-west-coast/11135773) |
| PostHog's technical interview for Technical Support Engineers usually lasts 45 minutes, has no live coding, and consists mostly of realistic support scenarios that the candidate talks through out loud. | 3 of 3 | [link](https://posthog.com/handbook/people/hiring-process/support-hiring) |
| HTTP 401 Unauthorized really means unauthenticated: the request lacks valid credentials. 403 Forbidden means the server understood the request and refuses it. | 2 of 2 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) |
| 502 Bad Gateway and 504 Gateway Timeout are both sent by a server acting as a gateway: 502 means it got an invalid response, while 504 means it could not get a response in time. 500 Internal Server Error, by contrast, is a generic error used when the server cannot find a more appropriate 5XX code. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) |
| PostHog says it looks for support engineers who can work across code, SQL, APIs, and systems. The page names no narrower web topic (it does not mention HTTP, CORS, TLS, DNS, OAuth, SAML, webhooks, curl, or HAR files) and says other skills are listed in the job description. It is therefore evidence that APIs and SQL are in scope, not evidence for tagging individual web topics. | 2 of 2 | [link](https://posthog.com/handbook/people/hiring-process/support-hiring) |
| 429 Too Many Requests means the user sent too many requests in a given amount of time (rate limiting). 503 Service Unavailable means the server is not ready to handle the request, commonly because it is down for maintenance or overloaded. MDN says 503 should be used for temporary conditions, should if possible carry a Retry-After header with the estimated recovery time, and should usually not be cached. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) |
| SCIM troubleshooting is a core part of the Okta Developer Support Engineer role. It covers provisioning, authentication, and connectivity errors between Okta and downstream applications. | 3 of 3 | [link](https://support.okta.com/help/s/article/the-role-of-a-developer-support-engineer-at-okta) |
| A cross-origin request avoids a CORS preflight only if it meets every 'simple request' condition. These include: method GET, HEAD or POST; no manually set headers beyond the CORS-safelisted ones; and a Content-Type of application/x-www-form-urlencoded, multipart/form-data or text/plain. Otherwise, for example when an Authorization header is present, the browser first sends an OPTIONS request. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) |
| For credentialed cross-origin requests (for example, ones that send cookies), the server must return an explicit origin. If it answers with Access-Control-Allow-Origin: *, the browser blocks access to the response and reports a CORS error in the devtools console. A server that picks the allowed origin dynamically from an allowlist should also send Vary: Origin. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) |
| By default, Chrome DevTools exports a sanitized HAR file that leaves out Cookie, Set-Cookie and Authorization headers. | 3 of 3 | [link](https://developer.chrome.com/docs/devtools/network/reference) |
| In the Chrome DevTools Timing tab, the DNS lookup and Initial connection phases (the latter covers TCP handshakes or retries plus SSL negotiation) appear only when a new lookup or connection is needed. Waiting for server response (TTFB) includes one round trip of latency plus the time the server took to prepare the response. Queueing can mean the limit of six open TCP connections per origin was reached, which applies only to HTTP/1.0 and HTTP/1.1. | 3 of 3 | [link](https://developer.chrome.com/docs/devtools/network/reference) |
| When a cached response is stale, the client can revalidate it by sending the stored ETag in If-None-Match. The server answers 304 Not Modified with no body if the ETag still matches, or 200 OK with the latest version if it does not. If both If-None-Match and If-Modified-Since are sent, If-None-Match takes precedence. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) |
| SameSite=None is the cookie setting that sends a cookie on both cross-site and same-site requests, and it must be paired with the Secure attribute. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie) |
| A login cookie alone does not keep a personalized response out of a shared cache such as a proxy or CDN. To limit storage to the user's own private (browser) cache, the server must send Cache-Control: private. If personalized content is stored in a shared cache, other users may be able to retrieve it. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) |
| Cache-Control: no-cache does not stop a response from being stored. It only blocks reuse until the stored copy is revalidated. no-store is the directive that prevents storage, and it does not delete a copy already stored for the same URL. | 3 of 3 | [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) |

## Tested on 2026-12-22

| What | Result |
|---|---|
| Certificate failures on the public badssl.com pages, macOS curl 8.14.1 | Expired, wrong name, self-signed and untrusted root: exit 60. Incomplete chain: exit 0, status 200 |
| The same pages, Python 3.12 | Error codes 10, 62, 18, 19 and 20 |
| `openssl s_client` on the wrong-name page (LibreSSL 3.3.6) | "Verify return code: 0 (ok)". This build has no `-verify_hostname` |
| Certificates sent | Incomplete chain page: 1. Healthy page: 3 |
| GitHub API | Bad token: 401 with no WWW-Authenticate header. No User-Agent: 403. With one: 200. Preflight: 204 |
| `curl -L` with a POST body | 301, 302 and 303 become GET. 307 and 308 stay POST |
| curl exit codes | Name 6, refused 7, timeout 28, TLS 35, empty reply 52. A 500 gives 0, or 22 with `-f` |
| Paging loop, 250 rows, pages capped at 100 | Following next: 250 rows. Asking for 500 and stopping at a short page: 100 rows |
| Offset paging, 100 rows, pages of 10, newest first | Two inserts: 2 repeats. Two deletes: 2 missing rows |
| Webhook signature after a JSON round trip | Broken for a compact body, for "Zoë" and for 10.50. Kept only for a body that already had Python's spacing |
| Webhook signature after reading UTF-8 bytes as Latin-1 text and writing UTF-8 | Kept for plain English, broken for "Zoë" |
| Sampling numbers | 20 clean tries at a 10% failure rate: 12%. For a 95% chance of one failure: 29 tries at 10%, 299 at 1% |
| Every Python and Bash snippet in the guide | Python ran and gave the expected output. Bash passed a syntax check |

## Corrected while writing

- **Webhook scenario.** The research draft said that parsing and rewriting JSON breaks only events with accents. The test showed it breaks every compact body, so the scenario now uses a text encoding mistake that really does spare plain English.
- **"Invalid audience" in SAML.** The draft said the message names a different app. GitLab's page describes a disagreement about the identifier between the two sides.
- **`Vary: Origin`.** MDN says a server should send it, not must.
- **Left out.** Browser and Apache cache tests from the research run that were not repeated.

## Not verified

- Okta's role page loads by script. Its quotes rest on the votes above.
- Glassdoor refuses automated reads, so its four links were not opened. They come from search summaries.
- Dropbox's careers page refuses automated reads. Its quote comes from the public job feed.

## Posting counts

`posting-term-counts.csv` has one row per posting: 75 support and 562 other customer-facing, with a link and a 0 or 1 for each term. Source: 332 public Greenhouse, Ashby and Lever boards listed on 2026-12-22. 275 were read, 49 returned 404 and 8 were duplicates. Hardware makers, managers and software developers were removed. Matching is by keyword, so a posting can be counted for a passing mention.
