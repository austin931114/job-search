// Term cards, primary topic Web basics. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "hsts",
  "term": "HSTS",
  "full": "HTTP Strict Transport Security",
  "topic": "webbase",
  "match": [
   "HSTS",
   "Strict-Transport-Security"
  ],
  "short": "A header that tells the browser to use only HTTPS for this site, for a given time.",
  "more": "The browser then changes `http://` to `https://` by itself, and it no longer lets the user click past a certificate warning. The setting stays in the browser until its time is over, even if you remove the header.",
  "ex": "`Strict-Transport-Security: max-age=31536000; includeSubDomains`",
  "vs": "A redirect from HTTP to HTTPS is sent by the server every time. HSTS works before the request leaves the browser.",
  "test": "Start with a short `max-age`. You can undo a mistake only with `max-age=0`, and only for visitors who come back over working HTTPS.",
  "see": [
   "https",
   "certificate"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:hsts"
  ]
 },
 {
  "id": "mixed-content",
  "term": "Mixed content",
  "topic": "webbase",
  "match": [
   "mixed content"
  ],
  "short": "A page that came over HTTPS loads something over plain HTTP. The browser blocks it or changes it to HTTPS.",
  "more": "Scripts, frames and API calls are blocked. Images are usually asked for over HTTPS, and they are missing when that fails.",
  "ex": "After the move to HTTPS, a chart is missing. The console says that the page \"was loaded over HTTPS, but requested an insecure resource\".",
  "test": "Search the page and the database for `http://`.",
  "see": [
   "https",
   "hsts"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:mixed-content"
  ]
 },
 {
  "id": "http2",
  "term": "HTTP/2 and HTTP/3",
  "topic": "webbase",
  "match": [
   "HTTP/2",
   "HTTP/3"
  ],
  "short": "Newer versions of HTTP. They send many requests over one connection at the same time.",
  "more": "HTTP/2 runs over TCP. HTTP/3 runs over QUIC, which uses UDP, so a firewall that blocks UDP port 443 sends browsers back to HTTP/2. Methods, status codes and headers mean the same in all versions. In 2025, 50% of requests to Cloudflare used HTTP/2, 29% HTTP/1.x and 21% HTTP/3.",
  "ex": "`curl -sI --http1.1 https://example.com` checks whether a problem goes away with the old version.",
  "vs": "With HTTP/1.1, a browser opens about six connections to a site and waits in each one.",
  "test": "In developer tools, turn on the column \"Protocol\".",
  "see": [
   "http",
   "tcp",
   "udp"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:http2"
  ]
 },
 {
  "id": "http-redirect",
  "term": "Redirect",
  "topic": "webbase",
  "local": true,
  "match": [
   "HTTP redirect",
   "301",
   "302"
  ],
  "short": "An answer that sends the browser to another address, with a 3xx status and a `Location` header.",
  "more": "301 and 308 are permanent, and browsers may remember them. 302 and 307 are for now. After 301 or 302, a POST often becomes a GET, and the data is gone. 307 and 308 keep the method and the data.",
  "ex": "A form sends a POST to `http://`, gets a 301 to `https://`, and arrives as an empty GET.",
  "vs": "A rewrite happens inside the server, and the browser doesn't see it.",
  "test": "`curl -sIL URL` shows every step.",
  "see": [
   "redirect-loop",
   "http-status-code"
  ],
  "topics": [
   "networking",
   "netdeep",
   "webbase",
   "web",
   "serverless",
   "scripts",
   "websec",
   "deploy",
   "deploytrouble",
   "customers",
   "livecoding",
   "api",
   "deployops",
   "linux",
   "k8s"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-reports:http-redirect"
  ]
 },
 {
  "id": "private-window",
  "term": "Private window",
  "topic": "webbase",
  "match": [
   "private window",
   "incognito"
  ],
  "short": "A browser window that starts without the old cookies and without the saved data of a site.",
  "more": "If a page works there with the same account, the network and the server are fine. The cause is in the browser: a cookie, a stored file or an extension.",
  "ex": "One customer can't sign in. In a private window it works, so you ask them to clear the data of this one site.",
  "vs": "It doesn't change the network or the location. Safari sends the DNS questions of a private window another way, Chrome doesn't.",
  "test": "It costs ten seconds and cuts the possible causes in half. Ask for it early.",
  "see": [
   "cookie",
   "cache-control",
   "har"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:private-window"
  ]
 },
 {
  "id": "password-hash",
  "term": "Password hash",
  "topic": "webbase",
  "match": [
   "password hash",
   "password hashes",
   "salted hash"
  ],
  "short": "A value calculated from a password that can't be turned back. The site stores this value, and not the password.",
  "more": "A salt is a random value for each user, so two equal passwords get different hashes. The method has to be slow, such as Argon2id or bcrypt, so that guessing takes long. SHA-256 alone is too fast.",
  "ex": "At sign-in, the site hashes what was typed and compares the two values.",
  "vs": "Encryption can be turned back by anyone who has the key.",
  "test": "If a site can email you your old password, it doesn't store a hash.",
  "see": [
   "symmetric-encryption"
  ],
  "topics": [
   "webbase",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-reports:password-hash"
  ]
 },
 {
  "id": "symmetric-encryption",
  "term": "Symmetric and asymmetric encryption",
  "topic": "webbase",
  "match": [
   "symmetric encryption",
   "asymmetric encryption"
  ],
  "short": "Symmetric: one secret key locks and unlocks. Asymmetric: a pair of keys, one public and one private.",
  "more": "Symmetric encryption is fast, so it's used for the data. Asymmetric keys solve the problem of how two strangers agree on a key, and they make signatures possible. TLS uses both.",
  "ex": "An AWS KMS key is symmetric by default. An SSH key pair is asymmetric.",
  "vs": "A hash has no key and can't be turned back.",
  "test": "Ask who needs to read it, and who holds which key.",
  "see": [
   "envelope-encryption",
   "digital-signature",
   "session-key"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:symmetric-encryption"
  ]
 },
 {
  "id": "envelope-encryption",
  "term": "Envelope encryption",
  "topic": "webbase",
  "match": [
   "envelope encryption",
   "data key"
  ],
  "short": "A data key encrypts the file, and a second key, for example in AWS KMS, encrypts the data key.",
  "more": "KMS encrypts only up to 4,096 bytes in one call. So it protects the small key, and the app does the rest. The encrypted data key is stored next to the file.",
  "ex": "`GenerateDataKey` returns the new key twice: readable and encrypted.",
  "test": "\"Access denied\" while reading a file from S3? The user may have rights on the file and none on the KMS key.",
  "see": [
   "symmetric-encryption"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:envelope-encryption"
  ]
 },
 {
  "id": "devtools",
  "term": "Developer tools (browser)",
  "topic": "webbase",
  "match": [
   "developer tools",
   "DevTools"
  ],
  "short": "The tools built into a desktop browser that show each request a page makes, with its headers and timing, and every script error.",
  "more": "The Network panel lists the requests and their status codes. The Console shows script errors. Tick Preserve log to keep the list when the page reloads or moves on, and Disable cache to load the page as a first visit would.",
  "ex": "In Chrome, F12 or Ctrl+Shift+I opens them on Windows, and Cmd+Option+I on a Mac. Safari shows them only after you turn on its features for web developers, under Settings, Advanced.",
  "vs": "A HAR file is a saved copy of the Network panel, for someone else to read later.",
  "test": "Look for the first request that failed, not the last one. The later errors often follow from it.",
  "see": [
   "har",
   "private-window",
   "cookie"
  ],
  "topics": [
   "webbase",
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-reports:devtools"
  ]
 },
 {
  "id": "third-party-cookie",
  "term": "Third-party cookie",
  "topic": "webbase",
  "match": [
   "third-party cookie",
   "cross-site cookie"
  ],
  "short": "A cookie that belongs to another site than the one in the address bar, such as a sign-in or chat box placed inside a page.",
  "more": "It can only travel between sites if it is set with `SameSite=None` and `Secure`. Even then, Safari blocks it by default, and Firefox keeps it in a separate cookie jar for each site. As of December 2026, Chrome still sends it by default, but not in an Incognito window or when the user turns it off. In April 2025 Google decided to keep it that way and not add a new prompt.",
  "ex": "A shop at `shop.example` shows a chat box from `chat.example.net`. There, the chat box's cookie is a third-party cookie, so in Safari the chat box forgets who you are.",
  "vs": "A first-party cookie belongs to the site in the address bar. Browsers keep sending those.",
  "test": "Does it fail only in Safari, or only in a private window? Suspect a third-party cookie.",
  "see": [
   "cookie",
   "samesite",
   "session-web"
  ],
  "topics": [
   "webbase",
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:third-party-cookie"
  ]
 },
 {
  "id": "http-413",
  "term": "HTTP 413",
  "topic": "webbase",
  "match": [
   "HTTP 413",
   "413",
   "Content Too Large",
   "Payload Too Large"
  ],
  "short": "The status code that says the request body is larger than the server is willing or able to take.",
  "more": "RFC 9110 calls it Content Too Large. Older texts say Payload Too Large or Request Entity Too Large. Each layer on the way can have its own size limit, and the first one that is too small answers. A REST API in API Gateway refuses bodies over 10 MB, for example.",
  "ex": "Photos of 5 MB upload, and photos of 12 MB fail at once with a 413. The function behind the API never runs.",
  "vs": "A 504 means a gateway waited too long for the server behind it. A 413 is about size, not time.",
  "test": "Find the smallest size that fails. That number often names the layer with the limit.",
  "see": [
   "http-status-code",
   "presigned-url",
   "multipart-upload"
  ],
  "topics": [
   "webbase",
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:http-413"
  ]
 },
 {
  "id": "url-rewrite",
  "term": "Rewrite (URL)",
  "topic": "webbase",
  "match": [
   "rewrite rule",
   "URL rewrite"
  ],
  "short": "A rule on the server or the CDN that answers one address with the content of another, while the browser keeps the address it asked for.",
  "more": "A single-page app needs one. Any address that isn't a real file gets `index.html` with a 200, and the app then draws the right screen. The rule must leave real files alone. If it also catches scripts, a missing script comes back as HTML, and the page fails with a confusing script error.",
  "ex": "A user refreshes `/orders/42`. There's no file with that name, so the rewrite returns `index.html`, and the app shows order 42.",
  "vs": "A redirect sends the browser to a new address, and the address bar changes.",
  "test": "Refresh a page deep inside the app. A 404 or a 403 there often means the rewrite is missing.",
  "see": [
   "http-redirect",
   "spa",
   "amplify"
  ],
  "topics": [
   "webbase",
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-reports:url-rewrite"
  ]
 },
 {
  "id": "origin-request-policy",
  "term": "Origin request policy (CloudFront)",
  "topic": "webbase",
  "match": [
   "origin request policy",
   "AllViewerExceptHostHeader"
  ],
  "short": "The CloudFront setting that says which headers, cookies and query strings of the viewer's request go on to the origin, without adding them to the cache key.",
  "more": "By default, CloudFront sends the path, the body and a few headers of its own, and it leaves out `Authorization` on GET requests. Values in the cache key are sent anyway. The managed policy AllViewerExceptHostHeader sends everything except `Host`. It's meant for origins such as API Gateway and Lambda function URLs, which expect their own name in `Host`.",
  "ex": "An API works when called directly, but returns 401 through CloudFront. Add `Authorization` to this policy or to the cache key.",
  "vs": "The cache policy decides what is in the cache key. A value that is only in this policy reaches the origin but doesn't split the cache, so replies that depend on it must not be cached.",
  "test": "Compare the headers in the origin's log with the ones the browser sent.",
  "see": [
   "cache-key",
   "cloudfront-behavior",
   "cloudfront-origin"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:origin-request-policy"
  ]
 },
 {
  "id": "source-map",
  "term": "Source map",
  "topic": "webbase",
  "match": [
   "source map"
  ],
  "short": "A file that links the packed code a browser runs back to the original files and lines, so an error can point at real names.",
  "more": "For release, build tools squeeze JavaScript into a few very long lines, so a stack trace often names one file and line 1. The browser finds the map through a `sourceMappingURL` comment in the file or a `SourceMap` header, and its developer tools then show the original code.",
  "ex": "The build writes `app.4f2c.js` and, next to it, `app.4f2c.js.map`.",
  "vs": "A stack trace says where the error happened. The source map makes that place readable.",
  "test": "Does the trace name only one huge file at line 1? Ask whether the source maps were published.",
  "see": [
   "stack-trace",
   "devtools"
  ],
  "topics": [
   "webbase",
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:source-map"
  ]
 },
 {
  "id": "vary-header",
  "term": "Vary",
  "topic": "webbase",
  "match": [
   "Vary header",
   "Vary: Accept"
  ],
  "short": "A reply header that names the request headers that changed the reply, so that a cache keeps a separate copy for each value of them.",
  "more": "Send the same `Vary` on every reply for one address. `Vary: *` means that no cache may reuse the reply.",
  "ex": "A site picks the language from `Accept-Language`. It must send `Vary: Accept-Language`, or a shared cache serves one language to everyone.",
  "vs": "`Cache-Control` says how long a copy may be kept. `Vary` says which copies must be kept apart.",
  "test": "`curl -i` prints the reply headers, so you can see whether `Vary` is there and what it lists.",
  "see": [
   "cache-control",
   "cache-key"
  ],
  "topics": [
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "question-bank-2026-12-23:vary-header"
  ]
 }
]);
