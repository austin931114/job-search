// Written by tools/card-digest.js from career-data/interview-prep/databento-technical-support-engineer-l1.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["databento-technical-support-engineer-l1"] = {
 "first": [
  "method",
  "api-fault",
  "ind-market"
 ],
 "market": "market-databento",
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-market"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "patterns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hire-leaving"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-databento"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "net-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-net"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-how"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tls"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  }
 ]
};
