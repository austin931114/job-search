// Web and mobile interview guide, part 2: the quick review, how to answer, and the commands by question.
// Text markup: `code`, **bold**, and [[key other-key]] for sources (keys of web-sources.js).
(function () {
  var G = window.INTERVIEW.web;
  G.ideas = [
    { imp: "more", t: "Find the layer first.",
      d: "A request passes from the browser or app to DNS (the name lookup), CloudFront (AWS's network of caches), API Gateway (the front door for APIs), Lambda (code that runs on demand), and then a database. Work out which one answered last. Start there." },
    { imp: "more", t: "Read the status code, then ask who sent it.",
      d: "400 to 499 means the request was refused as sent. 500 to 599 means a server failed. CloudFront, API Gateway and the app can all send the same number. [[w_status]]" },
    { imp: "more", t: "Compare a good call with a bad call.",
      d: "Put them side by side. Change one thing at a time until the bad one works. The last thing you changed points to the cause." },
    { imp: "more", t: "Follow the request from log to log.",
      d: "Each AWS service gives a request its own ID. API Gateway's access log can record its own ID and the function's. Use the second one to find the call in the function's log. [[a_logvars l_logs]]" },
    { imp: "more", t: "After a partial failure, make three lists.",
      d: "What finished, what didn't, and what you can't tell. Fix the cause, then run it again in a way that's safe to repeat." },
    { imp: "more", t: "Retries create duplicates.",
      d: "Idempotent means that doing it twice has the same result as doing it once. Lambda and SQS (AWS's message queue) can deliver the same event again, so the code has to be idempotent. [[l_async q_std b_idem]]" },
    { imp: "more", t: "Three Lambda metrics to read first.",
      d: "Errors counts calls that ran and failed, timeouts included. Throttles counts calls that never started. Duration shows how close you are to the timeout. [[l_metrics]]" },
    { imp: "more", t: "Lambda reuses its environment.",
      d: "The copy of your function that just ran often serves the next call too. Anything left in memory or in the `/tmp` folder is still there. [[l_env]]" },
    { imp: "more", t: "502 is a bad answer, 504 is no answer in time.",
      d: "From a REST API in API Gateway, 502 usually means that the Lambda function crashed or replied in the wrong shape. 504 means the backend was slower than the limit (29 seconds by default) or couldn't be reached. [[l_apigw a_gwtypes a_limits]]" },
    { imp: "more", t: "401 is \"who are you?\" and 403 is \"you can't do that\".",
      d: "One trap: API Gateway's 403 \"Missing Authentication Token\" often means a wrong path or method, even when your token is fine. [[w_401 a_gwtypes]]" },
    { imp: "more", t: "CORS is a rule only browsers enforce.",
      d: "CORS decides whether a page from one site may read a reply from another. If curl (a command-line tool that sends requests) works and the browser fails, look at CORS first. [[w_cors]]" },
    { imp: "more", t: "Cognito has two halves.",
      d: "Cognito is AWS's sign-in service. A user pool signs people in and gives them tokens. An identity pool swaps a token for temporary AWS credentials. [[c_what]]" },
    { imp: "more", t: "A Lambda function in a VPC has no internet by default.",
      d: "A VPC is your private network in AWS. The function needs a private subnet (a slice of that network) with a route to a NAT gateway, the device that lets private machines call out. [[l_vpc]]" },
    { imp: "more", t: "A release has two caches to get past.",
      d: "CloudFront keeps a copy and so does the browser. An invalidation, the command that clears CloudFront's copies, doesn't touch the browser. [[f_inv]]" },
    { imp: "more", t: "Restore first, explain second, prevent third.",
      d: "In an incident, get the customer working again. Then find the root cause. Then make sure it can't come back. The job posting asks for people who lead the fix and go deep on the root cause. [[z_job]]" }
  ];
  G.symptoms = [
    { imp: "more", see: "\"CORS error\" in the browser, but curl works",
      check: "The reply has no CORS headers, or the browser's test request (the preflight) failed. First: the OPTIONS row in the Network panel, then the `Access-Control-Allow-Origin` header.",
      s: "w_cors", cmd: "curl -i -X OPTIONS URL -H \"Origin: SITE\" -H \"Access-Control-Request-Method: POST\"" },
    { imp: "more", see: "403 \"Missing Authentication Token\"",
      check: "Wrong path or method, or an unsigned call to a method with IAM sign-in. First: the exact URL and method, then whether the API was deployed to that stage.",
      s: "a_gwtypes i_sig", cmd: "aws apigateway get-deployments --rest-api-id ID" },
    { imp: "more", see: "401 from API Gateway",
      check: "The token is missing, expired or the wrong type. First: decode the token: `exp`, `aud`, `scope`, `token_use`.", s: "a_jwt c_verify",
      cmd: "cut -d. -f2 token.txt | tr '_-' '/+' | base64 -d" },
    { imp: "more", see: "403 \"User is not authorized\"",
      check: "The authorizer or a policy said no. First: the policy the authorizer returned, and its cache.", s: "a_authout",
      cmd: "aws logs tail /aws/lambda/AUTHORIZER --since 1h" },
    { imp: "more", see: "413", check: "The body is too large. First: size of the body against 10 MB.", s: "a_limits", cmd: "wc -c body.json" },
    { imp: "more", see: "429", check: "Throttled: too many calls. First: which limit was hit: usage plan, method, account.", s: "a_throttle",
      cmd: "aws apigateway get-usage-plans" },
    { imp: "more", see: "500, and nothing in the function's log",
      check: "API Gateway couldn't start the function. First: permission to invoke it, then throttles.", s: "l_apigw a_httplambda",
      cmd: "aws lambda get-policy --function-name NAME" },
    { imp: "more", see: "502 from API Gateway",
      check: "The function crashed or replied in the wrong shape. First: the function's log for that request.", s: "l_apigw",
      cmd: "aws logs tail /aws/lambda/NAME --since 1h" },
    { imp: "more", see: "504 from API Gateway",
      check: "The backend was too slow or couldn't be reached. First: IntegrationLatency, then the backend's own log.", s: "a_gwtypes a_metrics",
      cmd: "CloudWatch: IntegrationLatency next to Latency" },
    { imp: "more", see: "`Task timed out` in a Lambda log",
      check: "Something the function calls is slow, or there's no network route to it. First: the last log line before the timeout.", s: "l_net",
      cmd: "aws logs filter-log-events --log-group-name /aws/lambda/NAME --filter-pattern \"Task timed out\"" },
    { imp: "more", see: "Lambda Throttles above 0",
      check: "More calls at once than the limit allows. First: ConcurrentExecutions, then reserved concurrency.", s: "l_metrics l_reserved",
      cmd: "aws lambda get-function-concurrency --function-name NAME" },
    { imp: "more", see: "`Max Memory Used` equals `Memory Size`", check: "The function ran out of memory. First: the input size of the failed calls.",
      s: "l_logs", cmd: "aws lambda get-function-configuration --function-name NAME --query \"[Timeout,MemorySize]\"" },
    { imp: "more", see: "`redirect_mismatch` at sign-in",
      check: "The callback URL isn't on the allowed list exactly as sent. First: the app client's callback URLs, letter by letter.", s: "c_trouble",
      cmd: "aws cognito-idp describe-user-pool-client --user-pool-id ID --client-id ID" },
    { imp: "more", see: "`AccessDenied` from an SDK",
      check: "A policy is missing, or one denies it. First: the message itself: who, which action, which resource, which policy type.", s: "i_denied",
      cmd: "aws sts get-caller-identity" },
    { imp: "more", see: "CloudFront 403 on an S3 site",
      check: "The bucket doesn't trust CloudFront, or the file isn't there. First: the bucket policy, then the file name.", s: "f_403 s_get",
      cmd: "aws s3api get-bucket-policy --bucket NAME" },
    { imp: "more", see: "CloudFront 502",
      check: "CloudFront and your server couldn't agree on TLS (encryption). First: the server's certificate: name, date, chain.", s: "f_502",
      cmd: "openssl s_client -connect ORIGIN:443 -servername ORIGIN" },
    { imp: "more", see: "CloudFront 504",
      check: "A firewall blocks CloudFront, or your server is slow. First: the server's security group, then its response time.", s: "f_504",
      cmd: "curl -s -o /dev/null -w \"%{http_code} %{time_total}\" https://ORIGIN/PATH" },
    { imp: "more", see: "Old page after a release", check: "A cache still holds the old copy. First: a private window, then CloudFront's cache.",
      s: "f_inv", cmd: "curl -I URL" },
    { imp: "more", see: "Blank page after a release",
      check: "Old HTML asks for script files that are gone. First: 404s on `.js` files in the Network panel.", s: "w_cache",
      cmd: "Browser: Network panel, filter by JS, look for 404" },
    { imp: "more", see: "Refresh on `/dashboard` gives 403 or 404", check: "There's no file with that name. First: the rewrite to `/index.html`.",
      s: "h_redir f_errpage", cmd: "curl -I https://SITE/dashboard" },
    { imp: "more", see: "Database says \"too many connections\"",
      check: "Each copy of the app opens its own connection. First: connection count, then RDS Proxy.", s: "l_rds",
      cmd: "select state, count(*) from pg_stat_activity group by state;" },
    { imp: "more", see: "Works on Wi-Fi, fails on cellular",
      check: "A VPN or allow list, a slow signal, or a fixed IPv4 address in the app. First: the same URL in the phone's browser on cellular.",
      s: "g_ipv6", cmd: "Phone: open the API address in the browser, on cellular" }
  ];
  G.patternLines = [
    { t: "It stops halfway.", d: "Make three lists: done, not done, can't tell. Check the real system before you run anything again." },
    { t: "It works sometimes.",
      d: "Get a number, such as 2% since 10:00. Then put failed calls next to good ones and find what the failed ones share." },
    { t: "It works here and fails there.", d: "Name the two cases. Cross off what is the same, and swap one difference at a time." }
  ];
  G.method = { intro: "Interviewers can't see your thinking, so say it. These steps work for every scenario in this guide.",
    steps: [
      { imp: "more", t: "Size it.", d: "Who's affected, since when, how badly? What changed just before?" },
      { imp: "more", t: "Restore if you can.", d: "If a release caused it, roll back now and study it later." },
      { imp: "more", t: "Reproduce it.", d: "Get the exact request that fails. If you can't, get the time, the user and the request ID." },
      { imp: "more", t: "Find the layer.", d: "Which hop answered last: browser, DNS, CloudFront, API Gateway, function or database?" },
      { imp: "more", t: "Compare.", d: "Put a working case beside the failing one and list every difference." },
      { imp: "more", t: "Read the logs.", d: "Search by request ID and by time. Read the first error. The later ones are often just fallout." },
      { imp: "more", t: "Change one thing.", d: "Say what you expect to happen before you do it. Then check." },
      { imp: "more", t: "Close the loop.", d: "Tell the customer what failed, why, what to do now and how to stop it coming back." }
    ],
    table: { title: "Quick tests that rule out a layer", head: ["Test", "If it now works, look at"],
      rows: [
        ["Run the same request in curl", "Browser rules: CORS, cookies, extensions"],
        ["Open a private window", "The browser's cache or cookies"],
        ["Switch to another network", "DNS, VPN, firewall or allow list"],
        ["Call the API Gateway URL, skipping CloudFront", "CloudFront's settings"],
        [
          "Use the API Gateway console's test button",
          "Whether the change was deployed. Then the caller's sign-in, CORS or throttling [[a_test a_deploy]]"
        ],
        ["Invoke the function directly with the same event", "API Gateway or its permission to call the function"],
        ["Sign in as another user on the same device", "That user's account or data"]
      ] },
    phrases: [
      "\"Random just means that I haven't found the pattern yet. What do the failed calls share?\"",
      "\"I have a call that works, so I'll use it as my reference.\"",
      "\"What state is everything in? Done, not done, and can't tell.\"",
      "\"Before I change this, here is what I expect to happen.\"",
      "\"I haven't run that service in production. Here is how I'd find out.\""
    ],
    tip: "Close every case with four short lines: what failed, why, what to do now, and how you stop it next time." };
  G.commands = [
    { q: "What does the server really answer?",
      rows: [
        { c: "curl -i URL", imp: "more",
          m: "The status, the headers and the body, without a browser. If this works and the page doesn't, look at browser rules. [[w_cors]]" },
        { c: "curl -s -o /dev/null -w \"dns %{time_namelookup} tls %{time_appconnect} first %{time_starttransfer} total %{time_total}\" URL",
          imp: "more", m: "Where the time goes: the name, the secure connection, then the server. [[f_504]]" },
        { c: "curl -I URL", imp: "more",
          m: "Headers only. Behind CloudFront, `x-cache` says hit or miss, and `age` says how old the copy is. [[w_cache]]" }
      ] },
    { q: "Is it the name or the certificate?",
      rows: [
        { c: "dig HOST", imp: "more", m: "Where the name points. No answer means that DNS is the problem." },
        { c: "openssl s_client -connect HOST:443 -servername HOST", imp: "more",
          m: "The certificate a server sends for that name: dates, name and chain. [[f_502]]" }
      ] },
    { q: "Did the function run, and what did it say?",
      rows: [
        { c: "aws logs tail /aws/lambda/NAME --since 1h --follow", imp: "more",
          m: "New log lines as they come. No line for your call means that it never ran." },
        { c: "aws lambda get-policy --function-name NAME", imp: "more",
          m: "Who may call the function. A missing or wrong entry here gives a 500 at the API. [[l_apigw a_httplambda]]" },
        { c: "aws lambda get-function-configuration --function-name NAME --query \"[Timeout,MemorySize]\"", imp: "more",
          m: "The two limits to compare with the REPORT line. [[l_logs]]" },
        { c: "aws lambda get-function-concurrency --function-name NAME", imp: "less",
          m: "The reserved number, if someone set one. It is also a maximum. [[l_reserved]]" },
        { c: "aws lambda get-function-event-invoke-config --function-name NAME", imp: "less",
          m: "Retries and the destination for failed async events. [[l_async l_dlq]]" }
      ] },
    { q: "Is the API what I think it is?",
      rows: [
        { c: "aws apigateway get-deployments --rest-api-id ID", imp: "more",
          m: "When a REST API was last deployed. A method added after that date doesn't exist for callers. [[a_deploy]]" },
        { c: "aws apigatewayv2 get-routes --api-id ID", imp: "less",
          m: "The routes of an HTTP API. A path that matches none of them gives 404. [[a_routes]]" }
      ] },
    { q: "Who am I, and am I allowed?",
      rows: [
        { c: "aws sts get-caller-identity", imp: "more", m: "The user or role you really are. Run it in the place that fails. [[i_whoami]]" },
        { c: "aws configure list", imp: "less", m: "Which keys and which Region the command line uses, and where they come from." }
      ] },
    { q: "Is the file there, and is it the new one?",
      rows: [
        { c: "aws s3api head-object --bucket NAME --key PATH", imp: "more",
          m: "Whether the file exists, its size and its content type. Run it as someone who may list the bucket, or a missing file gives 403 too. [[s_head]]" },
        { c: "aws s3api get-bucket-policy --bucket NAME", imp: "more",
          m: "Who may read the bucket. For CloudFront, look for your distribution's ID. [[f_oac]]" },
        { c: "aws cloudfront create-invalidation --distribution-id ID --paths \"/index.html\"", imp: "less",
          m: "Clears the old copy in CloudFront. It can't clear a browser. If your server answers `/` itself, add that path too. [[f_inv f_root]]" }
      ] },
    { q: "Can the app reach the database?",
      rows: [
        { c: "nc -zv HOST 5432", imp: "more",
          m: "Whether the port can be reached from where the app runs. A timeout points to a security group or a route. [[r_trouble]]" },
        { c: "select state, count(*) from pg_stat_activity group by state;", imp: "more",
          m: "In Postgres: who holds the connections. Many idle ones mean that the app doesn't give them back." }
      ] }
  ];
})();
