# Voice agents and contact centers: working notes (writer `voice`, 2026-12-23)

Draft for research note 52 (`research/52-gaps-industries-2026-12-23.md`). The coordinator merges the draft into the site. This file records the facts, the sources, what was checked on the site and what was left out.

## What the draft adds

- Subject `ind-voice`, "Voice agents and contact centers" (group `industry`).
- Sections: `gi-vo-loop` (Voice agents: listen, think, speak, hand over), `gi-vo-center` (Contact centers: routing, queues and the numbers), `gi-vo-phone` (Phone lines for software: SIP, recording, caller ID and texts).
- Quiz questions `gi-vo-01` to `gi-vo-06`.
- 26 term cards: `ivr`, `acd`, `ccaas`, `skills-based-routing`, `average-handle-time`, `first-contact-resolution`, `containment-rate`, `contact-center-service-level` (local), `workforce-management`, `contact-center-qm` (local), `barge-in`, `end-of-turn-detection`, `voice-activity-detection`, `word-error-rate`, `speech-to-speech-model`, `warm-transfer`, `nlu`, `sip`, `sip-trunk`, `rtp`, `session-border-controller`, `siprec`, `teams-compliance-recording`, `trader-turret` (local), `stir-shaken`, `10dlc`.

## Who needs it (open applications, tracker rows)

| Employer and row | What its card says | Tags given |
|---|---|---|
| Talkdesk, Associate Solutions Engineer (23) | The main test is a panel demo on a Talkdesk instance for a made-up client; its CXA AI agents were asked about in 2025 and 2026 | Center and loop: solutions More |
| NICE, AI Interactions Engineer CX (65) | Technical panel on conversation design; the posting names CCaaS, ACD and IVR integrations as an advantage | Loop and center: data-ai and solutions More; phone: data-ai Less |
| Kin Insurance, Revenue Operations Analyst, AI Agents (70) | Hiring manager round likely probes QA of its AI phone agents (inferred); bonus skills name contact-center systems and telephony infrastructure | Loop, center and phone: analyst More |
| ElevenLabs, Forward Deployed Engineer (79) | Customer case round solved with ElevenAgents | Loop: solutions More |
| Telnyx, Forward Deployed Engineer, GTM (156) | Loop not published; agents run on Telnyx voice, messaging and AI APIs; bonus for telecom and CPaaS | Loop and phone: solutions More; STIR/SHAKEN and 10DLC parts Less |
| NICE, Product Solution Consultant (184) | Peer and technical interviews follow the posting: SIPREC and SBC capture, Teams recording | Phone: solutions More |
| RainFocus, Client Care Analyst (203) | The desk is measured on handle times | `average-handle-time` term: support More; center section: support Less |
| Alarm.com, Program Manager, Corporate IT (69) | Hiring manager round likely asks which service desk KPIs to pick (inferred) | `first-contact-resolution` term: pm More; center section: pm Less |

## A tagging note for the coordinator

The brief tags "a posting names it, but no round is known to test it" as Less important. The owner's rule of 2026-12-23 says: when the evidence on the rounds is thin either way, tag by the posting, More important if it names the topic, otherwise Less important. Where the two differ, the draft follows the owner's rule:

- analyst More on `gi-vo-phone`, because Kin's posting names telephony infrastructure;
- the Telnyx sheet placements (`fde` round `design`, `gtm` round `live`) More, because the posting names its voice and messaging APIs;
- support More on the `average-handle-time` term, because RainFocus's posting names handle times.

The STIR/SHAKEN and 10DLC blocks and terms stay Less: no posting names them, and Telnyx's says only "telecom, CPaaS".

## Facts and sources (all read 2026-12-23)

### The voice agent loop (`gi-vo-loop`)

