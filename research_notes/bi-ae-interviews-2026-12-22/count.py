"""Counts how many postings name each skill. Usage: python3 count.py   (reads postings.tsv next to it)"""
import csv, os
rows = list(csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "postings.tsv"), encoding="utf8"), delimiter="\t"))
ae = [r for r in rows if r["group"] == "AE"]
bi = [r for r in rows if r["group"] == "BI"]
skills = [k for k in rows[0] if k not in ("group", "company", "title", "address")]
print(f"{len(rows)} postings from {len({r['company'] for r in rows})} employers: {len(ae)} analytics engineer titles, {len(bi)} BI titles\n")
print(f"{'Skill':42s} {'All':>10s} {'AE':>10s} {'BI':>10s}")
n = lambda rs, k: sum(int(r[k]) for r in rs)
show = lambda rs, k: f"{n(rs, k):3d} {100 * n(rs, k) / len(rs):4.0f}%"
for k in sorted(skills, key=lambda k: -n(rows, k)):
    print(f"{k:42s} {show(rows, k):>10s} {show(ae, k):>10s} {show(bi, k):>10s}")
