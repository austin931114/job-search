// Written by tools/card-digest.js from career-data/interview-prep/confiant-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["confiant-support-engineer"] = {
 "first": [
  "ind-ad",
  "browser",
  "proxy-debug"
 ],
 "short": [
  "The evidence is thin. Confiant publishes no interview process and no list of values. The only three reports are Glassdoor snippets for engineering roles, all negative in tone, none for support, and none of the three got an offer. A second search in English and Mandarin found nothing more. Every step and question below is [inferred from JD].",
  "What decides it: the practical work the posting describes. Practice one written walkthrough of a redirect investigation: the ad markup, the network waterfall in a HAR file (a saved recording of every request a page made), the redirect chain, the root cause and the customer update [inferred from JD]. Report 073 says to practice reading a HAR file in Chrome DevTools before the interview.",
  "The biggest gap: ad operations or ad tech (required, missing), with DevTools and HAR analysis also missing from your CV. Honest answer: \"Ad tech is new to me. I know how a header-bidding auction runs: Prebid, the SSP, the DSP and the ad server.\" Say the second sentence only after you have studied it; report 073 advises saying plainly that ad tech is new and showing you can learn it fast.",
  "For \"why us\": Confiant's own security research. With Citizen Lab it traced ads aimed at Al Jazeera staff that were meant to install Candiru spyware, which Confiant calls the first documented chain from an ad to on-device malware (2026-12-11). Tie it to your CrowdStrike work: a threat classifier and a database of normalized CVE data.",
  "Level and pay: hiring is at Support Engineer III ($85,000 to $160,000) or IV ($100,000 to $180,000), the two pay tiers on the posting (as of 2026-12-23). Report 073 says aim for III, and expects an offer in the lower half of III. The form had no salary question; decide your number before the first call.",
  "Contact may be slow: older Glassdoor reports describe a six-month process (a Jr Engineer, May 2024) and being ignored (a Detection Engineer, October 2023) [candidate reports only, 2 of 3, read as search summaries]. A polite follow-up after one or two weeks of silence is reasonable. Corrected on 2026-12-23 (review): added the roles and dates the rule requires."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Not reported",
    "Recruiter",
    "Background, level III or IV, time zone, on-call",
    "Not reported"
   ],
   [
    "Hiring manager",
    "Not reported",
    "A manager from Customer Operations",
    "Support experience, the queue, incidents",
    "Not reported"
   ],
   [
    "Practical exercise",
    "Not reported; live or take-home: reproduce a malvertising redirect, read a HAR file and ad markup, judge a flagged creative",
    "Team members",
    "Investigation and judgment",
    "Not reported"
   ],
   [
    "Written update",
    "Not reported; a customer or incident update",
    "Not reported",
    "Clear, calm writing",
    "Not reported"
   ],
   [
    "Demo or whiteboard",
    "The posting asks that you can demonstrate and whiteboard Confiant's products; the format is not reported",
    "Not reported",
    "Explaining the product",
    "Not reported"
   ],
   [
    "Talk with Security",
    "Possible, since the posting names Security as the escalation partner",
    "Security team",
    "Security judgment",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "During the Discover-Tech case, how did Technical Escalations work with Security Research and with the affected publishers?",
  "SourTrade cloaks itself and assembles its payload in the browser. How does the team reproduce a cloaked redirect that a publisher reports: devices, locations, VPNs, emulators?",
  "A platform customer says most cases are now ad quality filter changes. What does the queue look like today by ticket type, and what are the response targets?",
  "How are blocking decisions and false-positive disputes kept consistent across analysts and platforms?",
  "The posting lists debugging with Claude as a plus. How does the team use AI in investigations, and what are the rules for customer data and creatives?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "browser"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-ctv"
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
    "method"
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
    "incident"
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
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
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
    "scripts"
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
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "websec"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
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
    "ind-sec"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ]
  }
 ]
};
