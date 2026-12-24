// First calls and final steps, part 5: the day of the interview (a round in person, ID and camera checks in a video interview).
// Written 2026-12-24 from gaps 1 and 2 of research/67-check-interviews-employers.md. Both answers are samples for any candidate.
// Load it after hire-topics-5.js, which adds a heading of its own to the list below.
(function () {
  var G = window.INTERVIEW.hire;
  var LAW = "Laws, regulations and government guidance", OWN = "Employers' and agencies' own pages and postings", SURV = "Surveys and research", PREP = "Career guides, references, news and vendors";
  if (!G.topicGroups.some(function (x) { return x.id === "day"; })) G.topicGroups.splice(1, 0, { id: "day", title: "The day of the interview" });
  Object.assign(G.sources, {
    fbi_2023: { g: LAW, t: "FBI IC3: more guidance on IT workers from North Korea, with the ID held up to the camera (October 18, 2023; read December 24, 2026)", u: "https://www.ic3.gov/PSA/2023/PSA231018" },
    fbi_2025: { g: LAW, t: "FBI IC3: IT workers from North Korea as a threat to U.S. businesses, with the checks for video interviews (July 23, 2025; read December 24, 2026)", u: "https://www.ic3.gov/PSA/2025/PSA250723-4" },
    amz_loop: { g: OWN, t: "Amazon: the interview loop, with check-in, clothes and lunch (read December 24, 2026)", u: "https://atoz.amazon/en-us/jobs/hiring-process/interview-loop" },
    amz_remote: { g: OWN, t: "Amazon: remote interviews, and how to ask for one (read December 24, 2026)", u: "https://atoz.amazon/en-us/jobs/hiring-process/remote-interview" },
    aws_day: { g: OWN, t: "AWS: recruiters share 7 tips for the day of an in-person interview (read December 24, 2026)", u: "https://aws.amazon.com/careers/life-at-aws-recruiters-share-7-logistical-preparation-tips-for-your-in-person-interview" },
    aws_board: { g: OWN, t: "AWS: recruiters share 10 ways to excel in an in-person interview (read December 24, 2026)", u: "https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview" },
    aws_hire: { g: OWN, t: "AWS: how we hire (read December 24, 2026)", u: "https://aws.amazon.com/careers/how-we-hire/" },
    dd_cand: { g: OWN, t: "Datadog: candidate experience, with the day at the office (read December 24, 2026)", u: "https://careers.datadoghq.com/candidate-experience/" },
    sf_hire: { g: OWN, t: "Salesforce: how we hire, with the questions of candidates (read December 24, 2026)", u: "https://www.salesforce.com/company/careers/culture/how-we-hire/" },
    snow_room: { g: OWN, t: "Snowflake: how and when to use AI in your interview (January 20, 2026)", u: "https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview" },
    pal_day: { g: OWN, t: "Palantir: getting hired, with the travel guide (read December 24, 2026)", u: "https://www.palantir.com/careers/getting-hired/" },
    ms_travel: { g: OWN, t: "Microsoft: travel and expense policy for candidates (read December 24, 2026)", u: "https://careers.microsoft.com/us/en/travel-and-expense-policy" },
    eq_ai: { g: OWN, t: "Equinix: rules for virtual interviews, with the ID check (read December 24, 2026)", u: "https://careers.equinix.com/ai-use-guidelines" },
    eq_hire: { g: OWN, t: "Equinix: how we hire, with its warning about false recruiters (read December 24, 2026)", u: "https://careers.equinix.com/how-we-hire" },
    bill_id: { g: OWN, t: "BILL: a posting that describes the identity check (read December 24, 2026)", u: "https://www.bill.com/job?6284061004&gh_jid=6284061004" },
    hub_id: { g: OWN, t: "HubSpot: a posting that names the identity check (read December 24, 2026)", u: "https://careers.hubspot.com/en/jobs/5990250?gh_jid=5990250" },
    asana_id: { g: OWN, t: "Asana: a posting that names the identity check (read December 24, 2026)", u: "https://www.asana.com/jobs/apply/8092044?gh_jid=8092044" },
    checkr_26: { g: SURV, t: "Checkr: survey of 3,000 US managers on false applicants (October 15, 2026)", u: "https://checkr.com/resources/articles/hiring-hoax-manager-survey-2026" },
    sia_26: { g: SURV, t: "Staffing Industry Analysts: employers check the identity of applicants (July 30, 2026)", u: "https://www.staffingindustry.com/news/global-daily-news/ai-job-scams-push-employers-into-digital-identity-checks" },
    allwork: { g: PREP, t: "Allwork.Space: employers are changing job interviews to catch AI cheating (September 1, 2026)", u: "https://allwork.space/2026/09/employers-are-changing-job-interviews-to-catch-ai-cheating-from-camera-pans-to-hand-wave-tests/" },
    clear_gh: { g: PREP, t: "Greenhouse: CLEAR identity check, questions of candidates (updated October 30, 2026)", u: "https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates" },
    kore1_id: { g: PREP, t: "KORE1, a staffing firm: checklist to verify the identity of contractors (PDF, November 2026)", u: "https://www.kore1.com/wp-content/uploads/2026/11/contractor-identity-verification-checklist-kore1.pdf" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "inperson",
      group: "day",
      imp: "more",
      title: "A round in person: what to ask first, and how the day goes",
      why: "Rounds in person are coming back, because employers want to see you think without help. In a 2025 survey by Greenhouse, 39% of US hiring managers held more of them. [[gh_2025]] Salesforce requires one at an office before any offer, Datadog expects one step in person, and Snowflake holds one coding interview that way. [[sf_hire dd_cand snow_room]] Amazon's can be either. [[amz_loop]]",
      terms: ["interview-loop"],
      see: "hire#t-ask design#t-structure",
      what: "Two things differ from a video call: there is a day to plan, and there is no second screen. So ask the recruiter for the plan as soon as you have a date, and practice at least once standing up, without notes.",
      table: {
        title: "The day, part by part",
        head: ["Part", "What happens", "What you do"],
        rows: [
          ["The front desk", "Amazon and Booz Allen want to see a photo ID. [[amz_loop booz]] At Datadog, somebody from recruiting picks you up there. [[dd_cand]]", "Arrive 15 minutes early, as Amazon asks. [[amz_loop]]"],
          ["The interviews", "At Amazon two to seven people, 45 minutes to an hour each. [[amz_loop]] AWS plans breaks, but some interviews follow each other directly. [[aws_day]]", "Ask for water, or for a minute to think. AWS recruiters say that you may. [[aws_day]]"],
          ["The whiteboard, or a laptop", "At AWS you may be asked to write code in front of people, and you may use the board in any technical interview. [[aws_board]] At Nominal, the coding test runs on the company's laptop. [[allwork]]", "Say your plan first. Then write, and keep talking."],
          ["Lunch", "If an interview is over lunch, Amazon provides the meal. [[amz_loop]]", "Say before the day what you can't eat."],
          ["Afterward", "Whoever pays for the trip wants receipts: Microsoft within 30 days of the interview. [[ms_travel]]", "Send a thank-you note the same day, and the receipts that week."]
        ]
      },
      more: [
        "**Who pays for the trip.** Microsoft pays for the flight, the hotel, local rides and meals, each within limits. Anything else needs the recruiter's yes first. [[ms_travel]] Palantir and Datadog arrange the trip for you. [[pal_day dd_cand]] Ask before you book anything yourself.",
        "**What to wear.** Amazon says that comfortable and casual is fine, and Palantir tells you to wear what you feel most comfortable in. [[amz_loop pal_day]] In the AWS offices, jeans are common and suits are rare. [[aws_day]] For any other employer, ask the recruiter what people wear there.",
        "**The website and the email can differ.** AWS's page on hiring still says that its interviews in person are held by video because of the pandemic. [[aws_hire]] Its recruiters give tips for the day at the office. [[aws_day]] So the email with your date counts. At Datadog, an interviewer who works from home may join by video while you sit in the office. [[dd_cand]]",
        "**It isn't graded another way.** Amazon says that it treats remote interviews the same as those in person. [[amz_remote]] What changes is how you work: nothing stands beside the camera, and people watch you think."
      ],
      breaks: [
        "**You practiced only with notes beside the screen.** In the room there are none. An AWS recruiter says that you need to think on your feet, and not fall back on notes. [[aws_board]]",
        "You stand silent at the whiteboard. They want to hear how you get there.",
        "You book the trip first, and ask afterward what they pay.",
        "You plan something else right after the last interview. The day at AWS is always a long one, a recruiter there says. [[aws_day]]",
        "You arrive without your ID, or without a phone number for the day."
      ],
      checks: [
        "Do one full practice standing up, at a board or a large sheet of paper, without notes: the path of a request, a small system, a script of 20 lines. Talk the whole time.",
        "Have one question ready for each person that you'll meet, and not the same one for all.",
        "The evening before, pack your photo ID, three copies of your resume, a notepad and a pen, water and a snack. The resumes, the notepad and the pen are on the list of AWS recruiters. [[aws_day]]",
        "Look up the way, the parking and the entrance. Keep the recruiter's phone number where you find it without a connection."
      ],
      next: [
        { q: "You'd rather do it by video. May you ask?", a: "Yes, in one sentence and with the reason: \"Would a video call be possible instead? I'd need two days off for the trip.\" Amazon lets you ask for it. [[amz_remote]] Salesforce requires one interview at an office before an offer, so there a no is only the rule. [[sf_hire]]" },
        { q: "\"Please show us on the whiteboard.\"", a: "Write the question at the top, and say what you assume. Draw the parts as boxes first, with room between them, and only then the details or the code. When you're stuck, say what you'd look up at work." },
        { q: "\"Do you need anything before we go on?\"", a: "\"A glass of water and two minutes would help, thank you.\" That's a normal answer. If you need more, such as a room without stairs, tell the recruiter before the day. Amazon asks for that. [[amz_loop]]" },
        { q: "Your train is late. What now?", a: "Call at once, and name a new time that you can keep: \"I'm on my way, and I'll be there at 10:20. I'm sorry. Could we start with the second interview?\" That's why you ask for a phone number beforehand." }
      ],
      q: "\"We'd like to do the next round in person, at our office. Does that work for you?\"",
      a: "\"Yes, I'd like that, and I'd love to see where the team works. I could come next Tuesday or Thursday. Can I ask three quick questions, so that I come prepared? First, what does the day look like: how many interviews, with whom, and how long overall? Second, will one of them be at a whiteboard or on a laptop, and can I use notes or AI tools? Third, if I need to travel, do you book it, or do I pay first and send you the receipts? The small things can go in the email with the date: the address, the parking, what I need at the front desk, and a phone number in case my train is late. Thank you. I'm looking forward to meeting everyone.\"",
      short: "\"Yes, I'd like that. I could come next Tuesday or Thursday. Three quick questions: What does the day look like, with how many interviews and with whom? Will one of them be at a whiteboard or on a laptop, and can I use notes? And if I need to travel, who books it, and who pays? Could you put the address, the parking and a phone number in the email with the date?\"",
      points: ["**Say yes, with two days.** It saves them an email, and it shows that you mean it.", "**The plan of the day.** How many interviews, with whom, and how long overall.", "**Whiteboard or laptop.** And whether notes or AI tools are allowed.", "**The trip.** Who books it, and who pays.", "**The rest by email.** The address, the parking, the front desk, and a phone number for the day."],
      basis: "sample",
      own: "Change the days. Leave out the question about the trip if the office is near you, and leave out whatever their email says already.",
      s: "amz_loop amz_remote aws_day aws_board aws_hire booz dd_cand sf_hire snow_room pal_day ms_travel gh_2025 allwork"
    },
    {
      id: "idcheck",
      group: "day",
      imp: "more",
      title: "ID and camera checks in a video interview",
      why: "The FBI tells employers who hire for remote work to do it: the camera on, nothing in front of the background, and the ID held up to the camera. [[fbi_2023 fbi_2025]] BILL and HubSpot name an identity check in every posting, and Asana names it for finalists for remote jobs. [[bill_id hub_id asana_id]] Somebody who doesn't expect it starts the interview with an argument.",
      see: "hire#t-pii oa#t-station",
      what: "At the start of a video interview, they may check that you're the person from the application. It takes a minute, and it says nothing about you. It's aimed at people who apply with a false name or a false face. Show what they need, cover the rest, and send no copy.",
      table: {
        title: "What they may ask, and why",
        head: ["They ask you to", "The reason", "What you do"],
        rows: [
          ["Keep the camera on, without a virtual or blurred background", "The FBI advises it, and Equinix asks for it. [[fbi_2025 eq_ai]]", "Turn the blur off before the call."],
          ["Hold a photo ID up to the camera", "They compare the name and the photo with you.", "Cover everything else. Equinix allows that. [[eq_ai]]"],
          ["Wave a hand in front of your face", "It may break up a face that is made by AI. [[fbi_2025]]", "Do it once, slowly."],
          ["Turn the camera to the window, or around the room", "They want to see if you're where you say you are, and if you're alone. [[fbi_2025 allwork]]", "Put away papers and pictures beforehand."],
          ["Open a link of a checking service, such as CLEAR", "The employer gets the result, and not your documents. [[clear_gh]]", "Check the sender. Then you have 14 days. [[clear_gh]]"]
        ]
      },
      more: [
        "**First, is the request real?** A real one comes from the employer's own address, or in its own meeting, and the careers page or the recruiter confirms it. Don't give your Social Security number in an interview. Equinix says that it never asks for it there. [[eq_hire]] How to tell a false recruiter from a real one is in the question \"What personal data to share, and when\".",
        "**A link to a checking service.** With CLEAR in Greenhouse, you get an email, open a free account, and give CLEAR a government ID and a selfie. You have 14 days from the email, and 10 days once you have started. You may decline. Then ask the recruiter what happens next. [[clear_gh]]",
        "**When it comes.** In Checkr's survey of 3,000 US managers, 29% of companies check identity as soon as somebody applies, and 49% wait until after at least one live interview. [[checkr_26]] BILL may ask at any stage, and also takes an ID that you show in a live call. [[bill_id]] Booz Allen may take a screenshot, to make sure that it's you. [[booz]]",
        "**Agencies check too.** More than 40% of employers that hire temporary workers use software to check the identity of applicants, in a survey with answers from more than 120 companies. [[sia_26]] One staffing firm's checklist for its clients has the hand, the window, and an ID held beside the face. [[kore1_id]]",
        "**Online tests have their own check.** Some want to see your ID before the clock starts. That's in the question \"One test station for every platform\"."
      ],
      breaks: [
        "**You send a picture of your ID, because it's quicker.** Somebody can save it and pass it on. Equinix warns of people who pose as its staff to get personal data. [[eq_hire]]",
        "You take it as an insult, and argue. If you don't want to do it, say so in one sentence, and ask for another way.",
        "The blur from your last meeting is still on.",
        "You look for your ID while they wait."
      ],
      checks: [
        "Read the employer's page on interviews the day before. Look for the words identity, camera and background.",
        "Put the ID on the desk, with a card to cover the address and the number.",
        "Turn off the blur. Turn the camera around once, and put away what nobody should see.",
        "Use the same name in the meeting, on your resume and on the ID, or have one sentence ready that explains it."
      ],
      next: [
        { q: "\"Could you wave your hand in front of your face?\"", a: "Do it once, slowly. The FBI gives employers this tip, because a face that is made by AI may break up when a hand passes in front of it. [[fbi_2025]] Then go on as if nothing had happened." },
        { q: "The name on your ID isn't the one on your resume.", a: "Say it before they ask: \"That's my legal name. At work I go by [your short name], and that's the one on my resume. I can add the legal name to my application.\" Employers are told to look for a name that is spelled in two ways. [[kore1_id]]" },
        { q: "\"We need to see the whole ID.\"", a: "\"Sure, which part do you still need, and what is it for?\" Equinix lets you cover all but the name and the photo [[eq_ai]], but another employer may have another rule. You decide. If you say no, ask if a checking service would do instead." },
        { q: "You can't be on camera.", a: "Tell the recruiter before the day: \"I can't be on camera, because [the reason in a few words]. Could we find another way?\" Salesforce calls this an accommodation request. [[sf_hire]] Amazon wants to know if you have no webcam. [[amz_remote]]" }
      ],
      q: "\"Before we start, could you hold your ID up to the camera?\"",
      a: "\"Sure, I have my driver's license right here. I've covered the address and the number, so you can see the name and the photo. Is that enough for you? I'll hold it still for a moment. My camera stays on the whole time, and the blur is off, so you see the room as it is. If your company also uses a checking service, please send me the link from your company's address, and I'll do it today. There's only one thing I don't do before an offer: send a copy of my ID by email or chat. I understand why you check. You must be getting a lot of fake applications. Thank you. Shall we start?\"",
      short: "\"Sure, here it is. I've covered the address and the number, so you can see the name and the photo. Is that enough for you? My camera stays on, and the blur is off. If you use a checking service, please send me the link from your company's address. I just don't send a copy of my ID by email before an offer. Shall we start?\"",
      points: ["**Have it ready.** The ID is on the desk, with a card to cover the rest.", "**Name and photo.** Cover the address and the number, and ask if that's enough.", "**Camera on, no blur.** Turn the filter off before the call.", "**Show it, don't send it.** No copy by email, text or chat before an offer, and no Social Security number.", "**Then move on.** One friendly sentence, and you're in the interview."],
      basis: "sample",
      own: "Look up the employer's rule first. Leave out the checking service if nobody has mentioned one.",
      s: "fbi_2023 fbi_2025 eq_ai eq_hire bill_id hub_id asana_id clear_gh checkr_26 sia_26 kore1_id booz sf_hire amz_remote"
    }
  ]);
})();
