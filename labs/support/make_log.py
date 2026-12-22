#!/usr/bin/env python3
"""Makes practice logs with a story hidden in them. Nothing here is real: every name, address and ID is made up.

    python3 make_log.py             writes access.log, access.log.1.gz, app.jsonl and auth.log into ./practice-logs
    python3 make_log.py --answers   prints the answers to the tasks in README.md

The same seed gives the same files every time, so your numbers must match the answers.
"""
import collections, datetime as dt, gzip, json, pathlib, random, sys

OUT = pathlib.Path(__file__).resolve().parent / "practice-logs"
DAY = dt.datetime(2026, 12, 21, tzinfo=dt.timezone.utc)
LOCAL = dt.timezone(dt.timedelta(hours=-5))          # the app server writes its log in New York time
PATHS = [("/", 30), ("/products", 25), ("/cart", 15), ("/checkout", 12), ("/api/orders", 10), ("/login", 6), ("/health", 2)]
AGENTS = ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X)", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "python-requests/2.32", "ExampleMonitor/1.0 (check every minute)"]


def build():
    r = random.Random(20261221)
    access, older, app = [], [], []
    ips = [f"203.0.113.{n}" for n in range(1, 180)]
    names, weights = zip(*PATHS)
    for day, lines in ((-1, older), (0, access)):
        t = DAY + dt.timedelta(days=day)
        end = t + dt.timedelta(days=1)
        while True:
            t += dt.timedelta(seconds=r.expovariate(1 / 7.0))
            if t >= end:
                break
            path, ip, agent = r.choices(names, weights)[0], r.choice(ips), r.choice(AGENTS)
            ms, status, method = max(3, int(r.lognormvariate(4.2, 0.6))), 200, "POST" if path in ("/cart", "/login", "/checkout") else "GET"
            minute = t.hour * 60 + t.minute
            if path == "/checkout" and day == 0 and 14 * 60 + 5 <= minute < 14 * 60 + 25 and r.random() < 0.6:
                status, ms = 504, 30000 + r.randrange(0, 40)          # the hidden story: a payment service that hangs
            elif r.random() < 0.004:
                status = 500
            elif path == "/login" and r.random() < 0.12:
                status = 401
            elif r.random() < 0.02:
                status = 404
            rid = f"{r.getrandbits(32):08x}"
            size = r.randrange(300, 9000)
            stamp = t.strftime("%d/%b/%Y:%H:%M:%S +0000")
            lines.append((t, f'{ip} - - [{stamp}] "{method} {path} HTTP/1.1" {status} {size} "-" "{agent}" {ms} {rid}'))
            if day == 0:
                entry = {"time": t.astimezone(LOCAL).isoformat(timespec="seconds"), "level": "INFO", "request_id": rid, "path": path, "status": status, "ms": ms}
                if status == 504:
                    entry.update(level="ERROR", error="timeout after 30s calling payments.internal", attempt=1)
                elif status == 500:
                    entry.update(level="ERROR", error="KeyError: 'email'")
                app.append((t, json.dumps(entry)))
    # one client that ignores the limit
    t = DAY + dt.timedelta(hours=9, minutes=30)
    for n in range(412):
        t += dt.timedelta(seconds=0.4)
        rid = f"{r.getrandbits(32):08x}"
        access.append((t, f'198.51.100.77 - - [{t.strftime("%d/%b/%Y:%H:%M:%S +0000")}] "GET /api/orders HTTP/1.1" {200 if n < 60 else 429} 120 "-" "python-requests/2.32" 4 {rid}'))
    # lines that don't fit: a cut-off line, an empty one, a stack trace in the JSON log
    access += [(DAY + dt.timedelta(hours=h), text) for h, text in ((3, '203.0.113.9 - - [21/Dec/2026:03:00:0'), (8, ""), (20, "-- log rotated --"))]
    app += [(DAY + dt.timedelta(hours=14, minutes=6), "Traceback (most recent call last):"), (DAY + dt.timedelta(hours=14, minutes=6, seconds=1), '  File "pay.py", line 41, in charge')]
    # sign-ins: guessing against three names, and one success after many failures
    auth, t = [], DAY + dt.timedelta(hours=2)
    for n in range(260):
        t += dt.timedelta(seconds=r.randrange(1, 9))
        user = r.choices(["root", "admin", "backup"], [6, 3, 2])[0]
        kind = "invalid user " if user == "admin" else ""
        auth.append(f'{t.strftime("%Y-%m-%dT%H:%M:%SZ")} web-1 sshd[{r.randrange(900, 9000)}]: Failed password for {kind}{user} from 198.51.100.23 port {r.randrange(20000, 60000)} ssh2')
    t += dt.timedelta(seconds=5)
    auth.append(f'{t.strftime("%Y-%m-%dT%H:%M:%SZ")} web-1 sshd[9120]: Accepted password for backup from 198.51.100.23 port 51811 ssh2')
    auth.append(f'{(t + dt.timedelta(hours=6)).strftime("%Y-%m-%dT%H:%M:%SZ")} web-1 sshd[9320]: Accepted publickey for deploy from 203.0.113.4 port 40022 ssh2')
    return [x for _, x in sorted(access, key=lambda p: p[0])], [x for _, x in older], [x for _, x in sorted(app, key=lambda p: p[0])], auth


