import sys, collections, json
rows=[l.rstrip("\n").split("\t") for l in open(sys.argv[1], encoding="utf-8") if l.strip()]
h=rows[0]; rows=[dict(zip(h,r)) for r in rows[1:]]
MEAN={"why":"asked why this role, or why support","dev":"their developer background was raised","resume":"questions about their own resume or projects",
"net":"networking","linux":"Linux or operating systems","db":"databases or SQL","web":"web servers, TLS, sessions","scenario":"a troubleshooting scenario",
"roleplay":"the interviewer played the customer, or a mock call","customer":"how to treat a customer (role play included)","people":"a round, or part of one, about them as a person (manager, HR, behavior)",
"quiz":"a multiple-choice or aptitude test first","code":"a small coding task","nocode":"they say there was no coding","ladder":"questions got deeper until they could not answer",
"product":"what they know about the company or its products","explain":"explain a technical idea in plain words","learn":"learn a new topic on the spot, then present it"}
c=collections.Counter(); who=collections.defaultdict(list)
for r in rows:
    for f in r["flags"].split():
        assert f in MEAN, f
        c[f]+=1; who[f].append(r["id"])
print(len(rows),"accounts,",len({r["employer"] for r in rows}),"employers")
for f,n in c.most_common(): print(f"{n:3}  {MEAN[f]}  ({' '.join(who[f])})")
print(len(set(who["why"])|set(who["dev"])),"asked why support or had a developer background raised")

if len(sys.argv)>2:
    d={k:c.get(k,0) for k in MEAN}; d["n"]=len(rows); d["employers"]=len({r["employer"] for r in rows}); d["why_or_dev"]=len(set(who["why"])|set(who["dev"]))
    json.dump(d,open(sys.argv[2],"w"),indent=1)
