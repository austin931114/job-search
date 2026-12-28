// Scenario items of type judge. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "sup-j01",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Production is down and the customer is angry",
    "scenario": "A customer writes for the third time in 20 minutes: \"Our checkout has been DOWN for 40 minutes. Nobody is helping us. This is unacceptable.\" You just picked up the case. The earlier engineer left one note: \"RDS instance, connection errors.\"",
    "options": [
      {
        "t": "Reply now: say you own the case, state what you know, ask for the DB instance ID, Region, and exact error text, give one check to run now, and say when your next update will come.",
        "why": "Best. It shows ownership, moves the diagnosis forward, and tells the customer when to expect news."
      },
      {
        "t": "Spend 30 minutes reading every log before you reply, so that your first message has the full answer.",
        "why": "Silence during an outage is the worst choice here. The customer already feels ignored, and 30 more minutes with no reply adds to that."
      },
      {
        "t": "Reply with an apology and say the team is looking into it.",
        "why": "An apology with no owner, no question, and no next update time does not move the case."
      },
      {
        "t": "Send links to three RDS troubleshooting articles and ask the customer to try them.",
        "why": "Links can help, but sending only links during an outage puts the work on the customer and shows no ownership."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j01"
    ]
  },
  {
    "id": "sup-j02",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A question outside your area",
    "scenario": "You support databases. A customer on a call asks a detailed question about Amazon EKS networking. You do not know the answer.",
    "options": [
      {
        "t": "Say you do not know this area well, write down the exact question, bring in an EKS specialist, and tell the customer when you will follow up.",
        "why": "Best. It is honest, it keeps ownership of the case, and it gets the right expert."
      },
      {
        "t": "Give your best guess in a confident voice so the customer does not lose trust.",
        "why": "Worst. A wrong answer stated with confidence can cause an outage and damages trust when it is found."
      },
      {
        "t": "Tell the customer to open a new case with the EKS team.",
        "why": "This hands the work to the customer. You can route the question yourself."
      },
      {
        "t": "Search the documentation in silence for 10 minutes while the customer waits on the call.",
        "why": "Research is fine, but silent waiting wastes the customer's time. Say what you are doing or follow up after the call."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j02"
    ]
  },
  {
    "id": "sup-j03",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "An access key pasted into the case",
    "scenario": "A customer pastes an IAM access key ID and secret access key into the case text so that you can \"test it yourself\".",
    "options": [
      {
        "t": "Tell the customer at once to deactivate and rotate that key, explain that support never needs secret keys, and continue the diagnosis with safe information such as request IDs and error text.",
        "why": "Best. An exposed secret key must be treated as compromised. You protect the customer and keep the case moving."
      },
      {
        "t": "Use the key to reproduce the problem, because the customer gave permission.",
        "why": "Worst. Using customer credentials is never acceptable, and it leaves the exposed key active."
      },
      {
        "t": "Ignore the key and continue the diagnosis.",
        "why": "The key stays exposed in the case history. You must tell the customer."
      },
      {
        "t": "Close the case and ask the customer to open a new one without the key.",
        "why": "This delays help and still leaves the key active if the customer does not rotate it."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j03"
    ]
  },
  {
    "id": "sup-j04",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A how-to question filed at the top severity",
    "scenario": "A customer opens a case at the highest severity. The text reads: \"How do I turn on S3 versioning? Not urgent, just want to learn.\" Other cases wait in the queue.",
    "options": [
      {
        "t": "Answer the question clearly, then explain in one friendly sentence what each severity means and suggest general guidance for questions like this.",
        "why": "Best. The customer gets the answer, and learns how to file the next case, without a lecture."
      },
      {
        "t": "Leave the case for later without a reply, because it is not a real emergency.",
        "why": "Worst. The customer gets no answer and no explanation, and the severity stays wrong."
      },
      {
        "t": "Lower the severity without telling the customer, then answer.",
        "why": "The answer helps, but a silent change teaches the customer nothing and can feel disrespectful."
      },
      {
        "t": "Reply only that the severity is wrong and ask the customer to open a new case.",
        "why": "This creates extra work for the customer and delays a simple answer."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j04"
    ]
  },
  {
    "id": "sup-j05",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "You gave wrong information yesterday",
    "scenario": "Yesterday you told a customer that a parameter change needs no reboot. Today you learn that the parameter is static and needs a reboot. The customer has not replied.",
    "options": [
      {
        "t": "Write to the customer now: say your earlier statement was wrong, give the correct fact, explain the effect of a reboot, and suggest a time window for it.",
        "why": "Best. You correct the error before it causes harm and give the customer what they need to plan."
      },
      {
        "t": "Wait to see if the customer notices that the change did not apply.",
        "why": "Worst. The customer may plan around wrong information. Hiding an error costs trust."
      },
      {
        "t": "Add an internal note about the mistake, and tell the customer only if they ask.",
        "why": "The record is correct but the customer still acts on wrong information."
      },
      {
        "t": "Ask a colleague to send the correction so it does not come from you.",
        "why": "The correction reaches the customer, but you avoid owning your own error."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j05"
    ]
  },
  {
    "id": "sup-j06",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Two urgent cases at the same moment",
    "scenario": "You work on a production-down case. A second customer with a production-down case is assigned to you. You cannot do both well.",
    "options": [
      {
        "t": "Compare business impact, keep the case you can best move forward, tell your lead at once that the other case needs an engineer, and tell that customer who will help and when.",
        "why": "Best. Both customers get an owner quickly, and your lead can balance the load."
      },
      {
        "t": "Work both cases without telling anyone, switching every few minutes.",
        "why": "Worst. Both cases slow down and nobody knows that help is needed."
      },
      {
        "t": "Finish the first case, then start the second.",
        "why": "The second customer waits with a system down and no reply."
      },
      {
        "t": "Tell the second customer that you are busy and will reply when you can.",
        "why": "Honest, but it gives no owner and no time. Ask for help instead."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j06"
    ]
  },
  {
    "id": "sup-j07",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "The customer wants the root cause right now",
    "scenario": "A production service is still down. The customer's manager joins the call and says: \"Before anything else, I want to know exactly why this happened.\"",
    "options": [
      {
        "t": "Say that restoring service comes first, name the mitigation you are doing now, and commit to a written root cause analysis after recovery with a date.",
        "why": "Best. Mitigate first, then analyze. The manager gets a clear commitment."
      },
      {
        "t": "Stop the mitigation and start a full root cause investigation, because the manager asked.",
        "why": "Worst. The outage lasts longer while you investigate."
      },
      {
        "t": "Give your first theory as the root cause so the manager has an answer.",
        "why": "An unproven theory stated as fact can be wrong and will have to be retracted."
      },
      {
        "t": "Say that root cause analysis is a different team's job.",
        "why": "This avoids ownership and does not help the customer."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j07"
    ]
  },
  {
    "id": "sup-j08",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "The evidence points to the customer's change",
    "scenario": "A customer says: \"AWS broke our application. We changed nothing.\" The API history shows that a user in their account removed a security group rule one minute before the errors began.",
    "options": [
      {
        "t": "Share the event with its time, user, and rule, say that the timing matches the errors, and offer the steps to restore the rule. Do not assign blame.",
        "why": "Best. Evidence plus a fix, in neutral words."
      },
      {
        "t": "Reply: \"This is not an AWS issue. Your team caused it.\" Then close the case.",
        "why": "Worst. It blames the customer and leaves them without a fix."
      },
      {
        "t": "Do not mention the event. Only suggest that they check their security groups.",
        "why": "You hold the exact evidence. Hiding it slows the fix."
      },
      {
        "t": "Restore the rule yourself without asking.",
        "why": "Support does not change customer resources without the customer's decision. The change may have been deliberate."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j08"
    ]
  },
  {
    "id": "sup-j09",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "The same error in three cases",
    "scenario": "In one hour you receive three cases from different customers. All show the same new error from one service in one Region.",
    "options": [
      {
        "t": "Check the service health information, raise the pattern to the service team or incident channel with the three case IDs, and tell each customer that you are investigating a possible wider issue.",
        "why": "Best. A pattern across customers may be a service event. Raising it early shortens the time to detect."
      },
      {
        "t": "Treat each case alone and ask each customer for more logs.",
        "why": "Worst. You ignore the pattern, and customers spend time on a problem that may not be theirs."
      },
      {
        "t": "Tell all three customers that AWS has an outage.",
        "why": "You have not confirmed an outage. Do not state an unconfirmed cause as fact."
      },
      {
        "t": "Mention the pattern to a colleague at lunch.",
        "why": "The signal arrives late and through no formal channel."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j09"
    ]
  },
  {
    "id": "sup-j10",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "No reply from the customer",
    "scenario": "Three days ago you asked a customer for logs. The customer has not replied. The case is medium severity.",
    "options": [
      {
        "t": "Send a short follow-up: restate the problem, list the exact items you need and the easiest way to get them, and say when the case will close and how to reopen it.",
        "why": "Best. It makes the reply easy and sets a clear expectation."
      },
      {
        "t": "Close the case with no message.",
        "why": "Worst. The customer may still have the problem and gets no notice."
      },
      {
        "t": "Keep the case open and wait until the customer writes.",
        "why": "The case goes stale and nobody owns the next step."
      },
      {
        "t": "Send the same request again, word for word.",
        "why": "A copy of the first message does not make the request easier to answer."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j10"
    ]
  },
  {
    "id": "sup-j11",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A fix that needs downtime",
    "scenario": "You find that a production database needs a reboot to apply a fix. The reboot causes a short outage. The customer has not been told.",
    "options": [
      {
        "t": "Explain the fix, the expected downtime, and the risk of waiting. Recommend a low-traffic window. Let the customer decide the time.",
        "why": "Best. The customer owns the business risk and needs the facts to decide."
      },
      {
        "t": "Tell the customer to reboot now, without mentioning the outage.",
        "why": "Worst. The customer gets an outage they did not expect."
      },
      {
        "t": "Do not mention the fix, because the downtime may upset the customer.",
        "why": "The problem stays, and the customer cannot plan."
      },
      {
        "t": "Describe the fix in full technical detail and leave the timing question out.",
        "why": "Accurate, but it omits the fact the customer most needs: the outage."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j11"
    ]
  },
  {
    "id": "sup-j12",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A feature that does not exist",
    "scenario": "A customer asks for a setting that the service does not have. They say a competitor has it and they need it this quarter.",
    "options": [
      {
        "t": "Say clearly that the service does not support it today, show a workaround that meets the goal, and record a feature request with the customer's use case.",
        "why": "Best. A clear answer, a way forward, and the request reaches the service team."
      },
      {
        "t": "Say that the feature will probably be released soon.",
        "why": "Worst. You cannot promise a roadmap. The customer may plan on a feature that never arrives."
      },
      {
        "t": "Say it is not supported and close the case.",
        "why": "True, but it leaves the customer with no path to the goal."
      },
      {
        "t": "Suggest that the customer keep trying different API parameters.",
        "why": "This wastes the customer's time on something you know does not exist."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j12"
    ]
  },
  {
    "id": "sup-j13",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Handing a case to the next shift",
    "scenario": "Your shift ends in 10 minutes. You are in the middle of a production-impaired case. The next engineer starts soon.",
    "options": [
      {
        "t": "Write a handoff note: the problem, what you ruled out, what you tried, the current theory, the next step, and what the customer was promised. Tell the customer who takes over.",
        "why": "Best. The next engineer starts where you stopped, and the customer does not repeat anything."
      },
      {
        "t": "Leave at the end of your shift. The next engineer can read the case history.",
        "why": "Worst. The next engineer must rebuild your understanding, and the customer waits."
      },
      {
        "t": "Tell the customer you will continue tomorrow.",
        "why": "A production-impaired case should not wait a day when another engineer is available."
      },
      {
        "t": "Stay four extra hours without telling anyone, to finish the case alone.",
        "why": "It shows commitment, but it hides the load from your lead and does not scale. A good handoff is the working process."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j13"
    ]
  },
  {
    "id": "sup-j14",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A colleague's wrong answer",
    "scenario": "You read a case that a colleague answered an hour ago. The advice would delete the customer's data if followed. The customer has not acted yet.",
    "options": [
      {
        "t": "Write to the customer at once to hold the step and give the safe procedure. Then tell your colleague in private what you found and why.",
        "why": "Best. Customer data comes first. Private feedback keeps respect for the colleague."
      },
      {
        "t": "Say nothing. It is not your case.",
        "why": "Worst. You know the customer may lose data."
      },
      {
        "t": "Tell the colleague and let them correct it when they return from their break.",
        "why": "The customer may act before the colleague returns."
      },
      {
        "t": "Post the mistake in the team channel so that everyone learns.",
        "why": "The customer is still at risk, and public blame is not needed to fix it."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "aws-support-prep:j14"
    ]
  },
  {
    "id": "pm-j01",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-vendors pm-delay",
    "title": "A vendor will miss a critical-path date",
    "scenario": "You run the fit-out of a colocation cage. The electrical contractor tells you on Tuesday that the busway for your cage will arrive 3 weeks late. The busway install is on the critical path, and the cage hand-over date was promised to the network team, who have booked their own install crew for that week.",
    "options": [
      {
        "t": "Confirm the new date in writing, check what work can move ahead of the busway, tell the network team today with the new date and the options, and log the change in the risk and issue log.",
        "why": "Best. It turns a rumor into a fact, looks for schedule recovery before declaring the slip, and warns the downstream team early, while they can still rebook their crew."
      },
      {
        "t": "Say nothing until the contractor confirms the date twice, so you do not alarm the network team with a date that may still change.",
        "why": "Worst. The network team loses the days they need to rebook. Bad news that arrives late costs more than bad news that is later revised."
      },
      {
        "t": "Ask the contractor to pay for expediting and wait for their answer before you plan anything else.",
        "why": "Asking about expediting is reasonable, but waiting on it alone delays the rest of the response and the warning to the network team."
      },
      {
        "t": "Move the hand-over date in the plan by 3 weeks and send the new plan to everyone without comment.",
        "why": "Honest, but it skips recovery options and gives no explanation, owner or decision request. People learn of the slip from a file, not from you."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j01"
    ]
  },
  {
    "id": "pm-j02",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "analytics#ba-push",
    "title": "Two teams want the same engineers",
    "scenario": "Two projects in your program each need the same two network engineers in March. Project A has a contract date with a customer. Project B is an internal tooling upgrade that its sponsor calls \"urgent\". Both leads ask you to decide by Friday.",
    "options": [
      {
        "t": "Lay out the impact of each choice in dates and cost, recommend giving March to Project A because of the contract date, and take the decision to the person who owns both priorities if the sponsors disagree.",
        "why": "Best. It makes the trade-off visible, gives a recommendation with a reason, and uses the escalation path when the conflict is above your authority."
      },
      {
        "t": "Split each engineer 50/50 between the projects so neither team feels it lost.",
        "why": "Worst. Splitting people across two urgent efforts adds switching cost and can make both projects miss. It avoids the decision instead of making it."
      },
      {
        "t": "Ask the engineers which project they prefer and go with that.",
        "why": "Their input on effort is useful, but priority between a contract and an internal project is a business decision, not a preference."
      },
      {
        "t": "Give March to Project B because its sponsor is more senior.",
        "why": "Seniority is not a priority rule. The contract date has a concrete cost if missed, and the choice is not explained."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j02"
    ]
  },
  {
    "id": "pm-j03",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-stakeholders",
    "title": "The status is red and the review is tomorrow",
    "scenario": "Your weekly status to directors is due tomorrow. A dependency on another team slipped 2 weeks this morning, which moves your launch milestone by about 10 days. Last week the program was green. Your manager suggests showing it as yellow \"to avoid a fire drill\".",
    "options": [
      {
        "t": "Show it as red under the program's color rule, state the cause, the new date, the recovery options you are working, and the one decision you need from the directors.",
        "why": "Best. Status colors only work if they follow a stated rule. A clear ask turns the red into a decision, not a panic."
      },
      {
        "t": "Show it as green this week and fix the color next week once you know more.",
        "why": "Worst. It hides a known slip from the people who could help. When it surfaces, trust in every later report drops."
      },
      {
        "t": "Show it as yellow as your manager suggests, and explain the slip in the text.",
        "why": "Better than hiding it, but the color then disagrees with the facts, and readers who only scan colors miss it. Talk to your manager about the rule instead."
      },
      {
        "t": "Skip this week's report and call a meeting instead.",
        "why": "A meeting may help, but dropping the regular report breaks the cadence readers rely on and still needs the same facts."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j03"
    ]
  },
  {
    "id": "pm-j04",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-delivery analytics#ba-scrum",
    "title": "A request arrives in the middle of a sprint",
    "scenario": "A sales leader messages a developer on your program directly and asks for a small report change \"by Thursday\" for a customer demo. The team is halfway through a two-week sprint with a sprint goal that does not include this.",
    "options": [
      {
        "t": "Thank the sales leader, ask the product owner to weigh the request against the sprint goal, and give the sales leader a date once the product owner decides.",
        "why": "Best. The product owner orders the backlog. The request gets a fast, real answer without quietly breaking the sprint goal."
      },
      {
        "t": "Tell the developer to do it tonight so the team does not have to discuss it.",
        "why": "Worst. Hidden work erodes the sprint goal, the developer carries the cost, and the next \"small\" request will come the same way."
      },
      {
        "t": "Tell the sales leader that nothing can change until the next sprint, with no further discussion.",
        "why": "It protects the sprint but ignores a possibly valuable request. The product owner may decide it is worth the trade."
      },
      {
        "t": "Add it to the backlog and do not reply to the sales leader.",
        "why": "The request is recorded, but the person who asked gets no answer and will likely go around the process again."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:pm-j04"
    ]
  },
  {
    "id": "pm-j05",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "title": "You find your own mistake in a plan",
    "scenario": "Two days after you sent a capacity plan to three teams, you notice that you used kVA instead of kW for one hall. The usable power you reported for that hall is about 10% too high. No one has acted on it yet.",
    "options": [
      {
        "t": "Send a correction today to the same people: what was wrong, the corrected number, which decisions it affects, and how you will check unit conversions from now on.",
        "why": "Best. Owning the error quickly, with the impact and a prevention step, keeps the plan trusted."
      },
      {
        "t": "Quietly replace the file in the shared folder and hope no one used the old number.",
        "why": "Worst. People who saved or quoted the old number will make decisions on it, and a silent change damages trust when found."
      },
      {
        "t": "Wait until the next planning cycle and correct it then, since no one has acted yet.",
        "why": "Someone may act before then. A known error in a planning document should be fixed while it is cheap."
      },
      {
        "t": "Tell only your manager and let them decide whether to tell the teams.",
        "why": "Telling your manager is fine, but the teams who received the plan need the correction, and it is your document to fix."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j05"
    ]
  },
  {
    "id": "pm-j06",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "hire#conflict",
    "title": "An engineer disagrees in a planning meeting",
    "scenario": "In a planning meeting a senior engineer says your estimate of 6 weeks for a migration is \"fantasy\" and that it will take at least 12. The discussion is getting heated, and 8 people are waiting.",
    "options": [
      {
        "t": "Ask the engineer for the two or three items that drive the 12-week view, note them, agree a 30-minute follow-up to re-estimate those items together, and move the meeting on.",
        "why": "Best. It treats the disagreement as information, makes the gap specific, and protects everyone else's time."
      },
      {
        "t": "Say the 6-week date is already committed and ask the team to find a way.",
        "why": "Worst. It ignores an expert warning and creates a plan that people do not believe, which is how slips start."
      },
      {
        "t": "Change the plan to 12 weeks on the spot to end the argument.",
        "why": "It ends the conflict but replaces one unexamined number with another. Find out which items differ first."
      },
      {
        "t": "Ask the rest of the room to vote on 6 or 12 weeks.",
        "why": "Estimates are not settled by majority. The people with the details need to compare their assumptions."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j06"
    ]
  },
  {
    "id": "pm-j07",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "title": "A partner wants an exception",
    "scenario": "You manage a partner program. A large partner asks to skip the required technical certification for its new staff so it can launch a joint offer 4 weeks sooner. The certification exists because uncertified partners caused support escalations last year.",
    "options": [
      {
        "t": "Explain why the certification exists, offer a faster path such as a dedicated certification session next week, and bring the exception request to the program owner with the risk stated if the partner still wants it.",
        "why": "Best. It keeps the standard, solves the partner's real problem (time), and routes a true exception to the person who owns that risk."
      },
      {
        "t": "Grant the exception yourself because the partner is large and the offer brings revenue.",
        "why": "Worst. It removes a control that exists for a known reason, on your own authority, and sets a precedent for every other partner."
      },
      {
        "t": "Refuse and point the partner to the certification page.",
        "why": "It protects the standard but does nothing for the partner's timeline or the relationship."
      },
      {
        "t": "Ask the partner to put the request in writing and wait for the quarterly review.",
        "why": "Writing it down is good, but waiting a quarter on a 4-week timing question loses the opportunity without a decision."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j07"
    ]
  },
  {
    "id": "pm-j08",
    "type": "judge",
    "roles": [
      "pm"
    ],
    "topics": [],
    "title": "A safety concern on a site walk",
    "scenario": "During a walk of a data hall under construction you see a contractor working inside an open electrical panel without the lockout tag that the site procedure requires. You are the program manager, not a safety officer. The contractor says the work will take 5 minutes.",
    "options": [
      {
        "t": "Ask the contractor to stop, and call the site safety lead or the contractor's supervisor right away to handle it under the site procedure.",
        "why": "Best. Anyone may stop unsafe work, and the site's own safety owner handles the rest. A schedule never outranks an electrical hazard."
      },
      {
        "t": "Let the 5-minute task finish and mention it in your weekly report.",
        "why": "Worst. The hazard exists now. A report next week does nothing for the person at the panel."
      },
      {
        "t": "Take a photo and send it to the contractor's company later.",
        "why": "Evidence may help, but it does not stop the unsafe work happening in front of you."
      },
      {
        "t": "Tell the contractor you will raise it with their manager if it happens again.",
        "why": "It accepts the current risk and puts off action until a second time."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "pm-prep:pm-j08"
    ]
  },
  {
    "id": "ana-j01",
    "type": "judge",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "sql",
      "reconcile"
    ],
    "topic": "sql",
    "who": "All roles",
    "title": "A wrong number an hour before the meeting",
    "scenario": "An hour before a leadership meeting, you find that a figure in the deck you sent yesterday double-counts refunds. Delinquency is shown as 3.1% when it is 2.6%. Your manager is presenting.",
    "options": [
      {
        "t": "Tell your manager now, with the right figure, the cause and a corrected slide.",
        "why": "Most effective. The manager can decide how to present it, and the wrong number does not reach leadership. This matches Freddie Mac's \"We do the right thing\" and Capital One's \"Do the right thing\"."
      },
      {
        "t": "Say nothing, and correct the figure in next month's deck before it goes out.",
        "why": "Least effective. Leadership may act on a wrong number, and the error will surface later with less trust."
      },
      {
        "t": "Email the corrected deck to all attendees, without telling your manager first.",
        "why": "Fixes the number but bypasses the person presenting, who may be caught off guard."
      },
      {
        "t": "Ask a teammate whether half a point matters enough to mention it now.",
        "why": "Delays a decision that is clearly yours to raise."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://careers.freddiemac.com/us/en/values-and-competencies",
    "from": [
      "analyst-prep:j01"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-j02",
    "type": "judge",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "bi",
      "dashboards"
    ],
    "topic": "bi",
    "who": "Fairfax County",
    "title": "A dashboard with 30 metrics",
    "scenario": "A program director asks you for a Power BI dashboard \"with everything\", listing 30 metrics. The report is due to a grant funder in three weeks.",
    "options": [
      {
        "t": "Ask what it has to decide, show a few measures first, and the rest on a detail page.",
        "why": "Most effective. It ties the work to decisions and the deadline, and still gives the director access to the rest."
      },
      {
        "t": "Build all 30 metrics on one page, exactly in the order of the director's list.",
        "why": "Delivers the request but makes a page no one can read, and risks the funder deadline."
      },
      {
        "t": "Refuse, because 30 metrics on one dashboard is bad practice, and say so.",
        "why": "Least effective. Refusing without offering a better design damages the working relationship."
      },
      {
        "t": "Build the 5 metrics that you think matter most, and leave out the rest.",
        "why": "Narrows the scope without the director, who knows the program and the funder."
      }
    ],
    "best": 0,
    "worst": 2,
    "src": "https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii",
    "from": [
      "analyst-prep:j02"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-j03",
    "type": "judge",
    "roles": [
      "analyst"
    ],
    "topics": [
      "ba"
    ],
    "topic": "ba",
    "who": "Navy Federal",
    "title": "A late requirement before UAT",
    "scenario": "Two days before user acceptance testing, a business stakeholder asks to add a new fee rule to the product change. The team is mid-Sprint.",
    "options": [
      {
        "t": "Write the request as a backlog item with acceptance criteria, explain the effect on the date, and let the Product Owner decide whether it goes in this release.",
        "why": "Most effective. It captures the need without disrupting the Sprint, and the person accountable for priorities decides."
      },
      {
        "t": "Ask a developer to add it quietly so UAT is not delayed.",
        "why": "Least effective. Untracked changes skip testing and the Definition of Done, which is how defects reach members."
      },
      {
        "t": "Tell the stakeholder it is too late for any changes.",
        "why": "Closes the door without letting the Product Owner weigh the business need."
      },
      {
        "t": "Delay UAT by a month to include it.",
        "why": "Makes a large schedule decision that is not yours to make."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-prep:j03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "sol-j01",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "The prospect asks for a demo in the first minute",
    "scenario": "Mock discovery call. You are the solutions engineer for a log analytics product. Thirty seconds in, the prospect's IT director says: \"We have 20 minutes. Just show me the product.\" You know nothing yet about their environment or problem.",
    "options": [
      {
        "t": "Agree, and ask for two minutes first: \"So I show you the part that matters, what made you take this call, and what happens today when something breaks?\" Then show only that.",
        "why": "Best. It respects the time limit and still gets the one fact that decides what to show. A tailored 15-minute demo beats a generic 20-minute tour."
      },
      {
        "t": "Share your screen and run the standard 20-minute product tour.",
        "why": "Least effective. A tour with no context shows features the prospect may not need and gives no reason to take a next step."
      },
      {
        "t": "Decline the demo and insist on a full discovery call first.",
        "why": "Refusing what the buyer asked for loses trust. Ask for a short trade instead of a refusal."
      },
      {
        "t": "Send a recorded demo link and suggest a follow-up call next week.",
        "why": "It removes the live conversation, which is where you would learn what matters."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://handbook.gitlab.com/handbook/sales/playbook/discovery/",
    "from": [
      "solutions-prep:j01"
    ]
  },
  {
    "id": "sol-j02",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "The technical buyer asks about a missing feature",
    "scenario": "Demo of a CI/CD platform. The lead engineer asks: \"Can it deploy to our on-premises mainframe test environment?\" You are not sure, and you think it probably cannot without custom work.",
    "options": [
      {
        "t": "Say \"I do not know for certain. I will check with our product team and reply by Thursday.\" Then ask what that deployment does today and how often it runs.",
        "why": "Best. It is honest, sets a date, and turns the question into discovery: you learn how much the gap matters."
      },
      {
        "t": "Say \"Yes, that works\" so the demo keeps its momentum, and check later.",
        "why": "Least effective. A false yes is found in the proof of value or after the sale and destroys trust in everything else you said."
      },
      {
        "t": "Say \"No, we do not support mainframes\" and move on.",
        "why": "You are not sure it is a no, and moving on skips the question of how much this matters to them."
      },
      {
        "t": "Say it is on the roadmap.",
        "why": "Naming a roadmap item you have not confirmed is a promise you do not control."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "solutions-prep:j02"
    ]
  },
  {
    "id": "sol-j03",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "A health score turns red",
    "scenario": "You are a customer success engineer. A customer renewing in 4 months moved from green to red. Weekly active users fell from 410 to 180 over six weeks, and two P2 support tickets are open. Your champion has not replied to your last email.",
    "options": [
      {
        "t": "Look at the usage data and tickets to form a view of the cause, then reach the champion by another channel and propose a 30-minute call with a specific agenda: the drop, the open tickets, and what they need.",
        "why": "Best. It acts early, comes with evidence, and gives the customer a reason to talk. A red score is a signal to investigate, not a verdict."
      },
      {
        "t": "Wait for the quarterly business review in 7 weeks to raise it.",
        "why": "Least effective. Six more weeks of decline leaves too little time before the renewal to recover."
      },
      {
        "t": "Email the economic buyer directly that the account is at risk.",
        "why": "Going over the champion's head before you understand the cause can damage the relationship you need."
      },
      {
        "t": "Ask support to close the two tickets quickly so the score improves.",
        "why": "This treats the score, not the problem. Closing tickets without solving them makes things worse."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/",
    "from": [
      "solutions-prep:j03"
    ]
  },
  {
    "id": "sol-j04",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "The prospect wants a proof of value with no end date",
    "scenario": "A prospect says: \"Give us a 90-day trial and we will see how it goes.\" No success criteria were discussed. Your account executive wants to say yes to keep the deal alive.",
    "options": [
      {
        "t": "Propose a short written plan: three success criteria tied to the pains from discovery, 3 weeks, named owners on both sides, and a readout meeting with the decision maker at the end.",
        "why": "Best. Agreed criteria and a time box turn a trial into a decision. A readout with the decision maker makes a yes or no possible."
      },
      {
        "t": "Agree to 90 days with no plan, to avoid friction.",
        "why": "Least effective. Without criteria nobody can say the trial succeeded, and a long open trial often ends with no decision."
      },
      {
        "t": "Refuse any trial until they sign.",
        "why": "Most buyers need proof before they buy. Refusing ends the deal for no reason."
      },
      {
        "t": "Agree to 90 days and plan to check in at day 60.",
        "why": "Better than nothing, but it still has no criteria, so the check-in has nothing to measure."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "solutions-prep:j04"
    ]
  },
  {
    "id": "sol-j05",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "An angry merchant before a holiday weekend",
    "scenario": "You support merchants who use a buy now, pay later checkout. A merchant writes on Friday afternoon: \"Your checkout has been failing since this morning. We are losing orders. Fix it now.\" You see no platform incident on the status page.",
    "options": [
      {
        "t": "Reply within minutes: say you own the case, ask for the time of the first failure, an example order ID, and whether they changed anything today (keys, plugin version, site code), and say when your next update comes.",
        "why": "Best. It owns the case, asks for the facts that separate a merchant-side change from a platform fault, and sets the next update."
      },
      {
        "t": "Reply that the status page shows no incident, so the problem must be on their side.",
        "why": "Least effective. It blames the customer before any evidence and gives them nothing to do."
      },
      {
        "t": "Escalate to engineering at once with no details.",
        "why": "An escalation with no order ID, time, or change history cannot be worked, and it wastes the first hour."
      },
      {
        "t": "Send a link to the integration guide.",
        "why": "A link alone, during an outage, moves the work to the customer and shows no ownership."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://docs.affirm.com/payments/docs/direct-api-overview",
    "from": [
      "solutions-prep:j05"
    ]
  },
  {
    "id": "sol-j06",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "The champion asks you to talk down a competitor",
    "scenario": "A friendly champion at a prospect says: \"My VP likes the competitor. Can you tell me what is wrong with them so I can push back?\"",
    "options": [
      {
        "t": "Ask what the VP likes about it, then give two or three facts on how your product meets the required capabilities they named, with a proof point for each.",
        "why": "Best. It arms the champion with evidence tied to their own criteria, which survives scrutiny better than criticism."
      },
      {
        "t": "List every weakness of the competitor you have heard about, including rumors.",
        "why": "Least effective. Unverified claims about a competitor are easy to disprove and can cost you credibility with the VP."
      },
      {
        "t": "Say you cannot discuss competitors at all.",
        "why": "Competitive questions are normal. Refusing leaves the champion with nothing."
      },
      {
        "t": "Offer a discount so the VP stops comparing.",
        "why": "A discount before you know the VP's reasons gives away value and does not answer the comparison."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://handbook.gitlab.com/handbook/sales/command-of-the-message/",
    "from": [
      "solutions-prep:j06"
    ]
  },
  {
    "id": "sol-j07",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Go-live is at risk in an onboarding project",
    "scenario": "You are the onboarding engineer for a sales engagement platform. Go-live is in 6 days. The customer's Salesforce admin has not granted the integration user API access, and without it no records sync.",
    "options": [
      {
        "t": "Tell the customer's project sponsor today, in writing: what is blocked, why it blocks go-live, the one action needed, who can do it, and the last date that still keeps go-live.",
        "why": "Best. It surfaces the risk early, to the person who can remove it, with a clear ask and a deadline."
      },
      {
        "t": "Say nothing and hope the admin finishes in time.",
        "why": "Least effective. A silent risk becomes a missed go-live that the customer learns about too late to act."
      },
      {
        "t": "Move the go-live date yourself without asking the customer.",
        "why": "The date is agreed with the customer. Changing it alone breaks trust and may not be needed."
      },
      {
        "t": "Ask the admin for their Salesforce password so you can do it.",
        "why": "Never ask for or use a customer's password. Access must be granted by the customer through their own controls."
      }
    ],
    "best": 0,
    "worst": 3,
    "src": "https://support.outreach.io/support/solutions/articles/159000426014",
    "from": [
      "solutions-prep:j07"
    ]
  },
  {
    "id": "sol-j08",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Your demo environment breaks live",
    "scenario": "In a final-round demo to a panel of four, the page you need returns an error. You have 25 minutes left.",
    "options": [
      {
        "t": "Say plainly that the demo environment has an error, switch to the backup recording or screenshots you prepared for that step, and continue with the story. Offer to show it live in a follow-up.",
        "why": "Best. Calm, honest, prepared. Panels often watch how you handle a failure more than the failure itself."
      },
      {
        "t": "Spend the rest of the time debugging the environment live.",
        "why": "Least effective. The panel watches you debug and never sees the outcome you planned to show."
      },
      {
        "t": "Pretend the error is expected and move on without comment.",
        "why": "The panel saw the error. Pretending looks evasive."
      },
      {
        "t": "End the demo early and ask to reschedule.",
        "why": "You lose the slot. Most of the demo can still go on with a fallback."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "solutions-prep:j08"
    ]
  },
  {
    "id": "sol-j09",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "A customer asks for a custom feature",
    "scenario": "A strategic customer asks you, their customer success engineer, to have engineering build a custom export format for them. Two other customers have asked for something similar.",
    "options": [
      {
        "t": "Ask what decision or process the export feeds, check whether an existing API or report already meets it, and log the request with the business impact and the two similar requests so product can weigh it.",
        "why": "Best. It solves for the outcome, may find an answer today, and gives product the evidence it needs."
      },
      {
        "t": "Promise the feature next quarter so the customer stays happy.",
        "why": "Least effective. You do not control the roadmap, and a broken promise costs more than a clear \"not yet\"."
      },
      {
        "t": "Tell the customer feature requests are not your job.",
        "why": "Feedback to product is part of the role, and the reply shows no ownership."
      },
      {
        "t": "Build a script for them yourself and support it forever.",
        "why": "A one-off script nobody else maintains becomes a hidden risk. Check supported options first."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://handbook.gitlab.com/handbook/company/operating-principles/",
    "from": [
      "solutions-prep:j09"
    ]
  },
  {
    "id": "sol-j10",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "A pre-sales handoff with no notes",
    "scenario": "A deal just closed. You are the customer success engineer. The account executive's handoff note says only \"Big win, they want CI.\" Kickoff is in 2 days.",
    "options": [
      {
        "t": "Ask the account executive and solutions engineer for 20 minutes today: the business outcomes the customer bought for, the success criteria from the proof of value, and the names and roles of the key people. Use that to draft the kickoff agenda.",
        "why": "Best. The customer already told the sales team why they bought. Asking again at kickoff wastes their time."
      },
      {
        "t": "Run the standard kickoff deck and ask the customer to explain their goals from scratch.",
        "why": "Least effective. It makes the customer repeat themselves and signals that your company does not talk internally."
      },
      {
        "t": "Postpone the kickoff until a full handoff document exists.",
        "why": "Delaying the customer's start for an internal gap hurts time to value."
      },
      {
        "t": "Skip the kickoff and send setup documentation.",
        "why": "Setup docs without agreed outcomes do not lead to adoption."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://handbook.gitlab.com/job-description-library/sales/customer-success-engineer/",
    "from": [
      "solutions-prep:j10"
    ]
  },
  {
    "id": "dcc-j01",
    "type": "judge",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "Sales wants to promise more than you have",
    "scenario": "A sales lead asks you to confirm 400 kW for a prospect in Hall 3 by Friday so they can close the deal this quarter. Your model shows 150 kW sellable in Hall 3, with 300 kW more expected when a new UPS block is commissioned in 5 months.",
    "options": [
      {
        "t": "Reply today: 150 kW is available now and 300 kW more is forecast for month 5, with the risks to that date. Offer a phased deal (150 kW now, the rest on commissioning) and copy the capacity owner.",
        "why": "Most effective. Honest numbers, a workable option for sales, and the right owner informed."
      },
      {
        "t": "Confirm 400 kW. The new block will probably arrive in time.",
        "why": "Least effective. Selling capacity that does not exist risks breaking redundancy or a contract, and it damages trust when found."
      },
      {
        "t": "Say no and give no other information.",
        "why": "Accurate but unhelpful. Sales cannot plan without the 150 kW now and the forecast."
      },
      {
        "t": "Ask your manager to answer sales instead.",
        "why": "Escalation may be needed for a phased deal, but you hold the numbers. Give them first."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:j01"
    ]
  },
  {
    "id": "dcc-j02",
    "type": "judge",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-negotiate",
    "title": "A cheaper price if you drop a clause",
    "scenario": "A generator supplier offers 4% off if you remove the liquidated damages clause for late delivery. The generators are on the critical path to a customer move-in date that has its own penalties.",
    "options": [
      {
        "t": "Keep the clause, or ask what the supplier would accept instead, such as a lower cap on damages, and compare the 4% with the cost of a late delivery to you.",
        "why": "Most effective. It weighs the discount against the risk it would transfer to you."
      },
      {
        "t": "Accept at once. 4% is a good saving.",
        "why": "Least effective. The clause protects a date that carries customer penalties. Removing it moves the whole delay risk to your company for a small saving."
      },
      {
        "t": "Reject the offer and say nothing else.",
        "why": "Safe, but you lose the chance to find terms that work for both sides."
      },
      {
        "t": "Ask legal to decide whether to remove it.",
        "why": "Legal should review the wording, but the commercial trade-off is the procurement owner's to analyze first."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://www.acquisition.gov/far/11.501",
    "from": [
      "datacenter-ops-prep:j02"
    ]
  },
  {
    "id": "dcc-j03",
    "type": "judge",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "The data has a gap and the report is due",
    "scenario": "The monthly capacity report for leadership is due in two hours. You see that 14 racks in Hall 2 have had no power readings for 9 days. A colleague says to use last month's numbers for them.",
    "options": [
      {
        "t": "Send the report on time with the 14 racks marked as estimated, state the method, and open a ticket to fix the meter feed.",
        "why": "Most effective. On time, honest about the gap, and the cause gets fixed."
      },
      {
        "t": "Fill the gap with last month's numbers and say nothing.",
        "why": "Least effective. The report looks complete but may be wrong, and nobody will fix the meters."
      },
      {
        "t": "Delay the report until the meters are fixed.",
        "why": "Leadership loses the report for an unknown time over 14 racks. A clear note is better."
      },
      {
        "t": "Drop the 14 racks from the report.",
        "why": "This understates the load. An INNER JOIN that drops racks with no readings makes the same mistake."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://www.postgresql.org/docs/current/tutorial-join.html",
    "from": [
      "datacenter-ops-prep:j03"
    ]
  },
  {
    "id": "dct-j01",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe dct-stor",
    "title": "The serial number does not match",
    "scenario": "The ticket says replace the drive in rack 14, U22, bay 5, serial ending 7Q2K. At the server, bay 5 holds a drive with a serial ending 9M4T and its fault LED is off. Bay 6 has an amber fault LED.",
    "options": [
      {
        "t": "Stop. Do not pull anything. Update the ticket with what you found and contact the requester or your lead to confirm the target.",
        "why": "Best. The ticket and the hardware disagree. Uptime's data shows failure to follow procedure drives most human-error outages. Confirm before you act."
      },
      {
        "t": "Pull bay 6, because it has the fault LED.",
        "why": "Worst. You would act on a guess and against the ticket. If bay 6 is part of a degraded array, or the wrong server, you cause an outage."
      },
      {
        "t": "Pull bay 5, because the ticket says bay 5.",
        "why": "The serial does not match, so the ticket may be wrong. Pulling a healthy drive can fail the array."
      },
      {
        "t": "Check the locate LED from the BMC for the serial in the ticket, then wait for confirmation before pulling.",
        "why": "Good extra evidence, but you still need the requester to confirm the mismatch before acting."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf",
    "from": [
      "technician-prep:j01"
    ]
  },
  {
    "id": "dct-j02",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe",
    "title": "Asked to work inside a PDU",
    "scenario": "A rack PDU breaker keeps tripping. The customer's on-site manager asks you to open the PDU and look at the wiring because the electrician is busy.",
    "options": [
      {
        "t": "Decline politely, explain that PDU internals need a qualified electrical worker, check the load on the PDU display, and escalate to your lead and the facilities team.",
        "why": "Best. OSHA limits work on energized parts to qualified persons. You still help: read the load, record what tripped, and escalate."
      },
      {
        "t": "Open the PDU while it is powered, carefully, because servers depend on it.",
        "why": "Worst. Live electrical work by an unqualified person risks shock and arc flash."
      },
      {
        "t": "Unplug half the servers to lower the load without asking anyone.",
        "why": "This causes an outage without approval."
      },
      {
        "t": "Say no and walk away.",
        "why": "Declining is right, but leaving without escalating or recording the problem is not."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
    "from": [
      "technician-prep:j02"
    ]
  },
  {
    "id": "dct-j03",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe",
    "title": "Lifting a heavy GPU server",
    "scenario": "You must rack a GPU server that weighs about 35 kg (77 lb). Your partner is on break for 20 minutes. The ticket is due in 30 minutes.",
    "options": [
      {
        "t": "Wait for your partner or use the server lift, and tell the requester if the ticket will be late.",
        "why": "Best. HPE requires at least two people for any rack server install, and Lenovo labels call for three people at 32 kg or more, or a lift. A late ticket is better than an injury or a dropped server."
      },
      {
        "t": "Lift it alone to make the deadline.",
        "why": "Worst. A solo lift at this weight risks your back and the hardware."
      },
      {
        "t": "Ask a passing worker from another team to help without telling anyone.",
        "why": "Better than alone, but an untrained helper and no plan still add risk. Use the lift or a trained partner."
      },
      {
        "t": "Remove the power supplies and drives first to lighten it, then wait for help to lift it.",
        "why": "Reasonable if the vendor procedure allows it, but you still need two people."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://support.hpe.com/hpesc/public/api/document/c04504814",
    "from": [
      "technician-prep:j03"
    ]
  },
  {
    "id": "dct-j04",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe",
    "title": "No wrist strap at the bench",
    "scenario": "You need to replace a DIMM. The ESD wrist strap at the bench is missing, and the tester at the door shows your own strap failed this morning.",
    "options": [
      {
        "t": "Get a strap that passes the tester before you start, and report the failed strap so it is replaced.",
        "why": "Best. ESDA says test straps daily. A failed strap gives no protection, and many parts are damaged below 100 V."
      },
      {
        "t": "Do the swap anyway; you will be careful.",
        "why": "Worst. Care does not drain static. The damage may be latent and fail later."
      },
      {
        "t": "Touch the metal chassis once and work without a strap.",
        "why": "Touching unpainted metal helps a little, but it is not a substitute for a grounded strap during the job."
      },
      {
        "t": "Wear the failed strap anyway.",
        "why": "A failed strap may not be connected to ground at all."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf",
    "from": [
      "technician-prep:j04"
    ]
  },
  {
    "id": "dct-j05",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe dct-rack",
    "title": "You pulled the wrong cable",
    "scenario": "While removing an old patch cable, you notice you unplugged a cable from the wrong port. The port light next to it went dark 10 seconds ago.",
    "options": [
      {
        "t": "Plug it back into the same port at once if you are sure where it came from, then tell your lead and the network team right away with the exact port and times.",
        "why": "Best. Restore service fast, then report honestly so the owners can check for impact."
      },
      {
        "t": "Plug it back and say nothing, because it was only 10 seconds.",
        "why": "Worst. A short outage can still break sessions or trigger failovers. Hiding it stops the owners from checking."
      },
      {
        "t": "Leave it unplugged and file a ticket.",
        "why": "Leaving a link down extends the outage when you can safely restore it."
      },
      {
        "t": "Plug it into any free port so the light comes back.",
        "why": "A wrong port can join the wrong network. Restore exactly what you removed."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/data-center-id-infrastructure0.pdf",
    "from": [
      "technician-prep:j05"
    ]
  },
  {
    "id": "sup-j15",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "A customer who wants to reinstall everything",
    "scenario": "A customer's web server answers slowly since this morning. They write: \"We've wasted enough time. We'll delete the server and install everything new tonight.\" You have looked at the case for ten minutes. The disk is 100% full.",
    "options": [
      {
        "t": "Show them the full disk, offer to free space together now, and name what a new server would lose: the logs",
        "why": "Best. It brings one fact, offers a faster way, and leaves the decision with the customer."
      },
      {
        "t": "Agree, send the steps for a new installation, and offer to check the new server tomorrow morning",
        "why": "Worst. The cause goes along to the new server or comes back in a few weeks, and the evidence is gone."
      },
      {
        "t": "Tell them that a new installation is never a solution, and that you need until tomorrow for your analysis",
        "why": "Sometimes it is one. Without a reason, this sounds like a lecture."
      },
      {
        "t": "Ask them to wait until your analysis is complete, without saying yet what you have found so far",
        "why": "They have lost patience already. You have a finding, so share it."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j15"
    ]
  },
  {
    "id": "sup-j16",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "\"Are you sure?\"",
    "scenario": "You explain in an interview that an ALB sends a 504 when the target takes too long. The interviewer looks up and asks: \"Are you sure?\" You are fairly sure.",
    "options": [
      {
        "t": "\"Yes. After its idle timeout, 60 seconds by default, the ALB sends the 504 itself. Its access log would show that.\"",
        "why": "Best. You stay with your answer, give the reason, and say how you would prove it. The question often only tests this."
      },
      {
        "t": "\"Oh, then it's probably a 502. I sometimes mix up the two, because both come from the load balancer.\"",
        "why": "Worst. You drop a correct answer because of a look. With a customer, that costs trust."
      },
      {
        "t": "\"Yes, I'm completely sure. I've seen this many times, and it has always been exactly like that.\"",
        "why": "It's right, but it's only a claim. The interviewer learns nothing about your reasons."
      },
      {
        "t": "\"I think so, but I'm not certain. I would have to read it up before I say anything wrong here.\"",
        "why": "That is honest if you are unsure. Here you know it, and you also know how to check it."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j16"
    ]
  },
  {
    "id": "sup-j17",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "Half the facts are missing",
    "scenario": "A new case, production, high severity: \"Our API is broken since the weekend. Please fix it as soon as possible!!\" Nothing else. You can see the account, but not which API is meant: there are six.",
    "options": [
      {
        "t": "Reply within minutes: say what you see so far, and ask for one failing request with its time and error",
        "why": "Best. One request with a time answers most other questions. The customer sees that work has begun."
      },
      {
        "t": "Send your standard list of 15 questions, so that all the facts you may need are there from the start",
        "why": "It looks thorough, but the customer needs an hour for it, and most answers won't help."
      },
      {
        "t": "Check all six APIs first, so that your first reply is complete, even if that takes an hour or two",
        "why": "The customer hears nothing in the meantime and doesn't know if anyone is there."
      },
      {
        "t": "Close the case, explain what a good case needs, and ask for a new one with all of the details",
        "why": "Worst. Production is down for them, and you send them back to the start."
      }
    ],
    "best": 0,
    "worst": 3,
    "basis": "original",
    "from": [
      "support-reports:sup-j17"
    ]
  },
  {
    "id": "sup-j18",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers",
      "osbasics"
    ],
    "title": "The app crashed, and there is no log",
    "scenario": "A customer's app stops about once a day. There is no error in its log: the last line is a normal request. The customer restarts it each time and asks what to do.",
    "options": [
      {
        "t": "Read the kernel log and the exit code for that minute, and record memory and more detail for the next crash",
        "why": "Best. A log that just ends often means that something from outside ended the process, for example for lack of memory. You also make sure that the next crash leaves evidence."
      },
      {
        "t": "Say that nothing can be found without an error in the log, and ask them to write again when there is one",
        "why": "Worst. The missing error is a clue in itself, and other logs exist."
      },
      {
        "t": "Install the newest version of the app, because the crash may have been fixed there without being mentioned",
        "why": "It could help by chance. If it doesn't, you know as little as before."
      },
      {
        "t": "Add a job that restarts the app every night, so that the crash can't surprise anyone during the day",
        "why": "This hides the problem and hopes for the right moment. It can buy time, but only next to the search for the cause."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j18"
    ]
  },
  {
    "id": "sup-j19",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "A post in the public forum",
    "scenario": "Someone writes in your company's public forum: \"Your platform is broken. I deployed to a second region, and now I get errors. Works fine on my laptop!\" There is no known outage. Hundreds of people will read the answer.",
    "options": [
      {
        "t": "Name two checks that usually explain this, link to the page that shows how, and ask for the exact error",
        "why": "Best. It helps this person and everyone who finds the post later. It promises nothing, and it keeps private data out."
      },
      {
        "t": "Write that the team is looking into it and that a fix will come soon, so that readers see that you care",
        "why": "Worst. You promise a fix before you know if there is a fault on your side."
      },
      {
        "t": "Answer that the platform is running normally, so the mistake must be in their code or in their settings",
        "why": "It may be true, but you don't know it yet. In public it reads like an insult."
      },
      {
        "t": "Ask for the Region, the versions and the support plan before you say anything about the errors",
        "why": "These details can help later. But the post already allows two useful checks, and other readers learn nothing from a list of questions."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j19"
    ]
  },
  {
    "id": "sup-j20",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "A hint that you don't understand",
    "scenario": "In a live exercise you look for the reason why a service doesn't start. After five minutes the interviewer says: \"Have you thought about who runs it?\" You don't know what they mean.",
    "options": [
      {
        "t": "Say what you take from it and test it: \"You mean the user? Then I check which user the service runs as.\"",
        "why": "Best. You use the hint, show how you think, and give the interviewer the chance to say yes or no."
      },
      {
        "t": "Say \"good point\", and then finish your own idea first, because you've almost reached the end of it",
        "why": "Worst. Hints are help. Whoever ignores one also ignores customers and colleagues."
      },
      {
        "t": "Ask: \"Can you tell me the answer? I would really like to learn what the reason is in this case.\"",
        "why": "It ends the exercise. Ask about the hint and not about the solution."
      },
      {
        "t": "Stay silent and think about the hint for a few minutes, until you know for sure what was meant by it",
        "why": "Thinking is fine. But without a word, nobody sees it, and the time runs."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j20"
    ]
  },
  {
    "id": "sup-j21",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "aitools",
      "customers"
    ],
    "title": "The AI tool blames the network",
    "scenario": "An AI tool has read a customer's logs and writes: \"Root cause: packet loss in the VPC.\" The customer's manager is waiting for your message. The log lines that you know show timeouts for one database, and other connections are fine.",
    "options": [
      {
        "t": "Ask for the log lines behind the claim. Tell the manager what is certain now, and what you check next",
        "why": "Best. Packet loss would hit other connections too, so the claim doesn't fit. The manager gets facts instead of a guess."
      },
      {
        "t": "Pass the sentence on as it is, since the tool has read all of the logs and you have seen only a part",
        "why": "Worst. Now the customer's network team spends the afternoon on a wrong track, with your name on it."
      },
      {
        "t": "Pass it on, but add that an AI tool thinks so and that the customer's network team should confirm it",
        "why": "This moves the check to the customer. It's still a guess that doesn't fit the facts."
      },
      {
        "t": "Ignore the tool from now on, since it was wrong here, and read all of the logs line by line yourself",
        "why": "It can still help to group and search. Only its conclusions need a check."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "support-reports:sup-j21"
    ]
  },
  {
    "id": "sup-db-j1",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "End a session that you do not know",
    "scenario": "A customer's shop has been frozen for six minutes. The database is MySQL. You see one session of the user `finance_batch` that blocks everyone. It has been changing rows for 50 minutes. The customer's junior developer writes: \"Just kill it, please, quickly!\"",
    "options": [
      {
        "t": "Say what ending it would undo, and give someone who may decide two minutes.",
        "why": "Best. Ending it throws away 50 minutes of finance work, and the way back can take long. Someone who may decide that has to say yes, and a short deadline keeps the shop in mind. If nobody answers in time, go to the next name on the list."
      },
      {
        "t": "End the session at once, because the shop is down and the customer asked for it.",
        "why": "It may be right in the end, but a junior developer may not know what finance is doing. Undoing 50 minutes of changes can take just as long, and the shop would stay frozen."
      },
      {
        "t": "Restart the database, so that all locks are gone and the shop can sell again.",
        "why": "It ends everyone's sessions and deletes the evidence. MySQL has to undo the same work anyway, and goes on with it after the start. It is the biggest step with no advantage."
      },
      {
        "t": "Wait until the batch is done, so that none of its changes get lost.",
        "why": "Nobody knows how long that takes, and the customer hears nothing in the meantime."
      }
    ],
    "best": 0,
    "worst": 2,
    "basis": "original",
    "from": [
      "support-db:sup-db-j1"
    ]
  },
  {
    "id": "sup-db-j2",
    "type": "judge",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "Check a colleague's reply",
    "scenario": "Before a reply goes out, you read it once more:\n\n\"Hi, we checked the database and everything is fine on our side. Please check your query. Kind regards\"\n\nThe customer had written that their order page has needed 20 seconds since this morning. Which change helps the most?",
    "options": [
      {
        "t": "Say what you measured, what it means, and when you will write again.",
        "why": "Best. For example: \"At 14:05, your query needed 19 seconds, because it read the whole orders table. What was released this morning? I will write again at 15:00.\" The customer sees that someone really looked, learns where the time goes, gets one clear question, and knows when the next message comes."
      },
      {
        "t": "Attach the complete query plan, so that they can see it for themselves.",
        "why": "A plan can help a database engineer as an attachment. As the answer itself, it leaves the customer with the same question as before."
      },
      {
        "t": "Keep the text, but start with \"We are very sorry for the inconvenience\".",
        "why": "It is kind, but the reply still does not say what was checked, or what happens next."
      },
      {
        "t": "Send it as it is. The server has no problem, so it is true.",
        "why": "The page needs 20 seconds, so for the customer nothing is fine. \"Our side\" and \"your query\" also sound as if you gave the ticket back."
      }
    ],
    "best": 0,
    "worst": 3,
    "basis": "original",
    "from": [
      "support-db:sup-db-j2"
    ]
  },
  {
    "id": "dct-j06",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe dct-request",
    "title": "The job grows while you work",
    "scenario": "Your approved change says: move the cables of ports 1 to 12 on a switch, between 10:00 PM and midnight. Ports 1 to 9 are done. At 10:35 PM the engineer writes: \"While you are there, please move ports 13 to 16 too. Same thing, two minutes.\"",
    "options": [
      {
        "t": "Move ports 13 to 16 now, and add them to the ticket after the work.",
        "why": "Least effective. A message from the engineer is a request, not an approval. Nobody has checked what runs on those four ports."
      },
      {
        "t": "Stop the whole job, and leave ports 10 to 12 for another night.",
        "why": "Too careful. Ports 1 to 12 are approved, and half a job is a risk of its own."
      },
      {
        "t": "Finish ports 1 to 12, and ask for approval to add 13 to 16.",
        "why": "Best. You finish what is approved and give the rest its proper way. Some sites let the change owner approve a small addition in the chat: then you have your approval."
      },
      {
        "t": "Tell the engineer that extra requests are not your job.",
        "why": "You stay inside the approval, but you give the engineer no way to get the work done."
      }
    ],
    "best": 2,
    "worst": 0,
    "src": "https://www.servicenow.com/docs/r/it-service-management/change-management/change-types.html",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j06"
    ]
  },
  {
    "id": "dct-j07",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-rack dct-safe",
    "title": "The procedure says stop",
    "scenario": "You are about to replace the B side power strip of a rack. Step 3 says: if any A side power supply is not healthy, do not continue, and contact the change owner. Step 4 switches the B side off. Eleven of 12 servers have a healthy A side. Server 7 shows a fault on its A side and still runs.",
    "options": [
      {
        "t": "Go on to step 4, because 11 of the 12 servers are healthy.",
        "why": "Least effective. Server 7 lives on the B side only, so step 4 switches it off."
      },
      {
        "t": "Leave the B side on, and contact the change owner.",
        "why": "Best. This is the case that step 3 was written for."
      },
      {
        "t": "Replace the A side supply of server 7, then go on to step 4.",
        "why": "It repairs the right part, but nobody approved this work. The change owner may choose it."
      },
      {
        "t": "Shut down server 7 first, so that it can't fail during the work.",
        "why": "A planned outage needs the yes of the server's owner."
      }
    ],
    "best": 1,
    "worst": 0,
    "src": "https://www.osti.gov/servlets/purl/1649806",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j07"
    ]
  },
  {
    "id": "dct-j08",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag dct-shift",
    "title": "A network outage in your row",
    "scenario": "Several racks in one row lose their network. An incident lead, the person who directs the repair, is already running a call. You stand in that row.",
    "options": [
      {
        "t": "Restart the switch at the end of the row, because that often helps.",
        "why": "Least effective. It feels like fast action, but it can destroy the evidence and make the outage larger. Only the people whom the lead assigns change the system."
      },
      {
        "t": "Write what you see in the ticket, and keep an eye on it.",
        "why": "A record helps, but the people who decide may read it too late."
      },
      {
        "t": "Move the cables of one rack to a free switch as a test.",
        "why": "A change that nobody knows about makes the fault harder to find."
      },
      {
        "t": "Join the call, say where you are and what you see, and ask what to check.",
        "why": "Best. The lead gets eyes in the room, and one plan stays one plan."
      }
    ],
    "best": 3,
    "worst": 0,
    "src": "https://sre.google/sre-book/managing-incidents/",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j08"
    ]
  },
  {
    "id": "dct-j09",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hw dct-safe",
    "title": "One screw is missing",
    "scenario": "You finished work inside a server that is switched off. Eight screws were in your tray at the start, and now one is missing. The owner wants the server back.",
    "options": [
      {
        "t": "Search in and around the server before you connect the power.",
        "why": "Best. A loose screw can cause a short circuit or block a fan. If you don't find it, tell the owner and your lead before the power goes on."
      },
      {
        "t": "Take a new screw from the box, close the cover, and start the server.",
        "why": "Least effective. The hole is filled, but the first screw may still be inside, and nobody knows about it."
      },
      {
        "t": "Start the server, and listen for strange noises for a few minutes.",
        "why": "A short circuit makes no noise before it does its damage."
      },
      {
        "t": "Start the server, and note the missing screw in the ticket.",
        "why": "The note is honest, but it comes with the risk already taken."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://pubs.lenovo.com/sr650-v3/complete_the_parts_replacement",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j09"
    ]
  },
  {
    "id": "dct-j10",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe",
    "title": "Somebody else's lock is on the switch",
    "scenario": "A power switch carries a lock and a tag with a colleague's name: the power must stay off. The colleague went home an hour ago. Your rack needs this power, and its ticket is due today.",
    "options": [
      {
        "t": "Remove the lock, because the colleague is not in the building any more.",
        "why": "Least effective. The lock protects people. Their work behind the switch may still be open."
      },
      {
        "t": "Call the colleague, and remove the lock when they say it is fine.",
        "why": "The call is a good idea, but a yes on the phone doesn't make you the person who may remove it."
      },
      {
        "t": "Leave the lock on, tell your lead now, and say that your ticket will be late.",
        "why": "Best. The person who put the lock on removes it. If they are away, the employer may do it, but only by a written procedure. That is for your lead to start."
      },
      {
        "t": "Feed the rack from another circuit until tomorrow.",
        "why": "A new power path needs a check of its load and an approval."
      }
    ],
    "best": 2,
    "worst": 0,
    "src": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j10"
    ]
  },
  {
    "id": "dct-j11",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-decom",
    "title": "Six drives, but five on the list",
    "scenario": "You bring removed drives to the secure cabinet. The log lists five serial numbers, and your tray holds six drives. All of them may contain customer data.",
    "options": [
      {
        "t": "Put all six drives in the cabinet, and correct the log tomorrow.",
        "why": "The drives are safe, but overnight nobody knows that a record is wrong."
      },
      {
        "t": "Add the sixth serial number to the log, and carry on.",
        "why": "The numbers match again, and the question is hidden: where did this drive come from?"
      },
      {
        "t": "Put the extra drive on the spare parts shelf, because it is not on the list.",
        "why": "Least effective. A drive with customer data leaves the controlled area."
      },
      {
        "t": "Keep all six with you in the secure area, and report it now.",
        "why": "Best. It may come from the wrong server, or a record is missing. The drives stay under control while somebody finds out."
      }
    ],
    "best": 3,
    "worst": 2,
    "src": "https://aws.amazon.com/compliance/data-center/controls/",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j11"
    ]
  },
  {
    "id": "dct-j12",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-safe",
    "title": "A second check that was none",
    "scenario": "Before you unplug a cable, a second person has to confirm the port. Your partner looks at a phone and says: \"Yes, looks good.\"",
    "options": [
      {
        "t": "Ask your partner to read the port number aloud from the switch.",
        "why": "Best. A second check only works when the other person looks. This is quick and polite."
      },
      {
        "t": "Unplug the cable, since your partner has now confirmed the port.",
        "why": "The rule is kept on paper, but nobody checked."
      },
      {
        "t": "Check the port twice yourself, and record your partner as the second check.",
        "why": "Least effective. It skips the check and writes a false record. To unplug without a check would be nearly as bad."
      },
      {
        "t": "Report your partner to the manager before you go on with the work.",
        "why": "A fair question to your partner solves this now. If it happens often, the lead should know."
      }
    ],
    "best": 0,
    "worst": 2,
    "src": "https://www.osti.gov/servlets/purl/1649806",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j12"
    ]
  },
  {
    "id": "dct-j13",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hw dct-safe",
    "title": "The written step does not fit this server",
    "scenario": "The procedure says: push the latch on the left. This newer model has its latch on the right, and the left side does not move. A colleague says: \"Everybody knows that page is old.\"",
    "options": [
      {
        "t": "Use the latch on the right, and carry on.",
        "why": "It probably works today. But another step may be wrong too, and the next colleague meets the same page."
      },
      {
        "t": "Pause, confirm the step with your lead or the maker's manual, and report the page.",
        "why": "Best. A short question makes this job safe, and the report helps everybody after you."
      },
      {
        "t": "Push harder on the left side, as the page says.",
        "why": "Least effective. The page and the hardware don't match, and force breaks parts."
      },
      {
        "t": "Refuse all work on this model until the page has been rewritten.",
        "why": "It is safe, but one question to the lead is enough to go on."
      }
    ],
    "best": 1,
    "worst": 2,
    "src": "https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j13"
    ]
  },
  {
    "id": "dct-j14",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hw dct-shift",
    "title": "A new colleague wants to try it alone",
    "scenario": "A new colleague has watched you replace one power supply. Now they want to do the next one alone, on a running server. The rules allow practice under supervision.",
    "options": [
      {
        "t": "Do it yourself again, because it is faster.",
        "why": "It is safe, but your colleague learns little."
      },
      {
        "t": "Give them the written procedure, and come back in an hour.",
        "why": "Least effective. The document is right, but to watch once is not enough for work alone on a running server."
      },
      {
        "t": "Tell them to wait for the official training next month.",
        "why": "Safe as well, but the rules allow practice today, and you are there."
      },
      {
        "t": "Let them do it while you watch, and ask them to say each step first.",
        "why": "Best. They get real practice, and you can stop a mistake before it happens."
      }
    ],
    "best": 3,
    "worst": 1,
    "src": "https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j14"
    ]
  },
  {
    "id": "dct-j15",
    "type": "judge",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-shift",
    "title": "The same alert, three nights in a row",
    "scenario": "You are on call. At 2:10 AM an alert says that a cooling fan runs slowly. At 2:14 AM it is normal again. The same happened on the last two nights. The written steps say: check the current reading, record it, and call the engineer if the alert is still active.",
    "options": [
      {
        "t": "Follow the steps, and send the owner all three dates in the morning.",
        "why": "Best. The reading is normal, so nobody has to be woken up. The pattern still needs somebody who looks into it."
      },
      {
        "t": "Mark the alert as seen, and go back to sleep.",
        "why": "Easy at 2 AM. But on the fourth night nobody will know about the first three."
      },
      {
        "t": "Silence this alert for a week, so that people can sleep.",
        "why": "Least effective. A fan that really fails would then stay unseen."
      },
      {
        "t": "Call the engineer now, because three nights in a row are a pattern.",
        "why": "You could argue for this one, for example if the fan cools many servers or the slow phases get longer. With a normal reading the steps don't ask for it."
      }
    ],
    "best": 0,
    "worst": 2,
    "src": "https://sre.google/sre-book/being-on-call/",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-j15"
    ]
  }
]);
