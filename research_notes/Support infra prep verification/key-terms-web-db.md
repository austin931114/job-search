# Key terms for the web and database interview guides, 2026-12-23

Scope: every More important topic of the web and mobile guide (`site/data/interview/web-topics-1.js` to `web-topics-4.js`) and of the databases guide (`db-topics-1.js` to `db-topics-3.js`). None of them had a Key terms box. Each one now has a `terms:` line right after its title, with 3 to 6 term card ids, picked so that the spoken answer and the explanation of the topic can be given with them. No other field of any topic changed, and no other guide was touched.

| What | Count |
|---|---|
| Web topics given Key terms | 62 of 62 More important topics (web-topics-1.js 19, web-topics-2.js 21, web-topics-3.js 16, web-topics-4.js 6) |
| Database topics given Key terms | 15 of 15 More important topics (db-topics-1.js 6, db-topics-2.js 6, db-topics-3.js 3) |
| New term cards | 12: 6 in `site/data/t/webbase.js`, 6 in `site/data/t/api.js` |
| Existing term cards changed | 0 |

The database topics use existing cards only, from `databases.js`, `sql.js`, `aws-core.js`, `networking.js`, `pipelines.js` and `web.js`. No card was added to `databases.js` or `sql.js`.

Ideas that existing cards already explain, so they got no card of their own: the `Authorization` header (Bearer token card), a shared session store (Session card), the Lambda timeout limits (also in the Lambda card, which already says 1,800 seconds), and IoT Core's client ID (no allowed file fits it, so the IoT topic has 4 terms without it).

## New term cards

In `site/data/t/webbase.js` (topic webbase, role support):

- `devtools`, Developer tools (browser). Used by "Browser developer tools" and "The login page and common sign-in errors".
- `third-party-cookie`, Third-party cookie. Used by "Cookies and sessions".
- `http-413`, HTTP 413. Used by "S3 uploads from a web or mobile app".
- `url-rewrite`, Rewrite (URL). Used by "Single-page apps and server rendering" and "Amplify hosting and build settings".
- `origin-request-policy`, Origin request policy (CloudFront). Used by "Headers worth knowing".
- `source-map`, Source map. Used by "Read an error: stack traces and logs".

In `site/data/t/api.js` (topic api, role support; topics add web, plus serverless for the Lambda card and obs for the access log card):

- `apigw-http-api`, HTTP API (API Gateway). Used by "REST, HTTP and WebSocket APIs" and "X-Ray: following one request".
- `access-log`, Access log. Used by "They take your tool away: what you use instead", "REST, HTTP and WebSocket APIs" and "CloudWatch Logs: finding the one line that matters". Its first line is general, because "access log" also means the logs of load balancers, S3 and web servers on this site.
- `apigw-route`, Route (API Gateway). Used by "Stages, routes and deployments". It underlines only "API route" and "route key", because "route" means a network route in most texts.
- `lambda-timeout`, Timeout (Lambda). Used by "The 29-second limit and the 504", "Why a function fails only some of the time", "The 12 usual causes: proof and fix" and "Build one function and break it".
- `cognito-trigger`, Lambda trigger (Cognito). Used by "The login page and common sign-in errors".
- `saml-metadata`, SAML metadata. Used by "Single sign-on with SAML".

## Sources behind the new cards

Each fact in the new cards was checked against one of these pages in this run:

- Developer tools: [Open Chrome DevTools](https://developer.chrome.com/docs/devtools/open) (the shortcuts), [Network features reference](https://developer.chrome.com/docs/devtools/network/reference) (Preserve log, Disable cache, and the sanitized HAR export without `Cookie`, `Set-Cookie` and `Authorization`) and [MDN: What are browser developer tools?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools) (the panels, and the Safari setting).
- Third-party cookie: [MDN: Third-party cookies](https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies) (the definition, `SameSite=None` with `Secure`, Firefox's separate cookie jar per site, Chrome's default) and [WebKit: Full third-party cookie blocking](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) (Safari blocks them by default since Safari 13.1).
- HTTP 413: [RFC 9110, section 15.5.14](https://www.rfc-editor.org/rfc/rfc9110#section-15.5.14) (Content Too Large), RFC 7231 section 6.5.11 (Payload Too Large), RFC 2616 section 10.4.14 (Request Entity Too Large), [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html) (10 MB) and [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html) (REQUEST_TOO_LARGE is a 413).
- Rewrite: [Amplify redirect and rewrite examples](https://docs.aws.amazon.com/amplify/latest/userguide/redirect-rewrite-examples.html) (a rewrite keeps the address the browser asked for, the single-page app fallback, and why a rule that catches everything also rewrites scripts and images).
- Origin request policy: [Control origin requests with a policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html), [Understand origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-request-understand-origin-request-policy.html), [Managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) (AllViewerExceptHostHeader), [Request behavior for custom origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RequestAndResponseBehaviorCustomOrigin.html) (`Authorization` is removed from GET and HEAD requests) and [Add custom headers to origin requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html) (the three ways to forward `Authorization`, and the warning about cached replies).
- Source map: [MDN: Source map](https://developer.mozilla.org/en-US/docs/Glossary/Source_map).
- HTTP API: [Choose between REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html), [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html) (30 seconds at most) and [Routes for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html) (Not Found when no route matches).
- Access log: [Set up CloudWatch logging for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-logging.html) (execution logs and access logs), [Variables for access logging](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html) and [Logging for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-logging.html).
- Route: [Routes for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html) (method and path, `ANY`, `{proxy+}`, `$default`) and [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html) (MISSING_AUTHENTICATION_TOKEN, a 403, also for a method or resource that doesn't exist).
- Lambda timeout: [Configure Lambda function timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html) (3 seconds by default, up to 1,800), [Troubleshoot invocation issues](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html) ("Task timed out after 3.00 seconds") and the REST API quotas page (29 seconds).
- Cognito trigger: [Customizing user pool workflows with Lambda triggers](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html) (called synchronously, 5 seconds to answer).
- SAML metadata: [Adding and managing SAML identity providers](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-managing-saml-idp.html) (an XML document, as a file or a URL, refreshed about every 6 hours) and [Things to know about SAML identity providers](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html) (publish the old and the new certificate together for at least six hours).

## Checks

- `node tools/subject-picks.js`, then `node check-data.js`: 15 problems, and 16 on the last run, all in the IT support work that another session was adding at the time (`data/q/itsupport.js`, `data/t/itsupport.js`, the `it-*` guide sections and subjects). None is in a file changed here, and `picks.js` is current. Every new card belongs to a subject.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- Drawn in Node with every term card loaded, the web guide shows 62 Key terms boxes and the databases guide 15.

## Loose ends

- Subjects: `url-rewrite` and `source-map` landed on the subject "open" and `access-log` on "api", by the fallback for their primary topic. If wanted, name them in the `term` list of a closer subject in `site/data/subjects.js` (browser or CDN, a code subject, and CloudWatch). That file is shared, so it was left alone.
- The API Gateway, Lambda and Cognito cards sit in `api.js`, because only `webbase.js` and `api.js` were open for new cards. They could move to `serverless.js` or `web.js` later.
- An older AWS knowledge center answer says that `Authorization` can't be named on its own in an origin request policy. The current CloudFront guide lists that as one of three ways, and the card follows the guide.
- The old Lambda limit of 15 minutes appears in the site only in the two tables of beliefs that changed, which give 30 minutes as the answer.
