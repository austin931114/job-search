// Quiz questions, primary topic Web and mobile apps: the AWS services behind them, and outputs to read. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log or a table.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "webaws-01",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A developer adds the method `POST /refunds` to a REST API in API Gateway. The console's test button returns 200. Callers get 403 \"Missing Authentication Token\". What is the most likely cause?",
  "o": [
   "The change was never deployed to the stage",
   "The callers' tokens have expired",
   "The function behind the method is throttled",
   "The browser blocked the call"
  ],
  "a": [
   0
  ],
  "e": "The test button tests the new version, but callers use the last one that was deployed. Until you deploy it, `POST /refunds` doesn't exist for them, and an unknown path or method gives this odd message.",
  "w": [
   "",
   "An expired token gives a different message. This one appears when API Gateway doesn't know the path or method, or when a call that needs an AWS signature has none.",
   "The request never reached a function. A throttled call gives a 429, a 500 or, on an HTTP API, a 503.",
   "A browser problem shows up as a CORS error in the console, not as a 403 with this text."
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-deploy-api.html",
  "from": [
   "support-interview:webaws-01"
  ]
 },
 {
  "id": "webaws-02",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A signed-in user opens `/orders`, and it works. Then they open `/invoices` and get 403. Five minutes later `/invoices` works, and `/orders` gives 403. The API uses a Lambda authorizer. What is going on?",
  "o": [
   "The user's role changes every five minutes and takes time to apply",
   "The authorizer's answer is cached, and it allows only the first path",
   "The API is throttled and answers every second path with 403",
   "The token expires after five minutes, and the authorizer then refuses it"
  ],
  "a": [
   1
  ],
  "e": "The cached policy is used for all paths with the same token. If the policy names only the first path, the next one is refused until the cache ends. Let the policy cover every path that this user may open.",
  "w": [
   "Nothing in the case says so, and a role change would not swap the two paths.",
   "",
   "Throttling gives 429, not 403.",
   "An expired token would fail on every path, not on one."
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html",
  "from": [
   "support-interview:webaws-02"
  ]
 },
 {
  "id": "webaws-03",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The route requires the scope `orders/read`. The user is signed in, but the API refuses the call. This is the middle part of the token that the app sends. What is wrong?",
  "x": "{\n  \"sub\": \"a1b2c3\",\n  \"iss\": \"https://cognito-idp.us-east-1.amazonaws.com/us-east-1_AbCdEf\",\n  \"aud\": \"3n4example\",\n  \"token_use\": \"id\",\n  \"exp\": 1893456000\n}",
  "o": [
   "The token comes from the wrong service, as `iss` shows",
   "The signature is broken, and the API rejects the token",
   "The app sends the ID token, not the access token",
   "The user's account is missing in the user pool"
  ],
  "a": [
   2
  ],
  "e": "`token_use` says `id`, and there is no `scope` in it. The ID token tells the app who signed in. The access token is the one that says what the caller may do.",
  "w": [
   "`iss` shows a Cognito user pool, as expected.",
   "Nothing here says so. The signature is in the third part of the token.",
   "",
   "They signed in, and `sub` is their user ID."
  ],
  "s": "https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html",
  "from": [
   "support-interview:webaws-03"
  ]
 },
 {
  "id": "webaws-04",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "One customer of your REST API gets 429 near the end of each month. All other customers are fine, and the servers are quiet. What do you check first?",
  "o": [
   "The CPU load of the servers at the end of the month",
   "The certificate of the API and its expiry date",
   "The CORS settings for the customer's domain",
   "The quota in the customer's usage plan"
  ],
  "a": [
   3
  ],
  "e": "A usage plan can limit calls per second and also calls per day, week or month, for each API key. \"One customer, end of the month\" fits a used-up quota.",
  "w": [
   "They are quiet, and a busy server gives slow answers or 5xx errors, not a 429 for one customer.",
   "A bad certificate would stop everybody, and there would be no status code at all.",
   "CORS problems don't start near the end of a month, and they don't give a 429.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html",
  "from": [
   "support-interview:webaws-04"
  ]
 },
 {
  "id": "webaws-05",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Callers of a function get errors. The Errors metric is 0, and there are no new log lines for the failed calls. Which metric do you open next?",
  "o": [
   "Throttles",
   "Duration",
   "Memory used",
   "Errors, for a longer period"
  ],
  "a": [
   0
  ],
  "e": "Lambda refused the calls before the code started. Those show up in Throttles, not in Errors and not in the log. Then compare the concurrency with the limits of the function and of the account.",
  "w": [
   "",
   "It counts only calls that ran. These left no log line, so they probably never started.",
   "Same problem: a call that never ran used no memory.",
   "It would still be 0, because refused calls aren't counted as errors."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html",
  "from": [
   "support-interview:webaws-05"
  ]
 },
 {
  "id": "webaws-06",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A function in a VPC fails on every call. What does this log tell you?",
  "x": "START RequestId: 8c1f2e90 Version: 42\nsettings loaded in 38 ms\nconnecting to 10.0.2.15:5432\n8c1f2e90 Task timed out after 30.00 seconds\nREPORT RequestId: 8c1f2e90 Duration: 30000.00 ms  Billed Duration: 30000 ms  Memory Size: 512 MB  Max Memory Used: 74 MB",
  "o": [
   "It needs more memory than the 512 MB it has",
   "It waits for a database that does not answer",
   "Its own code is too slow for a limit of 30 seconds",
   "The database refused the password of the function"
  ],
  "a": [
   1
  ],
  "e": "Silence until the time is up usually means that packets get lost on the way, for example because the database's security group doesn't allow the function's. \"Refused\" or \"wrong password\" would come back at once. In the newer log style, the line with \"Task timed out\" is gone, and the REPORT line ends with `Status: timeout`.",
  "w": [
   "It used 74 of 512 MB.",
   "",
   "Everything before the connection took 38 ms.",
   "Then there would be an answer, and an error message right away."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html",
  "from": [
   "support-interview:webaws-06"
  ]
 },
 {
  "id": "webaws-07",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Files uploaded to S3 start a function. Last week, 14 files were never processed, and nobody saw an error. What most likely happened?",
  "o": [
   "S3 deleted the 14 files after the function had failed on them",
   "The events are still waiting in a queue and will run next week",
   "Lambda dropped the events after three failed tries",
   "The function's role is not allowed to write its logs to CloudWatch"
  ],
  "a": [
   2
  ],
  "e": "S3 calls the function without waiting for it. Lambda tries such an event three times in all, and then drops it, unless there is a dead-letter queue or a failure destination. Add one, with an alarm.",
  "w": [
   "S3 doesn't delete a file because a function failed.",
   "Lambda gives up after its retries, or after six hours at most by default.",
   "",
   "Then log lines are missing, but the files would still be processed."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html",
  "from": [
   "support-interview:webaws-07"
  ]
 },
 {
  "id": "webaws-08",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A function reads from an SQS queue. Its timeout is 30 seconds, and the queue's visibility timeout is 30 seconds too. Some orders are handled twice. What do you change?",
  "o": [
   "Lower the visibility timeout to 10 seconds",
   "Turn off the dead-letter queue, which sends the orders back",
   "Raise the function's memory to make it end sooner",
   "Raise the visibility timeout to 180 seconds"
  ],
  "a": [
   3
  ],
  "e": "When the visibility timeout ends, the message shows up again, although the first worker may still be busy with it. So this timeout must be much longer than the function's timeout. AWS suggests six times, here 180 seconds. The function should also be safe to run twice, because a standard queue may deliver a copy anyway.",
  "w": [
   "Then messages come back even sooner, and more of them are handled twice.",
   "It only collects messages that failed too often. It doesn't cause copies.",
   "It may make the function faster, but a slow call can still be running when the queue's 30 seconds are over.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html",
  "from": [
   "support-interview:webaws-08"
  ]
 },
 {
  "id": "webaws-09",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Lambda takes 10 messages from a queue. Number 7 fails, and the function throws an error. What happens to the other nine?",
  "o": [
   "All ten come back to the queue for a new try",
   "Only number 7 comes back, and the others are done",
   "All ten are deleted from the queue",
   "Number 7 goes straight to the dead-letter queue"
  ],
  "a": [
   0
  ],
  "e": "By default the batch succeeds or fails as a whole. Turn on partial batch responses and return the IDs of the failed messages. Then only those come back. With a FIFO queue, stop at the first failure and return the later ones too.",
  "w": [
   "",
   "That needs partial batch responses. It isn't the default.",
   "Lambda deletes a batch only when the function succeeds.",
   "It goes there only after it has failed as often as the queue allows."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html",
  "from": [
   "support-interview:webaws-09"
  ]
 },
 {
  "id": "webaws-10",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You remove a user from the Cognito group `admins`. Half an hour later they can still open the admin page. Why?",
  "o": [
   "Cognito needs up to a day to update its groups",
   "Their token still contains the old group",
   "The browser still shows the admin page from its cache",
   "Groups in Cognito have no effect on what a user may open"
  ],
  "a": [
   1
  ],
  "e": "A token isn't updated after it's made. The old group stays valid until the token expires. For quick changes, use short lifetimes. Signing the user out isn't enough, because an API that checks only the signature and the time still accepts the old token.",
  "w": [
   "The group changes at once. The old token is what stays.",
   "",
   "A cached page could show, but its calls to the API would fail.",
   "They do, when the app or the API reads the group from the token."
  ],
  "s": "https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html",
  "from": [
   "support-interview:webaws-10"
  ]
 },
 {
  "id": "webaws-11",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page on CloudFront fails. These are the headers of the reply. Who refused the request?",
  "x": "HTTP/2 403\ncontent-type: application/xml\nserver: AmazonS3\nx-cache: Error from cloudfront\nvia: 1.1 1026589cc7887e7a0dc7827b4example.cloudfront.net (CloudFront)",
  "o": [
   "CloudFront, because of `x-cache: Error from cloudfront`",
   "The browser",
   "S3. CloudFront only passed the answer on",
   "The DNS server"
  ],
  "a": [
   2
  ],
  "e": "`server: AmazonS3` and the XML body point to S3. Check that the file exists, then the bucket policy and the Origin Access Control.",
  "w": [
   "That line only says that the reply was an error. `server: AmazonS3` says who made it.",
   "A browser asks. It doesn't answer, so a status code never comes from it.",
   "",
   "DNS turns a name into an address. It doesn't answer with HTTP."
  ],
  "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-403-permission-denied.html",
  "from": [
   "support-interview:webaws-11"
  ]
 },
 {
  "id": "webaws-12",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Search works when you call the server directly. Through CloudFront, every search shows the same results, whatever people type. What is the likely cause?",
  "o": [
   "The search service is overloaded and returns the same list",
   "The user's browser is too old and keeps the first result",
   "The certificate of the site doesn't match the CloudFront domain",
   "The cache key leaves out the query string"
  ],
  "a": [
   3
  ],
  "e": "CloudFront gives the same copy to every request with the same cache key. If `?q=shoes` isn't in the key, \"shoes\" and \"hats\" look the same to it. Add the search word to the key, or turn caching off for this path and pass the query string on to the server.",
  "w": [
   "It answers correctly when you call it directly.",
   "It happens to everyone, and only through CloudFront.",
   "Then the page wouldn't open at all.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html",
  "from": [
   "support-interview:webaws-12"
  ]
 },
 {
  "id": "webaws-13",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A React site is on S3 behind CloudFront. The home page works, and links work. Pressing refresh on `/dashboard` gives 403. How do you fix it?",
  "o": [
   "Answer 403 and 404 with `/index.html` and status 200",
   "Make the bucket public for visitors who open `/dashboard`",
   "Upload the site again, because files are missing in S3",
   "Clear the old 403 from the CloudFront cache"
  ],
  "a": [
   0
  ],
  "e": "The page `/dashboard` exists only inside the JavaScript. On a refresh, the browser asks the server for it, and S3 has no such file. The rewrite sends the app itself, which then shows the right page. It counts for the whole distribution, so errors of an API behind it change too.",
  "w": [
   "",
   "The file `/dashboard` still doesn't exist, and now everybody can read the bucket.",
   "The files are fine. There is no file with that name, and there never was.",
   "It would ask S3 again and get the same 403."
  ],
  "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-response-code.html",
  "from": [
   "support-interview:webaws-13"
  ]
 },
 {
  "id": "webaws-14",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Right after a release, some users see a white page. Their Network panel shows 404 for a file named `app.3f9a1c.js`. What happened?",
  "o": [
   "The code of the new release has an error, so the browser cannot run it",
   "Their HTML is old, so it asks for a script that the release deleted",
   "Their internet is too slow to load the script in time",
   "The API is down, so the page has no data to show"
  ],
  "a": [
   1
  ],
  "e": "The HTML came from a cache and still names the old script. Keep the old files for a while after a release, and let browsers check the HTML each time with `Cache-Control: no-cache`.",
  "w": [
   "Then the script would load and fail with a red error, not with a 404.",
   "",
   "A slow line gives a slow page, not a 404.",
   "A 404 for a script comes from the web server, not from the API."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  "from": [
   "support-interview:webaws-14"
  ]
 },
 {
  "id": "webaws-15",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A script makes download links that should work for 24 hours. They stop after about one hour with an \"expired\" error. Why?",
  "o": [
   "S3 allows links to live for only one hour, whatever you ask for",
   "The files were deleted an hour after the script had run",
   "The links were signed with temporary credentials",
   "The user's clock is wrong and makes the links seem too old"
  ],
  "a": [
   2
  ],
  "e": "A presigned URL can't live longer than the credentials that signed it. A role gives credentials for a limited time, often one hour. Make the link when the user asks for it.",
  "w": [
   "A link can live for up to seven days when it's signed with long-term keys.",
   "Then the error would be \"not found\" or \"access denied\", not \"expired\".",
   "",
   "S3 uses its own clock for this check."
  ],
  "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html",
  "from": [
   "support-interview:webaws-15"
  ]
 },
 {
  "id": "webaws-16",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "An API with a Lambda function behind it takes small files. An 8 MB file fails, although API Gateway accepts up to 10 MB. What is the best fix?",
  "o": [
   "Raise the function's memory, so that a file of 8 MB fits into one call",
   "Raise the function's timeout, so that the upload can finish",
   "Send the file again with retries and a growing wait",
   "Give the app a presigned URL, so that it uploads straight to S3"
  ],
  "a": [
   3
  ],
  "e": "Lambda accepts at most 6 MB in a normal call and API Gateway 10 MB (both as of December 2026), and a binary file grows by a third on its way there. The smallest limit on the path wins. Large files belong in S3, and the function gets only the name of the file.",
  "w": [
   "The size limit of a call doesn't grow with memory.",
   "The call is refused because of its size, before time matters.",
   "It fails for the same reason each time.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html",
  "from": [
   "support-interview:webaws-16"
  ]
 },
 {
  "id": "webaws-17",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A user saves a new name. The page reloads and shows the old name. A second later it's right. The data is in DynamoDB. What is the most likely reason?",
  "o": [
   "The read used the default mode, which may return old data",
   "The write failed and the table kept the old name",
   "The table has no index for names, which makes reads slow",
   "Two users have the same name, and the page showed the other one first"
  ],
  "a": [
   0
  ],
  "e": "By default DynamoDB reads are eventually consistent. For this one screen, ask for a strongly consistent read, or show the name that the user just typed. A global secondary index can't do strongly consistent reads.",
  "w": [
   "",
   "Then the new name wouldn't appear a second later.",
   "A missing index makes a search slow or impossible, not old.",
   "The record is found by its key, not by the name."
  ],
  "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html",
  "from": [
   "support-interview:webaws-17"
  ]
 },
 {
  "id": "webaws-18",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The page calls an HTTP API and gets this error. The same call works in curl. What do you check first?",
  "x": "Access to fetch at 'https://api.example.com/orders' from origin\n'https://shop.example.com' has been blocked by CORS policy: Response to\npreflight request doesn't pass access control check:\nIt does not have HTTP ok status.",
  "o": [
   "Whether the user signed in with the right password",
   "Whether the OPTIONS request is refused with a 401 or 403",
   "Whether a slow database makes the call end in a 504",
   "Whether the `Access-Control-Allow-Origin` header has a typing error"
  ],
  "a": [
   1
  ],
  "e": "The browser asks first with OPTIONS, and that request carries no token. If an authorizer covers all routes, OPTIONS gets a 401 or 403. Add an OPTIONS route without sign-in.",
  "w": [
   "The browser never got as far as sending the real call.",
   "",
   "A slow database can't fail a preflight that never reaches it.",
   "Then the text would name that header. This one says that the status is bad."
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html",
  "from": [
   "support-interview:webaws-18"
  ]
 },
 {
  "id": "webaws-19",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A Python function worked for months. To save money, the team switched it from x86 to Arm. Now it fails when it starts, in a library that contains compiled code. What is the fix?",
  "o": [
   "Give the function more memory",
   "Move the function out of its VPC",
   "Build the package again for Arm on Linux",
   "Raise the timeout"
  ],
  "a": [
   2
  ],
  "e": "Compiled libraries are made for one kind of processor and one system. Pure Python code runs on both, but the compiled parts must be built for the one you chose.",
  "w": [
   "It fails while loading the library, before memory matters.",
   "Loading a library from the package needs no network.",
   "",
   "The error comes at once, not after a wait."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/python-package.html",
  "from": [
   "support-interview:webaws-19"
  ]
 },
 {
  "id": "webaws-20",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "About one request in three fails. What do these lines from the load balancer's log tell you?",
  "x": "time | path | status | target | target status\n10:15:01 | /orders | 200 | 10.0.1.12 | 200\n10:15:01 | /orders | 200 | 10.0.2.31 | 200\n10:15:02 | /orders | 502 | 10.0.3.8 | -\n10:15:04 | /cart | 200 | 10.0.1.12 | 200\n10:15:05 | /cart | 502 | 10.0.3.8 | -\n10:15:07 | /orders | 200 | 10.0.2.31 | 200",
  "o": [
   "The path `/orders` is broken on each of the servers",
   "All three servers are overloaded",
   "The clients send bad requests, which get a 502",
   "The server 10.0.3.8 gives no valid answer"
  ],
  "a": [
   3
  ],
  "e": "Every 502 went to the same target, and the dash means that no valid reply came back: the server refused or cut the connection, or sent something broken. Silence until the time is up would be a 504. Remove it, so that users are fine. Then find out why the health check didn't notice.",
  "w": [
   "It works on the other two servers, and `/cart` fails too.",
   "The other two answer every request with 200.",
   "Then the reply would be a 400, not a 502.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html",
  "from": [
   "support-interview:webaws-20"
  ]
 },
 {
  "id": "webaws-21",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The app says \"too many connections\". This is what the Postgres database reports. What is the likely cause?",
  "x": "connections by state\nstate | count\nactive | 3\nidle | 12\nidle in transaction | 82",
  "o": [
   "The app doesn't finish its transactions, so they stay open",
   "The database has too much work, so connections pile up at peak times",
   "The disk is full, so transactions cannot finish",
   "The connection limit is too low for the number of users of the app"
  ],
  "a": [
   0
  ],
  "e": "\"Idle in transaction\" means that somebody started a transaction and then did nothing. Look for code that skips the commit or the rollback after an error. A higher limit would only delay the problem.",
  "w": [
   "",
   "Only 3 queries are running.",
   "Then writes would fail with a message about space.",
   "82 of 97 connections sit in an open transaction. A higher limit only gives the leak more room."
  ],
  "s": "https://www.postgresql.org/docs/current/monitoring-stats.html",
  "from": [
   "support-interview:webaws-21"
  ]
 },
 {
  "id": "webaws-22",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A page takes five seconds. You time one request with curl. Where do you look next?",
  "x": "step | seconds since the start\nname lookup | 0.004\nconnected | 0.021\nTLS finished | 0.058\nfirst byte | 4.912\ntotal | 4.930",
  "o": [
   "At the DNS settings and the name servers",
   "At the server's log or a trace of this request",
   "At the size of the download and the user's bandwidth",
   "At the certificate and the TLS settings"
  ],
  "a": [
   1
  ],
  "e": "Between \"TLS finished\" and \"first byte\", the server is thinking. That took almost five seconds, so the network is fine and the work on the server is slow. Open a trace or the log of this request, and then look at its slowest query.",
  "w": [
   "The name was found in 4 milliseconds.",
   "",
   "After the first byte, the rest arrived in 18 milliseconds.",
   "The secure connection was ready after 58 milliseconds."
  ],
  "s": "https://curl.se/docs/manpage.html",
  "from": [
   "support-interview:webaws-22"
  ]
 },
 {
  "id": "webaws-23",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A Standard workflow has five steps. Step 3 charges the card, and step 4 failed for 200 orders. You fixed the function behind step 4. How do you continue without charging anyone twice?",
  "o": [
   "Start the 200 workflows again with the same input",
   "Delete the runs that failed in step 4",
   "Use redrive to go on from the failed step",
   "Wait until Step Functions tries again the next day"
  ],
  "a": [
   2
  ],
  "e": "Redrive works for Standard workflows within 14 days. It uses the workflow as it was, so a change to the workflow itself needs a new run. Finished steps aren't repeated. The failed step runs again from its beginning, so that one must be safe to repeat.",
  "w": [
   "That runs step 3 again and charges the card a second time.",
   "Then the orders are paid but never finished.",
   "",
   "It doesn't. After its retries, a failed run stays failed."
  ],
  "s": "https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html",
  "from": [
   "support-interview:webaws-23"
  ]
 },
 {
  "id": "webaws-24",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "An EventBridge rule should start a function for each new order. The rule's metrics show that it matched, but the function never ran. What do you check first?",
  "o": [
   "Whether the event has the right fields for the rule",
   "Whether the EventBridge bus is in the right Region",
   "Whether the function has enough memory for the event",
   "Whether EventBridge may call the function"
  ],
  "a": [
   3
  ],
  "e": "The event was matched, so the problem is between the rule and its target. EventBridge needs permission to call the function, from the function's own policy or from a role on the target. A dead-letter queue on the target keeps such events for you.",
  "w": [
   "The rule matched, so the event is fine.",
   "The rule saw the event, so it's on the right bus.",
   "It never started.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html",
  "from": [
   "support-interview:webaws-24"
  ]
 },
 {
  "id": "webaws-25",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A new app sends password emails with Amazon SES. The team gets them, and customers don't. What is the most likely reason?",
  "o": [
   "The SES account is still in the sandbox",
   "The customers' mailboxes are full and refuse new emails",
   "The app's TLS certificate has expired",
   "SES needs a week to warm up before it sends to customers"
  ],
  "a": [
   0
  ],
  "e": "A new SES account starts in the sandbox. It sends only to addresses or domains that you've verified, and at most 200 emails in 24 hours. Ask for production access in the Region you use.",
  "w": [
   "",
   "That may happen to one person, not to all customers at once.",
   "Then the team wouldn't get the emails either.",
   "There's no such waiting time. The sandbox ends when AWS approves your request."
  ],
  "s": "https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html",
  "from": [
   "support-interview:webaws-25"
  ]
 },
 {
  "id": "webaws-26",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "An SNS topic should send orders to an SQS queue. SNS shows that messages are published, but the queue stays empty. What do you check first?",
  "o": [
   "The visibility timeout of the SQS queue",
   "The topic's permission in the queue's policy",
   "The dead-letter queue of the worker that reads the orders",
   "The size of the messages and the limit of the topic"
  ],
  "a": [
   1
  ],
  "e": "SNS may write to the queue only if the queue's own policy allows it. If the queue is encrypted with your own KMS key, SNS also needs the right to use that key.",
  "w": [
   "It matters only after a message has arrived.",
   "",
   "Nothing arrived, so nothing can have failed there.",
   "A message that is too large is refused when you publish it, and SNS shows that these were published."
  ],
  "s": "https://docs.aws.amazon.com/sns/latest/dg/subscribe-sqs-queue-to-sns-topic.html",
  "from": [
   "support-interview:webaws-26"
  ]
 },
 {
  "id": "webaws-27",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Two sensors go offline and come back every few seconds, always in turn. All others are fine. The disconnect events say `DUPLICATE_CLIENTID`. What happened?",
  "o": [
   "Their batteries are empty, so they drop out in turn",
   "The network is too slow, so messages arrive twice",
   "Both use the same client ID, so each one cuts off the other",
   "Their certificates have expired, so the server refuses their client IDs"
  ],
  "a": [
   2
  ],
  "e": "AWS IoT Core allows one connection for each client ID. When a second device connects with the same ID, the first is cut off, connects again and cuts off the second. Give each device its own ID.",
  "w": [
   "Then they would stay offline.",
   "That gives `CONNECTION_LOST` or a keep-alive timeout, not a duplicate ID.",
   "",
   "Then they couldn't connect at all."
  ],
  "s": "https://docs.aws.amazon.com/iot/latest/developerguide/life-cycle-events.html",
  "from": [
   "support-interview:webaws-27"
  ]
 },
 {
  "id": "webaws-28",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Push messages reach Android phones, but iPhones got none since yesterday. Nothing was released. What do you check first?",
  "o": [
   "Whether the text of the messages is too long for the phones",
   "Whether the iPhone users are connected to the internet",
   "Whether the SNS topic was deleted yesterday",
   "Whether the Apple certificate or key is still valid"
  ],
  "a": [
   3
  ],
  "e": "Android and Apple have separate push services, and each needs its own credentials. A push certificate for Apple expires after a year, and a certificate or key can also be revoked. When one platform stops on one day, look there first.",
  "w": [
   "Android phones still get it.",
   "It would not stop for all iPhones on the same day.",
   "Then Android phones would get nothing either.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/sns/latest/dg/sns-apple-authentication-methods.html",
  "from": [
   "support-interview:webaws-28"
  ]
 },
 {
  "id": "webaws-29",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A GraphQL call to AppSync returns 200, but one part of the screen stays empty. Where do you look first?",
  "o": [
   "In the reply's body, for a list called `errors`",
   "In the status codes of the other calls",
   "In the user's DNS settings",
   "In the timeout setting of the function behind it"
  ],
  "a": [
   0
  ],
  "e": "GraphQL can answer with part of the data. The failed field is `null`, and `errors` says why, for example that this user may not read it. If there's no such list, the resolver may be missing. So watch the body, not only the status.",
  "w": [
   "",
   "The status is 200 even when one field failed.",
   "The call worked, so the name was found.",
   "A timeout would be listed in the reply too, so read that first."
  ],
  "s": "https://docs.aws.amazon.com/appsync/latest/devguide/troubleshooting-and-common-mistakes.html",
  "from": [
   "support-interview:webaws-29"
  ]
 },
 {
  "id": "webaws-30",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Two calls come from the same page. The first works, and the second fails. What is the difference that matters?",
  "x": "POST /orders      -> 201\ncontent-type: application/json\n{\"item\": 17, \"count\": 2}\n\nPUT /orders/42    -> 415\ncontent-type: text/plain;charset=UTF-8\n{\"item\": 17, \"count\": 3}",
  "o": [
   "The count of 3 is higher than the server allows",
   "The content type says text instead of JSON",
   "The server doesn't allow a PUT for this path",
   "The user isn't signed in for the second call"
  ],
  "a": [
   1
  ],
  "e": "415 means \"I don't accept this kind of data\". The body is JSON, but its label says text. Set `content-type: application/json` in the code of the second call.",
  "w": [
   "A wrong value would give a 400 or 422 with a message about it.",
   "",
   "That would be a 405.",
   "That would be a 401."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/415",
  "from": [
   "support-interview:webaws-30"
  ]
 },
 {
  "id": "webaws-31",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A database password was changed. Since then, some calls of a function fail to sign in, and others work. After a few hours, all is well. Why?",
  "o": [
   "The database accepts both passwords in turn until the change is complete",
   "The new password has a typing error in the settings of the function",
   "The older copies of the function still use the old password",
   "The network loses some of the passwords on the way"
  ],
  "a": [
   2
  ],
  "e": "Code outside the handler runs once for each copy of the function, and its results stay in memory. New copies read the new password. On a sign-in error, read the secret again and try once more.",
  "w": [
   "It accepts only the new one.",
   "Then every new copy would fail, and it wouldn't heal by itself.",
   "",
   "A network problem would give a timeout, not a failed sign-in."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
  "from": [
   "support-interview:webaws-31"
  ]
 },
 {
  "id": "webaws-32",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Traffic to your function hasn't changed, but since this morning its calls are throttled. Nobody touched it. What could have happened?",
  "o": [
   "Somebody published a new version with a lower limit",
   "The function has so much memory that fewer copies may run",
   "The function's timeout is too short for this morning's calls",
   "Another function uses up the shared concurrency"
  ],
  "a": [
   3
  ],
  "e": "All functions of an account in the same Region share one limit, 1,000 by default. A busy import job can take it all. Reserve a share for the function that matters, and put a ceiling on the import job.",
  "w": [
   "A new version doesn't lower the limit.",
   "Memory has no effect on how many copies may run.",
   "That makes calls fail with `Task timed out`. It doesn't throttle them.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html",
  "from": [
   "support-interview:webaws-32"
  ]
 },
 {
  "id": "webaws-33",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "You switch a function URL from the auth type NONE to AWS_IAM. Now curl gets 403, and the function's log shows nothing. Why?",
  "o": [
   "The request must now be signed with AWS credentials",
   "The function crashes at the start, before it writes a log line",
   "The URL changes when you change the setting",
   "curl can't send requests over HTTPS to Lambda"
  ],
  "a": [
   0
  ],
  "e": "With AWS_IAM, Lambda checks the signature and the permission before it starts your code. A plain curl call isn't signed, so it's refused at the door.",
  "w": [
   "",
   "A crash leaves a log line. Here the code never ran.",
   "The address stays the same.",
   "It can, and it worked before the change."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html",
  "from": [
   "support-interview:webaws-33"
  ]
 },
 {
  "id": "webaws-34",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A function reads changes from a DynamoDB stream. One bad record makes it fail, and now no newer changes are handled. What do you set up?",
  "o": [
   "A longer timeout, so the function can finish the record",
   "A retry limit and a queue for the failures",
   "A second function on the same stream to share the work",
   "A bigger table with more capacity for its stream"
  ],
  "a": [
   1
  ],
  "e": "A stream is read in order, so by default the bad record is tried again until it's a day old, and everything behind it in the same part of the stream (a shard) waits. Limit the retries, let Lambda split the batch, and send a note about each failure to a queue. The note names the place in the stream, not the data.",
  "w": [
   "The record is bad. More time doesn't make it good.",
   "",
   "It would stop at the same record.",
   "The size of the table has nothing to do with it."
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html",
  "from": [
   "support-interview:webaws-34"
  ]
 },
 {
  "id": "webaws-35",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "After the cache was restarted, the database went down under the load, and the site with it. What would have softened this best?",
  "o": [
   "Giving all entries the same expiry time, so they stay in step",
   "Making the cache big enough for more entries",
   "Letting one request refill an entry while the others wait",
   "Sending all requests to the database for a while"
  ],
  "a": [
   2
  ],
  "e": "An empty cache sends every request to the database at once. Refill slowly, let one request do the work while the others wait, and know in advance if the database can live without the cache. Spread out the expiry times too, so that the entries don't all run out in the same moment.",
  "w": [
   "Then they all run out in the same moment, and it happens again.",
   "It's empty after a restart, whatever its size.",
   "",
   "That's exactly what brought it down."
  ],
  "s": "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies",
  "from": [
   "support-interview:webaws-35"
  ]
 },
 {
  "id": "webaws-36",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A script writes 25 items to DynamoDB in one batch. The call succeeds, but three items are missing. What did the script ignore?",
  "o": [
   "The item count that the table shows after the call",
   "The order of the items within the batch",
   "A missing permission for three of the items",
   "The unprocessed items in the reply"
  ],
  "a": [
   3
  ],
  "e": "A batch write can finish in part, for example when the table is throttled. The reply lists what wasn't written. Send those items again, with growing waits.",
  "w": [
   "It's updated only about every six hours, so it's no proof either way.",
   "Order has no effect on whether an item is written.",
   "Then the whole call would have been refused, not three items.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html",
  "from": [
   "support-interview:webaws-36"
  ]
 },
 {
  "id": "webaws-37",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "In API Gateway, Latency is 900 ms and IntegrationLatency is 100 ms. What does that tell you?",
  "o": [
   "API Gateway's own steps take 800 ms",
   "Your backend takes 900 ms to answer API Gateway",
   "The user's phone takes 800 ms to load the reply",
   "The two numbers must be wrong if they differ"
  ],
  "a": [
   0
  ],
  "e": "Latency covers everything from the moment API Gateway gets the request to its reply. IntegrationLatency is only the wait for the backend. The difference of 800 ms is often a slow Lambda authorizer.",
  "w": [
   "",
   "It takes 100 ms. That's what IntegrationLatency measures.",
   "Neither number includes the way to the phone.",
   "They measure different things, so they may differ."
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html",
  "from": [
   "support-interview:webaws-37"
  ]
 },
 {
  "id": "webaws-38",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A live price page on a WebSocket API stops updating after some quiet time. A page refresh fixes it. What do you add to the app?",
  "o": [
   "More memory for the function that sends the prices",
   "A small message every few minutes and a reconnect",
   "A longer timeout for connections in the browser's settings",
   "A second WebSocket API that takes over after some time"
  ],
  "a": [
   1
  ],
  "e": "API Gateway closes a WebSocket connection after 10 minutes without a message, and after two hours in any case. So the app must send a sign of life and must also be able to connect again.",
  "w": [
   "The connection closes because nobody sends anything. Memory doesn't change that.",
   "",
   "The limit is on the API's side.",
   "It would close quiet connections as well."
  ],
  "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html",
  "from": [
   "support-interview:webaws-38"
  ]
 },
 {
  "id": "webaws-39",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A user changes the number at the end of `/orders/1041` to `1042` and sees another customer's order. They're signed in correctly. What is missing?",
  "o": [
   "A longer password and a second factor at sign-in",
   "HTTPS for each page that shows customer data",
   "A check on the server of who owns the order",
   "A long random order number that is hard to guess"
  ],
  "a": [
   2
  ],
  "e": "The server checked who the user is, but not what is theirs. Every request for a record needs that second check. Treat such a report as urgent, because it shows real customer data.",
  "w": [
   "The user is signed in with their own account. No password was guessed.",
   "It protects the data on the way. It doesn't decide who may see an order.",
   "",
   "It makes guessing harder, but anyone with the link would still get in."
  ],
  "s": "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/IDOR",
  "from": [
   "support-interview:webaws-39"
  ]
 },
 {
  "id": "webaws-40",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A developer pushed an AWS access key to a public repository ten minutes ago. What comes first?",
  "o": [
   "Delete the commit",
   "Look in CloudTrail at what the key did",
   "Make the repository private",
   "Switch the key off"
  ],
  "a": [
   3
  ],
  "e": "First make the key useless. Then give the app a role in place of a key, and read in CloudTrail what the key did. Then the old commit can't hurt anyone, but sessions that were started with the key can live on for hours. End them too.",
  "w": [
   "Copies may exist already, and the key would still work.",
   "That's the next step. While you read, the key still works.",
   "Whoever copied the key can still use it.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html",
  "from": [
   "support-interview:webaws-40"
  ]
 },
 {
  "id": "webaws-41",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "AWS WAF at CloudFront blocks a flood of requests, but the servers behind the load balancer are still busy with it. What do you check?",
  "o": [
   "Whether requests can reach the load balancer directly",
   "Whether the site's certificate is valid for the load balancer",
   "Whether CloudFront's cache is full and passes the flood on",
   "Whether the servers have the newest software"
  ],
  "a": [
   0
  ],
  "e": "An attacker who knows the load balancer's address can go around CloudFront and its firewall. Let only CloudFront in, with its address list in the security group and a secret header that the load balancer checks.",
  "w": [
   "",
   "It has no effect on where requests come in.",
   "A full cache doesn't send traffic around the firewall.",
   "It doesn't explain why blocked traffic still arrives."
  ],
  "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html",
  "from": [
   "support-interview:webaws-41"
  ]
 },
 {
  "id": "webaws-42",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "You add a new AWS WAF rule to a busy shop. How do you find out if it would block real customers?",
  "o": [
   "Turn it on for one night and wait for complaints",
   "Run it in count mode first and read its matches",
   "Try it with your own browser on the pages of the shop",
   "Ask the rule's author if it is safe for shops"
  ],
  "a": [
   1
  ],
  "e": "In count mode, the rule blocks nothing and only writes down what it matched. The other rules still work. When the matches are all bad traffic, switch the rule to block.",
  "w": [
   "The customers who can't pay may not complain. They leave.",
   "",
   "You make a few normal requests. Customers make thousands of different ones.",
   "They don't know your forms and your customers."
  ],
  "s": "https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html",
  "from": [
   "support-interview:webaws-42"
  ]
 },
 {
  "id": "webaws-43",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer read that SNS now takes messages of up to 1 MiB. Their 600 KB message is still refused. What is the most likely reason?",
  "o": [
   "SNS never takes messages of more than 256 KB",
   "The new size works only in a few Regions, not in theirs",
   "The limit of the topic has not been raised yet",
   "The message must be split into parts of 256 KB before it's sent"
  ],
  "a": [
   2
  ],
  "e": "A new limit often has to be switched on. Here it's the topic's `MaximumMessageSize`. It can't go up while the topic has subscribers by email, SMS, push or web address, or more than 100 subscriptions. So ask what the customer has set, not only what the service allows.",
  "w": [
   "That was true until September 2026. As of December 2026, a topic can go up to 1 MiB.",
   "AWS says that it's available in every Region where SNS is.",
   "",
   "That was the workaround before the change. Raising the topic's limit is simpler."
  ],
  "s": "https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/",
  "from": [
   "support-interview:webaws-43"
  ]
 },
 {
  "id": "webaws-44",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A job in an on-demand Lambda function needs 22 minutes and is cut off after 15. A colleague says: \"That's the maximum, you must split it.\" What is right in December 2026?",
  "o": [
   "The colleague is right. 15 minutes is fixed, so split the job into parts",
   "More memory raises the maximum time. Double it to get 30 minutes",
   "AWS Support can raise the maximum. Ask for 30 minutes",
   "The maximum is now 30 minutes. Raise the function's own timeout"
  ],
  "a": [
   3
  ],
  "e": "The maximum has been 30 minutes since November 2026. Check the documentation before you quote a limit. Splitting can still be a good idea: if minute 21 fails, a job in parts doesn't start again from zero.",
  "w": [
   "It was fixed for years. Since November 2026 it's 30 minutes.",
   "More memory brings more CPU and may shorten the job. The time limit is a separate setting.",
   "The maximum time can't be changed on request. The function's own setting can go up to it.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html",
  "from": [
   "support-interview:webaws-44"
  ]
 },
 {
  "id": "webaws-45",
  "t": "web",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A team runs its web app as a Lambda Web Function behind CloudFront. The function's own address works. Through CloudFront, every page gives this reply. What do you change?",
  "x": "HTTP/2 404\nx-cache: Error from cloudfront\nlambda-web-error-type: Platform.InvalidEndpoint",
  "o": [
   "CloudFront must not pass on the visitor's `Host` header",
   "The app needs a route for each page that CloudFront asks for",
   "The function needs more memory for calls from CloudFront",
   "CloudFront must remove the `404` from its cache"
  ],
  "a": [
   0
  ],
  "e": "Lambda finds the app by the `Host` header. If CloudFront sends `www.example.com` there, Lambda knows no app with that name. AWS has a ready-made policy that sends everything else: `AllViewerExceptHostHeader`. API Gateway and function URLs have the same trap.",
  "w": [
   "",
   "Then the function's own address would give a 404 too.",
   "The error type says that Lambda didn't find the app. The app never ran.",
   "The error comes from Lambda. A cleared cache would only ask Lambda again."
  ],
  "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html",
  "from": [
   "support-interview:webaws-45"
  ]
 }
]);
