// Scenario items of type case: a business problem in steps, and a good answer as you would say it. Original practice items; basis original
// marks an item written without a source. A case with a table of its own has it in exhibit, one line a row with | between the columns.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "ana-c01",
    "type": "case",
    "roles": [
      "analyst"
    ],
    "topics": [
      "case"
    ],
    "topic": "case",
    "who": "Capital One",
    "title": "Should the bank launch a cash-back card?",
    "scenario": "A bank is deciding whether to launch a no-annual-fee card with 1.5% cash back on all purchases. Its research says an average account will spend $12,000 a year. The bank earns 2.0% interchange on purchases. Acquiring each account costs $150 in marketing. Ignore interest income, credit losses, and the time value of money for now.",
    "steps": [
      {
        "q": "Interchange income per account per year",
        "pre": "$",
        "a": 240,
        "how": "2.0% x $12,000 = $240."
      },
      {
        "q": "Cash-back cost per account per year",
        "pre": "$",
        "a": 180,
        "how": "1.5% x $12,000 = $180."
      },
      {
        "q": "Net from spend per account per year",
        "pre": "$",
        "a": 60,
        "how": "$240 - $180 = $60."
      },
      {
        "q": "Years to recover the $150 acquisition cost",
        "unit": "years",
        "a": 2.5,
        "tol": 0.01,
        "how": "$150 / $60 = 2.5 years, if the account stays open and keeps spending."
      },
      {
        "q": "If 20% of new accounts stop using the card in year 1, does the spend economics still look attractive on its own?",
        "options": [
          "Yes, nothing changes",
          "Weaker: the payback stretches and spend alone may not justify the card, so interest income and losses decide it",
          "It cannot be judged"
        ],
        "a": 1,
        "how": "Inactive accounts earn nothing, so the $150 is spread over fewer earning accounts. The margin from spend is thin, so the decision turns on revolving balances, losses, and retention."
      }
    ],
    "model": "Recommendation: launch only if the card also earns interest income from revolving balances, because purchase economics alone are thin.\n\nNumbers: each account earns $240 interchange and pays $180 cash back, so it nets $60 a year from spend. At $150 to acquire, payback takes 2.5 years with no attrition and longer with it.\n\nRisks: attrition, rewards that cost more if spend shifts to higher-reward categories, and credit losses on balances.\n\nNext step: add revolving balance, APR, and loss assumptions by segment, and test the plan on a small pilot before a full launch.",
    "rubric": [
      "Did you state the recommendation in the first sentence?",
      "Did you say every number with its unit as you went?",
      "Did you name the assumption that matters most and how to test it?"
    ],
    "src": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": [
      "analyst-prep:c01"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-c02",
    "type": "case",
    "roles": [
      "analyst"
    ],
    "topics": [
      "payments"
    ],
    "topic": "payments",
    "who": "Capital One",
    "title": "A network fee cut for a large merchant",
    "scenario": "A large merchant runs $50 million a month through your card network at a network fee of 0.13%. It asks for 0.10% and says it will steer more customers to your network. Find how much volume the merchant would need to bring for the network to earn the same fee revenue.",
    "steps": [
      {
        "q": "Current monthly network fee revenue",
        "pre": "$",
        "a": 65000,
        "how": "0.13% x $50,000,000 = $65,000."
      },
      {
        "q": "Revenue at 0.10% on today's volume",
        "pre": "$",
        "a": 50000,
        "how": "0.10% x $50,000,000 = $50,000, a $15,000 drop."
      },
      {
        "q": "Monthly volume needed at 0.10% to earn $65,000",
        "pre": "$",
        "a": 65000000,
        "how": "$65,000 / 0.0010 = $65,000,000."
      },
      {
        "q": "Volume growth needed",
        "unit": "%",
        "a": 30,
        "tol": 0.1,
        "how": "($65M - $50M) / $50M = 30%."
      }
    ],
    "model": "Recommendation: offer the lower fee only with a volume commitment of at least 30%, or step the rate down as volume rises.\n\nNumbers: today the merchant pays $65,000 a month. At 0.10% the same volume pays $50,000. To earn $65,000 at 0.10%, volume must reach $65 million, 30% more than today.\n\nRisks: other merchants asking for the same rate, and volume that only moves from other cards on our own network.\n\nNext step: ask what share of the merchant's card volume runs on our network now, to see whether 30% growth is possible.",
    "rubric": [
      "Did you turn the 0.03-point cut into dollars?",
      "Did you ask whether new volume is truly new or moved from our own cards?"
    ],
    "src": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "analyst-prep:c02"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "ana-c03",
    "type": "case",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "topic": "credit",
    "who": "Freddie Mac",
    "title": "Is mortgage insurance on a pool worth it?",
    "scenario": "A pool has 1,000 loans with an average balance of $300,000. The expected default rate over the pool's life is 1.5%. Without insurance, loss severity on a default is 25%. Insurance would cut severity to 15% and costs $400,000 in total premiums.",
    "steps": [
      {
        "q": "Pool balance",
        "pre": "$",
        "a": 300000000,
        "how": "1,000 x $300,000 = $300,000,000."
      },
      {
        "q": "Expected loss without insurance",
        "pre": "$",
        "a": 1125000,
        "how": "$300M x 1.5% x 25% = $1,125,000."
      },
      {
        "q": "Expected loss with insurance",
        "pre": "$",
        "a": 675000,
        "how": "$300M x 1.5% x 15% = $675,000."
      },
      {
        "q": "Net benefit of buying the insurance",
        "pre": "$",
        "a": 50000,
        "how": "Loss saved $450,000 minus $400,000 premiums = $50,000."
      },
      {
        "q": "If the default rate is 1.0% instead, is the insurance still worth it?",
        "options": [
          "Yes, it saves more",
          "No: the saving falls to $300,000, below the $400,000 premium",
          "The default rate does not matter"
        ],
        "a": 1,
        "how": "$300M x 1.0% x (25% - 15%) = $300,000 saved, which is less than $400,000."
      }
    ],
    "model": "Recommendation: the insurance is barely worth it at a 1.5% default rate and not worth it below about 1.33%, so the decision depends on how confident we are in the default estimate.\n\nNumbers: expected loss falls from $1,125,000 to $675,000, a $450,000 saving against $400,000 of premiums, so the net benefit is $50,000.\n\nBreak-even: the saving equals the premium when $300M x PD x 10% = $400,000, so PD = 1.33%.\n\nNext step: stress the default rate, for example in a downturn scenario, where insurance pays off most.",
    "rubric": [
      "Did you find the break-even default rate?",
      "Did you mention that insurance pays most in a stress scenario?"
    ],
    "src": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf",
    "from": [
      "analyst-prep:c03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-c04",
    "type": "case",
    "roles": [
      "analyst"
    ],
    "topics": [
      "salesops"
    ],
    "topic": "salesops",
    "who": "Cisco",
    "title": "How much pipeline does each rep need?",
    "scenario": "A region must book $12,000,000 next year with 8 reps. Two are new and expected to produce half of a fully ramped rep. Win rate on qualified pipeline is 25%, and the average deal is $100,000.",
    "steps": [
      {
        "q": "Number of fully ramped rep equivalents",
        "unit": "reps",
        "a": 7,
        "tol": 0,
        "how": "6 ramped reps + 2 x 0.5 = 7 equivalents."
      },
      {
        "q": "Quota for a fully ramped rep",
        "pre": "$",
        "a": 1714286,
        "tol": 1000,
        "how": "$12,000,000 / 7 = $1,714,286. Each new rep gets half: about $857,143."
      },
      {
        "q": "Qualified pipeline a ramped rep needs during the year",
        "pre": "$",
        "a": 6857143,
        "tol": 5000,
        "how": "Quota / win rate = $1,714,286 / 0.25 = $6,857,143, which is 4x coverage."
      },
      {
        "q": "Number of $100,000 deals in that pipeline (round up)",
        "unit": "deals",
        "a": 69,
        "tol": 0,
        "how": "$6,857,143 / $100,000 = 68.6, so 69 deals."
      }
    ],
    "model": "Answer: each ramped rep needs a quota of about $1.71 million and about $6.9 million of qualified pipeline, roughly 69 deals of $100,000, over the year.\n\nMethod: count capacity in ramped equivalents (6 + 2 x 0.5 = 7), divide the target, then divide quota by the 25% win rate to get pipeline.\n\nCheck: if the region's pipeline today is far below 4x the remaining target, the plan needs more leads or a lower target.\n\nRisks: the 25% win rate and the ramp assumption. Recheck them against last year's actuals.",
    "rubric": [
      "Did you adjust for the new reps before dividing?",
      "Did you explain where the 4x coverage comes from?"
    ],
    "basis": "original",
    "from": [
      "analyst-prep:c04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "dcc-k01",
    "type": "case",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "level": "Medium",
    "asks": "dcc-should dcc-negotiate",
    "title": "What should this rack shelf cost?",
    "scenario": "A supplier asks **$33.00** for a steel shelf that goes into a server rack. You buy 5,000 a year. Before you talk about the price, work out from the bottom up what the shelf should cost. All numbers are made up.",
    "exhibit": "What you know | Number\nWeight of the finished shelf | 3.2 kg\nSteel, for each kg | $1.10\nPart of each sheet that is cut away | 20%\nCutting, bending and welding | 12 minutes\nWorker and machine, for each hour | $60\nOverhead of the factory, on work and machine | 25%\nPowder coating, done by another shop | $2.60\nPacking and freight | $2.00\nFair profit, on all costs | 10%",
    "steps": [
      {
        "q": "What does the steel for one shelf cost?",
        "pre": "$",
        "a": 4.4,
        "tol": 0.01,
        "how": "The shelf is 80% of its sheet, so the sheet weighs 3.2 ÷ 0.8 = 4.0 kg. 4.0 × $1.10 = $4.40. If you forget the steel that is cut away, you get only $3.52."
      },
      {
        "q": "What do the work and the machine cost for one shelf?",
        "pre": "$",
        "a": 12,
        "tol": 0.01,
        "how": "12 minutes are a fifth of an hour. $60 ÷ 5 = $12.00."
      },
      {
        "q": "What are all costs of one shelf, before profit?",
        "pre": "$",
        "a": 24,
        "tol": 0.01,
        "how": "Steel $4.40, work and machine $12.00, overhead 25% of $12.00 = $3.00, coating $2.60, packing and freight $2.00. Together $24.00."
      },
      {
        "q": "What should one shelf cost, with a fair profit?",
        "pre": "$",
        "a": 26.4,
        "tol": 0.01,
        "how": "10% of $24.00 is $2.40. $24.00 + $2.40 = $26.40."
      },
      {
        "q": "What is the gap to the supplier's price worth in a year?",
        "pre": "$",
        "a": 33000,
        "how": "$33.00 − $26.40 = $6.60 for one shelf, a fifth of the price. $6.60 × 5,000 = $33,000."
      },
      {
        "q": "What do you say to the supplier first?",
        "options": [
          "\"Your price is 25% too high. Take $6.60 off, or we leave.\"",
          "\"I get to about $26. Where is your cost higher than I think: the time, the steel or the overhead?\"",
          "\"Show me your profit margin.\""
        ],
        "a": 1,
        "how": "An open question about the parts brings facts, and your own number may be wrong. Half of all costs are the 12 minutes: each minute more adds $1.25. A threat that you can't keep ends the talk, and few suppliers show their margin."
      }
    ],
    "model": "By my estimate this shelf should cost about $26.40, and the supplier asks $33.00. On our volume the gap is $33,000 a year.\n\nI went from the bottom up: steel about $4, the work and the machine $12, then overhead, coating, packing, freight and a fair profit of 10%. Half of the cost is the 12 minutes of work. So I would look there first, and not at the steel.\n\nMy least certain numbers are the 12 minutes and the overhead. If the work really takes 15 minutes, the shelf should cost about $30.50, and we are much closer.\n\nSo I would not open with a demand. I would ask the supplier to go through the steps with me, and I would get a second quote.",
    "rubric": [
      "Did you name all parts before you calculated: material with what is cut away, work and machine, overhead, outside work, packing and freight, profit?",
      "Did you say which of the numbers are your own guess?",
      "Did you end with a question to the supplier, and not with a threat?"
    ],
    "src": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement",
    "from": [
      "plan-review-2026-12-24:dcc-k01"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "dcc-k02",
    "type": "case",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "level": "Medium",
    "asks": "dcc-spend dcc-savings dcc-case",
    "title": "Find $1.2 million in a year of spend",
    "scenario": "A company pays its suppliers **$24 million** a year. The head of finance wants to spend **$1.2 million a year less**, and nobody may notice it in quality or delivery. You have this table and 20 minutes. \"Contract\" is the part that is bought at prices agreed in a contract. All numbers are made up.",
    "exhibit": "What they buy | $ million | Suppliers | Contract\nCables and connectors | 6.0 | 9 | 40%\nRacks | 5.0 | 2 | 100%\nMaintenance | 4.0 | 6 | 70%\nFreight | 3.6 | 14 | 25%\nServer parts | 3.0 | 1 | 100%\nSmall items | 2.4 | 160 | 0%",
    "steps": [
      {
        "q": "How much of the spend has no contract? Type it like this: 5.5 million",
        "pre": "$",
        "a": 9900000,
        "how": "Cables 60% of $6.0 million = $3.6 million. Maintenance 30% of $4.0 million = $1.2 million. Freight 75% of $3.6 million = $2.7 million. Small items, all $2.4 million. Together $9.9 million, about 41% of everything. Start there, because nobody has agreed a price for it."
      },
      {
        "q": "Cables: 9 suppliers become 3, all of it goes under contract, and the bids are 8% lower. What does that save in a year?",
        "pre": "$",
        "a": 480000,
        "how": "8% of $6.0 million = $480,000."
      },
      {
        "q": "Freight: bids for the main routes save 10%. Maintenance: fewer visits that nobody needs save 6%. What do these two save together?",
        "pre": "$",
        "a": 600000,
        "how": "10% of $3.6 million = $360,000, and 6% of $4.0 million = $240,000. Together $600,000."
      },
      {
        "q": "How much is still missing to reach $1.2 million?",
        "pre": "$",
        "a": 120000,
        "how": "$480,000 + $600,000 = $1,080,000, so $120,000 is missing. That is 5% of the small items, for example with one catalog and agreed prices."
      },
      {
        "q": "All of it starts on April 1. How much do you save in this calendar year?",
        "pre": "$",
        "a": 900000,
        "how": "9 of 12 months: $1,200,000 × 0.75 = $900,000. Say so yourself, before finance finds out."
      },
      {
        "q": "Which of these does not lower what the company pays?",
        "options": [
          "Cables cost $92 instead of $100, and you buy as many as before",
          "A carrier asked for 6% more, and you agreed on 2% more",
          "You cancel maintenance visits that nobody needs"
        ],
        "a": 1,
        "how": "You avoided an increase. That is worth telling, but the company still pays 2% more than last year. Report it apart from the savings, or finance stops believing the rest."
      }
    ],
    "model": "I see a way to $1.2 million a year, and $900,000 of it this year, because the new contracts start in April.\n\nIt comes from where nobody has agreed a price today: $9.9 million, about 41% of the spend. Cables save $480,000 with three suppliers instead of nine. Freight saves $360,000 with bids for the main routes. Maintenance saves $240,000 with fewer visits. One catalog for the small items brings $120,000.\n\nI leave the server parts alone for now. There is one supplier, and a stop would cost more than we could save. The racks come up when their contract ends.\n\nThe risk is in the cables: with three suppliers instead of nine, one late delivery hurts more. So I keep two suppliers for each critical type, and I check the first deliveries. The first step is to clean the data and to agree last year's prices with finance, so that we count from the same start.",
    "rubric": [
      "Did you say the result before the steps?",
      "Did you say how much of it arrives this year, and not only in a full year?",
      "Did you name one risk for quality or delivery, and what you do about it?"
    ],
    "basis": "original",
    "from": [
      "plan-review-2026-12-24:dcc-k02"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "pm-k01",
    "type": "case",
    "roles": [
      "pm"
    ],
    "topics": [],
    "level": "Medium",
    "asks": "pm-sense analytics#c-breakeven",
    "title": "When does the new app pay for itself?",
    "scenario": "A company checks its equipment on paper, at 12 sites. It wants an app instead. You have 20 minutes: find the month in which the program has paid for itself. Then sketch a timeline, and name the numbers that you would watch. All numbers are made up.",
    "exhibit": "What you know | Number\nBuilding the app, once, in months 1 to 4 | $180,000\nRollout, once for each site | $10,000\nSites that go live, from month 5 on | 2 a month\nRunning costs, from month 5 on | $15,000 a month\nWhat a site saves, from the month in which it goes live | $7,500 a month",
    "steps": [
      {
        "q": "What do the building and the rollout cost together, once?",
        "pre": "$",
        "a": 300000,
        "how": "$180,000 + 12 × $10,000 = $300,000."
      },
      {
        "q": "All 12 sites are live. What is left each month, after the running costs?",
        "pre": "$",
        "a": 75000,
        "how": "12 × $7,500 = $90,000. $90,000 − $15,000 = $75,000."
      },
      {
        "q": "How many months at that rate pay back the $300,000?",
        "unit": "months",
        "a": 4,
        "tol": 0,
        "how": "$300,000 ÷ $75,000 = 4. This is the quick answer, and it is too good: at the start no site is live."
      },
      {
        "q": "At the end of which month has the program really paid for itself, counted from its first day? Go month by month.",
        "a": 11,
        "tol": 0,
        "how": "After month 4: −$180,000. Then two more sites go live each month until month 10, and these months bring −$20,000, −$5,000, $10,000, $25,000, $40,000 and $55,000. That leaves −$75,000. Month 11 brings $75,000, so it is paid back at the end of month 11."
      },
      {
        "q": "The rollout starts one month late, and nothing else changes. How much less has the program brought at the end of year two?",
        "pre": "$",
        "a": 75000,
        "how": "Every month looks the same as before, only one month later. What is lost is one full month at the end, with all 12 sites live: $75,000."
      },
      {
        "q": "Which number tells you first that the savings will not come?",
        "options": [
          "How many sites are live",
          "Which share of the checks is done in the app, at the sites that are live",
          "How much of the budget is spent"
        ],
        "a": 1,
        "how": "A site that is live but still checks on paper saves nothing. The other two numbers say how the work goes, and not whether anybody uses the app."
      }
    ],
    "model": "The program costs $300,000 once, and it has paid for itself at the end of month 11. After that it brings $75,000 a month.\n\nThe quick sum says 4 months. But that counts from the day on which all 12 sites are live, and the savings grow with the rollout.\n\nMy timeline: months 1 to 4 for the app, with two sites that help to test it. Then two sites a month, the most willing ones first. At the end of month 6 four sites are live, and the sponsor decides with real numbers: go on, change something, or stop.\n\nI watch three numbers: sites live against the plan, the share of checks done in the app, and the money that each site really saves. The second one warns me first.\n\nThe largest risk is a late start of the rollout, because each month costs $75,000. I guessed that each site saves the same. So I would check that at the first two sites.",
    "rubric": [
      "Did you say the month first, and then the way to it?",
      "Did you say that the savings grow with the rollout?",
      "Did you name a point where somebody decides to go on, change something or stop?"
    ],
    "basis": "original",
    "from": [
      "plan-review-2026-12-24:pm-k01"
    ],
    "imp": {
      "pm": "more"
    }
  }
]);
