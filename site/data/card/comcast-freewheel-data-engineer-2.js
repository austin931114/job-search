// Written by tools/card-digest.js from career-data/interview-prep/comcast-freewheel-data-engineer-2.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["comcast-freewheel-data-engineer-2"] = {
 "first": [
  "sql",
  "code-puzzle",
  "tests"
 ],
 "short": [
  "The evidence is thin and old. Neither Comcast nor FreeWheel publishes its steps for experienced hires. The FreeWheel data engineer reports date from 2017 and 2018; newer reports cover FreeWheel software engineers (2026) and Comcast data engineers in other cities (2024, 2025 or undated), all read as search summaries [candidate reports only]. No FreeWheel data engineer report from 2025 or 2026 was found, in English or Mandarin.",
  "What decides it: the first test. FreeWheel reports from 2017 and 2018 describe a HackerRank test that mixes SQL with one or two algorithm problems [candidate reports only] [2017 and 2018 sources]. For Comcast, a Philadelphia Lead Data Engineer (January 2024) began with a HackerRank test, and a Chennai review had a written first round with one LeetCode easy to medium problem in 30 to 60 minutes, role not shown [candidate reports only, read as search summaries]. Corrected on 2026-12-23 (review): no search now shows a Comcast data engineer review that rates a HackerRank test easy to medium or medium to hard. HackerRank is not confirmed for 2025 or 2026, and a 2025 prep guide, not read, describes a take-home instead, so ask the recruiter which it is. Practice in report 005's order: SQL first (joins, window functions, ranking, LEAD and LAG, removing duplicates), then Python data work and PySpark, then a short set of LeetCode easy and medium problems in Python.",
  "The project deep dive: Comcast data engineer reviews ask you to walk through a recent project end to end, and to describe a time you optimized an ETL pipeline and what was hard [candidate reports only]. Prepare the Stampin' Up! pipeline for the first and the Yatta Ops ETL work for the second.",
  "The biggest gap: streaming, the first duty in the posting (critical, partial). Honest answer, from report 005: \"My Spark work has been batch. I haven't run Kafka or Flink in production.\" Then show the ideas: event time versus processing time, watermarks, exactly-once delivery, consumer groups, checkpointing. Report 005 suggests a small Kafka or Kinesis to Spark Structured Streaming project; mention it only once it exists.",
  "For \"why us\": the team's log application reads ad events from Kinesis at over 5 GB a second, and FreeWheel rewrote it in Scala on Spark Structured Streaming on Databricks, cutting maintenance from about 100 to about 8 person-hours a month (2024 vendor case study). Ask what the team builds on it next.",
  "Open questions to settle early: office days in Reston (not stated), what \"nights and weekends as necessary\" means, and how the move with NBCUniversal changes the team. Comcast's release does not say where FreeWheel goes, but AdExchanger reported on 2026-10-27, citing internal Comcast communications and a FreeWheel blog post, that FreeWheel will go with NBCUniversal when the new company lists in 2027. Corrected on 2026-12-23 (industry review): the card called FreeWheel's new home an open question."
 ],
 "steps": {
  "rows": [
   [
    "Online test, or possibly a take-home",
    "HackerRank, reported in older reports, not confirmed for 2025 or 2026. 2017 FreeWheel big data engineer: three tasks, one easy, one medium or hard (two summaries disagree) and one SQL. 2018 FreeWheel (a machine learning engineer): a HackerRank coding challenge, then a phone interview. Comcast: a Philadelphia Lead Data Engineer (January 2024) began with a HackerRank test; a Chennai review had a written first round with one LeetCode easy to medium problem in 30 to 60 minutes (role not shown, platform not named). A 2025 prep guide, not read, describes a take-home instead; one summary says it is a presentation on a technical topic",
    "No one (online)",
    "SQL and algorithms"
   ],
   [
    "Recruiter or HR call",
    "2017: an HR talk about big data background. A 2021 Comcast new grad post is titled as an HR screen (title only). Third-party guides say Comcast's first interview is often a recruiter call or a HireVue recorded video (all Comcast roles). Comcast recruiters write only from @comcast.com or @cable.comcast.com addresses",
    "Recruiter",
    "Background"
   ],
   [
    "Hiring manager",
    "Comcast Philadelphia: a behavioral talk with the hiring manager. Comcast data engineers: a recent project end to end, and a time you optimized an ETL pipeline. Third-party guides: hiring manager and team rounds of 45 to 60 minutes (all Comcast roles)",
    "Hiring manager",
    "Behavior, background and one project in depth"
   ],
   [
    "Technical rounds",
    "Comcast data engineers (many reports from outside the US): SQL and Python problems, PySpark, window functions, ETL, data warehousing and project talk; a Chennai report names joins and slowly changing dimension types; Philadelphia added live coding, a project walkthrough and a case study. FreeWheel software engineers: LeetCode-medium problems (2026); 15 minutes of C++ basics, a 45-minute problem and a 1-hour system design (2026); introductions about the company's business, then coding and debugging questions (2022 phone screen)",
    "Engineers",
    "SQL, Python, Spark, coding, debugging, design"
   ],
   [
    "Final round",
    "Prep sites describe a final round with data warehousing; the 2025 guide describes a phone screen, a take-home and an onsite, with database design and Python among the topics; not verified, and the guides were not read",
    "Not reported",
    "Data warehousing"
   ]
  ]
 },
 "ask": [
  "The log application was rewritten in Scala. Is new pipeline work in Scala, PySpark or both?",
  "The posting names Databricks and also Teradata and minIO. Which platforms does the Buyer Cloud data team use day to day?",
  "Delivery became exactly-once most of the time. Where does it still fall back to at-least-once, and how do customers handle duplicates in their logs?",
  "FreeWheel launched an MCP server and Intelligence tools in March 2026. Does the Buyer Cloud data platform feed them, and what data products come next?",
  "What does \"nights and weekends as necessary\" mean in practice: an on-call rotation, how often, and is it paid? And how many days a week is the team in the Reston office?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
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
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-blocks"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-slow"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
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
    "ind-ad"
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
    "langs"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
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
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-video"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "objstore"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-ctv"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ]
  }
 ]
};
