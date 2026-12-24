// Online tests and screens guide, part 2: the quick review (one sheet) and how to take any test, step by step.
(function () {
  var G = window.INTERVIEW.oa;

  G.ideas = [
    { same: "oa#likely", imp: "more", t: "\"Nothing found\" is not \"no test\"", d: "Your employer cards found tests that the first search missed, and a test that nobody reported can still arrive. Ask the recruiter which platform and which test it is. [[cards]]" },
    { same: "oa#worktask", imp: "more", t: "A work task is the most common screen", d: "More than 20 of your employers describe a take-home, a task or a case, on their own pages or in candidate reports [[cards]]. Clipboard's is in hand: about 2 hours, then a 30-minute walkthrough with a small live change. [[clip_job]]" },
    { at: "oa-code", imp: "more", t: "Only submitted work scores", d: "CodeSignal drops code that you never submitted, HackerRank scores nothing for code never run or submitted at time-out, and TestGorilla gives 0% to code that throws an error or times out. So submit early. Then CodeSignal grades your best submission, but HackerRank the newest one: submit there again only when the sample cases pass. [[cs_gca_rules hr_timeout tg_coding]]" },
    { same: "oa#exactsql", imp: "more", t: "SQL with exact output is the skill with the most payoff", d: "HackerRank scores a SQL answer all or nothing by default, and the columns, the row order when the task asks for one, and 9.0 versus 9 all count. Round, cast and sort as the task asks. [[hr_db]]" },
    { same: "oa#pace", imp: "more", t: "Never leave a speed item blank", d: "The CCAT has no penalty for a wrong answer, and PI counts only right ones. Wonderlic advises your best guess, though not a blind one: its official sample says that guessing isn't likely to improve your score. [[ccat_prep pi_score wl_takers wl_sample]]" },
    { same: "oa#pace", imp: "more", t: "Nobody finishes the CCAT", d: "50 items in 15 minutes: the median is 24 right, and fewer than 1% answer all 50. Keep a steady pace of about 18 seconds an item. [[ccat_prep ccat_brief]]" },
    { same: "oa#outofreach", imp: "more", t: "HireVue's AI reads the transcript", d: "Face, tone and background are left out [[hv_explain]]. Give full answers of about 90 seconds to 2 minutes, in STAR order, with clean audio [[liff]]." },
    { same: "oa#airules", imp: "more", t: "Assume no AI unless the round allows it", d: "Rules are set per round, not per company, and most employers that publish one ban AI unless a round allows it [[appian_job twilio_ai]]. In Karat's survey, 62% of engineering leaders ban AI in interviews [[karat_trends]]. Ask in writing before each round and keep the reply." },
    { same: "oa#disclose", imp: "more", t: "State allowed AI use in three parts", d: "Name the tool, say what it did, and be ready to explain the result. Twilio, GitLab, Datadog and Elastic say misuse may lead to disqualification. [[twilio_ai gitlab datadog elastic_ai]]" },
    { same: "oa#county", imp: "more", t: "County forms are scored", d: "Supplemental answers are checked against your work history, and \"see resume\" is not accepted. Write full duties for every job, with dates and hours a week. [[loudoun_board pwc_it]]" },
    { same: "oa#amazon", imp: "more", t: "Choose profiles you can go deep in", d: "Where you choose profiles or skill areas, be ready for questions in depth on each one. Set the depth from the vendor's or the employer's own skill lists. [[aws_skills hr_de_role]]" },
    { at: "oa-start", imp: "more", t: "One station passes every check", d: "The Mac, one monitor, the latest Chrome, a strong connection and every other app closed. Karat and Codility rule out tablets. Run the vendor's sample a day ahead. [[karat_faq cod_devices cod_setup]]" },
    { at: "oa-start", imp: "less", t: "Attempts are limited", d: "CodeSignal allows 1 to 3 attempts in 180 days, and PI gives one unless the employer sends it again. You can take the pymetrics games once in 330 days, and the results count for other employers that use them in that time. Treat the first attempt as the real one. [[cs_cooldown pi_attempts pym_paper]]" },
    { same: "oa#personality", imp: "less", t: "Personality tests catch patterns, not single answers", d: "Answer the way you work, the same way each time. Blanket extreme answers are a known faking pattern. [[landers2011]]" },
    { same: "oa#invite", imp: "less", t: "Ask for an accommodation before you start", d: "For a test while you apply, the federal ADA is the clearer right, and in HireVue's sample notice the request button comes before the interview. [[ada_ai hv_explain]]" },
    { same: "oa#detect", imp: "less", t: "A flag goes to a person", d: "Vendors such as HireVue say a person reviews each flag. If you're flagged, offer to walk through your work live. [[hv_fraud]]" },
    { same: "oa#outofreach", imp: "skip", t: "Skip only with evidence", d: "USA Hire tests only federal applicants, and no federal job is in your tracker. HireVue's AI ignores face and tone. Everything else stays in. [[usahire hv_explain]]" }
  ];

  G.method = {
    intro: "The same six steps work for every test here, from the invitation to the follow-up questions. Most lost points are not hard questions: they are a missed rule, an unsubmitted answer or a blank.",
    steps: [
      { imp: "more", t: "Get the rules in writing", d: "Which test it is by name, how long it takes, the rules on AI and documentation, the proctoring, the number of attempts, and what to do if the connection drops." },
      { imp: "more", t: "Set up the station the day before", d: "The Mac, one monitor, the latest Chrome, wired or strong Wi-Fi, other apps closed, photo ID on the desk. Run the vendor's sample test on that setup." },
      { imp: "more", t: "Read everything before you start", d: "All the tasks of a coding test, the instructions and examples of a speed test, every message of a simulation." },
      { imp: "more", t: "Pace by the clock, not by feel", d: "Know the time per item, and check the clock every 10 items or after every task." },
      { imp: "more", t: "Bank points as you go", d: "Submit each working answer, guess on every blank, and give a full answer to every recorded question." },
      { imp: "more", t: "Be ready to explain", d: "Walkthroughs, follow-up questions and live changes check what a test can't. Keep notes on what you did and why." }
    ],
    table: { title: "Pace and points, test by test", head: ["Test", "Time per item", "Bank points by"], rows: [
      ["Criteria CCAT", "18 seconds", "A guess on every item [[ccat_prep]]"],
      ["Wonderlic and PI Cognitive", "14 seconds", "Fast early items, and in PI a guess on every blank [[wl_faq pi_score]]"],
      ["SHL Verify", "67 to 108 seconds", "Doing the examples first [[shl_advice shl_ded shl_vin]]"],
      ["CodeSignal GCA", "About 10, 15, 20 and 25 minutes for the four tasks", "Submitting each improvement [[cs_paper cs_gca_rules]]"],
      ["HackerRank SQL", "15, 30, or 45 to 60 minutes by level", "Exact output: the columns, the order when asked, and the rounding [[hr_sqltime hr_db]]"],
      ["HireVue", "90 seconds to 2 minutes an answer", "Full answers in STAR order [[liff]]"],
      ["A take-home", "The time the employer states", "A README, tests and a note on AI use [[clip_job]]"]
    ] },
    phrases: [
      "\"Before I start, may I check the rules for this test?\"",
      "\"Which test is it, by name, and how long does it take?\"",
      "\"May I use AI tools in this round, and if so, which ones?\"",
      "\"I'd like to request an accommodation before I start the assessment.\"",
      "\"My connection dropped 25 minutes in. Here are screenshots. May I finish or retake it?\"",
      "\"Here's how I used AI, what I wrote myself, and how I checked it.\"",
      "\"I'd be glad to walk through my code live and change it on the spot.\""
    ],
    tip: "After each test, write one line: the platform, the length, the kinds of items and what surprised you. Two or three of these lines make the next test easy to plan."
  };
})();
