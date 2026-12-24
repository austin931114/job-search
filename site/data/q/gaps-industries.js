// Quiz questions on the industry topics of research/52-gaps-industries-2026-12-23.md. Original questions written from the
// source in s; none is an employer's question. Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options),
// a (right option indexes), e (explanation), w (why each option is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "gi-vo-01",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "q": "Callers say the voice agent is slow to answer. Which single change most likely removes the most delay per reply?",
    "x": "One test call, median time per stage: silence wait before the turn ends 800 ms; final transcript 150 ms; model's first token 450 ms; first audio 120 ms; network and phone line 250 ms.",
    "o": [
      "Switch to a voice whose first audio arrives 40 ms sooner on every reply",
      "Replace the fixed silence wait with model-based end-of-turn detection",
      "Move to a larger model that writes better answers in fewer turns",
      "Capture the call audio at a higher sample rate for cleaner words"
    ],
    "a": [
      1
    ],
    "e": "The 800 ms silence wait is the largest part of the 1,770 ms gap, and a turn model that also judges whether the words sound finished can end most turns far sooner (Deepgram cites about 260 ms for Flux). The other changes save little or add delay.",
    "w": [
      "It saves at most 40 ms of a 1,770 ms gap.",
      "",
      "A larger model usually takes longer to its first token, so the gap grows.",
      "Phone audio usually arrives at 8 kHz, so a higher sampling rate adds no information and no speed."
    ],
    "s": "https://developers.deepgram.com/docs/flux/quickstart",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-01"
    ]
  },
  {
    "id": "gi-vo-02",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "q": "A bank's voice agent stops mid-sentence whenever a caller says 'okay' or 'mm-hm' while it reads a fee disclosure. What is the best first fix?",
    "o": [
      "Raise the turn timeout to 30 seconds so the caller can finish",
      "Switch speech to text to a larger model that hears more exactly",
      "Turn off interruptions for every call and turn",
      "List short acknowledgments as words that do not interrupt"
    ],
    "a": [
      3
    ],
    "e": "The agent treats a brief acknowledgment as an interruption. ElevenLabs, for example, lets you list up to 300 ignore terms such as 'okay', so 'Okay, got it!' does not stop the agent while 'Okay, wait' still can.",
    "w": [
      "The turn timeout is how long the agent waits in silence before prompting again; it does not decide what counts as an interruption.",
      "The words were heard correctly; the problem is that they count as an interruption.",
      "Callers could then never stop the agent, even when it misheard them; ElevenLabs keeps that for content that must be heard in full.",
      ""
    ],
    "s": "https://elevenlabs.io/docs/agents-platform/customization/conversation-flow",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-02"
    ]
  },
  {
    "id": "gi-vo-03",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "q": "What containment rate should you report?",
    "x": "Last week the AI agent took 10,000 calls and handed 3,800 to people. Of the 6,200 that ended without a person, 400 callers hung up in the middle, 900 called back about the same issue within 7 days, and the rest finished the task, as the order system confirms.",
    "o": [
      "62%",
      "58%",
      "49%",
      "38%"
    ],
    "a": [
      2
    ],
    "e": "Count a call as contained only if the task was done and verified and no repeat contact followed: 6,200 minus 400 minus 900 leaves 4,900, and 4,900 / 10,000 = 49%. NICE's own page counts honest containment this way.",
    "w": [
      "That counts every call that did not reach a person, including callers who gave up or called back.",
      "That removes the 400 who hung up but still counts the 900 who called back.",
      "",
      "That is the share handed to people (the handoff rate), not containment."
    ],
    "s": "https://www.nice.com/ai-virtual-agent-platform/virtual-agent-containment-rate",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-03"
    ]
  },
  {
    "id": "gi-vo-04",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions",
      "analyst",
      "support"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more",
      "support": "less"
    },
    "q": "A client wants average handle time in its billing queue down 20% without hurting customers. Which plan do you propose first?",
    "o": [
      "Show agents the reason and account from the IVR, and auto-draft notes",
      "Transfer every call that passes five minutes to a second-tier specialist team",
      "Route all billing calls to the five most experienced agents on the team",
      "Stop counting after-contact work as part of the handle time number"
    ],
    "a": [
      0
    ],
    "e": "Handle time is talk plus hold plus after-contact work. Passing what the IVR already collected cuts repeated questions and hold time, and drafted notes cut after-contact work, without rushing the customer.",
    "w": [
      "",
      "The transfer adds a second contact, moves the time instead of saving it, and raises repeat contacts.",
      "Five people cannot carry a whole queue, so waits and abandonment rise.",
      "That changes the definition, not the work, and breaks comparison with past months."
    ],
    "s": "https://docs.aws.amazon.com/connect/latest/adminguide/metrics-definitions.html",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-04"
    ]
  },
  {
    "id": "gi-vo-05",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A bank turns on Teams compliance recording for its traders with the default settings and a single recorder instance. The instance restarts for an update at 10 AM. What happens to calls, and what is the better design?",
    "o": [
      "Calls go on unrecorded; add an alert for recording gaps",
      "Teams keeps the audio and uploads it when the recorder returns",
      "New calls fail and live calls end; invite two recorders at once",
      "Only meetings stop; one-to-one calls are recorded by Teams itself"
    ],
    "a": [
      2
    ],
    "e": "By default the recorder is required before and during each call, so Teams cancels a call the recorder cannot join and ends one it leaves. Microsoft's answer is resiliency: two instances invited at once (ConcurrentInvitationCount 2) or a paired application.",
    "w": [
      "With the defaults, Teams does not let a call that needs recording go on without the recorder.",
      "Compliance recording is live capture by the recorder bot; with the defaults, Teams cancels or ends the call instead.",
      "",
      "Compliance recording uses certified third-party recorders for calls and meetings alike."
    ],
    "s": "https://learn.microsoft.com/en-us/powershell/module/teams/new-csteamscompliancerecordingapplication",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-05"
    ]
  },
  {
    "id": "gi-vo-06",
    "t": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A broker must record calls from 2,000 desk phones that reach the carrier through one pair of session border controllers. Where should the recording copy come from?",
    "o": [
      "A recording app installed on each of the desk phones",
      "The SBCs, which send a copy of each call by SIPREC",
      "A SIP proxy that forwards the signaling between phones",
      "The carrier, which sends recording files every night"
    ],
    "a": [
      1
    ],
    "e": "In SIPREC the recording client must handle the media: a back-to-back user agent such as an SBC can be one, and a SIP proxy cannot (RFC 7245). At the SBCs, one copy point covers every phone and trunk behind them, with metadata on who was on each call.",
    "w": [
      "2,000 separate capture points are hard to keep complete, and every phone needs the software.",
      "",
      "A proxy handles only signaling, so it never sees the audio and cannot be the recording client.",
      "Nightly files arrive late, miss calls that never reach the carrier, and put the broker's record in someone else's hands."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7245",
    "from": [
      "gaps-industries-2026-12-23:gi-vo-06"
    ]
  },
  {
    "id": "gi-hs-01",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A county CPS team adopted an AI note tool. Logins are high, but supervisors say notes still reach the state system late. Which measure best shows whether the tool helps?",
    "o": [
      "Daily logins per worker, compared with the month before",
      "AI drafts created each week across the whole team",
      "Share of notes entered within five business days",
      "Average words per AI draft against handwritten notes"
    ],
    "a": [
      2
    ],
    "e": "Virginia's CPS guidance requires every entry to be made or updated in the child welfare information system within five business days, so on-time entry is the result supervisors answer for. Logins and drafts show use, not that result.",
    "w": [
      "Logins show activity, not whether the record is done on time.",
      "Drafts created count use; a draft that sits unfinished helps no one.",
      "",
      "Length says nothing about timeliness, and longer drafts can mean more editing."
    ],
    "s": "https://www.dss.virginia.gov/media/vdss/family-services/documents/protection-and-prevention-/cps-manuals/03-2025/March_2025__section_4_assessments_investigations.pdf",
    "from": [
      "gaps-industries-2026-12-23:gi-hs-01"
    ]
  },
  {
    "id": "gi-hs-02",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A department director loved the pilot and wants all 120 workers on the tool next month. What should the customer success manager put in the plan first?",
    "o": [
      "Train all 120 workers in one week to start fast",
      "IT security, county attorney and procurement reviews",
      "A direct link from the tool into the state case system",
      "A discount large enough for the director to approve alone"
    ],
    "a": [
      1
    ],
    "e": "A tool that holds client data needs IT security and legal review, and the purchase must follow the county's procurement rules, which set who approves at each dollar level. Booking those reviews first keeps the rollout from stalling after the pilot.",
    "w": [
      "Training before approval risks teaching a tool the county has not bought yet.",
      "",
      "A link into the state system is a large state project, not a first step.",
      "Approval levels and the legal and security reviews do not go away with a lower price."
    ],
    "s": "https://www.loudoun.gov/938/Guide-to-Selling-in-Loudoun-County",
    "from": [
      "gaps-industries-2026-12-23:gi-hs-02"
    ]
  },
  {
    "id": "gi-hs-03",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A worker asks the tool to write \"founded\" at the end of a family assessment summary. What is the right response?",
    "o": [
      "Allow it once the supervisor agrees with the evidence",
      "Allow it, but only within 45 days of the report",
      "Refuse it, because only the state agency writes findings",
      "Refuse it, because a family assessment has no finding"
    ],
    "a": [
      3
    ],
    "e": "In Virginia, the family assessment track has no founded or unfounded disposition: it ends within 60 days with an assessment of needs and services. The 45-day finding belongs to investigations.",
    "w": [
      "No one can add a finding to a family assessment, whoever agrees.",
      "45 days is the clock for an investigation's finding, not a family assessment.",
      "Local departments do make findings, but only in investigations.",
      ""
    ],
    "s": "https://law.lis.virginia.gov/vacode/title63.2/chapter15/section63.2-1506/",
    "from": [
      "gaps-industries-2026-12-23:gi-hs-03"
    ]
  },
  {
    "id": "gi-hs-04",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A supervisor sends back an AI-drafted investigation narrative. Which gap matters most?",
    "o": [
      "It omits evidence behind the disposition",
      "It uses short paragraphs, not one long one",
      "It was drafted on a phone after the visit",
      "It does not name the tool that drafted it"
    ],
    "a": [
      0
    ],
    "e": "Virginia's CPS guidance defines the narrative as a detailed written summary of all the evidence supporting the investigation's disposition, so missing evidence is the gap that weakens the case.",
    "w": [
      "",
      "Paragraph style is a choice; the rule is about content.",
      "Where the draft was made matters less than what it says and that the worker checked it.",
      "The record rule asks for the evidence, not the tool's name."
    ],
    "s": "https://www.dss.virginia.gov/media/vdss/family-services/documents/protection-and-prevention-/cps-manuals/03-2025/March_2025__section_4_assessments_investigations.pdf",
    "from": [
      "gaps-industries-2026-12-23:gi-hs-04"
    ]
  },
  {
    "id": "gi-gr-01",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "The public impact page adds up the funder reports. What does it show, and what is the fix?",
    "x": "Project P: 10,000 trees planted. Allocations: agreement A 50%, agreement B 30%, agreement C 20%. Funder reports: A 5,000 trees, B 10,000 trees, C 2,000 trees.",
    "o": [
      "17,000; B reports its 3,000 and totals come from projects",
      "10,000; the page is right because it lists each project once",
      "17,000; drop agreement C, which has the smallest share",
      "7,000; remove B's report and keep A and C"
    ],
    "a": [
      0
    ],
    "e": "5,000 + 10,000 + 2,000 = 17,000, so B claims trees that A and C pay for. Each funder reports its allocated share (B: 30 percent, 3,000 trees), and the public total comes from the project table: 10,000.",
    "w": [
      "",
      "Adding the three reports gives 17,000, not 10,000.",
      "C's report matches its share; the error is B claiming the whole project.",
      "Dropping B hides the 3,000 trees B really pays for."
    ],
    "s": "https://www.ecfr.gov/current/title-2/section-200.405",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-01"
    ]
  },
  {
    "id": "gi-gr-02",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A federal grant's period of performance ended on 2026-06-30. By when are the final reports due to the agency?",
    "o": [
      "2026-07-30",
      "2026-09-28",
      "2026-10-28",
      "2026-12-31"
    ],
    "a": [
      2
    ],
    "e": "The Uniform Guidance gives 120 calendar days after the end of the period of performance for all final reports: 2026-06-30 plus 120 days is 2026-10-28.",
    "w": [
      "30 days is the deadline for a quarterly or half-year report.",
      "90 days is a subrecipient's deadline to its pass-through, and the deadline for an annual report.",
      "",
      "No calendar-year rule exists; the clock runs from the end date."
    ],
    "s": "https://www.ecfr.gov/current/title-2/section-200.344",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-02"
    ]
  },
  {
    "id": "gi-gr-03",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "The grant tracker shows $120,000 spent on agreement A; finance shows $135,000. What do you do first?",
    "o": [
      "Change the tracker to $135,000 so they agree",
      "Average the two figures for the funder report",
      "Ask the funder which number it prefers",
      "Compare both line by line on agreement A's ID"
    ],
    "a": [
      3
    ],
    "e": "Finance is the system of record for money. Comparing the two by transaction on the shared agreement ID finds the cause, such as a late posting or a cost charged to the wrong award, so you fix it at the source and log it.",
    "w": [
      "Copying the total hides the cause, such as a cost on the wrong agreement.",
      "An average is wrong in both systems and cannot be traced.",
      "The funder needs the correct number, not a choice.",
      ""
    ],
    "s": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-03"
    ]
  },
  {
    "id": "gi-gr-04",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "more"
    },
    "q": "For a crisis center's follow-up call program, which measure is an outcome rather than an output?",
    "o": [
      "Share of follow-up calls made within 2 days of a visit",
      "Share of clients back in crisis within 30 days",
      "Number of staff trained to make the calls",
      "Hours of phone coverage each week, nights included"
    ],
    "a": [
      1
    ],
    "e": "In the logic model terms of the Centers for Disease Control and Prevention, outputs are the products of activities (calls made, staff trained, hours covered), and outcomes are changes for the people served, such as fewer clients back in crisis.",
    "w": [
      "Calls made count the activity, so they are an output.",
      "",
      "Training staff feeds the program; it is not a change for clients.",
      "Coverage hours describe capacity, not client results."
    ],
    "s": "https://www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-2-describe-the-program.html",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-04"
    ]
  },
  {
    "id": "gi-gr-05",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "more"
    },
    "q": "Repeat crisis visits fell from 14% to 11% after follow-up calls began. A walk-in clinic opened the same month. What can the analyst say?",
    "o": [
      "The calls cut repeat visits by 3 points",
      "The calls failed, because the clinic did the work",
      "Results improved; the clinic may explain some",
      "Nothing, because 11% is still above the target"
    ],
    "a": [
      2
    ],
    "e": "A before and after comparison is an outcome evaluation: it shows that results moved, not what caused the move. With a second change at the same time, name both, and get a comparison group or a longer series before claiming cause.",
    "w": [
      "That claims a cause, which a before and after comparison cannot show.",
      "Nothing shows the clinic did all of it either.",
      "",
      "Missing a target does not erase a real change; report it with its limits."
    ],
    "s": "https://www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-3-focus-the-evaluation-questions-and-design.html",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-05"
    ]
  },
  {
    "id": "gi-gr-06",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "more"
    },
    "q": "A team wants to test booking the follow-up call before discharge. Which first step fits a PDSA cycle?",
    "o": [
      "Roll it out on every shift for three months, then review",
      "Survey all staff on whether they like the idea",
      "Wait for next year's evaluation to measure it",
      "Try it on one shift for two weeks, with a prediction"
    ],
    "a": [
      3
    ],
    "e": "IHI's PDSA worksheet starts with a plan to test the change, including a prediction, then a small test, a study of the result against the prediction, and a decision to adopt, adapt or drop the change.",
    "w": [
      "A full rollout skips the small test, so a failure costs more.",
      "Opinions help the plan, but a PDSA tests the change and measures it.",
      "Waiting a year loses the fast learning that PDSA is for.",
      ""
    ],
    "s": "https://www.ihi.org/library/tools/plan-do-study-act-pdsa-worksheet",
    "from": [
      "gaps-industries-2026-12-23:gi-gr-06"
    ]
  },
  {
    "id": "gi-fed-01",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "q": "Shift5 won a place on SHIELD, a $151 billion multiple-award IDIQ with more than 2,400 holders, and got a $500 first order. How should RevOps record the win?",
    "o": [
      "A closed-won deal worth the full ceiling",
      "A closed-won deal worth the ceiling over the holders",
      "A vehicle won; forecast the task orders under it",
      "Nothing, because $500 is too small to track"
    ],
    "a": [
      2
    ],
    "e": "A multiple-award IDIQ is a license to compete for orders. The award brings only the minimum order; revenue comes from task orders, each tracked as its own opportunity with the vehicle recorded on it.",
    "w": [
      "The ceiling is a shared limit, not money for one holder.",
      "Orders go to whoever wins each one, not in equal shares.",
      "",
      "The vehicle is the path for future orders, so it belongs in the CRM."
    ],
    "s": "https://www.mda.mil/business/shield-idiq.html",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-01"
    ]
  },
  {
    "id": "gi-fed-02",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "q": "In FY2025, about 19 percent of federal contract dollars were obligated in September and 37 percent from July to September. What should a federal forecast do with this?",
    "o": [
      "Weight awards toward July to September; plan for slips",
      "Spread expected awards evenly across the twelve months",
      "Ignore it, because each agency keeps its own fiscal year",
      "Move expected awards to October, when new money arrives"
    ],
    "a": [
      0
    ],
    "e": "Federal obligations bunch at the end of the fiscal year, so expect more awards from July to September, and treat a slip past September 30 as a move into the new year's money, which often starts under a continuing resolution.",
    "w": [
      "",
      "An even spread ignores the year-end pattern in the data.",
      "Federal agencies share one October to September fiscal year.",
      "October often starts on a continuing resolution, so new awards are slow then."
    ],
    "s": "https://github.com/fedspendingtransparency/usaspending-api/blob/master/usaspending_api/api_contracts/contracts/v2/search/spending_over_time.md",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-02"
    ]
  },
  {
    "id": "gi-fed-03",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    },
    "q": "An Air Force unit wants more licenses for software that grew out of a company's earlier SBIR awards, without a new competition. Which path fits?",
    "o": [
      "A new SBIR Phase I award from the SBIR budget",
      "An SBIR Phase III award paid with regular funds",
      "A schedule order with no other quotes asked for",
      "A sole source award justified by low price alone"
    ],
    "a": [
      1
    ],
    "e": "The SBIR law tells agencies to issue Phase III awards, including sole source awards, without further justification to the firm that developed the technology, and Phase III is paid with non-SBIR money.",
    "w": [
      "Phase I funds early research, not more licenses for finished software.",
      "",
      "Schedule orders still follow the ordering rules among holders.",
      "A low price alone does not justify skipping competition."
    ],
    "s": "https://www.law.cornell.edu/uscode/text/15/638",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-03"
    ]
  },
  {
    "id": "gi-fed-04",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "q": "What does this order add to ARR, and what do bookings show?",
    "x": "Order: $2.4 million, obligated at award. Period of performance: 2025-10-01 to 2027-09-30.",
    "o": [
      "ARR $2.4 million; bookings $1.2 million",
      "ARR $2.4 million; bookings $2.4 million",
      "ARR $0 until the second year starts",
      "ARR $1.2 million; bookings $2.4 million"
    ],
    "a": [
      3
    ],
    "e": "ARR is the yearly rate of an active subscription: $2.4 million over two years is $1.2 million a year. Bookings count the order's whole value when it is signed: $2.4 million.",
    "w": [
      "That swaps them: the whole order is the booking, and the yearly rate is ARR.",
      "Counting two years as ARR doubles the yearly rate.",
      "The order is active from its start date, so it counts from then.",
      ""
    ],
    "s": "https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-04"
    ]
  },
  {
    "id": "gi-fed-05",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "q": "How should the June 2026 ARR report treat order 2?",
    "x": "Order 1: 2025-06-01 to 2026-05-31. Order 2, same customer and product: 2026-06-10 to 2027-06-09. Rule: a new order that starts within 30 days of the old end date is a renewal.",
    "o": [
      "As churn of order 1 and new ARR from order 2",
      "As churn only, because there was a gap",
      "As a renewal, with no churn",
      "As an expansion, because the dates moved"
    ],
    "a": [
      2
    ],
    "e": "The gap is 9 days, inside the 30-day grace period, so order 2 renews order 1. Any change in amount would be expansion or contraction, not churn plus new ARR.",
    "w": [
      "The rule makes a 9-day gap a renewal, so there is no churn and no new customer.",
      "The gap is inside the grace period, so the customer did not leave.",
      "",
      "Expansion means more value or seats; moving dates is neither."
    ],
    "s": "https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-05"
    ]
  },
  {
    "id": "gi-fed-06",
    "t": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "q": "An order runs from 2026-10-01 to 2027-09-30 with one option year to 2028-09-30, not yet exercised. Where does the option year go?",
    "o": [
      "A pipeline or backlog view, with its date, until exercised",
      "ARR now, because the potential end date is already in the award",
      "ARR now, because agencies usually exercise their options",
      "Nowhere, until the option year has ended"
    ],
    "a": [
      0
    ],
    "e": "An option is the government's choice. ARR counts the obligated base period; the option sits in a pipeline or backlog view with its date and a probability, until a signed change exercises it.",
    "w": [
      "",
      "A potential end date shows what could be bought, not what is bought.",
      "Usually is not a contract; the government may decline the option.",
      "Ignoring it hides a real renewal decision from the team."
    ],
    "s": "https://www.usaspending.gov/?glossary=potential-award-amount",
    "from": [
      "gaps-industries-2026-12-23:gi-fed-06"
    ]
  },
  {
    "id": "gi-sh-01",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "What does the audit do with this line?",
    "x": "Invoice line: fuel surcharge. Expected (rated) cost $480.00. Invoiced $492.00. Audit rule: pass if within 2 percent or $10, whichever is stricter.",
    "o": [
      "Pass it: the $12 difference is within 2 percent of the $480 expected",
      "Fail it: the stricter limit is $9.60, and $12 is over it",
      "Pass it: the two limits together allow $19.60",
      "Fail it: any change on a fuel line needs a person"
    ],
    "a": [
      1
    ],
    "e": "2 percent of $480 is $9.60, which is stricter than $10, so the limit is $9.60. The $12 difference is over it, so the line becomes an audit exception. Oracle Transportation Management, for example, uses the more restrictive tolerance when both a percent and an amount are set.",
    "w": [
      "$12 is 2.5 percent of $480, over the 2 percent limit.",
      "",
      "The limits are alternatives, and the stricter one applies; they are not added.",
      "A tolerance exists so that small differences pass without a person."
    ],
    "s": "https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-01"
    ]
  },
  {
    "id": "gi-sh-02",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "How should June and July show this load's freight cost?",
    "x": "The June books close on July 3. Load 7781 was delivered June 28; its rated cost is $2,150. On July 9 the carrier's invoice arrives for $2,240, with a $90 accessorial the shipper had approved, and it is approved.",
    "o": [
      "June $0 and July $2,240, when the invoice is approved",
      "June $2,240, the amount the carrier billed later, and nothing in July",
      "June $2,150 accrued and July $2,240 booked, with no reversal",
      "June $2,150 accrued; July reverses it and books $2,240, a net $90"
    ],
    "a": [
      3
    ],
    "e": "The cost belongs to June, when the freight moved, and at the June close only the rated $2,150 is known, so that is the accrual. In July the accrual is reversed and the approved invoice is booked, so July shows only the $90 difference.",
    "w": [
      "The freight moved in June; booking it only in July makes June too low.",
      "The $2,240 was not known when the June books closed on July 3.",
      "Without the reversal the load counts twice, $4,390 in all.",
      ""
    ],
    "s": "https://www.cassinfo.com/freight-audit-payment/services/freight-invoice-management/",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-02"
    ]
  },
  {
    "id": "gi-sh-03",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "What is the best next step?",
    "x": "Wednesday 12:00. A truck with 16 GPU servers has a 14:00 slot at a data center. Last event: departed the airport at 07:00, about 7 hours of driving. ETA shown: 14:00. No event or position since 07:00.",
    "o": [
      "Call the carrier now for the truck's position and a new time",
      "Wait: the ETA still says 14:00, so the truck and the slot are safe",
      "Cancel the slot: a truck without updates is lost",
      "Mark it late in the forecast and change nothing else"
    ],
    "a": [
      0
    ],
    "e": "An ETA is only as fresh as the event behind it, and this one rests on a departure five hours ago. Ask the carrier where the truck is now, two hours before the slot, while there is still time to rebook the slot and update the site's pre-arrival details.",
    "w": [
      "",
      "The ETA has not been recalculated since 07:00, so it says nothing about now.",
      "Silence is a reason to ask, not proof of loss; cancelling may waste a slot the truck can still make.",
      "Marking it late without asking may be wrong, and it leaves the slot and the security list unchanged."
    ],
    "s": "https://developers.project44.com/guides/shippers/visibility/ocean/ete-eta-ocean",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-03"
    ]
  },
  {
    "id": "gi-sh-04",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "What is the main risk now, and the fix?",
    "x": "A GPU board failed. Under advance replacement the vendor shipped a new board, which arrived March 3 and was installed. On March 20 the failed board is still in the cage.",
    "o": [
      "Nothing: the new board is installed, so the RMA is closed",
      "The new board may be wrong; send it back first",
      "Being billed for the board; return the failed one with its RMA number",
      "The warranty restarts; register the new serial before shipping anything"
    ],
    "a": [
      2
    ],
    "e": "With advance replacement the new part ships first, and the failed one must go back within the vendor's window. Dell's warranty, for example, allows 10 days from receipt of the replacement and may charge for the part or suspend support after that. Ship it with the RMA number, and close the RMA when the vendor confirms receipt.",
    "w": [
      "An advance replacement RMA stays open until the failed part is back.",
      "Nothing suggests the new board is wrong; the open item is the return.",
      "",
      "Recording the new serial is good practice, but the risk here is the late return."
    ],
    "s": "https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-04"
    ]
  },
  {
    "id": "gi-sh-05",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Why did no courier get the order, and what is the first fix to suggest?",
    "x": "Nash order with alcohol: requirements are photo proof of delivery and age verification. Dispatch strategy: lowest price, maximum delivery fee $12. Failed quotes: three providers do not support age verification. The two that do quoted $14 and $16.",
    "o": [
      "Every provider is down; retry autodispatch in an hour",
      "The $12 cap rules out both age-check providers; raise the cap",
      "Photo proof is not allowed with alcohol; remove that requirement",
      "The address is outside every zone; change it"
    ],
    "a": [
      1
    ],
    "e": "Three providers fail the age verification requirement, and the two that meet it quoted above the $12 cap, so no valid quote is left. The merchant can raise the cap or add a provider that does age checks; the requirement itself stays, because the order holds alcohol.",
    "w": [
      "The failed quotes give reasons, and none of them is an outage.",
      "",
      "Requirements can be combined, and Nash's default is a photo.",
      "Two providers quoted, so the address is covered."
    ],
    "s": "https://docs.usenash.com/api-reference/order/order-requirements",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-05"
    ]
  },
  {
    "id": "gi-sh-06",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "What is the best explanation and fix?",
    "x": "A merchant's endpoint answers 200 as soon as a webhook arrives, and then writes to its database. The database was down for 20 minutes this morning. The merchant says Nash lost six `dropoff_complete` events.",
    "o": [
      "Nash retries every event for about a day, so they will still arrive; wait",
      "Svix drops events after 20 minutes; ask Nash to raise it",
      "The signing secret failed; rotate it and resend",
      "The 200 marked them delivered; replay them and save before answering"
    ],
    "a": [
      3
    ],
    "e": "Any 2xx response marks a webhook delivered, so Nash had no reason to retry. Replay the six events from webhook management in the Nash Portal, and change the handler to save the event first and answer 2xx only after the write succeeds.",
    "w": [
      "Retries follow failed deliveries, such as network errors and 5xx answers; a 200 is a success.",
      "Retries run for about 27.5 hours; nothing was dropped on Nash's side.",
      "Nothing points to the signature: the merchant accepted the events with 200.",
      ""
    ],
    "s": "https://docs.usenash.com/reference/webhooks",
    "from": [
      "gaps-industries-2026-12-23:gi-sh-06"
    ]
  },
  {
    "id": "gi-tr-01",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "q": "Under OFAC's 50 Percent Rule, is Supplier X blocked?",
    "x": "Supplier X is owned 30% by Person A, who is on the SDN List; 25% by Company B, which A owns 60%; and 45% by Company C, which A owns 25%.",
    "o": [
      "No: only the 30 percent that Person A holds directly counts",
      "Yes: 30 + 25 = 55 percent is owned by blocked persons",
      "Yes: all 100 percent is linked to Person A, who is blocked",
      "No: X is on no list, so the rule does not apply"
    ],
    "a": [
      1
    ],
    "e": "Company B is blocked itself (A owns 60 percent), so its 25 percent counts in full; Company C is not blocked (A owns 25 percent), so none of its share counts. 30 plus 25 is 55 percent, so X is blocked although no list names it.",
    "w": [
      "Ownership through a blocked company counts too.",
      "",
      "C is not blocked, so its 45 percent does not count, as in OFAC's own examples.",
      "The rule exists for companies that no list names."
    ],
    "s": "https://ofac.treasury.gov/faqs/401",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-01"
    ]
  },
  {
    "id": "gi-tr-02",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "q": "Which statement is true?",
    "x": "A client imports solar panels assembled in Vietnam. The polysilicon in the cells comes from a company in Xinjiang. CBP holds the shipment under UFLPA.",
    "o": [
      "UFLPA does not apply, because the panels were assembled in Vietnam",
      "A signed statement from the supplier in Vietnam is enough to release the panels",
      "CBP must release them after 3 months if it issues no finding",
      "Presumed barred unless clear and convincing evidence shows no forced labor"
    ],
    "a": [
      3
    ],
    "e": "UFLPA covers goods made wholly or in part in Xinjiang, so one input is enough. To get an exception, the importer of record must follow the federal guidance for importers, answer every CBP question completely, and show by clear and convincing evidence that no forced labor was used; otherwise it can export or destroy the goods.",
    "w": [
      "Finishing the goods elsewhere does not end the presumption.",
      "A statement is not clear and convincing evidence; CBP asks for documents that trace the inputs.",
      "The 3-month proof window belongs to withhold release orders, not to the UFLPA presumption.",
      ""
    ],
    "s": "https://www.cbp.gov/trade/forced-labor/UFLPA",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-02"
    ]
  },
  {
    "id": "gi-tr-03",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "q": "What should happen next?",
    "x": "Screening a new supplier returns a fuzzy match, score 88, to an Entity List entry with a similar name. The entry's address is in another country, and the supplier's registration number does not appear in it.",
    "o": [
      "Block the supplier: any Entity List match means no business",
      "Ignore it: a score under 90 is never a true match",
      "Compare its identifiers with the entry, then clear or escalate it",
      "Ask the supplier whether it is listed, and accept its written answer"
    ],
    "a": [
      2
    ],
    "e": "A fuzzy match is a lead, not a decision. Compare address, country, registration number and owners with the official entry; if they differ, clear the hit with a written reason, and if it may be the same party, hold the deal and escalate to compliance.",
    "w": [
      "Most fuzzy matches are other parties with similar names; blocking them all stops lawful business.",
      "A score threshold is a tool setting, not a rule; a low score can still be the same party.",
      "",
      "The party's own word does not resolve a possible match; the record must show the comparison."
    ],
    "s": "https://www.trade.gov/consolidated-screening-list",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-03"
    ]
  },
  {
    "id": "gi-tr-04",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "q": "Which orders need a BIS license, as of December 2026?",
    "x": "Servers with GPUs classified 3A090.a, built in Taiwan. Order 1: a data center in Finland for a company headquartered in Germany. Order 2: a data center in Malaysia for a company headquartered in Singapore. Order 3: a data center in Finland that will rent more than 12,000,000 aggregate TPP to a company headquartered in China.",
    "o": [
      "Only order 3, because of its buyer",
      "Orders 2 and 3, by destination and by use",
      "All three, because the chips are US designs",
      "None, because the servers are made outside the US"
    ],
    "a": [
      1
    ],
    "e": "Finland is not on the license list for these items, so order 1 needs none for that reason. Malaysia is one of the five countries in 742.6(a)(6)(iii), and the buyer is not headquartered in the US, so order 2 needs a license. Order 3 falls under the data center rule in 744.24, in force since November 19, 2026.",
    "w": [
      "Malaysia needs a license unless the buyer is headquartered in the US and the exporter reports.",
      "",
      "The license need depends on the destination, the headquarters and the use, not only on the chip.",
      "The advanced computing foreign direct product rule keeps such servers under the EAR."
    ],
    "s": "https://www.ecfr.gov/current/title-15/section-742.6",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-04"
    ]
  },
  {
    "id": "gi-tr-05",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "q": "What is the country of origin for US customs?",
    "x": "Server boards are made in Taiwan. They go to Vietnam, where workers add a front bezel and a label and repack them. Then they are imported into the US.",
    "o": [
      "Taiwan: a bezel, a label and new packing do not transform the boards",
      "Vietnam: it is the country from which the goods were shipped to the US",
      "Vietnam: any work done there changes the country of origin",
      "The United States: the goods are used in a US data center"
    ],
    "a": [
      0
    ],
    "e": "Origin is where the goods were made, unless later work substantially transforms them into a new article. A bezel, a label and new packing do not. Origin matters because duty rates, such as the Section 301 tariffs in force since July 24, 2026, differ by country, and so does the UFLPA question.",
    "w": [
      "",
      "The country of export is not the country of origin.",
      "Only a substantial transformation changes the origin, not any work.",
      "Use in the US does not make goods of US origin."
    ],
    "s": "https://www.ecfr.gov/current/title-19/section-134.1",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-05"
    ]
  },
  {
    "id": "gi-tr-06",
    "t": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "q": "Under BIS's Know Your Customer guidance, what should the company do?",
    "x": "A new customer orders 32 GPU servers for delivery to a freight forwarder's warehouse in Singapore. It will not say where the servers will be installed, and it wants to pay cash for the whole order although the quote offered financing.",
    "o": [
      "Ship it: cash paid in advance removes the export risk for the company",
      "Ship it, but leave the end use off the paperwork",
      "Ask who the end user is; stop or ask BIS if it stays unclear",
      "Cancel any order that goes through a freight forwarder"
    ],
    "a": [
      2
    ],
    "e": "A forwarder as the final destination, an unexplained end use and cash where financing was offered are red flags in BIS's guidance. The duty is to ask; if the answers do not explain the red flags, drop the deal or give BIS the facts and wait. Singapore is also one of the five countries where these items need a license unless the buyer is headquartered in the US.",
    "w": [
      "Payment says nothing about where the items go; cash for an expensive item when financing was offered is itself a red flag.",
      "Cutting off information is self-blinding, which BIS counts against a company.",
      "",
      "Forwarders are normal; the red flag is a forwarder as the final destination with no end user named."
    ],
    "s": "https://www.ecfr.gov/current/title-15/part-732",
    "from": [
      "gaps-industries-2026-12-23:gi-tr-06"
    ]
  },
  {
    "id": "gi-rt-01",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "q": "A supplier file lists the 11 data digits `07200011450` of a UPC-A without its check digit. Using GS1's method (weights 3 and 1 starting at the rightmost digit, then up to the next multiple of ten), what is the check digit?",
    "o": [
      "4",
      "0",
      "6",
      "2"
    ],
    "a": [
      2
    ],
    "e": "The weighted sum is 34 (0x3 + 7x1 + 2x3 + 0x1 + 0x3 + 0x1 + 1x3 + 1x1 + 4x3 + 5x1 + 0x3), and the next multiple of ten is 40, so the check digit is 6 and the full UPC is `072000114506`.",
    "w": [
      "4 is the remainder of 34 divided by ten, or the result of putting weight 1 on the rightmost digit; subtract the sum from the next multiple of ten instead.",
      "0 comes from adding the digits without weights (20).",
      "",
      "2 does not come from GS1's method; the weighted sum is 34, so the answer is 40 - 34."
    ],
    "s": "https://www.gs1.org/services/how-calculate-check-digit-manually",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-01"
    ]
  },
  {
    "id": "gi-rt-02",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A supplier's catalog gives a case cost of $28.80 for a case pack of 24, and the store sells each unit at $1.99. A new file changes the pack to 18 at the same case cost. What happens to the store's margin on each unit once the item file is updated?",
    "o": [
      "It stays at 39.7%, because the case cost did not change",
      "It falls from 39.7% to 19.6%",
      "It rises to 46.4%, because fewer units share the case",
      "It cannot change until the next price batch runs"
    ],
    "a": [
      1
    ],
    "e": "Unit cost is case cost divided by the pack: $28.80 / 24 = $1.20 before and $28.80 / 18 = $1.60 after. The margin falls from (1.99 - 1.20) / 1.99 = 39.7% to (1.99 - 1.60) / 1.99 = 19.6%, so the pricing team needs to know.",
    "w": [
      "The case holds fewer units, so each unit costs more even at the same case cost.",
      "",
      "Fewer units per case raises the cost of each unit; it does not lower it.",
      "A price batch sets the selling price; the margin moves as soon as the new unit cost is in the item file."
    ],
    "s": "https://www.stedi.com/edi/x12-004010/segment/PO4",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-02"
    ]
  },
  {
    "id": "gi-rt-03",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "q": "A new store's item import shows 1,200 UPCs with 11 digits, none starting with 0, while the supplier's file has 12 digits starting with 0. What is the most likely cause, and the fix?",
    "o": [
      "The supplier sent PLU codes by mistake; ask them to resend the file with UPCs instead",
      "The items are cases, not units; convert every code to a GTIN-14 with an indicator digit",
      "The register strips check digits on import; turn off check digit validation for the supplier",
      "A spreadsheet read the column as numbers and dropped the leading zero; re-import it as text"
    ],
    "a": [
      3
    ],
    "e": "A 12-digit UPC that starts with 0 loses that zero when a spreadsheet treats the column as a number, which leaves 11 digits. Import the column as text, then pad to 12 digits and confirm the check digit.",
    "w": [
      "PLU codes have 4 or 5 digits, not 11.",
      "A GTIN-14 has 14 digits; an 11 digit value is a lost zero, not a case code.",
      "The values lost their first digit, not their last, and turning off validation would hide real errors.",
      ""
    ],
    "s": "https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-03"
    ]
  },
  {
    "id": "gi-rt-04",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "A retailer started the month with 400 units of one bracelet, received 900 from the brand, sold 520 to shoppers and ended with 780 on hand. Using Shopify's definition of the sell-through rate, what is it?",
    "o": [
      "40%",
      "58%",
      "60%",
      "67%"
    ],
    "a": [
      0
    ],
    "e": "Shopify defines sell-through as units sold divided by units sold plus units still in stock: 520 / (520 + 780) = 40%. Dividing by the 900 shipped would mix in sell-in and ignore the 400 units already on the shelf.",
    "w": [
      "",
      "520 / 900 divides by the brand's shipment (sell-in), not by what was available to sell.",
      "780 / 1,300 is the share left unsold, the opposite measure.",
      "520 / 780 compares sales with ending stock; it is not the share of available units that sold."
    ],
    "s": "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/inventory-reports",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-04"
    ]
  },
  {
    "id": "gi-rt-05",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "For December, Klaviyo shows $412,000 of `Placed Order` revenue and Shopify shows $371,000 of net sales for the same store. Which explanation fits how the two tools define revenue?",
    "o": [
      "Klaviyo converts every order to US dollars at the month-end rate before it sums them",
      "Shopify net sales include gift cards sold, so Shopify should be higher; Klaviyo lost events",
      "Klaviyo's value adds shipping, taxes and tips and keeps cancelled and refunded orders",
      "Klaviyo counts only orders that came from email clicks, so it should always be lower"
    ],
    "a": [
      2
    ],
    "e": "Klaviyo's `Placed Order` value is the Shopify order total with shipping, taxes and tips, after discounts, and Klaviyo does not subtract cancelled or refunded orders. Shopify's net sales leave out tax and shipping and subtract discounts and sales reversals, so Klaviyo's number comes out higher.",
    "w": [
      "Klaviyo records the value Shopify reports; its data reference says nothing about a month-end conversion.",
      "Shopify's sales reports leave out gift cards when they are sold.",
      "",
      "`Placed Order` is synced for every Shopify order, not only for orders from email."
    ],
    "s": "https://help.klaviyo.com/hc/en-us/articles/115005080447",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-05"
    ]
  },
  {
    "id": "gi-rt-06",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "q": "An analyst joins Klaviyo `Ordered Product` events to Shopify order lines on order id and SKU, then sums the line amount. Revenue for orders with several units of one item comes out too high. Why?",
    "o": [
      "Shopify's order lines are in UTC, so the join also matches lines from the next day",
      "Klaviyo's events include tax, so the joined amount adds tax to every order line",
      "Shopify splits each unit into its own order line, so the lines repeat for each unit",
      "Klaviyo sends one Ordered Product event per unit, so a 3-unit line joins 3 times"
    ],
    "a": [
      3
    ],
    "e": "Klaviyo's Shopify data reference says each `Ordered Product` event has quantity 1, even when the line has several units, with up to 100 events per line. Joining at the event grain repeats each line once per unit; count events per line, or join at order level.",
    "w": [
      "Time zones shift which day an order lands on; they do not repeat lines within one order.",
      "`Ordered Product` carries the item value without shipping or discounts, and the line amount comes from Shopify anyway.",
      "A Shopify order line holds a quantity; it is the Klaviyo side that has one row per unit.",
      ""
    ],
    "s": "https://help.klaviyo.com/hc/en-us/articles/115005080447",
    "from": [
      "gaps-industries-2026-12-23:gi-rt-06"
    ]
  },
  {
    "id": "gi-ec-01",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "On 2026-12-23 a partner's app still calls version `2025-10` of the GraphQL Admin API, whose support ended on 2026-10-16. What happens to its calls?",
    "o": [
      "They fail with an error until the app moves to a supported version",
      "They fall forward to the oldest supported version, which can differ",
      "They keep running on 2025-10 until Shopify sets a final shutdown date",
      "They move to the newest stable version, 2026-10, with all of its changes"
    ],
    "a": [
      1
    ],
    "e": "Shopify's page on API versions says requests to an unsupported version fall forward to the oldest supported stable version. The app keeps working, but fields can behave differently without any error, so teams upgrade before support ends.",
    "w": [
      "Shopify does not reject them; unsupported calls fall forward to a supported version.",
      "",
      "Support for 2025-10 has already ended, so the calls are no longer served by that version.",
      "They go to the oldest supported version, 2026-01, not the newest."
    ],
    "s": "https://shopify.dev/docs/api/usage/versioning",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-01"
    ]
  },
  {
    "id": "gi-ec-02",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A merchant on Shopify's Advanced plan, not Plus, asks a partner for a custom app, built only for their store, that adds a discount with Shopify Functions. What should the partner say?",
    "o": [
      "It works on any plan, because Functions run inside Shopify checkout",
      "Functions need Plus in every case, so upgrade or use Shopify Scripts",
      "It works if the Function is written in JavaScript instead of Rust",
      "Custom apps with Functions need Plus; public apps with them do not"
    ],
    "a": [
      3
    ],
    "e": "Shopify's Functions docs say only Plus stores can use custom apps that contain Function APIs, while public App Store apps that contain functions work on any plan. Shopify Scripts retired on 2026-06-30, so they are not an option.",
    "w": [
      "The plan matters for custom apps: only Plus stores can use custom apps that contain Function APIs.",
      "Public App Store apps with Functions work on any plan, and Scripts retired on 2026-06-30.",
      "The language does not matter: both Rust and JavaScript compile to WebAssembly under the same rules.",
      ""
    ],
    "s": "https://shopify.dev/docs/apps/build/functions",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-02"
    ]
  },
  {
    "id": "gi-ec-03",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Overnight, 3,000 of a client's 40,000 products were disapproved in Merchant Center for a mismatched price. What do you check first?",
    "o": [
      "Whether a rule or source change made feed prices differ from the landing pages",
      "Whether the client's account is suspended, so you can appeal the suspension at once",
      "Whether the products have valid GTINs, since GTIN errors cause price disapprovals",
      "Whether the images are below 500 by 500 pixels, since that rule is enforced now"
    ],
    "a": [
      0
    ],
    "e": "Google compares the feed price with the landing page and its structured data. A sudden batch of mismatches points to one change, such as one feed rule, a sale price with wrong dates or time zone, a currency, or prices loaded by JavaScript; find it, fix it at the source, and let Google recrawl or request a review.",
    "w": [
      "",
      "Repeated mismatches can lead to suspension, but these are item disapprovals; find the cause first.",
      "An invalid GTIN causes its own disapproval, not a price mismatch.",
      "Google enforces the 500 by 500 minimum from 2027-01-31, and it is an image issue, not a price issue."
    ],
    "s": "https://support.google.com/merchants/answer/6098334",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-03"
    ]
  },
  {
    "id": "gi-ec-04",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A client's feed has 5,000 handmade items with no maker's barcode. A teammate suggests generating valid-looking GTINs with correct check digits from the client's SKUs. What is the right call?",
    "o": [
      "Generate them, because Merchant Center checks only the check digit",
      "Generate them in the GS1 prefix range 2, which is set aside for this",
      "Leave `gtin` empty and set `identifier_exists` to `no` on these items",
      "Copy the GTIN of a similar branded product so the items match search"
    ],
    "a": [
      2
    ],
    "e": "Google asks for GTINs that are valid by GS1's rules, rejects the restricted ranges 02, 04 and 2, and keeps `identifier_exists` set to `no` for products without identifiers; Walmart tells sellers never to create a fake product ID. A made-up number is not licensed from GS1 and can belong to another product.",
    "w": [
      "Google asks for the product's real GTIN, valid by GS1's rules; a number made from SKUs is not one and can collide with a real product.",
      "Google rejects GTINs in the restricted ranges 02, 04 and 2.",
      "",
      "Another product's GTIN identifies that product, so the channel would merge the listings or reject the item."
    ],
    "s": "https://support.google.com/merchants/answer/7052112",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-04"
    ]
  },
  {
    "id": "gi-ec-05",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A Shopify merchant sells through Google AI Mode with Shopify-powered agentic checkout. A shopper later disputes the charge. Who handles the order, the refund and support?",
    "o": [
      "Google, because the checkout happened on a Google surface",
      "The payment network, because the shopper paid with a token",
      "Shopify, because Shopify's agentic checkout tools took the order",
      "The merchant, who stays the merchant of record for the sale"
    ],
    "a": [
      3
    ],
    "e": "Google says the retailer always remains the merchant of record, and Shopify says the merchant remains the merchant of record and every order flows into the Shopify admin. The merchant takes the payment through its own setup and owns fulfillment, refunds and support.",
    "w": [
      "Google hosts the conversation and the checkout surface, but says the retailer remains the merchant of record.",
      "A token replaces the card number; it does not change who sold the goods.",
      "Shopify provides the tools; the order lands in the merchant's admin and the merchant stays the seller.",
      ""
    ],
    "s": "https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-05"
    ]
  },
  {
    "id": "gi-ec-06",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A shopper tells an agent to buy a pair of running shoes if the price drops below $90 this week, using their Visa. Which AP2 records fit before the price drops?",
    "o": [
      "A closed checkout mandate and a closed payment mandate for the current cart",
      "An open checkout and an open payment mandate with the shopper's limits",
      "No mandate until the agent buys, because AP2 records only finished purchases",
      "A payment mandate only, because AP2 does not record what is being bought"
    ],
    "a": [
      1
    ],
    "e": "AP2 uses open mandates to capture the shopper's constraints, such as the item, a price limit and the allowed payment method, for an agent acting alone, and closed mandates for the exact cart and amount once the purchase is final. Version 0.2 added these human-not-present payments.",
    "w": [
      "Closed mandates bind one finished cart and amount, and the price and timing are not known yet.",
      "",
      "AP2 records the shopper's authority before the purchase too, through open mandates.",
      "AP2 has a checkout mandate for the items as well as a payment mandate."
    ],
    "s": "https://ap2-protocol.org/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-06"
    ]
  },
  {
    "id": "gi-ec-xslt-01",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A stylesheet reads this Google Shopping feed, which has 4 items. `count(//price)` gives 0, and there is no error. What is wrong?",
    "x": "<rss version=\"2.0\" xmlns:g=\"http://base.google.com/ns/1.0\">\n  <channel>\n    <item>\n      <g:id>A100</g:id>\n      <g:price>45.00 USD</g:price>\n    </item>\n    ...",
    "o": [
      "The prices contain the text `USD`, and `count()` counts only elements that hold a number",
      "The path has no prefix, so it looks for a `price` in no namespace",
      "`//` looks only at the children of the root element, so it never gets down to the items",
      "XSLT can't read a file with prefixes until another step has removed them from it"
    ],
    "a": [
      1
    ],
    "e": "In XPath 1.0 a name without a prefix means no namespace, and Google's elements are in `http://base.google.com/ns/1.0`. Declare that address as `xmlns:g` in the stylesheet and write `count(//g:price)`, which gives 4.",
    "w": [
      "`count()` counts the nodes that a path picks, whatever text they hold.",
      "",
      "`//` searches at every depth, so it does get down to the items.",
      "It can. The stylesheet declares the same address with a prefix and uses that prefix in its paths."
    ],
    "s": "https://www.w3.org/TR/xpath-10/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-01"
    ]
  },
  {
    "id": "gi-ec-xslt-02",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A channel must get the client's XML unchanged, except that every `cost` element has to go. Which stylesheet does that, and still works when the client adds a new field?",
    "o": [
      "One template for each field that the channel takes, written out by hand one after the other",
      "Only an empty template that matches `cost`, because everything else is copied by default",
      "A template that runs `<xsl:copy-of select=\"/\"/>`, and an empty template that matches `cost`",
      "The identity template, and an empty template that matches `cost`"
    ],
    "a": [
      3
    ],
    "e": "The identity template copies every node and attribute as it is, also fields that come later. The empty template is more specific, so it runs for each `cost` and writes nothing.",
    "w": [
      "A field that the client adds later has no template, so it is missing or loses its tag.",
      "The built-in rules copy only the text, so every tag and attribute is lost.",
      "`copy-of` copies the whole tree in one step, with the costs in it, and the other template never runs.",
      ""
    ],
    "s": "https://www.w3.org/TR/xslt-10/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-02"
    ]
  },
  {
    "id": "gi-ec-xslt-03",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "After a client changed its export, 40 of 5,000 items in the new feed have the price `NaN USD`. The stylesheet uses `format-number(price, '0.00')`. What do you do first?",
    "o": [
      "Read the source prices of those 40 items; a value such as `12,50` is not a number",
      "Use `round(price)` in place of `format-number`, because it accepts any text with digits in it",
      "Put the price inside `<xsl:if test=\"price\">`, so that items with a bad price are skipped",
      "Send the feed as it is, because 40 of 5,000 items is less than one percent of the catalog"
    ],
    "a": [
      0
    ],
    "e": "`NaN` means not a number: XPath could not read the text as one, as with a decimal comma or an empty element. Look at the 40 values, then fix the rule, for example with `translate(price, ',', '.')`, and ask the client what changed.",
    "w": [
      "",
      "`round()` turns the same text into a number first, so it gives `NaN` too.",
      "The test is true for every `price` element, so the same 40 items still show `NaN`.",
      "Price is a required attribute, so 40 products would go out without a valid one."
    ],
    "s": "https://www.w3.org/TR/xpath-10/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-03"
    ]
  },
  {
    "id": "gi-ec-xslt-04",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A client's file has 1,000 products. 100 of them have 2 sizes each as `variant` elements, and 900 have none. The stylesheet runs `<xsl:apply-templates select=\"product/variant\"/>`, and the feed has 200 items. How many should it have, and why?",
    "o": [
      "200, because a product without a `variant` element is not for sale, so the feed is right",
      "1,000, because each product should give one item with all of its sizes in one field",
      "1,100, because products without a `variant` are never selected",
      "1,200, because a product with sizes needs an item for itself and one for each of its sizes"
    ],
    "a": [
      2
    ],
    "e": "900 single products plus 200 sizes make 1,100 items. Select the others too, with `product/variant | product[not(variant)]`, give `product` its own template, and count again.",
    "w": [
      "The 900 are products with one version. The path skipped them, and no error said so.",
      "Google wants each variant as a separate product, with the same `item_group_id`.",
      "",
      "The product with sizes is only the group. Its sizes are the items, and `item_group_id` holds them together."
    ],
    "s": "https://support.google.com/merchants/answer/6324507",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-04"
    ]
  },
  {
    "id": "gi-ec-xslt-05",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "This part of a stylesheet stops with `Variable 'label' has not been declared`. What is the fix?",
    "x": "<xsl:choose>\n  <xsl:when test=\"price > 100\">\n    <xsl:variable name=\"label\" select=\"'premium'\"/>\n  </xsl:when>\n  <xsl:otherwise>\n    <xsl:variable name=\"label\" select=\"'standard'\"/>\n  </xsl:otherwise>\n</xsl:choose>\n<xsl:value-of select=\"$label\"/>",
    "o": [
      "Declare `label` once before the `choose`, then let each branch change it to its own value",
      "Put one `variable` around the `choose`, and write only the two words inside the branches",
      "Read it as `label` without the dollar sign, because the variable is a local one here",
      "Use two `if` elements in place of `choose`, because a variable set inside an `if` stays after it"
    ],
    "a": [
      1
    ],
    "e": "A variable is visible only to the elements that follow it inside the same parent, so it ends with its `when`. With the `choose` inside one `variable`, the branch that is true writes the value.",
    "w": [
      "A variable can't be changed. `xsltproc` stops with `Redefinition of variable 'label'`.",
      "",
      "Without the dollar sign it is a path to a child element named `label`, so it writes nothing.",
      "A variable inside an `if` also ends with that `if`, so the error is the same."
    ],
    "s": "https://www.w3.org/TR/xslt-10/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-05"
    ]
  },
  {
    "id": "gi-ec-xslt-06",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A product has 3 `image` elements. On your Mac, `<xsl:value-of select=\"image\"/>` writes `a.jpg`. The platform runs the same stylesheet, marked version 2.0, on a 3.0 engine and writes `a.jpg b.jpg c.jpg`. Why?",
    "o": [
      "The platform joined the three images into one field before the stylesheet started",
      "`xsltproc` stops reading a product after the first element whose name repeats",
      "The two engines sort the images in a different order, so the first one is not the same",
      "In 1.0 `value-of` writes the first node; from 2.0 it writes all of them"
    ],
    "a": [
      3
    ],
    "e": "In 1.0, `value-of` turns a set of nodes into the text of its first node. From 2.0 it writes every item, with a space between them. `xsltproc` is a 1.0 engine, so test with the engine that the platform runs.",
    "w": [
      "Nothing in the question joins them, and the 2.0 rule for `value-of` explains the spaces.",
      "It reads the whole file. A `for-each` over `image` writes all three names on the same Mac.",
      "Both start with `a.jpg`. The difference is how many nodes are written, not their order.",
      ""
    ],
    "s": "https://www.w3.org/TR/xslt20/",
    "from": [
      "gaps-industries-2026-12-23:gi-ec-xslt-06"
    ]
  },
  {
    "id": "gi-tx-01",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Must the store collect Illinois sales tax on its own online sales?",
    "x": "A store has no office or stock in Illinois. Over Illinois's 12-month lookback period it sold $60,000 to Illinois buyers in 900 orders. It is December 2026.",
    "o": [
      "Yes: 900 orders is more than the 200-order test.",
      "No: since 2026-01-01 only $100,000 of sales counts.",
      "Yes: since Wayfair, any sale into a state creates nexus.",
      "No: a remote seller owes nothing without a warehouse."
    ],
    "a": [
      1
    ],
    "e": "Illinois removed its 200-transaction test on 2026-01-01. A remote retailer must now collect only once its sales to Illinois reach $100,000 in the lookback period, and $60,000 is below that.",
    "w": [
      "That was the rule until 2025-12-31; Illinois stopped counting orders on 2026-01-01.",
      "",
      "Wayfair let states set sales thresholds; it did not make every sale create nexus.",
      "That is the physical presence rule Wayfair overruled in 2018: above $100,000 the store must collect with no warehouse."
    ],
    "s": "https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-01"
    ]
  },
  {
    "id": "gi-tx-02",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Why does Shopify let the merchant buy only DDP labels for these orders?",
    "x": "A merchant on Shopify collects duties and import taxes at checkout for its UK shoppers.",
    "o": [
      "A DAP delivery bills the shopper at the door, so duty is paid twice.",
      "Only DDP carriers may carry goods that have an HS code on the label.",
      "DDP labels cost less, because the carrier pays the duty out of its fee.",
      "Customs refuses any parcel whose duty was estimated before arrival."
    ],
    "a": [
      0
    ],
    "e": "With DDP (delivered duty paid) the seller's side pays the duty and import tax, so the label carries them; with DAP the receiver pays at delivery. If duty was already collected at checkout and the parcel ships DAP, the carrier asks the shopper to pay again.",
    "w": [
      "",
      "Every carrier moves goods with HS codes; the code sets the duty, not the carrier.",
      "DDP labels include the duty, so they cost more; differences are billed or credited afterwards.",
      "Customs assesses the duty at entry either way; the checkout amount is the seller's estimate of it."
    ],
    "s": "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/ddp-ddu",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-02"
    ]
  },
  {
    "id": "gi-tx-03",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "q": "How should the Irish seller handle VAT on this invoice?",
    "x": "A software company in Ireland sells a yearly subscription to a company in Germany. The buyer gives a German VAT number, and VIES confirms it is valid.",
    "o": [
      "Charge Irish VAT; the buyer claims it back from Ireland.",
      "Charge German VAT and declare it through the One Stop Shop.",
      "Charge nothing, since software sold to businesses is exempt.",
      "Charge none; write reverse charge so the buyer declares it."
    ],
    "a": [
      3
    ],
    "e": "For services to a business in another EU country, the buyer accounts for the VAT under the reverse charge. The seller charges none, shows the buyer's VAT number and the words reverse charge (VAT Directive Articles 226(4) and 226(11a)), and the buyer declares the VAT in Germany.",
    "w": [
      "Irish VAT is for Irish customers; for a business buyer elsewhere in the EU the tax moves to the buyer's country.",
      "The One Stop Shop is for sales to consumers, not to businesses with a valid VAT number.",
      "The service is taxable; the buyer declares the tax, so it is not exempt.",
      ""
    ],
    "s": "https://europa.eu/youreurope/business/taxation/vat/cross-border-vat/index_en.htm",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-03"
    ]
  },
  {
    "id": "gi-tx-04",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "q": "What should a diagnostic agent propose first?",
    "x": "Run log for invoice INV-2026-0042 to a Belgian buyer over Peppol: mapped ok, schema ok, rules failed BR-CO-15, sent no. The payload: total without VAT 1000.00, total VAT 200.00, total with VAT 1250.00.",
    "o": [
      "Ask the buyer why it refused the invoice, then wait for a reply.",
      "Look the buyer up again in the Peppol directory, then resend it.",
      "Fix the totals at the source: 1,000 plus 200 is 1,200, not 1,250.",
      "Resend the same file, since a failed rules check is often temporary."
    ],
    "a": [
      2
    ],
    "e": "BR-CO-15 says the total with VAT must equal the total without VAT plus the total VAT. The file never left the sender's side, so the cause is in the data: correct it in the ERP export or the mapping, validate again, then send.",
    "w": [
      "A refusal comes from the buyer after delivery; this invoice was never sent.",
      "The directory lookup comes after validation, and the invoice failed before it.",
      "",
      "A rules check fails the same way every time until the data changes."
    ],
    "s": "https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-15/",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-04"
    ]
  },
  {
    "id": "gi-tx-05",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "q": "As of December 2026, in which setup must the tax system check each invoice before the buyer receives it?",
    "o": [
      "Germany: B2B e-invoices in XRechnung or ZUGFeRD between firms.",
      "Italy: invoices sent through the SdI, which can reject them.",
      "Belgium: B2B e-invoices sent between Peppol access points.",
      "An EU cross-border sale with a valid VAT number and reverse charge."
    ],
    "a": [
      1
    ],
    "e": "Italy uses clearance: every e-invoice goes through the SdI (Sistema di Interscambio), which checks it and either delivers it to the buyer or sends a rejection notice with a code. Germany and Belgium are post-audit: invoices go from seller to buyer and the tax office checks them later.",
    "w": [
      "Germany checks invoices later, in audits; there is no clearance step.",
      "",
      "Belgium's 2026 mandate runs from seller to buyer over Peppol; e-reporting starts only in 2028.",
      "Reporting cross-border sales to tax offices under ViDA starts only on 2030-07-01."
    ],
    "s": "https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-05"
    ]
  },
  {
    "id": "gi-tx-06",
    "t": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Under Global-e's terms, who is the seller of record and who is the importer of record?",
    "x": "A US merchant uses Shopify Managed Markets. A shopper in Germany buys a coat, with duties included in the price.",
    "o": [
      "The merchant is the seller; Global-e is the importer of record.",
      "Shopify is the seller; the carrier is the importer of record.",
      "The merchant is both; Global-e only processes the payment.",
      "Global-e is the seller of record; the shopper is the importer."
    ],
    "a": [
      3
    ],
    "e": "Global-e's merchant terms for Shopify (version 3, effective 2026-11-16) make Global-e the legal seller, merchant of record and exporter of record, and the shopper the importer of record. So Global-e charges and remits the tax and handles the duties collected at checkout, and the merchant needs no tax registration in Germany.",
    "w": [
      "Global-e, not the merchant, is the legal seller in Managed Markets.",
      "Shopify runs the platform and the carrier moves the parcel; neither is the seller.",
      "A merchant of record is the seller in law, not only a payment provider.",
      ""
    ],
    "s": "https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html",
    "from": [
      "gaps-industries-2026-12-23:gi-tx-06"
    ]
  },
  {
    "id": "gi-cr-01",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A fund holds ETH in Prime Vault and must sell part of it by 4:00 PM tomorrow. What should the plan do first?",
    "o": [
      "Place the sell order now, since Vault assets trade where they sit",
      "Start a sweep to the trading balance today; line up the approvers",
      "Move the ETH to the Prime Custody omnibus wallet to keep it staked",
      "Ask Coinbase to skip the approvals, because the deadline is close"
    ],
    "a": [
      1
    ],
    "e": "Vault assets cannot trade where they sit, so they must be swept to the trading balance first. The sweep is a withdrawal from cold storage: consensus approval, perhaps a video call, then a processing batch of usually two to three hours, so starting today leaves room for all of it.",
    "w": [
      "Prime Vault is custody only; a trade needs the assets swept to the trading balance first.",
      "",
      "Prime Custody's omnibus wallet does not stake, and the move would not be quicker.",
      "Consensus approval is the client's own control, and skipping it defeats its purpose."
    ],
    "s": "https://help.coinbase.com/en/prime/prime-custody/introduction",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-01"
    ]
  },
  {
    "id": "gi-cr-02",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "q": "A plain ETH transfer uses 21,000 gas. The base fee is 20 gwei and the tip is 1 gwei. How much ETH goes to the validator?",
    "o": [
      "0.000441 ETH",
      "0.00042 ETH",
      "0.000021 ETH",
      "0.021 ETH"
    ],
    "a": [
      2
    ],
    "e": "Only the tip goes to the validator: 21,000 times 1 gwei is 21,000 gwei, or 0.000021 ETH. The base fee part, 21,000 times 20 gwei or 0.00042 ETH, is burned.",
    "w": [
      "That is the whole fee; the base fee part is burned, not paid out.",
      "That is the burned base fee, not the validator's share.",
      "",
      "That mixes up the units: a gwei is a billionth of an ETH, not a millionth."
    ],
    "s": "https://ethereum.org/en/developers/docs/gas/",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-02"
    ]
  },
  {
    "id": "gi-cr-03",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A Vault client holds 10,000 VELO and wants the new AERO. What must the notice tell them, and what will they get?",
    "x": "Prime notice of 2026-10-28: legacy AERO converts 1 for 1 and VELO at about 0.044 new AERO each, from November 2 to 6. Prime Trading converts automatically. Prime Vault balances do not convert.",
    "o": [
      "Move VELO to Prime Trading before November 2; they get about 440 AERO",
      "Nothing to do; they get 10,000 AERO in the Vault on November 6",
      "Stake the VELO in the Vault before November 2; they get about 4,400 AERO",
      "Withdraw after November 6 to any wallet; they get about 440 VELO back"
    ],
    "a": [
      0
    ],
    "e": "Vault balances did not convert, so a Vault client had to move the VELO to Prime Trading before the November 2 cut-off. At about 0.044 AERO per VELO, 10,000 VELO becomes about 440 AERO.",
    "w": [
      "",
      "Vault balances did not convert automatically, and VELO does not convert 1 for 1.",
      "Staking does not convert a token, and 10,000 times 0.044 is about 440, not 4,400.",
      "Waiting past the cut-off misses the conversion, and the conversion pays AERO, not VELO."
    ],
    "s": "https://status.prime.coinbase.com/history.rss",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-03"
    ]
  },
  {
    "id": "gi-cr-04",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A New York limited purpose trust company decides to delist a coin. Which plan fits NYDFS's 2023 guidance?",
    "o": [
      "Tell customers today, and delist the coin one week later",
      "Tell NYDFS first, customers 10 business days later, and delist 30 days after",
      "Delist at once, then tell NYDFS and the customers within 30 days",
      "Tell customers 30 days ahead, and tell NYDFS about it on the day of the delisting"
    ],
    "a": [
      1
    ],
    "e": "The guidance generally expects at least 30 calendar days' written notice to customers, and notice to NYDFS at least 10 business days before the customers are told. So the regulator hears first, and the delisting comes at least 30 days after the customer notice.",
    "w": [
      "One week is far short of the 30 calendar days the guidance generally expects.",
      "",
      "Delisting first and telling people later is the reverse of what the guidance asks.",
      "NYDFS must hear before the customers do, not on the delisting day."
    ],
    "s": "https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-04"
    ]
  },
  {
    "id": "gi-cr-05",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In DuneSQL, which filter finds the transactions sent from the address 0xc8ebccc5f5689fa8659d83713341e5ad19349448?",
    "o": [
      "`WHERE \"from\" = '0xc8ebccc5f5689fa8659d83713341e5ad19349448'`",
      "`WHERE from = 0xc8ebccc5f5689fa8659d83713341e5ad19349448`",
      "`WHERE \"from\" = 0xc8ebccc5f5689fa8659d83713341e5ad19349448`",
      "`WHERE \"from\" LIKE '%c8ebccc5f5689fa8659d83713341e5ad19349448'`"
    ],
    "a": [
      2
    ],
    "e": "Dune stores addresses as varbinary, so the address is written as a 0x literal with no quotes. The column name \"from\" needs double quotes, because FROM is a SQL keyword.",
    "w": [
      "Single quotes make the address text, and text does not match varbinary bytes.",
      "Without double quotes, from is read as the SQL keyword, so the query fails.",
      "",
      "LIKE works on text, and the column holds bytes, so the comparison fails."
    ],
    "s": "https://dune.com/docs/query-engine/datatypes",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-05"
    ]
  },
  {
    "id": "gi-cr-06",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "What is the most likely mistake, and the fix?",
    "x": "A query adds up the raw value of every USDC Transfer log on Ethereum for one day and gets 3,000,000,000,000,000.",
    "o": [
      "Divide by 1e18, because every token has 18 decimals like ETH",
      "Halve the total, because logs count each transfer twice",
      "Add a block_time filter, which will shrink the total to the right size",
      "Divide by 1e6, because USDC has 6 decimals, not the usual 18"
    ],
    "a": [
      3
    ],
    "e": "Chains store whole units. USDC has 6 decimals, so the raw total divided by 1e6 is 3 billion USDC. The amount column of tokens.transfers already applies the decimals.",
    "w": [
      "Decimals differ by token, and USDC has 6, not 18.",
      "Each Transfer log is one transfer; halving would make the total wrong.",
      "A time filter changes the speed and the range, not the units of the values.",
      ""
    ],
    "s": "https://developers.circle.com/cpn/guides/transactions/grant-usdc-allowance-to-permit2",
    "from": [
      "gaps-industries-2026-12-23:gi-cr-06"
    ]
  },
  {
    "id": "gi-mk-01",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which trades happen?",
    "x": "Book: best bid 99.50 for 5. Asks: 100.00 for 3 (one order), then 100.25 for 4. A buy limit order for 5 at 100.25 arrives.",
    "o": [
      "5 at 100.25, the incoming order's limit price",
      "3 at 100.00, then 2 at 100.25",
      "3 at 100.00, and the other 2 rest as a bid at 100.25",
      "5 at 100.10, the average of the two ask levels"
    ],
    "a": [
      1
    ],
    "e": "The order takes the best ask first, 3 at 100.00, at the resting order's price, then 2 at the next level, 100.25, which its limit allows. Nothing is left to rest.",
    "w": [
      "Trades print at the resting orders' prices, not at the incoming limit.",
      "",
      "The limit of 100.25 lets the order keep filling at the 100.25 level, so nothing rests.",
      "Each fill prints at its level's own price; there is no averaged trade."
    ],
    "s": "https://docs.cdp.coinbase.com/exchange/concepts/matching-engine",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-01"
    ]
  },
  {
    "id": "gi-mk-02",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer rebuilds the book from MBO data, and after busy trading some price levels show negative sizes. Which bug is most likely?",
    "o": [
      "They kept prices as integers instead of converting them to floats",
      "They requested the MBO data one symbol at a time",
      "They sorted the records by ts_recv instead of by ts_event",
      "They took size out on trades and fills as well as on cancels"
    ],
    "a": [
      3
    ],
    "e": "Trade and fill records describe the match and do not change the book; the cancel or modify records that come with them remove the size. Applying both removes the size twice, which drives levels below zero.",
    "w": [
      "Integer prices are how Databento stores them, and they cannot make sizes negative.",
      "One symbol at a time is fine: each book belongs to one instrument anyway.",
      "Sorting by ts_recv is what Databento's docs advise.",
      ""
    ],
    "s": "https://databento.com/docs/standards-and-conventions/common-fields-enums-types",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-02"
    ]
  },
  {
    "id": "gi-mk-03",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer wants the bid-ask spread through the day for 500 option contracts and finds MBP-1 too big and too costly. What do you suggest?",
    "o": [
      "MBO, which has every order and so the most exact spread",
      "TBBO, which gives the quote at every moment of the day",
      "BBO sampled each second or minute (bbo-1s or bbo-1m)",
      "OHLCV-1m bars, which include the bid and the ask"
    ],
    "a": [
      2
    ],
    "e": "BBO gives the best bid and offer each second or minute, far smaller than MBP-1, and Databento says most of its options users choose it. TBBO only has quotes at trades, and bars have no bid or ask.",
    "w": [
      "MBO is the largest schema, so it would cost more, not less.",
      "TBBO has the quote only at each trade, so quiet contracts would show stale spreads.",
      "",
      "OHLCV bars hold trade prices and volume, not the bid and the ask."
    ],
    "s": "https://databento.com/docs/faqs/difference-between-mbp-and-tbbo",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-03"
    ]
  },
  {
    "id": "gi-mk-04",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer merges records from two Databento datasets, sorts them by ts_event, and finds records out of order for one symbol. What do you tell them?",
    "o": [
      "Sort by ts_recv, the capture time, which never goes backwards per symbol",
      "Sort by ts_event again, but in UTC, because each venue records its local time",
      "Add ts_in_delta to ts_event, which gives the true time of each event",
      "Sort by the sequence field alone, which is the same across datasets"
    ],
    "a": [
      0
    ],
    "e": "ts_event is the venue's clock: it is not adjusted, can repeat or go backwards, and some venues give only milliseconds. ts_recv is Databento's hardware capture time, guaranteed never to go backwards for a symbol, and the docs sort by it. Records can share a ts_recv, so use a stable sort.",
    "w": [
      "",
      "All the timestamps are already nanoseconds since 1970 in UTC, so the time zone is not the problem.",
      "ts_in_delta is how long before ts_recv the venue sent the message, not a correction to ts_event.",
      "Sequence numbers come from each venue's feed and do not line up across datasets."
    ],
    "s": "https://databento.com/docs/standards-and-conventions/common-fields-enums-types",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-04"
    ]
  },
  {
    "id": "gi-mk-05",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On 2026-12-21 a customer requests ES trades from GLBX.MDP3 with the symbol ES and stype_in raw_symbol, and gets nothing. Which request works?",
    "o": [
      "Symbol ESZ6 with stype_in raw_symbol",
      "Symbol ES.FUT with stype_in parent",
      "Symbol ES.c.0 with stype_in raw_symbol",
      "Symbol ES with stype_in instrument_id"
    ],
    "a": [
      1
    ],
    "e": "ES is a product, not a CME raw symbol. ES.FUT with stype_in parent returns all ES futures and futures spreads; ESH7 as a raw symbol, or ES.c.0 as a continuous symbol, would also work.",
    "w": [
      "ESZ6 expired on 2026-12-18, so it has no trades on 2026-12-21.",
      "",
      "ES.c.0 is a continuous symbol, so stype_in must be continuous.",
      "An instrument ID is a number, and ES is not one."
    ],
    "s": "https://databento.com/docs/standards-and-conventions/symbology",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-05"
    ]
  },
  {
    "id": "gi-mk-06",
    "t": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer stores a year of trades keyed only by instrument_id and finds two different contracts under one ID. Why?",
    "o": [
      "They mixed MBP-1 and trades records, which number their instruments separately",
      "Databento files a future and its options under the parent's ID",
      "The ID changed when they switched from historical to live data",
      "An ID is unique only within a day, and some publishers remap IDs daily"
    ],
    "a": [
      3
    ],
    "e": "Databento guarantees an instrument ID only within a day, some publishers remap IDs daily, and a symbol can point to different instruments on different dates. Store the date and the symbol mapping with each ID.",
    "w": [
      "The schemas of one dataset share the same instrument IDs.",
      "A parent symbol groups instruments for a request; each instrument keeps its own ID.",
      "Live and historical data use the same symbology and IDs.",
      ""
    ],
    "s": "https://databento.com/docs/standards-and-conventions/symbology",
    "from": [
      "gaps-industries-2026-12-23:gi-mk-06"
    ]
  },
  {
    "id": "gi-ctv-01",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "analyst",
      "support"
    ],
    "imp": {
      "analyst": "more",
      "support": "more"
    },
    "q": "You test a 30-second video ad on a Fire TV debug build. Which part of the beacon log is the defect?",
    "x": "Seconds after the ad request: impression 2.0 (3 calls), start 2.0, firstQuartile 9.5, midpoint 17.0, thirdQuartile 24.5, complete 32.0, complete 32.1",
    "o": [
      "The second complete at 32.1, which double counts the view",
      "The 3 impression calls, which should be spread over the ad",
      "start at 2.0, which should wait until the first quartile",
      "The quartiles, which should be 10 seconds apart for this ad"
    ],
    "a": [
      0
    ],
    "e": "Impressions fire together with start, and quartiles 7.5 seconds apart match a 30-second ad. complete fires once per play, so the second call is a duplicate that inflates completed views.",
    "w": [
      "",
      "VAST asks for all impression URLs at the same moment, so three calls together are right.",
      "start fires when playback begins, with the impression, not at 25 percent.",
      "A 30-second ad has a quartile every 7.5 seconds of play, as the log shows."
    ],
    "s": "https://github.com/InteractiveAdvertisingBureau/VAST4.x/blob/main/4.4.md",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-01"
    ]
  },
  {
    "id": "gi-ctv-02",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "less"
    },
    "q": "A CTV publisher's player does not run VPAID. The advertiser wants an interactive end card and third-party viewability measurement. What should the VAST carry?",
    "o": [
      "A VPAID script as its only MediaFile, to do both jobs at once",
      "A SIMID creative, plus Open Measurement scripts in AdVerifications",
      "A Wrapper that sends the player to the advertiser's own video player",
      "A NonLinear overlay that carries only a ClickThrough URL"
    ],
    "a": [
      1
    ],
    "e": "VPAID is deprecated. SIMID runs the interactive layer in a sandbox while the player keeps the video, and Open Measurement runs the verification vendor's script beside the ad.",
    "w": [
      "The player rejects VPAID, so the ad fails.",
      "",
      "A Wrapper only points to another ad server for VAST; it cannot replace the player.",
      "A click URL gives neither an interactive layer nor verification."
    ],
    "s": "https://iabtechlab.com/standards/simid/",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-02"
    ]
  },
  {
    "id": "gi-ctv-03",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "A dynamic pod request has poddur 90, maxseq 3, rqddurs [15, 30] and mincpmpersec 0.40. A buyer bids a 30-second ad at a 10.00 CPM. What happens?",
    "o": [
      "It can win, because 10.00 is far above the 0.40 floor",
      "It must be cut to 15 seconds before it can qualify",
      "It misses the 12.00 floor for 30 seconds and cannot win",
      "It can win only if it asks for the first slot in the pod"
    ],
    "a": [
      2
    ],
    "e": "mincpmpersec is a floor per second for the dynamic part of a pod, so a 30-second ad must bid at least 0.40 times 30, a 12.00 CPM.",
    "w": [
      "0.40 is per second, not per ad.",
      "Only 15 and 30 seconds are allowed, and a shorter ad would be a different creative, not this bid.",
      "",
      "Asking for a slot does not lift a bid over the floor."
    ],
    "s": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-03"
    ]
  },
  {
    "id": "gi-ctv-04",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "analyst": "less",
      "data-ai": "less"
    },
    "q": "On an SSAI stream, a verification vendor counts 30 percent fewer impressions than the stitcher, and says most calls came from a few data center addresses. What is the likeliest cause?",
    "o": [
      "The pod held more ads than the request's maxseq allowed",
      "The mezzanine file was still downloading, so error 407 fired on many ads",
      "The app's app-ads.txt file lists the wrong seller",
      "The stitcher's calls lack X-Device-IP and X-Device-User-Agent"
    ],
    "a": [
      3
    ],
    "e": "VAST asks stitchers to forward the viewer's IP and user agent in these headers. Without them every call comes from the server's few addresses, and invalid traffic filters drop many of them.",
    "w": [
      "A pod over maxseq is a building error; it does not explain calls from server addresses.",
      "Error 407 skips a creative until it is transcoded; it does not change where calls come from.",
      "app-ads.txt affects whether buyers trust the seller, not how a vendor counts a delivered impression.",
      ""
    ],
    "s": "https://github.com/InteractiveAdvertisingBureau/VAST4.x/blob/main/4.4.md",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-04"
    ]
  },
  {
    "id": "gi-ctv-05",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "analyst",
      "support"
    ],
    "imp": {
      "analyst": "more",
      "support": "more"
    },
    "q": "You proxy a release build of a Fire TV app through Charles. HTTP calls show, but no HTTPS ad call decrypts, though the Charles certificate is installed on the device. What is the best next step?",
    "o": [
      "Reinstall the certificate and restart the Fire TV",
      "Ask for a debug build that trusts user certificates",
      "Switch the release build to plain HTTP for the test",
      "Read the calls in the Roku debug console instead"
    ],
    "a": [
      1
    ],
    "e": "Fire OS is based on Android. Since Android 7, apps trust user-added certificates only if their network security config says so, which is normally limited to debug builds.",
    "w": [
      "The certificate is already installed; the app, not the device, refuses it.",
      "",
      "A tester cannot change a release build, and plain HTTP would test a different app.",
      "The Roku console shows Roku apps only."
    ],
    "s": "https://developer.android.com/privacy-and-security/security-config",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-05"
    ]
  },
  {
    "id": "gi-ctv-06",
    "t": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "analyst",
      "support"
    ],
    "imp": {
      "analyst": "more",
      "support": "more"
    },
    "q": "You must confirm the quartile beacons of a Roku app that uses Roku's ad framework. Where do you look first?",
    "o": [
      "The publisher's monthly ad revenue report",
      "The Roku mobile app's network log on a phone on the same Wi-Fi network",
      "The app-ads.txt file on the developer's website, line by line",
      "The device's debug console with the ad framework's debug output on"
    ],
    "a": [
      3
    ],
    "e": "Roku requires apps to fire ad beacons through its ad framework, and with debug output on, the console logs each tracker it fires.",
    "w": [
      "A revenue report gives totals days later, not each call of one ad play.",
      "The phone app is a remote control; it does not carry the TV app's calls.",
      "app-ads.txt lists authorized sellers; it shows no beacons.",
      ""
    ],
    "s": "https://developer.roku.com/dev/docs/cert-tests",
    "from": [
      "gaps-industries-2026-12-23:gi-ctv-06"
    ]
  },
  {
    "id": "gi-cap-01",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "An owner wants to sign one combined change order each month for all of that month's approved changes. Which Procore prime contract setting fits?",
    "o": [
      "1 tier: each change order is created and signed on its own, one at a time",
      "2 tiers: PCOs are grouped straight into a PCCO",
      "3 tiers: PCOs go into CORs, and approved CORs into one PCCO",
      "No setting: Procore cannot combine a month's changes"
    ],
    "a": [
      2
    ],
    "e": "Procore recommends 2 tiers unless billing groups all of the month's approved changes into one combined change order for signature. The 3-tier setting does that: CORs are approved first and then grouped into a single PCCO.",
    "w": [
      "1 tier creates each PCCO directly, with no grouping step.",
      "2 tiers have no approval step before the PCCO, so Procore points combined monthly signing to 3 tiers.",
      "",
      "The 3-tier setting exists for this case."
    ],
    "s": "https://support.procore.com/faq/what-are-the-different-change-order-tiers",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-01"
    ]
  },
  {
    "id": "gi-cap-02",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "The owner signed a $40,000 PCCO that includes a subcontractor's $34,000 price plus markup. Two weeks later the subcontractor says it cannot bill the work. What is missing?",
    "o": [
      "The SCO, a commitment change order, for $34,000",
      "A new COR to the owner for the $6,000 markup",
      "A change event for the markup on the owner side",
      "A second owner signature on the pay application"
    ],
    "a": [
      0
    ],
    "e": "The PCCO changed the owner's contract, not the subcontract. The subcontractor can bill only after its own change order, the SCO (Procore's commitment change order), raises its contract value.",
    "w": [
      "",
      "The markup is already inside the signed PCCO.",
      "A change event records a possible change; this one is already approved.",
      "The owner's side is done; the gap is on the subcontract."
    ],
    "s": "https://support.procore.com/products/online/user-guide/project-level/prime-contracts/tutorials/create-a-commitment-change-order-from-a-prime-contract-change-order",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-02"
    ]
  },
  {
    "id": "gi-cap-03",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "Last month a subcontractor billed $500,000 of chillers as stored materials in column F of the G703. This month they are installed and nothing new arrived. How should this month's line read?",
    "o": [
      "F keeps $500,000, because the owner already paid for it",
      "The $500,000 moves from F to E, and G stays the same",
      "E gets $500,000 and F keeps it, so G rises by $500,000",
      "D rises by $500,000, and E and F are both zero"
    ],
    "a": [
      1
    ],
    "e": "AIA's G703 instructions move stored materials from F into E (work completed this period) when they are incorporated; payment alone does not reduce F. G, the total completed and stored, already counted the chillers, so it stays the same.",
    "w": [
      "Payment does not reduce F, but installation does.",
      "",
      "Keeping it in both columns counts the chillers twice.",
      "D takes only the previous D and E, never last month's F."
    ],
    "s": "https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-03"
    ]
  },
  {
    "id": "gi-cap-04",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "On a federal fixed-price construction contract, a subcontractor asks to bill switchgear stored at the maker's yard. The contract says nothing about material stored off the site. What does FAR 52.232-5 allow?",
    "o": [
      "Bill it, since title passed to the contractor when the order was placed",
      "Bill half now and the rest when it is delivered",
      "Bill it if the switchgear is insured at the yard",
      "Leave it out until delivery, since the contract does not allow it"
    ],
    "a": [
      3
    ],
    "e": "FAR 52.232-5 lets progress payments count material delivered on the site. Material stored elsewhere counts only if the contract specifically allows it and the contractor shows title and that the material will be used on the job.",
    "w": [
      "Title alone is not enough when the contract does not allow off-site material.",
      "The clause has no half-payment rule for stored material.",
      "Insurance does not replace the contract's permission.",
      ""
    ],
    "s": "https://www.acquisition.gov/far/52.232-5",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-04"
    ]
  },
  {
    "id": "gi-cap-05",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A floor has 150 desks and 200 assigned people. Badge counts of unique people for one week: 90, 140, 146, 120, 54. What is the right reading?",
    "o": [
      "The floor is 110 percent used, so it is overfull",
      "The floor is 133 percent used, with 200 people on 150 desks",
      "About 73 percent average use, but the 146 peak leaves little to cut",
      "Use is 55 percent, so nearly half of the desks can be given up right now"
    ],
    "a": [
      2
    ],
    "e": "The average is 550 divided by 5, 110 people, about 73 percent of 150 desks. The peak day uses 146 of 150, so cutting desks needs a plan for the busy days first, such as team days.",
    "w": [
      "110 is the average number of people, not a percent of desks.",
      "200 on 150 is the sharing ratio, 1.33 to 1, not use.",
      "",
      "110 of 200 assigned is attendance; on the 146 peak, half the desks would be far too few."
    ],
    "s": "https://files.gao.gov/reports/GAO-26-108089/index.html",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-05"
    ]
  },
  {
    "id": "gi-cap-06",
    "t": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A company has leased a newly built-out office suite in Fairfax County, Virginia. It is furnished, and movers are booked for Saturday. Which item must the company have before its staff occupy the suite?",
    "o": [
      "Its own Non-Residential Use Permit (Non-RUP)",
      "The final lien waiver from the general contractor",
      "A closed punch list with every item finished",
      "The final payment to the furniture vendor"
    ],
    "a": [
      0
    ],
    "e": "Fairfax County says each business needs a Non-Residential Use Permit before it occupies a commercial space, issued after zoning, building and parking checks. It works as the use and occupancy permit and does not pass from an earlier occupant.",
    "w": [
      "",
      "Lien waivers protect the owner's payments; they do not allow occupancy.",
      "Minor punch list items can stay open after move-in if they do not block use.",
      "Paying a vendor does not make the space legal to occupy."
    ],
    "s": "https://www.fairfaxcounty.gov/topics/commercial-business-locations-occupying-commercial-space",
    "from": [
      "gaps-industries-2026-12-23:gi-cap-06"
    ]
  }
]);
