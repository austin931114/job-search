// Role profile: Data center technician. Carried over from technician-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "dc-tech",
  "order": 7,
  "blurb": "Data center technician and server break-fix roles.",
  "name": "Data center technician",
  "short": "DC technician",
  "testWord": "interview",
  "title": "Data center technician interview practice",
  "lead": "Practice for entry-level server break-fix and data center technician interviews in Northern Virginia, such as the EZSVS USA Server Break-Fix Technician role in Ashburn. All questions and scenarios here are original and written from public vendor manuals, standards and regulations. None come from any employer's interview.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 4 hours",
    "less": "About 1 hour 15 minutes, if you have time"
  },
  "quizTitle": "Quiz",
  "quizLead": "Practice for the technical screen and the hardware questions of a data center technician or server break-fix interview. These are original practice questions written from vendor service manuals, standards, and official documentation. They are not any employer's questions.",
  "mandarin": true,
  "topics": [
    {
      "id": "hardware",
      "name": "Server hardware and parts",
      "tier": "more",
      "minutes": 40,
      "guide": "dct-hw"
    },
    {
      "id": "diag",
      "name": "Fault diagnosis",
      "tier": "more",
      "minutes": 40,
      "guide": "dct-diag"
    },
    {
      "id": "safety",
      "name": "Safety and procedure",
      "tier": "more",
      "minutes": 30,
      "guide": "dct-safe"
    },
    {
      "id": "storage",
      "name": "Drives and RAID",
      "tier": "more",
      "minutes": 30,
      "guide": "dct-stor"
    },
    {
      "id": "rack",
      "name": "Rack, power, and cabling",
      "tier": "more",
      "minutes": 40,
      "guide": "dct-rack"
    },
    {
      "id": "linuxnet",
      "name": "Linux and network commands",
      "tier": "more",
      "minutes": 20,
      "guide": "dct-cli"
    }
  ],
  "related": [
    "linux",
    "networking",
    "power",
    "cooling",
    "capacity",
    "datacenter"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list and stop when you run out of time. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide section only for what you missed. You have no hands-on hardware experience, so the guide diagrams of server internals and the rack matter more for you than for most candidates.",
  "plan": [
    {
      "key": "hw",
      "tier": "more",
      "minutes": 40,
      "name": "Server hardware and parts",
      "why": "Every posting asks for basic knowledge of server components. Learn what is inside a 2U server, which parts are hot-swap, and how a DIMM, drive, fan and power supply are replaced.",
      "links": [
        [
          "Terms",
          "terms.html?topic=hardware&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=hardware&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-hw"
        ]
      ],
      "topics": [
        "hardware"
      ]
    },
    {
      "key": "diag",
      "tier": "more",
      "minutes": 40,
      "name": "Fault diagnosis",
      "why": "Break-fix work starts from LEDs and the BMC event log. Learn to read them, and the troubleshooting order CompTIA teaches.",
      "links": [
        [
          "Terms",
          "terms.html?topic=diag&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=diag&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-diag"
        ]
      ],
      "topics": [
        "diag"
      ]
    },
    {
      "key": "safe",
      "tier": "more",
      "minutes": 30,
      "name": "Safety and procedure",
      "why": "Postings name safety culture, lifting limits and following procedures. Uptime Institute reports that failure to follow procedures is the top human-error cause of outages.",
      "links": [
        [
          "Terms",
          "terms.html?topic=safety&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=safety&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-safe"
        ]
      ],
      "topics": [
        "safety"
      ]
    },
    {
      "key": "stor",
      "tier": "more",
      "minutes": 30,
      "name": "Drives and RAID",
      "why": "Drive swaps are the most common break-fix job. Know RAID 0, 1, 5, 6 and 10, and why a wrong pull from a degraded array is the costliest mistake.",
      "links": [
        [
          "Terms",
          "terms.html?topic=storage&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=storage&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-stor"
        ]
      ],
      "topics": [
        "storage"
      ]
    },
    {
      "key": "rack",
      "tier": "more",
      "minutes": 40,
      "name": "Rack, power, and cabling",
      "why": "The expired 2024 EZSVS posting asked for optical communication and listed power and airflow knowledge as an asset. Learn rack units, A and B feeds, blanking panels, fiber types and fiber cleaning.",
      "links": [
        [
          "Terms",
          "terms.html?topic=rack&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=rack&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-rack"
        ]
      ],
      "topics": [
        "rack"
      ]
    },
    {
      "key": "sim",
      "tier": "more",
      "minutes": 40,
      "name": "Scenarios",
      "why": "Interviewers ask \"what would you do if\". Practice reading a log, putting replacement steps in order, and choosing the safe action.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=judge,mc,rank"
        ]
      ],
      "types": [
        "judge",
        "mc",
        "rank"
      ]
    },
    {
      "key": "bh",
      "tier": "more",
      "minutes": 30,
      "name": "Behavioral drill",
      "why": "About half of a typical process is behavioral. Draft one true story for each of the first six prompts, out loud, in English. Practice the \"why this job\" answer in Mandarin too, since the role prefers Mandarin.",
      "links": [
        [
          "Practice",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "cli",
      "tier": "more",
      "minutes": 20,
      "name": "Linux and network commands",
      "why": "Your strongest area. A quick pass on the crash cart commands: <code>ip link</code>, <code>ethtool</code>, <code>lsblk</code>, <code>lspci</code>, <code>ipmitool</code>.",
      "links": [
        [
          "Terms",
          "terms.html?topic=linuxnet&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=linuxnet&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dct-cli"
        ]
      ],
      "topics": [
        "linuxnet"
      ]
    },
    {
      "key": "write",
      "tier": "less",
      "minutes": 20,
      "name": "Handover note and work log",
      "why": "Written handover and ticket notes are daily work on 12-hour shifts. Write one of each and compare with the model.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=write"
        ]
      ],
      "types": [
        "write"
      ]
    },
    {
      "key": "zh",
      "tier": "less",
      "minutes": 20,
      "name": "Mandarin terms",
      "why": "Turn on \"Mandarin recall\" on the terms page and say each term in Chinese before you reveal it. Vendors differ: Lenovo says 电源模块 and Dell 电源设备单元 for a power supply.",
      "links": [
        [
          "Terms",
          "terms.html"
        ]
      ]
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 15,
      "name": "Before the interview: redo your misses",
      "why": "Do this last, a few hours after the quizzes. Then go through the interview-day checklist.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=hardware,diag,safety,storage,rack,linuxnet&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "hardware",
        "diag",
        "safety",
        "storage",
        "rack",
        "linuxnet"
      ],
      "missed": true
    }
  ],
  "skip": [
    "<b>A CompTIA certification before applying.</b> The expired 2024 EZSVS posting listed A+ and CCNA as an asset, not a requirement. The study guide uses the A+ and Server+ objectives as a topic map only.",
    "<b>Electrical theory.</b> Technicians are not qualified electrical workers. Know where your scope ends.",
    "<b>The background</b> at the bottom of this page."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Know the posting: shift pattern (often 12 hours, nights and weekends), lifting limit, site location, and pay range.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Have two true stories ready: one where you followed a procedure carefully, one where you owned a mistake.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Say plainly that you have no hands-on hardware experience, then show what you studied and how fast you learn.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For \"what would you do\" questions, say the order: confirm the target, read the evidence, follow the procedure, stop and ask if it does not match, verify, document.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Never guess about electrical work: say it goes to a qualified electrician.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Be ready to answer in Mandarin if asked, including the names of common parts.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Wear closed shoes if a site tour or hands-on test is possible. No hands-on test was found in the research, but it is possible.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Ask your own questions: shift schedule, training period, which server vendors they support.</span></label>\n  </div>",
  "background": "<p class=\"muted\">Why the plan is in this order, and where the facts come from. Full notes: <code>research/15-datacenter-technician-hiring.md</code>.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What hiring looks like</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Employer</th><th>What is known</th><th>Source</th></tr>\n      <tr><td>EZSVS USA</td><td>Singapore-based data center lifecycle services firm with a US office in Sterling, VA. Its careers page lists no hiring steps. An expired 2024 Sterling technician posting: 12-hour shifts, from $66,913 a year, A+ and CCNA an asset, \"Fluent English is required. Mandarin is preferred.\" The two current postings named for this track were not found online.</td><td><span class=\"tag src-amazon\">Employer page</span> <span class=\"tag src-advice\">Job mirror</span></td></tr>\n      <tr><td>AWS</td><td>Hiring page lists online application, assessments, phone screening, interview loop. An Ashburn technician posting: lift up to 40 lb, group lift above that, 24/7 shifts.</td><td><span class=\"tag src-amazon\">Employer page</span></td></tr>\n      <tr><td>Microsoft</td><td>Entry posting: high school diploma plus basic computer hardware knowledge, 25 lb unassisted lift, 12-hour shifts, background checks.</td><td><span class=\"tag src-advice\">Job mirror</span></td></tr>\n      <tr><td>Google</td><td>Reston posting: component-level repair, about 1 year preferred, 50 lb lift.</td><td><span class=\"tag src-advice\">Job mirror</span></td></tr>\n      <tr><td>Candidate reports</td><td>Counted in December 2026: a troubleshooting scenario in 8 to 10 reports, behavioral questions in 8 or more, Linux in 5 to 8, server parts in 4 to 5, then RAID, DNS and DHCP, fiber, networking and power in about 3 each. Safety came up once. No report describes a hands-on test.</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n    </table></div>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">Why this order</h3>\n    <ul>\n      <li><b>Hardware, diagnosis and safety first.</b> Every posting read asks for hardware basics and safe work, and these are your gaps.</li>\n      <li><b>Scenarios and behavior before Linux.</b> You already know Linux and networking from data engineering work; the new skill is the technician's judgment.</li>\n      <li><b>Test yourself, do not reread.</b> Practice testing beats rereading in many studies. Each topic ends in its quiz.</li>\n      <li>The times are a judgment, not a measured result. No employer publishes a pass mark.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How to get feedback</h3>\n    <ul>\n      <li><b>In the page.</b> Every quiz answer explains why and links the source. Every scenario choice shows a reason. Written notes are checked against a list and shown next to a model answer.</li>\n      <li><b>From Claude.</b> Each page has a \"Copy for Claude\" button. Paste the result into a Claude session and ask for feedback or more questions.</li>\n      <li><b>Progress</b> is saved in this browser only. Nothing is sent anywhere.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written on 2026-12-16. It is not affiliated with EZSVS, AWS, Microsoft, Google, Lenovo, Dell, HPE, Supermicro, CompTIA or any other employer or vendor, and contains no interview or exam content from any of them. The facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Original scenarios for a server break-fix and data center technician role: diagnose a fault from a log excerpt or a symptom list, put the steps of a part replacement in order, make a safety judgment, and write a shift handover note. These are not any employer's questions.",
  "scenarioTypes": {
    "mc": "Fault diagnosis",
    "rank": "Put the steps in order",
    "judge": "Safety and judgment: most and least effective",
    "write": "Shift handover note"
  },
  "scenarioTiers": {
    "mc": "more",
    "rank": "more",
    "judge": "more",
    "write": "less"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioHow": "<p>Each choice shows a reason after you submit, and most items link to the manual, standard, or regulation the reason comes from. The reasons follow six working rules. Each rule is stated in vendor service manuals, in OSHA or ESD Association guidance, or in operators' own descriptions of the job. The study guide gives the sources.</p>\n<ol>\n<li>Confirm the target before you touch it: hostname or serial number, rack, U position, slot. Use the locate LED.</li>\n<li>Read the evidence first: the ticket, the event log, the LEDs. Replace the part the evidence names, not the part that is easiest to reach.</li>\n<li>Follow the documented procedure step by step. If the hardware does not match the procedure, stop and ask.</li>\n<li>Safety comes before speed: ESD protection, power state, lifting limits, and no work on electrical gear you are not qualified for.</li>\n<li>Change one thing at a time, and verify after the change: LEDs, the event log, the operating system.</li>\n<li>Write down what you did: parts and serial numbers out and in, the result, and what is still open for the next shift.</li>\n</ol>\n<p class=\"muted small\">No employer publishes how it scores a hands-on test or a scenario question. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "old": {
    "dir": "technician-prep",
    "key": "technicianPrep.v1",
    "prefix": "dct"
  }
});
