// Web and mobile interview guide, part 3: web and mobile basics.
(function () {
  var G = window.INTERVIEW.web;
  G.topicGroups = [
    { id: "web", title: "Web and mobile basics" },
    { id: "code", title: "Code, logs and Git" },
    { id: "api", title: "API Gateway" },
    { id: "lambda", title: "Lambda" },
    { id: "signin", title: "Sign-in with Cognito" },
    { id: "hosting", title: "Hosting and files" },
    { id: "data", title: "Data and messages" },
    { id: "flow", title: "Workflows, events and devices" },
    { id: "access", title: "SDKs and permissions" },
    { id: "watch", title: "Logs, metrics and traces" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "web-open", group: "web", imp: "more", title: "What happens when you open a website",
      terms: ["dns", "tcp", "tls", "certificate", "http-status-code", "firewall"],
      what: "The browser looks up the name, opens a connection, agrees on encryption, asks for the page and draws it. Each step fails in its own way, so the error tells you which step to look at. [[w_browser]]",
      why: "Amazon's topic list for technical interviews, written for software developers, calls a solid understanding of how the web works a requirement. It says to review how browsers work, from DNS lookups and TCP/IP to socket connections. [[amz_topics]] In a case, the same steps tell you which layer to check first.",
      table: { head: ["Step", "What it does", "What failure looks like"],
        rows: [
          ["DNS", "Turns the name into an IP address, the number a computer is reached by", "\"Could not resolve host\""],
          ["TCP", "Opens the connection with a short back-and-forth called a handshake", "A long wait, or \"connection refused\""],
          ["TLS", "Agrees on encryption and checks the server's certificate, its proof of identity", "A certificate warning"],
          ["HTTP", "Sends the request and gets a status code back", "4xx or 5xx"],
          ["Drawing the page", "Downloads styles and scripts, then shows the page", "A blank page, or red lines in the Console"]
        ] },
      ex: { label: "Where does the time go?",
        code: "curl -o /dev/null -s -w \"DNS: %{time_namelookup}  Connect: %{time_connect}  TLS: %{time_appconnect}  First byte: %{time_starttransfer}  Total: %{time_total}\\n\" https://www.example.com/" },
      breaks: [
        "A wait that ends in a timeout usually means a firewall is dropping the traffic. \"Refused\" means the server was reached but nothing is listening there.",
        "A certificate that's expired, or made for another name, stops everything before HTTP starts.",
        "A secure page that loads a script over plain HTTP. The browser blocks the script, which is called mixed content. [[w_mixed]]",
        "Any status code means that the path to the first server that answered works. With a 502 or 504, the network behind that server can still be the problem. [[f_504]]"
      ],
      checks: [
        "Browser: Network panel, click the request, open Timing. It splits the wait into DNS lookup, connection, waiting for the server and download. [[g_net]]",
        "Command line: the curl line above prints running totals. Subtract one number from the next to get the time of one step. [[f_504]]"
      ],
      q: "A customer types their address and gets nothing. Walk me through what should happen, and where it can stop.",
      a: "I'd walk the steps in order, because the first one that fails is the one to fix. The browser looks up the name in DNS and gets an address. It opens a TCP connection, then agrees on encryption with TLS and checks the certificate. Then it sends an HTTP request and gets a status code. After that it downloads the scripts and draws the page. If the name doesn't resolve, it's DNS. If it hangs, I think of a firewall or a missing route. A certificate warning is TLS. If I get a status code, the path to the first server works. A 502 or 504 still makes me check the network behind it. \"How far did the request get?\" is the question that sorts these out.",
      basis: "know",
      short: "I walk the steps in order, because the first failure is the one to fix. DNS turns the name into an address. TCP opens the connection. TLS sets up encryption and checks the certificate. HTTP sends the request and gets a status code. Then the page is drawn. \"Could not resolve\" is DNS, a hang is often a firewall, a certificate warning is TLS. Any status code means the path to the first server works.",
      points: [
        "Names the steps in order: DNS, TCP, TLS, HTTP, drawing the page.",
        "Ties each error to its step, such as a timeout to a firewall.",
        "Says a status code proves the path to the first server works.",
        "Notes that a 502 or 504 can still mean a network problem behind it.",
        "Asks how far the request got before it stopped."
      ],
      next: [
        { q: "Which part of the address does DNS need?",
          a: "Only the host name. With HTTPS, the path, such as `/orders`, leaves the browser only after the connection is encrypted." },
        { q: "The name resolves, but to the wrong address. How can that be?",
          a: "A cache still holds the old answer until its time is up, or the user's network has its own DNS. Ask a public DNS server too, and compare." },
        { q: "It opens on your laptop, not on the customer's. What's the first comparison?",
          a: "Each one's DNS answer, then `curl -v` from both. The first line that differs is the lead." }
      ] },
    { id: "web-methods", group: "web", imp: "more", title: "HTTP methods and safe retries",
      terms: ["http-request", "idempotent", "idempotency-key", "rest-api"],
      what: "A method is the verb of a request: GET reads, POST creates, PUT replaces, PATCH changes a part and DELETE removes. GET, PUT and DELETE are idempotent, meaning that sending them twice has the same effect as once, and POST and PATCH are not. [[w_methods w_idem]]",
      why: "The posting for the sister Developer and Mobile Services job names HTTP verbs and troubleshooting API calls. [[z_dms]] In cases, a wrong method gives a 403 or 404, and a blind retry of a POST can charge a customer twice.",
      breaks: [
        "The path accepts GET but not POST. A REST API answers 403 \"Missing Authentication Token\". An HTTP API answers 404. [[a_gwtypes a_routes]]",
        "CloudFront is set to allow only GET and HEAD, so a POST gets 403. [[f_403m]]",
        "The browser sends an OPTIONS request first and that fails, so the real call never leaves. [[w_cors]]",
        "The app times out, sends the POST again and creates two orders. [[b_idem]]"
      ],
      checks: [
        "Network panel: look at the method of the failing call, and for an OPTIONS row just before it.",
        "`curl -i -X POST <url> -H \"Content-Type: application/json\" -d '{}'` repeats the call with the method you choose."
      ],
      deep: [
        "A request names a method and a path together, such as `POST /orders`. In an API Gateway HTTP API, a route is that pair, so a path set up only for GET refuses a POST, unless an `ANY` or `$default` route catches it. [[a_routes]]",
        "Safe methods only read: GET, HEAD and OPTIONS. HEAD asks for the same reply as GET, but without the body. [[w_methods]]",
        "Idempotent methods have the same effect however often you send them: the safe ones, plus PUT and DELETE. POST and PATCH are not idempotent. [[w_methods w_idem]]",
        "That decides what a client may retry on its own. A repeated GET is harmless. A repeated POST needs a unique key that the server remembers, so the second copy changes nothing. [[b_idem]]",
        "OPTIONS has a special job in browsers. Before a call to another origin (another scheme, host or port) with a JSON body, a token header, or PUT, PATCH or DELETE, the browser sends an OPTIONS request to ask permission. [[w_cors]]"
      ],
      q: "A customer's payment request timed out. Is it safe to send it again?",
      a: "Not until I know if the first one went through. A timeout tells me I didn't get an answer. The server may still have done the work. Reading data twice is harmless. A payment is usually a POST, and sending it twice can charge someone twice. So first I'd look up the order and see whether a payment exists. For the long term, I'd have the app create one unique key per payment and send the same key on every retry. The server saves the key with the result. When it sees that key again, it returns the first result and does nothing new.",
      basis: "know",
      short: "Not until I know whether the first one went through. A timeout only means I got no answer, and the server may have done the work. A payment is usually a POST, which isn't idempotent, so sending it twice can charge twice. First I'd check whether the payment exists. For the long term, the app sends one unique key per payment on every retry, and the server answers a repeat with the first result.",
      points: [
        "A timeout means no answer, not that the work failed.",
        "GET, PUT and DELETE are idempotent. POST and PATCH are not.",
        "Checks whether the first payment exists before any retry.",
        "Proposes a unique key per payment, sent again on every retry.",
        "The server saves the key and returns the first result for a repeat."
      ],
      next: [
        { q: "What makes a POST safe to repeat?",
          a: "A unique key that the client makes once and sends again with every retry. The server saves it, and answers a repeat with the first result. [[b_idem]]" },
        { q: "GET is safe to repeat. Can it still cause trouble?", a: "Yes, if it's slow. A thousand impatient reloads can bring down a database." }
      ] },
    { id: "web-headers", group: "web", imp: "more", title: "Headers worth knowing",
      terms: ["content-type", "cache-control", "bearer-token", "cloudfront", "cache-key", "origin-request-policy"],
      what: "Headers are labels on a request or reply that say who's asking, what format the body is in and how long a copy may be kept. When two calls look the same but act differently, the difference is often a header.",
      why: "The posting for the sister Developer and Mobile Services job names the parts of an HTTP request. [[z_dms]] When a call works one way and fails another, as with and without CloudFront, a dropped or wrong header is often the difference.",
      table: { head: ["Header", "What it does", "How it bites"],
        rows: [
          ["`Content-Type`", "Names the format of the body", "Wrong value: 415, or the server reads an empty body"],
          ["`Authorization`", "Carries the token", "CloudFront removes it from GET and HEAD by default, so the API says 401 [[f_custom f_401]]"],
          [
            "`Origin`",
            "Says which site the page came from",
            "If your server writes the CORS headers, CloudFront must pass this one on [[f_headers]]"
          ],
          ["`Cache-Control`", "Says how long a copy may be kept", "Old pages after a release [[w_cc]]"],
          ["`X-Forwarded-For`", "Lists the real caller's address behind a proxy", "The app logs CloudFront's address as the user [[f_custom]]"],
          ["`Retry-After`", "Says when to try again", "Ignored by the app, so it keeps hitting the limit [[w_retryafter]]"]
        ] },
      more: [
        "The client can fake `X-Forwarded-For`. Trust only the entries that your own proxy added. The first address is not always the real client. [[developer-x-forwarded-for]]"
      ],
      breaks: [
        "**Thinking the browser didn't send the token.** It did. CloudFront removed `Authorization` from the GET on the way, so only the API sees it missing. [[f_custom f_401]]",
        "**Forwarding every header to API Gateway or Lambda.** Both expect `Host` to hold their own domain name, not CloudFront's, so passing on the browser's `Host` can break them. The managed policy `AllViewerExceptHostHeader` forwards everything else. [[f_manorp]]",
        "**Trusting the caller's address in the app's log.** Behind CloudFront, the app sees CloudFront's address. The real caller is listed in `X-Forwarded-For`. [[f_custom]]",
        "**Sending JSON with the wrong `Content-Type`.** The server answers 415, or reads an empty body. [[mdn_415]]"
      ],
      checks: [
        "Network panel, Headers tab, or `curl -i` for the reply headers.",
        "Compare the same call with and without CloudFront. A header that's missing at the backend was dropped on the way."
      ],
      next: [
        { q: "What is the difference between `Accept` and `Content-Type`?",
          a: "`Accept` says which formats the client can read in the reply, and the server picks one. `Content-Type` says what format a body really is, on a request or on a reply. If the server cannot read the format of your body, it answers 415. [[w_accept mdn_415]]" },
        { q: "A user is signed out after every click. Which headers do you look at?",
          a: "The `Set-Cookie` header in the reply that signs them in, and the `Cookie` header in the next request. If the cookie never comes back, read its settings: a `Domain` or `Path` that does not match, `Secure` on a page without https, or a `SameSite` rule that keeps it off cross-site calls. [[w_setcookie w_cookies]]" },
        { q: "A token works in curl, but the browser call fails before it is even sent. Which header is to blame?",
          a: "Often none of yours. For a call to another origin, which means another host name, port or scheme, a token header makes the browser ask first with OPTIONS, and the server's reply must carry the right `Access-Control-Allow` headers. If they are missing, the browser blocks the call and the server's log may show only the OPTIONS request. [[w_cors w_corserr]]" },
        { q: "Which reply headers do you ask a customer to send you?", a: "The status line, the date, the request ID, the cache headers and `Retry-After`. They tell me who answered, when, and what to look up. `Set-Cookie` and `Authorization` come out first, because they work like a password." }
      ],
      q: "An API works when you call it directly but returns 401 through CloudFront. Why?",
      a: "I'd suspect the `Authorization` header. By default CloudFront removes it from GET requests before it calls the server behind it. So the API gets a request with no token and says 401, even though the browser sent one. If GET fails and POST works, that's a strong sign, because a POST keeps the header. To prove it, I'd make the same call twice, once straight to the API and once through CloudFront, and compare which headers reach the API's log. The fix is to tell CloudFront to pass that header on: in the cache key, or in the policy that says what goes to the server. If that policy forwards everything and the server is API Gateway or Lambda, it must leave out the `Host` header. I'd also check that signed-in replies aren't cached and shared between users.",
      basis: "know",
      short: "I'd suspect the `Authorization` header. By default CloudFront removes it from GET requests before it calls the origin, the server behind it, so the API sees no token and says 401. I'd prove it by comparing the headers that reach the API with and without CloudFront. The fix is to forward that header in the cache key or the origin request policy, and to keep signed-in replies out of the cache.",
      points: [
        "Names the `Authorization` header as the likely missing piece.",
        "Knows CloudFront drops it from GET and HEAD by default.",
        "Compares the headers that reach the API with and without CloudFront.",
        "Fixes it in the cache key or the origin request policy.",
        "Keeps signed-in replies from being cached and shared between users."
      ] },
    { id: "web-cookies", group: "web", imp: "more", title: "Cookies and sessions",
      terms: ["cookie", "session-web", "refresh-token", "third-party-cookie", "sticky-session"],
      what: "A cookie is a small piece of text the server asks the browser to keep and send back with each request. A session is the server's memory of who you are, and the cookie usually carries only the session's ID. [[w_cookies]]",
      why: "Random sign-outs and \"works in Chrome, fails in Safari\" are common web cases. Most trace back to a cookie setting, a browser rule, or a session kept in one server's memory.",
      breaks: [
        "**SameSite.** This setting says whether the cookie travels when the request starts on another site. With `Lax` or `Strict`, a page embedded elsewhere gets no cookie and the user looks signed out. `None` needs `Secure`, which means HTTPS only. [[w_setcookie]]",
        "**One browser only.** Safari blocks third-party cookies, the ones set by another site. As of December 2026, Chrome allows them in a normal window and blocks them in Incognito; in 2025 Google decided to keep it that way. So a sign-in that depends on them can work in Chrome and fail in Safari. [[w_third ps_update]]",
        "**Domain.** A cookie set for `app.example.com` isn't sent to `api.example.com` unless its `Domain` says so. [[w_cookies]]",
        "**Several servers.** If the session lives in one server's memory, the next request may land on a server that doesn't know the user.",
        "**CloudFront** doesn't pass cookies to your server unless you tell it to. [[f_origreq]]"
      ],
      checks: [
        "Browser: Application panel, Cookies. Is it there? What are its domain, expiry and SameSite?",
        "Network panel: tick the filter for blocked response cookies. The browser says why it refused one. [[g_net]]",
        "`curl -c jar.txt -b jar.txt -i URL` saves cookies and sends them back, as a browser does. In the Network panel, the Cookies tab of one request shows which cookies were held back, and why. [[curl_man]]"
      ],
      deep: [
        "The server's reply carries a `Set-Cookie` header with a name and a value, one header per cookie. [[w_cookies]]",
        "The browser stores it and sends it back in a `Cookie` header on later requests. Without a `Domain` setting, it goes only to the server that set it, not to its subdomains, and `Path` limits it to addresses under that path. [[w_cookies]]",
        "A cookie with no `Expires` or `Max-Age` is a session cookie. The browser deletes it when its session ends, but some browsers restore sessions on restart, so it can last much longer. [[w_cookies]]",
        "`HttpOnly` hides the cookie from the page's JavaScript, and `Secure` sends it only over HTTPS. [[w_cookies]]",
        "For a session, the cookie usually holds only an ID. The server looks that ID up in its session store, so every server that can get the request must see the same store.",
        "A signed token that the client brings with each request also ends the problem of the lost session: no server has to remember the user.",
        "A cookie whose name starts with `__Host-` must have `Secure` and `Path=/`, and it may not have a `Domain`. [[w_setcookie]]",
        "The two-minute rule: some browsers treat a missing `SameSite` as `Lax`, but still send the cookie with a POST from another site if it was set in the last two minutes. So a sign-in can work only for fast users. [[w_setcookie]]",
        "An `HttpOnly` cookie still goes along with a `fetch` call. The script only cannot read it.",
        "Three tools of the Privacy Sandbox stay: CHIPS, which is the partitioned cookies, FedCM, which is signing in with another site through the browser, and Private State Tokens. Chrome has removed the others. The new cookie standard, rfc6265bis, is approved but not published yet (December 2026). [[ps_update]]"
      ],
      q: "Users say they get signed out at random. Where do you look?",
      a: "Random usually means I haven't found the pattern yet. So I'd ask who, which browser, and how long after signing in. If it's always after the same time, the session or token is expiring and the refresh isn't working. If it's only one browser, I'd look at cookie rules, because Safari blocks third-party cookies and others may not. If it's any user at any moment, I'd ask how many servers are running. When a session lives in one server's memory, the next request can land on a server that's never seen the user. I'd check the cookie in the browser's tools: is it there, is it sent, and when does it expire? The fix for several servers is a shared session store. Sticky sessions, where the load balancer keeps a user on one server, buy time but break when that server goes away.",
      basis: "know",
      short: "Random usually means I haven't found the pattern. I'd ask who, which browser, and how long after signing in. Always after the same time points to an expiring session or a failed refresh. One browser only points to cookie rules, since Safari blocks third-party cookies, the ones set by another site. Any user at any moment points to sessions kept in one server's memory. I'd check the cookie in the browser tools.",
      points: [
        "Looks for the pattern: who, which browser, how long after sign-in.",
        "Same time every time points to expiry or a failed refresh.",
        "One browser points to cookie rules such as SameSite or third-party blocking.",
        "In-memory sessions on several servers point to a shared session store.",
        "Checks the cookie in the Application panel: present, sent, expiry."
      ],
      next: [
        { q: "What does `SameSite` do?",
          a: "It controls whether the browser sends the cookie when the request comes from another site. `None` lets it go along from other sites too, and needs `Secure`. Safari and Firefox may still hold it back. [[w_setcookie w_third]]" },
        { q: "Where should a web app keep its login: in a cookie or in `localStorage`?",
          a: "A cookie with `HttpOnly` can't be read by a bad script. `localStorage` can. The cookie then needs protection against requests from other sites." },
        { q: "What's a sticky session, and what's the catch?",
          a: "The load balancer always sends one user to the same server. If that server goes away, its users are signed out. A shared store for sessions avoids that." },
        { q: "Login works on the main site, but the cookie is not sent to the API on another site. Why?", a: "For a request from another site, the cookie needs `SameSite=None` and `Secure`. The page's `fetch` call needs `credentials: \"include\"`. And the API must answer with `Access-Control-Allow-Credentials: true` and name the page's origin, not `*`. Many browsers treat a missing `SameSite` as `Lax`, and then the cookie is not sent. [[developer-access-control-allow-credentials]]" },
        { q: "A few long-time users get a 400 on every page, and a private window fixes it. Why?", a: "A private window starts without cookies, so I compare the cookies. A failing request has a `Cookie` header over 9 KB, a good one less than 1 KB: the app adds a cookie for each project that somebody opens, and never removes one. nginx answers 400 when one header is over 8 KB by default. An Application Load Balancer allows 16 KB for each line and 64 KB in total. The fix is to keep that list on the server and to let the old cookies expire. A higher limit on the proxy only buys time. [[elb_trouble x_ngcore]]" },
        { q: "Did Chrome remove third-party cookies, and how is Safari different?", a: "No. Google dropped that plan, and in October 2025 it decided to retire most of the Privacy Sandbox APIs, the tools that should replace those cookies. So Chrome still allows the cookies of another site embedded in a page, and Safari still blocks them. Since version 26.2 (December 2025), Safari accepts cookies marked `Partitioned`, which it keeps apart for each site that embeds the content. For any other cross-site cookie, Safari needs the Storage Access API. [[ps_update privacysandbox-privacy-sandbox-next-steps]]" },
        { q: "A chat widget on other companies' sites keeps users signed in on Chrome, but not on Safari. What helps?", a: "A cookie marked `Partitioned`: the widget then keeps one session for each site that embeds it. For one session across all sites, it must ask for access with the Storage Access API. [[webkit-webkit-features-for-safari-26-2]]" }
      ] },
    { id: "web-jwt", group: "web", imp: "more", title: "Tokens and JWT",
      terms: ["jwt", "claim", "access-token", "refresh-token", "bearer-token", "http-401"],
      what: "A token is a signed pass that the app sends with each call. A JWT (JSON Web Token) is the common format: a header, a set of facts called claims, and a signature that shows nobody changed them. [[j_jwt]]",
      more: [
        "The provider lists its addresses at `/.well-known/openid-configuration`. There, `jwks_uri` points to its public keys, and the `kid` in the token's header names the right one. Okta changes its signing keys four times a year, so never write a key into the code. [[j_oidc]]",
        "Refuse a token from `exp` on and before `nbf`. A few minutes of leeway for clocks are normal. Check the algorithm too: attackers have changed it to \"none\", or from RS256 to HS256, to get past a weak check. [[j_jwt rfc-editor-rfc8725]]"
      ],
      why: "A 401 after a fixed time is one of the most common sign-in cases. Reading a token's claims on your own machine is often the fastest way to tell an expired, wrong or oversized token apart.",
      ex: { label: "In the browser's Console: read a token's claims", code: "JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))" },
      breaks: [
        "**Expired.** The `exp` claim is in the past. It worked an hour ago, and now it's 401.",
        "**Wrong audience or issuer.** `aud` says who the token is for and `iss` says who made it. A token from the test setup fails in production. A Cognito access token normally has `client_id` and no `aud`, and that's fine. [[c_verify]]",
        "**Wrong type.** An ID token says who the user is. An access token says what they may do. With a Cognito authorizer on a REST API, sending the wrong one gives 401. [[a_cognito]]",
        "**Wrong clock.** A server whose clock is off thinks a good token is expired or not valid yet.",
        "**Too large.** Many groups or claims make the token big, and it can break the header size limit. [[a_limits]]"
      ],
      checks: [
        "Decode the middle part and read `exp`, `aud`, `iss`, `token_use` and `scope`. Do it on your own machine, not on a website. A token works like a password until it expires."
      ],
      q: "A user gets a 401 after an hour in the app. Signing in again fixes it. What's going on?",
      a: "That sounds like the access token expiring, with the app failing to get a new one. Access tokens are short-lived on purpose. The app also holds a refresh token, which it swaps for a new access token without asking the user to sign in. If that swap fails, or the app never tries, the user sees a 401. I'd open the Network panel and wait for the 401. Then I'd decode the token and compare `exp` with the time now. Next I'd look for a refresh call just before. If there isn't one, it's a bug in the app. If there is one and it failed, I'd read its error, because the refresh token may be expired or revoked.",
      basis: "know",
      short: "That sounds like the access token expiring while the app fails to get a new one. Access tokens are short-lived, and the app holds a refresh token to swap for a new one without asking the user. I'd wait for the 401 in the Network panel, decode the token and compare `exp` with the time now. Then I'd look for a refresh call just before. No call is an app bug.",
      points: [
        "Suspects an expired access token and a refresh that didn't happen.",
        "Explains that the refresh token gets a new access token silently.",
        "Decodes the token and compares `exp` with the current time.",
        "Looks for a refresh call before the 401, and reads its error.",
        "Decodes tokens on their own machine, never on a website."
      ],
      next: [
        { q: "Can you cancel a JWT before it expires?",
          a: "Not by itself: the API checks the signature and doesn't ask anyone, so signing out doesn't stop a stolen copy. I keep access tokens short, such as 15 minutes, and cancel the refresh token. To end one at once, the server has to remember something: a list of blocked token IDs (the claim `jti`) that every API checks until the token expires. If the app often needs that, a normal session on the server is simpler. [[owasp_jwt]]" },
        { q: "Where do you store the token in a browser?",
          a: "Best in a cookie with `HttpOnly`, `Secure` and `SameSite`, because a script can't read it. Every script on the page can read `localStorage`, so one bad script (XSS) can steal the token. The browser sends a cookie by itself, so I also protect against calls from other sites (CSRF). `sessionStorage` ends with the tab, but scripts can read it too. [[owasp_html5]]" },
        { q: "What is refresh token rotation?",
          a: "Each time the app uses its refresh token, it gets a new one, and the old one stops working. If an old one comes back, two parties hold it, and one of them may be a thief. The server can't tell which, so it cancels the active one too, and the user signs in again. [[rfc-editor-rfc9700]]" },
        { q: "How does the API check a signature without a shared secret?",
          a: "The sign-in service signs with its private key and publishes the public key. The API downloads the public key and checks with it. [[c_verify]]" },
        { q: "What if someone changes the user ID inside the token?", a: "Then the signature no longer fits, and the API refuses it." },
        { q: "What is a JWT, and how do you check one?", a: "A JWT has a header, a payload and a signature, joined by dots. Anyone can read the payload, because it is normally signed and not encrypted. So reading it is not the same as trusting it. The receiver checks the signature with the issuer's public key, then the issuer, the audience and the end time. For an ID token, the `nonce` must also be the one that the app sent." },
        { q: "A token looks fine, but the API refuses it. What do you compare, in which order?", a: "The end time and the clock, then the issuer, then the audience, then the key ID and the algorithm, then the scopes. The first two are quick to see in the decoded token. One slash too many at the end of the issuer is enough to fail." },
        { q: "The identity provider changed its signing key, and about half of all sign-ins fail until the next deployment. Why?", a: "The error says \"unknown key ID\". The app loads the provider's public keys only once, when it starts. Servers that restarted lately have the new key, and the others don't, which explains the half. For now, restart the older servers. The fix: when a token names an unknown key ID (`kid`), get the key list again, but not more than so many times a minute, so that bad tokens cannot cause endless requests. [[j_oidc]]" },
        { q: "The same app sometimes gets a 403 instead. What is the difference, and how do you tell which one you have?", a: "A 401 means that the server did not accept the sign-in data: none came, or the token is expired or not valid. A 403 means that the server knows the user and still says no. That points to groups, scopes or a policy, not to signing in. A quick test: use the same token for a harmless read. If that works, the token is good, and a right is missing. For the 401, also check the clock of the device. [[c_refresh]]" }
      ] },
    { id: "web-authz", group: "web", imp: "more", title: "Authentication and authorization",
      terms: ["authn-authz", "http-401", "http-403", "role-based-access"],
      what: "**Authentication** asks who you are. **Authorization** asks what you may do. The first happens when you sign in, and the second at every request. [[rfc-editor-rfc9110]]",
      why: "Seven candidate reports name this question, most of them in these few words. The two get mixed up because both can end in an error page, and the fix is different.",
      table: { head: ["", "Authentication", "Authorization"],
        rows: [
          ["Question", "Who are you?", "May you do this?"],
          ["Proof", "A password, a passkey, a second factor, a valid token", "Roles, scopes, and rules about each record"],
          ["When it fails", "401: sign-in data is missing or not valid", "403: the server understood, and still refuses"],
          ["The fix", "Sign in again, or renew the token", "Somebody grants the right. Signing in again doesn't help"]
        ] },
      breaks: [
        "**Checking the role only in the page.** A hidden button stops nobody. Anyone can call the API directly, so the server has to check.",
        "**Checking the role, but not the record.** Every customer may read orders, but only their own. If the API trusts the number in the address, `/orders/1002` shows somebody else's order. [[cheatsheetseries-insecure-direct-object-referenc]]",
        "**Mixing up the codes.** The name of 401 is Unauthorized, but it is about authentication. 403 is about authorization."
      ],
      checks: [
        "Read the status code first. A 401 sends you to the sign-in and the token, a 403 to roles, scopes and rules.",
        "Compare with a user for whom it works: same address, other role?"
      ],
      q: "What is the difference between authentication and authorization?",
      a: "Authentication asks who you are, and authorization asks what you may do. Take an online shop. I sign in with my password and a second factor, and the shop knows that it's me. That's authentication. Then I open an order. The server checks if this order is mine, and if my role may see it. That's authorization, and it happens again at every request. The errors tell them apart. If my sign-in is missing or has expired, the API answers 401, and signing in again helps. If it knows me and still refuses, it answers 403, and then somebody has to give me the right. It may also answer 404, so that I don't learn that the order exists. A common mistake is to only hide the button in the page. The server has to check, because anyone can call the API directly.",
      basis: "know",
      short: "Authentication asks who you are, and authorization asks what you may do. In a shop, my password and a second factor prove that it's me. When I open an order, the server checks if it's mine and if my role may see it, at every request. A missing or expired sign-in gives 401. If the server knows me and still refuses, it's 403. Hiding a button in the page is not authorization.",
      points: [
        "Authentication: who are you? Authorization: what may you do?",
        "First the sign-in, then a check at every request.",
        "401 is a problem with the sign-in, and 403 is a missing right.",
        "The server checks the role and also the single record.",
        "Hiding a button in the page protects nothing."
      ],
      next: [
        { q: "Which kinds of authentication have you used?", a: "Name the ones that you know, and say when each one fits. A password with a second factor, or a passkey, for people. Sign-in with a company account or Google, so that the app never holds a password. A session cookie or a token after the sign-in. An API key or client credentials between two servers." },
        { q: "When would you answer 404 instead of 403?", a: "When even the fact that the record exists is private. A 403 tells a stranger that there is something at this address. The standard for HTTP allows a 404 here. [[rfc-editor-rfc9110]]" },
        { q: "How do OAuth and OpenID Connect fit in?", a: "OAuth 2.0 is about authorization: an app gets a token with limited rights. OpenID Connect adds authentication on top: an ID token that says who signed in. [[j_oauth j_oidc]]" },
        { q: "Roles, or rules about each record?", a: "Mostly both. A role, such as viewer or admin, says what kind of thing you may do. A rule about the record says on which ones: your own orders, or those of your customer. Start with nothing allowed, and check both on the server." }
      ] },
    { id: "web-oauth", group: "web", imp: "more", title: "OAuth 2.0 and OpenID Connect",
      terms: ["oauth-2", "oidc", "access-token", "authorization-code-grant", "callback-url", "scope"],
      what: "OAuth 2.0 lets an app act for a user without seeing their password: the user signs in at a trusted server, which gives the app an access token. OpenID Connect adds an ID token on top, which tells the app who the user is. [[j_oauth j_oidc]]",
      why: "\"Sign in with Google\" and similar buttons run on OAuth 2.0 and OpenID Connect, and their errors show up in sign-in cases. Explaining them plainly to a customer who isn't technical is part of the job.",
      table: { head: ["Step", "What happens"],
        rows: [
          ["1", "The app sends the browser to the sign-in page."],
          ["2", "The user signs in there."],
          ["3", "The sign-in server sends the browser back to the app's callback URL with a short code."],
          ["4", "The app swaps the code for tokens."],
          ["5", "PKCE (say \"pixy\") is a one-time secret that proves the app finishing the sign-in is the one that started it. [[j_pkce]]"]
        ] },
      more: [
        "OAuth names four roles: the resource owner (the user), the client (the app), the authorization server (where people sign in) and the resource server (the API).",
        "Passkeys are common now: the FIDO Alliance estimated 7 billion in use in October 2026. At 15 large consumer services, more than a third of the successful sign-ins use one. [[fidoalliance-7-billion-passkeys-and-counting-the]]",
        "A code works once, and it should live 10 minutes at most. The redirect address must match exactly, except for the port on `localhost` in apps on the user's own machine. PKCE: the app makes a random text of 43 to 128 characters, sends its SHA-256 hash first, and shows the text itself when it redeems the code. [[j_pkce rfc-editor-rfc9700]]",
        "Refresh tokens can end early. Google gives an app in the status \"Testing\" refresh tokens for 7 days. It also drops the oldest one when an account passes 100 for the same app. [[developers-oauth2]]"
      ],
      breaks: [
        "`redirect_mismatch`: the callback URL isn't on the allowed list exactly as sent. A missing slash is enough. [[c_trouble]]",
        "`invalid_grant`: the code was used twice or is too old, or the refresh token was revoked. [[c_trouble]]",
        "`invalid_client`: wrong client ID or secret. A client is the app's own registration at the sign-in server. [[c_trouble]]",
        "A missing scope. A scope is one named permission, like `orders.read`. The sign-in works and one call fails.",
        "\"OAuth is a login protocol.\" Not by itself. OpenID Connect adds the login. [[oauth-authentication]]",
        "`invalid_token`, with a 401: the access token is expired, revoked or damaged. `insufficient_scope`, with a 403: the token is good, but it may not do this. The API says which one in the header `WWW-Authenticate`. [[rfc-editor-rfc6750]]"
      ],
      checks: [
        "Network panel with Preserve log ticked, or the redirects wipe the list. Follow each step and find the first one that goes wrong. [[g_net]]",
        "Know where each error shows up. `redirect_mismatch` is on the sign-in server's own page, because the browser isn't sent back. `invalid_grant` and `invalid_client` are in the reply to the token call. Others come back in the address bar as `error`. [[c_authz c_token]]",
        "A token for a job without a user: `curl -i -u \"$CLIENT_ID:$CLIENT_SECRET\" -d grant_type=client_credentials https://idp.example.com/oauth2/token`. Then the call: `curl -i -H \"Authorization: Bearer $TOKEN\" https://api.example.com/orders`."
      ],
      q: "How would you explain \"Sign in with Google\" to a customer who isn't technical?",
      a: "I'd use a hotel. You show your passport at the front desk, and the desk gives you a key card. The door doesn't need your passport. It only checks the card, and the card only opens your room. Google is the front desk. The app sends you there, you prove who you are to Google, and the app gets a card that works for a limited time. The app never sees your password. That also explains the common problems. If the app's return address isn't on Google's list, Google won't send you back. If the card has expired, you need a new one. And if the card doesn't cover a certain door, you're signed in but one page refuses you. Most people want to know what to do next, so I'd keep it that short and then give them the one step to take.",
      basis: "know",
      short: "I'd use a hotel. You show your passport at the front desk, and the desk gives you a key card. The door only checks the card, and the card opens only your room. Google is the desk: the app sends you there, you prove who you are, and the app gets a card that works for a limited time. The app never sees your password. Then I'd give the customer the one step to take.",
      points: [
        "Uses a simple picture, such as a hotel desk and a key card.",
        "Says the app never sees the user's password.",
        "Says the card, the access token, expires and opens only some doors.",
        "Maps common errors: return address not allowed, expired card, missing permission.",
        "Ends with the one step the customer should take."
      ],
      next: [
        { q: "What does PKCE protect against?",
          a: "Someone who steals the code on its way back to the app. Without the secret that only the real app knows, the code is worthless. [[j_pkce]]" },
        { q: "Why shouldn't a mobile app hold a client secret?",
          a: "Anyone can take the app apart and read it. A secret in a million phones isn't a secret. [[rfc8252]]" },
        { q: "What's the difference between the ID token and the access token?",
          a: "The ID token tells the app who signed in. The access token is for the API, and says what's allowed. [[j_oidc]]" },
        { q: "What is today's best practice for OAuth?",
          a: "RFC 9700, from January 2025. Don't use the implicit grant, the old flow that put the token in the address bar. Never use the password grant, where the app asks for the user's password itself. Use PKCE in every public client, an app that can't keep a secret, such as a phone or browser app. It's recommended for server apps too. OAuth 2.1, which gathers these rules, is still an IETF draft (December 2026). [[rfc9700 oauth21]]" },
        { q: "What is a passkey, and why is it hard to phish?", a: "A key pair made for one site. The site keeps only the public key, and the private key stays on the device or in the user's password manager. It works only on the domain that it was made for, so a fake site gets nothing. [[fidoalliance-passkeys]]" },
        { q: "A passkey sign-in fails after the user got a new phone. What do you ask first?", a: "Which device or password manager holds the passkey. A synced passkey follows the user's account to the new phone. A device-bound one does not. [[fidoalliance-passkeys]]" },
        { q: "What is the difference between an API key and OAuth?", a: "An API key is a secret that identifies a project or an account. It is simple, but it does not say which person is calling. OAuth lets an app act for a user without seeing the password. The app gets a short-lived access token with scopes and an end time. When a call fails, a 401 sends me to the sign-in data, and a 403 to the scope, the role or the policy." },
        { q: "Which OAuth flow fits a nightly job, a mobile app and a command-line tool?", a: "I ask two things: is there a user, and can the app keep a secret? The nightly job has no user, so it takes client credentials: its own ID and secret for a token, without a refresh token. The mobile app uses the authorization code with PKCE. A tool that cannot open a browser uses the device flow: it asks every 5 seconds by default and gets `authorization_pending` until the user says yes. [[rfc-editor-rfc8628 developer-oauth-openid]]" },
        { q: "An integration works for the customer's admin, and everyone else gets a 403. Why?", a: "Same address and same app, so I compare the two tokens on my own machine. The reply says `insufficient_scope`: the admin's token has `orders.write`, the others have only `orders.read`. The customer's admin must grant that scope or role. Then the users sign in again, because a token that they already have keeps its old scopes." }
      ] },
    { id: "web-cors", group: "web", imp: "more", title: "CORS, and why it fails",
      terms: ["origin-web", "cors", "preflight", "curl", "http-401"],
      what: "A browser stops a page on one origin from reading replies from another, and an origin is the scheme, host and port together. CORS (cross-origin resource sharing) is the set of reply headers that says which other origins are allowed. [[w_cors]]",
      more: [
        "No preflight is needed when the method is GET, HEAD or POST, the page adds no headers beyond a short safe list, and the body is form data, multipart or plain text. The reply to a preflight must have a status from 200 to 299. The reply to the real call needs `Access-Control-Allow-Origin` too, not only the reply to the preflight. [[w_cors]]",
        "The browser keeps the answer to a preflight for 5 seconds by default. `Access-Control-Max-Age` raises that, up to 2 hours in Chromium and 24 hours in Firefox. So a setting that you fixed can look broken for a while. [[developer-access-control-max-age]]",
        "A page may read only seven headers of the reply: Cache-Control, Content-Language, Content-Length, Content-Type, Expires, Last-Modified and Pragma. For `Retry-After` or a request ID, the server must send `Access-Control-Expose-Headers`. [[developer-cors-safelisted-response-header]]",
        "The browser usually blocks only the reading of the reply. A simple POST from another site still gets to the server, so CORS does not stop forged requests. [[developer-same-origin-policy]]"
      ],
      why: "\"It works in a testing tool but not in the browser\" is a classic API Gateway case. A CORS error can also hide a real 401, 429 or 504, so it decides where you look next.",
      ex: { label: "Send the preflight by hand",
        code: "curl -i -X OPTIONS https://api.example.com/orders \\\n  -H \"Origin: https://app.example.com\" \\\n  -H \"Access-Control-Request-Method: POST\" \\\n  -H \"Access-Control-Request-Headers: content-type,authorization\"" },
      breaks: [
        "The reply has no `Access-Control-Allow-Origin`, or it names another site. `http` and `https` count as different, and so does `www`.",
        "**The preflight fails.** For anything beyond a simple call, the browser first sends an OPTIONS request to ask permission. A JSON body, an `Authorization` header, or PUT, PATCH and DELETE all cause it. [[w_cors]]",
        "**Cookies.** When the call sends cookies, the server can't answer `*` for any site. It must name the site and add `Access-Control-Allow-Credentials: true`. [[w_cors]]",
        "**It's hiding another error.** On a REST API, a 401, 429 or 504 made by API Gateway itself has no CORS headers unless you add them. The browser then shows a CORS error in place of the real one. [[a_corscons]]",
        "**A cache mixed up two sites.** If the allowed site changes per request, the reply needs `Vary: Origin`. [[w_cors]]",
        "**A 502 or 413 page of a gateway** has no CORS headers either, so it looks like a CORS error. Read the status of the request before you change a CORS setting."
      ],
      checks: [
        "The Console names the missing header. Your page's code can't see the reason, so read it there. [[w_corserr]]",
        "Send the preflight yourself with the command above and read the headers that come back. [[a_testcors]]",
        "Chrome writes \"CORS error\" in the Status column of the Network panel and explains it in the Issues tab. In a HAR file, look for an `OPTIONS` entry just before the failed call, and ask for the console log too. [[w_cors developers-gathering-information-for-troubleshoo developer-new-in-devtools-88]]"
      ],
      q: "The same API call works in a testing tool but fails in the browser. Why?",
      a: "Because only the browser enforces CORS. A testing tool or curl sends the call and shows the reply. A browser first checks whether the server allows my page's address to read that reply. I'd open the Network panel and look for an OPTIONS request just before the failing call. If OPTIONS fails, the real call was never sent. Then I'd read the Console, which names the header that's missing. The fix is on the server or on API Gateway: allow the exact address of the site, the method and the headers the page sends. One more thing I'd check is whether CORS is the real problem. If a REST API refuses a call with a 401, that reply has no CORS headers by default, so the browser reports CORS. Curl shows the 401.",
      basis: "know",
      short: "Because only the browser enforces CORS. A testing tool or curl sends the call and shows the reply. A browser first checks whether the server lets my page's origin read that reply. I'd look in the Network panel for an OPTIONS request just before the failing call, then read the Console, which names the missing header. The fix is on the server or API Gateway. I'd check that a plain 401 isn't hiding behind it.",
      points: [
        "Only browsers enforce CORS. Curl and testing tools don't.",
        "Looks for a failed OPTIONS preflight before the real call.",
        "Reads the Console for the exact missing header.",
        "Fixes it on the server or API Gateway: origin, methods, headers.",
        "Checks whether a 401 or 504 without CORS headers is the real error."
      ],
      next: [
        { q: "Does CORS protect the API?",
          a: "No. The browser's own rule, same origin only, protects the user, and CORS loosens it for the sites you name. Anyone can call the API with curl, so the API still needs its own sign-in check. [[w_cors]]" },
        { q: "Why does a simple GET work and a POST with JSON fail?",
          a: "The POST needs a preflight first, and that OPTIONS call isn't answered well. [[w_cors]]" },
        { q: "Why can't you use `*` together with cookies?",
          a: "The browser refuses it. You must name the exact site and allow credentials. [[w_corserr]]" },
        { q: "The preflight returns 401. Why, and what do you change?", a: "The browser never sends a sign-in with a preflight, so a login check on `OPTIONS` can never pass. Let the gateway answer `OPTIONS` without a login, and list the method and the headers as allowed." },
        { q: "A page could read public orders until the team added an `X-Api-Key` header. Now every call fails. Why?", a: "The extra header makes the browser ask first with `OPTIONS`, and that request fails: the header is not in `Access-Control-Allow-Headers`, or a login check answers 401. I replay the `OPTIONS` request with curl. I also warn the customer that anyone can read a key in front-end code, so this call belongs in their backend." },
        { q: "Can the customer fix a CORS error in the front end?", a: "Not alone. The API must allow their origin, or they call it from their own backend. The mode `no-cors` is no fix, because the page then cannot read the headers or the body at all. [[developer-mode]]" }
      ] },
    { id: "web-cache", group: "web", imp: "more", title: "Caching and cache headers",
      terms: ["cache-control", "cdn", "hash-web", "etag", "cloudfront-invalidation", "private-window"],
      what: "A cache keeps a copy of a reply so the next request is faster. The `Cache-Control` header tells the browser and the CDN (a network of servers close to users) how long they may reuse it. [[w_cache]] A hash is a short code made from the file's content. Next.js adds hashes and that long header to its own files. [[g_next w_cache]]",
      why: "Old pages after a release, and private data in a shared cache, both come down to cache headers. Both are common CloudFront cases, and the second one is a security incident.",
      table: { head: ["File", "Header", "Why"],
        rows: [
          ["The HTML page", "`no-cache`", "The browser keeps it but asks \"still good?\" every time"],
          [
            "Scripts and styles with a hash in the name",
            "`public, max-age=31536000, immutable`",
            "The name changes with the content, so a copy is never wrong"
          ],
          ["A signed-in user's data", "`private, no-store`", "No cache may keep it, not even the browser's"]
        ] },
      more: [
        "**CloudFront works out a lifetime when it stores a file.** The file's `Cache-Control` header sets it, kept between the minimum and maximum TTL of the behavior. With no header, the default TTL applies: 24 hours. [[f_expire]]",
        "**`s-maxage` is for CloudFront.** If a file sends both `max-age` and `s-maxage`, CloudFront uses `s-maxage` and browsers use `max-age`. [[f_expire f_inv f_update]]",
        "**After the lifetime ends, CloudFront checks with the origin.** The origin answers `304 Not Modified` if the copy is still current, or `200` with the new file. [[f_expire]]",
        "**Changing settings doesn't touch stored files.** Files already in the cache keep the lifetime they were stored with. Only an invalidation removes them early. [[f_expire f_inv]]",
        "`no-store` only stops new copies. A copy that is already stored stays until it expires or somebody clears it. [[w_cache]]",
        "A login cookie does not make a page private for a shared cache. Send `Cache-Control: private`, and do not use `Vary: Cookie` for this. With an `Authorization` header the rule is stricter: a shared cache may reuse such a reply only if it says `public`, `s-maxage` or `must-revalidate`. [[rfc-editor-rfc9111]]",
        "If a request has both `If-None-Match`, with the tag, and `If-Modified-Since`, with a date, the server must ignore the date. And `no-cache` does not promise a new check when the user presses the Back button. [[w_cache rfc-editor-rfc9110]]"
      ],
      breaks: [
        "**No header at all.** The browser guesses how long to keep the file. [[w_cache]]",
        "**`no-cache` is misread.** It means \"check first\". `no-store` means \"don't keep it\". [[w_cc]]",
        "**The HTML is cached for too long** and asks for script files that the new release removed. Users get a blank page.",
        "**A private page lands in a shared cache,** and one user sees another user's data. Treat that as a security incident.",
        "You invalidate only `/index.html`, but users ask for `/`. If your server answers `/` itself, as an S3 website address does, those are two copies. Invalidate both. [[f_root]]",
        "Many errors, such as 404 and 502, get cached too, for 10 seconds by default. The site looks broken just after you fixed it. [[f_errcache f_status]]"
      ],
      checks: [
        "Network panel: the Size column says if the file came from a cache. Tick Disable cache and reload to compare. [[g_cachecol g_net]]",
        "Reply headers: `Cache-Control`, `Age` (how long a shared cache has had it) and `ETag` (the version tag). A 304 means the copy was still good. [[w_cache w_304]]",
        "`aws cloudfront create-invalidation --distribution-id ID --paths \"/\" \"/index.html\"`",
        "Ask for the page twice with `curl -sS -o /dev/null -D - URL`, and compare `Age` and the CDN's cache header. Add `-H 'If-None-Match: \"THE-TAG\"'` to see if you get a 304."
      ],
      q: "After a release, some users still see the old site. Why, and what do you do?",
      a: "Some users have an old copy, and it can sit in two places: the CDN or their own browser. I'd test it in a private window first. If that shows the new site, the user's browser is holding the old copy. If it's still old, I'd ask the CDN, by reading the cache headers on the reply. To fix it now, I'd clear the page from the CDN. That doesn't reach people's browsers, so the lasting fix is in the headers. The HTML page should be checked every time. Script files should have a hash in their name, so a new release has new names and they can be kept for a year. Build tools such as Next.js name script files that way for you. On AWS I'd pair that with an invalidation of the HTML in CloudFront.",
      basis: "know",
      short: "Some users have an old copy, in the CDN or in their own browser. A private window tells them apart: new there means the browser holds it, still old means the CDN. For now I'd invalidate the HTML in CloudFront. The lasting fix is in the headers: check the HTML every time, and give scripts a hash in their name so they can be kept for a year.",
      points: [
        "Names two places for the old copy: the CDN and the browser.",
        "Uses a private window to tell them apart.",
        "Invalidates the HTML in CloudFront as the quick fix.",
        "HTML gets `no-cache`. Hashed script files can be kept a year.",
        "Knows an invalidation doesn't reach users' browsers."
      ],
      next: [
        { q: "How does a browser ask \"is my copy still good?\"",
          a: "It sends the file's tag back, the `ETag`. If nothing changed, the server answers 304 without the file. [[w_cache]]" },
        { q: "What would you cache for a year, and what never?",
          a: "Files with a hash in their name can stay for a year. The HTML that names them must be checked each time. [[w_cache]]" },
        { q: "A page with private data got cached in the CDN. What now?",
          a: "Clear it at once, send `Cache-Control: private, no-store` on such pages, and clear it once more. Then find out who saw it. In CloudFront, the minimum TTL must be 0 too, or it keeps them anyway. [[f_behavior]]" },
        { q: "What does the `Vary` header do?",
          a: "It names the request headers that changed the reply, so a cache keeps a separate copy for each value of them. A site that sends another language or format depending on a header must list that header in `Vary`, or one user's version is served to everyone. Send the same `Vary` on every reply for that address. `Vary: *` means the reply cannot be reused at all. [[w_vary]]" },
        { q: "You ran an invalidation and one customer still sees the old page. What now?", a: "The invalidation cleared CloudFront, but not the customer's browser. First I check with `curl -I` that CloudFront serves the new page, and I read `x-cache` and `age`: a hit with a high age is an old copy. Then the customer tries a private window. If that shows the new page, a hard reload fixes it for them. So that it does not come back, browsers check the HTML every time or keep it only for a short time, and files that change often get a version in their name. [[f_update]]" },
        { q: "What decides whether two requests get the same copy?", a: "The cache key: the path, plus the query strings, headers and cookies you chose. Leave out one that matters, and people see the wrong page. [[f_key]]" }
      ] },
    { id: "web-rest", group: "web", imp: "more", title: "REST, and how SOAP differs",
      terms: ["rest-api", "soap-web", "http-status-code", "stateless-app"],
      what: "REST is a style: each thing has its own address, such as `/orders/42`, and you use HTTP methods such as GET and POST on it. SOAP is a strict protocol: every call is an XML message in an envelope, and a contract file, called a WSDL, lists what you may send. [[cmp_soap w_rest]] Sources for the table: [[cmp_soap]]",
      why: "REST APIs are what most customer apps call, and older systems at banks and large companies still use SOAP. Knowing how each one reports an error tells you where to look.",
      table: { head: ["Question", "REST", "SOAP"],
        rows: [
          ["What does the data look like?", "Usually JSON, other formats are fine", "Always XML"],
          ["Who sets the rules?", "The people who build the API", "A published contract"],
          ["What does an error look like?", "A status code, such as 404", "A `Fault` message in the XML, often with a 500 [[w3_soap]]"],
          ["Where will you meet it?", "Web and mobile apps, most new APIs", "Older systems, often in banks and large companies"]
        ] },
      breaks: [
        "**REST: everything returns 200.** The error hides in the body, so monitoring sees nothing.",
        "**REST: a GET changes data.** A browser or a cache may repeat a GET at any time, and the change happens twice.",
        "**SOAP: 415 or 500 at once.** The `Content-Type` is wrong. The server expects XML: `text/xml` in version 1.1, `application/soap+xml` in version 1.2. The client sent JSON, or the type of the other version. [[w3_soap11 w3_soap mdn_415]]",
        "**SOAP: it worked for years, and now it fails.** The partner changed the contract, and your client was built from the old one."
      ],
      checks: [
        "REST: `curl -i URL` and read the status first, then the body.",
        "SOAP: read the body even when the status looks bad. The `Fault` says whether your message or their server was the problem. [[w3_soap]]",
        "Compare your call with the contract, field by field: names, order and data types."
      ],
      q: "What makes an API RESTful? And why would a customer still use SOAP?",
      a: "In a REST API, each thing has an address, and the method says what you do with it. GET reads, POST creates, PUT or PATCH changes, DELETE removes. The server keeps no memory of the last call, so each request carries everything it needs, like the token. And the status code tells the caller what happened. SOAP is stricter. Every call is an XML message, and a contract file lists each field. That's heavy for a mobile app. But for a bank with a system that has run for fifteen years, the strict contract is a benefit, and there's no reason to rebuild it. When a SOAP call fails, I'd open the reply and look for the fault message, because it says whether our request was wrong or their server had a problem. Then I'd compare the request with the contract, one field at a time.",
      basis: "know",
      short: "An API is RESTful when each thing has its own address and the HTTP method says what you do with it: GET reads, POST creates, DELETE removes. The server keeps no memory of my last call, so every request carries all it needs. A customer stays on SOAP mostly because a partner, such as a bank, already runs on it. Its contract file, the WSDL, fixes every message, and changing that costs both sides.",
      points: [
        "Each thing has its own address, and the method says the action.",
        "Stateless: each request carries everything it needs, like the token.",
        "In REST, the status code reports the result.",
        "SOAP uses XML messages and a strict contract file, the WSDL.",
        "A SOAP failure is read from the `Fault` in the reply body."
      ],
      next: [
        { q: "What does \"stateless\" mean, and why does it help?",
          a: "The server doesn't remember the last call. So any server can answer the next one, and you can add or remove servers freely." },
        { q: "PUT or PATCH?",
          a: "PUT replaces the whole record. PATCH changes only the fields you send. If a field disappears after an update, look for a PUT that didn't send it." },
        { q: "You must change a field that old app versions still read. How?",
          a: "Add the new field and keep the old one. Watch how many calls still use it, and remove it when that number is zero. Or offer a second version, such as `/v2`." },
        { q: "What is the difference between an SDK and an API?",
          a: "The API is the set of requests that a service accepts. An SDK is a library in your language that builds those requests. On AWS it also signs each one, finds the credentials, and retries some errors with growing waits. So when a call works in the SDK and fails with curl, suspect the signature or the credentials first. To see the raw request behind a failing command, run the AWS CLI again with `--debug`. [[sigv4 k_creds k_retry k_cli]]" }
      ] },
    { id: "web-styles", group: "web", imp: "less", title: "GraphQL, WebSocket and gRPC next to REST",
      what: "REST gives each thing its own address and uses HTTP methods on it. GraphQL has one address where the app asks for exactly the fields it needs, and WebSocket keeps one connection open so both sides can send at any time. With gRPC, a program calls a method on another server as if it were its own. [[w_rest y_what w_ws grpc-intro]]",
      why: "When a customer asks for live updates or uses AppSync, you need to know how GraphQL and WebSocket fail. Both hide failures where a REST habit doesn't look: in the body, or in a closed connection.",
      table: { head: ["Style", "Good for", "What failure looks like"],
        rows: [
          ["REST", "Most APIs", "A status code"],
          ["GraphQL", "Screens that need data from several places", "An `errors` list in the body, with empty fields [[y_trouble]]"],
          ["WebSocket", "Chat, live prices, alerts", "The connection closes, and messages are missed until the app reconnects"],
          ["gRPC", "Calls between your own services", "A status of its own, such as `DEADLINE_EXCEEDED` or `UNAVAILABLE` [[grpc-status]]"]
        ] },
      breaks: [
        "**Trusting the status in GraphQL.** GraphQL reports a failure as an `errors` list in the body, with empty fields. Read the body, not only the status. [[y_trouble]]",
        "**A field that is always null in AppSync.** Check first that the field has a resolver, the code that fetches it. A schema change that removes a field removes its resolver, and adding the field back doesn't restore it. [[y_trouble]]",
        "**Expecting a WebSocket to stay open.** API Gateway closes it after 10 minutes without traffic, and after 2 hours even if it's busy. Neither limit can be raised. [[a_wslimits]]",
        "**Large messages on an API Gateway WebSocket.** A frame over 32 KB closes the connection with code 1009, so a larger message must be split into frames. The whole message can be 128 KB at most. [[a_wslimits]]",
        "A dashboard that counts only status codes misses GraphQL errors, because they come back with status 200."
      ],
      checks: [
        "GraphQL: read the reply body, since the status alone won't tell you.",
        "WebSocket: Network panel, Socket filter (WS in older versions), Messages tab. [[g_net]] Note how long the connection lived before it closed."
      ],
      q: "A customer wants live order updates in their app. What would you suggest?",
      a: "I'd ask two things first: how fast must the update arrive, and does the app only listen, or does it send too? If a few seconds is fine, asking the API every few seconds is the simplest and the easiest to debug. If it must be instant, I'd suggest a WebSocket, or AppSync subscriptions if they already use GraphQL. With a live connection, the app has to plan for losing it. API Gateway closes a WebSocket after 2 hours, or after 10 quiet minutes. So the app must reconnect and then fetch whatever it missed. I'd test the reconnect path early, because that's where I'd expect trouble.",
      basis: "know",
      short: "I'd ask how fast the update must arrive, and whether the app only listens or sends too. If a few seconds is fine, asking the API every few seconds is simplest and easiest to debug. If it must be instant, I'd suggest a WebSocket, or AppSync subscriptions if they use GraphQL. API Gateway closes a WebSocket after 2 hours or 10 quiet minutes, so the app must reconnect and fetch what it missed.",
      points: [
        "Asks how fast updates must arrive, and in which direction.",
        "Offers polling as the simplest choice when seconds are fine.",
        "Suggests a WebSocket or AppSync subscriptions for instant updates.",
        "Knows API Gateway closes WebSockets after 2 hours or 10 quiet minutes.",
        "Plans the reconnect and the catch-up fetch from the start."
      ],
      next: [
        { q: "Why does asking every few seconds still make sense?",
          a: "It is the simplest to build and to debug. Every call is a normal request with a status code, so the usual tools work." },
        { q: "How does an app recover after a WebSocket drops?",
          a: "It reconnects, then asks the API for everything since the last message it saw. Without that second step, messages sent while it was away are lost." },
        { q: "When would GraphQL fit better than REST?",
          a: "When one screen needs data from several places. The app asks one address for exactly the fields it needs, where REST may need several calls. [[y_what]]" },
        { q: "When would you choose gRPC?", a: "For calls between our own services. The service and its messages stand in a `.proto` file, and a tool writes the client and server code from it, for many languages. By default the messages are Protocol Buffers, which are smaller and faster than JSON, and both sides can send a stream. The price: you can't fully read a message without the `.proto` file, and a browser can't speak gRPC directly. It needs gRPC-Web, with a proxy in between. So for a public API I'd stay with REST. [[grpc-core grpc-intro protobuf-over grpc-web]]" }
      ] },
    { id: "web-render", group: "web", imp: "more", title: "Single-page apps and server rendering",
      terms: ["spa", "ssr", "url-rewrite", "http-404", "amplify", "cloudfront"],
      what: "A single-page app (SPA) loads one HTML page, and JavaScript draws every screen after that. With server-side rendering (SSR), a server builds the HTML for each page, and Next.js can do both. [[w_spa w_ssr]]",
      why: "\"Refresh gives a 404\" and \"the page is blank\" are common hosting cases on Amplify and on CloudFront with S3. Whether the app is an SPA or server-rendered decides which log to read.",
      breaks: [
        "**SPA, refresh fails.** `/dashboard` exists only inside the JavaScript. On refresh, the browser asks the server for a file with that name, and there isn't one. [[h_redir]]",
        "**SPA, blank page.** One script failed to load or crashed. The HTML is nearly empty, so there's nothing else to show.",
        "**SSR, a missing variable.** The build had the setting but the running server doesn't. The page fails only on the server. [[h_ssrenv]]",
        "**Values fixed at build time.** In Next.js, a variable that starts with `NEXT_PUBLIC_` is copied into the scripts during the build. Changing it does nothing until you build again. [[g_env]]"
      ],
      checks: [
        "View the page source. A nearly empty body means an SPA. Full text means the server built it.",
        "SPA errors show up in the browser's Console. SSR errors show up in the server's log."
      ],
      deep: [
        "An SPA loads one HTML document, then uses JavaScript, such as `fetch`, to get data and redraw the page, without loading new pages from the server. [[w_spa]]",
        "Moving between screens changes the address in the browser only. The server never hears about `/dashboard` until the user refreshes or opens that link directly, which is why the host needs a rewrite to `index.html`. [[h_redir]]",
        "With SSR, the server runs the page's code for each request and sends finished HTML, so the text is there before any script runs. [[w_ssr]]",
        "Then comes hydration: JavaScript in the browser takes over the server's HTML, and buttons work only after that. [[react_hyd]]",
        "So errors live in two places: SPA errors in the browser's Console, SSR errors in the server's log."
      ],
      q: "The home page loads, but refreshing any other page gives a 404. What's wrong?",
      a: "That's the classic single-page app problem. When you click around, JavaScript changes the screen and the address without asking the server. When you refresh, the browser asks the server for that exact address, and there's no file with that name. The fix is a rewrite rule: for any address that isn't a real file, return `index.html` with a 200. The app then starts and shows the right screen. On Amplify that's a rewrite setting. On CloudFront with S3, it's a custom error response that turns the 403 or 404 into `index.html`. There's one trap. If the rule catches script files too, a missing script comes back as HTML, and you get a strange syntax error. A framework like Next.js can render pages on the server, so real page addresses exist there. That's why I'd first ask which kind of app it is.",
      basis: "know",
      short: "That's the classic single-page app problem. When you click around, JavaScript changes the screen and the address without asking the server. On refresh, the browser asks the server for that exact address, and no such file exists. The fix is a rewrite: any address that isn't a real file returns `index.html` with a 200. On Amplify that's a rewrite rule, and on CloudFront with S3, a custom error response. It must not catch script files.",
      points: [
        "Explains that SPA routes exist only inside the JavaScript.",
        "A refresh asks the server for a file that doesn't exist.",
        "Fix: rewrite unknown addresses to `index.html` with a 200.",
        "Names the setting on Amplify and on CloudFront with S3.",
        "Warns that rewriting script files gives a strange syntax error."
      ],
      next: [
        { q: "Is a blank page always a JavaScript problem?",
          a: "Most often. Look for a red line in the Console, or a script that returned 404 or HTML." },
        { q: "What's hydration?",
          a: "The server sends ready HTML, and JavaScript then takes it over in the browser. Until that's done, buttons do nothing. If the two don't match, a click can even reach the wrong button. [[react_hyd]]" }
      ] },
    { id: "web-devtools", group: "web", imp: "more", title: "Browser developer tools",
      terms: ["devtools", "har", "private-window", "cookie", "bearer-token"],
      what: "These tools are built into every desktop browser and show each request, its headers, its timing and any script error. For a web problem, they're the fastest way to see which side failed. [[w_devtools g_net]]",
      why: "Customers often describe a web problem in a few words, and in a support case you can't see their screen. A HAR file and the browser's tools turn \"it's broken\" into the first request that failed.",
      table: { head: ["Panel", "Use it for"],
        rows: [
          ["Console", "Script errors and CORS messages"],
          ["Network", "Status, method, headers, body and timing of each call"],
          ["Application", "Cookies and saved data"],
          ["Network, Timing tab", "Is it the network, the server or the download?"]
        ] },
      more: [
        "A HAR file is of little use when the TLS handshake fails, because there is no reply to record. Ask for the browser's error code and a screenshot of the certificate. In a HAR file, `serverIPAddress` shows which server answered, and a time of -1 means that the step did not apply, for example because the connection was reused. [[webperfwg-overview]]",
        "Tokens in addresses, bodies and other headers such as `X-Api-Key` stay in the sanitized file. In 2023, an attacker got files of 134 customers from Okta's support system, and used session tokens from HAR files to take over the sessions of 5 of them. So delete the file when the case closes. If a customer already sent one with tokens, ask them to end those sessions and change the keys. [[sec-unauthorized-access-oktas-support-case-manag developer-new-in-devtools-130]]"
      ],
      breaks: [
        "The list clears when the page redirects. Tick **Preserve log**. [[g_net]]",
        "Your own cache hides the problem. Tick **Disable cache**. [[g_net]]",
        "You're on fast office internet. Use the throttling menu to act like a slow phone. [[g_net]]"
      ],
      checks: [
        "Ask the customer for a **HAR file**, a saved copy of the Network list. Chrome's normal export leaves out cookies and the `Authorization` header. A token can still sit in an address or a reply, so handle the file as private. [[g_net]]",
        "For a phone: turn on USB debugging on the Android device, connect it by USB and open `chrome://inspect#devices` on the computer. [[g_remote]]",
        "In Safari, turn the tools on first, under Settings, Advanced. [[w_devtools]]"
      ],
      q: "A customer says \"the page is broken\" and nothing else. What do you ask for?",
      a: "I'd ask for things they can give me in two minutes. First, the exact address, the time it happened and what they expected to see. Second, does it happen in a private window, or in another browser? That tells me if it's their saved data or the site. Then I'd ask for a HAR file. It's a recording of every request the page made. I'd send the steps: open the developer tools, choose Network, tick Preserve log, repeat the problem, and export. I'd tell them to use the sanitized export, which leaves out cookies and the `Authorization` header. A token can still sit in an address, so I'd treat the file as private. With that, I can see the first request that failed and what it said.",
      basis: "know",
      short: "I'd ask for things they can give me in two minutes: the exact address, the time, and what they expected. Then, does it happen in a private window or another browser? That splits their saved data from the site. Then a HAR file, a recording of every request the page made, with Preserve log ticked and the sanitized export. A token can still sit in an address, so I'd treat the file as private.",
      points: [
        "Asks for the address, the time and the expected result.",
        "Asks whether a private window or another browser behaves the same.",
        "Requests a HAR file with Preserve log ticked.",
        "Asks for the sanitized export, and treats the file as private.",
        "Uses it to find the first request that failed."
      ],
      next: [
        { q: "What's a HAR file, and what's the risk?",
          a: "A recording of everything the Network panel saw. It can hold cookies and tokens, so ask the customer to remove them before they send it." },
        { q: "A request shows as \"(failed)\" without a status. What does that mean?",
          a: "No answer arrived. It was blocked by the browser or an extension, or the connection broke." },
        { q: "A customer says that the dashboard takes 12 seconds. You have the HAR file. What do you read?", a: "I sort the requests by time. One request took 11.5 seconds, and the others less than 0.1. Its `wait` time is 11.4 seconds and its `blocked` time near zero, so the server is slow, not the network and not the browser's queue. A high `blocked` time would point to the limit of six connections for each origin with HTTP/1.1, and a high `receive` time to a big download. I copy the request as cURL, time it from my machine, and send the request ID, the time in UTC and the command to engineering. [[webperfwg-overview]]" }
      ] },
    { id: "no-tool", group: "web", imp: "more", title: "They take your tool away: what you use instead",
      terms: ["request-id", "access-log", "throttling", "lambda-execution-role", "region", "lambda-alias"],
      what: "You name a check, and the interviewer says that it isn't possible here. A candidate for a support job at another company describes this, and it's good practice for every task.",
      why: "A candidate for a support job at another company describes interviewers taking a check away. In real cases you often can't see the customer's screen or logs either, so the skill is the same.",
      table: { head: ["They say", "Then use", "What it still tells you"],
        rows: [
          [
            "You may not open the logs",
            "A test call with `aws lambda invoke --log-type Tail`, which sends up to 4 KB of its log back, in base64 [[l_logs]]",
            "The error of this one test call"
          ],
          [
            "Nobody can make it happen again",
            "The time and the request ID of one past failure, and the access log of that minute [[a_restvars]]",
            "Which layer answered, and what it said"
          ],
          [
            "The function writes no logs",
            "Its metrics: Invocations, Errors, Throttles and Duration [[l_metrics]]",
            "If it ran, failed, was refused or was slow"
          ],
          [
            "It happens on a phone, without browser tools",
            "The same address in the phone's browser, then the API's access log",
            "If the call arrived at all"
          ],
          [
            "There's no curl on that machine",
            "`python3 -c \"import urllib.request as u; print(u.urlopen('https://HOST/', timeout=5).status)\"`, or a CloudShell in the same private subnet, with the same security group [[py_urllib cs_vpc cs_vpcuse]]",
            "If that place can reach the service"
          ],
          [
            "You can't roll back",
            "Switch off only the new part, or send one test call to the old version [[l_alias]]",
            "If the release is the cause"
          ],
          [
            "You can't touch production",
            "The same request against a test copy, then a comparison of the settings",
            "What's different between the two"
          ]
        ] },
      breaks: [
        "**You insist** on the check that they took away. The case stops there.",
        "**You guess,** because the proof is gone.",
        "**You miss the clue.** A missing log means something by itself: the function never ran, its role can't write logs, or you're looking in the wrong Region or log group. [[l_exec]]",
        "**You don't say what you lose.** A metric shows that something failed, but not why."
      ],
      checks: [
        "Practice it: take any scenario here, cross out the first check, and solve it without that one.",
        "Answer in three steps: \"Fine, then I'd use this. It tells me that. What I lose is the exact error.\"",
        "Know one way in for each layer: browser, network, API, function and database."
      ],
      q: "A customer's function should have run, but there's nothing in CloudWatch Logs. What now?",
      a: "I'd start with the missing logs, because they're a clue. Either the function never ran, or its role may not write logs, or I'm looking in the wrong place: another Region, another log group, or a few minutes too early. The metrics work without logs. So I'd look at invocations, errors, throttles and duration for that minute. No invocations and no throttles means that the problem sits in front of the function, for example a missing permission. Throttles mean that there was no free capacity. A duration that ends exactly at the time limit usually means that it waited for something, or had too much to do. Then I'd ask their team to send one test event, and I'd compare it with a call that works. I'd get the logging fixed on the way, so that the next failure isn't silent. In a support case you often can't see the customer's screen at all. So I'd ask for one small test at a time, and compare the answers.",
      basis: "know",
      short: "I'd start with the missing logs, because they're a clue: the function never ran, its role can't write logs, or I'm in the wrong Region or log group. Metrics work without logs. No invocations and no throttles means the problem is in front of the function. Throttles mean no free capacity. A duration that ends at the time limit means it waited or had too much to do. Then I'd ask for one test event.",
      points: [
        "Treats the missing logs as a clue, not a dead end.",
        "Lists the causes: never ran, no log permission, wrong place.",
        "Switches to metrics: invocations, errors, throttles, duration.",
        "Asks for one test event and compares it with a working call.",
        "Says what the other check can't tell, such as the exact error."
      ],
      next: [
        { q: "And if the metrics are gone too?",
          a: "Then I'd use what the caller has: the time, the status code and the request ID in the reply. And I'd run one test call next to a call that works." },
        { q: "All your checks were fine. What next?",
          a: "I'd say so, and go back to the last thing I've proved. Then I'd test what I took for granted: the right account, the right Region, the right address, the right version." },
        { q: "How sure are you?",
          a: "I'd say how sure, and why: \"It's likely the network, because the same call works from another subnet. One test will prove it.\"" }
      ] },
    { id: "web-mobile", group: "web", imp: "more", title: "How a mobile app is different",
      terms: ["ipv6", "ip-address", "dns", "ip-allowlist", "certificate-chain"],
      what: "A mobile app calls the same APIs as the website, but on networks, devices and app versions that you don't control. A broken release can't be pulled back at once, because people update when they like.",
      why: "The posting for the sister Developer and Mobile Services job names mobile among its preferred skills. [[z_dms]] Mobile cases differ because the network, the device and the app version are outside your control.",
      breaks: [
        "**Cellular networks.** Many carriers give phones only IPv6, the newer kind of address, and translate the rest. An app with a fixed IPv4 address in its code can fail there. Use names, never addresses. [[g_ipv6]]",
        "**Plain HTTP.** Apps built for Android 9 or later refuse it by default. [[g_android]]",
        "**Certificates.** Android normally trusts only the top (root) certificates. If your server leaves out the middle one, the app refuses to connect. [[g_ssl]] The same site may still open on a laptop.",
        "**No CORS.** Native apps don't enforce it. If the app works and the website fails, suspect CORS. [[w_cors]]",
        "**Old versions.** They keep calling your old API paths for months. Don't remove a path until its traffic stops.",
        "**Weak signal.** Calls drop halfway, the app tries again, and you get duplicates."
      ],
      checks: [
        "Ask for four facts: device, system version, app version, and Wi-Fi or cellular.",
        "Open the same API address in the phone's browser on cellular. That separates the app from the network.",
        "Use AWS Device Farm to try real phones and change the network conditions. [[v_farm v_remote]]"
      ],
      deep: [
        "The app sends the request itself, through the phone's network, with no browser in between. So browser rules such as CORS don't apply. [[w_cors]]",
        "The phone usually gets its DNS answers from the Wi-Fi or cellular network it's on. Many cellular networks give phones only IPv6, the newer kind of address, and translate the rest, so an IPv4 address written into the app can fail. [[g_ipv6]]",
        "For TLS, Android checks the server's certificate chain against the root certificates it trusts, so a server that leaves out the middle certificate fails. Apps built for Android 9 or later also refuse plain HTTP by default. [[g_ssl g_android]]",
        "The app on the phone stays as it is until the user updates it. So several versions call the API at once, and old ones keep using old paths for months."
      ],
      q: "An app works on Wi-Fi but not on cellular. How do you find out why?",
      a: "The app and the server are the same in both cases, so the network path is what differs. First I'd open the API's address in the phone's browser on cellular. If that fails too, it's the network or DNS, and the app is fine. If it works, the app does something the browser doesn't. Then I'd check three things. Is the API reachable only from the office network or through a VPN? Does the call time out because the signal is slow? And does the app use a fixed IP address? Many cellular networks are IPv6 only, so that can break.",
      basis: "know",
      short: "The app and the server are the same on both, so the network path is what differs. First I'd open the API address in the phone's browser on cellular. If that fails too, it's the network or DNS. If it works, the app does something the browser doesn't. Then I'd check for an API open only to an office network, timeouts on a slow signal, and a fixed IPv4 address in the app.",
      points: [
        "Says only the network path differs between Wi-Fi and cellular.",
        "Tests the same address in the phone's browser on cellular.",
        "Checks for an API open only to the office or a VPN.",
        "Considers timeouts on a slow signal.",
        "Knows IPv6-only cellular networks break fixed IPv4 addresses."
      ],
      next: [
        { q: "How do you see what a phone really sends?",
          a: "Let the phone use a proxy on a computer, or use the app's own logs. Many apps refuse the proxy's certificate, so a test build may be needed. [[g_android]]" },
        { q: "How do you fix a bug in an app version that people don't update?",
          a: "On the server: keep the old behavior for the old version, or tell it to update. You can't take the app back." }
      ] },
    { id: "web-perf", group: "web", imp: "less", title: "Slow pages: where the time goes",
      what: "A page is slow because of the network, the server, the size of the download or the work the browser does. The Timing tab in the Network panel splits those apart. [[g_net]]",
      why: "\"Slow for some users\" is a common case. The answer depends on splitting the time and finding what the slow users share, and averages hide the problem, so percentiles come up too.",
      table: { head: ["Longest part", "It means", "Next step"],
        rows: [
          ["Queueing or Stalled", "The browser is waiting its turn", "Too many requests at once"],
          ["DNS lookup or Initial connection", "The network path is slow", "Distance, VPN or DNS. A CDN helps"],
          ["Waiting for server response", "The backend is slow, or far away: one round trip is part of this time", "X-Ray and the database's slow queries"],
          ["Content download", "The file is large or the link is slow", "Compress it, shrink images, cache it"]
        ] },
      breaks: [
        "**An average hides it.** 95 users are fast and 5 wait 10 seconds. Look at p95 or p99, the time that 95 or 99 of 100 calls beat. [[o_stats]]",
        "**Slow for some users only.** They share something: a country, a browser, an old phone, or an account with far more data."
      ],
      checks: [
        "CloudWatch RUM (real user monitoring) shows page load times by country, browser and device. [[o_rum]]",
        "API Gateway: if IntegrationLatency is close to Latency, the backend is the slow part. [[a_metrics]]"
      ],
      q: "The app is slow, but only for some users. How do you approach it?",
      a: "\"Some users\" is the clue, so I'd find out what they share. I'd ask for three slow users and three fast ones, then compare country, device, network and how much data each account holds. Then I'd split the time. If the wait is before the server answers, it's the backend, and I'd look at X-Ray and the database. If it's the download, it's file size or distance. I'd also use p95 and not the average, because the average hides a small slow group. Account size is a common one. A page that's fine with 10 records can crawl with 10,000.",
      basis: "know",
      short: "\"Some users\" is the clue, so I'd find what they share. I'd compare three slow users with three fast ones: country, device, network and how much data each account holds. Then I'd split the time. A wait before the server answers is the backend, so X-Ray and the database. A long download is file size or distance. I'd use p95, the time 95 of 100 calls beat, because an average hides a small slow group.",
      points: [
        "Compares slow and fast users to find what they share.",
        "Splits the time: waiting for the server, or downloading.",
        "Points backend waits to X-Ray and the database.",
        "Uses p95 or p99, not the average.",
        "Thinks of account size: fine with 10 records, slow with 10,000."
      ],
      next: [
        { q: "What does p99 tell you that the average doesn't?",
          a: "The time that 99 of 100 calls beat, so it shows the slow few. An average can look fine while some users wait 10 seconds. [[o_stats]]" },
        { q: "In API Gateway, how do you tell a slow backend from a slow gateway?",
          a: "Compare IntegrationLatency with Latency. If they are close, the backend takes the time. A big gap points to API Gateway itself, such as the authorizer. [[a_metrics]]" },
        { q: "Would a CDN fix it?",
          a: "Yes, if the network part is long: the DNS lookup, the connection or the download. It also helps with a slow server when many users can share a cached reply. If each reply is personal, the fix is in the backend." }
      ] },
    { id: "web-attacks", group: "web", imp: "more", title: "Attacks on a web app, and what stops each one",
      terms: ["ddos", "web-waf", "rate-based-rule", "aws-shield", "xss", "idor"],
      what: "Some attacks trick the app, so that it runs a stranger's text as code or hands out data without asking whose it is, and these are fixed in the code. Others flood it with requests until real users can't get in, and these are stopped in front of the app. [[mdn_attacks sh_over]]",
      why: "The posting for the sister Developer and Mobile Services job lists protecting applications against attacks among its preferred skills. [[z_dms]] Customers call during a flood or after a leaked key, and the first job is to tell an attack from a busy day.",
      table: { head: ["Attack", "What happens", "What stops it"],
        rows: [
          [
            "SQL injection",
            "Text from a form becomes part of a database command",
            "Send the values apart from the command, as parameters [[pg_params]]"
          ],
          [
            "Cross-site scripting (XSS)",
            "Text from one user runs as code in another user's page",
            "Show it as text, not as HTML. React does this, unless the code uses `dangerouslySetInnerHTML` [[mdn_xss react_jsx]]"
          ],
          [
            "Cross-site request forgery (CSRF)",
            "Another site makes your browser send a request with your cookie",
            "A secret value in the page that the server checks. `SameSite` cookies help [[mdn_csrf]]"
          ],
          [
            "Insecure direct object reference (IDOR)",
            "A user changes the ID in the address and sees someone else's order",
            "The server checks for every request that this record is theirs [[mdn_idor]]"
          ],
          [
            "Flood of traffic (DDoS)",
            "Many computers send requests at once",
            "CloudFront and AWS Shield in front, and a rate limit in AWS WAF [[sh_std w_ratehl waf_ddos]]"
          ],
          [
            "Leaked access key",
            "A stranger finds a key in public code and uses your account",
            "Roles in place of keys. If it happens, switch the key off first [[iam_keyupd]]"
          ]
        ] },
      more: [
        "How to tell a busy day from an attack. Paths: many pages in a natural order, or one path again and again. Addresses: many in the usual countries, or a few with very many requests. User agents: a mix of browsers, or one value. Pictures and scripts: loaded, or not. Status codes: mostly 200, or many 401, 403 and 404. Orders: they rise too, or they do not.",
        "Ask the customer two things: is there a sale or a newsletter today, and was a new version of the app released? An app that repeats failed requests without a pause looks like an attack: the same few clients send the same failed request at even distances, right after a release. Until you know, say what you see and do not call it an attack.",
        "Three attacks that look alike. Brute force: many passwords for one account. Password spraying: one weak password for many accounts. Credential stuffing: pairs that leaked elsewhere.",
        "One more attack: server-side request forgery (SSRF). The server fetches an address that the attacker picked. On an EC2 instance, `169.254.169.254` gives out the keys of the instance's role. IMDSv2 first asks for a token with a PUT request, which most tricked apps cannot send, so require version 2. In the app, allow only known destinations. [[aws-configuring-instance-metadata-service developer-ssrf]]",
        "On OWASP's list of 2025, broken access control is number one: a user changes the number in the address and sees somebody else's order. A firewall such as AWS WAF cannot stop this, because it does not know who may see which order. [[top10-2025 cheatsheetseries-insecure-direct-object-referenc]]",
        "After a leaked key: switch it off before you delete it, because switching off can be undone. Downloads from S3 are data events, and CloudTrail records them only if somebody switched that on before. So a clean history does not prove that nobody read your files. Look for new users, keys and servers in all Regions, and at the bill. Never ask a customer for a secret key. [[aws-view-cloudtrail-events aws-logging-data-events-with-cloudtrail]]",
        "Shield Advanced costs extra, and help from AWS's own response team also needs Business or Enterprise Support (December 2026). [[aws-ddos-srt-support aws-ddos-responding]]",
        "Against SQL injection, also give the app's database user only the rights that it needs. Then a mistake does less damage."
      ],
      breaks: [
        "**\"I can see another customer's orders.\"** Treat it as urgent. The owner check is missing, or a cache mixes people up.",
        "**\"Traffic is ten times normal, and the site is slow.\"** It's a flood, or a sale that went well. Look before you block.",
        "**\"AWS wrote to us about a key.\"** When a key shows up in public, AWS can limit it with a quarantine policy. Follow the steps in the message, and don't remove the policy. [[iam_quar]]",
        "**\"Our form stopped working.\"** The firewall took normal text for an attack. See AWS WAF.",
        "**\"Lock the account after three failed sign-ins.\"** Then an attacker can lock out real users on purpose. Slow the tries down, or ask for a second step.",
        "**\"I would block the address.\"** With thousands of addresses that does not help, and one address can stand for a whole office.",
        "**\"Just add servers.\"** That helps for a while, and it costs money. Set an upper limit, and an alarm on the bill."
      ],
      checks: [
        "The access log of CloudFront or the load balancer: which paths, which addresses, which answers?",
        "For a leaked key, search CloudTrail's event history for the key's ID, one Region at a time. It goes back 90 days, but it doesn't show who read single files in S3. [[o_trail]]",
        "The owner check: in a test account, sign in as user A and ask for user B's record. You should get 403 or 404.",
        "A new firewall rule: count first, read the log, then block. [[w_testing]]"
      ],
      q: "A customer calls: \"We're under attack. Traffic is ten times normal, and the shop is slow.\" What do you do?",
      a: "First I'd check that it is an attack. A sale can look the same. So I'd open the access log. Which paths, which addresses, and do these visitors act like people? Thousands of calls to one search page, and none for a picture, isn't a person. Then I'd protect the real users. I'd let CloudFront cache what it can, and add a rate rule in AWS WAF, so an address that sends too much gets blocked. Normally I'd run a new rule in count mode first. In an emergency I'd start with a high limit on that one path, and watch if real customers get caught. I'd check the back door too. If the load balancer answers the whole internet, an attacker can walk around CloudFront. So only CloudFront should reach it. AWS Shield Standard already stops the common floods at the network level, for every customer. A flood of normal-looking requests is different. There, we have to turn on the protection ourselves: a rate rule, or AWS's own rule group against floods. When it's over, I'd ask two questions with the customer. Which alarm should have told us before the users did? And could the rate rule have been there from the start?",
      basis: "know",
      short: "First I'd check it's an attack, because a sale looks the same. The access log shows which paths and addresses, and whether visitors act like people. Then I'd protect real users: let CloudFront cache what it can, and add a rate rule in AWS WAF, in count mode first if there's time. Only CloudFront should reach the load balancer. Shield Standard stops common network floods, but floods of normal-looking requests need rules we add.",
      points: [
        "Confirms it's an attack before blocking anything.",
        "Reads the access log: paths, addresses, human-like behavior.",
        "Uses CloudFront caching and an AWS WAF rate rule.",
        "Closes the back door so only CloudFront reaches the load balancer.",
        "Knows Shield Standard covers network floods, not floods of normal requests."
      ],
      next: [
        { q: "Why isn't a firewall enough against SQL injection?",
          a: "It looks for known patterns, and a new spelling can get past it. The real fix is in the code. The firewall buys time." },
        { q: "A developer pushed an access key to a public repository. What's the first step?",
          a: "Switch the key off. Short-lived credentials that were made with it still work until they run out, so block those too. Then give the app a role, and read in CloudTrail what the key did. Deleting the commit is not the fix. Once the key is dead, the history can stay. [[bl_leak iam_keyupd gh_secret]]" },
        { q: "Would random IDs stop people from seeing other orders?",
          a: "They make guessing harder, but they don't replace the check on the server. Someone may still get the link. [[mdn_idor]]" },
        { q: "How does a rate rule count?",
          a: "It looks back over a window: five minutes by default, one minute at the shortest. It isn't exact, so leave some room. [[w_ratehl]]" },
        { q: "We have CloudFront, and the servers still fall over. Why?", a: "Three guesses. The attacker calls the load balancer's own address and goes around CloudFront: let the load balancer accept only CloudFront's addresses, and only requests with a secret header that CloudFront adds. Or the attacker sends random query strings, and they are part of the cache key, so every request looks new. This is called cache busting: keep only the ones that the page needs. Or the page cannot be cached at all. [[cf_restrict aws-application-layer-attacks aws-understanding-the-cache-key]]" },
        { q: "Thousands of failed sign-ins arrive from thousands of addresses. What is going on?", a: "It looks like credential stuffing: somebody tries names and passwords that leaked from another website. A limit for each address helps little, because each one is used only a few times. The best protection is a second factor. I also look at the successful sign-ins in the same hours, because some pairs will have worked, and those users need a new password. Also refuse passwords that are known to have leaked, and ask for a CAPTCHA when sign-ins look automated." },
        { q: "An account may be taken over. What are the first steps?", a: "Ask what was seen, which accounts, and since when. Then the customer's admin disables the account and ends its sessions; an access token that is already out can still work for about an hour. Reset the password, remove second factors that the attacker added, and replace app passwords. Read the sign-in and audit logs. Look for what the attacker left: mail forwarding rules, apps with access, new admin roles, API tokens. Write down what you find before anybody removes it. If it was a breach is for the security team to say, not for support." },
        { q: "Who is responsible for security, AWS or the customer?", a: "AWS protects the cloud itself: the buildings, the hardware and the layer below the virtual machines. The customer protects what they put into it: keys, rights, the operating system on EC2, security groups and their own code. [[aws-shared-responsibility-model]]" }
      ] },
    { id: "web-200", group: "web", imp: "more", title: "The API says success, but nothing happened",
      terms: ["http-status-code", "sqs-queue", "dlq", "partial-success", "async-invoke"],
      what: "A 202 means only that the request was accepted, and a 200 means only that one server says it worked. The real work may still be waiting, may have failed later, or may have failed inside a reply that says 200. [[mdn_202]]",
      why: "\"The API says success, but the order is missing\" shows up wherever work is handed on: to a queue, to a Lambda call that doesn't wait, or to a batch write. A status check can't see it, so the case tests whether you follow one item end to end.",
      table: { head: ["What you called", "What you see", "Where the truth is"],
        rows: [
          ["A job in the background", "202, then silence", "The queue, its dead-letter queue and the worker's log [[q_dlq]]"],
          ["Lambda, without waiting", "Accepted at once", "`AsyncEventsDropped`, and the failure destination [[l_async l_dlq]]"],
          ["A REST API without proxy integration", "200 with an error in the body", "The function's log [[a_proxyerr]]"],
          ["A batch write to DynamoDB", "200 with `UnprocessedItems`", "The items listed in the reply [[d_batch]]"],
          ["A push message", "SNS accepted it", "Delivery status logs. They end at Apple or Google, not at the phone [[n_status]]"]
        ] },
      more: [
        "DynamoDB: `ConsistentRead=true` always gives the newest data of the table itself, but it does not work on a global secondary index. S3 shows a new object at once."
      ],
      breaks: [
        "The code catches an error, writes no log line and still returns 200.",
        "In the browser, `fetch` doesn't fail on a 404 or a 500. The page must check `response.ok` itself. [[mdn_fetch]]",
        "The record exists, but in another Region, account or table than the one you're looking at.",
        "The page shows an old copy. The write worked, and the cache is behind."
      ],
      checks: [
        "Take one lost item and follow its ID: request, queue message, worker, record. The first place without it is your lead.",
        "Look in the dead-letter queue early, if there is one. Without one, failed work is thrown away in the end. [[l_async]]",
        "Read the body of the reply, not only the status.",
        "Count. How many were accepted in that hour, and how many finished?"
      ],
      q: "An API returns 200, but some orders never show up. How do you investigate?",
      a: "I'd first ask what that 200 really promises. Often it only means \"I got your request\". The work happens later, somewhere else. So I'd take one missing order and follow its ID. Did the API save it? Did a message reach a queue? Did a worker pick it up? If they have a dead-letter queue, I'd look there early, because that's where failed work ends up. I'd also read the body of the reply, because some APIs put an error inside a 200. Then I'd count. How many orders were accepted in that hour, and how many finished? That tells me if we lost one or a thousand. A status check can't show this kind of failure. You have to count what goes in and what comes out. For the customer, I'd suggest an alarm on the gap between accepted and finished.",
      basis: "know",
      short: "I'd first ask what that 200 promises. Often it only means \"I got your request\", and the work happens later. So I'd follow one missing order by its ID: did the API save it, did a message reach a queue, did a worker pick it up? I'd look early in the dead-letter queue, where failed messages end up, and read the reply body for an error inside the 200. Then I'd count accepted against finished.",
      points: [
        "Says a 200 or 202 may mean only \"received\".",
        "Follows one missing item by its ID through each step.",
        "Checks the dead-letter queue early.",
        "Reads the reply body, not only the status.",
        "Counts accepted against finished, and suggests an alarm on the gap."
      ],
      next: [
        { q: "How would you stop it from being lost again?",
          a: "Save the order first, then send the message. Give the queue a dead-letter queue, set an alarm on it, and make the worker safe to run twice." },
        { q: "What should the API return for slow work?", a: "202 with an ID, and an address where the app can ask for the result. [[mdn_202]]" },
        { q: "How do you replay the lost ones safely?",
          a: "Find out which ones already finished. Then resend the rest, with a unique key on each order so that a second copy changes nothing. [[b_idem]]" },
        { q: "Your own test works, but after a 200 the customer's record isn't there. What do you compare?", a: "The place first: account, Region, stage and table. I compare full ARNs, not names, and run `aws sts get-caller-identity` in both places. It needs no permissions. Then the time: a DynamoDB read can miss a new item for a moment. Then the body: without proxy integration, a function error comes back as 200, with `errorMessage` in it. [[a_proxyerr]]" }
      ] },
    { id: "api-slow", group: "web", imp: "more", title: "A slow API: find where the time goes",
      terms: ["curl", "aws-x-ray", "explain", "db-index", "n-plus-1-query", "p99"],
      what: "A slow call spends its time somewhere: in the browser, on the network, waiting for its turn, in your code or in the database. Split the total into those parts first, because each part has a different fix.",
      why: "\"It used to be fast\" is a common API case, and the cause can sit in any of several layers. Splitting the time first keeps you from guessing.",
      table: { head: ["Part", "How to see it", "Usual fix"],
        rows: [
          ["Many calls, one after another", "Network panel: a staircase", "Fewer calls, or calls at the same time"],
          ["Name, connection and TLS", "`curl -w` times", "Keep connections open, or use a CDN near the users"],
          ["API Gateway itself", "`Latency` minus `IntegrationLatency` [[a_metrics]]", "Look at the authorizer"],
          ["Cold start", "`Init Duration` in the log [[l_logs]]", "Less code at start, or provisioned concurrency"],
          ["Waiting for a connection", "Connections near the database's limit", "A pool, or RDS Proxy [[r_proxy]]"],
          [
            "A slow query",
            "`EXPLAIN ANALYZE` in Postgres. It really runs the query, so take care with a write [[pg_index]]",
            "An index, or fewer rows"
          ],
          ["One query for every row", "A trace with many tiny calls", "One query for all of them"],
          ["A big reply", "The size column in the Network panel", "Pages of 50, compression"]
        ] },
      more: [
        "For one single call, the access log can hold `$context.responseLatency`, the whole time, and `$context.integrationLatency`, the backend's part. If they are close, the backend is slow. [[a_restvars]]"
      ],
      breaks: [
        "The average looks fine while 2 users in 100 wait 8 seconds. Look at p99, because p95 misses them too. [[o_stats]]",
        "Slow only at peak time means waiting in line. Slow all day means that the work itself is slow.",
        "Slow for one customer often means more data. The query that is fine for 100 rows is slow for a million.",
        "It gets slower for days, until a restart helps. That points to a memory leak or to connections that are never given back."
      ],
      checks: [
        "One call, with a time stamp for each step. Each number counts from the start, so subtract to get one part: `curl -s -o /dev/null -w \"dns %{time_namelookup} tls %{time_appconnect} first byte %{time_starttransfer} total %{time_total}\" URL` [[curl_man]]",
        "Ask when it started, and what changed that day: a release, more data, more users.",
        "One X-Ray trace of a slow call next to one of a fast call. Which bar grew? [[x_concepts]]",
        "The slowest calls of a function, in CloudWatch Logs Insights: `filter @type = \"REPORT\" | fields @requestId, @billedDuration | sort by @billedDuration desc | limit 100`. Then take one request ID and read only its own lines. [[l_logs]]"
      ],
      q: "An API that used to answer in 200 milliseconds now takes 5 seconds. Where do you look?",
      a: "I'd ask two things first. Is it slow for everyone, and since when? A sudden change points to a release. A slow climb points to more data. Then I'd split the time. Curl tells me how long the connection takes and when the first byte arrives. If the first byte is late, the server is thinking. A trace, or the log times, shows which step grew. Very often it's the database. I'd run EXPLAIN ANALYZE on the slow query. If it reads the whole table to find ten rows, an index is the likely fix. I'd also check if the code runs one query for every row. And if the work is slow by nature, I'd change its shape: split it into parts, or do it in the background. After the fix I'd compare the same numbers, p95 before and after, not my feeling.",
      basis: "know",
      short: "I'd ask whether it's slow for everyone, and since when. A sudden change points to a release, a slow climb to more data. Then I'd split the time: curl shows the connection and the first byte, and a trace shows which step grew. Often it's the database, so I'd run EXPLAIN ANALYZE and look for a full table read or one query per row. Then I compare p95 before and after.",
      points: [
        "Asks who is affected and when it started.",
        "Splits the time with curl and a trace.",
        "Checks the database: EXPLAIN ANALYZE, a missing index, one query per row.",
        "Considers changing slow work's shape, such as moving it to the background.",
        "Proves the fix with p95 before and after."
      ],
      next: [
        { q: "The query is fast by itself, but slow inside the app. Why?",
          a: "It may wait for a free connection, or run hundreds of times. A trace shows both." },
        { q: "You add an index. What can go wrong?",
          a: "Reads get faster, but every write now updates the index too. It also takes space, and in Postgres, building it blocks writes to the table, unless you use `CREATE INDEX CONCURRENTLY`. [[pg_cic]]" },
        { q: "What is a safe quick fix while you look for the cause?",
          a: "Give users a smaller page of results, cache the common answer for a short time, or roll back the release that started it." }
      ] },
    { id: "alb", group: "web", imp: "more", title: "Load balancer errors: 502, 503 and 504",
      terms: ["load-balancer", "target-group", "http-502", "alb-idle-timeout", "http-keep-alive", "deregistration-delay"],
      what: "A load balancer takes each request and passes it to one healthy server, called a target. When it answers with an error of its own, the code tells you what went wrong between the load balancer and the target. [[elb_trouble]] Sources for the table: [[elb_trouble]]",
      why: "Reports from related interviews name thin basics on load balancers as a reason for rejection, and Amazon's topic list for software developers names load balancing. [[amz_topics]] In cases, a 502, 503 or 504 from a load balancer each points to a different gap between it and its targets.",
      table: { head: ["Code", "What happened", "Check first"],
        rows: [
          ["502", "The target refused, hung up or sent a broken reply", "Is the app running, and on that port?"],
          ["503", "No target is registered, or none is in use", "The target group"],
          ["504", "The target didn't connect in 10 seconds, or didn't answer in time", "Security group, then the slow step"]
        ] },
      breaks: [
        "**A few 502s all day, no pattern.** The app closes idle connections sooner than the load balancer does. Make the app's keep-alive time longer than the load balancer's idle timeout. [[elb_trouble]]",
        "**502s during each release.** Servers are taken away while they still work on requests. Raise the deregistration delay. [[elb_trouble]]",
        "**All targets unhealthy, but the site works by hand.** The health check asks for another path, or gets a redirect. It wants a 200 unless you change that. When no target is healthy, the load balancer sends requests to all of them anyway. [[v_health]]",
        "**Two targets, half of the requests fail.** One server is bad, and it takes every second request."
      ],
      checks: [
        "Who made the error? `HTTPCode_ELB_5XX_Count` is the load balancer. `HTTPCode_Target_5XX_Count` is your app. [[elb_metrics]]",
        "`aws elbv2 describe-target-health --target-group-arn ARN` gives a reason for each unhealthy target.",
        "From another server in the same network, call one target directly: `curl -i http://TARGET_IP:PORT/health`."
      ],
      q: "Users get a 502 about once in every 200 requests. The app's own log shows no error. What could it be?",
      a: "No error in the app's log is a clue. It tells me that the request may never have reached the app, or that the connection broke around it. First I'd find out who made the 502. The load balancer has one metric for its own errors and one for errors from the target. If it's the load balancer's own, I'd think about connections. A classic cause is timing: the app closes an idle connection at the same moment that the load balancer sends a new request on it. That gives a rare, random 502, with nothing in the app's log. The fix is to make the app keep idle connections open longer than the load balancer does. If the 502s come in groups, I'd compare them with releases, because servers that are removed too fast cause them too.",
      basis: "know",
      short: "An empty app log says the request may never have reached the app. First I'd check who made the 502. The load balancer has one metric for its own errors and one for the target's. If it's its own, I'd think of timing: the app closes an idle connection just as the load balancer sends a new request on it. The fix: the app keeps idle connections open longer than the load balancer does.",
      points: [
        "Reads the empty app log as a clue.",
        "Splits `HTTPCode_ELB_5XX_Count` from `HTTPCode_Target_5XX_Count`.",
        "Names the race between the app's keep-alive and the idle timeout.",
        "Fix: app keep-alive longer than the load balancer's idle timeout.",
        "Checks whether the 502s cluster around releases."
      ],
      next: [
        { q: "What's the difference between a health check and a real request?",
          a: "The health check asks for one path from inside. It can pass while a page that needs the database fails. A good check tests what the app needs, but not so much that one slow part takes out every server." },
        { q: "Why can one bad server hurt more than none?",
          a: "A server that fails fast looks free, so it can get even more requests. Take it out of the group first, then study it." },
        { q: "When do you pick a network load balancer?",
          a: "For traffic that isn't HTTP, for a fixed address, or for very high speed. It passes connections along and doesn't read the request. [[elb_types]]" }
      ] },
    { id: "crypto", group: "web", imp: "more", title: "Encryption, hashing and signing",
      terms: ["symmetric-encryption", "hash-web", "password-hash", "digital-signature", "tls", "sse-kms"],
      what: "Encryption hides data so that only someone with the key can read it. Hashing makes a fixed-length fingerprint that you can't turn back, and a signature proves who sent something and that nobody changed it. [[mdn_hash mdn_sym mdn_sig]]",
      why: "Cryptography is one of the topics that reports or postings name. In cases it shows up as `SignatureDoesNotMatch`, an expired signature, or an S3 read refused because of a KMS key.",
      table: { head: ["Job", "Tool", "Where you meet it"],
        rows: [
          ["Hide data on its way", "Encryption with TLS", "Every HTTPS address"],
          [
            "Hide data at rest",
            "One shared key for both directions, kept by S3 itself or by KMS [[mdn_sym kms_dg s3_kms]]",
            "Files in S3, a database disk"
          ],
          ["Check a password", "A slow hash with a random salt", "Argon2id, scrypt or bcrypt [[owasp_pw]]"],
          [
            "Prove who sent it",
            "A private key signs, a public key checks [[mdn_pub]]",
            "SAML, certificates and most JWTs. A JWT with `HS256` uses a shared secret instead [[rfc_jwt]]"
          ],
          [
            "Prove an AWS call is yours",
            "A signature made with a key that comes from your secret key [[sigv4]]",
            "Almost every SDK and CLI call. An app's sign-in call to Cognito isn't signed [[cog_public]]"
          ]
        ] },
      breaks: [
        "**403 `SignatureDoesNotMatch`.** The request changed after it was signed, or it was signed with the wrong secret key. [[i_sig]]",
        "**\"Signature expired\".** The clock on that machine is slow, or the request arrived more than 5 minutes after it was signed. [[i_sig sigv4]]",
        "**The file is allowed, but the key isn't.** A role that may read the S3 file still gets AccessDenied if it may not use the KMS key. [[s_403]]",
        "**Base64 is not encryption.** Anyone can read the inside of a JWT, so never put a secret in it. [[j_jwt]]"
      ],
      checks: [
        "`date -u` on the machine that gets \"Signature expired\".",
        "`aws sts get-caller-identity` shows which identity signs the calls. [[i_whoami]]",
        "`aws s3api head-object --bucket NAME --key FILE` shows whether the file uses a KMS key, and which one."
      ],
      q: "What's the difference between encrypting, hashing and signing? Where does a web app use each one?",
      a: "Encrypting hides data, and you can get it back with the key. Hashing makes a fingerprint, and you can't go back. Signing proves who wrote something and that nobody changed it. A web app uses all three when one person signs in. The connection is encrypted with TLS. The password is checked against a slow, salted hash, so a stolen database doesn't give away the passwords. And the token that comes back is signed, so the API can trust it without asking again. S3 encrypts every new file by itself, and one setting decides whose key it uses. With a KMS key, the part that goes wrong is usually the permission to use it. When I debug this, I keep one thing in mind: two separate permissions can be involved. A role can be allowed to read the file and still be refused, because it isn't allowed to use the key. And if a signed call fails, I check the clock before anything clever.",
      basis: "know",
      short: "Encrypting hides data, and the key gets it back. Hashing makes a fingerprint you can't turn back. Signing proves who wrote something and that nobody changed it. One sign-in uses all three: TLS encrypts the connection, the password is checked against a slow, salted hash, and the token that comes back is signed. When I debug, I remember that a role may read an S3 file and still be refused the KMS key.",
      points: [
        "Encryption can be reversed with the key. Hashing can't.",
        "Signing proves the sender and that nothing changed.",
        "Passwords use a slow hash with a random salt.",
        "Reading a file encrypted with KMS needs permission on the key too.",
        "Checks the clock first when a signed call fails."
      ],
      next: [
        { q: "Why a slow hash for passwords, and not a fast one?",
          a: "A thief can try billions of guesses with a fast hash. A slow one makes every guess expensive. [[owasp_pw]]" },
        { q: "What does the salt do?",
          a: "It's a random value for each user, so two people with the same password get different hashes. Ready-made lists of hashes become useless. [[owasp_pw]]" },
        { q: "TLS uses both kinds of keys. Why?",
          a: "Public and private keys let two strangers agree on a secret. A shared key then does the heavy work, because it's much faster." },
        { q: "How does KMS encrypt a large file?",
          a: "It gives out a data key. The data key encrypts the file, and KMS encrypts the data key. The locked key is stored beside the file. [[kms_dg]]" }
      ] },
    { id: "mobile-links", group: "web", imp: "less", title: "Mobile apps: links, sign-in and certificates",
      what: "A phone can open a web link in the app and not in the browser, if the website and the app both say that they belong together. Sign-in should happen in the phone's real browser and then come back to the app by such a link. [[and_links rfc8252]]",
      why: "Sign-in on a phone, links that should open the app, and certificate changes are common mobile cases. The posting for the sister Developer and Mobile Services job names mobile among its preferred skills. [[z_dms]]",
      breaks: [
        "**The link opens the browser, not the app.** The file on the website that names the app is missing, blocked, or names the wrong app: by its app ID on iOS, by its signing fingerprint on Android. On iOS it's `apple-app-site-association`. On Android it's `assetlinks.json`. [[apple_ul and_links]]",
        "**Google sign-in fails inside the app.** The app shows the login page in an embedded web view. The standard says to use the browser. [[rfc8252]]",
        "**After sign-in, nothing happens.** The app isn't registered for the redirect address, so the phone has nothing to open. If the address isn't on the allowed list, you see an error at the start, such as `redirect_mismatch`. [[c_trouble]]",
        "**All old app versions stop at once, the browser is fine.** The app accepts only one fixed certificate, called pinning, and the server's certificate was renewed. [[g_android]]"
      ],
      checks: [
        "`curl -i https://SITE/.well-known/assetlinks.json` must return 200 and JSON, without a redirect.",
        "Does it fail for one app version or for all? Old versions stay on phones for months.",
        "When was the certificate renewed, and does the app pin it?"
      ],
      deep: [
        "The website publishes a file that names the app: `apple-app-site-association` for iOS, and `assetlinks.json` at `https://SITE/.well-known/assetlinks.json` for Android. [[apple_ul and_links]]",
        "On Android, that file must come over HTTPS as `application/json`, without a redirect, and list the app's package name and the SHA-256 fingerprint of its signing certificate. [[and_links]]",
        "With Play App Signing, Google signs the app, so a fingerprint taken from the developer's own key usually doesn't match the one on users' phones. The right one is in the Play Console. [[and_links]]",
        "For sign-in, the app opens the login page in the phone's browser, not in an embedded web view, and uses PKCE, a one-time secret that ties the end of the sign-in to its start. [[rfc8252]]",
        "The sign-in server then sends the browser to a redirect address that the app has claimed, such as an `https` link on its own domain or its own scheme like `com.example.app:/callback`, and the phone opens the app. [[rfc8252]]"
      ],
      q: "We renewed our certificate last night. The website works, but the Android app can't connect. Why?",
      a: "The website works, so the new certificate is fine for browsers. The app is stricter. My first thought is pinning: the app has the old certificate or key stored inside it, and refuses anything else. I'd confirm it with the app team, and with the phone's log, where it shows up as a certificate error. If that's it, there are two ways out. Go back to a certificate with the old key, if they still have it, which helps users at once. Or release a new app version, which takes days to reach everyone. If the app doesn't pin, I'd check the chain. A server that doesn't send the middle certificate can work in a browser and still fail in an app. My part is to narrow it down to the certificate check, prove it, and hand the app team one clear question.",
      basis: "know",
      short: "The website works, so the certificate is fine for browsers. The app is stricter. My first thought is pinning: the app stores the old certificate or key and refuses anything else. I'd confirm with the app team and the phone's log. The ways out are a certificate with the old key, which helps at once, or a new app release, which takes days. Without pinning, I'd check that the server sends the middle certificate.",
      points: [
        "Says the certificate is fine for browsers, but the app is stricter.",
        "Suspects pinning to the old certificate or key.",
        "Confirms with the app team and the phone's log.",
        "Offers the old key back, or a new app release.",
        "Checks the chain for a missing middle certificate."
      ],
      next: [
        { q: "Would you tell a customer to use pinning?",
          a: "Usually not. Android's own guide warns that a certificate change can cut the app off. If they must, they should pin a backup key too. [[g_ssl g_android]]" }
      ] }
  ]);
})();
