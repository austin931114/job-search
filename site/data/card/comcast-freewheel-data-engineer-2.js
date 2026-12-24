// Written by tools/card-digest.js from career-data/interview-prep/comcast-freewheel-data-engineer-2.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["comcast-freewheel-data-engineer-2"] = {
 "id": "comcast-freewheel-data-engineer-2",
 "employer": "Comcast (FreeWheel)",
 "title": "Data Engineer 2, Reston, VA",
 "tracker": 5,
 "score": "4.0",
 "status": "Applied",
 "job": "data-eng",
 "line": "from FreeWheel reports (2017 and 2018) and Comcast data engineer reports [candidate reports only]: an online test (HackerRank in the FreeWheel reports) or possibly a take-home, a recruiter or HR call (the order varies), a hiring manager talk with a project walkthrough, then SQL, Python and Spark rounds, sometimes system design; about 2 to 4 weeks.",
 "risk": "the first screen is likely a timed test with SQL and one or two algorithm problems, the kind of test you find hardest: ask the recruiter which test comes, then practice SQL window functions first and a short set of easy to medium problems in Python.",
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
  "lead": "Typical: two to four or more rounds after the first test, sometimes with system design; about 2 to 3 weeks in a 2024-03-05 reply to a Blind thread on Comcast data engineer interviews, 4 weeks for a Philadelphia Lead Data Engineer (January 2024), and four rounds over about three weeks in another Comcast data engineer report, which one 2026-12-23 summary credits to an aggregator site rather than Glassdoor (as of 2026-12-23) [candidate reports only; 2024 sources, older or undated]. No report covers FreeWheel data engineers after 2018, so the steps come from FreeWheel engineering and Comcast data engineering reports.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "Changed on 2026-12-23: row 1 said the 2017 test had one easy, one hard and one SQL task. Two search summaries of the same review now disagree (medium in one, tough in the other), so it now reads one medium or hard. Row 1 also adds the take-home: Interview Query's 2025 guide, seen only through search summaries, describes one instead of an online test. That is a prep site that was not read, so it is weak; ask the recruiter.",
   "Corrected on 2026-12-23 (review): row 1 said Comcast data engineer reviews rate HackerRank easy to medium (30 to 60 minutes) in one and medium to hard in another. Four new search summaries found neither rating. The 30 to 60 minute item is a written first round in a Chennai review whose role is not shown, and the HackerRank-first Comcast loop is the Philadelphia Lead Data Engineer page (January 2024, 4 weeks), although one summary gives the same steps (HackerRank, a behavioral hiring manager talk, then live coding, a project walkthrough and a case study) for a 2020 data scientist. Rows 3 and 4's Philadelphia details come from that page. One summary also says the 2025 guide's take-home is a presentation on a technical topic, followed by one-on-one meetings with leads and managers, and a fourth says the guide lists only topics. Ask the recruiter.",
   "HireVue: third-party guides say Comcast's first interview is often a HireVue recorded video. That is about Comcast in general, not FreeWheel, and earlier local research found nothing on HireVue at Comcast, so it is weak.",
   "Comcast's careers FAQ (read in full): no process for experienced hires. Assessments appear only as a stage where accommodations apply; the accommodations listed include extended time, breaks between questions, interpreters, scribes or readers, text-based interviews and special equipment. The only advice is to read the job description. Comcast does not hire through messaging apps and never asks candidates for payment (as of 2026-12-23).",
   "The job record shows the posting open: posted 2026-12-14, end date 2027-01-15 (as of 2026-12-23)."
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
   ],
   "why": "SQL is in every reported round and in the test."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "one or two algorithm problems in the test, the main risk."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "older reports name a HackerRank test, and Comcast's FAQ confirms assessments; ask which test comes."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "HackerRank is the platform in the 2017 and 2018 FreeWheel reports and in a 2024 Comcast Lead Data Engineer report."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python and PySpark data problems."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "the posting names code reviews, and a 2022 FreeWheel software engineer screen had debugging questions."
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ],
   "why": "streaming is the first duty and your biggest gap."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "real-time and batch log delivery, reruns and late rows; the ETL optimization question."
  },
  {
   "tier": "more",
   "ids": [
    "design-blocks"
   ],
   "why": "Kafka and Kinesis are named; duplicates and exactly-once delivery."
  },
  {
   "tier": "more",
   "ids": [
    "db-slow"
   ],
   "why": "stored procedures and query tuning are named."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "data quality through ingestion, processing and loading is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Redshift, Databricks and data warehouses are named, and Comcast data engineer reviews ask about warehousing."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "data modeling techniques are required, and a Comcast report names slowly changing dimension types."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "system design appears in some reports."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "a project walkthrough, end to end, is reported in the technical and hiring manager rounds."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the hiring manager round is reported, with one project in depth."
  },
  {
   "tier": "more",
   "ids": [
    "adtech"
   ],
   "why": "the platform's data is ad events from a demand-side platform, and ad tech is new to you."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ],
   "why": "the posting names the programmatic ecosystem and compliance with industry regulations; this subject covers who keeps which fee, the privacy strings each ad request carries, and the 2026 Google remedy, with a one-sentence answer for FreeWheel."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "monitoring and troubleshooting pipelines is a duty."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Databricks, Teradata, Redshift and minIO are named and not on your CV."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "Java and Scala are named, and \"Java or Scala?\" is a likely question; Python is accepted."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "named in the second duty list."
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ],
   "why": "streaming questions past your experience."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "\"Why data engineering?\""
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "only an unread 2025 prep guide describes a take-home; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "oa-video"
   ],
   "why": "third-party guides say Comcast's first interview is often a HireVue video (all Comcast roles); no FreeWheel report has one."
  },
  {
   "tier": "less",
   "ids": [
    "objstore"
   ],
   "why": "minIO, the on-premises object store in the posting's second duty list, and pointing S3 tools at it. Low priority."
  },
  {
   "tier": "less",
   "ids": [
    "ind-ctv"
   ],
   "why": "what TV ads look like in the data: quartile events, ad pods and server-side insertion, behind the ad events this team processes."
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ],
   "why": "only its data governance part fits: an owner, a catalog entry and checks before a new source goes live, and one line on lineage."
  }
 ],
 "missing": [
  "Data lineage: tracing a wrong number back through every job that touched it, and finding what a change breaks downstream. Named in the posting; the site gives lineage a few lines.",
  "Reading a Spark job in Scala, the language of the team's log application. Low priority, since the posting accepts Python.",
  "Teradata, the on-premises warehouse in the posting's second duty list."
 ]
};
