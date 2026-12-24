// Written by tools/card-digest.js from career-data/interview-prep/nebius-logistics-planning-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["nebius-logistics-planning-specialist"] = {
 "id": "nebius-logistics-planning-specialist",
 "employer": "Nebius",
 "title": "Logistics Planning Specialist",
 "tracker": 97,
 "score": "3.2",
 "status": "Applied",
 "job": "logistics",
 "line": "application, then a recruiter call (about 30 minutes for engineers; raise location and remote needs here), several one-hour Zoom interviews whose number depends on the role, and a final meeting with a team leader or heads of teams, with contact within a week after the interviews; these are Nebius's published steps for engineers, and technical-role reports (dates not shown) give 5 weeks to 2 months [inferred for this job; no report for any Nebius logistics job].",
 "risk": "the job's base is not stated, so if the recruiter ties it to a site or office outside Northern Virginia, it fails your location rule; settle that in the first call.",
 "first": [
  "dc-forecast",
  "dc-supply",
  "excel"
 ],
 "short": [
  "First, settle the location (see the header). Ask in the recruiter call, which is where Nebius wants remote needs raised (as of 2026-12-23).",
  "Pay and the AI rule: $30 to $40 an hour, about $62,400 to $83,200 a year at 2,080 hours (as of 2026-12-21). Nebius bars AI tools and outside help in phone screens, interviews and take-home assessments unless it says otherwise, may ask you to explain or reproduce your work, and says breaking the rule may remove you from the process (as of 2026-12-23).",
  "What decides it: whether you can keep one plan that joins demand (site, item family, quantity, required-on-site date, priority) with supply (shipments, ETAs, vendor confirmations), publish a rolling 2 to 8 week delivery forecast by site and week, and chase every gap until it closes. The Planning Manager decides; the specialist owns data quality within an assigned region, lane or group of projects (as of 2026-12-23).",
  "The one thing to practice: a small Excel planning sheet with demand lines and required-on-site dates, shipment lines with ETAs, a weekly forecast by site, a gap list sorted into no supply, late ETA, quantity mismatch and missing confirmation, and one forecast accuracy number. The posting requires advanced Excel with pivot tables and VLOOKUP or XLOOKUP; the site's delivery forecast subject was built from this posting.",
  "Biggest gap, with an honest answer: no logistics planning, international shipping, ERP or TMS work (report 097). Say: \"Logistics planning is new to me. I own data quality for a living: I found why a pipeline lost rows and got every row read, and I build the dashboards people plan from. I would learn your lanes, lead times and tools first.\"",
  "Why Nebius: it is building fast in the US, with more than 4 GW of power contracted and 5 GW expected by the end of 2026, new owned sites in Missouri and Alabama from 2027, and colocation dates that slipped into 2027, as in New Jersey (as of 2026-11-12); this job keeps deliveries in step with those dates [inferred from JD]."
 ],
 "steps": {
  "lead": "Typical, for engineers only: a reply within three business days, a recruiter call, several one-hour interviews on Zoom (the number depends on the role), a final meeting with a team leader or heads of teams, then the offer, with contact within a week after the interviews (as of 2026-12-23). Reports for technical roles, cited second-hand: recruiter, hiring manager, technical interview, another department head, onsite final; 5 weeks to 2 months (dates not shown) [candidate reports only]. Nebius's engineering interviews page adds that the recruiter call lasts about 30 minutes and needs no preparation, and that one of the last stages is a 90-minute deep dive on a project you worked on; it covers engineering roles only (as of 2026-12-23). No report covers this title or any Nebius logistics job.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter call",
    "Call with a talent acquisition specialist or sourcer; length not given for this job; about 30 minutes for engineers",
    "Recruiter",
    "Background, motivation, location and remote needs"
   ],
   [
    "Online test",
    "not reported for jobs outside engineering",
    "",
    ""
   ],
   [
    "Interviews with the team",
    "Several one-hour Zoom interviews; the number depends on the role",
    "Likely the Planning Manager and logistics leads [inferred from JD]",
    "Planning method, Excel, tools, communication"
   ],
   [
    "Take-home or practical task",
    "not reported",
    "",
    ""
   ],
   [
    "Final meeting",
    "With a team leader or heads of teams",
    "Team leader or department head",
    "Fit and ownership"
   ],
   [
    "Offer",
    "Discussed by the recruiter and the team lead; probation of 2 or 3 months",
    "Recruiter",
    ""
   ]
  ],
  "notes": []
 },
 "ask": [
  "The posting says \"United States\" with no city. Is the job remote, and if not, which site or office is home?",
  "Which scope would I own first: a region, a lane such as Taiwan to US, or a group of projects such as the New Jersey tranches or the Missouri build?",
  "Which planning tool is being introduced, and is it part of the NetSuite and TMS work in the logistics project office?",
  "How is delivery forecast accuracy measured today, and where is it now?",
  "When a colocation date moves, as in New Jersey, how do you re-plan hardware already on its way to that site?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "dc-forecast"
   ],
   "why": "the core of the job; the site's guide was built from this posting."
  },
  {
   "tier": "more",
   "ids": [
    "dc-supply"
   ],
   "why": "lead times per lane and mode, Incoterms, FOB and customs codes."
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ],
   "why": "advanced Excel is required."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "the specialist owns data quality."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "demand against PO data in ERP, forecast against actual."
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ],
   "why": "plan versus actual, open gaps, vendor confirmations."
  },
  {
   "tier": "more",
   "ids": [
    "mrp"
   ],
   "why": "shortages and what to do when a part runs short."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "the location and scope questions go here."
  },
  {
   "tier": "more",
   "ids": [
    "oa-ai"
   ],
   "why": "Nebius bars AI tools in screens, interviews and take-home work unless it says otherwise, and breaking the rule may end the process."
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ],
   "why": "the pay is hourly, $30 to $40, about $62,400 to $83,200 a year at 2,080 hours, so know the yearly figure before the recruiter asks."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "ownership and raising problems early."
  },
  {
   "tier": "more",
   "ids": [
    "freight"
   ],
   "why": "freight is a bonus skill in the posting; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "hw"
   ],
   "why": "GPU exposure is a bonus; know the item families you will plan."
  },
  {
   "tier": "more",
   "ids": [
    "gpu"
   ],
   "why": "GPU exposure is a bonus in the posting; what a GPU cluster build needs, and when a failed GPU goes back under RMA."
  },
  {
   "tier": "more",
   "ids": [
    "demand"
   ],
   "why": "the posting names forecast accuracy and a weekly supply-demand review; bias, MAD and the S&OP cycle."
  },
  {
   "tier": "less",
   "ids": [
    "vendors"
   ],
   "why": "OEM and ODM confirmations."
  },
  {
   "tier": "less",
   "ids": [
    "dc-build"
   ],
   "why": "why a late site moves hardware plans."
  },
  {
   "tier": "less",
   "ids": [
    "dc-capacity"
   ],
   "why": "site readiness and power."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-dc"
   ],
   "why": "the site's table has Nebius's published steps."
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools",
    "oa-ai"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "sc-case"
   ],
   "why": "the likely questions (a slipped ETA, an unconfirmed ship date) are short cases; work them in its order."
  },
  {
   "tier": "less",
   "ids": [
    "ind-dc"
   ],
   "why": "Nebius is in its table; the 2026 chip and metal tariffs touch customs, a bonus skill in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "logistics planning is new to you, and the pay is hourly."
  }
 ],
 "missing": [
  "Project44 shipment tracking and its ETA updates, named in the posting; export controls and licensing for GPU shipments, named in the logistics project manager posting (this posting's bonus list names customs and trade compliance; the site covers export rules only for ITAR in buyer postings); the logistics side of the RMA flow (returns of failed hardware), a demand source in the posting; slot booking and security pre-arrival information at sites. Now on the site: what a 3PL is and what to check before renewing one, and how a TMS records the carrier's status updates (the EDI 214 message), in Freight cost analysis; dock to stock time, defined and used as a first-month measure, in Supply chain cases out loud."
 ]
};
