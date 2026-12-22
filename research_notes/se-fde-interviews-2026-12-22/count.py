"""Count the two tables in this folder: python3 -I count.py FOLDER"""
import collections, csv, statistics, sys
d = sys.argv[1]
read = lambda f: list(csv.DictReader(open(f"{d}/{f}", encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))
R = read("reports.tsv")
NAME = {"takehome": "take-home project", "assessment": "online assessment", "behavioral": "behavioral questions, values or motivation as a real part", "code": "live or timed coding, SQL or debugging",
        "talk": "a prepared talk, a demo, or defending their own work", "vague": "an open problem to break down", "design": "system design or AI design", "own_work": "a deep look at their own past work",
        "ai_topics": "AI in production: agents, evals, model choice", "existing_code": "work in code they did not write", "followups": "follow-ups, or a change halfway", "why": "why this company or job, pressed hard", "roleplay": "acting with a customer"}
G = ["SA", "FDE", "CS"]
size = collections.Counter(r["group"] for r in R)
print(len(R), "reports,", len({r["employer"].replace("AWS", "Amazon") for r in R}), "employers;", {g: size[g] for g in G})
print("result:", dict(collections.Counter(r["result"] or "not said" for r in R)))
print("year:", dict(collections.Counter(r["about"] or "not said" for r in R)))
for k, n in collections.Counter(f for r in R for f in r["what came up"].split()).most_common():
    c = collections.Counter(r["group"] for r in R if k in r["what came up"].split())
    print(f"{n:3}  " + "  ".join(f"{g} {c[g]:2} of {size[g]}" for g in G) + f"  {NAME[k]}")
print("stages:", collections.Counter(s for r in R for s in r["stages"].split("; ")).most_common())
def days(s):
    if not s: return None
    n, u = s.split(); return int(n) * {"day": 1, "week": 7, "month": 30}[u.rstrip("s")]
L = sorted(x for x in (days(r["length"]) for r in R) if x)
print("length:", len(L), "reports, middle", statistics.median(L), "days, from", L[0], "to", L[-1])
no = [r for r in R if r["result"] == "Rejected"]
print("reasons:", len(no), "rejected,", sum(bool(r["reason they give"]) for r in no), "give a clear reason:", dict(collections.Counter(r["reason they give"] for r in no if r["reason they give"])))
P = read("postings.tsv"); n = collections.Counter(p["group"] for p in P); e = {g: len({p["employer"] for p in P if p["group"] == g}) for g in n}
print(); print(len(P), "postings", dict(n), "employers", e)
topics = collections.Counter(t for p in P for t in p["topics"].split("; ") if t)
for t, _ in topics.most_common():
    a = {g: [p for p in P if p["group"] == g and t in p["topics"].split("; ")] for g in ("SE", "FDE")}
    print(f"{t:48} " + "   ".join(f"{g} {100*len(a[g])/n[g]:3.0f}% ({len({p['employer'] for p in a[g]})} employers)" for g in a))
