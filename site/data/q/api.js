// Quiz questions, primary topic APIs and integrations. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "api-01",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's integration worked all morning. Now every call returns `401` with `WWW-Authenticate: Bearer error=\"invalid_token\", error_description=\"The access token expired\"`. What do you tell them to do?",
    "o": [
      "Get a new access token and send the call again",
      "Ask an admin to grant the user behind the access token more permissions",
      "Wait for the rate limit window to reset and send the call again",
      "Switch the call from `POST` to `PUT` and retry"
    ],
    "a": [
      0
    ],
    "e": "Under the bearer token rules, `invalid_token` with status 401 means the token itself is expired, revoked, or malformed. The client can obtain a new token, for example with its refresh token, and retry. Permissions are a different error: `insufficient_scope` with status 403.",
    "w": [
      "",
      "More permissions do not revive an expired token; the server cannot accept the token at all.",
      "A rate limit returns 429, not 401 with `invalid_token`.",
      "The method has nothing to do with token expiry; the same token fails on every method."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc6750.html",
    "from": [
      "solutions-prep:api-01"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-02",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "An integration can read projects with `GET`, but its `POST` to create an issue returns `403` with `error=\"insufficient_scope\"` in the `WWW-Authenticate` header. What is the most likely fix?",
    "o": [
      "Refresh the token, since the old one has expired",
      "Issue a token that includes the scope needed to write",
      "Add `Content-Type: application/json` to the request",
      "Retry with backoff until the server accepts the write"
    ],
    "a": [
      1
    ],
    "e": "A 403 with `insufficient_scope` means the server accepted the token but the token lacks the privileges this request needs. The fix is a token granted with the right scope. A refreshed token normally keeps the same or a narrower scope, so it does not help.",
    "w": [
      "An expired token gives 401 with `invalid_token`; here the token works for reads.",
      "",
      "A media type problem gives 415, not a scope error.",
      "The refusal is about permission, so retrying the same request gets the same 403."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc6750.html",
    "from": [
      "solutions-prep:api-02"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-03",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's bulk export script gets `HTTP/1.1 429 Too Many Requests` with `Retry-After: 120`. Their script retries right away in a loop. What should the script do?",
    "o": [
      "Retry right away, but switch to a second API key",
      "Treat 429 as a fatal error and stop the export",
      "Wait at least 120 seconds, then retry",
      "Wait at least 120 milliseconds, then retry"
    ],
    "a": [
      2
    ],
    "e": "429 means the client sent too many requests in a time window, which is rate limiting. A number in `Retry-After` is a delay in seconds to wait before the next request. Retrying at once only adds more rejected calls.",
    "w": [
      "Limits often count per user rather than per key, and the loop still ignores the wait.",
      "A 429 is temporary; the same request succeeds after the wait.",
      "",
      "The numeric form of `Retry-After` counts seconds, not milliseconds."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After",
    "from": [
      "solutions-prep:api-03"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-04",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer runs `curl -v -d '{\"name\":\"demo\"}' https://api.example.com/v1/items` and gets `415`. The verbose output shows `> Content-Type: application/x-www-form-urlencoded`. What is wrong?",
    "o": [
      "The server rejected the token, so the body was never read",
      "The JSON is broken: keys must use single quotes",
      "The `>` line shows that curl got form data back, not JSON",
      "The body is JSON, but curl labeled it as form data"
    ],
    "a": [
      3
    ],
    "e": "With `-d`, curl sends a POST with the content type `application/x-www-form-urlencoded`. A server that expects JSON answers 415 Unsupported Media Type. To fix it, use `--json`, which sends the data with `Content-Type: application/json` and `Accept: application/json`, or set the `Content-Type` header yourself with `-H`.",
    "w": [
      "An auth failure returns 401 or 403, not 415.",
      "Double quotes are correct in JSON; single quotes would be invalid.",
      "In `curl -v`, lines starting with `>` are headers curl sent, not server output.",
      ""
    ],
    "s": "https://curl.se/docs/manpage.html",
    "from": [
      "solutions-prep:api-04"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-05",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A `PUT` returns `422 Unprocessable Content` with `{\"message\": \"content is not valid Base64\"}`. The customer plans to add automatic retries. What do you tell them?",
    "o": [
      "The data broke a rule, so a retry fails until the field is fixed",
      "The server had a temporary fault, so retries with backoff will fix it",
      "The JSON could not be parsed, so look for a missing bracket or comma",
      "The token is missing a scope, so request a new token"
    ],
    "a": [
      0
    ],
    "e": "422 means the server understood the content type and the syntax but could not act on what the content says. Repeating the same request without changes gets the same error. The fix is in the data, here the Base64 encoding.",
    "w": [
      "",
      "A temporary server fault is a 5xx; 422 is a client error about the content.",
      "A body that cannot be parsed usually gets 400; 422 says the syntax was correct.",
      "Scope problems return 403, not 422."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/422",
    "from": [
      "solutions-prep:api-05"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "api-06",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's calls to your API go through their corporate proxy. Large report requests fail after about 60 seconds with `504 Gateway Timeout`; small ones succeed. Where do you look first?",
    "o": [
      "The request body, because 504 means the JSON is malformed",
      "The time the upstream needs for large reports against the proxy's timeout",
      "The token, because 504 means the token expired mid-request",
      "The rate limit, because 504 means too many requests"
    ],
    "a": [
      1
    ],
    "e": "504 means a gateway or proxy did not get a response from the server behind it in time. 502 is the case where the upstream answered, but with an invalid response. A pattern of only slow requests failing points at a timeout, not at the request content.",
    "w": [
      "A malformed body is a 4xx error from the server, not a gateway timeout.",
      "",
      "An expired token gives 401, and it would fail small requests too.",
      "Rate limiting returns 429, not 504."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/504",
    "from": [
      "solutions-prep:api-06"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-07",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A network drop hides the response to each of these requests. Which two can the client resend without risk of a second effect on the server?",
    "o": [
      "`POST /orders` with an order body",
      "`PUT /users/42` with the full user record",
      "`DELETE /sessions/9`",
      "`POST /counters/7/increment`"
    ],
    "a": [
      1,
      2
    ],
    "e": "A method is idempotent when sending the same request many times has the same intended effect as sending it once. `PUT` and `DELETE` are idempotent, as are the safe methods such as `GET`. `POST` and `PATCH` are not, and the response code can differ on a repeat (a second `DELETE` may return 404) without breaking idempotency.",
    "w": [
      "A second `POST /orders` can create a second order.",
      "",
      "",
      "Each `POST` to an increment endpoint adds one more, so a resend changes the count again."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent",
    "from": [
      "solutions-prep:api-07"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-08",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A billing job sends `POST /payments`. When the call times out, the job retries, and some customers are charged twice. The API supports the `Idempotency-Key` header. What should the job send?",
    "o": [
      "A new random key on every attempt, so each retry is unique",
      "The same key on every request the job ever makes",
      "No key, and switch the call to `PUT` instead",
      "One unique key per payment, reused on each retry of that payment"
    ],
    "a": [
      3
    ],
    "e": "The header lets the server recognise a retry of a request it already received, which makes a non-idempotent `POST` safe to retry. The key must be unique per operation and stay the same across its retries. The draft standard recommends a UUID or a similar random value.",
    "w": [
      "A new key per attempt makes every retry look like a new payment, which is the bug.",
      "One key for everything makes the server treat different payments as duplicates.",
      "The method is defined by the API; a client cannot switch a create endpoint to `PUT`.",
      ""
    ],
    "s": "https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/",
    "from": [
      "solutions-prep:api-08"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-09",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's GitLab export script reads `x-total-pages` to plan its loop. It works on small projects, but on a project with 40,000 issues the header is missing and the script stops. What do you suggest?",
    "o": [
      "Raise `per_page` to 1000 so all issues fit on one page",
      "Ask GitLab support to enable totals for the project",
      "Follow the `rel=\"next\"` URL in the `Link` header until there is none",
      "Sleep between pages so the total has time to compute"
    ],
    "a": [
      2
    ],
    "e": "GitLab leaves out `x-total`, `x-total-pages`, and the `rel=\"last\"` link when a query returns more than 10,000 records, for performance. The `Link` header still carries the next page URL, and GitLab advises using those URLs instead of building your own. For large collections, keyset pagination is recommended.",
    "w": [
      "The maximum `per_page` is 100, so one page cannot hold 40,000 issues.",
      "The totals are omitted by design above 10,000 records, not by a project setting.",
      "",
      "Waiting does not add the header; it is skipped for large results."
    ],
    "s": "https://docs.gitlab.com/api/rest/",
    "from": [
      "solutions-prep:api-09"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-10",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer wants a nightly service that copies data from your API into their warehouse. No person signs in when it runs. Which OAuth 2.0 grant fits?",
    "o": [
      "Client credentials grant",
      "Authorization code grant",
      "Refresh token grant only, with no first token",
      "Implicit login through the browser"
    ],
    "a": [
      0
    ],
    "e": "In the client credentials grant, the client authenticates to the token endpoint with its own credentials and gets an access token, with no user step. It is meant for confidential clients, such as a server that can keep a secret. The authorization code grant needs a user to sign in and approve in a browser.",
    "w": [
      "",
      "The authorization code grant sends a user to a sign-in page, and no user is present.",
      "A refresh token comes from an earlier grant; it cannot start the flow.",
      "A browser login needs a person, which this job does not have."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc6749.html",
    "from": [
      "solutions-prep:api-10"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-11",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "On a call, a customer pastes a signed JWT access token into chat and says it is safe because \"it is signed, so nobody can read it\". What is correct?",
    "o": [
      "They are right: signing also encrypts the claims in the token",
      "Anyone can read the header, but the payload is encrypted by the signature",
      "It is safe, because nobody can use it without the signing key",
      "Anyone can decode and read the claims, because signing hides nothing"
    ],
    "a": [
      3
    ],
    "e": "A JWT is three base64url parts joined by dots. In a signed JWT (a JWS), the claims are protected against changes but not hidden; hiding them needs an encrypted JWT (a JWE). It is also a bearer token, so whoever holds it can use it until it expires.",
    "w": [
      "Signing and encryption are separate; a signature does not hide anything.",
      "The payload of a signed JWT is base64url text, readable like the header.",
      "A bearer token works for anyone who holds it, without the signing key.",
      ""
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7519.html",
    "from": [
      "solutions-prep:api-11"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-12",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's SAML sign in fails for everyone, and the service provider log says the assertion is not yet valid because of its `NotBefore` time. The certificate and settings have not changed. What is the likely cause?",
    "o": [
      "The users have no NameID in the identity provider",
      "The clocks on the identity provider and service provider differ",
      "The OAuth refresh token has expired",
      "The SCIM token was rotated"
    ],
    "a": [
      1
    ],
    "e": "A SAML assertion carries conditions with a validity window, `NotBefore` and `NotOnOrAfter`. If the service provider's clock is behind the identity provider's, a fresh assertion looks like it starts in the future. Check that both clocks are synced to the same time.",
    "w": [
      "A missing NameID gives a different error and does not depend on time.",
      "",
      "SAML sign in does not use OAuth refresh tokens.",
      "SCIM handles provisioning, not each sign in."
    ],
    "s": "https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html",
    "from": [
      "solutions-prep:api-12"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-13",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer uses SAML SSO with your GitLab group. An employee left and was disabled in their identity provider, but still shows as a group member. What closes this gap?",
    "o": [
      "Shorten the SAML session for the group to five minutes",
      "Delete the user in the identity provider instead of disabling them",
      "Set up SCIM provisioning with the identity provider",
      "Rotate the SAML signing certificate of the identity provider"
    ],
    "a": [
      2
    ],
    "e": "SSO checks a user only when they sign in. SCIM is a separate API that the identity provider calls to create and deactivate users and sync group membership. With GitLab SCIM, removing a user in the identity provider revokes their group membership after the next sync.",
    "w": [
      "A shorter session limits sign in but does not remove the membership record.",
      "Without SCIM, the identity provider does not tell GitLab about the deletion, so the membership stays.",
      "",
      "A new certificate affects sign in for everyone and does not deprovision anyone."
    ],
    "s": "https://docs.gitlab.com/user/group/saml_sso/scim_setup/",
    "from": [
      "solutions-prep:api-13"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "api-14",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A developer verifies GitLab webhook signatures. Their code parses the JSON body, serializes it again, then computes the HMAC. Every signature check fails. What is the fix?",
    "o": [
      "Compute the HMAC over the raw request body bytes as received",
      "Compare the signature with `==` instead of a constant time compare",
      "Skip verification and rely on the `X-Gitlab-Event` header",
      "Return `500` so GitLab resends with a new signature"
    ],
    "a": [
      0
    ],
    "e": "With a signing token, GitLab computes the `webhook-signature` HMAC over the message ID, timestamp, and raw body. Re-serialized JSON can differ in spacing or key order, so the HMAC changes. Use the raw bytes, compare in constant time, and check that `webhook-timestamp` is recent to block replays.",
    "w": [
      "",
      "The compare method is not the cause, and GitLab advises a constant time compare.",
      "Any sender can set an event header, so it proves nothing.",
      "A failing response triggers retries and can disable the webhook; the signature will still not match."
    ],
    "s": "https://docs.gitlab.com/user/project/integrations/webhooks/",
    "from": [
      "solutions-prep:api-14"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-15",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "q": "A customer's test call to your staging API fails with `SSL certificate problem: self-signed certificate`. Their engineer proposes adding `-k` to every `curl` command, including production scripts. What do you recommend?",
    "o": [
      "Use `-k` everywhere, since the data is already encrypted",
      "Switch the staging URL to `http://` to avoid the TLS check",
      "Add `-v` so that curl accepts the certificate",
      "Give curl the staging certificate with `--cacert`"
    ],
    "a": [
      3
    ],
    "e": "curl verifies the server certificate against its CA store and checks it was issued for the host name. `-k` turns that check off, and the curl docs say never to skip it in production. This message means that the server's own certificate is self-signed, so give curl that certificate with `--cacert`. With a certificate from a private CA the message is a different one, and curl needs the CA's certificate.",
    "w": [
      "Without verification, curl cannot tell your server from an impostor.",
      "Plain HTTP sends the token and data unencrypted.",
      "`-v` only prints more detail; it does not change trust.",
      ""
    ],
    "s": "https://curl.se/docs/sslcerts.html",
    "from": [
      "solutions-prep:api-15"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-16",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A script asks an API for 500 records per page and stops when a page holds fewer than 500. The account has 4,000 records. The script always ends after the first page, with 100. Why?",
    "o": [
      "Pages hold 100 at most, so the first looks like the last",
      "The token may read only the first 100 records of each account",
      "The rate limit cut the answer off after the first 100 records",
      "The other 3,900 records were deleted"
    ],
    "a": [
      0
    ],
    "e": "GitHub's API, for example, lowers a larger number to 100 without an error. So never judge the end by the number of rows. Follow what the API gives you: the `next` link, or a field such as `has_more`. And compare your total with another source, such as the number in the web page.",
    "w": [
      "",
      "Then an error or a note about the limit would be likely, and a page size would have nothing to do with it.",
      "A rate limit gives an error such as 429, not a shorter page.",
      "The account shows 4,000."
    ],
    "s": "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api",
    "from": [
      "support-reports:api-16"
    ]
  },
  {
    "id": "api-17",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An export reads page 1, page 2, page 3 and so on, sorted by newest first. New orders come in while it runs. Afterwards some orders are in the file twice. Why?",
    "o": [
      "Each new order pushes a row on to the next page",
      "The API sends each page twice for safety",
      "The script ran twice at the same time and wrote one file",
      "The database has saved these orders twice"
    ],
    "a": [
      0
    ],
    "e": "With page numbers, a page means \"rows 101 to 200 right now\". If a row is added at the top, everything moves by one. If a row is deleted, one is skipped, and that is worse because nobody notices. A cursor means \"go on after this order\", so it stays in place.",
    "w": [
      "",
      "APIs don't do that. The same rows were on two pages.",
      "Then all orders would be there twice, not a few.",
      "The orders are single in the web page."
    ],
    "s": "https://developer.zendesk.com/documentation/api-basics/pagination/understanding-the-limitations-of-offset-pagination/",
    "from": [
      "support-reports:api-17"
    ]
  },
  {
    "id": "api-18",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "2,000 devices lose their connection to an API for a minute. All wait 1, 2, 4 and 8 seconds between tries. The API comes back, and then falls over again every few seconds. What is missing in the devices?",
    "o": [
      "A random part in the waiting time",
      "A shorter waiting time between the tries",
      "A limit of one try",
      "A second API key"
    ],
    "a": [
      0
    ],
    "e": "All devices failed at the same moment and wait equally long, so they come back as one wave. Random extra time, called jitter, spreads them out. Together: wait longer each time, add randomness, set a maximum number of tries, and follow `Retry-After` if the server sends it.",
    "w": [
      "",
      "Then they all come back even sooner, still together.",
      "Then every short problem becomes a failure.",
      "The load stays the same."
    ],
    "s": "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
    "from": [
      "support-reports:api-18"
    ]
  },
  {
    "id": "api-19",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A payment call times out, and the client sends it again. Some customers are charged twice, although the code sends an idempotency key. What do you look for in the code?",
    "o": [
      "Whether a new key is made for each try",
      "Whether the key is long enough",
      "Whether the timeout is long enough for slow payments",
      "Whether the call uses `PUT`"
    ],
    "a": [
      0
    ],
    "e": "The key says \"this is the same payment as before\". If the code makes it inside the retry loop, each try looks like a new payment. Make the key once, save it with the order, and use it again for every try. That helps only as long as the provider keeps the key, which can be just 24 hours at Stripe. Later than that, first look up whether the payment went through.",
    "w": [
      "",
      "A short key could clash with another one. It wouldn't let the same payment through twice.",
      "A longer timeout makes it rarer, but the problem is still there.",
      "A key exists exactly because the call is a `POST`."
    ],
    "s": "https://docs.stripe.com/api/idempotent_requests",
    "from": [
      "support-reports:api-19"
    ]
  },
  {
    "id": "api-20",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A program sends 40 calls per minute. The limit is 60 per minute, but some calls get a 429. The calls all start in the first two seconds of each minute. What explains it?",
    "o": [
      "The limit may also hold for each second",
      "The limit counts failed calls twice",
      "The API key has expired",
      "The program's clock differs from the server's clock"
    ],
    "a": [
      0
    ],
    "e": "Many APIs refill the allowance bit by bit, so 60 per minute can mean one per second. A burst uses it up at once. Spread the calls evenly, for example one every 1.5 seconds. Also ask who else uses the same key or account, because the limit is often shared.",
    "w": [
      "",
      "That could be true somewhere, but the burst at the start explains it already.",
      "Then every call would fail with a 401.",
      "The limit is counted by the server's clock."
    ],
    "s": "https://platform.claude.com/docs/en/api/rate-limits",
    "from": [
      "support-reports:api-20"
    ]
  },
  {
    "id": "api-21",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A bulk call sends 25 records and gets status 200. Later, 3 records are missing. What did the code miss?",
    "o": [
      "The reply itself listed the records that had failed",
      "The API loses about one record in ten without a message",
      "The status should have been 201",
      "The records were sent in the wrong order"
    ],
    "a": [
      0
    ],
    "e": "Bulk calls can succeed in part. DynamoDB's `BatchWriteItem` returns `UnprocessedItems`, and Kinesis `PutRecords` returns `FailedRecordCount`. Send only the failed ones again, after a wait. \"It says 200, but something is missing\" should make you think of a partial failure.",
    "w": [
      "",
      "An API that loses data without a word would be unusable. Look at the reply first.",
      "Another success code wouldn't bring the records back.",
      "The order doesn't decide whether they are saved here."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html",
    "from": [
      "support-reports:api-21"
    ]
  },
  {
    "id": "api-22",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "You ask an API for a private project with your token and get `404`. A colleague's token gets `200` for the same address. What do you think of first?",
    "o": [
      "Your token has no access, and the API hides that",
      "The project was deleted in the time between the two calls",
      "The address has a typing error",
      "The API is down for you"
    ],
    "a": [
      0
    ],
    "e": "Some APIs send 404 instead of 403 for things you may not see, because a 403 would confirm that they exist. GitHub does this. So a 404 on something that exists means: check the login, the account and the scopes before you check the address.",
    "w": [
      "",
      "Then your colleague would soon get a 404 as well. Ask them to repeat the call.",
      "It's the same address as your colleague's.",
      "A 404 is an answer from a working API."
    ],
    "s": "https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api",
    "from": [
      "support-reports:api-22"
    ]
  },
  {
    "id": "api-23",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Two employees edit the same customer record in two browser tabs. Both save. The first change is gone, and nobody saw an error. How can the API prevent this?",
    "o": [
      "With `If-Match`: it refuses a save that starts from an old version",
      "With a queue: it saves both changes, one after the other",
      "With a delay: it answers slowly enough that people don't overlap",
      "With a lock: whoever opens the record first keeps it for a day"
    ],
    "a": [
      0
    ],
    "e": "This is called the lost update. The `ETag` of the first `GET` is the version. The second save comes with an old version, gets a 412, and the user can load the new state and look again.",
    "w": [
      "",
      "The second one still overwrites the first.",
      "Two people can overlap at any speed.",
      "Then nobody can work if someone leaves a tab open."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match",
    "from": [
      "support-reports:api-23"
    ]
  },
  {
    "id": "api-24",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A shop's webhook endpoint creates an invoice, sends an email and then answers with `200`. That takes 40 seconds. Customers get two or three emails. Why?",
    "o": [
      "The sender gave up waiting and sent the event again",
      "The email server sends each email three times",
      "The customers clicked on the button two or three times",
      "The event has the wrong signature"
    ],
    "a": [
      0
    ],
    "e": "A sender waits only a short time for a 2xx. Save the event, answer at once, and do the work afterwards from a queue. Also store the ID of each event, so that a second delivery changes nothing. You need both parts, because deliveries can repeat for other reasons too.",
    "w": [
      "",
      "Then other emails would be sent three times too.",
      "Then there would be several orders as well.",
      "Then the endpoint would refuse it, and no email would go out."
    ],
    "s": "https://docs.stripe.com/webhooks",
    "from": [
      "support-reports:api-24"
    ]
  },
  {
    "id": "api-25",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A subscription shows as \"active\" although the customer cancelled it. The webhook log shows `subscription.cancelled` at 10:02:05 and `subscription.updated` at 10:02:06. The endpoint saves whatever comes last. What is wrong?",
    "o": [
      "It trusts the order of arrival, which isn't guaranteed",
      "It needs the events a second time from the sender",
      "It is too slow to handle two events within one second",
      "It never received the event for the cancellation"
    ],
    "a": [
      0
    ],
    "e": "Many senders don't promise the order. On an event, ask the API for the current state of the subscription. That works with every sender. Compare the times inside the events only if the sender recommends it: Stripe says not to, because its time counts whole seconds.",
    "w": [
      "",
      "The same events would only arrive again.",
      "Both arrived and were saved.",
      "The log shows it at 10:02:05."
    ],
    "s": "https://docs.stripe.com/webhooks",
    "from": [
      "support-reports:api-25"
    ]
  },
  {
    "id": "api-26",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Webhook signatures check out in the test system. In production, every one fails. The code is the same. What do you compare first?",
    "o": [
      "The signing secret, which differs for each endpoint",
      "The certificate of the production server, and when it ends",
      "The number of events per minute",
      "The version of JSON"
    ],
    "a": [
      0
    ],
    "e": "If all fail, compare the secret first. If it's right, look for something that changes the body: a framework or a proxy that reads the JSON and writes it again usually breaks every signature. The signature covers the exact bytes, so check it before you parse the body.",
    "w": [
      "",
      "If it were bad, the event wouldn't arrive at all.",
      "The number doesn't change a signature.",
      "There is only one, and the code is the same."
    ],
    "s": "https://docs.stripe.com/webhooks",
    "from": [
      "support-reports:api-26"
    ]
  },
  {
    "id": "api-27",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Webhooks stop after a website moves from `http` to `https`. The site itself works. The sender's log shows `301` for every delivery. What do you do?",
    "o": [
      "Enter the new `https` address at the sender",
      "Remove the redirect, so that both addresses work again",
      "Ask the sender for more tries",
      "Turn off the signature check"
    ],
    "a": [
      0
    ],
    "e": "Stripe, for example, counts a redirect as a failed delivery. A browser hides this from you, because it follows the redirect. So test the address with `curl -i -X POST`, without `-L`, and look at the first status. Then ask the sender to deliver the lost events again.",
    "w": [
      "",
      "Visitors with old links would then stay on the insecure address.",
      "Every try ends at the same redirect.",
      "The events never reached the code that checks it."
    ],
    "s": "https://docs.stripe.com/webhooks",
    "from": [
      "support-reports:api-27"
    ]
  },
  {
    "id": "api-28",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Sign-in with Microsoft works on `https://app.example.com`. On the new address `https://portal.example.com`, Microsoft shows an error that the redirect address doesn't match. What do you fix?",
    "o": [
      "Register the new callback address with the app",
      "Give the user a license for the new address",
      "Create a DNS record at Microsoft for the new address",
      "Turn on CORS on the new site for Microsoft's sign-in page"
    ],
    "a": [
      0
    ],
    "e": "After the sign-in, the user is sent back only to addresses that were registered before. Otherwise an attacker could have the code sent to their own site. The two have to match: `http` or `https`, the port, and the path with its capital letters. Only for `localhost` does Microsoft ignore the port.",
    "w": [
      "",
      "The error is about an address, not about the user.",
      "The new site already loads.",
      "The browser is sent to another page. No script reads a reply here."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity-platform/reply-url",
    "from": [
      "support-reports:api-28"
    ]
  },
  {
    "id": "api-29",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Sign-in works, but sometimes the app shows `invalid_grant` when it exchanges the code for a token. It happens to users who press the back button or reload the page. Why?",
    "o": [
      "Each code works only once, and only briefly",
      "The user has changed the password since the last sign-in",
      "The app asks for too many scopes",
      "The app's secret is wrong"
    ],
    "a": [
      0
    ],
    "e": "A reload sends the used code again, and the server refuses it. The standard recommends a life of 10 minutes at most. After the exchange, send the browser to a clean address without the code, and start a new sign-in when the exchange fails.",
    "w": [
      "",
      "That can end a session, but it has nothing to do with a reload.",
      "That error comes earlier, on the sign-in page.",
      "Then it would fail for everyone, with `invalid_client`."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc6749.html",
    "from": [
      "support-reports:api-29"
    ]
  },
  {
    "id": "api-30",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Two copies of a job share one refresh token. Now and then both are signed out at the same time. The provider gives out a new refresh token at each use. What happened?",
    "o": [
      "Both used the same token, which looked like a theft",
      "The access token was too short",
      "The provider limits an account to one job",
      "The user signed out in the browser, which ended both"
    ],
    "a": [
      0
    ],
    "e": "With rotation, each refresh token works once. Some providers allow a short overlap, 30 seconds by default at Okta. If an old one comes back after that, the provider can't know who has the right one, so it ends all of them. Let one place refresh the token and share the result, with a lock around it.",
    "w": [
      "",
      "Its length doesn't matter.",
      "The provider doesn't know how many jobs there are. It only sees tokens.",
      "Then it wouldn't depend on two copies running at once."
    ],
    "s": "https://developer.okta.com/docs/guides/refresh-tokens/main/",
    "from": [
      "support-reports:api-30"
    ]
  },
  {
    "id": "api-31",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A token works on the orders API and gets a `401` on the billing API. It hasn't expired, and both use the same sign-in service. Where in the token do you look?",
    "o": [
      "At `aud`, which names the API it is for",
      "At `exp`, which says when the token will end",
      "At the signature, which must be wrong",
      "At the length of the token"
    ],
    "a": [
      0
    ],
    "e": "An API must refuse a token that was made for someone else. Ask the sign-in service for a token for the billing API. While you are there, compare `iss` (who made it) and the scopes. Decode it on your own computer, not on a website, because a token works like a password.",
    "w": [
      "",
      "It hasn't expired, and the other API accepts it.",
      "Then the orders API would refuse it as well.",
      "The length has no meaning."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7519.html",
    "from": [
      "support-reports:api-31"
    ]
  },
  {
    "id": "api-32",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Since last night, some app servers refuse every new token with \"unknown key\". Others accept the same token. The sign-in service changed its signing key at midnight. What is going on?",
    "o": [
      "Some servers still hold the old list of public keys",
      "The new tokens aren't signed",
      "The clocks of some servers are several minutes wrong",
      "The users must sign in again"
    ],
    "a": [
      0
    ],
    "e": "A token names its key with `kid`, and the app looks it up in the provider's list. When the app finds an unknown `kid`, it should load the list again, but not at every request. A restart fixes it today. The code should fix it for the next change.",
    "w": [
      "",
      "Then all servers would refuse them.",
      "That gives an error about the time, not about the key.",
      "They did. These are new tokens."
    ],
    "s": "https://openid.net/specs/openid-connect-core-1_0.html",
    "from": [
      "support-reports:api-32"
    ]
  },
  {
    "id": "api-33",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A company blocks an employee's account at 9:00. The employee can still use the app until 10:00. The app checks a signed token (JWT) and doesn't ask anyone. Why does it still let them in?",
    "o": [
      "The token stays valid until its own end time",
      "The app keeps the password for one hour",
      "The block takes an hour to travel through DNS",
      "The token was made with the wrong key"
    ],
    "a": [
      0
    ],
    "e": "The app trusts the signature and the time, so nobody tells it about the block. That's the price of not asking. Short lives, such as 5 to 15 minutes, limit the gap. For risky actions, ask the sign-in service, or keep a list of blocked tokens.",
    "w": [
      "",
      "The app never sees the password.",
      "Accounts aren't in DNS.",
      "Then the app would have refused it from the start."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7519.html",
    "from": [
      "support-reports:api-33"
    ]
  },
  {
    "id": "api-34",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A partner wants to read calendar data of its own users from your product. Which login fits: an API key or OAuth?",
    "o": [
      "OAuth, because each user can allow it and take it back",
      "An API key, because it's a safer kind of password",
      "An API key for each user, which the partner collects by email",
      "Neither. The partner should ask for the users' passwords"
    ],
    "a": [
      0
    ],
    "e": "Ask whose data it is. If a program reads its own company's data, a key or the client credentials flow is enough. If it acts for a person, that person has to agree, and OAuth was made for that.",
    "w": [
      "",
      "A key says which project is calling. It doesn't say which user has agreed.",
      "Keys in emails leak, and they usually have no scopes and no end date.",
      "Never. A password gives full access and can't be limited."
    ],
    "s": "https://developers.google.com/identity/protocols/oauth2",
    "from": [
      "support-reports:api-34"
    ]
  },
  {
    "id": "api-35",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer writes: \"By mistake we published our API key on GitHub. We have deleted the file. Are we safe?\" What do you answer?",
    "o": [
      "No. Replace the key now, and check how it was used",
      "Yes, if the file was public for less than an hour",
      "Yes, because Git removes a deleted file from its history",
      "No. Make the repository private and keep the key"
    ],
    "a": [
      0
    ],
    "e": "A secret that was public is no longer a secret. First the new key, then turn off the old one, so that nothing breaks longer than needed. If it's being misused right now, turn it off at once. Then look at the logs, and put keys in a secret store, not in the code.",
    "w": [
      "",
      "Programs search public code all the time. Minutes can be enough.",
      "The old version stays in the history.",
      "Whoever copied the key can still use it."
    ],
    "s": "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository",
    "from": [
      "support-reports:api-35"
    ]
  },
  {
    "id": "api-36",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On Monday morning nobody at a company can sign in to your product with SSO. The error says that the signature isn't valid. On Friday it worked. What is the most likely cause?",
    "o": [
      "Their identity provider signs with a new certificate",
      "All users changed their passwords at the weekend",
      "The web certificate of your product expired at the weekend",
      "The users were removed from the group"
    ],
    "a": [
      0
    ],
    "e": "\"Everyone, at once, about the signature\" means the certificate. Such certificates expire, or an admin renews them. Load the new one into your product's SSO settings. Next time, add the new one before the old one ends, if the product can hold two.",
    "w": [
      "",
      "Passwords are checked by the identity provider. The error is about a signature.",
      "Then the browser would show a warning before the sign-in.",
      "Then the message would be about access, and it wouldn't hit everybody."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on",
    "from": [
      "support-reports:api-36"
    ]
  },
  {
    "id": "api-37",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "SSO works for a whole company, but one new employee gets a second, empty account in your product. Their old account was made with an invitation by email. What do you check?",
    "o": [
      "Whether SSO sends the same ID as the old account has",
      "Whether the company's signing certificate is still valid",
      "Whether the employee uses the right browser",
      "Whether the product is down"
    ],
    "a": [
      0
    ],
    "e": "The product finds the account by one value, often the `NameID` or the email. If the old account has `Kim.Lee@example.com` and SSO sends `kim.lee@example.com` or a number, the product sees a new person. Compare the two values in the SAML reply, then link the accounts.",
    "w": [
      "",
      "It works for everyone else.",
      "The sign-in itself worked.",
      "It just created an account."
    ],
    "s": "https://docs.gitlab.com/user/group/saml_sso/troubleshooting/",
    "from": [
      "support-reports:api-37"
    ]
  },
  {
    "id": "api-38",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An admin removes a person from the app in Microsoft Entra ID at 14:00. At 14:20 the person is still active in your product. SCIM is set up and worked last week. What do you say?",
    "o": [
      "This can be normal. Changes are sent about every 40 minutes",
      "SCIM is broken. Delete the person by hand, and set it up again",
      "SCIM only creates people. It never removes them",
      "The person must sign out first"
    ],
    "a": [
      0
    ],
    "e": "Then give a fast way for urgent cases: the admin can send this one person right away (\"provision on demand\") or end the sessions in your product. The first way doesn't work for an account that was disabled or deleted in Entra. If nothing has changed after two runs, read the provisioning log. It shows each person and the reason for an error.",
    "w": [
      "",
      "Wait for the next run first. A change by hand can cause a mismatch.",
      "It can also turn accounts off.",
      "The change doesn't depend on the person."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups",
    "from": [
      "support-reports:api-38"
    ]
  },
  {
    "id": "api-39",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "SCIM can't create one user. Your product answers with `409` and `uniqueness`. All other users are created. What does this mean?",
    "o": [
      "An account with the same name or email already exists",
      "The product has no free licenses for new users",
      "The token for SCIM has expired",
      "The user has no manager"
    ],
    "a": [
      0
    ],
    "e": "Often the person signed up earlier by themselves. SCIM first searches for the user by one field, for example `externalId`. The old account has nothing there, so the search finds nothing. Creating a new one then fails, because the name or the email is taken. Give the old account the value that SCIM searches for, then run it again.",
    "w": [
      "",
      "That is a different message, and other new users would fail too.",
      "Then no user could be created.",
      "A missing field gives a 400, not a conflict."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7644.html",
    "from": [
      "support-reports:api-39"
    ]
  },
  {
    "id": "api-sol-01",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A merchant's developer asks which of the payment provider's three keys may go in the checkout page's JavaScript: the API key, the HMAC key or the client key. What do you answer?",
    "o": [
      "Only the client key",
      "Only the API key, because the page calls the API",
      "The HMAC key, so the page can check webhooks",
      "All three, as long as the site uses HTTPS"
    ],
    "a": [
      0
    ],
    "e": "The client key is public by design. It only lets the page load the provider's payment form, and Adyen accepts it only from the website addresses you allow. The API key is a secret for calls from your server. The HMAC key checks, on your server, that a webhook really came from the provider.",
    "w": [
      "",
      "The API key must stay on the server. A copy in the page lets anyone call the API as the merchant.",
      "Webhooks arrive at the server, not the page, and a copied HMAC key lets anyone forge them.",
      "HTTPS protects a key on the way, but anyone who opens the page can still read it."
    ],
    "s": "https://docs.adyen.com/development-resources/client-side-authentication/",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-01"
    ]
  },
  {
    "id": "api-sol-02",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A customer's architect asks which standard does which job: proving who the user is, or granting an app access to an API. What is the best answer?",
    "o": [
      "OpenID Connect or SAML proves who signed in; OAuth 2.0 grants access",
      "OAuth 2.0 proves who signed in; SAML grants access to APIs",
      "SCIM proves who signed in; LDAP grants access",
      "Each of them does both jobs, so pick any"
    ],
    "a": [
      0
    ],
    "e": "Authentication proves that you are who you say you are. Authorization grants permission to do something. Microsoft's identity docs map OpenID Connect, and SAML in many enterprise apps, to authentication, and OAuth 2.0 to authorization. SCIM creates and removes accounts, and LDAP reads and writes a directory.",
    "w": [
      "",
      "OAuth 2.0 alone is not a sign-in protocol. OpenID Connect adds sign-in on top of it.",
      "SCIM provisions accounts and LDAP is a directory protocol. Neither is how a cloud app signs people in or grants API access.",
      "Each solves one problem. Mixing them up is how an integration ends up with the wrong token."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-02"
    ]
  },
  {
    "id": "api-sol-03",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A partner's SOAP service answers your call with a `Fault` whose code is `Sender`. Whose fix is it, and should you retry?",
    "o": [
      "Yours: the message was wrong, so fix the request before you send it again",
      "The partner's: their server failed, so retry the same message later",
      "Nobody's: a Fault is only a warning, so read the rest of the reply",
      "The network team's: the connection broke before the reply"
    ],
    "a": [
      0
    ],
    "e": "In SOAP 1.2 the Fault code says where the problem is. `Sender` means the message was badly formed or lacked information, and it is generally not to be resent without a change. `Receiver` means the processing failed on their side, and the same message could succeed later. REST says the same with 4xx against 5xx status codes.",
    "w": [
      "",
      "That describes the `Receiver` code.",
      "A Fault means the call failed.",
      "A broken connection gives no SOAP reply at all."
    ],
    "s": "https://www.w3.org/TR/soap12-part1/",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-03"
    ]
  },
  {
    "id": "api-sol-04",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Your team wants to rename the response field `cust_id` to `customer_id` in a public API. How do you ship it without breaking clients?",
    "o": [
      "Add `customer_id` beside `cust_id`, and drop the old one only in a new version",
      "Rename it in place, because JSON clients read fields by position, not by name",
      "Rename it, and answer `410 Gone` to clients that still ask for the old field",
      "Rename it, and explain the change to every client in the release notes"
    ],
    "a": [
      0
    ],
    "e": "Renaming or removing a response field breaks clients. Adding one does not, as long as clients ignore fields they do not know. GitHub, for example, ships breaking changes only in a new version, named in the `X-GitHub-Api-Version` header, and supports the previous version for at least 24 months. The `Deprecation` and `Sunset` headers tell clients what is going away and when.",
    "w": [
      "",
      "Clients read fields by name, so a rename breaks every client that reads it.",
      "GitHub answers 410 for an API version it no longer supports. It is not a way to rename a field.",
      "Clients break the moment it ships, whatever the notes say."
    ],
    "s": "https://docs.github.com/en/rest/about-the-rest-api/api-versions",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-04"
    ]
  },
  {
    "id": "api-sol-05",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Your endpoint can return JSON or XML. A request arrives with only `Accept: text/csv`. Which answers follow HTTP's rules? Pick two.",
    "o": [
      "`406 Not Acceptable`",
      "`200` with JSON, your default format, labeled `Content-Type: application/json`",
      "`200` with JSON, labeled `Content-Type: text/csv`",
      "`415 Unsupported Media Type`"
    ],
    "a": [
      0,
      1
    ],
    "e": "`Accept` lists the formats the client can read. The server picks one and names it in `Content-Type`. When nothing matches, it may answer 406, or send its default format, which MDN calls sometimes the better choice. Either way, `Content-Type` must say what the body really is.",
    "w": [
      "",
      "",
      "The label must match the body. A client that trusts it will fail to read the reply.",
      "415 is about the format of the body the client sent, not the format it wants back."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/406",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-05"
    ]
  },
  {
    "id": "api-sol-06",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "After a change on the domain controllers, a customer's old on-premises app fails for everyone with \"Strong Authentication Required\". It binds to Active Directory on port 389 with a name and password. What is the likely cause and fix?",
    "o": [
      "The domain now requires LDAP signing. Move the app to LDAPS on port 636",
      "Every user's password expired at once. Reset the passwords in bulk",
      "Port 389 is now closed for good. Point the app at port 443 instead",
      "The app must now use SCIM, so replace LDAP with a SCIM connector"
    ],
    "a": [
      0
    ],
    "e": "When a domain requires LDAP signing, it rejects unsigned SASL binds and simple binds on a clear text connection, and such clients stop working with \"Strong Authentication Required\". LDAPS on TCP port 636 starts TLS before any LDAP traffic, so the bind is protected. The domain controller then needs a certificate that the app trusts and that names it.",
    "w": [
      "",
      "Expired passwords give invalid credentials, result code 49, for those users, not this message for everyone.",
      "443 is HTTPS. LDAP over TLS uses 636, or 3269 for the global catalog.",
      "SCIM adds and removes accounts in cloud apps. It does not check a password at sign-in."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-signing-in-windows-server",
    "from": [
      "solutions-gtm-2026-12-23:api-sol-06"
    ]
  }
]);
