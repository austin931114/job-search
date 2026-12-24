// Solution design interview guide, part 3e: backend systems that mid-level developers are asked to design (written 2026-12-23).
// Each part: questions first, tables and keys, the calls, one record from start to end, the hard part, what breaks, what to leave out.
// The SQL ran in SQLite 3.51 and the Python in 3.14, with many threads. What only PostgreSQL can do was checked against its docs, not run.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (x) { return x.id === "backend"; })) {
    G.topicGroups.push({ id: "backend", title: "Systems that developers are asked to design" });
  }
  G.sources = G.sources || {};
  var PPL = "Candidates, interviewers and prep sites";
  var INT = "Integrations, APIs and queues";
  var SEC = "Security and identity";
  var ARC = "Cloud, data and operations";
  Object.assign(G.sources, {
    r_tekion: { g: PPL, t: "GeeksforGeeks: a Tekion software engineer 2 report, December 2026", u: "https://www.geeksforgeeks.org/interview-experiences/tekion-sde-2-interview-experience/" },
    r_headway: { g: PPL, t: "PracHub: a Headway software engineer report, November 2026", u: "https://prachub.com/interview-experiences/headway-software-engineer-interview-experience-virtual-onsite-with-product-sense-and-ai-coding-rounds-rejected" },
    r_rippling: { g: PPL, t: "PracHub: a Rippling senior software engineer report, November 2026", u: "https://prachub.com/interview-experiences/rippling-senior-software-engineer-interview-experience-rejected-after-a-virtual-onsite-but-the-recruiter-walked-me-through-feedback" },
    r_notion: { g: PPL, t: "PracHub: a Notion software engineer report, December 2026", u: "https://prachub.com/interview-experiences/notion-software-engineer-interview-experience-codesignal-screen-then-an-onsite-with-a-no-ai-code-review-and-an-ai-enabled-round" },
    r_capone: { g: PPL, t: "Blind: a Capital One senior lead software engineer report, October 2026", u: "https://www.teamblind.com/post/capital-one-senior-lead-software-engineer-interview-power-day-experience-ojk3afdm" },
    r_dd_donate: { g: PPL, t: "Aced: a DoorDash software engineer report, 2026", u: "https://www.aced.io/experiences/doordash-software-engineer-interview-d3da4a" },
    r_affirm: { g: PPL, t: "PracHub: an Affirm software engineer report, April 2026", u: "https://prachub.com/interview-experiences/affirm-software-engineer-interview-experience-fraud-detection-coding-and-a-payment-system-design-round" },
    r_workday: { g: PPL, t: "Interview Experiences: a Workday senior associate software engineer report, July 2025", u: "https://interviewexperiences.in/experience/workday/sr-associate-software-development-engineer-workday-rejected" },
    r_onepay: { g: PPL, t: "PracHub: a Onepay software engineer report, December 2026", u: "https://prachub.com/interview-experiences/onepay-software-engineer-interview-experience-easy-karat-round-then-a-stressful-whatsapp-design-round-with-the-manager" },
    r_walmart: { g: PPL, t: "GeeksforGeeks: a Walmart software engineer 3 report, October 2025", u: "https://www.geeksforgeeks.org/interview-experiences/walmart-sde-iii-backend-3-yoe-interview-experience-bangalore/" },
    r_atlassian: { g: PPL, t: "Aced: an Atlassian senior software engineer report, May 2025", u: "https://www.aced.io/experiences/atlassian-senior-software-engineer-interview-80068f" },
    r_dd_sched: { g: PPL, t: "PracHub: a DoorDash software engineer report, October 2026", u: "https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-passing-the-loop-and-finding-another-team" },
    r_salesforce: { g: PPL, t: "Aced: a Salesforce senior software engineer report, August 2026", u: "https://www.aced.io/experiences/salesforce-senior-software-engineer-interview-f19adc" },
    r_robinhood: { g: PPL, t: "Aced: a Robinhood software engineer report, September 2024", u: "https://www.aced.io/experiences/robinhood-software-engineer-interview-03c8b5" },
    r_sofi: { g: PPL, t: "PracHub: a SoFi software engineer report, February 2026", u: "https://prachub.com/interview-experiences/sofi-software-engineer-interview-experience-four-rounds-rejected-on-the-second-attempt" },
    r_bnsf: { g: PPL, t: "PracHub: a BNSF software engineer report, December 2026", u: "https://prachub.com/interview-experiences/bnsf-software-engineer-interview-experience-five-rounds-in-one-day-probably-lost-on-the-behavioral-round" },
    r_chrono: { g: PPL, t: "PracHub: a Chronosphere software engineer report, November 2026", u: "https://prachub.com/interview-experiences/chronosphere-software-engineer-interview-experience-phone-screen-on-the-alert-engine-problem" },
    r_dd_sept: { g: PPL, t: "PracHub: a DoorDash software engineer report, September 2026", u: "https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-five-onsite-rounds-including-a-live-ai-coding-challenge" },
    r_dd_july: { g: PPL, t: "PracHub: a DoorDash software engineer report, July 2026", u: "https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-four-round-virtual-onsite-rejected-in-three-days" },

    pg_range: { g: ARC, t: "PostgreSQL: ranges, and a rule against overlap", u: "https://www.postgresql.org/docs/current/rangetypes.html" },
    pg_create: { g: ARC, t: "PostgreSQL: CREATE TABLE (EXCLUDE, WITHOUT OVERLAPS)", u: "https://www.postgresql.org/docs/current/sql-createtable.html" },
    pg_lock: { g: ARC, t: "PostgreSQL: row locks and deadlocks", u: "https://www.postgresql.org/docs/current/explicit-locking.html" },
    pg_select: { g: ARC, t: "PostgreSQL: SELECT (FOR UPDATE, SKIP LOCKED)", u: "https://www.postgresql.org/docs/current/sql-select.html" },
    pg_insert: { g: ARC, t: "PostgreSQL: INSERT (ON CONFLICT, RETURNING)", u: "https://www.postgresql.org/docs/current/sql-insert.html" },
    pg_priv: { g: ARC, t: "PostgreSQL: rights on a table", u: "https://www.postgresql.org/docs/current/ddl-priv.html" },
    pg_limit: { g: ARC, t: "PostgreSQL: LIMIT and OFFSET", u: "https://www.postgresql.org/docs/current/queries-limit.html" },
    pg_rowcmp: { g: ARC, t: "PostgreSQL: comparing two rows of values", u: "https://www.postgresql.org/docs/current/functions-comparisons.html" },
    pg_gin: { g: ARC, t: "PostgreSQL: indexes for text search", u: "https://www.postgresql.org/docs/current/textsearch-indexes.html" },
    shopify_res: { g: ARC, t: "Shopify: how it reserves stock during rushes (May 2026)", u: "https://shopify.engineering/scaling-inventory-reservations" },
    redis_lock: { g: ARC, t: "Redis: locks across several machines", u: "https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/" },
    redis_evict: { g: ARC, t: "Redis: which keys are removed when memory is full", u: "https://redis.io/docs/latest/develop/reference/eviction/" },
    redis_pubsub: { g: INT, t: "Redis: Pub/Sub, delivered at most once", u: "https://redis.io/docs/latest/develop/pubsub/" },
    ddb_tx: { g: ARC, t: "Amazon DynamoDB: transactions", u: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html" },
    stripe_ledger: { g: INT, t: "Stripe: Ledger, how it tracks and checks money (February 2024)", u: "https://stripe.dev/blog/ledger-stripe-system-for-tracking-and-validating-money-movement" },
    stripe_cur: { g: INT, t: "Stripe: currencies and their smallest unit", u: "https://docs.stripe.com/currencies" },
    slack_rt: { g: INT, t: "Slack: how messages arrive in real time (April 2023)", u: "https://slack.engineering/real-time-messaging/" },
    discord_msg: { g: ARC, t: "Discord: how it stores trillions of messages (March 2023)", u: "https://discord.com/blog/how-discord-stores-trillions-of-messages" },
    rfc6455: { g: INT, t: "RFC 6455: the WebSocket protocol", u: "https://www.rfc-editor.org/rfc/rfc6455.html" },
    owasp_ws: { g: SEC, t: "OWASP: WebSocket security", u: "https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html" },
    bl_lease: { g: ARC, t: "Amazon Builders' Library: leader election and leases", u: "https://builder.aws.com/content/3Ev0vH0hfkcUizISUWYTvHibtcp/leader-election-in-distributed-systems" },
    sre_cron: { g: ARC, t: "Google SRE book: jobs that run again and again", u: "https://sre.google/sre-book/distributed-periodic-scheduling/" },
    k8s_cron: { g: ARC, t: "Kubernetes: CronJob", u: "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/" },
    eb_types: { g: ARC, t: "Amazon EventBridge Scheduler: schedules and clock changes", u: "https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html" },
    eb_what: { g: ARC, t: "Amazon EventBridge Scheduler: what it does", u: "https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html" },
    slack_cron: { g: ARC, t: "Slack: running cron scripts reliably (September 2023)", u: "https://slack.engineering/executing-cron-scripts-reliably-at-scale/" },
    prom_rules: { g: ARC, t: "Prometheus: alerting rules", u: "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/" },
    prom_am: { g: ARC, t: "Prometheus Alertmanager: settings and defaults", u: "https://prometheus.io/docs/alerting/latest/configuration/" },
    prom_amwhat: { g: ARC, t: "Prometheus Alertmanager: grouping, inhibition, silences", u: "https://prometheus.io/docs/alerting/latest/alertmanager/" },
    fcm_seen: { g: ARC, t: "Firebase: accepted, delivered or shown", u: "https://firebase.google.com/docs/cloud-messaging/understand-delivery" },
    fcm_tokens: { g: ARC, t: "Firebase: device tokens that no longer work", u: "https://firebase.google.com/docs/cloud-messaging/manage-tokens" },
    fcm_life: { g: ARC, t: "Firebase: how long a message may wait", u: "https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan" },
    fcm_collapse: { g: ARC, t: "Firebase: messages that replace each other", u: "https://firebase.google.com/docs/cloud-messaging/customize-messages/collapsible-message-types" },
    resend_key: { g: INT, t: "Resend: a key that sends an email once", u: "https://resend.com/docs/dashboard/emails/idempotency-keys" },
    twilio_status: { g: INT, t: "Twilio: status reports for text messages", u: "https://www.twilio.com/docs/messaging/guides/track-outbound-message-status" },
    ses_bounce: { g: INT, t: "Amazon SES: limits for bounces and complaints", u: "https://docs.aws.amazon.com/ses/latest/dg/faqs-enforcement.html" },
    imdb: { g: ARC, t: "IMDb: how the Top 250 is weighted", u: "https://help.imdb.com/article/imdb/track-movies-tv/ratings-faq/G67Y87TFYYP6TWAV" },
    reddit_sort: { g: ARC, t: "Reddit: its published code for sorting by votes", u: "https://github.com/reddit-archive/reddit/blob/master/r2/r2/lib/db/_sorts.pyx" },
    miller: { g: ARC, t: "Evan Miller: how not to sort by average rating (2009)", u: "https://www.evanmiller.org/how-not-to-sort-by-average-rating.html" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "booking",
      group: "backend",
      imp: "more",
      title: "Booking: only one person can have this seat, room or hour",
      why: "22 of 631 developer reports. Tekion asked for ticket booking, Headway for doctor's appointments, Rippling for hotel rooms, Notion for a calendar and its SQL [[r_tekion r_headway r_rippling r_notion]]. Expect this follow-up: two people press at the same second.",
      what: "Some things can be sold only once: a seat, a room for an hour, the last ticket. The database decides who gets it, in one statement. The buyer holds it for ten minutes and pays. If they leave, the next person can have it.",
      terms: ["race-condition", "db-lock", "transaction", "idempotency-key", "isolation-level", "deadlock"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["What can be sold only once?", "\"Seat F7\"", "One row for each seat: free, held or sold"],
          ["What can be sold only once?", "\"Any of 400 standing places\"", "One row with the number that is left"],
          ["What can be sold only once?", "\"Room 3, 10:00 to 11:30\"", "Start and end, and a rule against overlap"],
          ["Do people pay first?", "\"Yes, by card\"", "A hold for ten minutes, then the payment"],
          ["How many come at once?", "\"9,000 in the first minute\"", "A waiting page that lets people in evenly"]
        ]
      },
      more: [
        {
          title: "Tables and keys: a small theatre with rehearsal rooms",
          code: [
            "seat          show_id + seat_no (key), status, booking_id, held_until",
            "show          id, starts_at, standing_left",
            "booking       id, person_id, request_key (unique), status, amount_cents",
            "payment       id, booking_id, status, provider_id",
            "room_booking  id, room_id, person_id, starts_at, ends_at, cancelled"
          ].join("\n"),
          note: "180 numbered seats x 250 shows = 45,000 seat rows a year. One PostgreSQL database is enough."
        },
        {
          title: "The calls",
          head: ["Call", "What it gives back"],
          rows: [
            ["GET /shows/7/seats", "The map, maybe a few seconds old"],
            ["POST /shows/7/holds: seats, request key", "201 and the end of the hold, or 409 and the seats that are gone"],
            ["POST /bookings/81/pay", "Paid, declined, or \"we are checking\""],
            ["DELETE /bookings/81", "The seats are free again"],
            ["GET /rooms/3/free?day=2027-03-16", "The gaps that are long enough"]
          ]
        },
        {
          title: "One booking from start to end",
          code: [
            "19:00:00  Mia picks F7 and F8. The page sends them with the key k-81.",
            "          One transaction: booking 81, both seats held until 19:10.",
            "19:00:00  Ben picks F8 in the same second. He can't have it: 409,",
            "          \"F8 is gone\", and a fresh map.",
            "19:03:10  Mia pays. The hold moves to 19:15, so it can't end now.",
            "          Her bank sets 84.00 aside (authorize). Key: payment-31.",
            "19:03:12  One transaction: both seats sold, booking 81 confirmed.",
            "19:03:13  Now the money is taken (capture). The email goes on a queue.",
            "",
            "If Mia leaves, nothing has to run at 19:10. Her hold is old, and the",
            "next person who picks F7 gets it with the same update."
          ].join("\n")
        },
        {
          title: "The hard part: two people press at the same second",
          code: [
            "-- Hold both seats, or none. Times are in seconds.",
            "UPDATE seat",
            "SET status = 'held', booking_id = :me, held_until = :now + 600",
            "WHERE show_id = 7 AND seat_no IN ('F7', 'F8')",
            "  AND (status = 'free'",
            "       OR (status = 'held' AND held_until < :now)     -- an old hold has run out",
            "       OR (status = 'held' AND booking_id = :me));    -- my own second tap",
            "-- 2 rows: both are mine. Fewer: roll back and say which seat is gone.",
            "",
            "-- The bank has set the money aside. 2 rows again, or roll back and let it go.",
            "UPDATE seat SET status = 'sold', held_until = NULL",
            "WHERE booking_id = :me AND status = 'held';",
            "",
            "-- Standing places: take 3 only if 3 are left.",
            "UPDATE show SET standing_left = standing_left - 3",
            "WHERE id = 7 AND standing_left >= 3;"
          ].join("\n"),
          note: "Tested in SQLite 3.51. 30 threads want both seats at once: one gets them, 29 get nothing. 600 people want 1,519 standing places: exactly 400 are sold. In PostgreSQL the second person waits for the first, the WHERE is checked again, and 0 rows change [[pg_iso]] (checked against the docs, not run)."
        }
      ],
      ex: {
        label: "Rooms by the hour: overlaps and free gaps",
        code: [
          "-- Two times overlap when each one starts before the other ends.",
          "SELECT id FROM room_booking",
          "WHERE room_id = 3 AND NOT cancelled",
          "  AND starts_at < :new_end AND ends_at > :new_start;",
          "",
          "-- Free gaps of an hour or more. Here a time is a number of minutes.",
          "SELECT free_from, free_to FROM (",
          "  SELECT ends_at AS free_from,",
          "         LEAD(starts_at) OVER (ORDER BY starts_at, ends_at) AS free_to",
          "  FROM (SELECT starts_at, ends_at FROM room_booking",
          "        WHERE room_id = 3 AND NOT cancelled",
          "          AND starts_at >= :opens AND ends_at <= :closes",
          "        UNION ALL SELECT :opens, :opens                 -- the day opens",
          "        UNION ALL SELECT :closes, :closes) t) gaps      -- and closes",
          "WHERE free_to - free_from >= 60;",
          "",
          "-- Looking is not enough: two people can both see a free hour.",
          "-- PostgreSQL can refuse the second one itself:",
          "CREATE EXTENSION btree_gist;",
          "ALTER TABLE room_booking ADD CONSTRAINT no_overlap",
          "  EXCLUDE USING gist (room_id WITH =, (tstzrange(starts_at, ends_at)) WITH &&)",
          "  WHERE (NOT cancelled);"
        ].join("\n"),
        note: "The queries were tested in SQLite 3.51, the gaps on 400 random days. The rule was checked against the PostgreSQL docs, not run [[pg_range pg_create]]. The end does not count, so 11:30 to 13:00 fits right after 10:00 to 11:30."
      },
      breaks: [
        "**A fast double tap.** The page makes a request key before the first tap, so both taps send the same one, and the second gets the first booking back. More in \"Idempotency: twice has the same effect as once\".",
        "**The card is declined.** Keep the hold until it ends. The next try is a new payment with a new key, because the old key gives back the old answer [[stripe_idem]].",
        "**The payment company does not answer.** No answer is not a no. Keep the seats, show \"we are checking\", and ask again with the same key [[stripe_low]].",
        "**The server dies between \"sold\" and \"money taken\".** A job finds sold bookings without a payment and takes the money then. An online card hold usually lasts 7 days [[qb3_hold]]."
      ],
      checks: [
        "\"I check whether the seat is free, then I save the booking.\" In the test 30 threads did that at once, and all 30 got the same seat.",
        "A transaction that stays open while the person types a card number. Everybody else waits for that row [[pg_lock]].",
        "A lock in Redis as the only guard. It can run out while the work still goes on [[redis_lock]].",
        "A cleaning job that must run before a seat is free again. If it stops, nobody can buy those seats."
      ],
      next: [
        { q: "Tickets open at noon, and 9,000 people come in the first minute. Now?", a: "That is 150 a second. For numbered seats it's no problem. The standing places are one row that everybody changes, one after the other, and at 5 milliseconds each it takes 200 a second. So no payment call inside that transaction, and a waiting page lets people in evenly. If that's too slow, I store one row for each place, and buyers skip locked rows, as Shopify does [[shopify_res]]." },
        { q: "Somebody books every Tuesday for a year. How do you store that?", a: "I store the rule once: room 3, Tuesday, 18:00 to 19:30 local time, until December. From it I create real bookings for the next three months, one row each, so the rule against overlap checks every date. Dates that clash go back to the person. A job adds the later weeks." },
        { q: "How do people find a free room, or a doctor nearby?", a: "I filter by town and kind with an index, sort by distance, and compute the free gaps only for the 20 places on the screen. That list may be a few seconds old. The booking may not: if a time is gone when they press, they get 409 and a fresh list." },
        { q: "What do you leave out in the first version?", a: "The live seat map, the waiting list and prices that change. The map may be ten seconds old, because the hold decides. I keep what is hard to add later: the request key, the end time of a hold, the rule in the database, and a nightly check of seats against payments." }
      ],
      q: "Design a booking system. Two people want the same seat at the same second. What happens?",
      a: "First I ask what can be sold only once, whether people pay first, and how many come at the same moment. For numbered seats I keep one row for each seat: free, held or sold. When you pick two seats, one update marks both as held, but only if they are free or an old hold has run out. The database lets one person win. The other one changes no rows and hears at once that the seat is gone. The hold lasts ten minutes. In that time your bank sets the money aside. Then the seats become sold, and I take the money last. If you leave, the hold runs out, and the next buyer gets the seat with the same update. A request key makes a double tap harmless. For rooms by the hour I store start and end, and a rule in the database refuses two bookings that overlap. In the first version I leave out the live seat map and the waiting list.",
      short: "One row for each seat: free, held or sold. One update marks it as held, but only if it is still free, so the database picks one winner, and the other person hears at once that it's gone. The hold lasts ten minutes. The bank sets the money aside, the seat becomes sold, and I take the money last. An old hold counts as free. A request key makes a double tap harmless.",
      points: [
        "**One row, one winner.** The update works only if the seat is still free, so the loser changes no rows.",
        "**Hold, then pay.** The hold ends after ten minutes, and an old hold counts as free.",
        "**Take the money last.** The bank sets it aside, the seat becomes sold, then the money moves.",
        "**A request key.** The same tap twice gives back the first booking.",
        "**Hours need a rule.** Store start and end, and let the database refuse an overlap."
      ],
      basis: "know",
      deep: [
        "**Several seats, one order.** Two people who want F7 and F8 can wait for each other if the rows get locked in a different order. Lock them first with `SELECT ... ORDER BY seat_no FOR UPDATE` [[pg_lock]].",
        "**\"Any two seats, please.\"** `FOR UPDATE SKIP LOCKED` passes over rows that somebody else is taking right now [[pg_select]].",
        "**A test for it.** Start 30 threads, let them wait for one signal, and let all hold the same seat. Exactly one may win. Use a real database: a fake one has no locks."
      ],
      s: "pg_iso pg_range stripe_low qb3_hold shopify_res"
    },
    {
      id: "wallet",
      group: "backend",
      imp: "more",
      title: "A wallet or a bank: no money gets lost or moves twice",
      why: "20 of 631 developer reports. Capital One asked for a bank with transfers, DoorDash for donations that are never charged twice, Affirm for loan payments through a bank that opens one hour a day, Workday for the classes of a bank [[r_capone r_dd_donate r_affirm r_workday]].",
      what: "Each movement of money is one transfer with two entries: minus on one account, plus on another. The balance is a fast copy of the entries. Everything changes in one transaction, or nothing does. A request key makes a repeat harmless.",
      terms: ["general-ledger", "transaction", "idempotency-key", "reconciliation", "audit-log", "deadlock"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["Does money leave the system?", "\"Yes, to a bank account\"", "An account for money on the way, because the bank may not answer"],
          ["May a balance go below zero?", "\"Never\"", "An update that takes money only if enough is there"],
          ["Which currencies?", "\"Dollars only\"", "Whole cents. With more currencies: one account for each"],
          ["Who asks about old payments?", "\"Support, and an auditor\"", "Entries that are added and never changed"]
        ]
      },
      more: [
        {
          title: "Tables and keys: a wallet for a campus",
          code: [
            "account   id, owner_id, kind, currency, balance_cents",
            "transfer  id, request_key (unique), kind, from_id, to_id, amount_cents,",
            "          status, created_by, created_at, provider_id, reverses_id",
            "entry     id, transfer_id, account_id, amount_cents (plus or minus)",
            "          index: account_id + id"
          ].join("\n"),
          note: "Two accounts are special: \"on the way\" for money that a bank has not confirmed, and \"outside\" for the world beyond our books, which may go below zero. A deposit goes from \"outside\" to a student. 20,000 students x 3 payments = 60,000 a day, or 44 million entries a year. One database is enough."
        },
        {
          title: "The calls",
          head: ["Call", "What it gives back"],
          rows: [
            ["POST /transfers: to, amount, request key", "Done or refused. The sender comes from the sign-in"],
            ["POST /deposits or /withdrawals: amount, request key", "202 and \"pending\", until the payment company has answered"],
            ["GET /me/balance", "The balance, and what is on the way"],
            ["GET /me/entries?before=88120", "50 older entries, each with the balance after it"]
          ]
        },
        {
          title: "The hard part: two transfers at once, and the same one twice",
          code: [
            "BEGIN;",
            "-- 1. Lock both accounts, always the smaller ID first (PostgreSQL).",
            "SELECT id FROM account WHERE id IN (17, 52) ORDER BY id FOR UPDATE;",
            "",
            "-- 2. Save the request. 0 rows: a repeat. Stop, answer with the first result.",
            "INSERT INTO transfer (request_key, kind, from_id, to_id, amount_cents, status)",
            "VALUES (:key, 'send', 17, 52, 1250, 'done')",
            "ON CONFLICT (request_key) DO NOTHING;",
            "",
            "-- 3. Take the money only if it is there. 0 rows: set 'refused', COMMIT, stop.",
            "UPDATE account SET balance_cents = balance_cents - 1250",
            "WHERE id = 17 AND balance_cents >= 1250;",
            "",
            "-- 4. The other side, and two entries. Their sum is zero.",
            "UPDATE account SET balance_cents = balance_cents + 1250 WHERE id = 52;",
            "INSERT INTO entry (transfer_id, account_id, amount_cents)",
            "VALUES (:transfer_id, 17, -1250), (:transfer_id, 52, 1250);",
            "COMMIT;"
          ].join("\n"),
          note: "Steps 2 to 4 were tested in SQLite 3.51: 40 threads, 2,000 random transfers, each one sent twice. No balance fell below zero, the total stayed the same, and each balance is the sum of its entries. Step 1 was checked against the PostgreSQL docs, not run. It stops two opposite transfers from waiting for each other [[pg_lock]]."
        },
        {
          title: "One withdrawal from start to end, with a bank that may not answer",
          code: [
            "1   A student sends 40.00 to a bank account. One transaction:",
            "    student -40.00, \"on the way\" +40.00, status pending.",
            "2   A worker calls the payment company. The key is the transfer ID.",
            "3a  Yes.        \"on the way\" -40.00, \"outside\" +40.00, status done.",
            "3b  No.         \"on the way\" -40.00, student +40.00, status failed.",
            "3c  No answer.  Nothing moves. Ask again with the same key for a day.",
            "                Then stop, look it up there, and let a person decide.",
            "4   The \"yes\" comes a second time, as a webhook. The update says",
            "    WHERE status = 'pending', finds 0 rows, and writes no entry."
          ].join("\n"),
          note: "Tested in Python 3.14 with a payment company that loses its answers: each withdrawal was paid once, and \"on the way\" went back to zero. Stripe checks its own books like this [[stripe_ledger]]. Its advice for 3c: one key for 24 hours, then find out another way [[stripe_low]]."
        }
      ],
      ex: {
        label: "Amounts: whole cents, and one place where you round",
        code: [
          "Store     12.50 as 1250. In Python, 0.1 + 0.2 is 0.30000000000000004.",
          "Split     100.00 for three: 33.34 + 33.33 + 33.33.",
          "          One person gets the spare cent, and the sum is right.",
          "Round     A fee of 2.9% on three items of 3.33:",
          "          round each one    10 + 10 + 10 = 30 cents",
          "          round the total   2.9% of 9.99 = 29 cents",
          "          Pick one, write it down, and use it everywhere.",
          "Currency  Not every currency has cents. In Stripe's API,",
          "          1000 is 10 dollars, but 10 is 10 yen."
        ].join("\n"),
        note: "The sums were tested in Python 3.14. The yen example is from Stripe's docs [[stripe_cur]]."
      },
      breaks: [
        "**Money leaves and never arrives.** In our own books both sides change, or none. With a bank it can happen. Then the money sits in \"on the way\", and an alert lists what has been there for more than an hour.",
        "**Balance and entries disagree.** Each night a job adds up the entries and compares. It also compares our withdrawals with the payment company's report.",
        "**A transfer was wrong.** Don't edit it. Make a second one the other way that names the first. Stripe's ledger works like that [[stripe_ledger]].",
        "**A card payment is taken back later.** The cardholder disputes it, and the amount and a fee are taken from you at once [[qb3_disputes]]. Decide early whether that student's balance may go below zero."
      ],
      checks: [
        "Read the balance, subtract in the program, write it back. In the test, 20 payments of 1.00 at once took only 1.00 in all.",
        "Call the payment company inside the database transaction. A rollback does not bring the money back.",
        "Only a balance, and no entries. Then nobody can say why it is 12.40.",
        "\"After a timeout the user can just try again.\" With a new key that can be a second charge."
      ],
      next: [
        { q: "A donation site must never charge twice. What changes?", a: "The server creates the donation when the form opens, and its ID is the key from then on. A double tap sends the same key, my table accepts it once, and the payment company gets it too. After a timeout the page says \"we are checking\", never \"try again\". A second payment company takes over only after a clear no from the first." },
        { q: "How do you prove later who did what?", a: "The entries show each movement. The transfer shows who started it, when, and which one it corrects. The app's database user may read and add entries, but not change or delete them. It must not own the table, because an owner can give itself those rights again [[pg_priv]]." },
        { q: "Which classes would a bank have?", a: "Bank, Customer, Account, Transfer and Entry. Bank has the methods deposit, withdraw and transfer, and each one is a single transaction. A transfer has a key and a status, and it creates two entries. An account has a balance, but no method that sets it. A savings account differs only in its rules, so it gets a rule object, not a class of its own." },
        { q: "What do you leave out in the first version?", a: "Several currencies, interest, and a service of its own for each step, because then no single transaction covers both sides. I keep what is hard to add later: two entries, the request key, whole cents, the status \"pending\" and the nightly check." }
      ],
      q: "Design a wallet with deposits, withdrawals and transfers. How do you make sure no money gets lost?",
      a: "I ask first whether money leaves our system, whether a balance may go below zero, and who asks about old payments. Then I draw three tables: accounts, transfers and entries. Each transfer writes two entries, minus on one account and plus on the other. The balance is only a fast copy. When you send me twelve dollars fifty, one transaction does all of it. It saves the transfer with its request key, takes the money only if enough is there, adds it on my side, and writes both entries. If the same request comes again, you get the first answer. If the server dies in the middle, nothing has changed. A payout to a bank is harder, because the bank may not answer. So the money first moves to an account called on the way. On a yes it leaves, on a no it goes back. Without an answer it stays there, and I ask again with the same key. Amounts are whole cents, and every night I compare balances with entries.",
      short: "Three tables: accounts, transfers and entries. Each transfer writes two entries, minus and plus, in one transaction with both balances, and it takes money only if enough is there. A request key makes a repeat harmless. For a payout, the money first moves to an account called on the way, and it stays there until the bank answers. Amounts are whole cents, and a nightly job compares balances with entries.",
      points: [
        "**Two entries.** Each transfer is minus on one account and plus on the other, so the sum is zero.",
        "**One transaction.** Both balances and both entries change together, or nothing does.",
        "**Is enough there?** The update itself checks it, so two transfers at once can't spend the same money.",
        "**A request key.** The same request again gives back the first result.",
        "**No answer is not a no.** Money for a bank waits in an account on the way until it's clear."
      ],
      basis: "know",
      deep: [
        "**A bank that is open one hour a day.** The click only saves the payment as \"planned\". In that hour workers send what waits. 90,000 payments in 3,600 seconds are 25 a second, so ask whether the bank allows that or takes a file.",
        "**One busy account.** Each sale changes the canteen's row. At 5 ms each, one row takes 200 a second, and 30,000 payments in two hours at lunch are only 4. If it gets too slow, write only the entry, and add up that balance each minute."
      ],
      s: "pg_lock pg_insert stripe_ledger stripe_low"
    },
    {
      id: "chat",
      group: "backend",
      imp: "more",
      title: "A chat: direct messages, groups, and people who are offline",
      why: "7 of 631 developer reports. Onepay asked for the tables, the API and the sign-in of a chat, Walmart for one with search and pages of old messages, Atlassian for a system like Slack [[r_onepay r_walmart r_atlassian]]. Expect questions about order, unread counts and people who are offline.",
      what: "A chat shows new messages at once, loses none, and keeps them in one order on every phone. One idea does all three. Each message is saved first and gets a number that counts up inside its conversation. A phone that was away asks for everything after its last number.",
      terms: ["websocket", "polling", "pagination", "race-condition", "inverted-index", "permission-filter"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["How big is the largest group?", "\"25 people, a truck crew\"", "Send to every member. With 10,000: only to those who look"],
          ["How fast must a message show?", "\"In a second or two\"", "An open connection (WebSocket), and a push for closed apps"],
          ["Who searches old messages?", "\"Everybody, in their own chats\"", "A text index, always with a check on membership"]
        ]
      },
      more: [
        {
          title: "Tables and keys: the crews of a moving company",
          code: [
            "conversation  id, kind (direct or group), title, pair_key (unique), last_no",
            "member        conversation_id + person_id (key), read_no",
            "              index: person_id",
            "message       conversation_id + no (key), sender_id, client_id, body, sent_at",
            "              unique: sender_id + client_id",
            "device        token (key), person_id, last_seen"
          ].join("\n"),
          note: "`no` counts 1, 2, 3 inside one conversation. `pair_key` is \"17:52\", smaller ID first, so two people can't open two direct chats. The phone makes `client_id` before it sends. 3,000 people x 40 messages = 120,000 a day, or 13 GB a year at 300 bytes each. One database is enough."
        },
        {
          title: "The calls",
          head: ["Call", "What it does"],
          rows: [
            ["POST /conversations/88/messages: text, client_id", "Saves it. Gives back 201 and the number 418"],
            ["GET /conversations/88/messages?after=417", "What came while I was away"],
            ["GET /conversations/88/messages?before=350", "50 older ones, for scrolling up"],
            ["PUT /conversations/88/read: 418", "I have read up to here"],
            ["GET /conversations", "My chats with the unread count"],
            ["WebSocket", "New messages at once. Nothing exists only here"]
          ]
        },
        {
          title: "One message from start to end",
          code: [
            "09:14:02  Ana writes \"20 minutes late\" to group 88, Truck 12.",
            "          Her phone makes the ID a7 for it and sends it.",
            "          Server: is she signed in? Is she a member of 88?",
            "          One transaction: message 418 is saved. Her phone shows \"sent\".",
            "09:14:02  The server tells the other servers: \"88 is at 418\".",
            "          Each one passes it to the members who are connected to it.",
            "          Leo's phone has 417. So 418 fits, and he sees it.",
            "          Kim's phone has 415. A gap: it asks for all after 415.",
            "09:14:12  Sam's app is closed, so a short push message goes out.",
            "11:30:00  Sam opens the app. It asks for everything after 402."
          ].join("\n")
        }
      ],
      ex: {
        label: "The hard part: one number for order, unread counts and catching up",
        code: [
          "-- Send: one transaction, so two messages can't get the same number.",
          "UPDATE conversation SET last_no = last_no + 1",
          "WHERE id = 88 RETURNING last_no;                              -- 418",
          "INSERT INTO message (conversation_id, no, sender_id, client_id, body)",
          "VALUES (88, 418, 17, 'a7', '20 minutes late')",
          "ON CONFLICT (sender_id, client_id) DO NOTHING;",
          "-- 0 rows: a repeat. Roll back and answer with the number of the first one.",
          "UPDATE member SET read_no = 418 WHERE conversation_id = 88 AND person_id = 17;",
          "-- 0 rows: not a member. Roll back.",
          "",
          "-- My chats with the unread count. No message is counted one by one.",
          "SELECT c.id, c.title, c.last_no - m.read_no AS unread",
          "FROM member m JOIN conversation c ON c.id = m.conversation_id",
          "WHERE m.person_id = 17;",
          "",
          "-- Scroll up. To catch up instead: no > 417 ORDER BY no.",
          "SELECT no, sender_id, body FROM message",
          "WHERE conversation_id = 88 AND no < 350",
          "ORDER BY no DESC LIMIT 50;"
        ].join("\n"),
        note: "Tested in SQLite 3.51. 20 people sent 50 messages each at once, every one twice: the numbers ran from 1 to 1,000, with no gap and no double. In 300 runs a live path that lost 30% of the messages still ended with the right list, because each phone noticed the gaps."
      },
      breaks: [
        "**The live message gets lost.** Redis Pub/Sub, for example, delivers at most once [[redis_pubsub]]. That's fine here. The next message shows the gap, and the phone also asks when it comes back, and once a minute.",
        "**The answer to \"send\" gets lost.** The phone sends again with the same client_id, and the unique rule finds the first message.",
        "**A server restarts, and 5,000 phones connect again at once.** Let each one wait a random few seconds, and ask only for what it misses.",
        "**Somebody leaves the group.** Check membership for each read and each send, not only when the connection opens [[owasp_ws]]."
      ],
      checks: [
        "\"We send it over the WebSocket\", and nothing is saved first. A phone in a tunnel never gets it.",
        "Order by the phone's clock. Phones disagree. Sort by the number.",
        "The sender's ID comes from the request. Then anybody can write in another name.",
        "Count the unread messages row by row each time the list opens."
      ],
      next: [
        { q: "A group has 10,000 people. What changes?", a: "The message is still saved once. What grows is the sending: one message can mean 10,000 deliveries. So only people who have that group open get it live. The others see the new count when they open the app, and a push goes only to people who are named in the message." },
        { q: "How does search work?", a: "PostgreSQL can search words with a GIN index [[pg_gin]], and I would start there. The query always joins my memberships, so I can't find a chat that isn't mine, not even as a number of hits. If it gets too slow, a queue copies the messages into a search engine, and the same filter stays." },
        { q: "How does sign-in work on a connection that stays open?", a: "The app signs in as usual and gets a short-lived token. WebSocket has no sign-in of its own, so the token goes in the first message, not in the address, because addresses land in log files. The server also checks which website opened the connection [[rfc6455]], and closes it when the session ends [[owasp_ws]]." },
        { q: "Why not just ask the server every five seconds?", a: "For a first version that's fine. 1,000 open apps that ask every 5 seconds are 200 requests a second, mostly with an empty answer. The phone needs that call anyway: everything after 417. So I can start with it and add the WebSocket later, without a change to the tables." },
        { q: "What do you leave out in the first version?", a: "Typing dots, read marks for each person, reactions and calls. Pictures go to file storage, and the message holds only the link. I keep what is hard to add later: the number inside each conversation, the phone's own ID for each message, and the membership check." }
      ],
      q: "Design a chat with direct messages and groups. What happens when somebody is offline?",
      a: "I ask first how big the groups are, how fast a message must show, and who searches old messages. The heart is one table of messages. Each message gets a number that counts up inside its conversation. When you send one, the server checks that you are signed in and a member, saves the message with the next number, and only then sends it to the phones that are open. Your phone makes an ID for each message, so if it sends the same one twice, we store it once. If somebody is offline, nothing is lost, because the table has everything. Their phone gets a short push. When the app opens, it asks for everything after the last number it has. The same number gives me the order. It also gives me the unread count: the last number in the chat minus the last number you have read. In the first version I leave out typing dots and reactions. I could even start without a live connection and ask every five seconds.",
      short: "Save first, then send. Each message goes into a table with a number that counts up inside its conversation. Open phones get it over a WebSocket. A phone that was offline asks for everything after its last number. The same number gives the order, the pages and the unread count: the chat's last number minus the last one you read. An ID made by the phone stops doubles.",
      points: [
        "**Save, then send.** The table is the truth, and the live connection is only the fast path.",
        "**One number for each conversation.** It gives the order, the pages, the unread count and the way to catch up.",
        "**Offline is normal.** The phone gets a push, and later asks for everything after its last number.",
        "**An ID from the phone.** The same message sent twice is stored once.",
        "**Check each time.** The sign-in says who you are, and membership is checked for each read and send."
      ],
      basis: "know",
      deep: [
        "**How Slack does it.** Messages go out through a normal web request. They come in over a WebSocket, from servers that only hold the open connections [[slack_rt]].",
        "**One very busy group.** Its counter is one row: at 5 ms for each message it takes 200 a second. At Discord a busy channel could overload its part of the database, so a service in front answers equal requests with one query [[discord_msg]].",
        "**Why not OFFSET.** The database still has to compute the rows that it skips [[pg_limit]], and new messages push the old ones down. In the test, five pages with OFFSET showed 12 messages twice.",
        "**One person, two phones.** The read number only goes up, so an old phone can't make read messages unread."
      ],
      s: "redis_pubsub owasp_ws slack_rt pg_gin"
    },
    {
      id: "scheduler",
      group: "backend",
      imp: "less",
      title: "A job scheduler: on time, by one worker, even after a crash",
      why: "6 of 631 developer reports. DoorDash, Salesforce and Robinhood asked for a job scheduler [[r_dd_sched r_salesforce r_robinhood]]. The follow-ups are about many workers: the same job twice, a worker that dies in the middle, a run that was missed.",
      what: "One table says what should run and when. A planner turns it into single runs, one row for each. Many workers take rows from that list. A worker holds a row for one minute and renews that while it works. If it dies, another worker takes the row.",
      terms: ["cron", "leader-lease", "at-least-once", "idempotent", "exponential-backoff", "utc"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["What is worse: twice, or not at all?", "\"Not at all. Each shop needs its stock report\"", "Run again after a crash, and make the work safe to repeat"],
          ["How exact must the time be?", "\"Within a minute\"", "Workers look into the table every few seconds"],
          ["Whose clock counts?", "\"6:00 in each shop\"", "Save the local time and the time zone"]
        ]
      },
      more: [
        {
          title: "Tables and keys: a chain of garden centers",
          code: [
            "schedule  id, kind, details, rule (\"daily 06:00\"), time_zone,",
            "          if_missed (once, each, skip), next_at, enabled",
            "run       id, schedule_id, planned_for, status, try_no, try_after,",
            "          worker, lease_until, error",
            "          unique: schedule_id + planned_for",
            "          index: try_after, for rows that are waiting or running"
          ].join("\n"),
          note: "`lease_until` is the end of a worker's hold. The unique rule lets two planners work side by side: in the test both planned the same 500 runs, and the table had 500."
        },
        {
          title: "The calls",
          head: ["Call", "What it gives back"],
          rows: [
            ["POST /schedules: kind, rule, time zone", "The next three times, so a mistake is easy to see"],
            ["GET /schedules/9/runs", "The history: planned, started, tries, error"],
            ["POST /schedules/9/runs with a request key", "Run it now, once"],
            ["PATCH /schedules/9", "Pause it, or change the rule"]
          ]
        },
        {
          title: "One run from start to end",
          code: [
            "05:59:30  Planner: schedule 9 is due at 06:00 in Chicago, 12:00 UTC.",
            "          One transaction: a run for 12:00 UTC, and next_at = tomorrow.",
            "06:00:01  Worker A takes the run: try 1, held until 06:01:01.",
            "06:00:21  A still works and renews: held until 06:01:21.",
            "06:00:35  The machine of A dies.",
            "06:01:22  Nobody has renewed. Worker B takes the same row: try 2.",
            "06:01:42  B is done. The history shows two tries."
          ].join("\n")
        }
      ],
      ex: {
        label: "The hard part: one run, many workers, and one of them dies",
        code: [
          "-- Take one run. Many workers do this at the same time.",
          "UPDATE run",
          "SET status = 'running', worker = :me, try_no = try_no + 1, lease_until = :now + 60",
          "WHERE id = (SELECT id FROM run",
          "            WHERE (status = 'waiting' AND try_after <= :now)",
          "               OR (status = 'running' AND lease_until < :now)   -- its worker is gone",
          "            ORDER BY try_after LIMIT 1)   -- PostgreSQL needs FOR UPDATE SKIP LOCKED here",
          "RETURNING id, schedule_id, planned_for, try_no;",
          "",
          "-- \"Still here\", every 20 seconds. 0 rows: I have lost it, so I stop.",
          "UPDATE run SET lease_until = :now + 60",
          "WHERE id = :id AND try_no = :try_no AND status = 'running';",
          "",
          "-- Done. 0 rows: another worker has it now, and my result does not count.",
          "UPDATE run SET status = 'done'",
          "WHERE id = :id AND try_no = :try_no AND status = 'running';"
        ].join("\n"),
        note: "Tested in SQLite 3.51: 20 workers took 500 runs, each run once. A worker that fell asleep could not mark its run as done, because the try number had changed. In PostgreSQL the inner SELECT must lock its row and skip rows that others are just taking [[pg_select]] (checked against the docs, not run)."
      },
      breaks: [
        "**A worker is slow, not dead.** Its minute runs out, and a second worker starts the same job. Amazon warns that a pause can be longer than the hold [[bl_lease]]. So the work must be safe to repeat, with the run ID as its key.",
        "**A job fails every time.** Wait longer after each try: 1, 2, 4, then 8 minutes. After the fifth try a person gets an alert. An error like \"shop not found\" is not tried again.",
        "**Everything was down from 5:50 to 9:30.** Each schedule says what it wants. The 6:00 report runs once, late. A check every 15 minutes missed 15 runs and needs only one.",
        "**500 shops want 6:00 at the same moment.** 500 x 20 seconds = 10,000 seconds of work: 17 minutes with 10 workers, 4 with 40. Ask whether 6:17 is fine."
      ],
      checks: [
        "\"Each job runs exactly once.\" For work in another system nobody can promise that. Say: at least once, and safe to repeat.",
        "Cron on one server. If it is down, nothing runs. Slack had one such machine and replaced it [[slack_cron]].",
        "Save 6:00 as 12:00 UTC. From March 14, 2027, the shop in Chicago gets its report at 7:00."
      ],
      next: [
        { q: "What happens when the clocks change?", a: "I save 6:00 and America/Chicago, and compute the next UTC time after each run: 12:00 in winter, 11:00 in summer. Two nights are special. In the US in 2027, 2:30 does not exist on March 14, and 1:30 comes twice on November 7. The missing time is skipped, and the double one runs once, as in Amazon's scheduler [[eb_types]]. I test both dates." },
        { q: "What if the planner dies?", a: "The runs are late, not lost, because the next time is still in the table. I start two planners anyway. Each one takes the schedules that are due, writes a run and moves the next time on, in one transaction. If both do it at once, the unique rule lets only one run in. I also watch the age of the oldest waiting run." },
        { q: "There are ten million runs a day. Is one table still enough?", a: "Ten million a day are about 120 a second. With four writes for each run that is about 500 writes a second, and one good database can do that. The problem is the full hour, when a million may start together. So I spread the ones that can wait, and the planner puts due runs on a queue." },
        { q: "What do you leave out, and would you build this at all?", a: "Not for five jobs. A CronJob in Kubernetes or Amazon's EventBridge Scheduler does that, and both can start a job twice [[k8s_cron eb_what]]. I build it when customers make their own schedules. Then I leave out priorities, and jobs that wait for other jobs. I keep the history, because people ask \"did it run?\" first." }
      ],
      q: "Design a service that runs jobs at set times with many workers. How do you stop double runs?",
      a: "I ask first what is worse, a job that runs twice or one that is missing, how exact the time must be, and whose clock counts. I keep two tables. One has the schedules: what to run, the rule and the time zone. The other has one row for each planned run. A unique rule on schedule and planned time means that the same run can't be planned twice. A worker takes a row with one update from waiting to running, and only one worker can win. It holds the row for one minute and renews that while it works. If it dies, the minute runs out, and another worker takes over. So a job can still start twice, for example when the first worker was only slow. That's why the work itself must be safe to repeat, and the run ID is the key for that. A job that fails is tried again with longer waits, and after five tries a person hears about it. For five jobs I would not build this. I would use a cron service.",
      short: "One table has the schedules. Another has one row for each planned run, with a unique rule on schedule and time. A worker takes a row with one update, and only one can win. It holds the row for a minute and renews that while it works, so if it dies, another worker takes over. A job can still start twice, so the work must be safe to repeat.",
      points: [
        "**One row for each run.** A unique rule on schedule and planned time stops double planning.",
        "**One update takes it.** The row goes from waiting to running, and only one worker wins.",
        "**A short hold.** The worker renews it every 20 seconds, and after a minute of silence another one takes over.",
        "**Safe to repeat.** A slow worker and its replacement can both do the job, so the run ID is the key.",
        "**Local time.** Save 6:00 and the time zone, and compute the next run again each day."
      ],
      basis: "know",
      deep: [
        "**Twice or not at all?** Google's cron service would rather skip a run than risk two, because a skipped one is easier to repair [[sre_cron]].",
        "**The last run is still going.** Kubernetes offers three choices: run both, skip the new one, or stop the old one [[k8s_cron]]. For a report I would skip the new one.",
        "**Whose clock ends the hold?** Take the time from the database, not from each worker. A worker with a wrong clock could otherwise take a run too early."
      ],
      s: "bl_lease pg_select sre_cron k8s_cron"
    },
    {
      id: "notify",
      group: "backend",
      imp: "less",
      title: "Notifications and alerts: the right people, once, and on time",
      why: "11 of 631 developer reports. SoFi asked for a message when a price moves, BNSF for a status service with many terminals, Chronosphere for an engine that checks values and sends alerts [[r_sofi r_bnsf r_chrono]]. The follow-ups: no doubles, repeats at an interval, a provider that is down.",
      what: "Something happens and becomes one event with its own key. The event makes one delivery for each person and each channel they chose: push, email or text. An alert also has a state. It starts after some bad minutes, repeats while it stays on, and ends.",
      terms: ["message-queue", "alert-fatigue", "at-least-once", "exponential-backoff", "idempotent", "dlq"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["How late may it be?", "\"A warm freezer: a minute. News: an hour\"", "One queue for alarms and one for news"],
          ["What is worse: twice, or never?", "\"For an alarm, never\"", "When in doubt, send an alarm again, but not news"],
          ["When is it bad, and when is it over?", "\"Warmer than -15 for 10 minutes. Over when colder than -17\"", "Two lines and a waiting time"]
        ]
      },
      more: [
        {
          title: "Tables and keys: freezers in 900 shops",
          code: [
            "event     key (unique), kind, shop_id, text, created_at",
            "choice    person_id + kind + channel (key)",
            "device    token (key), person_id, last_seen",
            "delivery  event_key + person_id + channel (key), status, reason,",
            "          try_no, try_after, expires_at, provider_id",
            "alert     id, freezer_id + rule_id (unique), state, since, said_at, seen_by"
          ].join("\n"),
          note: "3,600 freezers, one reading a minute: 60 a second. The key of `delivery` stops doubles: in the test ten workers handled the same event at once, and each person got one row for each channel. `reason` says why nothing was sent, for example \"switched off\"."
        },
        {
          title: "The calls",
          head: ["Call", "What it does"],
          rows: [
            ["POST /events: key, kind, shop, text", "202. The same key again changes nothing"],
            ["PUT /me/choices/freezer: push, text", "What I want, and how"],
            ["GET /me/notifications", "My list, also when the push never showed"],
            ["POST /alerts/5512/seen", "Somebody takes care of it, so no more repeats"]
          ]
        },
        {
          title: "One alert from start to end",
          code: [
            "09:05  Freezer 3 in shop 214 shows -14. The line is -15. State: waiting.",
            "09:15  Ten minutes in a row. State: alert. The same transaction saves",
            "       the event \"freezer 3 start 09:15\".",
            "       A worker makes the deliveries: Ana push, Ana text, Leo email.",
            "       Push and email go out. The text service does not answer, so",
            "       only that row waits for its next try.",
            "09:45  Still -14, and nobody has pressed \"seen\": \"still on\".",
            "10:15  Once more.",
            "10:25  The freezer is repaired and shows -16. No message yet.",
            "10:35  It shows -18. State: ok. \"Freezer 3 is cold again.\""
          ].join("\n")
        }
      ],
      ex: {
        label: "The hard part: one alert, not thirty messages",
        code: [
          "LINE, CLEAR, WAIT, REPEAT = -15, -17, 10, 30      # degrees, degrees, minutes, minutes",
          "",
          "def step(state, temp, now):",
          "    \"\"\"One reading of one freezer. Gives back the new state, and what to say or None.\"\"\"",
          "    kind, since, said = state",
          "    if kind == 'ok':",
          "        return (('waiting', now, None) if temp > LINE else state), None",
          "    if kind == 'waiting':",
          "        if temp <= LINE:",
          "            return ('ok', now, None), None        # a door was open, nobody needs to know",
          "        if now - since < WAIT:",
          "            return state, None",
          "        return ('alert', now, now), 'start'",
          "    if temp < CLEAR:",
          "        return ('ok', now, None), 'end'",
          "    if now - said >= REPEAT:",
          "        return ('alert', since, now), 'still on'",
          "    return state, None"
        ].join("\n"),
        note: "Tested in Python 3.14. The function has no clock and no database, so a test is just a list of readings. A door that is open for 4 minutes: no message. Half an hour of values around -15: two messages, start and end. With one line and no waiting time the same values gave 30. Prometheus has settings for the same ideas [[prom_rules prom_am]]."
      },
      breaks: [
        "**No reading comes at all.** Silence does not mean that all is well. After five minutes without a reading, that is an alert of its own.",
        "**A provider is down.** Try again with longer waits. After two failed tries an alarm goes to a second channel. News gets an end time, because \"open today\" is useless tomorrow.",
        "**A worker dies after sending and before saving.** Did it go out? Some providers take a key, so a repeat sends nothing new, for example Resend for 24 hours [[resend_key]]. Without a key, send an alarm again, but not news.",
        "**400,000 news messages are in the line.** At 500 a second that takes 13 minutes. So alarms have their own queue.",
        "**One slow customer.** Give each call a short timeout and each customer only a few workers. Amazon SQS has fair queues for this [[sqs_fair]]."
      ],
      checks: [
        "Send the email inside the request that changed the data. When the email provider is slow, your page is slow.",
        "\"The queue delivers exactly once.\" A standard SQS queue can deliver twice [[sqs_std]].",
        "One message for each reading that is too warm. After the second night people switch it off."
      ],
      next: [
        { q: "A person says: I never got it. Where do you look?", a: "In the delivery table, by person and event. \"Sent\" comes with the provider's ID, and I look there. \"Failed\" comes with the error, \"skipped\" with a reason, such as switched off. If there is no row, the event never came. For a push I'm careful with \"sent\": the provider has accepted it, which does not mean that the phone has shown it [[fcm_seen]]." },
        { q: "Users follow thousands of values from an outside feed. Which ones do you ask for?", a: "Only the ones that somebody follows, and each one once. If 10,000 people follow the same value, that is one question to the feed. When a new value comes in, an index finds the rules with a line between the old value and the new one. After a break in the live feed, a normal request fills the gap." },
        { q: "When do you stop writing to a phone or an address?", a: "When the provider says that it's gone. Firebase answers UNREGISTERED for a dead device, and I delete the token [[fcm_tokens]]. An email to an address that doesn't exist bounces, and I stop at once, because Amazon's email service wants less than 2% bounces [[ses_bounce]]. I also read each person's choices just before sending." },
        { q: "What do you leave out in the first version?", a: "Quiet hours, a daily summary, and a screen where people build their own rules. One channel is enough to start, if the delivery table already has a column for it. I keep the event key, the choices and the history, because without them nobody can stop doubles or find out what happened." }
      ],
      q: "Design a service that sends alerts and notifications. How do you stop the same message going out twice?",
      a: "First I ask how late a message may be, and what is worse, twice or never. An alarm and a newsletter need different answers. Everything starts with an event that has its own key, for example freezer three, start, quarter past nine. A worker looks up who wants this kind of event and on which channel, and it writes one delivery row for each person and channel. The key of that row stops doubles, even if the event is handled twice. Other workers send the rows and save the result, so I have a history. If a provider is down, only its rows wait, and an alarm goes to a second channel. For values like a temperature I don't send a message for each reading. The alert has a state. It starts after ten bad minutes, repeats every half hour, and ends when the value is clearly good again. Alarms and news have separate queues, so four hundred thousand newsletters can't hold up one warm freezer.",
      short: "Each event has its own key. From it I write one delivery row for each person and channel, and the key of that row stops doubles. Workers send the rows and save the result, so there is a history. An alert has a state: it starts after ten bad minutes, repeats every half hour, and ends when the value is clearly good. Alarms and news have separate queues.",
      points: [
        "**One event, one key.** Handled twice, it still makes the same deliveries.",
        "**One row for each person and channel.** It stops doubles, and it is the history.",
        "**An alert has a state.** It starts after a waiting time, repeats at an interval, and ends at a second line.",
        "**Twice or never?** Decide it for each kind, because an alarm and a newsletter differ.",
        "**Separate queues.** A flood of news or one slow customer must not hold up an alarm."
      ],
      basis: "know",
      deep: [
        "**One cause, one message.** When the power in a shop fails, four freezers get warm. Group alerts by shop, and let \"no power\" hold back the others. Prometheus Alertmanager calls that grouping and inhibition [[prom_amwhat]].",
        "**A phone that is off.** Firebase keeps a message for up to 4 weeks if you set no time [[fcm_life]]. Set a short one for alarms, and a collapse key, so that the newest reading replaces the older one [[fcm_collapse]].",
        "**Reports from a provider can come in the wrong order.** Twilio warns about that [[twilio_status]]. So a late \"sent\" must not replace \"delivered\"."
      ],
      s: "prom_rules prom_am sqs_fair resend_key fcm_tokens"
    },
    {
      id: "ratings",
      group: "backend",
      imp: "less",
      title: "Reviews and votes: one vote each, and counts that stay right",
      why: "6 of 631 developer reports. DoorDash asked for it twice in 2026, once with the counters in Redis and once with rewards for reviewers [[r_dd_sept r_dd_july]]. Expect these follow-ups: one vote for each person, many votes at once, the order of the list, SQL or not.",
      what: "Each vote is a row, and so is each review. The key of the table allows only one for each person. The number of votes and the sum of the stars are copies for fast reading. They change in the same transaction as the row, so they stay right.",
      terms: ["race-condition", "transaction", "primary-key", "composite-index", "pagination", "cache-aside"],
      table: {
        head: ["Ask first", "They say", "So you build"],
        rows: [
          ["May people change their mind?", "\"Yes\"", "A row for each vote, not only a number"],
          ["How fresh must a count be?", "\"Mine at once, the others in a minute\"", "The list from a cache, my own votes from the table"],
          ["What comes first in the list?", "\"The most helpful reviews\"", "An index on the count, and pages with a cursor"]
        ]
      },
      more: [
        {
          title: "Tables and keys: reviews of campsites",
          code: [
            "place   id, name, review_count, star_sum",
            "review  id, place_id, person_id, stars (1 to 5), body, helpful_count",
            "        unique: place_id + person_id",
            "        index:  place_id + helpful_count + id",
            "vote    review_id + person_id (key)"
          ].join("\n"),
          note: "30,000 campsites, 2 million reviews, 20 million votes. At 50 bytes for a vote, all of them are about 1 GB. One database and a cache are enough."
        },
        {
          title: "The calls",
          head: ["Call", "What it does"],
          rows: [
            ["PUT /reviews/51/vote", "My vote is there. PUT and DELETE are safe to repeat [[rfc9110]]"],
            ["DELETE /reviews/51/vote", "My vote is gone"],
            ["PUT /places/7/my-review: stars, text", "The first call creates it, later ones change it"],
            ["GET /places/7/reviews?after=5-312", "20 reviews, and the cursor for more"]
          ]
        },
        {
          title: "One vote from start to end",
          code: [
            "1  Ana presses \"helpful\" on review 51. The app shows 13 at once.",
            "2  PUT /reviews/51/vote. The sign-in says who she is.",
            "3  One transaction: the vote is saved, 1 row. So the count goes",
            "   from 12 to 13.",
            "4  The answer gets lost, and the app sends it again. 0 rows this",
            "   time, so the count stays 13.",
            "5  Other people see the list from the cache, with 12, for up to a",
            "   minute. Ana's own votes come from the table, in a second call."
          ].join("\n")
        },
        {
          title: "The hard part: many votes at once, one for each person",
          code: [
            "-- Vote. One transaction.",
            "INSERT INTO vote (review_id, person_id) VALUES (51, 17)",
            "ON CONFLICT DO NOTHING;",
            "-- Only if that was 1 row:",
            "UPDATE review SET helpful_count = helpful_count + 1 WHERE id = 51;",
            "",
            "-- Take it back. The count goes down only if the DELETE was 1 row.",
            "DELETE FROM vote WHERE review_id = 51 AND person_id = 17;",
            "UPDATE review SET helpful_count = helpful_count - 1 WHERE id = 51;",
            "",
            "-- 20 more reviews. The last one on the screen has 5 votes and the ID 312.",
            "SELECT id, stars, body, helpful_count",
            "FROM review",
            "WHERE place_id = 7 AND (helpful_count, id) < (5, 312)",
            "ORDER BY helpful_count DESC, id DESC",
            "LIMIT 20;"
          ].join("\n"),
          note: "Tested in SQLite 3.51. 50 people press three times each, all at once: 50 votes and a count of 50. When the program reads the count, adds one and writes it back, 50 votes gave a count of 1."
        }
      ],
      ex: {
        label: "A fair average: one fan against 800 guests",
        code: [
          "fair = (sum of stars + 10 x 3.9) / (number of reviews + 10)",
          "",
          "3.9 is the average of all places. So each place starts with ten",
          "average votes, and its own reviews slowly take over.",
          "",
          "1 review, 5 stars            (5 + 39) / 11        4.00   plain 5.0",
          "800 reviews, average 4.8     (3,840 + 39) / 810   4.79   plain 4.8",
          "300 reviews, average 3.2     (960 + 39) / 310     3.22   plain 3.2"
        ].join("\n"),
        note: "Show people the plain average and the number of reviews. Use the fair one only for the order. IMDb does this for its Top 250, with 25,000 votes instead of ten [[imdb]]."
      },
      breaks: [
        "**One review gets 2,000 votes in a minute.** That is 33 a second on one row, and at 5 ms each it takes 200. If it gets worse, save only the votes, and add up the count every few seconds.",
        "**The counter in Redis is gone.** When its memory is full, Redis can remove keys, depending on the setting [[redis_evict]]. So a number there is only a copy. Read it again from the database, and never start at zero.",
        "**The order changes while somebody scrolls.** A review gets a vote and jumps ahead of the cursor, so this person misses it. In a test with 5 votes after each page, about 17 of 502 were missed. For reviews that's fine.",
        "**\"I voted\" sits in the shared cache.** Then one person sees the votes of another. Cache only what is the same for all."
      ],
      checks: [
        "\"The app hides the button after the first press.\" A script doesn't use the app. The key of the table is the rule.",
        "Only a counter, and no table of votes. Then nobody can take a vote back, or find a double.",
        "Sort by the plain average. One happy friend then beats 800 guests [[miller]]."
      ],
      next: [
        { q: "SQL or NoSQL?", a: "SQL first. I need a unique rule and two changes in one transaction, and 20 million small rows are not much. If writes outgrow one machine, DynamoDB can do it too: the vote is an item with review and person as its key. One transaction writes it only if it doesn't exist yet, and adds one to the count [[ddb_items ddb_tx]]." },
        { q: "The first reviews stay on top, because everybody sees them first. What do you do?", a: "In the first version I offer two orders: most helpful and newest. Later I give a few of the first ten places to new reviews. If people can also vote \"not helpful\", I sort by the share of helpful votes, and small numbers count carefully: 1 of 1 becomes 0.38, and 90 of 100 becomes 0.85. Reddit's published code has this formula [[reddit_sort]]." },
        { q: "Make the page fast. What do you do first?", a: "The number and the sum are already in the place's row, so the average costs nothing. The first 20 reviews are the same for everybody, so they stay in a cache for a minute. For the other pages the index helps: the database reads about 20 rows, not all 4,000 of a popular place." },
        { q: "What do you leave out in the first version?", a: "Rewards, pictures, answers from the owner, and a model that finds fake reviews. A button to report a review is enough to start. I keep the two unique rules, and the rule that only guests who stayed there may write, because bad data is hard to clean later." }
      ],
      q: "Design reviews with stars and helpful votes. How do you keep one vote for each person?",
      a: "I ask first whether people may change their vote, how fresh the counts must be, and what comes first in the list. Then I keep each vote as its own row, with the review and the person together as the key, so the database itself refuses a second one. The count next to the review is only a copy for fast reading. One transaction saves the vote and, only if the row is new, adds one to the count. The database does the adding, so fifty people at the same moment give fifty. If the app sends the same vote again, nothing changes. A review works the same way: one for each person and place. For the average I store the number of reviews and the sum of the stars. One five-star review should not beat eight hundred good ones, so for the order I mix in ten average votes. The first page is the same for everybody, so I cache it for a minute, and my own votes come separately. I would start with a normal SQL database, because twenty million votes are only about one gigabyte.",
      short: "Each vote is its own row, with review and person as the key, so the database refuses a second one. The same transaction adds one to the count, but only if the row is new. The count is a copy for fast reading. The average comes from a stored sum and number. For the order I mix in ten average votes, so one five-star review doesn't win. The first page is cached.",
      points: [
        "**One vote, one row.** Review and person together are the key, so a second vote is refused.",
        "**Vote and count together.** One transaction, and the count grows only if the row is new.",
        "**Add in the database.** Reading the count, adding one and writing it back loses votes.",
        "**A fair average.** Mix in ten average votes, so one 5-star review doesn't beat 800 good ones.",
        "**Cache what is the same for all.** My own votes come from the table, not from the shared copy."
      ],
      basis: "know",
      deep: [
        "**Points for the reviewer, paid once.** The reward is a row with the review ID as its key, and the vote that brings the count to ten inserts it. If the count drops to nine and comes back, the second insert does nothing.",
        "**Two stars become five.** The sum goes up by 3, so you need the old value. Lock the review, read it, then change both rows. Since PostgreSQL 18, `RETURNING old.stars, new.stars` gives you both values from one statement [[pg_insert]].",
        "**Why the cursor has two values.** Many reviews have the same count. With the ID behind it, each one has a clear place. PostgreSQL compares such a pair from left to right [[pg_rowcmp]]."
      ],
      s: "pg_insert rfc9110 redis_evict imdb"
    }
  ]);
})();
