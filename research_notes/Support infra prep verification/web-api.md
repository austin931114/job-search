# Web, HTTP, API, sign-in and web security prep: verification of 2026-12-23

Scope: the support role's study sections `sup-web`, `sup-web-browser`, `sup-web-path`, `sup-api`, `sup-auth`, `sup-websec`, `sup-web-cases` and `sup-aitools` in `site/data/guide/support-interviews.js`; the quiz files `site/data/q/api.js`, `webbase.js`, `websec.js`, `webaws.js`, `aitools.js` and the term files `site/data/t/api.js`, `webbase.js`, `websec.js`, `aitools.js`; the web and mobile interview guide `site/data/interview/web-*.js` (facts and tags only); `research/24-web-fundamentals-interviews-2026-12-22.md` and `research/27-web-mobile-interview-coverage-2026-12-22.md`. Current as of December 2026, US jobs.

**Counts**

| What | Count |
|---|---|
| Claims checked | about 130 (numbers, limits, status codes, RFC rules, dates). About 25 primary pages fetched; RFC rules checked against the RFC the site cites |
| Facts fixed | 3, in 6 places (site and research/24 each) |
| Topics added | 0 new topics; 1 new 60-second answer; 10 new "In one minute" points |
| Tags added | 0 (every topic, check item and quiz item already had one) |
| Tags changed | 16: 5 topics, 7 "Check yourself" items, 4 quiz items, all Less important to More important |
| Topics given a "Key terms" line | 15, in 5 sections (none had one before) |
| Topics given a 60-second answer | 1 (all 15 More important topics now have one) |
| `node check-data.js` | No problems in my files. The last run reported 15 problems, all "source ... is not used" in the devops interview guide, which another session is editing. `node tools/subject-picks.js --check` says `picks.js` is out of date (see the last section) |

## Which claims are wrong or outdated?

### Takeaway

Almost everything held. Three claims needed fixing, and none of them was badly wrong: one fix was vague, one left out a case, and one was too strong. The December 2026 changes that older material misses are already in the site: Lambda's 30-minute limit, SNS's 1 MiB messages, Lambda Web Functions, the QUERY method, OWASP Top 10:2025, the shorter certificate lifetimes, Chrome's sanitized HAR export and the rename to AWS Ops Agent.

### Cited Findings

