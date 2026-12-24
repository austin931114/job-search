// First calls and final steps, part 2: the quick review (one sheet) and how to answer a screening question.
(function () {
  var G = window.INTERVIEW.hire;

  G.ideas = [
    { same: "hire#screen", imp: "more", t: "The first call is a real filter", d: "In Ashby's data from 54 million applications, only about 35% of candidates pass the recruiter screen. It checks four limits (pay, place, work authorization, start date) and whether you can explain your work plainly. Have a one-line answer for each limit. [[ashby]]" },
    { same: "hire#intro", imp: "more", t: "One 60-second introduction for each job family", d: "Three parts: what you do now, what you did before, and why this job. End on why this job, so the next question is about the role. Keep it under 90 seconds. [[penn]]" },
    { same: "hire#auth", imp: "more", t: "Two authorization questions, two short answers", d: "\"Are you authorized to work in the US?\" and \"Will you now or in the future need sponsorship?\" A citizen or a green card holder answers yes, then no; someone on a temporary or employer-tied status usually answers yes, then yes. These are the two questions the Justice Department calls appropriate before an offer. Answer each in one true sentence. [[ier_letter]]" },
    { same: "hire#citizen", imp: "more", t: "Citizenship limits are lawful only in a few places", d: "A security clearance and federal competitive service jobs require US citizenship. Export control does not: ITAR and the EAR cover US persons, a wider group. Ask early whether citizenship is a real requirement. [[cfr117 itar ier_export]]" },
    { same: "hire#expect", imp: "more", t: "Ask for their range before you give yours", d: "Since July 1, 2026, private Virginia employers must post the pay or a good-faith range, and may not ask about your pay history. Use the posted range as the anchor and give a narrow range inside it. [[va_payrange]]" },
    { same: "hire#gap", imp: "more", t: "Answer the gap in a few sentences, then move forward", d: "In one vendor's 2026 poll, 63% of hiring managers said a gap deserves an explanation, and only 12% treated it as a big negative. Say what ended, what you have done since, and why this job, then stop. [[rgtrends]]" },
    { same: "hire#overq", imp: "more", t: "A step down needs a reason to stay", d: "In a 2025 poll for a staffing firm, 74% of hiring decision makers worried that a person who looks overqualified will leave. Name the work you want, the proof you have done it, and a next step inside this team. [[express]]" },
    { same: "hire#freelance", imp: "more", t: "Freelance work counts when it reads like a job", d: "A title, true dates, clients named or described, the scope, a result and proof. Background check companies verify self-employment with documents such as 1099 forms, so keep them ready. [[hireright_self]]" },
    { same: "hire#agencycall", imp: "more", t: "Ask the agency four things before the rate", d: "Who is the client, what is the requisition number, is it W2 or corp-to-corp, and how long does it run? A rate without those is a guess, and the rate you say goes straight into the submission. [[vita_sa]]" },
    { same: "hire#rate", imp: "more", t: "Turn every hourly rate into a salary", d: "Divide a salary by 2,080 hours. A W2 contract with no benefits needs about 1.33 to 1.38 times that, and 1099 or corp-to-corp about 1.43 to 1.47 times, from federal data on employer benefit costs in September 2026. [[ecec]]" },
    { same: "hire#rtr", imp: "more", t: "One job, one agency", d: "Confirm a right to represent only when it names the client, the requisition, the rate and an end date. Keep a submission log, so a second agency never submits you to the same job. [[leon_dup]]" },
    { same: "hire#pii", imp: "more", t: "No SSN, birth date or ID copies before an offer", d: "Those belong to onboarding, through the agency's secure portal, after you accept. The usual exception is a background check before an offer, which comes with a consent form and a secure portal, never email or text. The FBI logged 24,688 employment scam complaints with $362.9 million in losses in 2025. [[ic3_2025 jpmc]]" },
    { same: "hire#negotiate", imp: "more", t: "Negotiate once, with one number and a reason", d: "In ZipRecruiter's survey of people hired in late 2025, 90.2% of those who negotiated got something more, but only 30.4% negotiated. Ask for one number tied to the scope or the range, then ask for the offer in writing. [[zip_q4]]" },
    { same: "hire#ask", imp: "more", t: "Ask each person what only they can answer", d: "Having no questions was a top mistake for 25% of hiring managers in a 2024 LinkedIn survey reported by CNBC. Ask the manager about the first 90 days and the hardest problem, and always ask for the next steps. [[li_mistakes]]" },
    { same: "hire#follow", imp: "more", t: "Thank them the same day, then wait without worry", d: "Send a short email the same day. Silence is normal: in Ashby's data, it takes about 21 days to close out an interviewed candidate who is not hired. [[ashby]]" },
    { same: "hire#aiscreen", imp: "less", t: "An AI interviewer scores what you say", d: "In Greenhouse's 2026 survey of its own, 52% of US hiring managers and recruiters said their employers use AI interviewers. Answer the exact question in full sentences, with one example and its result. [[gh_2026]]" },
    { same: "hire#timeline", imp: "more", t: "Only the written offer counts", d: "A verbal number can change. The written offer shows the level, the start date, the bonus terms and the contingencies, such as the background check and Form I-9." },
    { same: "hire#checks", imp: "more", t: "A background check needs your written permission", d: "Under the federal Fair Credit Reporting Act, the employer must tell you in a separate notice, get your written consent, and give you a copy of the report and a summary of your rights before it rejects you because of it. If it does reject you, you may get a free copy from the screening company within 60 days and dispute anything wrong. [[ftc_bg fcra_m]]" },
    { same: "hire#i9", imp: "less", t: "You choose your Form I-9 documents", d: "A List A document, such as a US passport or a green card, proves identity and work permission by itself, but an employer may not insist on any one document. You fill in Section 1 after you accept, by your first day of paid work. [[m274 i9_s1]]" },
    { same: "hire#equity", imp: "less", t: "Private stock options are worth zero in the base case", d: "They vest over years, usually with a one-year cliff, can't be sold easily, and often must be bought within about 90 days of leaving. Compare offers on cash first. [[usc422]]" },
    { same: "hire#firms", imp: "less", t: "Mandarin is usually a plus, not a requirement", d: "Large Taiwanese tech employers list it as a plus or preferred. Mention it in one line, and be ready to switch to Mandarin for a few minutes if they check it. [[tsmc_post foxconn_post]]" },
    { same: "hire#sign", imp: "less", t: "Virginia voids non-competes only for lower pay", d: "The ban covers employees below the state's average weekly wage, about $78,365 a year in 2026, anyone entitled to overtime, and since July 1, 2026 licensed health care professionals. Above that line, read the clause before you sign. [[va_nc doli_aww]]" }
  ];

  G.method = {
    intro: "Screening questions are short, and people listen for a clear answer, a true one, and a link to this job. These steps work for almost every question in a first call. Say them out loud.",
    steps: [
      { imp: "more", t: "Answer the question first", d: "One sentence that answers it, then the reason. \"Yes, I'm authorized to work in the US.\" \"My last role ended in [month], and since then I've [what you have done].\"" },
      { imp: "more", t: "Keep it short, then stop", d: "30 to 90 seconds for most answers. Stop and let them ask. A long answer to a hard question sounds like an excuse." },
      { imp: "more", t: "Stay true and stay positive", d: "Never invent a client, a date or a number. Don't blame a past employer. If something is not true for you, leave that sentence out." },
      { imp: "more", t: "Bridge to this job", d: "End with why this role fits: one must-have from the posting and one piece of proof." },
      { imp: "more", t: "Ask back when a number is involved", d: "\"What range do you have?\" before you give yours. \"Is this W2 or corp-to-corp?\" before you give a rate." },
      { imp: "more", t: "Write down what you said", d: "The range, the rate, the dates and the names, in your log, so the next call matches the last one." }
    ],
    table: { title: "Fit the answer to the call", head: ["Call", "How long", "What they want first"], rows: [
      ["Recruiter screen", "15 to 45 minutes", "The four limits, then one result with a number [[c1 amz shrm_screen]]"],
      ["Hiring manager screen", "About 30 minutes at Capital One [[c1]]", "One project you can explain in depth, and why this team"],
      ["Staffing agency call", "Often short", "Your rate and tax type, your start date, and consent to submit you"],
      ["AI interviewer", "Set by the tool", "A full answer to the exact question asked"],
      ["Offer call", "A few minutes", "Thanks, a request for the offer in writing, and the date you will answer"],
      ["Reference check", "Up to them", "Two or three people who know your work and expect the call"]
    ] },
    phrases: [
      "\"Yes, I'm authorized to work in the US, and [I won't need sponsorship, now or in the future / I'll need sponsorship (when and which kind)].\"",
      "\"Before I give a number, could you share the range for this role?\"",
      "\"Is this W2 or corp-to-corp, and who is the client?\"",
      "\"I'll confirm the right to represent once the client and the rate are in the email.\"",
      "\"I don't send that by email or text. I'll enter it in your secure portal after a written offer, or with the consent form if it's for a background check.\"",
      "\"Could you send the offer in writing, so I can read it carefully? I can answer by Friday.\"",
      "\"What would the person in this role need to do in the first 90 days for you to call it a good hire?\"",
      "\"What are the next steps, and when should I expect to hear back?\""
    ],
    tip: "Practice these ten out loud first, in this order: tell me about yourself; why did you leave, and what since; what are you expecting; the two work authorization questions; are you a US citizen; why this kind of job; your freelance work; the agency's rate question; the pay cut or overqualified question; and the questions you ask at the end. Record yourself, and check that each answer starts with the answer."
  };
})();
