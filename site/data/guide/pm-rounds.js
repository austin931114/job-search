// Study guide sections for program, TPM, project controls, implementation and capital projects rounds,
// written 2026-12-23 from research_notes/Program and supply question bank/ (coverage-pm-controls.md gaps G1, G2, G3, G9, G10;
// coverage-pm-implementation.md gaps 1, 4 and 6). They link to pm.js sections by title instead of repeating them.
// The change log is research_notes/Program and supply question bank/applied-pm-rounds.md.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "pm-sysdesign",
    "title": "TPM system design: nine worked prompts",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning",
      "design"
    ],
    "order": 16,
    "from": "research_notes/Program and supply question bank/coverage-pm-controls.md#G1",
    "sub": "For TPM loops at Google, Meta, Microsoft and others: design a product's backend, then answer what fails, how fast it is and how you roll back.",
    "summary": [
      "TPM design rounds give a product prompt, then push on three things: what fails, how fast it is, and how you roll back.",
      "Nine kinds of prompt cover the reports: count events once, sell a scarce item once, a feed, alerts that lead to action, control logic with priorities, a filter with human review, an ad auction, live video, and an app store with its tables.",
      "Use the same frame each time: ask, size it, draw the main path, break it, choose, then ship it as a program.",
      "The building blocks (queues, idempotency, caches, go-live) are explained in the design round guide; this section applies them to the reported prompts.",
      "More important for TPM jobs. Can skip for capital projects and controls jobs unless the posting asks for system design."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you approach a system design question as a TPM?",
        "p": "I start with who uses it, how many, and what must never go wrong, and I put rough numbers on the load. I draw the main path: client, API, a queue or database, and the store that answers reads. Then I say where it fails and what the user sees. I name my trade-off, and I finish with the launch: a small share first, one number to watch, a way back, and owners.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I ask four or five questions first: who uses it, how many, what must never go wrong, and how fresh the data must be.",
          "I size it in one line: users, events per second at peak, and data per day.",
          "I draw the main path, then pick the two places where it fails worst and say what the user sees.",
          "I name the trade-off I chose and the one I turned down, such as slightly stale search for speed while bookings use the main database.",
          "I ship it as a program: phases, a number to watch at launch, a way back, and who owns what."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Two people want the last seat. How do you stop a double sale?** One database transaction marks the seat held, with an end time, only if it is still free. If no row changed, someone else got it.",
          "**The payment went through but the confirm step failed. What now?** The client retries safely with the same idempotency key, an id that stops a second charge. A reconciliation job then finishes or refunds half-done bookings.",
          "**Your feed's ranking service is down. What does the user see?** Recent posts from followed accounts, sorted by time. The feed is worse, but it loads.",
          "**Where should three idle elevators wait in a 15-floor building?** Floors 3, 8 and 13 if calls are even, so no call is more than 2 floors away. In the morning, two wait at the lobby.",
          "**How do rollbacks work in a global deployment system?** Keep the last good version and deploy it like a release. Add new database columns first and remove old ones in a later release, so the old version still works."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Ending the answer once the diagram is drawn. TPMs are graded on shipping it: phases, the launch number, the way back and the owners. Engineers often skip this part.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The phone app counts the listen at 30 seconds.\" A bad app version can break that rule, and old versions stay in use for months. The server should decide from the progress events.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The bookings read from the cache too, because it is fast.\" Stale search is fine, but a stale booking is not. Keep the booking path on the main database.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets this round",
        "tier": "more",
        "p": "Sixteen dated reports from 2024 to 2026 ask TPMs to design a product system, at Google, Meta, Microsoft, Netflix, Capital One and Snowflake among others. Interviewers want structure and trade-offs, not code: one Netflix TPM screen asked for trade-off reasoning instead of pseudocode. Prompts 1 to 5 are the kinds asked more than once. Prompts 6 to 9 are four prompts reported once each: an ad filter (Google), an ad exchange and live streaming (Meta), and an app store (Snowflake). They are tagged Less important; learn the one closest to the company you are meeting. Learn this for TPM jobs. For capital projects, controls and IT project manager jobs it can be skipped unless the posting asks for system design."
      },
      {
        "part": "deep",
        "h": "The frame for every prompt",
        "tier": "more",
        "ol": [
          "**Ask.** Who uses it, how many, what must never go wrong, and how fresh the data must be. Four or five questions, then start. The design round guide's topic Questions that change the design: ask eight, then start has the full list.",
          "**Size it.** One line of numbers: users, events per second at peak, data per day. See Numbers: size, load, cost and value in the same guide.",
          "**Draw the main path.** Client, API, a queue or a database, the workers, and the store that answers reads.",
          "**Break it.** Pick the two places where it fails worst and say what the user sees.",
          "**Choose.** Name the trade-off you made and the one you turned down.",
          "**Ship it as a TPM.** Phases, the number you watch at launch, the way back, and who owns what. Engineers often skip this part; TPMs are graded on it."
        ]
      },
      {
        "part": "deep",
        "h": "Prompt 1: count each event once",
        "tier": "more",
        "p": "Reported prompts: count a listen once a user passes 30 seconds of audio (Google), and a streaming pipeline for viewing metrics that loses no data during traffic spikes (Google)."
      },
      {
        "part": "deep",
        "code": "phone app     sends progress events, each with an event id and the time it happened\ningest API    checks the request, writes it to a durable log, answers 'received'\ndurable log   (for example Kafka or Kinesis) keeps every event for days\nstream job    drops repeats by event id, applies the 30-second rule, counts by event time\ncounts table  what dashboards and royalty reports read\nnightly batch recounts from the raw log and compares with the stream's counts"
      },
      {
        "part": "deep",
        "ul": [
          "**Why a log in the middle.** A spike fills the log, not the database, and the workers catch up later. Nothing stored in the log is lost.",
          "**Once, not twice.** Phones retry when the network drops, so the same event can arrive twice. Each event carries an id, and the job counts an id once. The design round guide explains this in Idempotency: twice has the same effect as once.",
          "**Event time, not arrival time.** A phone offline on a plane sends its events hours later. Count them by when they happened. A watermark is the job's marker that event time has reached a point, so it can close a window; events that arrive later go to a correction step.",
          "**Where the rule lives.** The server decides that a listen passed 30 seconds, from the progress events. A rule inside the app can be broken by a bad app version, and old versions stay in use for months."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 1",
        "tier": "more",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "A worker crashes. Do you lose counts?",
              "No. It restarts from the last position it saved in the log, and repeats are dropped by event id."
            ],
            [
              "How fast is the count?",
              "The live number is seconds behind and close. The official number, the one used for payments, comes from the nightly recount. Say which number each user sees."
            ],
            [
              "You change the 30-second rule. How do you roll back?",
              "Run the new rule beside the old one on the same events for a week, compare, then switch. Keep the raw events, so either rule can be recomputed."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Prompt 2: sell a scarce item once",
        "tier": "more",
        "p": "Reported prompts: an airline booking system (Google phone screen), a travel website (Meta onsite) and a shopping platform (Capital One). The core problem is the same: two people want the last seat or the last item."
      },
      {
        "part": "deep",
        "ol": [
          "**Search** reads a copy, from a cache or a read replica. It may be a few seconds old, which is fine for browsing.",
          "**Hold.** When a user picks a seat, one database transaction marks it held, with an end time, only if it is still free: `UPDATE seats SET status = 'held', held_until = now() + interval '15 minutes' WHERE id = 42 AND status = 'free'`. If no row changed, someone else got it. A row lock (`SELECT ... FOR UPDATE`) does the same job: other transactions that try to change that row wait until this one ends.",
          "**Pay** with an idempotency key, so a retry after a timeout cannot charge twice.",
          "**Confirm.** Mark the seat sold and send the ticket. If the hold ran out during payment, check the seat again before charging.",
          "**Clean up.** A small job frees holds that ran out."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 2",
        "tier": "more",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "The payment went through but the confirm step failed.",
              "The idempotency key lets the client retry safely. A reconciliation job compares payments with bookings every few minutes and finishes or refunds the half-done ones."
            ],
            [
              "The airline's own system is slow or down.",
              "Show the booking as pending, retry with the same key, and confirm by email when it answers. Do not tell the user it is booked before it is."
            ],
            [
              "Search is slow at peak.",
              "Serve search from the cache and keep the booking path on the main database. Stale search is fine; a stale booking is not."
            ],
            [
              "How do you roll out a new booking flow?",
              "Behind a feature flag, to 1 percent of users first, watching failed bookings and payment errors. The flag is the way back."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Prompt 3: a feed or recommendations",
        "tier": "more",
        "p": "Reported prompts: a recommendation based news feed (Microsoft), a recommendation system judged on trade-offs (Netflix), and Instagram (Meta, undated). For photo upload and the home feed, see A social app: posts, follows and the home feed, in the design round guide."
      },
      {
        "part": "deep",
        "ul": [
          "**Write path.** A new post is stored once. Then either copy its id into each follower's feed list now (fan-out on write: fast reads, heavy writes), or build the feed when the user opens the app (fan-out on read: light writes, slower reads). Most designs mix them: copy for most accounts, and pull at read time for accounts with millions of followers.",
          "**Ranking in stages.** Gather a few thousand candidates, score them with a model, filter (blocked accounts, already seen, policy), then show the top 50. Each stage has a time budget.",
          "**Cache** the first page of each active user's feed, and decide how old it may be. See Caches: keep a copy, and decide how old it may be in the design round guide.",
          "**Measure** more than clicks: hides, reports, time spent and the variety of sources. A model tuned only for clicks drifts toward bait."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 3",
        "tier": "more",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "The ranking service is down.",
              "Fall back to recent posts from followed accounts, sorted by time. The feed is worse, but it loads."
            ],
            [
              "The feed is slow.",
              "Prepare candidates in the background, cache the first page, and cut the number of candidates if the model is the slow stage."
            ],
            [
              "How do you launch a new ranking model?",
              "An A/B test with a holdback group, guardrail numbers such as hides and reports, and a switch back to the old model."
            ],
            [
              "Freshness or cost?",
              "Ask how fresh it must be. A sports score must be fresh; a weekly digest can be built once a night."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Prompt 4: alert on unusual metrics or a failing part, then act",
        "tier": "more",
        "p": "Reported prompts: detect anomalies in system metrics in real time (Google), an anomaly detection solution (Microsoft), monitor hardware health and trigger a physical replacement when a part fails (Microsoft), and replace faulty parts in a data center (Meta, undated)."
      },
      {
        "part": "deep",
        "ol": [
          "**Collect.** Agents on each machine and the server's management controller send health readings: disk errors, memory error counts, fan speed, power supply state, temperature.",
          "**Detect.** Use fixed limits where the limit is known, such as a disk that reports failures. Use a learned band where the normal value moves with the hour and the weekday. AWS CloudWatch, for example, trains on up to two weeks of a metric's history and alarms when the value leaves the band. Leave deploy days out of the training data.",
          "**Decide.** A rule turns signals into one action: watch, drain or replace. Require a signal to last, for example 5 of the last 10 minutes, so one spike does not page anyone.",
          "**Act.** Move the work off the machine first. Then open a ticket with the part number, the rack and slot, and the spare to use. A technician replaces it, the machine is tested, and it goes back into service.",
          "**Close the loop.** Track time from detection to repair, spares used against stock, and vendor return (RMA) rates by part model."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 4",
        "tier": "more",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "Too many false alarms.",
              "Page on what users feel, such as errors and slow responses, and send machine-level signals to a ticket queue. Tune each rule against past incidents."
            ],
            [
              "The detector itself stops.",
              "Alert on missing data: no readings from a rack for 10 minutes is an alert in itself."
            ],
            [
              "A bad batch of disks fails at once.",
              "Cap how many machines may be drained at the same time, so the repair does not take out capacity, and take the failure data to the vendor."
            ],
            [
              "How do you roll out new detection rules?",
              "In shadow mode first: for two weeks they only log what they would have done. Compare with real incidents, then turn them on."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Prompt 5: control logic with priorities, such as elevators",
        "tier": "more",
        "p": "Reported prompts: elevator control software for a 100-story building, then how a hospital differs from a luxury condo (Meta); design an elevator (Microsoft onsite); and, with three idle cars in 15 floors, where should they wait (Microsoft, date not confirmed)."
      },
      {
        "part": "deep",
        "ul": [
          "**Ask first.** How many cars, how many people at the morning peak, which floors are busy, and what must never happen.",
          "**Two layers.** Each car's own controller keeps it safe: doors, speed, brakes. The dispatcher only decides which car answers which call. If the dispatcher fails, the cars still run in a simple mode.",
          "**Dispatch.** For each hall call, pick the car with the shortest estimated time to arrive, counting its distance, its direction and the stops it already has.",
          "**Big buildings.** In 100 stories, split the cars into zones: some serve the low floors, others run express to a sky lobby. Destination dispatch asks riders for their floor in the lobby and groups them by destination, so each car makes fewer stops.",
          "**Priorities.** A priority call jumps the queue: fire service, a hospital emergency, a service car run with a key."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: where three idle cars should wait",
        "tier": "less",
        "code": "Building: 15 floors, 3 cars, calls spread evenly over the floors.\nSplit the floors into three zones of 5: floors 1-5, 6-10 and 11-15.\nPark each car in the middle of its zone: floors 3, 8 and 13.\nThe farthest any call is from the nearest idle car: 2 floors.\n\nMorning, when most calls start at the lobby:\npark two cars at floor 1 and one at floor 8.\nThe best floors change with the hour, so learn them from the call history."
      },
      {
        "part": "deep",
        "h": "Hospital or luxury condo",
        "tier": "more",
        "table": {
          "head": [
            "",
            "Hospital",
            "Luxury condo"
          ],
          "rows": [
            [
              "What matters most",
              "Patients and staff get there fast, and a bed fits in the car",
              "A short wait and privacy"
            ],
            [
              "Priorities",
              "Emergency and service-key calls jump the queue; some cars are kept for staff and beds",
              "Few beyond fire service"
            ],
            [
              "Access",
              "Badges for clinical floors; visitors kept to public floors",
              "A key card sends a resident only to their own floor"
            ],
            [
              "When power fails",
              "Keep a bed-sized car on backup power",
              "Keep one car on backup power and tell residents"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 5",
        "tier": "more",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "One car breaks down.",
              "The dispatcher drops it from the plan and spreads calls over the rest. Waits get longer; no call is lost."
            ],
            [
              "How fast must the dispatcher decide?",
              "Well under a second per call, so it runs in the building, not in a far data center."
            ],
            [
              "How do you ship a new dispatch algorithm?",
              "Test it in a simulator on recorded call traffic, then on one bank of cars at a quiet hour, with a switch back to the old one."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Prompt 6: block election ads from foreign actors, with a model and reviewers",
        "tier": "less",
        "p": "Reported prompt: propose an ad filtering engine that uses predictive models to block foreign election interference (Google, 2026). The model is the easy part to name. The design is what happens around it: the rules, the review queue, what a wrong block costs, the appeals, and the labels that train the next model."
      },
      {
        "part": "deep",
        "code": "Ask first: which elections and countries, which ad formats, and what the policy blocks.\nIn the US, federal law bars foreign nationals from spending in connection with any election,\nand Google lets only advertisers who complete election ads verification run US election ads.\nIn the EU, Google (September 2025) and Meta (October 2025) stopped political ads\nin response to the EU's political advertising regulation.\n\nAssumed numbers\n  new or changed ads      2,000,000 a day = about 23 a second, so review need not be instant\n  sent to review          2% of them = 40,000 ads a day\n  one reviewer            400 ads a day\n  reviewers needed        40,000 / 400 = 100 a day\n                          (at 1%, 50 reviewers, but more bad ads slip through)"
      },
      {
        "part": "deep",
        "code": "ad submitted     the ad, the advertiser account, how it pays, where it signs in from\nrules first      an election ad from an advertiser who is not verified: blocked, no model needed\nmodel scores     is it an election ad, and how likely is the advertiser foreign or fake\n                 (account age, payment country, linked accounts, the ad's text and images)\nthree bands      high score: blocked, and the advertiser is told why\n                 middle: held for a reviewer before it can run\n                 low: approved\nreview queue     sorted by risk and by how soon the election is, with the model's reasons shown\nlabels           every reviewer decision trains the next model\nappeals          a second reviewer, not the first; an overturned block is a label too\nserving          the ad server serves only ads whose status is approved"
      },
      {
        "part": "deep",
        "ul": [
          "**Rules before the model.** Where a rule is certain, such as a missing verification, use the rule. The model is for the cases a rule cannot decide.",
          "**Set the threshold by what a mistake costs.** A higher threshold blocks fewer ads, good and bad; a lower one catches more and also blocks more legitimate ads. Here a wrong block can silence a real candidate days before a vote, and a miss lets a foreign ad run. So the band that blocks on its own is narrow, and the band that goes to people is wide. The two numbers for this trade are precision, the share of blocked ads that should be blocked, and recall, the share of bad ads that get blocked.",
          "**Measure the misses.** Nobody reviews approved ads, so a model can look perfect while it misses. Each day reviewers check a random sample of approved ads, for example 1,000, to estimate what slips through.",
          "**A person decides the hard cases.** The design round guide covers this in Safe actions: limits in code, and a person who approves, and in How do you know that the AI works: test sets and graders."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 6",
        "tier": "less",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "The model service is down.",
              "Election ads wait in the queue and show as under review; nothing unchecked runs. Ads with no political content take the normal path, so most advertisers see no change."
            ],
            [
              "How fast must it be?",
              "Minutes, not milliseconds: the check runs when an ad is submitted, before it can serve. Serving only reads the stored status. Promise advertisers a review time, such as within a day, and staff for it."
            ],
            [
              "Reviewers fall behind in the last week before an election.",
              "Volume rises as the vote gets near, so plan reviewer numbers from the election calendar, sort the queue by spend and reach, and train extra reviewers before that week, not during it."
            ],
            [
              "The bad actors change their wording.",
              "The random sample and the appeals show the drift. Retrain on the new labels on a fixed cycle, and add rules for patterns reviewers find, such as many new accounts paying with the same card."
            ],
            [
              "How do you roll out a new model?",
              "Shadow mode first: it scores real ads for two weeks without acting, and you compare its calls with the reviewers'. Then let it act in one country, keep the old model ready, and keep the thresholds as settings you can change without a release."
            ],
            [
              "An advertiser says the block was wrong.",
              "The appeal goes to a second reviewer, who sees the model's reasons. Overturned blocks go into training and show where the threshold blocks too much."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Ship prompt 6 as a TPM",
        "tier": "less",
        "ul": [
          "**Teams.** Policy, which defines an election ad and a foreign actor; legal; the machine learning team; review operations; ads serving; the advertiser tools that show a block and take an appeal; and reviewers for each language.",
          "**Milestones.** Policy signed; a labelled set of past ads; the model meets its precision and recall targets on that set; two weeks in shadow mode; live in one country; live everywhere well before the first election date, which does not move.",
          "**Launch risks.** Blocking a real candidate, too few reviewers in the final weeks, languages with no trained reviewers, an appeals backlog, and bad actors who adapt after launch. Give each an owner and a number to watch: queue age, the share of appeals that win, and the miss rate from the random sample."
        ]
      },
      {
        "part": "deep",
        "h": "Prompt 7: a programmatic ad exchange",
        "tier": "less",
        "p": "Reported prompt: build a programmatic ad exchange platform (Meta, 2026). An exchange runs an auction each time a page or an app has an ad slot to fill. It sends a bid request to buyers, waits a fixed time, picks a winner and returns the ad. OpenRTB, the IAB Tech Lab standard, defines these messages, so name it: it shows you know the field."
      },
      {
        "part": "deep",
        "code": "Assumed numbers\n  ad requests at peak         100,000 a second\n  buyers asked per request    10\n  bid requests sent           100,000 x 10 = 1,000,000 a second\n  at about 1 KB each          about 1 GB a second, or 8 Gbit/s, going out\n\nLatency budget, for a page that waits 200 ms for its ad (assumed)\n  receive the request, add user data and the floor price      10 ms\n  wait for bids: tmax (the spec's example request uses 120)   120 ms\n  run the auction, build the response                          10 ms\n  network to and from the page                                 60 ms\n  total                                                       200 ms\n\nLogs, with the average at about half the peak\n  50,000 x 86,400 = 4.32 billion auctions a day\n  at 500 bytes a row, about 2.2 TB a day\n  all 10 bids of each auction: 43.2 billion rows a day, so keep bid rows short"
      },
      {
        "part": "deep",
        "code": "page or app     asks for an ad: the slot, the page, the device, the user's consent signals\nexchange edge   checks the request, drops invalid traffic, adds the floor price\nfan out         sends a bid request to each buyer at once, with tmax\nbuyers          answer with a bid and the ad, or with no bid (an empty HTTP 204)\nauction         drops late bids and bids under the floor, picks the highest\nresponse        the winning ad goes back to the page\nnotices         a win notice to the winner (nurl), then a billing notice\n                when the ad becomes billable (burl)\nlog             each auction and its bids to a durable log, then to the warehouse\nbilling         counts each billable ad once, invoices buyers, pays publishers"
      },
      {
        "part": "deep",
        "ul": [
          "**One auction, from the spec's own example.** The floor is $0.85 CPM, meaning per thousand ads shown. Bids come in at $1.00, $0.90 and $0.80. The $0.80 bid is under the floor. In a first price auction (`at` = 1), the $1.00 bid wins and pays $1.00. In the spec's second price illustration (`at` = 2, second price plus), it pays the second-best price plus $0.01: $0.91.",
          "**The wait is a setting.** `tmax` is the time the exchange allows for bids, network included. Bids that arrive later are dropped, and the auction goes ahead without them.",
          "**A win is not yet a bill.** The spec keeps the win notice apart from the billing notice, because an ad that won may never be shown. Bill on the billing event, and count each one once by its id: see Idempotency: twice has the same effect as once in the design round guide.",
          "**The logs are the money.** Write each auction to a durable log before anything else reads it, as in Queues: let the sender finish before the receiver starts. Billing, buyer reports and fraud checks all read from it."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 7",
        "tier": "less",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "A buyer is slow or down.",
              "The auction does not wait past tmax; its bids are dropped and the others compete. Track each buyer's timeout rate, and send fewer requests to one that times out often."
            ],
            [
              "The exchange is too slow.",
              "Go through the budget line by line. The bid wait is the largest part, and it is a setting. Keep user and floor data in memory near the edge, run in several regions close to the pages, and watch the slowest 1 percent of requests, not the average."
            ],
            [
              "Billing does not match the buyer's numbers.",
              "Count billable events once each by event id, then compare counts with each buyer every day, as in Prove that two systems agree: matching and reconciliation in the design round guide."
            ],
            [
              "A whole region fails.",
              "Pages time out and show a backup ad, and new requests go to the next region. Lost auctions are lost revenue, not lost data; the logs of the auctions that did happen must never be lost."
            ],
            [
              "How do you change the auction, for example to first price?",
              "Tell buyers first, because it changes how they bid. Then run it as an A/B test on 1 percent of traffic. Watch revenue per thousand requests, the share of slots filled, the timeout rate and buyer complaints, then widen it or switch back."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Ship prompt 7 as a TPM",
        "tier": "less",
        "ul": [
          "**Teams.** The auction and serving team, buyer integrations, publisher integrations (the app kit and the page tags), data and billing, ad quality and invalid traffic, privacy and legal for consent rules, and finance for invoices and payouts.",
          "**Milestones.** The bid request format agreed with the first buyers, meaning which OpenRTB version and which extras; tests with two buyers against a test endpoint; shadow traffic, real requests with no ad shown and no win notice; 1 percent live; billing matched with buyers for several weeks before the first invoice; then all traffic.",
          "**Launch risks.** Latency that makes pages time out, billing gaps with buyers, buyers not ready on the date, invalid traffic, and privacy rules that differ by country. The numbers to watch: timeout rate, fill rate and the billing gap."
        ]
      },
      {
        "part": "deep",
        "h": "Prompt 8: live streaming for audio and video",
        "tier": "less",
        "p": "Reported prompt: design a live streaming platform for audio and video (Meta, 2026). Three steps carry the design. Ingest takes in the broadcaster's stream. Transcoding turns it into several qualities. Delivery sends short segments of each quality to every viewer through a CDN, a network of caches near the viewers."
      },
      {
        "part": "deep",
        "code": "Assumed numbers\n  live broadcasts at peak      10,000\n  viewers at peak              2,000,000\n  source stream                6 Mbit/s each: 10,000 x 6 = 60 Gbit/s coming in\n\nLadder, three rows from Apple's example list of video variants\n  1920 x 1080    6,000 kbit/s\n  1280 x 720     3,000 kbit/s\n   640 x 360       365 kbit/s\n  plus an audio track\n  3 video encodes x 10,000 broadcasts = 30,000 encodes running at once\n\nDelivery\n  2,000,000 viewers x 3 Mbit/s average (assumed) = 6 Tbit/s, about 2.7 PB an hour\n  only a CDN can serve that; the origin must not\n\nHow far behind live, with 6-second segments\n  a player should not start less than 3 target durations from the end\n  of a live playlist: 3 x 6 = 18 seconds or more, plus encoding and delivery"
      },
      {
        "part": "deep",
        "code": "broadcaster app   sends one stream with its stream key, over RTMPS or SRT\ningest point      the nearest one; checks the key, passes the stream on\ntranscoder        makes the ladder, with a key frame every 2 seconds\npackager          cuts each rendition into 6-second segments and updates its playlist;\n                  a multivariant playlist lists the renditions\norigin            holds the newest segments and playlists, and saves them for replay\nCDN               caches segments near viewers, so few requests reach the origin\nplayer            picks a rendition by its measured bandwidth (adaptive bitrate),\n                  re-reads the playlist, keeps a few segments in its buffer\nbeside it         chat, viewer counts, moderation, recordings"
      },
      {
        "part": "deep",
        "ul": [
          "**Delay behind live is a choice with a price.** Standard segments are easy to cache and leave viewers 18 seconds or more behind; Amazon's IVS guide says a traditional stream may be up to 30 seconds behind. Low-latency HLS splits segments into parts, and Apple recommends parts of one second. Amazon IVS, a managed service, says its channels can deliver under 5 seconds and its real-time stages under 300 ms. Ask what the product needs: a concert can be 20 seconds behind, a live quiz cannot.",
          "**Segments are files, so the CDN does the heavy work.** A segment never changes once written, so it can be cached for a long time. A live playlist changes every few seconds, so cache it only briefly. The design round guide covers this in A web app that stays up: the standard cloud picture and Caches: keep a copy, and decide how old it may be.",
          "**Transcoding is the biggest compute bill.** One way to save is to give the full ladder only to broadcasts with enough viewers and to pass small ones through at one quality. An audio-only broadcast, such as a live talk, needs no video encoding at all.",
          "**Ingest near the broadcaster.** SRT is built for poor networks, with lost packets and changing bandwidth; RTMPS is RTMP over TLS. Offer both."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 8",
        "tier": "less",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "A transcoder crashes mid-stream.",
              "Viewers play on from the segments already in their buffer while a standby takes over the input. For the biggest streams, run two transcoders at once so a crash costs nothing."
            ],
            [
              "The broadcaster's network is poor.",
              "The app lowers its own bit rate, SRT copes with lost packets, and viewers see a short reconnecting screen instead of an error."
            ],
            [
              "One huge event: 2 million viewers on a single stream.",
              "Warm the CDN before it starts, put one cache layer between the edges and the origin so the origin sees few requests, hold a contract with a second CDN, and load test with simulated viewers before the date."
            ],
            [
              "Viewers wait too long for the picture to start.",
              "Measure the time to the first frame. Start on a middle rendition and let adaptive bitrate step up, and keep playlists small and cached at the edge."
            ],
            [
              "How do you roll out a new encoder setting or player version?",
              "On a few percent of streams or players first. Compare rebuffering (the share of watch time spent waiting), start time and errors with the rest. An encoder setting switches back by configuration; a player app goes out in stages, like any app update."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Ship prompt 8 as a TPM",
        "tier": "less",
        "ul": [
          "**Teams.** The broadcaster app, ingest, media processing (transcode and package), CDN and network, player teams for web, iOS, Android and TV, chat, trust and safety for live moderation, data for the quality numbers, and finance for the CDN bill.",
          "**Milestones.** One stream end to end inside the company; delay and rebuffering targets met on test networks; a load test at peak with simulated viewers; CDN contracts sized for the peak; a beta with chosen creators; then the public launch, not on the day of the biggest event.",
          "**Launch risks.** CDN capacity and cost at a big event; live content that breaks policy, where moderation has seconds, not hours; old devices that cannot play some renditions; and a delay target the budget cannot pay for. The numbers to watch: rebuffering, start time, delay behind live and cost per viewer hour."
        ]
      },
      {
        "part": "deep",
        "h": "Prompt 9: an app store, with the database choice",
        "tier": "less",
        "p": "Reported prompt: design an app store, including the database choice, its structure and why (Snowflake, 2026). So spend half the time on the data: the tables, and why each kind of data sits in its store. The design round guide's topic The tables behind an app: keys, links and one rule has the method; this is the app store worked through."
      },
      {
        "part": "deep",
        "code": "Assumed numbers\n  apps                2,000,000\n  users               500,000,000\n  downloads           100,000,000 a day = about 1,157 a second, about 3,500 at a 3x peak\n  average download    50 MB: 100,000,000 x 50 MB = 5 PB a day, a job for a CDN\n  paid downloads      2% = 2,000,000 purchases a day = about 23 a second\n  stored app files    2,000,000 apps x 5 versions x 50 MB = 500 TB in object storage"
      },
      {
        "part": "deep",
        "h": "Which store holds what, and why",
        "tier": "less",
        "table": {
          "head": [
            "Data",
            "Store",
            "Why"
          ],
          "rows": [
            [
              "Developers, apps, versions, releases, purchases, rights to download, reviews",
              "A relational database, such as PostgreSQL",
              "Money and rights need transactions and unique keys, and the rows link to each other. About 23 purchases a second is small for one main database."
            ],
            [
              "Search over names and descriptions",
              "A search index, updated from the database by events",
              "Ranked word search. A database scan with LIKE does not rank and slows down as the catalog grows."
            ],
            [
              "App files, icons and screenshots",
              "Object storage behind a CDN",
              "Large files that never change once uploaded."
            ],
            [
              "Store pages",
              "Cached copies, a few minutes old",
              "The same page is read millions of times."
            ],
            [
              "Download counts, average ratings, top charts",
              "Counted from events in batches",
              "A counter updated on every download in the app's row becomes one row everyone fights over."
            ],
            [
              "Reports for developers",
              "A data warehouse",
              "Large scans by day and country, kept off the main database. Snowflake sells a data warehouse, so this part may draw questions."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "code": "developer     (id, name, payout_id)\napp           (id, developer_id, name, category, price)\napp_version   (id, app_id, version_code, file_key, size, sha256, review_status)\nrelease       (id, app_version_id, track, country, rollout_percent, status)\npurchase      (id, user_id, app_id, price, currency, payment_id UNIQUE, status)\nentitlement   (user_id, app_id) PRIMARY KEY: a user owns an app once\nreview        (user_id, app_id, stars, text) UNIQUE (user_id, app_id): one review each\n\nUpload and release\n  developer uploads a build    the file goes to object storage; a new app_version, in review\n  checks and review            automated scans, then a reviewer queue; approved or rejected\n  release                      a row with a track and a rollout percent, for example 5%\n  catalog and search           an event refreshes the cached page and the search index\n\nGet and download\n  user taps Get                the store checks the entitlement: free, or bought before\n  buy                          payment with an idempotency key; the purchase and the\n                               entitlement are written in one transaction\n  download                     a short-lived signed link to the CDN; the device checks the hash\n  install event                to the event log, for counts, charts and developer reports"
      },
      {
        "part": "deep",
        "h": "Follow-ups on prompt 9",
        "tier": "less",
        "table": {
          "head": [
            "They ask",
            "A short answer"
          ],
          "rows": [
            [
              "Why not one NoSQL store for everything?",
              "The catalog could live in one. But a purchase and its entitlement must be written together, with a unique key on the payment, and a relational database does that directly. The size fits too. If purchases outgrow one database, split them by user id."
            ],
            [
              "A bad update ships.",
              "Staged rollout. Google Play, for example, lets the developer choose the share of users, does not raise it on its own, and after a halt no new users get that version, while users who have it keep it. So the way back is halt, then release a fixed version on top. Watch the crash rate by version at each step."
            ],
            [
              "The payment provider is down.",
              "No entitlement without a confirmed payment. Retry with the same idempotency key, show the purchase as pending, and match payments with purchases every few minutes."
            ],
            [
              "Store pages are slow during a big launch.",
              "Pages come from the cache and the CDN. Only the Get button reaches the main database, through the entitlement check; other reads go to read copies of the database."
            ],
            [
              "Search still shows an app that was removed.",
              "The index is a copy, a few seconds behind. Check the app's status again at download time, so a removed app cannot be installed even while search still lists it."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Ship prompt 9 as a TPM",
        "tier": "less",
        "ul": [
          "**Teams.** The developer console, app review and policy, catalog and storefront, search and ranking, payments and tax, the store app on each device, storage and CDN, fraud, and legal for each country.",
          "**Milestones.** Upload, review and release working for a pilot group of developers; payments in one country; a storefront beta; a download load test at the peak; launch; then more countries one at a time.",
          "**Launch risks.** Payment and tax rules that differ by country; a review backlog when many developers arrive at once; a bad update that reaches everyone, so staged rollout ships on day one; and the CDN bill. The numbers to watch: review queue age, failed purchases and download errors."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a global software deployment system",
        "tier": "more",
        "ol": [
          "**They ask:** Design a system that deploys software to servers in every region. **You say:** A build is stored once, then copied to each region. It goes out in waves: a few servers, one region, then the rest, with a health check and a wait between waves. A failed check stops the rollout on its own.",
          "**Then:** What are the failure cases? **You say:** A bad build, a wave that half finishes, a region the system cannot reach, and the deploy system itself going down. For each, I say what the servers do: keep the old version, stop the wave, or allow a manual path for an urgent fix.",
          "**Then:** What about latency? **You say:** Two kinds. Copying the build across oceans is slow, so each region keeps its own copy. And the waits between waves can stretch a global rollout to days, which is the price of safety: Amazon describes about four or five business days for a typical pipeline to reach all its Regions, and longer waits for its largest or most critical services. An urgent fix, such as a security fix, can have its waits shortened after the most senior engineers review it, and it still goes through every stage.",
          "**Then:** How do rollbacks work? **You say:** Keep the last good version ready and roll back by deploying it, the same way as a release. Database changes go in two steps, add the new column first and remove the old one in a later release, so the old version still works after a rollback."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: elevators, a hospital and idle cars",
        "tier": "more",
        "ol": [
          "**They ask:** Design control software for the elevators in a 100-story building. **You say:** I'd ask about cars, peak traffic and what must never happen, then split it in two: a safety controller in each car and a dispatcher that assigns calls. For 100 floors I'd use zones and a sky lobby.",
          "**Then:** How would a hospital's routing differ from a luxury condo's? **You say:** The hospital adds priorities: emergency calls, bed-sized cars and staff-only access. The condo cares about short waits and privacy, so key cards send residents only to their own floor.",
          "**Then:** With three idle cars in a 15-floor building, where should they wait? **You say:** Spread out so no call is far from a car: floors 3, 8 and 13 if calls are even. In the morning, two at the lobby. Then learn the best floors from the call history."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: one system you built, end to end",
        "tier": "more",
        "ol": [
          "**They ask:** Walk me through the architecture of something you worked on, end to end. **You say:** One system only: who uses it, the path a request takes, where the data lives, and the one number that says it is healthy.",
          "**Then:** Tell me about an outage in it. **You say:** What users saw, how we found out, the cause, the fix, and what we changed so it cannot happen the same way again.",
          "**Then:** Where does the time go when it is slow? **You say:** I'd follow one request through each step with its timing, and name the slowest step and what we did about it.",
          "**Then:** Where are the gaps in its infrastructure? **You say:** The one weak point I'd fix first, such as a single database with no standby or a step with no alarm, what it puts at risk, and what fixing it would take.",
          "**Then:** How would you debug a failure end to end? **You say:** Start from one failed request: who, since when, what changed. Then follow its id through the logs of each part until the step where it went wrong."
        ]
      },
      {
        "part": "deep",
        "p": "The design round guide goes deeper in Your own project as a design answer and in Find the fault in a design: who, since when, what changed, one record. Keep the story to work you may talk about in public."
      },
      {
        "part": "deep",
        "h": "Shortest paths and arrival times",
        "tier": "less",
        "ul": [
          "Reported once (Microsoft, 2026): the graph methods and live data behind an accurate arrival time.",
          "**The graph.** Road segments are edges, and each edge's weight is its travel time now. Dijkstra's algorithm finds the fastest route when no weight is negative, and travel times never are.",
          "**Live data.** Phones and vehicles send positions. Each position is matched to a road segment, and segment speeds are updated every minute or so.",
          "**The estimate.** Add up the segment times along the route. For a segment you will reach in 40 minutes, use the usual speed for that hour and weekday, not the speed right now.",
          "**Keep it right.** Recompute during the trip, and compare each estimate with the real arrival to measure the error."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you approach a system design question as a TPM?** I start by asking who uses it, how many, and what must never go wrong, then I put rough numbers on the load. I draw the main path: client, API, a queue or database, and the store that answers reads. Then I break it on purpose: where does it fail, and what does the user see? I name the trade-off I chose, for example a few seconds of stale search in exchange for speed, while bookings always go to the main database. Last, I treat it as a program: ship it behind a flag to a small share first, watch one number, keep a way back, and say who owns each part."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Idempotency key**: an id sent with a request, so a repeat of the same request has no extra effect.",
          "**Durable log**: a store such as Kafka that keeps events for a set time, often days, in order within each partition, so workers can read them again.",
          "**Event time**: when an event happened, as opposed to when it arrived.",
          "**Watermark**: a marker in a stream that event time has reached a point, so a time window can close.",
          "**Hold**: a reservation with an end time, released if payment does not follow.",
          "**Row lock**: a lock that makes other transactions wait before they change the same row.",
          "**Fan-out on write, fan-out on read**: copy a post into followers' feeds when it is written, or build the feed when it is read.",
          "**Shadow mode**: new logic runs on real data and logs what it would do, without acting.",
          "**Canary**: a release to a small share first, compared with the rest before it goes wider.",
          "**Destination dispatch**: elevator riders enter their floor before boarding, and the system groups them by destination.",
          "**Classification threshold**: the score above which a model's answer counts as yes. Raising it gives fewer false alarms and more misses.",
          "**Precision, recall**: of the ads a model blocks, the share that should be blocked; of the ads that should be blocked, the share it catches.",
          "**Bid request, `tmax`**: the message an exchange sends to buyers, and the time in milliseconds it allows for their bids, network included.",
          "**Floor price, CPM**: the lowest bid the exchange accepts, quoted per thousand ads shown.",
          "**Win notice, billing notice**: the calls an exchange makes when a bid wins, and later when the ad becomes billable.",
          "**Transcode, rendition, ladder**: turn one stream into several qualities; each quality is a rendition, and the set is the ladder.",
          "**Segment, playlist**: a few seconds of media in one file, and the list of segments that the player keeps re-reading.",
          "**Adaptive bitrate**: the player switches rendition as its measured bandwidth changes.",
          "**CDN**: a content delivery network, caches near users that serve files so the origin does not have to.",
          "**Staged rollout**: an update offered to a chosen share of users, raised step by step, and halted if the numbers turn bad.",
          "**Entitlement**: the record that a user may download an app, free or bought."
        ]
      }
    ],
    "check": [
      {
        "q": "Why put a durable log between the ingest API and the counting job?",
        "a": "So a traffic spike fills the log instead of overloading the database, and workers can catch up, or replay after a crash, without losing events."
      },
      {
        "q": "Two users try to book the last seat at the same moment. What stops a double sale?",
        "a": "One database transaction that marks the seat held only if it is still free, by a conditional update or a row lock. The second user's update changes no row, so they are told the seat is gone."
      },
      {
        "q": "How would you roll out new anomaly detection rules?",
        "a": "In shadow mode: they log what they would do for a couple of weeks, you compare with real incidents and tune them, and only then let them page people."
      },
      {
        "q": "An ad filter's model may block election ads on its own. Why keep that band narrow?",
        "a": "Because a wrong block can silence a real candidate days before a vote. Block alone only where a rule is certain or the score is very high, send the middle band to reviewers, and measure misses with a random sample of approved ads."
      },
      {
        "q": "In an ad exchange, a buyer often answers after tmax. What happens?",
        "a": "Its late bids are dropped and the auction goes ahead with the others. The exchange tracks that buyer's timeout rate and sends it fewer requests."
      },
      {
        "q": "With 6-second segments, why is a live viewer at least 18 seconds behind?",
        "a": "A player should not start less than three target durations from the end of a live playlist, so it starts at least 3 x 6 = 18 seconds back, plus the time to encode and deliver."
      },
      {
        "q": "A staged rollout of a bad app update is halted. What happens to users who already have it?",
        "a": "They keep it. A halt only stops new users getting that version, so the way back is a fixed version released on top."
      }
    ],
    "sources": [
      {
        "title": "Google SRE workbook: canary releases",
        "url": "https://sre.google/workbook/canarying-releases/",
        "why": "Releasing to a small share first and comparing it with the rest, behind the deployment chain."
      },
      {
        "title": "Stripe: idempotent requests",
        "url": "https://docs.stripe.com/api/idempotent_requests",
        "why": "How an idempotency key makes a retried payment safe."
      },
      {
        "title": "PostgreSQL documentation: explicit locking",
        "url": "https://www.postgresql.org/docs/current/explicit-locking.html",
        "why": "SELECT FOR UPDATE locks the rows it returns, so other transactions that try to change them wait until it ends."
      },
      {
        "title": "Apache Flink documentation: timely stream processing",
        "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/",
        "why": "Event time against processing time, watermarks, and late elements."
      },
      {
        "title": "Amazon CloudWatch User Guide: using anomaly detection",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html",
        "why": "A band of expected values learned from up to two weeks of history, hourly, daily and weekly patterns, and leaving unusual periods out of training."
      },
      {
        "title": "Google SRE book: monitoring distributed systems",
        "url": "https://sre.google/sre-book/monitoring-distributed-systems/",
        "why": "Alert on symptoms users feel, and keep pages rare and worth acting on."
      },
      {
        "title": "Amazon Builders' Library: caching challenges and strategies",
        "url": "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies",
        "why": "Serving reads from a cache and deciding how stale they may be."
      },
      {
        "title": "MIT OpenCourseWare 6.006, Spring 2020, lecture 13: Dijkstra",
        "url": "https://www.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-13-dijkstra",
        "why": "Dijkstra's single-source shortest paths with non-negative edge weights."
      },
      {
        "title": "IAB Tech Lab: OpenRTB 2.6 specification",
        "url": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md",
        "why": "tmax, the auction types, the floor price in CPM, a no-bid as an empty HTTP 204, the separate win and billing notices, and the floor and price example behind prompt 7."
      },
      {
        "title": "RFC 8216: HTTP Live Streaming",
        "url": "https://www.rfc-editor.org/info/rfc8216/",
        "why": "Segments, playlists and variant streams, and the rule that a live player should not start less than three target durations from the end of the playlist."
      },
      {
        "title": "Apple: HLS authoring specification for Apple devices",
        "url": "https://developer.apple.com/streaming/hls-authoring-specification-for-apple-devices.html",
        "why": "Target durations of 6 seconds, a key frame every two seconds, the example list of video variants, and the recommended one-second part for low-latency HLS."
      },
      {
        "title": "Amazon IVS Low-Latency Streaming User Guide: what is Amazon IVS",
        "url": "https://docs.aws.amazon.com/ivs/latest/LowLatencyUserGuide/what-is.html",
        "why": "RTMP, RTMPS and SRT ingest; under 5 seconds for low latency and under 300 ms for real-time stages, against up to 30 seconds for a traditional stream."
      },
      {
        "title": "Google Machine Learning Crash Course: thresholds and the confusion matrix",
        "url": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
        "why": "A higher threshold gives fewer positives, true and false, and the threshold should reflect which mistake costs more."
      },
      {
        "title": "Google Ads policy: political content",
        "url": "https://support.google.com/adspolicy/answer/6014595",
        "why": "US election ads may run only from advertisers who complete US election ads verification, with a paid-for-by disclosure."
      },
      {
        "title": "FEC: foreign nationals",
        "url": "https://www.fec.gov/help-candidates-and-committees/foreign-nationals/",
        "why": "Federal law bars contributions, expenditures and disbursements by foreign nationals in connection with any US election."
      },
      {
        "title": "Play Console Help: release app updates with staged rollouts",
        "url": "https://support.google.com/googleplay/android-developer/answer/6346149",
        "why": "Choose the share of users; it does not rise on its own; a halt stops new users getting the version, and users who have it keep it."
      },
      {
        "title": "Builders' Library: automating safe, hands-off deployments",
        "url": "https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments",
        "why": "Waves that start with one box, then one Region, a wait after each wave, automatic rollback on an alarm, and about four or five business days for a typical pipeline to reach all Regions (published June 2020)."
      },
      {
        "title": "Apache Kafka: introduction",
        "url": "https://kafka.apache.org/intro",
        "why": "Each topic keeps events for as long as its setting says, and a consumer reads each partition in the order it was written."
      },
      {
        "title": "Google Ads Help: update to Political Content policy (September 2025)",
        "url": "https://support.google.com/adspolicy/answer/16409999",
        "why": "From September 2025, political ads as defined by EU Regulation 2024/900 are restricted in the EU."
      },
      {
        "title": "Meta: ending political, electoral and social issue advertising in the EU",
        "url": "https://about.fb.com/news/2025/07/ending-political-electoral-and-social-issue-advertising-in-the-eu/",
        "why": "From early October 2025, Meta no longer runs political, electoral and social issue ads in the EU, in response to the EU's regulation."
      }
    ]
  },
  {
    "id": "pm-forecast",
    "title": "Cost forecasting, billing and month-end",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost"
    ],
    "order": 17,
    "from": "research_notes/Program and supply question bank/coverage-pm-controls.md#G2",
    "sub": "For project controls and cost roles: turn an estimate into a budget, forecast the final cost bottom-up, check cash flow and billing, price a delay and close the month.",
    "summary": [
      "A budget is the approved plan; a forecast, the estimate at completion (EAC), is today's best estimate of the final cost. Report both and explain the gap.",
      "A bottom-up EAC adds actual cost, open commitments, uncommitted work, escalation, pending change work and the expected cost of the risks left. Check it against the earned value forecasts.",
      "Over and under billing compare what you billed with the revenue earned by percent complete. Both need an explanation.",
      "Delay costs split into time-related costs, paid per week, and one-time costs. Price the extra weeks with the people actually on site then.",
      "More important for project controls and cost jobs; Less important for program manager jobs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "The project is 70 percent complete. How do you forecast the final cost?",
        "p": "I build it bottom-up: actual cost, open commitments, and the work not yet bought, priced today plus escalation. I add pending change work and the expected cost of the risks left, such as retests. I compare that with the budget plus approved and pending changes, and check the gap against the contingency left. Then I test it against the earned value forecasts, which use cost and schedule performance so far, on the same scope.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The bottom-up forecast adds actual cost, open commitments, uncommitted work with escalation, pending change work and the expected cost of the risks left.",
          "The budget side is the original budget plus approved changes, with pending changes shown apart.",
          "I compare the variance with the contingency left, and I report a gap larger than that in the same month, with options.",
          "I check the number against the earned value forecasts on the same scope, so I take pending change work out first.",
          "If my number is lower than the forecast from CPI, the cost efficiency so far, I give the reason or raise it."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is the difference between a budget and a forecast?** The budget is the approved plan and moves only through approved changes. The forecast is today's estimate of the final cost and changes every month.",
          "**How does the forecast cover tests that are not finished?** As a priced risk: the chance a test fails times the cost of a retest, plus rework already known. A 30 percent chance of a $400,000 retest is $120,000.",
          "**How do you price a four-week delay?** Use the weekly cost of the people on site at that time, not the project average. At $30,000 a week, that is $120,000. Add escalation and expediting.",
          "**How do you check the cash flow?** It must add up to the forecast, not the budget. Each large payment must follow its own terms and the schedule date it depends on.",
          "**A subcontractor finished work in March, but the invoice comes in April. What do you do?** Accrue the cost in March, because a cost belongs to the month the work was done. Reverse the accrual when the invoice posts in April."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Being underbilled is safe, because we have not overcharged.\" Underbilling is a warning. Billing is behind, or a cost overrun is not yet in the estimate.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The owner caused the delay, so I take it from contingency.\" Contingency covers the project's own risk. A delay the owner caused is a change request.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Comparing the whole bottom-up forecast with the earned value forecast. The revised budget holds no pending changes, so take pending change work out first or you compare different scopes.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets these questions",
        "tier": "more",
        "p": "Eleven reports from candidates and recruiter guides, five of them dated (2024 to 2026), for project controls, cost and data center construction roles ask how you forecast, bill and close the month. The earned value formulas and the reserve terms are in Budget, earned value and KPIs, and the cost report columns in Change orders and cost reports. This section is the method that uses them. More important for project controls, cost engineer and cost manager jobs; Less important for program manager jobs."
      },
      {
        "part": "deep",
        "h": "Budget or forecast",
        "tier": "more",
        "table": {
          "head": [
            "",
            "Budget",
            "Forecast (EAC)"
          ],
          "rows": [
            [
              "What it is",
              "The approved plan for what the work should cost",
              "Today's best estimate of what the work will cost"
            ],
            [
              "When it changes",
              "Only through approved changes or a new baseline",
              "Every month, as you learn more"
            ],
            [
              "Who owns it",
              "The sponsor or owner approves it",
              "The project team prepares it and stands behind it"
            ],
            [
              "What it answers",
              "What did we agree to spend?",
              "Where will we end up?"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Worked example: build a budget from the estimate",
        "tier": "more",
        "code": "Direct cost from the estimate, by trade\n  Sitework                         $600,000\n  Concrete                       $1,200,000\n  Structural steel                 $900,000\n  Electrical                     $2,400,000\n  Mechanical                     $2,100,000\n  Finishes                       $1,200,000\n  Direct cost                    $8,400,000\n\nGeneral conditions: 14 months x $60,000    = $840,000\nEscalation: 3% x $8,400,000                = $252,000\nSubtotal: 8,400,000 + 840,000 + 252,000    = $9,492,000\nContingency: 5% x $9,492,000               = $474,600\nBudget: 9,492,000 + 474,600                = $9,966,600"
      },
      {
        "part": "deep",
        "p": "Then load it into the cost system by cost code, so that every line of the estimate has a code for actual costs and commitments to post to. Write down the assumptions (rates, quantities, dates, the escalation index), because every later forecast is checked against them. Keep contingency on its own line, not spread into the trades."
      },
      {
        "part": "deep",
        "h": "Worked example: a bottom-up EAC at 70 percent complete",
        "tier": "more",
        "code": "Budget side\n  Original budget, without contingency       $9,500,000\n  Approved changes                            +$400,000\n  Revised budget                             $9,900,000\n  Pending changes, likely to be approved      +$250,000\n  Projected budget                          $10,150,000\n  Contingency left                             $300,000\n\nCost side\n  Actual cost to date                        $7,000,000\n  Open commitments (signed, not yet billed)  $1,600,000\n  Uncommitted work, priced today             $1,100,000\n  Escalation on uncommitted work, 4%            $44,000\n  Pending change work                          $250,000\n  EAC before risk                            $9,994,000\n\nRisk left (expected cost)\n  Retests and rework in commissioning          $180,000\n  Late switchgear: 50% x 4 weeks x $30,000      $60,000\n  Risk left                                    $240,000\n\nEAC with risk: 9,994,000 + 240,000           = $10,234,000\nVariance: 10,150,000 - 10,234,000            = -$84,000\nContingency after the overrun: 300,000 - 84,000 = $216,000"
      },
      {
        "part": "deep",
        "p": "Read it in this order. The budget side says what you may spend: the original budget, the approved changes, and the pending changes shown apart. The cost side says what it will cost: what is spent, what is signed, and what is not yet bought, priced today plus escalation because it will be bought later, plus the change work. Then add the risk left as an expected cost, not a worst case. The retest line is a 30 percent chance that the integrated test fails and needs a $400,000 retest (0.30 x 400,000 = $120,000), plus $60,000 of rework already found. The $30,000 a week is the time-related cost in Time-related costs of a delay. If the overrun were larger than the contingency left, you would report the gap and the options."
      },
      {
        "part": "deep",
        "h": "Which EAC method, and why",
        "tier": "more",
        "code": "Earned value check on the same project\n  BAC = revised budget             $9,900,000\n  EV  = 70% x 9,900,000            $6,930,000\n  AC                               $7,000,000\n  CPI = 6,930,000 / 7,000,000      0.99\n  SPI                              0.95 (from the schedule)\n\n  EAC = BAC / CPI = 9,900,000 / 0.99            = $10,000,000\n  EAC = AC + (BAC - EV) / (CPI x SPI)\n      = 7,000,000 + 2,970,000 / 0.9405          = about $10,158,000\n  Bottom-up EAC with risk                         $10,234,000\n  less pending change work, not in BAC             -$250,000\n  Bottom-up EAC on the same scope as BAC           $9,984,000"
      },
      {
        "part": "deep",
        "ul": [
          "**Compare like with like.** BAC is the revised budget, $9,900,000, and it does not hold the pending changes. So take the $250,000 of pending change work out of the bottom-up number before you compare: $9,984,000.",
          "**The CPI forecast tends to be a best case.** GAO's cost guide says so for the cumulative CPI forecast. Here the bottom-up number on the same scope, $9.98 million, is a little below it and well below CPI x SPI. That is a warning sign: either the rest will cost less than the work so far, and you can say why, or the bottom-up number misses something. At 70 percent, most of what is left is testing, commissioning and closeout, so look first at retests, overtime and escalation.",
          "**CPI x SPI** gives a higher number when the project is behind schedule, because late work tends to cost more. Here SPI is 0.95, so ask whether winning the time back will cost money that the bottom-up number does not show yet.",
          "**Report the bottom-up number** only after that check, with the other two beside it. If you keep a number below the CPI forecast, give the reason in one sentence, or raise it.",
          "**Say the range in one line**: on the approved scope, $10.0 million on the cost trend and $10.16 million on cost and schedule, against $9.98 million bottom-up, so we are re-checking the commissioning and recovery costs; with the pending changes, the bottom-up forecast is $10.23 million."
        ]
      },
      {
        "part": "deep",
        "h": "Check the cash flow against the schedule and the commitments",
        "tier": "more",
        "ul": [
          "**Total.** The cash flow must add up to the EAC. If it adds up to the budget, it is out of date.",
          "**Timing.** Each large commitment pays on its own terms. Line each payment up with the schedule date it depends on.",
          "**Retainage** is paid at the end, so the last months carry it.",
          "**Slips.** When a schedule date moves, the payments that hang on it move too."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: one late delivery",
        "tier": "less",
        "code": "Switchgear purchase order: $1,200,000\nPayment terms: 10% at order, 80% on delivery, 10% after startup\n\nPaid at order, month 1: 10% x 1,200,000 = $120,000\nDelivery moves from month 5 to month 7 in the schedule:\n  80% x 1,200,000 = $960,000 moves from month 5 to month 7\nStartup moves from month 6 to month 8:\n  10% x 1,200,000 = $120,000 moves from month 6 to month 8\n\nA cash flow that still shows $960,000 in month 5 is wrong by\n$960,000 in that month, even though its total is right."
      },
      {
        "part": "deep",
        "h": "Worked example: over and under billing",
        "tier": "more",
        "code": "Contract price                     $2,000,000\nEstimated total cost               $1,600,000\nCost to date                       $1,000,000\nPercent complete (cost to cost)    1,000,000 / 1,600,000 = 62.5%\nRevenue earned                     62.5% x 2,000,000     = $1,250,000\n\nBilled to date $1,400,000: overbilled  by 1,400,000 - 1,250,000 = $150,000\nBilled to date $1,100,000: underbilled by 1,250,000 - 1,100,000 = $150,000\n\nNext month the estimated total cost rises to $1,700,000, cost to date the same:\nPercent complete                   1,000,000 / 1,700,000 = about 58.8%\nRevenue earned                     58.8% x 2,000,000     = about $1,176,500\nExpected profit falls from $400,000 (20%) to $300,000 (15%): a fade"
      },
      {
        "part": "deep",
        "ul": [
          "**Cost to cost** measures progress as cost to date over estimated total cost. US tax law uses the same comparison for long-term contracts.",
          "**Overbilling** means billing ahead of the work, so the owner finances the job. It is common, but the cash is owed as work, so it should still be in the bank, not spent on another job.",
          "**Underbilling** means work is done but not billed. It is less common and a warning: billing is behind, or a cost overrun is not yet in the estimate.",
          "**Fade** is a falling expected profit; **gain** is the reverse. Review both every month on the work-in-progress (WIP) schedule.",
          "The plain definitions are in Change orders and cost reports, under Cash flow, billing and retainage."
        ]
      },
      {
        "part": "deep",
        "h": "Close the month: calendar and accrual cut-off",
        "tier": "more",
        "table": {
          "head": [
            "When",
            "What happens"
          ],
          "rows": [
            [
              "3 days before month end",
              "Remind subcontractors and suppliers of the cut-off for pay applications and invoices"
            ],
            [
              "Month end",
              "Cut-off: a cost belongs to the month in which the work was done"
            ],
            [
              "Working days 1 to 3",
              "Collect timesheets, delivery receipts, field quantities and pay applications"
            ],
            [
              "Working days 2 to 4",
              "Accrue work done but not yet invoiced"
            ],
            [
              "Working days 4 to 6",
              "Project managers update cost to complete; controls updates the EAC and the cash flow"
            ],
            [
              "Working days 6 to 8",
              "Review each variance above the threshold with its project manager"
            ],
            [
              "Working days 8 to 10",
              "Issue the cost report and the forecast to leadership or the owner"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "This is a typical calendar, not a rule; ask for the employer's. The accrual is the part people miss. Example: a subcontractor finishes $85,000 of work in March, and the invoice arrives on April 10. Accrue $85,000 in March, then reverse it when the invoice posts in April. Without the accrual, March is $85,000 too low and April $85,000 too high, and the CPI swings for no real reason."
      },
      {
        "part": "deep",
        "h": "Time-related costs of a delay",
        "tier": "more",
        "code": "Time-related costs late in the job, before closeout, per week\n  Project manager and superintendent        $9,000\n  Two field engineers                       $6,000\n  Scheduler, half time                      $1,500\n  Trailers, temporary power, utilities      $4,500\n  Security and site services                $3,000\n  Standing equipment rental                 $6,000\n  Total per week                           $30,000\n\nNot time-related: mobilization, setting up the trailers, permits.\nThey are paid once, however long the job runs.\n\nA 4-week delay, priced two ways\n  Average: $2,400,000 time-related budget / 120 weeks = $20,000 a week\n           4 x 20,000 = $80,000\n  The people on site at the time: 4 x 30,000 = $120,000"
      },
      {
        "part": "deep",
        "ul": [
          "**Split the costs.** Time-related costs grow with each extra week on site; one-time costs do not.",
          "**The average can be wrong.** Site costs climb early, stay high through most of the job and tail off at closeout, so an average daily rate can pay too little or too much. Price the weeks with the people who were actually on site then.",
          "**Who pays.** A delay the owner caused is compensable: time and money, through a change. An excusable delay, such as extreme weather, usually gives time but no money. An inexcusable delay, the contractor's own, gives neither. The contract decides.",
          "**Into the forecast.** Add the time-related cost, escalation on work pushed later, and any expediting to the EAC. If the delay is the project's own risk, it draws contingency; if the owner caused it, it is a change request, not contingency."
        ]
      },
      {
        "part": "deep",
        "h": "Contingency drawdown from exposure",
        "tier": "more",
        "code": "Project B: contingency at the start          $500,000\nAt 40% complete\n  Contingency used                           $320,000  (64% used at 40% complete)\n  Contingency left                           $180,000\n  Risk left (expected cost of open risks)    $400,000\n  Gap: 180,000 - 400,000                   = -$220,000"
      },
      {
        "part": "deep",
        "ul": [
          "**Track two lines every month**: contingency left and risk left, against percent complete, on one chart.",
          "**Spending faster than progress is a warning.** GAO gives the example of a program that has used 80 percent of its reserve with 40 percent of the work done. The testing late in a job still needs reserve.",
          "**Draw only for a named risk**, with an approver and a log entry. GAO adds that management reserve cannot be used to offset cost variances already incurred.",
          "**Release what is no longer needed** as risks close, so it is not spent on something else.",
          "**Project B's next step**: report the $220,000 gap now, with options: reduce the risks, find savings, or ask for more money. Do not wait until the contingency runs out.",
          "PMI and GAO tie the words contingency and management reserve to different kinds of risk: GAO's management reserve is for known unknowns within the contract, and its contingency is government money for unknown unknowns. The table is in Budget, earned value and KPIs."
        ]
      },
      {
        "part": "deep",
        "h": "Forecast trend and early warning",
        "tier": "less",
        "table": {
          "head": [
            "Month",
            "EAC",
            "Change"
          ],
          "rows": [
            [
              "January",
              "$10,000,000",
              ""
            ],
            [
              "February",
              "$10,050,000",
              "+$50,000"
            ],
            [
              "March",
              "$10,120,000",
              "+$70,000"
            ],
            [
              "April",
              "$10,200,000",
              "+$80,000"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "ul": [
          "An EAC that rises three months running is a trend, even if each step is small: here $200,000 in three months, and growing.",
          "**A trend log** records a possible cost change as soon as someone sees it, with a rough price, before it becomes a change order or a variance.",
          "**Early signs to watch**: CPI falling three months running; commitments on a cost code above its budget; contingency used faster than progress; float on the critical path shrinking; pending changes getting old; and a TCPI more than 0.05 above the CPI, which GAO reads as an EAC that is too optimistic.",
          "Report a trend in the month it crosses the agreed threshold, not at the end of the quarter."
        ]
      },
      {
        "part": "deep",
        "h": "Job cost systems",
        "tier": "less",
        "ul": [
          "**Cost codes** follow the estimate, often by kind of work, such as the CSI MasterFormat divisions. **Cost types** split each code into labor, material, equipment, subcontract and other.",
          "**Commitments** are subcontracts and purchase orders, entered against a code before any invoice comes in.",
          "**Two systems** are common: a project tool such as Procore for budgets, commitments and change orders, and an accounting system for invoices and payments. They are linked so that each cost posts once.",
          "In an interview, say which systems you used, how the cost codes were set up, and how you checked at month end that the project tool and accounting agreed. Procore's side is in Procore administration, under The link to accounting."
        ]
      },
      {
        "part": "deep",
        "h": "Integrated Baseline Review",
        "tier": "less",
        "ul": [
          "On government programs that use earned value, the government and the contractor review the baseline together, before or soon after award, and again after major changes. GAO's guide says to start no later than 6 months after award.",
          "**What it checks**: that all the work in the statement of work is in the baseline, that staff and materials are enough, and that the tasks sit in one schedule. The team samples control accounts and interviews their managers about how work is authorized, its technical content and how they use the schedule.",
          "**What comes out**: risks sorted by type (cost, management process, resource, schedule, technical), action items with owners, and a plan to close them.",
          "In the interview, ask whether the program has had its review and what it found."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: forecast the final cost at 70 percent",
        "tier": "more",
        "ol": [
          "**They ask:** The project is 70 percent complete. How do you forecast the final cost? **You say:** Bottom-up: actual cost, plus open commitments, plus the uncommitted work priced today with escalation, plus pending change work, plus the expected cost of the risks left. Then I check it against the earned value forecasts.",
          "**Then:** Which EAC method do you use, and why? **You say:** The bottom-up one, because what is left is mostly testing and closeout, which past cost efficiency does not predict. I check it on the same scope as the budget against the CPI forecast, which tends to be a best case, and CPI x SPI. If my number is below the CPI forecast, I explain why or raise it.",
          "**Then:** How does it reconcile budget, changes, commitments, actuals, escalation, contingency and risk? **You say:** Budget side: original budget plus approved changes, with pending changes apart. Cost side: actuals, commitments, uncommitted work, escalation, change work and risk. The gap is the variance, and I compare it with the contingency left.",
          "**Then:** How does it cover unfinished testing, rework and retests? **You say:** Each is a priced risk: the chance a test fails times the cost of a retest, including the extra weeks on site, plus the rework already known. Those lines come out of the forecast when the tests pass."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: from estimating to a cost sheet",
        "tier": "more",
        "ol": [
          "**They ask:** How do you build an estimate? **You say:** From quantities and rates by trade, plus general conditions, escalation and contingency, with the assumptions written down.",
          "**Then:** How do you report cost each month? **You say:** By cost code: revised budget, committed, actual, cost to complete, EAC and variance, with pending changes apart.",
          "**Then:** How do you benchmark it? **You say:** Against past jobs in cost per unit, such as cost per square foot or per megawatt, and I explain any line that is far off.",
          "**Then:** How do you build the cash flow? **You say:** Spread the remaining cost over the schedule, put large commitments on their payment terms, and hold retainage to the end. It must add up to the EAC.",
          "**Then:** How do you forecast from it? **You say:** Each month the project managers re-price the work left on each code, and I compare the new EAC with last month's and with the earned value trend.",
          "**Then:** Build me a cost sheet in Excel. **You say:** One row per cost code with those columns in that order, EAC as actual plus cost to complete, and a check cell that the total equals actual plus commitments plus uncommitted work. The exercise Build a three-line cost sheet practices it."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a delay, from progress to the forecast",
        "tier": "more",
        "ol": [
          "**They ask:** Tell me how verified progress led you to take corrective action. **You say:** Use your own story. Its shape: the schedule update showed a critical activity behind, I checked it in the field, and we added a shift or changed the sequence, with a date for the recovery.",
          "**Then:** What assumptions, data gaps and trade-offs sat behind your report? **You say:** Name them: for example, the supplier's new date was not confirmed in writing, so I showed the forecast with and without it, and we weighed overtime cost against the finish date.",
          "**Then:** How did the delay change the EAC and the contingency? **You say:** I priced the extra weeks at the time-related cost of the people on site then, added escalation and expediting, and drew contingency if it was our risk, or raised a change if the owner caused it."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: budget or forecast",
        "tier": "more",
        "ol": [
          "**They ask:** What is the difference between a budget and a forecast? **You say:** The budget is the approved plan and moves only through approved changes. The forecast is today's estimate of the final cost and changes every month.",
          "**Then:** How would you build a budget? **You say:** From the estimate: direct cost by trade, then general conditions, escalation and a contingency line, loaded into the cost system by cost code, with the assumptions written down."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you forecast the final cost of a project?** I build it bottom-up every month. I take the actual cost to date, add the open commitments, then price the work we have not bought yet at today's rates plus escalation. I add the pending change work and the expected cost of the risks left, such as retests. I compare that with the budget plus approved changes, with pending changes shown apart, and check the gap against the contingency left. Then I test my number against the earned value forecasts, CPI and CPI x SPI, on the same scope as the budget. If mine is lower than the CPI forecast, I explain why the rest will go better, or I raise it. If the overrun is larger than the contingency left, I report it that month, with options."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Budget**: the approved plan; it moves only through approved changes.",
          "**Forecast, EAC (estimate at completion)**: today's best estimate of the final cost.",
          "**Open commitment**: the part of a signed subcontract or purchase order not yet billed.",
          "**Uncommitted work**: work not yet bought, priced from the estimate or from quotes.",
          "**Escalation**: the expected rise in prices between today and when the work is bought.",
          "**Cost to cost**: percent complete measured as cost to date over estimated total cost.",
          "**Overbilling, underbilling**: billed more, or less, than the revenue earned by percent complete.",
          "**WIP schedule**: the monthly report of each job's earned revenue, billing and expected profit.",
          "**Fade, gain**: expected profit at completion falling, or rising, against the bid or an earlier forecast.",
          "**Accrual**: a cost recorded in the month the work was done, before the invoice arrives.",
          "**Cut-off**: the date after which costs belong to the next month.",
          "**Time-related cost**: a cost that grows with each week on site, such as site staff and trailers.",
          "**Compensable delay**: a delay that entitles the contractor to both time and money.",
          "**Trend log**: a list of possible cost changes, logged with a rough price as soon as they are seen.",
          "**Integrated Baseline Review (IBR)**: a joint government and contractor review that the baseline holds all the work and is realistic."
        ]
      }
    ],
    "check": [
      {
        "q": "At 70 percent complete, why is the cumulative CPI forecast often too low?",
        "a": "It assumes the rest goes at today's cost efficiency, but what is left is mostly testing, commissioning and closeout, with retest and delay risk. GAO says it tends to be a best case."
      },
      {
        "q": "Contract $2,000,000, estimated total cost $1,600,000, cost to date $1,000,000, billed $1,400,000. Over or under billed, and by how much?",
        "a": "62.5 percent complete, so $1,250,000 earned. Billed $1,400,000, so overbilled by $150,000."
      },
      {
        "q": "Contingency is 64 percent used at 40 percent complete, and the risk left is larger than the contingency left. What do you do?",
        "a": "Report the gap now with options (reduce the risks, find savings, ask for funds), draw only for named risks with an approver, and release reserve as risks close."
      }
    ],
    "sources": [
      {
        "title": "GAO Cost Estimating and Assessment Guide (GAO-20-195G)",
        "url": "https://www.gao.gov/assets/gao-20-195g.pdf",
        "why": "The bottom-up EAC, the cumulative CPI forecast as a best case, the TCPI warning, management reserve burn (80 percent used at 40 percent done) and the Integrated Baseline Review."
      },
      {
        "title": "26 U.S. Code 460, special rules for long-term contracts (Cornell LII)",
        "url": "https://www.law.cornell.edu/uscode/text/26/460",
        "why": "Percentage of completion by comparing costs incurred with estimated total contract costs."
      },
      {
        "title": "How to analyze WIP schedules (Marcum LLP, published by CMAA)",
        "url": "https://www.cmaanet.org/sites/default/files/resource/WIP%20Schedules.pdf",
        "why": "Over and under billing against earned revenue, why underbilling is a concern, and monthly gain and fade review."
      },
      {
        "title": "Pricing contractor delay costs (Navigant Construction Forum, published by CMAA)",
        "url": "https://www.cmaanet.org/sites/default/files/resource/Pricing%20Contractor%20Delay%20Costs.pdf",
        "why": "Time-related against one-time field costs, the average daily rate method and its limits, and excusable, compensable and inexcusable delay."
      },
      {
        "title": "Project controls manager jobs: data center cost and schedule (iRecruit)",
        "url": "https://www.irecruit.co/insights/project-controls-manager-jobs-data-center-cost-schedule",
        "why": "A recruiter guide that tests how verified progress led to corrective action and how a delay changed the EAC and contingency (advice to employers, not a candidate report)."
      }
    ]
  },
  {
    "id": "pm-commissioning",
    "title": "Commissioning: test scripts, failed tests and turnover",
    "roles": [
      "pm"
    ],
    "topics": [
      "datacenter",
      "planning"
    ],
    "order": 18,
    "from": "research_notes/Program and supply question bank/coverage-pm-controls.md#G3",
    "sub": "For data center program, construction and commissioning roles: from the owner's requirements to a test script, a failed test, the issues log, and handover with work still open.",
    "summary": [
      "Commissioning proves the building does what the owner asked for. It starts from the owner's project requirements (OPR) and the designer's basis of design (BOD).",
      "Each test is written from the approved sequence of operations: every requirement becomes a step with a condition, an action and an expected response.",
      "A failed test needs two answers: did each system do its own job, and did they work together? Then an issue, a fix and a verified retest.",
      "At handover, list what must close before acceptance and what may follow, each with an owner, a date and money held back.",
      "Less important for most program manager jobs; More important for data center program, construction and commissioning roles."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you run commissioning so that the integrated test passes?",
        "p": "I start in design, with the owner's requirements and a review for access and test points. I write each test from the approved sequence of operations, which says how the controls should behave. Each system passes its installation checks, startup, balancing and its own functional test before all of them are tested together. The go or no-go uses written criteria and one decider, and an issue closes only after a verified fix.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The owner's project requirements say what success is, and the basis of design is the designer's technical answer to them.",
          "Each requirement in the sequence of operations becomes a test step with starting conditions, an action, an expected response with a limit, a record and a sign-off.",
          "The order is installation checks, startup and balancing, then each system's functional test, then the integrated test of all systems, including a power failure.",
          "The go or no-go criteria are written before the day, and one named person decides.",
          "Every issue has one owner and a due date, and it closes only after the commissioning provider verifies the fix."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are your go or no-go criteria for the integrated test?** Functional tests passed, no open top-priority issues, the procedure approved, load banks and witnesses booked, operators trained, trending on, and stop criteria in the script.",
          "**A test fails. What do you do first?** Make it safe by following the stop criteria, and note the time. Then save the trends before anyone changes a setting.",
          "**The contractor disputes a failed test. How do you handle it?** Agree the facts first: the procedure, pass criteria, conditions and data. Check that the test ran as written. The designer states the intent, and the owner decides on any deviation.",
          "**Handover is two weeks away and testing is incomplete. What is your plan?** Split the open work into what must close before acceptance and what may follow. Do critical tests and training first, and tell the owner now what will stay open.",
          "**How do you know the operators are trained?** Not by attendance alone. Each operator shows the key tasks, such as switching to generator and back, and sessions are recorded with sign-in sheets."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The test date is fixed, so we go.\" Readiness rests on documented prerequisites, not on pressure to keep a date. Use the written criteria and one decider.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We can settle who pays for retests if one fails.\" That is where many fights start. The specification should say it early, along with the test conditions and the pass criteria.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The generators started, so cooling will be fine.\" A chiller typically takes 10 to 15 minutes to restart. If the pumps and fans are not on UPS, or no chilled water storage covers the gap, temperatures climb.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets these questions",
        "tier": "more",
        "p": "Two recruiter guides for data center construction and commissioning hiring (8 rows) ask about test procedures, failed tests, deficiency lists and disputes over tests. Less important for most program manager jobs; More important for data center program, construction and commissioning roles. The five commissioning levels, and how to put the tests into the schedule, are in Data center construction programs. This section starts where that one stops."
      },
      {
        "part": "deep",
        "h": "From the owner's requirements to the commissioning plan",
        "tier": "more",
        "ul": [
          "**Owner's project requirements (OPR)**: what the owner needs, in plain words: uptime, temperatures, how it will be run and maintained. GSA's guide calls it the basis for every design, construction, acceptance and operating decision.",
          "**Basis of design (BOD)**: the designer's technical answer to the OPR, written early in design.",
          "**Commissioning plan**: the team and their roles, how they communicate, which systems are commissioned, the schedule, and appendices such as the issues log, the checklists, the test procedures and the training plan.",
          "**The specification** must say who writes, directs, runs and records each test, the test conditions, the pass criteria, and what happens after a failure, including who pays for retests. Settle that early; it is where most later fights start."
        ]
      },
      {
        "part": "deep",
        "h": "Review access and test points early",
        "tier": "less",
        "p": "A recruiter guide asks how you review the design and the submittals so that the tests can be run at all. GSA has the commissioning provider review the design at concept, at about 50 percent and at about 95 percent, for maintenance access and for the control sequences. Look for:"
      },
      {
        "part": "deep",
        "ul": [
          "Room to reach, test and replace each piece of equipment.",
          "Connection points for temporary load banks, so power and cooling can be tested at load without IT equipment.",
          "Isolation valves, test ports and meters where the tests will read flows, pressures and power.",
          "A point in the building management system for every value the sequence uses, so the test can be trended.",
          "Submittals that match the BOD: a different chiller or switchgear model can change the sequence, and with it the test."
        ]
      },
      {
        "part": "deep",
        "h": "From a sequence of operations to a test script",
        "tier": "more",
        "p": "The sequence of operations says how the controls should behave. A recruiter guide asks how you turn an approved sequence into a test procedure. Take each sentence of the sequence and make it a step:"
      },
      {
        "part": "deep",
        "table": {
          "head": [
            "Part of the step",
            "Example from a made-up sequence"
          ],
          "rows": [
            [
              "Requirement",
              "On loss of utility power, the generators start and take the load"
            ],
            [
              "Starting conditions",
              "Utility on, all chillers running, load banks at 50 percent of design load, trending on"
            ],
            [
              "Action",
              "Open the utility breaker"
            ],
            [
              "Expected response, with a limit",
              "Generators carry the load within the time the design states; supply air stays inside the OPR range"
            ],
            [
              "Record",
              "Measured times and temperatures from the trend, pass or fail, issue numbers raised"
            ],
            [
              "Sign-off",
              "Names and dated signatures of who ran it and who witnessed it"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "GSA lists what a test record holds: the test reference, the date and time, whether it is a first test or a retest, the systems tested, the conditions, the expected and the observed performance, the issues raised, and dated signatures. Trace each requirement in the sequence to a step, so you can show that nothing went untested. Before you trust the readings, check the instruments: calibration, sensor locations, units, clocks synchronized across the controls system, meters and test logs, and a trend interval short enough for each response. The recruiter guide's follow-ups ask about each."
      },
      {
        "part": "deep",
        "h": "Startup, pre-functional, functional and integrated tests told apart",
        "tier": "more",
        "table": {
          "head": [
            "Stage",
            "Who does it",
            "What it proves"
          ],
          "rows": [
            [
              "Startup",
              "The manufacturer's technician, with the installer",
              "The equipment runs as the factory intends, set up to its procedure"
            ],
            [
              "Pre-functional checks (construction checklists)",
              "The installers, on checklists from the commissioning provider",
              "It was delivered, installed, connected and balanced correctly"
            ],
            [
              "Functional performance test",
              "Usually the contractor runs it and the commissioning provider directs and witnesses; the specification decides",
              "Each system meets its design and its sequence in every mode"
            ],
            [
              "Integrated systems test (IST)",
              "The whole team, with the owner's operators",
              "All systems work together, including when power fails"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "GSA puts the line simply: functional testing takes over where the construction checklists end. The checklists run on both sides of startup: installation is checked before the equipment is started, and balancing follows it. The functional test needs all of that finished and signed, and the integrated test needs every functional test. In the five levels in Data center construction programs, the checklists and startup are Levels 2 and 3, the functional test Level 4 and the integrated test Level 5."
      },
      {
        "part": "deep",
        "h": "Go or no-go: energization and the integrated test",
        "tier": "more",
        "ul": [
          "**Write the criteria before the day**, and name one person who decides on them. A recruiter guide puts it as readiness resting on documented prerequisites, not on pressure to keep a test date.",
          "**Typical criteria**: every functional test on the systems in scope passed, or its open items accepted as not affecting the test; no open top-priority issues on those systems; the procedure approved; load banks, vendor technicians and witnesses booked; the operators trained on the emergency procedures; trending running; and the stop criteria and the way back to a safe state written into the script.",
          "**For energization**, add the site's electrical safety steps: who may switch, lockout and tagout, and the switching order.",
          "**The readiness tracker** has one row per system: checklists done, functional test passed, open issues by priority, documents approved, resources booked, and the sign-off. The go or no-go meeting reads it line by line."
        ]
      },
      {
        "part": "deep",
        "h": "A failed test: one system or the integration?",
        "tier": "more",
        "p": "A recruiter guide's scenario: in a utility-loss test, cooling does not recover as expected. What next?"
      },
      {
        "part": "deep",
        "ol": [
          "**Make it safe.** Follow the stop criteria in the script: protect the load, restore normal power if needed, and note the time.",
          "**Keep the evidence.** Save the trends before anyone changes a setting.",
          "**Check each system on its own.** Did the generators start in time, did the transfer switches transfer, did the chillers restart, did the pumps and air handler fans keep running? Compare each with its own functional test.",
          "**Then the handoffs between them.** If every part did its job but the whole failed, it is an integration failure: a control signal never sent, two timers that do not fit together, or a part left without backup power.",
          "**Log it, fix it, retest it.** An issue with a cause, an owner and a fix, then a retest of the failed scenario and the steps around it."
        ]
      },
      {
        "part": "deep",
        "p": "A common cause in this exact test: after a power loss of more than a few milliseconds, a chiller has to restart. Schneider Electric's 2013 white paper puts that at typically 10 to 15 minutes, or 4 to 5 for quick-start chillers; check the installed model's figure in its submittal. If the pumps and air handler fans are not on UPS, or no chilled water storage covers the gap, temperatures climb even though each machine works."
      },
      {
        "part": "deep",
        "h": "The issues log, from discovery to verified closure",
        "tier": "more",
        "table": {
          "head": [
            "Step",
            "What it needs"
          ],
          "rows": [
            [
              "Found",
              "Description, system, location, who found it, date, photos or trend"
            ],
            [
              "Logged",
              "Priority, the cause if known, a recommendation, the cost and schedule effect"
            ],
            [
              "Assigned",
              "One owner and a due date"
            ],
            [
              "Fixed",
              "The contractor's note of what they did"
            ],
            [
              "Verified",
              "The commissioning provider checks it: a retest, an inspection or the trend data"
            ],
            [
              "Closed",
              "Final resolution recorded, with the evidence and who verified it"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "ul": [
          "GSA's minimum fields are description, cause, recommendation, cost and schedule effect, priority, actions taken and final resolution. The log becomes part of the final commissioning record.",
          "**Do not close on the contractor's word.** A reported fix is the fourth step, not the last.",
          "**Ageing**: each week, overdue and top-priority items go to the people who can decide: the owner, the general contractor's project manager, the designer."
        ]
      },
      {
        "part": "deep",
        "h": "A contractor disputes a failed test",
        "tier": "more",
        "ol": [
          "**Separate the facts from the contract.** First agree on the facts: the approved procedure, the pass criteria, the conditions on the day, and the data.",
          "**Check the test itself.** Was it run as written, were the conditions right, were the instruments calibrated? If the test was wrong, say so and run it again.",
          "**If the criterion is in question**, the designer of record says what the design intends, and the owner decides in writing whether to accept a deviation.",
          "**Retest cost** follows the specification. GSA's guide says retests, and the delays they cause, should be the contractor's cost, and that this is a common point of contention, so write it into the specification.",
          "**Keep the job moving.** Run the other tests, record the open decision with an owner and a date, and do not argue it on the floor."
        ]
      },
      {
        "part": "deep",
        "h": "Turnover with testing and training behind",
        "tier": "more",
        "ul": [
          "**Split the open items** into two lists: what must close before the owner accepts (safety, the systems that carry the load, the tests that prove them), and what may follow (seasonal tests, minor finishes).",
          "**Training readiness**: a plan per system, sign-in sheets, sessions recorded on video, and each operator showing the key tasks, such as switching to generator and back. GSA expects most training before substantial completion.",
          "**Documents**: operations and maintenance manuals, as-built drawings, test records, warranties and spare parts, where the operators can reach them.",
          "**If the owner accepts with work open**: each item gets an owner, a due date and a closing test; money is held back for it; deferred and seasonal tests are tracked in the issues log; and the warranty start date is agreed in writing.",
          "**After handover**, GSA has a warranty review at month 10 of a 12-month warranty, while the contractor still owes repairs."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: energization and the integrated test",
        "tier": "more",
        "ol": [
          "**They ask:** Walk me through how you get a data hall to energization and the integrated systems test. **You say:** Each system goes through its installation checks, startup and balancing, then its functional test, each signed before the next step. Then a go or no-go on written criteria, and the integrated test with load banks and the operators.",
          "**Then:** Tell startup, pre-functional, functional and integrated testing apart. **You say:** Startup: the vendor makes the equipment run. Pre-functional: it is installed right. Functional: each system meets its design in every mode. Integrated: all of them together, including a power failure.",
          "**Then:** What were your go or no-go criteria? **You say:** Functional tests passed on every system in scope, no top-priority issues open on them, the procedure approved, resources and witnesses booked, operators trained, and stop criteria in the script. One named person decides.",
          "**Then:** A test fails. What do you do? **You say:** Make it safe, save the trends, check each system against its own test, then the handoffs between them. Log the issue with an owner, and retest the failed scenario.",
          "**Then:** What did the readiness tracker hold? **You say:** One row per system: checklists, functional test, open issues by priority, approved documents, booked resources and the sign-off."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: cooling does not recover",
        "tier": "more",
        "ol": [
          "**They ask:** In a utility-loss test, cooling does not recover as expected. What do you do next? **You say:** Follow the stop criteria to protect the load, save the trends, and record what happened when.",
          "**Then:** How do you tell a single-system fault from an integration failure? **You say:** I compare each system with its own functional test: generators, transfer, chillers, pumps, fans. If one did not do its job, it is that system. If each did and the whole still failed, it is a handoff, such as a chiller restart that takes longer than the cooling can ride through."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: handover in two weeks",
        "tier": "more",
        "ol": [
          "**They ask:** Handover is two weeks away, testing is incomplete and operations training is behind. What is your plan? **You say:** Split the open work into what must close before acceptance and what may follow, put the critical tests and training first, and tell the owner now which items will still be open.",
          "**Then:** How do you check training readiness? **You say:** Not by attendance alone: a plan per system, sign-in sheets, recordings, and each operator showing the key tasks. Manuals and as-builts must be where they can reach them.",
          "**Then:** The owner accepts with work still open. How do you record and track each item? **You say:** An open items list with an owner, a due date and a closing test for each, money held back, deferred tests in the issues log, and the warranty start date in writing."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you run commissioning so the integrated test passes?** It starts in design: the owner's requirements say what success is, and I review the design and submittals for access and test points. I write each test from the approved sequence of operations, one step per requirement, with conditions, action, expected response and sign-off. Each system goes through installation checks, startup and balancing, then its own functional test, before the integrated test, and the go or no-go uses written criteria and one decider. When a test fails, I make it safe, save the data, and find whether one system or a handoff failed. Every issue has an owner, and closes only after a verified retest."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**OPR (owner's project requirements)**: what the owner needs the building to do, in plain words.",
          "**BOD (basis of design)**: the designer's technical answer to the OPR.",
          "**Commissioning provider (CxP) or agent (CxA)**: the party that plans, directs and records commissioning for the owner.",
          "**Sequence of operations**: the written description of how the controls behave in each mode.",
          "**Construction checklist, or pre-functional check**: the installers' checklist that equipment is delivered, installed and started correctly.",
          "**Functional performance test (FPT)**: a test of one system against its design in every mode.",
          "**Integrated systems test (IST)**: all systems tested together, including failures such as a utility outage.",
          "**Load bank**: a machine that draws power and gives off heat, so systems can be tested at load without IT equipment.",
          "**Issues log**: the list of every problem found, from discovery to verified closure.",
          "**Retest**: a repeat of a failed test after the fix.",
          "**Deferred or seasonal test**: a test run later, for example cooling at summer peak, tracked in the issues log.",
          "**Conditional acceptance**: the owner accepts with listed open items, usually with money held back."
        ]
      }
    ],
    "check": [
      {
        "q": "Where does functional performance testing start?",
        "a": "Where the construction checklists end: the equipment must be installed, started and balanced, with its checklists signed, before the system's functional test."
      },
      {
        "q": "Every system passed its own functional test, but in the utility-loss test cooling did not recover. What kind of failure is it likely to be?",
        "a": "An integration failure: a handoff between systems, such as a chiller restart that is longer than the cooling can ride through, or pumps and fans without backup power."
      },
      {
        "q": "The contractor says an issue is fixed. Can you close it?",
        "a": "Not yet. Close it only after the commissioning provider verifies it with a retest, an inspection or the trend data, and records the evidence."
      }
    ],
    "sources": [
      {
        "title": "GSA Commissioning Guide, September 2020 (on WBDG)",
        "url": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
        "why": "The OPR and BOD, the commissioning plan, design reviews, the issues log's minimum fields, test records, retest cost, training and the 10-month warranty review."
      },
      {
        "title": "Data center temperature rise during a cooling system outage (Schneider Electric White Paper 179, copy hosted by Sustainability Matters)",
        "url": "https://www.sustainabilitymatters.net.au/content/sustainability/white-paper/data-centre-temperature-rise-during-a-cooling-system-outage-303657868/download",
        "why": "Chiller restart times after a power loss, and why pumps and fans on UPS and chilled water storage limit the temperature rise."
      },
      {
        "title": "Commissioning manager interview questions: a hiring scorecard (iRecruit)",
        "url": "https://www.irecruit.co/insights/commissioning-manager-interview-questions-hiring-scorecard",
        "why": "The recruiter questions on test procedures, a failed utility-loss test, the deficiency log, test disputes and handover (advice to employers, not a candidate report)."
      }
    ]
  },
  {
    "id": "pm-techbasics",
    "title": "Technical basics TPM interviews ask",
    "roles": [
      "pm"
    ],
    "topics": [
      "delivery"
    ],
    "order": 19,
    "from": "research_notes/Program and supply question bank/coverage-pm-controls.md#G9",
    "sub": "Short answers for the technical questions some TPM loops add: circuits, master data, data governance, stored procedures, cloud service models and threat modeling.",
    "summary": [
      "Some TPM loops add a few technical questions in the team's own area: circuits for device teams, data management for data teams, security for platform teams.",
      "Know the formula, then the reasoning: V = I x R and P = V x I, and for alternating current, V = I x Z.",
      "Master data management keeps one trusted record per customer or product; data governance keeps the rules from slipping as sources are added.",
      "IaaS, PaaS and SaaS differ in what you manage; threat modeling asks four questions about a drawing of the system.",
      "Less important; More important for Google and Meta TPM jobs whose posting names the area."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is master data management?",
        "p": "Master data management keeps one trusted record for each customer, product or supplier that many systems share. Without it, each system keeps its own copy, so one customer appears several times with different details. It matches the duplicates, merges them into a golden record with rules for which source wins each field, and sends it back to the systems. As a TPM, I settle who owns each data domain and how unsure matches are reviewed.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Master data is the core data that many systems share, such as customers, products, suppliers, locations and employees.",
          "The problem is that each system keeps its own copy, so one customer appears several times with different details.",
          "The duplicates are matched and merged into one golden record, with rules for which source wins each field.",
          "The golden record gets one id and goes back to the systems that use it.",
          "I would track the duplicate rate and the share of matches that are right."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you keep data governance from slipping as sources are added?** Make it a gate. A new source can't reach production without a catalog entry, an owner, a sensitivity label and quality checks that run on every load.",
          "**How would you troubleshoot a circuit board?** Ask what changed and look for damage. With power off, check the supply rails for shorts. Then power on with a current limit, and check voltages, clock, reset and signals.",
          "**What is threat modeling?** Four questions about a drawing of the system: what are we building, what can go wrong, what will we do about it, and did we do a good enough job?",
          "**Would you pick IaaS, PaaS or SaaS?** SaaS for a standard business process. PaaS when we write the code but don't want to run servers. IaaS when we need control of the operating system.",
          "**How would you check whether a text is a palindrome?** Ask whether case, spaces and punctuation count. Then move two pointers in from both ends and stop at the first mismatch. It takes one pass."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Volts times amps gives the watts.\" In alternating current that gives apparent power, in VA. Real power is VA times the power factor, which is why data center equipment is rated in both kVA and kW.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Put all the business logic in stored procedures, close to the data.\" Logic in the database is harder to test and to version, so many teams keep it small.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We remind teams to follow the governance rules.\" A reminder is not a gate. Block a source from production until it has an owner, a catalog entry, a label and checks.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets these questions",
        "tier": "less",
        "p": "Three dated reports in four rows: a Google device-side senior TPM was asked the impedance formula, then power, then how to debug a circuit board; a Google data team TPM was asked about master data management and to write stored procedures, plus a palindrome check; and a Meta list asks how to keep data governance rules from slipping. Undated Microsoft and Capital One items add cloud service models and threat modeling. Learn the block for your team's area. A palindrome check is worked below; more coding practice is in the subject Algorithm puzzles and small functions."
      },
      {
        "part": "deep",
        "h": "Ohm's law, power and impedance",
        "tier": "less",
        "code": "Direct current\n  V = I x R          volts = amps x ohms\n  P = V x I          watts = volts x amps\n  so P = I x I x R, and P = V x V / R\n\n  12 V across 4 ohms: I = 12 / 4 = 3 A, P = 12 x 3 = 36 W\n\nAlternating current\n  Impedance Z, in ohms, combines resistance R and reactance X\n  Z = square root of (R x R + X x X)\n  V = I x Z\n\n  R = 30 ohms, X = 40 ohms: Z = square root of (900 + 1,600) = 50 ohms\n  At 120 V: I = 120 / 50 = 2.4 A\n  Apparent power: 120 x 2.4 = 288 VA\n  Real power: I x I x R = 2.4 x 2.4 x 30 = 172.8 W\n  Power factor: 172.8 / 288 = 0.6, which is also R / Z = 30 / 50"
      },
      {
        "part": "deep",
        "ul": [
          "**Reactance** comes from inductors and capacitors. An inductor's reactance grows with frequency and a capacitor's falls. In series they work against each other, so X is the difference between the two.",
          "**Why a TPM cares**: the gap between VA and W is why data center equipment is rated in both kVA and kW. See Units that trip people up in Data center and colocation basics."
        ]
      },
      {
        "part": "deep",
        "h": "Troubleshoot a circuit board",
        "tier": "less",
        "ol": [
          "**Ask** what it should do, what it does now, and what changed: a new batch of parts, new firmware, a drop.",
          "**Look** before powering it: burnt parts, swollen capacitors, cracked or poor solder joints, a part fitted the wrong way round.",
          "**Power off, measure** the resistance between each supply rail and ground. Near zero means a short.",
          "**Power on with a current limit.** Check each supply voltage against the design, and the current drawn. Too much current points to a short or a failed part.",
          "**Then the basics a chip needs**: its clock and its reset. Then follow the signal path with an oscilloscope, one section at a time.",
          "**Compare with a good board**, change one thing at a time, and write down each result. Then say how you would stop it happening again: a factory test, a fix at the supplier."
        ]
      },
      {
        "part": "deep",
        "h": "Master data management",
        "tier": "less",
        "ul": [
          "**Master data** is the core data many systems share: customers, products, suppliers, locations, employees.",
          "**The problem**: each system keeps its own copy, so one customer appears five times with different spellings and addresses.",
          "**MDM** matches the duplicates, merges them into one trusted record, the golden record, with rules for which source wins each field, gives it one id, and sends it back to the systems that use it.",
          "**Tools**: CluedIn, Profisee, Reltio and Semarchy are among the MDM products that Microsoft's Purview catalog connects to. Microsoft is retiring Purview's data governance part: no new accounts, maintenance only until 12 November 2027, and data governance moves to Microsoft Fabric.",
          "**A TPM answer** covers who owns each data domain, the matching rules and how unsure matches are reviewed, which system is the source for each field, and how you measure it: the duplicate rate and the share of matches that are right."
        ]
      },
      {
        "part": "deep",
        "h": "Keep data governance from slipping as sources are added",
        "tier": "less",
        "ul": [
          "**Make it a gate, not a reminder.** A new source cannot reach production without a catalog entry, an owner, a sensitivity label and quality checks.",
          "**Checks as code**: row counts, empty fields, freshness and allowed values, run in the pipeline on every load, with an alert to the owner.",
          "**Find personal data automatically**: scan new tables for fields that look like names, emails or account numbers, and apply access rules by role.",
          "**Lineage**: record where each table comes from, so a broken source shows what it breaks downstream.",
          "**Report the gaps** every month: datasets without an owner, failing checks, access not reviewed."
        ]
      },
      {
        "part": "deep",
        "h": "Stored procedures",
        "tier": "less",
        "code": "CREATE PROCEDURE move_stock(p_item int, p_from int, p_to int, p_qty int)\nLANGUAGE plpgsql\nAS $$\nBEGIN\n  -- in real use, first check that site p_from has p_qty in stock\n  UPDATE stock SET qty = qty - p_qty WHERE item = p_item AND site = p_from;\n  UPDATE stock SET qty = qty + p_qty WHERE item = p_item AND site = p_to;\n  COMMIT;\nEND;\n$$;\n\nCALL move_stock(7, 1, 2, 50);"
      },
      {
        "part": "deep",
        "ul": [
          "A **stored procedure** is code kept in the database and run with `CALL`. In PostgreSQL it returns no value (output parameters can hand data back), and it may commit or roll back inside, as long as the `CALL` is not inside an outer transaction block.",
          "A **function** runs inside a query and returns a value.",
          "**Why use one**: several steps that must run together, close to the data, with one permission to run it instead of access to the tables.",
          "**Why not**: logic in the database is harder to test and to version, so many teams keep it small."
        ]
      },
      {
        "part": "deep",
        "h": "A palindrome check",
        "tier": "less",
        "code": "def is_palindrome(s):\n    t = [c.lower() for c in s if c.isalnum()]   # keep letters and digits only\n    i, j = 0, len(t) - 1\n    while i < j:\n        if t[i] != t[j]:\n            return False\n        i += 1\n        j -= 1\n    return True\n\nis_palindrome('Never odd or even')   # True\nis_palindrome('Program')             # False"
      },
      {
        "part": "deep",
        "p": "Ask first whether case, spaces and punctuation count. Then two pointers walk in from both ends and stop at the first mismatch: one pass, so the time grows in step with the length of the text. Say that out loud, then test it on an empty string and on one letter, which both return True."
      },
      {
        "part": "deep",
        "h": "IaaS, PaaS and SaaS",
        "tier": "less",
        "table": {
          "head": [
            "Model",
            "You manage",
            "The provider manages",
            "Examples"
          ],
          "rows": [
            [
              "IaaS (infrastructure)",
              "Operating systems, storage, your applications, some network settings such as host firewalls",
              "The hardware, the data center and the layer that runs virtual machines",
              "Amazon EC2, Google Compute Engine, Azure Virtual Machines"
            ],
            [
              "PaaS (platform)",
              "Your application and its settings",
              "Also the operating system and the runtime",
              "Google App Engine, AWS Elastic Beanstalk, Azure App Service"
            ],
            [
              "SaaS (software)",
              "Users and a few settings",
              "Everything else",
              "Gmail, Workday, Salesforce"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "These follow NIST's definitions, in short. A common follow-up is which one you would pick: SaaS when the business process is standard, PaaS when you write the code but do not want to run servers, IaaS when you need control of the operating system."
      },
      {
        "part": "deep",
        "h": "Threat modeling",
        "tier": "less",
        "ul": [
          "**Four questions**: what are we building, what can go wrong, what will we do about it, and did we do a good enough job?",
          "**Draw it**: a data flow diagram with trust boundaries, the lines where data crosses from one level of trust to another, such as from the internet to your API.",
          "**Find threats with STRIDE** at each element: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.",
          "**Rank and respond**: fix it, reduce it, accept it with an owner, or transfer it. Check the model again when the system changes.",
          "**Scale it without more people**, as a Microsoft question asks: a short template that teams fill in themselves, a security reviewer only for high-risk changes, automated scanning in the build pipeline, and one trained contact in each team."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: impedance, power, a circuit board",
        "tier": "less",
        "ol": [
          "**They ask:** Do you know the impedance formula? **You say:** Impedance is the AC version of resistance: Z is the square root of R squared plus X squared, where X is the reactance from inductors and capacitors, and V = I x Z.",
          "**Then:** And the basic power relationships? **You say:** P = V x I, so P = I squared x R. In AC, volts times amps gives VA, and the real watts are VA times the power factor.",
          "**Then:** How would you troubleshoot a circuit board? **You say:** Ask what changed, look for damage, check the rails for shorts with power off, then power on with a current limit and measure each supply. Then clock and reset, then follow the signal, comparing with a good board."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What is master data management?** Master data is the core data many systems share, like customers and products. Each system keeps its own copy, so the same customer shows up several times with different details. MDM matches those duplicates, merges them into one trusted golden record with rules for which source wins each field, gives it one id, and sends it back to the systems. As a TPM, I'd settle who owns each domain and how unsure matches are reviewed, and I'd track the duplicate rate and the share of right matches over time."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Impedance (Z)**: opposition to alternating current, in ohms: resistance and reactance together.",
          "**Reactance (X)**: the part of impedance that comes from inductors and capacitors; it depends on frequency.",
          "**Power factor**: real power in watts divided by apparent power in VA.",
          "**Master data**: core shared records such as customers and products.",
          "**Golden record**: the single trusted version of one master record.",
          "**Data steward**: the person who owns the rules and quality of one data domain.",
          "**Lineage**: where each table's data comes from and where it goes.",
          "**Stored procedure**: code kept in the database and run with CALL.",
          "**IaaS, PaaS, SaaS**: cloud models in which you manage less at each step.",
          "**Trust boundary**: a line where data passes between levels of trust.",
          "**STRIDE**: a checklist of six kinds of threat."
        ]
      }
    ],
    "check": [
      {
        "q": "A 120 V AC load has R = 30 ohms and X = 40 ohms. What current flows?",
        "a": "Z = square root of (900 + 1,600) = 50 ohms, so I = 120 / 50 = 2.4 A."
      },
      {
        "q": "How does a stored procedure differ from a function in PostgreSQL?",
        "a": "A procedure runs on its own with CALL, returns no value, and may commit inside; a function runs inside a query and returns a value."
      },
      {
        "q": "In PaaS, what do you manage?",
        "a": "Your application and its settings; the provider runs the servers, the operating system and the runtime."
      }
    ],
    "sources": [
      {
        "title": "HyperPhysics: AC impedance (Georgia State University)",
        "url": "https://hyperphysics.gsu.edu/hbase/electric/imped.html",
        "why": "Impedance Z, and Ohm's law in its AC form, V = I x Z."
      },
      {
        "title": "NIST SP 800-145: The NIST Definition of Cloud Computing",
        "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf",
        "why": "What the consumer manages and controls in SaaS, PaaS and IaaS."
      },
      {
        "title": "OWASP Threat Modeling Cheat Sheet",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
        "why": "The four questions, STRIDE, and modeling the system with data flows and trust boundaries."
      },
      {
        "title": "PostgreSQL documentation: user-defined procedures",
        "url": "https://www.postgresql.org/docs/current/xproc.html",
        "why": "Procedures run with CALL, return no value, and may commit or roll back inside."
      },
      {
        "title": "Microsoft Learn: master data management in Microsoft Purview",
        "url": "https://learn.microsoft.com/en-us/purview/data-governance-master-data-management",
        "why": "MDM as a deduplicated source of truth, golden records, the partner MDM products, and the notice (page updated 8 December 2026) that Purview data governance is being retired, with maintenance until 12 November 2027."
      }
    ]
  },
  {
    "id": "pm-sense",
    "title": "Program sense: plan a program from a vague brief",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning"
    ],
    "order": 20,
    "from": "research_notes/Program and supply question bank/coverage-pm-controls.md#G10",
    "sub": "For TPM program sense rounds: turn a one-line brief into goals, workstreams, phases, metrics and risks, keep the roadmap when goals change, redo a business case aloud, and take hardware from concept to production.",
    "summary": [
      "A program sense round gives a vague brief, such as repairing a city's roads, and watches how you give it shape.",
      "Clarify the goal and how it is measured, then the workstreams, phases, metrics, risks and who decides.",
      "When goals shift, score the roadmap again against the new goal, show what drops, and decide with the sponsor.",
      "For hardware, know the build stages EVT, DVT, PVT and ramp, and what suppliers must be ready for at each.",
      "More important for TPM jobs; Less important for construction and controls jobs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you plan a program to repair a city's roads?",
        "p": "I would first agree what success means, such as more of the road network in good condition within three years, inside the budget. I would split the work into owned workstreams, such as the condition survey, a ranking model, contracts and crews, and utility coordination. I would assess the network, pilot one district for a season, then scale and sustain. I would track the share of lane-miles rated good, with traffic complaints as a guardrail.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I clarify the goal, how it is measured and by when, and I say my assumptions out loud.",
          "I split the work into workstreams, each with an owner and an outcome.",
          "I pick one outcome metric, two or three leading metrics I can see early, and a guardrail that must not get worse.",
          "I name the top risks, each with a response, such as weather in the paving season, utility clashes, contractor capacity and a budget cut.",
          "I say who decides what: a weekly working meeting, a monthly steering meeting, and exceptions that need the sponsor."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you build a roadmap?** From the goals. Each item is tied to one goal, sized, and ordered by value against effort and risk. I show now, next and later, with dates only on now.",
          "**How do you manage the budget and the people across it?** I plan capacity by team, keep a buffer, and check spend and staffing against the plan every month.",
          "**A form costs $600,000 to build and nets $60,000 a month. What is the payback?** Ten months after launch: 600,000 divided by 60,000. If the volume changes, I read that line back and redo only what depends on it.",
          "**How do you take hardware from concept to production?** In stages with exit criteria: prototype, engineering validation (EVT), design validation (DVT), production validation (PVT), then the ramp. I launch in stages and watch field failure rates.",
          "**Deliverables change sharply after launch. How do you keep morale up?** Explain why first, then re-plan in the open. Close stopped work cleanly and credit it in public. Restart with a short, visible win."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Looking for the one right plan. There is none. The round tests structure and judgment, so say your assumptions out loud and show how you decide.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"40 percent fewer calls means the payback takes 40 percent longer.\" In a web form case, 6,000 calls a month instead of 10,000 moves payback from 10 to about 21 months, because the running cost stays.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Yes, we can add the new goal.\" Before you say yes, say what it takes from the current plan. Commitments to customers stay unless the sponsor drops them knowingly.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "What the round tests",
        "tier": "more",
        "p": "Five dated reports and one older one. A Google list asks how you would plan a program to repair a city's roads. A Google senior TPM loop on the device side asked how you take a product from concept to production and make the rollout succeed, then how you work with suppliers. A Meta onsite program sense round asked how you build roadmaps, manage budgets and resources, and handle shifting goals. A Microsoft list asks how you keep velocity and morale up when core deliverables change sharply after launch. A Capital One prep guide says its program case asks for the break-even in a business case, changes one input for you to redo aloud, then asks for a rough timeline with metrics. An older Meta round asked about phases, workstreams, stakeholders and maturity. They test structure and judgment; there is no single right plan."
      },
      {
        "part": "deep",
        "h": "Plan a program from a vague brief",
        "tier": "more",
        "ol": [
          "**Clarify the goal and its measure.** What does success look like, measured how, by when? Ask two or three questions, then say your assumptions out loud.",
          "**Know the starting point.** What data exists, what was tried before, and what is fixed: money, people, dates, rules.",
          "**Name the stakeholders**: who pays, who decides, who does the work, who is affected.",
          "**Split it into workstreams**, each with an owner and an outcome.",
          "**Phase it**: assess, pilot, scale, sustain, with a decision at the end of each phase.",
          "**Pick metrics**: one outcome metric, two or three leading ones you can see early, and a guardrail that must not get worse.",
          "**Name the top risks**, each with a response, and the governance: a weekly working meeting, a monthly steering meeting, and who decides what."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: repair a city's roads",
        "tier": "more",
        "table": {
          "head": [
            "Part",
            "Answer"
          ],
          "rows": [
            [
              "Goal",
              "Assume: more of the road network in good condition within three years, inside the budget"
            ],
            [
              "Outcome metric",
              "Share of lane-miles rated good on the city's condition survey"
            ],
            [
              "Leading metrics",
              "Potholes fixed within the target days; lane-miles resurfaced each month against plan; cost per lane-mile"
            ],
            [
              "Guardrail",
              "Resident complaints about traffic during the works"
            ],
            [
              "Workstreams",
              "Condition survey and data; a ranking model (condition x traffic x cost); contracts and crews; utility coordination, so a new road is not dug up next year; traffic and resident communication; funding and reporting"
            ],
            [
              "Phases",
              "Assess the network (3 months); pilot one district (one season); scale city-wide; sustain with a yearly survey"
            ],
            [
              "Top risks",
              "Weather limits the paving season; utility work clashes; contractor capacity; a budget cut mid-year"
            ],
            [
              "Governance",
              "Weekly with the workstream owners; monthly with the sponsor; the ranking model sets the order, and exceptions need the sponsor"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Keep the roadmap when goals shift",
        "tier": "more",
        "ul": [
          "**Tie every roadmap item to a goal**, so that when a goal changes you can see which items lose their reason.",
          "**Score the items again** against the new goal, and show the sponsor what moves up, what drops, and what it costs to stop work already started.",
          "**Protect what was promised**: commitments to customers or other teams stay unless the sponsor drops them knowingly.",
          "**Keep a now, next and later view**: now is committed, next is planned, later is ideas. Only now carries dates.",
          "**Budget and people**: plan capacity by team, keep a buffer, and when a new goal arrives, say what it takes from the current plan before saying yes."
        ]
      },
      {
        "part": "deep",
        "h": "Deliverables change sharply after launch: keep pace and morale",
        "tier": "less",
        "ul": [
          "**Explain the why first**: the data or the customer feedback behind the change, so the team sees a reason, not churn.",
          "**Re-plan in the open**: what stops, what stays and what is new. Bring stopped work to a clean point, write down what it taught, and close it, so it does not linger.",
          "**Restart with a short, visible win** on the new goal, and keep the definition of done, the checks every item must pass: quality cut to look fast comes back as bugs.",
          "**Watch the pace instead of demanding it**: expect throughput to dip at first. Track it with the bug backlog, and remove blockers rather than add pressure.",
          "**Credit the stopped work in public**, so effort on a plan that changed is not seen as wasted."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: a business case, then one input changes",
        "tier": "less",
        "code": "A web form replaces phone calls for a common request (all numbers assumed)\n  build cost, once        $600,000\n  running cost            $20,000 a month\n  saving per call moved   $8 (a $9 phone call becomes a $1 web case)\n  calls moved             10,000 a month\n\nBreak-even volume   20,000 / 8 = 2,500 calls a month just to pay the running cost\nNet saving          10,000 x 8 - 20,000 = $60,000 a month\nPayback             600,000 / 60,000 = 10 months after launch\n\nThe interviewer: \"Say only 6,000 calls move.\"\nNet saving          6,000 x 8 - 20,000 = $28,000 a month\nPayback             600,000 / 28,000 = about 21 months\n40 percent fewer calls, more than twice the payback, because the running cost stays."
      },
      {
        "part": "deep",
        "ul": [
          "**Say it as you go.** Read the inputs back, say the plan (saving per call, then net per month, then payback), then work the numbers. When one input changes, read that line back and redo only what depends on it.",
          "**Rank options on the same terms.** A simpler form costs $150,000, runs at $5,000 a month and moves 4,000 calls: 4,000 x 8 - 5,000 = $27,000 a month, payback in under 6 months. Over two years it nets 24 x 27,000 - 150,000 = $498,000, against 24 x 28,000 - 600,000 = $72,000 for the full form at 6,000 calls. The full form wins over two years only above about 8,200 calls a month.",
          "**Then the timeline, with a number at each step**: design (6 weeks), build (12 weeks), a pilot with 10 percent of callers (4 weeks), then everyone. Watch calls moved each month, the share of forms finished, cost per case, and complaints as the guardrail. Payback counts from the full launch, about 5 months in, so at 10,000 calls the money is back about 15 months after the work starts.",
          "More practice: the interview guide Statistics, tests, metrics and cases has Break-even and profit, with the numbers read aloud, and A required return, payback and NPV."
        ]
      },
      {
        "part": "deep",
        "h": "Concept to production for hardware: EVT, DVT, PVT and ramp",
        "tier": "less",
        "table": {
          "head": [
            "Stage",
            "What it proves",
            "Typical build",
            "Exit, in short"
          ],
          "rows": [
            [
              "Proof of concept and prototype",
              "The idea works and people want it",
              "A handful of units",
              "A concept worth engineering"
            ],
            [
              "EVT (engineering validation test)",
              "The design works: power, heat, electrical interference",
              "About 20 to 50 units",
              "A few production-worthy prototypes"
            ],
            [
              "DVT (design validation test)",
              "The near-final design meets its specifications and passes certification and reliability tests",
              "Typically 50 to 200, more on large programs",
              "Hard tooling in place; the design shown to be buildable at scale"
            ],
            [
              "PVT (production validation test)",
              "The factory line builds it to quality at speed; no more design or tooling changes",
              "Hundreds, or a share of the first run",
              "The line meets its key measures"
            ],
            [
              "Mass production and ramp",
              "Volume, yield and cost",
              "Thousands and up",
              "Steady quality while volume rises"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "The unit counts come from one manufacturer's guide; companies differ, and some say verification instead of validation. Know the order and what each stage proves."
      },
      {
        "part": "deep",
        "h": "Work with suppliers through it",
        "tier": "less",
        "ul": [
          "**Before EVT**: choose suppliers for long-lead and single-source parts early, and qualify a second source where you can.",
          "**At DVT**: confirm the supplier's capacity for the ramp, the tooling lead times, and the quality agreement: what is inspected, by whom, and what happens to a bad lot.",
          "**At PVT**: first article inspection of parts from the production tools, the line's test fixtures checked, and yield targets agreed.",
          "**At ramp**: a weekly supply and yield review with each key supplier, a forecast they can plan to, and an escalation path for shortages.",
          "**Make the rollout succeed**: launch in stages, watch field failure and return rates, keep support ready, and have a plan to stop shipping if a defect shows up."
        ]
      },
      {
        "part": "deep",
        "h": "Phases, workstreams, stakeholders and maturity",
        "tier": "less",
        "ul": [
          "An older Meta round asked for these four on a data center program. **Phases**: site selection, design, procurement, construction, commissioning, operations.",
          "**Workstreams**: power, cooling, network, fire protection and life safety, physical security, IT fit-out.",
          "**Stakeholders**: the utility, the local permitting authority, the design firm, the general contractor, the equipment vendors, and the operations team that will run it.",
          "**Maturity** is how repeatable the program is: the first site is custom; by the tenth there are standard designs, playbooks and metrics to compare sites. Say where the program is and what would move it up.",
          "The schedule drivers are in Data center construction programs, and the tests in Commissioning: test scripts, failed tests and turnover."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: concept to production",
        "tier": "less",
        "ol": [
          "**They ask:** How would you take a product from concept to production and make sure the rollout succeeds? **You say:** In stages, each with exit criteria: prototype, EVT, DVT, PVT, then the ramp. I'd keep one schedule across hardware, firmware and software, and launch in stages while watching field failure rates.",
          "**Then:** How would you work with suppliers through that process? **You say:** Choose and qualify long-lead and single-source parts early, agree capacity and quality terms at DVT, inspect first articles at PVT, and hold a weekly supply and yield review during the ramp."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: roadmaps, budgets and shifting goals",
        "tier": "more",
        "ol": [
          "**They ask:** How do you build a roadmap? **You say:** From the goals: each item tied to one goal, sized, and ordered by value against effort and risk, in now, next and later, with dates only on now.",
          "**Then:** How do you manage the budget and the people across it? **You say:** Capacity by team, a buffer, and a monthly check of spend and staffing against the plan.",
          "**Then:** Leadership changes a goal halfway through. What do you do? **You say:** Score the roadmap again against the new goal, show what drops and what stopping costs, protect the dates already promised, and get the sponsor's decision in writing."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: break-even, a changed input, then a timeline",
        "tier": "less",
        "ol": [
          "**They ask:** What is the break-even in this business case? **You say:** I write the inputs down as I hear them and say my plan. Each call moved saves $8, so 2,500 calls a month pay the $20,000 running cost. At 10,000 calls the form nets $60,000 a month and pays back the $600,000 build 10 months after launch.",
          "**Then:** Say only 6,000 calls move. **You say:** I read the changed line back and redo what depends on it: 48,000 minus 20,000 is $28,000 a month, so payback is about 21 months. It still pays, but I'd check the volume estimate before committing.",
          "**Then:** Rank it against a cheaper option. **You say:** Over the same two years, the simpler form nets $498,000 against $72,000, so I'd start with it, and build the full form only if volume passes about 8,200 calls a month.",
          "**Then:** Draft a rough timeline with metrics. **You say:** Design 6 weeks, build 12, a 4-week pilot with 10 percent of callers, then everyone, with a number at each step: calls moved, the share of forms finished, cost per case, and complaints as the guardrail."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How would you plan a program from a one-line brief?** I'd ask what success means and how it is measured, and say my assumptions. Then who is involved, what is fixed, and what data exists. I split the work into workstreams with owners and phase it: assess, pilot, scale, sustain, with a decision at the end of each phase. I pick one outcome metric, a few leading ones I can see early, and a guardrail. Then the top three risks, each with a response, and who decides what. For city roads, the outcome is the share of roads in good condition, and the pilot is one district for one season."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Workstream**: a part of the program with its own owner and outcome.",
          "**Leading metric**: an early number that predicts the outcome.",
          "**Guardrail metric**: a number that must not get worse while you chase the goal.",
          "**Now, next, later**: a roadmap view in which only the near-term items carry dates.",
          "**EVT, DVT, PVT**: the engineering, design and production validation builds of a hardware product.",
          "**Ramp**: raising production volume after PVT.",
          "**First article inspection**: a full check of the first parts made on the production tools.",
          "**Single source**: a part that only one supplier makes.",
          "**Break-even volume**: the volume at which the margin or the saving just covers the fixed cost.",
          "**Payback period**: the time until the savings repay what was spent to build."
        ]
      }
    ],
    "check": [
      {
        "q": "A form costs $600,000 to build and $20,000 a month to run, and saves $8 for each call moved. What is the payback at 10,000 calls a month, and at 6,000?",
        "a": "At 10,000: 10,000 x 8 - 20,000 = $60,000 a month, so 10 months. At 6,000: 48,000 - 20,000 = $28,000 a month, so about 21 months, because the running cost does not shrink."
      },
      {
        "q": "Which phases would you use for a vague program brief?",
        "a": "Assess, pilot, scale, sustain, with a decision at the end of each phase."
      },
      {
        "q": "What does PVT prove that DVT does not?",
        "a": "That the production line builds the product to quality at speed, with the design and tooling frozen."
      },
      {
        "q": "A goal changes halfway through. What do you show the sponsor?",
        "a": "What moves up, what drops, and the cost of stopping work already started, then you ask for a decision."
      }
    ],
    "sources": [
      {
        "title": "Validation testing in product development: from POC to EVT, DVT, PVT and mass production (Formlabs)",
        "url": "https://formlabs.com/global/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/",
        "why": "What each hardware build stage proves, typical unit counts, the tests and the exit criteria."
      }
    ]
  },
  {
    "id": "pm-implement",
    "title": "Implementation delivery: test, go live, hand over",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning",
      "delivery"
    ],
    "order": 21,
    "from": "research_notes/Program and supply question bank/coverage-pm-implementation.md#gaps 1 and 4",
    "sub": "For IT project manager and implementation roles: test plans and UAT, go or no-go and rollback, a key person leaving, hypercare, an onboarding plan, and users who resist.",
    "summary": [
      "A test strategy is the standing approach; a test plan covers one release or test cycle, with entry and exit criteria.",
      "When UAT is due and defects are open, sort them by severity against the entry criteria, and give the sponsor options with dates.",
      "Go or no-go uses criteria written in advance, a rehearsed cutover, a tested rollback and one decider.",
      "Hypercare is a short period of extra support after go-live, with ticket categories, a daily review and agreed exit criteria.",
      "More important for IT project manager and implementation jobs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you get an implementation through go-live?",
        "p": "I agree the test exit criteria and the go-live criteria early, in writing. Real users test real processes in user acceptance testing (UAT), and a mock cutover rehearses every go-live step, including the rollback. At the go or no-go meeting, the sponsor decides on those criteria. After go-live, a named hypercare team gives extra support, fixes the top ticket causes every day, and hands over when the exit criteria are met.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The test exit criteria and the go-live criteria are written down before the day.",
          "Business users run their real processes in user acceptance testing and decide whether the system is fit to run the business.",
          "A mock cutover rehearses the go-live steps and the rollback, and each task has an owner and a backup owner.",
          "The sponsor makes the go or no-go decision, on the advice of each workstream lead.",
          "After go-live, a hypercare team sorts tickets by category and reviews the top causes every day."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**UAT starts Monday and many defects are open. What now?** Sort them by severity and process against the entry criteria. Start where the criteria are met. Give the sponsor two or three options with dates, and recommend one.",
          "**How do you know the rollback works?** It has its own steps and owners, and we rehearsed it in the mock cutover. I also name the point after which going back loses real work.",
          "**The service desk is flooded after go-live. What do you do?** Sort the tickets by category and fix the top causes at the root, such as a one-page guide or a bulk access fix. Tell users daily about known issues.",
          "**Your users resist the new system. How do you win them over?** Find out why, and bring in a respected champion from each team early. Train on real tasks, measure use, and fix the first complaints fast.",
          "**Why does the onboarding plan take eight weeks?** The dates depend on the customer's tasks: the data export, admin access, the design sign-off and testers' time. If those come sooner, it is shorter."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"We can always roll back.\" Once users enter real work in the new system, going back means losing or re-keying it. Name that point of no return and decide before it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"64 defects are open, so UAT must move.\" Count them by severity and process first. If the blockers sit in two processes, the others can start on time.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Presenting the onboarding plan straight away in the role-play. Ask first about the goals, the data, the people and the date that cannot move. In one reported role-play, asking discovery questions first was rewarded.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets these questions",
        "tier": "more",
        "p": "Hiring-team and vendor guides for IT project managers (2026), and candidate reports from consultants and onboarding specialists (2025), ask about test plans, UAT with open defects, go-live readiness, hypercare and onboarding plans. The solutions guide topic Implementation and onboarding covers the first week, data checks and the case rounds. This section covers testing, go-live and handover for project manager readers."
      },
      {
        "part": "deep",
        "h": "Test plan or test strategy",
        "tier": "more",
        "table": {
          "head": [
            "",
            "Test strategy",
            "Test plan"
          ],
          "rows": [
            [
              "Covers",
              "The whole program, across releases",
              "One release or one test cycle"
            ],
            [
              "Says",
              "Which kinds of testing, in what order, with which tools and environments, and who signs off",
              "The cycle's goals and scope, test cases and scripts, roles, environments, entry and exit criteria, schedule, risks and reporting"
            ],
            [
              "Changes",
              "Rarely",
              "For each cycle"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "Microsoft's implementation guide, for example, puts the test plans inside the strategy, one per test cycle. Teams use the two words differently, so ask how the employer uses them, and answer in their words."
      },
      {
        "part": "deep",
        "h": "Kinds of testing in an implementation",
        "tier": "less",
        "ul": [
          "**Unit**: one piece, such as a form, a field rule or a workflow.",
          "**Integration**: the connections between systems: files, APIs, data flows.",
          "**System**: the whole solution, including performance.",
          "**User acceptance testing (UAT)**: business users run their real processes and decide whether it is fit to run the business.",
          "**Regression**: tests run again after a fix or change, to catch what it broke.",
          "**Parallel run**: the old and new systems run on the same period, and the outputs are compared.",
          "**Mock cutover**: a rehearsal of the go-live steps in a test environment, with the same data, tools and people."
        ]
      },
      {
        "part": "deep",
        "h": "UAT starts Monday and many defects are open",
        "tier": "more",
        "code": "Open defects on Friday: 64\n  Severity 1 (blocks a process, no workaround)    3   all in payroll and invoicing\n  Severity 2 (blocks, but a workaround exists)   12\n  Severity 3 and 4 (minor)                       49\n\nUAT entry criteria agreed earlier\n  No open severity 1 in the processes being tested\n  Severity 2 only with a written workaround\n  Scripts, test data and trained testers ready"
      },
      {
        "part": "deep",
        "ol": [
          "**Sort, do not panic.** Count by severity and by business process. Here the blockers sit in two processes.",
          "**Check the criteria.** Order entry and reporting meet them; payroll and invoicing do not.",
          "**Options for the sponsor**: A) start UAT on Monday for order entry and reporting, and on Thursday for payroll and invoicing if the vendor fixes the 3 blockers in two days; B) add fix capacity and a daily defect review, and keep the full start date at risk; C) move UAT by a week, and go-live with it.",
          "**Recommend one**, here A, with the date it puts at risk and what you will report each day.",
          "**Ask why** so many defects reached UAT, and fix that for the next cycle: earlier system testing, stricter exit criteria."
        ]
      },
      {
        "part": "deep",
        "h": "Parallel runs and data checks running late",
        "tier": "less",
        "ul": [
          "**A parallel run** compares old and new outputs for the same period. For payroll: gross pay, deductions and net pay for each employee, and totals by pay code. Agree the tolerance and who signs before you start.",
          "**Data checks** compare counts, the total of one amount, and a sample of records opened by hand. The steps are in Implementation and onboarding in the solutions guide.",
          "**The client is behind**: give them a short checklist, sit with them for the first one, check first what day one needs, and show what each week of delay does to the go-live date."
        ]
      },
      {
        "part": "deep",
        "h": "Go or no-go, and a rollback that works",
        "tier": "more",
        "ul": [
          "**Criteria written before the day**: the last test cycle's exit criteria met; open defects within the agreed limits; data moved and reconciled; the cutover rehearsed, more than once if a rehearsal failed; users trained; the support team ready.",
          "**One decider.** The sponsor decides at the go or no-go meeting, on the advice of each workstream lead.",
          "**A rollback plan** with its own steps and owners, rehearsed in the mock cutover.",
          "**The point of no return**: once users start entering real work in the new system, going back means losing or re-keying that work. Say when that point comes, and decide before it.",
          "**Each cutover task** has an owner and a backup owner, a time slot and a check that it worked.",
          "The design round guide covers the same ground for software in Go live: small steps, a number to watch, a way back, a handover, and in Replace an old system: move, check, switch, and a way back."
        ]
      },
      {
        "part": "deep",
        "h": "The key engineer resigns two weeks before go-live",
        "tier": "more",
        "ol": [
          "**Use the notice period**: recorded walk-throughs, the runbook written or checked, and a named person pairing with them every day.",
          "**Backfill now**: another engineer or the vendor, shadowing from the first day, not after the person leaves.",
          "**Check the go-live criteria again**: does every cutover task still have an owner and a backup? Is the vendor on call for the weekend?",
          "**Tell the sponsor** this week, with options: go as planned with the vendor on call, or move by two weeks.",
          "**The lesson**: a key-person risk belongs in the RAID log from the start, with a backup named."
        ]
      },
      {
        "part": "deep",
        "h": "Hypercare: the service desk is flooded",
        "tier": "more",
        "ul": [
          "**Hypercare** is a short period after go-live with extra people and attention, so the business keeps running while early problems are fixed.",
          "**A named team**: project, support and vendor people in one room or channel, with one lead.",
          "**Ticket categories**: how-to questions, access, data, defects, change requests. Expect many of the early tickets to be how-to and access.",
          "**A daily review** of the top five causes, and a fix at the root: a short guide, a training session, a setting, a defect fix.",
          "**Tell users** each day about known issues and workarounds, so the same ticket is not raised 200 times.",
          "**Exit criteria**, agreed before go-live: for example no critical issues open, key processes running, service levels met, and the support team solving most tickets without the project team. Set an end date with a plan to meet them."
        ]
      },
      {
        "part": "deep",
        "code": "Tickets in week 1: 420\n  How-to                180   (43%)\n  Access                110   (26%)\n  Data                   70   (17%)\n  Defects                45   (11%)\n  Change requests        15    (4%)\n\nFirst fixes: a one-page guide to the top 5 how-to questions,\none bulk access fix, and a data correction script."
      },
      {
        "part": "deep",
        "h": "An onboarding plan for a role-play",
        "tier": "more",
        "p": "A HubSpot onboarding specialist candidate was asked to present an onboarding plan while the interviewer played the customer, and asking discovery questions first was rewarded. Ask about the goals, the data, the people and the date that cannot move. Then present a plan like this one, for a made-up company of 200 people:"
      },
      {
        "part": "deep",
        "table": {
          "head": [
            "Week",
            "Phase",
            "Who does what",
            "How we know it worked"
          ],
          "rows": [
            [
              "1",
              "Kickoff",
              "Both sides name owners; we share the plan; they name an admin and testers",
              "Plan and owners agreed in writing"
            ],
            [
              "1 to 2",
              "Discovery and design",
              "We run workshops; they send a data sample and approve the design",
              "Design signed off"
            ],
            [
              "2 to 4",
              "Set-up and data",
              "We configure; they export the data by week 2 and give access",
              "Test load matches the counts and totals"
            ],
            [
              "5 to 6",
              "Testing",
              "Their testers run real tasks",
              "UAT exit criteria met"
            ],
            [
              "6 to 7",
              "Training",
              "Train the trainers, then all users on their own tasks",
              "Users finish their key tasks unaided"
            ],
            [
              "8",
              "Go-live and hypercare",
              "Both teams on call for two weeks",
              "Exit criteria met, handed to support"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "ul": [
          "**Rhythm**: a weekly 30-minute status call, a monthly check-in with their sponsor, and one shared plan with owners on both sides.",
          "**Escalation**: a customer task missed for two weeks goes to their sponsor, with what it does to the date.",
          "**Why eight weeks?** Tie it to their tasks: the data export, the admin access, the design sign-off and the testers' time. If those come sooner, it is shorter."
        ]
      },
      {
        "part": "deep",
        "h": "Users resist the new system",
        "tier": "more",
        "ol": [
          "**Find out why**: more work, fear of mistakes, a missing feature, or nobody asked them. Ask a few of them directly.",
          "**Involve a few early**: one respected user per team as a champion, in design and in testing.",
          "**Train on their real tasks**, not on the menus.",
          "**Measure use**: sign-ins, transactions done in the new system, and work still done the old way. Microsoft's guide adds surveys and interviews.",
          "**Fix the first complaints fast** and say so openly, so people see that their feedback lands.",
          "**Have the sponsor say why** the change matters, and retire the old way on a set date."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: from UAT to hypercare",
        "tier": "more",
        "ol": [
          "**They ask:** UAT starts Monday and many defects are still open. What now? **You say:** Sort them by severity and by process against the UAT entry criteria, start where the criteria are met, and give the sponsor two or three options with dates and a recommendation.",
          "**Then:** What goes into your test plan, and when would you choose a test strategy instead? **You say:** The plan covers one cycle: scope, cases and scripts, roles, environments, entry and exit criteria, schedule, risks and reporting. The strategy is the standing approach across releases. I'd check how your team uses the two words.",
          "**Then:** What are your go or no-go criteria, and how do you know the rollback works? **You say:** Criteria written in advance, one person who decides, and a rollback rehearsed in the mock cutover. I also name the point after which going back loses real work.",
          "**Then:** After go-live the service desk is flooded. What is your hypercare? **You say:** A named team, tickets sorted by category, a daily review of the top causes with a fix at the root, daily notes on known issues, and exit criteria agreed before go-live."
        ]
      },
      {
        "part": "deep",
        "p": "Steps 1, 2 and 4 were each reported, but not as one chain. Step 3 is a likely follow-up, not a reported one."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: the onboarding role-play",
        "tier": "more",
        "ol": [
          "**They ask:** Present an onboarding plan for this company; I'll play the customer. **You say:** Before the plan, a few questions: what must work on day one, who will use it, where the data is, and which date cannot move.",
          "**Then:** Now walk through the plan. **You say:** Phases with dates, an owner on each side for each task, one test per phase, the top risks, the meeting rhythm, and when I escalate.",
          "**Then:** Why does it take eight weeks, and what do you need from my team? **You say:** The dates hang on your tasks: the data export by week 2, admin access, the design sign-off, and testers in weeks 5 and 6. If those come sooner, it is shorter.",
          "**Then:** Your users resist the new system. How do you win them over? **You say:** Find out why, bring in a champion from each team early, train on their real tasks, measure use, and fix the first complaints fast."
        ]
      },
      {
        "part": "deep",
        "p": "Steps 1 and 2 come from one reported role-play, and step 4 was asked on its own. Step 3 is a likely follow-up, not a reported one."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you get an implementation through go-live?** I agree the test exit criteria and the go-live criteria early, and write them down. Testing runs in cycles, with UAT by real users on real processes, and a mock cutover that rehearses every step with owners and backups. At the go or no-go meeting the sponsor decides on those criteria, and we know the rollback works because we rehearsed it. After go-live, a named hypercare team sorts tickets by category and fixes the top causes every day, and we hand over to support when the exit criteria are met, not on a date alone."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Test strategy**: the standing approach to testing across releases.",
          "**Test plan**: the plan for one release or test cycle.",
          "**Entry and exit criteria**: the conditions to start and to finish a test cycle.",
          "**UAT (user acceptance testing)**: business users confirm the solution is fit to run the business.",
          "**Severity**: how badly a defect blocks work; severity 1 blocks with no workaround.",
          "**Parallel run**: old and new systems run on the same period, and the outputs are compared.",
          "**Mock cutover**: a rehearsal of the go-live steps.",
          "**Go or no-go**: the decision meeting before cutover, on written criteria.",
          "**Point of no return**: the moment after which going back loses real work.",
          "**Hypercare**: a short period of extra support after go-live, ended by exit criteria.",
          "**Champion**: a respected user who helps their team take up the system."
        ]
      }
    ],
    "check": [
      {
        "q": "What is the difference between a test plan and a test strategy?",
        "a": "The strategy is the standing approach across releases; the plan covers one release or cycle, with its cases, roles, environments, entry and exit criteria and schedule. Ask how the employer uses the words."
      },
      {
        "q": "Name three hypercare exit criteria.",
        "a": "No critical issues open; key processes running and service levels met; the support team solving most tickets without the project team."
      },
      {
        "q": "Two weeks before go-live, the key integration engineer resigns. What are your first moves?",
        "a": "Use the notice period for recorded knowledge transfer with a named person pairing daily, get a backfill shadowing now, check every cutover task still has an owner and a backup, and tell the sponsor the options."
      }
    ],
    "sources": [
      {
        "title": "Microsoft Learn: test your Dynamics 365 solution before deployment",
        "url": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy",
        "why": "A test strategy with a test plan per cycle, the plan's contents, entry and exit criteria, kinds of testing, and business sign-off."
      },
      {
        "title": "Microsoft Learn: transition to new solutions with the cutover process",
        "url": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy",
        "why": "The cutover plan with owners and backup owners, a rollback plan, mock cutovers, entrance criteria and the go or no-go decision."
      },
      {
        "title": "Microsoft Learn: plan your support operations",
        "url": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations",
        "why": "Hypercare as a short period of extra support, with exit criteria, an end date and the support team ready to take over."
      },
      {
        "title": "Microsoft Learn: manage changes during transition and handover",
        "url": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/change-management-transition-handover",
        "why": "Measuring adoption by sign-ins, transactions, surveys and interviews, and rewards and corrective actions for resistance."
      }
    ]
  },
  {
    "id": "pm-capital",
    "title": "The owner's side of capital projects",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost",
      "vendors"
    ],
    "order": 22,
    "from": "research_notes/Program and supply question bank/coverage-pm-implementation.md#gap 6",
    "sub": "For owner's representative, real estate and capital projects jobs: who is on the project and what each signs, MEP basics, work in an operating building, and closeout through final payment.",
    "summary": [
      "On a capital project the owner pays and decides; the owner's representative speaks for the owner and checks the money, the schedule and the changes.",
      "MEP is mechanical, electrical and plumbing, often with fire protection and controls: the long-lead equipment, the ceiling coordination and many of the inspections.",
      "In an operating hotel or hospital, plan the work around the guests or patients: phasing, quiet hours, dust control and planned shutdowns.",
      "Closeout starts months before the end: training, punch list, documents, final lien waivers, then retainage and final payment.",
      "More important for owner's side and capital projects jobs. Change orders and budget changes are in Change orders and cost reports and in Budget, earned value and KPIs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What does the owner's side do on a capital project?",
        "p": "The owner pays and makes the final decisions, and the owner's representative speaks for the owner day to day. The representative runs the owner, architect and contractor meeting, checks each pay application against the work in place, and reviews change orders and the schedule. They also compare the contingency left with the risk left. Closeout runs from a log that starts months before the end, so the final payment goes out on time.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The owner pays and decides, and the owner's representative signs only what the owner allows in writing.",
          "Each month, the owner's side walks the site and compares the percent billed on each line with the work in place.",
          "It collects lien waivers for the last payment, so nobody can claim the property for unpaid work.",
          "Mechanical, electrical and plumbing systems need close attention, because they bring the long-lead equipment, the ceiling coordination and many inspections.",
          "Closeout starts months before the end, with a named person and a date for every document, test and training session."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What do you know about MEP systems?** Mechanical, electrical and plumbing, often with fire protection and controls. Switchgear and generators are often the longest lead items, and the trades' routes must be coordinated before fabrication.",
          "**How do you review a contractor's bid?** Level the bids to one scope, and price each exclusion. Then compare total cost, schedule and risk. A bid far lower than the others has usually missed scope.",
          "**How do you keep contingency from being spent too early?** Track contingency left against risk left and percent complete. Release it only for named risks with an approver, and report the drawdown every month.",
          "**When does closeout start, and how is retainage tied to it?** Three or more months before substantial completion. Retainage, the money held back, is released when the punch list is closed and the documents and final lien waivers are in.",
          "**How do you plan work in an operating hotel?** Take rooms or floors out in blocks agreed with the General Manager. Put quiet hours and no-work windows into the schedule, and plan every shutdown with a way back."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"As the owner's representative, I approve the change orders.\" Often you recommend and the owner signs. Ask what the role may approve without the owner.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Closeout is the last month's job.\" It starts months earlier with a log. On a $4,000,000 subcontract with 5 percent retainage, late documents keep $200,000 unpaid.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"A pause for a hotel event is free, because no work happens.\" Crews stand by or leave and come back, and site overhead runs for extra weeks.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Who gets these questions",
        "tier": "more",
        "p": "Candidate reports from Colliers (owner's representative) and Cushman and Wakefield (project manager) in 2025 ask whether you have worked with owner's representatives and what you know about MEP systems. A prep site's 2026 list for a hotel operator adds a pause for a guest event, a phase that fails brand standards, and telling the General Manager the project is late. A recruiting firm's 2026 guide asks how you run closeout. Change orders, entitlement and budget changes are in Change orders and cost reports and in Budget, earned value and KPIs."
      },
      {
        "part": "deep",
        "h": "Who is on the project, and what each signs",
        "tier": "more",
        "table": {
          "head": [
            "Party",
            "Role",
            "Signs or approves"
          ],
          "rows": [
            [
              "Owner",
              "Pays and makes the final decisions",
              "The contracts, change orders, payments and acceptance"
            ],
            [
              "Owner's representative",
              "Speaks for the owner day to day: runs the owner, architect and contractor (OAC) meeting, checks pay applications, change orders and the schedule",
              "Only what the owner allows in writing; often recommends while the owner signs"
            ],
            [
              "Architect and engineers of record",
              "Design it, answer RFIs, review submittals, visit the site",
              "On AIA contracts, the architect certifies that each payment is due"
            ],
            [
              "General contractor, or construction manager at risk",
              "Builds it and holds the subcontracts",
              "Pay applications, change order requests, the schedule"
            ],
            [
              "Commissioning provider",
              "Plans and witnesses the tests for the owner",
              "Test records and the commissioning report"
            ],
            [
              "Authority having jurisdiction",
              "The local building and fire officials",
              "Permits, inspections, the certificate of occupancy"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "CMAA describes construction management as a professional service that gives the owner effective management of schedule, cost, quality, safety, scope and function, and the construction manager as the one who represents the owner's interest. Titles vary: owner's representative, owner's project manager, construction manager as advisor. Ask what the role may approve without the owner."
      },
      {
        "part": "deep",
        "h": "What the owner's side checks every month",
        "tier": "more",
        "ul": [
          "**The pay application**: walk the site and compare the percent billed on each line of the schedule of values with the work in place; check the retainage and the stored materials.",
          "**Lien waivers** from the contractor and the main subcontractors for the last payment, so nobody can claim the property for unpaid work.",
          "**Changes**: pending change orders and their age, and the forecast with them in it.",
          "**The schedule update**: the critical path, the float used, and how the contractor plans to recover.",
          "**Contingency**: what is left against the risk left. The method is in Cost forecasting, billing and month-end.",
          "**Permits, inspections and safety** incidents."
        ]
      },
      {
        "part": "deep",
        "h": "MEP in one page",
        "tier": "more",
        "table": {
          "head": [
            "System",
            "What it includes",
            "Why a project manager cares"
          ],
          "rows": [
            [
              "Mechanical (HVAC)",
              "Chillers, boilers, air handlers, ductwork, exhaust",
              "Long-lead equipment; it fills the ceiling; it is tested and balanced"
            ],
            [
              "Electrical",
              "Utility service, switchgear, transformers, panels, generator, lighting",
              "Switchgear and generators are often the longest lead items; the utility's dates drive energization"
            ],
            [
              "Plumbing",
              "Domestic water, sanitary and storm drains, gas",
              "Inspected before the walls close"
            ],
            [
              "Fire protection",
              "Sprinklers, fire pump, fire alarm",
              "The fire official must accept it before people move in"
            ],
            [
              "Controls",
              "The building management system that runs and monitors the rest",
              "Every sequence is tested in commissioning"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "ul": [
          "**MEP coordination**: the trades model their pipes, ducts and conduit in one 3D model, find the clashes, and agree routes before anyone fabricates. Track the open clashes each week.",
          "**Inspections**: rough-in inspections happen before walls and ceilings close, so a late inspection holds up the finishes.",
          "**Data centers** are mostly MEP: the power chain and the cooling in Data center and colocation basics are the same systems at a larger scale, and the tests are in Commissioning: test scripts, failed tests and turnover."
        ]
      },
      {
        "part": "deep",
        "h": "Work in an operating building",
        "tier": "less",
        "p": "Less important in general; More important before a hotel or hospital capital projects interview."
      },
      {
        "part": "deep",
        "ul": [
          "**Phase around the occupants**: take rooms or floors out of service in blocks agreed with the General Manager or the facility, and give each block back on a date.",
          "**Put quiet hours and no-work windows** for events into the schedule, not as surprises. A pause still costs money: crews standing by, or leaving and coming back, and extra weeks of site overhead.",
          "**Keep life safety working**: the fire alarm, sprinklers and exits stay in service, or a fire watch covers the gap.",
          "**Plan every shutdown** of power, water or air with the operator: a written method, a date, a time limit and a way back.",
          "**Hospitals**: an infection control risk assessment (ICRA) before the work starts. ASHE describes a team of clinical, facilities, infection prevention and construction people who rate the type of work against the patients nearby, then set precautions such as dust control, negative air pressure and HEPA filtration. Put those requirements into the contract documents.",
          "**Hotels**: the brand's standards set the finishes and layouts. When a phase fails a brand inspection, list the gaps, agree the fix and its cost, and protect the reopening date, for example by finishing the room types in a different order."
        ]
      },
      {
        "part": "deep",
        "h": "Closeout, from punch list to final payment",
        "tier": "more",
        "ol": [
          "**Start months before the end** with a closeout log: every document, test and training session owed, each with an owner and a date.",
          "**Commissioning and most of the training**, with test records, sign-in sheets and recorded sessions. GSA's guide puts both, and the commissioning documents, before substantial completion. Deferred and seasonal tests come later.",
          "**Final inspections** and the certificate of occupancy, which must come before anyone moves in.",
          "**Substantial completion**: the owner can use the building. Walk it and write the punch list of items still to fix.",
          "**Documents** still owed: operations and maintenance manuals, warranties, as-built drawings, spare parts and extra stock. Each contract sets its own dates for these.",
          "**Final lien waivers** from the contractor and the subcontractors.",
          "**Retainage and final payment.** Under the federal construction payment clause, after substantial completion the government keeps only what it needs to protect itself, and pays the final amount after completion and acceptance of all work and a release of claims. Private contracts set their own terms, so read them."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: what late closeout costs",
        "tier": "less",
        "code": "Subcontract: $4,000,000 with 5% retainage\nRetainage held at the end: 5% x 4,000,000 = $200,000\nThe closeout documents arrive 3 months late.\nCost of the money held, at 7% a year: 200,000 x 0.07 x 3 / 12 = $3,500\nPlus the project manager's time chasing it, and the subcontractor's goodwill."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: owner's representatives and MEP",
        "tier": "more",
        "ol": [
          "**They ask:** Have you dealt with owner's representatives on your projects? **You say:** Yes, or the nearest role you have worked with. The owner's representative speaks for the owner, runs the OAC meeting and checks pay applications, change orders and the schedule. Then give one example of working with one.",
          "**Then:** What do you know about MEP systems? **You say:** Mechanical, electrical and plumbing, plus fire protection and controls. They carry the long-lead equipment, fill the ceilings so they need coordination, and drive inspections and commissioning. Data center power and cooling are a clear example.",
          "**Then:** How do you review a contractor's bid? **You say:** Level the bids to one scope, list each exclusion and price it, then compare total cost, schedule and risk. A bid far below the others has usually missed scope.",
          "**Then:** How do you keep the contingency from being spent too early? **You say:** Track contingency left against risk left and percent complete, release it only for named risks with an approver, and report the drawdown every month."
        ]
      },
      {
        "part": "deep",
        "p": "Each of these four questions was reported on its own. No report asks them in this order."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: closeout",
        "tier": "more",
        "ol": [
          "**They ask:** How do you run closeout so the last month is not a fire drill? **You say:** It starts months before the end with a closeout log: every document, test and training session owed, each with an owner and a date, reviewed in the weekly meeting.",
          "**Then:** When does closeout start on your jobs, and how is the release of retention tied to it? **You say:** Three or more months before substantial completion. Retention is released when the closeout items are in: punch list closed, documents and warranties handed over, final lien waivers received.",
          "**Then:** Tell me about a project where closeout slipped. What did it cost? **You say:** Use your own story. Its shape: which items held it up, how much retention sat unpaid and for how long, and what you now start earlier.",
          "**Then:** Show me a closeout checklist. **You say:** One row per item: the item, the owner, the due date, received or not, and who accepted it, grouped by trade."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What does the owner's side do on a capital project?** The owner pays and decides; the owner's representative speaks for the owner day to day. That means running the owner, architect and contractor meeting, checking each pay application against the work in place, reviewing change orders and the schedule, and keeping the forecast and the contingency honest. The MEP systems need close attention, because they carry the long-lead equipment, the coordination and the tests. In an operating building, the work is planned around the occupants. At the end, closeout runs from a log that started months before, so retainage and final payment go out on time."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Owner's representative**: the person or firm that speaks for the owner day to day, within the authority the owner grants.",
          "**OAC meeting**: the regular owner, architect and contractor meeting.",
          "**Authority having jurisdiction (AHJ)**: the officials who issue permits and accept the work.",
          "**MEP**: mechanical, electrical and plumbing systems; often fire protection and controls too.",
          "**Clash detection**: finding where the trades' 3D models collide, before fabrication.",
          "**Schedule of values**: the contract price split into billable lines.",
          "**Lien waiver**: a signed release of the right to claim the property for unpaid work, up to an amount or a date.",
          "**Substantial completion**: the point at which the owner can use the work for its purpose.",
          "**Punch list**: the items still to fix at substantial completion.",
          "**As-built drawings**: drawings that show what was actually built.",
          "**Retainage**: part of each payment held back until the work is finished.",
          "**ICRA**: an infection control risk assessment for construction in a health care building.",
          "**Brand standards**: a hotel brand's required finishes, layouts and fittings."
        ]
      }
    ],
    "check": [
      {
        "q": "Who certifies a pay application on an AIA contract?",
        "a": "The contractor applies on G702 and G703, the architect certifies that payment is due, and the owner pays."
      },
      {
        "q": "Under the federal construction payment clause, what must come before final payment?",
        "a": "Completion and acceptance of all work, a properly executed voucher (the final payment request), and a release of claims, apart from claims the contractor lists."
      },
      {
        "q": "What does an ICRA decide?",
        "a": "Which precautions the construction needs, by rating the type of work against the patients nearby: for example dust control, negative air pressure and HEPA filtration."
      }
    ],
    "sources": [
      {
        "title": "What is construction management? (CMAA)",
        "url": "https://www.cmaanet.org/about-us/what-construction-management",
        "why": "Construction management as a service that manages schedule, cost, quality, safety, scope and function for the owner."
      },
      {
        "title": "AIA Contract Documents: instructions for G703, continuation sheet",
        "url": "https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet",
        "why": "The contractor applies for payment on G702 and G703, the architect certifies that payment is due, and retainage and stored materials are shown."
      },
      {
        "title": "FAR 52.232-5, payments under fixed-price construction contracts",
        "url": "https://www.acquisition.gov/far/52.232-5",
        "why": "Retainage, its release after substantial completion, and final payment after completion, acceptance, a voucher and a release of claims. As of December 2026 the FAR overhaul's Part 52 text keeps this clause (May 2014) unchanged."
      },
      {
        "title": "ASHE quick guide: infection control risk assessments",
        "url": "https://www.ashe.org/sites/default/files/ashe/QuickGuideInfectionPreventionRiskAssessments.pdf",
        "why": "The ICRA team, its five steps, the precautions matrix, and putting ICRA requirements into the contract documents."
      },
      {
        "title": "GSA Commissioning Guide, September 2020 (on WBDG)",
        "url": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
        "why": "Most training and the commissioning documents before substantial completion, the certificate of occupancy before anyone moves in, and deferred tests at turnover."
      }
    ]
  }
]);
