// Web and mobile interview guide, part 3: web and mobile basics.
(function () {
  var G = window.INTERVIEW.web;
  G.topicGroups = [
    { id: "web", title: "Web and mobile basics" },
    { id: "api", title: "API Gateway" },
    { id: "lambda", title: "Lambda" },
    { id: "signin", title: "Sign-in with Cognito" },
    { id: "hosting", title: "Hosting and files" },
    { id: "data", title: "Data and messages" },
    { id: "access", title: "SDKs and permissions" },
    { id: "watch", title: "Logs, metrics and traces" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "web-open", group: "web", imp: "more", title: "What happens when you open a website",
      what: "The browser looks up the name, opens a connection, agrees on encryption, asks for the page and draws it. Each step fails in its own way, so the error tells you which step to look at. [[w_browser]]",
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
      basis: "know" },
    { id: "web-methods", group: "web", imp: "more", title: "HTTP methods and safe retries",
      what: "A method is the verb of a request: GET reads, POST creates, PUT replaces, PATCH changes a part and DELETE removes. GET, PUT and DELETE are idempotent, meaning that sending them twice has the same effect as once, and POST and PATCH are not. [[w_methods w_idem]]",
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
      q: "A customer's payment request timed out. Is it safe to send it again?",
      a: "Not until I know if the first one went through. A timeout tells me I didn't get an answer. The server may still have done the work. Reading data twice is harmless. A payment is usually a POST, and sending it twice can charge someone twice. So first I'd look up the order and see whether a payment exists. For the long term, I'd have the app create one unique key per payment and send the same key on every retry. The server saves the key with the result. When it sees that key again, it returns the first result and does nothing new.",
      basis: "know" },
    { id: "web-headers", group: "web", imp: "less", title: "Headers worth knowing",
      what: "Headers are labels on a request or reply that say who's asking, what format the body is in and how long a copy may be kept. When two calls look the same but act differently, the difference is often a header.",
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
      breaks: [],
      checks: [
        "Network panel, Headers tab, or `curl -i` for the reply headers.",
        "Compare the same call with and without CloudFront. A header that's missing at the backend was dropped on the way."
      ],
      q: "An API works when you call it directly but returns 401 through CloudFront. Why?",
      a: "I'd suspect the `Authorization` header. By default CloudFront removes it from GET requests before it calls the server behind it. So the API gets a request with no token and says 401, even though the browser sent one. If GET fails and POST works, that's a strong sign, because a POST keeps the header. To prove it, I'd make the same call twice, once straight to the API and once through CloudFront, and compare which headers reach the API's log. The fix is to tell CloudFront to pass that header on, either by adding it to the cache key or with a policy that forwards all of the viewer's headers. I'd also check that signed-in replies aren't cached and shared between users.",
      basis: "know" },
    { id: "web-status", group: "web", imp: "more", title: "Status codes: what the number tells you",
      what: "The status code is a three-digit answer from whoever handled the request last. The first digit gives the direction: 2 means it worked, 3 means look elsewhere or use your copy, 4 means the request was refused, and 5 means a server failed. [[w_status]] The nine codes that matter most for APIs are in the table under question 3. 502 and 504 come from something in the middle, such as a CDN or API Gateway. [[w_502 w_504]] These are the others that cause confusion:",
      table: { head: ["Code", "What it means", "Why it misleads"],
        rows: [
          [
            "200",
            "It worked",
            "The body can still hold an error. GraphQL lists errors inside the body, and API Gateway without proxy integration returns a failed function's output as 200 [[y_trouble a_proxyerr]]"
          ],
          ["301, 302", "Go to another address", "A redirect that loops, or drops the sign-in, looks like a sign-in bug"],
          ["304", "Your copy is still good", "It isn't an error. The browser uses what it has [[w_304]]"],
          ["403 from S3", "Refused", "Can mean the file doesn't exist, when the caller may not list the bucket [[s_get]]"],
          [
            "422",
            "The format is fine but a value is wrong",
            "FastAPI, a Python web framework, sends it when a field has the wrong type [[g_fastapi]]"
          ],
          ["503", "Not available now", "The server is overloaded or down for a short time. Look for `Retry-After` [[w_retryafter]]"]
        ] },
      breaks: [],
      checks: [
        "Network panel, Status column. Then read the reply body, because the text is more exact than the number.",
        "`X-Cache: Error from cloudfront` only says that the answer was an error. CloudFront can add it to its own errors and to ones it passed on. Call the server directly to see who made it. [[f_502]]"
      ],
      q: "What's the difference between a 502 and a 504?",
      a: "Both come from something in the middle, like a load balancer, API Gateway or CloudFront. Your request reached it, and it had trouble with the server behind it. A 502 means it got an answer it couldn't use. With API Gateway and Lambda, that's usually a function that crashed or replied in the wrong shape. So I open the function's log. A 504 means no answer came in time. A REST API in API Gateway waits 29 seconds by default. So I look for what's slow, or for a network block. If the work is slow by nature, like building a large report, I'd move it to the background and let the app check for the result.",
      basis: "know" },
    { id: "web-cookies", group: "web", imp: "more", title: "Cookies and sessions",
      what: "A cookie is a small piece of text the server asks the browser to keep and send back with each request. A session is the server's memory of who you are, and the cookie usually carries only the session's ID. [[w_cookies]]",
      breaks: [
        "**SameSite.** This setting says whether the cookie travels when the request starts on another site. With `Lax` or `Strict`, a page embedded elsewhere gets no cookie and the user looks signed out. `None` needs `Secure`, which means HTTPS only. [[w_setcookie]]",
        "**One browser only.** Safari blocks third-party cookies, the ones set by another site. Chrome allows them in a normal window and blocks them in Incognito. So a sign-in that depends on them can work in Chrome and fail in Safari. [[w_third]]",
        "**Domain.** A cookie set for `app.example.com` isn't sent to `api.example.com` unless its `Domain` says so. [[w_cookies]]",
        "**Several servers.** If the session lives in one server's memory, the next request may land on a server that doesn't know the user.",
        "**CloudFront** doesn't pass cookies to your server unless you tell it to. [[f_origreq]]"
      ],
      checks: [
        "Browser: Application panel, Cookies. Is it there? What are its domain, expiry and SameSite?",
        "Network panel: tick the filter for blocked response cookies. The browser says why it refused one. [[g_net]]"
      ],
      q: "Users say they get signed out at random. Where do you look?",
      a: "Random usually means I haven't found the pattern yet. So I'd ask who, which browser, and how long after signing in. If it's always after the same time, the session or token is expiring and the refresh isn't working. If it's only one browser, I'd look at cookie rules, because Safari blocks third-party cookies and others may not. If it's any user at any moment, I'd ask how many servers are running. When a session lives in one server's memory, the next request can land on a server that's never seen the user. I'd check the cookie in the browser's tools: is it there, is it sent, and when does it expire? The fix for several servers is a shared session store. Sticky sessions, where the load balancer keeps a user on one server, buy time but break when that server goes away.",
      basis: "know" },
    { id: "web-jwt", group: "web", imp: "more", title: "Tokens and JWT",
      what: "A token is a signed pass that the app sends with each call. A JWT (JSON Web Token) is the common format: a header, a set of facts called claims, and a signature that shows nobody changed them. [[j_jwt]]",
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
      basis: "know" },
    { id: "web-oauth", group: "web", imp: "more", title: "OAuth 2.0 and OpenID Connect",
      what: "OAuth 2.0 lets an app act for a user without seeing their password: the user signs in at a trusted server, which gives the app an access token. OpenID Connect adds an ID token on top, which tells the app who the user is. [[j_oauth j_oidc]]",
      table: { head: ["Step", "What happens"],
        rows: [
          ["1", "The app sends the browser to the sign-in page."],
          ["2", "The user signs in there."],
          ["3", "The sign-in server sends the browser back to the app's callback URL with a short code."],
          ["4", "The app swaps the code for tokens."],
          ["5", "PKCE (say \"pixy\") is a one-time secret that proves the app finishing the sign-in is the one that started it. [[j_pkce]]"]
        ] },
      breaks: [
        "`redirect_mismatch`: the callback URL isn't on the allowed list exactly as sent. A missing slash is enough. [[c_trouble]]",
        "`invalid_grant`: the code was used twice or is too old, or the refresh token was revoked. [[c_trouble]]",
        "`invalid_client`: wrong client ID or secret. A client is the app's own registration at the sign-in server. [[c_trouble]]",
        "A missing scope. A scope is one named permission, like `orders.read`. The sign-in works and one call fails."
      ],
      checks: [
        "Network panel with Preserve log ticked, or the redirects wipe the list. Follow each step and find the first one that goes wrong. [[g_net]]",
        "Know where each error shows up. `redirect_mismatch` is on the sign-in server's own page, because the browser isn't sent back. `invalid_grant` and `invalid_client` are in the reply to the token call. Others come back in the address bar as `error`. [[c_authz c_token]]"
      ],
      q: "How would you explain \"Sign in with Google\" to a customer who isn't technical?",
      a: "I'd use a hotel. You show your passport at the front desk, and the desk gives you a key card. The door doesn't need your passport. It only checks the card, and the card only opens your room. Google is the front desk. The app sends you there, you prove who you are to Google, and the app gets a card that works for a limited time. The app never sees your password. That also explains the common problems. If the app's return address isn't on Google's list, Google won't send you back. If the card has expired, you need a new one. And if the card doesn't cover a certain door, you're signed in but one page refuses you. Most people want to know what to do next, so I'd keep it that short and then give them the one step to take.",
      basis: "know" },
    { id: "web-cors", group: "web", imp: "more", title: "CORS, and why it fails",
      what: "A browser stops a page on one origin from reading replies from another, and an origin is the scheme, host and port together. CORS (cross-origin resource sharing) is the set of reply headers that says which other origins are allowed. [[w_cors]]",
      ex: { label: "Send the preflight by hand",
        code: "curl -i -X OPTIONS https://api.example.com/orders \\\n  -H \"Origin: https://app.example.com\" \\\n  -H \"Access-Control-Request-Method: POST\" \\\n  -H \"Access-Control-Request-Headers: content-type,authorization\"" },
      breaks: [
        "The reply has no `Access-Control-Allow-Origin`, or it names another site. `http` and `https` count as different, and so does `www`.",
        "**The preflight fails.** For anything beyond a simple call, the browser first sends an OPTIONS request to ask permission. A JSON body, an `Authorization` header, or PUT, PATCH and DELETE all cause it. [[w_cors]]",
        "**Cookies.** When the call sends cookies, the server can't answer `*` for any site. It must name the site and add `Access-Control-Allow-Credentials: true`. [[w_cors]]",
        "**It's hiding another error.** On a REST API, a 401, 429 or 504 made by API Gateway itself has no CORS headers unless you add them. The browser then shows a CORS error in place of the real one. [[a_corscons]]",
        "**A cache mixed up two sites.** If the allowed site changes per request, the reply needs `Vary: Origin`. [[w_cors]]"
      ],
      checks: [
        "The Console names the missing header. Your page's code can't see the reason, so read it there. [[w_corserr]]",
        "Send the preflight yourself with the command above and read the headers that come back. [[a_testcors]]"
      ],
      q: "The same API call works in a testing tool but fails in the browser. Why?",
      a: "Because only the browser enforces CORS. A testing tool or curl sends the call and shows the reply. A browser first checks whether the server allows my page's address to read that reply. I'd open the Network panel and look for an OPTIONS request just before the failing call. If OPTIONS fails, the real call was never sent. Then I'd read the Console, which names the header that's missing. The fix is on the server or on API Gateway: allow the exact address of the site, the method and the headers the page sends. One more thing I'd check is whether CORS is the real problem. If a REST API refuses a call with a 401, that reply has no CORS headers by default, so the browser reports CORS. Curl shows the 401.",
      basis: "know" },
    { id: "web-cache", group: "web", imp: "more", title: "Caching and cache headers",
      what: "A cache keeps a copy of a reply so the next request is faster. The `Cache-Control` header tells the browser and the CDN (a network of servers close to users) how long they may reuse it. [[w_cache]] A hash is a short code made from the file's content. Next.js adds hashes and that long header to its own files. [[g_next w_cache]]",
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
      breaks: [
        "**No header at all.** The browser guesses how long to keep the file. [[w_cache]]",
        "**`no-cache` is misread.** It means \"check first\". `no-store` means \"don't keep it\". [[w_cc]]",
        "**The HTML is cached for too long** and asks for script files that the new release removed. Users get a blank page.",
        "**A private page lands in a shared cache,** and one user sees another user's data. Treat that as a security incident."
      ],
      checks: [
        "Network panel: the Size column says if the file came from a cache. Tick Disable cache and reload to compare. [[g_cachecol g_net]]",
        "Reply headers: `Cache-Control`, `Age` (how long a shared cache has had it) and `ETag` (the version tag). A 304 means the copy was still good. [[w_cache w_304]]"
      ],
      q: "After a release, some users still see the old site. Why, and what do you do?",
      a: "Some users have an old copy, and it can sit in two places: the CDN or their own browser. I'd test it in a private window first. If that shows the new site, the user's browser is holding the old copy. If it's still old, I'd ask the CDN, by reading the cache headers on the reply. To fix it now, I'd clear the page from the CDN. That doesn't reach people's browsers, so the lasting fix is in the headers. The HTML page should be checked every time. Script files should have a hash in their name, so a new release has new names and they can be kept for a year. Build tools such as Next.js name script files that way for you. On AWS I'd pair that with an invalidation of the HTML in CloudFront.",
      basis: "know" },
    { id: "web-styles", group: "web", imp: "less", title: "REST, GraphQL and WebSocket",
      what: "REST gives each thing its own address and uses HTTP methods on it. GraphQL has one address where the app asks for exactly the fields it needs, and WebSocket keeps one connection open so both sides can send at any time. [[w_rest y_what w_ws]]",
      table: { head: ["Style", "Good for", "What failure looks like"],
        rows: [
          ["REST", "Most APIs", "A status code"],
          ["GraphQL", "Screens that need data from several places", "An `errors` list in the body, with empty fields [[y_trouble]]"],
          ["WebSocket", "Chat, live prices, alerts", "The connection closes, and messages are missed until the app reconnects"]
        ] },
      breaks: [],
      checks: [
        "GraphQL: read the reply body, since the status alone won't tell you.",
        "WebSocket: Network panel, Socket filter (WS in older versions), Messages tab. [[g_net]] Note how long the connection lived before it closed."
      ],
      q: "A customer wants live order updates in their app. What would you suggest?",
      a: "I'd ask two things first: how fast must the update arrive, and does the app only listen, or does it send too? If a few seconds is fine, asking the API every few seconds is the simplest and the easiest to debug. If it must be instant, I'd suggest a WebSocket, or AppSync subscriptions if they already use GraphQL. With a live connection, the app has to plan for losing it. API Gateway closes a WebSocket after 2 hours, or after 10 quiet minutes. So the app must reconnect and then fetch whatever it missed. I'd test the reconnect path early, because that's where I'd expect trouble.",
      basis: "know" },
    { id: "web-render", group: "web", imp: "more", title: "Single-page apps and server rendering",
      what: "A single-page app (SPA) loads one HTML page, and JavaScript draws every screen after that. With server-side rendering (SSR), a server builds the HTML for each page, and Next.js can do both. [[w_spa w_ssr]]",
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
      q: "The home page loads, but refreshing any other page gives a 404. What's wrong?",
      a: "That's the classic single-page app problem. When you click around, JavaScript changes the screen and the address without asking the server. When you refresh, the browser asks the server for that exact address, and there's no file with that name. The fix is a rewrite rule: for any address that isn't a real file, return `index.html` with a 200. The app then starts and shows the right screen. On Amplify that's a rewrite setting. On CloudFront with S3, it's a custom error response that turns the 403 or 404 into `index.html`. There's one trap. If the rule catches script files too, a missing script comes back as HTML, and you get a strange syntax error. A framework like Next.js can render pages on the server, so real page addresses exist there. That's why I'd first ask which kind of app it is.",
      basis: "know" },
    { id: "web-devtools", group: "web", imp: "more", title: "Browser developer tools",
      what: "These tools are built into every desktop browser and show each request, its headers, its timing and any script error. For a web problem, they're the fastest way to see which side failed. [[w_devtools g_net]]",
      table: { head: ["Panel", "Use it for"],
        rows: [
          ["Console", "Script errors and CORS messages"],
          ["Network", "Status, method, headers, body and timing of each call"],
          ["Application", "Cookies and saved data"],
          ["Network, Timing tab", "Is it the network, the server or the download?"]
        ] },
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
      basis: "know" },
    { id: "web-mobile", group: "web", imp: "more", title: "How a mobile app is different",
      what: "A mobile app calls the same APIs as the website, but on networks, devices and app versions that you don't control. A broken release can't be pulled back at once, because people update when they like.",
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
      q: "An app works on Wi-Fi but not on cellular. How do you find out why?",
      a: "The app and the server are the same in both cases, so the network path is what differs. First I'd open the API's address in the phone's browser on cellular. If that fails too, it's the network or DNS, and the app is fine. If it works, the app does something the browser doesn't. Then I'd check three things. Is the API reachable only from the office network or through a VPN? Does the call time out because the signal is slow? And does the app use a fixed IP address? Many cellular networks are IPv6 only, so that can break.",
      basis: "know" },
    { id: "web-perf", group: "web", imp: "less", title: "Slow pages: where the time goes",
      what: "A page is slow because of the network, the server, the size of the download or the work the browser does. The Timing tab in the Network panel splits those apart. [[g_net]]",
      table: { head: ["Longest part", "It means", "Next step"],
        rows: [
          ["Queueing or Stalled", "The browser is waiting its turn", "Too many requests at once"],
          ["DNS lookup or Initial connection", "The network path is slow", "Distance, VPN or DNS. A CDN helps"],
          ["Waiting for server response", "The backend is slow", "X-Ray and the database's slow queries"],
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
      basis: "know" }
  ]);
})();
