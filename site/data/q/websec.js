// Quiz questions, primary topic Attacks and protection. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log, a table or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "sec-01",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Traffic on a shop is ten times higher than normal. Which fact speaks most clearly for an attack?",
  "o": [
   "Almost all requests ask for `/search`, and orders have not risen",
   "The requests come from many different addresses all over the country",
   "The servers' CPU is at 95% and the pages are slow",
   "The number of 200 answers is ten times higher than on other days"
  ],
  "a": [
   0
  ],
  "e": "Compare the traffic with the business. Real visitors open different pages, load pictures and buy something. A flood often hits one expensive page and brings no orders. Before you call it an attack, ask about a sale and about a new app release: a retry loop looks similar.",
  "w": [
   "",
   "Real customers do that too, for example after a newsletter.",
   "That shows the load, not who causes it. A good sale does the same.",
   "Successful pages are what a busy day looks like."
  ],
  "s": "https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/application-layer-attacks.html",
  "from": [
   "support-reports:sec-01"
  ]
 },
 {
  "id": "sec-02",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A website on AWS uses no paid protection. Which DDoS attacks does AWS stop anyway?",
  "o": [
   "The common ones on the network and transport layers",
   "All of them, because AWS checks every single request",
   "None. Without a subscription, there is no protection",
   "Only those against websites that use CloudFront"
  ],
  "a": [
   0
  ],
  "e": "Shield Standard covers the frequent attacks on layers 3 and 4, such as floods of SYN packets. Floods on layer 7 look like visitors. Against those, the customer needs caching, rate limits and AWS WAF. WAF has a managed group of rules against such floods, which costs extra.",
  "w": [
   "",
   "Floods of normal-looking web requests pass, as long as the customer sets up nothing against them.",
   "Shield Standard works for all customers at no extra charge.",
   "CloudFront helps, but the basic protection covers other resources too."
  ],
  "s": "https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html",
  "from": [
   "support-reports:sec-02"
  ]
 },
 {
  "id": "sec-03",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A site sits behind CloudFront. During an attack, the servers behind it are still overloaded. The requests look like `/?x=8f3a`, `/?x=c71b`, `/?x=09de`, and the cache policy includes all query strings. Why doesn't the cache help?",
  "o": [
   "Each random query string looks like a new page to the cache",
   "CloudFront switches its cache off when there is too much traffic",
   "The cache holds only pictures and never holds pages",
   "The attack is over HTTPS, and encrypted pages can't be cached"
  ],
  "a": [
   0
  ],
  "e": "This is called cache busting. With this policy, every new query string is a miss, so CloudFront asks the servers each time. By default, CloudFront leaves query strings out of the cache key. Include only the ones that the page needs, and add a rate limit.",
  "w": [
   "",
   "It doesn't. Serving many requests from the cache is its strength.",
   "It can hold any answer whose headers allow it.",
   "CloudFront ends the encrypted connection itself, so it can cache them."
  ],
  "s": "https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/application-layer-attacks.html",
  "from": [
   "support-reports:sec-03"
  ]
 },
 {
  "id": "sec-05",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "The sign-in page gets 40,000 failed attempts in an hour, from 15,000 addresses, for 30,000 different user names. What is this most likely?",
  "o": [
   "Someone is testing name and password pairs that leaked elsewhere",
   "Someone is guessing the password of one certain person",
   "Many users forgot their passwords after a holiday",
   "A broken app is repeating one sign-in"
  ],
  "a": [
   0
  ],
  "e": "This is credential stuffing. Many people use the same password on several sites, so a few pairs will work. A limit per address or per account hardly helps here, because each one is used only a few times. Ask for a second factor, refuse passwords that are known to have leaked, and check the successful sign-ins of this hour.",
  "w": [
   "",
   "Then you would see one user name with many failures.",
   "People try two or three times, and most of them get in. It wouldn't be 40,000 in one hour.",
   "A loop repeats the same name from the same client."
  ],
  "s": "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html",
  "from": [
   "support-reports:sec-05"
  ]
 },
 {
  "id": "sec-06",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "After a wave of failed sign-ins, a manager says: \"They all failed, so nothing happened.\" What do you check?",
  "o": [
   "Successful sign-ins from the same addresses and hours",
   "The total number of failed sign-ins on the day before",
   "Whether the sign-in page was slow during the wave",
   "The addresses in a public list, to see where they come from"
  ],
  "a": [
   0
  ],
  "e": "A few successes hide among thousands of failures. For every account that was opened: end its sessions, ask for a new password, and look at what was changed. Then tell the manager a number, even if it is zero.",
  "w": [
   "",
   "It shows how unusual the wave was, not if somebody got in.",
   "Speed is a separate problem.",
   "That is interesting, but it doesn't tell you if an account was opened."
  ],
  "s": "https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-password-spray",
  "from": [
   "support-reports:sec-06"
  ]
 },
 {
  "id": "sec-08",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A search box builds its database command like this: `\"SELECT * FROM products WHERE name = '\" + text + \"'\"`. What is the safest fix?",
  "o": [
   "Send the command with a placeholder, and the text as a separate value",
   "Remove every quotation mark from the text before it is used",
   "Limit the text to 50 characters",
   "Check the text in the browser before it is sent"
  ],
  "a": [
   0
  ],
  "e": "With parameters, the database gets the command first and the value second, so the value can never become a command. This protects against SQL injection. Also give the app's database user only the rights that it needs.",
  "w": [
   "",
   "O'Brien can't be found any more, and other tricks still work.",
   "Harmful commands can be shorter than that.",
   "Anyone can send a request without your page."
  ],
  "s": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
  "from": [
   "support-reports:sec-08"
  ]
 },
 {
  "id": "sec-09",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A shop shows customer reviews. One review contains `<script>...</script>`, and it runs in the browser of everyone who reads the page. What went wrong?",
  "o": [
   "The page prints text from strangers without encoding it",
   "The visitors' browsers are too old and miss an update",
   "The shop's certificate has expired",
   "The database was open to the internet"
  ],
  "a": [
   0
  ],
  "e": "This is cross-site scripting. The script runs with the visitor's rights and can act in their name. Encode text when you print it, so that `<` is shown as a character. A content security policy is a second line of defense.",
  "w": [
   "",
   "New browsers run it too. For them, it is part of the page.",
   "That gives a warning page and has nothing to do with the review.",
   "The review came in the normal way, through the form."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
  "from": [
   "support-reports:sec-09"
  ]
 },
 {
  "id": "sec-10",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "An app fetches a preview for any address that a user types. Why is that dangerous on an EC2 instance?",
  "o": [
   "The user can make the server fetch internal addresses",
   "The preview may show a page in the wrong language",
   "The instance needs a public address for each preview",
   "The other website sees how many users the app has"
  ],
  "a": [
   0
  ],
  "e": "This is server-side request forgery. The address `169.254.169.254` gives out the keys of the instance's role, and internal services may answer without a password. Allow only known destinations, and require version 2 of the metadata service.",
  "w": [
   "",
   "That is annoying, but not a danger.",
   "It uses one address, or a NAT gateway, for all of them.",
   "It sees single requests from one server. That is a small matter."
  ],
  "s": "https://aws.amazon.com/blogs/security/defense-in-depth-open-firewalls-reverse-proxies-ssrf-vulnerabilities-ec2-instance-metadata-service/",
  "from": [
   "support-reports:sec-10"
  ]
 },
 {
  "id": "sec-12",
  "t": "websec",
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "In an interview, you have presented a small web app on AWS. The next question is: \"How would you attack it?\" What is a good answer?",
  "o": [
   "Three weak points, each with what stops it today or should stop it",
   "\"It runs on AWS, so it's secure\"",
   "\"I would hire a company to test it\"",
   "A list of all AWS security services"
  ],
  "a": [
   0
  ],
  "e": "Take one from each group: too much traffic (cache, rate limit), sign-ins (second factor, no leaked passwords), and the app itself (check rights on every call, parameters). Say honestly what is still missing and what you would do first.",
  "w": [
   "",
   "AWS secures the cloud. The app, the rights and the settings belong to the customer.",
   "That can be a good step, but it doesn't show how you think.",
   "Names without a danger don't show that you understand the design."
  ],
  "s": "https://top10.owasp.org/2025/",
  "from": [
   "support-reports:sec-12"
  ]
 }
]);
