// Rounds and customers interview guide, part 7: practice cases.
// The customers, tickets and numbers are made up. How each product behaves comes from its documentation.
// The outputs in the first four simulations were recorded on test machines that were broken on purpose. Some lines are left out or shortened.
(function () {
  var G = window.INTERVIEW.support;
  G.scenarioGroups = [
    { id: "live", title: "In the interview room: five simulations" },
    { id: "reach", title: "Can't connect" },
    { id: "denied", title: "Access refused" },
    { id: "slow", title: "Slow" },
    { id: "missing", title: "Something is missing" },
    { id: "wrong", title: "Twice, or wrong" }
  ];
  G.scenarios = [
    // ------------------------------------------------------------ simulations
    { id: "s-live-web", group: "live", imp: "more", sim: true, title: "A web page that doesn't load, and more than one fault",
      says: "Here's a server. People should see our shop at shop.example.com, and they can't. You have 40 minutes, and I'll run whatever you ask for.",
      first: "What does a visitor see, word for word? Did it ever work, and what changed? May I change things on this server?",
      steps: [
        { do: "Does the name exist?", cmd: "dig shop.example.com",
          code: ";; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 39554\n;; flags: qr rd ra; QUERY: 1, ANSWER: 0, AUTHORITY: 0, ADDITIONAL: 0",
          tells: "`NXDOMAIN` means that this name doesn't exist. No check on the server can fix that. Say which record you'd add, and ask for the address. The interviewer adds it: 203.0.113.10." },
        { do: "Can I reach the server now?", cmd: "curl -v http://shop.example.com/",
          code: "*   Trying 203.0.113.10:80...\n* connect to 203.0.113.10 port 80 failed: Connection refused\n* Closing connection\ncurl: (7) Failed to connect to shop.example.com port 80 after 0 ms: Couldn't connect to server",
          tells: "Refused, and at once. So the machine answers, and nothing listens on port 80. A firewall that drops traffic would make you wait." },
        { do: "What is listening, and what does the web server say?", cmd: "ss -ltn; systemctl status nginx",
          code: "State  Recv-Q Send-Q Local Address:Port Peer Address:Port\nLISTEN 0      4096         0.0.0.0:22        0.0.0.0:*\n\n× nginx.service - A high performance web server and a reverse proxy server\n     Active: failed (Result: exit-code) since Tue 2026-12-22 22:37:26 UTC; 11s ago\nnginx[205]: [emerg] directive \"error_log\" is not terminated by \";\" in /etc/nginx/sites-enabled/default:6",
          tells: "Only SSH is listening. The web server tried to start, failed, and says why: a missing semicolon. It names line 6, but the unfinished line is line 5. The mistake is often one line above the place that the message names." },
        { do: "Repair the line. Test the settings before you start anything.", cmd: "nginx -t && systemctl start nginx; curl -sI http://shop.example.com/",
          code: "nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful\nHTTP/1.1 502 Bad Gateway\nServer: nginx/1.24.0 (Ubuntu)",
          tells: "A new error. Say that this is progress: the web server runs now, and it can't get an answer from the app behind it." },
        { do: "What does the web server's error log say?", cmd: "tail -1 /var/log/nginx/shop.error.log",
          code: "[error] 276#276: *1 connect() failed (111: Connection refused) while connecting to upstream, upstream: \"http://127.0.0.1:8000/\"",
          tells: "The app should listen on port 8000 of the same machine, and nothing is there. So the app is next." },
        { do: "Why isn't the app running?", cmd: "systemctl status shop; journalctl -u shop -n 5",
          code: "× shop.service - Shop web app\n     Loaded: loaded (/etc/systemd/system/shop.service; disabled; preset: enabled)\n     Active: failed (Result: exit-code)\npython3[310]:     with open(LOG, \"a\") as f:\npython3[310]: OSError: [Errno 28] No space left on device",
          tells: "The app can't write its own log, so it stops. The disk is full. Did you see the second thing? `disabled` means that it won't start by itself after a reboot. Say it, and come back to it at the end." },
        { do: "Which disk is full, and of what?", cmd: "df -h /var/lib/shop; du -sh /var/lib/shop/*",
          code: "Filesystem      Size  Used Avail Use% Mounted on\ntmpfs            20M   20M     0 100% /var/lib/shop\n\n20M  /var/lib/shop/exports\n0    /var/lib/shop/app.log",
          tells: "Old export files. They belong to the customer, so don't delete them. Ask first, or move some to another disk." },
        { do: "Make room, start the app, and load the page.", cmd: "systemctl start shop; curl -s -w '%{http_code}\\n' http://shop.example.com/",
          code: "<h1>Shop</h1>\n200",
          tells: "It works. You aren't done." },
        { do: "Does it survive a reboot?", cmd: "systemctl is-enabled nginx shop",
          code: "enabled\ndisabled",
          tells: "The web server would come back, the app wouldn't. `systemctl enable shop` repairs that. And the exports will fill the disk again, so somebody has to clean them up." }
      ],
      fix: "say the four faults in one breath: no DNS record, a typo that stopped the web server, a full disk that stopped the app, and an app that wouldn't start after a reboot. Then say what prevents each one: test the settings before a restart, get an alert at 80% of the disk, clean up old exports.",
      tell: "Your shop is back. Three things kept it down: its name had no DNS record, the web server had a typo in its settings, and a disk was full of old export files. I moved five of those files to another disk and deleted nothing. How long do you need to keep them? Then I'll set up a clean-up, so the disk doesn't fill up again.",
      s: "i_hn i_sre" },

    { id: "s-live-log", group: "live", imp: "more", sim: true, title: "A log with more than a thousand errors",
      says: "Nobody can log in since this morning. Here's our log. It's full of errors, and we don't know where to start.",
      first: "Since when exactly? Did anything run or change in the night?",
      steps: [
        { do: "What does a line look like, and how many are there?", cmd: "head -3 app.log; wc -l app.log",
          code: "2026-12-22 01:50:05 INFO login ok user=3471 ms=45\n2026-12-22 01:50:31 INFO login ok user=2186 ms=54\n2026-12-22 01:51:03 INFO login ok user=6991 ms=57\n1617 app.log",
          tells: "Date, time, level, message. So the level is column 3, and the message starts at column 4." },
        { do: "How many lines of each level?", cmd: "awk '{print $3}' app.log | sort | uniq -c | sort -rn",
          code: "   1320 ERROR\n    254 INFO\n     43 WARN",
          tells: "The three numbers make 1,617, so no line is missing. 1,320 errors are too many to read. Group them." },
        { do: "How many different errors are there?", cmd: "grep ERROR app.log | cut -d' ' -f4- | sed -E 's/[0-9]+/N/g' | sort | uniq -c | sort -rn",
          code: "   1187 login failed user=N: session store refused to save\n    132 job mail-digest: skipped, no session for user=N\n      1 settings: unknown option 'sesion_store' on line N, using default 'memory:N'",
          tells: "Three. The `sed` part turns every number into N, so that equal messages count as one. The loud one is a result. The one that happened a single time is the interesting one." },
        { do: "What was the first error, and what stood around it?", cmd: "grep -B2 -A2 -m1 ERROR app.log",
          code: "2026-12-22 03:59:48 INFO login ok user=7461 ms=27\n2026-12-22 04:00:00 INFO nightly restart, reading settings\n2026-12-22 04:00:02 ERROR settings: unknown option 'sesion_store' on line 14, using default 'memory:0'\n2026-12-22 04:00:03 INFO started, version 4.2.0\n2026-12-22 04:00:42 ERROR login failed user=4311: session store refused to save",
          tells: "The last good login was at 03:59:48. At 04:00 the app restarted, met an option that it doesn't know, because an s is missing, and used a store with no room." },
        { do: "Say what would prove it, and ask who changed that file.",
          tells: "\"If I correct the spelling and restart the app, new logins should work, and the errors should stop.\" (\"A colleague edited it yesterday at five.\") That fits: the app only reads its settings when it restarts, so nothing happened until 04:00." }
      ],
      fix: "once the customer agrees, correct line 14, restart the app and log in once. Then count the errors per minute again. To keep it from coming back, test a restart right after each change of the settings, while the person who made it is still there.",
      tell: "Logins work again. One word in yesterday's change of the settings was misspelled: `sesion_store` instead of `session_store`. The app only reads its settings when it restarts, and that was at 04:00 in the night. Nothing is lost. People who tried since then just have to log in once more.",
      s: "c_beops c_amz" },

    { id: "s-live-slow", group: "live", imp: "more", sim: true, title: "Every page is slow, and the interviewer plays the system",
      says: "Our app got slow. I'm the system: ask me for anything, and I'll tell you what you'd see.",
      steps: [
        { do: "What does slow mean, in seconds? Since when? For whom?",
          tells: "(\"A page took a tenth of a second. Now it takes about five. Since this morning, for everyone.\") Now you have a number, a start, and everyone. So something shared has changed." },
        { do: "Is it always the same number?",
          tells: "(\"5.2. 5.2. 5.1. Yes, always.\") That's the best clue of the whole case. A busy system is sometimes slow and sometimes less slow. The same number each time looks like a timer that runs out." },
        { do: "Where do the five seconds go? Time one call from the app's server.", cmd: "curl -s -o /dev/null -w \"name %{time_namelookup}  connect %{time_connect}  first byte %{time_starttransfer}  total %{time_total}\\n\" http://example.com/",
          code: "name 5.129002  connect 5.155243  first byte 5.239749  total 5.239828\nname 5.123955  connect 5.162183  first byte 5.190661  total 5.190774",
          tells: "Each time counts from the start. 5.1 seconds are gone before the connection even begins, so it's the lookup of the name. The app and the database have nothing to do with it." },
        { do: "Which name servers does this machine ask?", cmd: "cat /etc/resolv.conf",
          code: "nameserver 192.0.2.53\nnameserver 8.8.8.8",
          tells: "It asks them in this order. By default it waits 5 seconds for an answer before it tries the next one. [[d_resolv]]" },
        { do: "Does the first one answer?", cmd: "dig +time=2 +tries=1 @192.0.2.53 example.com",
          code: ";; no servers could be reached",
          tells: "No. (\"Oh. The network team switched off an old machine this morning.\") Every lookup waits for a server that's gone, and then the second one answers at once." }
      ],
      fix: "put a name server that works first in the list, time the same call again, and show both numbers. Then ask where that file comes from, because other machines probably have the old address too.",
      tell: "Your app is fine. Each time it calls another service, it first asks a name server that was switched off this morning, waits five seconds, and then asks the next one. We've put a working one first, and the same call now takes 0.1 seconds. Which other servers use the old address? They'll have the same delay.",
      s: "c_gtse i_sre" },

    { id: "s-live-nolog", group: "live", imp: "more", sim: true, title: "The app writes no log",
      says: "Since two o'clock, our invoices page only spins. The app writes no log, and we can't change that today. What would you do?",
      first: "Is it only this page? What else happened around two, even if it has nothing to do with the app?",
      steps: [
        { do: "See it yourself. One page that works, one that doesn't.", cmd: "for p in / /invoices; do curl -s -o /dev/null -m 10 -w '%{http_code} after %{time_total}s\\n' http://localhost:8000$p; done",
          code: "200 after 0.000415s\n000 after 10.012227s",
          tells: "The app is up, because the first page comes at once. The second never gets an answer: `000` means that `curl` gave up before one came. So look for something that only this page does." },
        { do: "Is the app working hard, or is it waiting?", cmd: "ps -C python3 -o pid,stat,pcpu,args",
          code: "    PID STAT %CPU COMMAND\n      7 Sl    0.0 python3 /opt/billing/billing.py",
          tells: "No CPU, and the `S` means that it sleeps. It isn't calculating anything. It's waiting for something." },
        { do: "What is it waiting for? Look at its connections while the page spins.", cmd: "ss -tnp | grep python3",
          code: "SYN-SENT 0  1  203.0.113.20:49098  203.0.113.80:443   users:((\"python3\",pid=7,fd=5))\nESTAB    0  0     127.0.0.1:8000   127.0.0.1:35058  users:((\"python3\",pid=7,fd=6))",
          tells: "The second line is your own test. The first is the answer: the app is calling 203.0.113.80 on port 443. `SYN-SENT` means that it has knocked and nobody has opened. You didn't need a log for that." },
        { do: "What lives at that address?", cmd: "grep -rn 203.0.113.80 /etc/billing/",
          code: "/etc/billing/settings.ini:3:tax_rates = 203.0.113.80:443",
          tells: "The service for tax rates. Only the invoices page needs it, so it all fits." },
        { do: "Prove it without the app.", cmd: "curl -v -m 5 https://203.0.113.80/",
          code: "*   Trying 203.0.113.80:443...\n* Connection timed out after 5003 milliseconds",
          tells: "The same silence. A server that's up but has nothing on that port would refuse at once. Silence looks like a firewall. Ask: \"Could someone try it from another machine?\" (\"From the server next to it, it works.\")" },
        { do: "Ask again what changed at two.",
          tells: "(\"The network team cleaned up old firewall rules. But that has nothing to do with our app.\") Don't argue. Show them the line from `ss` and the two tests." }
      ],
      fix: "get the rule back, and load the page again. Then say what's still wrong: the app waits without a limit, and it tells nobody. Ask for two small changes, a limit of three seconds for that call, and one line in a log when it's reached.",
      tell: "Your invoices work again. That page asks another service for the tax rates, and since two o'clock a firewall rule was in the way. The network team has corrected it. The app was waiting the whole time and couldn't tell anybody. Could your developers add a limit of three seconds to that call, and one line in a log? Next time you'd know the reason within a minute.",
      s: "c_ms2" },

    { id: "s-live-role", group: "live", imp: "more", sim: true, title: "The sale, the old prices, and an upset customer",
      says: "Your sync is broken! My shop shows the old prices, the sale started an hour ago, and I'm losing money on every order!",
      steps: [
        { do: "Your first sentence. Say it back, with the damage.",
          tells: "For example: \"So the sale is running, your shop shows the old prices, and every order costs you money. Let's stop that first.\" (\"Yes! Finally someone gets it.\")" },
        { do: "Stop the damage before you look for the cause.",
          tells: "\"Can you hide the sale page for half an hour?\" (\"I can do that.\") \"Please do it now, I'll wait.\" Now both of you have time to think." },
        { do: "Find the edge of the problem.",
          tells: "\"Are all prices old, or only some?\" (\"Only the ones I changed today. Yesterday's are right.\") So the sync still worked yesterday, and something happened in between." },
        { do: "Ask what changed, in a way that can be answered.",
          tells: "\"Did anything change?\" gets a no. Ask for something concrete: \"Did anybody edit the spreadsheet itself, not only the prices?\" (\"A colleague cleaned it up a bit. One column has a nicer name now.\") There it is." },
        { do: "Give the cause without blame, and test it together.",
          tells: "\"That explains it. The sync finds the prices by the name of the column. It doesn't know the new name, so it leaves the old price. Please change it back to `price`. I'll start the sync, and we look at one product together.\" (\"It's right now.\")" },
        { do: "Now the push: \"Are you sure this won't happen again?\"",
          tells: "Promise only what you know. \"Not as long as that column keeps its name. What I don't like is that our sync said nothing when it couldn't find the column. I'm reporting that today, and I'll send you the number of the report.\"" },
        { do: "End the call with a plan.",
          tells: "\"All 300 prices are right, and we've checked three of them together. You can show the sale page again. In a few minutes you'll get a short note with what happened and what not to rename. I'll look at it again at six.\"" }
      ],
      fix: "listen to a recording of yourself. Count the questions you asked before you explained anything. Then look for a promise you couldn't keep.",
      s: "c_nx25 i_sager j_live" },

    // ------------------------------------------------------------ can't connect
    { id: "s-agent", group: "reach", imp: "more", title: "A new server doesn't show up (Datadog)",
      says: "We put the Agent on a new server two hours ago, and it isn't in Datadog. Our other servers are fine. We've reinstalled it twice.",
      first: "What does the status command print? What address do you see in the browser when you use Datadog?",
      steps: [
        { do: "Is it running?", cmd: "sudo datadog-agent status", tells: "It is. So the install worked, and a third one won't help. [[d_dd_cmd]]" },
        { do: "What does it complain about?", tells: "The API key. But it's the same key that works on the other servers." },
        { do: "Same key, other result. Compare the two settings files.", tells: "The old servers have a line `site: us5.datadoghq.com`. The new one doesn't." },
        { do: "Why does that matter?", tells: "Datadog's sites are independent of each other and share no data. [[d_dd_site]] A key from one means nothing to another." }
      ],
      fix: "add the `site` line and restart the Agent. Datadog's own checklist asks both: is the site right, and did you restart after the change? [[d_dd_agent]]",
      tell: "Your key is fine, and so is the install. Datadog runs several separate sites, and yours is US5. The new server didn't have that setting. Please add the line `site: us5.datadoghq.com` and restart the Agent. I'd add it to your setup script too." },

    { id: "s-laptop", group: "reach", imp: "more", title: "\"It works from my laptop\" (MongoDB Atlas)",
      says: "Our app can't connect since this morning. It says that it timed out while choosing a server. From my laptop it works, so the database is fine.",
      first: "Where does the app run, and did it move? What's its outgoing address?",
      steps: [
        { do: "Use what they gave you.", tells: "The laptop connects. So the database is up, and the user and the password work. The difference is where the app sits." },
        { do: "Test the port from the app's server.", cmd: "nc -vz cluster0-shard-00-00.example.mongodb.net 27017", tells: "It times out. It isn't a password problem, because a wrong password gets an answer. Atlas uses port 27017. [[d_mdb_conn]]" },
        { do: "Look at the IP access list.", tells: "Atlas accepts connections only from the addresses on it. [[d_mdb_conn]] The laptop's is there. The app's isn't." },
        { do: "Why did it work yesterday?", tells: "An entry can be temporary. The project's activity feed shows one that ran out at 07:12. [[d_mdb_ip]]" }
      ],
      fix: "add the app's address again, without an end date and with a comment that says what it is. Don't allow every address \"just to test\". It works, and nobody ever takes it out.",
      tell: "Your database is up. Atlas only accepts connections from addresses on a list, and your app's address dropped off it at 07:12 today, because it was added as a temporary entry last week. Please add it again under Network Access, this time without an end date." },

    { id: "s-522", group: "reach", imp: "more", title: "Error 522, and \"the server is fine\" (Cloudflare)",
      says: "Our site shows error 522 since last night. The server is fine. I can open it with its IP address. It must be you.",
      first: "Did anything change on the server or its firewall last night? Could you send me one Ray ID, with the time?",
      steps: [
        { do: "What does 522 mean?", tells: "Cloudflare tried to reach the customer's server and got no answer in time. [[d_cf_522]] So visitors reach Cloudflare, and the gap is behind it." },
        { do: "What does their own test prove?", tells: "That the server answers them. It says nothing about whether it answers Cloudflare." },
        { do: "Ask for the firewall's log.", tells: "Hundreds of refused connections since 23:40, all from Cloudflare's addresses." },
        { do: "What changed at that time?", tells: "At 23:30 they installed a tool that blocks any address with too many requests. Behind Cloudflare, thousands of visitors arrive from a few addresses." }
      ],
      fix: "allow Cloudflare's published addresses in the firewall. That's one of the usual causes on its own page about this error. [[d_cf_522]] Don't mix it up with 524: there the connection worked, and the answer took too long. [[d_cf_524]]",
      tell: "You're right that your server is up. It answers you, but since 23:40 it hasn't answered us. The tool that you installed last night blocks addresses with many requests, and all your visitors reach the server through a few of ours. Please allow the ranges on this page. After that I'll help you set the limit so that it counts real visitors." },

    { id: "s-chain", group: "reach", imp: "more", title: "Fine in the browser, refused by the script",
      says: "Our partner's script can't call our address any more. It says \"unable to get local issuer certificate\". But the page opens in every browser here, so your certificate must be fine for us.",
      first: "Since when? Was the certificate renewed? Could you send me the exact command that the script runs?",
      steps: [
        { do: "Repeat it on a machine that isn't yours or theirs.", cmd: "curl -sS https://api.example.com/", tells: "The same message, with exit code 60. So it isn't the partner's network or computer." },
        { do: "What does the server send?", cmd: "openssl s_client -connect api.example.com:443 -servername api.example.com", tells: "Only one certificate: its own. The one that connects it to a trusted authority, the intermediate, is missing." },
        { do: "Why do the browsers accept it?", tells: "Browsers usually keep intermediate certificates that they've seen on other sites, so they often don't notice. [[d_ngx_ssl]] A script on a fresh machine has nothing to fall back on." },
        { do: "What changed?", tells: "The certificate was renewed on Monday, and only the first of the two files was copied to the server." }
      ],
      fix: "put the server's certificate and the intermediate into one file, in this order, and reload the web server. [[d_ngx_ssl]] Then run the same command again. Never tell the partner to switch the check off with `-k`.",
      tell: "The browsers hide this one. Your server sends its own certificate, but not the second one that proves who signed it. Browsers often have that one already, and your partner's script doesn't. Please add the second file as described below and reload the web server. Your partner doesn't have to change anything." },

    // ------------------------------------------------------------ access refused
    { id: "s-audience", group: "denied", imp: "less", title: "One app refuses the login (Okta)",
      says: "Nobody can open our expense app since Monday. It says \"invalid audience\". All our other apps work. We've reset ten passwords.",
      first: "What changed in the expense app over the weekend? Did they send you an email about it?",
      steps: [
        { do: "All the other apps work. What does that rule out?", tells: "Okta is up, and people can sign in. It's the link between Okta and this one app." },
        { do: "Look at Okta's side.", tells: "The System Log has an event for each sign-in to an app. [[d_ok_log]] For this app it says success. So Okta sent its answer, and the app said no." },
        { do: "Compare two values.", tells: "Okta sends the audience `https://expense.example.com`. The app's settings page expects `https://eu.expense.example.com`." },
        { do: "Why since Monday?", tells: "The app's vendor moved them to its servers in Europe on Sunday." }
      ],
      fix: "change two fields in Okta, the audience and the single sign-on address. [[d_ok_ref]] Try it with one person, then tell everyone. And please, no more password resets: with this kind of sign-in, the app never sees a password.",
      tell: "Your people's passwords are fine. On Sunday the expense app moved to new servers, and its address changed. Okta still sends logins to the old name. Two fields need the new one, and the values are below. Try it with one person first, and I'll stay on the line." },

    { id: "s-token", group: "denied", imp: "more", title: "It works for an hour, then 401",
      says: "Your API throws us out every hour. We restart our integration, it runs fine, and an hour later everything is 401 again. We've put the restart into a timer now.",
      first: "What did you get from us when you signed in, only the names of the fields and no values? What does your code do on a 401?",
      steps: [
        { do: "What does \"every hour\" tell you?", tells: "The key is right, or it would never work. Something has a lifetime of one hour, and the restart gets a new one." },
        { do: "Look at the answer to the sign-in.", tells: "It has `expires_in: 3600`. The unit is seconds, so the access token is good for one hour. [[d_oauth]]" },
        { do: "What does their code do with it?", tells: "It signs in once, when it starts, and never again. The answer also has a refresh token, and the code ignores it." },
        { do: "Is there a second problem hiding here?", tells: "When a call fails with 401, the code drops the record and goes on. So every hour a few orders were lost. Ask them to look for the gaps." }
      ],
      fix: "get a new access token a few minutes before the old one ends, with the refresh token if there is one. [[d_oauth]] If a 401 comes anyway, renew once and try again once. A loop that tries forever is a new problem.",
      tell: "Nothing is broken, but one step is missing in your integration. The token that you get at sign-in is good for one hour, and your code never asks for a new one. Here's an example that renews it after 55 minutes. One more thing to check: orders that failed in those minutes weren't sent again. I can give you the list of refused calls, so you can find them." },

    { id: "s-role", group: "denied", imp: "more", title: "\"But it has the Contributor role\" (Azure Storage)",
      says: "Our job gets a 403 when it writes to blob storage. It has the Contributor role on the whole subscription. That should be enough for everything.",
      first: "What's the error code inside the answer, not only \"403\"?",
      steps: [
        { do: "Read the code. A 403 has several meanings here.", tells: "`AuthorizationFailure` points to a network rule. `AuthenticationFailed` points to a bad or expired token. Theirs is `AuthorizationPermissionMismatch`: a missing data role. [[d_az_403]]" },
        { do: "What does that rule out?", tells: "The network let it in, and Azure knows who it is. So leave the firewall alone." },
        { do: "What does the role really allow?", tells: "Contributor manages the storage account. To write the data in it, the job needs Storage Blob Data Contributor. [[d_az_403]]" }
      ],
      fix: "give the job that role on the one container that it needs. It can take up to 10 minutes to work. [[d_az_rbac]] Don't make it Owner of everything.",
      tell: "The name is confusing. \"Contributor\" lets your job manage the storage account, but not read or write the files in it. For that it needs \"Storage Blob Data Contributor\". I'd give it on the `exports` container only, so that the job can't touch anything else. Please wait 10 minutes before you try again." },

    { id: "s-hour", group: "denied", imp: "more", title: "\"I gave them access an hour ago\" (Google Cloud)",
      says: "I gave our new analyst access to BigQuery an hour ago. They still get a 403. Your permissions are broken.",
      first: "How did you give it: to the person, or through a group? Could they send the whole error?",
      steps: [
        { do: "Read the error.", tells: "It names the project and the missing permission. The project is the right one. That rules out the most common mix-up." },
        { do: "Is it the right account?", tells: "Yes, the work account. People often use a private one without noticing." },
        { do: "How was the access given?", tells: "The person was added to the group `analysts`, and the group has the role." },
        { do: "How long does that take?", tells: "A direct change usually takes 2 minutes, sometimes 7 or more. A change of a group usually takes several minutes, and it can take hours. [[d_g_iam]]" }
      ],
      fix: "if they can wait, wait. If not, give the role to the person directly and write down when to remove it. Don't add one role after another until something works.",
      tell: "You did it right, and it's still on its way. A change to a group usually takes a few minutes, and sometimes hours. If your analyst needs it now, this command gives them the role directly. Please remove it tomorrow, so that the group stays the only place where you manage access." },

    // ------------------------------------------------------------ slow
    { id: "s-morning", group: "slow", imp: "less", title: "Slow every morning at nine (Snowflake)",
      says: "Dashboards take two minutes at 9:00 and five seconds at 15:00. It's the same query. Your platform can't handle the morning.",
      first: "One query ID from 9:00 and one from 15:00, please. Who else uses the same warehouse?",
      steps: [
        { do: "Compare the two runs.", tells: "At 9:00 the query waited for 112 seconds and worked for 6. It isn't slow. It stands in a queue." },
        { do: "Look at the load of the warehouse.", tells: "There's a tall queued part from 9:00 to 9:20. Queued means waiting because the warehouse is overloaded. [[d_sf_load]]" },
        { do: "Rule out the other suspect.", tells: "`bytes_spilled_to_remote_storage` is 0, so it isn't short of memory. [[d_sf_spill]]" },
        { do: "What changed?", tells: "A data load on the same warehouse was moved from 6:00 to 8:55 last week." }
      ],
      fix: "give the load its own warehouse. That's one of Snowflake's suggestions for a queue. [[d_sf_queue]] A larger one is the answer to spilling, not to waiting.",
      tell: "Your query is as fast at 9:00 as at 15:00. In the morning it waits about 110 seconds for a free place first. A data load now starts at 8:55 on the same warehouse. It used to run at 6:00. If it gets its own warehouse, the wait should go away. Could we test that tomorrow morning?" },

    { id: "s-skew", group: "slow", imp: "less", title: "The nightly job dies (Databricks)",
      says: "Our nightly job has failed three times with ExecutorLostFailure. Nothing changed. We need it by 6:00.",
      first: "Which stage fails? How many rows went in last night, and how many last week?",
      steps: [
        { do: "Rule out the simple cause.", tells: "The compute's event log shows if a machine was taken away. The docs say to look there before you think about memory. [[d_dbx_mem]] Nothing there." },
        { do: "Open the stage that fails.", tells: "199 tasks end after about 40 seconds. One runs for 25 minutes, then dies. That's **skew**: one task gets far more data than the others. [[d_dbx_skew]]" },
        { do: "What's in that one task?", tells: "One customer ID has 60% of all rows. A large customer joined on Monday. So something did change: the data." },
        { do: "Test the idea about memory.", tells: "The docs suggest to run it with twice the memory per core. [[d_dbx_mem]] It passes, slowly." }
      ],
      fix: "tonight, use the larger machine. This week, deal with the skew: find out why Spark didn't split it by itself, or process that customer separately.",
      tell: "The job will run tonight on a larger machine. I've tested it, and it finished at 03:50. The reason it broke: since Monday, one customer makes up 60% of your rows, and Spark puts them all in one task. The larger machine is a bandage. I'd like to show you how to split that customer's data, so you don't pay for it every night." },

    { id: "s-index", group: "slow", imp: "less", title: "Search got slow over a year (MongoDB)",
      says: "Order search takes nine seconds. It was instant when we launched. We've already bought a bigger server.",
      first: "The exact query, please. How many orders were there at launch, and how many now?",
      steps: [
        { do: "Ask the database how it runs the query.", cmd: "db.orders.find({...}).sort({...}).explain(\"executionStats\")", tells: "It looked at 4,000,000 documents to return 20. The stage is `COLLSCAN`: it read the whole collection. [[d_mdb_exp]]" },
        { do: "Why was it fast before?", tells: "At launch there were 3,000 orders. Reading them all took no time." },
        { do: "Choose the index.", tells: "The query wants one status, sorts by date, and filters a range of totals. MongoDB's guideline for the order is equality, then sort, then range. [[d_mdb_esr]]" },
        { do: "Prove it on a copy.", tells: "Now it says `IXSCAN`, and it looks at 20 documents." }
      ],
      fix: "create the index in a quiet hour and watch it. Not one index for each field: every index makes writes slower.",
      tell: "The database reads all 4 million orders every time, to find 20. With the right index it reads about 20. On a copy of your data, the search went from nine seconds to 15 milliseconds. I'd create it this evening, because building it adds some load. You probably don't need the bigger server for this." },

    { id: "s-lag", group: "slow", imp: "skip", title: "The group that never settles (Kafka)",
      says: "Our consumers fall further behind all day, and the group keeps rebalancing. We added four more consumers, and it got worse.",
      first: "Is more data coming in, or is the same amount handled more slowly? What does one consumer do with each message?",
      steps: [
        { do: "Is it more data?", tells: "No, the producers write as much as last week. So the consumers got slower. [[d_cc_lag]]" },
        { do: "Why does the group rebalance?", tells: "A consumer that waits longer than `max.poll.interval.ms` between two polls counts as failed, and its work is shared out again. The default is 5 minutes. [[d_cc_cons]]" },
        { do: "How long does one batch take?", tells: "Up to 500 messages by default. [[d_cc_cons]] Each one calls a web service that used to take 0.1 seconds and now takes 0.7. That makes 350 seconds, and the limit is 300." },
        { do: "Put it together.", tells: "The consumer is thrown out before it saves its progress. The next one gets the same messages and is too slow as well." }
      ],
      fix: "make the batches smaller, for example `max.poll.records` = 100. Then one takes 70 seconds, and the circle stops. It doesn't make the work faster, so the slow service needs a fix too. More consumers don't help: each one that joins starts another rebalance.",
      tell: "The consumers aren't broken. Each batch now takes about 350 seconds, and Kafka gives up on a consumer after 300. So the same work starts again and again. Please set `max.poll.records` to 100. The delay won't shrink until the address service is fast again. Who runs that service?" },

    // ------------------------------------------------------------ something is missing
    { id: "s-hundred", group: "missing", imp: "more", title: "The export always stops at 100",
      says: "Your export is broken. It gives us exactly 100 rows for every project. One of our projects has 1,600.",
      first: "Which address does your script call, and with which options? How do you know that there are 1,600?",
      steps: [
        { do: "What does a round number tell you?", tells: "Lost data is never that tidy. Exactly 100 every time looks like a page size." },
        { do: "Repeat their call, and look at the headers too.", cmd: "curl -sI \"https://api.example.com/projects/7/items?per_page=2000\"", tells: "Status 200, and a `link` header with an address marked `rel=\"next\"`. The server says: there's more, and here's where." },
        { do: "But they asked for 2,000 at once.", tells: "Many services have a maximum and don't complain if you ask for more. GitHub's documentation says so openly: ask for more than the maximum of 100, and you get 100, without an error. [[d_gh_page]]" },
        { do: "What does their script do with the header?", tells: "Nothing. It reads the first page and stops." }
      ],
      fix: "follow the `next` address until there isn't one. Don't calculate the pages yourself. And compare the count at the end with the number on the screen, so that a gap shows up the first time.",
      tell: "All 1,600 rows are there. Our API hands them out in pages of 100 at most, and your script reads the first page. Each answer tells you where the next page is, in a header called `link`. Here's a short example that follows it to the end. I agree that we could make this clearer when someone asks for 2,000, and I've passed that on." },

    { id: "s-spam", group: "missing", imp: "less", title: "Since Monday, every email lands in spam",
      says: "The invoices that your product sends in our name go to spam since Monday. Customers think that we don't send any. Please fix your mail server.",
      first: "Is it all of your customers, or those with one email provider? What did you change about your domain or website lately?",
      steps: [
        { do: "Who else has it?", tells: "Nobody. Other companies' invoices arrive. So the mail server works, and it has something to do with this domain." },
        { do: "Look at the header of one email that landed in spam.", tells: "The receiver writes down its own checks there. SPF: fail. DKIM: no key found. These two checks ask the domain's DNS whether the sender is allowed to write in its name. [[d_gmail]]" },
        { do: "Ask the DNS yourself.", cmd: "dig +short TXT example.com", tells: "No SPF record any more. On Friday it was there." },
        { do: "What happened between Friday and Monday?", tells: "They moved their website to a new provider, and the domain moved with it. The web records were copied. The two mail records weren't." }
      ],
      fix: "add both records at the new provider, and send a test email to yourself. Google asks every sender for SPF or DKIM, and large senders for both and for DMARC. [[d_gmail]] Then ask what else got lost in the move.",
      tell: "The invoices do go out, and the receivers don't trust them. When your domain moved to the new provider, two records that say \"this product may write in our name\" weren't copied. Here are both of them. After you've added them, please tell me, and we'll send a test together. It may take a few hours until every provider sees the change." },

    { id: "s-load", group: "missing", imp: "less", title: "The load runs and loads nothing (Snowflake)",
      says: "Our load was switched off in October. We turned it on again today. It runs without an error, and none of the October files are loaded.",
      first: "When were the files put there? Has this table been loaded before? Are there any October rows in it already?",
      steps: [
        { do: "Are the files there, and are they good?", cmd: "LIST @stage", tells: "They're there. One of them loads into an empty test table without a problem. So it's about this table and its history." },
        { do: "What does Snowflake remember?", tells: "For 64 days it keeps a record of the files it has loaded, so that it doesn't load them twice. [[d_sf_cons]] These files are older than that." },
        { do: "What does it do when it can't know?", tells: "By default it skips such files. [[d_sf_copy]]" }
      ],
      fix: "check that the table has no October rows, then run the load once with `LOAD_UNCERTAIN_FILES = TRUE`. [[d_sf_copy]] Not with `FORCE = TRUE`: that loads every file again and can create duplicates.",
      tell: "Nothing's wrong with your files. Snowflake remembers for 64 days which files it has loaded. Yours are older, so it can't be sure, and it skips them so that nothing is loaded twice. I checked: there are no October rows yet, so it's safe to run it once with this option. Please take it out again afterwards." },

    { id: "s-flood", group: "missing", imp: "less", title: "No new data since 02:00 (Elasticsearch)",
      says: "We haven't received logs since 02:00. Search still works. We see error 429 and cluster_block_exception.",
      first: "The full error text, please. How full is the disk of each node?",
      steps: [
        { do: "Search works and writing fails. What does that say?", tells: "The cluster is alive, and something blocks the writing." },
        { do: "Read the whole error.", tells: "It names the \"flood-stage watermark\". At 95% of a disk, Elasticsearch makes every index on that node read-only, to protect it. [[d_es_wat]]" },
        { do: "Check the disks. Why tonight?", tells: "One node is at 96%. Somebody turned on debug logging yesterday, and it writes ten times as many lines." },
        { do: "Make room.", tells: "The customer agrees to delete everything older than 60 days. The block goes away by itself once the disk is below the high mark, 90% by default. [[d_es_wat]]" }
      ],
      fix: "delete old data after a yes from the customer, turn off debug logging, and set an alert at 80%. Don't lift the block by hand without making room. It's back in minutes.",
      tell: "You're receiving logs again since 09:20. A disk filled up in the night, and Elasticsearch stopped writing to protect your data. It filled up because debug logging was switched on yesterday. Please check one thing on your side: did your log shipper keep the lines from 02:00 to 09:20? If it did, they'll come in over the next hour." },

    { id: "s-pending", group: "missing", imp: "less", title: "The job that never starts (GitLab)",
      says: "Our pipeline hangs since we added a deploy job. The tests run. The deploy job says \"pending\" for an hour. Is there an outage?",
      first: "Could you send me the deploy job's lines? Which tags does your runner have?",
      steps: [
        { do: "The other jobs run. What does that rule out?", tells: "An outage. There's at least one runner that works." },
        { do: "Compare the tags.", tells: "The job wants `docker` and `prod`. The runner only has `docker`. It must have every tag on the job. [[d_gl_yaml]]" },
        { do: "Check one more thing.", tells: "A protected runner only takes jobs from protected branches or tags. [[d_gl_run]] This one isn't protected, so that isn't it." }
      ],
      fix: "ask what `prod` was meant to do before you change anything. A separate machine for deploys needs its own runner with both tags. If nobody needs that, take the tag out of the job.",
      tell: "There's no outage. Your deploy job asks for a runner with two tags, and yours has only one of them, so it waits for a runner that doesn't exist. What did you want `prod` to do? If deploys should run on their own machine, I'll send you the steps for a second runner. If not, delete that tag from the job, and it'll start." },

    { id: "s-texts", group: "missing", imp: "less", title: "A third of the texts never arrive (Twilio)",
      says: "About a third of our texts to customers in the US don't arrive since last week. The API says that it accepted them.",
      first: "Three message IDs that didn't arrive and one that did, please. Which numbers do you send from?",
      steps: [
        { do: "\"Accepted\" isn't \"delivered\".", tells: "Each message has a final status, and an undelivered one has an error code. [[d_tw_stat]]" },
        { do: "Count the failed ones by code.", tells: "Nearly all have 30034: the sending number isn't registered for a campaign, so US texts from it are blocked. [[d_tw_34]]" },
        { do: "Why a third?", tells: "They send from three numbers in turn, and they bought the third one last week." },
        { do: "What about the rest?", tells: "Two have 21610: the person answered STOP. [[d_tw_610]] Those must never be sent again." }
      ],
      fix: "take the new number out of the rotation now, register it, and put it back when it's approved. Don't send everything again: two people said STOP.",
      tell: "You send from three numbers, and the one ending in 0142 is new. US carriers want each number to be registered for a campaign, and this one isn't yet, so all of its texts are blocked. Please take it out of your sender list, and everything goes through the other two. I can't promise how long the approval takes." },

    // ------------------------------------------------------------ twice, or wrong
    { id: "s-redirect", group: "wrong", imp: "more", title: "Too many redirects (Cloudflare)",
      says: "We moved our shop to you an hour ago. Now every browser says \"too many redirects\". We've cleared all the caches.",
      first: "What's the address? Which encryption mode did you choose?",
      steps: [
        { do: "See the loop.", cmd: "curl -sIL --max-redirs 3 https://shop.example.com/ | grep -iE '^(HTTP|location)'", tells: "The same `301` and the same `Location`, again and again. It isn't a cache." },
        { do: "Who sends the 301?", tells: "Ask the customer's server directly. It sends every plain HTTP request to HTTPS. That's a good rule." },
        { do: "How does Cloudflare talk to that server?", tells: "The mode is Flexible, so it always uses plain HTTP, even when the visitor uses HTTPS. [[d_cf_loop]]" },
        { do: "Put it together.", tells: "The visitor asks with HTTPS. Cloudflare asks the server with HTTP. The server says \"use HTTPS\". The visitor already does. And again." }
      ],
      fix: "make sure that the server has a valid certificate, then switch to Full (strict). Don't take the redirect out of the server. The loop would stop, and orders would travel unencrypted between Cloudflare and the shop.",
      tell: "Your caches are fine. The two sides disagree: your server insists on HTTPS, and Cloudflare is set to talk to it over HTTP. So each one sends your visitors back to the other. Your server has a valid certificate, so please change the mode to \"Full (strict)\"." },

    { id: "s-twice", group: "wrong", imp: "more", title: "Charged twice (Stripe)",
      says: "You charged my customer twice for one order! Fix your API!",
      first: "The two payment IDs and the order number, please.",
      steps: [
        { do: "Look at the two charges.", tells: "The same amount, 31 seconds apart. The log shows two requests, and both came from the shop." },
        { do: "Why did the shop ask twice?", tells: "The first answer took 34 seconds. The shop's code stops waiting after 30 and tries again." },
        { do: "Isn't there a protection against this?", tells: "Yes, an **idempotency key**. Send the same key again, and Stripe gives back the first result instead of charging again. [[d_st_idem]]" },
        { do: "Did they use one?", tells: "They did, but their code makes a new key for each try. So each try looked like a new order." }
      ],
      fix: "refund one charge first. Then make the key once per order, save it with the order, and use it for every retry. Search for other orders with two charges within a minute.",
      tell: "Your customer was charged twice, at 14:02:10 and 14:02:41. You can refund the second one here, and they'll want to hear that today. Here's how it happened: our first answer took 34 seconds, which is slow, and I'm looking into that. Your code stopped waiting at 30 and tried again with a new key, so it counted as a new payment. If the key stays the same for one order, that can't happen." },

    { id: "s-webhook", group: "wrong", imp: "less", title: "Every webhook fails the check (Stripe)",
      says: "Since we moved to a new web framework yesterday, every webhook fails with \"no signatures found matching the expected signature\". The secret is right. We've checked it five times.",
      first: "Is it the secret of this address, or the one from the command-line tool? What does your code pass to the check, the raw body or a parsed one?",
      steps: [
        { do: "The events arrive. What does that rule out?", tells: "The network and the address. Only the check fails." },
        { do: "What goes into the check?", tells: "Three things: the raw body, the signature header and the secret. [[d_st_sig]] One of them is wrong." },
        { do: "Compare two numbers.", tells: "The `Content-Length` header says 1,204 bytes. What their code checks has 1,187." },
        { do: "Where did 17 bytes go?", tells: "The new framework reads the JSON and writes it again before their code sees it. The same meaning, but other bytes. It must be exactly what Stripe sent. [[d_st_sig]]" }
      ],
      fix: "use the raw body on this one route: check first, parse after. Don't switch the check off \"for now\". Then anyone who knows the address can send a fake payment. Events that failed aren't lost: in live mode, Stripe tries again for up to three days. [[d_st_web]]",
      tell: "You were right about the secret. The body is what changed: Stripe signed 1,204 bytes, and your code checks 1,187. Your new framework reads the JSON first and leaves out the spaces. Please use the raw body on this route. Here's the page with an example. And you haven't lost any events, because Stripe sends them again." },

    { id: "s-quota", group: "wrong", imp: "less", title: "429 at 40% of the limit (Azure OpenAI)",
      says: "We get 429 errors from the model, but the dashboard says that we use 40% of our quota. Please raise our quota.",
      first: "The headers of one 429 answer, please. When in the minute do the calls go out?",
      steps: [
        { do: "Look at the headers.", tells: "They say what's left, and how long to wait. [[d_az_aoai]]" },
        { do: "Look at the timing.", tells: "The quota is 600 requests a minute, and they send 240. But a timer starts them all at once, so they go out in the first 5 seconds." },
        { do: "How is the limit checked?", tells: "Over 1 or 10 seconds, not over the whole minute. [[d_az_aoai]] 600 a minute means 10 in any one second. They send 48." },
        { do: "What makes it worse?", tells: "Their code tries again at once, and failed calls count too. [[d_az_aoai]]" }
      ],
      fix: "send the calls through a queue, 8 a second. On a 429, wait as long as the header says, plus a small random time. A dashboard shows an average, and an average hides bursts.",
      tell: "More quota would only hide this. Over the minute you use 40%, but all 240 calls go out in the first 5 seconds, and the service checks every second or every 10. Your quota allows about 10 calls a second, and you're sending 48. If you send 8 a second, they all fit into 30 seconds without an error." },

    { id: "s-keepalive", group: "wrong", imp: "less", title: "One request in 200 fails (Google Cloud)",
      says: "About 1 in 200 requests gets a 502 from the load balancer. Our app's logs show no errors at all. We've been looking for two weeks.",
      first: "The load balancer's log line for one 502, please. What's the keepalive timeout on your web server?",
      steps: [
        { do: "The app saw nothing. What does that say?", tells: "The request never reached it. The fault is between the load balancer and the app." },
        { do: "Read the load balancer's reason.", tells: "The log has a field `statusDetails`. It says `backend_connection_closed_before_data_sent_to_client`. [[d_g_lb]] The other side closed the connection." },
        { do: "Compare two timers.", tells: "The load balancer keeps unused connections open for 600 seconds. [[d_g_lb]] Their web server closes them after 65. Now and then, a request goes out in the very moment of the closing." }
      ],
      fix: "set the server's timeout above 600. Google recommends 620 seconds. [[d_g_lb]] Don't hide it with retries: an order that's sent twice may be made twice.",
      tell: "Your app isn't failing. Those requests never reach it. The load balancer keeps connections open for 600 seconds, and your web server closes them after 65. Once in a while both happen at the same moment, and that request is lost. Please set the server's timeout to 620 seconds. At 1 in 200, a few good minutes don't prove much, so let's look at 600 requests in a row." },

    { id: "s-reminder", group: "wrong", imp: "less", title: "On some nights, the reminder goes out twice (Kubernetes)",
      says: "On some nights, many of our customers get the same reminder twice. On other nights it's fine. We haven't changed anything.",
      first: "How often is the job started, and how long does it take? Two dates when it happened, and two when it didn't, please.",
      steps: [
        { do: "Compare a good night with a bad one.", tells: "Good nights: about 40 minutes for the job. Bad nights: 70. It starts every hour." },
        { do: "What happens after 60 minutes?", tells: "The next run starts while the first one is still busy. That's the default for a CronJob: runs may overlap. [[d_cron]]" },
        { do: "Why does that send emails twice?", tells: "Each run makes its list at the start: everyone who hasn't got a reminder yet. The second run makes its list before the first one has finished sending." },
        { do: "Why do the bad nights take longer?", tells: "They're the nights before the end of the month, with more customers on the list. So it'll get worse as they grow." }
      ],
      fix: "set `concurrencyPolicy: Forbid`, so that a run is skipped while the last one is still busy. That isn't enough on its own: Kubernetes says that now and then two jobs may be created for one time, so the job itself must survive it. [[d_cron]] Note each email before you send it, with a rule that allows it only once.",
      tell: "On busy nights the reminder job takes 70 minutes, and a new one starts every 60. So for ten minutes two of them work on the same list. As a first step, please set the job so that a second run can't start while one is busy. Then I'd like to show your developer a small change, so that a customer can't get the same reminder twice, whatever happens." },

    { id: "s-daily", group: "wrong", imp: "less", title: "\"Your daily numbers are wrong\"",
      says: "Your dashboard says that we sold 412 orders on Tuesday. Our own system says 388. It's different every day. We can't trust your numbers.",
      first: "What does \"Tuesday\" mean in your system: from when to when, and in which time zone? Could we look at the whole week together?",
      steps: [
        { do: "Compare a longer time first.", tells: "Over the month, both sides say nearly the same: 11,840 and 11,846. So no orders are lost. They only sit on different days." },
        { do: "Compare one day, hour by hour.", tells: "The same curve, moved by five hours. That's a time zone and not a mistake in counting." },
        { do: "Check how each side cuts the day.", tells: "The dashboard cuts at midnight UTC. Their system cuts at midnight in New York. Orders from Tuesday evening count as Wednesday on one side only. PostgreSQL, for example, stores a time that has a zone in UTC and changes it only for display. [[d_pgdt]]" },
        { do: "And the last 6 orders?", tells: "They fall on the first and last evening of the month. Name them. A small rest that you can't explain makes people doubt the whole answer." }
      ],
      fix: "agree on one time zone for reports, set the dashboard to it, and check two days together. Write the time zone next to the number, on both sides.",
      tell: "Both numbers are right, but they count different hours. Our dashboard's Tuesday starts and ends at midnight UTC, and yours at midnight in New York, five hours later. Over the month we agree to within 6 orders, and I can show you which ones. You can set the dashboard to your time zone here. Shall we check last Tuesday together after that?" }
  ];
})();