- Twilio, "A Guide to Core Latency in AI Voice Agents (Cascaded Edition)", 2025-11-17, https://www.twilio.com/en-us/blog/developers/best-practices/guide-core-latency-ai-voice-agents : median targets, upper limits in brackets: mouth to ear 1,115 ms (1,400), platform turn gap 885 (1,100), speech to text 350 (500), model first token 375 (750), text to speech first byte 100 (250). The mouth-to-ear gap starts when the user stops speaking. Fixed endpointing: "Most defaults are set around 500ms". The targets are "starting benchmarks". A vendor blog, used because it is the vendor's own published target set.
- ElevenLabs, Conversation flow (undated), https://elevenlabs.io/docs/agents-platform/customization/conversation-flow : turn timeout 1 to 30 seconds; interruptions are an agent setting (Advanced tab, client events); turn them off "when the complete delivery of information is crucial, such as legal disclaimers or safety instructions"; ignore terms up to 300 per agent, 20 characters each ("Okay, got it!" matches, "Okay, wait" still interrupts); soft timeout default -1 (off), 0.5 to 8.0 seconds, 3.0 recommended, once per turn; turn eagerness Eager, Normal, Patient.
- ElevenLabs, Transfer to number (undated), https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number : phone calls only; conference (default), SIP REFER (the trunk must allow REFER), cold, and warm (the operator hears the agent's summary first; only on the Twilio and Exotel integrations, not on SIP trunks).
- ElevenLabs, Latency optimization (undated), https://elevenlabs.io/docs/developers/best-practices/latency-optimization : its fastest voice models have a median model latency of about 100 ms, not counting network and app time.
- Deepgram, Flux quickstart, https://developers.deepgram.com/docs/flux/quickstart : about 260 ms end-of-turn detection; events EndOfTurn, EagerEndOfTurn and TurnResumed; eot_threshold default 0.7; eot_timeout_ms default 5000.
- OpenAI, Realtime voice activity detection, https://developers.openai.com/api/docs/guides/realtime-vad : server VAD example with threshold 0.5, prefix padding 300 ms and silence 500 ms; semantic VAD with an eagerness setting; interrupt_response and create_response apply to speech-to-speech sessions only.
- Microsoft Learn, Test accuracy of a custom speech model (updated 2026-12-16), https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-custom-speech-evaluate-data : WER = (insertions + deletions + substitutions) / words in the reference, times 100; 5 to 10% good, 20% acceptable, 30% or more poor; call center audio is often 8 kHz and scores worse.
- Amazon Lex V2, core concepts, https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html : intents, slots and slot types; the bot prompts for required slots; every bot has a fallback intent; assisted NLU uses LLMs.
- Telnyx release note, 2025-09-29, https://telnyx.com/release-notes/warm-transfers-voice-ai : a warm transfer passes user inputs, assistant replies, detected intents and collected data.

### Contact centers (`gi-vo-center`)

- Amazon Connect, Metric definitions in Connect Customer, https://docs.aws.amazon.com/connect/latest/adminguide/metrics-definitions.html : average handle time includes talk, hold and after-contact work (and pause time for tasks); service level X is contacts removed from the queue within X seconds (answered, abandoned or callback requested) over contacts queued, with preset X values from 15 to 600 seconds; abandonment rate is abandoned over queued, times 100, and callbacks do not count as abandoned; average queue answer time is also called average speed of answer; occupancy is contact time over contact time plus idle time; AI handoff rate is AI handoffs over AI-involved contacts, times 100.
- Amazon: the docs say Amazon Connect Customer is the current name of Amazon Connect; About Amazon, 2026-04-28 (updated 2026-09-17), https://www.aboutamazon.com/news/aws/amazon-connect-ai-business-set : the family is Connect Decisions, Talent, Customer and Health. Product page, https://aws.amazon.com/connect/ : voice $0.038 a minute, chat $0.010, email $0.080 and SMS $0.014 a message; AI self-service included, no seat fee; 23 million+ interactions a day (the page names no period).
- NICE glossary, ACD (updated 2026-09-28), https://www.nice.com/glossary/what-is-contact-center-acd-automatic-call-distributor : "The ACD is primarily responsible for routing and queue distribution", while the IVR "interacts with callers through menus, speech or self-service"; routing methods and ACD metrics.
- NICE glossary, FCR (updated 2026-09-22), https://www.nice.com/glossary/what-is-contact-center-first-contact-resolution-fcr : FCR = resolved first contacts / eligible first contacts x 100; resolution judged by a time window, a disposition code, customer confirmation or a mix; "no universal benchmark".
- NICE, Virtual Agent Containment Rate, Used Honestly (undated), https://www.nice.com/ai-virtual-agent-platform/virtual-agent-containment-rate : honest containment = contained and verified-resolved and no repeat contact within the window; deflection counts every contact that did not reach a person; split by intent, language and hour; no universal benchmark.
- Genesys Cloud, Routing and evaluation methods, https://help.genesys.cloud/articles/acd-evaluation-routing-methods/ : standard, predictive, preferred agent, bullseye and conditional group routing; Best Available Skills looks at the 100 agents idle longest.
- Talkdesk pages (home, https://www.talkdesk.com/customer-experience-automation/ , Navigator, Quality Management, WEM): "CCaaS for people. CXA for AI."; Autopilot virtual agents; Copilot listens and guides agents, sold on lower handle time; Voyager long-horizon journeys; Data Cloud; AI Gateway for any contact center, model or AI agent; Navigator replaces "press 1" menus; QM uses AI "to evaluate every interaction"; WEM bundles WFM (including Verint Workforce Management for Talkdesk), recording, QM, coaching and knowledge; a Leader in the 2026 Gartner CCaaS Magic Quadrant; home banner "Talkdesk crosses $100M AI ARR for CXA" (undated).
- NICE home page, https://www.nice.com/ : CXone connects AI agents, routing and workforce management; Cognigy AI agents also work with Amazon Connect, Avaya and Genesys; a Gartner CCaaS Leader for the 11th consecutive year.
- Cognigy docs, https://docs.cognigy.com/voice-gateway/ : voice AI agents for phone conversations, SIP trunks and speech providers, transfers to contact centers.
- Genesys home page, https://www.genesys.com/ : Genesys Cloud CX, "Standalone AI Agents: Now live for any contact center", a Leader in the 2026 Gartner CCaaS Magic Quadrant.
- Five9 home page, https://www.five9.com/ : Engage, Orchestrate, Optimize, Genius AI, CX Intelligence, Core, Fusion; "Level AI is now part of Five9"; a Leader for the 9th time in 2026; 4,000+ contact centers.

### Phone lines (`gi-vo-phone`)

- RFC 3261 (SIP), RFC 7245 (SIPREC architecture: recording client and server, metadata; a back-to-back user agent such as an SBC can be the recording client, a proxy cannot; call centers and financial trading named), RFC 7866 (SIPREC protocol, 2016), RFC 5853 (SBC functions), all at https://www.rfc-editor.org/ .
- Microsoft Learn, Teams compliance recording (updated 2026-11-12), https://learn.microsoft.com/en-us/microsoftteams/teams-recording-compliance : certified partners only (NICE among them); call queues; visual and audio notices; tested to 750 users in a meeting; bots on Windows VMs in Azure; not supported for E911 or Survivable Branch Appliance mode. Teams recording policy page (updated 2026-11-17): compliance recording is set by the admin and does not ask for consent. New-CsTeamsComplianceRecordingApplication (updated 2025-08-01): RequiredBeforeCallEstablishment and RequiredDuringCall default to True, so a call is cancelled if the recorder fails to join and ended if it leaves; ConcurrentInvitationCount 1 or 2, or one paired application, not both.
- Verint Verba docs, IPC Unigy, https://verbalabs.atlassian.net/wiki/spaces/v97/pages/18608790/IPC+Unigy : the recorder takes agent and call events over CTI and the audio over SIP and RTP or SRTP; session types Line, Turret, Speaker, Bridge, Conference, Transfer. Vendor documentation; no primary definition of a turret was found, so the text describes one from these session types.
- NICE Actimize, communication compliance, https://www.niceactimize.com/compliance/communication-compliance.html : turrets, desk phones, mobile, UC and Teams among the channels captured; NTR-X.
- Twilio Elastic SIP Trunking (updated 2026-12-21), https://www.twilio.com/docs/sip-trunking : origination and termination. Twilio US porting guidelines, https://www.twilio.com/en-us/guidelines/us/porting : 5 to 15 days for a standard port, up to 4 weeks or longer; bulk ports of more than 50 numbers 4 to 6 weeks; letter of authorization, name and address matching the customer service record, a recent bill, account number and PIN; the most common rejection is a wrong name or address.
- FCC 26-32 (adopted 2026-05-20, released 2026-05-21), https://docs.fcc.gov/public/attachments/FCC-26-32A1.txt : A, B and C attestation definitions; Lingo Telecom applied A-level attestation to 3,978 spoofed robocalls carrying a deepfake AI voice (39 FCC Rcd 9304); cited data that 48 percent of illegal calls are A-attested; proposals to bar accepting unauthenticated SIP calls, elective non-IP routing, improper attestations and pay-for-attestation, and to require know-your-upstream-provider checks.
- FCC 26-49 (adopted 2026-07-22, released 2026-07-23), https://docs.fcc.gov/public/attachments/FCC-26-49A1.txt : background: downstream providers may accept calls only from providers in the Robocall Mitigation Database that enforcement has not removed; proposals: stronger filing duties and ways to keep bad actors out.
- Federal Register 2026-01-06, https://www.govinfo.gov/content/pkg/FR-2026-01-06/html/2026-00010.htm : database rule effective 2026-02-05 except the amendments to 47 CFR 1.8002(b)(2) and 64.6305(h), which waited for OMB review of the new paperwork; 64.6305(h) is the annual recertification on or before March 1. $10,000 base fine for false information, $1,000 for not updating within 10 business days, $100 fee for initial filings and each recertification. The recertification rule took effect 2026-02-05 and the first one was due 2026-03-01; the $100 fee was not yet in effect (FCC DA 26-72, https://docs.fcc.gov/public/attachments/DA-26-72A1.txt).
- Federal Register 2025-08-19, https://www.govinfo.gov/content/pkg/FR-2025-08-19/html/2025-15809.htm : third-party authentication; providers sign with their own certificate; effective 2025-09-18.
- Twilio A2P 10DLC (updated 2026-10-30), https://www.twilio.com/docs/messaging/compliance/a2p-10dlc : who must register; sole proprietor 1,000 a day to T-Mobile (about 3,000 across carriers), low-volume standard up to 2,000 (about 6,000), standard by Trust Score. Twilio changelog: unregistered traffic blocked from 2023-09-01. Telnyx, What is 10DLC? (updated 2026-09-29), https://telnyx.com/resources/what-is-10dlc : brand, campaign, review, number assignment; manual review of every new campaign since 2023-01-26; unregistered traffic blocked altogether from 2025-02-03. The Campaign Registry, https://www.campaignregistry.com/ : brands register through a campaign service provider.

## What was checked on the site

- Subjects "Agents that act, and their limits", "Does the AI work? Test sets and graders" and "Which model, how fast, how much" (time to first token, p50 and p95): linked, not repeated.
- `site/data/interview/aieng-practice.js`: one Less important practice question on streaming speech to text; not repeated.
- `site/data/interview/industry-saas.js`: the contact center row and the EU AI Act duty to tell callers they talk to an AI (from 2026-08-02); the subject is named instead of repeating it.
- The case "A third of the texts never arrive (Twilio)" in "Mobile apps": named; error 30034 is not explained again.
- CSAT in `onboarding` and the roleplay texts: the existing `csat` term is reused.
- Glossary: no card existed for IVR, ACD, CCaaS, SIP, RTP, SBC, SIPREC, STIR/SHAKEN, 10DLC, handle time, FCR, WFM, WEM, VAD, WER, barge-in, turret or the rest. Cards to avoid: `containment` (data center cooling), `service-level-agreement`, `sli`, `slo`, `intent-signal`, `qmsr`. So the new cards use "containment rate", and "service level" and "quality management" are local cards.
- No existing text was found wrong or out of date.

## Left out, and why

- SEC Rule 17a-4, FINRA Rule 3110, legal holds and the other NICE compliance rules: another writer's topic.
- Mobile and messaging capture (NICE Product Solution Consultant): outside the voice capture item.
- Erlang C and other staffing formulas: the tools do the math; interviews ask about forecast, staffing, schedules and adherence.
- SIP response code lists and header details: trivia; the call ladder, SDP and REFER stay because they settle diagnoses.
- The human turn-taking gap of about 200 ms: the primary paper could not be read (the publisher blocked automated reads).
- Vendor benchmark claims (NICE: about 40% containment for classic IVRs, 70 to 88% for CXone; Talkdesk blog: 70 to 75% FCR): marketing with no stated method; NICE's own glossary says there is no universal benchmark.
- Cognigy's builder and a Talkdesk demo click path: the brief asked for a few lines from the vendors' pages, and a click path needs a Talkdesk instance.
- Deepgram (People AI Operations Specialist) and Beam (Customer Success Manager): their cards do not ask for voice basics.

## Not confirmed for December 2026

- Whether the FCC adopted the May 2026 (FCC 26-32) and July 2026 (FCC 26-49) proposals: fcc.gov blocks automated reads, so only the docs.fcc.gov texts and the Federal Register were read. The draft says "proposed, adoption not confirmed".
- 10DLC blocking dates differ: Twilio since 2023-09-01 on its platform, Telnyx "blocked altogether" from 2025-02-03. Both pages are current (2026-10-30 and 2026-09-29), so the draft gives both and says an unregistered number cannot send in December 2026.
- The Campaign Registry fee changes, Authentication Plus 2.0 and political campaign verification: seen only on vendor blogs; left out.
- Undated pages: the ElevenLabs, Deepgram, OpenAI, NICE containment and Genesys documentation, and Talkdesk's AI revenue banner.
- NICE's purchase of Cognigy in 2025: taken from the NICE interview card; NICE's home page now shows "NiCE Cognigy", but the purchase date was not read again.
- Talkdesk Agent Builder: on the card's list, not on the Talkdesk pages read.
- Five9 and Level AI: the home page says Level AI is part of Five9, with no date.

## Study modes pass (2026-12-23, evening)

- Each section now has `ask` (the interview question), a short answer of at most 75 words, one-sentence key points, at most 5 follow-ups with answers of at most 30 words, traps of at most 40 words, and three self-test questions in `check`. `when` is gone.
- Moved to "Deep dive: more follow-up questions" (Less): what happens when the caller goes quiet, what workforce management is, and why a new local number cannot text.
- Caller ID and 10DLC left the phone section's short answer and key points, because they are tagged Less; they stay in the deep dive and in the two Less traps. The key points now end with Teams compliance recording instead.
- Detail cut from the quick review moved into the deep dive: Deepgram's 260 ms end of turn, ElevenLabs' filler timing, Genesys' Best Available Skills, the porting letter of authorization and its most common rejection, ConcurrentInvitationCount, the IPC Unigy source, private lines on turrets, and the FCC's Lingo Telecom finding with the 48% figure.

## Page content ignored

Two ElevenLabs documentation pages contained a line telling AI tools to run a command that sends feedback about the page. It was not acted on.
