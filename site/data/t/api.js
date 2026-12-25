// Term cards, primary topic APIs and integrations. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "rest-api",
    "term": "REST API",
    "full": "Representational State Transfer application programming interface",
    "topic": "api",
    "match": [
      "REST API",
      "REST APIs",
      "RESTful"
    ],
    "short": "An API where each thing (a user, an issue, an order) has a URL and you act on it with standard HTTP methods such as `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.",
    "more": "`GET` reads, `POST` creates or triggers an action, `PUT` replaces, `PATCH` changes part of a record, and `DELETE` removes. The server answers with a status code and usually a JSON body. Collections such as `/projects` return lists in pages.",
    "ex": "`GET /api/v4/projects/42/issues?state=opened&per_page=50` lists open issues of project 42, 50 per page.",
    "vs": "A webhook is the reverse direction: the service calls your URL when something happens, instead of you calling its API.",
    "test": "When a customer reports a failing call, ask for four things: the method, the full URL, the status code, and the response body.",
    "see": [
      "http-status-code",
      "idempotent",
      "pagination"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:rest-api"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "idempotent",
    "term": "Idempotent method",
    "topic": "api",
    "match": [
      "idempotent",
      "idempotency",
      "safe method",
      "safe methods"
    ],
    "short": "A request that has the same intended effect on the server whether you send it once or many times, so it is safe to retry.",
    "more": "`GET`, `HEAD`, `OPTIONS`, `PUT`, and `DELETE` are idempotent. `POST` and `PATCH` are not guaranteed to be. Safe methods such as `GET` and `HEAD` go further: they are meant only to read. The status code may differ on a repeat; a second `DELETE` can return 404.",
    "ex": "`PUT /users/42` with the full record, sent three times, leaves one user 42. `POST /orders` sent three times can create three orders.",
    "vs": "An idempotency key is a header that makes a non-idempotent `POST` safe to retry; idempotent methods do not need one.",
    "test": "Before you tell a customer to retry, check the method. Retrying `PUT` or `DELETE` is safe; retrying `POST` can duplicate data unless the API supports idempotency keys.",
    "see": [
      "idempotency-key",
      "rest-api",
      "webhook"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:idempotent"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "retry-after",
    "term": "Retry-After",
    "topic": "api",
    "match": [
      "Retry-After"
    ],
    "short": "A response header that tells the client how long to wait before trying again.",
    "more": "The value is either a number of seconds, such as `120`, or an HTTP date. It is sent with 429 Too Many Requests and 503 Service Unavailable. Support across clients and servers is not consistent, so check that the client honours it.",
    "ex": "`HTTP/1.1 429 Too Many Requests` with `Retry-After: 120` means wait 2 minutes.",
    "test": "When a script gets 429, the first fix is to read `Retry-After` and sleep that long, not to retry in a tight loop.",
    "see": [
      "rate-limit",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:retry-after"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "content-type",
    "term": "Content-Type",
    "topic": "api",
    "match": [
      "Content-Type",
      "media type",
      "media types",
      "Accept header"
    ],
    "short": "The request or response header that names the format of the body, such as `application/json`.",
    "more": "If the request body is JSON but the header says otherwise, or is missing, a server can answer 415 Unsupported Media Type. The `Accept` request header is different: it says which formats the client wants back. A 415 response may list the accepted types in `Accept-Post`.",
    "ex": "`Content-Type: application/json; charset=UTF-8` on a `POST` with a JSON body.",
    "vs": "`Content-Type` describes what you send. `Accept` describes what you want to receive.",
    "test": "A 415 almost always means the `Content-Type` header. Check it first in `curl -v` output, on the lines that start with `>`.",
    "see": [
      "curl-verbose",
      "http-status-code",
      "rest-api"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:content-type"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "pagination",
    "term": "Pagination",
    "topic": "api",
    "match": [
      "pagination",
      "paginate",
      "paginated",
      "keyset pagination",
      "cursor pagination",
      "Link header"
    ],
    "short": "Returning a long list in pages, so the client fetches it in several requests instead of one huge response.",
    "more": "Offset pagination uses page numbers, such as `page` and `per_page`. Keyset or cursor pagination returns a pointer to the next item, so speed does not depend on the size of the list. Many APIs put the next page URL in a `Link` header with `rel=\"next\"`.",
    "ex": "GitLab: `per_page` defaults to 20 with a maximum of 100. Above 10,000 records it omits `x-total`, `x-total-pages`, and `rel=\"last\"`.",
    "vs": "Offset pagination lets you jump to page 50. Keyset pagination only goes forward and back, but stays fast on large lists.",
    "test": "Tell a customer to follow the `next` link until it is absent rather than build page URLs from a total count.",
    "see": [
      "rest-api",
      "rate-limit"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:pagination"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "rate-limit",
    "term": "Rate limit",
    "topic": "api",
    "match": [
      "rate limit",
      "rate limits",
      "rate limiting",
      "rate-limited",
      "throttled"
    ],
    "short": "A cap on how many requests a client may send in a time window; requests over the cap are rejected with 429.",
    "more": "Providers count by user, by token, or by IP address. Many send headers that show the limit and how much is left. GitLab sends `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset`, and adds `Retry-After` on a 429.",
    "ex": "GitLab returns `429` with the body `Retry later` and `Retry-After: 37` when a user goes over the authenticated API limit.",
    "vs": "A 503 also means try later, but it is about the server being unavailable, not about your request count.",
    "test": "Ask the customer for the response headers, not just the status. `RateLimit-Remaining` and `Retry-After` show how close they are and how long to wait.",
    "see": [
      "retry-after",
      "pagination",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:rate-limit"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "idempotency-key",
    "term": "Idempotency key",
    "topic": "api",
    "match": [
      "idempotency key",
      "idempotency keys",
      "Idempotency-Key"
    ],
    "short": "A unique value the client sends with a `POST` so the server can spot a retry of the same request and not act twice.",
    "more": "The client makes one key per operation, often a UUID, and reuses it on every retry of that operation. The IETF draft says a reused key with a different body should get 422, and a reused key while the first request is still running should get 409. The header is still an Internet-Draft, not an RFC.",
    "ex": "`Idempotency-Key: \"8e03978e-40d5-43e8-bc93-6894a57f9324\"` on `POST /payments`.",
    "vs": "An event ID on a webhook does the same job in the other direction: it lets the receiver skip duplicate deliveries.",
    "test": "For any create call that touches money or orders, ask whether the API supports idempotency keys and whether the client reuses the key on retries.",
    "see": [
      "idempotent",
      "webhook"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:idempotency-key"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "api-key",
    "term": "API key",
    "topic": "api",
    "match": [
      "API key",
      "API keys",
      "personal access token",
      "personal access tokens"
    ],
    "short": "A long secret string, created once, that a script sends with each request to prove which account it acts for.",
    "more": "It usually lives until someone revokes it or it hits a set expiry. GitLab personal, project, and group access tokens are of this kind and go in a `PRIVATE-TOKEN` header or as `Authorization: Bearer`. GitLab returns 401 when the token is missing or invalid.",
    "ex": "`curl --header \"PRIVATE-TOKEN: <your_token>\" https://gitlab.example.com/api/v4/projects`",
    "vs": "An OAuth 2.0 access token is issued by an authorization server, is short lived (GitLab OAuth tokens last two hours by default), and carries scopes a user or admin approved.",
    "test": "For a quick test or a single internal script, a key is simple. For a third party app acting for many users, recommend OAuth 2.0.",
    "see": [
      "oauth-2",
      "bearer-token",
      "scope"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:api-key"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "oauth-2",
    "term": "OAuth 2.0",
    "topic": "api",
    "match": [
      "OAuth",
      "OAuth 2.0",
      "OAuth2"
    ],
    "short": "A standard way for an app to get a limited, expiring access token to an API, without ever seeing the user's password.",
    "more": "There are four roles: the resource owner (usually the user), the client (the app), the authorization server (issues tokens), and the resource server (the API). The client gets a token through a grant, such as the authorization code grant or the client credentials grant, then sends it on each API call.",
    "ex": "A BI tool asks the user to approve `read_api` access in the provider's sign in page, then calls the API with the token it receives.",
    "vs": "OAuth 2.0 is about access to an API. OpenID Connect adds a layer on top that also tells the app who the user is.",
    "test": "Name the four roles and say which grant fits: authorization code when a user is present, client credentials for a server job with no user.",
    "see": [
      "authorization-code-grant",
      "client-credentials-grant",
      "scope",
      "oidc"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:oauth-2"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "authorization-code-grant",
    "term": "Authorization code grant",
    "topic": "api",
    "match": [
      "authorization code grant",
      "authorization code flow",
      "authorization code"
    ],
    "short": "The OAuth 2.0 flow where the user signs in and approves access in a browser, and the app swaps a short lived code for tokens.",
    "more": "The app redirects the browser to the authorization server with its client ID, scopes, a `state` value, and a redirect URI. After the user approves, the server redirects back with a code. The app sends the code to the token endpoint and gets an access token and often a refresh token. The code should expire within 10 minutes and works only once.",
    "ex": "`https://auth.example.com/authorize?response_type=code&client_id=bi-tool&scope=read_api&state=x81k&redirect_uri=https://bi.example.com/cb`",
    "vs": "The client credentials grant has no user and no browser step.",
    "test": "Walk through the steps in order: redirect to sign in, user approves, code comes back, app swaps the code for tokens. Point out that the code is single use.",
    "see": [
      "oauth-2",
      "refresh-token",
      "client-credentials-grant"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:authorization-code-grant"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "client-credentials-grant",
    "term": "Client credentials grant",
    "topic": "api",
    "match": [
      "client credentials",
      "client credentials grant"
    ],
    "short": "The OAuth 2.0 flow for a server acting as itself: it sends its client ID and secret to the token endpoint and gets an access token.",
    "more": "There is no user and no browser step. Only confidential clients, ones that can keep a secret, may use it. The response should not include a refresh token, so the client simply requests a new access token when the old one expires.",
    "ex": "`POST /oauth/token` with `grant_type=client_credentials` and the client ID and secret, returning `{\"access_token\":\"...\",\"expires_in\":3600}`.",
    "vs": "The authorization code grant acts for a user who signed in and approved.",
    "test": "Recommend it for nightly syncs and service to service calls. Never put the client secret in a browser or mobile app.",
    "see": [
      "oauth-2",
      "authorization-code-grant",
      "scope"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:client-credentials-grant"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "refresh-token",
    "term": "Refresh token",
    "topic": "api",
    "match": [
      "refresh token",
      "refresh tokens"
    ],
    "short": "A long lived credential the app sends to the authorization server to get a new access token when the old one expires.",
    "more": "It goes only to the authorization server, never to the API. A refreshed access token has the same or a narrower scope. The server decides whether to issue one at all.",
    "ex": "`POST /oauth/token` with `grant_type=refresh_token&refresh_token=tGzv3JOkF0XG5Qx2TlKWIA`",
    "vs": "The access token is what the API checks on each call. The refresh token only buys a new access token.",
    "test": "Integrations that break exactly after the token lifetime usually never use their refresh token. Check for `invalid_token` on a 401.",
    "see": [
      "oauth-2",
      "bearer-token",
      "authorization-code-grant"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:refresh-token"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "scope",
    "term": "Scope",
    "topic": "api",
    "local": true,
    "match": [
      "scope",
      "scopes"
    ],
    "short": "A named permission attached to an OAuth access token, such as `read_api` or `write_repository`, that limits what the token can do.",
    "more": "The client asks for scopes as a space separated list. The authorization server may grant fewer and must then say so. A call that needs a scope the token lacks gets 403 with `error=\"insufficient_scope\"`.",
    "ex": "`scope=read_api read_user` in the authorization request.",
    "vs": "A role or permission inside the app controls what the user may do. A scope limits what this one token may do, even for an admin user.",
    "test": "If reads work and writes return 403, check the token's scopes before the user's role.",
    "see": [
      "oauth-2",
      "bearer-token",
      "api-key"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:scope"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "bearer-token",
    "term": "Bearer token",
    "topic": "api",
    "match": [
      "bearer token",
      "bearer tokens",
      "Bearer",
      "Authorization header"
    ],
    "short": "A token that works for whoever presents it, sent in the `Authorization: Bearer` header.",
    "more": "The server sends `WWW-Authenticate` with an error code when it rejects one: `invalid_token` with 401 for an expired or revoked token, `insufficient_scope` with 403 for missing permission, and `invalid_request` with 400 for a malformed request. Use TLS for every call and do not put tokens in URLs, because URLs get logged.",
    "ex": "`Authorization: Bearer mF_9.B5f-4.1JqM`",
    "vs": "401 `invalid_token` means get a new token. 403 `insufficient_scope` means get a token with more scope.",
    "test": "Anyone who copies a bearer token can use it. Treat a pasted token as leaked and ask the customer to revoke it.",
    "see": [
      "jwt",
      "scope",
      "refresh-token"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:bearer-token"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "jwt",
    "term": "JWT",
    "full": "JSON Web Token",
    "topic": "api",
    "match": [
      "JWT",
      "JWTs",
      "JSON Web Token",
      "JSON Web Tokens"
    ],
    "short": "A compact token made of three base64url parts joined by dots: a header, a JSON set of claims, and a signature.",
    "more": "Common claims are `iss` (who issued it), `sub` (who it is about), `aud` (who it is for), `exp` (when it expires), and `iat` (when it was issued). A signed JWT shows the claims were not changed, but anyone can read them; hiding them needs an encrypted JWT. Checkers may allow a small leeway, a few minutes at most, for clock skew.",
    "ex": "`eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI0MiIsImV4cCI6MTc2NjAwMDAwMH0.<signature>`",
    "vs": "A JWT is a format. A bearer token is a way of using a token. A JWT access token is usually both.",
    "test": "Decode the payload to debug: an `exp` in the past or the wrong `aud` explains many 401 errors.",
    "see": [
      "bearer-token",
      "oidc",
      "oauth-2"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:jwt"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "saml",
    "term": "SAML 2.0",
    "full": "Security Assertion Markup Language 2.0",
    "topic": "api",
    "match": [
      "SAML",
      "SAML 2.0",
      "SAML SSO",
      "SSO",
      "single sign-on",
      "identity provider",
      "identity providers",
      "IdP",
      "SP-initiated",
      "IdP-initiated"
    ],
    "short": "An XML standard for single sign-on: the identity provider (IdP), such as Okta or Entra ID, tells the service provider (SP), the app, who the user is.",
    "more": "In SP-initiated sign in, the user starts at the app, which redirects the browser to the IdP with an `AuthnRequest`; the IdP posts a signed response back. In IdP-initiated sign in, the user starts at the IdP portal and clicks the app, with no request from the app. `RelayState` carries where the user was headed.",
    "ex": "A user opens `https://gitlab.com/groups/acme`, is sent to Okta, signs in, and is posted back to GitLab signed in.",
    "vs": "OpenID Connect does the same job with JSON tokens on top of OAuth 2.0. SCIM creates and removes accounts; SAML only signs users in.",
    "test": "For a SAML failure, ask for the error text and the assertion from a SAML debugging tool. Check certificate fingerprint, NameID, and clock sync.",
    "see": [
      "saml-assertion",
      "oidc",
      "scim"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:saml"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "saml-assertion",
    "term": "SAML assertion",
    "topic": "api",
    "local": true,
    "match": [
      "assertion",
      "assertions",
      "SAML assertion",
      "SAML assertions",
      "NameID",
      "NotBefore",
      "NotOnOrAfter"
    ],
    "short": "The signed XML statement the identity provider sends that says who the user is, when they signed in, and for which app.",
    "more": "It names a subject, usually by a NameID, and holds statements such as attributes like email. Conditions limit it to a time window, `NotBefore` to `NotOnOrAfter`, and to an audience, the app it is meant for. When sent by browser POST, it must be signed.",
    "ex": "`<saml:Conditions NotBefore=\"2026-12-16T10:00:00Z\" NotOnOrAfter=\"2026-12-16T10:05:00Z\">`",
    "vs": "An OIDC ID token carries similar facts as a JWT instead of XML.",
    "test": "Errors that say the assertion is not yet valid or has expired point at clock differences between the IdP and the app.",
    "see": [
      "saml",
      "jwt"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:saml-assertion"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "oidc",
    "term": "OpenID Connect",
    "full": "",
    "topic": "api",
    "match": [
      "OpenID Connect",
      "OIDC",
      "ID token",
      "ID tokens"
    ],
    "short": "A sign in layer on top of OAuth 2.0 that gives the app an ID token, a JWT that says who the user is.",
    "more": "The app asks for the `openid` scope. The ID token must hold `iss`, `sub`, `aud`, `exp`, and `iat`. The app checks the issuer, that `aud` contains its client ID, the signature, and the expiry, and checks `nonce` if it sent one.",
    "ex": "An authorization request with `scope=openid email` returns an ID token whose `sub` is `24400320`.",
    "vs": "An OAuth access token is for calling an API. An ID token is for the app to learn who signed in.",
    "test": "Say it in one line: OAuth 2.0 is for access, OIDC adds identity, SAML is the older XML option for sign in.",
    "see": [
      "oauth-2",
      "jwt",
      "saml"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:oidc"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "scim",
    "term": "SCIM",
    "full": "System for Cross-domain Identity Management",
    "topic": "api",
    "match": [
      "SCIM",
      "provisioning",
      "deprovisioning",
      "deprovision"
    ],
    "short": "A REST API standard that an identity provider uses to create, update, and deactivate user accounts and groups in an app.",
    "more": "The main endpoints are `/Users` and `/Groups`, with JSON bodies of type `application/scim+json`. A duplicate `userName` gets 409, and setting `active` to false usually suspends the user. In GitLab, SCIM needs group SAML SSO set up first, and removing a user in the IdP revokes group membership at the next sync.",
    "ex": "`GET /scim/v2/Users?filter=userName eq \"bjensen\"`",
    "vs": "SSO checks a user at sign in. SCIM creates and removes the account itself, so a user who left loses access even without signing in again.",
    "test": "When a customer asks why a departed user still has access, the answer is usually that they have SSO but no SCIM.",
    "see": [
      "saml",
      "rest-api",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:scim"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "webhook",
    "term": "Webhook",
    "topic": "api",
    "match": [
      "webhook",
      "webhooks"
    ],
    "short": "An HTTP request that a service sends to your URL when an event happens, so you do not have to poll for changes.",
    "more": "The service sends a `POST` with a JSON body and expects a quick 2xx reply. Receivers should save or queue the event, reply fast, do the work after that, and expect duplicates, because many services send an event again after a timeout. GitLab disables a webhook for a while after 4 failures in a row and for good after 40.",
    "ex": "GitLab posts a push event to `https://ci.example.com/hooks/gitlab` with header `X-Gitlab-Event: Push Hook`.",
    "vs": "Polling asks the API every few minutes whether anything changed. A webhook is pushed to you when it changes.",
    "test": "Verify the signature, save or queue the event, answer 2xx, then process it. An event that you had not saved when you answered is not sent again by itself. Skip repeats by event ID.",
    "see": [
      "webhook-signature",
      "idempotency-key",
      "rest-api"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:webhook"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "webhook-signature",
    "term": "Webhook signature",
    "topic": "api",
    "match": [
      "webhook signature",
      "webhook signatures",
      "signing token",
      "HMAC"
    ],
    "short": "A hash of the webhook body made with a shared secret, sent in a header so the receiver can prove the request came from the real sender.",
    "more": "With a signing token (new in GitLab 19.0), GitLab sends `webhook-signature`, an HMAC-SHA256 over the message ID (`webhook-id`), the timestamp, and the raw body. The receiver computes the same value and compares in constant time, and checks `webhook-timestamp` is recent to block replays. GitLab's older secret token is sent as plain text in `X-Gitlab-Token` and is weaker.",
    "ex": "`webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=`",
    "vs": "A plain shared secret header only proves the sender knows the secret. A signature also proves the body was not changed.",
    "test": "If every signature check fails, ask whether the code hashes the raw body or re-serialized JSON.",
    "see": [
      "webhook",
      "certificate"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:webhook-signature"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "curl-verbose",
    "term": "curl -v",
    "topic": "api",
    "match": [
      "curl -v",
      "--verbose",
      "verbose output"
    ],
    "short": "The curl option that prints the request and response headers and connection details, the first thing to ask a customer for when a call fails.",
    "more": "Lines that start with `>` are headers curl sent. Lines with `<` are headers curl received. Lines with `*` are extra notes from curl about what it is doing. Note that `-d` sends a `POST` as `application/x-www-form-urlencoded`, while `--json` sets `Content-Type` and `Accept` to `application/json`.",
    "ex": "`> Authorization: Bearer eyJ...` then `< HTTP/1.1 401 Unauthorized` then `< WWW-Authenticate: Bearer error=\"invalid_token\"`",
    "test": "Ask for `curl -v` with the token masked. It shows the method, headers sent, status, and response headers in one paste.",
    "see": [
      "content-type",
      "certificate",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:curl-verbose"
    ],
    "imp": {
      "support": "more"
    }
  },
  {
    "id": "ip-allowlist",
    "term": "IP allowlist",
    "topic": "api",
    "match": [
      "IP allowlist",
      "IP allowlists",
      "allowlist",
      "allowlisted",
      "IP restriction",
      "IP address restriction"
    ],
    "short": "A list of IP address ranges allowed to reach a service; requests from any other address are refused.",
    "more": "Ranges are written in CIDR notation, such as `203.0.113.0/24`. In GitLab, a group IP restriction covers the UI, the API, and Git over SSH and HTTP, and a blocked user may simply see a 404. Proxies must pass the real client IP, and some clients connect over IPv6.",
    "ex": "GitLab group setting: `192.168.1.0/24` and `203.0.113.5/32`, one per line.",
    "vs": "Authentication proves who the caller is. An allowlist checks only where the call comes from.",
    "test": "When calls work from a laptop but fail from a cloud job, ask what egress IP the job uses and whether it is on the allowlist.",
    "see": [
      "certificate",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:ip-allowlist"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "api-deprecation",
    "term": "API deprecation",
    "topic": "api",
    "match": [
      "deprecation",
      "deprecated",
      "Sunset header",
      "Deprecation header"
    ],
    "short": "Announcing that an API version or endpoint should no longer be used and will later be turned off.",
    "more": "The `Deprecation` header (RFC 9745) says a resource is or will be deprecated; it does not change how the resource works. The `Sunset` header (RFC 8594) gives the date it is expected to stop responding, but it is a hint, not a guarantee. A `Link` with `rel=\"deprecation\"` points to the migration guide.",
    "ex": "`Deprecation: @1688169599` and `Sunset: Sun, 30 Jun 2024 23:59:59 UTC`",
    "test": "Advise customers to log these headers in their integration so a version shutdown is never a surprise.",
    "see": [
      "rest-api",
      "http-status-code"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:api-deprecation"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "jwks",
    "term": "JWKS and key ID",
    "full": "JSON Web Key Set",
    "topic": "api",
    "match": [
      "JWKS"
    ],
    "short": "The public keys of a sign-in service, at a fixed address. A token names the right one in its header (`kid`).",
    "more": "The service changes its keys from time to time. An app that has copied one key then rejects every new token. An app that asks again when it sees an unknown `kid` goes on working.",
    "ex": "Since Monday, all tokens are \"invalid signature\". The `kid` in the token isn't in the app's old copy.",
    "vs": "The private key never leaves the sign-in service.",
    "test": "Decode the header of the token, and look for its `kid` in the key set.",
    "see": [
      "jwt",
      "oidc",
      "digital-signature"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-reports:jwks"
    ]
  },
  {
    "id": "partial-success",
    "term": "Partial success",
    "topic": "api",
    "match": [
      "partial success",
      "partial failure"
    ],
    "short": "One call carries many entries. Some work and some fail, and the call as a whole can still return 200.",
    "more": "The answer then lists a result for each entry. A client that checks only the status loses the failed ones without a sign.",
    "ex": "500 users are sent, the answer is 200, and 497 arrive. The three errors are in the answer.",
    "vs": "Some APIs do all or nothing: one bad entry and nothing is saved.",
    "test": "Compare three numbers: sent, accepted, rejected.",
    "see": [
      "idempotent",
      "dlq"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-reports:partial-success"
    ]
  },
  {
    "id": "polling",
    "term": "Polling",
    "topic": "api",
    "match": [
      "polling"
    ],
    "short": "Asking an API again and again whether there is something new.",
    "more": "It's simple and works behind any firewall. But it's always a little late, and it uses up the rate limit. Many systems use webhooks for speed and one slow poll a day to find what was missed.",
    "ex": "200 stores ask every 10 seconds. That is 1,200 calls a minute, mostly for nothing.",
    "vs": "With a webhook, the other side calls you.",
    "test": "Work out the calls per minute before you start.",
    "see": [
      "webhook",
      "rate-limit"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-reports:polling"
    ]
  },
  {
    "id": "oauth-state",
    "term": "state parameter",
    "topic": "api",
    "match": [
      "state parameter"
    ],
    "short": "A random value that an app sends along when a sign-in begins, and checks when the user comes back.",
    "more": "It proves that the answer belongs to a sign-in that this browser started. The app keeps it in the session or in a cookie. If the cookie is lost on the way, the check fails with a \"state mismatch\".",
    "ex": "Sign-in fails for users who start on `example.com` and come back to `www.example.com`.",
    "vs": "PKCE protects the code that comes back. `state` protects the user from a sign-in that someone else started.",
    "test": "Look in the Network tab whether the cookie from the start is sent with the last request. Chrome leaves cookies out of a normal HAR file.",
    "see": [
      "oauth-2",
      "pkce",
      "samesite"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-reports:oauth-state"
    ]
  },
  {
    "id": "apigw-http-api",
    "term": "HTTP API (API Gateway)",
    "topic": "api",
    "match": [
      "HTTP API"
    ],
    "short": "The kind of API Gateway API with fewer features than a REST API, made to cost less.",
    "more": "It has no API keys or usage plans, no AWS WAF, no private endpoints, no execution logs and no X-Ray. It does have access logs, JWT and Lambda authorizers, a built-in CORS setting and automatic deployment. It waits at most 30 seconds for the backend, and a path that matches no route gets a 404 `Not Found`.",
    "ex": "A mobile app's backend that needs only sign-in by token and a Lambda function fits an HTTP API.",
    "vs": "A REST API is the choice for API keys with a limit per customer, request checks, AWS WAF or a private endpoint. There, a wrong path gives a 403.",
    "test": "Ask which kind the customer has before anything else. The logs, the errors and the CORS setup differ.",
    "see": [
      "api-gateway",
      "apigw-route",
      "access-log"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-reports:apigw-http-api"
    ]
  },
  {
    "id": "access-log",
    "term": "Access log",
    "topic": "api",
    "match": [
      "access log"
    ],
    "short": "A log with one line per request: who called, what they asked for, when, and what answer they got.",
    "more": "In API Gateway you turn it on for each stage, send it to a log group you choose, and pick its fields with `$context` variables, such as `$context.requestId`, `$context.status` and `$context.integrationLatency`. It's the only log an HTTP API has. A REST API can also write execution logs, to a log group that API Gateway names itself.",
    "ex": "A format in JSON: `{ \"requestId\": \"$context.requestId\", \"ip\": \"$context.identity.sourceIp\", \"status\": \"$context.status\" }`",
    "vs": "An execution log, on a REST API only, shows the steps API Gateway took inside one request, with any errors. An access log has one line per request.",
    "test": "Have the format record both request IDs, the API's and the backend's, so one line leads you into the function's own log.",
    "see": [
      "request-id",
      "apigw-http-api",
      "logs-insights"
    ],
    "topics": [
      "api",
      "web",
      "obs"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-reports:access-log"
    ]
  },
  {
    "id": "apigw-route",
    "term": "Route (API Gateway)",
    "topic": "api",
    "match": [
      "API route",
      "route key"
    ],
    "short": "A method plus a path, such as `GET /orders`, that tells API Gateway which backend gets the call.",
    "more": "A route can use `ANY` for every method, and `{proxy+}` for every path below it. In an HTTP API, the `$default` route catches what no other route matches. In a REST API the same idea is a resource with a method, and a call that matches none gets a 403 `Missing Authentication Token`.",
    "ex": "The route `GET /orders/{id}` sends `GET /orders/42` to the function that reads one order.",
    "vs": "A stage is a deployed copy of the whole API. A route is one door into it.",
    "test": "Compare the caller's exact method, path and stage with the routes that are deployed on that stage.",
    "see": [
      "api-stage",
      "apigw-http-api",
      "api-gateway"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-reports:apigw-route"
    ]
  },
  {
    "id": "lambda-timeout",
    "term": "Timeout (Lambda)",
    "topic": "api",
    "match": [
      "Lambda timeout",
      "function timeout",
      "Task timed out"
    ],
    "short": "The longest time one call of a Lambda function may run before Lambda stops it.",
    "more": "It's 3 seconds unless you change it, and you can set it up to 1,800 seconds (30 minutes). A call that reaches it ends with `Task timed out after 3.00 seconds` in the log. The caller may stop waiting sooner: API Gateway gives up after 29 seconds by default on a REST API.",
    "ex": "The function finishes after 40 seconds and logs a success, but the user already got a 504 from API Gateway at 29 seconds.",
    "vs": "Throttling means the call never started. A timeout means it started and was stopped.",
    "test": "Compare the maximum of the Duration metric with the timeout. A flat line right at the timeout means calls are being cut off.",
    "see": [
      "lambda",
      "report-line",
      "http-504"
    ],
    "topics": [
      "api",
      "web",
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-reports:lambda-timeout"
    ]
  },
  {
    "id": "cognito-trigger",
    "term": "Lambda trigger (Cognito)",
    "topic": "api",
    "match": [
      "Lambda trigger",
      "Cognito trigger"
    ],
    "short": "Your own Lambda function that a Cognito user pool runs at a step of sign-up or sign-in, such as before sign-up or before it issues tokens.",
    "more": "Cognito calls most triggers and waits for the reply, which must come within 5 seconds. If the function is slow or fails, the sign-in fails, and the error message names the trigger.",
    "ex": "A pre token generation trigger that reads from a slow database makes sign-ins fail at peak time.",
    "vs": "An API authorizer checks each call to an API. A Cognito trigger runs only at steps of sign-up and sign-in.",
    "test": "Did sign-in break right after a release? Read the trigger's own log and its duration first.",
    "see": [
      "cognito-pools",
      "managed-login",
      "lambda"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-reports:cognito-trigger"
    ]
  },
  {
    "id": "saml-metadata",
    "term": "SAML metadata",
    "topic": "api",
    "match": [
      "SAML metadata",
      "IdP metadata"
    ],
    "short": "An XML file from the company's identity provider that describes it, with its sign-in address and the certificate it signs with.",
    "more": "Cognito takes it as a file or as a URL. With a URL, Cognito fetches it again by itself, usually every six hours. When the company changes its signing certificate, its assertions are signed with a key that Cognito doesn't know yet, and sign-in fails for everyone from that company. To switch safely, the company publishes the old and the new certificate together for at least six hours.",
    "ex": "Their admin switches to a new certificate in the morning. If Cognito has their metadata as a file, nobody from that company can sign in until someone uploads the new file.",
    "vs": "The SAML assertion is the signed note that comes with each sign-in. The metadata describes the system that signs it.",
    "test": "Compare the certificate in a failed assertion with the one in the metadata on file.",
    "see": [
      "saml",
      "saml-assertion",
      "idp-web"
    ],
    "topics": [
      "api",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-reports:saml-metadata"
    ]
  },
  {
    "id": "client-key",
    "term": "Client key",
    "full": "Called a publishable key at Stripe",
    "topic": "api",
    "match": [
      "client key",
      "client keys",
      "publishable key",
      "publishable keys"
    ],
    "short": "A public key that sits in the web page or the app and only lets it load the payment provider's form.",
    "more": "It is public by design. At Adyen it starts with `test_` or `live_`, renders the secure card fields of Drop-in and Components, and is not used for API requests. Adyen accepts it only from the website addresses (origins) you allow, and those must use HTTPS in live.",
    "ex": "The checkout page loads the payment form with the client key, and the server then creates the payment with the secret API key.",
    "vs": "A secret API key stays on the server and can change the account. An HMAC key checks webhooks.",
    "test": "Asked which key may go in the page, say: only the client key, which Adyen accepts only from the sites you allow.",
    "see": [
      "api-key",
      "hmac-key"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "solutions-gtm-2026-12-23:client-key"
    ]
  },
  {
    "id": "hmac-key",
    "term": "HMAC key",
    "full": "Hash-based message authentication code key; Stripe calls it the webhook signing secret",
    "topic": "api",
    "match": [
      "HMAC key",
      "HMAC keys",
      "webhook signing secret"
    ],
    "short": "A shared secret that your server uses to check that a webhook came from the provider and was not changed on the way.",
    "more": "The provider signs each webhook with HMAC-SHA256 using the key, and your server computes the same signature and compares. Adyen makes one HMAC key per webhook endpoint; during a change of key, accept the previous key for a while. The key cannot call the API.",
    "ex": "A fake \"payment authorized\" webhook fails the HMAC check, so the order is not shipped.",
    "vs": "An API key proves who is calling the provider. An HMAC key proves who is calling you.",
    "test": "Say where the signature is computed: over the exact data the provider names, such as Stripe's timestamp plus the raw body, before any JSON parsing.",
    "see": [
      "webhook-signature",
      "webhook",
      "client-key"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "solutions-gtm-2026-12-23:hmac-key"
    ]
  },
  {
    "id": "authn-authz",
    "term": "Authentication and authorization",
    "full": "Often shortened to AuthN and AuthZ",
    "topic": "api",
    "match": [
      "authentication and authorization",
      "authentication versus authorization",
      "AuthN",
      "AuthZ"
    ],
    "short": "Authentication proves that you are who you say you are. Authorization grants a caller who has proved it permission to do something.",
    "more": "Microsoft's identity docs map OpenID Connect, and SAML in many enterprise apps, to authentication, and OAuth 2.0 to authorization. A failed authentication gives 401. A caller who is known but not allowed gets 403.",
    "ex": "The user signs in with the company's identity provider (authentication). The product's role Approver lets them approve invoices (authorization).",
    "vs": "SCIM is neither: it creates and removes the accounts that both depend on.",
    "test": "Give one sentence for each word, then one example of each failing: 401 for a bad token, 403 for a missing role.",
    "see": [
      "oidc",
      "oauth-2",
      "saml",
      "scim"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "solutions-gtm-2026-12-23:authn-authz"
    ]
  },
  {
    "id": "ldap",
    "term": "LDAP",
    "full": "Lightweight Directory Access Protocol",
    "topic": "api",
    "match": [
      "LDAP",
      "LDAPS",
      "LDAP bind",
      "LDAP signing"
    ],
    "short": "The protocol that programs use to read and write a directory such as Active Directory.",
    "more": "A program first binds, signing in to the directory, often with a name and password, then searches from a base with a scope and a filter. A wrong name or password gives result code 49. LDAPS runs it over TLS on port 636, or 3269 for the global catalog. A domain that requires LDAP signing rejects simple binds on a plain connection to port 389. New Windows Server 2025 domains require it by default.",
    "ex": "An on-premises app binds as a service account and searches `OU=Staff,DC=example,DC=com` for `(mail=pat@example.com)`.",
    "vs": "SAML and OpenID Connect sign people in to cloud apps through an identity provider. LDAP talks to the directory itself.",
    "test": "Name the two steps, bind and search, and the usual faults: a wrong password, a wrong base, or a certificate the app does not trust.",
    "see": [
      "active-directory",
      "entra-id",
      "group-claim"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "solutions-gtm-2026-12-23:ldap"
    ]
  },
  {
    "id": "group-claim",
    "term": "Group claim",
    "topic": "api",
    "match": [
      "group claim",
      "group claims",
      "groups claim"
    ],
    "short": "The list of a user's groups that the identity provider puts in the SAML assertion or the token, so the product can map groups to roles.",
    "more": "Microsoft Entra ID sends at most 150 groups in a SAML assertion and 200 in a JWT, nested groups included. Above the limit it leaves the groups out entirely. Send only the groups assigned to the app, or use app roles, which Microsoft recommends for new apps.",
    "ex": "The group Finance-Approvers in the assertion becomes the role Approver in the product.",
    "vs": "SCIM can also send groups, ahead of sign-in. A group claim arrives with each sign-in.",
    "test": "Asked why a few users land with no role, name the group limit first.",
    "see": [
      "saml-assertion",
      "jwt",
      "ldap"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "solutions-gtm-2026-12-23:group-claim"
    ]
  },
  {
    "id": "content-negotiation",
    "term": "Content negotiation",
    "topic": "api",
    "match": [
      "content negotiation",
      "406 Not Acceptable"
    ],
    "short": "The server picks a format the client can read, from the client's `Accept` header, and names its choice in `Content-Type`.",
    "more": "Weights such as `application/xml;q=0.9` rank the choices, and `*/*` means any format. When nothing matches, the server may answer 406 Not Acceptable, or send its default format, which MDN says is sometimes the better choice.",
    "ex": "`Accept: application/xml` gets XML with `Content-Type: application/xml`. `Accept: text/csv` gets 406 from a server that has only JSON and XML.",
    "vs": "415 Unsupported Media Type is about the body the client sent. 406 is about the reply it wants.",
    "test": "In a live task, say that a simple check ignores the weights, or parse them if asked.",
    "see": [
      "content-type"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "solutions-gtm-2026-12-23:content-negotiation"
    ]
  },
  {
    "id": "json",
    "term": "JSON",
    "full": "JavaScript Object Notation",
    "topic": "api",
    "match": [
      "JSON",
      "JavaScript Object Notation"
    ],
    "short": "A text format for structured data that programs send to each other or save in files.",
    "more": "There are six kinds of value: string, number, `true` or `false`, `null`, object and array. An object holds name and value pairs in curly brackets, and an array is an ordered list in square brackets. Comments, trailing commas, text in single quotes and names without quotes aren't allowed. RFC 8259, the internet standard for JSON, requires the text encoding UTF-8 for JSON that leaves a closed system.",
    "ex": "`{\"id\": 7, \"tags\": [\"new\", \"sale\"], \"paid\": true, \"note\": null}` is valid. `{\"id\": 7,}` isn't, because of the comma after the last pair. `python3 -m json.tool order.json` checks a file, and names the line and column of the first error.",
    "vs": "JSON is text, and a JavaScript object is a value inside a running program, even if both look alike. JSON has no type for dates or functions. For a date, RFC 7493 (a stricter form of JSON) recommends a string such as `2026-12-24T09:30:00Z`.",
    "test": "In Node, `Unexpected token '<'` means that a `<` stands where a value should start, so the text may be an HTML page. `Unexpected end of JSON input` means that the text is empty or stops too early.",
    "see": [
      "py-json-load",
      "json-lines",
      "jq",
      "content-type"
    ],
    "topics": [
      "api"
    ],
    "roles": [
      "support",
      "solutions",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:json"
    ],
    "imp": {
      "support": "more",
      "solutions": "more",
      "data-ai": "less"
    }
  }
]);
