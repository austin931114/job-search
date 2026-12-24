// Sales, revenue and GTM operations interview guide, part 2: the quick review (one sheet) and how to answer.
(function () {
  var G = window.INTERVIEW.revops;

  G.ideas = [
    { same: "revops#loop", imp: "more", t: "The case is the interview", d: "16 of 21 process descriptions include a case, 9 of them as a take-home. A timed SQL or Excel test shows up in only 1 of 21. Practice defending a case out loud before you drill syntax. [[count]]" },
    { same: "revops#loop", imp: "more", t: "Find out which take-home you have", d: "An analysis is a file and a question. A build is a small working system on a fictional company, often with AI tools, as at Clipboard. Ask the recruiter which one, how long, and the rule on AI. [[clip_job]]" },
    { same: "revops#walkthrough", imp: "more", t: "Prepare the live change", d: "Clipboard's walkthrough is 30 minutes: demo what you built, explain your decisions, and make a small live change. Keep rules in one place, and run a dry run before you change anything. [[clip_job]]" },
    { same: "revops#bottleneck", imp: "more", t: "Show your work, not one right answer", d: "Clipboard says there is rarely one right answer. It asks you to show your work, explain trade-offs, state assumptions and note the questions you would ask, and people, not AI, read every case. [[clip_hire]]" },
    { same: "revops#objects", imp: "more", t: "Say what one row means", d: "Before you count, say whether a row is a company, a location, a person or a deal. One customer entered three times gets three calls and triples a count." },
    { same: "revops#winrate", imp: "more", t: "Win rate leaves open deals out", d: "Won divided by won plus lost, counted from the same stage as your pipeline, as HubSpot does it. [[hs_coverage]] Say whether you count deals or dollars. 12 won, 11 lost and 6 open is 12 / 23 = 52.2%. Salesforce's page divides won deals by all qualified opportunities in the period instead. If the 6 open deals were in that base, the rate would be 12 / 29 = 41.4%, so say which base you use. [[sf_winrate]]" },
    { same: "revops#coverage", imp: "less", t: "Coverage needs about one over the win rate", d: "Open pipeline divided by the target for the period, usually a quarter, as HubSpot defines it. The coverage you need is 1 divided by the win rate: at a 25% win rate, about 4x. [[hs_coverage]] By the same math, a 3x rule of thumb fits only a win rate of about 33%. Once the quarter is under way, compare the open pipeline with what is left of the target." },
    { same: "revops#dupes", imp: "more", t: "A wrong merge is worse than a missed one", d: "Locations of one operator can share a website, and Salesforce's standard rule never matches on the website alone. Send close calls to a review list, and give locations a parent account. [[sf_stdmatch]]" },
    { same: "revops#bulk", imp: "more", t: "Every bulk change has a backup, a dry run and a small first batch", d: "And an upsert on an External ID makes a rerun safe: it updates instead of creating copies, and returns 300 and writes nothing when several records match. [[sf_upsert]]" },
    { same: "revops#bulk", imp: "more", t: "An owner change by API moves only that record", d: "Contacts and open deals stay with the old owner unless your script moves them too. [[sf_owner]]" },
    { same: "revops#aiwork", imp: "more", t: "Check AI output before it touches the CRM", d: "All 3 postings we read in full (Clipboard, Kin and Leidos) make AI part of the job. Write a spec, keep test cases with known answers, send unsure cases to a person, and report accuracy with the number of cases behind it. [[count clip_job]]" },
    { same: "revops#bottleneck", imp: "more", t: "Start the presentation with the answer", d: "The recommendation and the one number behind it, then how you got there, then the risks and what you would ask the sales team." },
    { same: "revops#forecast", imp: "less", t: "Forecast error uses the actual as its base", d: "Forecast $2.0M, actual $1.7M: the error is minus $300K, or minus 17.6% of the actual. Say which base you use. [[fpp]]" },
    { same: "revops#capacity", imp: "less", t: "Count ramping sellers as fractions", d: "Sellers needed = target / (quota x attainment). In a 2026 survey of 158 companies, 48% of account executives reached quota and ramp took 6.2 months. [[bridge]]" },
    { same: "revops#routing", imp: "less", t: "Match to the account before you rotate", d: "Route a new lead in a fixed order: the owner of the account it belongs to, then territory rules, then a rotation among available sellers, then a queue someone watches. [[leandata]]" },
    { same: "revops#gtmloop", imp: "more", t: "GTM engineer loops are built around a build", d: "7 of 8 printed loops have a take-home, a timed task or a multi-day trial, and 6 of 8 include a founder or the CEO. None of the 8 lists a mock discovery call, [[gtmcount]] but one review says Clay's own loop had one, so prepare a short discovery call if the job faces customers. [[qb4_g_clay]]" },
    { at: "gtm-build", imp: "less", t: "Protect the sending domain", d: "Google asks bulk senders for SPF, DKIM and DMARC, one-click unsubscribe, and a low spam rate. Frequent spam reports lower the domain's reputation, and then more of the company's email, not only that campaign, can land in spam. [[gmail_rules]]" },
    { same: "revops#capture", imp: "more", t: "At a government contractor, know the capture words", d: "Gate review, PWin, bid or no bid, the Win Plan and color teams. [[leidos_job capture_job count]] The Leidos reports we found, all for other jobs, describe behavioral and resume questions, mostly in panels, and no take-home. [[count]]" },
    { same: "revops#leaveout", imp: "less", t: "Keep commission math short", d: "It shows up in 0 of 21 descriptions, and we found it only as an exercise in general Excel practice tests. It is in 0 of 51 rows of the later question bank too, but no report is not proof that nobody asks. Know what OTE, accelerators and clawbacks mean, and stop there. [[count qb4_bank]]" },
    { same: "revops#sheettest", imp: "more", t: "Excel shows up more than SQL", d: "In our bank of 51 GTM and operations questions, 3 are about Excel, one of them a live test, and 1 is about SQL. Practice splitting text, rewriting dates, conditional formatting, MINIFS and MAXIFS, and a recorded macro, out loud. [[qb4_bank]]" },
    { same: "revops#enrich", imp: "more", t: "Know how Clay works before a GTM engineer loop", d: "4 of the 51 rows ask about Clay itself: describe it to a buyer, build in it, or say whether you have used it. Know its tables, waterfalls, Actions and Data Credits, and that a table holds at most 50,000 rows. [[qb4_bank qb4_clay_waterfall qb4_clay_credits qb4_clay_sources]]" }
  ];

  G.method = {
    intro: "In a case, a walkthrough or a \"how would you\" question, people listen for order and care with data. These steps keep you easy to follow. Say them out loud.",
    steps: [
      { imp: "more", t: "Say the question back", d: "One sentence, in your own words, with the decision it is for: \"So the goal is to decide which accounts the team calls first.\"" },
      { imp: "more", t: "Pin down the definitions", d: "What is one row? What counts as a customer, a win or a booking? Ask only what would change the answer." },
      { imp: "more", t: "Check the data before the totals", d: "Rows, duplicates, empty fields and the date range. Say what you found and what you did about it." },
      { imp: "more", t: "Answer first, with one number", d: "The recommendation, then the number behind it, then how you got there." },
      { imp: "more", t: "Say what you assumed and what you would ask", d: "The assumptions you made, and two questions for the sales team, who know things the data doesn't." },
      { imp: "less", t: "Say how you'd know it worked", d: "The measure you would check in a month, and the small first step that is easy to undo." }
    ],
    table: { title: "Fit the answer to the round", head: ["Round", "How long to talk", "What to say first"], rows: [
      ["Recruiter call", "1 to 2 minutes", "Why this job, and one result with a number"],
      ["Case presentation", "10 to 15 minutes, then questions", "The recommendation and the number behind it"],
      ["Walkthrough with a live change", "30 minutes at Clipboard [[clip_job]]", "What it does, then the two or three decisions that mattered"],
      ["Manager", "2 to 3 minutes per story", "Your own part, then the result"],
      ["Panel at a government contractor", "Short stories, for a panel of two or more people [[count]]", "A specific example from your past work"],
      ["GTM founder call", "15 to 60 minutes [[gtmcount]]", "Something you built, and what it changed"]
    ] },
    phrases: [
      "\"Let me say that back, to check I have it right.\"",
      "\"Before I count, what does one row mean here?\"",
      "\"I found 40 accounts that look like the same company twice, so I counted them once.\"",
      "\"My recommendation is one thing: ... The number behind it is ...\"",
      "\"I assumed ... If that's wrong, the answer changes like this.\"",
      "\"Before I run it, here's what I expect to change.\"",
      "\"I'd test it on a small batch first, with a backup.\"",
      "\"Two questions I'd ask the sales team: ...\""
    ],
    tip: "Record one practice case presentation. Check two things: did your first sentence give the recommendation, and did you name at least one problem you found in the data?"
  };
})();
