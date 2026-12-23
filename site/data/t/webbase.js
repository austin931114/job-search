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
  "more": "HTTP/2 runs over TCP. HTTP/3 runs over QUIC, which uses UDP, so a firewall that blocks UDP port 443 sends browsers back to HTTP/2. Methods, status codes and headers mean the same in all versions.",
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
   "webbase"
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
 }
]);
