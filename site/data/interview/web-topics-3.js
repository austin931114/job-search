// Web and mobile interview guide, part 5: hosting, data, permissions and logs.
(function () {
  var G = window.INTERVIEW.web;
  G.topics = (G.topics || []).concat([
    { id: "cf-basics", group: "hosting", imp: "more", title: "CloudFront origins and behaviors",
      terms: ["cloudfront", "cdn", "cloudfront-origin", "cloudfront-behavior", "cache-key"],
      what: "CloudFront is AWS's CDN: it keeps copies of your files at many places near users. An origin is where it fetches the real content, and a behavior is a rule that says which paths go to which origin, and how to cache them. [[f_how f_behavior]]",
      breaks: [
        "**The wrong behavior matches.** Rules are tried in order. If `/*` settings catch `/api/*`, your API replies get cached. [[f_behavior]]",
        "**Something is dropped on the way.** By default, query strings, cookies and most headers don't reach your origin. The app then ignores a filter or thinks nobody is signed in. [[f_origreq]]",
        "**`Authorization` is removed** from GET and HEAD requests unless you pass it on. The API says 401. [[f_custom f_401]]",
        "**POST returns 403** because the behavior allows only GET and HEAD. [[f_403m]]"
      ],
      checks: [
        "Which behavior matched this path? Compare its settings with a path that works.",
        "Call the origin directly and through CloudFront, and compare the replies.",
        "The standard log has a field called `x-edge-result-type`: Hit, Miss or Error. [[f_logs]]"
      ],
      q: "Search on the site works when you call the server directly. Through CloudFront, every search returns the same results. Why?",
      a: "That sounds like the CDN is treating every search as the same page. A cache decides what's \"the same\" by its cache key, and that's often just the address without the query string. So the first search gets stored, and the next person gets that copy, whatever they typed. By default CloudFront also doesn't pass query strings on to the server. I'd test two searches through CloudFront and look at the headers to see if the second is a hit from cache. Then I'd make the same two calls to the server directly. The fix is to add the query string to the cache key for that path. CloudFront then sends it on to the server as well. I'd use a separate rule, so images and scripts stay cached. Just turning the cache off isn't enough, because the query string still wouldn't reach the server.",
      basis: "know" },
    { id: "cf-cache", group: "hosting", imp: "more", title: "CloudFront caching and invalidation",
      terms: ["cloudfront", "cloudfront-invalidation", "cache-control", "private-window", "curl"],
      what: "CloudFront keeps a file until its time runs out, which is 24 hours by default if nothing else says so. An invalidation removes files early, but only from CloudFront and not from browsers. [[f_expire f_inv]] **Best habit:** put a version in the file name, like `app.4f2c.js`. AWS recommends this over invalidation when files change often. For files without a version, such as HTML, give browsers a short time with `max-age` and CloudFront a longer one with `s-maxage`. [[f_update f_expire]]",
      breaks: [
        "You upload a new file under the same name. CloudFront keeps serving the old one. [[f_update]]",
        "You invalidate, and one user still sees the old page. Their own browser has it. [[f_inv]]",
        "You invalidate only `/index.html`, but users ask for `/`. If your server answers `/` itself, as an S3 website address does, those are two copies. Invalidate both. [[f_root]]",
        "Many errors, such as 404 and 502, get cached too, for 10 seconds by default. The site looks broken just after you fixed it. [[f_errcache f_status]]"
      ],
      checks: [
        "`curl -I <url>` and read `x-cache` and `age`. A hit with a high age is an old copy.",
        "`aws cloudfront create-invalidation --distribution-id <id> --paths \"/\" \"/index.html\"`"
      ],
      q: "You ran an invalidation and one customer still sees the old page. What now?",
      a: "The invalidation only cleared CloudFront. That customer's browser can have its own copy, and I can't reach that from the server. First I'd check my own view, with curl, to see that CloudFront really serves the new page. Then I'd ask the customer to try a private window. If that shows the new page, it's their browser's cache, and a hard reload fixes it for them. Then I'd fix the reason, so it doesn't happen on each release. I'd look at the `Cache-Control` header on the HTML page. If it says to keep the page for a day, some users will see old pages for a day. HTML should be checked each time, and script files should have a version in their name.",
      basis: "know",
      next: [
        { q: "What decides whether two requests get the same copy?",
          a: "The cache key: the path, plus the query strings, headers and cookies you chose. Leave out one that matters, and people see the wrong page. [[f_key]]" },
        { q: "You cleared CloudFront, and one user still sees the old page. Why?",
          a: "Their own browser has a copy, and you can't clear that. A new file name for each release solves it. [[f_update]]" }
      ] },
    { id: "cf-oac", group: "hosting", imp: "more", title: "Origin Access Control for S3",
      terms: ["oac", "bucket-policy", "cloudfront-origin", "kms-key-policy", "s3-access-denied"],
      what: "Origin Access Control (OAC) lets CloudFront read a private S3 bucket, so nobody can go around CloudFront. The bucket's policy must allow CloudFront, and name your distribution. [[f_oac]]",
      ex: { label: "What OAC needs: one statement, inside \"Statement\" in the bucket policy",
        code: "{ \"Effect\": \"Allow\",\n  \"Principal\": { \"Service\": \"cloudfront.amazonaws.com\" },\n  \"Action\": \"s3:GetObject\",\n  \"Resource\": \"arn:aws:s3:::my-bucket/*\",\n  \"Condition\": { \"StringEquals\": { \"AWS:SourceArn\": \"arn:aws:cloudfront::123456789012:distribution/EXAMPLEID\" } } }" },
      breaks: [
        "The bucket policy wasn't updated, or it names another distribution. Every file returns 403. [[f_oac f_403]]",
        "The origin is the bucket's website address. OAC doesn't work with that one. [[f_oac]]",
        "The files are encrypted with your own KMS key (KMS is AWS's key service), and the key's policy doesn't allow CloudFront. [[f_oac]]",
        "Only one file returns 403. It's probably missing, because S3 hides \"not found\" from callers who may not list the bucket. [[s_get]]"
      ],
      checks: [
        "Do all files fail, or just one? All means the policy. One means the file.",
        "`aws s3api get-bucket-policy --bucket <name>` and look for `cloudfront.amazonaws.com` and your distribution's ID.",
        "`aws s3api head-object --bucket <name> --key <path>` tells you if the file exists. Run it as someone who may list the bucket, or a missing file gives 403 too. [[s_head]]"
      ],
      q: "A site on CloudFront and S3 returns 403 for every page. How do you fix it?",
      a: "Every page failing points to access, and not to one missing file. I'd check how CloudFront reads the bucket. With Origin Access Control, the bucket stays private and its policy allows CloudFront for this one distribution. So I'd open the policy and compare the distribution ID. A copied policy with an old ID is an easy mistake. Next I'd check that the origin is the normal bucket address and not the website address, since OAC doesn't work with that. If the files are encrypted with a customer key, the key policy also has to allow CloudFront. If only one page failed, I'd look for the file itself. S3 says 403 for a missing file when the caller can't list the bucket.",
      basis: "know" },
    { id: "cf-403", group: "hosting", imp: "more", title: "Every reason for a CloudFront 403",
      terms: ["http-403", "web-waf", "rate-based-rule", "oac", "cloudfront"],
      what: "A 403 means someone refused the request, and with CloudFront that can be CloudFront, the web firewall or your own server. The wording and the headers tell you which one. [[f_403]]",
      table: { head: ["Reason", "How to spot it"],
        rows: [
          ["S3 refused CloudFront", "All files fail. See OAC"],
          ["The file doesn't exist", "One path fails [[s_get]]"],
          ["The method isn't allowed", "GET works, POST fails [[f_403m]]"],
          ["AWS WAF blocked it", "Only some requests, often forms. Look in the WAF log [[w_actions]]"],
          ["The domain isn't on the distribution", "The `*.cloudfront.net` address works, your own domain doesn't [[f_403]]"],
          ["Country restriction", "Only users in some countries [[f_403]]"],
          ["Signed URL or cookie is missing or old", "Only private files [[f_403]]"],
          ["Your own server said 403", "The same call straight to the origin also gives 403 [[f_403]]"]
        ] },
      breaks: [],
      checks: [
        "Call the origin directly. If it also says 403, CloudFront is only passing it on.",
        "Compare one working path and one failing path through CloudFront."
      ],
      q: "CloudFront returns 403 for some users only. What do you compare?",
      a: "I'd take one user who works and one who doesn't, and compare four things: where they are, how they connect, what they ask for and how they're signed in. If the failing users are all in one country, I'd check for a country restriction. If they share an office network, the web firewall may be blocking that address or a rule may match something they send. If it's only private files, a signed URL may have expired. If it's one path, the file may be missing. If WAF logging is on, that's quick to check, because the log names the rule or rule group that blocked a request. If a rule is too strict, I'd switch it to count for a while, which only records matches, and then tune it.",
      basis: "know" },
    { id: "cf-5xx", group: "hosting", imp: "more", title: "CloudFront 502, 503 and 504",
      terms: ["cloudfront-origin", "http-502", "tls", "certificate-chain", "subject-alternative-name", "openssl-s-client"],
      what: "These mean CloudFront reached for your origin and something went wrong there. 502 is a broken connection or a bad reply, 503 is usually an overloaded origin, and 504 is no reply in time. [[f_502 f_503 f_504]]",
      table: { head: ["Code", "Usual cause", "Check"],
        rows: [
          ["502", "The origin's certificate is expired, names another domain or lacks its middle certificate", "The openssl line below"],
          ["503", "The origin is out of capacity, or an edge function failed", "CPU and errors on the origin"],
          ["504", "A firewall blocks CloudFront, or the origin is slow", "Security group, then the time to first byte"]
        ] },
      ex: { label: "Check the origin's certificate", code: "openssl s_client -connect origin.example.com:443 -servername origin.example.com" },
      breaks: [
        "The certificate on the origin expired overnight. Direct visitors get a warning, CloudFront users get a 502. [[f_502]]",
        "The security group allows only the office address. AWS has a ready-made list of CloudFront's addresses to allow. [[f_edges]]",
        "The origin needs 45 seconds. CloudFront waits 30 by default. [[f_origin]]",
        "CloudFront tries again for GET, but not for POST. So forms fail while pages load. [[f_origin]]"
      ],
      checks: [
        "In that line, `-servername` must be the name CloudFront asks for. That's the origin's own name, or your site's name if CloudFront passes the `Host` header on. [[f_502]]",
        "`X-Cache: Error from cloudfront` doesn't prove who made the error. CloudFront can add it to errors that it only passed on. [[f_502]]",
        "Compare your server's log with CloudFront's. If your server never saw the request, look at the firewall or TLS."
      ],
      q: "CloudFront returns 502, but the server works when you open it directly. What do you check?",
      a: "I'd look at TLS first. A 502 from CloudFront often means that it couldn't make a secure connection to the server. \"Works when I open it directly\" can be misleading. Maybe I opened it over plain HTTP, or by another name, or my browser already knew a certificate that was missing. So I'd run openssl against the server with the exact name CloudFront uses. I'd check three things: is the certificate in date, does the name match, and is the full chain there? Then I'd check the ports and that the server accepts the TLS versions CloudFront is set to use. If the certificate is fine, I'd see if the server closes connections early or sends broken replies under load. The user talks to CloudFront, and CloudFront talks to the server. Those are two separate TLS connections, and they can fail separately.",
      basis: "know" },
    { id: "s3-web", group: "hosting", imp: "less", title: "S3 static website hosting",
      what: "S3 stores files, and it can serve a folder of HTML, scripts and images as a website with no server. The bucket has a website address (HTTP only, public files) and a normal address that CloudFront can use privately. [[s_web]]",
      breaks: [
        "**403.** The files aren't public, or Block Public Access, the switch that stops all public reading, is on. [[s_403]]",
        "**404.** There's no file with that exact name. Capitals count, so `Index.html` isn't `index.html`. [[s_weberr]]",
        "**HTTPS doesn't work** on the website address. Put CloudFront in front. [[s_web]]",
        "**The browser downloads the page** instead of showing it. The file's `Content-Type` is wrong."
      ],
      checks: [
        "Which address is it: `s3-website` in the name, or the normal one? They behave differently for errors and for `/`.",
        "`aws s3api head-object --bucket <name> --key index.html` shows the file's content type. [[s_head]]"
      ],
      q: "How would you host a React site on AWS, and what would you watch out for?",
      a: "I'd ask first if it needs a server. A plain React app is just files, so S3 with CloudFront in front works well. A Next.js app that builds pages on a server needs something that runs code, like Amplify. For the simple case, I'd keep the bucket private and let only CloudFront read it. CloudFront gives me HTTPS, my own domain and speed. I'd watch three things. Refreshing a page like `/settings` fails unless I send unknown paths to `index.html`. The HTML must not be cached for long, or users see old releases. And script files need a version in their name.",
      basis: "know" },
    { id: "s3-upload", group: "hosting", imp: "more", title: "S3 uploads from a web or mobile app",
      terms: ["presigned-url", "multipart-upload", "http-413", "http-504", "api-gateway"],
      what: "A presigned URL is a link that lets someone upload or download one file for a limited time, without AWS keys. Multipart upload sends a large file in parts, so only a failed part must be sent again. [[s_presign s_mpu]]",
      breaks: [
        "**Large files only.** They pass through API Gateway (10 MB at most) or Lambda (6 MB, which is about 4.5 MB of real file, because files travel as longer text). Send them straight to S3 with a presigned URL. [[a_limits l_limits a_binary]]",
        "**The link dies early.** It stops working when the keys that signed it expire, even if you asked for 7 days. [[s_presign]]",
        "**403 on upload.** The method, file name or a signed header differs from what was signed. [[s_presign]]",
        "**CORS on the bucket.** The browser needs a CORS rule on the bucket that allows PUT from your site. [[s_cors]]",
        "**Paying for nothing.** Parts of unfinished uploads stay until you remove them. Add a rule that deletes them. [[s_mpuabort]]"
      ],
      checks: [
        "Read the XML body that S3 returns. It names the reason, such as `SignatureDoesNotMatch` or `AccessDenied`.",
        "One PUT can hold 5 GB at most. AWS suggests multipart from about 100 MB. [[s_upload s_mpu]]"
      ],
      q: "Small uploads work and large ones fail. How do you find the cause?",
      a: "The size is the difference, so I'd look for the first limit on the path. I'd also find the exact size where it starts to fail, because that number often names the limit. Around 1 MB is a common web server default. 6 MB is Lambda, 10 MB is API Gateway. If there's no fixed size and it fails after about the same time, it's a timeout on a slow connection. Then I'd read the status code. A 413 means too large. A 504 means too slow. The lasting fix is to stop sending files through the API. The app asks the API for a presigned URL and uploads straight to S3, in parts if the file is big. Then a dropped connection only costs one part.",
      basis: "know",
      next: [
        { q: "Why send large files straight to S3 and not through the API?",
          a: "API Gateway takes 10 MB at most, and Lambda about 6. A presigned URL lets the phone talk to S3 directly. [[a_limits l_limits]]" },
        { q: "A presigned URL says it's valid for a day, but it stops after an hour. Why?",
          a: "It was signed with temporary credentials. When they expire, the URL dies too. [[s_presign]]" }
      ] },
    { id: "amp-host", group: "hosting", imp: "more", title: "Amplify hosting and build settings",
      terms: ["amplify", "lock-file", "environment-variable", "build-artifact", "webhook", "url-rewrite"],
      what: "AWS Amplify builds your web app from Git and hosts it, with HTTPS and a CDN. There are two hosting products: the newest Amplify (Gen 3), which AWS recommends for new apps, and Amplify Hosting, which works with the older generations. [[g_welcome h_welcome]]",
      ex: { label: "amplify.yml: the build file for Amplify Hosting",
        code: "version: 1\nfrontend:\n  phases:\n    preBuild:\n      commands: [ npm ci ]\n    build:\n      commands: [ npm run build ]\n  artifacts:\n    baseDirectory: build\n    files: [ \"**/*\" ]" },
      breaks: [
        "**The build can't find something.** A package, a Node.js version or a variable that exists on your computer but not in the build. [[h_ssr h_env]]",
        "**The wrong folder.** `baseDirectory` names the folder with the finished site. If that folder doesn't exist, the build fails. If it's the wrong one, the build can pass and pages say access denied. [[h_redirtb h_yml]]",
        "**A variable is empty while the site runs.** In Amplify Hosting, server code in Next.js doesn't see the variables unless the build writes them to a file. [[h_ssrenv]]",
        "**A new commit doesn't start a build.** The webhook, the message GitHub sends on each push, is missing or failed. [[h_build]]",
        "**Refresh gives 404.** The rewrite for single-page apps is missing. [[h_redir]]",
        "**One user sees another's page.** The newest Amplify doesn't use cookies to tell pages apart in its cache. Send `Cache-Control: private` on signed-in pages. [[g_cache]]"
      ],
      checks: [
        "Console: open the build and read the log from the top. The first error matters. The rest follow from it.",
        "`aws amplify get-job --app-id <id> --branch-name main --job-id <n>` for Amplify Hosting.",
        "`aws amplifygen3 logs get --log-type build --deployment-id <id>` for the newest one. [[g_logs]]"
      ],
      q: "The app builds on the developer's laptop but fails in Amplify. How do you approach it?",
      a: "Same code, two places, so I'd compare the places. What's different is usually the version of Node.js, a package that isn't in the lock file, a missing variable, or a file name with a different capital letter. A Mac often ignores capitals in file names. Linux doesn't. I'd read the build log from the top and stop at the first error. Then I'd run a clean install on the laptop, the same way the build does it. If that fails too, the laptop was hiding the problem. If the build passes and the site is broken, I'd check that it publishes the right folder. To stop it coming back, I'd pin the Node.js version and list every variable the build needs.",
      basis: "know" },
    { id: "amp-backend", group: "hosting", imp: "less", title: "The Amplify backend",
      what: "Amplify can also create a backend for your app: a database, sign-in and a data API. What that means depends on the generation, so ask which one the customer uses. [[g_welcome g_gen2]] Sources: [[g_welcome g_gen2 h_build]]",
      table: { head: ["Generation", "How the backend is made", "A clue in the project"],
        rows: [
          ["Newest (Gen 3)", "One command creates a Postgres database, sign-in and a data API", "`amplify.jsonc`"],
          ["Gen 2", "TypeScript files describe sign-in, data and storage", "`amplify/backend.ts` and `ampx` commands"],
          ["Gen 1", "The older Amplify command line", "`amplify/team-provider-info.json`. The build makes `aws-exports.js`"]
        ] },
      breaks: [
        "`Cannot find module 'aws-exports'`. That file is made by a Gen 1 backend, and the build didn't create it. [[h_build]]",
        "The front end was released before the backend change it needs. When a Gen 2 backend is used with the newest Amplify, they're separate deployments, and the backend must go first. [[g_gen2]]"
      ],
      checks: ["Look for the clue file first. Then use that generation's guide, since the commands differ."],
      q: "A customer says \"Amplify is broken\". What's your first question?",
      a: "I'd ask which part: the build, the website or the backend. And I'd ask which generation of Amplify, because the commands and settings aren't the same. If it's the build, I need the log and the first error in it. If it's the website, I need the address and what the browser's Network panel shows. If it's the backend, I need the call that fails: sign-in, data or files. Then I'd ask what changed. With a front end and a backend that deploy separately, a common problem is that one went out before the other. When the two deploy separately, I'd release the database change first, in a way the old code can still live with.",
      basis: "know" },
    { id: "eb", group: "hosting", imp: "less", title: "Elastic Beanstalk for web apps",
      what: "Elastic Beanstalk runs your web app on servers that it sets up for you: EC2 machines, a load balancer and scaling. You upload the code, and it shows the environment's health as a color. [[e_health]] **Safer releases:** \"immutable\" starts new servers next to the old ones. \"Blue/green\" builds a second environment and swaps the addresses, so going back is one more swap. [[e_deploy e_swap]]",
      breaks: [
        "**Health turns red after a deployment.** The app didn't start, or its health check page returns an error. [[e_trouble]]",
        "**502 from the environment.** The web server in front can't reach your app. By default it expects the app on port 5000, or 8000 on the Python platform. [[e_proxy e_py]]",
        "**Some requests get the old version.** A rolling deployment updates the servers in groups, so for a while some still run the old version. Or one server failed to update. [[e_deploy]]"
      ],
      checks: [
        "Look at the Events page, the Health page and then the logs. `/var/log/eb-engine.log` covers the deployment, and `/var/log/web.stdout.log` has your app's own output. [[e_trouble]]",
        "`eb health --refresh` and `eb logs` from the command line."
      ],
      q: "A Beanstalk environment turns red right after a release. What do you do?",
      a: "If customers are affected, I'd put the last good version back first. Beanstalk keeps earlier versions, so that's quick. Then I'd study the bad one without pressure. For the cause, I'd read the Events page for the first red line, then the deployment log, then the app's own log. Two causes come up a lot: the app failed to start because a setting is missing, or it listens on a different port than the web server expects. I'd test the fix in a second environment and then swap, so users never see a half-working release.",
      basis: "know" },
    { id: "domains", group: "hosting", imp: "less", title: "Custom domains and certificates",
      what: "To use your own name, a DNS record must point to CloudFront or API Gateway, and a certificate must cover that name. AWS Certificate Manager (ACM) gives out free certificates and checks that you own the domain. [[m_dns f_cert]]",
      breaks: [
        "The certificate is in the wrong Region. CloudFront needs it in US East (N. Virginia), `us-east-1`. [[f_cert]]",
        "The certificate stays on \"Pending validation\". The DNS record is missing, or the DNS provider added the domain name twice. [[m_dns]]",
        "The domain isn't listed on the distribution. Over HTTPS that usually looks like a certificate warning or a failed connection. Past the warning, or over plain HTTP, CloudFront says 403. [[f_403 f_cert]]",
        "The certificate covers `example.com` but not `www.example.com`."
      ],
      checks: [
        "`dig www.example.com` shows where the name points. `openssl s_client` shows the certificate.",
        "Test the AWS address and your own domain. If only yours fails, it's DNS, the certificate or the domain setting."
      ],
      q: "The CloudFront address works and the customer's own domain doesn't. Why?",
      a: "If the CloudFront address works, the content and the origin are fine. So the problem is in the name. I'd check three things in order. Does DNS point the domain to this distribution? Is the domain listed in the distribution's settings, because CloudFront refuses names it doesn't know? And does the certificate cover that exact name, and sit in the N. Virginia Region? The error helps me choose. \"Could not resolve host\" is DNS. A certificate warning means that the certificate doesn't cover the name, or that the name isn't on the distribution. A 403 from CloudFront points to the missing name too. If they changed DNS today, I'd ask when. Old answers can stay cached until their time runs out.",
      basis: "know" },
    { id: "waf", group: "hosting", imp: "less", title: "AWS WAF: when the firewall blocks good users",
      what: "AWS WAF is a web firewall that checks requests against rules before they reach your app. A rule can allow, block or just count, and by default a blocked request gets a 403. [[w_actions]]",
      breaks: [
        "A form with a long text is blocked. The common rule set refuses bodies over 8 KB. [[w_core]]",
        "Text that looks like code, such as a support ticket with SQL in it, is taken for an attack.",
        "A rate rule blocks a whole office, because everyone there shares one public address."
      ],
      checks: [
        "If logging is on, `terminatingRuleId` in the WAF log names what blocked the request. For a rule group it names the group, and `ruleGroupList` names the exact rule. [[w_logs w_logex]]",
        "If logging is off, look at Sampled requests in the console. They cover the last 3 hours. [[w_sample]]",
        "On a REST API, WAF is checked before any sign-in check, so a blocked user never reaches the authorizer. [[a_waf]]",
        "Set the rule to Count, watch what it matches, then tune it. [[w_test]]"
      ],
      q: "Some customers get a 403 when they submit a long form. Short forms work. What's your guess?",
      a: "Long fails and short works, so it's about size, or about something in the text. A 403 makes me think of a web firewall, because an app would more likely say 400 or 413. I'd look in the WAF log for that request, because it names the rule that blocked it. If logging is off, the console shows sampled requests from the last 3 hours. AWS's common rule set has a rule for bodies over 8 KB, and that fits a long form well. I wouldn't turn the firewall off. I'd set that one rule to count, so it only records, and then allow larger bodies for that one path. After that I'd watch the log to make sure nothing bad gets through. I'd explain it to the customer in one line: the security filter thought the long form was suspicious, and we've adjusted that one rule.",
      basis: "know" },
    { id: "appsync", group: "data", imp: "less", title: "AppSync: GraphQL on AWS",
      what: "AppSync is AWS's managed GraphQL service: the app sends one query, and AppSync collects the fields from databases or functions. The piece that fetches one field is called a resolver. [[y_what y_res]]",
      breaks: [
        "**A field comes back empty (`null`).** If the resolver failed, the `errors` list in the body names the field. If `errors` says nothing, the field has no resolver, or there was no data. [[y_trouble]]",
        "**\"Unauthorized\" on one field.** AppSync can have different sign-in rules per type or field. [[y_auth]]",
        "**Live updates arrive with missing fields.** A subscriber only gets the fields that the change request (the mutation) asked for. [[y_real]]",
        "**\"The provided key element does not match the schema.\"** The resolver sent DynamoDB the wrong key name or type. [[y_trouble]]"
      ],
      checks: [
        "Read `errors` in the reply first, then turn on field-level logs in CloudWatch. [[y_mon]]",
        "Run the same query in the AppSync console's query page with the same kind of sign-in."
      ],
      q: "A GraphQL call \"succeeds\", but part of the screen is empty. Where do you look?",
      a: "In GraphQL, one call can partly work. So I wouldn't trust the status. I'd open the reply body and read the `errors` list next to the data. It names the field that failed. If the error says unauthorized, the user may read the order but not, say, its price. If it comes from the database, I'd check the key that was sent. If there's no error and the field is just empty, there may be no resolver behind it. Then I'd turn on field-level logs and find that one request. GraphQL has a strict schema, so a mismatch shows up by name. That's where I'd point the customer: fix the field that the error names, and don't guess.",
      basis: "know" },
    { id: "ddb-keys", group: "data", imp: "less", title: "DynamoDB keys",
      what: "DynamoDB is AWS's key-value database: you fetch an item by its partition key, and sometimes a sort key too. The partition key decides where the item is stored, so it also decides how evenly the load is spread. [[d_key]]",
      breaks: [
        "The app looks for data by something that isn't a key. Unless there's an index for it, it must scan, which means reading the whole table. That's slow and gets slower as data grows.",
        "**You save and read at once, and the old value comes back.** Reads are \"eventually consistent\" by default, meaning they can lag a little. Ask for a strongly consistent read when it matters. [[d_read]]",
        "**A read from an index can lag too.** An index is a second copy of the data, sorted by another key. A global secondary index can't do strongly consistent reads. A local one can. [[d_read]]",
        "A batch write saves some items and hands back the rest as `UnprocessedItems`. The app ignores that list and loses data. [[d_batch]]"
      ],
      checks: ["Is the code calling GetItem and Query, or Scan?", "Does the app read `UnprocessedItems` and send them again? [[d_batch]]"],
      q: "A user saves their profile, the page reloads, and the old name shows. It's right a second later. Why?",
      a: "That fits a read that came too soon. By default, DynamoDB reads are eventually consistent. The write is safe, but a read just after it can still return the old value. First I'd rule out the simple things: a cached page, or the browser showing old data. Then I'd check how the code reads. If it reads from the table, it can ask for a strongly consistent read. If it reads from a global secondary index, it can't, so I'd read from the table or show the user the value they just saved. I'd say to the customer that nothing was lost. It's a timing effect, and there's a setting for it. In a SQL database, once a write is saved, the next read from the same database sees it. DynamoDB makes a different trade, so I'd check this early with anyone who comes from SQL.",
      basis: "know",
      next: [
        { q: "Query or Scan?", a: "Query reads one partition key, so it's fast. Scan reads the whole table and gets slower as it grows. [[ddb_nosql]]" },
        { q: "You need to search by email, but the key is the user ID. What do you do?",
          a: "Add a global secondary index with the email as its key. It's a copy that is a moment behind. [[d_read]]" }
      ] },
    { id: "ddb-throttle", group: "data", imp: "more", title: "DynamoDB throttling and hot keys",
      terms: ["ddb-partition", "partition-key", "hot-partition", "throttling", "wcu", "gsi-back-pressure"],
      what: "DynamoDB refuses requests above the table's capacity or above what one partition, a slice of the table, can take. Each partition handles up to 3,000 read units and 1,000 write units per second, so one very busy key can be throttled while the table looks quiet. [[d_key]]",
      breaks: [
        "**A hot key.** All writes go to the same key, such as today's date or one famous customer. [[d_uniform]]",
        "**An index is the bottleneck.** If an index can't keep up, DynamoDB throttles writes to the main table. [[d_gsi]]",
        "**It works at first and then throttles.** DynamoDB saves up to 5 minutes' worth of unused capacity. A big burst can use that up in seconds, and then you see the real limit. [[d_burst]]"
      ],
      checks: [
        "The error says `ProvisionedThroughputExceededException` or `ThrottlingException`, and gives a reason. `KeyRangeThroughputExceeded` in the reason means that one partition is too busy, often because of a hot key. [[d_throttle]]",
        "CloudWatch: ReadThrottleEvents and WriteThrottleEvents, for the table and for each index.",
        "Contributor Insights lists the most throttled keys. To see the busiest keys too, choose the mode for accessed and throttled keys. [[d_ci]]"
      ],
      q: "DynamoDB throttles writes, but the table uses only 20% of its capacity. How is that possible?",
      a: "The table's total can look fine while one slice of it is overloaded. DynamoDB splits a table into partitions, and each one has its own limit. If most writes use the same partition key, they all land in one place. I'd read the throttling reason in the error. Then I'd turn on Contributor Insights, which lists the keys that are throttled most. If one key stands out, that's the answer. I'd also check the indexes, because a slow index can hold back writes to the main table. Raising the capacity doesn't help much with a hot key. The fix is to spread the writes, for example by adding a suffix to the key, or by collecting updates and writing less often.",
      basis: "know",
      next: [
        { q: "How do you spread one very popular key?",
          a: "If it's written a lot, add a suffix, such as `product#1` to `product#10`, write to one at random, and read all ten. If it's read a lot, put a cache such as DAX in front. [[d_shard d_dax]]" },
        { q: "Would on-demand mode have saved them?",
          a: "Partly. It grows with traffic, but one hot key still has its own limit. [[d_ondemand d_key]]" }
      ] },
    { id: "rds-conn", group: "data", imp: "more", title: "RDS: when the app can't connect",
      terms: ["rds", "max-connections", "connection-pool", "connection-leak", "rds-proxy", "security-group"],
      what: "RDS runs databases like Postgres and MySQL for you. An app usually fails to connect for one of two reasons: the network blocks it, or the database has no free connections left. [[r_trouble r_limits]]",
      table: { head: ["What you see", "What it means"],
        rows: [
          ["Timeout", "The security group, subnet or route blocks it [[r_trouble]]"],
          ["\"Connection refused\"", "Wrong port, or the database isn't running"],
          ["\"Password authentication failed\"", "The network is fine. The user or password is wrong"],
          ["\"Too many connections\" or \"remaining connection slots are reserved\"", "No free connections. Share them with a pool or RDS Proxy"],
          ["Errors for a minute or two, then fine", "A failover: the standby took over. The app must reconnect [[r_failover]]"]
        ] },
      breaks: [
        "Each Lambda copy opens its own connection. 500 copies want 500 connections. RDS Proxy shares a smaller set among them. [[l_rds r_proxy]]",
        "After a failover, the app keeps using the old address it remembered. A failover usually takes 1 to 2 minutes. [[r_failover]]",
        "One slow query holds connections, so the others wait."
      ],
      checks: [
        "From the app's own network: `nc -zv <endpoint> 5432`. It tells you if the port can be reached. [[r_trouble]]",
        "CloudWatch: DatabaseConnections, next to the app's own scale.",
        "In Postgres: `select state, count(*) from pg_stat_activity where state is not null group by state;`"
      ],
      q: "The app says \"too many connections\" at peak time. What do you do?",
      a: "First I'd look at who holds the connections. In Postgres I'd check `pg_stat_activity`, which shows each connection and what it's doing. Many idle ones means the app opens them and doesn't give them back. Many busy ones means slow queries. To get people working, I might restart the part of the app that leaks, or limit how many copies of the app run. I'd be careful with raising the maximum, because each connection uses memory on the database. The lasting fix is a connection pool, a small set of connections that the app shares. With Lambda, each copy has its own, so a pool inside the function doesn't help much. There I'd put RDS Proxy in between.",
      basis: "know",
      next: [
        { q: "What's a normal way for a connection to leak?",
          a: "The code opens one, an error happens, and the line that gives it back is never reached. In Python, close it in `finally`, or take it from a pool with `with`. [[pg_with]]" },
        { q: "RDS Proxy is on, and connections still pile up. Why?",
          a: "Some sessions get pinned: they use settings that tie them to one connection, so the proxy can't share it. [[r_proxy]]" }
      ] },
    { id: "sqs", group: "data", imp: "more", title: "SQS: queues between parts of an app",
      terms: ["sqs-queue", "visibility-timeout", "dlq", "at-least-once", "idempotent"],
      what: "SQS holds messages until a worker is ready, so a slow or broken worker doesn't stop the app. The worker must delete each message when it's done (Lambda does this for you), or the message comes back after the visibility timeout, 30 seconds by default. [[q_vis]]",
      breaks: [
        "**Handled twice.** The job takes longer than the visibility timeout, so the message shows up again while the first worker is still busy. [[q_vis]]",
        "**Handled twice, with nothing wrong.** A standard queue may deliver a message more than once. [[q_std]]",
        "**A poison message.** One bad message fails, comes back and fails again. A dead-letter queue takes it away after a set number of tries. [[q_dlq]]",
        "**Lost messages.** They're deleted after 4 days by default if nobody handles them. The most you can set is 14. [[q_quota]]"
      ],
      checks: [
        "ApproximateAgeOfOldestMessage climbing means the workers can't keep up. [[q_metrics]]",
        "Look at a few messages in the dead-letter queue. What do they share? [[q_dlq]]"
      ],
      q: "Customers get the same confirmation email twice. The app uses a queue. Why?",
      a: "A message was handled twice. I'd check two causes. One, the worker is too slow. The queue hides a message for a set time while someone works on it. If the job takes longer, the message shows up again and a second worker sends the email again. I'd compare the job's time with that setting. Two, it's normal. A standard queue promises at least one delivery, so now and then it's more than one. So I'd fix the time setting, and also make the work safe to repeat. Before sending, the worker checks if this order's email was already sent, and it saves that fact. If it's one message coming back many times, I'd look at the dead-letter queue settings.",
      basis: "know",
      next: [
        { q: "How do you make a worker safe to run twice?",
          a: "Give each message a business ID, such as the order number. Save the ID with the result, and skip it if it's already there." },
        { q: "Standard or FIFO?",
          a: "Standard is faster and may repeat or mix up messages. FIFO keeps the order within a group and removes copies sent within 5 minutes. [[q_std q_fifo]]" },
        { q: "The backlog grows. How do you tell if it's too much work or a stuck worker?",
          a: "Look at the age of the oldest message and at the deletes. Many deletes: too much work. None: the worker is stuck. [[q_metrics]]" }
      ] },
    { id: "sns", group: "data", imp: "less", title: "SNS: one message, many receivers",
      what: "SNS sends each message to everyone subscribed to a topic: queues, functions, web addresses, email, text messages or phones. SQS keeps messages for one worker, while SNS pushes copies out at once. [[n_what]]",
      breaks: [
        "**The subscriber never confirmed.** Web and email subscriptions must be confirmed first.",
        "**A filter drops the message.** The metric NumberOfNotificationsFilteredOut goes up. [[n_metrics]]",
        "**The receiver was down too long.** SNS stops trying and throws the message away, unless the subscription has a dead-letter queue. [[n_retry]]",
        "**The queue is encrypted with a KMS key,** and the key's policy doesn't allow SNS. (KMS is AWS's key service.) [[n_kms]]"
      ],
      checks: [
        "NumberOfNotificationsDelivered and NumberOfNotificationsFailed. [[n_metrics]]",
        "Turn on delivery status logs to see whether a delivery worked and what the receiver answered. [[n_attr]]"
      ],
      q: "When would you use SNS, SQS or both?",
      a: "I'd use a queue when one worker should do each job once, at its own pace. I'd use SNS when several parts need to hear about the same event. Often it's both. An order comes in, SNS announces it, and three queues each get a copy: one for the email, one for stock, one for reports. If the report worker is down for an hour, its messages wait in its own queue, and the emails still go out. It also makes problems easier to find, because each queue shows its own backlog. I'd look at the queue that's growing.",
      basis: "know",
      next: [
        { q: "One order must reach three systems. How do you set it up?",
          a: "One SNS topic, three SQS queues. The queue's policy must let the topic send. If one system is down, its messages wait in its own queue. [[sns_sqs]]" },
        { q: "The worker gets JSON inside JSON. Why?",
          a: "SNS wraps the message in its own envelope. Turn on raw message delivery, or unwrap it in the code. [[sns_raw]]" }
      ] },
    { id: "push", group: "data", imp: "more", title: "Mobile push messages",
      terms: ["sns-topic", "device-token", "certificate"],
      what: "A push message goes from your server to SNS, then to Apple's service (APNs) or Google's (FCM), and then to the phone. The app gives you a device token, the phone's address for push, and SNS stores it as a platform endpoint. [[n_push n_endpoint]]",
      breaks: [
        "**It stops for one user.** Apps get a new token at times, for example after a reinstall. The old endpoint is switched off. Save the new token each time the app starts. [[n_endpoint n_pushbest]]",
        "**It stops for all iPhones on one day.** The Apple certificate expired. It lasts one year. A signing key, the other way to connect, doesn't expire, but someone can revoke it. [[n_apple]]",
        "**SNS says \"delivered\" but nothing shows.** The user turned notifications off, or a mode such as Do Not Disturb hides them. SNS can't see that.",
        "**The developer's own build works and the store version doesn't.** Apple has separate test and live push services, and each needs its own setup."
      ],
      checks: [
        "Look at the endpoint: is it enabled, and is its token the current one?",
        "Turn on delivery status logs to see the answer from Apple or Google. [[n_status]]"
      ],
      q: "Push messages work on Android and stopped on iPhones yesterday. What would you check?",
      a: "Android works, so our server, SNS and the topic are fine. What's different for iPhones is the path through Apple. \"Stopped yesterday, for everyone\" makes me think of something that expired. Apple's push certificate lasts one year, so that's the first thing I'd check, in the SNS platform application. If they use a signing key, I'd ask if someone revoked it. Then I'd turn on delivery status logs. SNS records what Apple answered for each message, so I don't have to guess. If it were only some iPhones, I'd look at device tokens. A token changes when someone reinstalls the app, and the old one stops working. When I've found it, I'd tell the customer how to avoid a repeat: put the expiry date in a calendar, and add an alarm when failed deliveries jump.",
      basis: "know" },
    { id: "devicefarm", group: "data", imp: "less", title: "AWS Device Farm",
      what: "Device Farm lets you test an app or website on real phones and tablets that AWS hosts. You can control one from your browser, or run automated tests on many at once. [[v_farm]]",
      breaks: [
        "The customer can't find it in their Region. It only runs in US West (Oregon), `us-west-2`. [[v_farm]]",
        "The app calls a private address that the test phones can't reach."
      ],
      checks: [
        "Start a remote session on the same phone model and system version as the user. Then change the network conditions, and read the device and network logs when the session ends. [[v_remote]]"
      ],
      q: "A bug happens only on one phone model. You don't own that phone. What do you do?",
      a: "I'd try to see it myself, on that same model. AWS Device Farm gives you real phones in the cloud that you control from a browser. I'd pick the same model and system version, install the same app version and repeat the user's steps. Then I'd read the logs. If it fails there too, I have something the developers can work on, with a video and logs. If it doesn't, the model isn't the cause. Then I'd compare the rest: network, language setting, account, free space. I'd bring in the app's developers for the fix. My part is to make the problem repeatable and to narrow it down, because a problem you can repeat is a problem you can hand to the right person.",
      basis: "know" },
    { id: "cache-app", group: "data", imp: "less", title: "Caching in the app with ElastiCache",
      what: "ElastiCache keeps copies of common answers in memory, so the app asks the database less often. The usual pattern is: look in the cache, and only if it isn't there, ask the database and save the answer. [[elasticache_what cache_strat]]",
      breaks: [
        "**Old data.** The database changed and the cache didn't. Give every entry an end time, called a TTL, and delete the entry when you write. [[cache_strat]]",
        "**The cache restarts, and the database falls over.** It suddenly gets all the traffic that the cache used to answer. [[bl_cache]]",
        "**Everyone asks for the same missing item at once.** Let one request fetch it while the others wait. [[bl_cache]]",
        "**One user sees another user's data.** The key didn't include who was asking."
      ],
      checks: [
        "Hit rate: `CacheHits` compared with `CacheMisses`. On your own Memcached nodes they're called `GetHits` and `GetMisses`. [[ec_memc]] If it drops, the database load goes up at the same time.",
        "Take one wrong value and compare the cache, the database and the time of the last write.",
        "Can the app reach the cache at all? It usually sits inside your VPC, so check the security group first. A serverless cache can also be public. Then check IAM sign-in and TLS. [[elasticache_what]]"
      ],
      q: "After a cache restart, the whole site goes down. Why, and what do you do?",
      a: "The cache was hiding how much the database really has to do. When it's empty, every request goes to the database, and the database can't keep up. Then requests pile up, users press reload, and it gets worse. Right now, I'd cut the load. Let in part of the traffic, turn off the heaviest page, and let the cache fill again. Then let everyone back in, step by step. Later, I'd change three things. Let only one request at a time rebuild a missing item. Give entries slightly different end times, so they don't all expire together. And test once what happens with an empty cache, before it happens on a busy day. The question is the same for every cache, a CDN too: what happens to the server behind it when the copy is gone?",
      basis: "know",
      next: [
        { q: "Cache first, or write to both?",
          a: "Cache first is simple and keeps only what people ask for, but it can be stale. Writing to both keeps it fresh, but stores things nobody reads. [[cache_strat]]" }
      ] },
    { id: "email", group: "data", imp: "less", title: "Email from the app with SES",
      what: "Amazon SES sends email for your app, such as receipts and password resets. A new account starts in a sandbox, where you can send only to addresses or domains you've verified, 200 emails a day. [[ses_prod]]",
      breaks: [
        "**Works for the team, not for customers.** The account is still in the sandbox. The sandbox is separate for each Region. [[ses_prod]]",
        "**Mail lands in spam.** The mail isn't signed with DKIM for your own domain, or there's no DMARC record. The receiver uses both to check that the mail is really from you. SES takes care of SPF, a third check, by itself. [[ses_auth ses_dmarc ses_spf]]",
        "**Sending stops.** Too many hard bounces or complaints, and AWS can pause the account. [[ses_rep]]",
        "**One person never gets mail.** Their address is on the suppression list after an earlier complaint or a hard bounce, which means that the address didn't exist. [[ses_sup]]"
      ],
      checks: [
        "Ask: is it everyone, one mail provider or one person?",
        "`aws sesv2 get-account` shows whether the account is out of the sandbox and what its limits are.",
        "Did SES accept the message? If yes, look for bounces and complaints, not at your code."
      ],
      q: "Password reset emails arrive for our own staff, but not for customers. What's going on?",
      a: "Staff yes, customers no. That's a clean difference, so I'd ask what's special about the staff addresses. The likely answer is that the company's domain is verified, and the account is still in the SES sandbox. In the sandbox you can only write to verified addresses and domains. I'd confirm it with one command that shows the account's status, in the Region the app uses, because the sandbox is separate for each Region. Then the customer asks AWS for production access. While they wait, they can help users reset by another way. If the account is already out of the sandbox, I'd check if SES accepted the messages. Accepted but not delivered means spam filters or bounces, so I'd look at the bounces, and at the domain's DKIM and DMARC records. To the user, a missing email is a sign-in problem, whatever the cause is. So I'd treat it with that urgency.",
      basis: "know",
      next: [
        { q: "Cognito sends the codes. Does this apply?",
          a: "Yes. Cognito's built-in sender has a small daily limit and is meant for testing. For real use, connect it to SES, and then the sandbox rules count. [[c_email]]" }
      ] },
    { id: "sdk-creds", group: "access", imp: "more", title: "SDK credentials and Region",
      terms: ["aws-sdk", "credential-chain", "iam-role", "region", "s3-access-denied"],
      what: "An SDK is AWS's library for calling its services from code. It looks for credentials in a fixed list of places and stops at the first ones it finds, and it needs a Region, the part of the world where your resources are. [[k_creds k_region]]",
      breaks: [
        "**Works on the laptop, fails on the server.** The laptop has a developer's keys. The server uses a role with fewer rights.",
        "**Old keys win.** An environment variable from last year is found first, and the role you just fixed is never used. [[k_creds]]",
        "**Wrong Region.** The error says \"not found\" for a table or queue that you can see in the console. You're looking in two different Regions.",
        "**`ExpiredToken`.** Temporary credentials ran out, and the app kept a copy instead of letting the SDK renew them.",
        "**Wrong clock.** Requests are signed with the time. If the clock is off, AWS refuses them. [[k_cli]]"
      ],
      checks: [
        "`aws sts get-caller-identity` shows who you really are. Run it in the place that fails. [[i_whoami]]",
        "`aws configure list` shows which keys and which Region are used, and where they came from."
      ],
      q: "The same code reads from S3 on the developer's laptop and gets AccessDenied on the server. Why?",
      a: "The code is the same, so I'd compare who it runs as. On the laptop it uses the developer's own keys, which often can do almost anything. On the server it uses a role, and that role may lack one permission. I'd run `aws sts get-caller-identity` in both places. That tells me the exact user or role. Then I'd read the error, because AWS says who was refused, which action and which file. If the server isn't using the role I expect, I'd look for old keys in its environment variables. The SDK checks those before the server's role, and it stops at the first keys it finds. Then I'd give the role only the right it needs, on that one bucket. Being refused can also be correct. So I'd ask \"should this role have access?\" before I ask \"how do I open it up?\"",
      basis: "know" },
    { id: "sdk-retry", group: "access", imp: "more", title: "SDK retries, backoff and jitter",
      terms: ["exponential-backoff", "throttling", "aws-sdk", "idempotent", "circuit-breaker"],
      what: "SDKs try again by themselves when a call is throttled or the server has a short problem, 3 attempts in total by default for most services. Backoff means waiting longer before each try, and jitter means adding a random bit so that not everyone tries at once. [[k_retry]]",
      breaks: [
        "**Retrying what can't work.** Most 400s and 403s will fail again. Read the error's name and not only the number: DynamoDB sends throttling as a 400, and that's worth another try. So are timeouts and server errors. [[d_err b_retry]]",
        "**Retries on top of retries.** If 5 layers each try 3 times, one click becomes 243 calls at the bottom. [[b_retry]]",
        "**Retrying a POST** without a unique key, and creating it twice. [[b_idem]]",
        "**Hidden slowness.** The call \"works\" after 3 tries, and nobody sees the 2 failures."
      ],
      checks: [
        "Turn on the SDK's debug log and count the attempts for one call.",
        "Compare the number of calls the service received with the number of user actions."
      ],
      q: "A service slowed down for a minute, and then everything fell over. How do retries make that worse?",
      a: "When a service is slow, every client that gives up sends the request again. So at its weakest moment, the service gets two or three times the load. If several layers all retry, it multiplies: 5 layers with 3 tries each can turn one request into 243. The way out is to retry less and wait longer. Two or three tries, each after a longer wait, plus a random part so that clients don't come back at the same second. Retry in one layer only. And if the service keeps failing, stop calling it for a while. I'd also make sure that whatever we retry is safe to do twice.",
      basis: "know",
      next: [
        { q: "What's jitter?", a: "A random extra wait. Without it, all clients come back at the same second. [[b_retry]]" },
        { q: "Who should retry when there are five layers?",
          a: "One of them. If each layer tries three times, one click can become 243 calls at the bottom. [[b_retry]]" }
      ] },
    { id: "iam", group: "access", imp: "more", title: "AccessDenied in an app (IAM)",
      terms: ["iam-policy", "explicit-deny", "implicit-deny", "bucket-policy", "scp", "kms-key-policy"],
      what: "IAM decides who may do what in AWS, through policies, which are lists of allowed and denied actions. A request needs at least one \"allow\" and no \"deny\", and one explicit deny always wins. [[i_denied]] Source for the wording: [[i_denied]]",
      table: { head: ["The message says", "It means", "Fix"],
        rows: [
          ["\"because no identity-based policy allows\"", "The role lacks the right", "Add that action for that resource"],
          ["\"because no resource-based policy allows\"", "The bucket, queue or key doesn't allow it", "Change the policy on the resource"],
          ["\"with an explicit deny in...\"", "Something forbids it", "Find that policy. Adding an allow won't help"],
          ["\"because no permissions boundary allows\"", "A ceiling set on the role", "Ask whoever owns the boundary"]
        ] },
      breaks: [
        "Reading works and writing doesn't. The policy probably covers `GetObject` but not `PutObject`. A deny rule or the encryption key can look the same. [[s_403]]",
        "The policy names the bucket but not the files in it. Files need `arn:aws:s3:::my-bucket/*`.",
        "Another account: both sides must allow it, the role and the resource. [[i_denied]]",
        "The file is encrypted, and the role may read the file but not use the key."
      ],
      checks: [
        "Copy the four facts from the message: who, which action, which resource, which policy type. If it says only \"Access Denied\", the resource may be in an account outside your organization. [[i_denied s_403]]",
        "CloudTrail's event history shows who changed what in the last 90 days. [[o_trail]]"
      ],
      q: "An app gets AccessDenied, but the role \"has S3 full access\". What else can block it?",
      a: "Full access on the role is only one of the policies in play. I'd read the end of the error, because AWS says which kind of policy refused it. If it says \"explicit deny\", a rule somewhere forbids it, and no extra allow will help. It could be the bucket's policy or a rule for the whole organization. If the bucket is in another account, that account must allow us as well. If the files are encrypted with a customer key, the role also needs the right to use that key. That one surprises people, because the error shows up on the file and the cause is the key. And I'd check that the app really runs as that role. I'd give the smallest right that fixes it, and test that nobody else gained access.",
      basis: "know",
      next: [
        { q: "The role allows it and there's no deny in the role. What else can say no?",
          a: "The bucket's or key's own policy, a permissions boundary, a session policy, a VPC endpoint policy, or a rule for the whole organization. [[i_denied]]" },
        { q: "How do you give access without giving too much?",
          a: "Start from the exact action and resource in the error message. Allow that, test it, and stop there." }
      ] },
    { id: "cw-logs", group: "watch", imp: "more", title: "CloudWatch Logs: finding the one line that matters",
      terms: ["cloudwatch", "logs-insights", "request-id", "access-log", "utc"],
      what: "CloudWatch Logs stores the text your services write, in log groups (one per function or API) and log streams (one per running copy). Logs Insights searches many of them at once with short queries. [[l_logs o_insights]]",
      ex: { label: "Logs Insights: the last 20 errors with their request IDs",
        code: "fields @timestamp, @requestId, @message\n| filter @message like /(?i)(error|exception|timed out)/\n| sort @timestamp desc\n| limit 20" },
      breaks: [
        "**No logs at all.** The function never ran, its role can't write logs, or you're looking in the wrong Region. [[l_exec]]",
        "**Too many logs.** You search for \"error\" and get thousands. Start from the request ID and the time.",
        "**No API log.** A REST or WebSocket API writes none until you give API Gateway a role that may write to CloudWatch, once per Region, and turn logging on for the stage. An HTTP API only needs a log group set on the stage. [[a_logs a_httplogs]]",
        "**Time zones.** The customer says 9:00, and the log is in UTC."
      ],
      checks: [
        "Get the request ID from the reply headers or the access log, then search for it. API Gateway and Lambda each have their own ID, so have the access log record `$context.integration.requestId` too. [[a_logvars]]",
        "`aws logs tail /aws/lambda/<name> --since 1h --follow` shows new lines as they come."
      ],
      q: "You have one failed request and millions of log lines. How do you find it?",
      a: "I don't search for the word \"error\" first. I narrow it down with facts. I'd ask the customer for the time with the time zone, the user and the address they called. If they have the reply headers, API Gateway's request ID is in there, and that takes me to the line in the API's access log. Without an ID, I'd open a window of a few minutes around that time and filter by path and status. The function has a request ID of its own. If the access log records it, I follow that one into the function's log. If not, I match by time and path. Then I read upward from the failure, because the first error is usually the cause and the last one is just what the user saw. If I could ask the customer for only two things, it would be the time and the exact address.",
      basis: "know",
      next: [
        { q: "The log has no line for the failed request. What does that tell you?",
          a: "The request never got there, it went to another stage or Region, or the role may not write logs. Go one layer up. [[l_role]]" }
      ] },
    { id: "cw-metrics", group: "watch", imp: "less", title: "CloudWatch metrics and alarms",
      what: "A metric is a number over time, such as errors per minute, and an alarm watches one and tells you when it crosses a line. How you sum up the number matters: an average can look calm while the slowest users suffer. [[o_stats]]",
      table: { head: ["Service", "Metrics"],
        rows: [
          ["API Gateway", "4XXError and 5XXError (`4xx` and `5xx` on an HTTP API), Latency, IntegrationLatency [[a_metrics a_httpmetrics]]"],
          ["Lambda", "Errors, Throttles, Duration, ConcurrentExecutions [[l_metrics]]"],
          ["CloudFront", "4xxErrorRate, 5xxErrorRate [[f_metrics]]"],
          ["SQS", "ApproximateAgeOfOldestMessage [[q_metrics]]"]
        ] },
      breaks: [
        "**The average hides the problem.** Use p99, the time that 99 of 100 calls beat. [[o_stats]]",
        "**An alarm on a count.** 50 errors is a lot at night and nothing at noon. Use a rate: errors divided by calls.",
        "**No data isn't good news.** If the function is never called, there are no errors either.",
        "**An error that the code caught.** If the function catches a problem and answers 500 itself, Lambda counts a success, and Errors stays at 0. So look at the API's 5XX metric too. [[l_apigw a_metrics]]"
      ],
      checks: ["Put metrics from different layers on one graph with the same time axis. See which one moved first."],
      q: "Which alarms would you set for a web app on API Gateway and Lambda?",
      a: "I'd start from what the user feels. So first an alarm on the share of 5xx errors at the API, and one on slow replies, using p99 and not the average. Then a few that tell me why: Lambda throttles above zero, the function's longest duration near its timeout, and failed async events. If there's a queue, the age of the oldest message. I'd keep the list short. If an alarm rings and nobody has to act, people stop looking. Each one should say what to check first. I'd also watch for silent failures. If an import loads only half of the rows and nothing crashes, an error alarm can't see it. A check that compares rows in with rows out would. So I'd ask the customer: what could go wrong here without an error?",
      basis: "know" },
    { id: "xray", group: "watch", imp: "more", title: "X-Ray: following one request",
      terms: ["aws-x-ray", "trace", "trace-sampling", "opentelemetry", "apigw-http-api"],
      what: "X-Ray records the path of a request through your services and how long each step took. One request's record is a trace, and each step is a segment or subsegment. [[x_concepts]]",
      breaks: [
        "**The failed request isn't there.** By default only the first request each second and 5% of the rest are recorded. [[x_sampling]]",
        "**The trace stops at the function.** The code doesn't record its own calls to the database. It needs a tracing library. [[x_lambda]]",
        "**No traces.** Active tracing is off, or the role lacks `AWSXRayDaemonWriteAccess`. [[l_exec x_lambda]]",
        "**HTTP APIs** don't support X-Ray. REST APIs do. [[a_types]]"
      ],
      checks: [
        "Open the trace map, which draws the services and marks the one with errors. Then open one slow trace and find the longest bar.",
        "For new work, AWS recommends OpenTelemetry. The older X-Ray SDKs get only security fixes since February 2026. [[x_eos]]"
      ],
      q: "A request takes 6 seconds and touches five services. How do you find the slow one?",
      a: "I'd use a trace. X-Ray shows one request as a set of bars, one per step, so the longest bar is where I look first. If tracing isn't on, I'd turn it on, and use logs with timestamps in the meantime. I'd log the time before and after each outside call. Then I'd ask a second question: do these steps have to wait for each other? If five calls run one after another and none needs the result of the one before, they can run together.",
      basis: "know",
      next: [
        { q: "A trace is missing for the failed request. Why?",
          a: "X-Ray records only a sample. For a rare error, use the logs, or raise the sampling for a while at the first service, such as API Gateway. Lambda's own rate can't be changed. [[x_sampling l_xray]]" }
      ] },
    { id: "rum", group: "watch", imp: "less", title: "CloudWatch RUM and canaries: what users feel",
      what: "RUM (real user monitoring) collects page load times, errors and crashes from real browsers and phones. A canary is a small script that acts like a user on a schedule, so you hear about a problem before customers do. [[o_rum o_canary]]",
      breaks: [
        "Everything in AWS looks healthy, but users in one country or on one browser suffer. Server metrics can't see that.",
        "A canary passes because it only checks the home page, and the checkout is what's broken."
      ],
      checks: [
        "In RUM, split page load time by country, browser and device. [[o_rum]]",
        "Let the canary do the one thing the business depends on, such as signing in."
      ],
      q: "All your server graphs are green and customers still complain. What are you missing?",
      a: "I'm missing the part between the server and the user. My graphs start when a request arrives. They don't show a slow phone, a script that crashes in one browser, or a request that never got to us. So first I'd believe the customer, and get one real example: address, time, browser, network. Then I'd check whether that request is in our logs at all. If it isn't, the problem is before us, like DNS, a firewall or the browser. For the long run, I'd add real user monitoring, which reports load times and errors from people's browsers. And I'd add a canary, a script that signs in every few minutes like a user would. Setup, sign-in and VPN problems are exactly the kind that a server graph can miss, because the user never gets that far.",
      basis: "know" },
    { id: "news", group: "watch", imp: "less", title: "What changed lately, and what older material still says",
      what: "Most prep material on the web is older than a year, and some of its limits are wrong now. An interviewer may still have the old number in mind, so name both, and the month in which it changed. Learn the first six rows and skim the rest. A month without a year means 2026.",
      table: { head: ["Older material says", "In December 2026", "Changed in"],
        rows: [
          ["A Lambda function runs for 15 minutes at most", "30 minutes on demand, if you set it that high [[l_30 l_timeout]]", "November"],
          ["Lambda runs a handler, not a web server", "It can run a whole web app too, as a Web Function [[l_rel]]", "October"],
          ["A REST API needs Cognito or your own code to check a token", "It has a JWT authorizer too [[a_restjwt]]", "November"],
          [
            "A message in SQS or SNS holds 256 KB at most",
            "SQS takes 1 MiB. SNS does too, once you raise the topic's own limit. Such a topic sends only to SQS, Lambda and Firehose [[nw_sqs nw_sns sns_large]]",
            "SQS: August 2025. SNS: September"
          ],
          [
            "\"Access Denied\" from S3 doesn't say which policy did it",
            "For an explicit deny inside your account or organization, it names the policy. For a bucket policy, it names only the type [[nw_s3err]]",
            "August"
          ],
          [
            "A public AWS certificate lasts 13 months",
            "198 days. It still renews by itself if it's in use and the DNS record stays [[nw_acm198 acm_renew]]",
            "February"
          ],
          ["Execution logs of a REST API are cut at 1 KB", "Up to 1 MB, once you set up log delivery [[nw_exec]]", "September"],
          ["A CloudFront Function can't call another service", "It can, with `cf.fetch()` [[nw_cff]]", "November"],
          ["A Cognito user pool lives in one Region only", "It can have a copy in a second Region, as a paid add-on [[nw_cogmr]]", "June"],
          ["Users you import into Cognito must set a new password", "Not if you import their password hashes [[nw_coghash]]", "July"],
          ["The setup of a cold start costs nothing", "It's billed like the rest [[nw_init]]", "August 2025"],
          ["Logs of an Application Load Balancer go to S3 only", "CloudWatch Logs works too [[nw_alblog]]", "July"],
          ["An Application Load Balancer can't change the path", "It can rewrite the path and the host name [[elb_transform]]", "October 2025"],
          [
            "To encrypt an existing RDS database, you copy a snapshot with a key",
            "You choose the key while you restore or create a replica [[nw_rdsenc]]",
            "December"
          ],
          ["Route 53 health checks reach only public addresses", "Private ones too [[nw_r53]]", "November"],
          [
            "App Runner is the easy way to run a container",
            "It's closed to new customers. AWS suggests ECS Express Mode [[nw_apprun nw_apprel]]",
            "April"
          ]
        ] },
      breaks: [
        "**You quote an old limit from memory.** The customer builds a workaround that nobody needs any more.",
        "**The limit was raised, but it still fails.** Many new limits must be switched on first, such as the topic's size or the log delivery.",
        "**A template or an old library still has the old value.** The service could do more, but the setting says no."
      ],
      checks: [
        "Open the quota page of the service before you tell a customer a number.",
        "AWS lists every change by date. Filter it by service. [[nw_feed]]",
        "Ask what the customer set, not only what the service allows.",
        "Changes to networks, such as load balancers and private endpoints, are in the networking guide, in its topic \"Older notes that are out of date\"."
      ],
      q: "How do you keep up with changes in AWS?",
      a: "I don't try to remember every change. I do two things. I look at AWS's list of new features, and I read only the lines about the services I work with. [Open the list once before the interview, so that this is true.] And before I give someone a limit, I open the documentation. That habit matters, because the numbers move. Most material still says that a Lambda function can run for 15 minutes. Since November it's 30. When something new looks useful, I test it before I trust it. I run it next to the old way on the same cases, and compare speed, cost and answers. I'd do the same with a new AWS feature: one small test, on a real case, and then a recommendation.",
      basis: "know",
      next: [
        { q: "What was announced lately that matters for web apps?",
          a: "The new Amplify, at the end of November: hosting, a Postgres database and sign-in in one service. Existing Amplify apps go on as before. [[nw_amp]]" },
        { q: "A customer still validates certificates by email. What do you tell them?",
          a: "Switch to DNS soon. AWS plans to stop issuing ACM certificates that way on March 31, 2027, and to stop renewing them on September 30, 2027. [[nw_acm]]" },
        { q: "The interviewer says 15 minutes, and you know it's 30. What do you do?",
          a: "I'd stay friendly and give the date: \"It was 15 until November 2026. The documentation says 30 now.\" Then I'd go on with the question." }
      ] },
    { id: "trail", group: "watch", imp: "less", title: "What changed? CloudTrail, AWS Health and quotas",
      what: "CloudTrail lists who changed what in the account, and AWS Health tells you if AWS itself has a problem that affects you. Service Quotas shows the limits on your account. [[o_trail o_health o_quotas]]",
      breaks: [
        "\"Nobody changed anything.\" Someone did, or a certificate or key ran out by itself.",
        "The problem is in one Region only, and it's an AWS event. Health shows it for your account. [[o_health]]",
        "The app grew into a limit that was fine last year. [[o_quotas]]"
      ],
      checks: [
        "CloudTrail, Event history: filter by resource name around the time it broke. It covers 90 days, one Region at a time. [[o_trail]]",
        "AWS Health Dashboard: open issues for this account and Region."
      ],
      q: "A customer says \"nothing changed, it just stopped working\". What do you do?",
      a: "I take it seriously, and I check anyway. They usually mean that they didn't change anything, and that can be true. I'd look at four things. CloudTrail, for changes in the account around that time. The last release. Things that expire by themselves, like certificates, keys and tokens. And growth, because an app can reach a limit without any change at all. I'd also check AWS Health, in case the problem is ours. Data can change too. One record with an unexpected value can break an app that ran fine for months. So I'd ask \"what's different today?\" and not \"what did you change?\" It gets better answers, and it doesn't sound like blame.",
      basis: "know" }
  ]);
})();
