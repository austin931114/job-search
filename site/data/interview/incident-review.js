// Incidents and customer advice interview guide, part 2: the quick review and how to answer.
(function () {
  var G = window.INTERVIEW.incident;
  G.ideas = [
    { imp: "more", t: "Stop the harm first, find the cause second.",
      d: "Roll back, switch over or turn off the broken part. The cause can wait an hour, and the customer's users can't. [[wa_alert]]" },
    { imp: "more", t: "One person leads.",
      d: "The lead decides, hands out tasks and keeps everyone informed. When the lead starts to debug, nobody is leading." },
    { imp: "more", t: "Severity is about the business, not about the noise.",
      d: "Ask who can't do what, and how many they are. A calm customer who loses payments comes before a loud one with a slow report." },
    { imp: "more", t: "Every update has three parts.",
      d: "What we know, what we're doing, and when you'll hear from us again. Send it on time, even when nothing is new." },
    { imp: "more", t: "Promise the next update, never the fix.",
      d: "\"I'll write again at 10:30\" is a promise you can keep. \"It'll be fixed in ten minutes\" isn't." },
    { imp: "more", t: "Save the evidence before you change something.",
      d: "Logs, exact times and a copy of the bad data. It takes minutes, and without it you may never find the cause." },
    { imp: "more", t: "Call for help early, and hand over well.",
      d: "No new idea for 20 minutes is a good moment. The next person gets the effect, the facts, and what you ruled out. [[wa_escal]]" },
    { imp: "more", t: "A review looks for several causes, not for a guilty person.",
      d: "Ask why it could happen, why nobody saw it sooner, and why it took so long to undo. [[wa_pia]]" },
    { imp: "more", t: "An action without an owner and a date is a wish.",
      d: "Look at the actions again after two weeks. That's how a third incident is avoided." },
    { imp: "more", t: "Tell leaders the effect first, and bring choices.",
      d: "The effect on the business, two or three options with their price, and the one you'd take. The technology comes last." },
    { imp: "more", t: "Refuse the request, not the need.",
      d: "\"I can't turn off the check, but I can open exactly this one path tonight.\" Start from what they must get done." },
    { imp: "more", t: "To review a design, follow one request.",
      d: "Draw its path, and ask at each stop: what happens when this part dies? Then ask how a release is undone." },
    { imp: "more", t: "RTO is time, RPO is data.",
      d: "How long may you be down, and how much recent data may you lose? The two answers choose the recovery plan. [[wa_rto]]" },
    { imp: "more", t: "A copy isn't a backup.",
      d: "A second zone or Region copies the mistake too. A deleted table comes back only from an earlier point in time. [[wa_data ddb_pitr]]" },
    { imp: "more", t: "What you haven't practiced doesn't work yet.",
      d: "Restore a backup, switch over, go back. Do it on a quiet morning, with everybody watching. [[wa_drtest wa_game]]" }
  ];
  G.symptoms = [
    { imp: "more", see: "\"Everything is down!\"", check: "Size it. Who can't do what, since when, and how many?",
      do: "\"Which action fails for your users right now?\"" },
    { imp: "more", see: "\"When will it be fixed?\"", check: "Don't guess a time. Give the time of the next update.",
      do: "\"I don't know yet. I'll call you again at 10:30.\"" },
    { imp: "more", see: "\"This is AWS's fault.\"", check: "Check both sides at the same time.",
      do: "\"It may be. I'm checking ours now. What changed on yours today?\"" },
    { imp: "more", see: "\"We didn't change anything.\"", check: "Look for what ran out or expired: certificates, quotas, disks, traffic.",
      do: "\"Then let's look for something that ran out by itself.\"" },
    { imp: "more", see: "\"Just turn off the security!\"", check: "Find the need behind the request.",
      do: "\"What has to work tonight? Let's open exactly that.\"" },
    { imp: "more", see: "\"I want the root cause now.\"", check: "Split it into known, likely and open.",
      do: "\"Here's what we know, and here's what we're still checking.\"" },
    { imp: "more", see: "\"This has happened before.\"", check: "Put all the incidents side by side.",
      do: "\"Then one more repair isn't enough. Let's compare them.\"" },
    { imp: "more", see: "\"We need zero downtime.\"", check: "Ask what an hour costs them.",
      do: "\"What does one hour down cost you? That tells us what to build.\"" },
    { imp: "more", see: "\"We have backups.\"", check: "Ask for the last restore.", do: "\"When did you last restore one, and how long did it take?\"" },
    { imp: "more", see: "\"I've told your colleague already.\"", check: "Read the whole case first, then ask for one new thing.",
      do: "\"I've read it all. I need one thing that isn't in there.\"" },
    { imp: "more", see: "\"We go live tomorrow.\"", check: "Ask how they go back, and which limit comes first.",
      do: "\"If it goes wrong at noon, how do you go back?\"" },
    { imp: "less", see: "\"Can you promise that it won't happen again?\"", check: "Promise what changes, not that nothing will ever fail.",
      do: "\"No. But I can show you what we changed, and how we tested it.\"" }
  ];
  G.method = { intro: "Questions like \"What would you do?\" have no single right answer. Interviewers listen for order, calm and ownership, so go through these steps out loud.",
    steps: [
      { imp: "more", t: "Start with the effect.", d: "Who can't do what, and how many are they? It shows that you think about people first." },
      { imp: "more", t: "Ask one or two questions.", d: "Only those whose answer would change what you do next." },
      { imp: "more", t: "Stop the harm.", d: "Roll back, switch over or turn something off, before you look for the cause." },
      { imp: "more", t: "Say what you tell the customer.", d: "Give the sentence itself, word for word. Most people forget this part." },
      { imp: "more", t: "Name the trade-off.", d: "What does your choice cost, and what would make you choose differently?" },
      { imp: "more", t: "Close the gap.", d: "What stops it next time, who does it, and by when?" },
      { imp: "more", t: "Add your own story.", d: "One real example with a number beats three general rules." }
    ],
    phrases: [
      "\"Before anything else: what can your users not do right now?\"",
      "\"I'd roll back first. We can study it when nobody is waiting.\"",
      "\"Here's what I know, what I think, and what I'm still checking.\"",
      "\"That has a price. Let me say what you gain and what you pay.\"",
      "\"I don't know yet. You'll hear from me again at 10:30.\""
    ],
    tip: "If you have no story for a question, say so in one sentence, and then say what you'd do. Never invent a customer." };
})();
