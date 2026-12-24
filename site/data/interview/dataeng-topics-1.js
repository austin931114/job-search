// Data engineer interviews, part 3: data models. The method, five worked product models, bridge tables, SQL on your own
// model, table layout past 1 TB, type 2 loads and a star kept fresh within minutes, and a cumulative history table.
// why: the evidence behind the tag ("our count" is the 74 rows of the data engineering question bank). more: how it works.
// next: the follow-up chain, in the order an interviewer goes deeper. Every SQLite example was run on made-up data; the
// Snowflake task graph in scd2 is checked against the docs, not run.
(function () {
  var G = window.INTERVIEW.dataeng;
  G.topicGroups = [
    { id: "model", title: "Data models and the SQL on them" },
    { id: "pipes", title: "Pipelines that can run twice" },
    { id: "tools", title: "Snowflake, dbt, Spark, Kafka and the lakehouse" },
    { id: "design", title: "Data system design rounds" },
    { id: "takehome", title: "Data take-homes" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "method", group: "model", imp: "more", title: "Model a product from a vague prompt",
      why: "The most common modeling opening in our count. Meta builds each technical hour on a product question, then a model of that product, then SQL on it (DE-001, DE-002, DE-038, DE-039, DE-067). [[b_aced_meta1]] [[b_aced_meta2]] [[b_ph_meta]] DoorDash asked for the tables behind a vague metric (DE-043). [[b_dd_dash]] An Instacart candidate's tip was to state each table's grain first (DE-064). [[b_ph_instacart]]",
      what: "Turn \"design the data model for this app\" into a few fact tables, each with a stated grain, the dimensions around them, and the first metric you will compute from them.",
      q: "Design the data model for a photo sharing app.",
      a: "First I would ask what the model is for. Say the team wants to know whether people post and engage, so the first metrics are daily posters, likes per post, and the share of posts with a comment within a day. Then I name the business processes, because each one gets its own fact table. Posting a photo is one process: the grain of fact_post is one row per post. Reacting is another: fact_reaction is one row per like or comment, with a reaction type. Following is a third, and I keep it with a start and an end, because a follow lasts until someone unfollows. Around them I put dimensions: the user, with country and sign-up date, the date, and the device. If the team wants metrics by the country a user had at the time, the user dimension keeps that history as type 2. Then I check the model against one metric out loud: likes per post is the number of likes in fact_reaction, without the comments, over the number of posts in fact_post. Last, I say what I left out, such as stories and messages.",
      short: "I first ask what the model is for, such as daily posters and likes per post. Each business process gets its own fact table and grain: fact_post is one row per post, fact_reaction one row per like or comment, and follows keep start and end dates. The user, date and device are the dimensions. Then I check the model against likes per post out loud, and say what I left out.",
      points: ["**Purpose first.** Ask what the model is for and name the first metrics, such as likes per post.", "**One table per process.** fact_post is one row per post, fact_reaction one row per like or comment.", "**Event or state.** A like is one row; a follow keeps a start and an end date.", "**Dimensions.** Put the user, date and device around the facts.", "**Check a metric.** Work out likes per post from the tables, then say what you left out."],
      basis: "sample",
      more: [
        { title: "The four steps, said out loud", head: ["Step", "Say", "Photo app"], rows: [
          ["1. Business process", "\"The process is posting a photo\"", "Posts, reactions, follows"],
          ["2. Grain", "\"One row per post\"", "fact_post, fact_reaction"],
          ["3. Dimensions", "\"Who, when, on what\"", "dim_user, dim_date, dim_device"],
          ["4. Facts", "\"The numbers we add up\"", "Counts, seconds viewed"]
        ] },
        "These are Kimball's four steps, in his order. [[kb_4step]] Start from the metric: if the first metric does not come out of your tables in one short query, the model is missing a table or a key.",
        [
          "**Event or state?** A like is an event: append a row. A follow is a state that starts and ends: store both dates.",
          "**One process, one fact table.** Posts and likes have different grains, so they do not share a table.",
          "**Name the keys as you go.** `post_id` on fact_reaction links a like to its post, so likes per post needs no guessing."
        ]
      ],
      breaks: [
        "Drawing tables before asking what the data is for.",
        "Mixing grains, such as one table with a row per post and also a row per like.",
        "Copying the app's own database tables, which are built for many small writes (OLTP), instead of shaping tables for questions (OLAP).",
        "Never checking the model against a metric, so the SQL round finds the missing key."
      ],
      checks: [
        "**Grain**: what one row of a fact table means.",
        "**Fact** and **dimension**: the numbers you add up, and the descriptions you group by.",
        "**Event and state**: something that happens once, or something that holds for a period.",
        "Prepare: model three apps you use (photos, rides, food delivery) in 10 minutes each, and write one metric query for each."
      ],
      next: [
        { q: "Should the dropped metric stay on the dashboard while you look for the cause?", a: "Yes, with a note that it is under review, unless you know the number is wrong. Removing it hides the problem from the people who need to know." },
        { q: "How would you find out why the metric dropped?", a: "Check the data first: a failed load, a changed definition, one platform that stopped sending events. Then split the metric by platform, country and app version. A drop in one app version points to a logging bug; a drop everywhere points to a real change." },
        { q: "Why not use the app's own tables?", a: "They keep only the current state and are built for small writes. Reports need history and wide scans, so I reshape the data into facts and dimensions." },
        { q: "What comes after the model?", a: "Usually SQL on your own tables. Pick keys that make the first metric one or two joins. The topic SQL on your own model has the query shapes." }
      ],
      s: "kb_4step b_aced_meta1 b_aced_meta2 b_ph_meta b_dd_dash b_ph_instacart",
      terms: ["fact-grain", "star-schema", "oltp", "olap"],
      see: "bi#t-star design#t-datamodel" },

    { id: "rides", group: "model", imp: "more", title: "Worked model: ride sharing",
      why: "The product named most often in our count: Meta three times (DE-020, DE-036, DE-038) and Uber twice (DE-022, DE-074). [[b_dd_meta]] [[b_aced_meta2]] [[b_dd_uber]] The follow-ups named were one driver to many rides, many to many riders and requests, indexes, and bucketing past 1 TB. One Meta round began with a KPI for a product and how to improve it, then the ride model (DE-038).",
      what: "Two processes, two fact tables: ride requests and completed trips. Riders, drivers, vehicles and cities around them, with the vehicle kept as type 2, so a trip shows the car used that day.",
      q: "Design the tables for a ride sharing app: riders, drivers, vehicles, trips and payments.",
      a: "I would separate the two things that happen. A rider asks for a ride, and some requests become trips. So fact_ride_request has one row per request, with the rider, city, time and status, such as completed, cancelled or no driver found. fact_trip has one row per completed trip, with the request id, driver, vehicle, city, start and end times, and the fare. The request id on the trip is unique, so each request has at most one trip, and match rate is trips over requests. Drivers and riders are both people, so one user table holds both, and a driver table adds the driver details. A driver can change cars, so the vehicle table is type 2: a new row with a new surrogate key when the car changes, and the trip stores that key. Then an old trip still shows the car used that day. Shared rides put several riders on one trip, so a trip_rider table links them, with each rider's share of the fare. Payments get their own table, one row per charge or refund, because a tip or refund can come later.",
      short: "Requests and trips are separate facts: fact_ride_request has one row per request with its status, and fact_trip one row per completed trip with a unique request id, so match rate is trips over requests. The vehicle is type 2, and each trip stores the vehicle's surrogate key, so old trips show that day's car. Shared rides go in a trip_rider table with fare shares, and payments get their own table.",
      points: ["**Two fact tables.** Requests and completed trips are separate processes, with one row each.", "**Match rate.** A unique request id on the trip makes match rate trips over requests.", "**Type 2 vehicle.** The trip stores the vehicle's surrogate key, so old trips show that day's car.", "**Shared rides.** A trip_rider table links riders to a trip, with each rider's fare share.", "**Payments apart.** One row per charge or refund, because a tip or refund can come later."],
      basis: "sample",
      more: [
        { title: "The tables (tested in SQLite)", head: ["Table", "One row is", "Key links"], rows: [
          ["ride_request", "One request", "rider_id, city_id"],
          ["trip", "One completed trip", "request_id (unique), driver_id, vehicle_sk"],
          ["trip_rider", "One rider on one trip", "trip_id, rider_id, fare_share"],
          ["vehicle", "One version of one car", "vehicle_sk, vehicle_id, valid_from, valid_to"],
          ["payment", "One charge or refund", "trip_id"]
        ] },
        { title: "Match rate per city, week of November 2 (tested)", code: "select r.city_id, count(*) as requests, count(t.trip_id) as trips,\n       round(1.0 * count(t.trip_id) / count(*), 3) as match_rate\nfrom ride_request r\nleft join trip t on t.request_id = r.request_id\nwhere r.requested_at >= '2026-11-02' and r.requested_at < '2026-11-09'\ngroup by r.city_id;", note: "City 1 had 6 requests and 5 trips (0.833). City 2 had 3 requests and 2 trips (0.667). The left join keeps requests that found no driver. An inner join would make every match rate 1." },
        "Driver 11 changed from a Civic to a Model 3 on November 5. Each trip stores `vehicle_sk`, so trips 2 and 10 still show the Civic and trip 6 shows the Model 3 (tested)."
      ],
      breaks: [
        "One table for requests and trips, so cancelled requests have empty driver and fare columns, and match rate needs guessing.",
        "Keeping the vehicle only on the driver, so old trips show today's car.",
        "A single rider_id column on the trip, which cannot hold a shared ride.",
        "Keeping the fare only in the payment table, so a later refund rewrites the trip's history."
      ],
      checks: [
        "**Surrogate key** (vehicle_sk): a key the warehouse makes up for each version of a row.",
        "**Left join for a rate**: keep the bottom of the ratio (requests) whole.",
        "Prepare: say the grain of each table in one sentence each, before you list any column."
      ],
      next: [
        { q: "Top two drivers in each city last week?", a: "Count trips per city and driver, then number them with `row_number() over (partition by city_id order by trips desc, fares desc)` and keep 1 and 2. In the test, city 1 gave driver 10 with 3 trips and $60, then driver 11 with 2 trips and $38 (tested). The second sort column breaks ties the same way on every run." },
        { q: "Which indexes or clustering, and what changes past 1 TB?", a: "In the app database, index trip on driver_id and request_id. In the warehouse, partition trips by day, because almost every question filters on dates, then cluster or bucket by city or driver. The topic Partitioning, clustering and bucketing past 1 TB has the rules." },
        { q: "Where does surge pricing go?", a: "On the trip, as the multiplier used, because that was true at that moment. A separate table can hold surge by zone and minute for anyone who studies pricing." },
        { q: "Pick one KPI for this app and say how you would improve it.", a: "Split completed trips into parts: requests, times the share that find a driver, times the share of those not cancelled. Improve the part with the most room, say cancels when the pickup estimate passes 10 minutes, with a more exact estimate. Set a success number and guardrail, such as driver earnings per hour. Test by city and hour, not by rider, since a city's riders share drivers. Record in ride_request when a driver was found." }
      ],
      s: "b_dd_meta b_aced_meta2 b_dd_uber",
      terms: ["surrogate-key", "fact-grain", "scd-type-2"],
      see: "bi#t-star analytics#t-pr-north analytics#t-ab-network" },

    { id: "bookings", group: "model", imp: "more", title: "Worked model: property bookings and prices",
      why: "Airbnb, twice in our count (DE-032, DE-033). The prep vendor lists follow-ups on keys, normalizing, partitioning for scale and type 2 history for prices, without saying which were reported; the second report asked for SQL on your own design. [[b_dd_abnb]]",
      what: "A booking is the fact. Listings, hosts, guests, places and dates are dimensions. The nightly price changes over time, so keep a price history, and also store the price actually paid on the booking.",
      q: "Design a data model for property bookings: users, hosts, listings, prices and reviews.",
      a: "The main process is a guest booking a listing, so fact_booking has one row per booking, with the guest, the listing, the date booked, the check-in date, the number of nights and the amount paid. Two dates matter, so the date dimension is used twice: once for the booking date and once for the stay. Each listing has a host and a place, such as city and neighborhood. The nightly price changes, so listing_price is a history table with valid from and valid to dates. That answers what the list price was on any day. But I also store the amount paid on the booking itself, because discounts and fees differ, and the price is fixed on the day of booking. In my test, one booking was made in May at 100 dollars a night for a July stay, when the list price had become 130. Reviews are a second process, with their own fact table, one row per review, linked to the booking, so a review always belongs to a real stay. A user can be a guest and a host, so one user dimension plays both roles.",
      short: "The booking is the fact: one row per booking, with a booking date and a check-in date, so the date dimension is used twice. The nightly price changes, so listing_price keeps a history with valid from and valid to dates, and the booking also stores the amount actually paid. Reviews get their own fact table, one row per review linked to a booking, and one user dimension plays both guest and host.",
      points: ["**Booking is the fact.** One row per booking, with guest, listing, nights and amount paid.", "**Two dates.** Booking date and stay date use the same date dimension in two roles.", "**Price history.** listing_price keeps valid from and valid to dates for the nightly price.", "**Price paid.** Store the amount paid on the booking, because discounts and fees differ.", "**Reviews apart.** A second fact table, one row per review, linked to the booking."],
      basis: "sample",
      more: [
        { title: "List price on the booking day against price paid (tested)", head: ["Booking", "List price that day", "Paid per night"], rows: [
          ["1, booked May 20", "$100", "$100"],
          ["2", "$130", "$130"],
          ["3, with a discount", "$80", "$72"],
          ["4, booked on the day the price changed", "$130", "$130"]
        ] },
        "The price history join uses half-open dates: the start date counts, the end date does not. With `BETWEEN` and a far-future end date, booking 4 matched both price rows, so the join returned 5 rows instead of 4 (tested). The topic Keeping history when a value changes has the full rule.",
        [
          "**Occupancy** needs one row per listing per night. Build it as a periodic snapshot from the bookings. [[kb_periodic]]",
          "**Cancellations**: keep the booking row and add a status and a cancelled date, so lost revenue can be counted."
        ]
      ],
      breaks: [
        "Only a current price on the listing, so last year's revenue per night cannot be explained.",
        "Only the price history and no amount paid on the booking, so discounts disappear.",
        "One date on the booking, so \"bookings made in June\" and \"stays in June\" get mixed up.",
        "Reviews as columns of the booking, which breaks when a stay has two reviews, one from the guest and one from the host."
      ],
      checks: [
        "**Role-playing dimension**: one date table used twice, for two kinds of date.",
        "**Half-open interval**: valid_from counts, valid_to does not.",
        "**Periodic snapshot**: one row per thing per period, such as each listing each night."
      ],
      next: [
        { q: "Normalize or denormalize?", a: "Normalize in the app database, where writes must stay consistent. In the warehouse, flatten city and neighborhood into the listing dimension, so a report needs one join." },
        { q: "How do you partition it?", a: "fact_booking by booking date, or by stay date if most questions are about stays. Pick the date that most filters use, and say why." },
        { q: "Which SQL would you write on it?", a: "Revenue per available night by city and month: amounts paid from bookings, over available nights from the occupancy snapshot. Sum the top and the bottom first, then divide." },
        { q: "A host changes the price after a booking. What happens?", a: "The price history gets a new row. The booking keeps the amount paid, so its revenue does not change." }
      ],
      s: "b_dd_abnb kb_periodic",
      terms: ["periodic-snapshot-fact", "scd-type-2", "fact-grain"],
      see: "bi#t-scd" },

    { id: "subs", group: "model", imp: "more", title: "Worked model: subscriptions and monthly revenue",
      why: "Netflix, reported by two candidates in our count: a star schema for subscriptions, then a query on it with window functions (DE-029, DE-030). [[b_dd_nflx]]",
      what: "Keep the subscription events (start, plan change, cancel) and a monthly snapshot with one row per subscriber per month. Window functions over the snapshot label each month as new, upgrade, downgrade or churn.",
      q: "Design a star schema for subscriptions, then write a query on it.",
      a: "I would keep two fact tables. The first holds events: one row per start, plan change, pause or cancel, with the subscriber, plan, date and price. That is the full history. The second is a monthly snapshot: one row per subscriber per month they paid, with the plan and the monthly recurring revenue, or MRR. Most questions are about months, so the snapshot keeps them simple. Around them are the subscriber, plan and date dimensions. On the snapshot, LAG gives last month's MRR for the same subscriber, so a CASE can label each month: new if there is no earlier row, upgrade if MRR went up, downgrade if it went down. LEAD finds churn: a subscriber with no next month, before the latest month, has left. Then the MRR bridge for March is February's MRR, plus new, plus expansion, minus contraction, minus churn. In my test, February was 40, new was 20, expansion 10 and churn 10, and March came to 60, which matched the snapshot's own total.",
      short: "I keep two fact tables: subscription events for the full history, and a monthly snapshot, one row per subscriber per month with its MRR. Dimensions are subscriber, plan and date. On the snapshot, LAG compares each month's MRR with the one before to label new, upgrade or downgrade, and LEAD finds churn: no next month, unless it's the latest month. Then this month's MRR is last month's, plus new and expansion, minus contraction and churn.",
      points: ["**Events and snapshot.** Events keep the full history; the monthly snapshot keeps one row per subscriber per month.", "**LAG labels months.** Compare MRR with last month: no earlier row is new, up is upgrade, down is downgrade.", "**LEAD finds churn.** No next month means churn, but never label the latest month.", "**MRR bridge.** Last month's MRR plus new and expansion, minus contraction and churn, must match the snapshot."],
      basis: "sample",
      more: [
        { title: "Label each month with LAG (tested)", code: "select subscriber_id, month, mrr,\n  case when lag(mrr) over w is null then 'new'\n       when mrr > lag(mrr) over w then 'upgrade'\n       when mrr < lag(mrr) over w then 'downgrade'\n       else 'flat' end as movement\nfrom sub_month\nwindow w as (partition by subscriber_id order by month);", note: "s1 went new, upgrade, flat. s2 went new, downgrade, and has no March row, so LEAD finds it as churn with 10 lost." },
        { title: "The March MRR bridge (tested)", head: ["Part", "Amount", "Who"], rows: [
          ["February MRR", "40", "s1, s2, s3"],
          ["New", "+20", "s4"],
          ["Expansion", "+10", "s3, basic to pro"],
          ["Churn", "-10", "s2 left"],
          ["March MRR", "60", "Matches the snapshot"]
        ] },
        "A missing month is not always churn. Agree with the team whether a pause or a late payment counts, and write the rule down."
      ],
      breaks: [
        "Only a current status on the subscriber, so last month's plan is gone.",
        "Adding MRR across months as if it were a count of sales.",
        "Labeling churn in the latest month: every subscriber looks churned there, because no next row exists yet."
      ],
      checks: [
        "**MRR**: monthly recurring revenue, what subscribers pay each month.",
        "**LAG** and **LEAD**: the value from the row before or after, in the same partition.",
        "**Periodic snapshot**: here, one row per subscriber per month."
      ],
      next: [
        { q: "Why a snapshot and not only events?", a: "Monthly questions on events need every month filled in and the plan carried forward. The snapshot does that once, in the pipeline, instead of in every query. [[kb_periodic]]" },
        { q: "How do you build the snapshot?", a: "For each month, take each subscriber's plan in force at the end of the month from the events. Rebuild one month at a time, so a rerun replaces that month." },
        { q: "What about an upgrade in the middle of a month?", a: "Pick a rule, plan at month end or prorated revenue, and store the result. Say which one the dashboards use." },
        { q: "How do you compute churn rate?", a: "Subscribers lost in the month, over subscribers at the start of the month. Use the start count for the bottom in every month." }
      ],
      s: "b_dd_nflx kb_periodic",
      terms: ["periodic-snapshot-fact", "sql-lag-lead", "window-function"],
      see: "bi#t-saas" },

    { id: "fitness", group: "model", imp: "less", title: "Worked model: a fitness tracking app",
      why: "Databricks and DoorDash in our count, with a trend chart asked for on top (DE-009, DE-042). [[b_aced_list]] [[b_dd_dash]] Fewer reports than rides or bookings, so Less important.",
      what: "Device readings arrive in large numbers. Keep them as they arrived, then build one row per user per day for trends. A rolling average must count days, not rows.",
      q: "Design the schema for a fitness tracking app, and show a trend over time.",
      a: "I would start with what the device sends: readings such as steps, heart rate and sleep, many per minute. I keep those raw, one row per reading, partitioned by day, because they are large and rarely queried directly. Workouts are a second process: one row per workout, with the type, start, end and calories. For trends I build a daily table, one row per user per day, with steps, active minutes and sleep. The dimensions are the user, with a time zone, the device, and the date. The time zone matters, because a day must be the user's own day, not the server's. For the chart, a seven day rolling average is the usual ask, and the trap is a missing day. If a user forgets the watch, ROWS BETWEEN 6 PRECEDING counts seven rows, which then cover eight days. In my test, on November 8 that gave 7,429 steps against 7,500 for the real last seven days. So I either fill every day from a calendar table, or use a range on the date.",
      short: "I keep raw readings, one row each, partitioned by day, plus a workouts fact, and build a daily table, one row per user per day, for trends. The user dimension keeps a time zone, so a day is the user's own day. For a seven day rolling average, ROWS BETWEEN 6 PRECEDING covers eight days when one is missing, so I fill days from a calendar table or use a range on the date.",
      points: ["**Raw readings.** Keep one row per reading, partitioned by day, and rarely query it directly.", "**Daily table.** One row per user per day, with steps, active minutes and sleep, feeds the trends.", "**User's time zone.** A day is the user's own day, not the server's.", "**Rows are not days.** A ROWS frame over a missing day covers eight days, not seven.", "**Fill the gaps.** Use a calendar table for every day, or a range frame on the date."],
      basis: "sample",
      more: [
        { title: "Seven rows against seven days, with November 5 missing (tested)", head: ["Day", "Last 7 rows", "Last 7 days"], rows: [
          ["Nov 8", "7,429", "7,500"],
          ["Nov 9", "7,571", "7,500"],
          ["Nov 10", "7,286", "7,500"]
        ] },
        "In SQLite the day version used `range between 6 preceding and current row` over `julianday(day)`. The portable fix is a calendar table, so every user has a row for every day.",
        [
          "**Late uploads**: a watch can sync days later. Rebuild the last few days of the daily table on every run.",
          "**Units**: store one unit, such as meters, and convert in the report."
        ]
      ],
      breaks: [
        "Using the server's date, so a walk at 11 PM in California lands on the next day.",
        "A ROWS frame over data with missing days.",
        "Querying the raw readings for every chart, instead of the daily table."
      ],
      checks: [
        "**Window frame**: which rows a window function looks at.",
        "**Calendar table** (date spine): one row per day, used to fill gaps.",
        "**Late-arriving fact**: an event that lands after its day was loaded."
      ],
      next: [
        { q: "Null or zero for a missing day?", a: "Null if the watch was off, zero only if you know the user did nothing. Null keeps averages honest. Say which one you chose." },
        { q: "How would you show week over week change?", a: "Sum the daily table by week, then LAG over weeks for the same user. Compare full weeks only." },
        { q: "How big does the raw table get?", a: "One reading a second is 86,400 rows per user per day. Keep raw readings in cheap file storage and the daily table in the warehouse." }
      ],
      s: "b_aced_list b_dd_dash",
      terms: ["sql-window-frame", "late-arriving-fact", "window-function"],
      see: "db#t-window" },

    { id: "supply", group: "model", imp: "more", title: "Worked model: retail supply chain, vendor to customer",
      why: "Amazon at L6 (DE-016); the prep vendor lists the follow-ups as the grain of each table, keys across stages and one order shipped from several warehouses. A second report of the same prompt added early arriving facts (DE-071). Amazon also asked for a medallion model of retail data at Staff level (DE-003), and Meta for grocery purchases and prices (DE-066). [[b_dd_amzn]] [[b_gd_amzn_model]] [[b_aced_amzn]] [[b_ph_meta]]",
      what: "Each stage is its own process with its own grain: purchase orders to vendors, receipts at a warehouse, customer order lines, and shipment lines. An accumulating snapshot follows one order line through its milestones.",
      q: "Model a product's path from the vendor to the warehouse to the customer.",
      a: "Each stage is a separate process, so each gets its own fact table and grain. Buying from a vendor is fact_purchase_order_line, one row per product per purchase order. Receiving is fact_receipt, one row per product per delivery at a warehouse, which shows short deliveries. Selling is fact_order_line, one row per product per customer order. Shipping is fact_shipment_line, one row per order line per shipment, because one line can ship from two warehouses. The keys run across stages: a shipment line carries the order id, the line number and the warehouse key. The dimensions are product, vendor, warehouse, customer and date. For questions such as how long from order to delivery, I add an accumulating snapshot: one row per order line, with a date for each milestone, updated as it moves. The trap is joining order lines to shipments and then summing ordered units. In my test, one line of 10 kettles shipped from two warehouses, and the naive sum said 26 units ordered instead of 16. So I total shipments per line first, then join.",
      short: "Each stage is its own process with its own fact table: purchase order lines, warehouse receipts, customer order lines, and shipment lines, one row per order line per shipment, because a line can ship from two warehouses. Keys run across stages, and an accumulating snapshot follows each order line through its milestone dates. I never sum ordered units after joining to shipments: I total shipments per line first, then join.",
      points: ["**A fact per stage.** Purchase orders, receipts, order lines and shipment lines each get a table and grain.", "**Shipment grain.** One row per order line per shipment, since one line can ship from two warehouses.", "**Keys across stages.** A shipment line carries the order id, line number and warehouse key.", "**Accumulating snapshot.** One row per order line, with a date for each milestone, updated as it moves.", "**No fan-out.** Total shipments per line before joining, or the join multiplies ordered units."],
      basis: "sample",
      more: [
        { title: "Fill rate per order line (tested)", code: "with shipped as (\n  select order_id, line_no, sum(qty_shipped) as qty_shipped,\n         count(distinct warehouse_id) as warehouses\n  from shipment_line group by order_id, line_no\n)\nselect ol.order_id, ol.line_no, ol.qty_ordered,\n       coalesce(s.qty_shipped, 0) as qty_shipped,\n       round(1.0 * coalesce(s.qty_shipped, 0) / ol.qty_ordered, 2) as fill_rate\nfrom order_line ol\nleft join shipped s on s.order_id = ol.order_id and s.line_no = ol.line_no;", note: "Fill rate 1.0 for the kettle line shipped from 2 warehouses, 1.0 for the mugs, and 0.5 for an order of 2 kettles with 1 shipped. By warehouse, W1 shipped 10 units worth $182 and W2 5 units worth $125." },
        { title: "The accumulating snapshot, one row per order line", head: ["Column", "Filled when"], rows: [
          ["ordered_date_key", "The order is placed"],
          ["shipped_date_key", "The last unit leaves a warehouse"],
          ["delivered_date_key", "The carrier confirms delivery"],
          ["days_to_deliver", "At delivery, computed once"]
        ] },
        "Kimball's own example of an accumulating snapshot is an order line moving through fulfillment: one row per process, updated at each milestone. [[kb_accum]]"
      ],
      breaks: [
        "One wide table for the whole path, which cannot hold one line shipped from two places.",
        "Joining facts of different grains and then summing, which multiplies the ordered units.",
        "Keying shipments to the order only, not the order line, so nobody can tell which product shipped."
      ],
      checks: [
        "**Join fan-out**: a join to a many side repeats rows, so sums grow.",
        "**Accumulating snapshot**: one row per process, updated at each milestone.",
        "Prepare: draw the four stages and say the grain of each in one sentence."
      ],
      next: [
        { q: "A shipment arrives before its order row. Now what?", a: "That is an early arriving fact. Load it with a placeholder order row marked as inferred, and fix that row when the order lands. The topic Type 2 loads, late changes and early facts has the steps. [[kb_late]]" },
        { q: "How would you show stock on hand?", a: "A periodic snapshot: one row per product per warehouse per day, with units on hand. Never add it up across days. Take the last day, or average it." },
        { q: "Build it as bronze, silver and gold layers?", a: "Bronze keeps each source's files as they came. Silver cleans and dedupes each stage and fixes the keys. Gold holds the fact tables and the snapshot above." },
        { q: "Where do product prices go for reports by store?", a: "A price history per product and store with valid dates, and the price paid on each sale line." }
      ],
      s: "b_dd_amzn b_gd_amzn_model b_aced_amzn b_ph_meta kb_accum",
      terms: ["accumulating-snapshot-fact", "join-fan-out", "periodic-snapshot-fact", "late-arriving-fact"],
      see: "bi#t-star" },

    { id: "bridge", group: "model", imp: "less", title: "Many-to-many links and bridge tables",
      why: "A named follow-up at Meta (many to many riders and ride requests, DE-020), and one the prep vendor lists for Amazon's supply chain prompt (one order shipped from several warehouses, DE-016). [[b_dd_meta]] [[b_dd_amzn]] It comes up inside a model, not as an opening question, so Less important.",
      what: "When one fact row belongs to many dimension rows, such as one trip with two riders, put a link table between them. Give each link row a share, so the shares for one fact add up to 1, or totals double count.",
      q: "One trip can have several riders. How do you model that, and what goes wrong?",
      a: "I put a bridge table between the trip and the riders: one row per rider per trip, with the trip key, the rider key and a fare share. For a shared trip with two riders, each row has a share of 0.5, so the shares for one trip add up to 1. That matters as soon as someone groups by rider. If you join trips to the bridge and sum the fare, a shared trip counts once per rider. In my test week, the trips totaled 137 dollars, and the naive join said 167, because one 30 dollar trip counted twice. Multiplying each fare by the share gave 137 again. Kimball's design tip on bridge tables makes the same point: grouping by the many side over-counts unless each bridge row has a weighting factor. Sometimes the double count is what you want, such as how many trips each rider took part in. So I keep both: a weighted measure for money, and an unweighted count for reach, with names that say which is which.",
      short: "I put a bridge table between trips and riders: one row per rider per trip, with a fare share, and each trip's shares add up to 1. The trap is summing fares across the bridge, which counts a shared trip once per rider: in my test, 167 dollars instead of 137. Weighting each fare by its share fixes money totals, and an unweighted count shows how many trips each rider took.",
      points: ["**Bridge table.** One row per rider per trip, with the trip key, rider key and fare share.", "**Shares add to 1.** Each trip's shares add up to 1, such as 0.5 for each of two riders.", "**The double count.** A naive sum across the bridge counts a shared trip once per rider.", "**Weight the money.** Multiply each fare by its share; keep an unweighted count for reach."],
      basis: "know",
      more: [
        { title: "Weighted and naive totals (tested)", code: "-- naive: a shared trip counts once per rider\nselect sum(t.fare_usd) from trip t\njoin trip_rider tr on tr.trip_id = t.trip_id;   -- 167\n\n-- weighted: the shares add up to 1 per trip\nselect sum(t.fare_usd * tr.fare_share) from trip t\njoin trip_rider tr on tr.trip_id = t.trip_id;   -- 137", note: "Per rider, the weighted spend was $33, $38, $52 and $14, which adds up to $137." },
        [
          "**Other bridges**: a patient with several diagnoses, an account with several owners, a product in several categories. [[kb_bridge]]",
          "**Arrays** in Snowflake or Spark can hold the list on the fact row instead. Flattening the array later double counts in the same way, so the share still matters."
        ]
      ],
      breaks: [
        "A rider_1 and rider_2 column pair on the trip, which breaks at three riders.",
        "Summing money across a bridge with no weighting factor.",
        "Shares that do not add up to 1, with no test to notice."
      ],
      checks: [
        "**Bridge table**: a link table between a fact and a dimension with many values per fact.",
        "**Weighting factor** (allocation): each link row's share, adding up to 1.",
        "Test: a query that returns trips whose shares do not add up to 1 should return no rows."
      ],
      next: [
        { q: "How do you decide the share?", a: "From the business rule, such as the part of the fare each rider paid. If there is no rule, split evenly and say so. [[kb_166]]" },
        { q: "How do you test it?", a: "A query that returns trips whose shares do not add up to 1. Zero rows means it passes. In dbt that is a singular data test." },
        { q: "Is a bridge the same as a junction table in an app database?", a: "Same shape, a table of pairs. The warehouse version adds the weighting factor, and sometimes valid dates." }
      ],
      s: "kb_bridge kb_166 b_dd_meta b_dd_amzn",
      terms: ["bridge-table", "join-fan-out"],
      see: "bi#t-star" },

    { id: "sqlmodel", group: "model", imp: "more", title: "SQL on your own model",
      why: "The step right after the model in reported loops: SQL on your own design at Meta and Airbnb (DE-002, DE-033), queries on a bridge crossing schema at Netflix (DE-031), and live SQL on consecutive logins to end an Amazon ETL round (DE-050). [[b_aced_meta1]] [[b_dd_abnb]] [[b_dd_nflx]] [[b_lc_amzn]]",
      what: "Most queries on a model take one of a few shapes: top N per group, a rate with a left join, each event paired with the next one, and runs of days in a row. Know each shape well enough to write it while talking.",
      q: "You store the times cars cross a bridge. Write a query for the fastest crossing today.",
      a: "I would store the raw gate reads first: one row per plate, gate and time, because that is what the sensors send. A crossing is an entry read followed by the next read for the same car, if that read is an exit. So I use LEAD over each plate, ordered by time, to put the next read beside each read. Rows where this read is an entry and the next one is an exit are crossings, and the seconds between them is the crossing time. Then I filter to crossings that started today, order by seconds and take the first. In my test the fastest was 120 seconds. Two cases matter. A car that entered just before midnight belongs to the day it entered, because I filter on the entry time, and I say that rule out loud. A car with an entry and no exit is still on the bridge, or a sensor missed it. The same LEAD finds it: its next read is empty, or it is another entry. For dashboards, the pipeline would build a crossings table once, so no report pairs reads again.",
      short: "I keep one row per gate read: plate, gate and time. LEAD over each plate, ordered by time, puts the next read beside each read, so an entry followed by an exit is a crossing, and the seconds between them are its time. I keep crossings whose entry was today, order by seconds and take the first. An entry with no exit can show up as an empty next read.",
      points: ["**Raw gate reads.** Store one row per plate, gate and time, as the sensors send it.", "**Pair with LEAD.** LEAD over each plate by time puts the next read beside each read.", "**Entry then exit.** Keep entry rows whose next read is an exit; the gap in seconds is the crossing.", "**Today, fastest first.** Filter on the entry time, order by seconds, and take the first row.", "**Edge cases.** A crossing that began before midnight belongs to its entry day; an entry with no exit can have an empty next read."],
      basis: "sample",
      more: [
        { title: "Pair each read with the next one (tested)", code: "with paired as (\n  select plate, gate, read_at,\n         lead(gate)    over (partition by plate order by read_at) as next_gate,\n         lead(read_at) over (partition by plate order by read_at) as next_at\n  from gate_read\n)\nselect plate, read_at as entered_at,\n       cast(round((julianday(next_at) - julianday(read_at)) * 86400) as integer) as seconds\nfrom paired\nwhere gate = 'in' and next_gate = 'out'\n  and read_at >= '2026-11-10' and read_at < '2026-11-11'\norder by seconds limit 1;", note: "XYZ9 at 120 seconds. Its crossing that began at 23:59 the day before is left out. LMN4 has an entry and no exit, so it shows up when you look for `next_gate is null`." },
        { title: "The shapes to know", head: ["Question", "Shape", "Watch out for"], rows: [
          ["Top N per group", "`row_number()` in a CTE, then filter", "Ties: add a second sort column"],
          ["A rate", "Left join from the bottom of the ratio", "An inner join makes every rate 1"],
          ["An event and the next one", "`lead()` by key and time", "Pairs across midnight"],
          ["Days in a row", "Date minus `row_number()` names each run", "Two logins in one day: dedupe first"]
        ] },
        { title: "Users who logged in three days in a row (tested)", code: "with days as (select distinct user_id, date(logged_at) as day from login),\ngrp as (\n  select user_id, day,\n         julianday(day) - row_number() over (partition by user_id order by day) as island\n  from days\n)\nselect user_id, min(day) as first_day, count(*) as days_in_row\nfrom grp group by user_id, island\nhaving count(*) >= 3;", note: "User a logged in twice on November 1, then on the 2nd and 3rd: one run of 3. User c had a run of 4. User b logged in on the 1st, 3rd and 4th, and is left out." }
      ],
      breaks: [
        "Filtering the right-hand table of a left join in WHERE, which drops the unmatched rows.",
        "No second sort column, so top N changes between runs.",
        "Writing the query before saying the grain of the table you query."
      ],
      checks: [
        "**LEAD**: the next row's value in the same partition.",
        "**Gaps and islands**: finding runs of consecutive days (islands) and the breaks between them (gaps).",
        "Prepare: write each of the four shapes against your own practice model, then explain each line out loud."
      ],
      next: [
        { q: "Users who logged in three days in a row?", a: "Dedupe to one row per user per day. Then the date minus `row_number()` over that user's days stays the same within a run. Group by user and that value, and keep groups of 3 or more (tested)." },
        { q: "Why LEAD and not a self join?", a: "A self join on plate matches every read with every other read, and then needs a filter to find the next one. LEAD reads the table once and is easier to check." },
        { q: "What if an exit read is missing?", a: "The next read is then another entry, so the pair is skipped instead of paired wrongly. Count those as sensor gaps and alert if they rise." }
      ],
      s: "b_dd_nflx b_aced_meta1 b_dd_abnb b_lc_amzn",
      terms: ["sql-lag-lead", "window-function"],
      see: "bi#t-sql db#t-window" },

    { id: "scale", group: "model", imp: "more", title: "Partitioning, clustering and bucketing past 1 TB",
      why: "A Meta L5 candidate had to defend bucketing and hash partitioning once tables passed 1 TB (DE-036). Airbnb asked how to partition and scale the model (DE-032, DE-033), and Capital One asked for partitioning of high-volume click events (DE-021). [[b_aced_meta2]] [[b_dd_abnb]] [[b_dd_c1]]",
      what: "Partitioning splits a table into parts by a column, usually the date, so filters skip whole parts. Bucketing hashes a key into a fixed number of files, so joins on that key can skip the shuffle. Clustering keeps similar values together inside the table, so the engine can skip blocks.",
      q: "Your trips table passed 1 TB. How do you lay it out, and why?",
      a: "I start with how it is queried. Almost every trip question filters on a date range, so I partition by day. Then a query for last week reads seven partitions, not two years of them. I keep partitions large. Databricks advises not partitioning tables under 1 TB at all, and keeping at least 1 GB in each partition, because many small files are slow. So I would not partition by driver or city, which have too many values. For the next most common filter or join key, such as driver, I use bucketing or clustering. In Spark, bucketing hashes driver id into a fixed number of buckets, and Spark's tuning guide describes bucket joins as using that layout to avoid the shuffle. In Snowflake I do not choose partitions at all; it makes micro-partitions in load order, and a clustering key on date and city keeps related rows together. On Databricks, the current advice for new tables is liquid clustering instead of partitions. Whatever the engine, I then check that files or partitions scanned dropped for the common queries.",
      short: "I start from the queries. Almost every trip question filters on dates, so I partition by day, with large partitions, and never by driver or city, which have too many values. For the next key, such as driver, I bucket or cluster: Spark buckets can skip the shuffle in joins on that key, Snowflake uses a clustering key, and for new tables Databricks suggests liquid clustering, not partitions. Then I check that partitions scanned dropped.",
      points: ["**Queries first.** Pick the layout from the common filters and joins.", "**Partition by day.** Date filters then read only the days they need.", "**Large partitions.** Databricks says skip partitioning under 1 TB and keep at least 1 GB per partition.", "**Bucket or cluster.** Handle driver with Spark buckets, a Snowflake clustering key, or Databricks liquid clustering.", "**Measure it.** Compare files or partitions scanned before and after the change."],
      basis: "know",
      more: [
        { title: "Three tools, three jobs", head: ["Tool", "What it does", "Good for"], rows: [
          ["Partition by date", "One part per day", "Date range filters, dropping old days"],
          ["Bucket by key", "Hash the key into N files", "Joins and lookups on that key in Spark tables"],
          ["Cluster", "Keep similar values together", "Filters on a few columns, with no folders to manage"]
        ] },
        [
          "**Databricks' rules**: do not partition tables under 1 TB, keep at least 1 GB per partition, partition only on columns with few or known values, and prefer liquid clustering. [[dbx_part]]",
          "**Spark**: `partitionBy` makes one directory per value and has limited use for columns with many values. `bucketBy` uses a fixed number of buckets and works only on tables saved with `saveAsTable`. [[spark_bucket]] Storage Partition Join extends the bucket join idea to tables such as Iceberg's. [[spark_tune]]",
          "**Count the parts**: two years of daily partitions is 730. By day and by 500 cities it would be 365,000, mostly tiny.",
          "**Hash partitioning** spreads rows by a hash of a key, so each part gets about the same share. It spreads load; it does not help a date filter."
        ]
      ],
      breaks: [
        "Partitioning by a column with thousands of values, which makes huge numbers of tiny files.",
        "Partitioning a small table, which adds overhead and no speed.",
        "Choosing the layout without the list of common queries, so the main filter cannot skip anything."
      ],
      checks: [
        "**Partition pruning**: skipping the parts of a table that a filter rules out.",
        "**Bucketing**: a fixed number of files, chosen by a hash of a key.",
        "**Cardinality**: how many different values a column has.",
        "Check: files or partitions scanned against the total, before and after the change."
      ],
      next: [
        { q: "Why not partition by driver?", a: "Hundreds of thousands of drivers would make hundreds of thousands of tiny parts. Partition by date, and bucket or cluster by driver." },
        { q: "How many buckets?", a: "Enough that each bucket file stays large at today's volume, with room to grow. Changing the count later means rewriting the table, so pick it with next year's size in mind." },
        { q: "How do you keep old data cheap?", a: "Drop or move whole date partitions past the retention period, and move old files to cheaper storage classes. The topic Two years of 600 million events a day has the numbers." },
        { q: "What does Snowflake do instead?", a: "It makes micro-partitions on its own and keeps the value range of each column in each one. A clustering key is worth it mainly on multi-terabyte tables with a common filter. [[sf_micro]] [[sf_ckey]]" }
      ],
      s: "dbx_part spark_bucket spark_tune sf_micro sf_ckey b_aced_meta2 b_dd_abnb b_dd_c1",
      terms: ["partition-key", "liquid-clustering", "snowflake-clustering-key", "parquet"] },

    { id: "scd2", group: "model", imp: "more", title: "Type 2 loads, late changes and early facts",
      why: "Amazon asked for a type 2 customer dimension tracking address and Prime status (DE-017); the prep vendor lists late records and facts pointing at surrogate keys as follow-ups. SCD types came up again in a 2026 Amazon ETL round (DE-049), early arriving facts in another Amazon report (DE-071), and type 2 history for prices at Airbnb (DE-032). Meta asked for a star schema for near real time transaction analytics in a cloud warehouse (DE-068). [[b_dd_amzn]] [[b_lc_amzn]] [[b_gd_amzn_model]] [[b_dd_abnb]] [[b_ph_meta]]",
      what: "The two-step load that closes changed rows and adds new ones, how to make it safe to rerun, and what to do when a change arrives late or a fact arrives before its customer row, and how the same loads keep a star fresh within minutes. The topic Keeping history when a value changes explains the types themselves.",
      q: "Build a type 2 customer dimension that tracks address and Prime status. How do you load it each day?",
      a: "Each day I compare today's extract with the current rows of the dimension, by customer id. The load has two steps in one transaction. First, an update closes every current row whose tracked columns changed: it sets valid to to today and the current flag to false. Second, an insert adds a new current row for every customer in the extract who now has no current row. That covers both changed and brand new customers, and each new row gets a new surrogate key. The compare must be null safe. If an old value is null, a plain not-equals returns null, not true, and the change is missed, so in Snowflake I use IS DISTINCT FROM. The load is safe to rerun: in my test, the first run ended with six rows, three old and three new, and a second run still left six. Facts look up the surrogate key whose dates cover the order date. So an order from October points to the Herndon address, even though the customer lives in Vienna now.",
      short: "Each day I compare the extract with the current rows by customer id, in one transaction with two steps. First, close each current row whose address or Prime status changed: its valid-to date becomes today, its current flag false. Second, insert a new current row, with a new surrogate key, for every customer left without one. The compare is null safe, a rerun changes nothing, and facts take the key valid on their date.",
      points: ["**Two steps, one transaction.** Close changed rows, then insert new current rows, so no customer is left without one.", "**New surrogate key.** Each new version gets its own key; changed and brand new customers both get a row.", "**Null-safe compare.** Use IS DISTINCT FROM in Snowflake, because a plain not-equals misses a change from null.", "**Safe to rerun.** A second run changes nothing: in the test, six rows after one run and six after two.", "**Facts by date.** A fact takes the surrogate key whose dates cover its order date."],
      basis: "sample",
      more: [
        { title: "The two steps (tested in SQLite)", code: "-- step 1: close the current row of every changed customer\nupdate dim_customer set valid_to = '2026-11-01', is_current = 0\nwhere is_current = 1 and exists (\n  select 1 from stg_customer s\n  where s.customer_id = dim_customer.customer_id\n    and (s.city is not dim_customer.city or s.prime is not dim_customer.prime));\n\n-- step 2: a new current row for changed and new customers\ninsert into dim_customer (customer_id, city, prime, valid_from, valid_to, is_current)\nselect s.customer_id, s.city, s.prime, '2026-11-01', null, 1\nfrom stg_customer s\nwhere not exists (select 1 from dim_customer d\n  where d.customer_id = s.customer_id and d.is_current = 1);", note: "In SQLite, `is not` is the null-safe not-equals. Snowflake's is `IS DISTINCT FROM`, which treats nulls as known values. [[sf_distinct]] A dbt snapshot does both steps for you." },
        { title: "A late change: C3 really moved to Reston on October 15 (tested)", head: ["Version", "Valid from", "Valid to"], rows: [
          ["Herndon, end date moved back", "2026-01-01", "2026-10-15"],
          ["Reston, inserted with new key 7", "2026-10-15", "2026-11-01"],
          ["Vienna, current", "2026-11-01", "(empty)"]
        ] },
        "After the split, the facts dated October 15 to November 1 are pointed at the new key. Sales by city went from Herndon 65 and Reston 110 to Herndon 40 and Reston 135, and Vienna stayed at 30 (tested). Kimball's rule for a late type 2 change is the same: insert the row, then restate the facts in its date range. [[kb_late]]",
        { title: "Near real time: the same loads every few minutes", items: [
          "Dimensions load first, then facts, so each new fact finds its key. In Snowflake a task graph does this: the root task holds the schedule, and a task created AFTER it runs only when it succeeds. [[sf_graphs]]",
          "Facts append in small batches and look up the key valid at the event time. A customer not seen yet gets a placeholder, so the sale loads on time. [[kb_late]]",
          "The dimension load fills placeholders in place before its two steps. Otherwise the two steps see a change from Unknown, close the placeholder and open a new version, and the early facts keep pointing at Unknown.",
          "Attributes that change rarely, or that no report needs within minutes, can be type 1 and fixed in the nightly batch.",
          "Dashboard totals sit in a dynamic table with a target lag of at least 60 seconds. The lag is a goal you can state, not a guarantee. [[sf_createdt]]"
        ] },
        { title: "Facts with the key valid at the sale time, and placeholders (tested in SQLite)", code: "-- step 1: a placeholder for each customer the dimension has not seen yet\ninsert into dim_customer (customer_id, city, prime, valid_from, valid_to, is_current, is_inferred)\nselect distinct n.customer_id, 'Unknown', null, '1900-01-01', null, 1, 1\nfrom new_sales n\nwhere not exists (select 1 from dim_customer d where d.customer_id = n.customer_id);\n\n-- step 2: append each new sale with the key valid at the sale time\ninsert into fact_sales (sale_id, customer_sk, sold_at, amount)\nselect n.sale_id, d.customer_sk, n.sold_at, n.amount\nfrom new_sales n\njoin dim_customer d\n  on d.customer_id = n.customer_id\n and n.sold_at >= d.valid_from\n and (d.valid_to is null or n.sold_at < d.valid_to)\nwhere not exists (select 1 from fact_sales f where f.sale_id = n.sale_id);\n\n-- the dimension load, step 0: fill placeholders in place, before its two steps\nupdate dim_customer\nset city  = (select s.city  from stg_customer s where s.customer_id = dim_customer.customer_id),\n    prime = (select s.prime from stg_customer s where s.customer_id = dim_customer.customer_id),\n    is_inferred = 0\nwhere is_inferred = 1\n  and customer_id in (select customer_id from stg_customer);", note: "Four sales, one from a customer, C9, that the dimension had not seen. Two runs of the batch left 4 facts worth 140 and one placeholder, not 8 facts, because of the not exists. The October sale got the Herndon key and the November sale the Vienna key. When C9's row arrived, step 0 turned Unknown 60 into Fairfax 60 with no fact reloaded and no new version. Without step 0, the 60 stayed under Unknown (tested)." },
        { title: "The schedule in Snowflake: dimensions, then facts (checked against the docs, not run)", code: "-- the root task holds the schedule; it runs if either stream has rows\ncreate or replace task load_dims\n  warehouse = transform_wh\n  schedule = '5 MINUTES'\n  when system$stream_has_data('customer_changes')\n    or system$stream_has_data('sales_changes')\nas\n  call load_dim_customer();  -- step 0, then the two steps\n\n-- runs only after load_dims succeeds\ncreate or replace task load_facts\n  warehouse = transform_wh\n  after load_dims\nas\n  call load_fact_sales();  -- begin transaction, the two inserts, commit\n\n-- totals for the dashboard, aiming to stay within 5 minutes of the facts\ncreate or replace dynamic table sales_by_city_hour\n  target_lag = '5 minutes'\n  warehouse = transform_wh\nas\n  select d.city, date_trunc('hour', f.sold_at) as sale_hour,\n         sum(f.amount) as amount\n  from fact_sales f\n  join dim_customer d on d.customer_sk = f.customer_sk\n  group by d.city, date_trunc('hour', f.sold_at);\n\n-- resume the whole graph at once\nselect system$task_dependents_enable('load_dims');", note: "The root task's WHEN tests both streams with OR. If the root is skipped, the rest of the graph does not run, so a test on the customer stream alone would hold back sales whenever no customer changed. [[sf_createtask]] [[sf_graphs]] The fact procedure wraps its two inserts in one explicit transaction, so both read the same rows from the stream, and the stream moves on only when it commits. [[sf_streams]] [[sf_txn]] The topic Snowflake streams, tasks, Snowpipe, Time Travel, clones and sharing explains streams and tasks." }
      ],
      breaks: [
        "A plain `<>` compare, which misses a change from or to null.",
        "Closing the old row and inserting the new one in separate transactions, so a failure leaves a customer with no current row.",
        "Facts that hold only the natural key, so every query needs a date-range join.",
        "Rebuilding the whole dimension from today's extract, which throws away all history.",
        "Leaving a fact's key empty when its customer has not arrived, which drops the fact from inner joins, so totals fall and nobody notices."
      ],
      checks: [
        "**Natural key**: the source's id (customer_id). **Surrogate key**: the warehouse's id for one version.",
        "**Inferred member**: a placeholder dimension row for a fact that arrived first.",
        "**Null-safe compare**: `IS DISTINCT FROM` in Snowflake, `is not` in SQLite."
      ],
      next: [
        { q: "A fact arrives before its customer row. What do you load?", a: "Insert a placeholder customer row with the natural key and unknown attributes, give the fact that surrogate key, and load the fact on time. When the real row arrives, overwrite the placeholder in place, because it was never a real version. [[kb_late]]" },
        { q: "Which columns are type 2?", a: "Only those where the business wants the value at the time, here the address and Prime status. Others, such as a corrected spelling, can be overwritten. [[kb_type2]]" },
        { q: "How would dbt do it?", a: "A snapshot with the timestamp or check strategy runs the same two steps, and a full refresh does not wipe its history. The topic Snapshots covers its columns and deletes. [[dbt_snap]]" },
        { q: "Now keep the star fresh within minutes, not daily.", a: "Run the same loads every few minutes in a task graph, dimensions first, then facts. Facts append and look up the key valid at the event time, or a placeholder, and the dimension load fills placeholders in place before its two steps. Rarely changing attributes can be type 1 and fixed nightly, and dashboard totals sit in a dynamic table with a target lag. [[sf_graphs]] [[sf_dt]]" }
      ],
      s: "kb_type2 kb_late sf_distinct dbt_snap sf_graphs sf_createtask sf_createdt sf_dt sf_streams sf_txn b_dd_amzn b_lc_amzn b_gd_amzn_model b_dd_abnb b_ph_meta",
      terms: ["scd-type-2", "surrogate-key", "natural-key", "late-arriving-fact", "snowflake-task", "snowflake-dynamic-table"],
      see: "bi#t-scd bi#t-snapshots" },

    { id: "cumulative", group: "model", imp: "less", title: "A cumulative history table",
      why: "Asked at Snowflake, the company, at L5 (DE-004). [[b_dd_snow]] One report in our count, so Less important, but the same full outer join answers active user and lifetime value questions.",
      what: "Each day, build today's snapshot from yesterday's snapshot plus today's activity, with a full outer join. It keeps lifetime totals and first and last dates without scanning all of history.",
      q: "Maintain a table of lifetime sales per product that also takes in today's sales.",
      a: "I would build one snapshot per day. Today's snapshot is yesterday's snapshot full outer joined with today's sales, totaled per product. The full outer join keeps three kinds of product: ones sold before and today, whose totals add up; ones sold before but not today, carried forward unchanged; and new ones, sold for the first time today. Coalesce fills the missing side: zero for a missing total, yesterday's first sale date, and today's date as the last sale when there was a sale. The table is partitioned by snapshot date, and the load deletes today's partition and inserts it again, so a rerun gives the same result. In my test, product one sold 3 units on day one and 2 on day two, so it showed 5 units and 50 dollars. Product two was carried forward, and product three appeared as new. The gain is that each day reads only yesterday's snapshot and one day of sales. The cost is that a corrected old sale means rebuilding every snapshot from that day on.",
      short: "I build one snapshot per day: yesterday's snapshot full outer joined with today's sales per product, with coalesce filling the missing side. That keeps products sold before and today, products carried forward, and new ones. The load deletes and reinserts today's partition, so a rerun is safe, and each day reads only one snapshot and one day of sales. A corrected old sale means rebuilding every snapshot from that day.",
      points: ["**Full outer join.** Join yesterday's snapshot to today's sales per product, so no product is dropped.", "**Coalesce the gaps.** Zero for a missing total, yesterday's first sale date, and today as the last sale only if it sold today.", "**Overwrite the day.** Delete today's partition and insert it again, so a rerun gives the same result.", "**Cheap each day.** Each run reads one snapshot and one day of sales, not all history.", "**The cost.** A corrected old sale means rebuilding every snapshot from that day on."],
      basis: "sample",
      more: [
        { title: "Today from yesterday (tested)", code: "delete from cum_product where snapshot_date = '2026-11-02';\ninsert into cum_product\nselect '2026-11-02', coalesce(y.product_id, t.product_id),\n       coalesce(y.total_units, 0) + coalesce(t.units, 0),\n       coalesce(y.total_revenue, 0) + coalesce(t.revenue, 0),\n       coalesce(y.first_sale, t.sale_date),\n       coalesce(t.sale_date, y.last_sale)\nfrom (select * from cum_product where snapshot_date = '2026-11-01') y\nfull outer join (\n  select product_id, sale_date, sum(units) as units, sum(revenue) as revenue\n  from daily_sales where sale_date = '2026-11-02'\n  group by product_id, sale_date) t\n  on t.product_id = y.product_id;", note: "p1: 5 units, $50, first sale November 1. p2: carried forward at 1 unit and $15. p3: new, at 5 units and $40." },
        [
          "**Same idea, other uses**: each user's first and last active dates, which feed daily, weekly and monthly active counts, and each customer's lifetime value.",
          "**Keep it small**: one row per product per day grows fast. Keep daily snapshots for a set time, and month-end snapshots longer."
        ]
      ],
      breaks: [
        "An inner join, which drops products with no sale today.",
        "Recomputing lifetime totals from all of history every day.",
        "Appending today's snapshot without deleting it first, so a rerun doubles it."
      ],
      checks: [
        "**Full outer join**: keeps rows from both sides, matched or not.",
        "**Coalesce**: returns the first value that is not null.",
        "**Partition overwrite**: delete one partition and insert it again in one transaction."
      ],
      next: [
        { q: "A sale from three days ago was corrected. Now what?", a: "Rebuild the snapshots from that day forward, one day at a time, each from the one before. That only works if each day's load depends on nothing but yesterday's snapshot and that day's data." },
        { q: "How does this give monthly active users?", a: "Keep each user's last active date in the snapshot. Users whose last active date is within the past 30 days are the monthly actives, with no scan of 30 days of events." },
        { q: "Why not a running SUM window over all days?", a: "That reads all of history on every run. The snapshot reads one day plus one snapshot." }
      ],
      s: "b_dd_snow",
      terms: ["periodic-snapshot-fact", "pipe-idempotency"],
      see: "design#t-batch" }
  ]);
})();