**Fact fixes**

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `support-interviews.js`, `sup-web-cases` case 29; `research/24` case S29 | "Fix: raise the cap or wait for access to resume." | Ask for a higher usage tier, or wait until access resumes on the first day of the next month (00:00 UTC). A lower spend limit that the customer set themselves gives a 400 instead, and they can raise it at once. | [Claude API rate limits](https://platform.claude.com/docs/en/api/rate-limits) |
| `support-interviews.js`, `sup-api` Level 3 "Not every 429 clears by waiting"; `research/24` same line | The monthly spend cap gives 429 with no retry-after (true, but says nothing about limits the customer sets) | Added: "A lower spend limit that the customer set themselves gives a 400 instead." | [Claude API rate limits](https://platform.claude.com/docs/en/api/rate-limits) |
| `support-interviews.js`, `sup-web` Level 3, "499"; `research/24` same line | "499 appears only in nginx logs." | "499 is nginx's own code, which proxies built on nginx use too. It means the client hung up first, so it shows up in the log and never reaches the client." | [nginx source](https://raw.githubusercontent.com/nginx/nginx/master/src/http/ngx_http_request.h) |

**What the fixes rest on**

- The Claude API caps monthly spend per usage tier. At the cap, requests return HTTP 429 with error type `rate_limit_error`, "the response has no `retry-after` header", and `error.details.error_code` is `enforced_spend_limit_reached`. Usage pauses until 00:00 UTC on the first day of the next month, unless the customer asks for a higher limit sooner ([Claude API](https://platform.claude.com/docs/en/api/rate-limits)).
- A spend limit that the customer sets below the cap returns HTTP 400 `invalid_request_error`. A Claude Code workspace over its limit can get a 429 with `retry-after` instead ([Claude API](https://platform.claude.com/docs/en/api/rate-limits)).
- A ramp limit (usage that grows too fast) also returns 429, with `error_code` `ramp_limit_exceeded` and a `retry-after` header ([Claude API](https://platform.claude.com/docs/en/api/rate-limits)). The site doesn't mention ramp limits. That is a gap, not an error, and it is Can skip for support interviews.

**Checked and correct (a selection, with the page each rests on)**

- API Gateway, Cognito authorizer: with no OAuth scopes on the method, API Gateway treats the token as an ID token. With scopes, it treats it as an access token, and a missing scope fails with 401 Unauthorized ([AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html)). The web guide says the same, and warns that Cognito's own troubleshooting page has it the wrong way round.
- Lambda function URLs: since October 2025, new function URLs need both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`. Without them the caller gets 403, "even if the function URL uses the NONE auth type" ([AWS](https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html)). The web guide is right.
- API Gateway REST APIs can stream a response for up to 15 minutes (announced November 2025), with idle timeouts of 5 minutes (Regional and private) or 30 seconds (edge-optimized) ([AWS](https://aws.amazon.com/about-aws/whats-new/2025/11/api-gateway-response-streaming-rest-apis), [docs](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html)).
- Step Functions still caps a task, state or execution input or output at 256 KiB ([AWS](https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html)). Lambda's async payload went up to 1 MB in October 2025, but that doesn't change Step Functions.
- Lambda: on-demand Event Functions may run 30 minutes since November 2026 ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/)); 1,000 concurrent executions per Region by default, 6 MB each way for a synchronous call ([AWS](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)). Web Functions behind CloudFront fail when the viewer's `Host` header is forwarded ([AWS](https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html)).
- API Gateway: REST integration timeout 29 seconds by default, raisable for Regional and private APIs; 10 MB payload; 10,000 requests per second with a burst of 5,000 per account and Region ([AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html), [AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)).
- SNS messages up to 1 MiB since September 2026 ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/)).
- CloudFront 504 causes (origin too slow, or a firewall or security group blocking CloudFront) ([AWS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html)).
- The JVM should cache DNS for about 5 seconds when an address can change ([AWS](https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html)).
- Retries: five layers that each try three times multiply the load 243 times; use backoff with jitter ([AWS Builders' Library](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)).
- GitHub allows 60 unauthenticated requests an hour, tied to the IP address ([GitHub](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)).
- Chrome DevTools 130 leaves cookies and `Authorization` out of HAR exports by default ([Chrome](https://developer.chrome.com/blog/new-in-devtools-130)).
- Cloudflare 524 after 125 seconds by default ([Cloudflare](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/)).
- Let's Encrypt moves to 45-day certificates in steps through 2028 ([Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)); the CA/Browser Forum schedule cuts lifetimes to 200 days (March 2026), 100 days (March 2027) and 47 days (March 2029) ([CA/B Forum](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)).
- OAuth 2.1 is still an IETF draft, not an RFC ([IETF](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/)). QUERY is RFC 10008 ([RFC Editor](https://www.rfc-editor.org/info/rfc10008)).
- The Support Engineer II posting has "Experience building with AI and AI agents in daily engineering work" as a basic qualification, and prefers "Knowledge of security technology and concepts (Authentication, Authorization, Single Sign-On, Cryptography, etc.)" ([posting](https://atoz.amazon/en-us/jobs/job/10624392)).

### Inferences

- "Proxies built on nginx use 499 too" is my inference: OpenResty and the Kubernetes ingress-nginx controller run nginx's own code. The nginx header only proves that nginx defines 499 for a client that closed the request.
- The site's December 2026 facts are newer than most study material. When an interviewer quotes older numbers (Lambda 15 minutes, SNS 256 KB), the right answer is to name both and the date of the change, as the site already teaches.

### Gaps

- `private/` doesn't exist on this computer, so the private web, support and networking guides could not be searched for the old wording. Search them for "raise the cap" and "appears only in nginx logs" on the computer that has them.
- I did not check every number in the 91 topics of the web guide. I checked the API Gateway, Lambda, Cognito, CloudFront and hosting numbers, which are the ones most likely to come up.

## What do the interviews test on web and APIs, by role type?

### Takeaway

For the AWS Support Engineer II job, the general technical round tests networks first (TCP and DNS), then HTTP and certificates, and the posting adds sign-in and cryptography. The Web and mobile area round adds the browser, API Gateway, Lambda, Cognito and CloudFront. At other software companies, postings ask for troubleshooting and APIs much more than for named web topics. For the employers in the brief, public reports say almost nothing about web topics.

### Cited Findings

**Coverage table**

| What gets tested | AWS Support Engineer II, general technical round | AWS Web and mobile area round | Support jobs at other software companies | Site covers |
|---|---|---|---|---|
| A troubleshooting routine, and who answered | The method is what interviewers listen for (study sheet) | Same | 45 of 47 employers name troubleshooting; GitLab and PostHog describe scenario interviews | Yes (`sup-web`) |
| DNS | 12 of 20 reports; 16 of 24 cloud support postings | Yes | 9 of 47 | Yes, tag raised |
| TLS and certificates | 7 of 20 reports; posting prefers cryptography | Yes | 7 of 47 | Yes, tag raised |
| HTTP methods, status codes, parts of a request | 8 of 20 reports; 12 of 24 postings | The developer and mobile services postings name HTTP verbs, the parts of a request and troubleshooting API calls | 28 of 47 name APIs, 14 REST, 9 HTTP | Yes |
| Sign-in: authentication, authorization, OAuth, OpenID Connect, SSO and SAML | Posting prefers authentication, authorization and single sign-on | Cognito | 16 of 47 authentication, 12 SSO or SAML, 11 OAuth or OpenID Connect, 1 JWT | Yes, two tags raised |
| Rate limits, retries, idempotency | Not named | API Gateway and Lambda throttling | 3 of 47 rate limits, 1 retries | Yes, tag raised |
| Webhooks | Not named | Not named | 2 of 47 (19 of 139 other customer-facing employers) | Yes, Less important |
| Cookies, caching, CORS | Not named | "browser" and "cdn" are More important on that round's study sheet | 0, 3 and 0 of 47 | Yes, Less important, with a note that they count as More important for the web area |
| AI tools and agents | Basic qualification in all 48 US Support Engineer II and III postings | Same | LLMs named by 16 of 47 | Yes; added a 60-second answer on what an agent is |
| Web attacks | One report (Japan, 2024); a Mexico City posting prefers security knowledge | The developer and mobile postings prefer protecting apps against attacks | Not counted | Yes, Less important |
| Debugging a customer's SDK or client library | Not named | AWS SDK credentials and retries | Spreedly and Canvas Medical postings | Partial: the web guide covers the AWS SDKs only |
| Distributed databases and performance tuning | Not named | Not named | SingleStore reports | Not in this slice (database guide) |

Sources for the table: the 20 AWS support interview reports and 24 postings counted in `research/25-support-interviews-networking-2026-12-22.md`; the 47 employers and 75 postings counted in `research/24`; the AWS web and mobile evidence in `research/27`; the AI qualification and security preference in the [Support Engineer II posting](https://atoz.amazon/en-us/jobs/job/10624392); the study sheets in `site/data/paths.js`.

**Employers in the brief (search results only, so secondary)**

| Employer | Reports found | What they name | Web and API content |
|---|---|---|---|
| SingleStore | 2 or more Glassdoor reports for Technical Support Engineer | An assignment, then technical rounds: troubleshooting, a role play, performance tuning; a question on distributed systems ([Glassdoor](https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm)) | None named |
| Chainguard | 2 Glassdoor reports | One names a behavioral and light technical talk with the hiring manager, then a technical assessment ([Glassdoor, posted 2025-12-24](https://www.glassdoor.ca/Interview/Chainguard-Interview-E8067937-RVW101963079.htm)). The other, from March 2025, names only a recruiter call and then a rejection ([Glassdoor](https://www.glassdoor.co.uk/Interview/Chainguard-Interview-E8067937-RVW95797754.htm)). Reference corrected on 2026-12-23 from the search summaries of that day | None named |
| CircleCI | 2 Glassdoor reports for Support Engineer | Remote work, customer-facing experience ([Glassdoor](https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW26197960.htm)); a take-home with Docker debugging was for a solutions engineer, not support | None named |
| Spreedly | 0 for support; 1 of an unnamed role (July 2025) with a take-home coding task ([Glassdoor](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)) | Search results for its Support Engineer posting name SDK troubleshooting (its Checkout SDK) and API work ([search result](https://wellfound.com/jobs/5194800-support-engineer)). Three copies of the posting no longer load, so this rests on search text only | APIs and SDKs |
| Yugabyte | 0 for support | A Technical Support Engineer posting (removed November 2025) asks for a strong base in databases or distributed systems, plus cloud, Linux or scripting; PostgreSQL is a plus ([posting](https://builtin.com/job/technical-support-engineer/7038024)) | None named |
| Canvas Medical | 0 | The support posting asks for REST API familiarity, SQL and the FHIR API ([posting](https://jobs.upfront.com/companies/canvas-medical/jobs/73239155-technical-support-specialist)) | REST APIs |
| OpenX, Confiant | 0 for support (engineering reports only) | | |
| Nash | Nothing found | | |

### Inferences

- At the employers in the brief, the web and API questions most likely to come up are the ones their postings name: API and SDK troubleshooting (Spreedly, Canvas Medical), and databases and distributed systems (SingleStore, Yugabyte). Rate limits, retries and idempotency matter at a payments company like Spreedly even though postings rarely say it.
- Expect the AWS general technical round to start from networks and the way from an address to a page, and to reach HTTP and TLS through follow-up questions. Sign-in comes up through the posting's preferred qualification.

### Gaps

- No first-hand report of the AWS Web and mobile area round from 2026. The two developer and mobile reports in `research/27` are from 2024 and 2025.
- The employer reports above are search snippets. I didn't open the Glassdoor pages, which need a login.

## What is missing, and which tags were wrong?

### Takeaway

Five topics were tagged Less important although the AWS evidence or the "you can't troubleshoot an API without it" rule makes them More important. I raised them, plus the check items and quiz items that test their core. I left the browser topics, webhooks and the attack topics at Less important, because few interviews name them, and said in the browser topics that they count as More important for the Web and mobile area.

### Cited Findings

**Tag changes (all Less important to More important)**

| Where | Item | Reason and evidence |
|---|---|---|
| `sup-web-path` | TLS and certificates | 7 of 20 AWS support reports name certificates (`research/25`); the posting prefers cryptography ([posting](https://atoz.amazon/en-us/jobs/job/10624392)); the AWS technical round's study sheet already lists `tls` as More important |
| `sup-web-path` | DNS | 12 of 20 reports and 16 of 24 postings (`research/25`); the study sheet lists `dns` as More important |
| `sup-api` | Rate limits, retries and idempotency | `research/24`'s own rule (you can't troubleshoot an API without it); API Gateway and Lambda throttling give 429 ([AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)); payment and LLM API employers |
| `sup-auth` | OpenID Connect and JWTs | Posting prefers authentication, authorization and single sign-on; Cognito issues ID and access tokens; 11 of 47 employers name OAuth or OpenID Connect |
| `sup-auth` | SAML and single sign-on | Posting names single sign-on; 12 of 47 employers name SSO or SAML |
| `sup-web-path` check | "In plain words, what does a certificate prove?" | Core of the raised TLS topic |
| `sup-web-path` check | "How do you move a site to a new server with little downtime?" | Core of the raised DNS topic (lower the TTL first) |
| `sup-api` check | "A customer gets 429s but says they're under the limit." | Core of the raised rate limit topic |
| `sup-api` check | "When should a client not retry?" | Same |
| `sup-auth` check | "Which token goes to the API, the ID token or the access token?" | The Cognito authorizer case ([AWS](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html)) |
| `sup-auth` check | "A token looks fine but is rejected. What do you compare, in order?" | Core of the raised JWT topic |
| `sup-auth` check | "How do SAML and OpenID Connect differ?" | A common question once SSO is in the posting |
| quiz `api-12` | SAML assertion "not yet valid": clocks differ | Core SAML failure |
| quiz `api-20` | 429 at 40 calls a minute under a limit of 60 | Core rate limit failure |
| quiz `api-32` | "unknown key" after a signing key change | Core JWT check (the key list) |
| quiz `web-32` | A signature proves who sent a file and that nobody changed it | The posting names cryptography |

**Rationale lines rewritten:** the five raised topics now say why they are More important. Headers and cookies, Caching, CORS, and CDNs, proxies and load balancers keep Less important, with one added sentence: they are More important if the owner chooses Web and mobile development as the area for the AWS interview, as that round's study sheet in `site/data/paths.js` lists `browser` and `cdn` as More important.

**Not raised, and why:** Webhooks (2 of 47); SCIM (4 of 47, stays Can skip); the six attack topics in `sup-websec` (one report and one preferred qualification; the section itself says it comes up as a follow-up question); the case list in `sup-web-cases` (cases 3, 4 and 16 are already More important).

**Missing:** debugging a customer's SDK or client library (Spreedly and Canvas Medical name it; the site covers only the AWS SDKs). I did not write it, because a new topic needs a new subject in a shared file. See the last section.

### Inferences

- The support role now has 15 More important topics in these eight sections, out of 27. That is still under half, so the tags keep their meaning.
- `research/24` keeps its tags for support jobs in general. I added a dated note at its top that lists the site's AWS-based changes, instead of rewriting its tags.

### Gaps

- The counts of 20 reports in `research/25` include beginner jobs and search snippets, as that note says. The exact numbers say less than the order.

## Is every More important topic easy to study?

### Takeaway

Yes, now. All 15 More important topics in these sections have a "Say it in 60 seconds" answer and a "Key terms" line with 4 to 6 defined terms. The "In one minute" box of each section with More important topics now lists their main points.

### Cited Findings

- Key terms lines added: `sup-web` 3, `sup-web-path` 2, `sup-api` 2, `sup-auth` 3, `sup-aitools` 5. Format: `<p class="small"><b>Key terms:</b> <b>term</b> (definition); ...</p>`, placed right after the 60-second answer. No section of the site had this format before.
- New 60-second answer: `sup-aitools`, "What the postings ask for": "The posting asks for experience building with AI agents. What is an agent?" It matches the section's own Level 3 (in a workflow your code decides the steps; in an agent the model does), and claims no experience for the owner.
- "In one minute" points added: `sup-web` 3 (the status code pairs, idempotent methods, curl and Copy as cURL), `sup-web-path` 2 (how to prove a DNS fault; the missing intermediate), `sup-api` 1 (what to retry, and idempotency keys), `sup-auth` 2 (checking a JWT; matching SAML settings), `sup-aitools` 2 (customer data; an agent's rights).
- Every added text is plain English with no dashes of the banned kinds, and `node check-data.js` accepts it.

### Inferences

- The cases in `sup-web-cases` are one-minute answers already ("Say", "Prove it", "Fix"), so they got no separate 60-second answer or key terms.

### Gaps

- I checked the HTML of each edited section for balanced tags, but I didn't open the pages in a browser or on an iPad.

## What should be studied first?

### Takeaway

1. **A troubleshooting routine, and who wrote the error** (`sup-web`): every employer guide and 45 of 47 employers ask for troubleshooting, and the AWS interviewers listen for the method.
2. **DNS** (`sup-web-path`, and the networking guide): the most named topic after TCP in AWS support reports (12 of 20) and in 16 of 24 AWS postings.
3. **HTTP methods and status codes** (`sup-web`): 401 and 403, 502 and 504, 429 with Retry-After. 28 of 47 employers name APIs, and the AWS developer postings name HTTP verbs and the parts of a request.
4. **Sign-in: API keys, OAuth, tokens, 401 versus 403** (`sup-auth`, first two topics): named in the Support Engineer II posting's preferred qualifications and by 16 of 47 employers.
5. **Your AI tools story, and what an agent is** (`sup-aitools`): a basic qualification in all 48 US Support Engineer II and III postings.

Next after these: TLS and certificates, then rate limits, retries and idempotency.

## Shared file changes for the coordinator

1. **`site/data/picks.js`**: run `node tools/subject-picks.js` once the other sessions have finished. My added text changes the reading-time numbers ("more" and "less" minutes) of some subjects. I changed no ids, so no question, term or section moves. I computed the new file in memory and compared: at that moment 22 lines differed, all minute counts, some of them from other sessions' edits.
2. **`site/data/subjects.js`**: nothing needed. I added no new question, exercise, term or section. The new 60-second answer and Key terms lines sit inside existing topics.
3. **`site/data/paths.js`**: nothing needed. The AWS technical round's sheet already lists `dns` and `tls` as More important, which the raised tags now match.
4. **Optional, if the coordinator wants the missing topic:** a new subject for debugging a customer's SDK or client library (read the SDK's version and retry settings, turn on its debug log, reproduce with curl, compare). It would need an entry in `subjects.js` and a new topic in a support guide section. I did not write the topic.
5. **Other sessions' files:** the last `node check-data.js` run reported 15 unused sources in the devops interview guide (such as `k-releases`, `az-pipe` and `ps-getsvc`). Not mine, not touched.
6. **Files outside this family:** none needed changes. No bi, se, design, analyst, pm, solutions or data-ai file holds the corrected wording. I searched `site/data` for the old text of all three fixes.

No private findings, so no file in the private `reports/` folder.
