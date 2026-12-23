// Scenario items of type case. Original practice items; basis original marks an item written without a source.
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
  }
]);
