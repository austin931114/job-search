// Data analyst interview guide, part 8: a product you like, what a KPI is, ARIMA or a random forest, and debit or credit.
// Written 2026-12-24. Each fact was read on the linked page that day. The forecast test ran in statsmodels 0.15 and
// scikit-learn 1.10 on made-up monthly data.
(function () {
  var G = window.INTERVIEW.analytics;
  var STAT = "Statistics courses and handbooks", RES = "Research papers and methods pages", FIN = "Finance and government pages", TOOL = "Agile, requirements and tool references";
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g6-heart": { g: RES, t: "Google Research: measuring the user experience on a large scale (HEART)", u: "https://research.google.com/pubs/archive/36299.pdf" },
    "g6-kpi": { g: TOOL, t: "Power BI: when to use a KPI visual", u: "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi" },
    "g6-fpp": { g: STAT, t: "Hyndman and Athanasopoulos: ARIMA vs ETS", u: "https://otexts.com/fpp3/arima-ets.html" },
    "g6-nist": { g: STAT, t: "NIST handbook: Box-Jenkins models (ARIMA)", u: "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc445.htm" },
    "g6-tree": { g: STAT, t: "scikit-learn: decision trees, and what they are bad at", u: "https://scikit-learn.org/stable/modules/tree.html" },
    "g6-ens": { g: STAT, t: "scikit-learn: random forests", u: "https://scikit-learn.org/stable/modules/ensemble.html" },
    "g6-split": { g: STAT, t: "scikit-learn: TimeSeriesSplit", u: "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html" },
    "g6-regii": { g: FIN, t: "Federal Reserve: average debit card interchange fee, 2025 data", u: "https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm" },
    "g6-ccp": { g: FIN, t: "Federal Reserve: profitability of credit card operations, December 2026", u: "https://www.federalreserve.gov/publications/files/ccprofit2026.pdf" },
    "g6-cfpb": { g: FIN, t: "CFPB: prepaid, credit and debit cards", u: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-prepaid-card-a-credit-card-and-a-debit-card-en-433/" }
  });
  G.topics = (G.topics || []).concat([
    { id: "favproduct", group: "product", imp: "more", title: "A product you like: users, goal, KPIs and one improvement",
      why: "Business analyst candidates at Capital One reported it more than once: name a product, say who uses it, and compare it with a rival. The interviewer wants to see an order in your thoughts, not your taste.",
      what: "Pick one product before the interview, and prepare six short answers about it. Choose something small that you really use, so follow-up questions don't surprise you.",
      table: { title: "The six answers, with a parking app as the example", head: ["Question", "Example answer"],
        rows: [
          ["Who uses it?", "Drivers who park in the city for one or two hours, and the city that gets the fee"],
          ["What problem does it solve?", "No coins, no walk back to the meter to add time"],
          ["What does the company want?", "More paid sessions, because it gets a small fee for each one"],
          ["Which numbers would you watch?", "Paid sessions per week as the main one, then the ones in the next table"],
          ["Who else does it?", "The meter itself, and other parking apps"],
          ["What would you improve?", "One change, with the number that should move"]
        ] },
      more: [
        { title: "KPIs that cover the whole story", head: ["What you want to know", "Number"],
          rows: [
            ["Do people get through?", "Share of people who open the app and start a session"],
            ["Do they come back?", "Share of new drivers who pay again within 30 days"],
            ["Does it work?", "Share of sessions with a failed payment"],
            ["Are they annoyed?", "Refund requests per 1,000 sessions"]
          ] },
        "**A known list for this.** Google's HEART work has five kinds of user numbers: happiness, engagement, adoption, retention and task success. It also says to go from the goal to a signal, and from there to the metric. [[g6-heart]]",
        { title: "How to compare it with a rival", items: [
          "Take one user and one task, for example parking in a hurry.",
          "Compare on two or three things that this user cares about: taps until paid, extra fee, cities that are covered.",
          "Say where the rival is better. A fair answer sounds more like an analyst."
        ] },
        "The parking app and its numbers are an example. Say your own product, and don't quote a number about it that you can't source."
      ],
      breaks: [
        "**A product of the employer, only to please.** It's fine if you use it. Then name a weak point, too.",
        "**Ten improvements.** One, with a reason and a number, is stronger.",
        "**Downloads as the main KPI.** They go up even if nobody uses the app.",
        "**Only features.** Start with the user and the problem."
      ],
      checks: [
        "**Main metric:** The one number that shows if the product does its job.",
        "**Guardrail:** A number that must not get worse while you improve the main one.",
        "**Adoption and retention:** New people start, and people come back."
      ],
      next: [
        { q: "How would you test your improvement?", a: "I'd show it to half of the users, chosen by chance, for at least two full weeks. The main number decides, for example paid sessions per driver. Refund requests are my guardrail. I'd set both, and the size of effect we need, before the test starts." },
        { q: "Sessions fell by 10% last week. What do you check?", a: "First if it's real: the tracking, and the same week last year. Then I split it by city, phone type and new or old users. If one city is down, I look for a local cause, such as a holiday or a payment problem." },
        { q: "Why would someone choose the rival?", a: "Because it covers a city that this app doesn't have, or because their employer pays there. I'd ask five people who switched before I believe my own guess." }
      ],
      q: "Name a product you like. Who uses it, how would you measure it, and what would you improve?",
      a: "I like the parking app I use in the city. It's for drivers who stop for an hour or two. They don't need coins, and they can add time from their phone. The city also gains, because it collects the fee without emptying a machine. The company gets a small fee per session, so its goal is more paid sessions. That would be my main number, per week and per city. Next to it, I'd watch how many people who open the app really start a session, how many new drivers pay again within thirty days, and how often a payment fails. The main rival is the meter on the street. It's better for people without an account, and the app is better when a meeting runs long. My one improvement is a reminder ten minutes before the time ends, with a button to add time. I'd expect more extended sessions. I'd test it with half of the drivers, and I'd watch complaints, because too many messages annoy people.",
      short: "I like the parking app I use in the city. It's for drivers who stop for an hour or two and don't want to walk back to the meter. My main number is paid sessions per week. I'd also watch how many new drivers come back within thirty days, and failed payments. I'd add a reminder ten minutes before the time ends, with a button to extend. I'd test it with half of the drivers.",
      points: ["**User and problem.** Who uses it, and what is easier for them?", "**Goal.** How does the company earn money with it?", "**One main number.** Paid use, not downloads, plus two or three helpers.", "**A fair comparison.** Say where the rival is better.", "**One improvement.** Name the number that should move, and how you'd test it."],
      basis: "sample", s: "g6-heart" },

    { id: "kpi", group: "product", imp: "more", title: "What KPI means, how you choose one and how you show it",
      why: "A question list for data analyst interviews from 2025 and 2026 has it, from four interviews. It sounds easy, and many people stop after the three words.",
      what: "**KPI** means key performance indicator. It's a number that shows how far you are on the way to a goal. [[g6-kpi]] So a KPI needs three things: a number, a target and a date.",
      table: { title: "Metric or KPI?", head: ["Number", "KPI?", "Why"],
        rows: [
          ["Visits to the website", "Mostly not", "No goal says how many visits are enough"],
          ["Tickets solved within one day: 82%, goal 90% by June", "Yes", "A goal, a date, and a team that can change it"],
          ["Total customers since the start", "No", "It can only go up"]
        ] },
      more: [
        { title: "Choose one in five questions", steps: [
          "What does the business want this year? For example, keep more customers.",
          "Which number moves when that works? Share of customers who renew.",
          "Can this team change it?",
          "Is the data there, every week, with one definition?",
          "What could go wrong if people only look at this number? Add a second number for that."
        ] },
        { title: "Write the definition down", items: [
          "Name, formula, and what is left out, for example test accounts.",
          "Source and time of the update.",
          "Target, date and the person who is responsible."
        ] },
        "**Show it.** One big number, the target next to it, and a small line for the last months. A KPI visual in Power BI has the same three parts: a value, a target and a trend. [[g6-kpi]] Add color only for good and bad, and a sign for people who can't tell the colors apart.",
        "**Leading and lagging.** Yearly churn is a lagging number: when you see it, it's too late. Customers who didn't sign in for 14 days is a leading number, because you can still call them."
      ],
      breaks: [
        "**Twenty KPIs on one page.** Then nothing is key.",
        "**A number without a target.** Nobody knows if 82% is good.",
        "**A target that invites tricks.** If only closed tickets count, people close them too early. Watch reopened tickets, too.",
        "**A definition that changes without a note.** Then the line jumps, and nobody knows why."
      ],
      checks: [
        "**Metric:** Any number that you measure.",
        "**KPI:** A metric that is tied to a goal.",
        "**Target:** The value you want to have by a date.",
        "**Vanity metric:** A number that looks good but changes no decision."
      ],
      next: [
        { q: "Name three KPIs for a support team.", a: "Time until the first reply, share of tickets solved within one day, and customer rating after a ticket. I'd also watch reopened tickets, so nobody closes a ticket too early." },
        { q: "Two teams have different numbers for the same KPI. What do you do?", a: "I put both formulas next to each other and take one customer or one order through both. Mostly the difference is a filter or a date. Then the owner decides on one definition, and we write it down in one place." },
        { q: "The manager wants a KPI that you think is wrong.", a: "I ask which decision it's for. Then I show with last quarter's data what it would have told us, next to the number that I suggest. If the manager still wants it, I build it and write down its limit." }
      ],
      q: "What does KPI mean, and how do you choose one and show it?",
      a: "KPI means key performance indicator. It's a number that tells us how far we are on the way to a goal. That's the difference from a normal metric. We measure a hundred things, but only a few of them decide if we're doing well. To choose one, I start with the goal. Say the company wants to keep more customers. Then I ask which number moves when that works, and that's the share of customers who renew. I check that the team can change it, that we have the data every month, and that everybody uses the same formula. I also ask how people could trick it, and I add a second number for that. To show it, I use one big number with the target next to it and a small line for the last twelve months. So a manager sees three things in five seconds: where we are, where we should be, and in which direction it goes. I'd rather show four KPIs than twenty.",
      short: "KPI means key performance indicator: a number that shows how far we are on the way to a goal. I start with the goal, for example keeping customers. Then I pick the number that moves when that works, such as the renewal rate. The team must be able to change it, and there must be one definition. I show one big number, the target next to it, and a small line for the last months.",
      points: ["**Meaning.** Key performance indicator: a number tied to a goal.", "**Start with the goal.** Then find the number that moves when the goal is met.", "**Test it.** The team can change it, the data is there, and it has one definition.", "**Second number.** Watch what could get worse, such as reopened tickets.", "**Show three things.** The value, the target and the trend."],
      basis: "know", s: "g6-kpi" },

    { id: "arima", group: "stats", imp: "less", title: "ARIMA, or a model such as a random forest?",
      why: "Two reports ask it: an analyst at a credit union in 2025, and a capacity planner in 2019. The first wants the choice, the second wants to know what ARIMA is.",
      what: "**ARIMA** predicts a series from its own past. A **random forest** predicts from many columns, such as price, weather and weekday. So the first question is: do you only have the series, or do you know what drives it?",
      table: { head: ["", "ARIMA", "Random forest"],
        rows: [
          ["Input", "One series with even steps, such as sales per month", "One row per period or case, with many columns"],
          ["Good at", "Short forecasts from a few years of history", "Many drivers, bends and combinations of causes"],
          ["Trend", "Handles it by working with the changes [[g6-nist]]", "Can't go higher than the values it has seen [[g6-tree]]"],
          ["Uncertainty", "Gives a range for each forecast", "Needs extra work for a range"],
          ["Explain it", "\"Next month depends on the last months\"", "Harder, but it can rank the drivers"]
        ] },
      more: [
        { title: "The three letters and numbers: ARIMA(p, d, q)", items: [
          "**AR, p:** the forecast uses the last p values.",
          "**I, d:** how many times you take the difference to the value before, so that the trend goes away. [[g6-nist]]",
          "**MA, q:** the forecast corrects itself with the last q errors.",
          "A seasonal version adds the same three for the season, for example 12 months. [[g6-nist]]"
        ] },
        { title: "A small test: 60 months to learn, 12 to predict, with a trend and a yearly season", head: ["Method", "Average miss"],
          rows: [["Seasonal ARIMA", "2.1"], ["Random forest on the changes from month to month", "5.3"], ["Random forest on the last 12 values", "20.4"], ["Same month of last year", "23.5"]] },
        "The data was made up, so the size of the gap means nothing for real data. But it shows the trap. The highest value in the 60 months was 214.9. The forest never predicted more than 210.4, and the real values went up to 237.3. We tried five more made-up series. The forest on the last 12 values missed by 18 to 21 each time. The forest on the changes beat ARIMA in one of the five.",
        "**Test in the order of time.** Train on the past and test on the months after it. If you mix the months by chance, the model learns from the future. [[g6-split]] Always compare with a simple forecast, such as the same month of last year.",
        "**The other classic is ETS**, exponential smoothing. It describes the trend and the season, while ARIMA describes how a value depends on earlier ones. The two are the most used ways to forecast a series. [[g6-fpp]]"
      ],
      breaks: [
        "**\"Machine learning is always better.\"** With 36 monthly values, a simple model often wins.",
        "**A forest on a growing series, without a change.** The forecast stays flat. Predict the change, not the level.",
        "**Shuffled test data.** The error looks small, and the real forecast fails.",
        "**Using tomorrow's weather as an input.** You don't know it either. You need a forecast for it, or leave it out."
      ],
      checks: [
        "**Stationary:** The average and the spread stay about the same over time. The ARMA part needs that. [[g6-nist]]",
        "**Differencing:** Use the change from one period to the next.",
        "**Random forest:** The average of many decision trees, each built on a random sample. [[g6-ens]]",
        "**Baseline:** The simple forecast that your model has to beat."
      ],
      next: [
        { q: "What is an ARIMA model, in simple words?", a: "It's a formula that predicts the next value from the last values and the last errors. If the series has a trend, it first looks at the changes and not at the levels. So it needs only the series itself." },
        { q: "How do you choose p, d and q?", a: "I plot the series and take differences until the trend is gone. That gives d, mostly 0 or 1. For p and q, I compare a few small models, often with a tool that does it for me, and keep the one with the smallest error on later months." },
        { q: "Can you use both?", a: "Yes. For example, ARIMA for the trend and the season, and a forest for what's left, with price and promotions as inputs. I'd only do that if it beats the simple model on data it hasn't seen." },
        { q: "Your history has a strange year in it.", a: "I mark it. I can give the model a flag for that time, or train without it and compare. I also show the business a wider range, because the past is a worse guide then." }
      ],
      q: "When would you use ARIMA, and when a model such as a random forest?",
      a: "It depends on what I have and what I want to know. If I have one series, such as monthly sales for five years, and I need the next few months, I'd start with ARIMA. It predicts from the past values, it can handle a trend and a season, and it gives me a range. If I have many things that drive the result, such as price, weather and promotions, and lots of rows, a random forest can be better. It finds effects that aren't a straight line, and I don't have to tell it which ones. But it has one big weakness. It averages values it has seen, so it can't predict a new record. If sales grow every year, I let it predict the change and not the level. In both cases, I compare with a very simple forecast, such as the same month last year, and I test on the latest months, never on months picked by chance. If the simple one is almost as good, I keep the simple one.",
      short: "If I only have one series, such as monthly sales, and I need the next few months, I start with ARIMA. It uses past values, handles a trend and a season, and gives a range. If many things drive the result, such as price and weather, and I have many rows, I try a random forest. But a forest can't predict higher than it has seen. I test both on the latest months.",
      points: ["**One series, short forecast.** ARIMA uses the past values of the series itself.", "**Many drivers, many rows.** A random forest finds bends and combinations.", "**The trap.** A forest can't go higher than the values it has seen, so predict the change.", "**Test in time order.** Train on the past, test on the latest months.", "**Beat a simple forecast.** Compare with the same month last year."],
      basis: "know", s: "g6-fpp g6-nist g6-tree g6-ens g6-split" },

    { id: "debitcredit", group: "cases", imp: "less", title: "Debit card or credit card: how does each earn money?",
      why: "A data analyst candidate at Capital One reported it, without a date. It's a case question about how a bank earns, so an interview at a bank or a payment company can ask it.",
      what: "With a **debit card**, customers spend their own money from the bank account. With a **credit card**, they borrow, and pay later. [[g6-cfpb]] So a debit card earns mostly small fees, and a credit card earns fees and interest, but it can lose the money that was lent.",
      table: { head: ["", "Debit", "Credit"],
        rows: [
          ["Whose money", "The customer's", "The bank's, until the bill is paid"],
          ["Fee from the shop", "On average $0.34 of a $46.82 payment, or 0.73%, in 2025 [[g6-regii]]", "Yes, and the debit limit doesn't apply to it"],
          ["Interest", "No", "Yes, from people who don't pay in full"],
          ["Main cost", "Running the account, fraud", "Unpaid debt, rewards, borrowing the money, fraud"],
          ["What you'd watch", "Payments per card, active accounts", "Balance, share that pays late, losses"]
        ] },
      more: [
        { title: "Which one earns more? (Federal Reserve, 2025)", head: ["", "Credit card banks", "All banks"],
          rows: [["Profit before tax, as a share of assets", "4.22%", "1.52%"], ["Interest income, as a share of assets", "13.55%", "5.05%"]] },
        "The report covers seven banks that mainly do credit cards. [[g6-ccp]] So it shows that lending on cards can earn a lot. It doesn't compare one debit card with one credit card.",
        "**The rule behind the debit fee.** In the US, large banks have a limit: 21 cents plus 0.05% of the payment, and up to 1 cent for fraud prevention. In 2025 these banks got $0.23 on average over all networks, and the exempt smaller ones $0.51. [[g6-regii]]",
        { title: "Work out one customer (made-up numbers)", items: [
          "Debit: 300 payments a year x $0.23 = $69.",
          "Credit, pays in full: $12,000 a year x 1.8% fee = $216, minus 1.5% rewards ($180) = $36.",
          "Credit, keeps a balance of $3,000 at 22%: about $660 interest, minus the expected loss, say 5% of $3,000 = $150, and minus the cost of the money.",
          "So the answer changes with the customer. The balance decides more than the number of payments."
        ] }
      ],
      breaks: [
        "**\"Credit, because of interest\"** and a full stop. Say the risk, too.",
        "**Forgetting people who pay in full.** They pay no interest, and they collect rewards.",
        "**Forgetting the account behind the debit card.** Deposits are cheap money that a bank can lend.",
        "**Quoting a fee as exact** for credit cards. It differs by card, shop and network."
      ],
      checks: [
        "**Interchange:** The part of the shop's cost that goes to the bank of the card holder.",
        "**Revolver:** Somebody who doesn't pay the full bill and pays interest.",
        "**Charge-off:** Debt that the bank no longer expects to get back."
      ],
      next: [
        { q: "Which customer is the most profitable?", a: "Somebody who keeps a balance and pays on time each month. But that's close to somebody who can't pay anymore. So I'd look at the profit after losses, for groups with a similar risk." },
        { q: "Losses go up from 4% to 5%. Is the card still worth it?", a: "I'd put it in the same sum: interest plus fees, minus rewards, cost of money, running costs and losses. One more point of loss on a $3,000 balance is $30 a year. If the profit was higher than that, it's still worth it, but I'd ask why losses went up." },
        { q: "How would you get debit customers to take a credit card?", a: "I'd start with people who have had the account for a year, with regular pay coming in and no overdrafts. I'd offer it to a random part of them, and compare profit after losses with the rest, not only the number of new cards." }
      ],
      q: "How does a debit card differ from a credit card, and which earns the bank more?",
      a: "With a debit card, people spend money that's already in their account. With a credit card, the bank lends them the money, and they pay it back later. That changes how the bank earns. On debit, it gets a small fee from the shop for each payment. In the US that was about thirty-four cents on average in 2025, and there's a legal limit for large banks. On credit, the bank gets a fee, too, and on top of that interest from everybody who doesn't pay the full bill. So per customer, credit usually earns more. But it also costs more. The bank pays for rewards, it has to get the money it lends, and some people never pay it back. A customer who pays in full every month and collects points may earn the bank very little. So my answer is credit, for customers who keep a balance and pay on time. To be sure, I'd compare the profit per customer after losses, and I'd do it for each risk group.",
      short: "With debit, people spend their own money, and the bank earns a small fee per payment, about 34 cents on average in the US in 2025. With credit, the bank lends the money. It earns a fee, and interest from people who don't pay in full. So credit usually earns more per customer, but it has rewards, funding costs and unpaid debt. I'd compare profit per customer after losses, for each risk group.",
      points: ["**Debit is your own money.** The bank earns a small fee per payment.", "**Credit is a loan.** The bank earns a fee, and interest on unpaid balances.", "**Credit has costs.** Rewards, unpaid debt, and the cost of the money.", "**It depends on the customer.** Who pays in full earns the bank little.", "**Compare after losses.** Profit per customer, for each risk group."],
      basis: "know", s: "g6-regii g6-ccp g6-cfpb" }
  ]);
})();
