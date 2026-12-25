// Written by tools/card-digest.js from career-data/interview-prep/vultr-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vultr-forward-deployed-engineer"] = {
 "first": [
  "gpu",
  "rounds-support",
  "hw"
 ],
 "short": [
  "What the job is: despite the title, a 24/7 infrastructure shift job, not a software forward deployed job. A shift group gives Vultr's largest GPU customers an engineer within 5 minutes at any hour, watches GPU health, XID and ECC errors (GPU driver error codes and memory errors) and link flaps, and owns each issue to the end; the manager posting describes three shift groups, each led by two Senior FDEs (as of 2026-12-22 and 2026-12-23). Prepare with \"Support interviews, round by round\", not the forward deployed guide.",
  "What decides it: the fault walks a peer round is likely to use: a GPU throws XID errors, a node's fabric link keeps dropping, one node in a training job is slow. Say what you check, in what order, what you may do alone (drain or cordon a node, reboot a single node, open an RMA, run an approved runbook) and what needs the account's reliability engineer (CRE) to agree (as of 2026-12-23) [inferred from JD].",
  "The only reported content: in January 2026, four video interviews, no puzzles, and one listed question about a conflict you had with another engineer [candidate reports only] (search summary, read 2026-12-23). Your story bank still lists a coworker conflict story as needed (item 1), so write it now.",
  "The one exercise to practice: out loud, the first five minutes of \"one node in my training job is slow\", then the customer update you would post in their channel and the handoff note for the next shift [inferred from JD].",
  "Biggest gap and the answer: no hands-on GPU fleet, BMC/IPMI or InfiniBand work (report 100, section B). Say so, name what you are learning first (nvidia-smi and rocm-smi, DCGM health checks, XID codes), and lean on what the posting also asks for: Linux, Kubernetes node handling, Python or Bash, and clear writing in live chat channels (as of 2026-12-23).",
  "Shifts, place and pay (live feed, 2026-12-23): still listed, remote in the United States; five fixed 8-hour shifts a week with weekends on a rotating pattern, as a day, evening or night shift; evening and night shifts cover overnight US hours, and this posting does not say which shift it is. Pay is $135,000 to $150,000; the tracker and report 100 still say $135,000 to $160,000 (as of 2026-12-23 and 2026-12-22). Ask for the range first and give a narrow range inside it (\"The pay question, Virginia's pay law and market pay\").",
  "Best \"why us\" fact: on 2026-09-30 HPE announced a $1.2 billion order from Vultr for AMD Helios racks, HPE's first Helios order, with CEO J.J. Kardwell quoted (as of 2026-09-30). The 50 MW Ohio cluster of AMD MI355X GPUs was announced on 2025-12-02 for early 2026 (as of 2025-12-02); no 2026 source found says it is live, so ask rather than assume.",
  "Your other Vultr applications: the Technical Program Manager role (row 26, card vultr-technical-program-manager-dc-architecture.md) is Applied; the Customer Reliability Engineer role (row 190) is held, because Vultr's form allows at most 2 applications in any 30 days (as of 2026-12-23). Have an answer ready if asked which role comes first."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter",
    "Video, Zoom or Google Meet; length not reported",
    "Company recruiter",
    "Shift fit, pay, location"
   ],
   [
    "Peer interview",
    "Video; no puzzles",
    "A peer engineer",
    "Technical depth"
   ],
   [
    "Hiring manager",
    "Video",
    "Hiring manager",
    "Not reported; one listed question on a conflict with another engineer"
   ],
   [
    "Director",
    "Video",
    "A director",
    "Not reported"
   ],
   [
    "Online test, lab or take-home",
    "Not reported",
    "None",
    "None",
    "Not reported"
   ],
   [
    "Background check",
    "Only after an accepted offer",
    "None",
    "Not a test"
   ]
  ]
 },
 "ask": [
  "\"Which shift is this opening, day, evening or night, and what hours in Eastern time? How often does the weekend rotation come around?\"",
  "\"How many strategic accounts does one shift cover, and what does a quiet shift look like?\"",
  "\"Beyond drain, cordon, single-node reboot, RMA and approved runbooks, where is the line that needs the CRE's agreement, and how is it written down?\"",
  "\"Which platforms and fabrics are most common in the fleet now, NVIDIA HGX or AMD Instinct, InfiniBand or RoCE? What does onboarding look like for someone strong on Linux and Kubernetes but new to GPU fleet operations?\"",
  "\"The manager posting names response time, MTTR and proactive detection. Which matters most for an FDE in the first six months, and what is the path to Senior FDE or CRE?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-support"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gpu"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hw"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "k8s-bad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "boot",
    "load",
    "linux-logs",
    "linux-net"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "open",
    "dns",
    "tcp",
    "ip",
    "net-tools",
    "hybrid"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "postmortem",
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "monitoring",
    "scripts",
    "limit"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "angry",
    "roleplay",
    "dc-power",
    "hw-safety",
    "ready"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "project",
    "why",
    "recruiter",
    "questions",
    "hire-pay",
    "rounds-fde"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ship-data"
   ]
  },
  {
   "tier": "skip",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};
