"""Count the three tables in this folder: python3 -I count.py FOLDER"""
import collections, csv, statistics, sys
d = sys.argv[1]
read = lambda f: list(csv.DictReader(open(f"{d}/{f}", encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))
R = read("reports.tsv")
NAME = {"takehome": "take-home project", "assessment": "online assessment", "behavioral": "behavioral questions, values or motivation as a real part", "code": "live or timed coding, SQL or debugging",
        "talk": "a prepared talk, a demo, or defending their own work", "vague": "an open problem to break down, or a case", "design": "system design or AI design", "own_work": "their own past work as a clear part",
        "ai_topics": "AI in production: agents, evals, model choice", "existing_code": "work in code they did not write", "change": "a change halfway", "why": "why this company or job, pressed hard", "roleplay": "acting with a customer",
        "puzzle": "a classic algorithm problem", "ai_tools": "AI coding tools are mentioned"}
G = ["SA", "FDE", "CS"]
size = collections.Counter(r["group"] for r in R)
print("REPORTS. The text of the later rounds is for members of the site only, so read every number about what came up as \"at least\".")
print(len(R), "reports,", len({r["employer"].replace("AWS", "Amazon") for r in R}), "employers;", {g: size[g] for g in G}, "; more than one round listed:", sum("; " in r["stages"] for r in R))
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
W = "what went badly, in the writer's words"; no = [r for r in R if r["result"] == "Rejected"]
print("rejected:", len(no), "; the writer says why, or what went badly:", sum(bool(r[W]) for r in no), dict(collections.Counter(r[W] for r in no if r[W])))
S = read("steps.tsv"); m = collections.Counter(r["group"] for r in S)
print("\nSTEPS that employers print themselves.", len(S), "jobs", dict(m), "at", len({r["employer"] for r in S}), "employers")
LABEL = {"talk": "demo or presentation", "case": "a case or exercise close to the job", "leader": "founder, executive or senior leader", "code": "live coding or SQL", "design": "system or solution design", "takehome": "work at home",
         "roleplay": "acting with a customer", "trial": "a working day or longer with the team", "values": "values or culture", "refs": "reference check", "past": "own past work"}
for k, n in collections.Counter(f for r in S for f in r["what the steps name"].split()).most_common():
    c = collections.Counter(r["group"] for r in S if k in r["what the steps name"].split()); print(f"{n:3}  " + "  ".join(f"{g} {c[g]:2} of {m[g]}" for g in ("SE", "FDE", "CS")) + f"  {LABEL[k]}")
both = lambda r: {"case", "takehome"} & set(r["what the steps name"].split())
print(f"{sum(bool(both(r)) for r in S):3}  " + "  ".join(f"{g} {sum(bool(both(r)) for r in S if r['group'] == g):2} of {m[g]}" for g in ("SE", "FDE", "CS")) + "  a case, or work at home, or both")
P = read("postings.tsv"); n = collections.Counter(p["group"] for p in P); e = {g: len({p["employer"] for p in P if p["group"] == g}) for g in n}
print("\nPOSTINGS.", len(P), dict(n), "employers", e, "; most:", collections.Counter(p["employer"] for p in P if p["group"] == "SE").most_common(4), collections.Counter(p["employer"] for p in P if p["group"] == "FDE").most_common(4))
topics = collections.Counter(t for p in P for t in p["topics"].split("; ") if t)
for t, _ in topics.most_common():
    a = {g: [p for p in P if p["group"] == g and t in p["topics"].split("; ")] for g in ("SE", "FDE")}
    print(f"{t:48} " + "   ".join(f"{g} {100*len(a[g])/n[g]:3.0f}% ({len({p['employer'] for p in a[g]})} employers)" for g in a))
BIG = ("databricks", "mongodb", "snowflake")
rest = [p for p in P if p["group"] == "SE" and p["employer"] not in BIG]
print(f"\nSOLUTIONS POSTINGS WITHOUT {', '.join(BIG)}: {len(rest)} at {len({p['employer'] for p in rest})} employers. These three wrote the other {n['SE'] - len(rest)}.")
for t, _ in topics.most_common():
    k = sum(t in p["topics"].split("; ") for p in rest); print(f"{t:48} {100*k/len(rest):3.0f}%")
