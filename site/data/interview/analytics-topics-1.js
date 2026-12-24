// Statistics, tests, metrics and cases, part 3: the topic groups, and the business cases with numbers.
// Each worked example is made up; its numbers were checked with python3 -I.
(function () {
  var G = window.INTERVIEW.analytics;

  G.topicGroups = [
    { id: "cases", title: "Business cases with numbers" },
    { id: "ab", title: "A/B tests and causal questions" },
    { id: "stats", title: "Statistics you explain out loud" },
    { id: "product", title: "Product metrics and product cases" },
    { id: "ba", title: "Business analyst: user stories and agile" },
    { id: "rounds", title: "The rounds that ask these" }
  ];

  G.topics = (G.topics || []).concat([
    { id: "c-breakeven", group: "cases", imp: "more", title: "Break-even and profit, with the numbers read aloud",
      why: "Profit cases are the biggest group in our count: 29 of 128 reported questions, almost all at Capital One, for data scientists and analysts. Its own business analyst page uses break-even as the example and warns of \"a good deal of math\". [[cap-ba pc-cap-stat aced-cap-ba]]",
      what: "Break-even volume is fixed cost divided by the margin per unit, where margin is price minus variable cost. Every follow-up changes one input: a profit target, a new fixed cost, or the price.",
      more: [
        { title: "One worked example, with the follow-ups (worked out)", head: ["Question", "Math", "Answer"], rows: [
          ["Margin per lamp", "$24 price - $9 variable cost", "$15"],
          ["Break-even", "$180,000 fixed / $15", "12,000 lamps"],
          ["For $60,000 of profit", "($180,000 + $60,000) / $15", "16,000 lamps"],
          ["Year 1 sold 20,000", "20,000 x $15 - $180,000", "$120,000 profit"],
          ["Year 2 adds $45,000 of rent", "($225,000 + $120,000) / $15", "23,000 lamps to match Year 1"]
        ] },
        { title: "Which price? (demand at each price is the team's estimate)", head: ["Price", "Lamps a year", "Revenue", "Profit"], rows: [
          ["$20", "26,000", "$520,000", "$106,000"],
          ["$24", "21,000", "$504,000", "$135,000"],
          ["$28", "15,000", "$420,000", "$105,000"],
          ["$32", "10,000", "$320,000", "$50,000"]
        ] },
        "Profit is (price - $9) x lamps - $180,000. The most revenue is at $20, the most profit at $24.",
        "**Numbers heard, not seen.** One candidate reported a Capital One profit case read aloud, with many numbers and nothing on screen. [[aced-cap-ba]] Capital One's own page says the interviewer looks for \"thinking out loud, asking clarifying questions and staying organized\". Write a four-line table as you listen: price, variable cost, fixed cost, volume. [[cap-ba]]",
        "**Percentages in your head.** 1.5% of $12,000 is 1% plus half of it: $120 + $60 = $180. 0.13% of $50 million is $65,000. Rates of groups do not average: 90 of 100 and 100 of 400 are 190 of 500, which is 38%, not 57.5%."
      ],
      breaks: [
        "**Dividing the fixed cost by the price.** Divide by the margin. $180,000 / $24 gives 7,500, far too few.",
        "**Forgetting that a profit target works like a fixed cost.** Add it to the fixed cost, then divide.",
        "**Mixing a month and a year.** Say the time frame of each number when you write it down.",
        "**Picking the price with the most revenue.** Pick on profit, and say how sure you are of the demand estimates."
      ],
      checks: [
        "Do margin, break-even and target volume until each takes under a minute, with numbers someone reads to you.",
        "Keep the table you wrote. The next question changes one line of it.",
        "Say the unit of every result: lamps, dollars, per month or per year."
      ],
      q: "A company sells a desk lamp for $24. Each one costs $9 to make, and fixed costs are $180,000 a year. How many lamps must it sell to break even?",
      a: "Let me write the numbers down first: $24 price, $9 variable cost, $180,000 fixed cost a year. Is the $9 everything that grows with each lamp, such as materials and shipping? Thanks. So each lamp leaves a margin of 24 minus 9, which is $15, to pay the fixed costs. Break-even is the fixed cost divided by that margin: 180,000 divided by 15 is 12,000 lamps a year. A quick check: 12,000 times $15 is $180,000, so the margin exactly covers the fixed cost and profit is zero. If you tell me how many lamps the company sells now, I can say how far above or below break-even it is, and what a change in price or cost would do. My first question to the business would be how sure they are of the $9, because a dollar more in cost moves break-even to about 12,900 lamps.",
      short: "Each lamp leaves a margin of $24 minus $9, which is $15, to pay the fixed costs. Break-even is the fixed cost divided by that margin: $180,000 divided by $15 is 12,000 lamps a year. Check: 12,000 times $15 is $180,000, so profit is zero. A dollar more in cost per lamp would move break-even to about 12,900 lamps.",
      points: ["**Margin first.** Price minus variable cost: $24 minus $9 is $15 a lamp.", "**Divide by the margin.** $180,000 divided by $15 is 12,000 lamps a year.", "**Check it.** 12,000 times $15 is $180,000, so profit is exactly zero.", "**Clarify the cost.** Ask whether the $9 covers everything that grows with each lamp.", "**Sensitivity.** A dollar more in cost per lamp moves break-even to about 12,900 lamps."],
      basis: "know",
      next: [
        { q: "They want $60,000 of profit. How many lamps?", a: "Treat the target like one more fixed cost: (180,000 + 60,000) / 15 = 16,000 lamps." },
        { q: "Year 1 sold 20,000 lamps. Year 2 adds $45,000 of rent. How many must Year 2 sell to make the same profit?", a: "Year 1 profit was 20,000 x 15 - 180,000 = $120,000. Year 2 needs (225,000 + 120,000) / 15 = 23,000 lamps, 3,000 more than Year 1 (worked out)." },
        { q: "Here is the demand at four prices. Which price would you pick?", a: "$24, which makes $135,000. $20 brings the most revenue, $520,000, but only $106,000 of profit. I would also ask how the demand numbers were estimated, because the answer depends on them." },
        { q: "You lost one of the numbers. What do you do?", a: "Ask for it again, and read your table back. Capital One's page warns that if you lose track of your numbers early, you may get stuck later. [[cap-ba]]" }
      ],
      terms: ["break-even", "unit-economics"],
      s: "cap-ba pc-cap-stat aced-cap-ba" },

    { id: "c-cannibal", group: "cases", imp: "more", title: "New products that take old sales, and discounts on thin margins",
      why: "Three reports from Capital One data scientist rounds: a plant-based burger, go or no-go (twice), and how many new customers a 30% discount needs. Three more cases need the same discount math. [[pc-cap-ab pc-cap-stat]]",
      what: "A new product's profit is its own margin minus the margin lost on the sales it takes from your other products (cannibalization). A discount needs the old margin divided by the new margin times the volume, just to stay even.",
      more: [
        { title: "The burger case (worked out)", head: ["Line", "Math", "Per month"], rows: [
          ["Margin from the new burger", "8,000 x ($11 - $5.50)", "+$44,000"],
          ["Beef burgers it replaces", "3,000 x $6 margin", "-$18,000"],
          ["New fixed cost (a grill line and marketing)", "", "-$30,000"],
          ["Change in profit", "", "-$4,000"]
        ] },
        { title: "Discounts: the volume you need", head: ["Price and cost", "Discount", "Margin before and after", "Volume needed"], rows: [
          ["$100 and $60", "30%", "$40 to $10", "4 times"],
          ["$100 and $60", "10%", "$40 to $30", "1.33 times"],
          ["$80 and $50", "25%", "$30 to $10", "3 times"]
        ] },
        "The rule: volume after / volume before = margin before / margin after. Say it as a ratio of margins, not of the discount (worked out).",
        { title: "Keep both burgers, or replace the beef one? (worked out)", head: ["Choice", "What happens", "Monthly contribution"], rows: [
          ["Today, beef only", "10,000 beef at $6, minus $12,000 of beef fixed cost", "$48,000"],
          ["Keep both", "7,000 beef at $6 and 8,000 new burgers at $5.50, minus $42,000 of fixed cost", "$44,000"],
          ["Replace beef", "11,000 new burgers at $5.50 (6,000 of them former beef buyers), minus $30,000; 4,000 beef buyers leave", "$30,500"]
        ] },
        "Replacing saves the $12,000 of beef fixed cost but loses the margin of every beef buyer who does not switch, and each one who does switch earns $0.50 less. Here keeping both beats replacing by $13,500 a month.",
        "**A price for a target margin.** Spread the fixed cost first: $5.50 + $30,000 / 8,000 = $9.25 of full cost per burger. A 40% margin on the price needs 9.25 / (1 - 0.40) = about $15.42. The full cost depends on the volume, and the volume falls at a higher price, so say both (worked out)."
      ],
      breaks: [
        "**Counting every new sale as new.** Ask how many buyers would have bought something of yours anyway.",
        "**Comparing the discount with the volume.** 30% off does not need 30% more sales. On a $40 margin it needs 300% more.",
        "**Giving the discount to customers who would pay full price.** If only new customers get it, the volume rule does not apply: each truly new sale still adds the smaller margin.",
        "**Assuming volume stays the same at a new price.** Say so whenever you hold volume fixed."
      ],
      checks: [
        "Every time a product is added, ask: \"Where do these sales come from?\"",
        "Practice the margin ratio with three made-up prices until it is quick.",
        "Say which number decides the case (here, the share of buyers who switch) and how you would measure it."
      ],
      q: "A rival launched a plant-based burger. Ours would sell 8,000 a month at $11, with a $5.50 cost. But 3,000 of those buyers would otherwise have bought our beef burger, which earns $6 each. The launch adds $30,000 a month of fixed cost. Should we launch?",
      a: "I would not launch on these numbers. The new burger earns $5.50 each, so 8,000 of them bring $44,000 a month. But 3,000 of those buyers would have bought a beef burger anyway, and each of those earned $6, so we lose $18,000 of margin we already had. Then the fixed cost of $30,000 comes off. That leaves 44,000 minus 18,000 minus 30,000, which is minus $4,000 a month. The number that decides this is the share of buyers who switch from beef, here 37.5%. If it is closer to 20%, the burger makes about $4,400 a month. So before a full launch, I would test it in a few restaurants and measure how beef sales change in those restaurants against similar ones without it. I would also ask whether losing customers to the rival is a risk, because then the burger protects sales we have not counted.",
      short: "Not on these numbers. The new burger brings 8,000 times $5.50, $44,000 a month, but 3,000 of those buyers would have bought a beef burger, so we lose $18,000 of margin. After the $30,000 fixed cost, that is minus $4,000 a month. The deciding number is the share who switch from beef, here 37.5%, so I would test it in a few restaurants first.",
      points: ["**New margin.** 8,000 burgers at $5.50 each bring $44,000 a month.", "**Lost beef margin.** 3,000 buyers switch from beef at $6, so $18,000 of margin is lost.", "**Net result.** After $30,000 of fixed cost, profit falls $4,000 a month, so do not launch as is.", "**Deciding number.** The share who switch, 37.5% here; at 20% the burger makes about $4,400 a month.", "**Test first.** Try it in a few restaurants, and compare how beef sales change there and in similar ones without it."],
      basis: "know",
      next: [
        { q: "How many must it sell to break even, if the same share switches?", a: "Each burger nets 5.50 - 0.375 x 6 = $3.25 after the lost beef margin. 30,000 / 3.25 is about 9,230 burgers a month (worked out)." },
        { q: "What if only 20% of buyers switch?", a: "Lost margin is 1,600 x $6 = $9,600, so profit is 44,000 - 9,600 - 30,000 = +$4,400 a month. The decision turns on the switch share, so that is what the test must measure." },
        { q: "What price breaks even at 8,000 a month?", a: "We need $48,000 of margin, $6 a burger, so a price of $11.50 if volume held. It would fall a little at a higher price, so I would say that out loud." },
        { q: "Another team wants 30% off a $100 rental that costs $60. How many more rentals?", a: "The margin falls from $40 to $10, so it needs 4 times the rentals to earn the same. If the discount goes only to new customers, the current ones keep paying $100, and each truly new rental still adds $10." }
      ],
      terms: ["unit-economics", "break-even"],
      s: "pc-cap-ab pc-cap-stat" },

    { id: "c-return", group: "cases", imp: "more", title: "A required return, payback and NPV",
      why: "Four reports, all at Capital One. Three ask what output a power plant needs to earn a 10% return, and one of them how to decide when a government is the buyer. The fourth asks the expected return and NPV of two projects. [[pc-cap-ab pc-cap-stat pc-cap-ba]]",
      what: "A required return is a yearly amount the investment must earn: the return on the money and the money itself, spread over its life. The capital recovery factor turns the cost into that yearly amount. NPV, net present value, compares options whose cash comes in different years.",
      more: [
        { title: "The plant (tested in python3)", head: ["Way to count", "Yearly amount needed", "Output at $40 a MWh"], rows: [
          ["10% of $50M, plus $1M to run", "$6.0M", "150,000 MWh"],
          ["Capital recovery: $50M x 0.1175, plus $1M", "$6.87M", "about 172,000 MWh"],
          ["Same, power at $35", "$6.87M", "about 196,000 MWh"],
          ["Same, a 30-year life (factor 0.1061)", "$6.30M", "about 158,000 MWh"]
        ] },
        "The capital recovery factor is i(1 + i)^n / ((1 + i)^n - 1). At i = 10% and n = 20 years it is 0.1175. The first row pays the 10% but never gives the $50M back. [[psu-crf]]",
        "**NPV** = the sum over the years of (benefits - costs) / (1 + r)^t. A project with an NPV above zero earns more than the rate r, and among options you pick the highest NPV. [[psu-npv]]",
        "**When the buyer is a government.** A utility or a government compares offers on cost per MWh over the plant's life, how reliable the supply is, and its policy goals, such as emissions and local jobs. Your side of the table is the lowest contract price that still earns 10%: $6.87M a year divided by the output. If the contract guarantees to buy 150,000 MWh a year, that is about $45.80 a MWh. A guaranteed buyer also removes price risk, which is a reason to accept a lower return (worked out; the buyer's criteria are our framing).",
        "**Payback** = cost / yearly net cash. At 172,000 MWh the plant nets $5.87M a year, so it pays back in about 8.5 years. Payback ignores the time value of money and everything after payback (worked out)."
      ],
      breaks: [
        "**Using 10% of the cost as the answer.** That is the return only. The money itself must come back too.",
        "**Forgetting the running cost.** Add the $1M a year before dividing by the price.",
        "**Treating payback as a return.** Two projects with the same payback can have very different NPVs.",
        "**Mixing MWh and kWh.** 1 MWh is 1,000 kWh. Say the unit out loud."
      ],
      checks: [
        "Know the factor for 10% and 20 years (0.1175) and how to explain it: the yearly payment on a 20-year loan at 10%.",
        "Practice one NPV with a probability in it.",
        "Say both answers if you are unsure what they mean by return: the simple one, and the one that recovers the cost."
      ],
      q: "A wind farm costs $50 million, lasts 20 years, and costs $1 million a year to run. Power sells for $40 per MWh. What yearly output gives the owner a 10% return?",
      a: "I want to check what a 10% return means here. I will take it to mean the owner earns 10% a year and also gets the $50 million back over the 20 years, like paying off a 20-year loan at 10%. The yearly payment on that is the cost times the capital recovery factor, which is about 0.1175 at 10% for 20 years. So the plant must clear about $5.87 million a year after running costs. Add the $1 million to run it, and it needs $6.87 million of revenue. At $40 per MWh that is about 172,000 MWh a year. If they only meant 10% of the cost each year, without the money coming back, it would be $6 million and 150,000 MWh. I would give both and say the first is the right one for an investment that wears out. Then I would ask how sure we are of the price, since every dollar off it raises the output needed.",
      short: "I read a 10% return as earning 10% a year and getting the $50 million back over 20 years, like a 20-year loan at 10%. The capital recovery factor, about 0.1175, makes that $5.87 million a year. Add the $1 million to run it: $6.87 million, which at $40 per MWh is about 172,000 MWh a year. Plain 10% of the cost would be 150,000 MWh, but it never returns the money.",
      points: ["**Define the return.** Earn 10% a year and get the $50 million back over 20 years, like a loan.", "**Capital recovery.** The factor, about 0.1175 at 10% for 20 years, gives $5.87 million a year.", "**Add running cost.** Plus $1 million makes $6.87 million of revenue a year.", "**Convert to output.** At $40 per MWh, that is about 172,000 MWh a year.", "**Give both readings.** Plain 10% of the cost is 150,000 MWh, but never returns the money."],
      basis: "know",
      next: [
        { q: "Why not just 10% of $50 million?", a: "That pays the return but never returns the $50 million. Spreading both over 20 years at 10% costs 0.1175 of the price each year, $5.87 million. [[psu-crf]]" },
        { q: "The price falls to $35.", a: "$6.87 million / $35 is about 196,000 MWh a year. The price fell 12.5%, so the output needed rose by a seventh, about 14%." },
        { q: "Project A costs $40,000 and pays $100,000 in a year with a 60% chance, else nothing. Project B costs $40,000 and pays $50,000 for sure. Which?", a: "Expected NPV at 10%: A is 60,000 / 1.1 - 40,000 = $14,545, and B is 50,000 / 1.1 - 40,000 = $5,455. A wins on expected value, but B never loses money, so ask how much risk the owner can take. [[psu-npv]]" },
        { q: "What is the payback period, and why is it weak?", a: "Cost divided by the yearly net cash: 50 / 5.87 is about 8.5 years. It ignores the time value of money and any cash after payback, so I use it only as a second number." }
      ],
      s: "psu-crf psu-npv pc-cap-ab pc-cap-stat pc-cap-ba" },

    { id: "c-deals", group: "cases", imp: "more", title: "Voucher deals, partnerships and loss leaders",
      why: "Seven reports, six at Capital One and one at Home Depot: a restaurant's daily deal (three times), a marketing partnership, a store loyalty card, a warehouse store's food court, and a promotion sold below cost. [[pc-cap-ab pc-cap-stat pc-cap-ba pc-pa]]",
      what: "A deal pays only if the profit from new customers, and from what they buy later, beats its cost: the discount, the platform's share, and the margin given away to customers who would have come anyway.",
      more: [
        { title: "A $50 voucher sold for $25; the site keeps half; food costs 35% of the menu price", head: ["Who uses it", "Math", "Profit per voucher"], rows: [
          ["A new guest who spends exactly $50", "$12.50 received - $17.50 food", "-$5.00"],
          ["A new guest who spends $70", "$12.50 + $20 cash - $24.50 food", "+$8.00"],
          ["A regular who would have paid $50", "-$5.00 now against +$32.50 before", "-$37.50"],
          ["A new guest, 40% of whom come back once at full price", "-$5.00 + 0.4 x $32.50", "+$8.00 expected"]
        ] },
        "With 1,000 vouchers, 30% used by regulars and the rest by new guests as in the last row: 1,000 x (0.3 x -37.50 + 0.7 x 8) = -$5,650. It breaks even when regulars are 8 / 45.50, about 18% of buyers (tested).",
        { title: "Two more deals (worked out)", items: [
          "**Partnership.** A card gives a $30 bonus to members of a gym chain. Each new account earns $45 a year for 2 years, so $60 net. The partnership costs $150,000, so it needs 2,500 sign-ups. If 4% of members sign up, the gym needs 62,500 members.",
          "**Loss leader.** Mulch sells at $2 a bag and costs $3. Assume each buyer takes one bag, so 10,000 buyers and 10,000 bags lose $10,000. It pays if the extra purchases it brings beat that: if 30% of buyers add $60 they would not have spent, at a 30% margin, that is +$54,000. It breaks even at about 5.6% of buyers."
        ] }
      ],
      breaks: [
        "**Counting the menu price as revenue.** The restaurant gets only its share of the voucher price.",
        "**Assuming every buyer is new.** Regulars who would have come anyway are the biggest cost.",
        "**Counting the whole basket of a loss leader buyer.** Count only what they would not have bought anyway.",
        "**Stopping at the first visit.** Ask how many come back, and at what price."
      ],
      checks: [
        "For any deal, list three kinds of buyer: new, new who returns, and would have come anyway.",
        "Find the break-even share of the worst kind of buyer. That is usually the number the decision turns on.",
        "Name one way to measure it, such as a deal in some stores and not others."
      ],
      q: "A restaurant is offered a daily deal: $50 vouchers sold for $25 on a deals site, which keeps half of the $25. Food costs 35% of the menu price. Should the restaurant join?",
      a: "Let me follow the money for one voucher. The guest pays $25, the site keeps half, so the restaurant gets $12.50. A $50 meal costs 35%, $17.50, in food. So a guest who spends exactly $50 loses the restaurant $5. That sounds bad, but there are three kinds of buyer. A new guest who spends more, say $70, pays $20 in cash and brings a profit of about $8. A new guest who comes back later at full price is worth much more than the first visit. A regular who would have come anyway is the real cost: we lose about $37.50 compared with a normal visit. So my answer depends on the mix. In one example, with 40% of new guests coming back once, the deal breaks even when about 18% of buyers are regulars. I would join only if the restaurant has empty tables to fill, and cap the number of vouchers.",
      short: "Only if it has empty tables, and with a cap on vouchers. It gets $12.50 per voucher, and a $50 meal costs $17.50 in food, so a new guest who spends exactly $50 costs it $5. New guests who spend more or come back help, but a regular who would have come anyway costs about $37.50. If 40% of new guests return once, it breaks even when about 18% of buyers are regulars.",
      points: ["**Follow the money.** The restaurant gets $12.50, and a $50 meal costs $17.50 in food.", "**Three kinds of buyer.** New guests who spend more, new guests who return, and regulars who would come anyway.", "**Regulars cost most.** Each one costs about $37.50 against a normal visit.", "**Break-even mix.** If 40% of new guests return once, it breaks even when about 18% of buyers are regulars.", "**Decision.** Join only to fill empty tables, and cap the number of vouchers."],
      basis: "know",
      next: [
        { q: "How would you know whether a buyer is a regular?", a: "Match voucher users against the loyalty or card records from before the deal. Without records, ask at the table or compare total sales with similar weeks." },
        { q: "The restaurant is full on Fridays. Does that change anything?", a: "Yes. On a full night a voucher guest takes a seat from someone paying full price, so limit the voucher to quiet days." },
        { q: "A store loyalty card gives 8% back on $800,000 of members' spend and costs $100,000 to run. What does it need to bring in?", a: "It pays $64,000 in rewards plus $100,000 to run, so it must add $164,000 of profit, not of sales, to break even (worked out)." },
        { q: "The deals site offers to keep only 30%. Now?", a: "The restaurant gets $17.50, which equals the food cost of a $50 meal, so a new guest who spends exactly $50 now breaks even." }
      ],
      s: "pc-cap-ab pc-cap-stat pc-cap-ba pc-pa" },

    { id: "c-ev", group: "cases", imp: "more", title: "Expected value across two options",
      why: "Seven reports, six at Capital One and one at Anthropic: renew a series or start a new one, the lowest price to sell a show, a gala against an online appeal, who gets a fundraising letter, and the expected return of a launch. [[pc-cap-ab pc-cap-da pc-cap-ba gd-cap-sda aced-st]]",
      what: "Expected value is each outcome times its probability, added up. Compare the options on expected profit, then say how spread out each one is, because two options with the same average can carry very different risk.",
      more: [
        { title: "Renew or start a new series ($ millions, worked out)", head: ["Option", "Cost", "Value", "Expected profit"], rows: [
          ["Renew", "8", "10 for sure", "+2.0"],
          ["New", "6", "20 with a 40% chance, else 3", "0.4 x 20 + 0.6 x 3 - 6 = +3.8"]
        ] },
        "The new series loses $3M 60% of the time. Its value has a standard deviation of about $8.3M, the renewal's none (tested). It ties with the renewal at a hit chance of 5 / 17, about 29%.",
        "**A weighted average is an expected value too.** If 70% of customers renew at 80% and 30% at 40%, the overall rate is 0.7 x 80 + 0.3 x 40 = 68%. If the mix moves to half and half, it falls to 60% though neither group changed (worked out). That is a mix shift.",
        "**Expected value per person.** A letter costs $1.50. Someone with a 5% chance of giving an average of $40 is worth 0.05 x 40 = $2.00, so they are worth mailing. Someone with a 3% chance is worth $1.20, so they are not.",
        "**The lowest price at which to sell.** Sell only if the price, plus what you earn by reinvesting it, is at least the value you give up. If keeping a show is worth $10M over the next year and money reinvested earns 20% in that year, the lowest price is 10 / 1.2, about $8.33M (worked out).",
        { title: "Read it off a chart: customers by plan (as a bar chart would show it)", head: ["Plan", "Share of customers", "Renewal rate"], rows: [
          ["Annual", "40%", "90%"],
          ["Monthly", "50%", "60%"],
          ["Trial", "10%", "20%"]
        ] },
        "Write the bar heights into a small table like this one before any math. The overall renewal rate is the weighted average: 0.4 x 90 + 0.5 x 60 + 0.1 x 20 = 68%. Of the customers who did not renew (0.04 + 0.20 + 0.08 = 32% of all), the share on monthly plans is 0.20 / 0.32, about 62.5%. That second question is Bayes read from a chart (worked out)."
      ],
      breaks: [
        "**Leaving out the cost.** Compare expected profit, not expected value.",
        "**Comparing one option's best case with the other's average.** Use the expected value of both.",
        "**Stopping at the average.** Say what happens in the bad case, and whether the owner can live with it.",
        "**Inventing a probability.** If you are not given one, work out the break-even probability and ask whether it is likely."
      ],
      checks: [
        "Draw a two-branch tree for each option: probability, value, cost.",
        "Always give the break-even probability as a second answer.",
        "Practice reading a weighted average from a chart: the weights are the shares, the values are the rates."
      ],
      q: "A streaming service can renew a series for $8 million, which brings $10 million of value, or start a new series for $6 million: a 40% chance of a hit worth $20 million, otherwise $3 million. Which would you pick?",
      a: "Let me put both on the same footing, expected profit. Renewing costs 8 and brings 10 for sure, so it makes $2 million. The new series costs 6. It brings 20 with a 40% chance and 3 with a 60% chance, which is an expected 8 plus 1.8, so 9.8. Minus the cost, that is $3.8 million. So on expected value the new series wins by $1.8 million. But it is much riskier: 60% of the time it brings only 3 against a cost of 6, a $3 million loss. So I would ask two things. First, where the 40% comes from, because the new series ties with the renewal at about a 29% hit chance, so the estimate matters. Second, whether the company can take a loss on one show. A service with many shows can, and should take the better bet. If this is its only big show this year, I would renew.",
      short: "On expected profit I'd pick the new series. It's worth 0.4 times 20 plus 0.6 times 3, which is 9.8, minus the 6 it costs. That's $3.8 million, against $2 million for renewing. But six times in ten it loses $3 million. A service with many shows should take it. If this is the only big show this year, I'd renew.",
      points: ["**New series.** 0.4 x 20 + 0.6 x 3 - 6 = $3.8 million expected profit.", "**Renewal.** 10 - 8 = $2 million, for sure.", "**Risk.** Six times in ten, the new series loses $3 million.", "**Break-even.** They tie at a hit chance of about 29%. How sure is the 40%?", "**Who can take a loss?** With many shows, take the better bet. With one, renew."],
      basis: "know",
      next: [
        { q: "What if the question doesn't say what a flop brings in?", a: "Then I ask, because it decides the case. If a flop brings in nothing, the new series makes 0.4 x 20 - 6 = $2 million, the same as the renewal (worked out). Then I'd take the sure one." },
        { q: "How many donors must come to a gala before it beats an online appeal?", a: "The gala has to earn back its fixed cost, and also the profit that the appeal would bring. I divide that sum by what one guest brings after food and seat. With $20,000 of fixed cost, an appeal that makes $10,000, and $150 from each guest, it takes 200 guests (worked out)." },
        { q: "How sure must we be of a hit for the new series to tie?", a: "p x 20 + (1 - p) x 3 - 6 = 2 gives 17p = 5, so p is about 29% (worked out)." },
        { q: "The board cannot afford a loss this year. Now?", a: "Renew. Say that you are paying about $1.8 million of expected profit for the certainty." },
        { q: "Overall renewal fell from 68% to 60%, but no customer group changed. How?", a: "The mix changed: fewer customers are in the group that renews at 80%. Split by group before you blame the product." },
        { q: "A fundraising letter costs $1.50. Who gets one?", a: "Anyone whose chance of giving times the expected gift is above $1.50. You need a model of that chance, and then you mail from the top down." }
      ],
      terms: ["mix-shift"],
      s: "pc-cap-ab pc-cap-da pc-cap-ba gd-cap-sda aced-st" },

    { id: "c-capacity", group: "cases", imp: "less", title: "Capacity limits, and what one trip or one order earns",
      why: "Four Capital One data scientist cases: theme park prices, a ride service, two fixed-price contracts with a deadline, and a grocery delivery startup. Less important, because each is the profit case with one more limit. [[pc-cap-ab pc-cap-stat]]",
      what: "When demand is above capacity, more customers add no revenue, so the question becomes the best use of the scarce thing: team weeks, seats, rides or drivers. Compare the options per unit of that constraint. For a ride or delivery business, start from what one trip or one order earns.",
      more: [
        { title: "Two contracts, 12 weeks, the team paid either way (worked out)", head: ["Contract", "Pays", "Weeks", "Per week of team time"], rows: [
          ["A", "$400,000", "10", "$40,000"],
          ["B", "$260,000", "5", "$52,000"]
        ] },
        "A brings $140,000 more. B leaves 7 weeks free, so B wins only if those weeks earn more than $140,000, $20,000 a week.",
        "**A ride's capacity.** 1,200 riders an hour for 10 hours is 12,000 rides a day. If 15,000 people want to ride, extra visitors add no ride revenue, so raise the price, sell timed slots or add capacity. A skip-the-line pass at $40 sold 500 times brings $20,000 a day, but every pass holder pushes a regular rider back.",
        { title: "One ride-sharing trip (made up, worked out)", items: [
          "The platform keeps its take rate times the fare: 25% of $15 is $3.75. After payment fees of 3% ($0.45) and $1.00 of insurance and support, it earns about $2.30 a trip.",
          "The driver keeps the rest, $11.25 a trip. At 2.5 trips an hour that is about $28.13 an hour before the costs of the car.",
          "**Utilization** is the share of logged-in time with a rider. 2.5 trips of 15 minutes is 37.5 minutes an hour, 62.5%. At 3 trips an hour (75%), the driver grosses $33.75. More drivers in a quiet area lowers every driver's utilization, so the platform watches both sides."
        ] },
        { title: "One grocery delivery order (made up, worked out)", head: ["Line", "Per order"], rows: [
          ["Margin on a $60 basket at 25%", "+$15.00"],
          ["Delivery fee", "+$5.00"],
          ["Picking the items", "-$6.00"],
          ["Delivery", "-$8.00"],
          ["Payment, 3% of the basket", "-$1.80"],
          ["Contribution per order", "+$4.20"]
        ] },
        "**Prices by region.** Where delivery costs $11 instead of $8, the order earns $1.20. To keep $4.20, raise the fee to $8, or set a minimum basket of about $74 (0.22 x basket = $16.20). Spread fixed costs last: $100,000 a month of fixed cost needs about 23,800 orders at $4.20."
      ],
      breaks: [
        "**Taking the bigger contract without dividing by the time it uses.**",
        "**Counting demand that capacity cannot serve.**",
        "**Forgetting the regular riders when selling a skip pass.** Their wait is the guardrail metric.",
        "**Using the daily average when the limit binds at peak hours.**"
      ],
      checks: [
        "Ask early: \"Is anything limited, such as people, seats or time?\"",
        "Divide each option by the scarce unit it uses.",
        "Say what the spare capacity could earn."
      ],
      q: "Your team can take one of two fixed-price projects before a 12-week deadline, not both. A pays $400,000 and takes 10 weeks. B pays $260,000 and takes 5 weeks. Which would you pick?",
      a: "First I would check whether the team's cost changes between the two. If the team is paid either way, the cost is the same and I can compare what each project brings for the team's time. A brings $400,000 for 10 weeks, which is $40,000 a week. B brings $260,000 for 5 weeks, which is $52,000 a week, and it leaves 7 weeks free. So the question is what those 7 weeks can earn. If we have other work worth more than $140,000 in that time, which is $20,000 a week, B plus that work beats A. If there is nothing else to do, A brings $140,000 more, and I would take A. I would also look at the risk of running late: A uses 10 of the 12 weeks, so a two-week slip already hits the deadline, while B has room to spare. I would say both and recommend based on the pipeline of other work.",
      short: "I would take A unless other work can use the 7 weeks B leaves free. If the team is paid either way, A earns $40,000 per week of team time and B $52,000, but A brings $140,000 more. So B wins only if those 7 weeks can earn more than $140,000, which is $20,000 a week. I would also flag that A leaves only two weeks of slack before the deadline.",
      points: ["**Check the cost.** If the team is paid either way, compare what each project brings per week.", "**Per week.** A earns $40,000 a week; B earns $52,000 and leaves 7 weeks free.", "**Spare weeks decide.** B wins only if those weeks earn more than $140,000, $20,000 a week.", "**No other work.** Take A, which brings $140,000 more.", "**Deadline risk.** A uses 10 of the 12 weeks, so a two-week slip hits the deadline."],
      basis: "know",
      next: [
        { q: "The team is paid either way. Why does that matter?", a: "Then the team's cost is the same in both options, so it drops out, and you compare revenue for the time each project takes." },
        { q: "There is nothing else to do in the spare weeks.", a: "Then take A: it brings $140,000 more. Mention the deadline risk, since A has only two weeks of slack." },
        { q: "How would you test a paid skip-the-line pass?", a: "Randomize by day, not by visitor, because pass holders slow the line for everyone there that day. Watch pass revenue as the main metric and the regular riders' wait as the guardrail." },
        { q: "Is a grocery delivery startup's growth worth it?", a: "Only if each order earns money before fixed costs. Work out one order first: basket margin plus fee, minus picking, delivery and payment. Growth in a region where that is negative only grows the loss." }
      ],
      s: "pc-cap-ab pc-cap-stat" },

    { id: "c-income", group: "cases", imp: "less", title: "Reading an income statement",
      why: "Two reports at Capital One: how a theme park makes money, and the revenue, costs and profit of a new park. Less important on its own, but every profit case uses these lines. [[aced-cap-ds pc-cap-ab]]",
      what: "An income statement runs from the top line to the bottom line: revenue, minus cost of sales, gives gross profit; minus operating expenses, gives operating profit; minus interest and income tax, gives net income. [[sec-fs]]",
      more: [
        { title: "A made-up theme park, one year (worked out)", head: ["Line", "How it is built", "$ millions"], rows: [
          ["Ticket revenue", "1,000,000 visits x $55", "55"],
          ["Food and shop revenue", "1,000,000 x $20", "20"],
          ["Cost of sales", "40% of food and shop revenue", "-8"],
          ["Gross profit", "75 - 8", "67"],
          ["Operating expenses", "staff 30, upkeep 10, marketing 5, other 7", "-52"],
          ["Operating profit", "67 - 52", "15"],
          ["Interest", "", "-3"],
          ["Income tax at 25%", "25% of 12", "-3"],
          ["Net income", "", "9"]
        ] },
        "**Operating leverage.** If visits fall 10%, revenue falls $7.5M, but cost of sales falls only $0.8M and the other costs stay. Operating profit falls from $15M to $8.3M, almost half (worked out). When most costs are fixed, profit moves faster than revenue.",
        "**Season pass holders against single visitors.** Visit days = pass holders x their visits each + single visits. 50,000 holders who come 8 times each, plus 600,000 single visits, make 1,000,000 visit days. Tickets and passes bring 50,000 x $150 + 600,000 x $70 = $49.5M. A pass holder pays about $18.75 a visit against $70 for a single ticket, but pays up front and spends in the park on every visit (worked out)."
      ],
      breaks: [
        "**Calling revenue profit.**",
        "**Putting interest inside operating expenses.** It comes after operating profit. [[sec-fs]]",
        "**Treating most costs as variable.** A park pays its staff and upkeep whatever the weather.",
        "**Guessing numbers with no structure.** Build each revenue line as visits times spend."
      ],
      checks: [
        "Say the lines in order without notes.",
        "Build every revenue line as a volume times a price.",
        "For each cost, say whether it moves with volume."
      ],
      q: "How does a theme park make money? Walk me through a rough income statement.",
      a: "I would build it from visits. Revenue has two main lines: tickets, which are visits times the average ticket price, and spending in the park on food and shops, which is visits times spend per visit. Parking and passes can be a third. From the food and shop revenue I take the cost of the food and goods, which gives gross profit. Then come the operating expenses: staff, upkeep of the rides, marketing and the rest. Most of those are fixed for a season. That gives operating profit. After that come interest on the park's debt and income tax, which leave net income. For example, a million visits at $55 a ticket and $20 of spending, with cost of sales at 40% of that spending and $52 million of operating costs, gives $15 million of operating profit. The thing I would point out is that most costs are fixed, so a rainy month hurts profit far more than revenue.",
      short: "I build it from visits. Revenue is visits times the ticket price, plus visits times spending per visit on food and shops. Minus the cost of food and goods gives gross profit, minus operating expenses such as staff, ride upkeep and marketing gives operating profit, and minus interest and income tax gives net income. Most costs are fixed, so a rainy month hurts profit far more than revenue.",
      points: ["**Revenue from visits.** Tickets and spending in the park, each built as visits times a price or a spend.", "**Gross profit.** Revenue minus the cost of the food and goods sold.", "**Operating profit.** Minus operating expenses such as staff, ride upkeep and marketing, mostly fixed for a season.", "**Net income.** Minus interest on the park's debt and income tax.", "**Fixed costs.** A rainy month hurts profit far more than revenue."],
      basis: "know",
      next: [
        { q: "Visits fall 10%. What happens to profit?", a: "Revenue falls $7.5 million and cost of sales only $0.8 million, so operating profit falls from $15 million to $8.3 million, about 45%." },
        { q: "Which line would you grow first?", a: "Spending in the park: here it keeps 60% as gross profit and needs no new rides. $2 more per visit adds $1.2 million of gross profit (worked out)." },
        { q: "What is the gross margin here?", a: "Gross profit divided by revenue: 67 / 75, about 89%. A park's gross margin is high because most of its costs sit below gross profit, in operating expenses." },
        { q: "Should the park sell more season passes?", a: "A $150 pass sold to someone who would have come twice anyway ($140 in single tickets) brings $10 more. One sold to someone who would have come five times ($350) loses $200. Passes pay when they bring extra visits, and the spending on those visits." },
        { q: "Which three numbers show that a company is healthy?", a: "One each for growth, quality and profit, and I define each. For a lender: the loan volume against the same period last year, the share of loans that are 30 or more days late, and the revenue for each loan after losses and the cost of funding. I compare late loans at the same age, because older loans had more time to go bad." }
      ],
      s: "sec-fs aced-cap-ds pc-cap-ab" },

    { id: "c-card", group: "cases", imp: "more", title: "A credit card portfolio case",
      why: "Five reports, all from Capital One data scientist rounds: the profit of a card portfolio, its break-even, a 1% rewards card, which segment gets a cashback launch, and a new segment's chance of default. Capital One is in Northern Virginia. [[pc-cap-stat pc-cap-ab]]",
      what: "A card earns interest from customers who carry a balance (revolvers), interchange on every purchase, and fees. It pays rewards, charge-offs (losses), funding and running costs. Customers who pay in full by the due date (transactors) earn mostly interchange minus rewards. [[cfpb]]",
      more: [
        "**What the CFPB found across the US market, in its 2023 report.** Interest is the main source of revenue. Interchange was about 1.8% of purchase volume, and rewards about 1.6 cents per dollar in 2021 and 2022. Revolvers pay almost all the interest and three-fourths of the fees, but earn less than 30% of the rewards. [[cfpb]]",
        { title: "One account for a year (made-up numbers, tested)", head: ["Line", "Revolver", "Transactor"], rows: [
          ["Interest: 22% of a $2,000 balance", "+$440", "$0"],
          ["Interchange: 2% of $6,000 spend", "+$120", "+$120"],
          ["Rewards: 1% of spend", "-$60", "-$60"],
          ["Charge-offs: 4% of the balance", "-$80", "$0"],
          ["Funding: 4% of the balance", "-$80", "$0"],
          ["Running the account", "-$60", "-$60"],
          ["Profit", "+$280", "$0"]
        ] },
        "With 300,000 accounts, 60% revolvers: 180,000 x $280 = $50.4M a year. A transactor breaks even at $60 / (2% - 1%) = $6,000 of spend, or $12,000 if rewards rise to 1.5% (worked out).",
        { title: "When the final loss arrives a year later: four past vintages (made up, tested in python3)", head: ["Accounts opened in", "30+ days late at month 3", "Charged off by month 12", "Ratio"], rows: [
          ["January", "2.0%", "5.0%", "2.50"],
          ["February", "2.4%", "6.1%", "2.54"],
          ["March", "1.8%", "4.4%", "2.44"],
          ["April", "2.2%", "5.4%", "2.45"]
        ] },
        "**A leading indicator against the final loss.** A charge-off, the loss, comes many months after an account opens, so a test of higher limits cannot wait a year for every answer. Measure early what moves first: the share of accounts 30 or more days late at month 3, how much of the limit is used, and payments below the minimum. In these past vintages the month-12 loss is about 2.5 times the month-3 late rate, and the two move together (correlation 0.995). If treatment is 2.3% late at month 3 against 2.0% for control, the expected loss is about 5.7% against 5.0%, 0.75 points more. That extra loss must be paid for by the extra interest and spend.",
        "**How long the test runs.** Enroll new accounts for a few weeks, then wait until the last of them reaches month 3, about four months in all, for a first read on the leading indicator. Keep both groups apart and follow each group as a vintage to month 12 to confirm the loss. Trust the early read only if the indicator tracked the loss in past vintages; a change such as a higher limit can also change that link, for example by letting people delay being late. Size the test on the final loss: on a 5% base, finding 0.75 points takes 16 x 0.05 x 0.95 / 0.0075^2, about 13,500 accounts per group (tested in python3)."
      ],
      breaks: [
        "**Charging interest to every account.** Only revolvers pay it.",
        "**Taking interchange on the balance.** It is a share of purchases.",
        "**Forgetting charge-offs and funding.** The money lent is borrowed by the bank too.",
        "**Showing profit at one loss rate only.** Losses rise in a downturn, so show a worse case."
      ],
      checks: [
        "Write the six lines from memory, and say which apply to each kind of customer.",
        "Practice the transactor break-even with two reward rates.",
        "Read the topic Credit and fraud risk for PD, LGD and EAD."
      ],
      q: "A card portfolio has 300,000 accounts. 60% carry an average balance of $2,000 at 22% interest. Everyone spends $6,000 a year, with 2% interchange and 1% rewards. Losses and funding are each 4% of balances, and running an account costs $60 a year. What is the yearly profit?",
      a: "I will work it per account first, for the two kinds of customer. A revolver carries $2,000 at 22%, which is $440 of interest. Both kinds spend $6,000, so interchange is $120 and rewards cost $60. The revolver also costs 4% of the balance in losses, $80, and 4% in funding, another $80, and every account costs $60 to run. So a revolver makes 440 plus 120, minus 60, 80, 80 and 60, which is $280 a year. A transactor makes 120 minus 60 minus 60, which is zero. 60% of 300,000 is 180,000 revolvers, times $280, so the portfolio makes about $50.4 million a year, all of it from revolvers. Two things I would point out. The transactors only break even, so any rise in rewards makes them lose money. And the revolvers are both the profit and the credit risk, so I would show the profit at a higher loss rate too.",
      short: "About $50.4 million a year, all from revolvers. A revolver earns $440 of interest and $120 of interchange, minus $60 of rewards, $80 of losses, $80 of funding and $60 to run, so $280. A transactor gets $120 of interchange, minus $60 of rewards and $60 to run, so zero. 180,000 revolvers times $280 is $50.4 million, and I would also show it at a higher loss rate.",
      points: ["**Per account.** Work out one revolver and one transactor before the portfolio.", "**Revolver.** $440 interest plus $120 interchange, minus rewards, losses, funding and running, is $280.", "**Transactor.** $120 interchange minus $60 rewards and $60 running is zero.", "**Portfolio.** 180,000 revolvers times $280 is about $50.4 million a year.", "**Risk.** Transactors lose money if rewards rise; show the profit at a higher loss rate too."],
      basis: "know",
      next: [
        { q: "Rewards go to 1.5%. Who becomes unprofitable?", a: "Every account pays $30 more. A transactor goes to -$30 and needs $12,000 of spend to break even. A revolver drops to $250 and stays profitable." },
        { q: "Losses rise to 6% of balances.", a: "A revolver's charge-offs go from $80 to $120, so it makes $240, and the portfolio about $43.2 million (worked out)." },
        { q: "Which segment would you give a cashback launch?", a: "The one where the extra spend pays for the extra rewards: heavy spenders bring interchange, but revolvers also bring losses. Rank segments by expected profit per account after rewards and losses, then test the launch on a random part of the best one." },
        { q: "How would you estimate the default chance of a new segment?", a: "Fit a logistic regression on similar past accounts, with an outcome such as default within 12 months and inputs such as the credit score and how much of the limit is used. Then expected loss is PD x LGD x EAD." }
      ],
      terms: ["interchange", "pd-lgd-ead", "vintage", "leading-indicator"],
      s: "cfpb pc-cap-stat pc-cap-ab" },

    { id: "c-churn", group: "cases", imp: "less", title: "A churn and lifetime value case",
      why: "Four reports: how to measure retention (Google), why it differs by segment, and at Chime the early signs that new users will stay and which sign-up channels bring the most value. Less important as a case of its own. The topic SaaS and finance metrics has the definitions. [[aced-google pc-da pc-chime]]",
      what: "With a steady monthly churn rate, a customer stays 1 / churn months on average, so lifetime value is about the margin per month divided by the churn rate. Compare it with the cost to acquire a customer (CAC).",
      more: [
        { title: "Three channels, $10 a month of margin per customer (worked out)", head: ["Channel", "Monthly churn", "Lifetime value", "LTV / CAC"], rows: [
          ["All, on average", "5%", "$10 / 0.05 = $200", "200 / 120 = 1.7"],
          ["Referral, CAC $40", "3%", "$333", "8.3"],
          ["Paid ads, CAC $120", "7%", "$143", "1.2"]
        ] },
        "**A discount to keep customers.** 20% off cuts the margin to $8 at best, when the whole price is margin. If churn falls from 5% to 4%, the value is $8 / 0.04 = $200, the same as before, so the discount must cut churn by more than that to pay (worked out).",
        "The formula assumes the same churn every month. Real retention usually drops fastest in the first months, so measure it by sign-up month (cohort) and use the cohort curve when you can."
      ],
      breaks: [
        "**Using revenue instead of margin.**",
        "**Mixing monthly churn with a yearly price.**",
        "**One average for all channels.** The average hides a channel that loses money.",
        "**Payback without churn.** $120 / $10 is 12 months only if the customer stays that long."
      ],
      checks: [
        "Know LTV = margin per month / monthly churn, and where it fails.",
        "Define \"active\" before you define churn.",
        "Compare cohorts at the same age, such as month 3 after sign-up."
      ],
      q: "A subscription earns $10 a month in margin per customer, and 5% of customers cancel each month. Paid ads cost $120 per new customer. Is the channel worth it?",
      a: "With 5% leaving each month, a customer stays 1 divided by 0.05, which is 20 months, on average. At $10 a month of margin, that is a lifetime value of about $200. Against $120 to acquire them, each customer returns about 1.7 times the cost. A customer who stays pays it back in 12 months, but with 5% leaving each month, a group of new customers takes about 18 months (worked out). So it is worth it, but not by much. I would check two things before I said yes. First, whether the 5% is the churn of customers from this channel, because paid ad customers often leave faster than customers who came through a friend. If ad customers churn 7%, their value is about $143, barely above the $120. Second, whether churn is steady. Usually more people leave in the first months, so I would look at retention by sign-up month for this channel and use that curve instead of one average.",
      short: "Yes, but not by much. With 5% leaving each month, a customer stays 20 months on average, so at $10 a month of margin the lifetime value is about $200, about 1.7 times the $120 cost. I would check whether ad customers churn faster: at 7%, their value is about $143, barely above $120. I would also use retention by sign-up month, because usually more people leave in the first months.",
      points: ["**Lifetime.** At 5% churn a month, a customer stays 1 / 0.05 = 20 months on average.", "**Lifetime value.** $10 a month of margin for 20 months is about $200.", "**Against the cost.** $200 against $120 is about 1.7 times: worth it, but not by much.", "**Channel churn.** If ad customers churn 7%, their value falls to about $143.", "**Cohorts.** Usually more people leave in the first months, so use retention by sign-up month for this channel."],
      basis: "know",
      next: [
        { q: "Referral customers churn 3% and cost $40. Paid ad customers churn 7%.", a: "Referral: $333 of value for $40, more than 8 times. Paid ads: $143 for $120, about 1.2 times. Move budget toward referrals until their cost rises." },
        { q: "Should we offer 20% off to cut churn to 4%?", a: "No, not on these numbers: the margin falls to $8 at best, and $8 / 0.04 = $200, the same value as now. It pays only if churn falls below 4%, or if only customers about to leave get the offer." },
        { q: "How do you measure retention?", a: "Decide what active means, such as one transaction in the month. Group users by sign-up month and show the share still active at month 1, 2 and 3, and compare channels at the same age." }
      ],
      terms: ["customer-ltv", "cac", "cohort-retention"],
      see: "bi#t-saas",
      s: "aced-google pc-da pc-chime" }
  ]);
})();
