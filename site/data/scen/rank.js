// Scenario items of type rank. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "sup-r01",
    "type": "rank",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Order four cases by priority",
    "scenario": "Four cases arrive together. Put them in the order you would start them, first to last.",
    "items": [
      {
        "t": "A payment system is down for all users of a retail customer. No workaround.",
        "why": "A business-critical system is down. Critical functions are not available."
      },
      {
        "t": "A production API returns errors for 10% of requests.",
        "why": "An important production function is degraded."
      },
      {
        "t": "A developer needs an answer today about a test environment setting.",
        "why": "A time-sensitive development question. No production impact."
      },
      {
        "t": "A customer asks if a feature could be added next year.",
        "why": "A feature request. General guidance."
      }
    ],
    "e": "Order by business impact, using the AWS severity definitions: critical functions unavailable, then important functions degraded, then non-critical or time-sensitive development questions, then general guidance.",
    "src": "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    "from": [
      "aws-support-prep:r01"
    ]
  },
  {
    "id": "sup-r02",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [],
    "title": "Order the steps of an outage call",
    "scenario": "You join a call for a production outage. Put these actions in order, first to last.",
    "items": [
      {
        "t": "Confirm the impact and scope with the customer: what is down, since when, for whom.",
        "why": "You need the scope before you act."
      },
      {
        "t": "Apply the fastest safe mitigation, such as a rollback or a failover.",
        "why": "Restore service before deep analysis."
      },
      {
        "t": "Confirm with the customer that service is restored and watch the metrics.",
        "why": "Recovery must be verified, not assumed."
      },
      {
        "t": "Investigate contributing factors and write the post-incident analysis.",
        "why": "Analysis follows recovery."
      }
    ],
    "e": "Scope, mitigate, verify, then analyze. Root cause work during the outage is justified only when it is needed to choose the mitigation.",
    "basis": "original",
    "from": [
      "aws-support-prep:r02"
    ]
  },
  {
    "id": "sup-r03",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [],
    "title": "Order the checks for an unreachable web server",
    "scenario": "A customer cannot open `https://app.example.com`, which runs on an EC2 instance. Put the checks in order, from the outside in.",
    "items": [
      {
        "t": "Does the name resolve to the expected IP address? (`dig`)",
        "why": "If DNS is wrong, nothing after it matters."
      },
      {
        "t": "Can a TCP connection reach port 443? (security group, network ACL, route table)",
        "why": "A timeout here points to the network path."
      },
      {
        "t": "Is a process listening on port 443 on the instance? (`ss -tlnp`)",
        "why": "A refused connection points to the host."
      },
      {
        "t": "What do the web server and application logs show for the request?",
        "why": "Only requests that arrive appear in the logs."
      }
    ],
    "e": "Work from the client toward the application: name, network path, listener, application. Each step rules out one layer.",
    "basis": "original",
    "from": [
      "aws-support-prep:r03"
    ]
  },
  {
    "id": "pm-r01",
    "type": "rank",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-hiring",
    "title": "Start a program you just inherited",
    "scenario": "You take over a program whose manager left last week. Put your first steps in order.",
    "items": [
      {
        "t": "Read the charter, plan, risk log and last status reports.",
        "why": "You learn what was promised and what is known before you talk to anyone, so your questions are specific."
      },
      {
        "t": "Meet the sponsor to confirm goals, priorities and what success means now.",
        "why": "Goals may have changed since the charter. The sponsor sets the priorities you will plan against."
      },
      {
        "t": "Meet each workstream lead to learn real status, risks and blockers.",
        "why": "The leads know where the plan and reality differ."
      },
      {
        "t": "Rebuild the schedule and risk log from what you learned.",
        "why": "Only now do you have the facts to make a plan people believe."
      },
      {
        "t": "Send your first status report with any changes in date or risk.",
        "why": "Reset expectations early and in writing, with your name on it."
      }
    ],
    "e": "Learn what exists, confirm what matters with the sponsor, find the truth with the leads, then plan and report. Re-planning before you know the facts produces a plan no one trusts.",
    "basis": "original",
    "from": [
      "pm-prep:pm-r01"
    ]
  },
  {
    "id": "pm-r02",
    "type": "rank",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-risk pm-changes",
    "title": "Handle a change request",
    "scenario": "A customer asks to add a second cage to a colocation build already under way. Put the steps in order.",
    "items": [
      {
        "t": "Log the request with what is asked and why.",
        "why": "A written request is the start of change control."
      },
      {
        "t": "Assess the impact on scope, schedule, cost, power and risk with the teams involved.",
        "why": "No one can decide without knowing what the change costs."
      },
      {
        "t": "Take the impact and a recommendation to the people who approve changes.",
        "why": "The change control board or sponsor decides, not the program manager alone."
      },
      {
        "t": "If approved, update the baseline plan, budget and contracts.",
        "why": "The baseline changes only after approval, so variance stays measurable."
      },
      {
        "t": "Tell all stakeholders what changed and the new dates.",
        "why": "Everyone works from the same plan."
      }
    ],
    "e": "Log, assess, decide, re-baseline, communicate. Skipping the assessment or the approval is how scope creep starts.",
    "basis": "original",
    "from": [
      "pm-prep:pm-r02"
    ]
  },
  {
    "id": "pm-r03",
    "type": "rank",
    "roles": [
      "pm"
    ],
    "topics": [],
    "title": "Run an incident on a program you own",
    "scenario": "A cooling fault in a hall you manage raised inlet temperatures above the recommended range for 40 minutes. Service is restored. Put the follow-up steps in order.",
    "items": [
      {
        "t": "Confirm the hall is stable and tell affected teams the facts known so far.",
        "why": "Stability and a first update come before analysis."
      },
      {
        "t": "Collect the timeline, sensor data and actions taken while memories are fresh.",
        "why": "Facts fade fast after an incident."
      },
      {
        "t": "Hold a blameless review that looks for all contributing causes.",
        "why": "Blame hides causes. Several factors usually combine."
      },
      {
        "t": "Agree actions with owners and dates, and track them in the program log.",
        "why": "A review without owned actions changes nothing."
      },
      {
        "t": "Report the closed actions and check that the fix worked.",
        "why": "Closing the loop proves the risk is lower."
      }
    ],
    "e": "Stabilize and inform, gather facts, analyze without blame, assign actions, then verify. The order protects service first and learning second.",
    "src": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
    "from": [
      "pm-prep:pm-r03"
    ]
  },
  {
    "id": "ana-r01",
    "type": "rank",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "case"
    ],
    "topic": "case",
    "who": "Capital One",
    "title": "Order the parts of a case answer",
    "scenario": "Put these parts of a case interview answer in the order you would do them.",
    "items": [
      {
        "t": "Restate the goal and ask clarifying questions",
        "why": "Capital One tells candidates not to be afraid to ask clarifying questions. Agree on the objective before any math."
      },
      {
        "t": "Lay out a structure: the drivers you will look at",
        "why": "A structure, such as profit = revenue - cost, keeps you organized and lets the interviewer follow."
      },
      {
        "t": "Work the numbers aloud, with units",
        "why": "Capital One says there will be a quantitative element and asks you to bring them along through your thought process."
      },
      {
        "t": "Give a recommendation with the reasons",
        "why": "Capital One says to lead with a recommendation on the best path, then support it with evidence."
      },
      {
        "t": "Name the risks and the next step",
        "why": "Shows judgment about what could make the recommendation wrong and how to test it."
      }
    ],
    "e": "Clarify, structure, compute, recommend, then qualify.",
    "src": "https://www.capitalonecareers.com/strategy-interviewing",
    "from": [
      "analyst-prep:r01"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-r02",
    "type": "rank",
    "roles": [
      "analyst"
    ],
    "topics": [
      "ba"
    ],
    "topic": "ba",
    "who": "Navy Federal",
    "title": "Order the steps of a system change",
    "scenario": "A core banking product change is going from idea to release. Put the steps in order.",
    "items": [
      {
        "t": "Meet stakeholders and write down the business need and the current process",
        "why": "Requirements start from the problem and the people who have it."
      },
      {
        "t": "Write user stories with acceptance criteria and get the Product Owner to order them",
        "why": "Acceptance criteria say how everyone will know a story works. The Product Owner owns the backlog order."
      },
      {
        "t": "Developers build, and the team tests against the Definition of Done",
        "why": "The Scrum Guide says an item is done only when it meets the Definition of Done."
      },
      {
        "t": "Business users run user acceptance testing against the acceptance criteria",
        "why": "UAT confirms the change works for the people who will use it."
      },
      {
        "t": "Release, then check the results against the original need",
        "why": "A post-release review closes the loop on whether the change solved the problem."
      }
    ],
    "e": "Need, stories, build and test, user acceptance, release and review.",
    "src": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-prep:r02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "sol-r01",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Order a discovery call",
    "scenario": "Put the parts of a 30-minute first discovery call in order, first to last.",
    "items": [
      {
        "t": "Agree on the agenda, the time, and the outcome you both want from the call.",
        "why": "Setting the agenda first makes the rest of the call feel planned and lets the prospect add what matters to them."
      },
      {
        "t": "Ask open questions about the current state and what is not working.",
        "why": "You need the situation before you can talk about its cost."
      },
      {
        "t": "Quantify the impact: time, money, or risk, in the prospect's own numbers.",
        "why": "Impact turns a pain into a reason to change, and it becomes the metric for success."
      },
      {
        "t": "Ask what a good outcome looks like and who else decides.",
        "why": "Desired outcome and decision makers come once the pain is clear."
      },
      {
        "t": "Summarize what you heard and agree on a specific next step with a date.",
        "why": "A summary checks your understanding; a dated next step keeps the deal moving."
      }
    ],
    "e": "Agenda, situation, impact, outcome and decision process, then a summary and a next step. Showing the product comes after, once you know what to show.",
    "src": "https://handbook.gitlab.com/handbook/sales/playbook/discovery/",
    "from": [
      "solutions-prep:r01"
    ]
  },
  {
    "id": "sol-r02",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Order four customer requests",
    "scenario": "You are a customer success engineer. Four things land at 9:00. Put them in the order you would start them, first to last.",
    "items": [
      {
        "t": "A customer's production pipelines all fail since 8:30, blocking every release.",
        "why": "Production down for a whole customer comes first."
      },
      {
        "t": "A renewal-stage customer asks for the agreed health review deck, due at noon today.",
        "why": "A dated commitment to an at-risk renewal comes next."
      },
      {
        "t": "A customer asks how to set up a new feature they plan to roll out next month.",
        "why": "Useful, but no deadline is near."
      },
      {
        "t": "An internal request to update your account notes in the CRM by Friday.",
        "why": "Important for the team, but it can wait until the customer work is done."
      }
    ],
    "e": "Order by customer impact and deadline: an outage, then a same-day commitment, then planned work, then internal tasks.",
    "basis": "original",
    "from": [
      "solutions-prep:r02"
    ]
  },
  {
    "id": "sol-r03",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Order a proof of value",
    "scenario": "Put the steps of a proof of value in order, first to last.",
    "items": [
      {
        "t": "Agree in writing on success criteria tied to the pains found in discovery.",
        "why": "Criteria first, so both sides know what success means before any work starts."
      },
      {
        "t": "Agree on the time box, the owners on each side, and the readout date with the decision maker.",
        "why": "A fixed scope and a decision meeting prevent an open-ended trial."
      },
      {
        "t": "Hold a kickoff and set up the environment with the customer's own data.",
        "why": "Real data makes the result believable."
      },
      {
        "t": "Run the tests against each criterion and check progress with the customer weekly.",
        "why": "Regular check-ins catch blockers early."
      },
      {
        "t": "Present the readout: each criterion, the result, and the proposed next step.",
        "why": "The readout turns the evaluation into a decision."
      }
    ],
    "e": "Criteria, then scope and owners, then setup, then execution, then a readout. Work that starts before criteria are agreed has nothing to be measured against.",
    "basis": "original",
    "from": [
      "solutions-prep:r03"
    ]
  },
  {
    "id": "sol-r04",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Order a late shipment response",
    "scenario": "You support a strategic manufacturing customer. A confirmed order for 200 breakers will ship 10 days late, and the customer's line needs them in 7. Put your steps in order.",
    "items": [
      {
        "t": "Confirm the facts in the order system: the confirmed date, the new date, and the cause.",
        "why": "You need correct facts before you call the customer."
      },
      {
        "t": "Tell the customer now, with the new date and what you are doing about it.",
        "why": "Early, honest notice gives them time to plan."
      },
      {
        "t": "Look for options: partial shipment, another warehouse, or a substitute part, and check each with the customer.",
        "why": "Options turn bad news into a plan."
      },
      {
        "t": "Track the chosen option to delivery and confirm receipt with the customer.",
        "why": "Ownership ends when the customer has the parts."
      },
      {
        "t": "Record the cause and share it so the same delay does not repeat.",
        "why": "Fixing the cause comes after the customer is served."
      }
    ],
    "e": "Facts, early notice, options, follow-through, prevention. Calling before checking the facts risks giving a wrong date twice.",
    "basis": "original",
    "from": [
      "solutions-prep:r04"
    ]
  },
  {
    "id": "dai-rk-s01",
    "type": "rank",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "Answer a live SQL question out loud",
    "area": "SQL screen",
    "scenario": "An interviewer shares two tables and asks for the top 3 products by revenue per region last month. Put your steps in the order you would do them out loud.",
    "items": [
      {
        "t": "Restate the question and confirm the output grain: one row per region and product, with which columns.",
        "why": "Grain decides every later choice, and a wrong grain is the most expensive mistake to fix late."
      },
      {
        "t": "Ask about edge cases: ties at rank 3, NULL regions, refunds, duplicate rows, what last month means.",
        "why": "The answers pick the ranking function and the filters. Asking now shows judgment and avoids rewriting."
      },
      {
        "t": "State the plan in steps: filter the month, aggregate revenue, rank within region, keep rank 3 or better.",
        "why": "A spoken plan lets the interviewer correct you before you type, and it maps to one CTE per step."
      },
      {
        "t": "Write the query as small named CTEs, filtering on the rank in the outer query.",
        "why": "Window functions run after WHERE, so the rank filter must sit in an outer query. CTEs keep each step checkable."
      },
      {
        "t": "Test against the sample rows by hand, including one tie and one NULL.",
        "why": "Walking two or three rows through each CTE catches join fan-out and off-by-one ranks before the interviewer does."
      },
      {
        "t": "Discuss performance and alternatives: indexes or partitions on the date filter, RANK versus DENSE_RANK.",
        "why": "This comes last because it only matters once the answer is correct."
      }
    ],
    "e": "Clarify grain and edge cases first, plan out loud, write in steps, test on the sample, then talk about performance.",
    "src": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "data-ai-prep:rk-s01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-rk-s02",
    "type": "rank",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "llm"
    ],
    "title": "Evaluate and ship a prompt change",
    "area": "LLM operations",
    "scenario": "Your team wants to change the system prompt of a RAG help bot to make answers shorter. Put the steps in the order you would do them.",
    "items": [
      {
        "t": "Build or refresh an evaluation set of real, representative questions with expected answers and source documents, including edge cases.",
        "why": "Without a fixed test set, before and after scores cannot be compared. Pre-production evaluation relies on evaluation datasets."
      },
      {
        "t": "Run the current prompt on the set and record baseline scores: groundedness, relevance, response completeness, and safety.",
        "why": "The baseline is the bar the change must meet, measured on the same data."
      },
      {
        "t": "Make one change in a versioned prompt.",
        "why": "One change at a time lets you attribute any score change to it."
      },
      {
        "t": "Rerun the same set and compare per item, not only averages. Look for drops in completeness from shorter answers.",
        "why": "A shorter prompt can raise relevance and quietly drop needed details; per-item review finds the regressions."
      },
      {
        "t": "Ship behind a gradual rollout with an automated quality gate in the release pipeline.",
        "why": "A gate stops a regression from reaching all users, and a gradual rollout limits the impact if offline results do not hold."
      },
      {
        "t": "Monitor production with continuous evaluation on sampled traffic and alerts on score drops.",
        "why": "Real traffic differs from the test set. Sampled online evaluation and alerts catch drift after release."
      }
    ],
    "e": "Fix the test set, measure the baseline, change one thing, compare on the same set, gate the release, then monitor in production.",
    "src": "https://learn.microsoft.com/en-us/azure/foundry/concepts/observability",
    "from": [
      "data-ai-prep:rk-s02"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "dcc-r01",
    "type": "rank",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "Order the steps of a sourcing event",
    "scenario": "You must buy 30 CRAH units for a new building. Put the steps in order, first to last.",
    "items": [
      {
        "t": "Define the requirement with engineering: specification, quantity, need date, and site.",
        "why": "Every later step depends on a clear requirement."
      },
      {
        "t": "Research the market and send an RFI to find capable suppliers.",
        "why": "The RFI tells you who can meet the specification and the date."
      },
      {
        "t": "Agree the evaluation criteria and weights.",
        "why": "Weights set before bids arrive keep the evaluation fair."
      },
      {
        "t": "Issue the RFP or RFQ to the qualified suppliers.",
        "why": "Only suppliers who passed the RFI get the full request."
      },
      {
        "t": "Evaluate bids on total cost of ownership and the agreed criteria.",
        "why": "Score each bid with the same assumptions."
      },
      {
        "t": "Negotiate, award, and sign the contract.",
        "why": "The contract fixes price, dates, warranty, and remedies."
      },
      {
        "t": "Track delivery and score the supplier.",
        "why": "The scorecard feeds the next sourcing event."
      }
    ],
    "e": "Requirement, market, criteria, request, evaluation, contract, performance. The criteria come before the bids.",
    "src": "https://www.cips.org/intelligence-hub/category-management/cycle",
    "from": [
      "datacenter-ops-prep:r01"
    ]
  },
  {
    "id": "dcc-r02",
    "type": "rank",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-mrp",
    "title": "Order your response to a late delivery",
    "scenario": "A supplier says 12 UPS modules will arrive 3 weeks late. Put your actions in order, first to last.",
    "items": [
      {
        "t": "Confirm the facts in writing: which items, the new date, and the cause.",
        "why": "You need facts before you can judge the effect."
      },
      {
        "t": "Find the effect on the schedule and on customer dates.",
        "why": "A delay that does not touch the critical path needs a note, not an escalation."
      },
      {
        "t": "Work out recovery options with the supplier and project team, each with a cost and a date.",
        "why": "Options turn a problem into a decision."
      },
      {
        "t": "Decide with the owner of the schedule and tell stakeholders the change, the effect, and the plan.",
        "why": "One clear message after the decision avoids several confusing ones."
      },
      {
        "t": "Record it on the supplier scorecard and check the contract for remedies.",
        "why": "This comes last because recovery matters more than compensation."
      }
    ],
    "e": "Facts, effect, options, decision and message, record. Escalate with options, not with only a problem.",
    "src": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
    "from": [
      "datacenter-ops-prep:r02"
    ]
  },
  {
    "id": "dct-r01",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hw",
    "title": "Replace a failed DIMM",
    "scenario": "A ticket asks you to replace a failed DIMM in a server that the owner has drained. Put the steps in order, first to last.",
    "items": [
      {
        "t": "Confirm the target: hostname, rack and U position, serial number, and the failed slot from the log, matched to the ticket.",
        "why": "The wrong server or slot is the costliest mistake. Check before you touch."
      },
      {
        "t": "Confirm the server is drained and shut down, then disconnect all power cords and wait about 20 seconds.",
        "why": "DIMMs are not hot-swap. All cords must be out, because a server may have more than one."
      },
      {
        "t": "Put on a grounded ESD wrist strap and remove the top cover and air baffle.",
        "why": "Ground yourself before you touch internal parts."
      },
      {
        "t": "Open the slot clips, remove the old DIMM, and install the new one with even pressure on both ends until both clips lock.",
        "why": "Match the key notch. A gap at a clip means the module is not seated."
      },
      {
        "t": "Refit the baffle and cover, reconnect power, power on and check POST and the event log for memory errors.",
        "why": "Verify the fix before closing."
      },
      {
        "t": "Update the ticket with old and new serial numbers, what you verified, and tag the failed part for return.",
        "why": "The record closes the loop and supports the return."
      }
    ],
    "e": "Confirm, make safe, ground, replace, verify, document. The Lenovo SR650 V3 memory procedure sets the power-off and 20 second wait, the ESD handling and the clip check.",
    "src": "https://pubs.lenovo.com/sr650-v3/remove_a_memory_module",
    "from": [
      "technician-prep:r01"
    ]
  },
  {
    "id": "dct-r02",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-stor",
    "title": "Hot-swap a failed drive in a RAID array",
    "scenario": "A drive in a RAID 5 array has failed. The server keeps running. Put the steps in order, first to last.",
    "items": [
      {
        "t": "Check the array state in the controller: exactly one failed drive, and no rebuild already running.",
        "why": "If a second drive is failing or a rebuild is running, the plan changes. Escalate instead."
      },
      {
        "t": "Turn on the locate LED for that slot and match the serial number on the drive to the ticket.",
        "why": "Two checks, not one, before you pull from an array with no redundancy left."
      },
      {
        "t": "Release the latch and pull the failed drive out partly, wait for it to spin down, then remove it.",
        "why": "Let a spinning disk stop before you move it."
      },
      {
        "t": "Insert the new drive fully until the latch closes, within the vendor time limit for an empty bay.",
        "why": "Lenovo warns not to leave a bay empty for more than two minutes."
      },
      {
        "t": "Confirm the rebuild started and watch its progress; do not reboot until it completes.",
        "why": "The array is still exposed until the rebuild ends."
      },
      {
        "t": "Record both serial numbers and the rebuild status in the ticket, and keep the failed drive in custody for return or destruction.",
        "why": "A failed drive still holds data. It follows the media handling process."
      }
    ],
    "e": "Check the array, confirm the target twice, swap, watch the rebuild, document and secure the old drive.",
    "src": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_drive",
    "from": [
      "technician-prep:r02"
    ]
  },
  {
    "id": "dct-r03",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-hw dct-rack",
    "title": "Replace both power supplies one at a time",
    "scenario": "Both power supplies in a running server must be replaced. Put the steps in order, first to last.",
    "items": [
      {
        "t": "Confirm both supplies are on separate feeds and that PSU 2 is healthy and carrying load.",
        "why": "Only swap one when the other can hold the server."
      },
      {
        "t": "Disconnect the power cord from PSU 1 and remove PSU 1.",
        "why": "Work on one unit at a time."
      },
      {
        "t": "Install the new PSU 1 and reconnect its cord.",
        "why": "Use a matching wattage and type."
      },
      {
        "t": "Wait until the new PSU 1 output LED is lit.",
        "why": "Lenovo says not to disconnect the second until the first replaced unit's output LED is lit."
      },
      {
        "t": "Disconnect, remove and replace PSU 2 the same way, and check its LEDs.",
        "why": "The second swap is safe only after the first one carries load."
      },
      {
        "t": "Check the event log for power alarms and record serials in the ticket.",
        "why": "Verify and document."
      }
    ],
    "e": "One at a time, and prove the first replacement works before touching the second.",
    "src": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply",
    "from": [
      "technician-prep:r03"
    ]
  },
  {
    "id": "dct-r04",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-fiber",
    "title": "Clean and connect a fiber patch",
    "scenario": "You are about to plug a duplex fiber patch cord into a server optic. Put the steps in order.",
    "items": [
      {
        "t": "Remove the dust caps, check with a power meter that no light comes out of the cord, and inspect both end faces with a fiberscope.",
        "why": "A scope can send the light of a live fiber into your eye, so the Fiber Optic Association says: power meter first. Inspecting before cleaning shows what you are dealing with."
      },
      {
        "t": "Dry clean the end faces with a fresh lint-free wipe or a click cleaner.",
        "why": "Cisco says dry clean first, and never reuse a wipe area."
      },
      {
        "t": "Inspect again to confirm the end faces are clean.",
        "why": "Cleaning can move dirt instead of removing it."
      },
      {
        "t": "Connect the cord, check the link and the Rx power reading.",
        "why": "Verify the result against the thresholds."
      },
      {
        "t": "Put caps on any connector you left unplugged and label both ends.",
        "why": "Caps keep dust out; labels help the next person."
      }
    ],
    "e": "Check for light, inspect, clean, inspect again, connect, verify. Never look into the connector.",
    "src": "https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html",
    "from": [
      "technician-prep:r04"
    ]
  },
  {
    "id": "dct-r05",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-rack",
    "title": "Put a new server into service",
    "scenario": "A new 2U server has arrived. The ticket names its place in the rack, its power feeds and its network connections. Put the steps in order, first to last.",
    "items": [
      {
        "t": "Check the ticket against the rack: are the place and the network connections free, do both power feeds have room, and can the rack carry the weight?",
        "why": "If something doesn't fit, you find out before anything is lifted."
      },
      {
        "t": "Unpack the server, look for damage, and compare its serial number and its parts with the order.",
        "why": "A wrong or damaged server goes back now, not after it hangs in the rack."
      },
      {
        "t": "Attach both rails at the same height, lift the server in with enough people or a lift, and fasten it.",
        "why": "HPE asks for at least two people for any server. Lenovo asks for three with its 2U server SR650 V3."
      },
      {
        "t": "Connect one power cord to feed A and one to feed B, then the cables for the network and for the management controller, and label both ends of each one.",
        "why": "With one supply on each feed, the server keeps running when a feed fails."
      },
      {
        "t": "Switch the server on, and check the lights, both power supplies, each network link and the event log.",
        "why": "The hardware is ready only when all of them are good. Lenovo's checklist checks the lights at this point."
      },
      {
        "t": "Set the address of the management controller, write the serial number, the place and the connections into the record, and hand the server over.",
        "why": "From now on, others can reach the server without walking to it, and the next technician finds it."
      }
    ],
    "e": "Check, unpack, rack, cable, switch on, hand over. A mistake costs least before the server hangs in the rack. The firmware and the operating system come after this, often over the network.",
    "src": "https://pubs.lenovo.com/sr650-v3/server_setup_checklist",
    "from": [
      "datacenter-supply-check:r05"
    ]
  },
  {
    "id": "sup-r04",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "scripts"
    ],
    "title": "A log task with an interviewer watching",
    "scenario": "\"Here is a log file. Find out which customers had the most errors.\" You have 15 minutes. Put the steps in order.",
    "items": [
      {
        "t": "Ask what counts as an error, and how big the file is",
        "why": "Two short questions prevent the wrong answer."
      },
      {
        "t": "Look at the first three lines",
        "why": "Now you know which field holds what."
      },
      {
        "t": "Say your plan in one sentence",
        "why": "The interviewer can stop you before you lose five minutes."
      },
      {
        "t": "Build the command step by step, and look at each output",
        "why": "A mistake shows up where it's made."
      },
      {
        "t": "Compare the total with the number of lines",
        "why": "Lines that don't fit would otherwise be lost without a word."
      },
      {
        "t": "Say what you would change for a file 100 times larger, or for a daily run",
        "why": "It shows that you think further than the task."
      }
    ],
    "e": "Many people start to type at once. The first two steps take a minute, and they decide if the rest is right.",
    "basis": "original",
    "from": [
      "support-reports:sup-r04"
    ]
  },
  {
    "id": "sup-r05",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "osbasics"
    ],
    "title": "\"The server is slow\"",
    "scenario": "A customer writes that a Linux server is slow. You are signed in to it. Put the steps in order.",
    "items": [
      {
        "t": "Ask what exactly is slow, since when, and for whom",
        "why": "\"Slow\" can mean one page, one user or everything."
      },
      {
        "t": "Look at the load and at the CPU, memory and disk numbers for a minute (`uptime`, `vmstat 1`)",
        "why": "It shows in one minute which of the three is short, or that none is."
      },
      {
        "t": "Find the process that uses the short resource",
        "why": "Now you have a name and not only a number."
      },
      {
        "t": "Compare with the time before: when did it start, and what changed then?",
        "why": "A release, a new job or more traffic explains most cases."
      },
      {
        "t": "Make one change that you can undo, and measure again",
        "why": "Two changes at once don't tell you which one helped."
      },
      {
        "t": "Write down the cause, the proof and what prevents it",
        "why": "The case is closed when it doesn't come back."
      }
    ],
    "e": "From the customer's words to a number, from the number to a process, from the process to a cause. If no resource is short, look for what the slow process is waiting for.",
    "basis": "original",
    "from": [
      "support-reports:sup-r05"
    ]
  },
  {
    "id": "sup-r06",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "websec"
    ],
    "title": "An access key is on the internet",
    "scenario": "A customer's AWS access key with administrator rights was in a public repository since yesterday. An app in production uses it. Put the steps in order.",
    "items": [
      {
        "t": "Deactivate the key, even if the app stops for a while",
        "why": "This stops the damage, and it can be undone. Deleting can't."
      },
      {
        "t": "End the sessions that were opened with the key",
        "why": "Temporary keys that were already given out go on working until they expire."
      },
      {
        "t": "Search CloudTrail for everything that the key did since yesterday, in all Regions, and remove what isn't yours",
        "why": "Look for new users, new keys and new servers. Downloads from S3 are only in there if data events were turned on before."
      },
      {
        "t": "Give the app a role or a new key, and test it",
        "why": "First clean, then new. With two people, one can do this while the other one searches."
      },
      {
        "t": "Delete the old key",
        "why": "Only when everything works without it, because this can't be undone."
      },
      {
        "t": "Scan the code and its history for other secrets",
        "why": "Then nothing is left that could be published next time."
      }
    ],
    "e": "AWS accepts a short delay of the first step only if the key may do very little, customers would notice the outage, the new key is ready within hours, and CloudTrail shows nothing strange.",
    "src": "https://repost.aws/articles/ARTdf-AQfbTy--wzQmf2JOOg/managing-exposed-aws-access-keys-part-3-recovery-responding-to-an-exposed-aws-access-key",
    "from": [
      "support-reports:sup-r06"
    ]
  },
  {
    "id": "sup-r07",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "customers"
    ],
    "title": "Five minutes for your design",
    "scenario": "You may present an app that you designed, and you have five minutes. Put the parts in order.",
    "items": [
      {
        "t": "Who uses it, and what must it be good at?",
        "why": "Without this, nobody can judge your choices."
      },
      {
        "t": "The path of one request, from the name to the database",
        "why": "One path explains the drawing better than a list of boxes."
      },
      {
        "t": "Two decisions, each with the reason and with what you gave up",
        "why": "This is what they want to hear: how you decide."
      },
      {
        "t": "The weakest point, named by yourself",
        "why": "They will find it anyway. It's better if you say it first."
      },
      {
        "t": "What you would do next with one more week",
        "why": "It ends with a plan and leads to the questions."
      }
    ],
    "e": "About one minute for each part. Practice with a timer, and stop in the middle of a sentence when the time is over: next time you will be shorter.",
    "basis": "original",
    "from": [
      "support-reports:sup-r07"
    ]
  },
  {
    "id": "sup-db-r1",
    "type": "rank",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "The app hangs, and the database is quiet",
    "scenario": "Users of a web app wait forever when they save. The CPU of the database is at 3%. Put your steps in order.",
    "items": [
      {
        "t": "Ask who is affected and since when, and what was started at that time.",
        "why": "It takes a minute, and \"a script at 11:00\" can end the search."
      },
      {
        "t": "List all sessions with an open transaction, their state, and what they wait for.",
        "why": "Low CPU with stuck users means waiting. This shows whether it is a lock."
      },
      {
        "t": "Follow the line of waiting sessions to the one that waits for nobody.",
        "why": "Ending a session at the end of the line changes nothing. Ending a waiting schema change can free the rest, but the cause stays."
      },
      {
        "t": "Contact the owner of that session, or the person who leads the incident.",
        "why": "Ending it undoes its work. That is not your decision alone."
      },
      {
        "t": "Let the owner finish it, or end this one session, and check that saving works again.",
        "why": "The smallest step that brings people back."
      },
      {
        "t": "Set a limit for idle transactions, and write down what happened.",
        "why": "Otherwise it comes back next week."
      }
    ],
    "e": "Scope, look, narrow, ask, fix, prevent. The first two can also happen at the same time. A restart would also clear the lock, but it throws out everyone and deletes the evidence.",
    "src": "https://www.postgresql.org/docs/current/functions-info.html",
    "from": [
      "support-db:sup-db-r1"
    ]
  },
  {
    "id": "sup-db-r2",
    "type": "rank",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "The last hour of a database move",
    "scenario": "A shop moves to a new PostgreSQL server with replication. The copy is complete, and changes arrive within seconds. Put the steps of the switch in order.",
    "items": [
      {
        "t": "Stop writes: put the shop into read-only mode.",
        "why": "From now on, nothing new can appear on the old side."
      },
      {
        "t": "Wait until the last change has arrived, and compare counts and sums.",
        "why": "This works only while nobody writes."
      },
      {
        "t": "Set the counters for new IDs above the highest number.",
        "why": "Logical replication does not keep them up to date. Without this step, the first order can fail."
      },
      {
        "t": "Run one test order on the new database as the app's own user.",
        "why": "It checks rights, counters and the connection in one go."
      },
      {
        "t": "Point the app to the new database, and open the shop.",
        "why": "Everything before this can still be undone without loss."
      },
      {
        "t": "Keep the old database, unchanged, until you are sure.",
        "why": "It is the way back, and the proof if someone misses a row."
      }
    ],
    "e": "The order protects the data: no new writes, then compare, then repair what replication leaves out, then test, then open. Decide before the switch how long going back is an option, because new orders do not exist on the old side.",
    "src": "https://www.postgresql.org/docs/current/logical-replication-restrictions.html",
    "from": [
      "support-db:sup-db-r2"
    ]
  },
  {
    "id": "sup-db-r3",
    "type": "rank",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "A table was dropped by mistake",
    "scenario": "A customer calls: a script dropped the `payments` table ten minutes ago. Other tables still get new orders. The database runs on Amazon RDS with automated backups. Put your steps in order.",
    "items": [
      {
        "t": "Make sure that the script cannot run again, and stop the jobs that write payments.",
        "why": "First prevent more damage."
      },
      {
        "t": "Find the exact time of the drop, with its time zone, from the script's log.",
        "why": "The restore needs the last moment before it."
      },
      {
        "t": "Restore to that moment as a new database, next to the live one.",
        "why": "RDS always creates a new instance, and the live one keeps the new orders."
      },
      {
        "t": "Check the restored table: the count, and the newest payment.",
        "why": "A quick look now saves a second restore later."
      },
      {
        "t": "Copy the table into the live database, all or nothing, and compare.",
        "why": "A copy that breaks in the middle must not leave half a table."
      },
      {
        "t": "Confirm to the customer what is back, which payments are missing, and how to get them.",
        "why": "Payments made after the drop are in no backup."
      }
    ],
    "e": "Do not switch the app to the restored copy: the orders of the last ten minutes are not in it.",
    "src": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html",
    "from": [
      "support-db:sup-db-r3"
    ]
  },
  {
    "id": "dct-r06",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "oa#sjt",
    "title": "Four tasks on a warehouse morning",
    "scenario": "An online test can put you anywhere in the company. You work in a warehouse, and it is Tuesday morning. Put the tasks in order, first to last.",
    "items": [
      {
        "t": "Liquid is dripping onto a busy walkway beside a conveyor belt.",
        "why": "Somebody can get hurt now. Block the walkway and call for help: this takes a minute."
      },
      {
        "t": "One of the two label printers has failed. The other one still handles all orders, and the trucks leave in three hours.",
        "why": "Nothing has stopped yet, but one more fault stops all shipping."
      },
      {
        "t": "Prepare the shelves for goods that arrive tomorrow afternoon.",
        "why": "It is due tomorrow."
      },
      {
        "t": "Count the spare shelf labels for the monthly list, due on Friday.",
        "why": "It can wait until Friday, and nobody depends on it before."
      }
    ],
    "e": "People first, then what customers would notice, then the dates. A system that has lost its reserve comes before work with a date, although nothing is down. With two people, the first two tasks can start together.",
    "src": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.22",
    "from": [
      "research/88-technician-online-test-2026-12-28.md#dct-r06"
    ]
  },
  {
    "id": "dct-r07",
    "type": "rank",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "dct-diag it-tickets",
    "title": "Five tickets at the start of a shift",
    "scenario": "Your shift begins. These five tickets are open, and you are alone for the first hour. Put them in order, first to last.",
    "items": [
      {
        "t": "Water drips from the ceiling next to a power strip in row 7.",
        "why": "Danger to people and to many racks. Keep people away and call facilities at once."
      },
      {
        "t": "Rack 12 is dark. Two customers can't reach their servers.",
        "why": "Customers are down now."
      },
      {
        "t": "A RAID 5 array runs with one failed drive.",
        "why": "Nothing is down, but one more failure loses the data. The reserve comes back first."
      },
      {
        "t": "A cable change is approved for the time between 10 AM and noon.",
        "why": "It has a fixed time, and it can't start yet."
      },
      {
        "t": "Old labels in row 3 have to be replaced by the end of the month.",
        "why": "It can wait, and nobody is affected."
      }
    ],
    "e": "People first, then what is down now, then what has lost its reserve, then work with a fixed time, then the rest. This order is our judgment. Your site may have its own priorities, so ask for them.",
    "src": "https://www.pagerduty.com/resources/incident-management-response/learn/incident-priority-matrix/",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md#dct-r07"
    ]
  }
]);
