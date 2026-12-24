// Quiz questions, primary topic Web basics. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log, a table or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "web-01",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A client sends `POST http://api.example.com/orders`. The server answers `301` with the `https` address. The server's log then shows `GET /orders` without a body. What happened?",
  "o": [
   "The client followed the redirect and changed the method to GET",
   "The server threw the body away because it was larger than allowed",
   "TLS removes the body of a POST request",
   "The proxy has cached the POST"
  ],
  "a": [
   0
  ],
  "e": "After a 301 or 302, browsers and many clients repeat a POST as a GET. The lasting fix is to call the final `https` address directly. If a redirect is needed, use 308, which keeps the method and the body.",
  "w": [
   "",
   "That gives a 413, and the method stays POST.",
   "TLS encrypts the body. It doesn't remove anything.",
   "A redirect was logged, not a stored copy."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301",
  "from": [
   "support-reports:web-01"
  ]
 },
 {
  "id": "web-02",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The same proxy returns two kinds of errors. Some requests get a 502 after 3 ms. Others get a 504 after exactly 60 seconds. What does each one tell you?",
  "o": [
   "502: the app refused or sent a broken reply. 504: no reply came in time",
   "502: the client's request was wrong. 504: the client was too slow",
   "502: DNS failed. 504: the certificate has expired",
   "Both mean the proxy is overloaded, so add a second proxy"
  ],
  "a": [
   0
  ],
  "e": "Both come from the proxy, and both are about the server behind it. A quick 502 suggests that the app isn't running or closes the connection. A 504 after a round number, such as 60 seconds, is a timeout setting. Two causes fit: a firewall or security group that drops the packets, or an app that is too slow. Check the connection first, then look for the slow part.",
  "w": [
   "",
   "Errors that are the client's fault start with a 4.",
   "Between the proxy and the app, both of these usually give a 502, not a 504.",
   "The proxy answered within 3 ms. It only reports what it sees behind it."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/504",
  "from": [
   "support-reports:web-02"
  ]
 },
 {
  "id": "web-04",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "An API works from home. From the office, the same call fails with `407`. Who sends this answer?",
  "o": [
   "The office's own proxy, which wants a login",
   "The API, because the token has expired",
   "The API, because the office's IP address isn't allowed",
   "The user's computer, because its clock is wrong"
  ],
  "a": [
   0
  ],
  "e": "407 is the proxy's version of 401. The request never left the office. Set the proxy and its login in the tool (`curl -x`, or the `HTTPS_PROXY` variable), or ask the office's IT team to let this address through.",
  "w": [
   "",
   "That is a 401 from the API.",
   "That is usually a 403, or no answer at all.",
   "A wrong clock can break TLS or the signature of an AWS request. It never gives a 407."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/407",
  "from": [
   "support-reports:web-04"
  ]
 },
 {
  "id": "web-05",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "One user gets an error page on every page of a site: `400 Request Header Or Cookie Too Large`. Everyone else is fine, and a private window works for this user too. What is the cause?",
  "o": [
   "The browser sends more cookies than the server accepts",
   "The user's account is locked",
   "The user's internet connection is too slow",
   "The server's certificate doesn't match the name that this user typed"
  ],
  "a": [
   0
  ],
  "e": "Every request carries all cookies for that site, and servers limit the size of the headers. A private window starts without cookies, so it works. Deleting the site's cookies helps this user. The real fix is to find out which part of the site keeps adding cookies. Some servers send 431 for the same problem.",
  "w": [
   "",
   "Then a private window wouldn't help after signing in.",
   "Speed doesn't change the size of the headers.",
   "Then no page would load, not even an error page from the server."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/431",
  "from": [
   "support-reports:web-05"
  ]
 },
 {
  "id": "web-06",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A support chat is shown inside other companies' websites, in a frame. Users can sign in when they open the chat directly. Inside the frame they always look signed out. What is the most likely reason?",
  "o": [
   "The browser doesn't send the chat's cookie from another site",
   "The frame uses a different version of HTTP",
   "The chat's server is slower inside a frame",
   "The user's password for the chat isn't valid on the other company's site"
  ],
  "a": [
   0
  ],
  "e": "The frame makes the cookie a third-party cookie. With `SameSite=Lax`, which some browsers use when nothing is set, it stays home. `SameSite=None; Secure` allows it, but Safari still blocks it. In new browsers, adding `Partitioned` helps: the chat gets its own cookie inside each website, so the user signs in there once. Test in Safari as well as in Chrome.",
  "w": [
   "",
   "The version has no influence on cookies.",
   "A slow answer isn't a missing session.",
   "The user signs in to the chat, not to the other site."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie",
  "from": [
   "support-reports:web-06"
  ]
 },
 {
  "id": "web-07",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Sign-in works on `https://app.example.com`. On the test server, `http://test.example.com`, the login page comes back after every sign-in, without an error. The reply contains this line. Why does it fail?",
  "x": "Set-Cookie: session=8f2c...; Path=/; HttpOnly; Secure; SameSite=Lax",
  "o": [
   "`Secure`: the browser drops this cookie on plain HTTP",
   "`HttpOnly`: the cookie works only with JavaScript",
   "`SameSite=Lax`: the login page counts as another site here",
   "`Path=/`: the cookie is valid for the first page only"
  ],
  "a": [
   0
  ],
  "e": "The sign-in worked, but the browser refused to keep the cookie, so the next request arrives without a session. In DevTools you can see `Set-Cookie` in the reply and no `Cookie` in the next request. Give the test server HTTPS too, so that both work the same way.",
  "w": [
   "",
   "It's the other way round. JavaScript can't read it, but the browser still sends it.",
   "The user stays on one site, so `Lax` holds nothing back.",
   "`/` means every page."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie",
  "from": [
   "support-reports:web-07"
  ]
 },
 {
  "id": "web-09",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "After a login, one customer briefly saw the account page of another customer. The site uses a CDN. What is the first suspicion, and what do you do first?",
  "o": [
   "The CDN stored a personal page. Purge it and fix the headers",
   "The database mixed up two rows. Restore last night's backup",
   "Two customers have the same password. Reset both",
   "The certificate belongs to another site. Renew it and restart"
  ],
  "a": [
   0
  ],
  "e": "Treat it as a security incident: stop the leak first, by purging the copy or turning off the cache for that path. Then check the headers. A shared cache may keep a page unless the reply says otherwise, and `private` or `no-store` says so. On CloudFront, that works only if the minimum TTL in the cache policy is 0. Also check that the path of the account page isn't set to be cached for everyone.",
  "w": [
   "",
   "A restore loses today's data, and nothing points to the database yet.",
   "Passwords don't decide which page is shown.",
   "The page came from the right site, only with the wrong content."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  "from": [
   "support-reports:web-09"
  ]
 },
 {
  "id": "web-10",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "After a release, some users see a broken page: new HTML with old JavaScript. What prevents this next time?",
  "o": [
   "Put a version in each file name, and have the HTML checked each time",
   "Ask all users by email to press Ctrl+Shift+R after each release",
   "Send `no-store` for every file, so that nothing is ever kept anywhere",
   "Release at night, when fewer users are online"
  ],
  "a": [
   0
  ],
  "e": "A name such as `app.9f3c.js` is never used twice, so it can be cached for a year. The HTML carries the names, so it gets `Cache-Control: no-cache`, which means \"keep it, but ask before you use it\". Then a new page always loads the matching files.",
  "w": [
   "",
   "Most users never see that advice, and it doesn't clear a CDN.",
   "That works, but every visit downloads everything again.",
   "The old copies are still there in the morning."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  "from": [
   "support-reports:web-10"
  ]
 },
 {
  "id": "web-11",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A customer is worried because the browser shows status `304` for most files. What do you tell them?",
  "o": [
   "That's good. The browser's copies are still up to date",
   "That's bad. The files are missing on the server",
   "That's normal. The files have moved to a new address",
   "That's a warning. The server is too busy to send the files"
  ],
  "a": [
   0
  ],
  "e": "304 means \"not modified\". The reply has no body, so it is small and fast. It becomes a problem only if the server says 304 although the file did change. Then check how the `ETag` or the date of the file is made.",
  "w": [
   "",
   "That is a 404.",
   "That is a 301 or 308.",
   "That is a 503 or a 429."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/304",
  "from": [
   "support-reports:web-11"
  ]
 },
 {
  "id": "web-12",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A page exists in English and German at the same address. The server chooses by the `Accept-Language` header. Behind a CDN, some English users now get the German page. What is missing?",
  "o": [
   "The language must be part of the cache key",
   "The German page needs a shorter lifetime in the cache",
   "The CDN needs a server in each country",
   "English users should clear their cookies"
  ],
  "a": [
   0
  ],
  "e": "A cache decides by its key whether two requests are the same. If the key holds only the address, the first version that arrives is sent to everyone. On CloudFront you add the header to the cache key with a cache policy. Separate addresses, such as `/en/` and `/de/`, avoid the problem.",
  "w": [
   "",
   "Then the wrong page is shown for a shorter time, but it's still shown.",
   "Each server would still mix the two languages.",
   "The wrong copy is on the CDN, not in their browsers."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary",
  "from": [
   "support-reports:web-12"
  ]
 },
 {
  "id": "web-13",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A call to `https://api.example.com` works in `curl` and in Postman. From the web page at `https://app.example.com` it fails, and the console shows a CORS error. Why only there?",
  "o": [
   "Only browsers check whether the API allows this page",
   "The browser sends the request over a different network",
   "The API accepts only requests from command line tools",
   "The API is down, and `curl` shows an old copy"
  ],
  "a": [
   0
  ],
  "e": "The API must send `Access-Control-Allow-Origin` with the page's origin. This protects the user of the browser, not the API. That's why turning it off in one browser proves nothing, and why `curl` works. To test it with `curl`, send an `Origin` header and look for the reply header.",
  "w": [
   "",
   "It uses the same network as `curl` on that computer.",
   "The server doesn't know the difference unless it looks at the headers.",
   "`curl` keeps no copies."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS",
  "from": [
   "support-reports:web-13"
  ]
 },
 {
  "id": "web-14",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page sends a request with an `Authorization` header to an API on another site. The browser first sends `OPTIONS`, and the API answers it with `401`. The real request never leaves. What do you change?",
  "o": [
   "Let the API answer `OPTIONS` without a login",
   "Add the token to the `OPTIONS` request in the page's code",
   "Send the real request twice",
   "Give the user more rights"
  ],
  "a": [
   0
  ],
  "e": "`OPTIONS` is the preflight: the browser asks which methods and headers are allowed. It comes without the token, so a gateway that demands a login for every request blocks it. Let `OPTIONS` through, and answer with the allowed origin, methods and headers.",
  "w": [
   "",
   "The browser builds this request itself and never adds the token.",
   "It isn't sent at all until the first check passes.",
   "The user's rights were never checked. The question was only whether the browser may ask."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS",
  "from": [
   "support-reports:web-14"
  ]
 },
 {
  "id": "web-15",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The page sends cookies to the API. The API answers with these headers, and the browser still blocks the reply. What is wrong?",
  "x": "Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true",
  "o": [
   "With cookies, `*` isn't allowed. Name the exact origin",
   "`Allow-Credentials` must be `false` when cookies are sent",
   "The two headers are in the wrong order",
   "Cookies can't be sent to another site at all"
  ],
  "a": [
   0
  ],
  "e": "The browser wants to know that this one site may read the user's own data. The server should compare the `Origin` header with a list of known sites and send back that exact value, together with `Vary: Origin` so that caches keep the versions apart.",
  "w": [
   "",
   "It has to be `true`. That part is right.",
   "The order of headers doesn't matter here.",
   "They can, with the right cookie settings and the right headers."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors/CORSNotSupportingCredentials",
  "from": [
   "support-reports:web-15"
  ]
 },
 {
  "id": "web-16",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page's API calls worked yesterday. Today the console reports CORS errors for about one call in ten. Nobody changed the CORS settings. Where do you look?",
  "o": [
   "At the status of the failed calls, which may be a 502 from the proxy",
   "At the CORS settings, because somebody must have changed them after all",
   "At the browser version of the users",
   "At the DNS records of the page"
  ],
  "a": [
   0
  ],
  "e": "When the app fails, the proxy sends its own 502 or 504 page, without the CORS headers. The browser prints the CORS message first, so the real problem is easy to miss. The status is in the next line of the console and in the Network tab. Fix the server error first.",
  "w": [
   "",
   "Nobody changed them, and a wrong setting would usually hit every call, not one in ten.",
   "A browser doesn't change its mind between two calls.",
   "The page loads, and nine calls in ten work."
  ],
  "s": "https://repost.aws/knowledge-center/api-gateway-cors-errors",
  "from": [
   "support-reports:web-16"
  ]
 },
 {
  "id": "web-17",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You renewed a certificate and copied the new file to the server. Browsers still show the old expiry date. What is the most likely reason?",
  "o": [
   "The web server still uses the old one in memory. Reload it",
   "Browsers remember a certificate for 24 hours",
   "DNS must be updated for the new certificate",
   "The new certificate starts to work only after a full day. Wait"
  ],
  "a": [
   0
  ],
  "e": "The web server reads the file when it starts or reloads. For nginx: `nginx -t`, then `nginx -s reload`. Check what is really sent: `openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null | openssl x509 -noout -dates`. Also ask whether a CDN or a load balancer in front holds its own copy.",
  "w": [
   "",
   "They get it again with each new connection.",
   "A certificate isn't stored in DNS.",
   "It works from its start date on, usually at once."
  ],
  "s": "https://nginx.org/en/docs/switches.html",
  "from": [
   "support-reports:web-17"
  ]
 },
 {
  "id": "web-18",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You renewed a certificate yesterday. About one visitor in three still gets \"certificate has expired\". The name has three IP addresses. What do you do?",
  "o": [
   "Test each address by itself, for example with `curl --resolve`",
   "Ask the visitors to restart their browsers",
   "Renew the certificate once more, and copy it to all three servers",
   "Lower the TTL of the DNS record"
  ],
  "a": [
   0
  ],
  "e": "One in three with three servers means that one is different. `curl -v --resolve shop.example.com:443:203.0.113.12 https://shop.example.com/` sends the request to one address but keeps the name. Do this for each address. The bad one shows the error in place of a date. If the addresses belong to a load balancer, call each server behind it by its own address.",
  "w": [
   "",
   "A new try may reach another server. That looks like a fix, but it's luck.",
   "The new certificate is fine for two visitors in three. Find the server that doesn't send it, and why.",
   "All three addresses are right. One server is wrong."
  ],
  "s": "https://curl.se/docs/manpage.html",
  "from": [
   "support-reports:web-18"
  ]
 },
 {
  "id": "web-19",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A company has a certificate for `*.example.com`. The site `shop.example.com` works. `eu.shop.example.com` shows a name error. Why?",
  "o": [
   "The star stands for one part of the name only",
   "A wildcard works for one site at a time",
   "The certificate was made before the new name existed",
   "`eu` isn't allowed in a certificate"
  ],
  "a": [
   0
  ],
  "e": "`*.example.com` fits `shop.example.com`, but not `eu.shop.example.com`, and not `example.com` either. Add the name to the certificate, or get one for `*.shop.example.com`.",
  "w": [
   "",
   "It works for any number of names, as long as they fit.",
   "For a wildcard, only the form of the name counts, not its age.",
   "Any valid name can be in a certificate."
  ],
  "s": "https://www.rfc-editor.org/rfc/rfc9525.html",
  "from": [
   "support-reports:web-19"
  ]
 },
 {
  "id": "web-20",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A Python script gets `CERTIFICATE_VERIFY_FAILED: unable to get local issuer certificate` in the office. At home it works. The office proxy checks all HTTPS traffic. What is the right fix?",
  "o": [
   "Add the company's root certificate to the ones that Python trusts",
   "Set `verify=False` in the script, because the office network is safe",
   "Ask the owner of the website to renew its certificate",
   "Use `http` instead of `https`"
  ],
  "a": [
   0
  ],
  "e": "Such a proxy opens the traffic and signs it again with the company's own certificate. Browsers on company computers know that certificate, but Python uses its own list. With `requests`, make one file with the normal list (`certifi`) and the company's root, and name it in `verify=` or `REQUESTS_CA_BUNDLE`. A file with only the company's root replaces the list, and then the script fails at home.",
  "w": [
   "",
   "Then the script accepts any certificate, also a fake one. Don't leave that in a customer's code.",
   "The website works from everywhere else.",
   "The data would travel in the clear, and most sites redirect anyway."
  ],
  "s": "https://requests.readthedocs.io/en/latest/user/advanced/",
  "from": [
   "support-reports:web-20"
  ]
 },
 {
  "id": "web-21",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A site's certificate has expired. On one site users can click \"continue anyway\". On another site the browser offers no way around the error. What is the difference?",
  "o": [
   "The second site uses HSTS, which allows no exceptions",
   "The second site has a more expensive kind of certificate",
   "The second site uses a newer version of HTTP",
   "The browser is broken"
  ],
  "a": [
   0
  ],
  "e": "The header `Strict-Transport-Security` tells the browser to use only HTTPS for a set time, and not to let users click past a certificate error. So with HSTS an expired certificate is a full outage. The only way out is to renew it.",
  "w": [
   "",
   "The price of a certificate doesn't change what the browser allows.",
   "The version doesn't matter here.",
   "It does exactly what the site asked for."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security",
  "from": [
   "support-reports:web-21"
  ]
 },
 {
  "id": "web-22",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page takes 4 seconds. In the Timing tab of DevTools, one request shows this. Where do you look?",
  "x": "Queueing                        2 ms\nDNS lookup                      5 ms\nInitial connection             40 ms\nWaiting for server response  3820 ms\nContent download               30 ms",
  "o": [
   "At the server and what it depends on",
   "At the user's Wi-Fi or internet line",
   "At the size of the file",
   "At the DNS server of the user's provider"
  ],
  "a": [
   0
  ],
  "e": "\"Waiting for server response\" is the time to the first byte. It holds one trip over the network plus the server's own work. A new HTTPS connection takes two or three trips, so one trip is shorter than 40 ms here, and nearly all of the 3.8 seconds is the server. Give the app team the time and the request ID.",
  "w": [
   "",
   "A slow network would show in the connection and in the download.",
   "The download took 30 ms.",
   "The lookup took 5 ms."
  ],
  "s": "https://developer.chrome.com/docs/devtools/network/reference",
  "from": [
   "support-reports:web-22"
  ]
 },
 {
  "id": "web-23",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer wants to send you a HAR file. What do you tell them before they do?",
  "o": [
   "It can hold cookies and tokens, so clean it and don't post it publicly",
   "It holds only times and sizes, so any way of sending it is safe",
   "It records the screen, so hide all other windows before you start",
   "It works only while they are online, so they must stay signed in for now"
  ],
  "a": [
   0
  ],
  "e": "Whoever has a valid session cookie may be able to act as the user. Chrome leaves out the cookie and authorization headers by default since version 130, but the body and the address of a request can hold secrets too. Ask them to sign out afterwards, so that the session ends.",
  "w": [
   "",
   "It can hold full requests and replies.",
   "It saves network traffic, not the screen.",
   "It's a saved file. You can study it later."
  ],
  "s": "https://developer.chrome.com/blog/new-in-devtools-130",
  "from": [
   "support-reports:web-23"
  ]
 },
 {
  "id": "web-24",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You see this in `curl -v`. How far did the request get?",
  "x": "* Connected to api.example.com (203.0.113.10) port 443\n* SSL connection using TLSv1.3\n> GET /v1/orders HTTP/1.1\n> Host: api.example.com\n< HTTP/1.1 403 Forbidden",
  "o": [
   "All the way. The server answered, and it refused",
   "To the firewall, which blocks port 443",
   "To TLS, which failed because of the certificate",
   "To DNS, which gave the address of another server"
  ],
  "a": [
   0
  ],
  "e": "Read the first character: `*` is what curl says about the connection, `>` is what you sent, `<` is what came back. The last line with a good result tells you which layers work. Here the network, TLS and the server work. The body of the 403 tells you whether the key, the path or a firewall is the reason.",
  "w": [
   "",
   "Then there would be no TLS line and no answer.",
   "The TLS line shows that it worked.",
   "The server at this address speaks TLS for that name and answers."
  ],
  "s": "https://curl.se/docs/manpage.html",
  "from": [
   "support-reports:web-24"
  ]
 },
 {
  "id": "web-25",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "With `curl -L` and a token, a call to `https://old-api.example.com` ends in `401`. The same token works on `https://api.example.com`. The old address redirects to the new one. Why the 401?",
  "o": [
   "`curl` doesn't send the token on to another host",
   "The token has expired in the meantime",
   "`-L` changes the token, so its signature doesn't fit",
   "The new server doesn't know the old server"
  ],
  "a": [
   0
  ],
  "e": "This is a safety rule: a redirect must not carry your login to a stranger's server. It covers only `Authorization` and `Cookie`. A key in a header of its own, such as `X-Api-Key`, goes along. So call the new address directly. `--location-trusted` sends everything, so use it only if you trust both hosts.",
  "w": [
   "",
   "It works when you call the new address directly.",
   "It only tells `curl` to follow redirects.",
   "Each server only looks at the request in front of it."
  ],
  "s": "https://curl.se/docs/manpage.html",
  "from": [
   "support-reports:web-25"
  ]
 },
 {
  "id": "web-26",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A page on `https://shop.example.com` loads a script from `http://cdn.example.net`. The script never runs, and other things on the page work. Why?",
  "o": [
   "The browser blocks insecure scripts on a secure page",
   "The script is too large for HTTPS",
   "The other site must send CORS headers for every script it serves",
   "`cdn.example.net` has no DNS record"
  ],
  "a": [
   0
  ],
  "e": "This is mixed content. A script that comes in the clear could be changed on the way and then control the page. Browsers block it, while they try pictures over HTTPS instead. Change the address in the page to `https`.",
  "w": [
   "",
   "HTTPS has no limit on the size of a file.",
   "A normal `<script>` tag can load from other sites without them.",
   "Then the message would be about the name."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content",
  "from": [
   "support-reports:web-26"
  ]
 },
 {
  "id": "web-27",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A site shows the right page for `https://shop.example.com`. If you open the server's IP address in the browser, you see a certificate warning and then another site. Is something broken?",
  "o": [
   "No. The server picks the site by the name you ask for",
   "Yes. DNS points to the wrong server, so change the record",
   "Yes. The certificate must list the IP address",
   "Yes. The second site has been hacked"
  ],
  "a": [
   0
  ],
  "e": "The name is sent twice: in the TLS hello (SNI), to choose the certificate, and in the `Host` header, to choose the site. With only an IP address, you get the default site. That's why you test a server before a DNS change with `curl --resolve`, and not with its IP address.",
  "w": [
   "",
   "The name leads to the right page, so DNS is right.",
   "That is rare, and nothing requires it here.",
   "Many sites on one IP address is normal."
  ],
  "s": "https://nginx.org/en/docs/http/configuring_https_servers.html",
  "from": [
   "support-reports:web-27"
  ]
 },
 {
  "id": "web-28",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page fails for one customer. It works for you, and it works for them in a private window. What does the private window rule out, and what is left?",
  "o": [
   "Network and server are fine. Left are cookies, cache and extensions",
   "The browser is fine. Left are the network and the server",
   "Nothing, because a private window uses its own network and DNS servers",
   "The account is fine. Left is the certificate"
  ],
  "a": [
   0
  ],
  "e": "A private window starts without the old cookies and cached files, and usually without extensions. So clear the data of this one site, then turn the extensions off one by one. Ask the customer to sign in there with the same account. Otherwise you haven't tested the account. Each test should split the possible causes in two, and this one costs ten seconds.",
  "w": [
   "",
   "A private window uses the same network and server, so those worked.",
   "In Chrome it uses the same ones. Safari sends the DNS questions another way, but the test still tells you something.",
   "A bad certificate would fail in the private window too."
  ],
  "s": "https://support.google.com/chrome/answer/9845881",
  "from": [
   "support-reports:web-28"
  ]
 },
 {
  "id": "web-29",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A script that uploads a file to an API waits forever about once a day, and nobody notices until morning. The code uses `requests.post(url, data=f)`. What is missing?",
  "o": [
   "A timeout, because `requests` has none unless you set one",
   "A retry, because `requests` never repeats a call that has failed",
   "A larger file limit",
   "A newer version of TLS"
  ],
  "a": [
   0
  ],
  "e": "If the other side stops answering without closing the connection, the client waits. `timeout=(5, 60)` gives 5 seconds to connect and 60 seconds between two pieces of the reply. After a timeout you don't know whether the upload arrived, so check before you send it again.",
  "w": [
   "",
   "The call hasn't failed. It's still waiting, so a retry would never start.",
   "A limit gives an error at once. It doesn't wait forever.",
   "A TLS problem ends in an error message."
  ],
  "s": "https://requests.readthedocs.io/en/latest/user/quickstart/",
  "from": [
   "support-reports:web-29"
  ]
 },
 {
  "id": "web-30",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "One office can't open a website. Everyone else can, and the same people can open it on their phones without Wi-Fi. Which list of causes fits?",
  "o": [
   "The office's DNS, its firewall, or a block of its address",
   "The website's certificate, its database, or a full disk there",
   "The users' passwords, or their browser version",
   "The country's internet connection"
  ],
  "a": [
   0
  ],
  "e": "Ask what is different for the people who fail. Here it's only the network they use. Compare from both places: which IP address the name gives, how far the connection gets, and which status and page come back. A 403 page that names a security product points to a block by that product. The name in the headers alone proves nothing.",
  "w": [
   "",
   "Those would hit everybody.",
   "The same people have no problem on their phones.",
   "Other people in the country can open the site."
  ],
  "s": "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/4xx-client-error/error-403/",
  "from": [
   "support-reports:web-30"
  ]
 },
 {
  "id": "web-31",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer says: \"Our users' passwords are safe. We encrypt them in the database.\" What do you recommend?",
  "o": [
   "Store a slow, salted hash of each password",
   "Encrypt each password twice, with two different keys",
   "Store a fast hash such as SHA-256, so that sign-in stays quick",
   "Keep them readable, but move the database to a private subnet"
  ],
  "a": [
   0
  ],
  "e": "Encryption can be turned back by anyone who has the key. A hash can't. At sign-in, you hash what was typed and compare. A salt is a random value for each password, so two equal passwords don't look equal. Slow methods, such as Argon2id or bcrypt, make every guess expensive.",
  "w": [
   "",
   "Whoever gets the keys still reads every password.",
   "Fast is the problem here. An attacker can then try huge numbers of guesses.",
   "One stolen backup would then be enough to lose all of them."
  ],
  "s": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
  "from": [
   "support-reports:web-31"
  ]
 },
 {
  "id": "web-32",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A partner sends you a price file every day. It isn't secret. But you have to be sure that it comes from them and that nobody changed it. What do you need?",
  "o": [
   "A digital signature that you check with their public key",
   "A file that they encrypt with your public key before they send it",
   "A checksum in a second file, in the same folder",
   "A private link that only the two of you know"
  ],
  "a": [
   0
  ],
  "e": "The partner signs with a private key that only they have. Anyone can check it with the public key. So a signature proves the sender, and that nothing was changed. It doesn't hide the content. When two systems share one secret, an HMAC does a similar job. Most webhooks are signed that way.",
  "w": [
   "",
   "Anyone can encrypt with a public key, so it doesn't prove who sent the file.",
   "Whoever changes the first file can change the second one too.",
   "Links get copied into chats and logs. And a link doesn't show whether the file was changed."
  ],
  "s": "https://csrc.nist.gov/glossary/term/digital_signature",
  "from": [
   "support-reports:web-32"
  ]
 },
 {
  "id": "web-33",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "One call to AWS KMS encrypts at most 4,096 bytes. How does an app protect a 5 GB file with a KMS key?",
  "o": [
   "A data key encrypts the file, and KMS encrypts the data key",
   "It sends the file in pieces of 4,096 bytes, one call for each",
   "It asks AWS for a higher limit in this account",
   "It can't. KMS keys work only for passwords and other small values"
  ],
  "a": [
   0
  ],
  "e": "This is envelope encryption. `GenerateDataKey` returns a new key twice: readable and encrypted. The app encrypts the file with the readable copy, forgets it, and stores the encrypted copy next to the file. To read the file, it asks KMS to decrypt the data key. So the rights on the KMS key decide who can read.",
  "w": [
   "",
   "That would be more than a million calls: slow, expensive and soon throttled.",
   "This is a fixed limit of the call, and large files don't need a higher one.",
   "Large files are the normal case for this method."
  ],
  "s": "https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html",
  "from": [
   "support-reports:web-33"
  ]
 },
 {
  "id": "web-36",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A site now sends different pages to phones and computers, with `Vary: User-Agent`. Since that change, the cache in front of it almost never has a copy ready, and the server is overloaded. Why?",
  "o": [
   "With `Vary`, a cache isn't allowed to store the page at all",
   "Each browser version sends its own text, so copies are rarely used twice",
   "A cache can only tell apart languages and formats, not kinds of browsers",
   "`Vary` shortens the time for which a copy counts as fresh"
  ],
  "a": [
   1
  ],
  "e": "A cache keeps a separate copy for each value of the header that `Vary` names. In `User-Agent`, a browser names itself, its version and its system, so there are far too many values. MDN, Mozilla's web documentation, advises deciding by what a browser can do. One page that adapts to the screen needs only one copy.",
  "w": [
   "Only `Vary: *` means that. With a header name, the cache stores one copy for each value.",
   "",
   "`Vary` can name any request header.",
   "That's the job of `Cache-Control: max-age`. `Vary` only decides which copy fits a request."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  "from": [
   "quiz-2026-12-24:web-36"
  ]
 },
 {
  "id": "web-35",
  "t": "webbase",
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A site behind Cloudflare shows Cloudflare's error 522 to every visitor. The origin server's own monitoring says the web server runs. What should you check first?",
  "o": [
   "Whether a firewall on the origin blocks Cloudflare's IP address ranges",
   "Whether the visitors' DNS resolvers still hold an old answer",
   "Whether the certificate on the origin has expired",
   "Whether the app's code throws an exception on the home page"
  ],
  "a": [
   0
  ],
  "e": "522 means that Cloudflare timed out reaching the origin: no SYN-ACK came back within 19 seconds, or no data came within 90 seconds after the connection opened. Cloudflare names a firewall that blocks its address ranges as the most common cause. Other causes are an overloaded origin and a DNS record in Cloudflare that points to an old origin address.",
  "w": [
   "",
   "The visitors reach Cloudflare, which writes the error page, so their DNS answers work.",
   "A certificate problem at the origin shows as 525 or 526, after the connection is made.",
   "An exception in the app would come back as an HTTP answer, such as a 500. A 522 means that the origin sent nothing in time: no connection, or no data on it."
  ],
  "s": "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/",
  "from": [
   "question-bank-2026-12-23:web-35"
  ]
 }
]);
