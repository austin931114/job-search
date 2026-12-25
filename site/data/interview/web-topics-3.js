// Web and mobile interview guide, part 5: hosting, data, permissions and logs.
(function () {
  var G = window.INTERVIEW.web;
  G.topics = (G.topics || []).concat([
    { id: "cf-basics", group: "hosting", imp: "more", title: "CloudFront origins and behaviors",
      terms: ["cloudfront", "cdn", "cloudfront-origin", "cloudfront-behavior", "cache-key"],
      what: "CloudFront is AWS's CDN: it keeps copies of your files at many places near users. An origin is where it fetches the real content, and a behavior is a rule that says which paths go to which origin, and how to cache them. [[f_how f_behavior]]",
      why: "CloudFront sits in front of many customer sites and APIs, and the job posting names it among its services. When a page or API works directly but not through CloudFront, the cause is usually a behavior that drops part of the request or caches what it shouldn't.",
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
      q: "How does a CDN such as CloudFront work?",
      a: "A CDN keeps copies of a site's files at many places near the users. A request goes to a nearby place, an edge location. If it has a fresh copy, it answers at once. If not, it fetches the file from the origin, passes it on and keeps a copy. A typical fault: search works on the server directly, but through CloudFront every search returns the same results. That sounds like the CDN is treating every search as the same page. A cache decides what's \"the same\" by its cache key, and that's often just the address without the query string. So the first search gets stored, and the next person gets that copy, whatever they typed. By default CloudFront also doesn't pass query strings on to the server. I'd test two searches through CloudFront and look at the headers to see if the second is a hit from cache. Then I'd make the same two calls to the server directly. The fix is to add the query string to the cache key for that path. CloudFront then sends it on to the server as well. I'd use a separate rule, so images and scripts stay cached. Just turning the cache off isn't enough, because the query string still wouldn't reach the server.",
      basis: "know",
      short: "A CDN keeps copies of a site's files at many places near the users. A request goes to a nearby place, an edge location. If it has a fresh copy, it answers at once: a hit. If not, it fetches the file from the origin, such as an S3 bucket or a load balancer, passes it on and keeps a copy. The cache key decides which requests share a copy, and the TTL says how long it stays fresh.",
      points: [
        "Copies of the files lie at edge locations near the users.",
        "A fresh copy is there: a hit, and the answer comes at once.",
        "No copy: a miss. CloudFront fetches the file from the origin and keeps it.",
        "The cache key decides which requests share one stored copy.",
        "The TTL says how long a copy stays fresh."
      ],
      next: [
        { q: "Search on the site works when you call the server directly. Through CloudFront, every search returns the same results. Why?", a: "The cache probably treats every search as the same page. If the query string isn't in the cache key, the first result is stored and everyone gets that copy. By default the server doesn't receive it either. I'd run two searches through CloudFront, read `x-cache`, and compare with the server directly. The fix is to add the query string to the cache key for that path, which also sends it to the server." },
        { q: "A request misses the cache. What does CloudFront do?",
          a: "It forwards the request to the origin that the behavior names, and starts sending the reply to the user as soon as the first byte arrives. It also stores the object for the next request. [[f_how]]" },
        { q: "How do you send `/api/*` to a load balancer and everything else to S3?",
          a: "Add both origins, and a behavior for `/api/*` that points to the load balancer, caches nothing and passes on the headers, cookies and query strings the API needs. The default behavior sends the rest to S3. [[f_behavior f_origreq]]" },
        { q: "The API returns 401 only through CloudFront. Why?",
          a: "CloudFront removes the `Authorization` header from GET and HEAD requests unless the behavior passes it on. Add it to the behavior's settings so it reaches the API. [[f_custom f_401]]" }
      ],
      deep: [
        "**DNS picks an edge location.** The request goes to the CloudFront location that can serve it best, usually the nearest one. [[f_how]]",
        "**A behavior is chosen.** CloudFront compares the path with each behavior's pattern, in order, and uses the first one that matches. [[f_behavior]]",
        "**The cache is checked.** If a copy with the same cache key is there, CloudFront returns it at once. [[f_key f_how]]",
        "**On a miss, it asks further back.** The edge location usually asks a larger regional edge cache first, then the origin. Requests such as PUT, POST and DELETE go straight to the origin. [[f_how]]",
        "**The reply is stored.** CloudFront passes the object to the user as it arrives and keeps a copy for as long as its time to live allows. [[f_how f_expire]]"
      ] },
    { id: "cf-oac", group: "hosting", imp: "more", title: "Origin Access Control for S3",
      terms: ["oac", "bucket-policy", "cloudfront-origin", "kms-key-policy", "s3-access-denied"],
      what: "Origin Access Control (OAC) lets CloudFront read a private S3 bucket, so nobody can go around CloudFront. The bucket's policy must allow CloudFront, and name your distribution. [[f_oac]]",
      why: "A private S3 bucket behind CloudFront is the standard way to host a static site on AWS. When every page returns 403, the bucket policy or the key policy is usually the cause.",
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
      basis: "know",
      short: "Every page failing points to access, not to one missing file. With Origin Access Control the bucket stays private, so its policy must allow `cloudfront.amazonaws.com` for this exact distribution. I'd compare the distribution ID first. Then I'd check that the origin is the normal bucket address, because OAC doesn't work with the website address. If the files use a customer KMS key, the key policy must allow CloudFront too.",
      points: [
        "The bucket stays private, and only CloudFront can read it.",
        "The bucket policy allows CloudFront for this one distribution.",
        "Files encrypted with a customer KMS key need a key policy statement.",
        "OAC works with the normal bucket address, not the website address.",
        "All files failing means the policy. One file failing means that file."
      ],
      next: [
        { q: "OAC or the older origin access identity (OAI)?",
          a: "OAC. AWS recommends it because it works with files encrypted with KMS, with PUT and DELETE requests, and with buckets in every Region, which OAI doesn't fully support. [[f_oac]]" },
        { q: "How do you check that the bucket is really private?",
          a: "Open a file by its S3 address, not through CloudFront. It should be refused with 403, while the same file loads through CloudFront. [[f_oac]]" },
        { q: "How do you move from OAI to OAC without an outage?",
          a: "First let both read the bucket: one policy statement for the OAI and one for the distribution. Switch the origin to OAC, wait until the change is deployed, then remove the OAI statement. [[f_oac]]" }
      ] },
    { id: "cf-403", group: "hosting", imp: "more", title: "Every reason for a CloudFront 403",
      terms: ["http-403", "web-waf", "rate-based-rule", "oac", "cloudfront"],
      what: "A 403 means someone refused the request, and with CloudFront that can be CloudFront, the web firewall or your own server. The wording and the headers tell you which one. [[f_403]]",
      why: "A 403 through CloudFront can come from several places, so it tests whether someone narrows a problem down before changing settings. Each reason in the table has a different fix.",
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
      breaks: [
        "**Turning off the firewall to fix it.** Set the one rule that matches to Count, find out why it matches, then tune it. [[w_actions]]",
        "**Assuming every 403 is S3.** If only POST fails, the behavior's allowed methods are the cause, not the bucket. [[f_403m]]",
        "**Adding permissions for a file that isn't there.** S3 says 403 for a missing file when the caller may not list the bucket. [[s_get]]",
        "**Expecting the fix to show at once.** CloudFront caches a 403 from the origin only if it came with a `Cache-Control` `max-age` or `s-maxage`. Then it keeps the 403 for that long, or for the error caching minimum (10 seconds by default) if that's longer. An invalidation clears it early. [[f_status f_errcache]]"
      ],
      checks: [
        "Call your own server directly. If it also says 403, CloudFront is only passing it on. A private S3 bucket refuses any plain direct call, so there this test proves nothing. [[f_403 f_oac]]",
        "Compare one working path and one failing path through CloudFront."
      ],
      q: "CloudFront returns 403 for some users only. What do you compare?",
      a: "I'd take one user who works and one who doesn't, and compare four things: where they are, how they connect, what they ask for and how they're signed in. If the failing users are all in one country, I'd check for a country restriction. If they share an office network, the web firewall may be blocking that address or a rule may match something they send. If it's only private files, a signed URL may have expired. If it's one path, the file may be missing. If WAF logging is on, that's quick to check, because the log names the rule or rule group that blocked a request. If a rule is too strict, I'd switch it to count for a while, which only records matches, and then tune it.",
      basis: "know",
      short: "I'd compare a user who works with one who doesn't: where they are, how they connect, what they ask for and how they're signed in. One country points to a country restriction. One office points to AWS WAF, the web firewall, and its log names the rule. Only private files points to an expired signed URL. One path points to a missing file. Each cause has a different fix.",
      points: [
        "Compare one user who works with one who doesn't.",
        "One country: check the country restriction.",
        "One office or one kind of request: check the WAF log.",
        "Only private files: check the signed URL or cookie.",
        "Only one path: the S3 file may be missing."
      ],
      next: [
        { q: "Your own domain gets 403, but the `cloudfront.net` address works. Why?",
          a: "The domain isn't listed as an alternate domain name on the distribution. Add it, with a certificate that covers it. [[f_403 f_cert]]" },
        { q: "How do you tell a WAF block from an S3 refusal?",
          a: "A WAF block hits only some requests, and the WAF log's `terminatingRuleId` names the rule or rule group. A bucket policy problem hits every file. [[w_logs f_oac]]" },
        { q: "Only users in one country get 403. What do you check first?",
          a: "The distribution's country restriction. Then the web firewall's rules. [[f_403]]" }
      ] },
    { id: "cf-5xx", group: "hosting", imp: "more", title: "CloudFront 502, 503 and 504",
      terms: ["cloudfront-origin", "http-502", "tls", "certificate-chain", "subject-alternative-name", "openssl-s-client"],
      what: "These mean CloudFront reached for your origin and something went wrong there. 502 is a broken connection or a bad reply, 503 is usually an overloaded origin, and 504 is no reply in time. [[f_502 f_503 f_504]]",
      why: "CloudFront 5xx errors look as if CloudFront is broken, but usually the origin or the path to it is. Sorting them by code, then checking TLS, firewalls and timeouts, solves most of these cases.",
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
      basis: "know",
      short: "A 502 often means that CloudFront couldn't make a TLS connection to the server. Opening it directly can mislead, because I may have used plain HTTP or another name. So I'd run openssl with the exact name CloudFront uses and check three things: the dates, the name and the full chain. If the certificate is fine, I'd check the ports and TLS versions, and whether the server closes connections early or sends broken replies.",
      points: [
        "A 502 often means TLS between CloudFront and the server failed.",
        "Test with openssl and the exact name CloudFront uses.",
        "Check the certificate's dates, its name and the full chain.",
        "Check the ports and the TLS versions the server accepts.",
        "User to CloudFront and CloudFront to server are separate connections."
      ],
      next: [
        { q: "How do you let only CloudFront reach the origin's security group?",
          a: "Allow the AWS managed prefix list for CloudFront's addresses that face origins, not single addresses. AWS keeps that list up to date. [[f_edges]]" },
        { q: "One report takes 45 seconds to build. What are your options?",
          a: "Raise the origin response timeout, which is 30 seconds by default, or build the report in the background and let the page check back. Very long timeouts need a quota increase for the account. [[f_origin]]" },
        { q: "Why do pages load while form posts fail with 504?",
          a: "When the origin doesn't answer in time, CloudFront tries again for GET and HEAD, but never for POST, PUT or PATCH. So a slow origin hurts forms first. [[f_origin]]" }
      ] },
    { id: "s3-web", group: "hosting", imp: "less", title: "S3 static website hosting",
      what: "S3 stores files, and it can serve a folder of HTML, scripts and images as a website with no server. The bucket has a website address (HTTP only, public files) and a normal address that CloudFront can use privately. [[s_web]]",
      why: "Static sites on S3 are a common first setup for web customers. Most of their problems come from the website address being HTTP only and public only, or from file names and content types.",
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
      basis: "know",
      short: "A plain React app is only files, so I'd use a private S3 bucket with CloudFront in front, which gives HTTPS, my own domain and speed. I'd watch three things. Refreshing a page like `/settings` fails unless unknown paths go to `index.html`. The HTML must not be cached for long, or users see old releases. And script files need a version in their name. If a server builds the pages, I'd use something like Amplify.",
      points: [
        "A plain React app is files: S3 plus CloudFront, no server.",
        "Keep the bucket private and let only CloudFront read it.",
        "Send unknown paths to `index.html`, or a refresh fails.",
        "Cache HTML only briefly, and put versions in script names.",
        "If a server builds the pages, use something like Amplify."
      ],
      next: [
        { q: "Behind CloudFront, the website address or the normal bucket address?",
          a: "The normal address with OAC, so the bucket stays private. Use the website address only if you need its redirect rules or index pages in folders, and then the files must be public. [[s_web f_oac]]" },
        { q: "Refreshing `/settings` gives 403 through CloudFront. Why, and what's the fix?",
          a: "There's no file called `settings`, and S3 answers 403 because CloudFront may not list the bucket. Add a custom error response that returns `/index.html` with status 200, or rewrite the path with a CloudFront Function. [[s_get f_errpage f_spafn]]" },
        { q: "Since autumn 2026, users see a warning before a customer's site opens. After a click it works. What changed?", a: "Chrome 154 (September 22, 2026) asks the user before it opens a page over plain HTTP, when it cannot get the site over HTTPS. One HTTP step in a chain of redirects is enough. An S3 website address speaks only HTTP, so put CloudFront or Amplify Hosting with a certificate in front, and use HTTPS in every step. `localhost` and local IP addresses do not get the warning. [[developer-154]]" }
      ],
      deep: [
        "**You turn on website hosting** for the bucket and name an index document, such as `index.html`, and an optional error document. [[s_web]]",
        "**The bucket gets a website address,** like `http://my-bucket.s3-website-us-east-1.amazonaws.com`. Some Regions use a dot instead of the dash before the Region name. [[s_web]]",
        "**A request for a folder returns its index page.** At the root you get `index.html`, where the normal address would list the files. [[s_web]]",
        "**Errors come back as HTML pages,** not as the XML that the normal address sends, and only GET and HEAD requests work. [[s_web s_weberr]]",
        "**Everyone must be allowed to read.** A bucket policy has to make the files public, and Block Public Access has to be off. [[s_web s_403]]"
      ] },
    { id: "s3-upload", group: "hosting", imp: "more", title: "S3 uploads from a web or mobile app",
      terms: ["presigned-url", "multipart-upload", "http-413", "http-504", "api-gateway"],
      what: "A presigned URL is a link that lets someone upload or download one file for a limited time, without AWS keys. Multipart upload sends a large file in parts, so only a failed part must be sent again. [[s_presign s_mpu]]",
      why: "Uploads from phones and browsers fail in ways that depend on the file's size and the connection. Web and mobile customers ask about this often, and the fix is usually a change of design, not a bigger limit.",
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
      short: "Size is the difference, so I'd find the exact size where it starts to fail, because that number often names the limit: 6 MB is Lambda, 10 MB is API Gateway. If it fails after about the same time instead, it's a timeout. A 413 means too large, a 504 too slow. The lasting fix is a presigned URL, a link that lets the app upload straight to S3, in parts for big files.",
      points: [
        "Find the exact size where it starts to fail.",
        "6 MB points to Lambda, 10 MB to API Gateway.",
        "The same time, not the same size, points to a timeout.",
        "413 means too large. 504 means too slow.",
        "Upload straight to S3 with a presigned URL, in parts if big."
      ],
      deep: [
        "**The app asks your API for a link.** The backend, running as a role that may write to the bucket, signs a URL for one method, one bucket and one file name, with an expiry time. [[s_presign]]",
        "**The URL carries the signature.** It stops working when the expiry time passes, or earlier if the credentials that signed it expire. [[s_presign]]",
        "**The client sends the file straight to S3** with a PUT to that URL. S3 checks the signature, and a different method, file name or signed header gives 403. [[s_presign]]",
        "**Big files go in parts.** `CreateMultipartUpload` returns an upload ID, each `UploadPart` sends one numbered part (1 to 10,000), and `CompleteMultipartUpload` joins them in order. [[s_mpu]]",
        "**Unfinished uploads cost money** until they are completed or stopped. That's why a lifecycle rule with `AbortIncompleteMultipartUpload` is worth adding. [[s_mpu s_mpuabort]]"
      ],
      next: [
        { q: "Why send large files straight to S3 and not through the API?",
          a: "API Gateway takes 10 MB at most, and Lambda about 6. A presigned URL lets the phone talk to S3 directly. [[a_limits l_limits]]" },
        { q: "A presigned URL says it's valid for a day, but it stops after an hour. Why?",
          a: "It was signed with temporary credentials. When they expire, the URL dies too. [[s_presign]]" }
      ] },
    { id: "amp-host", group: "hosting", imp: "more", title: "Amplify hosting and build settings",
      terms: ["amplify", "lock-file", "environment-variable", "build-artifact", "webhook", "url-rewrite"],
      what: "AWS Amplify builds your web app from Git and hosts it, with HTTPS and a CDN. There are two hosting products: the newest Amplify (Gen 3), which AWS recommends for new apps, and Amplify Hosting, which works with the older generations. [[g_welcome h_welcome]]",
      why: "Amplify is a quick way to host a web app on AWS, so failed builds and broken pages after a release are common cases. Reading the build log from the first error is the core skill.",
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
      basis: "know",
      short: "Amplify builds a web app from Git and hosts it, with HTTPS and a CDN. When it builds on a laptop but fails in Amplify, I compare the Node.js version, packages missing from the lock file, variables, and capitals in file names, which Linux cares about and a Mac often doesn't. I read the build log from the first error. If the build passes but pages fail, I check `baseDirectory`, the rewrites and caching.",
      points: [
        "Read the build log from the first error.",
        "Compare Node.js version, lock file, variables and file name capitals.",
        "Run a clean install on the laptop, the way the build does.",
        "If the build passes but the site breaks, check `baseDirectory`.",
        "Pin the Node.js version and list every variable the build needs."
      ],
      next: [
        { q: "A new commit doesn't start a build. What do you check?",
          a: "That the webhook still exists on the repository, and that its recent deliveries didn't fail. A push that changes very many files can go over Amplify's 256 KB limit for webhooks. [[h_build]]" },
        { q: "The build is stopped after 30 minutes. Can you change that?",
          a: "Yes. In Amplify Hosting, set the `_BUILD_TIMEOUT` environment variable, from 5 to 120 minutes. [[h_build]]" },
        { q: "The build passes, and every page says access denied. Why?",
          a: "Amplify published the wrong folder. Check that `baseDirectory` in `amplify.yml` names the folder the build writes, such as `build` or `dist`. [[h_redirtb h_yml]]" }
      ] },
    { id: "amp-backend", group: "hosting", imp: "less", title: "The Amplify backend",
      what: "Amplify can also create a backend for your app: a database, sign-in and a data API. What that means depends on the generation, so ask which one the customer uses. [[g_welcome g_gen2]] Sources: [[g_welcome g_gen2 h_build]]",
      why: "Customers say \"Amplify\" for three generations with different files and commands. Asking which one first saves time, because advice for one generation can be wrong for another.",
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
      basis: "know",
      short: "Amplify can also create the backend: a database, sign-in and a data API. First I'd ask which generation. Gen 1 uses the older command line and makes `aws-exports.js`. Gen 2 describes the backend in TypeScript, in `amplify/backend.ts`. The newest Amplify creates Postgres, sign-in and a data API with one command, and has `amplify.jsonc`. Then I'd ask which part fails. When front end and backend deploy separately, the backend change goes first.",
      points: [
        "Ask which generation before giving any command.",
        "Clue files: `aws-exports.js`, `amplify/backend.ts`, `amplify.jsonc`.",
        "Ask which part fails: the build, the website or the backend.",
        "Release the backend change first, in a way old code can live with."
      ],
      next: [
        { q: "A Gen 1 build fails with `Cannot find module 'aws-exports'`. What's the fix?",
          a: "The Amplify command line makes that file while it builds the backend, and this build skipped that step. Add a backend phase to the build settings that runs `amplifyPush --simple`. [[h_build]]" },
        { q: "What do you ask first in any Amplify case?",
          a: "Which generation, which part fails, and what changed. Then I ask for the build log, the page address or the failing call, depending on the part." }
      ] },
    { id: "eb", group: "hosting", imp: "less", title: "Elastic Beanstalk for web apps",
      what: "Elastic Beanstalk runs your web app on servers that it sets up for you: EC2 machines, a load balancer and scaling. You upload the code, and it shows the environment's health as a color. [[e_health]] **Safer releases:** \"immutable\" starts new servers next to the old ones. \"Blue/green\" builds a second environment and swaps the addresses, so going back is one more swap. [[e_deploy e_swap]]",
      why: "Elastic Beanstalk still runs many web apps. Its cases are usually a red environment after a release, a 502, or users who see two versions at once.",
      table: { head: ["Policy", "How it works", "If it fails"], rows: [
          ["All at once (the default)", "Every instance at the same time", "Downtime. Deploy the previous version again"],
          ["Rolling", "One batch at a time, with less capacity during the deployment", "Finished batches run the new version. Deploy the previous version to go back"],
          ["Rolling with additional batch", "Adds a new batch first, so capacity stays full", "The same mix as rolling"],
          ["Immutable", "New instances in a temporary Auto Scaling group. The old ones stay until the new ones pass their health checks", "The new instances are terminated, and the old ones keep serving"],
          ["Traffic splitting", "Sends a share of the traffic to new instances for a test time, which is a canary test", "Traffic goes back to the old instances, and the new ones are terminated"],
          ["Blue/green", "A second environment, then a swap of the two addresses", "Swap back"]
        ] },
      breaks: [
        "**Health turns red after a deployment.** The app didn't start, or its health check page returns an error. [[e_trouble]]",
        "**502 from the environment.** The web server in front can't reach your app. By default it expects the app on port 5000, or 8000 on the Python platform. [[e_proxy e_py]]",
        "**Some requests get the old version.** A rolling deployment updates the servers in groups, so for a while some still run the old version. Or one server failed to update. [[e_deploy]]",
        "**Someone changed the environment's resources in the EC2 or Auto Scaling console.** Beanstalk manages them with CloudFormation, so later updates can fail. Change them only through Beanstalk."
      ],
      checks: [
        "Look at the Events page, the Health page and then the logs. `/var/log/eb-engine.log` covers the deployment, and `/var/log/web.stdout.log` has your app's own output. [[e_trouble]]",
        "`eb health --refresh` and `eb logs` from the command line."
      ],
      q: "A Beanstalk environment turns red right after a release. What do you do?",
      a: "If customers are affected, I'd put the last good version back first. Beanstalk keeps earlier versions, so that's quick. Then I'd study the bad one without pressure. For the cause, I'd read the Events page for the first red line, then the deployment log, then the app's own log. Two causes come up a lot: the app failed to start because a setting is missing, or it listens on a different port than the web server expects. I'd test the fix in a second environment and then swap, so users never see a half-working release.",
      basis: "know",
      short: "Elastic Beanstalk runs a web app on EC2 servers that it sets up, with a load balancer and scaling, and shows health as a color. When it turns red after a release, I'd put the last good version back first if customers are affected. Then I'd read the Events page, `eb-engine.log` and `web.stdout.log`. The common causes are an app that didn't start, or one that listens on a port the proxy doesn't expect.",
      points: [
        "Put the last good version back first if users are affected.",
        "Read Events, then `eb-engine.log`, then `web.stdout.log`.",
        "A 502 often means the app isn't on the port nginx expects.",
        "A missing setting can stop the app from starting.",
        "Test the fix in a second environment, then swap."
      ],
      next: [
        { q: "How do you change the port that the proxy forwards to?",
          a: "Set the `PORT` environment property, and have the app read the `PORT` variable. By default nginx forwards port 80 to port 5000, or 8000 on the Python platform. [[e_proxy e_py]]" },
        { q: "Immutable or traffic splitting: what's the difference?",
          a: "Both start a full new set of servers next to the old ones. Traffic splitting also sends only a share of users to the new version for a test period, and moves them back if health checks fail. [[e_deploy]]" },
        { q: "A rolling release failed halfway. What runs now?",
          a: "The finished batches run the new version, and the rest still run the old one. Deploy a known good version to bring them all back to one. [[e_deploy]]" },
        { q: "Which deployment policy would you suggest for production, and why?", a: "It depends on what they accept: downtime, less capacity, or paying for extra instances for a while. All at once is only for development. Rolling keeps the app up, but a failure leaves two versions. For production I'd suggest immutable: if the new instances fail their health checks, Beanstalk terminates them, and the old ones never changed. Traffic splitting does the same and first sends a share of the users to the new version, but it needs an Application Load Balancer. When the platform itself changes, I'd use blue/green: a second environment, then a swap of the addresses. [[e_deploy e_swap]]" },
        { q: "A platform branch is retired. What does that mean for a running environment?", a: "A branch is a line of platform versions for one language version, such as Node.js 22 on Amazon Linux 2023. The environment keeps running, but it gets no more updates, no security fixes and no technical support, and over time an API action can stop working for it. New environments can't use the branch; customers with active environments get 90 days of grace. The console no longer shows it, but the CLI and the API do, and Clone environment and Rebuild environment still work. Move to a supported branch: create a new environment on that branch, deploy and test the app there, then swap the addresses. A clone doesn't help, because it stays on the same branch. [[e_clone e_branch e_swap]]" }
      ],
      deep: [
        "**You upload your code,** and it becomes an application version. Earlier versions are kept, so you can deploy one again. [[e_deploy]]",
        "**An environment runs it:** EC2 servers in an Auto Scaling group, usually behind a load balancer. There are also worker environments, for jobs in the background. [[e_deploy]]",
        "**On each server, nginx is the reverse proxy.** It takes requests on port 80 and forwards them to your app on port 5000 (8000 on the Python platform), unless you set `PORT`. [[e_proxy e_py]]",
        "**A health agent watches each server** and the requests it serves. The environment turns yellow or red when failures pile up, and grey when there's no data. [[e_health]]",
        "**Platform dates (as of December 2026).** The last Amazon Linux 2 branches retired on August 6, 2026, and Windows Server 2016 with IIS 10 on October 8, 2026. Next: PHP 8.2, .NET 9 and .NET 8 on Amazon Linux 2023 on March 31, 2027, then Ruby 3.3 and Node.js 22 on July 31, 2027.",
        "**Defaults and limits.** The default policy is all at once; a scalable environment that the EB CLI creates uses rolling. Abort current operation (`AbortEnvironmentUpdate`) stops traffic splitting during its test time. `Command timeout` is how long a batch may take to get healthy. `Healthy threshold` accepts a lower health, such as Warning. `Ignore health check` goes on anyway. With enhanced health, a web server must pass 12 checks in a row with OK within 2 minutes. [[e_deploy e_health]]",
        "**After a failed rolling deployment,** an instance that you terminate is replaced with one that runs the version of the last successful deployment. [[e_deploy]]",
        "**Configuration files.** `.ebextensions/*.config` sets options and runs steps: `commands` before the app is unpacked, `container_commands` after that and before it goes live. `leader_only: true` runs a command on one instance only, which suits a database migration. On Amazon Linux 2 and later, scripts in `.platform/hooks/prebuild`, `predeploy` and `postdeploy` run at those points. A step that fails makes the deployment fail.",
        "**Logs and health.** Ask for the last 100 lines or the full bundle in the console, or stream the logs to CloudWatch Logs. Enhanced health has the levels OK, Warning, Degraded, Severe, Info, Pending, Unknown and Suspended, and names causes, such as a share of 5xx errors. Suspended means that Beanstalk stopped watching, for example because it can't use its service role. [[e_health]]",
        "**Beanstalk Cluster** (September 2026) runs the app as containers on an Amazon EKS cluster that Beanstalk creates and runs. It deploys with a rolling update or by making everything new, and it has no health view for each instance."
      ] },
    { id: "domains", group: "hosting", imp: "less", title: "Custom domains and certificates",
      what: "To use your own name, a DNS record must point to CloudFront or API Gateway, and a certificate must cover that name. AWS Certificate Manager (ACM) gives out free certificates and checks that you own the domain. [[m_dns f_cert]]",
      why: "\"It works on the AWS address but not on our domain\" is a common case for CDNs and APIs. It's usually DNS, the certificate or the domain setting, and the error message tells you which.",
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
      basis: "know",
      short: "Two things must line up for a custom domain. DNS must point the name to CloudFront or API Gateway, and a certificate must cover that exact name. ACM gives free certificates once you prove you own the domain with a DNS record. For CloudFront the certificate must be in `us-east-1`, and the name must be listed on the distribution. \"Could not resolve host\" means DNS. A certificate warning means the certificate or the missing name.",
      points: [
        "DNS points the name to the distribution or the API.",
        "The certificate must cover that exact name, or a matching wildcard.",
        "Certificates for CloudFront must be in `us-east-1`.",
        "The name must be added to the distribution's settings.",
        "The error message tells DNS and certificate problems apart."
      ],
      next: [
        { q: "Why must the certificate be in `us-east-1` for CloudFront?",
          a: "CloudFront only uses ACM certificates that were requested or imported in US East (N. Virginia). A certificate for a load balancer behind CloudFront can be in any Region. [[f_cert]]" },
        { q: "Will the ACM certificate expire one day and break the site?",
          a: "Not if it can renew. A certificate validated by DNS and used by a service such as CloudFront renews by itself, as long as the validation record stays in DNS. [[acm_renew m_dns]]" },
        { q: "Does `*.example.com` cover `example.com`?",
          a: "No. A wildcard covers names at its own level, such as `www.example.com`, so put both names on the certificate. [[f_cert]]" }
      ],
      deep: [
        "**Request a certificate** in ACM for every name you need. For CloudFront, request it in `us-east-1`. [[f_cert]]",
        "**Prove you own the domain.** ACM gives you a CNAME record to add in DNS, checks for it, and issues the certificate. Keep the record, because renewal checks it again. [[m_dns acm_renew]]",
        "**Add the name to the distribution** as an alternate domain name, and attach the certificate. CloudFront checks that the certificate covers the name. [[f_cert]]",
        "**Point DNS at CloudFront:** a record that sends `www.example.com` to the distribution's `cloudfront.net` name.",
        "**The browser connects and checks.** It asks for `www.example.com`, CloudFront sends the matching certificate, and the browser checks the name and the dates."
      ] },
    { id: "waf", group: "hosting", imp: "less", title: "AWS WAF: when the firewall blocks good users",
      what: "AWS WAF is a web firewall that checks requests against rules before they reach your app. A rule can allow, block or just count, and by default a blocked request gets a 403. [[w_actions]]",
      why: "The closest posting for this area lists protecting applications against attacks, and the usual customer case is the other side of that: the firewall blocks real users. Finding the exact rule, and changing only that rule, is what matters.",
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
      basis: "know",
      short: "Long fails and short works, so I'd guess the web firewall, AWS WAF, and its rule for large bodies. AWS's common rule set refuses bodies over 8 KB, and a block returns 403. I'd confirm it in the WAF log, or in sampled requests from the last 3 hours if logging is off. I'd set only that rule to Count, allow larger bodies for that one path, and watch the log.",
      points: [
        "Long fails and short works: size, or something in the text.",
        "AWS's common rule set refuses bodies over 8 KB.",
        "The WAF log or sampled requests show which rule matched.",
        "Set that one rule to Count. Don't turn WAF off.",
        "Allow larger bodies only on that path, then watch."
      ],
      next: [
        { q: "What's the difference between Block and Count?",
          a: "Block ends the check and refuses the request. Count only records the match, and WAF goes on with the remaining rules. [[w_actions]]" },
        { q: "How does a rate-based rule decide to block?",
          a: "It counts requests per key, such as the client's address, over a window of 1, 2, 5 or 10 minutes, 5 by default. Above the limit, it applies its action to further requests. [[w_ratehl]]" },
        { q: "Why doesn't a blocked user show up in the API's authorizer logs?",
          a: "On a REST API, WAF runs before any sign-in check, so the request never reached the authorizer. [[a_waf]]" }
      ],
      deep: [
        "**A web ACL is attached** to the resource it protects, such as a CloudFront distribution or an API Gateway stage. It holds the rules. [[a_waf w_actions]]",
        "**Rules look at parts of the request,** such as the path, a header, the body or the client's address, and each rule has an action. [[w_actions]]",
        "**Allow and Block end the check.** Count records the match, can add a label for later rules, and lets the remaining rules look. [[w_actions]]",
        "**A blocked request gets a 403** from the protected resource, unless the rule sets its own response. [[w_actions]]",
        "**Every decision can be logged.** The log names the rule that ended the check, and for a rule group, the exact rule inside it. [[w_logs w_logex]]"
      ] },
    { id: "appsync", group: "data", imp: "less", title: "AppSync: GraphQL on AWS",
      what: "AppSync is AWS's managed GraphQL service: the app sends one query, and AppSync collects the fields from databases or functions. The piece that fetches one field is called a resolver. [[y_what y_res]]",
      why: "GraphQL changes how errors look: one call can partly fail and still return status 200. Apps built with Amplify often use AppSync, so support has to read the `errors` list, not the status code.",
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
      basis: "know",
      short: "AppSync is AWS's managed GraphQL service: the app sends one query, and resolvers fetch each field from a data source such as DynamoDB or Lambda. A call can partly fail, so I'd read the `errors` list in the reply body, which names the field. \"Unauthorized\" on one field points to field-level sign-in rules. An empty field with no error may have no resolver. Field-level logs in CloudWatch show the one request.",
      points: [
        "One call can partly fail, so read `errors`, not the status.",
        "The `errors` list names the field that failed.",
        "\"Unauthorized\" on one field points to that field's sign-in rules.",
        "An empty field with no error may have no resolver.",
        "Field-level logs follow one request through its resolvers."
      ],
      next: [
        { q: "What kinds of sign-in does AppSync support?",
          a: "API keys, Lambda, IAM, OpenID Connect and Cognito user pools. One is the default, and others can be added and set per type or field. [[y_auth]]" },
        { q: "A subscriber gets an empty author field. Why?",
          a: "A subscription only gets the fields that the mutation selected. Add the field to the mutation's selection. [[y_real]]" },
        { q: "Unit or pipeline resolver?",
          a: "A unit resolver runs one request handler and one response handler against one data source. A pipeline runs several functions in order, for example a permission check and then the write. [[y_res]]" }
      ],
      deep: [
        "**The client sends one query** to the API's GraphQL address over HTTPS, with its token or key. [[y_auth]]",
        "**AppSync checks the request:** that the sign-in is allowed, and that the query fits the schema. [[y_auth y_mon]]",
        "**Each field with a resolver runs it.** The request handler builds the call to the data source, and the response handler shapes the result. [[y_res]]",
        "**The reply has `data` and `errors`.** A field that failed comes back empty in `data` and is named in `errors`. [[y_trouble]]",
        "**Live updates use WebSockets.** A mutation triggers the subscriptions linked to it, and subscribers get the fields that the mutation selected. [[y_real]]"
      ] },
    { id: "ddb-keys", group: "data", imp: "less", title: "DynamoDB keys",
      what: "DynamoDB is AWS's key-value database: you fetch an item by its partition key, and sometimes a sort key too. The partition key decides where the item is stored, so it also decides how evenly the load is spread. [[d_key]]",
      why: "DynamoDB is in the job posting's list of services. Many \"it's slow\" and \"it shows old data\" cases come from key design and read consistency, not from a fault in DynamoDB.",
      breaks: [
        "The app looks for data by something that isn't a key. Unless there's an index for it, it must scan, which means reading the whole table. That's slow and gets slower as data grows.",
        "**You save and read at once, and the old value comes back.** Reads are \"eventually consistent\" by default, meaning they can lag a little. Ask for a strongly consistent read when it matters. [[d_read]]",
        "**A read from an index can lag too.** An index is a second copy of the data, sorted by another key. A global secondary index can't do strongly consistent reads. A local one can. [[d_read]]",
        "A batch write saves some items and hands back the rest as `UnprocessedItems`. The app ignores that list and loses data. [[d_batch]]",
        "Thinking that rows are missing when a Query returns too few. One Query or Scan call returns at most 1 MB, so the code probably reads only the first page. [[d_page]]"
      ],
      checks: ["Is the code calling GetItem and Query, or Scan?", "Does the app read `UnprocessedItems` and send them again? [[d_batch]]"],
      q: "A user saves their profile, the page reloads, and the old name shows. It's right a second later. Why?",
      a: "That fits a read that came too soon. By default, DynamoDB reads are eventually consistent. The write is safe, but a read just after it can still return the old value. First I'd rule out the simple things: a cached page, or the browser showing old data. Then I'd check how the code reads. If it reads from the table, it can ask for a strongly consistent read. If it reads from a global secondary index, it can't, so I'd read from the table or show the user the value they just saved. I'd say to the customer that nothing was lost. It's a timing effect, and there's a setting for it. In a SQL database, once a write is saved, the next read from the same database sees it. DynamoDB makes a different trade, so I'd check this early with anyone who comes from SQL.",
      basis: "know",
      short: "That fits a read that came too soon. DynamoDB reads are eventually consistent by default, so a read just after a write can still return the old value. Nothing was lost. First I'd rule out a cached page. Then, if the app reads the table, it can ask for a strongly consistent read. A global secondary index can't do that, so I'd read the table or show the value the user just saved.",
      points: [
        "DynamoDB reads are eventually consistent by default.",
        "The write is safe. Only the read came too soon.",
        "Rule out a cached page first.",
        "Ask for a strongly consistent read from the table.",
        "A global secondary index can't do strongly consistent reads."
      ],
      deep: [
        "**Each item has a primary key:** a partition key alone, or a partition key and a sort key together. [[d_key]]",
        "**The partition key picks the partition,** a slice of the table with its own limits of 3,000 read units and 1,000 write units a second. [[d_key]]",
        "**A sort key keeps related items together** in order, so one Query can read a range, such as one customer's orders by date. [[ddb_nosql]]",
        "**A Scan reads every item** and filters afterwards, so it gets slower and costs more as the table grows. [[d_scan]]",
        "**An index is a second copy** sorted by another key. A global one is updated in the background, so it can be a moment behind the table. [[d_read]]",
        "One item can hold at most 400 KB. Keep large objects in S3, and store a pointer to them."
      ],
      next: [
        { q: "Query or Scan?", a: "Query reads one partition key, so it's fast. Scan reads the whole table and gets slower as it grows. [[ddb_nosql d_scan]]" },
        { q: "You need to search by email, but the key is the user ID. What do you do?",
          a: "Add a global secondary index with the email as its key. It's a copy that is a moment behind. [[d_read]]" },
        { q: "What is the difference between a global and a local secondary index?", a: "A global one (GSI) can have any key and can be added at any time, but its reads are only eventually consistent. A local one (LSI) has the same partition key as the table, must be made together with the table, and can give strongly consistent reads. With a local one, all items that share one partition key value are limited to 10 GB. [[aws-secondaryindexes]]" }
      ],
      s: "youtube-watch-2" },
    { id: "ddb-throttle", group: "data", imp: "more", title: "DynamoDB throttling and hot keys",
      terms: ["ddb-partition", "partition-key", "hot-partition", "throttling", "wcu", "gsi-back-pressure"],
      s: "youtube-watch",
      what: "DynamoDB refuses requests above the table's capacity or above what one partition, a slice of the table, can take. Each partition handles up to 3,000 read units and 1,000 write units per second, so one very busy key can be throttled while the table looks quiet. [[d_key]]",
      why: "Throttling is a common DynamoDB case, and the surprise is that the table can look quiet while one key is overloaded. Customers often ask for more capacity when the real fix is a better key.",
      breaks: [
        "**A hot key.** All writes go to the same key, such as today's date or one famous customer. [[d_uniform]]",
        "**An index is the bottleneck.** If an index can't keep up, DynamoDB throttles writes to the main table. [[d_gsi]]",
        "**It works at first and then throttles.** DynamoDB saves up to 5 minutes' worth of unused capacity. A big burst can use that up in seconds, and then you see the real limit. [[d_burst]]"
      ],
      checks: [
        "The error says `ProvisionedThroughputExceededException` or `ThrottlingException`, and gives a reason. `KeyRangeThroughputExceeded` in the reason means that one partition is too busy, often because of a hot key. [[d_throttle]]",
        "CloudWatch: ReadThrottleEvents and WriteThrottleEvents, for the table and for each index.",
        "Contributor Insights lists the most throttled keys. To see the busiest keys too, choose the mode for accessed and throttled keys. [[d_ci]]",
        "A throttling reason that starts with `Index` points to a global secondary index, not to the table itself. [[d_throttle d_gsi]]"
      ],
      q: "DynamoDB throttles writes, but the table uses only 20% of its capacity. How is that possible?",
      a: "The table's total can look fine while one slice of it is overloaded. DynamoDB splits a table into partitions, and each one has its own limit. If most writes use the same partition key, they all land in one place. I'd read the throttling reason in the error. Then I'd turn on Contributor Insights, which lists the keys that are throttled most. If one key stands out, that's the answer. I'd also check the indexes, because a slow index can hold back writes to the main table. Raising the capacity doesn't help much with a hot key. The fix is to spread the writes, for example by adding a suffix to the key, or by collecting updates and writing less often.",
      basis: "know",
      short: "DynamoDB throttles when requests go over the table's capacity, or over one partition's limit of 3,000 read units or 1,000 write units a second. So one hot key, like today's date, can be throttled while the table uses 20%. I'd read the throttling reason in the error, check throttle metrics for the table and each index, and turn on Contributor Insights to find the hot keys. The fix is spreading the writes.",
      points: [
        "Each partition has its own read and write limit.",
        "One hot key can be throttled while the table looks idle.",
        "A global index that can't keep up throttles table writes.",
        "Saved burst capacity hides the real limit for a few minutes.",
        "Contributor Insights lists the most throttled keys."
      ],
      deep: [
        "**Capacity is counted in units.** One write unit is one write a second of up to 1 KB. One read unit is one strongly consistent read, or two eventually consistent reads, a second of up to 4 KB. [[d_key]]",
        "**Each partition has a ceiling** of 3,000 read units and 1,000 write units a second, however much the table has in total. [[d_key]]",
        "**Unused capacity is saved for bursts,** up to 5 minutes' worth, so a spike can succeed for a while before throttling starts. [[d_burst]]",
        "**Adaptive capacity helps busy partitions** by giving them more of the table's capacity, and it can move a very busy item to a partition of its own. It still can't go past one partition's ceiling. [[d_burst]]",
        "**A throttled request fails with an error,** and the SDK retries it after a wait. So a few throttles are normal, but a steady stream isn't: when the retries run out, the app sees the error. [[d_throttle k_retry]]",
        "The price of a suffix: with ten of them, reading a full day takes ten queries, so agree on it with the customer first. In the long run, a key that already varies, such as the device or the customer, is better. [[d_shard]]",
        "Sizes round up for each item. A strongly consistent read of 6 KB costs 2 read units, not 1.5, and a write of 3.5 KB costs 4 write units. [[aws-provisioned-capacity-mode]]",
        "**The reason names the limit.** `TableWriteKeyRangeThroughputExceeded` is one busy key range. `TableWriteProvisionedThroughputExceeded` is the capacity that you set for the table. `TableWriteMaxOnDemandThroughputExceeded` is a maximum that you set for an on-demand table, and `TableWriteAccountLimitExceeded` is the account's limit. [[d_throttle]]",
        "**On-demand can throttle too.** It takes up to double the previous peak at once. If traffic grows past double within 30 minutes, it can throttle. [[d_ondemand]]",
        "**An index on a field with few values,** such as a status, is a classic hot key, and it holds back the writes to the table. This is called back pressure. [[d_gsi]]"
      ],
      next: [
        { q: "How do you spread one very popular key?",
          a: "If it's written a lot, add a suffix, such as `product#1` to `product#10`, write to one at random, and read all ten. If it's read a lot, put a cache such as DAX in front. [[d_shard d_dax]]" },
        { q: "Would on-demand mode have saved them?",
          a: "Partly. It grows with traffic, but one hot key still has its own limit. [[d_ondemand d_key]]" },
        { q: "The app gets `ConditionalCheckFailedException`. Is DynamoDB broken?", a: "No. The write had a condition, the condition was false, and DynamoDB refused it on purpose. `attribute_not_exists` on the key creates an item only if it isn't there yet, which stops a duplicate order. With optimistic locking, a version number stops two writers from overwriting each other: the update says \"only if the version is still 3\". If that fails, read the item again and retry. With `ReturnValuesOnConditionCheckFailure` set to `ALL_OLD`, the error brings the current item. In a global table with the default setting, this lock doesn't protect across Regions. With multi-Region strong consistency it does. [[d_err d_mrec d_mrsc]]" },
        { q: "`TransactWriteItems` fails with `TransactionCanceledException`. How do you read it?", a: "Read `CancellationReasons`. It has one entry for each action, in the order of the request, and `None` means that this action had no problem. A transaction is all or nothing, so nothing was written. Limits: up to 100 actions and 4 MB, and each item costs two reads or writes." },
        { q: "The client timed out and sent the transaction again. Is it applied twice?", a: "Not if both calls have the same `ClientRequestToken`. For 10 minutes, a repeat with the same token counts as the same request." }
      ] },
    { id: "sqs", group: "data", imp: "more", title: "SQS: queues between parts of an app",
      terms: ["sqs-queue", "visibility-timeout", "dlq", "at-least-once", "idempotent"],
      what: "SQS holds messages until a worker is ready, so a slow or broken worker doesn't stop the app. The worker must delete each message when it's done (Lambda does this for you), or the message comes back after the visibility timeout, 30 seconds by default. [[q_vis]]",
      why: "Queues are behind many \"duplicate email\" and \"stuck order\" cases, and messaging is part of this job's area. The visibility timeout, at-least-once delivery and dead-letter queues explain most of them.",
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
      short: "The message was handled twice, and I'd check two causes. One: the job takes longer than the visibility timeout, 30 seconds by default, so the message shows up again and a second worker sends the email. Two: a standard queue delivers at least once, so copies happen now and then. I'd set the timeout longer than the job, and have the worker check whether this order's email was already sent.",
      points: [
        "If the job outlasts the visibility timeout, the message comes back.",
        "A standard queue can deliver a message more than once.",
        "Compare the job's time with the visibility timeout.",
        "Save which order's email was sent, and check before sending.",
        "One message coming back many times: check the dead-letter queue settings."
      ],
      deep: [
        "**A producer sends a message,** and SQS keeps it until a worker deletes it or the retention period ends, 4 days by default. [[q_quota]]",
        "**A worker receives it,** and SQS hides it from other workers for the visibility timeout. The message stays in the queue. [[q_vis]]",
        "**The worker deletes it when the work is done.** If the timeout ends first, the message shows up again for another try. A slow job can extend its own timeout with `ChangeMessageVisibility`, up to 12 hours from the first receive. [[q_vis]]",
        "**Each receive is counted.** After more receives than the `maxReceiveCount` in the queue's redrive policy, SQS moves the message to the dead-letter queue. [[q_dlq]]",
        "**From there, you look and replay.** Find what the failed messages share, fix the worker, then move them back to the source queue with a redrive. [[q_dlq]]",
        "**A whole batch can come back.** If a Lambda function fails on one message, every message of the batch is handled again, unless it returns only the IDs of the failed ones (`ReportBatchItemFailures`). [[l_sqs]]"
      ],
      next: [
        { q: "How do you make a worker safe to run twice?", a: "Give each message a business ID, such as the order number, and save it with a conditional write. In DynamoDB, that's the condition `attribute_not_exists`. If the write fails with `ConditionalCheckFailedException`, the order was handled already, so the code skips it. Powertools for AWS Lambda has an idempotency utility that does this for you. [[d_err pt_idem]]" },
        { q: "Standard or FIFO?",
          a: "Standard is faster and may repeat or mix up messages. FIFO keeps the order within a group and removes copies sent within 5 minutes. [[q_std q_fifo]]" },
        { q: "The backlog grows. How do you tell if it's too much work or a stuck worker?",
          a: "Look at the age of the oldest message and at the deletes. Many deletes: too much work. None: the worker is stuck. [[q_metrics]]" },
        { q: "When do you take a stream, such as Kinesis or Kafka, instead of a queue?",
          a: "When several apps need the same events, or when I want to read old ones again. A queue hands out work: one worker takes a message and deletes it when the work is done. A stream is a log: the records stay, in Kinesis for 24 hours by default and for up to 365 days, and each app reads them at its own speed. [[kds_faq kds_ret kafka_intro]] The order holds inside one shard, which Kafka calls a partition. Order alone is no reason for a stream, because a FIFO queue keeps it too. On a stream I watch how far a reader is behind. In Kinesis, that is `GetRecords.IteratorAgeMilliseconds`. [[kds_slow]] New since November 2026: a Kinesis stream in on-demand mode can also hand out its records through a queue, without a fixed order. [[kds_queue]] Sprinklr asked a cloud engineer about SQS and Kafka in 2025. [[x_rsprk]]" }
      ] },
    { id: "sns", group: "data", imp: "less", title: "SNS: one message, many receivers",
      what: "SNS sends each message to everyone subscribed to a topic: queues, functions, web addresses, email, text messages or phones. SQS keeps messages for one worker, while SNS pushes copies out at once. [[n_what]]",
      why: "SNS is the fan-out piece in many event designs, and it also sends mobile push. Missing messages usually come down to subscriptions, filters, retries or key permissions.",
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
      short: "I'd use SQS when one worker should do each job, at its own pace. I'd use SNS when several parts need to hear about the same event, because it pushes a copy to every subscriber at once. Often it's both: one SNS topic feeds three queues, for email, stock and reports. If the report worker is down, its messages wait in its own queue, and the emails still go out.",
      points: [
        "SQS: one worker takes each job, at its own pace.",
        "SNS: every subscriber gets a copy at once.",
        "Both together: one topic, and one queue per system.",
        "If one worker is down, its messages wait in its queue.",
        "Each queue shows its own backlog, so problems are easier to find."
      ],
      deep: [
        "**A publisher sends one message to a topic.** [[n_what]]",
        "**SNS checks each subscription's filter policy.** With no filter, the subscriber gets everything. With one, the message goes only if it matches. [[n_filter]]",
        "**SNS delivers a copy to each matching subscriber.** The message comes wrapped in an SNS envelope in JSON, unless raw message delivery is on. [[n_what sns_raw]]",
        "**If the receiver has a problem, SNS tries again.** For SQS and Lambda, SNS keeps trying for about 23 days. For email, texts and mobile push, it's 50 attempts over about 6 hours. [[n_retry]]",
        "**After the last try, the message is gone,** unless the subscription has a dead-letter queue. [[n_retry]]"
      ],
      next: [
        { q: "One order must reach three systems. How do you set it up?",
          a: "One SNS topic, three SQS queues. The queue's policy must let the topic send. If one system is down, its messages wait in its own queue. [[sns_sqs]]" },
        { q: "The worker gets JSON inside JSON. Why?",
          a: "SNS wraps the message in its own envelope. Turn on raw message delivery, or unwrap it in the code. [[sns_raw]]" }
      ] },
    { id: "push", group: "data", imp: "more", title: "Mobile push messages",
      terms: ["sns-topic", "device-token", "certificate"],
      what: "A push message goes from your server to SNS, then to Apple's service (APNs) or Google's (FCM), and then to the phone. The app gives you a device token, the phone's address for push, and SNS stores it as a platform endpoint. [[n_push n_endpoint]]",
      why: "Mobile and messaging services are on the closest posting's preferred list, and push cases sit between three parties: your server, SNS and Apple or Google. Expired credentials and old device tokens explain many of them.",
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
      basis: "know",
      short: "A push goes from my server to SNS, then to Apple's APNs or Google's FCM, then to the phone. The app gives a device token, which SNS stores as a platform endpoint. If all iPhones stop on one day, I'd check the Apple certificate, which lasts one year. If one user stops, their token probably changed and the endpoint was switched off. Delivery status logs show what Apple or Google answered.",
      points: [
        "The path is server, SNS, APNs or FCM, then the phone.",
        "Apple certificates expire after a year. Signing keys don't expire.",
        "SNS switches off an endpoint when its token is invalid.",
        "Save the latest token and enable the endpoint each time the app starts.",
        "Delivery status logs show the answer from Apple or Google."
      ],
      next: [
        { q: "Certificate or signing key for Apple?",
          a: "A signing key, the `.p8` file. It doesn't expire, works for several apps, and covers both Apple's test and live services. A certificate expires after a year. [[n_apple]]" },
        { q: "Can you just switch a disabled endpoint back on?",
          a: "Only after you set the latest valid token on it. SNS switched it off because Apple or Google said the token was invalid, so turning it on alone fails again. [[n_endpoint]]" },
        { q: "SNS says delivered, but the user saw nothing. Why?",
          a: "SNS only knows that Apple or Google accepted the message. The user may have turned notifications off, or a mode such as Do Not Disturb hid them." }
      ],
      deep: [
        "**The app registers** with APNs or FCM and gets a device token for that app on that phone. [[n_endpoint]]",
        "**The app sends the token to your backend,** which calls `CreatePlatformEndpoint` and stores the endpoint's ARN. [[n_endpoint]]",
        "**Your server publishes** to that endpoint, or to a topic that the endpoint subscribes to. [[n_push]]",
        "**SNS signs in to Apple or Google** with the key or certificate of the platform application and hands the message over. They deliver it to the phone. [[n_apple n_push]]",
        "**If they say the token is invalid,** SNS switches the endpoint off and refuses later messages to it. [[n_endpoint]]"
      ] },
    { id: "devicefarm", group: "data", imp: "less", title: "AWS Device Farm",
      what: "Device Farm lets you test an app or website on real phones and tablets that AWS hosts. You can control one from your browser, or run automated tests on many at once. [[v_farm]]",
      why: "\"It only fails on one phone\" is a common mobile case, and nobody in support owns every device. Device Farm lets you repeat the bug on real hardware and hand developers logs and a video.",
      breaks: [
        "The customer can't find it in their Region. It only runs in US West (Oregon), `us-west-2`. [[v_farm]]",
        "The app calls a private address that the test phones can't reach."
      ],
      checks: [
        "Start a remote session on the same phone model and system version as the user. Then change the network conditions, and read the device and network logs when the session ends. [[v_remote]]"
      ],
      q: "A bug happens only on one phone model. You don't own that phone. What do you do?",
      a: "I'd try to see it myself, on that same model. AWS Device Farm gives you real phones in the cloud that you control from a browser. I'd pick the same model and system version, install the same app version and repeat the user's steps. Then I'd read the logs. If it fails there too, I have something the developers can work on, with a video and logs. If it doesn't, the model isn't the cause. Then I'd compare the rest: network, language setting, account, free space. I'd bring in the app's developers for the fix. My part is to make the problem repeatable and to narrow it down, because a problem you can repeat is a problem you can hand to the right person.",
      basis: "know",
      short: "Device Farm lets me test an app or a website on real phones and tablets that AWS hosts. I can control one from my browser, or run automated tests on many at once. For a bug on one model, I'd start a remote session on the same model and system version, install the same app version and repeat the user's steps. Then I'd read the device logs and the video. It runs only in `us-west-2`.",
      points: [
        "Real devices, controlled from a browser or by test scripts.",
        "Match the model, the system version and the app version.",
        "Results include logs, video and screenshots for developers.",
        "It runs only in US West (Oregon), `us-west-2`."
      ],
      next: [
        { q: "Which automated test frameworks does it run?",
          a: "Appium, Android instrumentation tests such as Espresso, and XCTest with XCUITest on iOS. It also has a built-in test that installs the app, opens it and taps around. [[v_faq]]" },
        { q: "The app calls an internal server that the test phone can't reach. What can you do?",
          a: "If the server is in a VPC, your private network on AWS, Device Farm can join that VPC, but only with private devices, which AWS sets up on request, or with virtual devices. With the shared public phones, allow Device Farm's published address range, or test against a copy that's reachable from the internet. [[v_farm v_vpc v_faq]]" }
      ],
      deep: [
        "**Create a project** in `us-west-2` and upload the app build. [[v_farm]]",
        "**Pick devices:** one phone for a remote session, or a pool of models for automated tests. [[v_farm]]",
        "**In a remote session,** you use the phone from the browser in real time and can change the network conditions. [[v_remote]]",
        "**In an automated run,** Device Farm runs your test package on every device in the pool. [[v_farm]]",
        "**Results come back per device:** pass or fail, crash reports, device logs, screenshots, video and performance data. [[v_faq]]"
      ] },
    { id: "cache-app", group: "data", imp: "less", title: "Caching in the app with ElastiCache",
      what: "ElastiCache keeps copies of common answers in memory, so the app asks the database less often. The usual pattern is: look in the cache, and only if it isn't there, ask the database and save the answer. [[elasticache_what cache_strat]]",
      why: "Caches make apps fast until they fail or serve old data. Support sees the failures: old values, one user's data shown to another, and a database that falls over when the cache empties.",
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
      short: "The cache was hiding how much work the database really has. With it empty, every request goes to the database, which can't keep up, and reloads make it worse. Right now I'd let in part of the traffic while the cache fills, then the rest step by step. Later, only one request should rebuild a missing item, entries should expire at different times, and we'd test an empty cache once.",
      points: [
        "An empty cache sends all traffic to the database.",
        "Let in part of the traffic while the cache fills again.",
        "Let only one request at a time rebuild a missing item.",
        "Spread the end times, so entries don't expire together.",
        "Test once what happens with an empty cache."
      ],
      deep: [
        "**The app asks the cache first** for a key, such as `user:42`. [[cache_strat]]",
        "**On a hit, it returns the value,** and the database isn't touched. [[cache_strat]]",
        "**On a miss, it reads the database** and writes the answer to the cache with a TTL, so the next request is a hit. This is called lazy loading. [[cache_strat]]",
        "**Writing to both is the other pattern:** each database write also updates the cache, so data stays fresh, but the cache holds items nobody reads. [[cache_strat]]",
        "**When the cache empties,** every request becomes a miss at once. Let one request rebuild each key, and spread the TTLs so entries don't expire together. [[bl_cache]]"
      ],
      next: [
        { q: "Cache first, or write to both?",
          a: "Cache first is simple and keeps only what people ask for, but it can be stale. Writing to both keeps it fresh, but stores things nobody reads. [[cache_strat]]" }
      ] },
    { id: "email", group: "data", imp: "less", title: "Email from the app with SES",
      what: "Amazon SES sends email for your app, such as receipts and password resets. A new account starts in a sandbox, where you can send only to addresses or domains you've verified, 200 emails a day. [[ses_prod]]",
      why: "Password resets and receipts depend on email, so a missing email is a sign-in problem for the user. Common causes are the sandbox, domain authentication or the suppression list.",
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
      short: "SES sends the app's email. A new account starts in a sandbox, separate in each Region, where it may only send to verified addresses and domains, 200 emails a day. So staff getting mail and customers not usually means the sandbox. If SES accepted a message that never arrived, I'd look at bounces, complaints, the suppression list, and the domain's DKIM and DMARC records, which receivers use to check that mail is really from us.",
      points: [
        "New accounts start in a sandbox, separate for each Region.",
        "The sandbox sends only to verified addresses and domains, 200 a day.",
        "DKIM and DMARC records help keep mail out of spam.",
        "Hard bounces and complaints put addresses on the suppression list.",
        "Too many bounces or complaints can pause sending."
      ],
      deep: [
        "**The app calls SES** with a from address on a verified identity: an email address or a whole domain. [[ses_auth]]",
        "**SES checks the account.** In the sandbox, the recipients must be verified too, and the daily limit is low. [[ses_prod]]",
        "**SES signs and sends the mail.** With DKIM set up for your domain, receivers can check the signature, and your DMARC record tells them what to do when the checks fail. [[ses_auth ses_dmarc]]",
        "**Bounces and complaints come back.** With the usual settings, hard bounces and complaints put the address on the account's suppression list, and SES then accepts later mail to it but doesn't send it. [[ses_sup]]",
        "**Your reputation is tracked.** High bounce or complaint rates can get sending paused. [[ses_rep]]"
      ],
      next: [
        { q: "Cognito sends the codes. Does this apply?",
          a: "Yes. Cognito's built-in sender has a small daily limit and is meant for testing. For real use, connect it to SES, and then the sandbox rules count. [[c_email]]" }
      ] },
    { id: "sdk-creds", group: "access", imp: "more", title: "SDK credentials and Region",
      terms: ["aws-sdk", "credential-chain", "iam-role", "region", "s3-access-denied"],
      what: "An SDK is AWS's library for calling its services from code. It looks for credentials in a fixed list of places and stops at the first ones it finds, and it needs a Region, the part of the world where your resources are. [[k_creds k_region]]",
      why: "\"Works on my laptop, AccessDenied on the server\" is a common app case. How the SDK finds credentials and a Region explains many of them.",
      breaks: [
        "**Works on the laptop, fails on the server.** The laptop has a developer's keys. The server uses a role with fewer rights.",
        "**Old keys win.** An environment variable from last year is found first, and the role you just fixed is never used. [[k_creds]]",
        "**Wrong Region.** The error says \"not found\" for a table or queue that you can see in the console. You're looking in two different Regions or accounts. DynamoDB gives the same error, `ResourceNotFoundException`, for a table that is still being created. [[d_err]]",
        "**`ExpiredToken`.** Temporary credentials ran out, and the app kept a copy instead of letting the SDK renew them.",
        "**Wrong clock.** Requests are signed with the time. If the clock is off, AWS refuses them. [[k_cli]]"
      ],
      checks: [
        "`aws sts get-caller-identity` shows who you really are, and it needs no permissions. Run it in the place that fails. [[i_whoami]]",
        "`aws configure list` shows which keys and which Region are used, and where they came from."
      ],
      q: "The same code reads from S3 on the developer's laptop and gets AccessDenied on the server. Why?",
      a: "The code is the same, so I'd compare who it runs as. On the laptop it uses the developer's own keys, which often can do almost anything. On the server it uses a role, and that role may lack one permission. I'd run `aws sts get-caller-identity` in both places. That tells me the exact user or role. Then I'd read the error, because AWS says who was refused, which action and which file. If the server isn't using the role I expect, I'd look for old keys in its environment variables. The SDK checks those before the server's role, and it stops at the first keys it finds. Then I'd give the role only the right it needs, on that one bucket. Being refused can also be correct. So I'd ask \"should this role have access?\" before I ask \"how do I open it up?\"",
      basis: "know",
      short: "The SDK looks for credentials in a fixed list of places and stops at the first ones it finds, so an old access key in an environment variable can win over the server's role. It also needs a Region, or it looks in the wrong place and says \"not found\". I'd run `aws sts get-caller-identity` where it fails and compare with the laptop. Then I'd read the error: who, which action, which resource.",
      points: [
        "The SDK stops at the first credentials it finds.",
        "Old keys in environment variables can hide the server's role.",
        "`aws sts get-caller-identity` shows who the code runs as.",
        "A wrong Region makes existing resources look missing.",
        "Servers should use roles, not long-term keys."
      ],
      next: [
        { q: "Where does the SDK look for credentials?",
          a: "Settings in code first, then usually environment variables, the shared config and credentials files, and last a container or instance role. The exact order varies by SDK. [[k_creds]]" },
        { q: "How should code on EC2, ECS or Lambda get credentials?",
          a: "From a role: the instance profile, the task role or the function's execution role. The SDK fetches temporary credentials and renews them, so no keys sit on the server. [[k_creds]]" },
        { q: "The code sets no Region. Which one does the SDK use?",
          a: "The `AWS_REGION` variable, or the `region` line in the config file. Python's SDK reads `AWS_DEFAULT_REGION` instead. There's no default, so the Region must be set somewhere. [[k_region]]" }
      ],
      deep: [
        "**The code creates a client,** such as an S3 client, and makes a call. [[k_creds]]",
        "**The SDK walks its credential chain.** In most SDKs: settings in code, then environment variables such as `AWS_ACCESS_KEY_ID`, then the files in `~/.aws`, then a container or instance role. It stops at the first that works. [[k_creds]]",
        "**It picks the Region** from code, an environment variable or the config file, and sends the call to that Region. [[k_region]]",
        "**It signs the request** with the credentials and the current time. AWS checks the signature, so a wrong clock fails too. [[sigv4 k_cli]]",
        "**It renews temporary credentials** that it got from the chain, before they expire. Code that copied them once doesn't get new ones. [[k_creds]]"
      ] },
    { id: "sdk-retry", group: "access", imp: "more", title: "SDK retries, backoff and jitter",
      terms: ["exponential-backoff", "throttling", "aws-sdk", "idempotent", "circuit-breaker"],
      what: "SDKs try again by themselves when a call is throttled or the server has a short problem, 3 attempts in total by default for most services. Backoff means waiting longer before each try, and jitter means adding a random bit so that not everyone tries at once. [[k_retry]]",
      why: "Retries decide whether a short problem stays short or grows into an outage. Customers ask about throttling, duplicates and long delays, and the answer is often in the retry settings.",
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
      short: "Every client that gives up sends the request again, so the service gets two or three times the load at its weakest moment. If five layers each try three times, one click becomes 243 calls. So I'd retry in one layer only, two or three times, with a longer wait each time plus a random part, called jitter. If the service keeps failing, I'd stop calling for a while.",
      points: [
        "Retries multiply the load when the service is weakest.",
        "Five layers with three tries each can make 243 calls.",
        "Retry in one layer, with only two or three tries.",
        "Wait longer each time, plus a random part, called jitter.",
        "Anything retried must be safe to do twice."
      ],
      deep: [
        "**A call fails, and the SDK sorts the error:** a short problem, like a timeout or a 503; throttling, like `ThrottlingException`; or one that can't succeed, like `AccessDeniedException`. [[k_retry]]",
        "**Errors that can't succeed go straight back** to your code, with no retry. [[k_retry]]",
        "**For the others, it waits a random time** between zero and a cap. The cap doubles with each try, up to 20 seconds. That's backoff with full jitter. [[k_retry]]",
        "**It stops when the attempts run out,** 3 by default for most services and 4 for DynamoDB, and returns the last error. Older SDK versions can differ, so check the version. [[k_retry]]",
        "**In standard mode, a retry budget protects the service.** When many calls fail, the SDK stops retrying and returns errors at once, so retries don't pile onto a service that's struggling. [[k_retry]]"
      ],
      next: [
        { q: "What's jitter?", a: "A random extra wait. Without it, all clients come back at the same second. [[b_retry]]" },
        { q: "Who should retry when there are five layers?",
          a: "One of them. If each layer tries three times, one click can become 243 calls at the bottom. [[b_retry]]" }
      ] },
    { id: "iam", group: "access", imp: "more", title: "AccessDenied in an app (IAM)",
      terms: ["iam-policy", "explicit-deny", "implicit-deny", "bucket-policy", "scp", "kms-key-policy"],
      what: "IAM decides who may do what in AWS, through policies, which are lists of allowed and denied actions. A request needs at least one \"allow\" and no \"deny\", and one explicit deny always wins. [[i_denied]] Source for the wording: [[i_denied]]",
      why: "AccessDenied is a common error in AWS work. Reading which kind of policy refused the request, before adding permissions, is the skill the job needs.",
      table: { head: ["The message says", "It means", "Fix"],
        rows: [
          ["\"because no identity-based policy allows\"", "The role lacks the right", "Add that action for that resource"],
          ["\"because no resource-based policy allows\"", "The bucket, queue or key doesn't allow it", "Change the policy on the resource"],
          ["\"with an explicit deny in...\"", "Something forbids it", "Find that policy. Adding an allow won't help"],
          ["\"because no permissions boundary allows\"", "A ceiling set on the role", "Ask whoever owns the boundary"]
        ] },
      more: [
        "**Listing and reading are two permissions.** `s3:ListBucket` is for the bucket, and `s3:GetObject` is for the files in it. So a program can list a bucket and still get a 403 for each file. With a KMS key, reading also needs `kms:Decrypt`, and writing needs `kms:GenerateDataKey`. [[s_403]]",
        "**A bucket's policy can also deny on a condition,** for example when the upload isn't encrypted the way it wants, or when the request doesn't come through the company's VPC endpoint."
      ],
      breaks: [
        "Reading works and writing doesn't. The policy probably covers `GetObject` but not `PutObject`. A deny rule or the encryption key can look the same. [[s_403]]",
        "The policy names the bucket but not the files in it. Files need `arn:aws:s3:::my-bucket/*`.",
        "Another account: both sides must allow it, the role and the resource. [[i_denied]]",
        "The file is encrypted, and the role may read the file but not use the key."
      ],
      checks: [
        "Copy the four facts from the message: who, which action, which resource, which policy type. If it says only \"Access Denied\", the resource may be in an account outside your organization. [[i_denied s_403]]",
        "CloudTrail's event history shows who changed what in the last 90 days. [[o_trail]]",
        "Since November 2026, the message of some services also has an authorization ID and a link. They lead to the Access Troubleshooter: every policy that AWS checked for this request, and why it was refused. AWS keeps this for at least 24 hours. In December 2026, this works for EC2, KMS and SQS, for example, but not for S3. [[i_authid]]"
      ],
      q: "An app gets AccessDenied, but the role \"has S3 full access\". What else can block it?",
      a: "Full access on the role is only one of the policies in play. I'd read the end of the error, because AWS says which kind of policy refused it. If it says \"explicit deny\", a rule somewhere forbids it, and no extra allow will help. It could be the bucket's policy or a rule for the whole organization. If the bucket is in another account, that account must allow us as well. If the files are encrypted with a customer key, the role also needs the right to use that key. That one surprises people, because the error shows up on the file and the cause is the key. And I'd check that the app really runs as that role. I'd give the smallest right that fixes it, and test that nobody else gained access.",
      basis: "know",
      short: "IAM allows a request only if some policy allows it and none denies it, and an explicit deny always wins. So \"the role has full access\" isn't enough. I'd read the end of the error, which names the policy type that refused: the role's policy, the resource's policy, an explicit deny, or a permissions boundary. I'd also check the KMS key policy, the other account's side, and that the app runs as that role.",
      points: [
        "A request needs an allow and no deny.",
        "An explicit deny beats any allow.",
        "The error names the policy type that refused.",
        "Encrypted files also need permission on the KMS key.",
        "Grant the exact action and resource from the error, nothing more."
      ],
      next: [
        { q: "The role allows it and there's no deny in the role. What else can say no?",
          a: "The bucket's or key's own policy, a permissions boundary, a session policy, a VPC endpoint policy, or a rule for the whole organization. [[i_denied]]" },
        { q: "How do you give access without giving too much?",
          a: "Start from the exact action and resource in the error message. Allow that, test it, and stop there." },
        { q: "An app in account A must read files from a bucket in account B, and it gets a 403. What has to be true?", a: "Both sides must say yes. In account B, the bucket's policy allows account A's role, by its ARN, to call `s3:GetObject` on the files. In account A, the role's own policy allows the same. If a KMS key encrypts the files, the key's policy must let the role use the key, and the role needs `kms:Decrypt`. And the bucket's owner must own the files, which the setting Bucket owner enforced, the default for new buckets, makes sure of. [[i_denied s_403]]" },
        { q: "How do you prove which side is missing?", a: "In account A, run `aws sts get-caller-identity`, then read one file with `aws s3api get-object`. When the message names the kind of policy, it tells you the side: an identity-based policy is account A, a resource-based policy is account B. [[i_denied]]" },
        { q: "Account A wrote files into account B's bucket, and now account B can't read them. Why?", a: "With access control lists turned on, the account that writes a file can own it. Bucket owner enforced turns the lists off. Then the bucket's owner owns every file, also the ones that are already there." }
      ] },
    { id: "cw-logs", group: "watch", imp: "more", title: "CloudWatch Logs: finding the one line that matters",
      terms: ["cloudwatch", "logs-insights", "request-id", "access-log", "utc"],
      what: "CloudWatch Logs stores the text your services write, in log groups (one per function or API) and log streams (one per running copy). Logs Insights searches many of them at once with short queries. [[l_logs o_insights]]",
      why: "Many web cases end in a log search. Finding one request among millions, by time and request ID, is daily support work.",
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
      short: "CloudWatch Logs stores what services write, in log groups, one per function or API, and log streams, one per running copy. To find one failed request, I'd get the time with its time zone, the user and the address, then the request ID from the reply headers or the access log. Logs Insights searches many groups at once. I read upward from the failure, because the first error is usually the cause.",
      points: [
        "Start from the time, the time zone, the user and the address.",
        "Follow the request ID from the API's log to the function's log.",
        "Logs Insights searches many log groups at once.",
        "Logs are in UTC, and customers usually aren't.",
        "No log line: it never arrived, or logging isn't working."
      ],
      next: [
        { q: "The log has no line for the failed request. What does that tell you?",
          a: "The request never got there, it went to another stage or Region, or the role may not write logs. Go one layer up. [[l_role]]" }
      ] },
    { id: "cw-metrics", group: "watch", imp: "less", title: "CloudWatch metrics and alarms",
      what: "A metric is a number over time, such as errors per minute, and an alarm watches one and tells you when it crosses a line. How you sum up the number matters: an average can look calm while the slowest users suffer. [[o_stats]]",
      why: "Alarms are how a team hears about a problem before customers call. Customers ask which alarms to set, and an average can mislead them.",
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
      basis: "know",
      short: "A metric is a number over time, and an alarm warns when it crosses a line. I'd alarm on what users feel: the API's share of 5xx errors, and p99 latency, not the average. Then a few that explain why: Lambda throttles, a duration near the timeout, and the age of the oldest queue message. Rates beat counts. And a function that catches its own error and returns 500 shows zero Lambda errors.",
      points: [
        "Alarm first on what users feel: errors and slow replies.",
        "Use p99, not the average, for latency.",
        "Use error rates, not raw counts.",
        "No data isn't the same as no errors.",
        "Errors the code catches don't show in Lambda's Errors metric."
      ],
      next: [
        { q: "What is p99?",
          a: "The time that 99 of 100 calls beat. It shows the slowest users, whom an average hides. [[o_stats]]" },
        { q: "Lambda shows zero errors, but users get 500s. How?",
          a: "The function caught the problem and returned a 500 itself, so Lambda counted a success. Watch the API's 5XX metric too. [[l_apigw a_metrics]]" },
        { q: "Why alarm on a rate and not a count?",
          a: "50 errors is a lot at night and very little at noon. Errors divided by calls means the same at any level of traffic." }
      ] },
    { id: "xray", group: "watch", imp: "more", title: "X-Ray: following one request",
      terms: ["aws-x-ray", "trace", "trace-sampling", "opentelemetry", "apigw-http-api"],
      what: "X-Ray records the path of a request through your services and how long each step took. One request's record is a trace, and each step is a segment or subsegment. [[x_concepts]]",
      why: "When a request crosses several services, each log shows only a piece. A trace shows the whole path and where the time went, which is how slow-request cases get solved.",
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
      short: "X-Ray records one request's path through the services and how long each step took. One request is a trace, made of segments and subsegments. I'd open the trace map, then one slow trace, and look for the longest bar. By default only the first request each second and 5% of the rest are recorded, so a rare failure may be missing. For new work, AWS recommends OpenTelemetry.",
      points: [
        "A trace is one request. Segments are its steps.",
        "Look for the longest bar in a slow trace.",
        "By default: the first request each second, then 5% of the rest.",
        "Without tracing, log the time before and after each outside call.",
        "Steps that don't need each other can run together."
      ],
      deep: [
        "**The first service adds a tracing header,** `X-Amzn-Trace-Id`, with a trace ID and the sampling decision. [[x_concepts]]",
        "**Each service passes the header on** to the services it calls, so all their records share one trace ID. [[x_concepts]]",
        "**Each service sends a segment:** its name, the request, the reply, the start and end times, and errors. The calls it makes, such as to DynamoDB, are subsegments. [[x_concepts]]",
        "**X-Ray joins the segments into a trace** and draws a map of the services, marking errors (4xx), faults (5xx) and throttles (429). [[x_concepts]]",
        "**Sampling decides what's kept.** Requests that weren't sampled aren't recorded, so for a rare error use the logs, or raise the sampling for a while. [[x_sampling]]"
      ],
      next: [
        { q: "A trace is missing for the failed request. Why?",
          a: "X-Ray records only a sample. For a rare error, use the logs, or raise the sampling for a while at the first service, such as API Gateway. Lambda's own rate can't be changed. [[x_sampling l_xray]]" }
      ] },
    { id: "rum", group: "watch", imp: "less", title: "CloudWatch RUM and canaries: what users feel",
      what: "RUM (real user monitoring) collects page load times, errors and crashes from real browsers and phones. A canary is a small script that acts like a user on a schedule, so you hear about a problem before customers do. [[o_rum o_canary]]",
      why: "Server metrics stop at the server. Many complaints are about slow phones, browser errors or requests that never arrived, and only monitoring on the user's side sees those.",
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
      basis: "know",
      short: "RUM, real user monitoring, collects page load times, errors and crashes from real browsers and phones, so I can split slowness by country, browser and device. A canary is a script that acts like a user on a schedule, so we hear about a broken sign-in before customers do. When server graphs are green and users complain, I'd get one real example, check whether it reached our logs, and add both.",
      points: [
        "Server graphs miss problems that happen before requests arrive.",
        "RUM shows load times and errors from real users.",
        "Split RUM data by country, browser and device.",
        "A canary runs a user's key steps on a schedule.",
        "Point the canary at what the business depends on."
      ],
      next: [
        { q: "How does RUM get data from a website?",
          a: "You create an app monitor, and RUM gives you a code snippet to add to the site. It records the share of user sessions that you choose. [[o_rum]]" },
        { q: "What can a canary script be written in?",
          a: "Node.js, Python or Java. Node.js and Python canaries can drive a headless browser with Playwright, Puppeteer or Selenium, and a canary can run as often as once a minute. [[o_canary]]" }
      ],
      deep: [
        "**For RUM, you create an app monitor** and add the snippet it generates to the web app, or its SDK to a mobile app. [[o_rum]]",
        "**The RUM client records a share of sessions:** page or screen loads, errors, crashes and failed requests. [[o_rum]]",
        "**The data shows in a dashboard** that you can split by browser, device and place. It's kept for 30 days. [[o_rum]]",
        "**A canary is a script that runs on a schedule,** as a Lambda function in your account, for example to sign in and open the checkout. [[o_canary]]",
        "**Each run records metrics,** and can save screenshots and load times. An alarm on failed runs tells you before users do. [[o_canary]]"
      ] },
    { id: "news", group: "watch", imp: "less", title: "What changed lately, and what older material still says",
      what: "Most prep material on the web is older than a year, and some of its limits are wrong now. An interviewer may still have the old number in mind, so name both, and the month in which it changed. Learn the first six rows and skim the rest. A month without a year means 2026.",
      why: "Prep material on the web is often more than a year old, and AWS limits keep moving. Knowing the old and the new number, and checking the documentation before quoting one, avoids wrong advice to a customer.",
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
          ],
          ["A private hosted zone always hides the public records of the same name", "That is still the default. An advanced hosted zone can ask public DNS next", "November"],
          ["Two networks with the same range can't talk through a transit gateway", "They can, with its 1:1 NAT, which gives each network a second range", "October"],
          ["A NAT gateway lives in one zone", "There is also a regional one for all zones", "November 2025"],
          ["Direct Connect takes 100 routes from the office", "100 is only the default. You can raise it to 1,000", "August"],
          ["Client VPN needs a VPC", "It can also be linked to a transit gateway", "April"]
        ] },
      more: [
        "**If you are not sure, say so,** and promise a time when you come back. A wrong \"that is not possible\" can send a customer into weeks of extra work."
      ],
      breaks: [
        "**You quote an old limit from memory.** The customer builds a workaround that nobody needs any more.",
        "**The limit was raised, but it still fails.** Many new limits must be switched on first, such as the topic's size or the log delivery.",
        "**A template or an old library still has the old value.** The service could do more, but the setting says no.",
        "**You recommend something new that isn't in the customer's Region yet.** Check the Region first."
      ],
      checks: [
        "Open the quota page of the service before you tell a customer a number.",
        "AWS lists every change by date at `aws.amazon.com/new`. Filter it by service. [[nw_feed]]",
        "Ask what the customer set, not only what the service allows.",
        "The page \"Document history\" of an AWS service shows what changed, and when."
      ],
      q: "How do you keep up with changes in AWS?",
      a: "I don't try to remember every change. I do two things. I look at AWS's list of new features, and I read only the lines about the services I work with. [Open the list once before the interview, so that this is true.] And before I give someone a limit, I open the documentation. That habit matters, because the numbers move. Most material still says that a Lambda function can run for 15 minutes. Since November it's 30. When something new looks useful, I test it before I trust it. I run it next to the old way on the same cases, and compare speed, cost and answers. I'd do the same with a new AWS feature: one small test, on a real case, and then a recommendation.",
      basis: "know",
      short: "I don't try to remember every change. I read AWS's list of new features for the services I work with, and I open the documentation before I give anyone a limit. The numbers move: most material still says a Lambda function runs for 15 minutes, and since November 2026 it's 30. SQS messages went from 256 KB to 1 MiB. And many raised limits must be switched on before they apply.",
      points: [
        "Check the quota page before quoting any limit.",
        "Name the old number, the new one, and the month it changed.",
        "Many raised limits must be switched on first.",
        "Ask what the customer set, not only what the service allows.",
        "Old templates and libraries can keep the old value."
      ],
      next: [
        { q: "What was announced lately that matters for web apps?",
          a: "The new Amplify, at the end of November: hosting, a Postgres database and sign-in in one service. Existing Amplify apps go on as before. [[nw_amp]]" },
        { q: "A customer still validates certificates by email. What do you tell them?",
          a: "Switch to DNS soon. AWS plans to stop issuing ACM certificates that way on March 31, 2027, and to stop renewing them on September 30, 2027. [[nw_acm]]" },
        { q: "The interviewer says 15 minutes, and you know it's 30. What do you do?",
          a: "I'd stay friendly and give the date: \"It was 15 until November 2026. The documentation says 30 now.\" Then I'd go on with the question." },
        { q: "A customer says: \"Route 53 cannot check a private address, so we cannot have failover inside our VPC.\" You remember it the same way. What do you do?", a: "I don't answer from memory, even if I agree. I open the current AWS page and look at its date or its document history. Here we would both be wrong: since November 2026 there is a private kind of health check that runs from inside the VPC. I tell the customer that it was true and has changed, send the link, and say what they need: a source for the checks in their VPC, and security groups that let it reach the server. The older way is a health check that follows a CloudWatch alarm. [[nw_r53]]" },
        { q: "Why must the renewal of a public ACM certificate now work without a person?", a: "Public certificates are valid for 198 days now, not 395, so renewals come about twice as often. One manual step that fails leaves an expired certificate. [[nw_acm198 acm_renew]]" }
      ] },
    { id: "trail", group: "watch", imp: "less", title: "What changed? CloudTrail, AWS Health and quotas",
      what: "CloudTrail lists who changed what in the account, and AWS Health tells you if AWS itself has a problem that affects you. Service Quotas shows the limits on your account. [[o_trail o_health o_quotas]]",
      why: "\"Nothing changed\" is often said when something did. CloudTrail, AWS Health and Service Quotas answer three questions: what changed, whether AWS had a problem, and whether a limit was reached.",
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
      basis: "know",
      short: "When a customer says nothing changed, I check anyway, without blame. CloudTrail's event history shows who changed what in the last 90 days, one Region at a time. AWS Health shows whether AWS had a problem that affects this account. Service Quotas shows limits that the app may have grown into. I'd also check the last release, and things that expire by themselves, like certificates, keys and tokens.",
      points: [
        "Ask what's different today, not what they changed.",
        "CloudTrail's event history covers 90 days, one Region at a time.",
        "AWS Health shows AWS problems that affect this account.",
        "Certificates, keys and tokens expire by themselves.",
        "Growth can reach a quota with no change at all."
      ],
      next: [
        { q: "What doesn't CloudTrail's event history show?",
          a: "Data events, such as reading a file in S3, and anything older than 90 days. For those, set up a trail. An event data store (CloudTrail Lake) is only for customers who already use it: it has taken no new ones since May 31, 2026. [[o_trail o_lake]]" },
        { q: "How do you find one change in the event history?",
          a: "Filter by one attribute, such as the resource name, the event name or the user name, and set a time range around the failure. [[o_trail]]" },
        { q: "What's the difference between AWS Health and the public status page?",
          a: "AWS Health shows events that affect your own account and resources. The public page shows the general state of each service. [[o_health health_dash]]" }
      ],
      deep: [
        "**CloudTrail records API calls as events:** who, what, when and from where. Event history keeps the management events, the changes to settings and resources, for 90 days. [[o_trail]]",
        "**You filter around the time it broke,** by resource name or event name, in the Region where it happened. [[o_trail]]",
        "**AWS Health adds AWS's side:** service problems and planned work that affect your account. [[o_health]]",
        "**Service Quotas lists the limits** on your account, so you can compare them with what the app uses now. [[o_quotas]]",
        "**Together they answer three questions:** did someone change something, did AWS have a problem, and did we reach a limit?"
      ] }
  ]);
})();
