#!/usr/bin/env python3
"""A small web server that misbehaves on purpose, for practice with curl and the browser's developer tools.

    python3 web_lab.py              the site on http://localhost:8700 and the API on http://localhost:8701
    python3 web_lab.py hook good    sends a signed webhook to /hook (also: rewritten, old, twice)

It uses only Python's standard library, listens only on this computer, and keeps nothing. Stop it with Ctrl+C.
README.md has the tasks. Try them before you read this file: it holds the answers.
"""
import hashlib, hmac, http.server, itertools, json, sys, threading, time, urllib.error, urllib.parse, urllib.request

SITE, API = 8700, 8701                           # change them here if another program uses them
SECRET = b"practice-secret"                      # made up, only for this lab
ORDERS = [{"id": n, "total": 10 + n % 7} for n in range(1, 231)]
turn, seen, calls, lock = itertools.count(1), set(), [], threading.Lock()

PAGE = """<!doctype html><title>Web lab</title><h1>Web lab</h1><p>Open the developer tools (Console and Network), then click.</p>
<button onclick="go('/open')">1. API with the right header</button> <button onclick="go('/closed')">2. API without the header</button>
<button onclick="go('/preflight', {headers: {'X-Trace': '1'}})">3. One more request header</button> <button onclick="go('/crash')">4. An error without the header</button>
<pre id=o></pre><script>
async function go(p, options) { const o = document.getElementById('o');
  try { const r = await fetch('http://localhost:API' + p, options); o.textContent = p + ' -> ' + r.status + ' ' + await r.text(); }
  catch (e) { o.textContent = p + ' -> ' + e; } }
</script>"""


