# Counts what 19 accounts of DevOps, SRE and platform interviews mention. Usage: python3 count.py accounts.tsv
import sys, collections
rows=[l.rstrip("\n").split("\t") for l in open(sys.argv[1], encoding="utf-8") if l.strip()]
h=rows[0]; rows=[dict(zip(h,r)) for r in rows[1:]]
MEAN={"exp":"written by an experienced person","code":"a coding task of any kind","algo":"an algorithm puzzle","script":"a practical script that is described: read a file or a log, or build a small tool","scriptword":"only the word scripting, without a description",
"file":"write a Dockerfile by hand","trouble":"a troubleshooting scenario","live":"hands on a real, broken system","take":"a project to do at home","design":"system design","trivia":"many short questions about terms",
"quiz":"a multiple-choice or aptitude test","linux":"Linux or operating systems","net":"networking","k8s":"containers or Kubernetes","cloud":"cloud services","iac":"Terraform or another tool for infrastructure as code",
"change":"releases, pipelines or Git","mon":"monitoring, targets or incidents","db":"databases or SQL","web":"sessions, cookies and passwords","resume":"their own projects or resume","people":"a round, or part of one, about them as a person"}
def count(rs):
    c=collections.Counter()
    for r in rs:
        for f in set(r["flags"].split()):
            assert f in MEAN, f
            c[f]+=1
    return c
exp=[r for r in rows if "exp" in r["flags"].split()]; new=[r for r in rows if r not in exp]
a,b,d=count(rows),count(exp),count(new)
print(f"{len(rows)} accounts, {len(exp)} for experienced people, {len(new)} by people early in their career")
for f,n in a.most_common():
    if f!="exp": print(f"{n:3} {b[f]:3} {d[f]:3}  {MEAN[f]}")