def percentile(values, p):
    """Nearest rank: the smallest value with at least p percent of the values at or below it."""
    values = sorted(values)
    return values[max(0, -(-len(values) * p // 100) - 1)]


def answers(access, older, app, auth):
    rows = [l.split() for l in access]
    good = [f for f in rows if len(f) > 9 and f[8].isdigit()]
    by_status = collections.Counter(f[8] for f in good)
    errors = collections.Counter(f[6] for f in good if f[8].startswith("5"))
    minutes = sorted(f[3][13:18] for f in good if f[8] == "504")
    limited = collections.Counter(f[0] for f in good if f[8] == "429")
    normal = [int(f[-2]) for f in good if f[6] == "/checkout"]
    failed = collections.Counter(l.split(" from ")[0].split()[-1] for l in auth if "Failed password" in l)
    parsed = [json.loads(l) for l in app if l.startswith("{")]
    first = next(e for e in parsed if e["status"] == 504)
    print("1. Requests per status:", ", ".join(f"{s}: {n}" for s, n in by_status.most_common()))
    print("2. Most 5xx errors:", ", ".join(f"{p}: {n}" for p, n in errors.most_common(3)))
    print(f"3. The 504 errors run from {minutes[0]} to {minutes[-1]} UTC")
    print("4. Most 429 answers:", *limited.most_common(1)[0])
    print(f"5. First checkout with a 504: request {first['request_id']}, app time {first['time']}, reason: {first['error']}")
    print(f"6. /checkout: p50 {percentile(normal, 50)} ms, p95 {percentile(normal, 95)} ms, average {sum(normal) / len(normal):.0f} ms")
    print(f"7. Lines that don't fit: access.log {len(rows) - len(good)}, app.jsonl {len(app) - len(parsed)}")
    print("8. Failed sign-ins:", ", ".join(f"{u}: {n}" for u, n in failed.most_common()), "| then a password was accepted for backup from the same address")
    print("9. The app log is 5 hours behind the access log: it uses New York time, and the access log uses UTC")


def main():
    data = build()
    if "--answers" in sys.argv:
        return answers(*data)
    access, older, app, auth = data
    OUT.mkdir(exist_ok=True)
    (OUT / "access.log").write_text("\n".join(access) + "\n")
    with gzip.open(OUT / "access.log.1.gz", "wt") as f:
        f.write("\n".join(older) + "\n")
    (OUT / "app.jsonl").write_text("\n".join(app) + "\n")
    (OUT / "auth.log").write_text("\n".join(auth) + "\n")
    print(f"Wrote {len(access)} lines to access.log, {len(older)} to access.log.1.gz, {len(app)} to app.jsonl and {len(auth)} to auth.log in {OUT}")


if __name__ == "__main__":
    main()
