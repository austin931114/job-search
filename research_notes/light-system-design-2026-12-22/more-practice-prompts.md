# 12 more practice prompts for light system design

Checked on 2026-12-22. These go with the [main guide](../../research/20-light-system-design-2026-12-22.md), which has ten longer prompts. Do those first.

All 12 are invented, and so are the volumes. Give yourself 10 minutes each: ask, trace one record, draw, break it, choose. Then read the answer. Each tag and its evidence follow the topic it practices.

| Prompt | Practices | Tag and evidence |
|---|---|---|
| [1. Overdue notices](#1-overdue-notices) | [Starting simple](../../research/20-light-system-design-2026-12-22.md#2-how-interviewers-grade) | More important. Employer guides. |
| [2. Hotel complaints](#2-hotel-complaints) | [The answer structure](../../research/20-light-system-design-2026-12-22.md#1-the-answer-structure) | More important. Employer guides and candidate reports. |
| [3. Won deals to projects](#3-won-deals-to-projects) | [CRM integration](../../research/20-light-system-design-2026-12-22.md#3-integrate-a-customers-crm-with-a-product) | More important. 63% of target postings ask for integrations. |
| [4. Museum members](#4-museum-members) | [Two-system sync](../../research/20-light-system-design-2026-12-22.md#4-sync-data-between-two-systems) | More important, on thin evidence: one candidate report. |
| [5. Blood donor bookings](#5-blood-donor-bookings) | [Webhooks and queues](../../research/20-light-system-design-2026-12-22.md#5-event-driven-pipeline-with-webhooks-and-queues) | Less important. 7% of target postings. |
| [6. Inspection photos](#6-inspection-photos) | [Queues](../../research/20-light-system-design-2026-12-22.md#7-queues) | More important. One employer guide, and inference. |
| [7. Double-counted stock](#7-double-counted-stock) | [Idempotency](../../research/20-light-system-design-2026-12-22.md#10-idempotency) | More important. Two postings spell it out. |
| [8. Tax lookups by 6 p.m.](#8-tax-lookups-by-6-pm) | [Retries](../../research/20-light-system-design-2026-12-22.md#11-retries) | More important. Two postings and one blog account. |
| [9. Three years of payments](#9-three-years-of-payments) | [Rate limits](../../research/20-light-system-design-2026-12-22.md#12-rate-limits) | More important. One posting and one blog account. |
| [10. Live shelf stock](#10-live-shelf-stock) | [Batch versus streaming](../../research/20-light-system-design-2026-12-22.md#9-batch-versus-streaming) | More important as a question. 14% of target postings say "real time". |
| [11. Hotel pages](#11-hotel-pages) | [Caches](../../research/20-light-system-design-2026-12-22.md#8-caches) | Less important. Under 1% of target postings. |
| [12. Insurance wording](#12-insurance-wording) | [Document assistant](../../research/20-light-system-design-2026-12-22.md#6-retrieval-augmented-assistant-over-a-customers-documents) | More important at companies that sell AI. 52% of target postings name LLMs or agents. |

## 1. Overdue notices

**The customer says:** "Our libraries want overdue notices to go out by text message."

**Ask first:** How many a day? What happens if someone gets two? Have members agreed to texts? Say the answers are 2,000 a day, two texts annoy people, and most have agreed.

**Answer:** One morning job is enough. It reads the overdue list, skips anyone who has not agreed or was already texted today, and sends.

```
overdue list --> morning job --> text service --> log of sent texts
                     |
                     +--> failed --> retry at noon --> list for the front desk
```

**If it breaks:** If the text service is down, the noon run tries again. The log stops a second text, even if someone starts the job twice.

**The choice:** One small job over a live system. A notice that comes two hours later does no harm.

## 2. Hotel complaints

**The customer says:** "We have 40 hotels. A complaint should reach the right manager the same day."

**Ask first:** Where do complaints come from, how many, and who acts on them? Say it is a survey tool and a shared mailbox, 600 a day.

**Answer:** Same day means hours, so nothing needs to stream. 600 a day is one every 2.4 minutes, so one worker is enough.

```
survey tool ----+
                +--> save it, --> queue --> sort by hotel, --> manager's task
shared mailbox -+    add an ID              topic, urgency         |
                                                |                  v
                                        unclear --> a person   reminder
                                                               after 4 hours
```

**If it breaks:** If sorting stops, complaints wait in the queue. A complaint sent to the wrong hotel goes back with one click. The same complaint by survey and email is matched on guest and stay. Anything about safety skips the queue and calls the duty manager.

**The choice:** Start with simple rules, and use a model only for what the rules cannot place. Rules miss odd wording, but a manager can see why each item arrived.

## 3. Won deals to projects

**The customer says:** "When we win a deal in HubSpot, a project should appear in our job tool within ten minutes."

**Ask first:** How many deals, and does anything flow back? Say 35 a day, one direction.

**Answer:** HubSpot owns the deal, and the job tool owns the schedule. Check for changes every five minutes, which is 288 checks a day. There is no public address to protect, and it catches up by itself after an outage.

```
timer, every 5 min --> read won deals changed --> map --> job tool: update or
                       since the last check        |      create by deal ID
                                                   +--> rejected --> review list
every night: compare won deals with projects --> fill the gaps
```

**If it breaks:** HubSpot says new or updated records may take a few moments to show up in search ([HubSpot](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm)), so each check looks back ten extra minutes. Repeats do no harm, because the deal ID is the key. A reopened deal flags the project and does not delete it.

**The choice:** A five-minute check over webhooks. If the target became seconds, I would use webhooks and a queue.

## 4. Museum members

**The customer says:** "Our membership system and our email tool never agree. Please sync them both ways."

**Ask first:** Who edits what, and by when must they match? Say staff renew memberships, members change their address and email choices through links in the emails, there are 40,000 members, and next morning is fine.

**Answer:** This is two one-way flows, not one two-way sync. The membership system owns status and expiry date. The email tool owns the address and the opt-out.

```
membership system --(status, expiry)-----> nightly job --> email tool
membership system <-- nightly job <--(address, opt-out)--- email tool
both jobs use a link table: member ID, subscriber ID, last values sent
```

**If it breaks:** A couple shares one email address, so link by member ID, not by email. If a job fails, run it again, because each run compares the full list. At 100 records a call, that is 400 calls.

**The choice:** Nightly over live, because the target is the next morning. The opt-out is safe at once, because the tool that sends the email owns it.

## 5. Blood donor bookings

**The customer says:** "When a booking changes, the donor needs a reminder and the staff rota must update."

**Ask first:** Can the booking system call us, and how many changes a day? Say it sends webhooks, 9,000 a day.

**Answer:** That is about one every ten seconds, so volume is not the problem. Lost and repeated messages are.

```
booking --> receiver: check --> queue --> worker: skip seen --> reminders
system      signature, save,              IDs, fetch the    --> staff rota
            reply                         current booking
                                             |
                                             +--> failing --> side queue --> alert
every hour: ask "what changed since?" --> same queue
```

**If it breaks:** A booking moves twice in a minute, so the worker fetches the current one and sends only the latest time. After two hours down, it skips reminders for appointments that have passed. Each reminder has its own key (booking, time, type), so nobody gets two.

**The choice:** Fetch the booking each time and do not trust the message. It costs 9,000 extra calls a day and keeps the times right.

## 6. Inspection photos

**The customer says:** "Inspectors upload 12,000 photos between 4 and 6 p.m. Each takes 4 seconds to check. They should not have to wait."

**Ask first:** How soon do they need the result, and does order matter? Say within a few minutes, and no.

**Answer:** That is 1.67 photos a second. At 4 seconds each, about 6.7 workers are busy on average. Eight workers handle 2 a second.

```
phone --> file storage (the photo)
  |
  +--> queue (its address) --> 8 workers --> results --> "fine" or "retake"
                                  |
                                  +--> failed 3 times --> side queue --> alert
```

**If it breaks:** If uploads double for the last 15 minutes, 1,200 photos pile up and clear 10 minutes after uploads stop. A crashed worker's photo goes back in the line. A photo checked twice overwrites its own result, because results are saved by photo ID.

**The choice:** A queue without strict order. The cost is a rare double check.

## 7. Double-counted stock

**The customer says:** "Our scanners lose signal and send again, and the stock count goes up twice."

**Ask first:** How often, and can the scanner store anything? Say 30,000 scans a day, 2% sent again, and yes. That is 600 wrong counts a day.

**Answer:** The scanner makes an ID at the moment of the scan and keeps it until the server confirms. The server saves the ID and the stock change together, so both happen or neither does.

```
scanner: make scan ID --> API --> one transaction: --> reply "counted"
         keep the scan            save the ID,
                                  change the stock
same ID again ----------> API --> already saved -----> same reply, no change
```

**If it breaks:** Two identical boxes get two IDs, so both count. A scanner that was offline all day sends its scans later, and repeats still do no harm. Old mistakes need a physical count, not a guess.

**The choice:** Keep a table of scan IDs. It grows by about 11 million rows a year, so delete IDs after 90 days, longer than any scanner stays offline.

## 8. Tax lookups by 6 p.m.

**The customer says:** "8,000 invoices each need a tax lookup before 6 p.m. The tax service times out on 3% of calls."

**Ask first:** How long does a call take, and does a lookup change anything? Say one second, and no.

**Answer:** Four workers finish in about 33 minutes. About 240 calls fail the first time. If failures are independent, about 7 fail twice and almost none three times. An outage is not independent, so plan for one too.

```
invoices --> queue --> 4 workers --> tax service (5-second limit)
                          |
                          +--> timeout --> wait about 1, 2, then 4 seconds,
                          |                plus a random part --> try again
                          +--> still failing --> side list --> 5 p.m. report
```

**If it breaks:** After 20 failures in a row, pause and test with one call a minute. A bad address is not retried. It goes to finance.

**The choice:** Start at 3 p.m., not 5:30. Spare time helps more than extra retries.

## 9. Three years of payments

**The customer says:** "Our accountant wants three years of Stripe payments in a database by tomorrow."

**Ask first:** How many, and is this once or every year? Say 500,000, once. Assume 100 payments a page, half a second a call, and that each page needs the one before it.

**Answer:** That is 5,000 calls, or about 42 minutes with one reader. That is fast enough, so stop there. It uses 2 calls a second out of the 25 allowed for one endpoint ([Stripe](https://docs.stripe.com/rate-limits)), so the live shop keeps its room.

```
reader --> Stripe list --> raw files --> load by --> database
  |        (100 a page)                  payment ID     |
  +--> saves its place                                  v
       after every page              check count and total for each month
```

**If it breaks:** After a crash, the reader restarts from the saved page. Loading by payment ID makes repeats harmless. Run the last month again to catch refunds made during the load.

**The choice:** One slow reader over three fast ones. Three would take about 14 minutes, and nobody needs that. If they want this often, ask about Stripe's own export products, which it suggests for heavy analysis ([Stripe](https://docs.stripe.com/rate-limits)).

## 10. Live shelf stock

**The customer says:** "We have 60 grocery stores and want a real-time stock page."

**Ask first:** What will someone do with it, and how often does the till system send data? Say store managers reorder twice a day, and the tills export a file every 15 minutes.

**Answer:** The source sets the floor, so nothing can be fresher than 15 minutes. Load each file as it lands and show "as of 2:45 p.m." on the page. That is 5,760 small files a day.

```
tills --> file every 15 min --> loader: skip --> sales --> stock page,
                                files seen                  "as of" time
                                                               ^
overnight: warehouse count --> correct the numbers ------------+
```

**If it breaks:** If a store's file is missing, mark that store as out of date. Do not show zero sales. A file sent twice is caught by file name and sale ID.

**The choice:** Files every 15 minutes over streaming. You cannot promise "2 left on the shelf". If they want that, the tills have to change first.

## 11. Hotel pages

**The customer says:** "Our site shows 900 hotels and gets 20,000 views a day. The partner charges us for every lookup."

**Ask first:** What changes, and how wrong can it be? Say descriptions rarely change, and prices change often and must be right at booking.

**Answer:** Keep descriptions for a day. That is at most 900 lookups a day instead of 20,000. Fetch prices live. An average hotel gets about 22 views a day, so a ten-minute copy of its price would rarely be used twice.

```
page --> cache, by hotel ID --> found --> show
              |
              +--> not found --> partner --> keep 24 hours --> show
price ------> partner, 2-second limit --> too slow --> show "check price"
booking ----> always a fresh price
```

**If it breaks:** If the partner is down, keep showing old descriptions for up to 7 days and hide prices. After the cache is wiped, refill at 5 lookups a second, which takes 3 minutes.

**The choice:** Cache the text and not the price. The page is a little slower, but nobody books at an old price. If a few hotels get most of the views, cache prices for those only.

## 12. Insurance wording

**The customer says:** "Claims handlers should be able to ask questions over our 9,000 policy documents."

**Ask first:** Who may see what, and which version counts? Say two teams must not see each other's files, and the wording in force on the date of the loss is the one that counts.

**Answer:** The newest document is often the wrong one. So the loss date and the team are strict filters in the search, not hints to the model.

```
documents --> read, split --> add policy number, dates, team --> search index
                                                                      |
question + claim number --> look up loss date and team --> search with filters
                                                                      |
          answer with the clause and a link <-- model <-- best passages
          nothing good found --> "not found, ask the policy desk"
```

**Test it:** 100 questions from the handlers, 15 of them with no answer in the documents. Agree on the pass mark before launch. Allow no answer that shows the other team's files.

**If it breaks:** Show the policy dates beside every answer, so a wrong version is easy to spot. List the files that could not be read. When a handler changes teams, update access within the hour, and check the most sensitive files live.

**The choice:** The assistant finds and quotes clauses. It does not decide claims. Handlers still read the clause, but one wrong answer cannot deny a claim.
