// Written by tools/card-digest.js from career-data/interview-prep/databento-technical-support-engineer-l1.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["databento-technical-support-engineer-l1"] = {
 "id": "databento-technical-support-engineer-l1",
 "employer": "Databento",
 "title": "Technical Support Engineer (L1/Frontline Support)",
 "tracker": 161,
 "score": "4.0",
 "status": "Applied",
 "job": "support",
 "line": "employer FAQ (last changed 2026-06-05): a human reviews the application, then 3 to 4 video rounds of 30 to 60 minutes, among them a behavioral hour and probably a live technical round (inferred); a take-home only in some roles; 2 references near the offer; about 3 to 4 weeks in all.",
 "risk": "the posting strongly prefers experience with Databento's API and market data, and you have neither, so learn the schemas, symbology and API limits from the docs before the first call and give the honest answer in the 15-minute version.",
 "first": [
  "method",
  "api-fault",
  "ind-market"
 ],
 "short": [
  "The best source is Databento's own applicant FAQ (first published 2023-10-01, last changed 2026-06-05): a human reads every application; 3 to 4 rounds of 30 to 60 minutes on Zoom or Google Meet, including a behavioral interview of about an hour; take-homes dropped for most roles; 2 references, usually former managers; about 3 to 4 weeks in all. Still ask whether this role follows it (question 5). The evidence on content is thin: 0 candidate reports from 2025 or 2026 and 0 for any support role. How sure: Medium to high on the number and length of rounds, Low on what each round asks.",
  "Corrected on 2026-12-23 (review): the card treated the FAQ as a 2023 source. Its page data gives a last change on 2026-06-05, and its text says take-homes were dropped \"in the era of AI\", so it describes the current process.",
  "What Databento says it weighs : quality of work over titles, hands-on practice over theory, staying in jobs, attention to detail (errors in public work are costly, and resume consistency can matter), and concise, honest remote communication, judged apart from English fluency. Keep every answer short, exact and consistent with your resume dates.",
  "The case to practice [inferred from JD]: a customer's API problem, troubleshot out loud: an API key rejected, a symbol that returns no data, a request over a size or rate limit, an unexpected record or schema, a bill higher than expected. Then write the escalation (what you saw, the steps to reproduce, the logs) and a two-line fix to the docs.",
  "Learn market data basics and Databento's schemas (MBO, MBP-1, MBP-10, TBBO, BBO, OHLCV, trades), symbology and the DBN format before the first call; the docs FAQ lists what customers ask. The site covers the schemas, timestamps, prices and symbology in Order books and market data, and the company in Employer market: Databento; the DBN format is still missing (see Missing from the site).",
  "Biggest gap: no Databento API or trading experience, which the posting strongly prefers. Honest answer: \"I haven't used Databento's API or worked in trading. I built an AI agent on real-time crypto market data APIs, with an MCP server and RAG, so live feeds and rate limits are familiar.\" Then say what you learned from the docs.",
  "Why us: a $100 million Series C at a $1.1 billion valuation (2026-11-12) with just under 40 employees; revenue more than doubled since the Series B; enterprise contracts with five of the six largest frontier AI labs. L1 is the first point of contact for all of those customers."
 ],
 "steps": {
  "lead": "Typical: 3 to 4 rounds of 30 to 60 minutes each, usually on Zoom or Google Meet, and about 3 to 4 weeks on average (FAQ, first published 2023-10-01, last changed 2026-06-05). A help center careers article, seen only as a search summary because it returned 404, also gives a first-round interview after the resume review, then often a take-home and talks with 2 to 3 team members, 2 references and 3 to 4 weeks; a summary says it was last updated more than two years ago, so its take-home step is the older process. One candidate summary says a process took 4 weeks (role and date not shown) [candidate reports only]. No report covers support, so the order of rounds 2 to 4 below is inferred from the FAQ and the posting.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "First-round interview",
    "30 to 60 minutes on Zoom or Google Meet; the first step after the resume review",
    "Not stated; probably the hiring manager or a support lead [inferred]",
    "Not stated; background, why Databento [inferred]"
   ],
   [
    "Technical or troubleshooting interview (inferred)",
    "Not stated for this role; one of the 3 to 4 rounds of 30 to 60 minutes. The FAQ says the take-home used to stand in for a live technical round, so expect a live one [inferred from the FAQ]",
    "Not stated; the older help article names talks with 2 to 3 team members",
    "API troubleshooting, Python, logs and the docs [inferred from JD]"
   ],
   [
    "Behavioral interview",
    "About an hour",
    "Not stated",
    "Attention to detail, concise and honest communication, staying in jobs (the FAQ's criteria for applications [inferred])"
   ],
   [
    "Written exercise (take-home)",
    "Dropped for most roles; where used, about an hour, graded on writing, organization, correctness and research under a time limit. Not known for this role",
    "None",
    "A clear written answer or a doc fix [inferred from JD]"
   ],
   [
    "References and offer",
    "2 professional references, usually former managers, near the offer; on rare occasions the title changes at the offer to match experience",
    "Your former managers",
    "Your track record"
   ]
  ],
  "notes": [
   "Corrected on 2026-12-23 (review): step 2 now rests on the FAQ's line that the take-home replaced a live technical round, and the help article's older shape (a first round, a take-home, then 2 to 3 team members) is added; neither names this role's rounds.",
   "Before round 1: apply on Databento's own site; a human, not AI, reviews every application; only selected candidates are contacted, with no feedback or informational calls before the first round; no external recruiters; rejected candidates may reapply after 6 to 12 months; its applicant tracking system may flag as spam someone who applies to many jobs at once or too often.",
   "The form asked for a start date, a few words on why you are interested, and sponsorship. Official email comes only from @databento.com or us.greenhouse-mail.io; the posting warns of fake interviews that ask you to buy things.",
   "Online test: not reported for any Databento role.",
   "Posting check: open on 2026-12-23, pay range unchanged. 20 of the 22 postings show the same 2026-12-18 update date, which likely reflects a board-wide update, not a change to this job [inferred]."
  ]
 },
 "ask": [
  "The Europe and APAC L1 roles cover their regions' business hours. Which hours does the US L1 cover, and is there any weekend or on-call duty?",
  "Which ticket types reach L1 most often: authentication, billing and credits, symbology, or missing or unexpected data?",
  "With 23/5 US equities trading and the new SIP PCAPs, which customer questions do you expect to grow in 2027?",
  "How will L1, the new Lead Developer Advocate and the Content Engineer split the docs, the tutorials and the Slack community?",
  "Your applicant FAQ describes 3 to 4 rounds with a behavioral hour. Does this role follow it, is one round a live troubleshooting round, and is there a written exercise?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "L1 resolves common cases and escalates the rest with reproduction steps; searching for a fault out loud is the core of the job [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "comparing a call that works with one that fails is daily L1 work [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "API usage is the first named issue, and the docs cover rate and size limits."
  },
  {
   "tier": "more",
   "ids": [
    "ind-market"
   ],
   "why": "the product's own questions: which schema to use, live against historical access, timestamps and prices, and why a symbol returns nothing."
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ],
   "why": "an API error starts with its status code [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "accurate ticket status and escalations with context are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "docs, FAQ and onboarding improvements and occasional tutorials are duties, and the FAQ grades written work on writing, organization, correctness and research."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "Databento weighs concise and honest communication, and the posting asks for strong technical communication."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the behavioral interview runs about an hour."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "authentication is a named L1 issue, and the docs cover API keys."
  },
  {
   "tier": "more",
   "ids": [
    "patterns"
   ],
   "why": "a download that stops halfway, a live session that drops sometimes, a script that works on one machine only; troubleshooting is the named duty [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "hire-leaving"
   ],
   "why": "the FAQ says frequent job changes count against a candidate and resume consistency can matter."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "Databento weighs the quality of your work and hands-on practice over titles; bring the market data agent."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "the form asked why you are interested."
  },
  {
   "tier": "more",
   "ids": [
    "market-databento"
   ],
   "why": "what Databento sells and to whom, its rivals, and the market data basics behind its schemas: the order book, MBO to OHLCV, venues, symbology and timestamps."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "working Python is preferred."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "jq is named, and a small script often reproduces a fault."
  },
  {
   "tier": "more",
   "ids": [
    "net-tools"
   ],
   "why": "curl, nc, ss, tcpdump and telnet are named."
  },
  {
   "tier": "more",
   "ids": [
    "tcp"
   ],
   "why": "tcpdump and Wireshark show the handshake, and refused versus timed out separates the causes of a failed connection [inferred]."
  },
  {
   "tier": "more",
   "ids": [
    "linux-net"
   ],
   "why": "ss and lsof show whether a process holds a connection, and on which address."
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ],
   "why": "strace and lsof are named; it covers /proc and tracing."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "SQL is in the named tools list."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "Grafana and Prometheus are named as a plus."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "gdb, perf, eBPF, Wireshark, Loki and Sentry are named and not in your CV."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "customer onboarding is a named L1 issue, and onboarding materials are a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "offer"
   ],
   "why": "two references, usually former managers, come near the offer, and an L1 offer may land low in a wide range."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "an L1 title sits below your engineering level; the posting does not name it; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ],
   "why": "the usual support rounds at other employers; no reports either way for Databento."
  },
  {
   "tier": "less",
   "ids": [
    "hire-manager"
   ],
   "why": "the first round is probably with the hiring manager or a support lead [inferred]; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "recruiter"
   ],
   "why": "Databento uses no external recruiters, but the one-minute introduction and \"which rounds come next\" still apply; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-how"
   ],
   "why": "the posting prefers familiarity with trading and market data; use its one-minute shape with the facts from Employer market: Databento, Order books and market data, and Company facts; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ],
   "why": "market data and the deeper tools (gdb, perf, eBPF) can pass what you know; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ],
   "why": "plausible for a first point of contact, but not reported; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "angry"
   ],
   "why": "not reported; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "incident"
   ],
   "why": "Databento runs a status page, but incidents are not named in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "tls"
   ],
   "why": "a broken certificate chain is a common cause of a failed API call [inferred]; not named; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "billing is a named L1 issue and Databento prices by usage with credits; this subject explains usage pricing for the industry, not a billing ticket; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "the FAQ says most take-homes were dropped because of AI, so if a written exercise or test comes, ask its AI rule first; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "the FAQ says most roles no longer have one; where used, about an hour."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "not named; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "only selected candidates are contacted, with no feedback before the first round, so a note before then gets no answer."
  }
 ],
 "missing": [
  "Reading binary data: Databento's DBN format, hex dumps with xxd, and byte order.",
  "gdb, perf and eBPF, named in the tools list. The site covers strace and /proc.",
  "Developer community and DevRel work: answering in Slack and Reddit communities, and writing tutorials and blog posts for developers. The site covers help articles, runbooks and READMEs.",
  "Sentry, and searching logs in Loki, named as a plus. The site teaches Prometheus and Grafana, names Sentry once, and says only how logs reach Loki."
 ],
 "market": "market-databento"
};
