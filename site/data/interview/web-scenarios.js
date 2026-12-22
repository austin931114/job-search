// Web and mobile interview guide, part 7: troubleshooting scenarios. Original cases; the numbers in the messages to customers are examples.
(function () {
  var G = window.INTERVIEW.web;
  G.scenarioGroups = [
    { id: "api", title: "Errors from the API" },
    { id: "code", title: "Functions and queues" },
    { id: "login", title: "Sign-in" },
    { id: "site", title: "Websites and releases" },
    { id: "data", title: "Data, files and access" },
    { id: "users", title: "Some users only" }
  ];
  G.scenarios = [
    { id: "s-cors", group: "api", imp: "more", title: "CORS error on a new website",
      says: "Our new website can't call our API. The browser says CORS error.",
      first: "Does the same call work with curl? If yes, the API works, and the CORS headers in its replies are missing or wrong.",
      steps: [
        "Network panel: is there an OPTIONS row before the failing call, and what status does it have? [[w_cors]]",
        "Send the preflight with curl, with the headers `Origin` and `Access-Control-Request-Method`. Read the `access-control-allow-*` headers that come back. [[a_httpcors a_testcors]]",
        "Compare the allowed origin with the site's address, letter by letter: `https`, `www`, port. [[w_corserr]]",
        "Send the real call with curl. If it returns 401 or 500, CORS is only hiding that error. [[a_corscons]]",
        "Was the REST API deployed after the CORS change? [[a_deploy]]"
      ],
      fix: "Allow the exact site, method and headers. On a REST API with Lambda proxy integration, the function adds the header too, and API Gateway's own 4XX and 5XX replies need it as well. On an HTTP API, set CORS on the API itself. [[a_cors a_corscons a_httpcors]]",
      tell: "The browser needs your API to say that this site may read its replies. We've added that. When you add a new site address, add it to that list as well." },
    { id: "s-502", group: "api", imp: "more", title: "Some requests return 502", says: "Our API returns 502 for some requests.",
      first: "Do the failing requests share an input, such as an empty list or one customer?",
      steps: [
        "Find a failed call in the access log and note its request ID and time. [[a_logs]]",
        "Open the Lambda log for that minute. Is there an error or a timeout? [[l_apigw]]",
        "If the run was clean, look at what the function returned. `body` must be a string. [[a_proxyerr]]",
        "Run the function with the same event and compare the reply with a good one."
      ],
      fix: "Handle the odd input. Return every reply through one helper that builds the right shape. Catch errors and return a clear 4xx or 5xx yourself.",
      tell: "The code ran, but for empty orders it sent back a reply the API couldn't read. We've fixed that case and added a test for it." },
    { id: "s-504", group: "api", imp: "more", title: "Large reports return 504", says: "Reports time out with 504, but small ones work.",
      first: "How long does a failing report take? If it stops at about 29 seconds, it's API Gateway's limit.",
      steps: [
        "IntegrationLatency: is it flat at about 29,000 ms? [[a_metrics a_limits]]",
        "The function's Duration: does it finish later with success?",
        "X-Ray or log times: which step takes longest? [[x_concepts]]",
        "Is the slow step a database query? Look at its plan."
      ],
      fix: "Now: limit the report's date range. Later: start the report, return an ID and let the page check for the result. [[a_async]] A Regional or private REST API can also ask for a longer limit. [[a_limits]]",
      tell: "Large reports need longer than the API is allowed to wait. We'll build them in the background and show them when they're ready." },
    { id: "s-missing", group: "api", imp: "more", title: "403 \"Missing Authentication Token\"",
      says: "We get 403 Missing Authentication Token, but we send a token.",
      first: "What's the exact URL and method? The message often means that the route doesn't exist. [[a_gwtypes]]",
      steps: [
        "Compare the URL with the stage's address: path, spelling, a slash at the end.",
        "Is this method defined on this path? Trying a POST address in the browser sends a GET.",
        "When was the stage last deployed? Was that after the route was added? [[a_deploy]]",
        "Does the method use IAM? Then the call must be signed. [[i_sig]]"
      ],
      fix: "Correct the URL, or deploy the API to the stage.",
      tell: "The wording is confusing. Your token is fine. The app called an old path that no longer exists." },
    { id: "s-401", group: "api", imp: "more", title: "Signed in, but the API says 401",
      says: "Users are signed in with Cognito, but the API says 401.",
      first: "Is it all users or some? All points to setup. Some points to expired tokens.",
      steps: [
        "Decode the token: `exp`, `iss`, `token_use`, `scope`. [[c_verify]]",
        "Does the method have scopes? A Cognito authorizer on a REST API then wants an access token. Without scopes it wants an ID token. (A JWT authorizer says 403 when only the scope is missing.) [[a_cognito a_restjwt]]",
        "Is the authorizer linked to the same user pool that issued the token?",
        "Is the header exactly what the authorizer reads? Look for a wrong header name, a doubled `Bearer` or extra quotes.",
        "Test the authorizer in the console with an ID token. [[a_cognito]]"
      ],
      fix: "Send the right token type, or refresh it before it expires.",
      tell: "The app sent the pass that says who the user is. This part of the API wants the pass that says what they may do. We changed the app to send that one." },
    { id: "s-429", group: "api", imp: "more", title: "One customer gets 429 every morning",
      says: "Our biggest customer gets 429 errors every morning.", first: "Only them, or everyone at that time?",
      steps: [
        "Access log: which API key and which method get 429? [[a_restvars]]",
        "The customer's usage plan: rate, burst and quota. [[a_plans]]",
        "Does the stage or the method have a limit of its own? [[a_throttle]]",
        "The account's limit in this Region: did another API use it up? [[a_account]]",
        "Their client: does it retry at once, without waiting?"
      ],
      fix: "Raise their plan if the backend can take it. Ask them to add backoff with jitter. Spread the morning job over more minutes. [[k_retry]]",
      tell: "Your 9 am sync sends more calls per second than your plan allows. We've raised the limit, and spreading the sync over 5 minutes will keep you clear of it." },
    { id: "s-vpc", group: "code", imp: "more", title: "Timeouts since the function joined a VPC",
      says: "Since we connected our function to the VPC, it times out.",
      first: "What does it call when it hangs: something on the internet, or something private?",
      steps: [
        "The last log line before `Task timed out`. That's the call that hangs. [[l_net]]",
        "The function's subnets: are they private, with a route to a NAT gateway? [[l_vpc]]",
        "The function's security group: may it send traffic out?",
        "The network ACL: are the reply ports 1024 to 65535 allowed? [[l_net]]",
        "If it calls another AWS service: is there a VPC endpoint, a private door to it? For S3 and DynamoDB, a gateway endpoint costs nothing extra. [[l_net v_gwe]]"
      ],
      fix: "Move it to private subnets with a route to a NAT gateway, which itself sits in a public subnet. Or add the endpoint.",
      tell: "Connecting to your private network took away the function's way to the internet. We've added a route out, and it works again." },
    { id: "s-throttle", group: "code", imp: "less", title: "Orders missing at peak time", says: "At peak time, some orders are never created.",
      first: "What calls the function: a queue, an API or an event? That tells you who retries.",
      steps: [
        "Throttles and ConcurrentExecutions (Maximum) on one graph. [[l_metrics]]",
        "Does the function have reserved concurrency? How high? [[l_reserved]]",
        "Did Duration go up first? Then something downstream is slow.",
        "For async calls: AsyncEventsDropped, and is there a failure destination? [[l_dlq]]"
      ],
      fix: "Raise the reserved number or the account's limit. Put a queue in front, so orders wait and don't get lost. Find the missing orders and create them.",
      tell: "More orders came in at once than the function was allowed to handle. We've raised that limit, and orders now wait in a queue if it's reached. We also found and added the 14 missing ones." },
    { id: "s-cold", group: "code", imp: "less", title: "The first request of the day is slow",
      says: "The first request each morning takes 5 seconds.", first: "Only the first one, or the first few?",
      steps: [
        "REPORT line of the slow call: is there an `Init Duration`? [[l_logs]]",
        "How much of the time is setup, and how much is the first database connection?",
        "What does the code load at startup?"
      ],
      fix: "Load less, raise the memory, or use provisioned concurrency for working hours. [[l_memory l_prov]]",
      tell: "After a quiet night, AWS starts a fresh copy of your code, and that takes a few seconds. We can keep one copy ready during the day for a small cost." },
    { id: "s-twice", group: "code", imp: "more", title: "Customers charged twice", says: "Some customers were charged twice.",
      first: "Stop the harm. Can we pause the job that charges? How many people are affected?",
      steps: [
        "List the double charges by order number.",
        "Same event ID twice? Then it was delivered or retried twice. [[l_async q_std]]",
        "Two different IDs? Then the app or the user sent it twice. Look for a timeout just before.",
        "Is the visibility timeout shorter than the job? [[q_vis]]",
        "Does the function take messages in batches? By default, one failed message brings the whole batch back, and the good ones run again. [[l_sqs]]"
      ],
      fix: "Refund. Then use one unique key per payment, saved with the result, so a second try does nothing. [[b_idem]]",
      tell: "A slow reply made the system try again, and it charged a second time. We've refunded the 23 orders. Each order now has one payment key, so a repeat can't charge again." },
    { id: "s-dlq", group: "code", imp: "less", title: "The dead-letter queue fills up", says: "Our dead-letter queue keeps filling up.",
      first: "When did it start, and what was released then?",
      steps: [
        "Read a few messages. What do they share: a type, a customer, a missing field?",
        "Find their errors in the function's log by time, or by message ID if the code logs it. Some may be good messages that shared a batch with a bad one. [[l_sqs]]",
        "Is it bad data (always fails) or a slow service (failed at one time)?",
        "Is `maxReceiveCount` too low, so a short outage sends good messages there? [[l_sqscfg]]"
      ],
      fix: "Check the retention time first, because the clock started when the message was first sent. Fix the cause. Then move the messages back to the main queue, a few at a time. [[q_dlq]]",
      tell: "A new field in the orders broke the worker. It's fixed, and the 340 waiting orders are being processed now. None were lost." },
    { id: "s-redirect", group: "login", imp: "more", title: "redirect_mismatch after a new domain",
      says: "After we moved to a new domain, sign-in shows redirect_mismatch.",
      first: "Which callback URL does the app send? It's the value called `redirect_uri` in the call to the sign-in page.",
      steps: [
        "Network panel, with Preserve log on: copy `redirect_uri` from the call to `/oauth2/authorize`.",
        "Compare it with the app client's callback URLs in Cognito, letter by letter. [[c_trouble]]",
        "Is it HTTPS? Only an address on your own computer, such as `localhost`, may use HTTP. [[c_trouble]]",
        "If you use Google sign-in: did Cognito's own sign-in domain change too? Google's list holds that one, ending in `/oauth2/idpresponse`, and not the app's address. [[c_google]]"
      ],
      fix: "Add the new callback and sign-out URLs. Keep the old ones until the move is done.",
      tell: "For safety, the sign-in page only sends people back to addresses on a list. The new domain wasn't on it. It is now." },
    { id: "s-expiry", group: "login", imp: "less", title: "Mobile users must sign in again and again",
      says: "Mobile users have to sign in again every few days.", first: "Is it always after the same number of days?",
      steps: [
        "The app client's refresh token lifetime. The default is 30 days. [[c_refresh]]",
        "Does the app store the refresh token safely, and does it survive an app update?",
        "Is something revoking tokens, such as a sign-out everywhere or a disabled account? [[c_revoke]]",
        "Is refresh token rotation on? Then every refresh brings a new refresh token, and the app must save it. [[c_refresh]]",
        "The app's log at the moment of the refresh call: what error came back?"
      ],
      fix: "Set the lifetime the business wants. Fix the app if it loses the token on update.",
      tell: "Your app was set to keep people signed in for 3 days. We've changed it to 30, and we can make it shorter if your security team prefers." },
    { id: "s-codes", group: "login", imp: "less", title: "No confirmation code arrives", says: "New users don't get their confirmation code.",
      first: "Email or text message? All users or some?",
      steps: [
        "Spam folder, and the exact address the user typed.",
        "Email: does the user pool still use Cognito's own sender, which has a daily limit? [[c_trouble]]",
        "Text message: is the account still in the SMS sandbox, or over its spending limit? [[c_trouble]]",
        "Try it with a test user, and look at the time and Region."
      ],
      fix: "Use your own sender through Amazon SES, AWS's email service, and move SES out of its own test mode first. [[c_email]] Move SMS out of the sandbox. Send the code again.",
      tell: "The built-in email sender has a daily limit, and you passed it. We've set up your own sender, so codes will arrive again." },
    { id: "s-oac", group: "site", imp: "more", title: "AccessDenied on an S3 site", says: "Our S3 website behind CloudFront shows AccessDenied.",
      first: "Every page, or only one?",
      steps: [
        "Every page: does the bucket policy allow `cloudfront.amazonaws.com` with this distribution's ID? [[f_oac]]",
        "Is the origin the normal bucket address, and not the `s3-website` one? Is OAC attached to it? [[f_oac]]",
        "Only the home page `/`: is a default root object set? [[f_root]]",
        "Only one page: does the file exist with exactly that name? [[s_get]]",
        "Encrypted files: does the key's policy allow CloudFront? [[f_oac]]"
      ],
      fix: "Correct the bucket policy, set `index.html` as the default root object, or upload the missing file.",
      tell: "Your bucket is private, which is right. It just didn't know that it may answer CloudFront. We've added that permission." },
    { id: "s-spa", group: "site", imp: "more", title: "Refreshing a page gives 403 or 404",
      says: "Links work, but refreshing a page gives 403 or 404.",
      first: "Is it a single-page app? If so, that address exists only in the JavaScript.",
      steps: [
        "Is there a file with that name in the bucket? There isn't one.",
        "CloudFront: is there a custom error response for 403 and 404? [[f_errpage]]",
        "Amplify: is there a rewrite to `/index.html` with status 200? [[h_redir]]",
        "Does the rule also catch missing scripts? Then they come back as HTML."
      ],
      fix: "Send unknown paths to `/index.html` with 200, but leave out names with a file ending. Amplify's rewrite can do that. An error page rule in CloudFront can't tell names apart, so use a CloudFront Function there. [[h_redir f_spafn]]",
      tell: "The page address is made by the app and isn't a real file. We've told the server to open the app for any such address." },
    { id: "s-old", group: "site", imp: "more", title: "Customers see the old version",
      says: "We released a new version, but customers see the old one.", first: "Does a private window show the new one?",
      steps: [
        "`curl -I` the page: read `age` and `x-cache`. Is CloudFront serving an old copy?",
        "Read `Cache-Control` on the HTML page. How long may browsers keep it? [[w_cc]]",
        "Did the release really finish? Check the files in the bucket or on the server.",
        "Is there a service worker, a script that stores the site in the browser?"
      ],
      fix: "Now: invalidate the HTML in CloudFront. That doesn't clear browsers, so people who still see the old page must reload it. For good: short cache time for HTML, long for files with a version in the name. [[f_inv f_update]]",
      tell: "Copies of the old page were still stored near your users, and we've cleared those. Anyone who still sees it should reload once. From now on, the page checks for a new version by itself." },
    { id: "s-white", group: "site", imp: "less", title: "White page after a release", says: "Since the release, some users get a white page.",
      first: "Does a hard reload fix it for them?",
      steps: [
        "Console and Network: is a `.js` file 404? [[g_net]]",
        "Is the HTML old? It then asks for script files that the release deleted.",
        "Does the script come back as HTML? A rewrite rule is hiding the 404.",
        "Does it hit one browser only? Then a new feature may not be supported there."
      ],
      fix: "Now: put the old script files back. For good: keep the last few releases' files, and don't let HTML be cached for long. The newest Amplify has skew protection for this, which keeps an open page on its own release until the user loads a page again. [[g_skew]]",
      tell: "Some browsers had yesterday's page, which asked for files we'd removed. We've put those files back, and we'll keep old files for a while after each release." },
    { id: "s-cf502", group: "site", imp: "more", title: "CloudFront returns 502 for the whole site",
      says: "CloudFront suddenly returns 502 for the whole site.", first: "Did anything expire today?",
      steps: [
        "`openssl s_client` to the origin: date, name and chain of the certificate. [[f_502]]",
        "Does the origin's certificate cover the name CloudFront uses? [[f_502]]",
        "Do CloudFront's protocol and port settings match the origin? [[f_502]]",
        "Does the origin's name still resolve in public DNS? [[f_502]]",
        "Is there an edge function that changes the request? Look for its errors. [[f_502]]"
      ],
      fix: "Renew the certificate on the origin, with the full chain.",
      tell: "The certificate on your own server ran out last night, so CloudFront refused to connect to it. It's renewed. We suggest automatic renewal and an alarm 30 days before." },
    { id: "s-cf504", group: "site", imp: "less", title: "CloudFront returns 504 after a firewall change",
      says: "CloudFront returns 504 since we tightened our firewall.", first: "What changed in the security group, and when?",
      steps: [
        "Call the origin from your office and through CloudFront. Only CloudFront fails? [[f_504]]",
        "Does the security group allow CloudFront's address list? [[f_edges]]",
        "If the firewall is fine: how long does the origin need? CloudFront waits 30 seconds by default. [[f_origin]]"
      ],
      fix: "Allow the CloudFront managed prefix list, a ready-made list of its addresses. Or make the origin faster.",
      tell: "The new firewall rules also shut out CloudFront. We've allowed its addresses, and everything else stays blocked." },
    { id: "s-amplify", group: "site", imp: "more", title: "The Amplify build fails", says: "Our Amplify build fails since yesterday.",
      first: "What's the first error in the log? What was in the last commit?",
      steps: [
        "Read the build log from the top to the first error. [[g_logs]]",
        "Compare the Node.js version in the build with the one on the laptop. Does Amplify still support it? [[h_ssr]]",
        "Is a variable missing in this branch's settings? [[h_env]]",
        "Is the lock file up to date? Run `npm ci` on a clean copy.",
        "Did the build pass, and only the site is broken? Check `baseDirectory`. [[h_redirtb]]"
      ],
      fix: "Pin the Node.js version, add the missing variable, or fix the lock file. The last good version stays live while you work. [[h_welcome]]",
      tell: "A package updated itself overnight and no longer works with your Node.js version. We've pinned both, so the build is the same every time." },
    { id: "s-eb", group: "site", imp: "less", title: "Elastic Beanstalk is red after a release",
      says: "Our Elastic Beanstalk environment is red after a release.",
      first: "Are users affected right now? If so, put the last good version back first.",
      steps: [
        "Events page: the first red line. [[e_trouble]]",
        "Health page: which servers, and what cause does it name? [[e_health]]",
        "`/var/log/eb-engine.log` for the deployment, then the app's own log. [[e_trouble]]",
        "Does the app listen on the port the proxy expects? 5000 by default, 8000 on the Python platform. [[e_proxy e_py]]"
      ],
      fix: "Fix the setting or the start command. Use immutable or blue/green releases. [[e_deploy e_swap]]",
      tell: "The new version needed a setting that wasn't there, so it couldn't start. You're on the previous version now. We'll add the setting and release again with a safe way back." },
    { id: "s-domain", group: "site", imp: "less", title: "Certificate warning on the custom domain",
      says: "Our custom domain shows a certificate warning.", first: "Does the AWS address work?",
      steps: [
        "Which certificate does the browser show, and for which name?",
        "Does the certificate cover this exact name, `www` included?",
        "CloudFront: is the certificate in `us-east-1`? [[f_cert]]",
        "Still \"Pending validation\"? Check the DNS record. [[m_dns]]"
      ],
      fix: "Request a certificate with all names, validate it by DNS and attach it. On CloudFront, also add every name to the distribution. [[f_403]]",
      tell: "The certificate covered your main address but not the www version. The new one covers both and renews by itself." },
    { id: "s-waf", group: "site", imp: "less", title: "Long tickets get 403", says: "Long support tickets fail with 403. Short ones are fine.",
      first: "Where does the 403 come from: the app, or something in front?",
      steps: [
        "WAF log: which rule blocked it? [[w_logs]]",
        "Is the body over 8 KB? The common rule set blocks that. [[w_core]]",
        "Does the text contain code or SQL?"
      ],
      fix: "Set that rule to Count, check what it matches, then allow larger bodies on this one path. [[w_test]]",
      tell: "The security filter blocks very long texts by default. We've allowed them for the ticket form only." },
    { id: "s-denied", group: "data", imp: "more", title: "AccessDenied when writing to S3", says: "Our app gets AccessDenied when it writes to S3.",
      first: "Can it read? If reading works and writing doesn't, the write right is probably missing. A deny rule or the encryption key can look the same.",
      steps: [
        "Read the message: who, action, resource, policy type. If it says only \"Access Denied\", the bucket may be in an account outside your organization. [[i_denied s_403]]",
        "`aws sts get-caller-identity` where the app runs. Is it the role you expect? [[i_whoami]]",
        "Does the policy cover `s3:PutObject` on `bucket/*`?",
        "Is there an explicit deny in the bucket policy, such as \"must be encrypted\"? [[s_403]]",
        "Is the bucket encrypted with a KMS key the role can't use? [[s_403]]"
      ],
      fix: "Add the one missing right on that one bucket.",
      tell: "The app was allowed to read files but not to save them. We've added that single permission and nothing more." },
    { id: "s-upload", group: "data", imp: "more", title: "Photos upload, videos fail", says: "Uploading photos works, but videos fail.",
      first: "From which size does it fail? The number often names the limit.",
      steps: [
        "The status code: 413 is size, 504 is time, and 403 can be the web firewall. [[a_gwtypes]]",
        "Does the file go through API Gateway (10 MB) or Lambda (6 MB, or about 4.5 MB of real file)? [[a_limits l_limits]]",
        "Is there a WAF rule with a size limit that the customer set?",
        "Does it fail after the same number of seconds? Then it's a timeout on a slow line."
      ],
      fix: "Upload straight to S3 with a presigned URL. Use multipart for large files. A web page also needs a CORS rule on the bucket. [[s_presign s_mpu s_cors]]",
      tell: "Files went through the API, which accepts 10 MB at most. Videos now go straight to storage in small parts, so a weak signal only repeats one part." },
    { id: "s-presign", group: "data", imp: "less", title: "Download links die too early",
      says: "Download links should last 7 days but die after a few hours.", first: "Who or what creates the link?",
      steps: [
        "Was it signed by a role with temporary credentials? The link ends when they end. [[s_presign]]",
        "Does the error say `ExpiredToken` or `Request has expired`?",
        "Is the clock right on the server that signs?"
      ],
      fix: "Create the link when the user clicks, not days before. Or serve private files through CloudFront signed URLs.",
      tell: "The link can't live longer than the key that made it, and that key lasts a few hours. We now make a fresh link at each click." },
    { id: "s-dbconn", group: "data", imp: "more", title: "Too many database connections", says: "At peak, the app fails with too many connections.",
      first: "How many copies of the app or function run at peak?",
      steps: [
        "DatabaseConnections against the maximum, at the time of the errors. [[r_limits]]",
        "`pg_stat_activity`: are the connections idle or busy?",
        "Does the function connect inside the handler, on every call? [[l_best]]",
        "Is one slow query holding connections?"
      ],
      fix: "Now: cap the function's concurrency, or restart what leaks. For good: connect once outside the handler and add RDS Proxy. [[l_rds r_proxy]]",
      tell: "Each copy of your app opened its own line to the database, and it ran out of lines. A shared pool now sits in between." },
    { id: "s-hot", group: "data", imp: "less", title: "DynamoDB throttles in a flash sale", says: "DynamoDB throttles us during the flash sale.",
      first: "Is it one product or all of them?",
      steps: [
        "The throttling reason in the error. [[d_throttle]]",
        "Contributor Insights: is one key far ahead of the rest? [[d_ci]]",
        "Are the indexes throttled? [[d_gsi]]"
      ],
      fix: "All products: the table needs more capacity. Raise it now, and warm the table up before the next sale. [[d_ondemand]] One product: retry with backoff, and let a queue smooth out the writes. For good, spread that product over ten keys, such as `product42#1` to `product42#10`, and add them up when you read. [[d_shard]]",
      tell: "Everyone bought the same item, and all those writes went to one slot in the table. We've spread them over ten." },
    { id: "s-null", group: "data", imp: "less", title: "Part of a screen is empty",
      says: "Part of a screen is empty. The AppSync call has no error status.", first: "What does the `errors` list in the reply say?",
      steps: [
        "Read `errors`: the path names the field. [[y_trouble]]",
        "Does the field have a resolver? [[y_trouble]]",
        "May this user read this field? [[y_auth]]",
        "Field-level logs for that request. [[y_mon]]"
      ],
      fix: "Attach the resolver, or correct the rule for that field.",
      tell: "The rest of the data came through. One field had no rule that lets regular users read it. We've added it." },
    { id: "s-slow", group: "users", imp: "more", title: "Slow for some users", says: "The app is slow, but only for some users.",
      first: "What do the slow users share: country, browser, device, account size?",
      steps: [
        "Compare three slow users with three fast ones.",
        "RUM: page load time by country, browser and device. [[o_rum]]",
        "Timing tab from a slow user: is it connection, waiting or download? [[g_net]]",
        "Latency by p99 for all calls. Then the access log for the slow accounts, if it stores the customer's ID. [[o_stats]]",
        "Large accounts: how much data does the page load for them?"
      ],
      fix: "Far away: serve through CloudFront. Large accounts: load data in pages and fix the query. Old phones: send less JavaScript.",
      tell: "Accounts with more than 5,000 orders load everything at once. We've changed the page to load 50 at a time, and it now opens in 1 second." },
    { id: "s-cell", group: "users", imp: "more", title: "Works on Wi-Fi, not on cellular", says: "Our mobile app works on Wi-Fi but not on cellular.",
      first: "Does the API's address open in the phone's browser on cellular?",
      steps: [
        "Is mobile data switched off for this app in the phone's settings? [[g_cell]]",
        "If the browser fails too: DNS, the carrier, or an allow list that only knows the office address.",
        "If the browser works: does the app use a fixed IPv4 address? Cellular can be IPv6 only, and then that can fail. [[g_ipv6]]",
        "Is the API private, reachable only over a VPN or office Wi-Fi?",
        "Is it slow and not blocked? Then the app's timeout is too short for a weak signal.",
        "Device Farm can show what a slow line does to the app. For a carrier problem, test on a phone with a SIM card. [[v_remote v_faq]]"
      ],
      fix: "Use host names everywhere. Give calls a longer timeout with safe retries.",
      tell: "The app had a private server address written in, and only your office Wi-Fi can reach that one. The next version uses the public name, and it works on both." },
    { id: "s-push", group: "users", imp: "less", title: "Push messages stop for some users", says: "Some users stopped getting push messages.",
      first: "One system (iPhone or Android), or both? Since an app update?",
      steps: [
        "SNS endpoint: is it disabled? [[n_endpoint]]",
        "Does the app save its new device token at each start? [[n_pushbest]]",
        "Delivery status logs: what did Apple or Google answer? [[n_status]]",
        "Has the user turned notifications off?"
      ],
      fix: "Update the token and turn the endpoint back on. Send the token from the app at every start. [[n_pushbest]]",
      tell: "Phones get a new address for push messages when the app is reinstalled. The app now reports it every time it opens." },
    { id: "s-ws", group: "users", imp: "less", title: "Live prices stop updating", says: "Live prices stop updating after a while.",
      first: "After how long? 10 minutes and 2 hours are both known limits. [[a_wslimits]]",
      steps: [
        "Network panel, Socket filter (WS in older versions): when did it close? [[g_net]]",
        "Does the app send anything while it's quiet?",
        "Does the app reconnect, and does it fetch what it missed?"
      ],
      fix: "Send a small message every few minutes. Reconnect with backoff, then load the latest prices once.",
      tell: "The live connection closes when it's quiet or after 2 hours. The app now opens a new one by itself and catches up." },
    { id: "s-region", group: "users", imp: "less", title: "Works in one Region, fails in another",
      says: "It works in our main Region but fails in the new one.", first: "Same code and same setup? Then list what exists per Region.",
      steps: [
        "Do the table, secrets, keys and parameters exist in the new Region?",
        "Does the code have the old Region written in? [[k_region]]",
        "Quotas in the new Region. API Gateway starts lower in some newer Regions. [[a_account]]",
        "Is the service or feature offered there?",
        "Is there an AWS event? Check AWS Health. [[o_health]]"
      ],
      fix: "Create what's missing, and read the Region from settings. For encrypted data in two Regions, KMS has keys that work in several. [[i_mrk]]",
      tell: "The new Region didn't have the encryption key your files need. A normal key belongs to one Region. We've created one there and encrypted the files again with it." }
  ];
})();