class Lab(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def reply(self, status, body="", **headers):
        data = (body if isinstance(body, str) else json.dumps(body)).encode()
        self.send_response(status)
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        if not any(h.lower() == "content_type" for h in headers):
            self.send_header("Content-Type", "text/plain; charset=utf-8" if isinstance(body, str) else "application/json")
        self.send_header("Content-Length", "0" if status == 304 else str(len(data)))
        self.end_headers()
        if self.command != "HEAD" and status != 304:
            self.wfile.write(data)

    def do_GET(self):
        url = urllib.parse.urlsplit(self.path)
        query = dict(urllib.parse.parse_qsl(url.query))
        length = int(self.headers.get("Content-Length") or 0)
        self.body = self.rfile.read(length)          # read it always, so that the connection can be used again
        page = {"/": self.home, "/orders": self.orders, "/flaky": self.flaky, "/limited": self.limited, "/slow": self.slow,
                "/login": self.login, "/me": self.me, "/admin": self.admin, "/price": self.price, "/old": self.old, "/new": self.new, "/hook": self.hook,
                "/open": self.cors, "/closed": self.cors, "/preflight": self.cors, "/crash": self.cors}.get(url.path)
        page(query, url.path) if page else self.reply(404, {"error": "no such page"})

    do_POST = do_HEAD = do_OPTIONS = do_PUT = do_DELETE = do_GET

    def home(self, query, path):
        self.reply(200, PAGE.replace("localhost:API", f"localhost:{API}"), Content_Type="text/html; charset=utf-8")

    def orders(self, query, path):
        """230 orders. A page never holds more than 100, whatever the client asks for, and nothing says so."""
        limit = min(int(query.get("limit", 20)), 100)
        after = int(query.get("after", 0))
        page = [o for o in ORDERS if o["id"] > after][:limit]
        more = bool(page) and page[-1]["id"] < ORDERS[-1]["id"]
        self.reply(200, {"items": page, "next": f"http://localhost:{SITE}/orders?limit={limit}&after={page[-1]['id']}" if more else None})

    def flaky(self, query, path):
        """Four servers take turns behind one address. The third one is broken."""
        server = (next(turn) - 1) % 4 + 1
        self.reply(500 if server == 3 else 200, {"error": "KeyError: 'DB_HOST'"} if server == 3 else {"ok": True}, X_Served_By=f"app-{server}")

    def limited(self, query, path):
        """Five calls in ten seconds, for everyone together."""
        with lock:
            now = time.time()
            calls[:] = [t for t in calls if now - t < 10]
            if len(calls) >= 5:
                return self.reply(429, {"error": "too many requests"}, Retry_After=str(int(10 - (now - calls[0])) + 1))
            calls.append(now)
            left = 5 - len(calls)
        self.reply(200, {"ok": True}, X_RateLimit_Remaining=str(left))

    def slow(self, query, path):
        time.sleep(min(float(query.get("seconds", 3)), 60))
        self.reply(200, {"ok": True})

    def login(self, query, path):
        self.reply(200, "Signed in as ana. The cookie is good for one minute.", Set_Cookie="session=ana; Max-Age=60; Path=/; HttpOnly; SameSite=Lax")

    def me(self, query, path):
        if "session=ana" not in (self.headers.get("Cookie") or ""):
            return self.reply(401, {"error": "sign in first"}, WWW_Authenticate='Cookie realm="lab"')
        self.reply(200, {"user": "ana", "role": "viewer"})

    def admin(self, query, path):
        if "session=ana" not in (self.headers.get("Cookie") or ""):
            return self.reply(401, {"error": "sign in first"}, WWW_Authenticate='Cookie realm="lab"')
        self.reply(403, {"error": "ana is a viewer, and this page is for admins"})

    def price(self, query, path):
        """The price changes every 30 seconds. The browser may keep the page, but has to ask first."""
        body = {"price": 100 + int(time.time() // 30) % 50}
        tag = '"' + hashlib.sha256(json.dumps(body).encode()).hexdigest()[:12] + '"'
        if self.headers.get("If-None-Match") == tag:
            return self.reply(304, ETag=tag, Cache_Control="no-cache")
        self.reply(200, body, ETag=tag, Cache_Control="no-cache")

    def old(self, query, path):
        self.reply(int(query.get("code", 301)), Location=f"http://localhost:{SITE}/new")

    def new(self, query, path):
        if self.command != "POST":
            return self.reply(405, {"error": f"{self.command} is not allowed here"}, Allow="POST")
        self.reply(201, {"created": True, "bytes_received": len(self.body)})

    def hook(self, query, path):
        """Checks the time, the signature over the exact bytes that arrived, and whether it has seen the event before."""
        stamp, given = self.headers.get("X-Time", "0"), self.headers.get("X-Signature", "")
        if abs(time.time() - float(stamp)) > 300:
            return self.reply(400, {"error": "the message is more than five minutes old"})
        if not hmac.compare_digest(sign(stamp, self.body), given):
            return self.reply(400, {"error": "the signature doesn't fit the body"})
        event = json.loads(self.body)["id"]
        if event in seen:
            return self.reply(200, {"received": True, "note": "seen before, nothing done"})
        seen.add(event)
        self.reply(200, {"received": True})

    def cors(self, query, path):
        allow = {"Access_Control_Allow_Origin": f"http://localhost:{SITE}"}
        if self.command == "OPTIONS":                # the browser asks first, because of the extra request header
            return self.reply(204, **allow, Access_Control_Allow_Methods="GET", Access_Control_Allow_Headers="Content-Type")
        if path == "/closed":
            return self.reply(200, {"secret": 42})
        if path == "/crash":
            return self.reply(500, {"error": "the app crashed before it added its headers"})
        self.reply(200, {"ok": True}, **allow)

    def log_message(self, text, *args):
        print(f"{time.strftime('%H:%M:%S')}  {self.server.server_port}  {self.command:7} {self.path:28} {args[1] if len(args) > 1 else ''}", flush=True)


def sign(stamp, body):
    return hmac.new(SECRET, str(stamp).encode() + b"." + body, hashlib.sha256).hexdigest()


def send_hook(kind):
    event = {"id": "evt_" + str(int(time.time() * 1000)), "name": "Zoë", "amount": 10.50}
    raw = json.dumps(event, separators=(",", ":"), ensure_ascii=False).encode()
    stamp = str(time.time() - (3600 if kind == "old" else 0))
    signature = sign(stamp, raw)
    body = json.dumps(json.loads(raw)).encode() if kind == "rewritten" else raw      # what a framework does that parses and writes the JSON again
    for _ in range(2 if kind == "twice" else 1):
        request = urllib.request.Request(f"http://localhost:{SITE}/hook", body, {"Content-Type": "application/json", "X-Time": stamp, "X-Signature": signature})
        try:
            with urllib.request.urlopen(request, timeout=5) as answer:
                print(answer.status, answer.read().decode())
        except urllib.error.HTTPError as e:
            print(e.code, e.read().decode())


def main():
    if sys.argv[1:2] == ["hook"]:
        return send_hook((sys.argv[2:] or ["good"])[0])
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    try:
        servers = [http.server.ThreadingHTTPServer(("127.0.0.1", port), Lab) for port in (SITE, API)]
    except OSError as e:
        sys.exit(f"{e}. Another program uses port {SITE} or {API}. Change the two numbers at the top of this file.")
    threading.Thread(target=servers[1].serve_forever, daemon=True).start()
    print(f"Web lab: http://localhost:{SITE} (site) and http://localhost:{API} (API). Stop with Ctrl+C.", flush=True)
    try:
        servers[0].serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
