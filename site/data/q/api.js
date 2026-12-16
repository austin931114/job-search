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
      "solutions"
    ],
    "q": "A customer's integration worked all morning. Now every call returns `401` with `WWW-Authenticate: Bearer error=\"invalid_token\", error_description=\"The access token expired\"`. What do you tell them to do?",
    "o": [
      "Get a new access token, for example with the refresh token, and resend the call",
      "Ask an admin to grant the integration user more permissions",
      "Wait for the rate limit window to reset and try again",
      "Switch the request from `POST` to `PUT` so it can be retried"
    ],
    "a": [
      0
    ],
    "e": "Under the bearer token rules, `invalid_token` with status 401 means the token itself is expired, revoked, or malformed. The client can obtain a new token and retry. Permissions are a different error: `insufficient_scope` with status 403.",
    "w": [
      "",
      "More permissions do not revive an expired token; the server cannot accept the token at all.",
      "A rate limit returns 429, not 401 with `invalid_token`.",
      "The method has nothing to do with token expiry; the same token fails on every method."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc6750.html",
    "from": [
      "solutions-prep:api-01"
    ]
  },
  {
    "id": "api-02",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-03",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's bulk export script gets `HTTP/1.1 429 Too Many Requests` with `Retry-After: 120`. Their script retries right away in a loop. What should the script do?",
    "o": [
      "Retry immediately but from a second API key",
      "Treat 429 as fatal and stop the export",
      "Wait at least 120 seconds before sending the next request",
      "Wait 120 milliseconds, then retry"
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
    ]
  },
  {
    "id": "api-04",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer runs `curl -v -d '{\"name\":\"demo\"}' https://api.example.com/v1/items` and gets `415`. The verbose output shows `> Content-Type: application/x-www-form-urlencoded`. What is wrong?",
    "o": [
      "The server rejected the token, so the body was never read",
      "The JSON is invalid because the keys use double quotes",
      "The server is down and the `>` line is its error message",
      "The body is JSON but curl labeled it as form data; use `--json` or set the header"
    ],
    "a": [
      3
    ],
    "e": "With `-d`, curl sends a POST with the content type `application/x-www-form-urlencoded`. A server that expects JSON answers 415 Unsupported Media Type. `--json` sends the data with `Content-Type: application/json` and `Accept: application/json`.",
    "w": [
      "An auth failure returns 401 or 403, not 415.",
      "Double quotes are correct in JSON; single quotes would be invalid.",
      "In `curl -v`, lines starting with `>` are headers curl sent, not server output.",
      ""
    ],
    "s": "https://curl.se/docs/manpage.html",
    "from": [
      "solutions-prep:api-04"
    ]
  },
  {
    "id": "api-05",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A `PUT` returns `422 Unprocessable Content` with `{\"message\": \"content is not valid Base64\"}`. The customer plans to add automatic retries. What do you tell them?",
    "o": [
      "The request parsed fine but the data broke a rule; fix the field, since an unchanged retry fails again",
      "The server had a temporary fault, so retries with backoff will fix it",
      "The JSON could not be parsed, so check for a missing bracket",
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
    ]
  },
  {
    "id": "api-06",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-07",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-08",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-09",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-10",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-11",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "On a call, a customer pastes a signed JWT access token into chat and says it is safe because \"it is signed, so nobody can read it\". What is correct?",
    "o": [
      "They are right: signing encrypts the claims",
      "Only the header is readable; the payload is encrypted",
      "Nobody can use it without the signing key",
      "Anyone can decode and read the claims; signing only shows they were not changed"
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
    ]
  },
  {
    "id": "api-12",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    ]
  },
  {
    "id": "api-13",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer uses SAML SSO with your GitLab group. An employee left and was disabled in their identity provider, but still shows as a group member. What closes this gap?",
    "o": [
      "Shorten the SAML session to five minutes",
      "Ask the employee to sign out",
      "Set up SCIM so the identity provider deprovisions the user",
      "Rotate the SAML signing certificate"
    ],
    "a": [
      2
    ],
    "e": "SSO checks a user only when they sign in. SCIM is a separate API that the identity provider calls to create and deactivate users and sync group membership. With GitLab SCIM, removing a user in the identity provider revokes their group membership after the next sync.",
    "w": [
      "A shorter session limits sign in but does not remove the membership record.",
      "A departed employee cannot be relied on, and signing out does not remove membership.",
      "",
      "A new certificate affects sign in for everyone and does not deprovision anyone."
    ],
    "s": "https://docs.gitlab.com/user/group/saml_sso/scim_setup/",
    "from": [
      "solutions-prep:api-13"
    ]
  },
  {
    "id": "api-14",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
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
    "e": "GitLab computes the `webhook-signature` HMAC over the message ID, timestamp, and raw body. Re-serialized JSON can differ in spacing or key order, so the HMAC changes. Use the raw bytes, compare in constant time, and check that `webhook-timestamp` is recent to block replays.",
    "w": [
      "",
      "The compare method is not the cause, and GitLab advises a constant time compare.",
      "Any sender can set an event header, so it proves nothing.",
      "A failing response triggers retries and can disable the webhook; the signature will still not match."
    ],
    "s": "https://docs.gitlab.com/user/project/integrations/webhooks/",
    "from": [
      "solutions-prep:api-14"
    ]
  },
  {
    "id": "api-15",
    "t": "api",
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's test call to your staging API fails with `SSL certificate problem: self-signed certificate`. Their engineer proposes adding `-k` to every `curl` command, including production scripts. What do you recommend?",
    "o": [
      "Use `-k` everywhere, since the data is already encrypted",
      "Switch the URL to `http://` to skip TLS",
      "Add `-v` so curl trusts the certificate",
      "Pass the staging CA certificate with `--cacert` and keep verification on"
    ],
    "a": [
      3
    ],
    "e": "curl verifies the server certificate against its CA store and checks it was issued for the host name. `-k` turns that check off, and the curl docs say never to skip it in production. For a self-signed or private CA, give curl that CA file with `--cacert`.",
    "w": [
      "Without verification, curl cannot tell your server from an impostor.",
      "Plain HTTP sends the token and data unencrypted.",
      "`-v` only prints more detail; it does not change trust.",
      ""
    ],
    "s": "https://curl.se/docs/sslcerts.html",
    "from": [
      "solutions-prep:api-15"
    ]
  }
]);
