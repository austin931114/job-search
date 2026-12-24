# Web fundamentals for support and customer-facing engineering interviews

Checked on 2026-12-22, for entry and mid level roles in Northern Virginia and remote US.

**Update 2026-12-23.** The tags below are for support jobs in general. On the site, the support role is aimed first at the AWS Support Engineer II job, so five topics there are now More important: TLS and certificates, and DNS (7 and 12 of the 20 AWS support interview reports counted in research note 25 name them), OpenID Connect and JWTs, and SAML and single sign-on (the Support Engineer II posting prefers knowledge of authentication, authorization and single sign-on), and rate limits, retries and idempotency (you can't troubleshoot an API without it). Seven practice questions under them (Q1 of TLS, Q2 of DNS, Q1 and Q2 of rate limits, Q1 and Q3 of OpenID Connect, Q1 of SAML) and four quiz questions were raised too. The fix for case S29 now separates the usage tier's cap from a limit the customer set. The details are in `research_notes/Support infra prep verification/web-api.md`.

## The short version

- **Troubleshooting is the skill, and the web is the subject.** 45 of the 47 employers with US support openings I counted ask for troubleshooting. Where an employer describes the interview, you talk through a realistic case or fix something live ([PostHog][posthog], [GitLab][gitlab-int]).
- **Learn seven things first:** a routine you can say out loud, status codes by who sends them, the parts of a request, curl, API keys with 401 and 403, logs, and a small Python script that reproduces a fault. The full order is [at the end](#the-20-things-to-learn-first).
- **Named web topics are rarer than study guides suggest.** Of those 47 employers, 12 name SSO or SAML, 9 name DNS, 7 name TLS, 3 name caching and 2 name webhooks. None names CORS, cookies or pagination. They still explain many "it works here but not there" cases, so learn the core idea of each.
- **The type of employer changes the order.** CDN and hosting companies care about TLS, DNS and caching. LLM API companies care about streaming and rate limits. Enterprise software companies care about SAML and SCIM. Payment companies care about webhooks and idempotency.
- **The two support interview guides I could read don't describe puzzle-style coding.** PostHog says "There is no live coding" ([guide][posthog]). GitLab sets a take-home assessment and a terminal session, and tells you to check that your scripts run ([guide][gitlab-int]).

## How to read this

Each topic and question has one tag:

- **More important:** asked in most interviews for this role family.
- **Less important:** asked sometimes.
- **Can skip:** rare.

Nobody publishes how often each question comes up, so every tag is my judgment. Each one names what it rests on: job postings, an employer's own guide, official support pages that show customers hitting the problem ("vendor docs"), or judgment alone. My rule: a topic is More important if about a third of the 47 support employers name it, if employer guides describe it, or if you can't troubleshoot an API without it. "9 of 47" always means support employers in my count.

Each topic has three levels. Level 1 is the idea and an answer you can say in 60 seconds. Level 2 is what you need for follow-up questions, including how to debug the topic with curl, browser developer tools (DevTools) and HAR files. Level 3 is edge cases and exact numbers, so read it last.

A sentence with no link is my own reasoning, arithmetic or advice. "Tested" means I ran it on 2026-12-22 with macOS curl 8.14.1 and Python 3.12. All practice questions are original, and the companies in them are invented.

**How it was checked.** For 25 of the main claims, three separate AI reviewers tried to disprove each one from its source. 23 held. Two failed as worded and are corrected here ([list](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/web-fundamentals-2026-12-22/fact-checks.md)). One AI reviewer checked the other facts against saved copies of the cited pages.

**Contents**

- [What the evidence says](#what-the-evidence-says)
- Method: [1. A troubleshooting routine](#1-a-troubleshooting-routine)
- HTTP: [2. Methods and status codes](#2-http-methods-and-status-codes), [3. Headers and cookies](#3-headers-and-cookies), [4. Caching](#4-caching), [5. CORS](#5-cors)
- The path: [6. TLS and certificates](#6-tls-and-certificates), [7. DNS](#7-dns), [8. CDNs, proxies and load balancers](#8-cdns-proxies-and-load-balancers)
- APIs: [9. REST and pagination](#9-rest-apis-and-pagination), [10. Rate limits, retries and idempotency](#10-rate-limits-retries-and-idempotency), [11. Webhooks](#11-webhooks)
- Sign-in: [12. API keys and OAuth](#12-api-keys-oauth-and-401-versus-403), [13. OpenID Connect and JWTs](#13-openid-connect-and-jwts), [14. SAML and SSO](#14-saml-and-single-sign-on), [15. SCIM](#15-scim)
- Tools: [16. curl, DevTools and HAR files](#16-curl-devtools-and-har-files)
- Practice: ["Works here, fails there"](#scenarios-1-to-15-works-here-fails-there), ["Fails only sometimes"](#scenarios-16-to-30-fails-only-sometimes)
- [What I could not confirm](#what-i-could-not-confirm)
- [The 20 things to learn first](#the-20-things-to-learn-first)

## What the evidence says

### Job postings

I read 27,860 postings on 275 public Greenhouse, Ashby and Lever job boards on 2026-12-22. I kept 75 US support engineer postings at 47 employers. To compare, I kept 562 postings at 139 employers for other customer-facing engineers, mostly forward deployed, solutions, sales and implementation engineers. The list with links is in [`research_notes/web-fundamentals-2026-12-22/posting-term-counts.csv`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/web-fundamentals-2026-12-22/posting-term-counts.csv).

The table counts employers that name the topic at least once.

| Named in the posting | Support (of 47) | Other customer-facing (of 139) |
|---|---|---|
| Troubleshooting or debugging | 45 | 70 |
| APIs, any wording | 28 | 90 |
| Python | 28 | 74 |
| Logs | 27 | 19 |
| AWS, Azure or Google Cloud | 25 | 63 |
| Networking, any wording | 25 | 33 |
| Linux | 24 | 18 |
| Kubernetes or Docker | 23 | 41 |
| SQL | 20 | 40 |
| JavaScript or TypeScript | 20 | 51 |
| Reproducing issues | 18 | 6 |
| HTTP, DNS, TLS or TCP by name | 17 | 10 |
| Authentication, any wording | 16 | 27 |
| LLMs or generative AI | 16 | 68 |
| REST | 14 | 22 |
| SSO or SAML | 12 | 14 |
| OAuth or OpenID Connect | 11 | 13 |
| HTTP | 9 | 3 |
| DNS | 9 | 5 |
| TLS or SSL | 7 | 4 |
| Load balancing | 7 | 2 |
| SCIM | 4 | 7 |
| Caching | 3 | 4 |
| Rate limits | 3 | 4 |
| Webhooks | 2 | 19 |
| curl | 2 | 0 |
| Retries or idempotency | 1 | 6 |
| Proxies | 1 | 2 |
| Postman | 1 | 2 |
| CDN | 1 | 1 |
| JWT | 1 | 1 |
| Browser tools or HAR files | 1 | 0 |
| Pagination | 0 | 2 |
| CORS, cookies | 0 | 0 |

The count matches keywords on one day. It misses employers that run their own job sites, such as Amazon and Microsoft. 19 of the 75 support postings are senior. Three require US citizenship or a security clearance: the federal support roles at Databricks, Dragos and Tines. A separate count by the research run, on 57 boards and 25 support employers, gave a similar order.

Four postings show the range:

- **Cloudflare, developer platform support** (hybrid): "Strong understanding of HTTP(S), DNS, SSL/TLS, caching, and how web requests flow between clients, edge networks, and origin servers", plus "curl, dig, openssl, and Git, as well as browser developer tools" ([posting][cf-dev]).
- **OpenRouter, enterprise support** (remote US, West Coast hours): "deep familiarity with RESTful APIs, HTTP status codes, Server-Sent Event streaming, authentication methods (OAuth, Bearer tokens), and tools like Postman or cURL" ([posting][openrouter-job]).
- **Anthropic, support engineer:** "hands-on experience troubleshooting SSO, SAML, OAuth, and enterprise authentication flows" ([posting][anthropic-job]).
- **Dropbox:** reading "HTTP status codes, request identifiers, browser network details, or logs" ([posting][dropbox-job]).

### What employers publish about the interview

| Employer and role | What it says |
|---|---|
| GitLab, support engineer | A take-home assessment with 6 calendar days. Then a 90-minute technical interview with "live break-fix/bug-fix scenarios, as well as customer scenarios" in a Bash terminal. It suggests practising Linux, SSH, PostgreSQL and Git, and lets you use Google during the interview ([guide][gitlab-int]). |
| PostHog, technical support engineer | 45 minutes. "There is no live coding. Most of it is hands-on: we share a few realistic support scenarios and you talk us through how you'd handle them." The last stage is a paid full day, 1,000 USD ([guide][posthog]). |
| Veeva, product support engineer | A talk with the hiring manager, "A practical case exercise", and a talk with a senior leader ([posting][veeva-job]) |
| Handshake, contract support specialist | "a live exercise where we will assess your troubleshooting skills as you share your computer screen and navigate a prompt" ([posting][handshake-job]) |
| Glean, designated technical support engineer | "a brief AI-focused exercise or discussion" as part of the process ([posting][glean-job]) |
| Okta, developer support | A page about the job, not the interview. Staff "assist in debugging authentication flows, understanding grant types, and configuring tokens" ([role page][okta-role]). |

### Candidate reports

These are thin, and no tag rests on them. Glassdoor blocks automated reading, so I saw them only as search summaries. They are anonymous and self-reported.

- **Atlassian, technical support, November 2025:** REST APIs, SQL, networking, SSO and SAML, front-end troubleshooting and scenario questions ([Glassdoor][gd-atlassian]).
- **Okta, technical support, September 2025:** DNS, DHCP, SAML, OAuth and general debugging ([Glassdoor][gd-okta]).
- **Skypoint, internship, April 2026:** a troubleshooting method, DNS, HTTP and TCP ([Glassdoor][gd-skypoint]).
- **GitLab, undated:** an assessment, a recruiter call, then troubleshooting scenarios ([Glassdoor][gd-gitlab]).

One support manager's blog from 2023 describes a timed command-line exercise and then a session where the candidate critiques old support tickets ([blog][supportnotes]). I found no 2025 or 2026 report that names CORS.

## 1. A troubleshooting routine

**More important.** Rests on postings (45 of 47) and on both employer guides, which describe scenario interviews ([PostHog][posthog], [GitLab][gitlab-int]).

### Level 1: the core idea

Pin it down, compare, find the layer, reproduce it small, explain it.

**Say it in 60 seconds** ("How do you approach a problem you have never seen?")

> First I pin down the symptom: the exact error, one failing example with its time and request ID, who is affected, and what changed. Then I compare a case that works with a case that fails, and change one thing at a time: client, network, account, data, region or time. Next I ask which layer answered. A load balancer's 502 and an application's 500 belong to different owners. I reproduce it with the smallest request I can, usually curl or a few lines of Python. Then I tell the customer what I know, what I don't know yet, and when they will hear from me again.

### Level 2: working depth

Collect six facts before you guess: the exact error text, one failing example with a UTC time, the request ID, who is affected and who isn't, what changed, and how often it fails.

Then walk the path, one test per layer:

| Layer | Question | First test |
|---|---|---|
| Name | Does the name give the right address? | `dig +short NAME` |
| Connection | Can I reach that address and port? | `curl -v`, look for "Connected to" |
| TLS | Is the certificate accepted? | `curl -v`, then `openssl s_client` |
| CDN or proxy | Who wrote this response? | Response headers such as Server, Via and cf-ray |
| Load balancer | Is the error its own? | The load balancer's own error counts |
| Application | Did the request arrive, and what failed? | Logs, searched by request ID |
| Database or outside service | Is something it depends on failing? | Its logs or status page |

**Debug it.** curl tests one request from your machine. DevTools shows what one browser did. A HAR file is how a customer hands you that view. [Topic 16](#16-curl-devtools-and-har-files) covers all three.

Postings ask for the same habits. Cloudflare wants "A structured troubleshooting approach: isolate variables, compare environments, and interpret logs, stack traces, and error messages to pinpoint root causes" ([posting][cf-dev]). PostHog looks for "an engineer who does support", at ease with code, SQL, APIs and systems ([guide][posthog]).

Common follow-ups:

- **"You can't reproduce it."** Make your setup more like theirs, one difference at a time: role, region, client version, payload, time of day. Then ask for `curl -v` output or a HAR file with secrets removed.
- **"When do you escalate?"** At once for data loss or a security problem. Otherwise when you have a small reproduction and the fix is in something you can't change.
- **"How do you tell a customer the fault is in their code?"** Show evidence, not blame. "The request arrives without the Authorization header. Here is the same call with it, and it works."

### Level 3: deep dive

**Let the pattern name the suspect.**

| What the failures share | Suspect first |
|---|---|
| A steady fraction, such as one in four | One bad server out of four |
| Always the same number of seconds | A timeout setting |
| Only large requests | A size limit |
| Only quiet hours | Idle connections being closed |
| Only busy hours | A rate limit, a queue, or slow work before the reply |
| One customer, all users | That customer's configuration |
| One user | That user's role, data or account mapping |
| Started at an exact time | A deploy, an expired certificate or a rotated key |

**Intermittent faults are a sampling problem.** If 10% of requests fail, 20 clean tries in a row still happen 12% of the time (0.9 to the power 20). For a 95% chance of seeing at least one failure you need 29 tries at a 10% failure rate, and 299 at 1%. So "I tried it five times" proves little.

**Request IDs.** Send the time as well as the ID. Cloudflare says its Ray IDs are not guaranteed to be unique ([Cloudflare][cf-ray]). The Claude API returns a request ID that its support team asks for ([Claude API][claude-errors]).

**A good escalation** has the request ID, the UTC time, the exact request with secrets removed, expected and actual results, how often it fails, and what you have ruled out.

### Key terms

- **Minimal reproduction:** the smallest request or script that still fails.
- **Scope:** who and what is affected, and who isn't.
- **Regression:** something that worked before a change.
- **Request ID:** a label that finds one request in the logs.
- **Root cause:** the reason that, once fixed, stops the problem coming back.

### Questions

**Q1. "A customer says your API is down, but your dashboard is green. What do you do first?"** More important. Rests on employer guides.

- *Say:* "I believe them and narrow it. I ask for one failing request with its time, URL, status and request ID. Then I check whether it ever reached us."
- *Then the detail:* No trace in our logs points to DNS, TLS, a company proxy or the CDN. A trace gives you a status and an owner. Either way, say when the next update will come.

**Q2. "You can't reproduce a bug the customer sees every day. What next?"** More important. Rests on postings (18 of 47 name reproducing issues).

- *Say:* "I make my setup more like theirs, one difference at a time, and I ask for evidence from their side while I do it."
- *Then the detail:* Match the role, region, client version, payload and time of day. Work out how many tries you need before a clean run means anything.

**Q3. "Tell me about a time zone bug."** Less important. Judgment.

- *Say:* "A daily job breaks or shifts by one day when it moves to a server that runs on UTC. I send explicit start and end times with an offset."
- *Then the detail:* See the scenario below. Logs, reports and customers often use three different zones, so write UTC in every ticket.

### Common wrong answers

- "It works for me, so it's on their side."
- Changing several things at once.
- Starting with "clear your cache" or "restart it".
- Escalating without one example request.

### Worked scenario: the empty export

A customer's 9 pm export returned the day's rows for months. Since they moved it from an office laptop in Virginia to a cloud server, it returns nothing.

1. Ask what changed. Only the machine.
2. Log the full request from both. The laptop asks for December 20. The server asks for December 21.
3. The server's clock is on UTC. At 9 pm in Virginia on December 20 it is already 2 am on December 21 there.
4. Fix: send explicit start and end times with a UTC offset.
5. Test with a run after 7 pm Eastern, because an afternoon test would pass.

## 2. HTTP methods and status codes

**More important.** Rests on postings: 28 of 47 name APIs, 14 name REST, and OpenRouter and Dropbox name status codes ([OpenRouter][openrouter-job], [Dropbox][dropbox-job]). The pairs to know cold are 401 and 403, 502 and 504, and 429 and 503.

### Level 1: the core idea

The method says what you want. The status code says how it went. The useful question is who sent the code.

**Say it in 60 seconds** ("Explain HTTP methods and status codes")

> HTTP is a request and a response. The method says what I want: GET reads, POST creates or triggers something, PUT replaces, PATCH changes part, DELETE removes. The status code says how it went. 2xx worked. 3xx means look elsewhere or use your cached copy. 4xx means the request was refused as sent. 5xx means the server, or something behind it, failed. My first question is always who sent the code. A 401 means there are no valid credentials. A 403 means the server understood and still says no. A 502 means a gateway got a bad answer from the server behind it, and a 504 means it got no answer in time. A 429 means slow down.

### Level 2: working depth

**Methods.** "Safe" means the request asks for no change. "Idempotent" means sending it twice has the same intended effect as sending it once ([RFC 9110][rfc9110]).

| Method | Typical use | Safe | Idempotent |
|---|---|---|---|
| GET, HEAD | Read. HEAD returns headers only | Yes | Yes |
| OPTIONS | Ask what is allowed. Browsers use it for CORS | Yes | Yes |
| PUT | Replace the whole item | No | Yes |
| DELETE | Remove | No | Yes |
| POST | Create, or trigger an action | No | No |
| PATCH | Change part of an item | No | No, unless the API makes it so ([RFC 5789][rfc5789]) |

A client shouldn't retry a non-idempotent request automatically unless it knows a repeat is harmless ([RFC 9110][rfc9110]).

**Status codes to know.** Meanings are from [RFC 9110][rfc9110] unless another source is linked. The usual causes are from the linked docs or my own judgment.

| Code | Meaning | Usual cause or first check |
|---|---|---|
| 200 OK | It worked | Read the body too. A streamed LLM answer can fail after the 200 ([Claude API][claude-errors]) |
| 201 Created | A new item exists | Its URL is often in the Location header |
| 202 Accepted | Queued, not finished | Look for a status link |
| 204 No Content | Worked, empty body | Python's `r.json()` raises an error on it ([Requests][req-quick]) |
| 301, 308 | Moved for good | Update the URL. 308 keeps the method |
| 302, 307 | Moved for now | 307 keeps the method. After a 302 a client may turn POST into GET |
| 304 Not Modified | Your cached copy is still good | Normal, not an error |
| 400 Bad Request | The server can't process what you sent | Broken JSON, a missing field, or oversized headers at a proxy ([nginx][nginx-core]) |
| 401 Unauthorized | No valid credentials | Header missing, wrong scheme, wrong environment, expired |
| 403 Forbidden | Understood and refused | Role, scope, IP allow list, firewall |
| 404 Not Found | Nothing there, or it won't say | Wrong path, ID or environment. GitHub returns 404 for private items when you aren't properly signed in ([GitHub][gh-trouble]) |
| 405 Method Not Allowed | Right URL, wrong method | Often a redirect turned POST into GET |
| 409 Conflict | Clashes with the current state | A duplicate, or two edits at once |
| 413 Content Too Large | Body over a limit | nginx allows 1 MB by default ([nginx][nginx-core]) |
| 415 Unsupported Media Type | Wrong body format | Form data sent where JSON is expected |
| 422 Unprocessable Content | Readable, but the values are wrong | Validation errors in the body |
| 429 Too Many Requests | Rate limited ([RFC 6585][rfc6585]) | Read Retry-After |
| 500 Internal Server Error | Unhandled error | Application logs |
| 502 Bad Gateway | A proxy got an invalid reply | The server behind it crashed or closed the connection |
| 503 Service Unavailable | Overloaded or in maintenance | May carry Retry-After |
| 504 Gateway Timeout | A proxy got no reply in time | A firewall that drops the packets, a slow query, or a timeout that is too short |

**Rarer codes.** Can skip, but know they exist: 206 part of a file, 303 fetch the result elsewhere with GET, 406 no acceptable format, 407 a proxy wants a login, 408 the server gave up waiting for the request, 410 gone for good, 411 length missing, 412 a precondition failed, 414 URL too long, 501 method not supported at all ([RFC 9110][rfc9110]). 428 and 431 mean a required condition is missing and headers are too large ([RFC 6585][rfc6585]). 451 means blocked for legal reasons ([RFC 7725][rfc7725]). 402 is used for billing problems by some APIs ([Claude API][claude-errors], [OpenRouter][or-errors]).

**Debug it.**

- *curl:* `curl -sS -i URL` shows the status, headers and body. Add `-L` to follow redirects and `-v` to see each step.
- *DevTools:* in the Network panel, read the Status column, or filter with `status-code:502` ([Chrome][chrome-net]).
- *HAR:* each entry has `response.status` and `response.redirectURL` ([HAR format][har-spec]).

### Level 3: deep dive

- **Required headers.** A 401 must include WWW-Authenticate and a 405 must include Allow ([RFC 9110][rfc9110]). Real APIs don't always comply: GitHub's 401 for a bad token had no WWW-Authenticate header (tested).
- **A 403 doesn't prove the caller is known.** Amazon S3 answers 403 for a missing object if you lack permission to list the bucket, and 404 if you have it ([S3][s3-get]).
- **Error caching.** A 429 must not be stored by a cache ([RFC 6585][rfc6585]). A 404 can be cached with no cache headers at all ([RFC 9110][rfc9110]). Cloudflare keeps a cacheable 404 for 3 minutes by default ([Cloudflare][cf-cache-default]). So an old 404 can outlive the fix.
- **502 and 504 aren't exact.** An AWS load balancer returns 502 when a Lambda function runs past its own timeout ([AWS][alb-trouble]).
- **Redirects and POST.** With `curl -L`, a POST became a GET after 301, 302 and 303, and stayed a POST after 307 and 308 (tested).
- **499** is nginx's own code, which proxies built on nginx use too. It means the client hung up first, so it shows up in the log and never reaches the client ([nginx source][nginx-src]).
- **QUERY** is a new method from June 2026: a safe, repeatable request with a body ([RFC 10008][rfc10008]). Can skip.

### Key terms

- **Safe:** the method asks for no change on the server.
- **Idempotent:** repeating it has the same intended effect as doing it once.
- **Origin server:** the server that holds the real content.
- **Gateway or proxy:** a server that passes requests to another server.
- **Upstream:** the server behind the proxy.
- **Retry-After:** a header that says how long to wait, in seconds or as a date.

### Questions

**Q1. "What is the difference between 401 and 403?"** More important. Rests on postings (16 of 47 name authentication).

- *Say:* "401 means the server has no valid credentials from me. 403 means it understood the request and refuses it."
- *Then the detail:* For a 401, check that the header is there, the scheme is right, the key belongs to this environment, and it hasn't expired. For a 403, check role, scope, IP allow list and firewall.

**Q2. "Customers report 502s. How do you find who is at fault?"** More important. Rests on postings and judgment.

- *Say:* "A 502 comes from a gateway, so I ask which gateway. Then I test the server behind it directly."
- *Then the detail:* Read the Server, Via and cf-ray headers. Call the origin with `curl --connect-to`. On AWS, compare HTTPCode_ELB_5XX_Count with HTTPCode_Target_5XX_Count ([AWS][alb-trouble]).

**Q3. "Which requests are safe to retry?"** More important. Judgment.

- *Say:* "GET, PUT and DELETE, because repeating them has the same intended effect. A POST only if the API gives me an idempotency key."
- *Then the detail:* A timeout doesn't tell you whether the first try worked. That is why the method matters.

**Q4. "When would you expect 400, 409 and 422?"** Less important. Judgment.

- *Say:* "400 if the server can't read the request. 422 if it can read it but the values are wrong. 409 if the request is fine but clashes with what is already there."
- *Then the detail:* APIs differ, so trust the error body over the number.

**Q5. "The log says 200, but the customer says it failed. How can both be true?"** Less important. Rests on vendor docs.

- *Say:* "200 only says the HTTP exchange worked. The body can still carry an error, or a stream can break after the 200 was sent."
- *Then the detail:* Compare the body with a good one. Also check whether the 200 came from a login page or a proxy page instead of the API.

### Common wrong answers

- Swapping 401 and 403.
- "4xx is always the customer's fault and 5xx is always ours." A 403 can be our firewall. A 502 can be the customer's own server behind our CDN.
- "502 and 504 are the same thing."
- "DELETE isn't idempotent, because the second call returns 404." The rule is about the effect, and the response may differ ([RFC 9110][rfc9110]).

### Worked scenario: the 405 after launch

Creating an invoice works in staging. Production answers 405 Method Not Allowed.

1. `curl -v -L` shows two requests: a POST to `http://`, a 301, then a GET to `https://`.
2. The production config has `http://` in the base URL.
3. curl turned the POST into a GET after the 301, and this endpoint has no GET.
4. Fix: put `https://` in the config. On the server, redirect with 308.
5. Search for the same base URL in other settings before closing the ticket.

## 3. Headers and cookies

**Less important.** No support posting names cookies. You still need to read headers, because every curl and DevTools check depends on them. Cookie rules decide whether a login survives when an app is embedded in another site.

### Level 1: the core idea

Headers carry the instructions around the body. A cookie is a header value the browser stores and sends back.

**Say it in 60 seconds** ("Which headers do you look at, and how do cookies work?")

> Headers are name and value pairs on every request and response. On a request I look at Authorization, Content-Type, Accept, Origin and Cookie. On a response I look at Content-Type, Cache-Control, Location, Set-Cookie, Retry-After and any request ID. A cookie is a value the server sets and the browser sends back on later requests. Its attributes decide where it goes. Domain and Path set the scope, Secure means HTTPS only, HttpOnly hides it from JavaScript, and SameSite controls cross-site requests. If login works on our site but not inside a partner's page, I check for SameSite=None with Secure, and then whether the browser blocks third-party cookies.

### Level 2: working depth

| Job | Headers |
|---|---|
| Who is calling | Authorization, Cookie. The server asks with WWW-Authenticate |
| Body format | Content-Type is what I send. Accept is what I want back |
| Routing | Host picks the site. Location is where to go next. Origin is the page that made the call |
| Caching | Cache-Control, ETag, Vary, Age |
| Limits and tracing | Retry-After, rate limit headers, request IDs |
| Path | X-Forwarded-For lists the client and proxies it passed ([MDN][mdn-xff]) |

**Cookie scope** ([MDN][mdn-setcookie]):

- With no Domain, a cookie goes only to the exact host. `Domain=example.com` also covers its subdomains.
- With no Expires or Max-Age, it is a session cookie. Browsers that restore tabs can restore these too.
- `SameSite=None` sends it on cross-site requests, and needs Secure.
- HttpOnly cookies are still sent with `fetch` calls. JavaScript just can't read them.

**Debug it.**

- *curl:* `curl -c jar.txt -b jar.txt -i URL` saves and sends cookies like a browser. `-H 'Header: value'` adds a header and `-H 'Header:'` removes one ([curl][curl-man]).
- *DevTools:* select the request and open its Cookies tab. It shows blocked cookies and the reason ([Chrome][chrome-net]).
- *HAR:* default Chrome exports leave out Cookie, Set-Cookie and Authorization ([Chrome 130][chrome130]). So a missing Cookie header in a HAR file proves nothing by itself.

### Level 3: deep dive

- **Safari blocks third-party cookies by default** ([WebKit][webkit]). Since Safari 26.2 there is one exception: a cookie marked `Partitioned`, which is kept apart for each website ([WebKit][webkit-262]). Correct attributes don't guarantee delivery.
- **The two-minute rule.** Some browsers treat a missing SameSite as Lax, but still send the cookie on a cross-site POST if it was set in the last two minutes ([MDN][mdn-setcookie]). That gives logins that work only for fast users. See [scenario 26](#scenarios-16-to-30-fails-only-sometimes).
- **`__Host-` names.** A cookie whose name starts with `__Host-` must be Secure, have Path=/ and have no Domain ([MDN][mdn-setcookie]).
- **Size limits.** nginx answers 400 when one header is over 8 KB by default ([nginx][nginx-core]). An AWS load balancer allows 16 KB per line and 64 KB in total ([AWS][alb-trouble]).
- **X-Forwarded-For can be faked.** Trust only the entries added by a proxy you control ([MDN][mdn-xff]).

### Key terms

- **Origin:** scheme, host and port together.
- **Host-only cookie:** one set without Domain.
- **Session cookie:** one with no expiry date.
- **Third-party cookie:** one sent to a site other than the one in the address bar.
- **SameSite:** the rule for sending a cookie on cross-site requests.

### Questions

**Q1. "What is the difference between Content-Type and Accept?"** Less important. Judgment.

- *Say:* "Content-Type describes the body I'm sending. Accept says what I'd like back."
- *Then the detail:* A wrong Content-Type can give 415. A wrong Accept can give 406 or a format you didn't expect.

**Q2. "What do Secure, HttpOnly and SameSite each protect against?"** Less important. Judgment.

- *Say:* "Secure keeps the cookie off plain HTTP. HttpOnly keeps it away from page scripts. SameSite limits when another site can cause it to be sent."
- *Then the detail:* None of them protects a cookie that was copied out of a HAR file. That needs a short lifetime or a new login.

**Q3. "Which response headers would you ask a customer to send, and why?"** Less important. Rests on vendor docs.

- *Say:* "The status line, the date, the request ID, cache headers and Retry-After. They tell me who answered, when, and what to look up."
- *Then the detail:* Ask them to remove Set-Cookie and Authorization first.

### Common wrong answers

- "HttpOnly means HTTP without TLS."
- "SameSite=None turns the rule off, so nothing else is needed." It also needs Secure.
- "The first IP in X-Forwarded-For is always the real client."

### Worked scenario: the 400 that a private window fixes

After a release, a few long-time users get 400 on every page. A private window fixes it.

1. A private window starts with no cookies, so compare cookies.
2. In DevTools, a failing request has a Cookie header over 9 KB. A healthy user's is under 1 KB.
3. Replay it with curl. With the big Cookie header it is a 400. Without it, a 200.
4. The release adds one cookie per viewed project and never removes them.
5. Fix: keep that list on the server and expire the old cookies. Raising the proxy limit is only a stopgap.

## 4. Caching

**Less important** overall (3 of 47 name it), but **More important** at CDN and hosting companies. Cloudflare lists caching next to HTTP, DNS and TLS ([posting][cf-dev]). Three facts answer many questions: no-cache still stores a copy, no-store doesn't delete old copies, and a login cookie doesn't make a page private.

### Level 1: the core idea

A cache reuses an earlier response. The headers say who may keep it, for how long, and when to check again.

**Say it in 60 seconds** ("How does HTTP caching work?")

> A cache keeps a copy of a response so the next request is faster. A private cache is one user's browser. A shared cache, such as a CDN, serves many people. Cache-Control sets the rules. max-age says how many seconds the copy stays fresh. no-cache means keep a copy but check with the server before each use. no-store means don't keep one. private means only the user's own browser may keep it. When a copy is stale, the client sends its ETag back in If-None-Match. The server answers 304 with no body if nothing changed, or 200 with the new version. For a stale page I read the headers first, then work out which cache served it.

### Level 2: working depth

- `max-age` is for any cache. `s-maxage` is for shared caches only, and there it wins over max-age ([RFC 9111][rfc9111]).
- `Vary` lists request headers that must match before a stored copy is reused. `Vary: Origin` and `Vary: Accept-Encoding` are common.
- `Age` is how many seconds a copy has been held ([RFC 9111][rfc9111]).
- A common setup: HTML with `no-cache`, and scripts and images with a version in the file name plus `max-age=31536000, immutable` ([MDN][mdn-caching]).

**Debug it.**

- *curl:* run `curl -sS -o /dev/null -D - URL` twice and compare Age and the CDN's cache status header. Send `-H 'If-None-Match: "THE-ETAG"'` to see whether you get a 304.
- *DevTools:* tick Disable cache and reload. If that fixes it, the browser held an old copy ([Chrome][chrome-net]).
- *HAR:* read each entry's response headers. Cloudflare asks you to tick Disable cache before you record a HAR for a cache problem ([Cloudflare][cf-har]).

### Level 3: deep dive

- **No header doesn't mean no caching.** A cache may guess a lifetime when Cache-Control is missing. MDN calls this heuristic caching ([MDN][mdn-caching]).
- **no-store isn't a purge.** It stops new copies. Copies that are already stored live until they expire or someone purges them ([MDN][mdn-caching]).
- **Login pages can leak.** A cookie alone doesn't make a response private. Personal pages need `Cache-Control: private` ([MDN][mdn-caching]).
- **Authorization is stricter.** A shared cache may reuse a response to a request with an Authorization header only if the response says public, s-maxage or must-revalidate ([RFC 9111][rfc9111]).
- **Two validators.** If a request has both If-None-Match and If-Modified-Since, the server must ignore the date ([RFC 9110][rfc9110]).
- **The Back button.** no-cache doesn't guarantee a new check when the user goes back ([MDN][mdn-caching]).

### Key terms

- **Fresh and stale:** within or past the allowed lifetime.
- **Validator:** a value such as an ETag that identifies a version.
- **Revalidation:** asking the server whether a stored copy is still good.
- **Shared cache:** one that serves many users.
- **Purge:** deleting copies from a cache you control.

### Questions

**Q1. "What is the difference between no-cache and no-store?"** Less important. Rests on postings at CDN employers.

- *Say:* "no-cache means keep a copy, but check with the server before every use. no-store means don't keep one."
- *Then the detail:* Use no-store for something like a bank statement, and no-cache for a home page that changes.

**Q2. "What happens when a browser rechecks a cached file?"** Less important. Judgment.

- *Say:* "It sends the ETag in If-None-Match. The server answers 304 with no body if nothing changed, or 200 with the new file."
- *Then the detail:* A 304 saves bandwidth but still costs one round trip. A long max-age with a versioned file name saves both.

**Q3. "When do you need Vary, and what goes wrong without it?"** Less important. Judgment.

- *Say:* "When the response depends on a request header, such as Origin or Accept-Encoding. Without it, a cache can hand one caller the copy meant for another."
- *Then the detail:* Don't use `Vary: Cookie` to protect personal pages. Use `private` ([MDN][mdn-caching]).

### Common wrong answers

- "no-cache means it isn't cached."
- "Set no-store and the old copy is gone."
- "The CDN never caches logged-in pages."
- "Tell users to clear their cache" as the fix.

### Worked scenario: the fix some users can't see

You shipped a fix at 10:00 and purged the CDN. At noon, some users still see the old page.

1. Ask for the URL and the response headers. The HTML has `Cache-Control: max-age=86400`.
2. curl shows the new page from the CDN, so the CDN is fine.
3. People who loaded the page this morning hold a copy that their browser treats as fresh for a day. A CDN purge can't reach it.
4. Fix: send the HTML with `no-cache` and put versions in the names of scripts and images.
5. Tell the customer plainly: a reload fetches the new page now, and untouched copies expire within 24 hours of loading.

## 5. CORS

**Less important.** Rests on judgment: no support posting in my count names it, and I found no candidate report from 2025 or 2026 that does. It is still the clearest "works in curl, fails in the browser" case, and MDN keeps a whole page of CORS error messages ([MDN][mdn-cors-errors]).

### Level 1: the core idea

Browsers stop a page from reading another origin's responses unless that server allows it. The browser enforces the rule. The API side fixes it.

**Say it in 60 seconds** ("Why does this call work in Postman but not in our web app?")

> Browsers stop a page on one origin from reading responses from another origin unless the other server allows it. An origin is the scheme, host and port together. The server allows it with the Access-Control-Allow-Origin header. For anything beyond a simple request, the browser first sends an OPTIONS request, called a preflight, to ask if the method and headers are allowed. A JSON body or an Authorization header triggers that. curl and Postman don't enforce CORS, so "it works in Postman" tells me the API is up, not that a browser will accept it. The fix belongs on the API server or its gateway, or the customer can call the API from their own backend.

### Level 2: working depth

- **When there is no preflight.** The method is GET, HEAD or POST, the page adds no headers beyond a short safe list, and any Content-Type is form data, multipart or plain text ([MDN][mdn-cors]). `application/json` is not on that list.
- **What the preflight asks.** It carries Origin, Access-Control-Request-Method and, if needed, Access-Control-Request-Headers. The reply must allow them ([MDN][mdn-cors]) and must have a status from 200 to 299 ([Fetch standard][fetch]).
- **With cookies.** The reply needs the exact origin in Access-Control-Allow-Origin, plus `Access-Control-Allow-Credentials: true`. A `*` is refused ([MDN][mdn-cors]).
- **More than one allowed site.** If the server picks the origin from a list, it should also send `Vary: Origin` ([MDN][mdn-cors]).

**Debug it.**

- *curl:* replay the preflight.

```bash
curl -i -X OPTIONS https://api.example.com/v1/orders \
  -H 'Origin: https://app.example.com' \
  -H 'Access-Control-Request-Method: POST' \
  -H 'Access-Control-Request-Headers: authorization,content-type'
```

  To see a healthy reply, aim the same command at `https://api.github.com/user`. It returned 204 with the allowed methods and headers (tested).

- *DevTools:* page scripts only learn that an error happened, and the browser console has the reason ([MDN][mdn-cors]). Chrome also shows "CORS error" in the Network panel's Status column ([Chrome 88][chrome88]) and explains the cause in the Issues tab ([Chrome 92][chrome92]).
- *HAR:* look for an OPTIONS entry just before the failed call. Ask for the console log as well. Cloudflare lists CORS errors under console logs, not HAR files ([Cloudflare][cf-har]).

### Level 3: deep dive

- **Preflights never carry credentials** ([MDN][mdn-cors]). An API that demands a login on OPTIONS breaks every browser client that needs a preflight.
- **Preflight cache.** The answer is kept for 5 seconds by default. Access-Control-Max-Age raises that, up to 2 hours in Chromium and 24 hours in Firefox ([MDN][mdn-maxage]). So a fixed setting can look broken for a while.
- **Hidden headers.** Page scripts can read only seven response headers by default: Cache-Control, Content-Language, Content-Length, Content-Type, Expires, Last-Modified and Pragma ([MDN][mdn-safelist]). Retry-After and request IDs need Access-Control-Expose-Headers.
- **Masked errors.** A gateway's 502 or 413 page usually has no CORS headers, so the browser reports a CORS failure. Check the status of the request before you change CORS settings.
- **CORS is not a shield.** Browsers typically allow cross-origin writes such as form posts and block only the reading ([MDN][mdn-sameorigin]), so a simple POST still reaches the server. Protecting against forged requests is a separate job.

### Key terms

- **Same-origin policy:** the browser rule that CORS relaxes.
- **Preflight:** the OPTIONS request sent before the real one.
- **Safelisted header:** one a page may send without a preflight.
- **Credentialed request:** one sent with cookies or other login data the browser holds.
- **Opaque response:** one that page scripts can't read.

### Questions

**Q1. "It works in Postman but not in our web app. What does that tell you?"** Less important. Judgment.

- *Say:* "The API is up and the request is valid. The difference is the browser, so I look for a CORS error in the console and check the OPTIONS request."
- *Then the detail:* If there is no CORS error, compare cookies, the Origin header and any proxy the browser uses.

**Q2. "Why did adding one header break a working call?"** Less important. Judgment.

- *Say:* "The extra header made the browser send a preflight, and the server doesn't answer that correctly."
- *Then the detail:* Replay the OPTIONS request with curl. Look for a missing header name in Access-Control-Allow-Headers, a redirect, or a 401.

**Q3. "Can the customer fix this in front-end code?"** Less important. Judgment.

- *Say:* "Not on their own. The API must allow their origin, or they call it from their backend."
- *Then the detail:* A backend call also keeps the API key out of the browser.

### Common wrong answers

- "CORS protects the API from attackers."
- "Allow * and it's solved." That fails as soon as cookies are involved.
- "Use no-cors mode." It stops the page from reading the headers or body at all ([MDN][mdn-reqmode]).
- "Turn off browser security" as the fix.

### Worked scenario: one new header

A customer's dashboard could read public orders until they added an X-Api-Key header. Now every call fails, but the same call works in curl.

1. The Network panel shows an OPTIONS request before each GET.
2. Replaying it with curl returns 401, because the API's login check runs on OPTIONS too.
3. Preflights never carry credentials, so that check can't pass.
4. Fix: let the gateway answer OPTIONS without a login, and list the header as allowed.
5. Warn the customer that anyone can read a key placed in front-end code. Suggest moving the call to their backend.

## 6. TLS and certificates

**Less important** overall (7 of 47 name TLS), but **More important** at CDN, hosting and network companies. Know three failures and how each one looks: expired, wrong name, and incomplete chain.

### Level 1: the core idea

A certificate proves the server controls the name. The client checks the dates, the name, and the chain up to a root it trusts.

**Say it in 60 seconds** ("What happens when a certificate fails?")

> TLS encrypts the connection and proves I'm talking to the right server. The server sends its certificate, plus intermediate certificates that link it to a root the client already trusts. The client checks three things: the dates are valid, the name matches, and the chain leads to a trusted root. Those are the three common failures: expired, wrong name, incomplete chain. The incomplete chain is the tricky one, because a desktop browser can hide it while Python or an Android app fails. I check with openssl or curl from outside the customer's network. The fix is to correct the server's certificate files, never to turn off checking.

### Level 2: working depth

**What each failure looks like.** Tested against the public badssl.com pages. Chrome's names come from [Chromium's error list][chromium-err].

| Failure | curl | Python's ssl module | Chrome |
|---|---|---|---|
| Expired | Exit 60, "certificate has expired" | Error 10 | CERT_DATE_INVALID |
| Wrong name | Exit 60, "no alternative certificate subject name matches" | Error 62, hostname mismatch | CERT_COMMON_NAME_INVALID |
| Self-signed or unknown root | Exit 60, "self signed certificate" | Error 18 or 19 | CERT_AUTHORITY_INVALID |
| Incomplete chain | **Worked, status 200** (macOS curl) | Error 20, "unable to get local issuer certificate" | Often hidden |

The last row is why "it works on my machine" is weak evidence. Browsers usually store intermediates they have seen before, so a busy browser may not complain about a server that forgets to send one ([nginx][nginx-https], [Android][android-ssl]).

**Debug it.**

- *openssl:* the first command lists every certificate the server sent. The second prints the dates and names.

```bash
openssl s_client -connect HOST:443 -servername HOST -showcerts </dev/null
openssl s_client -connect HOST:443 -servername HOST </dev/null 2>/dev/null \
  | openssl x509 -noout -dates -subject -issuer
```

  For a public site, a single certificate usually means the intermediate is missing. The badssl.com page with an incomplete chain sent 1, and the healthy one sent 3 (tested). `-servername` sets SNI, the name sent at the start so that one address can serve many sites.

- *curl:* `curl -v` prints the certificate's dates and names. `--resolve HOST:443:IP` tests one server behind a shared name.
- *DevTools:* the Privacy and security panel shows the page's certificate and what is wrong with it ([Chrome][chrome-security]).
- *HAR:* of little use here. A failed handshake has no HTTP response to record, so ask for the browser's error code and a screenshot of the certificate.

### Level 3: deep dive

- **Shorter lifetimes.** The longest allowed life of a public certificate is 200 days since March 15, 2026. It falls to 100 days on March 15, 2027 and 47 days on March 15, 2029 ([CA/Browser Forum][cabf], [DigiCert][digicert]).
- **Let's Encrypt** still issues 90-day certificates by default in December 2026. It plans to move to 64 days on February 10, 2027 and to 45 days on February 16, 2028, and the time it reuses a finished domain check falls from 30 days to 10 days in 2027 and to 7 hours in 2028. It warns that renewing on a fixed 60-day schedule won't be enough, and suggests renewing about two thirds of the way through ([Let's Encrypt][le45]). Added 2026-12-23: since January 15, 2026, anyone can ask for a 6-day certificate or a certificate for an IP address. Let's Encrypt also ended OCSP (no OCSP address in certificates since May 7, 2025, responders off since August 6, 2025), stopped expiry emails on June 4, 2025, and stopped including TLS client authentication in its default certificates on February 11, 2026 and in all of them on July 8, 2026 ([upcoming features](https://letsencrypt.org/upcoming-features/), [ending OCSP](https://letsencrypt.org/2024/12/05/ending-ocsp/)).
- **Renewed but not reloaded.** The new file can sit on disk while the server still sends the old one. Compare the end date of the file with the end date being served.
- **Names.** Only the subject alternative names count, not the old common name field. A wildcard matches exactly one label, so `*.example.com` covers `api.example.com` but not `a.b.example.com` ([RFC 9525][rfc9525]).
- **openssl can mislead.** By default `s_client` doesn't check the name. It said "Verify return code: 0 (ok)" for a certificate with the wrong name (tested). OpenSSL has `-verify_hostname` for this ([OpenSSL][openssl-sc]). The LibreSSL version that ships with macOS doesn't.
- **HSTS.** Once a browser has seen this header, it won't let the user click past a certificate error ([MDN][mdn-hsts]).
- **Behind a CDN.** Cloudflare shows 525 when the handshake with the origin fails ([525][cf-525]) and 526 when the origin's certificate is invalid ([526][cf-526]). CloudFront shows 502 for both ([AWS][cloudfront-502]).

### Key terms

- **Leaf:** the server's own certificate.
- **Intermediate:** a certificate that links the leaf to a root.
- **Root:** a certificate the client already trusts.
- **Trust store or CA bundle:** the client's list of roots.
- **SNI:** the hostname the client sends during the handshake.
- **SAN:** the list of names a certificate covers.

### Questions

**Q1. "In plain words, what does a certificate prove?"** Less important. Judgment.

- *Say:* "That a trusted authority checked that whoever runs this server controls this name. It says nothing about whether the business is honest."
- *Then the detail:* The encryption is a separate benefit of the same handshake.

**Q2. "A customer asks how to turn off certificate checks in their script. What do you say?"** Less important. Rests on vendor docs.

- *Say:* "Use it once to confirm the cause, never as the fix. Without checks, someone in the middle can read the traffic."
- *Then the detail:* The Requests docs say `verify=False` accepts any certificate and makes the app open to man-in-the-middle attacks ([Requests][req-adv]). Repair the server's chain, or point the script at the right CA bundle.

**Q3. "A wildcard certificate covers our site, but one hostname fails. Why?"** Less important. Judgment.

- *Say:* "A wildcard covers one level only. I'd compare the failing name with the names in the certificate."
- *Then the detail:* Also check that the failing name reaches the same server. It may point to an old one with a different certificate.

### Common wrong answers

- "The padlock shows, so the certificate is fine everywhere."
- "A wildcard covers every level of subdomain."
- "openssl said ok, so the name matches."
- "Set verify=False."

### Worked scenario: the partner's Python job

A partner's Python job fails with a certificate error, but the site opens in their browser.

1. The message is "unable to get local issuer certificate". That points to the chain, not the date or the name.
2. `openssl s_client -showcerts` prints one certificate, the server's own.
3. Their browser probably has the intermediate from an earlier visit to another site.
4. Fix it on the server: install the full chain file, server certificate first, and reload ([nginx][nginx-https]).
5. Test again from Python, not from the browser.

## 7. DNS

**Less important** overall (9 of 47 name DNS), but **More important** at CDN, hosting and network companies. Nothing is pushed out when you change a record. Old answers expire from caches, including cached "no such name" answers, so you can usually give the customer a waiting time.

### Level 1: the core idea

DNS turns a name into an address, and every resolver on the way keeps the answer for a set time.

**Say it in 60 seconds** ("The new record works for you but not for the customer. Why?")

> DNS turns a name into an address. My device asks a resolver. The resolver finds the domain's own name servers, gets the answer, and keeps it for the record's time to live, or TTL. So a change isn't pushed out anywhere. Each resolver keeps the old answer until its copy expires. If it works for me and not for the customer, I ask the domain's name server directly, then a public resolver, then the customer's resolver, and compare. If the name server is right, the others are stale and I can say how long to wait. If it's wrong, the record or the name server setting is wrong.

### Level 2: working depth

| Record | What it holds |
|---|---|
| A, AAAA | An IPv4 or IPv6 address |
| CNAME | Another name to look up instead |
| MX | Mail servers |
| TXT | Text, such as proof that you own the domain |
| NS | The name servers for the domain |
| SOA | Settings for the zone |
| CAA | Who may issue certificates for the domain |

These come from Cloudflare's list of record types ([Cloudflare][cf-records]).

**Four answers to tell apart** ([RFC 9499][rfc9499]): an address; an empty answer with status NOERROR, meaning the name exists but has no record of that type; NXDOMAIN, meaning the name doesn't exist; and SERVFAIL, meaning a server couldn't process the lookup.

**Debug it.**

- *dig:*

```bash
dig +noall +answer www.example.com   # the answer and its remaining TTL
dig example.com NS +short            # which servers are authoritative
dig @NAMESERVER www.example.com      # ask one of them directly
dig +trace www.example.com           # follow the path from the root
```

- *curl:* `curl -sS -o /dev/null -w '%{remote_ip}\n' URL` shows the address curl really used. `-4` and `-6` compare IPv4 with IPv6 ([curl][curl-man]).
- *DevTools:* the Remote address column shows which server answered, and the Timing tab shows DNS lookup time when a new lookup was needed ([Chrome][chrome-net]).
- *HAR:* read `serverIPAddress` and `timings.dns`. A value of -1 means that step didn't apply, for example because the connection was reused ([HAR format][har-spec]).

### Level 3: deep dive

- **Cached "no".** A "no such name" answer is kept for the smaller of the SOA record's TTL and its MINIMUM field ([RFC 2308][rfc2308]), not for the new record's TTL. Lowering the new record's TTL doesn't help, and flushing your own cache fixes only your device ([Cloudflare][cf-dns-issues]).
- **Name server changes are slower.** Registrars typically use a TTL of 24 to 48 hours for them ([AWS][r53-new]). That is where the "wait two days" advice comes from. It doesn't apply to an ordinary record.
- **CNAME rule.** A name with a CNAME can't hold other records ([RFC 1034][rfc1034]). The bare domain needs NS and SOA records, so it can't use a plain CNAME. Some providers offer flattening instead ([Cloudflare][cf-flatten]).
- **Applications cache too.** On some Java setups the JVM never refreshes an address until it restarts. AWS recommends a 5-second setting ([AWS][jvm-ttl]).
- **Cloudflare's Auto TTL** is 300 seconds ([Cloudflare][cf-ttl]).
- **Read the answer as well as the status.** In my test, a made-up name under one domain returned NXDOMAIN and one under another returned NOERROR with no answer. Both mean "no address".

### Key terms

- **Resolver:** the server that looks names up for you and caches the results.
- **Authoritative server:** the server that holds the real records.
- **TTL:** how many seconds an answer may be cached.
- **Negative caching:** remembering that a name doesn't exist.
- **Apex:** the bare domain, such as example.com.

### Questions

**Q1. "Walk me through what happens between a script calling your API by name and the first byte coming back."** More important. Judgment, because it ties the other topics together.

- *Say:* "The resolver turns the name into an address. The client opens a TCP connection, then does a TLS handshake that proves the server's identity. It sends the HTTP request, which may pass a CDN and a load balancer before the application answers."
- *Then the detail:* `curl -w` prints the time for each step, so you can say which one is slow. See [topic 16](#16-curl-devtools-and-har-files).

**Q2. "How do you move a site to a new server with little downtime?"** Less important. Judgment.

- *Say:* "Lower the TTL at least one old TTL before the move, run both servers, switch the record, and turn the old one off only when its traffic stops."
- *Then the detail:* Check for an AAAA record too. If you change only the A record, IPv6 users still go to the old server.

**Q3. "Why can't I put a CNAME on example.com itself?"** Less important. Rests on vendor docs.

- *Say:* "A CNAME can't share a name with other records, and the bare domain must have NS and SOA records."
- *Then the detail:* Use the provider's flattening or alias feature, or serve the site from www.

### Common wrong answers

- "Propagation takes 24 to 48 hours" for every change.
- "Flush your DNS" as the fix for everyone.
- "NXDOMAIN and no A record are the same thing."
- "The new record has a 60-second TTL, so it must be live within a minute."

### Worked scenario: the name they looked up too early

A customer added app.example.com an hour ago with a 60-second TTL. It works for you, but they get "no such name".

1. Ask the authoritative server. The record is there.
2. Ask the customer's resolver. It says NXDOMAIN, and the SOA record in that reply has 2,400 seconds left.
3. They tested the name before creating it, so their resolver stored the "no".
4. The wait is the negative TTL. Tell them about 40 minutes, or to use another resolver meanwhile.
5. Next time, create the record before anyone looks it up.

## 8. CDNs, proxies and load balancers

**Less important** overall (load balancing is named by 7 of 47, CDNs and proxies by 1 each), but **More important** at CDN, hosting and infrastructure companies. The skill is proving which box wrote the error before you blame the application.

### Level 1: the core idea

Each box between the client and the application can write its own error page.

**Say it in 60 seconds** ("How do you find out where a 502 comes from?")

> A CDN keeps copies of content close to users. A reverse proxy sits in front of servers and can handle TLS, caching and limits. A load balancer spreads requests over several servers and stops using ones that fail health checks. Each of them can write its own error page, so a 502 or 504 often doesn't come from the application at all. I read the response headers to see who answered, send the same request straight to the origin, and compare. If the origin is fine, the fault is in the middle: a timeout, a size limit, a blocked address or a bad health check. If the origin fails too, it's the application.

### Level 2: working depth

**Vendor codes worth recognizing**

| Code | From | Meaning |
|---|---|---|
| 520 | Cloudflare | The origin sent an empty or unexpected reply ([520][cf-520]) |
| 521 | Cloudflare | The origin refused the connection ([521][cf-521]) |
| 522 | Cloudflare | The connection to the origin timed out ([522][cf-522]) |
| 523 | Cloudflare | No route to the origin ([523][cf-523]) |
| 524 | Cloudflare | Connected, but no HTTP reply in time ([524][cf-524]) |
| 525, 526 | Cloudflare | TLS handshake failed, or the origin's certificate is invalid ([525][cf-525], [526][cf-526]) |
| 502 | AWS load balancer | The target closed the connection or sent a malformed reply ([AWS][alb-trouble]) |
| 503 | AWS load balancer | No registered targets, or none in use ([AWS][alb-trouble]) |
| 504 | AWS load balancer | Couldn't connect in 10 seconds, or no reply before the idle timeout ([AWS][alb-trouble]) |
| 460 | AWS load balancer | The client gave up first ([AWS][alb-trouble]) |
| 529 | Claude API | The API is overloaded, usually by traffic from all users ([Claude API][claude-errors]) |

**Who answered?** Look at Server, Via, cf-ray and cf-cache-status. On AWS, HTTPCode_ELB_5XX_Count counts the load balancer's own errors, and HTTPCode_Target_5XX_Count counts your servers' errors ([AWS][alb-trouble]).

**Cloudflare cache status** ([Cloudflare][cf-cache-status]): HIT came from cache, MISS came from the origin, EXPIRED was stale and fetched again, and BYPASS means the file could have been cached but the origin's reply ruled it out. HTML and JSON aren't cached by default ([Cloudflare][cf-cache-default]).

**Debug it.**

- *curl:* skip the CDN and test the origin with the same name. This is the pattern in Cloudflare's docs ([Cloudflare][cf-har]):

```bash
curl -svo /dev/null https://www.example.com/ --connect-to ::203.0.113.34
```

- *DevTools:* open the failing request's Headers tab and note Remote address, Server and the request ID.
- *HAR:* sort by time. If every failure ends at the same number of seconds, it is a timeout setting.

### Level 3: deep dive

| Product | Defaults to know |
|---|---|
| nginx | 60 seconds to read from the server behind it, counted between two reads and not for the whole reply. Response buffering is on, which can hold back a stream ([nginx][nginx-proxy]). 1 MB body limit ([nginx][nginx-core]) |
| AWS Application Load Balancer | 60-second idle timeout ([AWS][alb-attrs]). 300 seconds to drain a server that is being removed ([AWS][alb-tg]). Health checks expect a 200 and run every 30 seconds ([AWS][alb-health]) |
| Cloudflare | 125 seconds before a 524 ([Cloudflare][cf-524]). Uploads up to 100 MB on Free and Pro, 200 MB on Business ([Cloudflare][cf-413]) |

- **The keep-alive race.** If a server closes idle connections sooner than the load balancer does, a request can land on a closing connection and come back as 502. AWS tells you to check for exactly this ([AWS][alb-trouble]). Set the server's keep-alive longer than the load balancer's idle timeout.
- **All unhealthy means all used.** If every server in a group fails its health check, an AWS load balancer sends traffic to all of them anyway ([AWS][alb-health]). So a broken health check doesn't always cause a 503.
- **Timeouts should shrink as you go inward.** If the inner step gives up first, the outer one can still send a useful error.

### Key terms

- **Edge:** the CDN server near the user.
- **Origin:** the server that holds the real content.
- **Health check:** a regular test request to each server.
- **Idle timeout:** how long a silent connection is kept.
- **Sticky session:** sending one user to the same server each time.
- **TLS termination:** decrypting traffic at the proxy.

### Questions

**Q1. "How do you prove whether an error came from the CDN or the origin?"** Less important, but More important at CDN companies. Rests on vendor docs.

- *Say:* "I read the headers to see who answered, then send the same request straight to the origin. If the origin is fine, the fault is in the middle."
- *Then the detail:* Test from outside the customer's network, and more than once, because one good reply proves little.

**Q2. "What is the difference between a forward proxy and a reverse proxy?"** Less important. Judgment.

- *Say:* "A forward proxy acts for the clients, like a company's outbound proxy. A reverse proxy acts for the servers" ([MDN][mdn-proxy]).
- *Then the detail:* A forward proxy explains "works at home, fails in the office". A reverse proxy explains "the app has no log of the request".

**Q3. "Why might a load balancer return 503 when every server is running?"** Less important. Rests on vendor docs.

- *Say:* "It may have no registered servers, so it has nowhere to send the request."
- *Then the detail:* Check registration first, then which group the rule points to. A health path that redirects also looks unhealthy, because AWS expects a 200 by default.

### Common wrong answers

- "502 means our application crashed."
- "Raise the timeout" as the first fix.
- "A CDN caches everything."

### Worked scenario: the 60-second report

Small reports download. Large ones fail with a 504.

1. Time several with `curl -w`. Every failure lands at 60 seconds, whatever the report size. A constant number points to a timeout setting.
2. Call the application server directly. The same report succeeds in 95 seconds.
3. nginx and AWS load balancers both default to 60 seconds of silence, so either could be cutting it off.
4. Fix: return 202 with a status link and build the report in the background.
5. Raising one timeout is a stopgap, because the report will grow and the next limit in the path will be hit later.

## 9. REST APIs and pagination

REST basics are **More important**: 28 of 47 name APIs and 14 name REST. Pagination is **Less important**: no support posting names it. It earns its place because missing and repeated rows are where data work helps you stand out.

### Level 1: the core idea

Things have URLs, methods act on them, and long lists come in pages.

**Say it in 60 seconds** ("How do REST APIs and pagination work?")

> A REST API models things as resources with URLs, such as /orders/42, and uses HTTP methods to act on them. Bodies are usually JSON. Each request carries everything the server needs, including the credentials. Lists come in pages. With offset pagination I ask for page 3. With cursor pagination I ask for what comes after the last item I saw. Cursors are safer when data changes while I'm reading. I set a timeout on every call, and I keep going until the API says there is no next page. If a customer says rows are missing or doubled, I ask how they page, how they sort, and what tells their code to stop.

### Level 2: working depth

**Three page styles.**

| Style | Example | Stop when |
|---|---|---|
| Page number or offset | `?page=3&per_page=100` | The API says there are no more |
| Cursor | Stripe's `starting_after` and `has_more` ([Stripe][stripe-page]) | `has_more` is false |
| Link header | GitHub's `rel="next"` ([GitHub][gh-page]) | There is no next link |

Don't stop because a page came back short. GitHub caps `per_page` at 100 on most endpoints and lowers bigger values without an error ([GitHub][gh-page]).

```python
url = 'https://api.example.com/orders?limit=100'
rows = []
while url:
    r = session.get(url, timeout=(5, 30))
    r.raise_for_status()
    page = r.json()
    rows += page['items']
    url = page.get('next')
```

The timeout matters. Without one, Requests can wait forever ([Requests][req-quick]). I tested the same logic against a server with 250 rows and pages capped at 100. Following the next link returned 250 rows. Asking for 500 and stopping at the short page returned 100.

**Debug it.**

- *curl:* `curl -sS -D - 'https://api.example.com/orders?limit=2'` shows whether the next link is in a header or in the body. Follow it twice by hand.
- *DevTools:* filter the Network panel to Fetch/XHR, scroll the list, and compare the page parameter from one request to the next. Copy as cURL gives you the exact call ([Chrome][chrome-net]).
- *HAR:* count the requests to the list URL. One request for a list of thousands means nobody followed the next page.

### Level 3: deep dive

- **Offset drift.** If records are added while you read, some can repeat. If records are removed, some can be skipped ([Zendesk][zendesk]). In my simulation of 100 rows in pages of 10, newest first, two inserts gave 2 repeats and two deletes gave 2 missing rows (tested).
- **No cursor?** Sort oldest first, which makes the problem smaller but doesn't remove it ([Zendesk][zendesk]). Then remove repeats by ID.
- **Stripe's rules.** Pages hold 1 to 100 items, 10 by default, and `starting_after` can't be combined with `ending_before` ([Stripe][stripe-page]).
- **Two people editing.** A GET returns an ETag. The PUT sends it back in If-Match. A 412 means someone else changed the record first ([MDN][mdn-ifmatch]).

### Key terms

- **Resource:** a thing with its own URL.
- **Endpoint:** one method and path that the API offers.
- **Stateless:** the server doesn't rely on earlier requests.
- **Offset:** how many rows to skip.
- **Cursor:** a marker for where the last page ended.
- **Upsert:** insert a row, or update it if it exists.

### Questions

**Q1. "You've never seen this API. How do you get productive quickly?"** More important. Rests on postings.

- *Say:* "I get one authenticated call working in curl. Then I read the errors, limits and paging rules before I write code."
- *Then the detail:* Next, make one call fail on purpose, such as with a bad key, so you know what this API's errors look like.

**Q2. "When do you use PUT and when PATCH?"** Less important. Judgment.

- *Say:* "PUT replaces the whole record. PATCH changes only the fields I send."
- *Then the detail:* A PUT that leaves out fields can blank them. PUT is idempotent, and PATCH may not be.

**Q3. "How would you check that an export is complete?"** Less important. Judgment.

- *Say:* "Compare counts by day with the source, look for repeated IDs, and check the rows at the edge of each page."
- *Then the detail:* In SQL, group by day on both sides and join on the day. Watch for time zones at midnight.

### Common wrong answers

- "Stop when a page has fewer rows than I asked for."
- "Just raise the page size."
- "It returned 200, so I got everything."

### Worked scenario: the orders that go missing on busy nights

A nightly sync misses a few orders, and different ones each night.

1. Count by day on both sides. Gaps appear only on busy nights.
2. The job reads pages 1, 2 and 3 sorted newest first, while staff delete test orders.
3. Each delete moves every later row up one place. The first row of the next page slides onto a page that was already read.
4. Fix: use the cursor. If there isn't one, re-read an overlap window and upsert by order ID.
5. Backfill the gaps with a date filter.

## 10. Rate limits, retries and idempotency

**Less important** by count (3 of 47 name rate limits, 1 names retries or idempotency), but **More important** at LLM API and payment companies. Learn it early anyway, because it is small and comes up in many API problems. Retry only what can succeed, wait as long as the server says, add randomness, and make repeats harmless.

### Level 1: the core idea

A 429 is an instruction, not a failure. Do what it says, and make sure a retry can't do harm.

**Say it in 60 seconds** ("How should a client handle a 429?")

> A rate limit caps how much I can send in a period. When I pass it, the API returns 429. I read Retry-After and wait that long. If there's no header, I use exponential backoff: about half a second, then one, two, four, up to a cap, with random jitter so that many clients don't retry at the same moment. I limit the number of tries, and I retry only timeouts, 429s and server errors, not a 400 or a 401. For a POST that creates or charges something, I send an idempotency key. If the first try did work, the second returns the same result and doesn't create a duplicate.

### Level 2: working depth

**Ask which limit was hit.** It can be per key, per user, per IP address, per endpoint, by requests in progress, or by tokens per minute on an LLM API.

| API | Limits |
|---|---|
| GitHub | 60 requests an hour without a login, 5,000 with one. No more than 100 at once. Over the limit you may get 403 or 429 ([GitHub][gh-rate]) |
| Stripe | 100 requests a second in live mode, 25 in a sandbox ([Stripe][stripe-rate]) |
| Claude API | Requests, input tokens and output tokens per minute. 60 a minute may be enforced as 1 a second ([Claude API][claude-limits]) |

**Backoff with jitter** in Python:

```python
import random

def delay(attempt, retry_after=None, base=0.5, cap=30):
    if retry_after is not None:
        return retry_after
    return random.uniform(0, min(cap, base * 2 ** attempt))
```

**Idempotency keys.** Make one ID per business action, save it with the order, and send the same one on every retry. Stripe returns the first saved result again, even if it was a 500, and keeps keys for at least 24 hours ([Stripe][stripe-idem]).

**Debug it.**

- *curl:* `curl -sS -D - -o /dev/null URL` prints the limit headers. `curl --retry 5` retries timeouts, 408, 429, 500, 502, 503, 504, 522 and 524, and obeys Retry-After ([curl][curl-man]).
- *DevTools:* filter with `status-code:429` ([Chrome][chrome-net]) and look at how close together the requests are.
- *HAR:* sort by start time. Many calls in the same second, or retries evenly spaced, show a client without jitter.

### Level 3: deep dive

- **Retry storms.** Five layers that each try three times can multiply the load on a database 243 times ([AWS Builders' Library][builders]). Retry in one layer only.
- **Retry-After** can be a number of seconds or a date ([RFC 9110][rfc9110]). Handle both.
- **Not every 429 clears by waiting.** On the Claude API, reaching a monthly spend cap returns 429 with no retry-after header and keeps failing until access resumes ([Claude API][claude-errors]). A lower spend limit that the customer set themselves gives a 400 instead ([Claude API][claude-limits]). On Stripe, a 429 without the Stripe-Rate-Limited-Reason header isn't a rate limit at all. It may be a lock on one object ([Stripe][stripe-rate]).
- **SDKs already retry.** Anthropic's SDK retries a failed request twice by default. It obeys retry-after, and otherwise waits 0.5 to 8 seconds ([Claude API][claude-errors]). Your own loop around it multiplies the tries.
- **Same key, different data.** Stripe compares the parameters and returns an error ([Stripe][stripe-idem]).
- **Standards in progress.** An IETF draft for an Idempotency-Key header suggests 400 when the key is missing, 409 while the first request is still running, and 422 for reuse with a different body ([draft][idem-draft]). Standard rate limit headers are also still a draft ([draft][rl-draft]).

### Key terms

- **Backoff:** waiting longer after each failure.
- **Jitter:** a random part added to the wait.
- **Retry storm:** retries that add load to a system that is already failing.
- **Concurrency limit:** a cap on requests in progress at once.
- **Idempotency key:** an ID that marks repeats of one action.
- **Token bucket:** a limiter that refills at a steady rate.

### Questions

**Q1. "A customer gets 429s but says they're under the limit. What do you check?"** Less important, but More important at LLM API companies. Rests on vendor docs.

- *Say:* "Which limit it is. There's usually more than one, and other jobs may share the same key."
- *Then the detail:* Compare requests per minute, tokens per minute, requests in progress and the monthly cap. Look for bursts inside the window.

**Q2. "When should a client not retry?"** Less important. Rests on vendor docs.

- *Say:* "When the request itself is wrong, or when a repeat could do harm and there's no idempotency key."
- *Then the detail:* A 400, 401, 403 or 422 will fail the same way again. Fix the request first.

**Q3. "A payment call timed out. Did it go through?"** Less important, but More important at payment companies. Rests on vendor docs.

- *Say:* "The timeout alone can't tell us. I retry with the same idempotency key, or look the order up before trying again."
- *Then the detail:* A new key for each attempt defeats the purpose. The key belongs to the order, not to the attempt.

### Common wrong answers

- "Retry right away until it works."
- "Every client waits exactly one second."
- "A timeout means it failed."
- "Make a new idempotency key for each attempt."

### Worked scenario: forty jobs at midnight

At midnight UTC a customer's 40 jobs all get 429, wait 60 seconds, and all get 429 again.

1. A failing response says `retry-after: 20`. Their code ignores it.
2. All 40 jobs share one key and start in the same second.
3. A fixed wait keeps them in step, so each retry is a new spike.
4. Fix in this order: obey Retry-After, add jitter, spread the start times, and put one shared limiter in front of the key.
5. If they still need more, request a higher limit and include the numbers.

## 11. Webhooks

**Less important** overall (2 of 47 support employers, 19 of 139 other customer-facing employers), but **More important** at payment, messaging and integration companies. A good receiver does four things: checks the signature on the raw body, answers fast, ignores repeats, and doesn't rely on order.

### Level 1: the core idea

A webhook is the API calling you. Treat every call as possibly fake, repeated, late or out of order.

**Say it in 60 seconds** ("How do webhooks work, and what goes wrong?")

> A webhook is the API calling me. I give the provider a URL, and it sends a POST when something happens, so I don't have to keep asking. Anyone could call that URL, so the provider signs each message with a shared secret. I compute the same signature over the raw body and compare. Then I save the event, answer 200 quickly, and do the slow work in the background. Providers may send an event again if I'm slow or return an error, so the same event can arrive twice, and events can arrive out of order. I store event IDs and skip repeats. When a customer says webhooks are missing, I start with the provider's delivery log.

### Level 2: working depth

| Provider | Answer within | If you fail | Signature |
|---|---|---|---|
| Stripe | Quickly, before slow work | Retries for up to three days in live mode | HMAC SHA-256 over a timestamp and the raw body. 5-minute tolerance by default ([Stripe][stripe-webhooks]) |
| GitHub | 10 seconds ([GitHub][gh-hook-best]) | No automatic retry ([GitHub][gh-hook-fail]) | X-Hub-Signature-256 ([GitHub][gh-hook-valid]) |
| Slack | 3 seconds | Three retries: almost at once, after 1 minute, after 5 minutes ([Slack][slack-events]) | Reject timestamps more than five minutes old ([Slack][slack-verify]) |

- **Order of work:** verify, store the event ID, answer 2xx, then process from a queue.
- **When a signature fails,** Stripe says the most common cause is the wrong secret. Its command-line tool and its Dashboard give different ones ([Stripe][stripe-manage]). The next suspect is a framework that changes the body before you hash it.
- **Redirects count as failures** at Stripe ([Stripe][stripe-manage]).

**Debug it.** This is server to server, so DevTools and HAR files don't see it. Use the provider's delivery log, your proxy's log and curl:

```bash
curl -i -X POST https://customer.example/hooks \
  -H 'Content-Type: application/json' --data-binary @event.json
```

A quick 400 for the missing signature is good news, because the endpoint can be reached and checks signatures. A timeout, a login page or a redirect isn't.

### Level 3: deep dive

- **Compare safely.** Use a constant-time function, never `==` ([GitHub][gh-hook-valid]).
- **Remove repeats in the database, not in memory.** Put a unique index on the event ID and insert it before any side effect.
- **Event IDs.** GitHub's X-GitHub-Delivery stays the same when you redeliver, so it can spot repeats ([GitHub][gh-hook-best]). Stripe says to track event IDs, and not to use the `created` time for order or for spotting repeats ([Stripe][stripe-webhooks]).
- **When order matters,** fetch the current object from the API before you act.
- **Changing a secret.** Stripe can keep the old one active for up to 7 days, and signs with both ([Stripe][stripe-webhooks]).
- **Backfill.** Stripe's API returns events from the last 30 days ([Stripe][stripe-manage]).
- **Why "raw body" matters.** Parsing JSON and writing it again changed the signature for a compact body, for the name "Zoë" and for 10.50, which became 10.5 (tested).

### Key terms

- **HMAC:** a signature made from a message and a shared secret.
- **Raw body:** the exact bytes received, before parsing.
- **Signing secret:** the shared secret for one endpoint.
- **Replay attack:** sending an old valid message again.
- **Backfill:** loading events you missed.

### Questions

**Q1. "When would you choose webhooks over polling?"** Less important. Judgment.

- *Say:* "Webhooks when I need news quickly and can run a public endpoint. Polling when I can't, or as a nightly check for anything missed."
- *Then the detail:* Many good designs use both. The webhook is fast and the nightly check is complete.

**Q2. "How do you stop a repeated webhook from charging a customer twice?"** Less important, but More important at payment companies. Rests on vendor docs.

- *Say:* "I save the event ID under a unique index before I act. If it's already there, I answer 200 and stop."
- *Then the detail:* Answer 200 to the repeat. An error would only make the provider send it again.

**Q3. "The provider says delivered. The customer says nothing arrived. How do you find the truth?"** Less important. Judgment.

- *Say:* "I follow one event ID from the provider's log to our proxy to our application."
- *Then the detail:* A 200 can come from a proxy page or an old endpoint. Also check for test events sent to the live address, or the reverse.

### Common wrong answers

- "Check the signature after parsing the JSON."
- "Return 200 when all the work is done."
- "Webhooks arrive once and in order."
- "The URL is secret, so we can skip the signature."

### Worked scenario: the 2% that never verify

Signature checks pass for most events and fail for about 2%.

1. The secret must be right, because most events pass. Compare failing bodies with passing ones.
2. Every failing event has an accented customer name.
3. The handler doesn't hash the bytes it received. It reads them as Latin-1 text and writes them back as UTF-8. Plain English survives that round trip. "Zoë" doesn't (tested).
4. Fix: hash the raw bytes first, and only then decode and parse.
5. Backfill the rejected events, and add a test event with an accent.

## 12. API keys, OAuth, and 401 versus 403

**More important.** Rests on postings: 16 of 47 name authentication and 11 name OAuth or OpenID Connect. Okta says its developer support staff help with grant types and tokens ([role page][okta-role]). Know who a credential identifies, which OAuth flow fits, and what each error tells you.

### Level 1: the core idea

Authentication is who you are. Authorization is what you may do. An API key answers the first for a project. OAuth answers both for an app acting for a user.

**Say it in 60 seconds** ("What is the difference between an API key and OAuth?")

> An API key is a secret that identifies a project or an account. It's simple, but it doesn't tell the API which person is calling. OAuth 2.0 lets an app get limited access without seeing the user's password. The user signs in at the authorization server and approves. The app gets a short-lived code and swaps it for an access token, which has scopes and an expiry. For a server job with no user, the client credentials flow gets a token with the app's own ID and secret. When a call fails, a 401 sends me to the credential, and a 403 sends me to the scope, the role or the policy.

### Level 2: working depth

**Which flow?**

| Situation | Flow |
|---|---|
| Web, mobile or single-page app with a signed-in user | Authorization code with PKCE ([Okta][okta-oauth]) |
| Server job with no user | Client credentials ([Okta][okta-oauth]). It shouldn't return a refresh token ([RFC 6749][rfc6749]) |
| Command-line tool or TV | Device flow. The app polls every 5 seconds by default, and gets authorization_pending until the user approves ([RFC 8628][rfc8628]) |
| Password sent to the app | Never. The password grant must not be used ([RFC 9700][rfc9700]) |

**Errors.**

| Error | Where | Meaning |
|---|---|---|
| invalid_grant | Token request, usually 400 | The code or refresh token is wrong, expired, revoked, issued to another client, or sent with a different redirect address ([RFC 6749][rfc6749]) |
| invalid_client | Token request, 400 or 401 | Bad client ID or secret ([RFC 6749][rfc6749]) |
| invalid_token | API call, 401 | Expired, revoked or malformed token ([RFC 6750][rfc6750]) |
| insufficient_scope | API call, 403 | The token is fine but isn't allowed to do this ([RFC 6750][rfc6750]) |

**Debug it.**

- *curl:*

```bash
curl -i -u "$CLIENT_ID:$CLIENT_SECRET" -d grant_type=client_credentials \
  https://idp.example.com/oauth2/token
curl -i -H "Authorization: Bearer $TOKEN" https://api.example.com/orders
```

- *DevTools:* tick Preserve log, because a login crosses several pages. Then read the authorize request and the redirect that comes back.
- *HAR:* look at the chain of redirects. A HAR file of a login can hold codes and tokens in URLs, so treat it as a secret.

### Level 3: deep dive

- **Codes.** A code works once, and the standard recommends a life of at most 10 minutes ([RFC 6749][rfc6749]).
- **PKCE.** The app makes a random verifier of 43 to 128 characters, sends its SHA-256 hash first, and shows the original when it redeems the code ([RFC 7636][rfc7636]). Public clients must use it, and it's recommended for the rest ([RFC 9700][rfc9700]).
- **Redirect addresses** must match exactly, except for port numbers on localhost in native apps ([RFC 9700][rfc9700]).
- **Refresh tokens can die early.** Google gives an app in "Testing" status refresh tokens that expire in 7 days, unless it asks only for basic profile access. It also drops the oldest token when one account passes 100 for the same app ([Google][google-oauth]).
- **Keys and people.** Google's docs put it well: "API keys are for projects, authentication is for users" ([Google Cloud][google-apikey]).
- **OAuth 2.1** is still an IETF draft in December 2026 (draft 18, December 11, 2026) ([draft][oauth21]). RFC 9700 is the best-practice document to cite.

### Key terms

- **Authorization server:** the system that signs users in and issues tokens.
- **Resource server:** the API that accepts tokens.
- **Scope:** a named permission on a token.
- **Grant type:** the way an app gets a token.
- **PKCE:** proof that the app redeeming a code is the one that asked for it.
- **Refresh token:** a credential used to get new access tokens.
- **Public client:** an app that can't keep a secret, such as a mobile app.

### Questions

**Q1. "How would you explain OAuth to a customer who isn't technical?"** More important. Rests on postings.

- *Say:* "It's like a hotel key card. The front desk checks who you are, then gives you a card that opens your room and the gym until checkout. It isn't the master key, and they can cancel it."
- *Then the detail:* The front desk is the authorization server, the card is the access token, the doors it opens are the scopes, and checkout is the expiry.

**Q2. "Which flow fits a nightly job, a mobile app and a command-line tool?"** More important. Rests on Okta's role page, which names grant types.

- *Say:* "Client credentials for the job, authorization code with PKCE for the mobile app, and the device flow for the tool if it can't open a browser."
- *Then the detail:* Ask one question to choose: is there a user, and can the app keep a secret?

**Q3. "Is this an authentication problem or an authorization problem?"** More important. Rests on postings.

- *Say:* "Authentication is who you are, and it fails with 401. Authorization is what you may do, and it usually fails with 403."
- *Then the detail:* Try the same token on a harmless read. If that works, the credential is fine and you are looking at permissions.

**Q4. "A token request returns invalid_grant. What do you check?"** Less important, but More important at identity companies. Rests on vendor docs.

- *Say:* "Whether the code was used twice or expired, whether the redirect address is identical in both steps, and whether the refresh token was revoked."
- *Then the detail:* Retrying won't help. The user has to sign in again.

### Common wrong answers

- "OAuth is a login protocol." It isn't one by itself ([oauth.net][oauthnet]). OpenID Connect adds login.
- "Put the client secret in the mobile app."
- "A 403 means the token expired."
- "Retry until invalid_grant goes away."

### Worked scenario: it works for the admin

An integration works for the customer's admin and returns 403 for everyone else.

1. Same URL and same app, so compare the two tokens.
2. The API's reply says insufficient_scope.
3. Decoded on your own machine, the admin's token has orders.write. The others have only orders.read.
4. The app asks for orders.write, but the authorization server grants it only to the admin group.
5. Fix: the customer's admin grants the role or scope. Then users sign in again, because a token that is already issued keeps its old scopes.

## 13. OpenID Connect and JWTs

**Less important** overall, but **More important** at identity companies. 11 of 47 name OAuth or OpenID Connect, and 1 names JWTs. OpenID Connect adds login to OAuth. A JWT can be trusted only after you check its signature, issuer, audience and times.

### Level 1: the core idea

The ID token says who signed in. The access token opens the API. Being able to read a token isn't the same as trusting it.

**Say it in 60 seconds** ("What is a JWT, and how do you check one?")

> OAuth answers "may this app do this?". OpenID Connect adds "who signed in?" by returning an ID token. That token is a JWT: a header, a payload and a signature, each base64url encoded and separated by dots. Anyone can read the payload, because it's normally signed, not encrypted. The receiver checks the signature with the issuer's public key, then checks the issuer, the audience and the expiry. The ID token is for the app that asked for the login. The access token is for the API. When a token is refused, I decode it and compare the issuer, audience, expiry and scopes with what the API expects.

### Level 2: working depth

- **Discovery.** The provider publishes its endpoints and key address at `/.well-known/openid-configuration` ([OpenID Discovery][oidc-disc]).
- **Keys.** The token header's `kid` names the signing key. The public keys are listed at the provider's `jwks_uri` ([OpenID Core][oidc-core]).
- **ID token checks** ([OpenID Core][oidc-core]): the issuer matches exactly, the audience contains your client ID, the signature is valid, the time is before `exp`, and the `nonce` equals the one you sent.
- **A real support case.** Okta's role page gives this example: code using its OpenID Connect middleware returns 401, and the engineer helps debug the error and check the configuration ([role page][okta-role]).

**Debug it.**

- *Your own machine:* decode a token locally, never on a website. On a Mac, copy the token and run `pbpaste | python3 decode.py` with this file (tested):

```python
import base64, json, sys
part = sys.stdin.read().split('.')[1]
print(json.loads(base64.urlsafe_b64decode(part + '=' * (-len(part) % 4))))
```

- *curl:* `curl -s https://idp.example.com/.well-known/openid-configuration` shows the issuer and the key address. Fetch the key address and look for the token's `kid`.
- *DevTools and HAR:* copy the token from the Authorization header of the failing call. A default Chrome HAR leaves that header out ([Chrome 130][chrome130]), so ask for the decoded claims instead of the token.

### Level 3: deep dive

- **Times.** Refuse a token on or after `exp` and before `nbf`. A little leeway for clocks is allowed, usually no more than a few minutes ([RFC 7519][rfc7519]).
- **Unknown `kid`.** Fetch the key list again ([OpenID Core][oidc-core]). Okta currently rotates signing keys four times a year and warns that an app may fail if it hard-codes keys ([Okta][okta-rotation]).
- **Algorithm.** Check that it is the one you expect. Attackers have changed it to "none", or switched RS256 to HS256, to get past weak checks ([RFC 8725][rfc8725]).
- **No instant logout.** A JWT that is checked only on your side stays good until `exp`, even if the user was disabled a minute ago. That is a reason to keep access tokens short-lived.

### Key terms

- **Claim:** one field in the token's payload.
- **iss, aud, exp, nbf:** issuer, audience, expiry, and not-valid-before time.
- **nonce:** a random value that ties a token to one login request.
- **kid:** the ID of the signing key.
- **JWKS:** the provider's list of public keys.
- **Introspection:** asking the provider whether a token is still valid.

### Questions

**Q1. "Which token goes to the API, the ID token or the access token?"** Less important, but More important at identity companies. Rests on vendor docs.

- *Say:* "The access token. The ID token tells the app who signed in, and its audience is the app, not the API."
- *Then the detail:* Some products bend this rule, so check the API's own docs before you call it a bug.

**Q2. "How can an API check a JWT without calling the identity provider every time?"** Less important. Judgment.

- *Say:* "It keeps the provider's public keys and checks the signature locally. Then it checks the issuer, audience and times."
- *Then the detail:* The trade-off is that it can't see a token that was cancelled early.

**Q3. "A token looks fine but is rejected. What do you compare, in order?"** Less important. Rests on vendor docs.

- *Say:* "Expiry and clock, then issuer, then audience, then key ID and algorithm, then scopes."
- *Then the detail:* The first two are quick to see in the decoded token. A trailing slash in the issuer is enough to fail an exact match.

### Common wrong answers

- "JWTs are encrypted, so it's safe to put secrets in them."
- "It decodes, so it's valid."
- "Logging out cancels the JWT everywhere."

### Worked scenario: half of all sign-ins fail

After the identity provider rotates its signing key, about half of all sign-ins fail until the next deploy.

1. The error is "unknown key ID".
2. The failing tokens carry a `kid` that is in the provider's current key list but not in the app's copy.
3. The app loads keys once, at start-up. Servers that restarted recently have the new key and the others don't. That explains "about half".
4. Quick relief: restart the older servers.
5. Fix: on an unknown `kid`, fetch the key list again, with a limit so that bad tokens can't trigger endless fetches.

## 14. SAML and single sign-on

**Less important** overall (12 of 47 name SSO or SAML, 8 name SAML itself), but **More important** at enterprise software companies. Anthropic, Notion, Sigma and Tines all name it for support roles ([Anthropic][anthropic-job], [Notion][notion-job], [Sigma][sigma-job], [Tines][tines-job]). The work is matching settings between two systems: audience, reply URL, certificate, user identifier and clock.

### Level 1: the core idea

The company's sign-in system sends a signed statement about the user. The app checks it against settings it already holds.

**Say it in 60 seconds** ("How does SAML sign-in work, and how do you debug it?")

> Single sign-on lets people use one company login for many apps. With SAML, the company's identity provider, such as Okta or Entra ID, signs an XML message called an assertion that says who the user is. The browser posts it to the app's assertion consumer service URL, or ACS URL. The app checks the signature against the certificate it has on file, checks that the message was meant for it and is still in its time window, and maps the NameID to a user. When SSO fails, I capture the SAML response, decode it, and compare the audience, reply URL, NameID, times and certificate with the app's settings.

### Level 2: working depth

- **Two starts.** In app-started login, the app sends the user to the identity provider with a request. In provider-started login, the user clicks a tile and a response arrives that the app never asked for ([Okta][okta-saml]).
- **RelayState** can carry the page the user wanted ([Okta][okta-saml]).
- **Metadata files** hold each side's ID, URLs and certificate. Exchanging them avoids typing mistakes.

| Error text | Usual meaning |
|---|---|
| Invalid audience | The two sides disagree on the app's identifier ([GitLab][gitlab-saml]) |
| Fingerprint or digest mismatch | The signing certificate on file is wrong or old ([GitLab][gitlab-saml]) |
| NameID missing, or already taken | The app can't match the user. GitLab compares NameID with upper and lower case ([GitLab][gitlab-saml]) |
| Current time is earlier than NotBefore | The two clocks disagree ([GitHub][gh-saml]) |

**Debug it.**

- *DevTools:* open the Network panel, tick Preserve log, reproduce the login, open the POST that carries `SAMLResponse`, and copy the value from Payload ([AWS][aws-saml]).
- *Decode it on your own machine:* `echo '<value>' | base64 --decode` ([GitLab][gitlab-saml]). AWS advises against online decoders, because the data may be sensitive ([AWS][aws-saml]).
- *HAR:* a HAR file of the login contains the same POST. Treat it as a secret until the assertion expires.
- *curl:* little use for the login itself, because the browser carries the messages. Use it to check that the ACS URL can be reached.

### Level 3: deep dive

- **What the message holds.** In the OASIS example the assertion is valid for 10 minutes. Its Recipient is the ACS URL, its Audience names the app, and InResponseTo points back to the app's request ([OASIS][saml-over]).
- **Login loops.** GitHub warns that a session of 5 minutes or less can trap users in a loop, and recommends at least 4 hours ([GitHub][gh-saml]).
- **Tiny clock gaps.** With Microsoft ADFS, GitHub suggests a NotBefore skew of 1 minute, because even milliseconds can break sign-in ([GitHub][gh-saml]).
- **Certificates expire here too.** Entra ID's signing certificate lasts three years by default, and it emails a warning 60, 30 and 7 days before the end ([Microsoft][entra-samlcert]). This isn't the website's TLS certificate.

### Key terms

- **Identity provider:** the system that signs people in.
- **Service provider:** the app they want to use.
- **Assertion:** the signed statement about the user.
- **ACS URL:** where the app receives the response.
- **Entity ID:** the unique name of each side.
- **NameID:** the user's identifier in the assertion.

### Questions

**Q1. "How do SAML and OpenID Connect differ?"** Less important, but More important at enterprise software companies. Rests on postings.

- *Say:* "Both let an app trust a company login. SAML posts signed XML through the browser. OpenID Connect uses JSON tokens on top of OAuth."
- *Then the detail:* For debugging, the same questions apply to both: who issued it, who is it for, is it still valid, and which user does it name?

**Q2. "One person can't sign in through SSO and everyone else can. Where do you look?"** Less important. Rests on vendor docs.

- *Say:* "At that person's mapping, not the connection."
- *Then the detail:* Are they assigned to the app? Did their email or name change? Does the NameID match exactly, including upper and lower case? Is it already linked to another account?

**Q3. "SSO fails. What do you ask the customer to send?"** Less important. Rests on vendor docs.

- *Say:* "The exact error and UTC time, who is affected, what changed, and a captured SAML response sent through a secure channel."
- *Then the detail:* "Who is affected" does the most work. One user means mapping. One company means its connection. Everyone means us.

### Common wrong answers

- "SAML sends the user's password to the app."
- "The SAML signing certificate is the website's TLS certificate."
- "SSO is down," when only one person is affected.

### Worked scenario: the Monday lockout

On Monday nobody at one customer can sign in through SSO. Other customers are fine.

1. One customer and all of its users: that points to their connection, not to our service or one account.
2. Ask what changed. Their IT team renewed the signing certificate at the identity provider on Saturday.
3. Capture a SAML response and compare its certificate with the one in our settings. They differ.
4. Fix: upload the new certificate or metadata file and test with one user.
5. Follow up: put the expiry date on a calendar, and check whether our app can hold two certificates during a change.

## 15. SCIM

**Can skip** for most support roles (4 of 47 name it). Treat it as **More important** for identity teams and some enterprise software: Cloudflare's Zero Trust support team, Notion and Tines name it ([Cloudflare][cf-zt], [Notion][notion-job], [Tines][tines-job]).

### Level 1: the core idea

SSO decides how a person signs in. SCIM decides whether the account exists.

**Say it in 60 seconds** ("What does SCIM do?")

> SSO decides how a person signs in. SCIM decides whether the account exists. The identity provider calls the app's SCIM API to create a user, update details or groups, and switch the account off when someone leaves. It's REST with a standard JSON format: GET /Users with a filter to find someone, POST to create, PATCH or PUT to update. If a person who left can still get in, I check the provider's provisioning log first, then whether the app acted on active=false. An app can answer 200 and still ignore the change. Switching an account off should also end its open sessions and API tokens, so I check those too.

### Level 2: working depth

- **Usual order:** look the user up by userName, create them if there's no match, then send updates ([Okta][okta-scim]).
- **Okta** accepts an empty list or a 404 for "no match", and expects a 409 for a duplicate. It doesn't send DELETE. It sets `active` to false, and it sends nothing when a user is only suspended ([Okta][okta-scim]).
- **Microsoft Entra ID** syncs about every 40 minutes, so a short delay isn't a fault. It expects the app to keep returning users who are switched off ([Microsoft][entra-scim]).

**Debug it.** The identity provider calls the app directly, so DevTools and HAR files don't see it. Read the provider's provisioning log, then replay its lookup with curl:

```bash
curl -sS -G -H "Authorization: Bearer $SCIM_TOKEN" \
  --data-urlencode 'filter=userName eq "ana@example.com"' \
  https://app.example.com/scim/v2/Users
```

### Level 3: deep dive

- **Same action, two shapes.** Okta sends op "replace" with the value `{"active": false}` ([Okta][okta-scim]). By default Entra ID sends op "Replace", path "active" and the text "False". Adding its `aadOptscim062020` flag to the tenant URL switches to the standard form ([Microsoft][entra-compat]).
- **Upper and lower case.** Microsoft tells app builders not to require a case-sensitive match on op ([Microsoft][entra-scim]).
- **Quarantine.** If most calls fail, Entra ID slows the job to once a day, and disables it after more than four weeks ([Microsoft][entra-how]).
- **Paging starts at 1,** not 0 ([RFC 7644][rfc7644]).
- **SCIM and SAML must agree.** On GitHub, the SCIM userName has to match the SAML NameID ([GitHub][gh-saml]).

### Key terms

- **Provisioning:** creating and updating accounts automatically.
- **Deprovisioning:** switching accounts off.
- **userName:** the identifier used to match people.
- **active:** the on or off switch for an account.
- **Quarantine:** Entra ID's slow mode after many errors.

### Questions

**Q1. "What does SCIM add if a company already has SSO?"** Can skip, but More important at identity companies. Rests on vendor docs.

- *Say:* "SSO checks people at the door. SCIM keeps the guest list up to date, including taking names off."
- *Then the detail:* Without it, a person who left can't sign in, but their account, data and API tokens may stay.

**Q2. "Someone who left still has access. What do you check?"** Can skip, but More important at identity companies. Rests on vendor docs.

- *Say:* "Whether the provider sent the change, whether we accepted it, and whether we ended their sessions and API tokens."
- *Then the detail:* Treat it as urgent. Switch the account off by hand first, then find the cause.

### Common wrong answers

- "Turning off SSO removes every kind of access." Open sessions and API tokens may still work.
- "The provider sends a DELETE when someone leaves." Okta doesn't.

### Worked scenario: off for one directory, on for the other

People who leave are switched off for customers on Okta but stay active for customers on Entra ID.

1. Compare the two PATCH bodies in the logs. The capital R and the text "False" stand out.
2. The app looks for a lowercase "replace" and a true boolean, so it answers 200 and changes nothing.
3. Fix the app: ignore case in op, accept both shapes, and convert "False" to false.
4. Workaround: the customer can add Microsoft's flag to the SCIM URL.
5. Find and switch off the accounts that were missed.

## 16. curl, DevTools and HAR files

curl is **More important**, by judgment: only 2 of 47 name it, but 24 name Linux, GitLab's interview runs in a terminal ([guide][gitlab-int]), and you need it to show every other topic. DevTools and HAR files are **Less important** (1 of 47). Use curl to test one request, DevTools to see what the browser did, and a HAR file to get that evidence from a customer.

### Level 1: the core idea

curl shows what the server does. DevTools shows what the browser does. The difference between them is the diagnosis.

**Say it in 60 seconds** ("How do you use curl and DevTools together?")

> curl sends one exact request from the command line, without browser rules, cookies or extensions. With -v I see the name lookup, the TLS handshake and the headers both ways. DevTools shows what the browser really did: each request, its headers, redirects, timing and console errors. A HAR file is an export of that network log, so a customer can send me what they saw. If something fails in a browser, I find the failing request in DevTools and use Copy as cURL. If the copy works, the cause is something the browser adds or enforces, such as CORS, cookies or cache. If it fails the same way, I have a small reproduction to share.

### Level 2: working depth

**curl**

```bash
curl -sS -i URL                    # status, headers and body
curl -sS -o /dev/null -D - URL     # headers of a real GET
curl -v URL                        # lookup, TLS and headers both ways
curl -sv URL --resolve HOST:443:IP # test one server, keep the name
curl -sS -o /dev/null URL -w 'dns %{time_namelookup} connect %{time_connect} tls %{time_appconnect} first byte %{time_starttransfer} total %{time_total}\n'
```

- Each time in the last command is counted from the start ([curl][curl-man]), so subtract to get one step.
- Exit codes to know: 6 name lookup failed, 7 couldn't connect, 28 timeout, 35 TLS handshake failed, 52 empty reply, 60 certificate not trusted ([curl][curl-man]).
- curl exits with 0 even on a 500, unless you add `-f`. Then it exits with 22 ([curl][curl-man]).
- `-I` sends HEAD, not GET, so the server may treat it differently.

**DevTools** ([Chrome][chrome-net])

- Tick Preserve log before you reproduce a login or a redirect. Tick Disable cache to rule caching out.
- In the Timing tab, DNS lookup and Initial connection appear only when they were needed. "Waiting for server response" is one round trip plus the server's own time.
- Long Queueing or Stalled time can mean the browser hit its limit of six connections per origin, which applies to HTTP/1.0 and 1.1.

**HAR files**

- Cloudflare says a HAR file "is often the first thing Cloudflare Support will request". It asks for a private window ([Cloudflare][cf-har]).
- Since Chrome 130, the default export leaves out Cookie, Set-Cookie and Authorization headers. The full version must be switched on in settings ([Chrome 130][chrome130]).
- That list is short. Tokens in URLs, bodies or custom headers such as X-Api-Key can still be in the file.

### Level 3: deep dive

- **A real breach.** In 2023 an attacker reached files in Okta's support system tied to 134 customers. Some were HAR files with session tokens, and the attacker used those to take over the sessions of 5 customers ([Okta][har-okta]). Ask for the sanitized export, and delete it when the case closes.
- **A HAR file is JSON,** so Python can read it. This prints the ten slowest requests (tested):

```python
import json, sys
entries = json.load(open(sys.argv[1], encoding='utf-8-sig'))['log']['entries']
for e in sorted(entries, key=lambda e: -e['time'])[:10]:
    t = e['timings']
    print(round(e['time']), e['response']['status'], 'wait', round(t['wait']),
          'blocked', round(t.get('blocked', -1)), e['request']['url'][:90])
```

- **Reading the timings** ([HAR format][har-spec]): `blocked` is time in a queue, `wait` is waiting for the server, `receive` is the download, and -1 means the step didn't apply.

### Key terms

- **HAR:** HTTP Archive, a JSON log of browser requests.
- **Time to first byte:** how long until the response starts.
- **Preserve log:** keeps requests when the page changes.
- **Exit code:** the number a command returns when it ends.
- **Sanitized export:** a HAR file with some sensitive headers removed.

### Questions

**Q1. "curl returns 200 but the browser fails. What does that tell you?"** More important. Judgment.

- *Say:* "The server can answer. The difference is what the browser adds or enforces, so I check CORS, cookies, cache and extensions."
- *Then the detail:* Use Copy as cURL so that you compare the same request. A hand-typed curl command often leaves out the header that matters.

**Q2. "A page is slow for one customer. What do you ask for, and what do you look at?"** Less important. Rests on vendor docs.

- *Say:* "A HAR file. I sort by time and check whether the slow request was waiting on the server, stuck in a queue, or downloading."
- *Then the detail:* Ask for one from a fast user too. Two files make a comparison.

**Q3. "What do you tell a customer before they send a HAR file?"** Less important. Rests on vendor docs.

- *Say:* "Use a private window and the sanitized export, check the URLs and bodies for secrets, and send it through the support portal, not email."
- *Then the detail:* If one with tokens was already sent, ask them to sign out of those sessions and change any keys in it.

### Common wrong answers

- "curl -I is the same as a GET."
- "A sanitized HAR has no secrets in it."
- "A slow first byte always means a slow network."

### Worked scenario: the 12-second dashboard

A customer says the dashboard takes 12 seconds.

1. Sort the HAR file by time. One request, /api/report, took 11.5 seconds. Everything else is under 100 ms.
2. Its wait time is 11.4 seconds and its blocked time is near zero. So the server is slow, not the network or the browser queue.
3. Copy it as cURL and time it from your own machine. The first byte takes just as long.
4. Send engineering the request ID, the UTC time and the curl command.
5. Had blocked been high, you would look at the connection limit instead.

## Scenarios 1 to 15: "works here, fails there"

**More important** as a format, because both employer guides describe scenario interviews ([PostHog][posthog], [GitLab][gitlab-int]). Each scenario has its own tag. All are original.

Practise each one the same way. Read the title, say your answer out loud, name the first test, and only then read on.

**S1. A Python script works from home but gets a certificate error in the office. The browser works in both places.** Less important. Judgment.

- *Say:* "The certificate they see in the office probably isn't ours. Some companies inspect TLS traffic and re-sign it with their own root. The browser trusts that root because IT installed it. Python uses its own list."
- *Prove it:* run `openssl s_client` in the office and read the issuer. It names their company or a security product.
- *Fix:* make one file with the normal list (certifi) and the company's root, and name it in REQUESTS_CA_BUNDLE ([Requests][req-adv]). A file with only the company's root replaces the list ([Requests' code][req-code]), so the script would then fail at home. Don't turn checking off.

**S2. Webhooks verify in testing, and every one fails in production.** Less important, but More important at payment companies. Vendor docs.

- *Say:* "If every event fails, I suspect the secret before the code. Each endpoint has its own."
- *Prove it:* compare the secret in production with the one shown for that endpoint. Stripe's command-line tool and its Dashboard give different ones ([Stripe][stripe-manage]).
- *Fix:* set the right secret for each environment, and send a test event after each deploy.

**S3. A token works on the orders API and gets 401 on the billing API.** More important. Postings name authentication.

- *Say:* "A token is made for one audience. I'd decode it and compare the audience and issuer with what the billing API expects."
- *Prove it:* the audience says orders-api, and the reply says invalid_token, which goes with 401 ([RFC 6750][rfc6750]).
- *Fix:* request a token for the billing API. Don't loosen the audience check.

**S4. Login works on localhost and fails in production with a redirect error.** More important. Vendor docs.

- *Say:* "The redirect address must match a registered one exactly. Production is sending one that isn't registered."
- *Prove it:* in DevTools, read `redirect_uri` in the authorize request. Look for http, a trailing slash or a missing www. Entra ID calls this AADSTS50011 ([Microsoft][aadsts50011]).
- *Fix:* register the exact address. If the app builds http links behind a proxy, make it use the forwarded scheme.

**S5. One customer site can call the API. A second allowed site gets a CORS error.** Less important. Vendor docs.

- *Say:* "Both are on the list, so I suspect a cache. The reply names one origin, and a cache is handing that copy to the other site."
- *Prove it:* call the URL twice with different Origin headers. The second reply still names the first site.
- *Fix:* send `Vary: Origin` on every reply from that URL ([MDN][mdn-cors]), then purge.

**S6. An embedded app keeps its login in Chrome and loses it in Safari.** Less important. Vendor docs.

- *Say:* "Inside another company's page our cookie is a third-party cookie, and Safari blocks those by default" ([WebKit][webkit]).
- *Prove it:* open the app in its own tab in Safari and the login sticks. In the frame, the Cookie header is missing.
- *Fix:* mark the cookie `Partitioned`, which works since Safari 26.2 ([WebKit][webkit-262]). The user then signs in once inside each website. Or ask for access with the Storage Access API ([MDN][mdn-storage]), open login in its own window, or serve the app from the customer's own domain.

**S7. Small files upload. Big ones fail with 413.** Less important. Vendor docs.

- *Say:* "Something in front of the app has a size limit, so the app never sees the request."
- *Prove it:* find the size where it flips. Near 1 MB suggests nginx's default ([nginx][nginx-core]). Near 100 MB suggests Cloudflare's Free or Pro limit ([Cloudflare][cf-413]). The app has no log line.
- *Fix:* raise the limit at that layer, or upload straight to object storage with a signed URL.

**S8. After a server move, the site works on most networks and times out on a few.** Less important. Judgment.

- *Say:* "I'd check IPv6. If only the A record changed, people on IPv6 still go to the old server."
- *Prove it:* run `dig` for A and AAAA, then `curl -4` and `curl -6`.
- *Fix:* update or remove the AAAA record and wait out its TTL.

**S9. The API name works on the VPN and not off it.** Less important. Judgment.

- *Say:* "The name may exist only in private DNS, or point to a private address."
- *Prove it:* look it up with the VPN's resolver and a public one, and compare.
- *Fix:* publish a public record, or state clearly that the VPN is required.

**S10. After a database failover, every service recovers except the Java one.** Less important. Vendor docs.

- *Say:* "It may still be using the old address. The JVM can cache a DNS answer until it restarts" ([AWS][jvm-ttl]).
- *Prove it:* `dig` on that host shows the new address, but the process still connects to the old one.
- *Fix:* restart now, then set the JVM's DNS cache time. AWS recommends 5 seconds ([AWS][jvm-ttl]).

**S11. The new server answers when you call it directly, but the CDN shows 522.** Less important, but More important at CDN companies. Vendor docs.

- *Say:* "522 means the CDN couldn't connect in time. After a move I'd suspect the new firewall."
- *Prove it:* `curl --connect-to` works from your machine. The firewall log shows drops from the CDN's addresses.
- *Fix:* allow the CDN's published IP ranges. Cloudflare marks blocked addresses as the most common cause ([Cloudflare][cf-522]).

**S12. SSO works from the app's login page but not from the company portal tile.** Less important, but More important at enterprise software companies. Judgment.

- *Say:* "Those are two different flows. From our page we send a request, and the answer refers to it. From the tile, an answer arrives that nobody asked for."
- *Prove it:* capture both SAML responses. InResponseTo names the request being answered ([OASIS][saml-over]). The portal's response has none, and our app rejects it.
- *Fix:* allow provider-started sign-in if security agrees, or make the tile open our login page.

**S13. The same GET works in curl and is rejected from the customer's own program.** Less important. Vendor docs.

- *Say:* "Same URL and token, so I compare the other headers. Some APIs reject requests with no User-Agent."
- *Prove it:* `curl -H 'User-Agent:'` removes the header. GitHub's API answered 403 without it and 200 with it (tested), and its docs say the header is required ([GitHub][gh-trouble]).
- *Fix:* send a User-Agent that names the program.

**S14. A missing file gives 404 in our account and 403 in the customer's.** Less important. Vendor docs.

- *Say:* "The file is missing in both. S3 only admits that to callers who may list the bucket" ([S3][s3-get]).
- *Prove it:* check the customer's role for `s3:ListBucket`.
- *Fix:* grant it on that bucket, or treat 403 in code as "missing or not allowed".

**S15. The report is complete in test and short in production.** Less important. Vendor docs.

- *Say:* "Test has under 100 rows, so one page was enough. I'd check whether the code follows the next page."
- *Prove it:* production returns exactly 100 rows, and the reply has a next link nobody used. GitHub caps most pages at 100 ([GitHub][gh-page]).
- *Fix:* loop until there is no next link.

## Scenarios 16 to 30: "fails only sometimes"

**More important** as a format, for the same reason. The skill is finding what the failures share: one server, one size, one time of day, one kind of user, or two things happening at once.

**S16. About one request in four fails.** More important. Judgment.

- *Say:* "A steady fraction suggests one bad server out of four behind a load balancer."
- *Prove it:* send 40 requests and record which server answered each. All the failures share one server.
- *Fix:* take it out, compare its version and settings with a good one, and make the health check test what broke.

**S17. One visitor in three sees an expired certificate.** Less important. Judgment.

- *Say:* "The renewal probably reached two servers out of three, or one was never reloaded."
- *Prove it:* check each address with `curl --resolve` and print the end date.
- *Fix:* install and reload on the third. Monitor every server's date, not only the public name.

**S18. A few 502s a day, mostly at quiet hours.** Less important, but More important at infrastructure companies. Vendor docs.

- *Say:* "At quiet times connections sit idle. If the app closes them before the load balancer does, a request can land on a closing connection."
- *Prove it:* the app's keep-alive is shorter than the load balancer's idle timeout, which is 60 seconds by default on AWS ([AWS][alb-attrs]). The app has no log of the failed requests.
- *Fix:* set the app's keep-alive higher than that timeout.

**S19. A customer's chat app crashes only when the model is slow.** Less important, but More important at LLM API companies. Vendor docs.

- *Say:* "Slow answers can contain keep-alive comment lines, and their parser treats them as JSON."
- *Prove it:* `curl -N` shows a line such as `: OPENROUTER PROCESSING` before the data ([OpenRouter][or-stream]).
- *Fix:* skip lines that start with a colon ([MDN][mdn-sse]), or use a standard server-sent events parser.

**S20. LLM answers sometimes stop halfway, yet every request is logged as 200.** Less important, but More important at LLM API companies. Vendor docs.

- *Say:* "The 200 is sent before the answer is finished, so a later failure has to arrive inside the stream" ([Claude API][claude-errors]).
- *Prove it:* save the raw stream. The last event is an error, not the normal ending.
- *Fix:* handle error events, check for the normal ending, and log the request ID. Anthropic's SDK doesn't retry an error in a stream for you ([Claude API][claude-errors]).

**S21. Busy days create duplicate orders.** Less important, but More important at payment companies. Vendor docs.

- *Say:* "The webhook handler does slow work before it answers. On busy days the provider gives up, sends the event again, and we process it twice."
- *Prove it:* the provider's log shows several deliveries of one event ID.
- *Fix:* store the event ID under a unique index, answer 2xx at once, and work from a queue. Stripe warns that the same event may arrive more than once ([Stripe][stripe-webhooks]).

**S22. Some SSO logins fail with "current time is earlier than NotBefore".** Less important, but More important at enterprise software companies. Vendor docs.

- *Say:* "Two clocks disagree. The start time in the message is still in the future for our server" ([GitHub][gh-saml]).
- *Prove it:* compare NotBefore with the time on each of our servers. If only one server fails, its clock is the problem.
- *Fix:* turn on time sync and allow a small skew. JWT time checks can fail the same way.

**S23. Login fails now and then with invalid_grant.** Less important, but More important at identity companies. Vendor docs.

- *Say:* "An authorization code works once and only for a short time ([RFC 6749][rfc6749]). I'd look for a second use."
- *Prove it:* the log shows two token requests with the same code, milliseconds apart, from a double click or an automatic retry.
- *Fix:* make the callback run once, don't retry the exchange, and restart the login if it fails.

**S24. A user opened their account page and saw someone else's name.** Less important, but More important at CDN companies. Vendor docs.

- *Say:* "I treat it as a security incident first. The likely cause is a shared cache that stored a personal page."
- *Prove it:* request the page from two accounts and look for a cache hit or an Age header. The reply has no `Cache-Control: private` ([MDN][mdn-caching]).
- *Fix:* stop caching that path and purge it now. Then send `private`, or `no-store` for sensitive pages. Tell security who may be affected.

**S25. A customer was charged twice after a timeout.** Less important, but More important at payment companies. Vendor docs.

- *Say:* "A timeout means we don't know the result. The first charge went through and the retry made a second."
- *Prove it:* two charges for one order, seconds apart, with no idempotency key or with two different keys.
- *Fix:* refund one. Create one key per order, save it, and reuse it on every retry ([Stripe][stripe-idem]).

**S26. Login works for fast users and fails for slow ones.** Can skip. Vendor docs.

- *Say:* "The identity provider sends the user back with a cross-site POST. Our pre-login cookie has no SameSite value, so some browsers attach it only if it's less than two minutes old" ([MDN][mdn-setcookie]).
- *Prove it:* sign in at once and it works. Wait three minutes at the second-factor prompt and the callback has no cookie.
- *Fix:* set `SameSite=None` and `Secure` on that one short-lived cookie.

**S27. Users are logged out at random since a second server was added.** Less important. Judgment.

- *Say:* "Sessions are probably kept in memory on one server, so requests that reach the other look logged out."
- *Prove it:* with one server out of rotation, it stops.
- *Fix:* keep sessions in a shared store. Sticky sessions are a stopgap, because they break when a server goes away.

**S28. Builds fail with a rate limit error, but only on busy afternoons.** Less important. Vendor docs.

- *Say:* "A shared allowance runs out. I'd ask what is shared: a key, an account or an IP address."
- *Prove it:* read the `x-ratelimit-remaining` and `x-ratelimit-reset` headers. GitHub allows 60 calls an hour without a login and ties them to the caller's IP address ([GitHub][gh-rate]), so a whole office can share one allowance.
- *Fix:* log in for those calls, cache results, and cut repeated requests.

**S29. An LLM job runs well for weeks, then returns 429 for days.** Less important, but More important at LLM API companies. Vendor docs.

- *Say:* "That isn't a speed limit, because waiting doesn't help. It may be a spending cap."
- *Prove it:* there is no retry-after header, and the error code is `enforced_spend_limit_reached` ([Claude API][claude-limits]).
- *Fix:* ask for a higher usage tier, or wait until access resumes on the first day of the next month (00:00 UTC). A lower spend limit that the customer set themselves gives a 400 instead, and they can raise it at once ([Claude API][claude-limits]). Stop the retries, and alert on spend before the cap.

**S30. A Google integration works for a week after each login, then fails with invalid_grant.** Less important. Vendor docs.

- *Say:* "Exactly a week points to an expiry rule, not to load or code. Google gives an app in Testing status refresh tokens that last 7 days."
- *Prove it:* check the app's publishing status and compare the login time with the first failure. The rule has an exception for apps that ask only for basic profile access ([Google][google-oauth]).
- *Fix:* publish the app, then have users sign in once more.

## What I could not confirm

- **How often each topic is asked.** Nobody publishes this. The tags rest on postings and employer guides, and postings describe the job, not the interview.
- **Candidate reports.** Glassdoor blocks automated reading, so I read none of them in full. Treat the four in this guide as hints.
- **CORS, cookies and pagination in interviews.** I found no posting or 2025 or 2026 report that shows them being asked for support roles. Their tags are judgment.
- **Employers with their own job sites,** such as Amazon and Microsoft, aren't in the posting count.
- **Okta's role page** loads by script. Three reviewers in the research run confirmed the quotes, and I couldn't reload it myself.
- **Vendor defaults change.** Numbers such as Cloudflare's 125 seconds were right on 2026-12-22. Check the linked page before you quote one in an interview.

## The 20 things to learn first

The first ten rest mostly on the posting count and the two employer guides. The exact order, and most of the second ten, are my judgment about what unlocks the most. Numbers in brackets are support employers out of 47.

1. **A troubleshooting routine you can say out loud** (45). Ready when you can name the next test for any scenario above without stopping to think.
2. **Status codes by who sends them** (APIs 28, REST 14). Ready when you can give a first check for 400, 401, 403, 404, 409, 422, 429, 500, 502, 503 and 504.
3. **The parts of an HTTP request and response** (HTTP 9). Ready when you can read `curl -v` output line by line.
4. **curl** (2, plus judgment). Ready when you can send a JSON POST with a token, time each step, and aim at one server.
5. **API keys, bearer tokens, and 401 versus 403** (authentication 16). Ready when you can list the checks for each in order.
6. **Logs, stack traces and request IDs** (logs 27). Ready when you can follow one request from the proxy to the application.
7. **A minimal reproduction in Python** (Python 28, reproducing 18). Include a timeout, a status check, paging and one safe retry. A quick win if you already write Python.
8. **Linux command line** (24, and GitLab's guide). Practise grep, tail, less, ssh, file permissions, and checking what is listening on a port.
9. **SQL for support** (20). Find one customer's rows, compare counts by day, and handle UTC.
10. **OAuth 2.0 flows and token errors** (OAuth or OpenID Connect 11). Ready when you can draw the authorization code flow and explain invalid_grant.
11. **SAML single sign-on** (SSO or SAML 12). Ready when you can name the five settings to compare.
12. **DNS** (9). Ready when you can explain a TTL, a cached "no such name", and three dig commands.
13. **TLS certificates** (7). Ready when you can tell expired, wrong name and incomplete chain apart from the error text.
14. **Proxies, load balancers and CDNs** (load balancing 7). Ready when you can prove which box wrote an error.
15. **Rate limits, backoff with jitter, and idempotency keys** (3 and 1). A low count, but central to LLM and payment APIs.
16. **DevTools and HAR files** (1). Ready when you can find the slow or failing request and say why.
17. **Webhooks** (2, and 19 of 139 other employers). Ready when you can explain raw-body signatures and duplicate handling.
18. **CORS and cookies** (0). Ready when you can replay a preflight with curl.
19. **OpenID Connect and JWT checks** (JWT 1). Ready when you can decode a token and list what to verify.
20. **Caching headers** (3). Ready when you can explain no-cache, no-store, private, ETag and Vary.

**Leave for later.** SCIM, unless you apply to an identity or enterprise software company. Server-sent events, unless you apply to an LLM API company. The HTTP QUERY method, a safe request with a body, which became RFC 10008 in June 2026 ([RFC 10008][rfc10008]).

**Not covered here.** Kubernetes and Docker (23 of 47) and cloud platforms (25 of 47) are named more often than most web topics. [Guide 23](23-containers-and-pipelines-2026-12-22.md) covers containers, [guide 22](22-database-troubleshooting-2026-12-22.md) covers databases and SQL problems, and [guide 20](20-light-system-design-2026-12-22.md) covers designing with webhooks, queues and retries.

**Change the order by employer.**

| Employer type | Move up |
|---|---|
| CDN, hosting or network company | 12, 13, 14 and 20 into your first eight |
| LLM API company | 15, plus server-sent events. OpenRouter's posting names status codes, streaming, OAuth and bearer tokens in one line ([posting][openrouter-job]) |
| Enterprise software | 11 and 19, plus SCIM |
| Payments or integrations | 15 and 17 |

**How to practise.** The two guides I could read ask you to talk through cases and fix things in a terminal, not to solve puzzles. Pick one scenario, answer it out loud in 60 seconds, then write the first three commands you would run. Now and then, break something on purpose, such as a wrong header, an expired test certificate or a page loop that stops early, and explain it to someone. GitLab still sets a take-home assessment, so keep short Python and Bash scripts sharp.

[aadsts50011]: https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/error-code-AADSTS50011-redirect-uri-mismatch
[alb-attrs]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html
[alb-health]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
[alb-tg]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
[alb-trouble]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
[android-ssl]: https://developer.android.com/privacy-and-security/security-ssl
[anthropic-job]: https://job-boards.greenhouse.io/anthropic/jobs/5228463008
[aws-saml]: https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_saml_view-saml-response.html
[builders]: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
[cabf]: https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/
[cf-413]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/4xx-client-error/error-413/
[cf-520]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-520/
[cf-521]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-521/
[cf-522]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/
[cf-523]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-523/
[cf-524]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/
[cf-525]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/
[cf-526]: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/
[cf-cache-default]: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
[cf-cache-status]: https://developers.cloudflare.com/cache/concepts/cache-responses/
[cf-dev]: https://job-boards.greenhouse.io/cloudflare/jobs/8329741
[cf-dns-issues]: https://developers.cloudflare.com/dns/troubleshooting/dns-issues/
[cf-flatten]: https://developers.cloudflare.com/dns/cname-flattening/
[cf-har]: https://developers.cloudflare.com/support/troubleshooting/general-troubleshooting/gathering-information-for-troubleshooting-sites/
[cf-ray]: https://developers.cloudflare.com/fundamentals/reference/cloudflare-ray-id/
[cf-records]: https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/
[cf-ttl]: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
[cf-zt]: https://job-boards.greenhouse.io/cloudflare/jobs/8329758
[chrome-net]: https://developer.chrome.com/docs/devtools/network/reference
[chrome-security]: https://developer.chrome.com/docs/devtools/security
[chrome130]: https://developer.chrome.com/blog/new-in-devtools-130
[chrome88]: https://developer.chrome.com/blog/new-in-devtools-88
[chrome92]: https://developer.chrome.com/blog/new-in-devtools-92
[chromium-err]: https://chromium.googlesource.com/chromium/src/+/main/net/base/net_error_list.h
[claude-errors]: https://platform.claude.com/docs/en/api/errors
[claude-limits]: https://platform.claude.com/docs/en/api/rate-limits
[cloudfront-502]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
[curl-man]: https://curl.se/docs/manpage.html
[digicert]: https://knowledge.digicert.com/alerts/public-tls-certificates-199-day-validity
[dropbox-job]: https://jobs.dropbox.com/listing/8430038
[entra-compat]: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-config-problem-scim-compatibility
[entra-how]: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works
[entra-samlcert]: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on
[entra-scim]: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups
[fetch]: https://fetch.spec.whatwg.org/
[gd-atlassian]: https://www.glassdoor.com/Interview/Atlassian-Technical-Support-Engineer-Interview-Questions-EI_IE115699.0,9_KO10,36.htm
[gd-gitlab]: https://www.glassdoor.com/Interview/GitLab-Interview-E1296544-RVW98011425.htm
[gd-okta]: https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm
[gd-skypoint]: https://www.glassdoor.co.in/Interview/Skypoint-Interview-E4811160-RVW103762528.htm
[gh-hook-best]: https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
[gh-hook-fail]: https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries
[gh-hook-valid]: https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
[gh-page]: https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api
[gh-rate]: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
[gh-saml]: https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/troubleshooting-identity-and-access-management-for-your-organization
[gh-trouble]: https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api
[gitlab-int]: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/
[gitlab-saml]: https://docs.gitlab.com/user/group/saml_sso/troubleshooting/
[glean-job]: https://job-boards.greenhouse.io/gleanwork/jobs/4734005005
[google-apikey]: https://docs.cloud.google.com/endpoints/docs/openapi/when-why-api-key
[google-oauth]: https://developers.google.com/identity/protocols/oauth2
[handshake-job]: https://jobs.ashbyhq.com/handshake/e9507060-81b9-44e2-b98e-c6dcf4c4c77b
[har-okta]: https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/
[har-spec]: https://w3c.github.io/web-performance/specs/HAR/Overview.html
[idem-draft]: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
[jvm-ttl]: https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html
[le45]: https://letsencrypt.org/2025/12/02/from-90-to-45
[mdn-caching]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
[mdn-cors]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
[mdn-cors-errors]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors
[mdn-hsts]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
[mdn-ifmatch]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match
[mdn-maxage]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Max-Age
[mdn-proxy]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
[mdn-reqmode]: https://developer.mozilla.org/en-US/docs/Web/API/Request/mode
[mdn-safelist]: https://developer.mozilla.org/en-US/docs/Glossary/CORS-safelisted_response_header
[mdn-sameorigin]: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
[mdn-setcookie]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
[mdn-sse]: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
[mdn-storage]: https://developer.mozilla.org/en-US/docs/Web/API/Storage_Access_API
[mdn-xff]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For
[nginx-core]: https://nginx.org/en/docs/http/ngx_http_core_module.html
[nginx-https]: https://nginx.org/en/docs/http/configuring_https_servers.html
[nginx-proxy]: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
[nginx-src]: https://raw.githubusercontent.com/nginx/nginx/master/src/http/ngx_http_request.h
[notion-job]: https://jobs.ashbyhq.com/notion/15f37b73-d217-469a-adfc-2e50cc9e2374
[oauth21]: https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/
[oauthnet]: https://oauth.net/articles/authentication/
[oidc-core]: https://openid.net/specs/openid-connect-core-1_0.html
[oidc-disc]: https://openid.net/specs/openid-connect-discovery-1_0.html
[okta-oauth]: https://developer.okta.com/docs/concepts/oauth-openid/
[okta-role]: https://support.okta.com/help/s/article/the-role-of-a-developer-support-engineer-at-okta
[okta-rotation]: https://developer.okta.com/docs/concepts/key-rotation/
[okta-saml]: https://developer.okta.com/docs/concepts/saml/
[okta-scim]: https://developer.okta.com/docs/api/openapi/okta-scim/guides/scim-20/
[openrouter-job]: https://jobs.ashbyhq.com/openrouter/7088bf7a-6ed7-4c35-bd61-6303e712205c
[openssl-sc]: https://docs.openssl.org/master/man1/openssl-s_client/
[or-errors]: https://openrouter.ai/docs/api_reference/errors-and-debugging
[or-stream]: https://openrouter.ai/docs/api_reference/streaming
[posthog]: https://posthog.com/handbook/people/hiring-process/support-hiring
[r53-new]: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
[req-adv]: https://requests.readthedocs.io/en/latest/user/advanced/
[req-code]: https://requests.readthedocs.io/en/latest/_modules/requests/adapters/
[req-quick]: https://requests.readthedocs.io/en/latest/user/quickstart/
[rfc10008]: https://www.rfc-editor.org/info/rfc10008
[rfc1034]: https://www.rfc-editor.org/rfc/rfc1034.html
[rfc2308]: https://www.rfc-editor.org/rfc/rfc2308.html
[rfc5789]: https://www.rfc-editor.org/rfc/rfc5789.html
[rfc6585]: https://www.rfc-editor.org/rfc/rfc6585.html
[rfc6749]: https://www.rfc-editor.org/rfc/rfc6749.html
[rfc6750]: https://www.rfc-editor.org/rfc/rfc6750.html
[rfc7519]: https://www.rfc-editor.org/rfc/rfc7519.html
[rfc7636]: https://www.rfc-editor.org/rfc/rfc7636.html
[rfc7644]: https://www.rfc-editor.org/rfc/rfc7644.html
[rfc7725]: https://www.rfc-editor.org/rfc/rfc7725.html
[rfc8628]: https://www.rfc-editor.org/rfc/rfc8628.html
[rfc8725]: https://www.rfc-editor.org/rfc/rfc8725.html
[rfc9110]: https://www.rfc-editor.org/rfc/rfc9110.html
[rfc9111]: https://www.rfc-editor.org/rfc/rfc9111.html
[rfc9499]: https://www.rfc-editor.org/rfc/rfc9499.html
[rfc9525]: https://www.rfc-editor.org/rfc/rfc9525.html
[rfc9700]: https://www.rfc-editor.org/rfc/rfc9700.html
[rl-draft]: https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/
[s3-get]: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
[saml-over]: https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html
[sigma-job]: https://job-boards.greenhouse.io/sigmacomputing/jobs/7767924003
[slack-events]: https://docs.slack.dev/apis/events-api/
[slack-verify]: https://docs.slack.dev/authentication/verifying-requests-from-slack/
[stripe-idem]: https://docs.stripe.com/api/idempotent_requests
[stripe-manage]: https://docs.stripe.com/events/manage-webhook-endpoints
[stripe-page]: https://docs.stripe.com/api/pagination
[stripe-rate]: https://docs.stripe.com/rate-limits
[stripe-webhooks]: https://docs.stripe.com/webhooks
[supportnotes]: https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process
[tines-job]: https://job-boards.greenhouse.io/tines/jobs/6225649004
[veeva-job]: https://jobs.lever.co/veeva/47e940df-8240-4825-836f-5ef1bcf55556
[webkit]: https://webkit.org/tracking-prevention/
[webkit-262]: https://webkit.org/blog/17640/webkit-features-for-safari-26-2/
[zendesk]: https://developer.zendesk.com/documentation/api-basics/pagination/understanding-the-limitations-of-offset-pagination/
