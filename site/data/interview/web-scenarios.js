// Web and mobile interview guide, part 8: troubleshooting scenarios, outputs to read, and short pieces of code with a bug. Original cases; the numbers in the messages to customers are examples.
(function () {
  var G = window.INTERVIEW.web;
  G.scenarioGroups = [
    { id: "api", title: "Errors from the API" },
    { id: "code", title: "Functions and queues" },
    { id: "login", title: "Sign-in" },
    { id: "site", title: "Websites and releases" },
    { id: "data", title: "Data, files and access" },
    { id: "users", title: "Some users only" },
    { id: "read", title: "Read the output" },
    { id: "bug", title: "Find the bug" }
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
      tell: "The browser needs your API to say that this site may read its replies. Your team has just added that. When you add a new site address, add it to that list as well." },
    { id: "s-502", group: "api", imp: "more", title: "Some requests return 502", says: "Our API returns 502 for some requests.",
      first: "Do the failing requests share an input, such as an empty list or one customer?",
      steps: [
        "Find a failed call in the access log and note its request ID and time. [[a_logs]]",
        "Open the Lambda log for that minute. Is there an error or a timeout? [[l_apigw]]",
        "If the run was clean, look at what the function returned. `body` must be a string. [[a_proxyerr]]",
        "Run the function with the same event and compare the reply with a good one."
      ],
      fix: "Handle the odd input. Return every reply through one helper that builds the right shape. Catch errors and return a clear 4xx or 5xx yourself.",
      tell: "The code ran, but for empty orders it sent back a reply the API couldn't read. Your developers have fixed that case and added a test for it." },
    { id: "s-504", group: "api", imp: "more", title: "Large reports return 504", says: "Reports time out with 504, but small ones work.",
      first: "How long does a failing report take? If it stops at about 29 seconds, it's API Gateway's limit.",
      steps: [
        "IntegrationLatency: is it flat at about 29,000 ms? [[a_metrics a_limits]]",
        "The function's Duration: does it finish later with success?",
        "X-Ray or log times: which step takes longest? [[x_concepts]]",
        "Is the slow step a database query? Look at its plan."
      ],
      fix: "Now: limit the report's date range. Later: start the report, return an ID and let the page check for the result. [[a_async]] A Regional or private REST API can also ask for a longer limit. [[a_limits]]",
      tell: "Large reports need longer than the API is allowed to wait. The way out is to build them in the background, and to show them when they're ready." },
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
      tell: "The app sent the pass that says who the user is. This part of the API wants the pass that says what they may do. Your team has changed the app to send that one." },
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
      tell: "Your customer's 9 am sync sends more calls per second than the plan you gave them allows. Your team has raised that plan. If they spread the sync over 5 minutes, they'll stay clear of the limit." },
    { id: "s-webhook", group: "api", imp: "less", title: "A partner's webhook fails",
      says: "Our payment partner can't reach us any more, and orders stay unpaid.",
      first: "What does the partner's list of failed tries say? A partner sends a webhook, a call to your API each time something happens, and usually shows which status it got back.",
      steps: [
        "Is the try in your access log? If not, it never arrived: a wrong address, a bad certificate, a redirect, or something in front of the API blocked it. A 401 there means that the API asks for a sign-in that the partner can't do. A 403 can also be a block by AWS WAF, or on a REST API a path or method that doesn't exist. [[a_restvars a_gwtypes st_hook]]",
        "A 400 from your own code: the signature check fails. The signature is made from the exact text of the body, so any change breaks it. Code that reads the JSON and writes it again is enough. [[st_hook]]",
        "Is it the right secret? With Stripe, each address has its own, and so do test and live. [[st_hook]]",
        "A 504, or \"timed out\" in the partner's list: the code does all the work before it answers. A 502: the code crashed, ran out of its own time, or its reply has the wrong shape. The partner tries again later. [[st_hook l_apigw]]",
        "The same event twice is normal. Does the code keep the IDs that it has already handled? [[st_hook]]"
      ],
      fix: "Check the signature on the raw body, before any other code reads it. Then put the event in a queue, answer 200 at once, and do the work afterwards. Skip an ID you've seen before. At the end, have the failed ones sent again. Stripe tries by itself for up to three days, and older ones you resend in its dashboard. [[st_hook]]",
      tell: "Your partner signs each message, and the check needs the text exactly as it was sent. Since your last release, your framework tidies up the text first, so the check says no. Your team has moved the check to the front, and the partner is sending the missed messages again. The payments themselves went through once." },
    { id: "s-200", group: "api", imp: "more", title: "The API says 200, but orders are missing",
      says: "Your API says 200, but our orders never arrive.",
      first: "Can you give me one missing order, with its time and its ID? One real example is worth more than a hundred complaints.",
      steps: [
        "Read the body of that 200, not only the status. Is there an error inside, or an \"accepted\" message? [[mdn_202]]",
        "Follow the ID. Did the API save the order? Did a message reach the queue? Did the worker log it?",
        "Look in the dead-letter queue. How many messages, and since when? [[q_dlq]]",
        "Look at the function that calls the next step. Does it catch errors and carry on without a log line?",
        "Count one hour: requests accepted against orders finished. Is it one order or 5 percent?"
      ],
      fix: "Repair the step that lost them, then resend the missing orders, each with its unique key so that none is done twice. Add an alarm on the dead-letter queue and on the gap between accepted and finished. [[b_idem]]",
      tell: "Your orders did reach the API. 37 of them stopped in the next step, and nothing reported it. Your team has processed them now, and gets an alert if it ever happens again." },
    { id: "s-leak", group: "api", imp: "more", title: "Slower every day until a restart", says: "Our API gets slower every day, until we restart it.",
      first: "Does a restart fix it at once, and for how long? That tells you that something builds up.",
      steps: [
        "Put four lines on one graph: memory, open connections, open files and traffic. Which one climbs while the traffic stays flat? On EC2, the memory line needs the CloudWatch agent. [[cw_agent]]",
        "Memory climbs: compare two moments with a memory tool, such as `tracemalloc` in Python, and see which lines hold the new memory. [[py_tracemalloc]]",
        "Connections climb: look for code that opens one and doesn't give it back after an error.",
        "When did it start? Compare with the release list. A slow leak shows up days after the release that caused it.",
        "In a container, check why it stopped the last time. \"Out of memory\" means that the platform killed it."
      ],
      fix: "Today: restart on a schedule, before it gets slow, and set an alarm on memory. Then fix the leak: give the cache a limit, or close what you open. Watch the same graph for a few days.",
      tell: "Each request leaves a little memory behind, and after two days it's full. For now it restarts every night, so your users won't notice. Your developers are fixing the code that forgets to clean up." },
    { id: "s-alb", group: "api", imp: "more", title: "A wave of 502s with each release", says: "We get a wave of 502 errors with each release.",
      first: "Do they start when old servers leave, or when new ones join? The time of each step in the release tells you.",
      steps: [
        "Who makes the 502? Compare `HTTPCode_ELB_5XX_Count` with `HTTPCode_Target_5XX_Count`. [[elb_metrics]]",
        "New servers: do they get traffic before the app is ready? One good health check is enough for a new server, so look at what that check really tests. [[v_health elb_tg]]",
        "Old servers: are they stopped while they still answer requests? Compare the slowest request with the deregistration delay. [[elb_trouble]]",
        "How many servers are left at the worst moment, and can they carry all the traffic?"
      ],
      fix: "Let the health check test that the app can really answer. Give old servers time to finish. Replace fewer servers at once, and add new ones before you remove old ones. [[v_health elb_trouble]]",
      tell: "During a release, your old servers were switched off in the middle of a request. They now finish their work first, so your next release shouldn't cause errors. Let's watch it together." },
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
      tell: "Connecting to your private network took away the function's way to the internet. Your network team has added a route out, and it works again." },
    { id: "s-throttle", group: "code", imp: "less", title: "Orders missing at peak time", says: "At peak time, some orders are never created.",
      first: "What calls the function: a queue, an API or an event? That tells you who retries.",
      steps: [
        "Throttles and ConcurrentExecutions (Maximum) on one graph. [[l_metrics]]",
        "Does the function have reserved concurrency? How high? [[l_reserved]]",
        "Did Duration go up first? Then something downstream is slow.",
        "For async calls: AsyncEventsDropped, and is there a failure destination? [[l_dlq]]"
      ],
      fix: "Raise the reserved number or the account's limit. Put a queue in front, so orders wait and don't get lost. Find the missing orders and create them.",
      tell: "More orders came in at once than the function was allowed to handle. That limit is higher now, and orders wait in a queue if it's reached. Your team has also found and added the 14 missing ones." },
    { id: "s-cold", group: "code", imp: "less", title: "The first request of the day is slow",
      says: "The first request each morning takes 5 seconds.", first: "Only the first one, or the first few?",
      steps: [
        "REPORT line of the slow call: is there an `Init Duration`? [[l_logs]]",
        "How much of the time is setup, and how much is the first database connection?",
        "What does the code load at startup?"
      ],
      fix: "Load less, raise the memory, or use provisioned concurrency for working hours. [[l_memory l_prov]]",
      tell: "After a quiet night, AWS starts a fresh copy of your code, and that takes a few seconds. You can keep one copy ready during the day for a small cost." },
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
      tell: "A slow reply made the system try again, and it charged a second time. Your team has refunded the 23 orders. Each order now has one payment key, so a repeat can't charge again." },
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
    { id: "s-import", group: "code", imp: "more", title: "The new version fails on every call",
      says: "The new version of our function fails on every call. It works on my laptop.",
      first: "What does the first error in the log say? An import error means that your handler never ran. [[lam_tdeploy]]",
      steps: [
        "Is the last version still there? Move the alias back to it first, so that users are fine. [[l_alias]]",
        "`Unable to import module`: read the end of that line. It names what's missing: a library, or your own file, if the handler setting has the wrong file name. List the files with `unzip -l`. [[lam_tdeploy]]",
        "`Handler 'x' missing on module 'y'`: does the handler setting name the right function? [[lam_tdeploy]]",
        "Compare `Architectures` and `Runtime` with the computer that built it. A library with compiled parts, such as NumPy, doesn't run on Linux if it was built on a Mac. [[lam_pypkg]]",
        "With a layer: are the files in the folder that this language looks in? [[lam_layers]]"
      ],
      fix: "Build the package in the pipeline, for Linux and the right chip, and test one call before the alias moves.",
      tell: "Your code is fine. One of its libraries was built for your laptop's system, and Lambda runs a different one. The last version is running again, and your new build is on its way." },
    { id: "s-sfn", group: "code", imp: "more", title: "200 orders stuck in a workflow",
      says: "200 orders are stuck in our workflow since last night.",
      first: "Are they stuck or failed? A run that waits and a run that stopped need different fixes.",
      steps: [
        "Open one run in the console. Which step is marked, and what are its error and its cause? [[sfn_exec]]",
        "Do all 200 stop at the same step with the same error?",
        "\"Running\" for hours: the step waits for an answer that never came. Does it have a timeout? [[sfn_best]]",
        "What did the finished steps do? Was a card charged? Was an email sent?",
        "Is the service that failed healthy again?"
      ],
      fix: "Fix the cause, and try one order. For a Standard workflow, use redrive within 14 days: it goes on from the failed step and doesn't repeat the finished ones. Stop the runs that still wait first. If you changed the workflow itself, start new runs, because redrive keeps the old version. Then add a retry, a plan B and a timeout to that step. [[sfn_redrive sfn_err sfn_best]]",
      tell: "The stock service was down from 1:10 to 1:40, and 200 orders stopped there. No customer was charged twice. All of them have continued from that step. Next time, it will wait and try again by itself." },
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
      tell: "Your app was set to keep people signed in for 3 days. Your team has changed it to 30, and can make it shorter if your security people prefer." },
    { id: "s-codes", group: "login", imp: "less", title: "No confirmation code arrives", says: "New users don't get their confirmation code.",
      first: "Email or text message? All users or some?",
      steps: [
        "Spam folder, and the exact address the user typed.",
        "Email: does the user pool still use Cognito's own sender, which has a daily limit? [[c_trouble]]",
        "Text message: is the account still in the SMS sandbox, or over its spending limit? [[c_trouble]]",
        "Try it with a test user, and look at the time and Region."
      ],
      fix: "Use your own sender through Amazon SES, AWS's email service, and move SES out of its own test mode first. [[c_email]] Move SMS out of the sandbox. Send the code again.",
      tell: "The built-in email sender has a daily limit, and you passed it. Your team has set up a sender of your own, so codes arrive again." },
    { id: "s-saml", group: "login", imp: "more", title: "A whole company can't sign in",
      says: "Since this morning, nobody in our company can sign in with single sign-on.",
      first: "Is it everyone in your company, and did your IT team change anything in the sign-in system since yesterday?",
      steps: [
        "Can users from other companies sign in? If yes, your app and the user pool work.",
        "Get one failed sign-in: the time, the user and the message on the screen.",
        "Browser: Network panel with Preserve log. Find `SAMLResponse` and decode it on your own computer. [[iam_samlview]]",
        "Compare the signing certificate in it with the one in the metadata that Cognito has. [[cog_samlknow]]",
        "Compare the audience with `urn:amazon:cognito:sp:POOL_ID`, and look at the NameID and the required attributes. [[cog_saml3p cog_samlknow]]"
      ],
      fix: "A new certificate: load the company's new metadata into the identity provider settings. If Cognito reads it from a web address, it can keep the old copy for up to 6 hours. [[cog_samlknow]]",
      tell: "Your IT team renewed the certificate that signs your logins last night. The app still trusted only the old one. It knows the new one now, and sign-in works. Next time, give the app both certificates before you switch, and nobody will notice." },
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
      tell: "Your bucket is private, which is right. It just didn't know that it may answer CloudFront. Your team has added that permission." },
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
      tell: "The page address is made by the app and isn't a real file. The server now opens the app for any such address." },
    { id: "s-old", group: "site", imp: "more", title: "Customers see the old version",
      says: "We released a new version, but customers see the old one.", first: "Does a private window show the new one?",
      steps: [
        "`curl -I` the page: read `age` and `x-cache`. Is CloudFront serving an old copy?",
        "Read `Cache-Control` on the HTML page. How long may browsers keep it? [[w_cc]]",
        "Did the release really finish? Check the files in the bucket or on the server.",
        "Is there a service worker, a script that stores the site in the browser?"
      ],
      fix: "Now: invalidate the HTML in CloudFront. That doesn't clear browsers, so people who still see the old page must reload it. For good: short cache time for HTML, long for files with a version in the name. [[f_inv f_update]]",
      tell: "Copies of the old page were still stored near your users. Your team has cleared those. Anyone who still sees it should reload once. From now on, the page checks for a new version by itself." },
    { id: "s-white", group: "site", imp: "less", title: "White page after a release", says: "Since the release, some users get a white page.",
      first: "Does a hard reload fix it for them?",
      steps: [
        "Console and Network: is a `.js` file 404? [[g_net]]",
        "Is the HTML old? It then asks for script files that the release deleted.",
        "Does the script come back as HTML? A rewrite rule is hiding the 404.",
        "Does it hit one browser only? Then a new feature may not be supported there."
      ],
      fix: "Now: put the old script files back. For good: keep the last few releases' files, and don't let HTML be cached for long. The newest Amplify has skew protection for this, which keeps an open page on its own release until the user loads a page again. [[g_skew]]",
      tell: "Some browsers had yesterday's page, which asked for files that were gone. Your team has put them back, and will keep old files for a while after each release." },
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
      tell: "The new firewall rules also shut out CloudFront. Your network team has allowed its addresses, and everything else stays blocked." },
    { id: "s-amplify", group: "site", imp: "more", title: "The Amplify build fails", says: "Our Amplify build fails since yesterday.",
      first: "What's the first error in the log? What was in the last commit?",
      steps: [
        "Read the build log from the top to the first error. [[g_logs]]",
        "Compare the Node.js version in the build with the one on the laptop. Does Amplify still support it? [[h_ssr]] In December 2026 the Node.js project supports versions 22, 24 and 26. Node.js 20 has been out of support since April 30, 2026. [[node_rel]]",
        "Is a variable missing in this branch's settings? [[h_env]]",
        "Is the lock file up to date? Run `npm ci` on a clean copy.",
        "Did the build pass, and only the site is broken? Check `baseDirectory`. [[h_redirtb]]"
      ],
      fix: "Pin the Node.js version, add the missing variable, or fix the lock file. The last good version stays live while you work. [[h_welcome]]",
      tell: "A package updated itself overnight and no longer works with your Node.js version. Both versions are fixed in place now, so the build is the same every time." },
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
      tell: "The new version needed a setting that wasn't there, so it couldn't start. You're on the previous version now. The next step is to add the setting, and to release again with a safe way back." },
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
      tell: "The security filter blocks very long texts by default. They're allowed now, but only for the ticket form." },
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
      tell: "The app was allowed to read files but not to save them. Your team has added that single permission and nothing more." },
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
      tell: "The link can't live longer than the key that made it, and that key lasts a few hours. The app now makes a fresh link at each click." },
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
      tell: "Everyone bought the same item, and all those writes went to one slot in the table. They're now spread over ten." },
    { id: "s-null", group: "data", imp: "less", title: "Part of a screen is empty",
      says: "Part of a screen is empty. The AppSync call has no error status.", first: "What does the `errors` list in the reply say?",
      steps: [
        "Read `errors`: the path names the field. [[y_trouble]]",
        "Does the field have a resolver? [[y_trouble]]",
        "May this user read this field? [[y_auth]]",
        "Field-level logs for that request. [[y_mon]]"
      ],
      fix: "Attach the resolver, or correct the rule for that field.",
      tell: "The rest of the data came through. One field had no rule that lets regular users read it. Your team has added it." },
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
      tell: "Accounts with more than 5,000 orders load everything at once. The page now loads 50 at a time, and opens in 1 second." },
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
      tell: "The new Region didn't have the encryption key your files need. A normal key belongs to one Region. Your team has created one there, and encrypted the files again with it." },
    { id: "s-email", group: "users", imp: "less", title: "Password emails reach staff only",
      says: "Password emails reach our staff, but not our customers.",
      first: "Does it fail for all customers, for one mail provider, or for one person?",
      steps: [
        "Is the SES account still in the sandbox, in the Region the app uses? Then only verified addresses and domains get mail. [[ses_prod]]",
        "Did SES accept the message? If not, read the error in the app's log.",
        "Accepted, but it lands in spam: check the domain's DKIM and DMARC records. [[ses_auth ses_dmarc]]",
        "One person only: is the address on the suppression list? [[ses_sup]]",
        "Does mail to the staff stop too? Then sending may be paused, because of too many bounces or complaints. [[ses_rep]]"
      ],
      fix: "Ask AWS for production access, verify the domain and add the records. Remove an address from the suppression list only if you know that it's valid again.",
      tell: "Your email account was still in test mode, which allows only your own addresses. The request for full access is on its way. Until then, your support team can reset passwords by hand." },
    { id: "s-iot", group: "users", imp: "less", title: "Half of the devices drop off", says: "Half of our devices go offline every few minutes.",
      first: "What do these devices share: the version, the place, the settings or the day they were set up?",
      steps: [
        "Look at the disconnect reason in the IoT logs or events. [[iot_life]]",
        "`DUPLICATE_CLIENTID`: two devices use the same name, and each new connection cuts the other. [[iot_life]]",
        "`MQTT_KEEP_ALIVE_TIMEOUT`: the device was silent for too long, or its network is weak. [[iot_life]]",
        "Authorization failure: is the certificate active, and does the policy allow this client ID and topic? [[iot_conn]]",
        "Was a policy changed in the last few minutes? Changes take 6 to 8 minutes. [[iot_policies]]"
      ],
      fix: "Give each device its own client ID, for example its serial number. Let devices wait a random time before they connect again.",
      tell: "Some devices were set up from the same copy, so they share one name, and only one can be online at a time. Your next update should give each one its own name." },
    { id: "r01", group: "read", imp: "more", title: "A call that ends early", says: "What does this tell you?", sim: true,
      ex: { label: "From a laptop, shortened",
        code: "$ curl -v https://www.example.com/\n* Host www.example.com:443 was resolved.\n* Connected to www.example.com (203.0.113.20) port 443\n* SSL: no alternative certificate subject name matches target host name 'www.example.com'\ncurl: (60) SSL: no alternative certificate subject name matches target host name 'www.example.com'" },
      steps: [
        { do: "What it shows.", tells: "The certificate was made for other names, and `www.example.com` isn't one of them." },
        { do: "What it rules out.",
          tells: "A name that doesn't resolve, a blocked port and a dead server. DNS can still point to the wrong server, so check the address too." },
        { do: "The rule to keep.", tells: "A certificate error proves that some server answered. It doesn't prove that it's the right one." }
      ],
      fix: "look at the names on the certificate, for example in the browser. If only `example.com` is there, the site needs one that covers both names. If they belong to another site, DNS points `www` to the wrong server. [[f_cert g_ssl]]" },
    { id: "r02", group: "read", imp: "more", title: "A function that goes quiet", says: "What does this tell you?", sim: true,
      ex: { label: "From CloudWatch Logs, shortened",
        code: "START RequestId: 8c1f2e90 Version: 42\nsettings loaded in 38 ms\nconnecting to 10.0.2.15:5432\n2026-12-22T10:15:33Z 8c1f2e90 Task timed out after 30.00 seconds\nREPORT RequestId: 8c1f2e90 Duration: 30000.00 ms Billed Duration: 30000 ms Memory Size: 512 MB Max Memory Used: 74 MB" },
      steps: [
        { do: "What it shows.", tells: "The function waited for the database until its time was up. Port 5432 is Postgres." },
        { do: "What it rules out.", tells: "Slow code and too little memory. It used 74 of 512 MB, and everything before the connection took 38 ms." },
        { do: "The rule to keep.", tells: "Silence means that packets get lost on the way. \"Refused\" means that nobody listens." }
      ],
      fix: "no answer at all usually means that something drops the packets. Check first that the function is connected to the database's VPC at all. Then check that the database's security group allows the function's, and then the subnets. A clear \"refused\" would mean something else: reachable, but nobody is listening. In the newer log style, the line with \"Task timed out\" is gone, and the REPORT line ends with `Status: timeout`. [[l_net r_trouble l_env]]" },
    { id: "r03", group: "read", imp: "more", title: "Two servers in one reply", says: "What does this tell you?", sim: true,
      ex: { label: "Reply headers in the browser",
        code: "HTTP/2 403\ncontent-type: application/xml\nserver: AmazonS3\nx-cache: Error from cloudfront\nvia: 1.1 1026589cc7887e7a0dc7827b4example.cloudfront.net (CloudFront)" },
      steps: [
        { do: "What it shows.",
          tells: "The request reached S3, and S3 refused it. CloudFront only passed the answer on. `server: AmazonS3` and the XML give it away." },
        { do: "What it rules out.", tells: "DNS, the certificate, and a block by CloudFront itself." },
        { do: "The rule to keep.", tells: "Read `server` and `x-cache` together. One says who answered, the other says who passed it on." }
      ],
      fix: "does the file exist? S3 also says 403 for a missing file if the caller may not list the bucket. If it's there, check the bucket policy and the Origin Access Control. [[s_get f_oac f_403]]" },
    { id: "r04", group: "read", imp: "more", title: "One red line in the console", says: "What does this tell you?", sim: true,
      ex: { label: "From the browser's Console",
        code: "Access to fetch at 'https://api.example.com/orders' from origin 'https://shop.example.com'\nhas been blocked by CORS policy: Response to preflight request doesn't pass access\ncontrol check: It does not have HTTP ok status." },
      steps: [
        { do: "What it shows.", tells: "The browser asked first with OPTIONS, and got an error status back. The real call was never sent." },
        { do: "What it rules out.",
          tells: "A wrong site in the CORS header. Chrome checks that first, and the message would then name `Access-Control-Allow-Origin`." },
        { do: "The rule to keep.", tells: "When the preflight fails, the real call never leaves the browser." }
      ],
      fix: "send the OPTIONS call yourself with `curl -i -X OPTIONS`, and add the two headers that a browser sends, `Origin` and `Access-Control-Request-Method`. Then read the status. A 401 or 403 means that sign-in is demanded for OPTIONS too. A 404 or 405 means that there's no route for it. A REST API in API Gateway says 403 for that, too. [[w_cors w_corserr a_httpcors]]" },
    { id: "r05", group: "read", imp: "more", title: "Good and bad lines, mixed", says: "What does this tell you?", sim: true,
      ex: { label: "From a load balancer's access log, shortened",
        code: "time      path     status  target      target_status\n10:15:01  /orders  200     10.0.1.12   200\n10:15:01  /orders  200     10.0.2.31   200\n10:15:02  /orders  502     10.0.3.8    -\n10:15:04  /cart    200     10.0.1.12   200\n10:15:05  /cart    502     10.0.3.8    -\n10:15:07  /orders  200     10.0.2.31   200" },
      steps: [
        { do: "What it shows.",
          tells: "Every 502 went to the same server, 10.0.3.8, and that server gave no answer. A dash means that no reply came back from it. [[elb_logs]]" },
        { do: "What it rules out.", tells: "A bad path. Both paths work on the other servers." },
        { do: "The rule to keep.", tells: "Sort the failures by server before you read a line of code." }
      ],
      fix: "take that server out, so that users are fine. Then ask why the health check still calls it healthy, and compare its version and its log with a good one. [[v_health]]" },
    { id: "r06", group: "read", imp: "more", title: "What the database is busy with", says: "What does this tell you?", sim: true,
      ex: { label: "In Postgres: select state, count(*) from pg_stat_activity where state is not null group by state;",
        code: "state               | count\nactive              |     3\nidle                |    12\nidle in transaction |    82" },
      steps: [
        { do: "What it shows.",
          tells: "82 connections started a transaction and never finished it. They do nothing, and nobody else can use them. [[pg_mon]]" },
        { do: "What it rules out.", tells: "A database that is overloaded with work. Only 3 queries are running." },
        { do: "The rule to keep.", tells: "\"Idle in transaction\" is a leak in the app, not a busy database." }
      ],
      fix: "find the code path that opens a transaction and leaves it open, often after an error. Raising the connection limit only buys time." },
    { id: "r07", group: "read", imp: "more", title: "A token that looks fine", says: "What does this tell you?", sim: true,
      ex: { label: "The middle part of a token, decoded. The API's route requires the scope orders/read",
        code: "{\n  \"sub\": \"a1b2c3\",\n  \"iss\": \"https://cognito-idp.us-east-1.amazonaws.com/us-east-1_AbCdEf\",\n  \"aud\": \"3n4example\",\n  \"token_use\": \"id\",\n  \"exp\": 1893456000\n}" },
      steps: [
        { do: "What it shows.", tells: "This is the ID token. `token_use` says so, and there's no `scope` in it." },
        { do: "What it rules out.", tells: "A sign-in problem. The user did sign in." },
        { do: "The rule to keep.", tells: "Decode the token first. `token_use`, `iss`, `aud` and `exp` answer most questions." }
      ],
      fix: "the app has to send the access token. When a route asks for a scope, API Gateway looks for it there. Then check the expiry time too. [[c_verify a_cognito]]" },
    { id: "r08", group: "read", imp: "more", title: "The wrong permission?", says: "What does this tell you?", sim: true,
      ex: { label: "From the app's log. The code calls GetObject on S3",
        code: "User: arn:aws:sts::111122223333:assumed-role/web-app/i-0abc\nis not authorized to perform: kms:Decrypt\non resource: arn:aws:kms:us-east-1:111122223333:key/1234\nbecause no identity-based policy allows the kms:Decrypt action" },
      steps: [
        { do: "What it shows.",
          tells: "The file is encrypted with a KMS key, and the role `web-app` may not use that key. The message names all three: who, what action, and which resource. [[i_denied s3_kms]]" },
        { do: "What it rules out.", tells: "A missing S3 permission as the first problem. It would name `s3:GetObject`." },
        { do: "The rule to keep.", tells: "Read the action in the message. Often it isn't the one you see in your code." }
      ],
      fix: "allow `kms:Decrypt` on this one key for this role. If it still fails, read the key's own policy." },
    { id: "r09", group: "read", imp: "more", title: "Where the seconds go", says: "What does this tell you?", sim: true,
      ex: { label: "Timing from curl, in seconds since the start",
        code: "name lookup     0.004\nconnected       0.021\nTLS finished    0.058\nfirst byte      4.912\ntotal           4.930" },
      steps: [
        { do: "What it shows.",
          tells: "The server thinks for almost five seconds before it sends the first byte. Then the reply arrives at once. [[curl_man]]" },
        { do: "What it rules out.", tells: "DNS, the network, TLS and a big download." },
        { do: "The rule to keep.", tells: "First byte minus TLS is the time the server spends thinking." }
      ],
      fix: "go to the server's side: a trace or the log of this one request, then the slowest query." },
    { id: "r10", group: "read", imp: "more", title: "Same body, different answer", says: "What does this tell you?", sim: true,
      ex: { label: "Two calls from the same web page",
        code: "POST /orders        -> 201\ncontent-type: application/json\n{\"item\": 17, \"count\": 2}\n\nPUT /orders/42      -> 415\ncontent-type: text/plain;charset=UTF-8\n{\"item\": 17, \"count\": 2}" },
      steps: [
        { do: "What it shows.",
          tells: "415 means \"I don't accept this kind of data\". The body is JSON, but the second call says it's plain text. [[mdn_415]]" },
        { do: "What it rules out.", tells: "Sign-in, the route and the values. The server refused it because of the label." },
        { do: "The rule to keep.", tells: "Compare the headers before you compare the code." }
      ],
      fix: "set `content-type: application/json` in the code of the second call. A browser sends `text/plain` when the code passes text and names no type." },
    { id: "b01", group: "bug", imp: "more", title: "The call that always ends in 502", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Python, a Lambda function behind a REST API",
        code: "def handler(event, context):\n    orders = load_orders()\n    return {\n        \"statusCode\": 200,\n        \"headers\": {\"Content-Type\": \"application/json\"},\n        \"body\": {\"orders\": orders}\n    }" },
      steps: [
        { do: "The bug.", tells: "`body` is an object, and API Gateway wants text there." },
        { do: "What users see.", tells: "A 502 on every call. The function's log looks fine, because the code ran to its end. [[a_proxyint l_apigw]]" },
        { do: "The rule to keep.", tells: "A 502 and a clean log? Look at the shape of the reply." }
      ],
      fix: "Turn the object into text with `\"body\": json.dumps({\"orders\": orders})`." },
    { id: "b02", group: "bug", imp: "more", title: "Saved, but not always", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "JavaScript, a Lambda function. table.save writes to a database",
        code: "export const handler = async (event) => {\n  const order = JSON.parse(event.body);\n  table.save(order);\n  return { statusCode: 200, body: \"saved\" };\n};" },
      steps: [
        { do: "The bug.", tells: "There's no `await` before `table.save`. The function answers while the save is still on its way." },
        { do: "What users see.",
          tells: "A 200 every time, but some orders arrive late or never. After the answer, Lambda freezes this copy of the function, and the save goes on only if the copy is used again. [[l_env]]" },
        { do: "The rule to keep.", tells: "It works most of the time, and there's no error? Look for a missing `await`." }
      ],
      fix: "Write `await table.save(order)`. Then a failed save also shows up as an error." },
    { id: "b03", group: "bug", imp: "more", title: "It passes the test in the console", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Python, a Lambda function behind API Gateway, and its log",
        code: "def handler(event, context):\n    item = event[\"body\"][\"item\"]\n    save(item)\n    return {\"statusCode\": 200, \"body\": \"saved\"}\n\nTypeError: string indices must be integers, not 'str'" },
      steps: [
        { do: "The bug.", tells: "API Gateway hands the body over as text, and the code treats it as an object. [[a_proxyint a_payload]]" },
        { do: "What users see.",
          tells: "An error on every real call. The test in the console works, because someone typed that test event by hand, with an object in it." },
        { do: "The rule to keep.",
          tells: "A test event that you typed yourself isn't the real event. Use the console's template for API Gateway and put your own body in it, as text, or print one real event to the log while you test, without personal data." }
      ],
      fix: "Read the text first, with `json.loads(event[\"body\"])[\"item\"]`." },
    { id: "b04", group: "bug", imp: "more", title: "A CORS error, but only on some calls", says: "Where is the bug, and what do users see?",
      sim: true,
      ex: { label: "JavaScript, a Lambda function behind a REST API",
        code: "const cors = { \"Access-Control-Allow-Origin\": \"https://shop.example.com\" };\n\nexport const handler = async (event) => {\n  const order = JSON.parse(event.body);\n  if (!order.email) {\n    return { statusCode: 400, body: \"email is missing\" };\n  }\n  await save(order);\n  return { statusCode: 200, headers: cors, body: \"ok\" };\n};" },
      steps: [
        { do: "The bug.",
          tells: "The 400 reply has no CORS header. With a proxy integration, the function itself must add it to every reply. [[a_cors a_proxyint]]" },
        { do: "What users see.",
          tells: "Good orders work. An order without an email shows a CORS error in the console, and \"email is missing\" never reaches the page." },
        { do: "The rule to keep.", tells: "A CORS error on some calls only? A real error is hiding behind it." }
      ],
      fix: "Put `headers: cors` on both replies. Catch a failed `save` and a body that isn't JSON too, because the 502 that API Gateway then sends has no CORS header either. [[l_apigw]]" },
    { id: "b05", group: "bug", imp: "more", title: "Big customers miss some orders", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Python, a query to DynamoDB",
        code: "def orders_of(customer):\n    reply = table.query(\n        KeyConditionExpression=Key(\"customer\").eq(customer)\n    )\n    return reply[\"Items\"]" },
      steps: [
        { do: "The bug.", tells: "It reads only the first page. One Query call returns at most 1 MB. [[d_page]]" },
        { do: "What users see.",
          tells: "Everything is fine for small customers. For the biggest ones some orders are missing, and there's no error anywhere." },
        { do: "The rule to keep.", tells: "Rows are missing, and there's no error? Look for a page limit." }
      ],
      fix: "While the reply has a `LastEvaluatedKey`, call again and pass that value as `ExclusiveStartKey`. [[d_page]]" },
    { id: "b06", group: "bug", imp: "more", title: "Some customers get three invoices", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Python, a Lambda function that reads messages from an SQS queue",
        code: "def handler(event, context):\n    for record in event[\"Records\"]:\n        send_invoice(json.loads(record[\"body\"]))" },
      steps: [
        { do: "The bug.", tells: "One message that fails stops the loop, and then the whole batch goes back to the queue. [[l_sqs]]" },
        { do: "What users see.",
          tells: "Invoices that were already sent go out again with every new try. The ones behind the bad message have to wait." },
        { do: "The rule to keep.", tells: "A loop over a batch? Ask what happens when number 7 fails." }
      ],
      fix: "Catch the error for each message, return the failed ones in `batchItemFailures`, and turn on `ReportBatchItemFailures`. And make `send_invoice` safe to repeat. [[l_sqs]]" },
    { id: "b07", group: "bug", imp: "more", title: "Somebody else's shoes in the cart", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Python, a Lambda function",
        code: "cart = []\n\ndef handler(event, context):\n    cart.append(event[\"item\"])\n    return {\"items\": cart}" },
      steps: [
        { do: "The bug.",
          tells: "`cart` is made once per copy of the function, not once per call. It lives on, and the next user gets what is already in it. [[l_env]]" },
        { do: "What users see.",
          tells: "The items of everyone who used this copy before them, and the list grows with each call. On a laptop it doesn't happen, because each run starts fresh." },
        { do: "The rule to keep.", tells: "Code outside the handler runs once per copy. Code inside runs once per call." }
      ],
      fix: "Make the list inside the handler, and keep the carts in a database. Outside the handler, put only what all users may share, such as clients and connections. [[l_best]]" },
    { id: "b08", group: "bug", imp: "less", title: "Too many errors in the report", says: "Where is the bug, and what do users see?", sim: true,
      ex: { label: "Shell. Each line has an address, a method, a path, a status and a size",
        code: "$ cat access.log\n10.0.1.7 GET /orders     200 1532\n10.0.1.9 GET /orders/500 200 871\n10.0.2.4 GET /cart       500 44\n10.0.2.4 GET /cart       200 1500\n\n$ grep 500 access.log | wc -l\n3" },
      steps: [
        { do: "The bug.", tells: "`grep` finds 500 anywhere in the line. Here it also counts an order number and a size." },
        { do: "What users see.", tells: "A report with three errors, although there was only one." },
        { do: "The rule to keep.", tells: "Count a field, not a piece of text." }
      ],
      fix: "Compare only the status, which is the fourth field: `awk '$4 == 500' access.log | wc -l`. [[man_awk]]" }
  ];
})();
