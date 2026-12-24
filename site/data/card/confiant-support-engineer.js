// Written by tools/card-digest.js from career-data/interview-prep/confiant-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["confiant-support-engineer"] = {
 "id": "confiant-support-engineer",
 "employer": "Confiant",
 "title": "Support Engineer",
 "tracker": 73,
 "score": "3.7",
 "status": "Applied",
 "job": "support",
 "line": "no report covers a Confiant support role, so every step is inferred from the posting: a recruiter screen, a hiring manager from Customer Operations, a practical investigation (a redirect, a HAR file, ad markup), a written update, a product demo or whiteboard, perhaps a talk with Security (inferred); engineering reports give about four weeks to six months, with no offer in any of them [candidate reports only].",
 "risk": "ad operations or ad tech experience is required and missing from your CV: learn how a header-bidding auction and a forced redirect work, practice one HAR walkthrough in Chrome DevTools, and say plainly that ad tech is new to you.",
 "first": [
  "adtech",
  "ind-ad",
  "browser"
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
  "lead": "Typical: not reported for support. Glassdoor snippets give six months (a Jr Engineer, May 2024) and about four weeks (role not shown, May 2025); the third, a Detection Engineer (October 2023), applied online and rated the interview easy; none of the three got an offer (as of 2026-12-23) [candidate reports only]. No report covers this title or any support role, so every step below is [inferred from JD].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Not reported",
    "Recruiter",
    "Background, level III or IV, time zone, on-call"
   ],
   [
    "Hiring manager",
    "Not reported",
    "A manager from Customer Operations",
    "Support experience, the queue, incidents"
   ],
   [
    "Practical exercise",
    "Not reported; live or take-home: reproduce a malvertising redirect, read a HAR file and ad markup, judge a flagged creative",
    "Team members",
    "Investigation and judgment"
   ],
   [
    "Written update",
    "Not reported; a customer or incident update",
    "Not reported",
    "Clear, calm writing"
   ],
   [
    "Demo or whiteboard",
    "The posting asks that you can demonstrate and whiteboard Confiant's products; the format is not reported",
    "Not reported",
    "Explaining the product"
   ],
   [
    "Talk with Security",
    "Possible, since the posting names Security as the escalation partner",
    "Security team",
    "Security judgment"
   ]
  ],
  "notes": [
   "AI in hiring: Confiant may use AI and machine learning tools to help screen applications against the job's criteria; people review, and the tools make no decisions. A New York City notice gives residents 10 business days to decide whether to go on (as of 2026-12-22).",
   "On 2026-12-23 this was the only job on Confiant's job board, published 2026-12-21, in Customer Operations, team Technical Escalations."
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
    "adtech"
   ],
   "why": "ad tech is required and your biggest gap; it covers the auction, header bidding, VAST and impression counts that differ."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ],
   "why": "the posting requires ad tech experience and staying current with malvertising and industry trends; this subject gives Confiant's malvertising rate for 2025, a practice answer on a forced redirect, who keeps which fee, and the privacy strings each ad request carries."
  },
  {
   "tier": "more",
   "ids": [
    "browser"
   ],
   "why": "DevTools and HAR analysis are required, and both are gaps."
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ],
   "why": "reading ad tags and iframes in DevTools, and in-app SDK ad debugging with Charles, a nice to have in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ],
   "why": "redirects are status codes and headers."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "reproducing a report step by step."
  },
  {
   "tier": "more",
   "ids": [
    "patterns"
   ],
   "why": "cloaked ads show up only for some users and places."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "live malvertising incidents and timely updates."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "a high-volume queue and clear updates during live incidents are required."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "root causes for non-technical publishers."
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ],
   "why": "false-positive disputes and calm judgment during escalations are named."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "excellent written communication is required; the written incident update."
  },
  {
   "tier": "more",
   "ids": [
    "demo"
   ],
   "why": "the posting asks for a product demo or whiteboard."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Google Ad Manager, Prebid.js and APS are named and new to you."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "Python or PHP scripting and regular expressions for blocklists are nice to haves."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "basic SQL for discrepancy analysis is a nice to have."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "debugging with Claude is a nice to have."
  },
  {
   "tier": "more",
   "ids": [
    "websec"
   ],
   "why": "security concepts are a nice to have; this covers web app attacks such as XSS, not ad attacks."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "a gap is that you have never held a support desk title."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ],
   "why": "a likely way to test the escalation work; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ],
   "why": "Confiant sells security, and this subject explains how security vendors keep customers (trust, fast fixes and proof); the posting's security items (malware, phishing, cloaking, redirects) are attacks it does not teach, and the posting names none of its audits or flaw lists; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ],
   "why": "how support loops usually run, since Confiant publishes none."
  }
 ],
 "missing": [
  "Malvertising and ad security, narrowed on 2026-12-23: `ind-ad` now gives Confiant's malvertising rate for 2025, the sessions that forced redirects hijacked that year, and one practice answer on handling a forced redirect. Still missing: how forced redirects, scareware, scam and prohibited creatives and cloaking work, and reproducing a report across device, browser, location and network: no subject teaches it; no match for cloaking or scareware (`websec` covers attacks on web apps).",
  "Tracing a redirect chain through ad tags and creative JavaScript to the creative, narrowed on 2026-12-23: Proxy and SDK debugging on web and mobile (`proxy-debug`) now covers iframes and their frame context in DevTools, reading an ad tag in Elements, DOM change breakpoints and the Network Initiator column, and `ind-ad`'s practice answer names the step, but no subject shows how to follow the chain from the ad markup to the creative.",
  "Creative review as trust and safety work: blocking rules, false-positive and false-negative disputes with platforms, consistent decisions: no match (`ml` covers precision and recall only as model metrics).",
  "Buy-side transparency: buyers.json and the DemandChain object that Confiant asks DSPs to adopt: no match for either (`adtech` covers sellers.json only)."
 ]
};
