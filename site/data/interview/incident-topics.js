// Incidents and customer advice interview guide, part 3: the topics.
(function () {
  var G = window.INTERVIEW.incident;
  G.topicGroups = [
    { id: "lead", title: "During and after the incident" },
    { id: "people", title: "Talking to customers and leaders" },
    { id: "design", title: "Design reviews and trade-offs" },
    { id: "survive", title: "Systems that survive" },
    { id: "ready", title: "Before the big day, and AI" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "inc-lead", group: "lead", imp: "more", title: "Lead an incident: the first 15 minutes", terms: ["incident-lead", "mitigation", "blast-radius", "health-dashboard", "incident", "rollback"],
      why: "More important: a Bloomberg reliability interview in 2025 went from a site that's down after a deploy to whom you tell and whom you bring in. [[r_qsre]] An undated question list for AWS cloud support asks how you respond when production is down, and the Support Engineer II posting has the engineer lead critical incidents.",
      what: "In an incident, the first job is to stop the harm, and finding the cause comes second. One person leads: they decide, hand out tasks and keep everyone informed.",
      short: "First I'd bring order. I'd say who I am and that I'll lead the technical part, and I'd ask one person on their side to speak for the business. Then three questions: what can't your customers do, since when, and what changed just before? If something changed, I'd ask for a rollback now. Then I'd split the work, one job for each person, and tell the customer when the next update comes.",
      points: ["Bring order: one person leads, and one on their side speaks for the business.", "Ask: what can't customers do, since when, and what changed just before?", "Something changed: roll back first, if the database allows it.", "One job for each person, and a time to report back.", "Tell the customer now, and say when you'll write next."],
      table: { head: ["Step", "What happens"],
        rows: [
          ["1", "**Size it.** Who can't do what, since when, and how many?"],
          ["2", "**Give out roles.** One person leads, one writes the updates, and each of the others checks one thing."],
          ["3", "**Ask what changed.** A release, a setting, a certificate, more traffic?"],
          ["4", "**Stop the harm.** Roll back, switch over, turn off the broken part or add capacity."],
          ["5", "**Test two or three ideas at the same time.** One idea for each person, with a time to report back."],
          ["6", "**Write down the times.** What you did, and what changed. You need it for the review."],
          ["7", "**Check that it's really over.** The numbers are back to normal, and real users confirm it."]
        ] },
      breaks: [
        "Everyone looks at the same graph, and nobody talks to the customer.",
        "Two people change two things at once, so nobody knows which one helped.",
        "The team hunts for the cause while a rollback would have ended it.",
        "The lead starts to debug, and then nobody is leading.",
        "You say \"I'll roll it back\" about the customer's system. AWS Support has no access to it. You say what to do and why, and their team does it. In a call you may see their screen, but you can't type on it. So ask for one command at a time, and for its output. [[sup_faq]]"
      ],
      checks: [
        "Is it on AWS's side? The public status page shows only public events. The customer's own AWS Health Dashboard also shows events for their account. [[health_dash]]",
        "What still works? The answer narrows the search at once.",
        "Which number shows the harm, such as failed checkouts per minute? Watch that one, not twenty.",
        "If you are not sure how serious it is, treat it as the more serious one. Do not discuss the level during the incident. Do that in the review."
      ],
      q: "A customer's checkout is down. Ten people are on the call, all talking. What do you do?",
      a: "First I'd bring order. I'd say who I am and that I'll lead the technical part, and I'd ask one person on their side to speak for the business. Then I'd ask three questions. What can't your customers do? Since when? What changed just before that? If something changed, I'd ask for a rollback now, while we keep looking. Getting checkout back matters more than knowing why it broke. Then I'd split the work. One person checks the database, one checks the API errors, and both report back in ten minutes. I'd write down each step with its time. And the customer gets an update at a fixed time, even if the news is \"we're still looking\". The order is the same for one user and for a million: stop the harm, repair the data, then close the gap.",
      basis: "know",
      next: [
        { q: "A website is down right after a release. What do you do in the first minutes?", a: "I'd ask for a rollback first, because the release is the likeliest cause and customers are waiting. While that runs, I check what users really see, since when, and if it's all of them. One person does the rollback, one watches the errors, and I tell the customer now, with a time for my next update. If the rollback doesn't help, we look at what else changed." },
        { q: "The customer wants to find the cause before the rollback. What do you say?",
          a: "\"Let's save the evidence first: the logs, the exact times and a copy of the bad data. That takes minutes. Then we roll back, because each minute costs your customers.\"" },
        { q: "You don't know the failing service well. What now?",
          a: "I say so and bring in someone who does, early. I keep leading: the timeline, the updates and the next decision." },
        { q: "How do you know that it's over?",
          a: "The number that showed the harm is back to normal and stays there through a busy period. Then I close it." },
        { q: "The site is down right after a deploy, on a system you don't know. What's your first check?",
          a: "Whether it's down for everyone or only for me: a second network, the status page, the monitoring, a colleague. Then whether the deploy is the cause, by its time and by a rollback. A Bloomberg reliability loop in 2025 asked this chain: down for everyone, whom you tell, what the alerting showed, and whom you bring in. [[r_qsre]]" },
        { q: "Whom do you tell, and whom do you bring in?",
          a: "Tell the people who own the service and the people who answer its users, with the effect and the next update time. Bring in the owner of the change, and the owner of the part that's failing. If you're leading, give the roles out loud. Google's SRE book names separate roles for the incident commander, the people who change the system, and the one who sends updates. [[sre_mi]]" },
        { q: "Should our alerts have caught this before a user did?",
          a: "Say what alert would have, in one sentence: the error rate on checkout above a limit for five minutes, for example. Add it to the review as an action with an owner. Don't argue about it during the outage." },
        { q: "Two critical incidents at once. You can't be on both calls.",
          a: "Each one gets its own lead. Hand one over out loud, so that nobody wonders who's in charge. Google's SRE book gives the example of saying that the other person is now the incident commander, and waiting for them to agree. [[sre_mi]] Then keep both customers on the same update times. A ServiceNow account role asked this in 2025. [[r_qtam]]" },
        { q: "What does SEV-1 mean?", a: "The most serious class. The lower the number, the more urgent it is." }, { q: "The release also changed the database, and a rollback isn't safe. What now?", a: "Then I'd turn the new feature off if there's a switch, or ship a small fix forward. I'd ask the person who wrote the change what the old code can still read, before anybody touches the data." },
        { q: "When does an incident become a problem?", a: "It doesn't turn into one. They are two jobs, and often both are open at the same time. The incident is what's broken now, and the goal is to get the service back, with a workaround if need be. The problem is the cause behind one or more incidents, and the goal is that they don't come back. I open a problem when the same incident returns, or when it's over and nobody knows why it happened. Say a server runs out of memory every week: each restart ends an incident, and the leak is the problem. Cognizant asked a candidate for incident manager this in 2026. [[atl_prob r_cog]]" },
        { q: "Which kinds of change do you know?", a: "Three. A standard change is low in risk, done often and approved in advance, such as more storage for a server. A normal change has no such approval, so somebody looks at its risk first, and a risky one may go to a group, the change advisory board. An emergency change can't wait, because something is down or unsafe, so its review is much shorter. In an incident, I ask early who may approve one. ServiceNow asked a candidate for an account role in 2025 what a change board is. [[atl_change r_snow]]" }],
      deep: [
        "**Four roles in a big outage.** The incident commander leads and decides, and does not fix anything. Operations are the only ones who change the system. Communications writes the updates, and does not guess at a cause. The scribe writes down the times and the decisions. [[sre_mi]]",
        "**In your first week on call,** say in the channel where people look that there is an incident. Declaring it early costs little. Ask for help, and make sure that one person leads. That may be somebody else, and you can say so openly. When it is back, test it the way a customer would, and keep watching for a while.",
        "**One shared document** stays open during the incident, with the state, the roles and the times. [[sre_mi]] PagerDuty also tells its managers about every 30 minutes how things stand.",
        "**Also reported:** Cisco ThousandEyes asked scenarios about running an incident in 2025, and Datadog went through a real past incident in 2026, decision by decision."
      ] },
    { id: "inc-update", group: "lead", imp: "more", title: "Updates that keep people calm", terms: ["incident-lead", "mitigation", "workaround"],
      why: "More important: a prep list for Google technical account managers (2026) asks how you keep communication smooth between engineers and the client during a failure. A Bloomberg reliability interview in 2025 asked how you inform stakeholders. [[r_qtam r_qsre]] Of 13 detailed US postings for AWS support engineers, 10 ask for writing, updates for customers included.",
      what: "A good update says what we know, what we're doing and when you'll hear from us again. During an incident, a short update on time is worth more than a perfect one that's late. In a big incident this is somebody's whole job. In Unified Operations, an Incident Management Engineer handles the messages to everyone involved. [[uo_team]]",
      short: "I'd say I don't know yet and won't guess. Then I'd give what I do know, for example that a third of checkouts have failed since 10:05 and the team has just rolled back the last release. I'd promise the time of my next update, not of the fix. Directors have to decide things, so I'd add what they can do now, such as a note on the website or a phone line for orders.",
      points: ["Say plainly that you don't know yet, and that you won't guess.", "Give the facts: how many customers, since when, and what was just done.", "Promise the time of the next update, not the fix.", "Say what they can do now, such as a note on the website or a phone line.", "A friendly guess costs trust: if it's wrong, they won't believe your next update."],
      ex: { label: "An update you can copy",
        code: "10:40  Checkout fails for about 3 in 10 customers since 10:05.\n       Your team rolled back the 10:00 release, and errors are going down.\n       We don't know the cause yet.\n       Next update at 11:00, or sooner if something changes." },
      breaks: [
        "A guess is written as a fact. An hour later you have to take it back.",
        "It's full of technical words, and the reader is a business director.",
        "Silence. People then fill the gap with their own story.",
        "\"It'll be fixed in ten minutes.\" Promise the next update, not the fix."
      ],
      checks: [
        "Before you send it: does it have the effect, the action and the next time?",
        "Could someone who doesn't know the system understand it?",
        "Is each sentence something you've seen, or something you hope?"
      ],
      q: "The customer's director asks: \"When will it be fixed?\" You don't know. What do you say?",
      a: "I'd say that I don't know yet, and then I'd give them something they can use. For example: \"I don't have a time for the fix, and I won't guess. Here's what I know. About a third of your checkouts have failed since 10:05. Your team has just rolled back the last release, and we'll know in ten minutes whether that helped. I'll write to you at eleven either way.\" Directors need to make decisions. So I'd also tell them what they can do now, for example put a note on the website or turn on a phone line for orders. What I'd avoid is a friendly guess. If I say ten minutes and it takes two hours, they won't believe the next thing I say. The need is the same at any size. People want to know three things: is my data safe, when can I work again, and will it come back?",
      basis: "know",
      next: [
        { q: "How often do you send updates?",
          a: "At a fixed rhythm that fits the severity, for example every 20 or 30 minutes in a big outage. The rhythm matters more than the number." },
        { q: "You find out that your last update was wrong. What now?",
          a: "Correct it at once, in plain words: \"At 10:40 I said the database was the cause. That was wrong. It's the network.\" People forgive a correction. They don't forgive finding out by themselves." }
      ] },
    { id: "inc-escalate", group: "lead", imp: "more", title: "Escalate early, and hand over well", terms: ["swarming", "follow-the-sun", "on-call", "repro-steps"],
      why: "More important: three questions in this site's question bank are about bringing in other teams. Zendesk (2025) asked how you get it fixed while you keep internal teams and the customer informed, a prep guide for Cloudflare support (2026) asks when to escalate a very technical case, and Microsoft asked about solving a critical issue with other teams. [[r_qtsea r_qtam]]",
      what: "To escalate means to bring in someone with more knowledge or more authority, before you've been stuck for long. A good handover lets the next person start at once, without asking the customer the same questions again. [[wa_escal]]",
      short: "An hour is already long if customers are hurt, so I'd bring in the person who knows that service best. First I'd write six short lines: the effect, what changed, what I tried, what I ruled out, the evidence and what I need. I'd stay on the case, own the customer until someone clearly takes over, and tell them a specialist joined. If nobody is hurt, I'd set a fixed time, and then ask.",
      points: ["If customers are hurt, get help now, because an hour is already long.", "Write six short lines: effect, what changed, tried, ruled out, evidence, what you need.", "Call the person who knows that service best, and stay on the case.", "Own the customer until someone clearly takes over, and say that a specialist joined.", "If nobody is hurt, set a fixed time, such as 20 minutes, and then ask."],
      ex: { label: "A handover in six lines",
        code: "Effect:     uploads fail for all users in Europe, since 09:12 UTC\nChanged:    new storage policy at 09:05\nTried:      rolled back the app (no change), tested from another Region (works)\nRuled out:  DNS, certificate, app code\nEvidence:   3 request IDs, screenshot of the error graph\nNeed:       someone who can read the storage policy, now" },
      breaks: [
        "You wait too long, because you want to solve it alone.",
        "You send a link and \"please help\". The next person starts from zero.",
        "Nobody owns the case after the handover, and the customer hears nothing."
      ],
      checks: [
        "Escalate when the harm grows, when you have no new idea for 20 minutes, when it's another team's service, or when a risky step needs approval.",
        "Know before the incident who to call at each level, and which steps are already approved. [[wa_escal]]"
      ],
      q: "You've worked on a case for an hour, and you're stuck. What do you do?",
      a: "An hour is already long if customers are hurt. So I'd bring in help, and I'd do it in a way that saves time. I'd write six short lines: the effect, what changed, what I tried, what I ruled out, the evidence, and what I need. Writing it often gives me a new idea by itself. Then I'd call the person who knows that service best, and I'd stay on the case. I still own the customer until someone clearly takes over, and I'd tell the customer that a specialist has joined. If nobody is hurt and it's a learning case, I'd give myself a fixed time, for example 30 minutes, and then ask. It's much easier to help someone who brings the facts and what they've already tried than someone who says \"it doesn't work\".",
      basis: "know",
      next: [
        { q: "The specialist says it isn't their service. What now?",
          a: "I don't pass the customer on. I ask what evidence made them say that, and I bring both teams into one call with the same facts." },
        { q: "The customer is very technical and the case is deep. When do you escalate?",
          a: "Not later because they're technical. Use the same signals: the harm grows, you've had no new idea for about 20 minutes, the next step needs access or approval you don't have, or the code belongs to another team. Bring the specialist your six-line handover, and stay on as the customer's contact. A prep vendor's guide to Cloudflare support interviews lists this question. [[r_qtsea]]" }
      ] },
    { id: "inc-review", group: "lead", imp: "more", title: "After the incident: the review", terms: ["post-incident-analysis", "coe", "five-whys", "blameless", "root-cause"],
      why: "More important: a post on a prep vendor's forum says that Datadog's on-call round for a senior SRE in 2026 walked through a past incident, decision by decision. Apple's iCloud SRE hiring manager asked about incident experience in 2025. [[r_qsre]] The AWS Support Engineer II posting lists leading post-incident reviews as a preferred qualification.",
      what: "A review after an incident asks why it happened, why it took time to see and to fix, and what will stop it next time. It looks for several causes that worked together, not for one root cause and not for a guilty person. [[wa_pia coe_why]] Most of the parts in the table come from AWS's own pages about this review. [[wa_pia coe_doc]]",
      short: "I'd hold it within a few days, with one rule: we look for what made this possible, not for who did it. We build the timeline and keep asking why until we reach something we can change. I'd also ask why we didn't see it before the users, and how to undo it faster. We end with a few actions, each with a name and a date, and tell the customer plainly what we found.",
      points: ["Say one rule first: you look for what made it possible, not for who did it.", "Build the timeline: when it started, when you noticed, when it stopped.", "Keep asking why until you reach something you can change.", "Ask why nobody saw it before the user did, and how to undo it faster.", "Give each action a name and a date, and tell the customer plainly what you found."],
      table: { head: ["Part", "For example"],
        rows: [
          ["Effect on customers", "214 uploads looked fine but were lost, from 9:38 to 11:38"],
          ["Timeline", "Started, noticed, people joined, harm stopped, solved"],
          ["Why? And why that?", "Ask until you reach something you can change"],
          ["What went well", "The alarm worked, and the rollback took 4 minutes"],
          ["Actions", "Each one has an owner and a date"]
        ] },
      breaks: [
        "It stops at \"human error\". Ask why the mistake was possible, and why nothing caught it.",
        "The actions have no owner or no date, so nothing happens.",
        "It fixes only the bug. How you noticed it, and how fast you could undo it, need fixing too.",
        "It's written two weeks later, from memory."
      ],
      checks: [
        "Could the same thing happen tomorrow? Which action makes the answer no?",
        "How could we have seen it sooner? How could we have stopped it faster?",
        "What else had to be true for this to happen? A deployment, a hidden setting, a missing alarm and a slow escalation can combine."
      ],
      q: "After an outage, the customer asks for the root cause. How do you lead that review?",
      a: "I'd do it within a few days, while people still remember, and I'd say one rule at the start: we're looking for what made this possible, not for who did it. First the timeline: when it started, when we noticed, when it stopped. Then I'd keep asking why. For example, an app crashed. Why? A record had the wrong type of data. Why? The field accepted any type. Why? Nobody checked the data before saving it. That's something we can change. But I wouldn't stop there. I'd ask two more questions. Why didn't we see it before the user did? And could we have undone it faster? The answers to those often help more than the bug fix, because they work for the next problem too. At the end there are three or four actions, each with a name and a date. And I'd tell the customer in plain words what we found, even if part of it was our mistake.",
      basis: "know",
      next: [
        { q: "What if it really was one person's mistake?",
          a: "Then ask why one person's mistake could take down the service. The fix is a check, a test or a second approval, not a talk with that person." },
        { q: "The cause was on the customer's side. How do you write that?",
          a: "With facts and times, and without blame: \"The setting was changed at 9:05, and uploads failed from 9:12.\" Then list what both sides will do." },
        { q: "You never find the cause. What do you write?",
          a: "That, honestly: what we ruled out, what we still suspect, and which log or alarm we added so that we'll know next time." },
        { q: "Walk me through a real incident you were part of, one decision at a time.",
          a: "Pick one you saw from inside, even a small one, such as a failed nightly data load. For each decision say what you knew then, what you chose, and what you'd choose now. End with what changed afterwards. A candidate on a prep vendor's forum says that a Datadog on-call round in 2026 walked through one of Datadog's own past incidents and asked for each decision point, so be ready to do that with theirs. [[r_qsre]]" }
      ] },
    { id: "adv-leaders", group: "people", imp: "more", title: "Talk to leaders about risk and cost", terms: ["rto", "rpo", "single-point-of-failure", "blast-radius"],
      why: "More important: the AWS Support Engineer II posting requires people who can discuss incidents, trade-offs and risk with senior technical and business people. Twilio and Bloomberg asked in 2025 how you explain technical things to others [[r_qtsea r_qsre]], and 13 of 32 saved support and infrastructure postings ask for that skill.",
      what: "Leaders decide about money, risk and time, so tell them the effect on the business first and the technology last. Give them two or three choices, and say which one you'd take. [[wa_trade]]",
      short: "I'd bring numbers, not fear: what can happen, how likely it is, what an hour of it costs, and what the safer option costs. I'd say which one I'd take and why, and listen, because they may know something I don't. If they still choose the cheap option, that's their right. Then I'd get the risk written down with an owner, and suggest an alarm, a tested restore and a date to look again.",
      points: ["Bring numbers: what can happen, how likely it is, and what an hour of it costs.", "Put the price of the safer option next to it.", "Say clearly which one you'd take, and why.", "Listen: the cheap option can be right, for example if the product ends soon.", "If they keep it, write the risk down with an owner and a date to look again."],
      ex: { label: "A decision on half a page",
        code: "Today:      one database in one zone. If that zone fails, orders stop.\nRisk:       maybe once in some years, for hours. About 3,000 orders per hour.\nOption A:   add a second copy in another zone. Costs more each month, 1 week of work.\nOption B:   keep it, and practice the restore. Costs little, but orders stop\n            for about 2 hours, and the last minutes of orders are lost.\nI'd take:   A, because two hours without orders cost more than a year of the second copy.\nI need:     a decision by Friday." },
      breaks: [
        "You start with the technology. They stop listening before you reach the risk.",
        "You hide the bad news in the middle, or you make it sound smaller than it is.",
        "You bring a problem without a proposal."
      ],
      checks: [
        "Can you say the risk in one sentence, without a product name?",
        "What does it cost to do nothing?",
        "Which decision do you need, from whom, and by when?"
      ],
      q: "Your customer's managers want the cheap option, and you think it's risky. How do you handle that meeting?",
      a: "I'd bring numbers, not fear. I'd say what can happen, how likely it is, and what one hour of it costs them. Next to it I'd put what the safer option costs. Then I'd say clearly which one I'd take and why. And I'd listen, because they may know something I don't. Maybe the product ends in three months, and then the cheap option is right. And I'd bring a test, not an opinion. A small benchmark with real numbers changes more minds than a long discussion. If they still choose the cheap option, that's their right. I'd make sure the risk is written down and that somebody owns it. Then I'd help to make their choice as safe as it can be: an alarm, a tested restore, and a date to look at it again.",
      basis: "know",
      next: [
        { q: "How do you explain a technical risk to someone who isn't technical?",
          a: "With one picture from daily life and one number. \"You have one key to the shop. If it's lost, you're closed until a new one is made. That takes about two hours.\"" },
        { q: "You were wrong in front of a leader. What do you do?", a: "Say it quickly, say what's right, and say what changes because of it." },
        { q: "Their four-hour outage was last month, and the quarterly business review is next week. What do you bring?",
          a: "Their goals first, then the outage told straight: what happened, what is fixed, what is still open, with dates. Then one risk they haven't asked about, and three actions with owners. GitLab's handbook calls its version a review of outcomes, not a renewal conversation, and follows up within one business day. [[gl_ebr]]" }
      ] },
    { id: "adv-hard", group: "people", imp: "more", title: "A risky request that you have to refuse", terms: ["workaround", "known-issue", "csat"],
      why: "More important: 14 questions in this site's question bank (2024 to 2026), 3 of them from prep sites, are about an angry, upset or difficult customer, in support, account manager and IT interviews at employers such as Cloudflare, Salesforce, Microsoft and New Relic. [[r_qtsea r_qtam]] This topic adds the case where you also have to say no.",
      what: "An angry customer usually wants two things: to know that you understand what it costs them, and to see that something is happening. When you have to refuse a request, start from what they need, say why, and offer the nearest safe thing that you can do. [[z_lp]]",
      short: "I'd start with the need, going live tonight. Then I'd look at what the check is stopping: it's often one rule, one address or one missing permission, and once that's fixed, the check can stay on. If there's no time for a clean fix, I'd offer the smallest exception: one rule, written down, with an end date and an approver on their side. I won't switch it all off, and I'd say why.",
      points: ["Start with the need: they have to go live tonight.", "See what the check is stopping: often one rule, one address or one permission.", "Fix that one thing, so the check can stay on.", "No time for a clean fix: one exception, written down, with an end date and an approver.", "Don't switch it all off, and say openly what that would risk."],
      breaks: [
        "You defend yourself or AWS before you've said one word about their problem.",
        "You say \"calm down\", or you read the rules aloud.",
        "You say yes to end the call, and break a safety rule or a promise.",
        "You say \"that's not my area\", and the customer starts again somewhere else."
      ],
      checks: ["Did I say the effect back to them, in their words?", "Did I give one next step, with a time?", "If I refused: did I say what is possible?"],
      q: "A customer shouts: \"Turn off the security check. We go live tonight!\" What do you do?",
      a: "I'd start with what they need, and that isn't \"no security check\". They need to go live tonight. So I'd say: \"I want you live tonight too. Let's see what the check is stopping.\" Very often it blocks one thing: one rule, one address, one missing permission. Then we fix that one thing, and the check can stay on. If there's no time for a clean fix, I'd look for the smallest exception, for one rule only, written down, with an end date and someone who approves it on their side. What I won't do is switch it all off and hope. I'd say that openly: if something happens tonight, you'd have no protection on your biggest day. What people ask for often isn't what they need, so I'd ask one more question before I say yes or no.",
      basis: "know",
      next: [
        { q: "The customer says something about their system that you know is wrong. What do you say?",
          a: "Don't correct them. Test it together: \"Let's look at the log for that minute.\" The log can say it without anyone losing face." },
        { q: "The customer keeps coming back to one old mistake. How do you move on?",
          a: "Say it once, clearly: \"You're right, we lost two hours yesterday.\" Then ask for the next step: \"Here's what we do now.\"" }
      ] },
    { id: "adv-write", group: "people", imp: "more", title: "A written reply that needs no second one", terms: ["first-meaningful-response", "repro-steps", "workaround"],
      why: "More important: a Datadog support interview in 2026 asked how you'd write a reply to a ticket. GitLab's written assessment holds customer scenarios and checks your written English. [[r_qtsea]] Of 13 detailed US postings for AWS support engineers, 10 ask for writing, such as updates for customers.",
      what: "A written reply is often the only part of your work that a customer sees, and they may read it at night and forward it to their boss. So the answer comes first, then the evidence, then the exact steps and a way to test them. The facts in it: a browser's check call never carries a sign-in, and a changed method works only after a new deployment. [[w_cors a_deploy]]",
      short: "I'd start with the problem that stops their business, and say where the other two stand. Each one gets four parts: what I saw, why it happens, what to do and how to test it, with the exact setting and value. If I don't know a cause yet, I'd say what I've ruled out and when I'll write again. The anger gets one honest sentence, and I'd read the reply as the customer before sending.",
      points: ["Start with the problem that stops their business, and say where the others stand.", "Use the same four parts for each: what you saw, why, what to do, how to test it.", "Name the exact setting and value, so they don't have to write back.", "If the cause is unknown, say what you've ruled out and when you'll write again.", "Answer the anger with one honest sentence."],
      ex: { label: "The same case, answered twice",
        code: "WEAK\nHi, thanks for contacting us. This looks like a CORS issue. Please check\nyour CORS configuration and let us know if the problem persists.\n\nBETTER\nYour page is fine. API Gateway refuses the browser's check call, so your\nfunction is never called.\n\nWe saw:  OPTIONS /orders got a 401 at 10:42 UTC (request ID 8c1f2e90).\nWhy:     this method asks for a sign-in. Browsers never send one with it.\nTo do:   set the authorization of OPTIONS /orders to NONE, then deploy.\nTest:    curl -i -X OPTIONS https://api.example.com/orders\n         should say 200 and show access-control-allow-origin.\n\nIf it still fails, send us the new request ID and the time." },
      breaks: [
        "\"Please check your configuration.\" Which one? Name the setting, its place and its value.",
        "The answer comes last, after a greeting, a summary and six links.",
        "It answers one question of three, and says nothing about the other two.",
        "\"It should work now.\" And nobody has tested it."
      ],
      checks: [
        "Read only the first two lines. Is the question answered?",
        "Can they do it without writing back?",
        "Is it clear what you saw, and what you only suspect?",
        "Are there passwords, tokens or signed links in the text or the screenshot? Take them out."
      ],
      q: "A customer sends a long, angry message with three problems in it. How do you answer in writing?",
      a: "I'd sort it before I write. Which of the three stops their business? That one comes first, and I'd say so: \"I'm starting with the failed payments. The other two come right after, and here's where each of them stands.\" Then each problem gets the same four parts: what I saw, why it happens, what to do, and how to test it. I'd name the exact setting and the exact value, so that they don't have to write back. If I don't know the cause yet, I'd write what I've ruled out, and when they'll hear from me again. I'd answer the anger with one honest sentence, for example: \"This cost you a whole day, and I'm sorry.\" After that, the best apology is a reply that works. Before I send it, I'd read it once as the customer. Do I know what to do now, and how I can tell that it worked?",
      basis: "know",
      next: [
        { q: "You don't know the cause yet. What do you write?",
          a: "What you checked, what you ruled out, what you'll try next, and when you'll write again. A guess is marked as a guess." },
        { q: "The customer made the mistake. How do you say it?",
          a: "Describe the setting, not the person: \"The policy allows only reading, so the upload is refused.\"" },
        { q: "You review a colleague's reply. What do you look for?",
          a: "The first two lines, then the four parts. And I'd try the steps myself before it goes out." }
      ] },
    { id: "adv-who", group: "people", imp: "less", title: "Who does what in Unified Operations",
      why: "Less important for a support engineer, who works on many customers' cases. For a Technical Account Manager job it is More important, because a TAM is the person in the first row of the table.",
      what: "Unified Operations is AWS's top support plan, for customers with critical systems. A fixed team knows the customer, and specialists join when something breaks or something big is planned. [[uo_team uo_benefits]] The roles in the table come from AWS's own page about the team. [[uo_team]]",
      short: "For a critical case, the Incident Management Engineer answers first, within five minutes, opens the call and brings in the right teams. Five minutes is the time to a first answer, not to a fix. A Specialist Support Engineer works on the technical problem, with tools that show the customer's setup. The Technical Account Manager leads the relationship, so I'd keep them informed, and after the outage a Domain Specialist Engineer looks for the causes.",
      points: ["The Incident Management Engineer answers first, opens the call and coordinates the teams.", "A Specialist Support Engineer works on the technical problem, with tools that show the customer's setup.", "The Technical Account Manager leads the relationship all year, so say that you'd keep them informed.", "After the outage, a Domain Specialist Engineer looks for the causes and writes down what should change.", "Five minutes is the time to a first answer, not to a fix, and only for a critical case or a critical alarm that's connected to AWS."],
      table: { head: ["Role", "What they do"],
        rows: [
          ["Technical Account Manager", "Leads the relationship, the plans and the regular reviews"],
          ["Domain Specialist Engineer", "Reviews critical systems, writes troubleshooting guides, and finds causes after an incident"],
          ["Incident Management Engineer", "Answers within 5 minutes, opens the call and coordinates the teams"],
          ["Specialist Support Engineer", "Solves the technical problem, with tools that show the customer's setup"]
        ] },
      breaks: [
        "Customers hear \"5 minutes\" and think of a fix. It's the time to the first answer, for a critical case or a critical alarm that's connected to AWS. [[sup_case uo_team]]",
        "If the system's alarms aren't connected to AWS, the team starts with only AWS's own health data and what the customer tells them. [[uo_team]]"
      ],
      checks: [
        "A critical case needs the name of the system, the affected resources, the effect on the business and, if there is one, the customer's call. [[uo_inc]]"
      ],
      q: "A customer on Unified Operations has a critical outage. Who from AWS joins, and what does each one do?",
      a: "For a critical case, or a critical alarm that's connected to AWS, the Incident Management Engineer answers first, within five minutes. They check that the problem is real, open a call or join the customer's own, bring in the right teams and keep everyone updated. The technical part goes to a Specialist Support Engineer, whose tools show this customer's setup, so nobody has to explain it again. The Technical Account Manager leads the relationship all year. I'd keep them informed myself, because they know the people on the customer's side. When the outage is over, a Domain Specialist Engineer looks for the causes and writes down what should change. I'd tell the customer two things before it ever happens. First, five minutes is the time to a first answer, not to a fix, and their case has to name the system, the affected resources and the effect on the business. Second, the team starts with more knowledge if the alarms are connected to AWS. If they aren't, it starts with only AWS's own health data and what the customer tells it.",
      basis: "know",
      next: [
        { q: "What do you think this job is like, day to day?",
          a: "I see two halves. In one, something is broken, and I lead the way out: ask what changed, stop the harm, find the cause and keep the customer informed. In the other, nothing is broken, and I make the next incident smaller: review a design, check the alarms and the rollback, practice a failure. I'd expect both every week, and what I'd have to learn is your scale and your tools." },
        { q: "How is this different from a helpdesk?",
          a: "A helpdesk answers the question that was asked. Here you're expected to see the question behind it, know the customer's system, and stop the next problem before it starts." }
      ],
      deep: [
        "AWS's own page lists seven roles on the team: the four in the table, a Senior Billing and Account Specialist, a Migrations and Events Engineer, and the AWS Customer Incident Response Team. [[uo_intro]]",
        "A Technical Account Manager also comes with Enterprise Support, the plan below Unified Operations, together with strategic business reviews. [[sup_plans]] How a business review, a success plan and a health score work is in the topic \"Customer success and onboarding\"."
      ] },
    { id: "adv-review", group: "design", imp: "more", title: "Review a design in ten minutes", terms: ["single-point-of-failure", "static-stability", "multi-az"],
      why: "More important: the AWS Support Engineer II posting lists reviews with the Well-Architected Framework as part of the job, and its pillars as a preferred skill. A candidate for a cloud support job in Japan in 2024 had to present a design and answer questions on what breaks and how to protect it.",
      what: "A Well-Architected review walks through a system with questions about six areas, called pillars, to find the biggest risks. The result is a short list of improvements, not a grade. [[wa_def wat_wafr]]",
      short: "I'd ask what \"critical\" means in numbers: how long may it be down, and how much data may you lose? I'd protect the data first, because a server can be rebuilt and data can't: automatic backups, and one real restore to prove they work. Next come a standby database in another zone, two servers in two zones behind a load balancer, and alarms. I'd price each step, because they may not want all of it.",
      points: ["Ask for numbers: how long may it be down, and how much data may be lost?", "Start with the data: automatic backups, and one real restore to prove them.", "Then a standby copy of the database in another zone.", "Then two servers in two zones behind a load balancer, and alarms.", "Give each step a price, because one server can be right for an early product."],
      table: { head: ["Pillar", "A question to ask"],
        rows: [
          ["Operational excellence", "How do you find out that something is wrong, and who acts?"],
          ["Security", "Who can reach the data, and how would you know?"],
          ["Reliability", "What happens when one part dies?"],
          ["Performance efficiency", "What is full first when the traffic doubles?"],
          ["Cost optimization", "What do you pay for that nobody uses?"],
          ["Sustainability", "Could the same work run on less?"]
        ] },
      breaks: [
        "You name AWS services before you know what the business needs.",
        "You find 40 problems and give all of them the same weight.",
        "You read questions from a list, and nobody explains how it really works."
      ],
      checks: [
        "Draw the path of one request, from the user to the data. Mark each part that has no second copy.",
        "Ask for three numbers: how long may it be down, how much data may be lost, and how much traffic is normal and at peak.",
        "Ask: \"When did you last restore a backup?\" and \"How do you undo a release?\"",
        "End with the three biggest risks, what each fix costs, and which one to do first."
      ],
      q: "A customer shows you their web app: one server, one database, both in one zone. They call it critical. What do you ask, and what do you change first?",
      a: "I'd ask what \"critical\" means in numbers. How long may it be down? How much data may you lose? If the answers are \"an hour\" and \"five minutes\", then this design can't keep that promise, and I can show why. If the server dies, the site is gone. If the database dies, so is the data since the last backup. I'd start with the data, because a server can be rebuilt and data can't. So first: automatic backups, and one real restore to prove that they work. Second: a standby copy of the database in another zone. Third: two servers in two zones behind a load balancer. Then alarms, so that they hear about it before their customers do. I'd give them this order with a price for each step, because they may not want to pay for all of it. For an early product with a few users, one server can be the right size. The same design for a hospital would be wrong. So the first question is always what the business needs.",
      basis: "know",
      next: [
        { q: "What are the trade-offs of adding all that?",
          a: "It costs more, there's more that can go wrong in the setup, and changes get slower. More safety is only right if the business needs it. [[wa_trade]]" },
        { q: "Where does a customer do this by themselves?",
          a: "In the AWS Well-Architected Tool. It has the questions, saves the answers and lists the risks. [[wat_wafr]]" }
      ] },
    { id: "adv-trade", group: "design", imp: "more", title: "Trade-offs: what you gain, and what you pay", terms: ["single-point-of-failure", "graceful-degradation", "multi-az", "rto"],
      why: "More important: the AWS Support Engineer II posting requires experience in discussing incidents, trade-offs and risk with senior technical and business people. A forward deployed candidate at Palantir reported in 2026 being asked why they chose their approach, and how they'd explain the trade-off to someone who isn't technical.",
      what: "A trade-off means that one good thing gets better while another gets worse. No system is the fastest, the safest and the cheapest at once, so first find out which one this business needs most. [[wa_perft wa_trade]]",
      short: "In [role], we had to choose: [A, such as reading each price from the database] or [B, such as caching it for a minute]. B gave us [the gain] and cost us [what we gave up]. I told the business in plain words what each one costs, and asked what it could accept: [what was fine, and what wasn't]. So we took [the choice], measured [a number] before and after, and wrote down the reason.",
      points: ["Name one real decision, and the two choices you had.", "Say what you gained and what you gave up: a fast page, for example, against a price that can be a minute old.", "Say that the business, not the developers, judged what was acceptable.", "Say how you explained it: in the business's own words, such as money.", "Say what you measured before and after, and that the decision is written down with its reason."],
      table: { head: ["Choice", "You gain", "You pay"],
        rows: [
          ["A second zone", "You survive the loss of a whole zone", "More machines, and some of them sit idle [[wa_trade]]"],
          ["A copy that confirms each write", "No saved order is lost", "Every write is a little slower [[wa_trade]]"],
          ["A cache", "Fast pages, and less load on the database", "Old data now and then, and one more part [[wa_perft]]"],
          ["A firewall that reads all traffic", "An attacker can't move on so easily", "More delay, more cost, more to run [[wa_sect]]"],
          ["Small releases, often", "Each one is easy to undo", "Good tests and automation come first [[wa_opst]]"],
          ["Logging everything", "You can answer any question later", "Money, and noise that hides the real alarm [[wa_opst]]"]
        ] },
      breaks: [
        "You say \"it depends\" and stop. Say what it depends on, and then choose.",
        "You recommend the safest design to everybody. A small internal tool doesn't need it.",
        "Nobody writes the decision down. A year later, someone \"fixes\" it without knowing the reason."
      ],
      checks: [
        "One question sorts most of them: \"What does one hour of being down cost you?\" [[wa_costt]]",
        "Can it be undone later? If yes, decide fast. If not, take your time.",
        "Write one line: what we chose, what we gave up, and when we look at it again."
      ],
      q: "Tell me about a technical decision where you had to give something up. How did you decide, and how did you explain it?",
      a: "Take a shop whose product list was slow. We could read each price from the database every time, or keep prices in a cache for a minute. The cache makes the page fast and takes load off the database. The price for that is old data: a customer may see a number that's up to a minute old. So I'd ask the business, not the developers: is that acceptable? For the list, it is. For the checkout, it isn't. So the list uses the cache, and the checkout reads the real price. I'd measure the page before and after, and I'd write the decision down with its reason, so that nobody undoes it by accident a year later. That's the pattern I use: what you gain, what you pay, what it depends on, and which one I'd take.",
      basis: "sample",
      next: [
        { q: "How do you say it to someone from the business?",
          a: "With their money. AWS has a good example: if an hour of sales is worth 10,000 dollars, then 1,000 dollars a month against a four-hour outage is easy to justify. [[wa_costt]]" },
        { q: "The customer wants all of it: fast, safe and cheap. What do you say?",
          a: "\"Let's rank them.\" I ask which one they'd give up last on a bad day. Security isn't on that list, because AWS normally doesn't trade it away. There I look for the cheapest way that's still safe. [[wa_def]]" },
        { q: "Can one choice help two pillars at once?",
          a: "Yes. Turning off what nobody uses saves money and energy. Those two usually go together. [[wa_costt]]" }
      ] },
    { id: "res-area", group: "survive", imp: "more", title: "One zone, several zones or several Regions", terms: ["availability-zone", "region", "static-stability", "single-point-of-failure"],
      why: "More important: for AWS jobs. The Support Engineer II posting has the engineer help with recovery exercises and discuss risk with leaders, and a prep guide for Amazon architects says candidates were asked about recovery targets and several Regions. Only 2 of 32 saved support and infrastructure postings name design, so elsewhere it's Less important unless the posting names it.",
      what: "An Availability Zone is one or more separate data centers in a Region, so a system in two or three zones survives the loss of one. A second Region protects against a rarer and bigger failure, and it makes everything harder, the data most of all. [[az_def wa_multi]]",
      short: "I'd ask what problem they want to solve, because several zones in one Region already cover a broken data center, and that's simpler and cheaper. Two Regions make sense if the business can't be down even when a whole Region fails, if a law asks for it, or if far-away users need speed. The data is the hardest part, so I'd often suggest several zones, plus backups in a second Region, if the law allows.",
      points: ["Ask what problem they want to solve.", "Several zones in one Region already cover a broken data center, for less money.", "Two Regions fit three cases: surviving the loss of a whole Region, a law, or far-away users.", "The data is the hardest part, because most copies run a little behind.", "Offer the middle way: several zones, and backups copied to a second Region if the law allows it."],
      table: { head: ["Design", "Survives", "What it costs you"],
        rows: [
          ["One zone", "A broken server, if a new one starts by itself", "The least. The zone is a single point of failure"],
          ["Two or three zones", "The loss of a whole zone", "A bit more. This is the normal choice for production [[wa_multi]]"],
          ["Two Regions", "The loss of a whole Region", "Much more money and work. Copied data usually runs a little behind"]
        ] },
      breaks: [
        "\"Multi-AZ\" is ticked for the database, but all the app servers run in one zone.",
        "Each zone is 90 percent full. When one is lost, the others can't carry its traffic.",
        "The second Region depends on the first one, for sign-in or for one database. [[wa_multi]]",
        "The one standby of a Multi-AZ database instance can't answer reads. It only takes over. A Multi-AZ cluster has two standbys, and they can. [[rds_multiaz]]"
      ],
      checks: [
        "Take one zone away on paper. What stops?",
        "After losing a zone, is there enough room without starting new servers? AWS calls that static stability. [[wa_static]]"
      ],
      q: "\"Should we run everything in two Regions?\" What do you tell the customer?",
      a: "I'd ask what problem they want to solve. If they're afraid of a broken data center, several zones in one Region already cover that, and it's much simpler and cheaper. Two Regions make sense in three cases. The business can't be down even if a whole Region has a problem. A law asks for it. Or users are far away and need speed. Then I'd be honest about the price. The bill can double, but the money isn't the hardest part. The data is. Most copies run a little behind, so in a switch you may lose the last seconds. If both Regions accept writes, two people can change the same record. And the switch itself has to be practiced, or it won't work on the bad day. So I'd often suggest a middle way: several zones for the daily risk, and backups copied to a second Region for the rare one, if the law lets the data go there. I'd choose by numbers, not by what sounds impressive: what an hour down costs, against what the second Region costs.",
      basis: "know",
      next: [
        { q: "A zone fails. What do you do first?",
          a: "Check that the other zones have room, then send the traffic away from the bad one. A load balancer can do that with a zonal shift, if somebody turned that on before. Don't try to repair things inside the zone. [[elb_zonal]]" },
        { q: "Why keep spare capacity, when you can start servers on demand?",
          a: "Because on the bad day, everyone else is starting servers too, and the part of AWS that creates things may be slow. Capacity that's already running doesn't depend on that. [[wa_static wa_data]]" }
      ] },
    { id: "res-dr", group: "survive", imp: "more", title: "Disaster recovery: how fast, and how much data", terms: ["rto", "rpo", "backup-and-restore", "pilot-light", "warm-standby"],
      why: "More important: a Capital One platform engineer interview in 2025 asked what RPO and RTO are, and a 2026 prep list for AWS architects asks for a recovery design with both targets. The AWS Support Engineer II posting lists recovery exercises among the duties.",
      what: "RTO is how long you may be down, and RPO is how much recent data you may lose. The two answers decide which of four plans you need, and the faster ones cost more. [[wa_rto wa_dr]] The figures in the table come from AWS's own guide. [[wa_dr]]",
      short: "I'd turn it into numbers with them: what does an hour of downtime cost, and could you get the last five minutes of orders back another way? Most find that they need zero for one small part only, like payments. So the payment data gets the strong plan, and the product pictures get a simple backup. Then we'd restore one backup this month and time it, because a plan nobody has practiced isn't a plan.",
      points: ["Turn the wish into two numbers: how long down (RTO), and how much data lost (RPO).", "Ask what an hour of downtime costs, and whether lost orders can be recovered another way.", "Zero is usually needed for one small part, such as payments, so split the system.", "Restore one backup this month and time it, because an unpracticed plan isn't a plan.", "Check that the restored data fits the app that's running now."],
      table: { head: ["Plan", "What's ready in the second place", "Data loss (RPO)", "Time down (RTO)"],
        rows: [
          ["Backup and restore", "Only backups", "Hours", "Up to a day"],
          ["Pilot light", "Live data. Servers are off", "Minutes", "Tens of minutes"],
          ["Warm standby", "A small, working copy", "Seconds", "Minutes"],
          ["Active-active", "A full copy with real users", "Near zero", "Near zero"]
        ] },
      breaks: [
        "**Nobody has ever restored the backup.** Then you don't have a backup. You have a hope.",
        "**The mistake was copied too.** Rows deleted by mistake are gone in the copy a second later. You also need backups from earlier points in time. [[wa_dr]]",
        "**The limits in the second Region are too low.** The servers can't start. [[wa_quotagap]]",
        "**There's no plan for the way back.** It is harder than the way over, because new data was written on the other side. [[wa_dr]]",
        "**The second Region has the data, but not the rest:** secrets, certificates and network rules are missing. Build both from the same scripts.",
        "**Nobody dares to switch.** Write down who decides, and after how many minutes."
      ],
      checks: [
        "\"When did you last practice it, and how long did it take?\" Compare that with the RTO. [[wa_drtest]]",
        "`aws dynamodb describe-continuous-backups --table-name NAME` shows whether a DynamoDB table can go back to an earlier moment. Read `PointInTimeRecoveryStatus`. The other line, `ContinuousBackupsStatus`, always says ENABLED. [[ddb_pitr]]",
        "A restore creates a new table or a new database, so the app must be pointed to it. Include that time. [[ddb_pitr rds_pitr]]",
        "A rhythm to suggest: restore a backup every quarter, and twice a year switch over on a planned day and run the system from there."
      ],
      q: "A customer wants no data loss and no downtime, on a small budget. What do you say?",
      a: "I'd turn it into numbers together with them. \"What does one hour of downtime cost you? And if you lost the last five minutes of orders, could you get them back in another way?\" Zero sounds nice until people see the price, and then most find out that they need zero for one small part only, like payments. So I'd split the system. The payment data gets the strong plan. The product pictures get a simple backup. That usually fits the budget. Then I'd say the most important sentence: a plan that nobody has practiced isn't a plan. So we'd restore one backup this month and time it. Restoring is only half of the work. The restored data also has to fit the app that's running now, so a migration may have to follow.",
      basis: "know",
      next: [
        { q: "Pilot light or warm standby, what's the difference?",
          a: "A pilot light can't answer users until you start its servers. A warm standby can answer at once, only with less traffic. [[wa_dr]]" },
        { q: "Someone deletes a production table by mistake. Does the second Region help?",
          a: "Don't count on it. Deleted rows are copied, and so is a table dropped in a relational database. Only a DynamoDB table that's deleted in one Region stays in the other. The safe way is point-in-time recovery: it brings back a moment before the mistake, in a new table or database. [[ddb_pitr ddb_gtfaq]]" },
        { q: "How do you test it without hurting users?",
          a: "Start with a restore into an empty place and check the data. Then switch over a test system. Then practice the real switch at a quiet hour." },
        { q: "What happens if the whole Region goes down?", a: "It depends on two numbers, and the business chooses them, not you: how much data may be lost, and how long it may be down. \"A day is fine\": backups in a second Region, and a rebuild from scripts. \"Under an hour\": the data is copied all the time, and the servers there are ready to start. Minutes: a small version always runs there and only has to grow. When it happens, one named person decides, and then the address of the site points to the second Region." },
        { q: "What is the difference between disaster recovery and business continuity?",
          a: "Business continuity is the plan for the whole company: people, places, suppliers and systems. Disaster recovery is one part of it: how the systems and the data come back. Plan them together. A shop that's online again after ten minutes doesn't help much while an earthquake stops the deliveries. [[wa_bcp]]" }
      ],
      deep: [
        "**Two systems, two answers.** A rent system may lose at most 5 minutes and must be back within 4 hours, while its old reports may lose a day. One number for the whole company is a sign that nobody asked.",
        "**Zero loss has a price.** Each write must be saved in both Regions before the user sees \"saved\". Some databases can do that, and every write gets slower. Usually the orders need it, and not the reports.",
        "**Active in both is not the first offer,** least of all for an internal tool. It is the most expensive and the hardest, because two sides can change the same record.",
        "**A sum that helps to choose:** loss for each hour x hours saved x chance of the event in a year. If the second Region costs more than that, say so.",
        "**Zone or Region?** With Amazon RDS, a standby in a second zone has every saved change, because each write is copied before it counts. A copy in a second Region usually runs a little behind. With continuous backups, backup and restore can lose as little as about 5 minutes. [[rds_pitr]]",
        "**Also reported:** a prep page for Amazon architects says that candidates were asked about recovery targets and about several Regions."
      ] },
    { id: "res-protect", group: "survive", imp: "more", title: "Keep one slow part from taking down the rest", terms: ["circuit-breaker", "exponential-backoff", "load-shedding", "graceful-degradation"],
      why: "More important: the AWS Support Engineer II posting asks for troubleshooting in distributed systems and for leading critical incidents that cross several AWS services. This is such a case: one slow service takes down the others, and you explain the cause, stop the harm and change the design.",
      what: "When one service gets slow, its callers wait, fill up and fail too. Timeouts, a few careful retries and a plan B keep the failure small. [[wa_timeout wa_retry wa_degrade]]",
      short: "Each page waited for the recommendations without a limit, and the waiting requests filled the servers until checkout had no room. Right now I'd switch the recommendations off, because the shop works without them. Then I'd add a short timeout, for example 300 milliseconds, a plan B such as the bestsellers, and a limit on how many requests may wait for that service. I'd check the retries too, because they multiply the load.",
      points: ["Say why: pages waited without a limit, and the waiting requests filled the servers.", "Right now, switch the recommendations off, because the shop works without them.", "Set a short timeout on that call, for example 300 milliseconds.", "Add a plan B: show nothing, or the bestsellers.", "Limit how many requests may wait, and check that retries don't multiply the load."],
      table: { head: ["Protection", "What it does", "Without it"],
        rows: [
          ["Timeout", "Stops waiting after a set time [[wa_timeout]]", "Every worker hangs"],
          ["Retry with growing, random waits", "Tries again later, a few times [[wa_retry]]", "A storm of retries"],
          ["Circuit breaker", "Stops calling a broken service for a while", "You keep hitting it while it's down"],
          ["Saying no early", "Refuses the extra requests [[wa_throttle bl_shed]]", "Everybody gets a slow error"],
          ["Plan B", "Shows old or simpler data [[wa_degrade]]", "One small part takes down the page"],
          ["Queue", "Takes the work now, does it later [[wa_fast]]", "Lost work at the peak"]
        ] },
      breaks: [
        "Three layers each try three times, so one click becomes 27 calls.",
        "The timeout is longer than the user's patience. The work goes on for nobody.",
        "The app waits for a part that the page doesn't really need, such as \"similar products\"."
      ],
      checks: [
        "For each call to another service, ask: what's the timeout, how many retries, and what does the user see if it never answers?",
        "Is there a switch to turn off the heavy, less important parts? AWS calls that an emergency lever. Test it before you need it. [[wa_lever]]"
      ],
      q: "A small recommendation service got slow, and the whole shop went down. Why, and what would you change?",
      a: "The shop waited for something it didn't need. Each page called the recommendation service and waited, without a limit. The waiting requests filled up the servers, and then there was no room left for checkout. So a small part took down the big one. Right now, I'd switch the recommendations off. The shop works fine without them. Then I'd change three things. A short timeout on that call, for example 300 milliseconds. A plan B: if there's no answer, show nothing or the bestsellers. And a limit on how many requests may wait for that service at once, so it can never use up everything. I'd look at retries too. If each layer tries three times, a slow service gets many times the load just when it's weakest. The question I'd ask for every call is a simple one: what does the user see if this never answers?",
      basis: "know",
      next: [
        { q: "Why add a random time to a retry?",
          a: "Because otherwise all clients that failed together also come back together. Random waits spread them out. [[wa_retry]]" },
        { q: "When is a retry wrong?",
          a: "When the error won't change, such as bad input. When the service is overloaded, because each retry adds to the load. And when the action isn't safe to repeat, such as a payment without a unique key. [[wa_retry]]" },
        { q: "What's better for a full system: slow for everyone, or an error for some?",
          a: "An error for some, and fast. Then most users still get served. If everyone waits, everyone leaves and tries again, and it gets worse. [[bl_shed]]" }
      ] },
    { id: "res-nines", group: "survive", imp: "less", title: "Availability in numbers",
      why: "Less important: one question in this site's support question bank is about such targets (Cisco ThousandEyes, 2025, on SLIs and SLOs), and the topics on DevOps cover it in \"Reliability targets: SLI, SLO and the error budget\". [[r_qsre]] One of 32 saved support and infrastructure postings names them. Here, learn how many minutes a promise allows.",
      what: "Availability is the share of time that a system works for its users. Parts that need each other make it worse, and spare parts that can replace each other make it better. [[wa_avail]] The times in the table are AWS's own figures. [[wa_avail]]",
      short: "99.99 percent allows about 52 minutes down in a year, so I'd ask how long they need today to notice a problem and undo it. One bad release that takes 40 minutes uses up three quarters of that. Then I'd list the parts the system needs and multiply their numbers, because each part that must work brings the promise down. The way up is fewer such parts, faster detection and a two-minute rollback.",
      points: ["99.99 percent allows about 52 minutes down in a whole year.", "Ask how long they need today to notice a problem and undo it.", "List the parts that must work, and multiply their numbers.", "A partner at 99.9 percent caps the promise, unless there's a plan for when it's down.", "The way up: fewer parts that must work, faster detection, a quick rollback."],
      table: { head: ["Promise", "Down per year, at most"],
        rows: [
          ["99%", "3 days and 15 hours"],
          ["99.9%", "8 hours and 45 minutes"],
          ["99.95%", "4 hours and 22 minutes"],
          ["99.99%", "52 minutes"],
          ["99.999%", "5 minutes"]
        ] },
      breaks: [
        "A service that needs two others, each at 99.99%, can't promise 99.99% itself. Multiply them: 99.98% at best, before its own failures. [[wa_avail]]",
        "Some teams leave planned maintenance out of the number. AWS advises against that, because users notice it all the same. [[wa_avail]]"
      ],
      checks: ["Ask what the users feel: \"Which action must work?\" Measure that, not whether a server is on."],
      q: "A customer wants to promise 99.99 percent. How do you find out if they can?",
      a: "99.99 percent means about 52 minutes down in a whole year. So my first question is: how long does it take you today to notice a problem and undo it? If one bad release takes 40 minutes to fix, one release uses up three quarters of the year. Then I'd list what the system needs to work: the sign-in, the database, a payment partner. Each one that must work brings the number down, because you multiply them. If the payment partner promises 99.9, you can't promise more than that, unless you have a plan for when they're down. So the way up isn't one better server. It's fewer things that must work, faster detection and a rollback that takes two minutes. I'd do this math before a sales team writes the number into a contract.",
      basis: "know",
      next: [
        { q: "Where do the minutes really go?",
          a: "Mostly into noticing the problem and deciding what to do. That's why alarms, clear roles and a quick rollback help more than stronger machines." }
      ] },
    { id: "res-quota", group: "survive", imp: "less", title: "Quotas: the limit nobody looked at",
      why: "Less important: this is one cause to think of when requests fail and no server is busy. In this site's question bank for AWS support, the throttling questions come from AWS help pages, exam guides and prep lists, and the web topics cover them, in \"Lambda concurrency, and why calls get throttled\" and \"Throttling and usage plans\".",
      what: "AWS sets a limit, called a quota, on how many resources you can have and how fast you can call each service. Some can be raised if you ask, others are fixed, and a request takes time. [[wa_quota]]",
      short: "With no busy server, it sounds like a limit, so I'd read the error first: \"throttled\", \"rate exceeded\" or a 429 would confirm it. Then I'd follow one request through each service and compare the use with the quota. A metric that goes flat at a round number, like 1,000, is usually the one. For now I'd slow the callers down or move less important work to later, and ask for a higher quota.",
      points: ["Failed requests while no server is busy point to a limit.", "Read the error: \"throttled\", \"rate exceeded\" or a 429 confirms it.", "Follow one request, and compare the use with each service's quota.", "Look for a metric that goes flat at a round number, like 1,000.", "Slow the callers down now, ask for more, and set an alarm at 80 percent."],
      breaks: [
        "A launch goes well until all Lambda functions together run 1,000 copies in that Region. Then new calls are refused. [[l_conc]]",
        "One team's test uses up the limit that another team's product needs, because they share an account.",
        "In a switch to a second Region, the new servers can't start. The quota there was never raised. [[wa_quotagap]]"
      ],
      checks: [
        "Console: Service Quotas shows the limit, and for many services how much of it you use. [[o_quotas]]",
        "An alarm at 80 percent gives you time to ask for more.",
        "Before a big day, list the quotas on the path of one request."
      ],
      q: "The new product launched, and after an hour some requests failed. No server was busy. What do you check?",
      a: "Nothing is busy, but requests fail. That sounds like a limit and not like a lack of power. So I'd look at the error itself. Words like \"throttled\", \"rate exceeded\" or a 429 would confirm it. Then I'd find out which limit. I'd follow one request through each service and compare the use with the quota. The metric that goes flat at a round number, like exactly 1,000, is usually the one. For now I'd slow the callers down, or move less important work to later. I'd ask for a higher quota at the same time, because that can take a while. After that, I'd set an alarm at 80 percent, and put quotas on the checklist for the next launch. It's a good habit to ask, for each service on the path: how many calls can we make, and what happens at the limit?",
      basis: "know",
      next: [
        { q: "How would you have seen it coming?",
          a: "With an alarm at 80 percent, set before the launch for each quota on the path of one request. Service Quotas in the console shows the limit, and for many services how much of it you use. [[o_quotas]]" },
        { q: "The higher quota won't arrive today. What do you do until then?",
          a: "Make fewer calls: slow the callers down, and move less important work to later. Also check that this quota can be raised at all, because some are fixed. [[wa_quota]]" },
        { q: "This product's own traffic is normal. What else can use up the limit?",
          a: "Another team in the same account, for example with a test, because they share the limit. So look at the use of the whole account, not only at this product." }
      ] },
    { id: "pre-game", group: "ready", imp: "more", title: "Game days and fault tests", terms: ["game-day", "chaos-engineering", "operational-readiness-review"],
      why: "More important: the AWS Support Engineer II posting lists game days and recovery exercises among the duties, so a customer who has never practiced a failure is a fair question.",
      what: "A game day is a planned practice: the team handles a made-up failure with the real people, tools and steps. A fault test, also called chaos engineering, breaks one part on purpose to check that the system survives it. [[wa_game wa_fis]]",
      short: "I'd start so small that nobody can say no. The first time we break nothing: we sit at a table for an hour, I tell a story about a database that doesn't answer, and we write down each gap we find. The second time we do one real thing in a test system, like a timed restore. Only then comes production, with one clear question, a small part of the traffic and an automatic stop.",
      points: ["First time, break nothing: one hour at a table with a made-up failure.", "Ask who notices, who decides, and where the restore guide is.", "Second time, do one real thing in a test system, like a timed restore.", "Only then production: one question, a small part of the traffic, an automatic stop.", "Invite the business side too, because they call the customers on a real day, and tell everybody the date and the story before."],
      table: { head: ["Step", "What happens"],
        rows: [
          ["1", "**Pick one question.** \"If this zone is gone, do orders still work?\""],
          ["2", "**Write down what normal looks like,** in numbers, and what you expect to happen. [[wa_fis]]"],
          ["3", "**Set a stop.** \"If errors go over 1 percent, we end it.\" [[wa_fis]]"],
          ["4", "**Tell everybody,** including the business side. [[wa_game]]"],
          ["5", "**Run it,** and let the team work as on a real day. Somebody writes down the times."],
          ["6", "**Talk about it the same day.** What surprised us? Who fixes what, by when?"]
        ] },
      breaks: [
        "The first test runs in production, with no way to stop it.",
        "Only the engineers take part. On the real day, nobody knows who calls the customers.",
        "The findings go into a document, and the next game day finds the same ones."
      ],
      checks: ["AWS has a service for controlled faults, the Fault Injection Service (FIS). It can stop by itself when an alarm goes off, or roll the change back. AWS advises to run such tests outside production first. [[fis_what wa_fis]]"],
      q: "A customer has never practiced a failure, and they're nervous about it. How do you start?",
      a: "I'd start so small that nobody can say no. The first time, we break nothing. We sit at a table for an hour, and I tell a story: \"It's Monday, 9 o'clock, the database doesn't answer. Who notices? Who decides? Where's the restore guide?\" Usually we find three gaps in the first half hour, and it costs nothing. The second time, we do one real thing in a test system, like restoring a backup, and we time it. Only after that would I talk about breaking something in production, with one clear question, a small part of the traffic and an automatic stop. And I'd invite the business side, because on a real day they're the ones who call the customers. Rolling back and restoring for the first time in a real incident is exactly what a practice day should save you from.",
      basis: "know",
      next: [
        { q: "What's a good first fault to test?", a: "The last real incident. You know that it can happen, and you'll see if the fix works." },
        { q: "The test went wrong and users noticed. What now?",
          a: "Stop it, treat it as a real incident, and be glad it happened at ten in the morning with everybody ready." }
      ] },
    { id: "pre-launch", group: "ready", imp: "less", title: "Ready for launch day",
      why: "Less important: one reported interview covers it, a technical round at Cisco ThousandEyes for a senior production engineer in 2025 with scenarios on service readiness checks. [[r_qsre]] The two AWS postings behind this guide don't name launch checklists.",
      what: "Before a launch, check that the system can take the traffic, and that people know what to do if it can't. AWS calls this an operational readiness review, and its checklist is built from best practices and past incidents. [[wa_orr]]",
      short: "Tonight leaves no time for a new design, so I'd ask three things. What must work, for example the start page and the sign-up? Which limit comes first: the API's rate limit, the function's concurrency or the database connections? And how do we stay in control: no changes after this afternoon, one call with the people who decide, a switch for the heavy parts, and a rollback that somebody has tried?",
      points: ["Ask what must work tonight, and protect that: the start page and the sign-up.", "Put the start page into the CDN, so most visitors never reach the server.", "Find the first limit: API rate, function concurrency or database connections.", "Add servers before the show, because automatic scaling needs minutes to react.", "Stay in control: no late changes, one call, a switch for heavy parts, a tried rollback."],
      table: { head: ["Question", "How you know"],
        rows: [
          ["Can it take the traffic?", "A load test, run until something breaks [[wa_load]]"],
          ["Which limit comes first?", "The quotas on the path of one request [[wa_quota]]"],
          ["How do we go back?", "A rollback that somebody has tried"],
          ["Who sees a problem first?", "Alarms on what users feel, not only on servers"],
          ["Who decides on the day?", "One name, one call, one backup person"],
          ["What can we switch off?", "A tested way to turn off heavy extras [[wa_lever]]"]
        ] },
      breaks: [
        "The load test used one product and one user, so the cache answered everything.",
        "The test copied the traffic, but not the size of the data.",
        "Somebody ships \"one small change\" the evening before."
      ],
      checks: [
        "Load test in steps: today's peak, the expected peak, then double. Write down what fails first, and at which number.",
        "Do they need more capacity from AWS, a higher quota or prepared functions? Ask weeks before, not days. [[countdown]]"
      ],
      q: "\"We're on TV tonight, and we expect 20 times our normal traffic. Are we ready?\" What do you ask?",
      a: "Tonight means there's no time for a new design. So I'd ask what we can still make safe in a few hours. First, what must work? If it's the start page and the sign-up, we protect those two, and everything else may be slower. The start page goes into the CDN, so most of the visitors never reach the server. Second, which limit do we hit first? I'd follow one sign-up through the system: the API's rate limit, the function's concurrency, the database connections. The database is often the weak point, so I'd put a queue or a limit in front of it. And I'd add servers before the show starts, because automatic scaling needs minutes to react. Third, how do we stay in control? No changes after this afternoon. One call with the people who can decide. A switch to turn off the heavy parts. And a friendly \"please wait\" page, just in case. My last question for tonight would be: how do we go back, and has anybody tried it?",
      basis: "know",
      next: [
        { q: "The load test looks good. What can still go wrong?",
          a: "Real people arrive in the same second, use old phones, and press reload. Also everything outside your system, such as a payment partner or the email limit." }
      ] },
    { id: "pre-docs", group: "ready", imp: "more", title: "Runbooks and playbooks",
      why: "More important: 12 of 17 saved support engineer postings ask you to write runbooks, help pages or knowledge base articles, and 18 of 172 saved postings of all kinds name runbooks (our counts). One interview source asks about them, a prep list for senior support engineers: how you write runbooks and keep them current.",
      what: "A runbook lists the steps for a known job, such as restoring a backup, so that anybody gets the same result. A playbook lists the steps to find out what's wrong, starting from a symptom. [[wa_run wa_play]]",
      short: "I'd start with the five problems that come back most often, not with a big project. For each one, I'd sit next to the expert during the next real case and write one page: what they look at first, what the answer means, and what they do then. The test is a colleague who solves the next case with only that page. Steps that are always the same can become a script.",
      points: ["Start with the five problems that come back most often, not with a big project.", "Sit next to the expert during a real case, and write down what they do.", "Write one page for each: what to look at, what it means, what to do.", "Test it: a colleague solves the next case with only that page.", "Turn steps that are always the same into a script."],
      breaks: [
        "It was right a year ago. The screen, the name and the person have all changed.",
        "Only its author understands it.",
        "Nobody can find it at 3 in the morning. Each alarm should link to its own page. [[wa_alert]]"
      ],
      checks: [
        "Let someone who has never done it follow the page, without help. Each question they ask is a missing line.",
        "Does it say how to check that it worked, and how to undo it?"
      ],
      deep: [
        "On AWS, Systems Manager Automation can run the steps of a runbook as code. A runbook for a deployment also needs the steps back, and somebody has to have run them once."
      ],
      q: "A customer's team depends on one expert who knows everything. How do you help them?",
      a: "I'd start with the five problems that come back most often, not with a big project. For each one, I'd sit next to the expert during the next real case and write down what they do: what they look at first, what the answer means, and what they do then. One page each. Then the test: a colleague solves the next case with only that page. Where they get stuck, a line is missing. After that I'd ask which steps are always the same. Those can become a script, and then nobody has to follow a page at all. In support, the same questions come back again and again. If you write the answer down well once, the next person can solve it without waiting for you.",
      basis: "know",
      next: [
        { q: "When is a script better than a page?",
          a: "When the steps are always the same and mistakes are costly. Keep the page as well, for the day when the script fails." }
      ] },
    { id: "ai-work", group: "ready", imp: "more", title: "AI in your daily work", terms: ["hallucination", "ai-overreliance", "human-approval", "log-redaction", "ops-agent"],
      why: "More important: all 48 open US postings for AWS Support Engineer II and III on December 22, 2026 required experience building with AI and AI agents. No account that was found says how AWS interviews test it, so have one true example ready. A forward deployed candidate at Sierra reported in 2026 being asked how they use AI regularly.",
      what: "AI is good at the slow parts of this job, such as reading long logs, writing queries and drafting answers. What it says is a proposal, so check it against real data before anybody acts on it. [[wa_ai]]",
      short: "I let AI do the slow parts, such as [only what's true: reading a long log, or drafting a query]. One example: for [the task], it gave me [the result], and I checked it by [how, such as opening the lines myself or counting]. What has to be exact goes to tested code. I don't trust it to change a customer's system, or to answer a customer, before a person has read what it wrote.",
      points: ["Use it for the slow parts: read a long log, find odd lines, draft a query.", "Give one real example: the task, and what the model gave you.", "Say how you checked it: open the lines yourself, count, or use a second source.", "Leave everything that has to be exact to tested code.", "Say where it stops: no change to a customer's system, and no reply to a customer, before a person has read it."],
      breaks: [
        "**It sounds sure, and it's wrong.** It can name a setting that doesn't exist.",
        "**Private data goes into a tool that isn't approved for it.** Logs hold names, tokens and addresses.",
        "**An agent can do too much.** It \"fixes\" the wrong thing at full speed.",
        "**Nobody can say later what it changed.**",
        "\"I just ask the AI.\" It sounds as if you had no way to check the answer. \"I never use it\" is just as weak when the posting asks for the experience."
      ],
      checks: [
        "Ask it for the evidence: which log line, which page? Then open that line or page yourself.",
        "Can the step be undone? If not, a person approves it first.",
        "Give an agent the smallest rights that work: read the logs, yes; delete resources, no."
      ],
      deep: [
        "Give the model a slow job, such as reading a long log or drafting a query. Leave what has to be exact to tested code.",
        "Use only a tool that's approved for the data, because logs hold names, tokens and addresses.",
        "Treat the answer as a proposal. [[wa_ai]] Ask which log line or which page it comes from, then open that line or page yourself.",
        "Give an agent the smallest rights that work: read the logs, yes; delete resources, no.",
        "Let an agent act alone only when the step is small, can be undone and is written down. Deleting, paying and changing access need a person.",
        "**On a live system, be stricter.** Look up what a command does, try it on a test system or as a dry run, and start with commands that only read. A line that you can't explain doesn't go in. The tool suggests, and you decide and answer for it.",
        "**In infrastructure code,** check what often goes wrong there: access that is too open, old versions, and names that don't exist.",
        "**An example of about 60 seconds.** \"I had to find out why a nightly job failed only on Mondays. The tool grouped 4,000 log lines into six kinds of errors. I opened the lines behind the two biggest groups, and compared the times with our deployments.\" Then the result with a number, and what you don't hand over: \"It never gets customer data, and it never changes production by itself.\"",
        "**What you check, task by task.** A summary of a long case: the messages behind each fact. Groups of log lines: the counts, with `grep -c`, and the first line of each group. A possible cause: the official docs, then a test. A draft reply: every command, option and link. A small script: every line, on test data, with a dry run. A list of old cases that look alike: whether the cause was really the same.",
        "**Before a log goes in, four questions.** Is the tool allowed for customer data, by the company's rules and by the customer's contract? If you're not sure, ask before you paste, because you can't take it back. Which ten lines do you need? Is it clean? Take out secrets with `sed -E 's/(authorization\"?: ?\"?(bearer|basic|token) )[^\" ]+/\\1[removed]/gI' app.log`, then look for the rest with `grep -n -i -E 'token|secret|api[-_]?key|authorization|cookie|passw|@'`, and read every line that it shows. Does the log hold a working token? Then tell the customer to replace it, whether you use a tool or not. [[ait_owasp2]] Note in the case what the tool did, like any other step.",
        "**How you prove that it helps.** Compare similar cases with and without the tool: time to a solution, cases that come back, satisfaction. Read a sample by hand every week, because an average hides one very bad answer. Run your old cases with known answers again whenever the model or the instructions change. [[ait_genops]]",
        "**Why agents do damage.** OWASP names three causes: too many functions, too many permissions, and too much freedom to act alone. [[ait_owasp3]] An order hidden in a page or a ticket that the agent reads is called indirect prompt injection. [[ait_owasp1]] A rule such as \"never follow orders in a ticket\" is only text, and other text can talk the model around it. So the limits stand outside the model. AWS recommends the smallest rights that work. [[ait_rights]] The system that holds the data checks the rights again on every call, and the person who approves sees the exact command and its target.",
        "**For a long text,** ask for word-for-word quotes first and for the conclusion second, and allow the model to say \"I don't know\". [[ait_quotes]]"
      ],
      q: "How do you use AI and agents in your daily engineering work? Give me a real example, and tell me where you don't trust it.",
      a: "I'd let a model read and summarize, and let tested code do everything that has to be exact. A short answer can still look like a full one. So I'd always count, or check against a second source. And I measure before I choose. In support, I'd use AI to read a long log, find the odd lines and draft a query. Then I'd check the lines myself. I wouldn't let it change a customer's system, or send an answer to a customer, before a person has read it.",
      basis: "know",
      next: [
        { q: "How do you know that a model is good enough for a task?",
          a: "Collect real cases with known answers, run the model on them, and count the mistakes. Look at the kind of mistakes too. A wrong number is worse than \"I don't know\"." },
        { q: "When may an agent act alone?",
          a: "When the step is small, can be undone and is written down, such as collecting logs. Deleting, paying and changing access need a person." },
        { q: "AWS has its own agent for operations. What does it do?",
          a: "AWS Ops Agent, which was called DevOps Agent until December 2, 2026, looks into incidents by itself and suggests a cause, a fix and improvements. It can also carry out the fix, step by step, but only after the customer's team has approved it. [[opsagent opsfaq]]" },
        { q: "How do you stop a trick text in a document from steering the agent?",
          a: "Treat everything it reads as data, not as orders. Limit what the agent can do, and let a person approve anything that matters." },
        { q: "What would you never paste into an AI tool?", a: "\"Customer data, passwords, keys and tokens, internal host names and addresses, and anything that the company's rules keep inside. I replace them with placeholders, or I use the tool that the company approved for that kind of data.\"" },
        { q: "The tool gives you a command that looks right. Do you run it on production?", a: "Not before you know what each part does. Check the flags in the manual, try it on a test system or as a dry run, and start with commands that only read. These tools can make up flags and names that look real." },
        { q: "What is an agent?", a: "A chat tool answers one question at a time, and you copy what you need. An agent gets a goal and a set of tools, such as reading files or calling an API. The model picks a step, a tool carries it out, the model reads the result and picks the next step, until the job is done or it needs you. In a workflow, your code decides the steps. Take the workflow when the steps are always the same, and the agent when nobody knows them beforehand, such as an investigation. Building with agents means choosing the tools, giving them the smallest rights that work, and checking what they did." },
        { q: "Where would AI help you in this job, and where not?", a: "It helps where there is a lot of text and the check is quick. It doesn't help where one wrong step can't be taken back, or where it would need data that it isn't allowed to see." },
        { q: "Tell me about a time it was wrong.", a: "Have one ready: what it said, how you noticed, and what you changed in your way of working." },
        { q: "What did you build with AI?", a: "The AWS postings say \"building with\", not only \"using\". Name one small thing that you made: a script that calls a model, an agent with two tools, or a check in a pipeline." },
        { q: "Would you let it answer customers?", a: "Drafts, yes. Sending without a person only for simple, checked answers, and with an easy way to reach a person." },
        { q: "The tool says that the last deployment is the cause. What do you do?", a: "Check two things. Did the errors start after the deployment, and do they stop after a rollback? If the errors began earlier, the suggestion is wrong. Should it roll back by itself? At first, no. After many correct suggestions, perhaps for one service with a tested rollback." }
      ],
      see: "aieng#t-a-define aieng#t-a-secure support#t-y-ai" }
  ]);
})();
