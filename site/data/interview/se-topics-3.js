// Solutions and implementation interview guide, part 5: the order to cash process. Written 2026-12-24.
// An article for ERP consultant interviews names the question, and business operations jobs meet the same process.
// The steps were read in Microsoft's process guide and product pages that day. The fault examples are made up.
(function () {
  var G = window.INTERVIEW.se, HOW = "How the work is done";
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g3-o2c": { g: HOW, t: "Microsoft: order to cash, the whole flow and its neighbors", u: "https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/order-to-cash-overview" },
    "g3-hold": { g: HOW, t: "Microsoft: credit holds for sales orders", u: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-sales-order-credit-holds" },
    "g3-inv": { g: HOW, t: "Microsoft: from the quote to the sales invoice", u: "https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-invoice-sales" },
    "g3-pay": { g: HOW, t: "Microsoft: match customer payments with invoices", u: "https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-manage-receivables" }
  });
  G.topics = (G.topics || []).concat([
    { id: "o2c", group: "tech", imp: "more", title: "Order to cash, from the order to the money",
      why: "An article for ERP consultant interviews names it, and business operations jobs work inside this process. If you know the steps, you can ask good questions about any sales, billing or finance tool.",
      what: "**Order to cash** is everything between \"the customer orders\" and \"the money is in the bank and in the books\". The step before it is the quote. The steps next to it are the warehouse and the general ledger. [[g3-o2c]]",
      table: { title: "The steps, with 10 chairs at $80 as the example", head: ["Step", "What happens", "What often goes wrong"],
        rows: [
          ["1. Order", "The customer orders 10 chairs. Sales enters it with price, address and payment terms", "Wrong price, or an old address"],
          ["2. Credit check", "May this customer buy on account? If not, the order waits [[g3-hold]]", "Orders wait, and nobody looks"],
          ["3. Deliver", "The warehouse picks, packs and ships. Say 8 now, 2 later", "Partial delivery isn't entered"],
          ["4. Invoice", "A bill for what was shipped: 8 x $80 = $640, due in 30 days", "Billed 10, shipped 8"],
          ["5. Payment", "The money arrives, and somebody matches it with the invoice [[g3-pay]]", "No invoice number on the transfer"],
          ["6. Collect", "Remind people who are late, and settle disputes", "Reminder for a bill that's already paid"],
          ["7. Books", "Sales, open bills and cash agree with the general ledger", "Numbers don't match at the end of the month"]
        ] },
      more: [
        { title: "Numbers that show if it works", items: [
          "**Days from the order to the invoice.** A bill that goes out late gets paid late.",
          "**DSO, days sales outstanding:** open bills / sales x days. Example: $300,000 open, $900,000 of sales in 90 days: 300 / 900 x 90 = 30 days.",
          "**Share of invoices with a correction.** It shows mistakes at the start of the process.",
          "**Share of payments that match without a person.**"
        ] },
        { title: "Questions to ask a customer before you set up a system", items: [
          "Who enters orders, and where do they come from: phone, web shop, a file?",
          "When do you bill: at the order, at the shipment, or once a month?",
          "What do you do with a partial delivery, a return and a discount?",
          "Who may release an order that's on hold?",
          "Which system holds the truth for customers, prices and stock?"
        ] },
        "**For software that customers pay each month**, nothing ships. Then step 3 is \"the account is open\", and the invoice comes from the contract. The rest is the same.",
        "**The mirror process is procure to pay:** there you're the buyer. You order, receive, get a bill and pay it."
      ],
      breaks: [
        "**Stopping at the invoice.** The process ends when the money is matched and booked.",
        "**Only naming the documents.** Say who does each step, and what can go wrong.",
        "**Sending the invoice before the delivery is confirmed**, without asking if the customer agreed to that.",
        "**One name for everything.** An order, a delivery and an invoice are three records, and each has its own number."
      ],
      checks: [
        "**Payment terms:** When the customer must pay, for example 30 days after the invoice.",
        "**Credit limit:** How much a customer may owe you at once.",
        "**Accounts receivable:** The money that customers still owe.",
        "**Credit memo:** A document that reduces or cancels an invoice."
      ],
      next: [
        { q: "Customers pay late. Where do you look?", a: "At the start, not at the end. I take ten late invoices and go back step by step. Was the bill sent on time, was it correct, did it have the customer's order number? If half of them had a mistake, more reminders won't help. We fix the order entry first." },
        { q: "What has to connect to the CRM?", a: "The sold deal must become an order without typing it again: customer, products, price and terms. And the CRM should show back if the order shipped and if the bill is paid. So sales people don't call somebody with an open dispute to sell more." },
        { q: "A payment of $1,500 arrives without a number.", a: "I look for open invoices of that customer that add up to $1,500, for example 640 and 860. If I find one clear match, I use it. If there are two, I ask the customer. I don't put it on the oldest bill by guess, because then the reminder goes out for the wrong one." },
        { q: "How do you test this process before a go-live?", a: "With real cases from start to end: a normal order, a partial delivery, a return, an order on hold and a payment that's too small. The people who do the work run them, and finance checks that the totals agree in the ledger." }
      ],
      q: "Walk me through the order to cash process.",
      a: "It starts when a customer orders and ends when the money is in the books. I'll take an example. A customer orders ten chairs at eighty dollars. Sales enters the order with the price, the address and the payment terms. Then the system checks the credit. If the customer already owes too much, the order waits until somebody releases it. Next, the warehouse picks and ships. Say only eight chairs are in stock, so eight go out now. The invoice should then be for eight chairs, six hundred and forty dollars, and not for ten. The customer pays after thirty days, and finance matches the payment with that invoice. If nothing comes, somebody sends a reminder or calls. At the end, the sale, the open bills and the cash must agree with the general ledger. Most problems start early, with a wrong price or address, but people see them late, when the customer doesn't pay. So when payments are slow, I look at the first steps before I write more reminders.",
      short: "It starts with a customer's order and ends when the money is in the books. Sales enters the order with price and terms. The system checks the credit, and may put the order on hold. The warehouse ships, and the invoice goes out for what was shipped. The customer pays, and finance matches the payment with the invoice, or sends a reminder. Most problems start early, for example with a wrong price.",
      points: ["**Order and credit check.** Price, address and terms are right, and the customer may buy on account.", "**Ship, then bill.** The invoice is for what was shipped.", "**Payment and match.** Money comes in, and finance links it to the invoice.", "**Collect and book.** Reminders for late bills, and totals that agree with the ledger.", "**Look early.** Late payment often starts with a mistake in the order."],
      basis: "know", s: "g3-o2c g3-hold g3-inv g3-pay" }
  ]);
})();
